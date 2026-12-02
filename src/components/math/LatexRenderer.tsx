// src/components/math/LatexRenderer.tsx
'use client';

import React, { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { TextbookFigureFrame } from '@/components/textbook/TextbookFigureFrame';
import { TextbookFigureTheme } from '@/types/curriculum';

interface LatexRendererProps {
  math: string;
  displayMode?: boolean;
  className?: string;
}

export const LatexRenderer: React.FC<LatexRendererProps> = ({
  math,
  displayMode = false,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode,
        throwOnError: false,
        strict: false,
        trust: true,
      });
    } catch (err) {
      console.error('KaTeX rendering error:', err);
      return `<span class="text-rose-600 font-mono text-xs">${math}</span>`;
    }
  }, [math, displayMode]);

  if (displayMode) {
    return (
      <div
        className={`latex-display-block overflow-x-auto py-3 px-4 my-2.5 rounded border text-center select-all transition-colors ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`latex-inline-math select-all px-0.5 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

const MATH_SENTINEL_RE = /\uE000M(\d+)\uE001/g;

function renderFragmentWithMaths(
  raw: string,
  inlineMaths: string[],
  baseKey: string
): React.ReactNode {
  const out: React.ReactNode[] = [];
  const lines = raw.split('\n');
  lines.forEach((line, lineIdx) => {
    if (lineIdx > 0) {
      out.push(<br key={`${baseKey}-br-${lineIdx}`} />);
    }
    let pos = 0;
    let m: RegExpExecArray | null;
    const re = new RegExp(MATH_SENTINEL_RE.source, 'g');
    let chunkIdx = 0;
    while ((m = re.exec(line)) !== null) {
      if (m.index > pos) {
        out.push(
          <React.Fragment key={`${baseKey}-t-${lineIdx}-${chunkIdx++}`}>
            {line.slice(pos, m.index)}
          </React.Fragment>
        );
      }
      const mathIdx = parseInt(m[1], 10);
      out.push(
        <LatexRenderer
          key={`${baseKey}-m-${lineIdx}-${chunkIdx++}`}
          math={inlineMaths[mathIdx] ?? ''}
          displayMode={false}
        />
      );
      pos = m.index + m[0].length;
    }
    if (pos < line.length) {
      out.push(
        <React.Fragment key={`${baseKey}-tail-${lineIdx}`}>
          {line.slice(pos)}
        </React.Fragment>
      );
    }
  });
  return out;
}

/**
 * Renders inline Markdown emphasis (**bold**, *italic*, `code`) including bold spans that wrap
 * inline LaTeX tokens, while preserving intentional newlines.
 */
function renderStyledPlainText(
  text: string,
  keyPrefix: string,
  inlineMaths: string[] = []
): React.ReactNode {
  const tokenRegex = /(\*\*[^*\n]+?\*\*|\*[^*\n]+?\*|`[^`\n]+?`)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}-pre-${partIdx}`}>
          {renderFragmentWithMaths(text.slice(lastIndex, match.index), inlineMaths, `${keyPrefix}-pre-${partIdx}`)}
        </React.Fragment>
      );
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${partIdx}`} className="font-bold text-[var(--ink-primary)]">
          {renderFragmentWithMaths(token.slice(2, -2), inlineMaths, `${keyPrefix}-b-${partIdx}`)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={`${keyPrefix}-i-${partIdx}`} className="italic">
          {renderFragmentWithMaths(token.slice(1, -1), inlineMaths, `${keyPrefix}-i-${partIdx}`)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${partIdx}`}
          className="font-mono text-[0.9em] px-1 py-0.5 rounded bg-[var(--surface-muted)] border border-[var(--hairline-border)] text-[var(--ink-primary)]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIndex = match.index + token.length;
    partIdx++;
  }

  if (lastIndex < text.length) {
    nodes.push(
      <React.Fragment key={`${keyPrefix}-tail`}>
        {renderFragmentWithMaths(text.slice(lastIndex), inlineMaths, `${keyPrefix}-tail`)}
      </React.Fragment>
    );
  }

  return nodes;
}

interface FormattedMathTextProps {
  text: string;
  className?: string;
}

