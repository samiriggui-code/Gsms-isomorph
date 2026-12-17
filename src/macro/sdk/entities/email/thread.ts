import { wrapXml, type MentionPart } from '../../../mentions';

/**
 * An email thread. The chip carries no mention record: posting a thread
 * never shares it with a channel.
 */
export class EmailThread {
  constructor(readonly id: string) {}

  toMention(): MentionPart {
    return {
      tag: wrapXml('m-document-mention', {
        documentId: this.id,
        documentName: '',
        blockName: 'email',
        blockParams: {},
      }),
    };
  }
}
