import type { CefrLevel, GrammarExercise, GrammarLesson, GrammarTable, LocalizedText } from "../../types";
import { ENRICH_01_30 } from "./enrich01_30";
import { ENRICH_31_60 } from "./enrich31_60";
import { ENRICH_61_90 } from "./enrich61_90";
import { ENRICH_91_126 } from "./enrich91_126";

export interface UnitEnrichment {
  arUsage: string;
  esUsage: string;
  enUsage: string;
  frUsage: string;
  extraExamples: [string, string, string, string, string][]; // [es, ar, esNote, en, fr]
}

const ALL_ENRICHMENTS: Record<number, UnitEnrichment> = {
  ...ENRICH_01_30,
  ...ENRICH_31_60,
  ...ENRICH_61_90,
  ...ENRICH_91_126,
};

export interface RawUnitSpec {
  unit: number;
  level: CefrLevel;
  title: string;
  topic: string;
  durationMin?: number;
  arExplain: string;
  esExplain: string;
  enExplain: string;
  frExplain: string;
  arUsage?: string;
  esUsage?: string;
  enUsage?: string;
  frUsage?: string;
  table?: GrammarTable;
  examples: [string, string, string, string, string][]; // [es, ar, esNote, en, fr]
  mcq: { sentence: string; options: string[]; answer: string; arWhy: string; esWhy: string };
  fill: { sentence: string; answer: string; arWhy: string; esWhy: string };
  order: { words: string[]; answer: string; arWhy: string; esWhy: string };
}

export function buildUnitLesson(spec: RawUnitSpec): GrammarLesson {
  const id = `unidad-${String(spec.unit).padStart(3, "0")}`;
  const enrich = ALL_ENRICHMENTS[spec.unit];
  const arUsage = spec.arUsage || enrich?.arUsage;
  const esUsage = spec.esUsage || enrich?.esUsage;
  const enUsage = spec.enUsage || enrich?.enUsage;
  const frUsage = spec.frUsage || enrich?.frUsage;
  const mergedExamples = [...spec.examples, ...(enrich?.extraExamples ?? [])].slice(0, 4);

  const subtitle: LocalizedText = {
    ar: spec.topic,
    es: spec.topic,
    en: spec.topic,
    fr: spec.topic,
  };

  const exercises: GrammarExercise[] = [
    {
      id: `${id}-mcq`,
      type: "mcq",
      prompt: {
        ar: "اختر الإجابة الصحيحة:",
        es: "Elige la opción correcta:",
        en: "Choose the correct option:",
        fr: "Choisissez la bonne option :",
      },
      sentence: spec.mcq.sentence,
      options: spec.mcq.options,
      answer: spec.mcq.answer,
      explanation: {
        ar: spec.mcq.arWhy,
        es: spec.mcq.esWhy,
        en: spec.mcq.esWhy,
        fr: spec.mcq.esWhy,
      },
    },
    {
      id: `${id}-fill`,
      type: "fill",
      prompt: {
        ar: "أكمل الفراغ بالكلمة المناسبة:",
        es: "Completa el hueco con la forma adecuada:",
        en: "Fill in the blank with the correct form:",
        fr: "Complétez le blanc avec la forme correcte :",
      },
      sentence: spec.fill.sentence,
      answer: spec.fill.answer,
      explanation: {
        ar: spec.fill.arWhy,
        es: spec.fill.esWhy,
        en: spec.fill.esWhy,
        fr: spec.fill.esWhy,
      },
    },
    {
      id: `${id}-order`,
      type: "order",
      prompt: {
        ar: "رتّب الكلمات لتكوين جملة صحيحة:",
        es: "Ordena las palabras para formar una oración:",
        en: "Order the words to form a correct sentence:",
        fr: "Remettez les mots dans le bon ordre :",
      },
      sentence: "",
      words: spec.order.words,
      answer: spec.order.answer,
      explanation: {
        ar: spec.order.arWhy,
        es: spec.order.esWhy,
        en: spec.order.esWhy,
        fr: spec.order.esWhy,
      },
    },
  ];

  const explanation = [
    {
      heading: {
        ar: `القاعدة الأساسية والتكوين · ${spec.topic}`,
        es: `Regla esencial y formación · ${spec.topic}`,
        en: `Core Rule & Formation · ${spec.topic}`,
        fr: `Règle essentielle et formation · ${spec.topic}`,
      },
      body: {
        ar: spec.arExplain,
        es: spec.esExplain,
        en: spec.enExplain,
        fr: spec.frExplain,
      },
      table: spec.table,
    },
    ...(esUsage || arUsage
      ? [
          {
            heading: {
              ar: "تفاصيل الاستخدام والاستثناءات الشائعة",
              es: "Usos detallados, matices y excepciones",
              en: "Detailed Usage, Nuances & Exceptions",
              fr: "Emplois détaillés, nuances et exceptions",
            },
            body: {
              ar: arUsage || spec.arExplain,
              es: esUsage || spec.esExplain,
              en: enUsage || spec.enExplain,
              fr: frUsage || spec.frExplain,
            },
          },
        ]
      : []),
  ];

  return {
    id,
    unitNumber: spec.unit,
    level: spec.level,
    title: spec.title,
    subtitle,
    durationMin: spec.durationMin ?? 10,
    explanation,
    examples: mergedExamples.map(([es, ar, esNote, en, fr]) => ({
      spanish: es,
      translation: { ar, es: esNote, en, fr },
    })),
    exercises,
  };
}
