import { useSyncExternalStore } from 'react';
import { isPageId, type PageId } from '../pages';
import { matchUser, openDb, saveDb } from './db';
import type { MacroClient } from './sdk/utils/client';

export type StoredMention = {
  id: string;
  source_entity_id: string;
  source_entity_type: string;
  entity_id: string;
  entity_type: string;
};

export type Note = { author: string; content: string };

export type MailRecord = {
  subject: string;
  body: string;
  markdown: string;
  sent: boolean;
};

export type Point = { x: number; y: number };

type Snapshot = {
  mentions: readonly StoredMention[];
  lines: { who: 'Dana' | 'Jacob'; text: string }[];
  seats: number | null;
  stage: string | null;
  tasks: { title: string; meta: string }[];
  mail: MailRecord | null;
  notes: Note[];
  /** The menu. Each page is one state of the same graph. */
  page: PageId;
  /** Set when a card is opened. Null means the page itself is showing. */
  focus: string | null;
  trail: string[];
  /** Positions kept per page and per opened card. */
  layouts: Record<string, Record<string, Point>>;
  /** Signed-in user, or null while the auth graph is showing. */
  sessionUserId: string | null;
};

const heard = [
  { who: 'Dana' as const, text: 'Let’s roll it out to all six of us.' },
  { who: 'Jacob' as const, text: 'Great, I’ll send pricing today.' },
  { who: 'Dana' as const, text: 'Can onboarding start Thursday?' },
];

const mentions: StoredMention[] = [];
const listeners = new Set<() => void>();
const db = openDb();

export let snapshot: Snapshot = {
  mentions: [],
  lines: heard.slice(0, 1),
  seats: null,
  stage: null,
  tasks: [],
  mail: null,
  notes: [],
  page: 'home',
  focus: null,
  trail: [],
  layouts: db.layouts,
  sessionUserId: db.sessionUserId,
};

export function signIn(email: string, password: string) {
  const user = matchUser(db, email, password);
  if (!user) return false;
  snapshot = { ...snapshot, sessionUserId: user.id, page: 'home', focus: null, trail: [] };
  publish();
  return true;
}

export function signOut() {
  snapshot = { ...snapshot, sessionUserId: null, page: 'home', focus: null, trail: [] };
  publish();
}

export function setPage(page: PageId) {
  if (snapshot.page === page && snapshot.focus === null) return;
  snapshot = { ...snapshot, page, focus: null, trail: [] };
  publish();
}

export function setFocus(id: string) {
  if (snapshot.focus === id) return;
  const from = snapshot.focus ?? snapshot.page;
  snapshot = { ...snapshot, focus: id, trail: [...snapshot.trail, from].slice(-16) };
  publish();
}

export function focusBack() {
  const trail = snapshot.trail.slice();
  const previous = trail.pop();
  if (!previous) return;
  if (isPageId(previous)) {
    snapshot = { ...snapshot, page: previous, focus: null, trail };
    publish();
    return;
  }
  snapshot = { ...snapshot, focus: previous, trail };
  publish();
}

export function placeNode(view: string, id: string, position: Point) {
  const current = snapshot.layouts[view] ?? {};
  snapshot = {
    ...snapshot,
    layouts: { ...snapshot.layouts, [view]: { ...current, [id]: position } },
  };
  publish();
}

function publish() {
  snapshot = { ...snapshot, mentions: mentions.slice() };
  db.sessionUserId = snapshot.sessionUserId;
  db.layouts = snapshot.layouts;
  saveDb(db);
  for (const listener of listeners) listener();
}

export function patchWorkspace(patch: Partial<Omit<Snapshot, 'mentions'>>) {
  snapshot = { ...snapshot, ...patch };
  publish();
}

export function subscribeMentions(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useMacro() {
  return useSyncExternalStore(subscribeMentions, () => snapshot, () => snapshot);
}

let seq = 0;

/** In-memory storage client. The copied create/delete functions call this. */
export const memoryClient: MacroClient = {
  storage: {
    async createEntityMention(args) {
      const row: StoredMention = { id: `men_${++seq}`, ...args.body };
      mentions.push(row);
      publish();
      return { data: { id: row.id } };
    },
    async deleteEntityMention(args) {
      const index = mentions.findIndex((row) => row.id === args.path.mention_id);
      if (index >= 0) mentions.splice(index, 1);
      publish();
      return { data: {} };
    },
  },
};

export { heard };
