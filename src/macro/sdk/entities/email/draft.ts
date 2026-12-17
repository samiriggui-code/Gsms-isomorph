import { patchWorkspace, snapshot } from '../../../memory';
import { plainText } from '../../../mentions';

/** A draft. `update` saves content. `send` is a separate step, as in Macro. */
export class EmailDraft {
  constructor(readonly id: string) {}

  async update(options: { subject: string; bodyMarkdown: string }): Promise<void> {
    patchWorkspace({
      mail: {
        subject: options.subject,
        body: plainText(options.bodyMarkdown),
        markdown: options.bodyMarkdown,
        sent: snapshot.mail?.sent ?? false,
      },
    });
  }

  async send(): Promise<void> {
    const mail = snapshot.mail;
    if (!mail) return;
    patchWorkspace({ mail: { ...mail, sent: true } });
  }
}
