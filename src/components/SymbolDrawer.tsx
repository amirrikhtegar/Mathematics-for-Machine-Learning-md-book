import { ArrowUpRight, Search, X } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { normalizeBilingualText } from '../data/bookIndex';
import { getUIStrings } from '../data/i18n';
import { ACRONYMS_DATA, SYMBOLS_DATA } from '../data/symbols';
import { ACRONYMS_FA, SYMBOL_CATEGORIES_FA, SYMBOLS_FA } from '../data/translations/symbolsFa';
import { LanguageMode, SymbolCategory } from '../types/book';
import { InlineKatex, MathText } from './MathText';

interface SymbolDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (chapterId: string, sectionId?: string) => void;
  languageMode: LanguageMode;
}

const CATEGORIES: ('All' | SymbolCategory)[] = [
  'All',
  'Sets & Spaces',
  'Linear Algebra',
  'Calculus & Optimization',
  'Probability & Distributions',
  'Machine Learning',
];

export const SymbolDrawer: React.FC<SymbolDrawerProps> = ({
  isOpen,
  onClose,
  onNavigate,
  languageMode,
}) => {
  const [mode, setMode] = useState<'symbols' | 'acronyms'>('symbols');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | SymbolCategory>('All');
  const t = getUIStrings(languageMode);
  const isFa = languageMode === 'fa';

  const filteredSymbols = useMemo(() => {
    const q = normalizeBilingualText(query);
    return SYMBOLS_DATA.filter((sym) => {
      if (category !== 'All' && sym.category !== category) return false;
      if (!q) return true;
      const fa = SYMBOLS_FA[sym.id];
      return (
        normalizeBilingualText(sym.name).includes(q) ||
        normalizeBilingualText(sym.meaning).includes(q) ||
        normalizeBilingualText(fa?.name ?? '').includes(q) ||
        normalizeBilingualText(fa?.meaning ?? '').includes(q) ||
        sym.latex.toLowerCase().includes(q) ||
        normalizeBilingualText(sym.chapterLabel).includes(q)
      );
    });
  }, [query, category]);

  const filteredAcronyms = useMemo(() => {
    const q = normalizeBilingualText(query);
    return ACRONYMS_DATA.filter((a) => {
      if (!q) return true;
      const fa = ACRONYMS_FA[a.id];
      return (
        a.acronym.toLowerCase().includes(q) ||
        normalizeBilingualText(a.meaning).includes(q) ||
        normalizeBilingualText(fa?.meaning ?? '').includes(q)
      );
    });
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      dir={isFa ? 'rtl' : 'ltr'}
      className={`fixed inset-0 z-50 flex ${
        isFa ? 'justify-start' : 'justify-end'
      } bg-black/45 backdrop-blur-xs`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.notationDrawerTitle}
    >
      <aside
        className={`flex h-full w-full max-w-md flex-col border-[var(--border-hairline)] bg-[var(--bg-canvas)] shadow-2xl ${
          isFa ? 'border-r' : 'border-l'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-3.5">
          <div>
            <h2 className="font-display text-base font-semibold text-[var(--ink-primary)]">
              {t.notationDrawerTitle}
            </h2>
            <p className="text-xs text-[var(--ink-muted)]">
              {t.notationDrawerSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeHint}
            className="rounded p-1.5 text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-2.5">
          <div className="grid grid-cols-2 gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1">
            <button
              type="button"
              onClick={() => setMode('symbols')}
              className={`rounded py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                mode === 'symbols'
                  ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {t.symbolsTab} ({SYMBOLS_DATA.length})
            </button>
            <button
              type="button"
              onClick={() => setMode('acronyms')}
              className={`rounded py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                mode === 'acronyms'
                  ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {t.acronymsTab} ({ACRONYMS_DATA.length})
            </button>
          </div>

          <div className="relative">
            <Search
              className={`pointer-events-none absolute top-2.5 h-3.5 w-3.5 text-[var(--ink-muted)] ${
                isFa ? 'right-2.5' : 'left-2.5'
              }`}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                mode === 'symbols'
                  ? t.filterSymbolsPlaceholder
                  : t.filterAcronymsPlaceholder
              }
              className={`w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-1.5 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none ${
                isFa ? 'pr-8 pl-3' : 'pl-8 pr-3'
              }`}
            />
          </div>

          {mode === 'symbols' && (
            <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded px-2 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    category === cat
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                      : 'text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {isFa ? SYMBOL_CATEGORIES_FA[cat] ?? cat : cat}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[var(--border-hairline)]">
          {mode === 'symbols' ? (
            filteredSymbols.length === 0 ? (
              <p className="p-8 text-center text-xs text-[var(--ink-muted)]">
                {t.noSymbolsMatch} “{query}”
              </p>
            ) : (
              filteredSymbols.map((sym) => {
                const fa = SYMBOLS_FA[sym.id];
                return (
                  <div key={sym.id} className="p-3.5 hover:bg-[var(--bg-surface)]/60">
                    <div className="flex items-start justify-between gap-3">
                      <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-sm text-[var(--ink-primary)]">
                        <InlineKatex latex={sym.latex} />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate(sym.chapterId, sym.sectionId);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)] hover:underline shrink-0 cursor-pointer"
                      >
                        <span>{isFa ? fa?.chapterLabel ?? sym.chapterLabel : sym.chapterLabel}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="mt-2 text-xs font-semibold text-[var(--ink-primary)]">
                      {isFa ? fa?.name ?? sym.name : sym.name}
                      <span className="mx-1.5 font-normal text-[var(--ink-muted)]">·</span>
                      <span className="font-normal text-[var(--ink-muted)]">
                        {isFa ? fa?.category ?? sym.category : sym.category}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)] leading-relaxed">
                      <MathText text={isFa ? fa?.meaning ?? sym.meaning : sym.meaning} isRtl={isFa} />
                    </p>
                    {languageMode === 'bilingual' && fa && (
                      <div dir="rtl" className="mt-2 pt-2 border-t border-[var(--border-hairline)] font-persian">
                        <div className="text-xs font-semibold text-[var(--ink-primary)]">
                          {fa.name}
                        </div>
                        <p className="mt-0.5 text-xs text-[var(--ink-secondary)] leading-relaxed">
                          <MathText text={fa.meaning} isRtl />
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            )
          ) : filteredAcronyms.length === 0 ? (
            <p className="p-8 text-center text-xs text-[var(--ink-muted)]">
              {t.noAcronymsMatch} “{query}”
            </p>
          ) : (
            filteredAcronyms.map((acr) => {
              const fa = ACRONYMS_FA[acr.id];
              return (
                <div
                  key={acr.id}
                  className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-[var(--bg-surface)]/60"
                >
                  <div className="min-w-0 flex-1">
                    <span dir="ltr" className="bidi-isolate font-mono text-xs font-semibold text-[var(--ink-primary)]">
                      {acr.acronym}
                    </span>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      {isFa ? fa?.meaning ?? acr.meaning : acr.meaning}
                    </p>
                    {languageMode === 'bilingual' && fa && (
                      <p dir="rtl" className="mt-1 font-persian text-xs text-[var(--ink-muted)]">
                        {fa.meaning}
                      </p>
                    )}
                  </div>
                  {acr.chapterId && acr.chapterLabel && (
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate(acr.chapterId!);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)] hover:underline shrink-0 cursor-pointer"
                    >
                      <span>{isFa ? fa?.chapterLabel ?? acr.chapterLabel : acr.chapterLabel}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
};
