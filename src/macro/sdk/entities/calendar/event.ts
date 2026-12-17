import { wrapXml, type MentionPart } from '../../../mentions';

/** A calendar event. The chip uses the document mention tag with block `calendar`. */
export class CalendarEvent {
  constructor(readonly id: string) {}

  toMention(): MentionPart {
    return {
      tag: wrapXml('m-document-mention', {
        documentId: this.id,
        documentName: '',
        blockName: 'calendar',
        blockParams: {},
      }),
      mention: { entity_type: 'calendar_event', entity_id: this.id },
    };
  }
}
