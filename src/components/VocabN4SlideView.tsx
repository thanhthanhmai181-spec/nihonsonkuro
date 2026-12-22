import React from "react";
import VocabN5SlideView from "./VocabN5SlideView";
import { N4_VOCAB_SLIDE_LESSONS } from "../data/vocabN4SlideData";

interface VocabN4SlideViewProps {
  currentLesson: number;
  onLessonChange?: (lessonId: number) => void;
}

export default function VocabN4SlideView({
  currentLesson,
  onLessonChange,
}: VocabN4SlideViewProps) {
  return (
    <VocabN5SlideView
      currentLesson={currentLesson}
      onLessonChange={onLessonChange}
      lessons={N4_VOCAB_SLIDE_LESSONS}
      levelLabel="N4"
    />
  );
}
