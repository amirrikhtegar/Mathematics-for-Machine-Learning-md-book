/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ContentRenderer } from './components/ContentRenderer';
import { OnThisPageNav } from './components/OnThisPageNav';
import { PdfViewerModal } from './components/PdfViewerModal';
import { SearchModal } from './components/SearchModal';
import { ShortcutsModal } from './components/ShortcutsModal';
import { SidebarTOC } from './components/SidebarTOC';
import { SymbolDrawer } from './components/SymbolDrawer';
import { TopBar } from './components/TopBar';
import { CHAPTERS, CHAPTER_MAP, getAdjacentChapters } from './data/bookIndex';
import {
  BookmarkItem,
  ConcreteThemeId,
  FontSizeId,
  LanguageMode,
  ThemeId,
} from './types/book';

const STORAGE_KEYS = {
  theme: 'mml_reader_theme',
  fontSize: 'mml_reader_font_size',
  language: 'mml_reader_language',
  completed: 'mml_reader_completed_chapters',
  bookmarks: 'mml_reader_bookmarks',
  sidebar: 'mml_reader_sidebar_open',
};

const THEME_CYCLE: ConcreteThemeId[] = ['light', 'rust', 'coal', 'navy', 'ayu'];
const DARK_THEMES: ConcreteThemeId[] = ['coal', 'navy', 'ayu'];
const LANGUAGE_CYCLE: LanguageMode[] = ['en', 'fa', 'bilingual'];

function getInitialHashState(): { chapterId: string; sectionId?: string } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { chapterId: 'foreword' };
  const [chId, secId] = raw.split('/');
  if (chId && CHAPTER_MAP[chId]) {
    return { chapterId: chId, sectionId: secId };
  }
  return { chapterId: 'foreword' };
}

