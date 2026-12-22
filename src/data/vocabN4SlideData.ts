// Full 25 N4 Vocabulary Slide lessons (Bài 26–50: 1,065 cards with compressed WebP illustrations)
import type { N5VocabSlideLesson } from "./vocabN5SlideData";
import { N4_VOCAB_SLIDE_PART1 } from "./vocabN4Slides/part1";
import { N4_VOCAB_SLIDE_PART2 } from "./vocabN4Slides/part2";
import { N4_VOCAB_SLIDE_PART3 } from "./vocabN4Slides/part3";
import { N4_VOCAB_SLIDE_PART4 } from "./vocabN4Slides/part4";
import { N4_VOCAB_SLIDE_PART5 } from "./vocabN4Slides/part5";

export type N4VocabSlideLesson = N5VocabSlideLesson;

const RAW_N4_VOCAB_SLIDE_LESSONS: N4VocabSlideLesson[] = [
  ...N4_VOCAB_SLIDE_PART1,
  ...N4_VOCAB_SLIDE_PART2,
  ...N4_VOCAB_SLIDE_PART3,
  ...N4_VOCAB_SLIDE_PART4,
  ...N4_VOCAB_SLIDE_PART5,
];

const BASE = import.meta.env.BASE_URL;

const SPRITE_COLS = 8;

export const N4_VOCAB_SLIDE_LESSONS: N4VocabSlideLesson[] = RAW_N4_VOCAB_SLIDE_LESSONS.map(
  (lesson) => {
    const totalWords = lesson.groups.reduce((sum, g) => sum + g.words.length, 0);
    const spriteRows = Math.max(1, Math.ceil(totalWords / SPRITE_COLS));
    let spriteIdx = 0;

    return {
      ...lesson,
      groups: lesson.groups.map((group) => ({
        ...group,
        words: group.words.map((word) => {
          const idx = spriteIdx++;
          return {
            ...word,
            img: word.img
              ? `${BASE}assets/n4-vocab-slides/lesson_${lesson.num}.webp#sprite=${SPRITE_COLS},${spriteRows},${idx}`
              : "",
          };
        }),
      })),
    };
  }
);
