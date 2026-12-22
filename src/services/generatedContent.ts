import type {
  BookExerciseSection,
  GrammarLesson,
  ListeningExercise,
  ListeningQuestion,
  ProductionTask,
  ReadingExercise,
  VocabularyDomain,
} from "../types";

export interface GeneratedUserContent {
  grammarLessons: GrammarLesson[];
  extraGrammarSections: Record<string, BookExerciseSection[]>;
  vocabularyDomains: VocabularyDomain[];
  readingPassages: ReadingExercise[];
  extraReadingQuestions: Record<string, ReadingExercise["questions"]>;
  listeningDrills: ListeningExercise[];
  extraListeningQuestions: Record<string, ListeningQuestion[]>;
  productionTasks: ProductionTask[];
}

const STORAGE_PREFIX = "aulaviva_generated_content_v1_";

function emptyGeneratedContent(): GeneratedUserContent {
  return {
    grammarLessons: [],
    extraGrammarSections: {},
    vocabularyDomains: [],
    readingPassages: [],
    extraReadingQuestions: {},
    listeningDrills: [],
    extraListeningQuestions: {},
    productionTasks: [],
  };
}

export function loadGeneratedContent(userId: string): GeneratedUserContent {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${userId}`);
    if (!raw) return emptyGeneratedContent();
    const parsed = JSON.parse(raw) as Partial<GeneratedUserContent>;
    return {
      grammarLessons: Array.isArray(parsed.grammarLessons) ? parsed.grammarLessons : [],
      extraGrammarSections:
        parsed.extraGrammarSections && typeof parsed.extraGrammarSections === "object"
          ? parsed.extraGrammarSections
          : {},
      vocabularyDomains: Array.isArray(parsed.vocabularyDomains) ? parsed.vocabularyDomains : [],
      readingPassages: Array.isArray(parsed.readingPassages) ? parsed.readingPassages : [],
      extraReadingQuestions:
        parsed.extraReadingQuestions && typeof parsed.extraReadingQuestions === "object"
          ? parsed.extraReadingQuestions
          : {},
      listeningDrills: Array.isArray(parsed.listeningDrills) ? parsed.listeningDrills : [],
      extraListeningQuestions:
        parsed.extraListeningQuestions && typeof parsed.extraListeningQuestions === "object"
          ? parsed.extraListeningQuestions
          : {},
      productionTasks: Array.isArray(parsed.productionTasks) ? parsed.productionTasks : [],
    };
  } catch {
    return emptyGeneratedContent();
  }
}

export function saveGeneratedContent(userId: string, content: GeneratedUserContent): void {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${userId}`, JSON.stringify(content));
  } catch {
    // Ignore localStorage quota errors
  }
}

export function updateGeneratedContent(
  userId: string,
  updater: (prev: GeneratedUserContent) => GeneratedUserContent
): GeneratedUserContent {
  const prev = loadGeneratedContent(userId);
  const next = updater(prev);
  saveGeneratedContent(userId, next);
  return next;
}
