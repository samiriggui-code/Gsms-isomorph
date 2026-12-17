import { useSyncExternalStore } from 'react';
import type { PageId } from '../pages';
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
  /** Which page is open. The entities stay in one store. */
  page: PageId;
  /** The item whose actions are drawn. Null is the page's global screen. */
  selected: string | null;
  /** Previous items, so the screen can return to the global or to a parent entity. */
  trail: string[];
  /** Positions kept per action graph, so one item's layout is not another's. */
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
  selected: null,
  trail: [],
  layouts: db.layouts,
  sessionUserId: db.sessionUserId,
};

export function setPage(page: PageId) {
  if (snapshot.page === page && snapshot.selected === null) return;
  snapshot = { ...snapshot, page, selected: null, trail: [] };
  publish();
}

export function selectItem(id: string) {
  if (snapshot.selected === id) return;
  const trail = snapshot.selected ? [...snapshot.trail, snapshot.selected].slice(-16) : snapshot.trail;
  snapshot = { ...snapshot, selected: id, trail };
  publish();
}

export function goBack() {
  if (!snapshot.selected) return;
  const trail = snapshot.trail.slice();
  const previous = trail.pop() ?? null;
  snapshot = { ...snapshot, selected: previous, trail };
  publish();
}

export function signIn(email: string, password: string) {
  const user = matchUser(db, email, password);
  if (!user) return false;
  snapshot = { ...snapshot, sessionUserId: user.id };
  publish();
  return true;
}

export function signOut() {
  snapshot = { ...snapshot, sessionUserId: null, page: 'home', selected: null, trail: [] };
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

function publish(refreshMentions = false) {
  if (refreshMentions) snapshot = { ...snapshot, mentions: mentions.slice() };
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

/** A node reads one stable field. A layout change does not render it again. */
export function useMacroSelect<T>(select: (state: Snapshot) => T) {
  return useSyncExternalStore(
    subscribeMentions,
    () => select(snapshot),
    () => select(snapshot),
  );
}

let seq = 0;

/** In-memory storage client. The copied create/delete functions call this. */
export const memoryClient: MacroClient = {
  storage: {
    async createEntityMention(args) {
      const row: StoredMention = { id: `men_${++seq}`, ...args.body };
      mentions.push(row);
      publish(true);
      return { data: { id: row.id } };
    },
    async deleteEntityMention(args) {
      const index = mentions.findIndex((row) => row.id === args.path.mention_id);
      if (index >= 0) mentions.splice(index, 1);
      publish(true);
      return { data: {} };
    },
  },
};

export { heard };
