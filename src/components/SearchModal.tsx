import { CornerDownLeft, Search, X } from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { runBookSearch } from '../data/bookIndex';
import { getUIStrings } from '../data/i18n';
import { LanguageMode, SearchDocKind } from '../types/book';
import { InlineKatex, MathText } from './MathText';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (chapterId: string, sectionId: string, blockId?: string) => void;
  languageMode: LanguageMode;
}

const FILTER_IDS: ('all' | SearchDocKind)[] = [
  'all',
  'section',
  'definition',
  'theorem',
  'example',
  'exercise',
  'symbol',
];

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectResult,
  languageMode,
}) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | SearchDocKind>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const t = getUIStrings(languageMode);
  const isFa = languageMode === 'fa';

  useEffect(() => {
    if (isOpen) {
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const { results, counts } = useMemo(
    () => runBookSearch(query, filter, 50),
    [query, filter]
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, filter]);

  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        results.length > 0 ? (prev + 1) % results.length : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      const doc = results[selectedIndex].doc;
      onSelectResult(doc.chapterId, doc.sectionId, doc.blockId);
      onClose();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div
      dir={isFa ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 backdrop-blur-xs pt-12 sm:pt-20 px-3"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.search}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="flex-1 bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded px-2 py-0.5 text-xs text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              {t.clear}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeHint}
            className="rounded p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2">
          {FILTER_IDS.map((id) => {
            const active = filter === id;
            const count = counts[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {t.searchFilterLabels[id]} ({count})
              </button>
            );
          })}
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[var(--border-hairline)]">
          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-[var(--ink-secondary)]">
                {t.noSearchResultsTitle}
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                {t.noSearchResultsHint}
              </p>
            </div>
          ) : (
            results.map(({ doc }, idx) => {
              const isSelected = idx === selectedIndex;
              const primaryTitle = isFa ? doc.titleFa ?? doc.title : doc.title;
              const primaryChapter = isFa
                ? doc.chapterTitleFa ?? doc.chapterTitle
                : doc.chapterTitle;
              const primaryPreview = isFa
                ? doc.previewFa ?? doc.preview
                : doc.preview;

              return (
                <button
                  key={doc.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    onSelectResult(doc.chapterId, doc.sectionId, doc.blockId);
                    onClose();
                  }}
                  className={`flex w-full items-start justify-between gap-4 px-4 py-3 text-start transition-colors cursor-pointer ${
                    isSelected ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--ink-muted)]">
                      <span className="font-semibold text-[var(--accent-primary)]">
                        {t.searchKindLabels[doc.kind]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{primaryChapter}</span>
                      {doc.pdfPage && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">p. {doc.pdfPage}</span>
                        </>
                      )}
                    </div>

                    <div className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                      <MathText text={primaryTitle} highlightQuery={query} isRtl={isFa} />
                    </div>

                    {languageMode === 'bilingual' && doc.titleFa && (
                      <div dir="rtl" className="mt-0.5 font-persian text-xs font-medium text-[var(--ink-secondary)]">
                        <MathText text={doc.titleFa} highlightQuery={query} isRtl />
                      </div>
                    )}

                    {doc.latex && (
                      <div className="mt-1 text-xs text-[var(--ink-primary)] overflow-x-auto">
                        <InlineKatex latex={doc.latex} />
                      </div>
                    )}

                    <p className="mt-1 line-clamp-2 text-xs text-[var(--ink-muted)] leading-relaxed">
                      <MathText text={primaryPreview} highlightQuery={query} isRtl={isFa} />
                    </p>
                  </div>

                  {isSelected && (
                    <CornerDownLeft className="mt-2 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-[11px] text-[var(--ink-muted)]">
          <div className="flex items-center gap-3">
            <span>↑↓ {t.navHint}</span>
            <span>↵ {t.openHint}</span>
            <span>Esc {t.closeHint}</span>
          </div>
          <span className="tabular-nums">
            {results.length} {t.shownCount}
          </span>
        </div>
      </div>
    </div>
  );
};
