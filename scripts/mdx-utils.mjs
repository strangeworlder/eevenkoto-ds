/**
 * Shared MDX-to-Markdown and Storybook doc extraction helpers.
 * Consumed by scripts/generate-llms.mjs and scripts/generate-package-docs.mjs.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

export const SKIP_COMPONENT_MDX = new Set(['TypographySample.mdx']);

export function walkFiles(dir, ext, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(p, ext, acc);
    else if (entry.name.endsWith(ext)) acc.push(p);
  }
  return acc;
}

export function slugifyAnchor(text) {
  return text
    .replace(/`([^`]*)`/g, '$1')
    .replace(/<[^>]+>/g, '')
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function sanitizeStoryId(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function htmlInlineToMarkdown(fragment) {
  const codeSpans = [];
  const withProtectedCode = fragment
    .replace(/\{\s*['"`]([\s\S]*?)['"`]\s*\}/g, '$1')
    .replace(/<code>([\s\S]*?)<\/code>/gi, (_m, inner) => {
      const decoded = inner
        .replace(/\{\s*['"`]([\s\S]*?)['"`]\s*\}/g, '$1')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .trim();
      const token = `\u0000ICODE_${codeSpans.length}\u0000`;
      codeSpans.push(`\`${decoded}\``);
      return token;
    });

  return withProtectedCode
    .replace(/<a\s+[^>]*href=['"]([^'"]+)['"][^>]*>([\s\S]*?)<\/a>/gi, (_m, href, text) => {
      const cleanText = text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      return `[${cleanText}](${href})`;
    })
    .replace(/<(?:strong|b)>([\s\S]*?)<\/(?:strong|b)>/gi, '**$1**')
    .replace(/<(?:em|i)>([\s\S]*?)<\/(?:em|i)>/gi, '*$1*')
    .replace(/<li>([\s\S]*?)<\/li>/gi, (_m, item) => `${item.trim()} `)
    .replace(/<\/?[A-Za-z][^>]*>/g, '')
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&lsquo;|&rsquo;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/\{[^{}]*\}/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\u0000ICODE_(\d+)\u0000/g, (_m, idx) => codeSpans[Number(idx)])
    .trim();
}

function htmlBlockToMarkdown(fragment) {
  const liItems = [];
  const liRe = /<li>([\s\S]*?)<\/li>/gi;
  let m;
  while ((m = liRe.exec(fragment)) !== null) {
    const line = htmlInlineToMarkdown(m[1]);
    if (line) liItems.push(`- ${line}`);
  }
  if (liItems.length > 0) {
    return liItems.join('\n');
  }
  return htmlInlineToMarkdown(fragment);
}

function findBalancedBrace(str, openIdx) {
  let depth = 0;
  let inTag = false;
  let quote = '';
  for (let i = openIdx; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      if (ch === '\\') i++;
      else if (ch === quote) quote = '';
      continue;
    }
    if (ch === '<' && /[A-Za-z/]/.test(str[i + 1] || '')) {
      inTag = true;
      continue;
    }
    if (inTag && ch === '>') {
      inTag = false;
      continue;
    }
    if (inTag && (ch === '"' || ch === "'" || ch === '`')) {
      quote = ch;
    } else if (ch === '{') {
      depth++;
      const nextNonSpace = str.slice(i + 1).match(/^\s*(['"`])/);
      if (nextNonSpace && depth > 1) {
        const q = nextNonSpace[1];
        const qStart = str.indexOf(q, i + 1);
        let qEnd = qStart + 1;
        while (qEnd < str.length) {
          if (str[qEnd] === '\\') qEnd += 2;
          else if (str[qEnd] === q) break;
          else qEnd++;
        }
        if (qEnd < str.length) i = qEnd;
      }
    } else if (ch === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function findJsxTagEnd(str, startIdx) {
  let quote = '';
  for (let i = startIdx + 1; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      if (ch === '\\') i++;
      else if (ch === quote) quote = '';
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch;
    } else if (ch === '{') {
      const closeBrace = findBalancedBrace(str, i);
      if (closeBrace < 0) return -1;
      i = closeBrace;
    } else if (ch === '>') {
      return i;
    }
  }
  return -1;
}

function extractJsxProp(attrs, propName) {
  const re = new RegExp(`\\b${propName}=\\{`);
  const m = re.exec(attrs);
  if (!m) return '';
  const openIdx = m.index + m[0].length - 1;
  const closeIdx = findBalancedBrace(attrs, openIdx);
  if (closeIdx < 0) return '';
  return attrs.slice(openIdx + 1, closeIdx);
}

function stripOrConvertJsxComponents(input, { bulletCallouts = false } = {}) {
  let out = '';
  let i = 0;
  while (i < input.length) {
    if (input[i] === '<' && /[A-Z]/.test(input[i + 1] || '')) {
      const nameMatch = input.slice(i + 1).match(/^([A-Z][\w.]*)/);
      if (nameMatch) {
        const tagName = nameMatch[1];
        const tagEnd = findJsxTagEnd(input, i);
        if (tagEnd > i) {
          const selfClosing = input[tagEnd - 1] === '/';
          const attrs = input.slice(i + 1 + tagName.length, selfClosing ? tagEnd - 1 : tagEnd);
          if (selfClosing) {
            if (tagName === 'DoDont') {
              const doRaw = extractJsxProp(attrs, 'do');
              const dontRaw = extractJsxProp(attrs, 'dont');
              if (bulletCallouts) {
                const doMd = htmlBlockToMarkdown(doRaw);
                const dontMd = htmlBlockToMarkdown(dontRaw);
                const parts = [];
                if (doMd) parts.push(doMd.startsWith('- ') ? `**Do:**\n${doMd}` : `**Do:** ${doMd}`);
                if (dontMd) {
                  parts.push(dontMd.startsWith('- ') ? `**Don't:**\n${dontMd}` : `**Don't:** ${dontMd}`);
                }
                out += parts.join('\n\n');
              } else {
                const doHtml = htmlInlineToMarkdown(doRaw);
                const dontHtml = htmlInlineToMarkdown(dontRaw);
                const parts = [];
                if (doHtml) parts.push(`**Do:** ${doHtml}`);
                if (dontHtml) parts.push(`**Don't:** ${dontHtml}`);
                out += parts.join(' ');
              }
            }
            i = tagEnd + 1;
            continue;
          }
          const closeTag = `</${tagName}>`;
          const closeIdx = input.indexOf(closeTag, tagEnd + 1);
          if (closeIdx >= 0) {
            const inner = input.slice(tagEnd + 1, closeIdx);
            const rendered = bulletCallouts ? htmlBlockToMarkdown(inner) : htmlInlineToMarkdown(inner);
            const prefix =
              tagName === 'Do'
                ? '**Do:**'
                : tagName === 'Dont'
                  ? "**Don't:**"
                  : tagName === 'Danger'
                    ? '**Danger:**'
                    : '';
            if (rendered) {
              if (prefix && rendered.startsWith('- ')) {
                out += `${prefix}\n${rendered}`;
              } else if (prefix) {
                out += `${prefix} ${rendered}`;
              } else {
                out += rendered;
              }
            }
            i = closeIdx + closeTag.length;
            continue;
          }
        }
      }
    }
    out += input[i];
    i++;
  }
  return out;
}

export function mdxToMarkdown(source, options = {}) {
  const { bulletCallouts = false, rewriteStorybookLink = null } = options;
  const fences = [];
  let s = source.replace(/\r\n?/g, '\n').replace(/^([ \t]*`{3,})[\s\S]*?^[ \t]*\1/gm, (block) => {
    const token = `\u0000FENCE_${fences.length}\u0000`;
    fences.push(block);
    return token;
  });
  s = s.replace(/^import\s[\s\S]*?;\s*(?:\/\/[^\n]*)?$/gm, '');
  s = s.replace(/^export\s+const\s+\w+\s*=\s*\([\s\S]*?\n\);\s*$/gm, '');
  s = s.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');

  const inlineCode = [];
  s = s.replace(/(`+)([^\n]*?)\1/g, (span) => {
    const token = `\u0000CODE_${inlineCode.length}\u0000`;
    inlineCode.push(span);
    return token;
  });

  s = stripOrConvertJsxComponents(s, { bulletCallouts });

  if (rewriteStorybookLink) {
    s = s.replace(
      /\[([^\]]+)\]\(\/?\?path=\/docs\/([a-z0-9-]+)(?:#([a-zA-Z0-9_-]+))?\)/g,
      (_m, label, docId, hash) => rewriteStorybookLink(label, docId, hash || ''),
    );
  } else {
    s = s.replace(/\(\?path=\/docs\/([^)]+)\)/g, '(/?path=/docs/$1)');
  }

  s = s.replace(/\u0000CODE_(\d+)\u0000/g, (_m, idx) => inlineCode[Number(idx)]);
  s = s.replace(/`src\/tokens\//g, '`packages/css/tokens/');
  s = s.replace(/\u0000FENCE_(\d+)\u0000/g, (_m, idx) => fences[Number(idx)]);
  s = s.replace(/\n{3,}/g, '\n\n').trim();
  return s;
}

export function storybookDocsPath(root, absPath, rawMdx = '') {
  const titleMatch = rawMdx.match(/<Meta\s+title=['"]([^'"]+)['"]/);
  if (titleMatch) {
    return `/?path=/docs/${sanitizeStoryId(titleMatch[1])}--docs`;
  }
  const importMatch = rawMdx.match(/import\s+\*\s+as\s+\w+\s+from\s+['"]([^'"]+)['"]/);
  if (importMatch) {
    const storyPath = join(dirname(absPath), `${importMatch[1]}.ts`);
    if (existsSync(storyPath)) {
      const storyRaw = readFileSync(storyPath, 'utf8');
      const metaIdx = storyRaw.indexOf('const meta');
      const chunk = metaIdx >= 0 ? storyRaw.slice(metaIdx) : storyRaw;
      const storyTitle = chunk.match(/title:\s*['"]((?:Core|Domain|Foundations)\/[^'"]+)['"]/);
      if (storyTitle) {
        return `/?path=/docs/${sanitizeStoryId(storyTitle[1])}--docs`;
      }
    }
  }
  const rel = relative(join(root, 'apps/storybook/src'), absPath).replace(/\\/g, '/');
  const parts = rel.split('/');
  const base = parts.pop().replace(/\.mdx$/, '');
  if (parts.length === 0 || parts[parts.length - 1].toLowerCase() !== base.toLowerCase()) {
    parts.push(base);
  }
  return `/?path=/docs/${sanitizeStoryId(parts.join('/'))}--docs`;
}

export function firstMarkdownSection(md, heading) {
  const re = new RegExp(`^## ${heading}\\s*$`, 'im');
  const start = md.search(re);
  if (start < 0) return '';
  const after = md.slice(start).replace(/^##[^\n]*\n+/, '');
  const next = after.search(/^##\s/m);
  const body = (next < 0 ? after : after.slice(0, next)).trim();
  const rawPara = body.split(/\n\n/)[0] || '';
  const inlineCode = [];
  const protectedPara = rawPara.replace(/(`+)([^\n]*?)\1/g, (span) => {
    const token = `\u0000CODE_${inlineCode.length}\u0000`;
    inlineCode.push(span);
    return token;
  });
  const cleaned = protectedPara
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\u0000CODE_(\d+)\u0000/g, (_m, idx) => inlineCode[Number(idx)])
    .trim();
  return cleaned || '';
}

export function extractFullSection(md, heading) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`^## ${escaped}\\s*$`, 'im');
  const start = md.search(re);
  if (start < 0) return '';
  const after = md.slice(start).replace(/^##[^\n]*\n+/, '');
  const next = after.search(/^##\s/m);
  return (next < 0 ? after : after.slice(0, next)).trim();
}

export function extractComparisonSections(md) {
  const sections = [];
  const lines = md.split('\n');
  let i = 0;
  let inFence = false;
  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*`{3,}/.test(line)) {
      inFence = !inFence;
      i++;
      continue;
    }
    if (!inFence) {
      const m = line.match(/^##\s+(.+\bvs\b.+)$/i);
      if (m) {
        const heading = m[1].trim();
        const buf = [];
        i++;
        let subFence = false;
        while (i < lines.length) {
          if (/^\s*`{3,}/.test(lines[i])) subFence = !subFence;
          if (!subFence && /^##\s+/.test(lines[i])) break;
          buf.push(lines[i]);
          i++;
        }
        const body = buf.join('\n').trim();
        if (body) sections.push({ heading, body });
        continue;
      }
    }
    i++;
  }
  return sections;
}

export function extractIntroSummary(md) {
  const afterTitle = md.replace(/^#\s+[^\n]+\n+/, '');
  const beforeNextHeading = afterTitle.split(/\n#{2,3}\s+/)[0] || '';
  const withoutFences = beforeNextHeading.replace(/^([ \t]*`{3,})[\s\S]*?^[ \t]*\1/gm, '');
  const paras = withoutFences
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter((p) => p && !p.startsWith('#') && !p.startsWith('**Related:**') && !p.startsWith('|'));
  return (paras[0] || '').replace(/\s+/g, ' ').trim();
}

export function extractFirstHtmlBlock(md) {
  const afterTitle = md.replace(/^#\s+[^\n]+\n+/, '');
  const m = afterTitle.match(/^```html\r?\n([\s\S]*?)^```/m);
  return m ? m[0].trim() : '';
}

export function extractApiTables(md, { headingLevel = 4 } = {}) {
  const withoutFences = md.replace(/^([ \t]*`{3,})[\s\S]*?^[ \t]*\1/gm, '');
  const blocks = [];
  let pendingHeading = '';
  let skipSubsection = false;
  let currentTable = [];

  const flushTable = () => {
    if (currentTable.length >= 2) {
      blocks.push({ heading: pendingHeading, table: currentTable.join('\n') });
    }
    currentTable = [];
  };

  for (const rawLine of withoutFences.split('\n')) {
    const line = rawLine.trimEnd();
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      flushTable();
      const label = h3[1].trim();
      skipSubsection = /^(?:CSS classes|Type definitions|Public CSS override tokens)\b/i.test(label);
      pendingHeading = skipSubsection || /story args/i.test(label) ? '' : label;
      continue;
    }
    if (skipSubsection) continue;
    if (line.startsWith('|')) {
      currentTable.push(line);
    } else if (currentTable.length > 0) {
      flushTable();
      pendingHeading = '';
    }
  }
  flushTable();

  if (blocks.length === 0) return '';
  if (blocks.length === 1) return blocks[0].table;
  const hashes = '#'.repeat(headingLevel);
  return blocks
    .map((b) => (b.heading ? `${hashes} ${b.heading}\n\n${b.table}` : b.table))
    .join('\n\n');
}

export function extractSubSection(md, subHeading) {
  const escaped = subHeading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`^### ${escaped}\\s*$`, 'im');
  const start = md.search(re);
  if (start < 0) return '';
  const after = md.slice(start).replace(/^###[^\n]*\n+/, '');
  const next = after.search(/^#{2,3}\s/m);
  return (next < 0 ? after : after.slice(0, next)).trim();
}

export function extractStylesheetNote(apiSection) {
  const notes = [];
  for (const m of apiSection.matchAll(/^>\s*\*\*Stylesheet note:\*\*[^\n]+/gim)) {
    notes.push(m[0].replace(/^>\s*/, '').trim());
  }
  return notes.join('\n\n');
}

