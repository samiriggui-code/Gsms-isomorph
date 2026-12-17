/** Mention wire format copied from Macro's `msg` / `wrapXml`. */

export type SimpleMention = {
  entity_type: string;
  entity_id: string;
};

export interface MentionPart {
  tag: string;
  mention?: SimpleMention;
}

export interface Mentionable {
  toMention(): MentionPart;
}

export interface RichMessage {
  content: string;
  mentions: SimpleMention[];
}

const TAG_JSON_ESCAPES: Record<string, string> = {
  '<': '\\u003c',
  '>': '\\u003e',
  '&': '\\u0026',
};

/** Serialize a mention node to its `<tag>{json}</tag>` wire form. */
export function wrapXml(tag: string, data: unknown): string {
  const json = JSON.stringify(data).replace(
    /[<>&]/g,
    (char) => TAG_JSON_ESCAPES[char] ?? char,
  );
  return `<${tag}>${json}</${tag}>`;
}

function isMentionable(value: unknown): value is Mentionable {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as Mentionable).toMention === 'function'
  );
}

type Interpolation = Mentionable | string | number;

/** Compose a rich message. Each mention writes its tag and its mention record. */
export function msg(
  strings: TemplateStringsArray,
  ...values: Interpolation[]
): RichMessage {
  let content = '';
  const mentions: SimpleMention[] = [];
  for (const [i, string] of strings.entries()) {
    content += string;
    const value = values[i];
    if (value === undefined) continue;
    if (isMentionable(value)) {
      const part = value.toMention();
      content += part.tag;
      if (part.mention !== undefined) mentions.push(part.mention);
    } else {
      content += String(value);
    }
  }
  const seen = new Set<string>();
  return {
    content,
    mentions: mentions.filter((mention) => {
      const key = `${mention.entity_type}:${mention.entity_id}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }),
  };
}

export function toBody(body: string | RichMessage): RichMessage {
  return typeof body === 'string' ? { content: body, mentions: [] } : body;
}

/** Drop mention tags so a card can show the sentence around them. */
export function plainText(content: string) {
  return content
    .replace(/<m-[\w-]+>[\s\S]*?<\/m-[\w-]+>/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}
