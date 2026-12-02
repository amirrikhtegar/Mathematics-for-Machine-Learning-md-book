import { ChapterTranslation } from '../../types/book';
import { CHAPTERS_FA_PART1 } from './chaptersFaPart1';
import { CHAPTERS_FA_PART2 } from './chaptersFaPart2';

export const CHAPTER_TRANSLATIONS_FA: Record<string, ChapterTranslation> = {
  ...CHAPTERS_FA_PART1,
  ...CHAPTERS_FA_PART2,
};

export function getChapterFa(chapterId: string): ChapterTranslation | undefined {
  return CHAPTER_TRANSLATIONS_FA[chapterId];
}
