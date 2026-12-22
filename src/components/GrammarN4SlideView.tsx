import React from "react";
import GrammarN5SlideView from "./GrammarN5SlideView";
import { N4_SLIDE_LESSONS } from "../data/grammar/n4SlideData";

interface GrammarN4SlideViewProps {
  currentLesson: number;
  onLessonChange?: (lessonId: number) => void;
}

export default function GrammarN4SlideView({
  currentLesson,
  onLessonChange,
}: GrammarN4SlideViewProps) {
  return (
    <GrammarN5SlideView
      currentLesson={currentLesson}
      onLessonChange={onLessonChange}
      lessons={N4_SLIDE_LESSONS}
      levelBadge="N4"
      imageFolder="n4-grammar-slides"
      imageExt="webp"
    />
  );
}
