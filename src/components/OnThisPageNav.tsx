import React from 'react';
import { getUIStrings } from '../data/i18n';
import { getChapterFa } from '../data/translations';
import { Chapter, LanguageMode } from '../types/book';

interface OnThisPageNavProps {
  chapter: Chapter;
  activeSectionId: string;
  onSelectSection: (sectionId: string) => void;
  languageMode: LanguageMode;
}

export const OnThisPageNav: React.FC<OnThisPageNavProps> = ({
  chapter,
  activeSectionId,
  onSelectSection,
  languageMode,
}) => {
  if (chapter.sections.length === 0) return null;
  const t = getUIStrings(languageMode);
  const isFa = languageMode === 'fa';
  const chFa = getChapterFa(chapter.id);

  return (
    <aside className="hidden xl:block w-56 shrink-0">
      <div
        className={`sticky top-20 border-[var(--border-hairline)] ${
          isFa ? 'pr-4 border-r' : 'pl-4 border-l'
        }`}
      >
        <div className="mb-2.5 text-[11px] font-semibold tracking-wide text-[var(--ink-muted)]">
          {t.onThisPage}
        </div>
        <ul className="space-y-1.5">
          {chapter.sections.map((sec) => {
            const active = activeSectionId === sec.id;
            const title = isFa ? chFa?.sections[sec.id]?.title ?? sec.title : sec.title;
            return (
              <li key={sec.id}>
                <button
                  type="button"
                  onClick={() => onSelectSection(sec.id)}
                  className={`flex w-full items-baseline gap-1.5 text-start text-xs leading-snug transition-colors cursor-pointer ${
                    active
                      ? 'font-semibold text-[var(--accent-primary)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {sec.number && (
                    <span className="shrink-0 font-mono text-[10px] tabular-nums">
                      {sec.number}
                    </span>
                  )}
                  <span className="line-clamp-2">{title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
};
