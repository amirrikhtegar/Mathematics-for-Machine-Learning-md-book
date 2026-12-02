import {
  BookOpen,
  FileText,
  HelpCircle,
  Menu,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sigma,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { getUIStrings } from '../data/i18n';
import {
  ConcreteThemeId,
  FontSizeId,
  LanguageMode,
  ThemeId,
} from '../types/book';

interface TopBarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onOpenSearch: () => void;
  onOpenSymbols: () => void;
  onOpenPdf: () => void;
  onOpenShortcuts: () => void;
  theme: ThemeId;
  resolvedTheme: ConcreteThemeId;
  onSelectTheme: (t: ThemeId) => void;
  fontSize: FontSizeId;
  onSelectFontSize: (s: FontSizeId) => void;
  languageMode: LanguageMode;
  onSelectLanguageMode: (mode: LanguageMode) => void;
  onNavigateHome: () => void;
}

const THEME_OPTIONS: { id: ThemeId; swatch: string; border: string }[] = [
  { id: 'auto', swatch: 'linear-gradient(135deg, #ffffff 50%, #141617 50%)', border: '#9ca3af' },
  { id: 'light', swatch: '#ffffff', border: '#d4d4d8' },
  { id: 'rust', swatch: '#e1e1db', border: '#9a3412' },
  { id: 'coal', swatch: '#141617', border: '#60a5fa' },
  { id: 'navy', swatch: '#161923', border: '#38bdf8' },
  { id: 'ayu', swatch: '#0f1419', border: '#ffb454' },
];

export const TopBar: React.FC<TopBarProps> = ({
  sidebarOpen,
  onToggleSidebar,
  onOpenSearch,
  onOpenSymbols,
  onOpenPdf,
  onOpenShortcuts,
  theme,
  onSelectTheme,
  fontSize,
  onSelectFontSize,
  languageMode,
  onSelectLanguageMode,
  onNavigateHome,
}) => {
  const [themeOpen, setThemeOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const t = getUIStrings(languageMode);

  useEffect(() => {
    if (!themeOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [themeOpen]);

  return (
    <header className="sticky top-0 z-30 h-14 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
      <div className="flex h-full items-center justify-between gap-3 px-3 sm:px-5">
        {/* Zone 1: Sidebar Toggle + Wordmark */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={sidebarOpen ? 'Hide table of contents' : 'Show table of contents'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
          >
            <Menu className="h-4 w-4 md:hidden" />
            {sidebarOpen ? (
              <PanelLeftClose className="hidden h-4 w-4 md:block" />
            ) : (
              <PanelLeftOpen className="hidden h-4 w-4 md:block" />
            )}
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2 text-start min-w-0 cursor-pointer group"
          >
            <BookOpen className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
            <span className="font-display text-sm sm:text-base lg:text-lg font-semibold tracking-tight text-[var(--ink-primary)] truncate group-hover:text-[var(--accent-primary)] transition-colors">
              {t.bookTitle}
            </span>
          </button>
        </div>

        {/* Zone 2 & 3: Language Switcher + Reader Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Compact 3-Mode Language Switcher */}
          <div
            role="group"
            aria-label="Reading language mode"
            className="flex items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5 shrink-0"
          >
            {(['en', 'fa', 'bilingual'] as LanguageMode[]).map((mode) => {
              const active = languageMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onSelectLanguageMode(mode)}
                  className={`rounded px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {t.languageLabel[mode]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title={`${t.search} (S / Ctrl+K)`}
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{t.search}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSymbols}
            className="flex h-9 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title={`${t.notation} (N)`}
          >
            <Sigma className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">{t.notation}</span>
          </button>

          <div className="relative" ref={popoverRef}>
            <button
              type="button"
              onClick={() => setThemeOpen((v) => !v)}
              aria-expanded={themeOpen}
              aria-label={t.colorTheme}
              className="flex h-9 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title={`${t.theme} (T)`}
            >
              <Palette className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">{t.theme}</span>
            </button>

            {themeOpen && (
              <div
                dir={languageMode === 'fa' ? 'rtl' : 'ltr'}
                className={`absolute ${
                  languageMode === 'fa' ? 'left-0' : 'right-0'
                } mt-2 w-60 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3 shadow-lg z-50`}
              >
                <div className="mb-2 text-xs font-semibold text-[var(--ink-secondary)]">
                  {t.colorTheme}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {THEME_OPTIONS.map((opt) => {
                    const active = theme === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          onSelectTheme(opt.id);
                          setThemeOpen(false);
                        }}
                        className={`flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-start text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                            : 'border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-sm border"
                          style={{
                            background: opt.swatch,
                            borderColor: opt.border,
                          }}
                        />
                        <span className="truncate">{t.themeLabels[opt.id]}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 pt-3 border-t border-[var(--border-hairline)]">
                  <div className="mb-2 text-xs font-semibold text-[var(--ink-secondary)]">
                    {t.textSize}
                  </div>
                  <div
                    dir="ltr"
                    className="grid grid-cols-3 gap-1 rounded-md bg-[var(--bg-surface)] p-1 border border-[var(--border-hairline)]"
                  >
                    {(
                      [
                        { id: 'sm', label: 'A−' },
                        { id: 'md', label: 'A' },
                        { id: 'lg', label: 'A+' },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectFontSize(item.id)}
                        className={`rounded py-1 text-xs font-medium transition-colors cursor-pointer ${
                          fontSize === item.id
                            ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] shadow-xs'
                            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenPdf}
            className="flex h-9 items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-2.5 text-xs font-medium text-[var(--accent-contrast)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            title={t.openPdf}
          >
            <FileText className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.pdf}</span>
          </button>

          <button
            type="button"
            onClick={onOpenShortcuts}
            aria-label={t.shortcuts}
            title={`${t.shortcuts} (?)`}
            className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
          >
            <HelpCircle className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
