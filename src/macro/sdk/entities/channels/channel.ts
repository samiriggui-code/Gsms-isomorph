import { patchWorkspace, snapshot } from '../../../memory';
import { toBody, wrapXml, type MentionPart, type RichMessage } from '../../../mentions';

/** A channel. `send` posts the body; the caller stores mention chips separately. */
export class Channel {
  constructor(readonly id: string) {}

  toMention(): MentionPart {
    return {
      tag: wrapXml('m-document-mention', {
        documentId: this.id,
        documentName: '',
        blockName: 'channel',
        blockParams: {},
      }),
      mention: { entity_type: 'channel', entity_id: this.id },
    };
  }

  /** Post a message and return it so its chips can be stored as mentions. */
  async send(body: string | RichMessage): Promise<RichMessage> {
    const rich = toBody(body);
    patchWorkspace({
      notes: [...snapshot.notes, { author: 'Isomorph', content: rich.content }],
    });
    return rich;
  }
}
