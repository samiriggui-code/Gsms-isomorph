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

/** The chosen item on the left. Its linked entities emerge on the right. */
export function pack(ids: readonly string[], selected: string): Record<string, Point> {
  const positions: Record<string, Point> = { [selected]: { x: 24, y: 24 } };
  let y = 24;
  const x = (specOf(selected)?.width ?? 220) + 140;
  for (const id of ids) {
    if (id === selected) continue;
    positions[id] = { x, y };
    y += (specOf(id)?.height ?? 80) + 32;
  }
  return positions;
}

export function graphNodes(
  ids: readonly string[],
  selected: string,
  saved: Record<string, Point> | undefined,
): Node[] {
  const fresh = pack(ids, selected);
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
