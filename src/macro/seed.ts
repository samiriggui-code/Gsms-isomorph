import type { GraphicsDocument } from './canvas/graphics';
import { canvasReferenceTargets } from './canvas/references';
import { memoryClient } from './memory';
import { AgentSession } from './sdk/entities/agent-sessions/agent-session';
import { CalendarEvent } from './sdk/entities/calendar/event';
import { CallRecord } from './sdk/entities/calls/call-record';
import { Channel } from './sdk/entities/channels/channel';
import { Company } from './sdk/entities/crm/company';
import { Contact } from './sdk/entities/crm/contact';
import { CrmPipeline } from './sdk/entities/crm/pipeline';
import { Database } from './sdk/entities/databases/database';
import { Document } from './sdk/entities/documents/document';
import { EmailThread } from './sdk/entities/email/thread';
import { Initiative } from './sdk/entities/initiatives/initiative';
import { EntityMentionNamespace } from './sdk/entities/entity-mentions/namespace';
import type { EntityReference } from './sdk/entities/reference';

const mentions = new EntityMentionNamespace(memoryClient);

const call: EntityReference = { type: 'call', entity: new CallRecord('demo-call') };
const company: EntityReference = { type: 'crm_company', entity: new Company('northwind') };
const contact: EntityReference = { type: 'crm_contact', entity: new Contact('dana') };
const event: EntityReference = {
  type: 'calendar_event',
  entity: new CalendarEvent('demo-northwind'),
};
const task: EntityReference = { type: 'initiative', entity: new Initiative('send-pricing') };
const mail: EntityReference = { type: 'email_thread', entity: new EmailThread('pricing-mail') };
const channel: EntityReference = { type: 'channel', entity: new Channel('deals') };
const agent: EntityReference = { type: 'agent_session', entity: new AgentSession('draft-mail') };
const pipeline: EntityReference = { type: 'crm_pipeline', entity: new CrmPipeline('rollout') };
const database: EntityReference = { type: 'database', entity: new Database('accounts') };

/** Canvas file whose embedded documents become graph targets. */
const canvasFile: GraphicsDocument = {
  rootId: 'canvas-root',
  items: {
    embed: {
      type: 'document',
      geometry: { documentId: 'pricing-doc', entityType: 'document' },
    },
  },
};

let started = false;

/** Record the workspace links with the copied mention function. */
export async function seedMentions() {
  if (started) return;
  started = true;
  await mentions.create(event, call);
  await mentions.create(call, company);
  await mentions.create(call, contact);
  await mentions.create(call, task);
  await mentions.create(mail, contact);
  await mentions.create(mail, channel);
  await mentions.create(channel, task);
  await mentions.create(agent, mail);
  await mentions.create(agent, task);
  await mentions.create(pipeline, company);
  await mentions.create(database, company);
  for (const documentId of canvasReferenceTargets(canvasFile)) {
    await mentions.create(
      { type: 'document', entity: new Document('canvas-board') },
      { type: 'document', entity: new Document(documentId) },
    );
  }
}
