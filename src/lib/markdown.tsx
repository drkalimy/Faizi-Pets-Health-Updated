import React from 'react';

/**
 * Safe, dependency-free Markdown renderer.
 *
 * Security model: raw HTML in the source is NEVER injected into the DOM.
 * Every text node is rendered through React (which escapes it), and link /
 * image URLs are allow-listed to http(s), mailto, tel, and relative paths.
 * Supports headings, paragraphs, bold/italic/strikethrough, inline code,
 * fenced code blocks, links, images, ordered/unordered lists, blockquotes,
 * horizontal rules and pipe tables — everything a clinic blog post needs.
 */

const SAFE_URL = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i;

function safeUrl(url: string): string | null {
  const trimmed = url.trim();
  return SAFE_URL.test(trimmed) ? trimmed : null;
}

let keySeq = 0;
const nextKey = () => `md-${keySeq++}`;

/** Render inline markdown (bold, italic, code, links, images) safely. */
export function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Order matters: images before links, bold before italic.
  const pattern =
    /(!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\))|(\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\))|(\*\*([^*]+)\*\*)|(__([^_]+)__)|(\*([^*]+)\*)|(_([^_]+)_)|(~~([^~]+)~~)|(`([^`]+)`)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));

    if (match[1]) {
      // image
      const src = safeUrl(match[3]);
      if (src) {
        nodes.push(
          <img
            key={nextKey()}
            src={src}
            alt={match[2] || ''}
            loading="lazy"
            decoding="async"
            className="my-4 w-full max-w-full rounded-2xl border border-slate-200 object-cover"
          />,
        );
      } else if (match[2]) {
        nodes.push(match[2]);
      }
    } else if (match[4]) {
      // link
      const href = safeUrl(match[6]);
      if (href) {
        const external = /^https?:\/\//i.test(href);
        nodes.push(
          <a
            key={nextKey()}
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="font-semibold text-[#0F2C59] underline decoration-[#92140C]/50 decoration-2 underline-offset-2 hover:text-[#92140C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#92140C] rounded-sm"
          >
            {renderInline(match[5])}
          </a>,
        );
      } else {
        nodes.push(match[5]);
      }
    } else if (match[7] || match[9]) {
      nodes.push(
        <strong key={nextKey()} className="font-bold text-slate-900">
          {renderInline(match[8] || match[10])}
        </strong>,
      );
    } else if (match[11] || match[13]) {
      nodes.push(<em key={nextKey()}>{renderInline(match[12] || match[14])}</em>);
    } else if (match[15]) {
      nodes.push(<del key={nextKey()}>{renderInline(match[16])}</del>);
    } else if (match[17]) {
      nodes.push(
        <code
          key={nextKey()}
          className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-[#92140C]"
        >
          {match[18]}
        </code>,
      );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

const headingClasses: Record<number, string> = {
  1: 'mt-10 mb-4 text-3xl sm:text-4xl font-black text-slate-900 font-outfit tracking-tight',
  2: 'mt-10 mb-3 text-2xl sm:text-3xl font-black text-slate-900 font-outfit tracking-tight',
  3: 'mt-8 mb-2.5 text-xl sm:text-2xl font-extrabold text-[#0F2C59] font-outfit',
  4: 'mt-6 mb-2 text-lg font-extrabold text-slate-900 font-outfit',
  5: 'mt-5 mb-2 text-base font-bold text-slate-900',
  6: 'mt-5 mb-2 text-sm font-bold uppercase tracking-wider text-slate-700',
};

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());
}

export function MarkdownContent({
  content,
  className = '',
}: {
  content: string;
  className?: string;
}) {
  const lines = (content || '').replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (/^```/.test(trimmed)) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i].trim())) {
        buf.push(lines[i]);
        i++;
      }
      i++; // closing fence
      blocks.push(
        <pre
          key={nextKey()}
          className="my-5 overflow-x-auto rounded-2xl bg-slate-900 p-4 text-sm leading-relaxed text-slate-100"
        >
          <code>{buf.join('\n')}</code>
        </pre>,
      );
      continue;
    }

    // Heading
    const heading = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;
      blocks.push(
        <Tag key={nextKey()} className={headingClasses[level]}>
          {renderInline(heading[2].replace(/\s+#+\s*$/, ''))}
        </Tag>,
      );
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(<hr key={nextKey()} className="my-8 border-slate-200" />);
      i++;
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(trimmed)) {
      const buf: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        buf.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(
        <blockquote
          key={nextKey()}
          className="my-5 rounded-r-2xl border-l-4 border-[#92140C] bg-red-50/60 px-5 py-4 text-slate-700 italic"
        >
          {renderInline(buf.join(' '))}
        </blockquote>,
      );
      continue;
    }

    // Table: header row + separator row
    if (
      trimmed.includes('|') &&
      i + 1 < lines.length &&
      /^\|?[\s:|-]+\|?$/.test(lines[i + 1].trim()) &&
      lines[i + 1].includes('-')
    ) {
      const header = splitTableRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim()) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      blocks.push(
        <div key={nextKey()} className="my-5 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0F2C59] text-white">
              <tr>
                {header.map((h, idx) => (
                  <th key={idx} className="px-4 py-3 font-bold">
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <tr key={r} className={r % 2 ? 'bg-slate-50' : 'bg-white'}>
                  {header.map((_, c) => (
                    <td key={c} className="border-t border-slate-100 px-4 py-3 text-slate-700">
                      {renderInline(row[c] || '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Lists (unordered / ordered, single level with indent flattening)
    const isUl = /^[-*+]\s+/.test(trimmed);
    const isOl = /^\d+[.)]\s+/.test(trimmed);
    if (isUl || isOl) {
      const items: string[] = [];
      while (i < lines.length) {
        const t = lines[i].trim();
        const m = isUl ? t.match(/^[-*+]\s+(.*)$/) : t.match(/^\d+[.)]\s+(.*)$/);
        if (!m) break;
        items.push(m[1]);
        i++;
      }
      const ListTag = isUl ? 'ul' : 'ol';
      blocks.push(
        <ListTag
          key={nextKey()}
          className={`my-4 space-y-2 pl-6 text-slate-700 leading-relaxed ${
            isUl ? 'list-disc marker:text-[#92140C]' : 'list-decimal marker:font-bold marker:text-[#0F2C59]'
          }`}
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ListTag>,
      );
      continue;
    }

    // Standalone image line
    if (/^!\[[^\]]*\]\([^)]+\)$/.test(trimmed)) {
      blocks.push(<div key={nextKey()}>{renderInline(trimmed)}</div>);
      i++;
      continue;
    }

    // Paragraph: gather until blank line or next block starter
    const buf: string[] = [trimmed];
    i++;
    while (i < lines.length) {
      const t = lines[i].trim();
      if (
        !t ||
        /^#{1,6}\s+/.test(t) ||
        /^[-*+]\s+/.test(t) ||
        /^\d+[.)]\s+/.test(t) ||
        /^>\s?/.test(t) ||
        /^```/.test(t) ||
        /^(-{3,}|\*{3,}|_{3,})$/.test(t)
      ) {
        break;
      }
      buf.push(t);
      i++;
    }
    blocks.push(
      <p key={nextKey()} className="my-4 text-base leading-relaxed text-slate-700 sm:text-[1.05rem]">
        {renderInline(buf.join(' '))}
      </p>,
    );
  }

  return <div className={className}>{blocks}</div>;
}
