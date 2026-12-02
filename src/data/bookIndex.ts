import { Chapter, SearchDocKind, SearchDocument } from '../types/book';
import { BACK_MATTER_CHAPTERS, FRONT_MATTER_CHAPTERS } from './frontAndBackMatter';
import { PART1_CHAPTERS_1_TO_4 } from './part1Chapters1to4';
import { PART1_CHAPTERS_5_TO_7 } from './part1Chapters5to7';
import { PART2_CHAPTERS_8_TO_12 } from './part2Chapters8to12';
import { SYMBOLS_DATA } from './symbols';
import { CHAPTER_TRANSLATIONS_FA } from './translations';
import { SYMBOLS_FA } from './translations/symbolsFa';

export const CHAPTERS: Chapter[] = [
  ...FRONT_MATTER_CHAPTERS,
  ...PART1_CHAPTERS_1_TO_4,
  ...PART1_CHAPTERS_5_TO_7,
  ...PART2_CHAPTERS_8_TO_12,
  ...BACK_MATTER_CHAPTERS,
];

export const CHAPTER_MAP: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((ch) => [ch.id, ch])
);

export function getAdjacentChapters(currentId: string): {
  prev: Chapter | null;
  next: Chapter | null;
} {
  const index = CHAPTERS.findIndex((c) => c.id === currentId);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? CHAPTERS[index - 1] : null,
    next: index < CHAPTERS.length - 1 ? CHAPTERS[index + 1] : null,
  };
}

