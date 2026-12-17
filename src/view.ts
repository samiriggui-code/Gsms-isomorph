import type { Node } from '@xyflow/react';
import { catalog, specOf } from './catalog';
import type { Point, StoredMention } from './macro/memory';

/** Every entity, once, in the shared graph. */
export function allNodes(): Node[] {
  const positions: Record<string, Point> = {};
  let x = 24;
  let y = 24;
  let columnWidth = 0;
  for (const spec of catalog) {
    if (y > 24 && y + spec.height > 980) {
      x += columnWidth + 48;
      y = 24;
      columnWidth = 0;
    }
    positions[spec.id] = { x, y };
    y += spec.height + 18;
    columnWidth = Math.max(columnWidth, spec.width);
  }
  return catalog.map((spec) => ({
    id: spec.id,
    type: spec.type,
    position: positions[spec.id] ?? { x: 0, y: 0 },
    data: spec.data,
    draggable: true,
  }));
}

/** The clicked item and every entity a mention ties to its actions. */
export function actionsOf(item: string, mentions: readonly StoredMention[]) {
  const ids = new Set<string>([item]);
  for (const mention of mentions) {
    if (mention.source_entity_id === item) ids.add(mention.entity_id);
    if (mention.entity_id === item) ids.add(mention.source_entity_id);
  }
  return [...ids];
}

/** The records of one page, kept together. Home wraps; a short page stays one column. */
export function arrange(ids: readonly string[]): Record<string, Point> {
  const positions: Record<string, Point> = {};
  let x = 24;
  let y = 24;
  let columnWidth = 0;
  for (const id of ids) {
    const spec = specOf(id);
    const height = spec?.height ?? 80;
    const width = spec?.width ?? 200;
    if (y > 24 && y + height > 900) {
      x += columnWidth + 48;
      y = 24;
      columnWidth = 0;
    }
    positions[id] = { x, y };
    y += height + 18;
    columnWidth = Math.max(columnWidth, width);
  }
  return positions;
}

export function placedNodes(
  ids: readonly string[],
  positions: Record<string, Point>,
  saved: Record<string, Point> | undefined,
): Node[] {
  return ids.flatMap((id) => {
    const spec = specOf(id);
    if (!spec) return [];
    return [
      {
        id,
        type: spec.type,
        position: saved?.[id] ?? positions[id] ?? { x: 0, y: 0 },
        data: spec.data,
        draggable: true,
      },
    ];
  });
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
