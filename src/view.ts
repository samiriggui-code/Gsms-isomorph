import type { Node } from '@xyflow/react';
import { specOf } from './catalog';
import type { Point, StoredMention } from './macro/memory';

/** The focus plus every entity a mention ties to it. */
export function neighborhood(focus: string, mentions: readonly StoredMention[]) {
  const ids = new Set<string>([focus]);
  for (const mention of mentions) {
    if (mention.source_entity_id === focus) ids.add(mention.entity_id);
    if (mention.entity_id === focus) ids.add(mention.source_entity_id);
  }
  return [...ids];
}

/** Pack a page's cards into columns. A saved layout replaces this. */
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

export function pageNodes(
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

/** Focus on the left, each related entity stacked on the right. */
export function arrange(focus: string, ids: string[]): Record<string, Point> {
  const positions: Record<string, Point> = { [focus]: { x: 24, y: 24 } };
  let y = 24;
  const x = (specOf(focus)?.width ?? 220) + 140;
  for (const id of ids) {
    if (id === focus) continue;
    positions[id] = { x, y };
    y += (specOf(id)?.height ?? 80) + 28;
  }
  return positions;
}

export function viewNodes(
  focus: string,
  mentions: readonly StoredMention[],
  saved: Record<string, Point> | undefined,
): Node[] {
  const ids = neighborhood(focus, mentions);
  const fresh = arrange(focus, ids);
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
