import { X } from 'lucide-react';
import React from 'react';
import { getUIStrings } from '../data/i18n';
import { LanguageMode } from '../types/book';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
  languageMode: LanguageMode;
}

const KEY_COMBOS = [
  ['S', '/'],
  ['Cmd/Ctrl', 'K'],
  ['←'],
  ['→'],
  ['N'],
  ['T'],
  ['L'],
  ['?'],
  ['Esc'],
];

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({
  isOpen,
  onClose,
  languageMode,
}) => {
  if (!isOpen) return null;
  const t = getUIStrings(languageMode);
  const isFa = languageMode === 'fa';

  return (
    <div
      dir={isFa ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.keyboardShortcutsTitle}
    >
      <div
        className="w-full max-w-md rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-3.5">
          <h2 className="font-display text-base font-semibold text-[var(--ink-primary)]">
            {t.keyboardShortcutsTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeHint}
            className="rounded p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="divide-y divide-[var(--border-hairline)] px-5 py-2">
          {KEY_COMBOS.map((keys, index) => (
            <li
              key={index}
              className="flex items-center justify-between gap-4 py-2.5 text-xs"
            >
              <span className="text-[var(--ink-secondary)]">
                {t.shortcutDescriptions[index]}
              </span>
              <div dir="ltr" className="flex items-center gap-1 shrink-0">
                {keys.map((k, idx) => (
                  <React.Fragment key={k}>
                    {idx > 0 && <span className="text-[var(--ink-muted)]">/</span>}
                    <kbd className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-primary)]">
                      {k}
                    </kbd>
                  </React.Fragment>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
