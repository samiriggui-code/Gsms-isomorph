import { BaseEdge, EdgeLabelRenderer, getSmoothStepPath, type EdgeProps } from '@xyflow/react';

/** A mention drawn as a thin elbow with a dot at each end and the relation name. */
export function MentionEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  label,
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
  const across = Math.abs(targetX - sourceX) > Math.abs(targetY - sourceY);
  const labelX = across ? sourceX + Math.sign(targetX - sourceX) * 46 : midX;
  const labelY = across ? sourceY : midY;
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
}
