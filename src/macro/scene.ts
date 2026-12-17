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

const helios = new Company('helios');
const meridian = new Company('meridian');
const atlas = new Company('atlas');
const claire = new Contact('claire');
const owen = new Contact('owen');
const ines = new Contact('ines');
const heliosProject = new Project('helios-project');
const meridianProject = new Project('meridian-project');
const atlasProject = new Project('atlas-project');
const heliosPipeline = new CrmPipeline('helios-pipeline');
const meridianPipeline = new CrmPipeline('meridian-pipeline');
const atlasPipeline = new CrmPipeline('atlas-pipeline');
const heliosCall = new CallRecord('helios-call');
const meridianCall = new CallRecord('meridian-call');
const atlasCall = new CallRecord('atlas-call');
const heliosChat = new Chat('helios-chat');
const meridianChat = new Chat('meridian-chat');
const atlasChat = new Chat('atlas-chat');
const heliosTask = new Initiative('helios-task');
const meridianTask = new Initiative('meridian-task');
const atlasTask = new Initiative('atlas-task');
const heliosMail = new EmailThread('helios-mail');
const meridianMail = new EmailThread('meridian-mail');
const atlasMail = new EmailThread('atlas-mail');
const heliosDoc = new Document('helios-doc', 'Helios MSA.pdf');
const heliosEvent = new CalendarEvent('helios-event');
const weekly = new CalendarEvent('weekly-sync');
const wins = new Channel('wins');
const support = new Channel('support');
const engSales = new Channel('eng-sales');
const meridianMsg = new Message('meridian-msg');
const atlasMsg = new Message('atlas-channel-msg');
const marc = new User('marc');
const sofia = new User('sofia');
const amir = new User('amir');
const lea = new User('lea');
const sam = new User('sam');
const julia = new User('julia');
const jacob = new User('jacob');
const success = new Team('success');
const product = new Team('product');
const sofiaChat = new Chat('sofia-chat');
const marcChat = new Chat('marc-chat');
const leaChat = new Chat('lea-chat');
const agentHelios = new AgentSession('agent-helios');
const agentMeridian = new AgentSession('agent-meridian');
const agentAtlas = new AgentSession('agent-atlas');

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

