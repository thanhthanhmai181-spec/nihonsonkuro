// Full 25 N4 Grammar Slide lessons (Bài 26–50: 100 patterns, 800 compressed WebP illustrations)
import type { N5SlideLesson } from "./n5SlideData";
import { N4_SLIDE_PART1 } from "./n4Slides/part1";
import { N4_SLIDE_PART2 } from "./n4Slides/part2";
import { N4_SLIDE_PART3 } from "./n4Slides/part3";
import { N4_SLIDE_PART4 } from "./n4Slides/part4";
import { N4_SLIDE_PART5 } from "./n4Slides/part5";

export type N4SlideLesson = N5SlideLesson;

export const N4_SLIDE_LESSONS: N4SlideLesson[] = [
  ...N4_SLIDE_PART1,
  ...N4_SLIDE_PART2,
  ...N4_SLIDE_PART3,
  ...N4_SLIDE_PART4,
  ...N4_SLIDE_PART5,
];
