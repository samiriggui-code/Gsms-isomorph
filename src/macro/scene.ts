import { EmailDraft } from './sdk/entities/email/draft';
import { AgentSession } from './sdk/entities/agent-sessions/agent-session';
import { CalendarEvent } from './sdk/entities/calendar/event';
import { CallRecord } from './sdk/entities/calls/call-record';
import { Channel } from './sdk/entities/channels/channel';
import { Company } from './sdk/entities/crm/company';
import { Document } from './sdk/entities/documents/document';
import { EmailThread } from './sdk/entities/email/thread';
import { Initiative } from './sdk/entities/initiatives/initiative';
import { EntityMentionNamespace } from './sdk/entities/entity-mentions/namespace';
import { referenceFor } from './sdk/entities/reference-for';
import type { GraphicsDocument } from './canvas/graphics';
import { canvasReferenceTargets } from './canvas/references';
import { heard, memoryClient, patchWorkspace, snapshot } from './memory';
import { msg } from './mentions';

const canvasFile: GraphicsDocument = {
  rootId: 'canvas-root',
  items: {
    embed: {
      type: 'document',
      geometry: { documentId: 'pricing-doc', entityType: 'document' },
    },
  },
};

const documentId = [...canvasReferenceTargets(canvasFile)][0];
if (!documentId) throw new Error('The canvas has no document to mention');

const mentions = new EntityMentionNamespace(memoryClient);

export const call = new CallRecord('demo-call');
export const company = new Company('northwind');
export const demo = new CalendarEvent('demo-northwind');
export const onboarding = new CalendarEvent('onboarding');
export const task = new Initiative('send-pricing');
export const thread = new EmailThread('pricing-mail');
export const draft = new EmailDraft('pricing-mail');
export const agent = new AgentSession('claude');
export const channel = new Channel('deals');
export const pricingDoc = new Document(documentId, 'Northwind pricing.pdf');

const callRef = { type: 'call' as const, entity: call };
const companyRef = { type: 'crm_company' as const, entity: company };
const demoRef = { type: 'calendar_event' as const, entity: demo };
const onboardingRef = { type: 'calendar_event' as const, entity: onboarding };
const taskRef = { type: 'initiative' as const, entity: task };
const mailRef = { type: 'email_thread' as const, entity: thread };
const agentRef = { type: 'agent_session' as const, entity: agent };
const channelRef = { type: 'channel' as const, entity: channel };

let booted = false;
let joined = false;
let drafted = false;
let sent = false;

/** The call is already on the calendar. That mention is the first edge. */
export async function boot() {
  if (booted) return;
  booted = true;
  await mentions.create(demoRef, callRef);
}

/**
 * The call names the company, the pricing task and Thursday's onboarding.
 * Each fact is a mention. The agent session mentions those three sources.
 */
export async function join() {
  if (joined) return;
  joined = true;
  patchWorkspace({
    lines: heard,
    seats: 6,
    stage: 'Rollout',
    tasks: [{ title: 'Send pricing to Dana', meta: 'Jacob · Today · From the call' }],
  });
  await mentions.create(callRef, companyRef);
  await mentions.create(callRef, taskRef);
  await mentions.create(callRef, onboardingRef);
  await mentions.create(agentRef, callRef);
  await mentions.create(agentRef, companyRef);
  await mentions.create(agentRef, taskRef);
}

/** The draft body mentions the pricing document. The session mentions the thread. */
export async function compose() {
  if (drafted) return;
  drafted = true;
  if (!joined) await join();
  const rich = msg`Hi Dana, great talking today. Here’s pricing for your team of six, and you’re all set for Thursday’s onboarding at 10. ${pricingDoc}`;
  await draft.update({
    subject: 'Pricing for your team of six',
    bodyMarkdown: rich.content,
  });
  for (const mention of rich.mentions) {
    await mentions.create(mailRef, referenceFor(mention.entity_type, mention.entity_id));
  }
  await mentions.create(agentRef, mailRef);
}

/** Sending the draft posts the summary into #deals and mentions the thread there. */
export async function send() {
  if (sent) return;
  sent = true;
  if (!drafted) await compose();
  await draft.send();
  const rich = await channel.send(
    msg`Northwind is moving to 6 seats. The pricing draft is ready. ${pricingDoc}`,
  );
  for (const mention of rich.mentions) {
    await mentions.create(channelRef, referenceFor(mention.entity_type, mention.entity_id));
  }
  await mentions.create(mailRef, channelRef);
  patchWorkspace({
    notes: [
      ...snapshot.notes,
      { author: 'Julia', content: 'On it. Starting the rollout plan.' },
    ],
  });
}
