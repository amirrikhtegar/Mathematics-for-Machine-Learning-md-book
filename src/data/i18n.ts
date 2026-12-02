import { BookPart, CalloutVariant, LanguageMode, SearchDocKind, ThemeId } from '../types/book';

export interface UIStrings {
  bookTitle: string;
  search: string;
  searchPlaceholder: string;
  notation: string;
  theme: string;
  colorTheme: string;
  textSize: string;
  pdf: string;
  shortcuts: string;
  contents: string;
  bookmarks: string;
  filterChapters: string;
  readingProgress: string;
  chaptersCountLabel: string;
  noChaptersMatch: string;
  noBookmarksTitle: string;
  noBookmarksHint: string;
  onThisPage: string;
  previous: string;
  next: string;
  markChapterRead: string;
  completed: string;
  bookmark: string;
  bookmarked: string;
  openPdf: string;
  minRead: string;
  pdfPages: string;
  copied: string;
  showHint: string;
  hideHint: string;
  showSolution: string;
  hideSolution: string;
  hint: string;
  workedSolution: string;
  exercise: string;
  figure: string;
  footerCredit: string;
  clear: string;
  noSearchResultsTitle: string;
  noSearchResultsHint: string;
  navHint: string;
  openHint: string;
  closeHint: string;
  shownCount: string;
  notationDrawerTitle: string;
  notationDrawerSubtitle: string;
  symbolsTab: string;
  acronymsTab: string;
  filterSymbolsPlaceholder: string;
  filterAcronymsPlaceholder: string;
  allCategory: string;
  noSymbolsMatch: string;
  noAcronymsMatch: string;
  pdfModalTitle: string;
  openTab: string;
  download: string;
  keyboardShortcutsTitle: string;
  languageLabel: { en: string; fa: string; bilingual: string };
  partTitles: Record<BookPart, string>;
  calloutLabels: Record<CalloutVariant, string>;
  searchFilterLabels: Record<'all' | SearchDocKind, string>;
  searchKindLabels: Record<SearchDocKind, string>;
  themeLabels: Record<ThemeId, string>;
  shortcutDescriptions: string[];
}

