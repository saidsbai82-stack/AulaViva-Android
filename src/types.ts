export type UiLanguage = "ar" | "es" | "en" | "fr";

export type CefrLevel = "A1" | "A2" | "B1" | "B2";

export type NavSection =
  | "dashboard"
  | "grammar"
  | "vocabulary"
  | "reading"
  | "listening"
  | "production"
  | "dictionary"
  | "videos";

export type LocalizedText = Record<UiLanguage, string>;

export interface DailyTask {
  id: string;
  title: LocalizedText | string;
  targetSection: NavSection;
  completed: boolean;
  xp: number;
  isCustom?: boolean;
}

export interface ProductionEvaluation {
  score: number;
  estimatedCefr: string;
  strengths: string[];
  improvements: string[];
  correctedText: string;
  detailedFeedback: string;
}

export interface ProductionSubmission {
  id: string;
  taskId: string;
  taskTitle: string;
  taskType: "production" | "mediation";
  response: string;
  evaluation: ProductionEvaluation;
  submittedAt: string;
}

export interface VideoVocabItem {
  term: string;
  partOfSpeech: string;
  meaningUiLang: string;
  exampleFromVideo: string;
  usageNote: string;
  timestampSeconds?: number;
  timestampLabel?: string;
}

export interface VideoGrammarPoint {
  structure: string;
  explanationUiLang: string;
  quoteFromVideo: string;
  timestampSeconds?: number;
  timestampLabel?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanationUiLang?: string;
  explanation?: string;
}

export interface VideoPromptCorrectionItem {
  original: string;
  corrected: string;
  explanation: string;
}

export interface VideoPromptEvaluation {
  score: number;
  estimatedCefr: string;
  transcribedText: string;
  strengths: string[];
  improvements: string[];
  corrections: VideoPromptCorrectionItem[];
  correctedText: string;
  detailedFeedback: string;
  submittedText?: string;
  hadHandwrittenImage?: boolean;
  evaluatedAt: string;
}

export interface VideoCommonExpression {
  expression: string;
  register: string;
  meaningUiLang: string;
  nuanceUiLang: string;
  exampleFromVideo: string;
  alternativeSpanish: string;
  timestampSeconds?: number;
  timestampLabel?: string;
}

export interface VideoShadowingItem {
  sentenceSpanish: string;
  translationUiLang: string;
  pronunciationTipUiLang: string;
  timestampSeconds?: number;
  timestampLabel?: string;
}

export interface VideoClozeItem {
  sentenceWithBlank: string;
  answer: string;
  hintUiLang: string;
}

export interface VideoAnalysisResult {
  id: string;
  videoId: string;
  videoUrl: string;
  transcript: string;
  title: string;
  estimatedLevel: string;
  levelRationale: string;
  summarySpanish: string;
  summaryUiLang: string;
  culturalNote?: string;
  keyThemes: string[];
  commonExpressions?: VideoCommonExpression[];
  shadowingSentences?: VideoShadowingItem[];
  clozeDrills?: VideoClozeItem[];
  vocabulary: VideoVocabItem[];
  grammarPoints: VideoGrammarPoint[];
  comprehensionQuiz: QuizQuestion[];
  mediationPrompt: string;
  analyzedAt: string;
  quizScore?: number;
  promptEvaluation?: VideoPromptEvaluation;
}

export interface UserStats {
  grammarScores: Record<string, number>;
  readingScores: Record<string, number>;
  listeningScores: Record<string, number>;
  productionSubmissions: ProductionSubmission[];
  videoAnalyses: VideoAnalysisResult[];
  totalAttempts: number;
  totalCorrect: number;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  weeklyActivity: Record<string, number>;
}

export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  photoUrl?: string;
  isCloud?: boolean;
  language: UiLanguage;
  level: CefrLevel;
  isTrial?: boolean;
  createdAt: string;
  dailyTasksDate: string;
  dailyTasks: DailyTask[];
  stats: UserStats;
}

