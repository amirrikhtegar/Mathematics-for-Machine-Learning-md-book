export type ThemeId = 'auto' | 'light' | 'rust' | 'coal' | 'navy' | 'ayu';
export type ConcreteThemeId = 'light' | 'rust' | 'coal' | 'navy' | 'ayu';
export type FontSizeId = 'sm' | 'md' | 'lg';
export type LanguageMode = 'en' | 'fa' | 'bilingual';
export type BookPart = 'front' | 'part1' | 'part2' | 'back';
export type CalloutVariant = 'definition' | 'theorem' | 'example' | 'remark';

export type FigureId =
  | 'vectors-subspace'
  | 'orthogonal-projection'
  | 'svd-geometry'
  | 'gradient-contours'
  | 'gaussian-contours'
  | 'convex-epigraph'
  | 'linear-regression-proj'
  | 'pca-projection'
  | 'svm-margin';

export type ContentBlock =
  | {
      id: string;
      type: 'paragraph';
      text: string;
    }
  | {
      id: string;
      type: 'math';
      latex: string;
      label?: string;
      caption?: string;
    }
  | {
      id: string;
      type: 'callout';
      variant: CalloutVariant;
      number?: string;
      title: string;
      paragraphs: string[];
      mathBlocks?: { latex: string; label?: string }[];
      proof?: string[];
    }
  | {
      id: string;
      type: 'list';
      ordered?: boolean;
      items: string[];
    }
  | {
      id: string;
      type: 'table';
      caption?: string;
      headers: string[];
      rows: string[][];
    }
  | {
      id: string;
      type: 'figure';
      figureId: FigureId;
      number: string;
      caption: string;
    }
  | {
      id: string;
      type: 'exercise';
      number: string;
      title?: string;
      prompt: string[];
      math?: string;
      hint: string[];
      solution: string[];
      solutionMath?: string;
    };

export interface Section {
  id: string;
  number?: string;
  title: string;
  pdfPage?: number;
  blocks: ContentBlock[];
}

export interface Chapter {
  id: string;
  slug: string;
  part: BookPart;
  partLabel: string;
  number?: string;
  title: string;
  subtitle?: string;
  summary: string;
  pdfPageStart: number;
  pdfPageEnd: number;
  readTimeMinutes: number;
  sections: Section[];
}

export interface BlockTranslation {
  text?: string;
  title?: string;
  paragraphs?: string[];
  items?: string[];
  caption?: string;
  headers?: string[];
  rows?: string[][];
  prompt?: string[];
  hint?: string[];
  solution?: string[];
}

export interface SectionTranslation {
  title: string;
}

export interface ChapterTranslation {
  partLabel: string;
  title: string;
  subtitle?: string;
  summary: string;
  sections: Record<string, SectionTranslation>;
  blocks: Record<string, BlockTranslation>;
}

export type SymbolCategory =
  | 'Sets & Spaces'
  | 'Linear Algebra'
  | 'Calculus & Optimization'
  | 'Probability & Distributions'
  | 'Machine Learning';

export interface SymbolEntry {
  id: string;
  latex: string;
  name: string;
  meaning: string;
  category: SymbolCategory;
  chapterId: string;
  sectionId: string;
  chapterLabel: string;
}

export interface SymbolTranslation {
  name: string;
  meaning: string;
  category: string;
  chapterLabel: string;
}

export interface AcronymEntry {
  id: string;
  acronym: string;
  meaning: string;
  chapterId?: string;
  chapterLabel?: string;
}

export interface AcronymTranslation {
  meaning: string;
  chapterLabel?: string;
}

export type SearchDocKind =
  | 'section'
  | 'definition'
  | 'theorem'
  | 'example'
  | 'exercise'
  | 'symbol';

export interface SearchDocument {
  id: string;
  kind: SearchDocKind;
  title: string;
  titleFa?: string;
  chapterId: string;
  chapterTitle: string;
  chapterTitleFa?: string;
  chapterNumber?: string;
  sectionId: string;
  blockId?: string;
  pdfPage?: number;
  searchableText: string;
  preview: string;
  previewFa?: string;
  latex?: string;
}

export interface BookmarkItem {
  id: string;
  chapterId: string;
  sectionId: string;
  title: string;
  chapterLabel: string;
  createdAt: number;
}
