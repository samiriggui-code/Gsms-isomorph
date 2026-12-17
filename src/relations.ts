import type { Edge } from '@xyflow/react';
import type { StoredMention } from './macro/memory';

type Link = {
  label: string;
  sourceHandle: string;
  targetHandle: string;
  /** Set when the line should run opposite the stored mention. */
  source?: string;
  target?: string;
  /** Keep the name on the stub that leaves the source row. */
  near?: 'source';
};

/**
 * Which stored mentions become a line, and which row they leave.
 * Agent context mentions stay chips on the session. A channel chip stays in the message.
 */
const links: Record<string, Link> = {
  'demo-northwind>demo-call': {
    label: 'Calls',
    sourceHandle: 'out',
    targetHandle: 'in',
  },
  'demo-call>northwind': {
    label: 'CRM',
    sourceHandle: 'seats',
    targetHandle: 'in',
    near: 'source',
  },
  'demo-call>send-pricing': {
    label: 'Tasks',
    sourceHandle: 'pricing',
    targetHandle: 'in',
    near: 'source',
  },
  'demo-call>onboarding': {
    label: 'Scheduling',
    sourceHandle: 'thursday',
    targetHandle: 'in',
    near: 'source',
  },
  'claude>demo-call': {
    label: 'Agents',
    source: 'demo-call',
    target: 'claude',
    sourceHandle: 'down',
    targetHandle: 'in',
  },
  'claude>pricing-mail': {
    label: 'Email',
    sourceHandle: 'out',
    targetHandle: 'in',
  },
  'pricing-mail>pricing-doc': {
    label: 'Docs',
    sourceHandle: 'docs',
    targetHandle: 'in',
  },
  'pricing-mail>deals': {
    label: 'Chat',
    sourceHandle: 'chat',
    targetHandle: 'in',
  },
};

export function mentionEdges(mentions: readonly StoredMention[]): Edge[] {
  return mentions.flatMap((mention) => {
    const link = links[`${mention.source_entity_id}>${mention.entity_id}`];
    if (!link) return [];
    return [
      {
        id: mention.id,
        source: link.source ?? mention.source_entity_id,
        target: link.target ?? mention.entity_id,
        sourceHandle: link.sourceHandle,
        targetHandle: link.targetHandle,
        type: 'mention',
        label: link.label,
        data: { near: link.near },
      },
    ];
  });
}
