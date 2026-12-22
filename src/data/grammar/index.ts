import type { BookExerciseSection, GrammarLesson } from "../../types";
import { BOOK_EX_01_20 } from "./bookEx01_20";
import { BOOK_EX_21_40 } from "./bookEx21_40";
import { BOOK_EX_41_60 } from "./bookEx41_60";
import { BOOK_EX_61_80 } from "./bookEx61_80";
import { BOOK_EX_81_100 } from "./bookEx81_100";
import { BOOK_EX_101_126 } from "./bookEx101_126";
import { UNITS_01_30 } from "./units01_30";
import { UNITS_31_60 } from "./units31_60";
import { UNITS_61_90 } from "./units61_90";
import { UNITS_91_122 } from "./units91_122";
import { UNITS_123_126 } from "./units123_126";

const BOOK_EX_BY_UNIT: Record<number, BookExerciseSection[]> = {
  ...BOOK_EX_01_20,
  ...BOOK_EX_21_40,
  ...BOOK_EX_41_60,
  ...BOOK_EX_61_80,
  ...BOOK_EX_81_100,
  ...BOOK_EX_101_126,
};

export const ALL_GRAMMAR_UNITS: GrammarLesson[] = [
  ...UNITS_01_30,
  ...UNITS_31_60,
  ...UNITS_61_90,
  ...UNITS_91_122,
  ...UNITS_123_126,
]
  .map((lesson) => ({
    ...lesson,
    bookSections: BOOK_EX_BY_UNIT[lesson.unitNumber] ?? [],
  }))
  .sort((a, b) => a.unitNumber - b.unitNumber);
