import type { Edge } from '@xyflow/react';
import type { StoredMention } from './macro/memory';

type Link = {
  label: string;
  sourceHandle: string;
  targetHandle: string;
  source?: string;
  target?: string;
  near?: 'source' | 'target';
};

/** One drawn line per circuit mention. Agent context stays on the session as chips. */
const links: Record<string, Link> = {
  'dana>sales': { label: 'Team', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'sales>northwind-project': { label: 'Project', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'northwind-project>send-pricing': { label: 'Initiative', sourceHandle: 'down', targetHandle: 'up' },
  'demo-northwind>demo-call': { label: 'Calls', sourceHandle: 'out', targetHandle: 'in' },
  'demo-call>northwind': { label: 'CRM', sourceHandle: 'seats', targetHandle: 'in', near: 'source' },
  'demo-call>send-pricing': { label: 'Tasks', sourceHandle: 'pricing', targetHandle: 'in', near: 'source' },
  'demo-call>thursday': { label: 'Routine', sourceHandle: 'thursday', targetHandle: 'in', near: 'source' },
  'claude>demo-call': {
    label: 'Agents',
    source: 'demo-call',
    target: 'claude',
    sourceHandle: 'down',
    targetHandle: 'in',
  },
  'claude>pricing-mail': { label: 'Email', sourceHandle: 'out', targetHandle: 'in' },
  'pricing-mail>pricing-doc': { label: 'Docs', sourceHandle: 'docs', targetHandle: 'in' },
  'pricing-mail>dana-chat': { label: 'Chat', sourceHandle: 'chat', targetHandle: 'in', near: 'source' },
  'pricing-mail>deals': { label: 'Channel', sourceHandle: 'channel', targetHandle: 'in', near: 'source' },
  'deals>rollout-msg': { label: 'Message', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'northwind>dana-contact': { label: 'Contact', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'northwind>northwind-pipeline': { label: 'Pipeline', sourceHandle: 'down', targetHandle: 'up' },
  'northwind-project>pricing-db': { label: 'Database', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'pricing-db>seats-row': { label: 'Row', sourceHandle: 'down', targetHandle: 'up' },
  'intake>seats-row': { label: 'Form', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'northwind-project>pricing-pr': { label: 'PR', sourceHandle: 'out', targetHandle: 'in', near: 'target' },
  'helios>claire': { label: 'Contact', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'helios>helios-pipeline': { label: 'Pipeline', sourceHandle: 'down', targetHandle: 'up' },
  'helios>helios-project': { label: 'Project', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'helios-call>helios': { label: 'CRM', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'helios-call>helios-task': { label: 'Tasks', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'meridian>owen': { label: 'Contact', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'meridian>meridian-pipeline': { label: 'Pipeline', sourceHandle: 'down', targetHandle: 'up' },
  'meridian-call>meridian': { label: 'CRM', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'atlas>ines': { label: 'Contact', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'atlas>atlas-pipeline': { label: 'Pipeline', sourceHandle: 'down', targetHandle: 'up' },
  'atlas-call>atlas': { label: 'CRM', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'wins>meridian-msg': { label: 'Message', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
  'support>atlas-channel-msg': { label: 'Message', sourceHandle: 'out', targetHandle: 'in', near: 'source' },
};

const fallback: Link = { label: 'Lien', sourceHandle: 'out', targetHandle: 'in' };

export function mentionEdges(mentions: readonly StoredMention[]): Edge[] {
  return mentions.flatMap((mention) => {
    const link = links[`${mention.source_entity_id}>${mention.entity_id}`] ?? {
      ...fallback,
      label: mention.entity_type.replaceAll('_', ' '),
    };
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
