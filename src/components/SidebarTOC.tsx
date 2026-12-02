import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { CHAPTERS, normalizeBilingualText } from '../data/bookIndex';
import { getUIStrings } from '../data/i18n';
import { getChapterFa } from '../data/translations';
import { BookmarkItem, BookPart, Chapter, LanguageMode } from '../types/book';

interface SidebarTOCProps {
  isOpen: boolean;
  onCloseMobile: () => void;
  activeChapterId: string;
  activeSectionId: string;
  onNavigate: (chapterId: string, sectionId?: string) => void;
  completedChapters: string[];
  bookmarks: BookmarkItem[];
  onRemoveBookmark: (id: string) => void;
  languageMode: LanguageMode;
}

const PART_ORDER: BookPart[] = ['front', 'part1', 'part2', 'back'];

export const SidebarTOC: React.FC<SidebarTOCProps> = ({
  isOpen,
  onCloseMobile,
  activeChapterId,
  activeSectionId,
  onNavigate,
  completedChapters,
  bookmarks,
  onRemoveBookmark,
  languageMode,
}) => {
  const [tab, setTab] = useState<'contents' | 'bookmarks'>('contents');
  const [filterText, setFilterText] = useState('');
  const [collapsedParts, setCollapsedParts] = useState<Record<string, boolean>>({});
  const t = getUIStrings(languageMode);
  const isFa = languageMode === 'fa';

  const togglePart = (part: string) => {
    setCollapsedParts((prev) => ({ ...prev, [part]: !prev[part] }));
  };

  const trackableChapters = useMemo(
    () => CHAPTERS.filter((c) => c.part === 'part1' || c.part === 'part2'),
    []
  );
  const completedCount = useMemo(
    () => trackableChapters.filter((c) => completedChapters.includes(c.id)).length,
    [trackableChapters, completedChapters]
  );
  const progressPct = Math.round((completedCount / trackableChapters.length) * 100);

  const filteredChaptersByPart = useMemo(() => {
    const q = normalizeBilingualText(filterText);
    return PART_ORDER.map((part) => {
      const items = CHAPTERS.filter((ch) => {
        if (ch.part !== part) return false;
        if (!q) return true;
        const chFa = getChapterFa(ch.id);
        return (
          normalizeBilingualText(ch.title).includes(q) ||
          normalizeBilingualText(chFa?.title ?? '').includes(q) ||
          (ch.number && (`chapter ${ch.number}`.includes(q) || `فصل ${ch.number}`.includes(q))) ||
          ch.sections.some(
            (s) =>
              normalizeBilingualText(s.title).includes(q) ||
              normalizeBilingualText(chFa?.sections[s.id]?.title ?? '').includes(q)
          )
        );
      });
      return { part, title: t.partTitles[part], items };
    }).filter((g) => g.items.length > 0);
  }, [filterText, t.partTitles]);

  const handleSelect = (chapterId: string, sectionId?: string) => {
    onNavigate(chapterId, sectionId);
    onCloseMobile();
  };

  const sidebarBody = (
    <div className="flex h-full flex-col bg-[var(--bg-surface)] text-[var(--ink-primary)]">
      {/* Top Switcher & Progress */}
      <div className="border-b border-[var(--border-hairline)] p-3 space-y-3">
        <div className="grid grid-cols-2 gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1">
          <button
            type="button"
            onClick={() => setTab('contents')}
            className={`rounded py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              tab === 'contents'
                ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {t.contents}
          </button>
          <button
            type="button"
            onClick={() => setTab('bookmarks')}
            className={`rounded py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
              tab === 'bookmarks'
                ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {t.bookmarks} ({bookmarks.length})
          </button>
        </div>

        {tab === 'contents' && (
          <div className="relative">
            <Search
              className={`pointer-events-none absolute top-2.5 h-3.5 w-3.5 text-[var(--ink-muted)] ${
                isFa ? 'right-2.5' : 'left-2.5'
              }`}
            />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder={t.filterChapters}
              aria-label={t.filterChapters}
              className={`w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-1.5 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none ${
                isFa ? 'pr-8 pl-7' : 'pl-8 pr-7'
              }`}
            />
            {filterText && (
              <button
                type="button"
                onClick={() => setFilterText('')}
                aria-label={t.clear}
                className={`absolute top-2 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer ${
                  isFa ? 'left-2' : 'right-2'
                }`}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        <div>
          <div className="mb-1 flex items-center justify-between text-[11px] text-[var(--ink-muted)] tabular-nums">
            <span>{t.readingProgress}</span>
            <span>
              {completedCount}/{trackableChapters.length} {t.chaptersCountLabel} ({progressPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
            <div
              className="h-full bg-[var(--accent-primary)] transition-[width] duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Scrollable Navigation Tree */}
      <nav
        aria-label={t.contents}
        className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4"
      >
        {tab === 'contents' ? (
          filteredChaptersByPart.length === 0 ? (
            <p className="px-2 py-6 text-center text-xs text-[var(--ink-muted)]">
              {t.noChaptersMatch} “{filterText}”
            </p>
          ) : (
            filteredChaptersByPart.map((group) => {
              const isCollapsed = collapsedParts[group.part] && !filterText;
              return (
                <div key={group.part}>
                  <button
                    type="button"
                    onClick={() => togglePart(group.part)}
                    className="mb-1 flex w-full items-center justify-between px-2 py-1 text-start text-[11px] font-semibold tracking-wide text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    <span className="truncate">{group.title}</span>
                    {isCollapsed ? (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                    )}
                  </button>

                  {!isCollapsed && (
                    <ul className="space-y-0.5">
                      {group.items.map((ch: Chapter) => {
                        const isActive = ch.id === activeChapterId;
                        const isDone = completedChapters.includes(ch.id);
                        const chFa = getChapterFa(ch.id);
                        const displayTitle = isFa
                          ? chFa?.title ?? ch.title
                          : ch.title;

                        return (
                          <li key={ch.id}>
                            <button
                              type="button"
                              onClick={() => handleSelect(ch.id)}
                              className={`group flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-start text-[13px] transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent-primary)]'
                                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]'
                              }`}
                            >
                              {ch.number && (
                                <span className="mt-0.5 w-5 shrink-0 font-mono text-[11px] tabular-nums text-[var(--ink-muted)]">
                                  {ch.number}.
                                </span>
                              )}
                              <span className="flex-1 leading-snug">
                                <span className="block">{displayTitle}</span>
                                {languageMode === 'bilingual' && chFa && (
                                  <span
                                    dir="rtl"
                                    className="block mt-0.5 font-persian text-[11px] font-normal text-[var(--ink-muted)]"
                                  >
                                    {chFa.title}
                                  </span>
                                )}
                              </span>
                              {isDone && (
                                <Check
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--success-ink)]"
                                  aria-label={t.completed}
                                />
                              )}
                            </button>

                            {(isActive || filterText.trim().length > 0) && ch.sections.length > 0 && (
                              <ul
                                className={`mt-0.5 mb-1.5 space-y-0.5 border-[var(--border-hairline)] ${
                                  isFa
                                    ? 'mr-5 border-r pr-2.5'
                                    : 'ml-5 border-l pl-2.5'
                                }`}
                              >
                                {ch.sections.map((sec) => {
                                  const secActive = isActive && activeSectionId === sec.id;
                                  const secTitle = isFa
                                    ? chFa?.sections[sec.id]?.title ?? sec.title
                                    : sec.title;
                                  return (
                                    <li key={sec.id}>
                                      <button
                                        type="button"
                                        onClick={() => handleSelect(ch.id, sec.id)}
                                        className={`flex w-full items-baseline gap-1.5 rounded px-1.5 py-1 text-start text-xs transition-colors cursor-pointer ${
                                          secActive
                                            ? 'font-medium text-[var(--accent-primary)]'
                                            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                                        }`}
                                      >
                                        {sec.number && (
                                          <span className="shrink-0 font-mono text-[10px] tabular-nums">
                                            {sec.number}
                                          </span>
                                        )}
                                        <span className="truncate">{secTitle}</span>
                                      </button>
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })
          )
        ) : bookmarks.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <Bookmark className="mx-auto mb-2 h-6 w-6 text-[var(--ink-muted)] opacity-60" />
            <p className="text-xs font-medium text-[var(--ink-secondary)]">
              {t.noBookmarksTitle}
            </p>
            <p className="mt-1 text-[11px] text-[var(--ink-muted)]">
              {t.noBookmarksHint}
            </p>
          </div>
        ) : (
          <ul className="space-y-1.5 px-1">
            {bookmarks.map((bm) => (
              <li
                key={bm.id}
                className="flex items-start justify-between gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2.5"
              >
                <button
                  type="button"
                  onClick={() => handleSelect(bm.chapterId, bm.sectionId)}
                  className="flex-1 min-w-0 text-start cursor-pointer group"
                >
                  <div className="text-[11px] text-[var(--ink-muted)]">
                    {bm.chapterLabel}
                  </div>
                  <div className="text-xs font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)] truncate">
                    {bm.title}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveBookmark(bm.id)}
                  aria-label={bm.title}
                  className="shrink-0 rounded p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </div>
  );

  return (
    <>
      {isOpen && (
        <aside
          className={`hidden md:block w-72 shrink-0 border-[var(--border-hairline)] h-[calc(100vh-3.5rem)] sticky top-14 ${
            isFa ? 'border-l' : 'border-r'
          }`}
        >
          {sidebarBody}
        </aside>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside
            className={`relative z-50 w-72 max-w-[85vw] h-full border-[var(--border-hairline)] shadow-xl ${
              isFa ? 'border-l' : 'border-r'
            }`}
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3">
              <span className="font-display text-sm font-semibold">{t.contents}</span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label={t.closeHint}
                className="rounded p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="h-[calc(100%-3rem)]">{sidebarBody}</div>
          </aside>
        </div>
      )}
    </>
  );
};