export interface GrammarExample {
  spanish: string;
  translation: LocalizedText;
  highlight?: string;
}

export interface GrammarTable {
  headers: string[];
  rows: string[][];
}

export type GrammarExerciseType = "mcq" | "fill" | "order";

export interface GrammarExercise {
  id: string;
  type: GrammarExerciseType;
  prompt: LocalizedText;
  sentence: string;
  options?: string[];
  answer: string;
  words?: string[];
  explanation: LocalizedText;
}

export type BookExerciseMode = "fill" | "choice" | "classify" | "order" | "match";

export interface BookExerciseItem {
  image?: string;
  num: number;
  prompt: string;
  answer: string;
  isExample?: boolean;
  modelInImage?: boolean;
  sublabel?: string;
}

export interface BookExerciseSection {
  section: string;
  instruction: string;
  mode: BookExerciseMode;
  wordBank?: string[];
  categories?: string[];
  matchChoices?: string[];
  matchPrefixes?: string[];
  image?: string;
  imageSide?: boolean;
  example?: string;
  allowZeroArticle?: boolean;
  strictAccents?: boolean;
  strictCase?: boolean;
  items: BookExerciseItem[];
}

export interface GrammarLesson {
  id: string;
  unitNumber: number;
  level: CefrLevel;
  title: string;
  subtitle: LocalizedText;
  durationMin: number;
  explanation: {
    heading: LocalizedText;
    body: LocalizedText;
    table?: GrammarTable;
  }[];
  examples: GrammarExample[];
  exercises: GrammarExercise[];
  bookSections?: BookExerciseSection[];
}

export interface ReadingGlossaryItem {
  word: string;
  meaning: LocalizedText | string;
}

export interface ReadingExercise {
  id: string;
  level: CefrLevel;
  category: string;
  title: string;
  estimatedMinutes: number;
  text: string;
  glossary: ReadingGlossaryItem[];
  questions: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: LocalizedText | string;
  }[];
}

export type ListeningQuestionType = "mcq" | "true_false" | "fill";

export interface ListeningQuestion {
  type?: ListeningQuestionType;
  question: string;
  options?: string[];
  correctIndex?: number;
  answer?: string;
  acceptedAnswers?: string[];
  maxWords?: number;
  explanation: LocalizedText | string;
}

export interface ListeningExercise {
  id: string;
  level: CefrLevel;
  title: string;
  context: LocalizedText | string;
  durationLabel: string;
  audioUrl?: string;
  transcript: string;
  questions: ListeningQuestion[];
}

export interface ProductionTask {
  id: string;
  level: CefrLevel;
  type: "production" | "mediation";
  title: string;
  scenario: LocalizedText;
  instructions: LocalizedText;
  sourceText?: string;
  minWords: number;
  maxWords: number;
  connectors: string[];
  rubric: LocalizedText[];
}

export interface CuratedVideoSample {
  id: string;
  level: CefrLevel;
  title: string;
  videoUrl: string;
  videoId: string;
  channel: string;
  transcript: string;
}

export interface VocabularySourceRef {
  kind: "reading" | "listening";
  id: string;
  title: string;
}

export interface VocabularyWord {
  term: string;
  pos: string;
  meaning: LocalizedText;
  example: string;
  exampleTranslation: LocalizedText;
}

export interface VocabularyPhrase {
  spanish: string;
  register: string;
  meaning: LocalizedText;
  usage: LocalizedText;
}

export interface VocabularyDomain {
  id: string;
  level: CefrLevel;
  numberInLevel: number;
  title: LocalizedText;
  summary: LocalizedText;
  relatedSources: VocabularySourceRef[];
  words: VocabularyWord[];
  phrases: VocabularyPhrase[];
}

export interface DictionaryEntry {
  id: string;
  spanish: string;
  pos: string;
  level: CefrLevel;
  kind: "word" | "phrase";
  domainTitle?: LocalizedText;
  translations: LocalizedText;
  example?: string;
  exampleTranslations?: LocalizedText;
  notes?: LocalizedText;
}