export default function App() {
  const initialNav = useMemo(() => getInitialHashState(), []);

  const [theme, setTheme] = useState<ThemeId>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme) as ThemeId | null;
    return saved || 'auto';
  });

  const [osDark, setOsDark] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  );

  const [fontSize, setFontSize] = useState<FontSizeId>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.fontSize) as FontSizeId | null;
    return saved || 'md';
  });

  const [languageMode, setLanguageMode] = useState<LanguageMode>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.language) as LanguageMode | null;
    return saved || 'en';
  });

  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.sidebar);
    if (saved !== null) return saved === 'true';
    return typeof window !== 'undefined' ? window.innerWidth >= 768 : true;
  });

  const [activeChapterId, setActiveChapterId] = useState<string>(
    initialNav.chapterId
  );
  const [activeSectionId, setActiveSectionId] = useState<string>(
    initialNav.sectionId ||
      CHAPTER_MAP[initialNav.chapterId]?.sections[0]?.id ||
      ''
  );
  const [highlightedBlockId, setHighlightedBlockId] = useState<string | null>(
    null
  );

  const [completedChapters, setCompletedChapters] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.completed);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.bookmarks);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [symbolsOpen, setSymbolsOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [pdfModal, setPdfModal] = useState<{ open: boolean; page: number }>({
    open: false,
    page: 1,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setOsDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const resolvedTheme: ConcreteThemeId =
    theme === 'auto' ? (osDark ? 'coal' : 'light') : theme;

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', resolvedTheme);
    if (DARK_THEMES.includes(resolvedTheme)) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme, resolvedTheme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.fontSize, fontSize);
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.language, languageMode);
  }, [languageMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.sidebar, String(sidebarOpen));
  }, [sidebarOpen]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.completed,
      JSON.stringify(completedChapters)
    );
  }, [completedChapters]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
  }, [bookmarks]);

  const activeChapter = CHAPTER_MAP[activeChapterId] ?? CHAPTERS[0];
  const { prev: prevChapter, next: nextChapter } = useMemo(
    () => getAdjacentChapters(activeChapter.id),
    [activeChapter.id]
  );

  const navigateTo = useCallback(
    (chapterId: string, sectionId?: string, blockId?: string) => {
      const targetChapter = CHAPTER_MAP[chapterId];
      if (!targetChapter) return;

      const resolvedSection =
        sectionId || targetChapter.sections[0]?.id || '';
      setActiveChapterId(chapterId);
      setActiveSectionId(resolvedSection);

      const hashTarget = resolvedSection
        ? `#${chapterId}/${resolvedSection}`
        : `#${chapterId}`;
      if (window.location.hash !== hashTarget) {
        window.history.replaceState(null, '', hashTarget);
      }

      const targetElId = blockId || sectionId;
      if (targetElId) {
        setHighlightedBlockId(targetElId);
        setTimeout(() => {
          const el = document.getElementById(targetElId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
        setTimeout(() => setHighlightedBlockId(null), 2000);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialHashState();
      setActiveChapterId(next.chapterId);
      if (next.sectionId) {
        setActiveSectionId(next.sectionId);
        const el = document.getElementById(next.sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        setActiveSectionId(
          CHAPTER_MAP[next.chapterId]?.sections[0]?.id || ''
        );
        window.scrollTo({ top: 0 });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const sections = activeChapter.sections;
    if (sections.length === 0) return;

    const handleScroll = () => {
      let current = sections[0].id;
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 130) {
            current = sec.id;
          }
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeChapter]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }

      if (e.key === 'Escape') {
        setSearchOpen(false);
        setSymbolsOpen(false);
        setShortcutsOpen(false);
        setPdfModal((p) => ({ ...p, open: false }));
        return;
      }

      if (isTyping) return;
      if (searchOpen || symbolsOpen || shortcutsOpen || pdfModal.open) return;

      if (e.key === '/' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen(true);
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setSymbolsOpen(true);
      } else if (e.key.toLowerCase() === 't') {
        e.preventDefault();
        const idx = THEME_CYCLE.indexOf(resolvedTheme);
        setTheme(THEME_CYCLE[(idx + 1) % THEME_CYCLE.length]);
      } else if (e.key.toLowerCase() === 'l') {
        e.preventDefault();
        const idx = LANGUAGE_CYCLE.indexOf(languageMode);
        setLanguageMode(LANGUAGE_CYCLE[(idx + 1) % LANGUAGE_CYCLE.length]);
      } else if (e.key === 'ArrowLeft') {
        const targetCh = languageMode === 'fa' ? nextChapter : prevChapter;
        if (targetCh) {
          e.preventDefault();
          navigateTo(targetCh.id);
        }
      } else if (e.key === 'ArrowRight') {
        const targetCh = languageMode === 'fa' ? prevChapter : nextChapter;
        if (targetCh) {
          e.preventDefault();
          navigateTo(targetCh.id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    languageMode,
    navigateTo,
    nextChapter,
    pdfModal.open,
    prevChapter,
    resolvedTheme,
    searchOpen,
    shortcutsOpen,
    symbolsOpen,
  ]);

  const toggleChapterComplete = (chapterId: string) => {
    setCompletedChapters((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const toggleBookmark = (
    chapterId: string,
    sectionId: string,
    title: string,
    chapterLabel: string
  ) => {
    const id = `${chapterId}::${sectionId}`;
    setBookmarks((prev) => {
      if (prev.some((b) => b.id === id)) {
        return prev.filter((b) => b.id !== id);
      }
      return [
        { id, chapterId, sectionId, title, chapterLabel, createdAt: Date.now() },
        ...prev,
      ];
    });
  };

  const removeBookmark = (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  };

  const rootDir = languageMode === 'fa' ? 'rtl' : 'ltr';

  return (
    <div
      dir={rootDir}
      className={`min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-150 ${
        languageMode === 'fa' ? 'font-persian' : ''
      }`}
    >
      <TopBar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenSymbols={() => setSymbolsOpen(true)}
        onOpenPdf={() =>
          setPdfModal({ open: true, page: activeChapter.pdfPageStart })
        }
        onOpenShortcuts={() => setShortcutsOpen(true)}
        theme={theme}
        resolvedTheme={resolvedTheme}
        onSelectTheme={setTheme}
        fontSize={fontSize}
        onSelectFontSize={setFontSize}
        languageMode={languageMode}
        onSelectLanguageMode={setLanguageMode}
        onNavigateHome={() => navigateTo('foreword')}
      />

      <div className="flex min-h-[calc(100vh-3.5rem)]">
        <SidebarTOC
          isOpen={sidebarOpen}
          onCloseMobile={() => setSidebarOpen(false)}
          activeChapterId={activeChapter.id}
          activeSectionId={activeSectionId}
          onNavigate={(chId, secId) => navigateTo(chId, secId)}
          completedChapters={completedChapters}
          bookmarks={bookmarks}
          onRemoveBookmark={removeBookmark}
          languageMode={languageMode}
        />

        <main className="flex-1 min-w-0 flex items-start justify-center px-1 sm:px-4">
          <ContentRenderer
            chapter={activeChapter}
            prevChapter={prevChapter}
            nextChapter={nextChapter}
            fontSize={fontSize}
            languageMode={languageMode}
            isCompleted={completedChapters.includes(activeChapter.id)}
            onToggleComplete={() => toggleChapterComplete(activeChapter.id)}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            onNavigate={(chId, secId) => navigateTo(chId, secId)}
            onOpenPdfPage={(page) => setPdfModal({ open: true, page })}
            highlightedBlockId={highlightedBlockId}
          />

          <div className={`py-10 ${languageMode === 'fa' ? 'pl-4' : 'pr-4'}`}>
            <OnThisPageNav
              chapter={activeChapter}
              activeSectionId={activeSectionId}
              onSelectSection={(secId) => navigateTo(activeChapter.id, secId)}
              languageMode={languageMode}
            />
          </div>
        </main>
      </div>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={(chId, secId, blkId) => navigateTo(chId, secId, blkId)}
        languageMode={languageMode}
      />

      <SymbolDrawer
        isOpen={symbolsOpen}
        onClose={() => setSymbolsOpen(false)}
        onNavigate={(chId, secId) => navigateTo(chId, secId)}
        languageMode={languageMode}
      />

      <PdfViewerModal
        isOpen={pdfModal.open}
        page={pdfModal.page}
        onClose={() => setPdfModal((p) => ({ ...p, open: false }))}
        languageMode={languageMode}
      />

      <ShortcutsModal
        isOpen={shortcutsOpen}
        onClose={() => setShortcutsOpen(false)}
        languageMode={languageMode}
      />
    </div>
  );
}
