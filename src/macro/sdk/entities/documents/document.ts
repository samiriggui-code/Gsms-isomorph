import { wrapXml, type MentionPart } from '../../../mentions';

/** A document handle. `toMention` matches Macro's document chip. */
export class Document {
  constructor(
    readonly id: string,
    readonly name = '',
  ) {}

  toMention(): MentionPart {
    return {
      tag: wrapXml('m-document-mention', {
        documentId: this.id,
        documentName: this.name,
        blockName: 'pdf',
        blockParams: {},
      }),
      mention: { entity_type: 'document', entity_id: this.id },
    };
  }
}
