import React from 'react';

/**
 * Minimal Markdown renderer for project write-ups stored in Supabase.
 * Supports `### headings`, `- bullets`, `1. numbered` lists, paragraphs and
 * **bold**. Renders React elements, so no HTML string injection.
 */

function inline(text: string, keyBase: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={`${keyBase}-${i}`} className="font-semibold text-label">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={`${keyBase}-${i}`}>{part}</React.Fragment>
    )
  );
}

type Block =
  | { kind: 'h'; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'ul' | 'ol'; items: string[] };

function parse(source: string): Block[] {
  const blocks: Block[] = [];
  let para: string[] = [];

  const flushPara = () => {
    if (para.length) {
      blocks.push({ kind: 'p', text: para.join(' ') });
      para = [];
    }
  };

  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    const heading = line.match(/^#{1,6}\s+(.*)$/);
    const bullet = line.match(/^[-*]\s+(.*)$/);
    const numbered = line.match(/^\d+\.\s+(.*)$/);

    if (!line) {
      flushPara();
    } else if (heading) {
      flushPara();
      blocks.push({ kind: 'h', text: heading[1] });
    } else if (bullet || numbered) {
      flushPara();
      const kind = bullet ? 'ul' : 'ol';
      const text = (bullet ?? numbered)![1];
      const last = blocks[blocks.length - 1];
      if (last && last.kind === kind) last.items.push(text);
      else blocks.push({ kind, items: [text] });
    } else {
      para.push(line);
    }
  }
  flushPara();
  return blocks;
}

export function Markdown({ source }: { source: string }) {
  return (
    <>
      {parse(source).map((block, i) => {
        const key = `b${i}`;
        switch (block.kind) {
          case 'h':
            return (
              <h2 key={key} className="text-title-3 text-label mt-10 first:mt-0">
                {inline(block.text, key)}
              </h2>
            );
          case 'p':
            return (
              <p key={key} className="mt-4">
                {inline(block.text, key)}
              </p>
            );
          case 'ul':
          case 'ol': {
            const List = block.kind;
            return (
              <List
                key={key}
                className={`mt-4 space-y-2 pl-5 ${block.kind === 'ul' ? 'list-disc' : 'list-decimal'} marker:text-label-2`}
              >
                {block.items.map((item, j) => (
                  <li key={`${key}-${j}`} className="pl-1">
                    {inline(item, `${key}-${j}`)}
                  </li>
                ))}
              </List>
            );
          }
        }
      })}
    </>
  );
}
