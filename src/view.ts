import type { Node } from '@xyflow/react';
import { specOf } from './catalog';
import type { Point, StoredMention } from './macro/memory';

/** The clicked item and every entity a mention ties to its actions. */
export function actionsOf(item: string, mentions: readonly StoredMention[]) {
  const ids = new Set<string>([item]);
  for (const mention of mentions) {
    if (mention.source_entity_id === item) ids.add(mention.entity_id);
    if (mention.entity_id === item) ids.add(mention.source_entity_id);
  }
  return [...ids];
}

/** One placement for the whole graph. A saved layout replaces this. */
export function pack(ids: readonly string[]): Record<string, Point> {
  const positions: Record<string, Point> = {};
  let x = 24;
  let y = 24;
  let columnWidth = 0;
  for (const id of ids) {
    const height = specOf(id)?.height ?? 80;
    const width = specOf(id)?.width ?? 220;
    if (y > 24 && y + height > 820) {
      x += columnWidth + 72;
      y = 24;
      columnWidth = 0;
    }
    positions[id] = { x, y };
    y += height + 28;
    columnWidth = Math.max(columnWidth, width);
  }
  return positions;
}

export function graphNodes(
  ids: readonly string[],
  saved: Record<string, Point> | undefined,
): Node[] {
  const fresh = pack(ids);
  return ids.flatMap((id) => {
    const spec = specOf(id);
    if (!spec) return [];
    return [
      {
        id,
        type: spec.type,
        position: saved?.[id] ?? fresh[id] ?? { x: 0, y: 0 },
        data: spec.data,
        draggable: true,
      },
    ];
  });
}
