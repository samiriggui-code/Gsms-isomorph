import { EmailDraft } from './sdk/entities/email/draft';
import { AgentSession } from './sdk/entities/agent-sessions/agent-session';
import { CalendarEvent } from './sdk/entities/calendar/event';
import { CallRecord } from './sdk/entities/calls/call-record';
import { Channel } from './sdk/entities/channels/channel';
import { Message } from './sdk/entities/channels/message';
import { Chat } from './sdk/entities/chats/chat';
import { Company } from './sdk/entities/crm/company';
import { Contact } from './sdk/entities/crm/contact';
import { CrmPipeline } from './sdk/entities/crm/pipeline';
import { Database } from './sdk/entities/databases/database';
import { DatabaseRow } from './sdk/entities/databases/row';
import { Document } from './sdk/entities/documents/document';
import { EmailThread } from './sdk/entities/email/thread';
import { ForeignEntity } from './sdk/entities/foreign/foreign-entity';
import { Form } from './sdk/entities/forms/form';
import { Initiative } from './sdk/entities/initiatives/initiative';
import { Project } from './sdk/entities/projects/project';
import { Routine } from './sdk/entities/routines/routine';
import { Team } from './sdk/entities/teams/team';
import { User } from './sdk/entities/users/user';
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
export const task = new Initiative('send-pricing');
export const thread = new EmailThread('pricing-mail');
export const draft = new EmailDraft('pricing-mail');
export const agent = new AgentSession('claude');
export const channel = new Channel('deals');
export const pricingDoc = new Document(documentId, 'Northwind pricing.pdf');
export const user = new User('dana');
export const team = new Team('sales');
export const project = new Project('northwind-project');
export const contact = new Contact('dana-contact');
export const pipeline = new CrmPipeline('northwind-pipeline');
export const routine = new Routine('thursday');
export const database = new Database('pricing-db');
export const row = new DatabaseRow('seats-row');
export const form = new Form('intake');
export const chat = new Chat('dana-chat');
export const message = new Message('rollout-msg');
export const pullRequest = new ForeignEntity('pricing-pr');

const callRef = { type: 'call' as const, entity: call };
const companyRef = { type: 'crm_company' as const, entity: company };
const demoRef = { type: 'calendar_event' as const, entity: demo };
const taskRef = { type: 'initiative' as const, entity: task };
const docMention = { type: 'document' as const, entity: pricingDoc };
const mailRef = { type: 'email_thread' as const, entity: thread };
const agentRef = { type: 'agent_session' as const, entity: agent };
const channelRef = { type: 'channel' as const, entity: channel };
const userRef = { type: 'user' as const, entity: user };
const teamRef = { type: 'team' as const, entity: team };
const projectRef = { type: 'project' as const, entity: project };
const contactRef = { type: 'crm_contact' as const, entity: contact };
const pipelineRef = { type: 'crm_pipeline' as const, entity: pipeline };
const routineRef = { type: 'scheduled_action' as const, entity: routine };
const databaseRef = { type: 'database' as const, entity: database };
const rowRef = { type: 'database_row' as const, entity: row };
const formRef = { type: 'form' as const, entity: form };
const chatRef = { type: 'chat' as const, entity: chat };
const messageRef = { type: 'channel_message' as const, entity: message };
const pullRef = { type: 'foreign_entity' as const, entity: pullRequest };

let booted = false;
let joined = false;
let drafted = false;
let sent = false;

/** Every entity type, linked once, so the board shows what it can hold. */
export async function boot() {
  if (booted) return;
  booted = true;
  joined = true;
  drafted = true;
  sent = true;
  patchWorkspace({
    lines: heard,
    seats: 6,
    stage: 'Rollout',
    tasks: [{ title: 'Send pricing to Dana', meta: 'Jacob · Today · From the call' }],
    mail: {
      subject: 'Pricing for your team of six',
      body: 'Hi Dana, great talking today. Here’s pricing for your team of six, and you’re all set for Thursday’s onboarding at 10.',
      markdown: '',
      sent: true,
    },
    notes: [
      { author: 'Isomorph', content: 'Northwind is moving to 6 seats. The pricing draft is ready.' },
      { author: 'Julia', content: 'On it. Starting the rollout plan.' },
    ],
  });
  await mentions.create(userRef, teamRef);
  await mentions.create(teamRef, projectRef);
  await mentions.create(projectRef, taskRef);
  await mentions.create(demoRef, callRef);
  await mentions.create(callRef, companyRef);
  await mentions.create(callRef, taskRef);
  await mentions.create(callRef, routineRef);
  await mentions.create(companyRef, contactRef);
  await mentions.create(companyRef, pipelineRef);
  await mentions.create(agentRef, callRef);
  await mentions.create(agentRef, companyRef);
  await mentions.create(agentRef, taskRef);
  await mentions.create(agentRef, mailRef);
  await mentions.create(mailRef, docMention);
  await mentions.create(mailRef, chatRef);
  await mentions.create(mailRef, channelRef);
  await mentions.create(channelRef, messageRef);
  await mentions.create(projectRef, databaseRef);
  await mentions.create(databaseRef, rowRef);
  await mentions.create(formRef, rowRef);
  await mentions.create(projectRef, pullRef);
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
  await mentions.create(callRef, routineRef);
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
