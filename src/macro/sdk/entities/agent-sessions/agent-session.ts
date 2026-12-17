import { wrapXml, type MentionPart } from '../../../mentions';

/** An agent session. The chip is `<m-agent-session-mention>`. */
export class AgentSession {
  constructor(readonly id: string) {}

  toMention(): MentionPart {
    return {
      tag: wrapXml('m-agent-session-mention', { id: this.id, label: '' }),
      mention: { entity_type: 'agent_session', entity_id: this.id },
    };
  }
}