export const UI_EN: UIStrings = {
  bookTitle: 'Mathematics for Machine Learning',
  search: 'Search',
  searchPlaceholder: 'Search chapters, definitions, theorems, exercises, or LaTeX (e.g. SVD, Bayes, Gram-Schmidt)...',
  notation: 'Notation',
  theme: 'Theme',
  colorTheme: 'Color Theme',
  textSize: 'Text Size',
  pdf: 'PDF',
  shortcuts: 'Keyboard shortcuts',
  contents: 'Contents',
  bookmarks: 'Bookmarks',
  filterChapters: 'Filter chapters...',
  readingProgress: 'Reading progress',
  chaptersCountLabel: 'chapters',
  noChaptersMatch: 'No chapters match',
  noBookmarksTitle: 'No saved bookmarks yet',
  noBookmarksHint: 'Click the bookmark icon next to any chapter or section heading to save it here.',
  onThisPage: 'On This Page',
  previous: 'Previous',
  next: 'Next',
  markChapterRead: 'Mark Chapter Read',
  completed: 'Completed',
  bookmark: 'Bookmark',
  bookmarked: 'Bookmarked',
  openPdf: 'Open PDF',
  minRead: 'min read',
  pdfPages: 'PDF pp.',
  copied: 'Copied',
  showHint: 'Show Hint',
  hideHint: 'Hide Hint',
  showSolution: 'Show Solution',
  hideSolution: 'Hide Solution',
  hint: 'Hint',
  workedSolution: 'Worked Solution',
  exercise: 'Exercise',
  figure: 'Figure',
  footerCredit: 'Mathematics for Machine Learning · Marc Peter Deisenroth, A. Aldo Faisal, Cheng Soon Ong (Cambridge University Press)',
  clear: 'Clear',
  noSearchResultsTitle: 'No matching entries found',
  noSearchResultsHint: 'Try a keyword like "eigenvalue", "Gaussian", "گرادیان", or clear the active category filter.',
  navHint: 'Navigate',
  openHint: 'Open',
  closeHint: 'Close',
  shownCount: 'shown',
  notationDrawerTitle: 'Notation & Acronyms',
  notationDrawerSubtitle: 'Quick lookup without leaving your current chapter',
  symbolsTab: 'Symbols',
  acronymsTab: 'Acronyms',
  filterSymbolsPlaceholder: 'Filter symbols (e.g. transpose, gradient, Gauss)...',
  filterAcronymsPlaceholder: 'Filter acronyms (e.g. SVD, ELBO, KKT)...',
  allCategory: 'All',
  noSymbolsMatch: 'No symbols match',
  noAcronymsMatch: 'No acronyms match',
  pdfModalTitle: 'Mathematics for Machine Learning (PDF · Page',
  openTab: 'Open Tab',
  download: 'Download',
  keyboardShortcutsTitle: 'Keyboard Shortcuts',
  languageLabel: { en: 'EN', fa: 'فا', bilingual: 'Both' },
  partTitles: {
    front: 'Front Matter',
    part1: 'Part I · Mathematical Foundations',
    part2: 'Part II · Central ML Problems',
    back: 'Back Matter',
  },
  calloutLabels: {
    definition: 'Definition',
    theorem: 'Theorem',
    example: 'Example',
    remark: 'Remark',
  },
  searchFilterLabels: {
    all: 'All',
    section: 'Sections',
    definition: 'Definitions',
    theorem: 'Theorems',
    example: 'Examples',
    exercise: 'Exercises',
    symbol: 'Symbols',
  },
  searchKindLabels: {
    section: 'Section',
    definition: 'Definition',
    theorem: 'Theorem',
    example: 'Example',
    exercise: 'Exercise',
    symbol: 'Symbol',
  },
  themeLabels: {
    auto: 'Auto (OS)',
    light: 'Light',
    rust: 'Rust',
    coal: 'Coal',
    navy: 'Navy',
    ayu: 'Ayu',
  },
  shortcutDescriptions: [
    'Open book search',
    'Open command search palette',
    'Go to previous chapter',
    'Go to next chapter',
    'Open symbol & notation lookup drawer',
    'Cycle color themes (Light, Rust, Coal, Navy, Ayu)',
    'Switch reading language (EN / فارسی / Both)',
    'Show or hide keyboard shortcuts',
    'Close active drawer or modal',
  ],
};

