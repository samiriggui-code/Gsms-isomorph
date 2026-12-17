import type { GraphicsDocument } from './canvas/graphics';
import { canvasReferenceTargets } from './canvas/references';
import { memoryClient } from './memory';
import { CalendarEvent } from './sdk/entities/calendar/event';
import { CallRecord } from './sdk/entities/calls/call-record';
import { Channel } from './sdk/entities/channels/channel';
import { Company } from './sdk/entities/crm/company';
import { Document } from './sdk/entities/documents/document';
import { EmailThread } from './sdk/entities/email/thread';
import { Initiative } from './sdk/entities/initiatives/initiative';
import { EntityMentionNamespace } from './sdk/entities/entity-mentions/namespace';
import type { EntityReference } from './sdk/entities/reference';

const mentions = new EntityMentionNamespace(memoryClient);

const call: EntityReference = { type: 'call', entity: new CallRecord('demo-call') };
const company: EntityReference = { type: 'crm_company', entity: new Company('northwind') };
const event: EntityReference = {
  type: 'calendar_event',
  entity: new CalendarEvent('demo-northwind'),
};
const task: EntityReference = { type: 'initiative', entity: new Initiative('send-pricing') };
const mail: EntityReference = { type: 'email_thread', entity: new EmailThread('pricing-mail') };
const channel: EntityReference = { type: 'channel', entity: new Channel('deals') };

const canvasFile: GraphicsDocument = {
  rootId: 'canvas-root',
  items: {
    embed: {
      type: 'document',
      geometry: { documentId: 'pricing-doc', entityType: 'document' },
    },
  },
};

/** Document ids embedded on the canvas. The mail card lists them. */
export const referencedDocs = [...canvasReferenceTargets(canvasFile)];

let started = false;

/** The pub graph, stored with the copied mention function. */
export async function seedMentions() {
  if (started) return;
  started = true;
  await mentions.create(event, call);
  await mentions.create(call, company);
  await mentions.create(call, task);
  await mentions.create(task, mail);
  await mentions.create(mail, channel);
  for (const documentId of referencedDocs) {
    await mentions.create(mail, { type: 'document', entity: new Document(documentId) });
  }
}
