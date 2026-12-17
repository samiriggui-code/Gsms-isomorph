import type { EntityReference } from './reference';
import { AgentSession } from './agent-sessions/agent-session';
import { CalendarEvent } from './calendar/event';
import { CallRecord } from './calls/call-record';
import { Channel } from './channels/channel';
import { Company } from './crm/company';
import { Document } from './documents/document';
import { EmailThread } from './email/thread';
import { Initiative } from './initiatives/initiative';

/** Rebuild a typed reference from a mention record's type and id. */
export function referenceFor(type: string, id: string): EntityReference {
  switch (type) {
    case 'document':
      return { type, entity: new Document(id) };
    case 'calendar_event':
      return { type, entity: new CalendarEvent(id) };
    case 'call':
      return { type, entity: new CallRecord(id) };
    case 'crm_company':
      return { type, entity: new Company(id) };
    case 'initiative':
      return { type, entity: new Initiative(id) };
    case 'email_thread':
      return { type, entity: new EmailThread(id) };
    case 'agent_session':
      return { type, entity: new AgentSession(id) };
    case 'channel':
      return { type, entity: new Channel(id) };
    default:
      throw new Error(`No entity for mention type ${type}`);
  }
}