export const UI_FA: UIStrings = {
  bookTitle: 'ریاضیات برای یادگیری ماشین',
  search: 'جستجو',
  searchPlaceholder: 'جستجوی دوزبانه در فصل‌ها، تعاریف، قضایا، تمرین‌ها و نمادها (مثلاً SVD، بیز، گرادیان)...',
  notation: 'نمادها',
  theme: 'پوسته',
  colorTheme: 'پوسته رنگی',
  textSize: 'اندازه قلم',
  pdf: 'PDF',
  shortcuts: 'کلیدهای میان‌بر',
  contents: 'فهرست',
  bookmarks: 'نشانک‌ها',
  filterChapters: 'فیلتر فصل‌ها...',
  readingProgress: 'پیشرفت مطالعه',
  chaptersCountLabel: 'فصل',
  noChaptersMatch: 'فصلی مطابق با این عبارت یافت نشد:',
  noBookmarksTitle: 'هنوز نشانکی ذخیره نشده است',
  noBookmarksHint: 'برای ذخیره، روی آیکون نشانک کنار عنوان هر فصل یا بخش کلیک کنید.',
  onThisPage: 'در این صفحه',
  previous: 'فصل قبل',
  next: 'فصل بعد',
  markChapterRead: 'ثبت به‌عنوان خوانده‌شده',
  completed: 'تکمیل شده',
  bookmark: 'نشانک‌گذاری',
  bookmarked: 'نشانک شده',
  openPdf: 'مشاهده PDF',
  minRead: 'دقیقه مطالعه',
  pdfPages: 'صفحات PDF:',
  copied: 'کپی شد',
  showHint: 'نمایش راهنما',
  hideHint: 'پنهان کردن راهنما',
  showSolution: 'نمایش راه‌حل',
  hideSolution: 'پنهان کردن راه‌حل',
  hint: 'راهنما (Hint)',
  workedSolution: 'راه‌حل تشریحی (Worked Solution)',
  exercise: 'تمرین',
  figure: 'شکل',
  footerCredit: 'ریاضیات برای یادگیری ماشین · مارک پیتر دایزنروت، آلدو فیصل، چنگ سون اونگ (انتشارات دانشگاه کمبریج)',
  clear: 'پاک کردن',
  noSearchResultsTitle: 'نتیجه‌ای یافت نشد',
  noSearchResultsHint: 'عبارت دیگری مانند «مقدار ویژه»، «گاؤسی»، «eigenvalue» را امتحان کنید یا فیلتر دسته‌بندی را بردارید.',
  navHint: 'جابه‌جایی',
  openHint: 'باز کردن',
  closeHint: 'بستن',
  shownCount: 'مورد نمایش داده شد',
  notationDrawerTitle: 'جدول نمادها و سرواژه‌ها',
  notationDrawerSubtitle: 'مرجع سریع بدون خروج از فصل فعلی',
  symbolsTab: 'نمادها',
  acronymsTab: 'سرواژه‌ها',
  filterSymbolsPlaceholder: 'جستجوی نماد (مثلاً ترانهاده، گرادیان، گاؤسی)...',
  filterAcronymsPlaceholder: 'جستجوی سرواژه (مثلاً SVD، ELBO، KKT)...',
  allCategory: 'همه',
  noSymbolsMatch: 'نمادی یافت نشد برای',
  noAcronymsMatch: 'سرواژه‌ای یافت نشد برای',
  pdfModalTitle: 'ریاضیات برای یادگیری ماشین (PDF · صفحه',
  openTab: 'باز کردن در تب جدید',
  download: 'دانلود',
  keyboardShortcutsTitle: 'کلیدهای میان‌بر صفحه کلید',
  languageLabel: { en: 'EN', fa: 'فا', bilingual: 'دوزبانه' },
  partTitles: {
    front: 'بخش آغازین (Front Matter)',
    part1: 'بخش اول · مبانی ریاضی (Mathematical Foundations)',
    part2: 'بخش دوم · مسائل محوری یادگیری ماشین',
    back: 'بخش پایانی (Back Matter)',
  },
  calloutLabels: {
    definition: 'تعریف',
    theorem: 'قضیه',
    example: 'مثال',
    remark: 'نکته',
  },
  searchFilterLabels: {
    all: 'همه',
    section: 'بخش‌ها',
    definition: 'تعاریف',
    theorem: 'قضایا',
    example: 'مثال‌ها',
    exercise: 'تمرین‌ها',
    symbol: 'نمادها',
  },
  searchKindLabels: {
    section: 'بخش',
    definition: 'تعریف',
    theorem: 'قضیه',
    example: 'مثال',
    exercise: 'تمرین',
    symbol: 'نماد',
  },
  themeLabels: {
    auto: 'خودکار (سیستم)',
    light: 'روشن (Light)',
    rust: 'کاغذی (Rust)',
    coal: 'ذغالی (Coal)',
    navy: 'سرمه‌ای (Navy)',
    ayu: 'آیو (Ayu)',
  },
  shortcutDescriptions: [
    'باز کردن جستجوی کتاب',
    'باز کردن جستجوی سریع',
    'رفتن به فصل قبلی',
    'رفتن به فصل بعدی',
    'باز کردن کشوی مرجع نمادها',
    'تغییر پوسته رنگی (Light, Rust, Coal, Navy, Ayu)',
    'تغییر زبان مطالعه (EN / فا / دوزبانه)',
    'نمایش یا بستن راهنمای کلیدهای میان‌بر',
    'بستن پنجره یا کشوی فعال',
  ],
};

export function getUIStrings(mode: LanguageMode): UIStrings {
  return mode === 'fa' ? UI_FA : UI_EN;
}
