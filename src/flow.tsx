import { useEffect } from 'react';
import { ReactFlow, useReactFlow, type NodeTypes } from '@xyflow/react';
import { MentionEdge } from './MentionEdge';
import {
  AgentNode,
  CalendarNode,
  CallNode,
  ChannelNode,
  CompanyNode,
  DocNode,
  EntityNode,
  MailNode,
  SignInNode,
  TaskNode,
} from './nodes';

export const nodeTypes = {
  calendar: CalendarNode,
  call: CallNode,
  company: CompanyNode,
  task: TaskNode,
  agent: AgentNode,
  mail: MailNode,
  doc: DocNode,
  channel: ChannelNode,
  entity: EntityNode,
  signin: SignInNode,
} satisfies NodeTypes;

export const edgeTypes = { mention: MentionEdge };
export const noEdges: never[] = [];

export function Fit({ signature }: { signature: string }) {
  const { fitView } = useReactFlow();
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const narrow = window.matchMedia('(max-width: 767px)').matches;
      void fitView({ padding: narrow ? 0.28 : 0.14, duration: 220 });
    });
    return () => cancelAnimationFrame(frame);
  }, [signature, fitView]);
  return null;
}

export { ReactFlow };
