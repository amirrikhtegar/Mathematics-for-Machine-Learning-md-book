import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  FileText,
  Lightbulb,
  Link2,
} from 'lucide-react';
import React, { useState } from 'react';
import { getUIStrings, UI_FA } from '../data/i18n';
import { getChapterFa } from '../data/translations';
import {
  BlockTranslation,
  BookmarkItem,
  Chapter,
  ContentBlock,
  FontSizeId,
  LanguageMode,
} from '../types/book';
import { MathFigure } from './MathFigure';
import { DisplayMath, MathText } from './MathText';

interface ContentRendererProps {
  chapter: Chapter;
  prevChapter: Chapter | null;
  nextChapter: Chapter | null;
  fontSize: FontSizeId;
  languageMode: LanguageMode;
  isCompleted: boolean;
  onToggleComplete: () => void;
  bookmarks: BookmarkItem[];
  onToggleBookmark: (
    chapterId: string,
    sectionId: string,
    title: string,
    chapterLabel: string
  ) => void;
  onNavigate: (chapterId: string, sectionId?: string) => void;
  onOpenPdfPage: (page: number) => void;
  highlightedBlockId: string | null;
}

const ExerciseCard: React.FC<{
  block: Extract<ContentBlock, { type: 'exercise' }>;
  blkFa?: BlockTranslation;
  languageMode: LanguageMode;
  onNavigateLink: (chapterId: string, sectionId?: string) => void;
  isHighlighted: boolean;
}> = ({ block, blkFa, languageMode, onNavigateLink, isHighlighted }) => {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const t = getUIStrings(languageMode);
  const isFa = languageMode === 'fa';
  const isBilingual = languageMode === 'bilingual';

  return (
    <div
      id={block.id}
      className={`my-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 scroll-mt-20 ${
        isHighlighted ? 'anchor-flash' : ''
      }`}
    >
      {/* Header */}
      {isBilingual ? (
        <div className="mb-3 grid grid-cols-1 lg:grid-cols-2 gap-3 pb-2 border-b border-[var(--border-hairline)]">
          <div dir="ltr" className="text-sm font-semibold text-[var(--ink-primary)]">
            <span className="font-mono text-xs tabular-nums text-[var(--accent-primary)] mr-2">
              Exercise {block.number}
            </span>
            {block.title}
          </div>
          <div dir="rtl" className="font-persian text-sm font-semibold text-[var(--ink-primary)]">
            <span className="font-mono text-xs tabular-nums text-[var(--accent-primary)] ml-2">
              تمرین {block.number}
            </span>
            {blkFa?.title ?? block.title}
          </div>
        </div>
      ) : (
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <div className="text-sm font-semibold text-[var(--ink-primary)]">
            <span
              className={`font-mono text-xs tabular-nums text-[var(--accent-primary)] ${
                isFa ? 'ml-2' : 'mr-2'
              }`}
            >
              {t.exercise} {block.number}
            </span>
            {isFa ? blkFa?.title ?? block.title : block.title}
          </div>
        </div>
      )}

      {/* Prompt */}
      {isBilingual ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-[var(--ink-secondary)]">
          <div dir="ltr" className="space-y-2.5">
            {block.prompt.map((p, idx) => (
              <p key={idx}>
                <MathText text={p} onNavigateLink={onNavigateLink} />
              </p>
            ))}
          </div>
          <div dir="rtl" className="font-persian space-y-2.5">
            {(blkFa?.prompt ?? block.prompt).map((p, idx) => (
              <p key={idx}>
                <MathText text={p} onNavigateLink={onNavigateLink} isRtl />
              </p>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 text-[var(--ink-secondary)]">
          {(isFa ? blkFa?.prompt ?? block.prompt : block.prompt).map((p, idx) => (
            <p key={idx}>
              <MathText text={p} onNavigateLink={onNavigateLink} isRtl={isFa} />
            </p>
          ))}
        </div>
      )}

      {block.math && <DisplayMath latex={block.math} />}

      {/* Hint / Solution Toggles */}
      <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-hairline)]">
        <button
          type="button"
          onClick={() => setShowHint((v) => !v)}
          aria-expanded={showHint}
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Lightbulb className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          <span>
            {isBilingual
              ? showHint
                ? 'Hide Hint / پنهان کردن راهنما'
                : 'Show Hint / نمایش راهنما'
              : showHint
                ? t.hideHint
                : t.showHint}
          </span>
          {showHint ? (
            <ChevronDown className="h-3 w-3" />
          ) : (
            <ChevronRight className="h-3 w-3" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setShowSolution((v) => !v)}
          aria-expanded={showSolution}
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>
            {isBilingual
              ? showSolution
                ? 'Hide Solution / پنهان کردن راه‌حل'
                : 'Show Solution / نمایش راه‌حل'
              : showSolution
                ? t.hideSolution
                : t.showSolution}
          </span>
          {showSolution ? (
            <ChevronDown className="h-3 w-3" />
          ) : (
            <ChevronRight className="h-3 w-3" />
          )}
        </button>
      </div>

      {showHint && (
        <div className="mt-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-sm text-[var(--ink-secondary)]">
          {isBilingual ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div dir="ltr" className="space-y-1.5">
                <div className="text-xs font-semibold text-[var(--accent-primary)]">
                  Hint
                </div>
                {block.hint.map((h, i) => (
                  <p key={i}>
                    <MathText text={h} onNavigateLink={onNavigateLink} />
                  </p>
                ))}
              </div>
              <div dir="rtl" className="font-persian space-y-1.5">
                <div className="text-xs font-semibold text-[var(--accent-primary)]">
                  راهنما
                </div>
                {(blkFa?.hint ?? block.hint).map((h, i) => (
                  <p key={i}>
                    <MathText text={h} onNavigateLink={onNavigateLink} isRtl />
                  </p>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="mb-1 text-xs font-semibold text-[var(--accent-primary)]">
                {t.hint}
              </div>
              {(isFa ? blkFa?.hint ?? block.hint : block.hint).map((h, i) => (
                <p key={i}>
                  <MathText text={h} onNavigateLink={onNavigateLink} isRtl={isFa} />
                </p>
              ))}
            </>
          )}
        </div>
      )}

      {showSolution && (
        <div className="mt-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-sm text-[var(--ink-secondary)] space-y-2">
          {isBilingual ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div dir="ltr" className="space-y-2">
                <div className="text-xs font-semibold text-[var(--success-ink)]">
                  Worked Solution
                </div>
                {block.solution.map((s, i) => (
                  <p key={i}>
                    <MathText text={s} onNavigateLink={onNavigateLink} />
                  </p>
                ))}
              </div>
              <div dir="rtl" className="font-persian space-y-2">
                <div className="text-xs font-semibold text-[var(--success-ink)]">
                  راه‌حل تشریحی
                </div>
                {(blkFa?.solution ?? block.solution).map((s, i) => (
                  <p key={i}>
                    <MathText text={s} onNavigateLink={onNavigateLink} isRtl />
                  </p>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="text-xs font-semibold text-[var(--success-ink)]">
                {t.workedSolution}
              </div>
              {(isFa ? blkFa?.solution ?? block.solution : block.solution).map(
                (s, i) => (
                  <p key={i}>
                    <MathText text={s} onNavigateLink={onNavigateLink} isRtl={isFa} />
                  </p>
                )
              )}
            </>
          )}
          {block.solutionMath && <DisplayMath latex={block.solutionMath} />}
        </div>
      )}
    </div>
  );
};

export const ContentRenderer: React.FC<ContentRendererProps> = ({
  chapter,
  prevChapter,
  nextChapter,
  fontSize,
  languageMode,
  isCompleted,
  onToggleComplete,
  bookmarks,
  onToggleBookmark,
  onNavigate,
  onOpenPdfPage,
  highlightedBlockId,
}) => {
  const [copiedAnchor, setCopiedAnchor] = useState<string | null>(null);
  const t = getUIStrings(languageMode);
  const isFa = languageMode === 'fa';
  const isBilingual = languageMode === 'bilingual';
  const chFa = getChapterFa(chapter.id);

  const proseSizeClass =
    fontSize === 'sm'
      ? 'text-[15px] leading-[1.72]'
      : fontSize === 'lg'
        ? 'text-[18px] leading-[1.85]'
        : 'text-[16px] leading-[1.78]';

  const chapterLabel = isFa
    ? chapter.number
      ? `فصل ${chapter.number}`
      : chFa?.partLabel ?? chapter.partLabel
    : chapter.number
      ? `Chapter ${chapter.number}`
      : chapter.partLabel;

  const chapterTitle = isFa ? chFa?.title ?? chapter.title : chapter.title;
  const chapterSubtitle = isFa
    ? chFa?.subtitle ?? chapter.subtitle
    : chapter.subtitle;
  const chapterSummary = isFa ? chFa?.summary ?? chapter.summary : chapter.summary;
  const chapterPartLabel = isFa
    ? chFa?.partLabel ?? chapter.partLabel
    : chapter.partLabel;

  const chapterRootSectionId = chapter.sections[0]?.id ?? chapter.id;
  const isChapterBookmarked = bookmarks.some(
    (b) => b.chapterId === chapter.id && b.sectionId === chapterRootSectionId
  );

  const copySectionLink = (sectionId: string) => {
    const hash = `${window.location.origin}${window.location.pathname}#${chapter.id}/${sectionId}`;
    navigator.clipboard?.writeText(hash).catch(() => {});
    setCopiedAnchor(sectionId);
    setTimeout(() => setCopiedAnchor(null), 1600);
  };

  const renderTable = (
    headers: string[],
    rows: string[][],
    caption?: string,
    rtl = false
  ) => (
    <div
      dir={rtl ? 'rtl' : 'ltr'}
      className={`overflow-x-auto rounded-lg border border-[var(--border-hairline)] ${
        rtl ? 'font-persian' : ''
      }`}
    >
      <table className="w-full text-start text-sm border-collapse">
        <thead>
          <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            {headers.map((h, i) => (
              <th
                key={i}
                className="px-3.5 py-2.5 text-xs font-semibold text-[var(--ink-primary)]"
              >
                <MathText text={h} onNavigateLink={onNavigate} isRtl={rtl} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-hairline)]">
          {rows.map((row, rIdx) => (
            <tr key={rIdx} className="hover:bg-[var(--bg-surface)]/50">
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className="px-3.5 py-2.5 align-top text-xs sm:text-sm tabular-nums"
                >
                  <MathText text={cell} onNavigateLink={onNavigate} isRtl={rtl} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs text-[var(--ink-muted)]">
          {caption}
        </div>
      )}
    </div>
  );

  const prevFa = prevChapter ? getChapterFa(prevChapter.id) : undefined;
  const nextFa = nextChapter ? getChapterFa(nextChapter.id) : undefined;

  return (
    <article
      className={`flex-1 min-w-0 mx-auto px-4 sm:px-8 py-8 sm:py-10 ${
        isBilingual ? 'max-w-6xl' : 'max-w-[74ch]'
      }`}
    >
      {/* Chapter Header */}
      <header className="mb-8 pb-6 border-b border-[var(--border-hairline)]">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
          <span>{chapterPartLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            {t.pdfPages} {chapter.pdfPageStart}–{chapter.pdfPageEnd}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {chapter.readTimeMinutes} {t.minRead}
          </span>
        </div>

        {isBilingual && chFa ? (
          <div className="mt-3 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div dir="ltr">
              <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)] leading-tight">
                {chapter.number ? `${chapter.number}. ` : ''}
                {chapter.title}
              </h1>
              {chapter.subtitle && (
                <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)]">
                  {chapter.subtitle}
                </p>
              )}
              <p className="mt-2.5 text-sm text-[var(--ink-muted)] leading-relaxed">
                {chapter.summary}
              </p>
            </div>

            <div dir="rtl" className="font-persian">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)] leading-tight">
                {chapter.number ? `${chapter.number}. ` : ''}
                {chFa.title}
              </h1>
              {chFa.subtitle && (
                <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)]">
                  {chFa.subtitle}
                </p>
              )}
              <p className="mt-2.5 text-sm text-[var(--ink-muted)] leading-relaxed">
                {chFa.summary}
              </p>
            </div>
          </div>
        ) : (
          <>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink-primary)] leading-tight">
              {chapter.number ? `${chapter.number}. ` : ''}
              {chapterTitle}
            </h1>
            {chapterSubtitle && (
              <p className="mt-2 text-base text-[var(--ink-secondary)]">
                {chapterSubtitle}
              </p>
            )}
            <p className="mt-3 text-sm text-[var(--ink-muted)] leading-relaxed">
              {chapterSummary}
            </p>
          </>
        )}

        {/* Action Strip */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleComplete}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              isCompleted
                ? 'border-[var(--success-ink)]/40 bg-[var(--success-soft)] text-[var(--success-ink)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="h-3.5 w-3.5" />
            ) : (
              <Circle className="h-3.5 w-3.5" />
            )}
            <span>{isCompleted ? t.completed : t.markChapterRead}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onToggleBookmark(
                chapter.id,
                chapterRootSectionId,
                chapterTitle,
                chapterLabel
              )
            }
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              isChapterBookmarked
                ? 'border-[var(--accent-primary)]/50 bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${isChapterBookmarked ? 'fill-current' : ''}`}
            />
            <span>{isChapterBookmarked ? t.bookmarked : t.bookmark}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenPdfPage(chapter.pdfPageStart)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileText className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>
              {t.openPdf} (p. {chapter.pdfPageStart})
            </span>
          </button>
        </div>
      </header>

      {/* Sections */}
      <div className={`space-y-10 ${proseSizeClass} text-[var(--ink-secondary)]`}>
        {chapter.sections.map((section) => {
          const isSecBookmarked = bookmarks.some(
            (b) => b.chapterId === chapter.id && b.sectionId === section.id
          );
          const isSecHighlighted = highlightedBlockId === section.id;
          const secFaTitle = chFa?.sections[section.id]?.title ?? section.title;

          return (
            <section
              key={section.id}
              id={section.id}
              className={`scroll-mt-20 ${isSecHighlighted ? 'anchor-flash' : ''}`}
            >
              <div className="group mb-4 flex items-start justify-between gap-3 pb-2 border-b border-[var(--border-hairline)]">
                {isBilingual ? (
                  <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <h2 dir="ltr" className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                      {section.number && (
                        <span className="font-mono text-base tabular-nums text-[var(--accent-primary)] mr-2">
                          {section.number}
                        </span>
                      )}
                      {section.title}
                    </h2>
                    <h2 dir="rtl" className="font-persian text-xl font-semibold text-[var(--ink-primary)]">
                      {section.number && (
                        <span className="font-mono text-base tabular-nums text-[var(--accent-primary)] ml-2">
                          {section.number}
                        </span>
                      )}
                      {secFaTitle}
                    </h2>
                  </div>
                ) : (
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
                    {section.number && (
                      <span
                        className={`font-mono text-base sm:text-lg tabular-nums text-[var(--accent-primary)] ${
                          isFa ? 'ml-2.5' : 'mr-2.5'
                        }`}
                      >
                        {section.number}
                      </span>
                    )}
                    {isFa ? secFaTitle : section.title}
                  </h2>
                )}

                <div className="flex items-center gap-1 shrink-0 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                  {section.pdfPage && (
                    <button
                      type="button"
                      onClick={() => onOpenPdfPage(section.pdfPage!)}
                      className="rounded px-1.5 py-1 font-mono text-[11px] tabular-nums text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
                    >
                      p.{section.pdfPage}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onToggleBookmark(
                        chapter.id,
                        section.id,
                        section.number
                          ? `${section.number} ${isFa ? secFaTitle : section.title}`
                          : isFa
                            ? secFaTitle
                            : section.title,
                        chapterLabel
                      )
                    }
                    aria-label={isSecBookmarked ? t.bookmarked : t.bookmark}
                    className={`rounded p-1.5 transition-colors cursor-pointer ${
                      isSecBookmarked
                        ? 'text-[var(--accent-primary)]'
                        : 'text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${isSecBookmarked ? 'fill-current' : ''}`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => copySectionLink(section.id)}
                    aria-label="Copy link"
                    className="rounded p-1.5 text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                  >
                    <Link2 className="h-3.5 w-3.5" />
                  </button>
                  {copiedAnchor === section.id && (
                    <span className="text-[11px] text-[var(--success-ink)] font-medium">
                      {t.copied}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                {section.blocks.map((block) => {
                  const blkFa = chFa?.blocks[block.id];
                  const blockHighlighted = highlightedBlockId === block.id;

                  if (block.type === 'paragraph') {
                    if (isBilingual && blkFa?.text) {
                      return (
                        <div
                          key={block.id}
                          id={block.id}
                          className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-1 scroll-mt-20"
                        >
                          <p dir="ltr">
                            <MathText text={block.text} onNavigateLink={onNavigate} />
                          </p>
                          <p dir="rtl" className="font-persian">
                            <MathText
                              text={blkFa.text}
                              onNavigateLink={onNavigate}
                              isRtl
                            />
                          </p>
                        </div>
                      );
                    }
                    return (
                      <p key={block.id} id={block.id} className="scroll-mt-20">
                        <MathText
                          text={isFa ? blkFa?.text ?? block.text : block.text}
                          onNavigateLink={onNavigate}
                          isRtl={isFa}
                        />
                      </p>
                    );
                  }

                  if (block.type === 'math') {
                    return (
                      <div key={block.id} id={block.id} className="scroll-mt-20">
                        <DisplayMath latex={block.latex} label={block.label} />
                      </div>
                    );
                  }

                  if (block.type === 'list') {
                    const ListTag = block.ordered ? 'ol' : 'ul';
                    if (isBilingual && blkFa?.items) {
                      return (
                        <div
                          key={block.id}
                          id={block.id}
                          className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-1"
                        >
                          <ListTag
                            dir="ltr"
                            className={`space-y-2 pl-5 ${
                              block.ordered ? 'list-decimal' : 'list-disc'
                            } marker:text-[var(--accent-primary)]`}
                          >
                            {block.items.map((item, idx) => (
                              <li key={idx}>
                                <MathText text={item} onNavigateLink={onNavigate} />
                              </li>
                            ))}
                          </ListTag>
                          <ListTag
                            dir="rtl"
                            className={`font-persian space-y-2 pr-5 ${
                              block.ordered ? 'list-decimal' : 'list-disc'
                            } marker:text-[var(--accent-primary)]`}
                          >
                            {blkFa.items.map((item, idx) => (
                              <li key={idx}>
                                <MathText
                                  text={item}
                                  onNavigateLink={onNavigate}
                                  isRtl
                                />
                              </li>
                            ))}
                          </ListTag>
                        </div>
                      );
                    }

                    const items = isFa ? blkFa?.items ?? block.items : block.items;
                    return (
                      <ListTag
                        key={block.id}
                        id={block.id}
                        className={`space-y-2 ${isFa ? 'pr-5' : 'pl-5'} ${
                          block.ordered ? 'list-decimal' : 'list-disc'
                        } marker:text-[var(--accent-primary)]`}
                      >
                        {items.map((item, idx) => (
                          <li key={idx}>
                            <MathText
                              text={item}
                              onNavigateLink={onNavigate}
                              isRtl={isFa}
                            />
                          </li>
                        ))}
                      </ListTag>
                    );
                  }

                  if (block.type === 'table') {
                    if (isBilingual && blkFa?.rows && blkFa?.headers) {
                      return (
                        <div key={block.id} id={block.id} className="my-5 space-y-4">
                          {renderTable(block.headers, block.rows, block.caption, false)}
                          {renderTable(
                            blkFa.headers,
                            blkFa.rows,
                            blkFa.caption,
                            true
                          )}
                        </div>
                      );
                    }
                    return (
                      <div key={block.id} id={block.id} className="my-5">
                        {renderTable(
                          isFa ? blkFa?.headers ?? block.headers : block.headers,
                          isFa ? blkFa?.rows ?? block.rows : block.rows,
                          isFa ? blkFa?.caption ?? block.caption : block.caption,
                          isFa
                        )}
                      </div>
                    );
                  }

                  if (block.type === 'figure') {
                    const caption = isBilingual && blkFa?.caption
                      ? `${block.caption} — ${blkFa.caption}`
                      : isFa
                        ? blkFa?.caption ?? block.caption
                        : block.caption;
                    return (
                      <div key={block.id} id={block.id} className="scroll-mt-20">
                        <MathFigure
                          figureId={block.figureId}
                          number={block.number}
                          caption={caption}
                        />
                      </div>
                    );
                  }

                  if (block.type === 'callout') {
                    return (
                      <div
                        key={block.id}
                        id={block.id}
                        className={`my-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-callout)] p-4 sm:p-5 scroll-mt-20 ${
                          blockHighlighted ? 'anchor-flash' : ''
                        }`}
                      >
                        {isBilingual ? (
                          <>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                              <div dir="ltr">
                                <div className="mb-2 flex items-baseline gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                                  <span className="font-mono text-xs tabular-nums text-[var(--accent-primary)]">
                                    {t.calloutLabels[block.variant]}
                                    {block.number ? ` ${block.number}` : ''}
                                  </span>
                                  <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
                                  <span>{block.title}</span>
                                </div>
                                <div className="space-y-2.5 text-[var(--ink-secondary)]">
                                  {block.paragraphs.map((p, i) => (
                                    <p key={i}>
                                      <MathText text={p} onNavigateLink={onNavigate} />
                                    </p>
                                  ))}
                                </div>
                              </div>

                              <div dir="rtl" className="font-persian">
                                <div className="mb-2 flex items-baseline gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                                  <span className="font-mono text-xs tabular-nums text-[var(--accent-primary)]">
                                    {UI_FA.calloutLabels[block.variant]}
                                    {block.number ? ` ${block.number}` : ''}
                                  </span>
                                  <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
                                  <span>{blkFa?.title ?? block.title}</span>
                                </div>
                                <div className="space-y-2.5 text-[var(--ink-secondary)]">
                                  {(blkFa?.paragraphs ?? block.paragraphs).map((p, i) => (
                                    <p key={i}>
                                      <MathText
                                        text={p}
                                        onNavigateLink={onNavigate}
                                        isRtl
                                      />
                                    </p>
                                  ))}
                                </div>
                              </div>
                            </div>
                            {block.mathBlocks?.map((m, idx) => (
                              <DisplayMath key={idx} latex={m.latex} label={m.label} />
                            ))}
                          </>
                        ) : (
                          <>
                            <div className="mb-2 flex items-baseline gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                              <span className="font-mono text-xs tabular-nums text-[var(--accent-primary)]">
                                {t.calloutLabels[block.variant]}
                                {block.number ? ` ${block.number}` : ''}
                              </span>
                              <span aria-hidden="true" className="text-[var(--ink-muted)]">
                                ·
                              </span>
                              <span>{isFa ? blkFa?.title ?? block.title : block.title}</span>
                            </div>
                            <div className="space-y-2.5 text-[var(--ink-secondary)]">
                              {(isFa
                                ? blkFa?.paragraphs ?? block.paragraphs
                                : block.paragraphs
                              ).map((p, i) => (
                                <p key={i}>
                                  <MathText
                                    text={p}
                                    onNavigateLink={onNavigate}
                                    isRtl={isFa}
                                  />
                                </p>
                              ))}
                              {block.mathBlocks?.map((m, idx) => (
                                <DisplayMath key={idx} latex={m.latex} label={m.label} />
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    );
                  }

                  if (block.type === 'exercise') {
                    return (
                      <ExerciseCard
                        key={block.id}
                        block={block}
                        blkFa={blkFa}
                        languageMode={languageMode}
                        onNavigateLink={onNavigate}
                        isHighlighted={blockHighlighted}
                      />
                    );
                  }

                  return null;
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom mdBook-style Previous / Next Chapter Navigation */}
      <footer className="mt-14 pt-6 border-t border-[var(--border-hairline)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prevChapter ? (
            <button
              type="button"
              onClick={() => onNavigate(prevChapter.id)}
              className="flex items-center gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-start hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-hover)] transition-colors cursor-pointer group"
            >
              {isFa ? (
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent-primary)]" />
              ) : (
                <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent-primary)]" />
              )}
              <div className="min-w-0">
                <div className="text-[11px] text-[var(--ink-muted)]">{t.previous}</div>
                <div className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                  {prevChapter.number ? `${prevChapter.number}. ` : ''}
                  {isFa ? prevFa?.title ?? prevChapter.title : prevChapter.title}
                </div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextChapter && (
            <button
              type="button"
              onClick={() => onNavigate(nextChapter.id)}
              className="flex items-center justify-end gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-end hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-hover)] transition-colors cursor-pointer group"
            >
              <div className="min-w-0">
                <div className="text-[11px] text-[var(--ink-muted)]">{t.next}</div>
                <div className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                  {nextChapter.number ? `${nextChapter.number}. ` : ''}
                  {isFa ? nextFa?.title ?? nextChapter.title : nextChapter.title}
                </div>
              </div>
              {isFa ? (
                <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent-primary)]" />
              ) : (
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent-primary)]" />
              )}
            </button>
          )}
        </div>

        <div className="mt-6 text-center text-xs text-[var(--ink-muted)]">
          {t.footerCredit}
        </div>
      </footer>
    </article>
  );
};