export function extractFrameworkData(md) {
  const fw = extractFullSection(md, 'Framework packages');
  const snippets = { ts: [], tsx: [], vue: [], astro: [] };
  const fenceRe = /^```([\w-]+)\r?\n([\s\S]*?)^```/gm;
  let m;
  while ((m = fenceRe.exec(fw)) !== null) {
    const lang = m[1].toLowerCase();
    if (lang in snippets) {
      snippets[lang].push(m[0].trim());
    }
  }

  // Extract useful prose notes (companion CSS hints, semantics notes), omitting boilerplate
  const proseOnly = fw
    .replace(/^```[\s\S]*?^```/gm, '')
    .replace(/^###\s+(?:HTML|React|Vue|Astro)\s*$/gim, '')
    .split(/\n\n+/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .map((p) =>
      p
        .replace(
          /^HTML is the reference implementation\. React, Vue, and Astro are thin wrappers over the same BEM classes from `@eevenkoto\/core`\.\s*/i,
          '',
        )
        .replace(/\s*See (?:\[Packages\]\([^)]+\)|\*\*Packages\*\*) for the package map\.?\s*$/i, '')
        .trim(),
    )
    .filter((p) => {
      if (!p) return false;
      if (/^Related:/i.test(p)) return false;
      if (/^See\s+(?:\[Packages\]|\*\*Packages\*\*)/i.test(p)) return false;
      return true;
    });

  return {
    snippets,
    notes: proseOnly.join('\n\n'),
  };
}
