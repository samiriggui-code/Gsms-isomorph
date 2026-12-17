import type { MacroClient } from './sdk/utils/client';

export type StoredMention = {
  id: string;
  source_entity_id: string;
  source_entity_type: string;
  entity_id: string;
  entity_type: string;
};

const mentions: StoredMention[] = [];
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

export function listMentions(): readonly StoredMention[] {
  return mentions;
}

export function subscribeMentions(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

let seq = 0;

/** In-memory storage client. The copied create/delete functions call this. */
export const memoryClient: MacroClient = {
  storage: {
    async createEntityMention(args) {
      const row: StoredMention = { id: `men_${++seq}`, ...args.body };
      mentions.push(row);
      emit();
      return { data: { id: row.id } };
    },
    async deleteEntityMention(args) {
      const index = mentions.findIndex((row) => row.id === args.path.mention_id);
      if (index >= 0) mentions.splice(index, 1);
      emit();
      return { data: {} };
    },
  },
};
