import { memo } from 'react';
import { BaseEdge, EdgeLabelRenderer, getSmoothStepPath, type EdgeProps } from '@xyflow/react';

/** A mention drawn as a thin elbow with a dot at each end and the relation name. */
export const MentionEdge = memo(function MentionEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  label,
  data,
}: EdgeProps) {
  const [path, midX, midY] = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    borderRadius: 16,
  });
  const near = (data as { near?: string } | undefined)?.near;
  const direction = Math.sign(targetX - sourceX || 1);
  const labelX = near === 'source' ? sourceX + direction * 44 : near === 'target' ? targetX - direction * 44 : midX;
  const labelY = near === 'source' ? sourceY : near === 'target' ? targetY : midY;
  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        style={{ stroke: '#b7b1a6', strokeWidth: 1.25, pointerEvents: 'none' }}
      />
      <circle cx={sourceX} cy={sourceY} r="2.5" fill="#8d877c" />
      <circle cx={targetX} cy={targetY} r="2.5" fill="#8d877c" />
      {label ? (
        <EdgeLabelRenderer>
          <div
            className="nodrag nopan pointer-events-none absolute rounded bg-[#f4f0e8] px-1.5 text-[11px] font-medium text-[#8a847a]"
            style={{ transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)` }}
          >
            {label}
          </div>
        </EdgeLabelRenderer>
      ) : null}
    </>
  );
});