/**
 * Parses mixed text containing display ($$...$$) math, inline ($...$) math, and basic inline emphasis (**bold**, *italic*),
 * supporting inline math nested inside **bold** or *italic* spans cleanly.
 */
export const FormattedMathText: React.FC<FormattedMathTextProps> = ({ text, className = '' }) => {
  const parsed = useMemo(() => {
    if (!text) return [];

    // Split display math $$...$$ first
    const parts: { type: 'text' | 'display'; content: string }[] = [];
    const displayRegex = /\$\$([\s\S]*?)\$\$/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = displayRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ type: 'text', content: text.substring(lastIndex, match.index) });
      }
      parts.push({ type: 'display', content: match[1] });
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      parts.push({ type: 'text', content: text.substring(lastIndex) });
    }

    // Replace inline $...$ inside text segments with sentinels so **...$math$...** stays atomic
    return parts.map((part) => {
      if (part.type === 'display') {
        return { type: 'display' as const, content: part.content, inlineMaths: [] as string[] };
      }
      const inlineMaths: string[] = [];
      const tokenized = part.content.replace(/\$([^\$]+?)\$/g, (_, mathBody: string) => {
        const idx = inlineMaths.length;
        inlineMaths.push(mathBody);
        return `\uE000M${idx}\uE001`;
      });
      return { type: 'text' as const, content: tokenized, inlineMaths };
    });
  }, [text]);

  return (
    <span className={`leading-relaxed ${className}`}>
      {parsed.map((seg, idx) => {
        if (seg.type === 'display') {
          return <LatexRenderer key={idx} math={seg.content} displayMode={true} />;
        }
        return (
          <React.Fragment key={idx}>
            {renderStyledPlainText(seg.content, `seg-${idx}`, seg.inlineMaths)}
          </React.Fragment>
        );
      })}
    </span>
  );
};

interface AcademicMarkdownProps {
  content: string;
  className?: string;
}

type MarkdownBlock =
  | { type: 'h3'; text: string }
  | { type: 'h4'; text: string }
  | { type: 'hr' }
  | { type: 'blockquote'; lines: string[] }
  | { type: 'math'; math: string }
  | { type: 'figure'; diagramId: string; theme?: TextbookFigureTheme; caption: string }
  | { type: 'definition'; title?: string; lines: string[] }
  | { type: 'formula'; eqNumber?: string; mathLines: string[]; noteLines: string[] }
  | { type: 'remark'; title: string; lines: string[] }
  | { type: 'ul'; items: { indent: number; text: string }[] }
  | { type: 'ol'; items: { num?: number; text: string; extraMath?: string[] }[] }
  | { type: 'paragraph'; text: string; hasDisplayMath: boolean };

const VALID_THEMES = new Set<string>(['peach', 'sky', 'mint', 'lavender']);

/**
 * Renders structured academic monograph theory markdown cleanly with Computer Modern + Noto Serif Thai
 * typography, headings, callouts, POSN textbook figure frames, yellow numbered formula boxes,
 * blue definition cards, magenta remark boxes, ordered/unordered lists, and full KaTeX support.
 */