export function normalizeBilingualText(input: string): string {
  return input
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ه')
    .replace(/أ|إ|آ/g, 'ا')
    .replace(/[\u200c\u064b-\u065f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripFormatting(input: string): string {
  return input
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\\(mathbf|mathbb|mathcal|operatorname|mathrm|text|boldsymbol)\{([^}]*)\}/g, '$2')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[${}\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildSearchIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const ch of CHAPTERS) {
    const chFa = CHAPTER_TRANSLATIONS_FA[ch.id];
    const chLabel = ch.number ? `Ch. ${ch.number}` : ch.partLabel;
    const chLabelFa = ch.number ? `فصل ${ch.number}` : chFa?.partLabel ?? ch.partLabel;

    for (const sec of ch.sections) {
      const secFaTitle = chFa?.sections[sec.id]?.title ?? sec.title;
      const secTextParts: string[] = [sec.title, ch.title];
      const secFaParts: string[] = [secFaTitle, chFa?.title ?? ch.title];

      for (const block of sec.blocks) {
        const blkFa = chFa?.blocks[block.id];

        if (block.type === 'paragraph') {
          secTextParts.push(stripFormatting(block.text));
          if (blkFa?.text) secFaParts.push(stripFormatting(blkFa.text));
        } else if (block.type === 'list') {
          secTextParts.push(block.items.map(stripFormatting).join(' '));
          if (blkFa?.items) secFaParts.push(blkFa.items.map(stripFormatting).join(' '));
        } else if (block.type === 'callout') {
          const text = block.paragraphs.map(stripFormatting).join(' ');
          const textFa = (blkFa?.paragraphs ?? block.paragraphs).map(stripFormatting).join(' ');
          secTextParts.push(`${block.title} ${text}`);
          secFaParts.push(`${blkFa?.title ?? block.title} ${textFa}`);

          if (block.variant === 'definition' || block.variant === 'theorem' || block.variant === 'example') {
            const labelEn =
              block.variant === 'definition' ? 'Definition' : block.variant === 'theorem' ? 'Theorem' : 'Example';
            const labelFa =
              block.variant === 'definition' ? 'تعریف' : block.variant === 'theorem' ? 'قضیه' : 'مثال';

            docs.push({
              id: `${ch.id}::${block.id}`,
              kind: block.variant,
              title: block.number ? `${labelEn} ${block.number} · ${block.title}` : block.title,
              titleFa: block.number
                ? `${labelFa} ${block.number} · ${blkFa?.title ?? block.title}`
                : blkFa?.title ?? block.title,
              chapterId: ch.id,
              chapterTitle: `${chLabel} · ${ch.title}`,
              chapterTitleFa: `${chLabelFa} · ${chFa?.title ?? ch.title}`,
              chapterNumber: ch.number,
              sectionId: sec.id,
              blockId: block.id,
              pdfPage: sec.pdfPage ?? ch.pdfPageStart,
              searchableText: normalizeBilingualText(
                `${block.title} ${blkFa?.title ?? ''} ${block.number ?? ''} ${text} ${textFa} ${block.mathBlocks?.map((m) => m.latex).join(' ') ?? ''}`
              ),
              preview: text.slice(0, 170) + (text.length > 170 ? '…' : ''),
              previewFa: textFa.slice(0, 170) + (textFa.length > 170 ? '…' : ''),
              latex: block.mathBlocks?.[0]?.latex,
            });
          }
        } else if (block.type === 'exercise') {
          const promptText = block.prompt.map(stripFormatting).join(' ');
          const solText = block.solution.map(stripFormatting).join(' ');
          const promptFa = (blkFa?.prompt ?? block.prompt).map(stripFormatting).join(' ');
          const solFa = (blkFa?.solution ?? block.solution).map(stripFormatting).join(' ');

          docs.push({
            id: `${ch.id}::${block.id}`,
            kind: 'exercise',
            title: `Exercise ${block.number}${block.title ? ` · ${block.title}` : ''}`,
            titleFa: `تمرین ${block.number}${blkFa?.title ? ` · ${blkFa.title}` : block.title ? ` · ${block.title}` : ''}`,
            chapterId: ch.id,
            chapterTitle: `${chLabel} · ${ch.title}`,
            chapterTitleFa: `${chLabelFa} · ${chFa?.title ?? ch.title}`,
            chapterNumber: ch.number,
            sectionId: sec.id,
            blockId: block.id,
            pdfPage: sec.pdfPage ?? ch.pdfPageStart,
            searchableText: normalizeBilingualText(
              `exercise تمرین ${block.number} ${block.title ?? ''} ${blkFa?.title ?? ''} ${promptText} ${promptFa} ${solText} ${solFa}`
            ),
            preview: promptText.slice(0, 170) + (promptText.length > 170 ? '…' : ''),
            previewFa: promptFa.slice(0, 170) + (promptFa.length > 170 ? '…' : ''),
            latex: block.math,
          });
        }
      }

      const combinedSec = secTextParts.join(' ');
      const combinedSecFa = secFaParts.join(' ');
      docs.push({
        id: `${ch.id}::${sec.id}`,
        kind: 'section',
        title: sec.number ? `${sec.number} ${sec.title}` : sec.title,
        titleFa: sec.number ? `${sec.number} ${secFaTitle}` : secFaTitle,
        chapterId: ch.id,
        chapterTitle: `${chLabel} · ${ch.title}`,
        chapterTitleFa: `${chLabelFa} · ${chFa?.title ?? ch.title}`,
        chapterNumber: ch.number,
        sectionId: sec.id,
        pdfPage: sec.pdfPage ?? ch.pdfPageStart,
        searchableText: normalizeBilingualText(
          `${ch.title} ${chFa?.title ?? ''} ${sec.number ?? ''} ${combinedSec} ${combinedSecFa}`
        ),
        preview: combinedSec.slice(0, 170) + (combinedSec.length > 170 ? '…' : ''),
        previewFa: combinedSecFa.slice(0, 170) + (combinedSecFa.length > 170 ? '…' : ''),
      });
    }
  }

  for (const sym of SYMBOLS_DATA) {
    const ch = CHAPTER_MAP[sym.chapterId];
    const chFa = CHAPTER_TRANSLATIONS_FA[sym.chapterId];
    const symFa = SYMBOLS_FA[sym.id];
    const cleanMeaning = stripFormatting(sym.meaning);
    const cleanMeaningFa = stripFormatting(symFa?.meaning ?? sym.meaning);

    docs.push({
      id: sym.id,
      kind: 'symbol',
      title: sym.name,
      titleFa: symFa?.name ?? sym.name,
      chapterId: sym.chapterId,
      chapterTitle: ch ? `${sym.chapterLabel} · ${ch.title}` : sym.chapterLabel,
      chapterTitleFa: chFa
        ? `${symFa?.chapterLabel ?? sym.chapterLabel} · ${chFa.title}`
        : symFa?.chapterLabel ?? sym.chapterLabel,
      chapterNumber: ch?.number,
      sectionId: sym.sectionId,
      pdfPage: ch?.pdfPageStart,
      searchableText: normalizeBilingualText(
        `${sym.name} ${symFa?.name ?? ''} ${sym.category} ${symFa?.category ?? ''} ${cleanMeaning} ${cleanMeaningFa} ${sym.latex}`
      ),
      preview: cleanMeaning,
      previewFa: cleanMeaningFa,
      latex: sym.latex,
    });
  }

  return docs;
}

export const SEARCH_INDEX: SearchDocument[] = buildSearchIndex();

export interface SearchResult {
  doc: SearchDocument;
  score: number;
}

export function runBookSearch(
  query: string,
  filter: 'all' | SearchDocKind = 'all',
  limit = 40
): { results: SearchResult[]; counts: Record<'all' | SearchDocKind, number> } {
  const normalized = normalizeBilingualText(query);
  const tokens = normalized.split(' ').filter(Boolean);

  const counts: Record<'all' | SearchDocKind, number> = {
    all: 0,
    section: 0,
    definition: 0,
    theorem: 0,
    example: 0,
    exercise: 0,
    symbol: 0,
  };

  const matched: SearchResult[] = [];

  for (const doc of SEARCH_INDEX) {
    let score = 0;
    const titleLower = normalizeBilingualText(doc.title);
    const titleFaLower = normalizeBilingualText(doc.titleFa ?? '');
    const latexLower = (doc.latex ?? '').toLowerCase();

    if (tokens.length === 0) {
      score = doc.kind === 'definition' || doc.kind === 'theorem' ? 3 : 1;
    } else {
      const allTokensMatch = tokens.every(
        (t) =>
          titleLower.includes(t) ||
          titleFaLower.includes(t) ||
          doc.searchableText.includes(t) ||
          latexLower.includes(t)
      );
      if (!allTokensMatch) continue;

      if (titleLower === normalized || titleFaLower === normalized) score += 100;
      else if (titleLower.includes(normalized) || titleFaLower.includes(normalized)) score += 45;

      for (const token of tokens) {
        if (titleLower.includes(token) || titleFaLower.includes(token)) score += 20;
        if (latexLower.includes(token)) score += 12;
        if (doc.searchableText.includes(token)) score += 6;
      }

      if (doc.kind === 'definition' || doc.kind === 'theorem') score += 5;
    }

    counts.all += 1;
    counts[doc.kind] += 1;

    if (filter === 'all' || doc.kind === filter) {
      matched.push({ doc, score });
    }
  }

  matched.sort((a, b) => b.score - a.score);
  return {
    results: matched.slice(0, limit),
    counts,
  };
}