const link = async (
  source: { type: string; entity: { id: string } },
  target: { type: string; entity: { id: string } },
) => {
  await mentions.create(source as never, target as never);
};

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
    tasks: [
      { title: 'Send pricing to Dana', meta: 'Jacob · Today · From the call' },
      { title: 'Send MSA draft · Helios', meta: 'Amir · Fri · Discovery' },
      { title: 'Prepare QBR deck · Meridian', meta: 'Julia · Today · Renewal' },
      { title: 'Wire POS webhook · Atlas', meta: 'Sam · In progress · Pilot' },
    ],
    mail: {
      subject: 'Pricing for your team of six',
      body: 'Hi Dana, great talking today. Here’s pricing for your team of six, and you’re all set for Thursday’s onboarding at 10.',
      markdown: '',
      sent: true,
    },
    notes: [
      { author: 'Isomorph', content: 'Northwind is moving to 6 seats. The pricing draft is ready.' },
      { author: 'Julia', content: 'On it. Starting the rollout plan.' },
      { author: 'Marc', content: 'Helios wants 40 seats with lab compliance language.' },
      { author: 'Sofia', content: 'Deep-dive booked tomorrow 15:00 — bringing SE notes.' },
      { author: 'Amir', content: 'Meridian QBR: +30 seats on the table.' },
      { author: 'Léa', content: 'Atlas pilot live in 3 boutiques. POS sync next.' },
      { author: 'Sam', content: 'Pricing PR open — eng-sales please review.' },
    ],
  });

  // Northwind circuit
  await link(userRef, teamRef);
  await link(teamRef, projectRef);
  await link(projectRef, taskRef);
  await link(demoRef, callRef);
  await link(callRef, companyRef);
  await link(callRef, taskRef);
  await link(callRef, routineRef);
  await link(companyRef, contactRef);
  await link(companyRef, pipelineRef);
  await link(agentRef, callRef);
  await link(agentRef, companyRef);
  await link(agentRef, taskRef);
  await link(agentRef, mailRef);
  await link(mailRef, docMention);
  await link(mailRef, chatRef);
  await link(mailRef, channelRef);
  await link(channelRef, messageRef);
  await link(projectRef, databaseRef);
  await link(databaseRef, rowRef);
  await link(formRef, rowRef);
  await link(projectRef, pullRef);

  // Collaborators ↔ teams
  await link({ type: 'user', entity: jacob }, teamRef);
  await link({ type: 'user', entity: marc }, teamRef);
  await link({ type: 'user', entity: sofia }, teamRef);
  await link({ type: 'user', entity: julia }, { type: 'team', entity: success });
  await link({ type: 'user', entity: amir }, { type: 'team', entity: success });
  await link({ type: 'user', entity: lea }, { type: 'team', entity: success });
  await link({ type: 'user', entity: sam }, { type: 'team', entity: product });

  // Helios circuit
  await link({ type: 'crm_company', entity: helios }, { type: 'crm_contact', entity: claire });
  await link({ type: 'crm_company', entity: helios }, { type: 'crm_pipeline', entity: heliosPipeline });
  await link({ type: 'crm_company', entity: helios }, { type: 'project', entity: heliosProject });
  await link({ type: 'call', entity: heliosCall }, { type: 'crm_company', entity: helios });
  await link({ type: 'call', entity: heliosCall }, { type: 'initiative', entity: heliosTask });
  await link({ type: 'call', entity: heliosCall }, { type: 'calendar_event', entity: heliosEvent });
  await link({ type: 'user', entity: marc }, { type: 'call', entity: heliosCall });
  await link({ type: 'user', entity: sofia }, { type: 'call', entity: heliosCall });
  await link({ type: 'agent_session', entity: agentHelios }, { type: 'call', entity: heliosCall });
  await link({ type: 'agent_session', entity: agentHelios }, { type: 'crm_company', entity: helios });
  await link({ type: 'agent_session', entity: agentHelios }, { type: 'initiative', entity: heliosTask });
  await link({ type: 'agent_session', entity: agentHelios }, { type: 'email_thread', entity: heliosMail });
  await link({ type: 'email_thread', entity: heliosMail }, { type: 'document', entity: heliosDoc });
  await link({ type: 'email_thread', entity: heliosMail }, { type: 'chat', entity: heliosChat });
  await link({ type: 'project', entity: heliosProject }, { type: 'initiative', entity: heliosTask });

  // Meridian circuit
  await link({ type: 'crm_company', entity: meridian }, { type: 'crm_contact', entity: owen });
  await link({ type: 'crm_company', entity: meridian }, { type: 'crm_pipeline', entity: meridianPipeline });
  await link({ type: 'crm_company', entity: meridian }, { type: 'project', entity: meridianProject });
  await link({ type: 'call', entity: meridianCall }, { type: 'crm_company', entity: meridian });
  await link({ type: 'call', entity: meridianCall }, { type: 'initiative', entity: meridianTask });
  await link({ type: 'user', entity: julia }, { type: 'call', entity: meridianCall });
  await link({ type: 'user', entity: amir }, { type: 'call', entity: meridianCall });
  await link({ type: 'agent_session', entity: agentMeridian }, { type: 'call', entity: meridianCall });
  await link({ type: 'agent_session', entity: agentMeridian }, { type: 'crm_company', entity: meridian });
  await link({ type: 'agent_session', entity: agentMeridian }, { type: 'initiative', entity: meridianTask });
  await link({ type: 'email_thread', entity: meridianMail }, { type: 'chat', entity: meridianChat });
  await link({ type: 'email_thread', entity: meridianMail }, { type: 'channel', entity: wins });
  await link({ type: 'channel', entity: wins }, { type: 'channel_message', entity: meridianMsg });
  await link({ type: 'project', entity: meridianProject }, { type: 'initiative', entity: meridianTask });

  // Atlas circuit
  await link({ type: 'crm_company', entity: atlas }, { type: 'crm_contact', entity: ines });
  await link({ type: 'crm_company', entity: atlas }, { type: 'crm_pipeline', entity: atlasPipeline });
  await link({ type: 'crm_company', entity: atlas }, { type: 'project', entity: atlasProject });
  await link({ type: 'call', entity: atlasCall }, { type: 'crm_company', entity: atlas });
  await link({ type: 'call', entity: atlasCall }, { type: 'initiative', entity: atlasTask });
  await link({ type: 'user', entity: lea }, { type: 'call', entity: atlasCall });
  await link({ type: 'user', entity: sam }, { type: 'call', entity: atlasCall });
  await link({ type: 'chat', entity: atlasChat }, { type: 'crm_contact', entity: ines });
  await link({ type: 'channel', entity: support }, { type: 'channel_message', entity: atlasMsg });
  await link({ type: 'project', entity: atlasProject }, { type: 'initiative', entity: atlasTask });
  await link({ type: 'channel', entity: engSales }, { type: 'foreign_entity', entity: pullRequest });
  await link({ type: 'agent_session', entity: agentAtlas }, { type: 'call', entity: atlasCall });
  await link({ type: 'agent_session', entity: agentAtlas }, { type: 'crm_company', entity: atlas });
  await link({ type: 'agent_session', entity: agentAtlas }, { type: 'initiative', entity: atlasTask });
  await link({ type: 'email_thread', entity: atlasMail }, { type: 'chat', entity: atlasChat });
  await link({ type: 'call', entity: atlasCall }, { type: 'email_thread', entity: atlasMail });

  // Collab DMs + rituals
  await link({ type: 'user', entity: sofia }, { type: 'chat', entity: sofiaChat });
  await link({ type: 'user', entity: marc }, { type: 'chat', entity: marcChat });
  await link({ type: 'user', entity: lea }, { type: 'chat', entity: leaChat });
  await link({ type: 'calendar_event', entity: weekly }, teamRef);
  await link({ type: 'calendar_event', entity: weekly }, { type: 'team', entity: success });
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
