import type { EntityReference } from './reference';
import { AgentSession } from './agent-sessions/agent-session';
import { CalendarEvent } from './calendar/event';
import { CallRecord } from './calls/call-record';
import { Channel } from './channels/channel';
import { Message } from './channels/message';
import { Chat } from './chats/chat';
import { Company } from './crm/company';
import { Contact } from './crm/contact';
import { CrmPipeline } from './crm/pipeline';
import { Database } from './databases/database';
import { DatabaseRow } from './databases/row';
import { Document } from './documents/document';
import { EmailThread } from './email/thread';
import { ForeignEntity } from './foreign/foreign-entity';
import { Form } from './forms/form';
import { Initiative } from './initiatives/initiative';
import { Project } from './projects/project';
import { Routine } from './routines/routine';
import { Team } from './teams/team';
import { User } from './users/user';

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
    case 'user':
      return { type, entity: new User(id) };
    case 'team':
      return { type, entity: new Team(id) };
    case 'chat':
      return { type, entity: new Chat(id) };
    case 'channel_message':
      return { type, entity: new Message(id) };
    case 'project':
      return { type, entity: new Project(id) };
    case 'foreign_entity':
      return { type, entity: new ForeignEntity(id) };
    case 'crm_contact':
      return { type, entity: new Contact(id) };
    case 'crm_pipeline':
      return { type, entity: new CrmPipeline(id) };
    case 'scheduled_action':
      return { type, entity: new Routine(id) };
    case 'database':
      return { type, entity: new Database(id) };
    case 'database_row':
      return { type, entity: new DatabaseRow(id) };
    case 'form':
      return { type, entity: new Form(id) };
    default:
      throw new Error(`No entity for mention type ${type}`);
  }
}