export const AcademicMarkdown: React.FC<AcademicMarkdownProps> = ({ content, className = '' }) => {
  const blocks = useMemo(() => {
    const lines = content.replace(/\r\n/g, '\n').trim().split('\n');
    const result: MarkdownBlock[] = [];
    let i = 0;

    while (i < lines.length) {
      const rawLine = lines[i];
      const trimmed = rawLine.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      // POSN Textbook custom blocks: :::figure[id|theme], :::definition[title], :::formula[(X.Y)], :::remark[title]
      if (trimmed.startsWith(':::')) {
        // Single-line :::figure[id|theme] Caption :::
        const singleFig = trimmed.match(/^:::figure\[([^\]]+)\]\s*(.*?)\s*:::$/);
        if (singleFig) {
          const [rawId, rawTheme] = singleFig[1].split('|').map((s) => s.trim());
          result.push({
            type: 'figure',
            diagramId: rawId,
            theme: rawTheme && VALID_THEMES.has(rawTheme) ? (rawTheme as TextbookFigureTheme) : undefined,
            caption: singleFig[2].trim(),
          });
          i++;
          continue;
        }

        const openMatch = trimmed.match(/^:::(figure|definition|formula|remark)(?:\[([^\]]*)\])?\s*(.*)$/);
        if (openMatch) {
          const kind = openMatch[1];
          const arg = (openMatch[2] || '').trim();
          const inlineTail = (openMatch[3] || '').trim();
          const bodyLines: string[] = [];
          if (inlineTail && inlineTail !== ':::') {
            if (inlineTail.endsWith(':::')) {
              bodyLines.push(inlineTail.slice(0, -3).trim());
              i++;
            } else {
              bodyLines.push(inlineTail);
              i++;
              while (i < lines.length && lines[i].trim() !== ':::') {
                bodyLines.push(lines[i].trim());
                i++;
              }
              if (i < lines.length && lines[i].trim() === ':::') i++;
            }
          } else {
            i++;
            while (i < lines.length && lines[i].trim() !== ':::') {
              bodyLines.push(lines[i].trim());
              i++;
            }
            if (i < lines.length && lines[i].trim() === ':::') i++;
          }

          if (kind === 'figure') {
            const [rawId, rawTheme] = arg.split('|').map((s) => s.trim());
            result.push({
              type: 'figure',
              diagramId: rawId,
              theme: rawTheme && VALID_THEMES.has(rawTheme) ? (rawTheme as TextbookFigureTheme) : undefined,
              caption: bodyLines.filter(Boolean).join(' ').trim(),
            });
          } else if (kind === 'definition') {
            result.push({
              type: 'definition',
              title: arg || undefined,
              lines: bodyLines.filter(Boolean),
            });
          } else if (kind === 'formula') {
            const mathLines: string[] = [];
            const noteLines: string[] = [];
            bodyLines.filter(Boolean).forEach((ln) => {
              if (ln.startsWith('$$') && ln.endsWith('$$') && ln.length > 4) {
                mathLines.push(ln.slice(2, -2).trim());
              } else if (ln.startsWith('note:')) {
                noteLines.push(ln.slice(5).trim());
              } else if (mathLines.length === 0 && !ln.includes('$')) {
                mathLines.push(ln);
              } else {
                noteLines.push(ln);
              }
            });
            result.push({
              type: 'formula',
              eqNumber: arg || undefined,
              mathLines,
              noteLines,
            });
          } else if (kind === 'remark') {
            result.push({
              type: 'remark',
              title: arg || 'ข้อสังเกต',
              lines: bodyLines.filter(Boolean),
            });
          }
          continue;
        }
      }

      // Horizontal rule
      if (/^---+$/.test(trimmed)) {
        result.push({ type: 'hr' });
        i++;
        continue;
      }

      // Headings
      if (trimmed.startsWith('#### ')) {
        result.push({ type: 'h4', text: trimmed.slice(5).trim() });
        i++;
        continue;
      }
      if (trimmed.startsWith('### ')) {
        result.push({ type: 'h3', text: trimmed.slice(4).trim() });
        i++;
        continue;
      }

      // Standalone single-line or multi-line display math $$...$$
      if (trimmed.startsWith('$$')) {
        if (trimmed.length > 4 && trimmed.endsWith('$$')) {
          result.push({ type: 'math', math: trimmed.slice(2, -2).trim() });
          i++;
          continue;
        }
        // Check if closing $$ is on this line followed by trailing prose
        const closingSameLine = trimmed.indexOf('$$', 2);
        if (closingSameLine !== -1) {
          result.push({ type: 'paragraph', text: trimmed, hasDisplayMath: true });
          i++;
          continue;
        }
        // Multi-line $$ block
        const mathLines: string[] = [trimmed.slice(2)];
        i++;
        while (i < lines.length) {
          const inner = lines[i].trim();
          if (inner.endsWith('$$')) {
            mathLines.push(inner.slice(0, -2));
            i++;
            break;
          }
          mathLines.push(inner);
          i++;
        }
        result.push({ type: 'math', math: mathLines.join('\n').trim() });
        continue;
      }

      // Blockquote (consecutive > lines)
      if (trimmed.startsWith('> ')) {
        const quoteLines: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        result.push({ type: 'blockquote', lines: quoteLines });
        continue;
      }

      // Unordered list (- or *)
      if (/^\s*[-*]\s+/.test(rawLine)) {
        const items: { indent: number; text: string }[] = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          const line = lines[i];
          const indent = line.length - line.trimStart().length;
          items.push({
            indent: indent >= 2 ? 1 : 0,
            text: line.trim().replace(/^[-*]\s+/, ''),
          });
          i++;
        }
        result.push({ type: 'ul', items });
        continue;
      }

      // Ordered list (1. 2. ...) — keeps nested $$...$$ equations attached to their list item
      if (/^\d+\.\s+/.test(trimmed)) {
        const items: { num?: number; text: string; extraMath?: string[] }[] = [];
        while (i < lines.length) {
          const cur = lines[i].trim();
          const numMatch = cur.match(/^(\d+)\.\s+(.*)$/);
          if (numMatch) {
            items.push({ num: Number(numMatch[1]), text: numMatch[2], extraMath: [] });
            i++;
            // Collect immediately following standalone $$...$$ equation lines belonging to this list item
            while (i < lines.length) {
              const nextTrim = lines[i].trim();
              if (nextTrim.startsWith('$$') && nextTrim.endsWith('$$') && nextTrim.length > 4) {
                items[items.length - 1].extraMath?.push(nextTrim.slice(2, -2).trim());
                i++;
              } else {
                break;
              }
            }
          } else {
            break;
          }
        }
        result.push({ type: 'ol', items });
        continue;
      }

      // Regular paragraph (consume until blank line or structural block start)
      const paraLines: string[] = [];
      let hasDisplay = false;
      while (i < lines.length) {
        const curRaw = lines[i];
        const curTrim = curRaw.trim();
        if (
          !curTrim ||
          curTrim.startsWith(':::') ||
          /^---+$/.test(curTrim) ||
          curTrim.startsWith('### ') ||
          curTrim.startsWith('#### ') ||
          curTrim.startsWith('> ') ||
          curTrim.startsWith('$$') ||
          /^\s*[-*]\s+/.test(curRaw) ||
          /^\d+\.\s+/.test(curTrim)
        ) {
          break;
        }
        if (curTrim.includes('$$')) hasDisplay = true;
        paraLines.push(curTrim);
        i++;
      }
      if (paraLines.length > 0) {
        result.push({
          type: 'paragraph',
          text: paraLines.join('\n'),
          hasDisplayMath: hasDisplay,
        });
      }
    }

    return result;
  }, [content]);

  return (
    <div className={`space-y-3 font-serif text-sm md:text-base text-[var(--ink-primary)] ${className}`}>
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'figure':
            return (
              <TextbookFigureFrame
                key={idx}
                diagramId={block.diagramId}
                theme={block.theme}
                caption={block.caption ? <FormattedMathText text={block.caption} /> : undefined}
              />
            );
          case 'definition':
            return (
              <div
                key={idx}
                className="my-3.5 px-4 py-3 rounded-md border bg-[var(--tb-def-bg)] border-[var(--tb-def-border)] text-xs sm:text-sm md:text-[15px] text-[var(--ink-primary)] shadow-2xs"
              >
                {block.title && (
                  <div className="font-serif text-xs sm:text-sm font-bold text-sky-900 dark:text-sky-200 mb-1.5">
                    <FormattedMathText text={block.title} />
                  </div>
                )}
                <div className="space-y-1 leading-relaxed">
                  {block.lines.map((ln, lIdx) => (
                    <div key={lIdx}>
                      <FormattedMathText text={ln} />
                    </div>
                  ))}
                </div>
              </div>
            );
          case 'formula':
            return (
              <div
                key={idx}
                className="my-4 px-4 sm:px-5 py-3.5 rounded-md border bg-[var(--tb-formula-bg)] border-[var(--tb-formula-border)] text-[var(--ink-primary)] shadow-2xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <div className="flex-1 overflow-x-auto space-y-1 text-center">
                    {block.mathLines.map((m, mIdx) => (
                      <LatexRenderer
                        key={mIdx}
                        math={m}
                        displayMode={true}
                        className="!bg-transparent !border-0 !shadow-none !my-0.5 !py-1 !px-1"
                      />
                    ))}
                  </div>
                  {block.eqNumber && (
                    <div className="shrink-0 flex items-center justify-end gap-1.5 font-serif text-xs sm:text-sm text-[var(--ink-secondary)]">
                      <span className="hidden sm:inline tracking-widest opacity-55">........</span>
                      <span className="font-mono font-bold text-[var(--ink-primary)]">{block.eqNumber}</span>
                    </div>
                  )}
                </div>
                {block.noteLines.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-amber-700/15 dark:border-amber-300/15 text-xs text-[var(--ink-secondary)] space-y-1 text-left">
                    {block.noteLines.map((ln, nIdx) => (
                      <div key={nIdx}>
                        <FormattedMathText text={ln} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          case 'remark':
            return (
              <div
                key={idx}
                className="my-3.5 px-4 py-3 rounded-md border-l-4 border border-[var(--tb-remark-border)] bg-[var(--tb-remark-bg)] text-xs sm:text-sm md:text-[15px] text-[var(--ink-primary)] space-y-1.5"
                style={{ borderLeftColor: 'var(--tb-remark-accent)' }}
              >
                <div
                  className="font-serif font-bold text-sm md:text-base tracking-tight"
                  style={{ color: 'var(--tb-remark-accent)' }}
                >
                  <FormattedMathText text={block.title} />
                </div>
                {block.lines.map((ln, lIdx) => (
                  <div key={lIdx} className="leading-relaxed">
                    <FormattedMathText text={ln} />
                  </div>
                ))}
              </div>
            );
          case 'hr':
            return <hr key={idx} className="border-t border-[var(--hairline-border)] my-5" />;
          case 'h3':
            return (
              <h3
                key={idx}
                className="text-base md:text-lg font-bold text-[var(--ink-primary)] pt-3 pb-1 border-b border-[var(--hairline-subtle)]"
              >
                <FormattedMathText text={block.text} />
              </h3>
            );
          case 'h4':
            return (
              <h4 key={idx} className="text-sm md:text-base font-bold text-[var(--ink-primary)] pt-2">
                <FormattedMathText text={block.text} />
              </h4>
            );
          case 'math':
            return <LatexRenderer key={idx} math={block.math} displayMode={true} />;
          case 'blockquote':
            return (
              <blockquote
                key={idx}
                className="border-l-2 border-amber-600/80 dark:border-amber-400/80 bg-[var(--surface-muted)] px-4 py-3 rounded-r text-xs md:text-sm text-[var(--ink-primary)] space-y-1.5 my-3"
              >
                {block.lines.map((line, lIdx) => (
                  <div key={lIdx}>
                    <FormattedMathText text={line} />
                  </div>
                ))}
              </blockquote>
            );
          case 'ul':
            return (
              <ul key={idx} className="list-disc pl-5 space-y-1.5 my-2.5 text-[var(--ink-primary)]">
                {block.items.map((item, iIdx) => (
                  <li key={iIdx} className={item.indent > 0 ? 'ml-5 list-[circle]' : ''}>
                    <FormattedMathText text={item.text} />
                  </li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol key={idx} className="list-decimal pl-5 space-y-2 my-2.5 text-[var(--ink-primary)]">
                {block.items.map((item, iIdx) => (
                  <li key={iIdx} value={item.num}>
                    <FormattedMathText text={item.text} />
                    {item.extraMath &&
                      item.extraMath.map((m, mIdx) => (
                        <LatexRenderer key={mIdx} math={m} displayMode={true} />
                      ))}
                  </li>
                ))}
              </ol>
            );
          case 'paragraph':
            if (block.hasDisplayMath) {
              return (
                <div key={idx} className="leading-relaxed text-[var(--ink-primary)] my-2">
                  <FormattedMathText text={block.text} />
                </div>
              );
            }
            return (
              <p key={idx} className="leading-relaxed text-[var(--ink-primary)] my-2">
                <FormattedMathText text={block.text} />
              </p>
            );
        }
      })}
    </div>
  );
};
