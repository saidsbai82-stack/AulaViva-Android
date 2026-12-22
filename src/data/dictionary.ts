import type { CefrLevel, DictionaryEntry, LocalizedText, UiLanguage } from "../types";
import { READING_EXERCISES } from "./curriculum";
import { VOCABULARY_DOMAINS } from "./vocabulary";

function normalizeLatin(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!.,;:()«»"']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeArabic(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeDictionaryQuery(text: string): string {
  return normalizeArabic(normalizeLatin(text));
}

const CORE_FOUNDATION_ENTRIES: DictionaryEntry[] = [
  {
    id: "core-ser",
    spanish: "ser",
    pos: "verbo",
    level: "A1",
    kind: "word",
    translations: { ar: "يكون (للصفات الدائمة والهوية)", es: "verbo de identidad, origen y esencia", en: "to be (identity, origin, permanent traits)", fr: "être (identité, origine, traits permanents)" },
    example: "Soy estudiante de español y mi profesora es de Sevilla.",
    exampleTranslations: { ar: "أنا طالب إسبانية ومعلمتي من إشبيلية.", es: "Indica profesión y origen.", en: "I am a Spanish student and my teacher is from Seville.", fr: "Je suis étudiant d'espagnol et ma professeure est de Séville." },
  },
  {
    id: "core-estar",
    spanish: "estar",
    pos: "verbo",
    level: "A1",
    kind: "word",
    translations: { ar: "يكون / يوجد (للمكان والحالة المؤقتة)", es: "verbo de ubicación y estado temporal", en: "to be (location, mood, temporary state)", fr: "être / se trouver (lieu, état temporaire)" },
    example: "Hoy estoy muy contento porque la biblioteca está cerca.",
    exampleTranslations: { ar: "أنا سعيد جداً اليوم لأن المكتبة قريبة.", es: "Expresa estado de ánimo y localización.", en: "Today I am very happy because the library is nearby.", fr: "Aujourd'hui je suis très content car la bibliothèque est proche." },
  },
  {
    id: "core-tener",
    spanish: "tener",
    pos: "verbo",
    level: "A1",
    kind: "word",
    translations: { ar: "يملك / لديه", es: "poseer, sentir o expresar edad", en: "to have / possess", fr: "avoir / posséder" },
    example: "Tengo veintidós años y tengo mucha prisa.",
    exampleTranslations: { ar: "عمري اثنان وعشرون عاماً وأنا على عجلة.", es: "Se usa para edad, posesión y sensaciones.", en: "I am twenty-two years old and I am in a hurry.", fr: "J'ai vingt-deux ans et je suis très pressé." },
  },
  {
    id: "core-haber",
    spanish: "haber (hay)",
    pos: "verbo",
    level: "A1",
    kind: "word",
    translations: { ar: "يوجد (للدلالة على الوجود) / فعل مساعد", es: "existir (hay) y auxiliar de tiempos compuestos", en: "there is / there are; auxiliary to have", fr: "y avoir (il y a) ; auxiliaire avoir" },
    example: "En esta plaza hay dos cafeterías muy tranquilas.",
    exampleTranslations: { ar: "في هذه الساحة يوجد مقهيان هادئان جداً.", es: "Expresa existencia con la forma impersonal hay.", en: "In this square there are two very quiet cafés.", fr: "Sur cette place il y a deux cafés très calmes." },
  },
  {
    id: "core-hacer",
    spanish: "hacer",
    pos: "verbo",
    level: "A1",
    kind: "word",
    translations: { ar: "يفعل / يصنع / يقوم بـ", es: "realizar, fabricar o expresar el clima", en: "to do / to make", fr: "faire / fabriquer" },
    example: "Hacemos los ejercicios por la mañana cuando hace buen tiempo.",
    exampleTranslations: { ar: "ننجز التمارين في الصباح عندما يكون الطقس جميلاً.", es: "Verbo básico de acción y tiempo atmosférico.", en: "We do the exercises in the morning when the weather is nice.", fr: "Nous faisons les exercices le matin quand il fait beau." },
  },
  {
    id: "core-ir",
    spanish: "ir",
    pos: "verbo",
    level: "A1",
    kind: "word",
    translations: { ar: "يذهب", es: "desplazarse hacia un lugar", en: "to go", fr: "aller" },
    example: "Mañana voy al centro en metro.",
    exampleTranslations: { ar: "غداً سأذهب إلى وسط المدينة بالمترو.", es: "Indica desplazamiento hacia un destino.", en: "Tomorrow I am going downtown by metro.", fr: "Demain je vais au centre en métro." },
  },
  {
    id: "core-poder",
    spanish: "poder",
    pos: "verbo",
    level: "A1",
    kind: "word",
    translations: { ar: "يستطيع / يمكنه", es: "tener capacidad o permiso", en: "can / to be able to", fr: "pouvoir" },
    example: "¿Puedes hablar un poco más despacio, por favor?",
    exampleTranslations: { ar: "هل يمكنك التحدث ببطء أكثر من فضلك؟", es: "Sirve para pedir favores o expresar capacidad.", en: "Can you speak a little more slowly, please?", fr: "Pouvez-vous parler un peu plus lentement, s'il vous plaît ?" },
  },
  {
    id: "core-querer",
    spanish: "querer",
    pos: "verbo",
    level: "A1",
    kind: "word",
    translations: { ar: "يريد / يحبّ", es: "desear algo o sentir afecto", en: "to want / to love", fr: "vouloir / aimer" },
    example: "Quiero aprender español para viajar por Latinoamérica.",
    exampleTranslations: { ar: "أريد تعلّم الإسبانية للسفر عبر أمريكا اللاتينية.", es: "Expresa deseo o intención.", en: "I want to learn Spanish to travel across Latin America.", fr: "Je veux apprendre l'espagnol pour voyager en Amérique latine." },
  },
  {
    id: "core-saber",
    spanish: "saber",
    pos: "verbo",
    level: "A2",
    kind: "word",
    translations: { ar: "يعرف (معلومة أو مهارة)", es: "poseer un dato o habilidad aprendida", en: "to know (facts or skills)", fr: "savoir" },
    example: "¿Sabes a qué hora abre la estación?",
    exampleTranslations: { ar: "هل تعرف في أي ساعة تفتح المحطة؟", es: "Se usa con información, hechos o saber hacer algo.", en: "Do you know what time the station opens?", fr: "Sais-tu à quelle heure ouvre la gare ?" },
  },
  {
    id: "core-conocer",
    spanish: "conocer",
    pos: "verbo",
    level: "A2",
    kind: "word",
    translations: { ar: "يعرف / يلتقي بـ (أشخاص أو أماكن)", es: "tener trato con alguien o haber visitado un lugar", en: "to know / meet (people or places)", fr: "connaître" },
    example: "Todavía no conozco Valencia, pero quiero visitarla pronto.",
    exampleTranslations: { ar: "لا أعرف فالنسيا بعد، لكني أريد زيارتها قريباً.", es: "Se emplea con personas, ciudades u obras.", en: "I don't know Valencia yet, but I want to visit it soon.", fr: "Je ne connais pas encore Valence, mais je veux la visiter bientôt." },
  },
  {
    id: "core-decir",
    spanish: "decir",
    pos: "verbo",
    level: "A1",
    kind: "word",
    translations: { ar: "يقول / يخبر", es: "expresar algo con palabras", en: "to say / to tell", fr: "dire" },
    example: "El profesor siempre dice que practicar cada día ayuda mucho.",
    exampleTranslations: { ar: "يقول الأستاذ دائماً إن التمرن كل يوم يساعد كثيراً.", es: "Verbo fundamental de comunicación.", en: "The teacher always says that practicing every day helps a lot.", fr: "Le professeur dit toujours que pratiquer chaque jour aide beaucoup." },
  },
  {
    id: "core-sin-embargo",
    spanish: "sin embargo",
    pos: "conector",
    level: "B1",
    kind: "phrase",
    translations: { ar: "مع ذلك / غير أنّه / إلا أنّ", es: "no obstante (contraste entre dos ideas)", en: "however / nevertheless", fr: "cependant / toutefois" },
    example: "El curso es exigente; sin embargo, los resultados merecen la pena.",
    exampleTranslations: { ar: "الدورة متطلبة، ومع ذلك فإن النتائج تستحق العناء.", es: "Conector adversativo muy frecuente en textos y ensayos.", en: "The course is demanding; however, the results are worth it.", fr: "Le cours est exigeant ; cependant, les résultats en valent la peine." },
  },
  {
    id: "core-ademas",
    spanish: "además",
    pos: "conector",
    level: "A2",
    kind: "word",
    translations: { ar: "علاوة على ذلك / بالإضافة إلى ذلك", es: "también, por añadidura", en: "moreover / in addition", fr: "de plus / en outre" },
    example: "El piso es luminoso y, además, está bien comunicado.",
    exampleTranslations: { ar: "الشقة مضيئة، وبالإضافة إلى ذلك فهي متصلة جيداً بالمواصلات.", es: "Sirve para sumar argumentos o datos.", en: "The apartment is bright and, moreover, well connected.", fr: "L'appartement est lumineux et, de plus, bien desservi." },
  },
  {
    id: "core-aunque",
    spanish: "aunque",
    pos: "conjunción",
    level: "B1",
    kind: "word",
    translations: { ar: "رغم أنّ / ولو أنّ", es: "a pesar de que (concesiva)", en: "although / even though", fr: "bien que / même si" },
    example: "Salimos a caminar aunque hacía bastante viento.",
    exampleTranslations: { ar: "خرجنا للمشي رغم أن الرياح كانت قوية نوعاً ما.", es: "Introduce una dificultad que no impide la acción.", en: "We went out for a walk although it was quite windy.", fr: "Nous sommes sortis marcher bien qu'il y ait pas mal de vent." },
  },
  {
    id: "core-por-lo-tanto",
    spanish: "por lo tanto",
    pos: "conector",
    level: "B1",
    kind: "phrase",
    translations: { ar: "وبالتالي / لذلك", es: "por consiguiente, así pues", en: "therefore / consequently", fr: "par conséquent / donc" },
    example: "No quedan entradas; por lo tanto, iremos al museo.",
    exampleTranslations: { ar: "لم تعد هناك تذاكر، وبالتالي سنذهب إلى المتحف.", es: "Expresa consecuencia lógica.", en: "There are no tickets left; therefore, we will go to the museum.", fr: "Il ne reste plus de billets ; par conséquent, nous irons au musée." },
  },
  {
    id: "core-mientras-tanto",
    spanish: "mientras tanto",
    pos: "conector",
    level: "B1",
    kind: "phrase",
    translations: { ar: "في هذه الأثناء", es: "durante ese mismo tiempo", en: "meanwhile", fr: "pendant ce temps" },
    example: "Yo preparo la cena y, mientras tanto, tú pones la mesa.",
    exampleTranslations: { ar: "أنا أحضّر العشاء، وفي هذه الأثناء ترتّب أنت الطاولة.", es: "Conecta dos acciones simultáneas.", en: "I prepare dinner and, meanwhile, you set the table.", fr: "Je prépare le dîner et, pendant ce temps, tu mets la table." },
  },
  {
    id: "core-de-hecho",
    spanish: "de hecho",
    pos: "conector",
    level: "B2",
    kind: "phrase",
    translations: { ar: "في الواقع / في الحقيقة", es: "en realidad, efectivamente", en: "in fact / actually", fr: "en fait / d'ailleurs" },
    example: "El español tiene muchas variantes; de hecho, cada país aporta su léxico.",
    exampleTranslations: { ar: "للإسبانية عدة لهجات، وفي الواقع يساهم كل بلد بمفرداته.", es: "Sirve para reforzar o precisar una afirmación.", en: "Spanish has many varieties; in fact, each country adds its own vocabulary.", fr: "L'espagnol compte de nombreuses variantes ; en fait, chaque pays apporte son lexique." },
  },
  {
    id: "core-a-pesar-de",
    spanish: "a pesar de",
    pos: "locución",
    level: "B1",
    kind: "phrase",
    translations: { ar: "على الرغم من", es: "pese a, sin importar", en: "despite / in spite of", fr: "malgré / en dépit de" },
    example: "A pesar de la lluvia, el festival reunió a cientos de personas.",
    exampleTranslations: { ar: "على الرغم من المطر، جمع المهرجان مئات الأشخاص.", es: "Va seguido de sustantivo, infinitivo o «que».", en: "Despite the rain, the festival gathered hundreds of people.", fr: "Malgré la pluie, le festival a réuni des centaines de personnes." },
  },
  {
    id: "core-en-cambio",
    spanish: "en cambio",
    pos: "conector",
    level: "B1",
    kind: "phrase",
    translations: { ar: "في المقابل / على العكس", es: "por el contrario", en: "on the other hand / in contrast", fr: "en revanche / par contre" },
    example: "En verano hace mucho calor; en cambio, el otoño es muy suave.",
    exampleTranslations: { ar: "في الصيف الجو حار جداً؛ في المقابل يكون الخريف لطيفاً.", es: "Marca contraste directo entre dos situaciones.", en: "In summer it is very hot; on the other hand, autumn is mild.", fr: "En été il fait très chaud ; en revanche, l'automne est doux." },
  },
  {
    id: "core-ojala",
    spanish: "ojalá",
    pos: "interjección",
    level: "B1",
    kind: "word",
    translations: { ar: "ليت / أتمنى أن", es: "expresión de deseo fuerte (seguida de subjuntivo)", en: "I hope / if only", fr: "pourvu que / j'espère que" },
    example: "¡Ojalá apruebes el examen con muy buena nota!",
    exampleTranslations: { ar: "أتمنى أن تنجح في الامتحان بدرجة ممتازة!", es: "De origen árabe («in sha Allah»), rige subjuntivo.", en: "I hope you pass the exam with a very good grade!", fr: "Pourvu que tu réussisses l'examen avec une très bonne note !" },
  },
  {
    id: "core-dar-cuenta",
    spanish: "darse cuenta de",
    pos: "expresión",
    level: "B1",
    kind: "phrase",
    translations: { ar: "يدرك / ينتبه إلى", es: "percatarse o comprender algo de repente", en: "to realize / notice", fr: "se rendre compte de" },
    example: "Al revisar el texto me di cuenta de un error de ortografía.",
    exampleTranslations: { ar: "عند مراجعة النص انتبهتُ إلى خطأ إملائي.", es: "Expresión muy común para expresar toma de conciencia.", en: "While reviewing the text I realized a spelling mistake.", fr: "En relisant le texte je me suis rendu compte d'une faute." },
  },
  {
    id: "core-echar-de-menos",
    spanish: "echar de menos",
    pos: "expresión",
    level: "A2",
    kind: "phrase",
    translations: { ar: "يشتاق إلى / يفتقد", es: "sentir nostalgia o falta de alguien o algo", en: "to miss someone or something", fr: "manquer à / regretter l'absence de" },
    example: "Cuando viajo mucho tiempo, echo de menos la comida de mi casa.",
    exampleTranslations: { ar: "عندما أسافر لوقت طويل أشتاق إلى طعام بيتي.", es: "Modismo cotidiano equivalente a «extrañar».", en: "When I travel for a long time, I miss home-cooked food.", fr: "Quand je voyage longtemps, la cuisine de chez moi me manque." },
  },
  {
    id: "core-tener-que",
    spanish: "tener que + infinitivo",
    pos: "perífrasis",
    level: "A1",
    kind: "phrase",
    translations: { ar: "يجب أن / يضطر إلى", es: "expresar obligación personal", en: "to have to + verb", fr: "devoir + infinitif" },
    example: "Tienes que entregar la solicitud antes del viernes.",
    exampleTranslations: { ar: "يجب عليك تسليم الطلب قبل يوم الجمعة.", es: "Perífrasis obligativa esencial en el día a día.", en: "You have to submit the application before Friday.", fr: "Tu dois remettre la demande avant vendredi." },
  },
  {
    id: "core-llevar-cabo",
    spanish: "llevar a cabo",
    pos: "locución",
    level: "B2",
    kind: "phrase",
    translations: { ar: "ينفّذ / يُنجز (مشروعاً أو خطة)", es: "realizar o ejecutar un proyecto o acción", en: "to carry out / implement", fr: "mener à bien / réaliser" },
    example: "El ayuntamiento llevará a cabo un plan de movilidad sostenible.",
    exampleTranslations: { ar: "ستنفذ البلدية خطة للتنقل المستدام.", es: "Registro formal frecuente en prensa y ensayos B2.", en: "The city council will carry out a sustainable mobility plan.", fr: "La mairie mènera à bien un plan de mobilité durable." },
  },
];

function buildDictionaryEntries(): DictionaryEntry[] {
  const seenKeys = new Set<string>();
  const entries: DictionaryEntry[] = [];

  const pushUnique = (entry: DictionaryEntry) => {
    const key = normalizeDictionaryQuery(entry.spanish);
    if (!key || seenKeys.has(key)) return;
    seenKeys.add(key);
    entries.push(entry);
  };

  // 1. All words & common phrases from the 40 thematic Vocabulario domains
  for (const domain of VOCABULARY_DOMAINS) {
    for (let i = 0; i < domain.words.length; i++) {
      const w = domain.words[i];
      pushUnique({
        id: `dict_${domain.id}_w_${i}`,
        spanish: w.term,
        pos: w.pos,
        level: domain.level,
        kind: "word",
        domainTitle: domain.title,
        translations: w.meaning,
        example: w.example,
        exampleTranslations: w.exampleTranslation,
      });
    }

    for (let i = 0; i < domain.phrases.length; i++) {
      const p = domain.phrases[i];
      pushUnique({
        id: `dict_${domain.id}_p_${i}`,
        spanish: p.spanish,
        pos: p.register,
        level: domain.level,
        kind: "phrase",
        domainTitle: domain.title,
        translations: p.meaning,
        notes: p.usage,
      });
    }
  }

  // 2. All glossary entries from studied Reading Comprehension texts
  for (const reading of READING_EXERCISES) {
    for (let i = 0; i < reading.glossary.length; i++) {
      const g = reading.glossary[i];
      const meaningObj: LocalizedText =
        typeof g.meaning === "string"
          ? { ar: g.meaning, es: g.meaning, en: g.meaning, fr: g.meaning }
          : g.meaning;
      pushUnique({
        id: `dict_read_${reading.id}_${i}`,
        spanish: g.word,
        pos: "lectura",
        level: reading.level,
        kind: g.word.includes(" ") ? "phrase" : "word",
        domainTitle: {
          ar: `من نص: ${reading.title}`,
          es: `Lectura: ${reading.title}`,
          en: `Reading: ${reading.title}`,
          fr: `Lecture : ${reading.title}`,
        },
        translations: meaningObj,
      });
    }
  }

  // 3. Core Spanish verbs & discourse connectors
  for (const core of CORE_FOUNDATION_ENTRIES) {
    pushUnique(core);
  }

  return entries;
}

export const DICTIONARY_ENTRIES: DictionaryEntry[] = buildDictionaryEntries();

export function searchDictionary(
  entries: DictionaryEntry[],
  rawQuery: string,
  options?: {
    langFilter?: "all" | UiLanguage;
    levelFilter?: "all" | CefrLevel;
    kindFilter?: "all" | "word" | "phrase";
  }
): DictionaryEntry[] {
  const langFilter = options?.langFilter ?? "all";
  const levelFilter = options?.levelFilter ?? "all";
  const kindFilter = options?.kindFilter ?? "all";
  const normQuery = normalizeDictionaryQuery(rawQuery);

  const scoped = entries.filter((entry) => {
    if (levelFilter !== "all" && entry.level !== levelFilter) return false;
    if (kindFilter !== "all" && entry.kind !== kindFilter) return false;
    return true;
  });

  if (!normQuery) {
    return scoped;
  }

  const scored: { entry: DictionaryEntry; rank: number }[] = [];

  for (const entry of scoped) {
    const fieldsToCheck: string[] = [];
    if (langFilter === "all" || langFilter === "es") {
      fieldsToCheck.push(entry.spanish, entry.translations.es);
    }
    if (langFilter === "all" || langFilter === "ar") {
      fieldsToCheck.push(entry.translations.ar);
    }
    if (langFilter === "all" || langFilter === "en") {
      fieldsToCheck.push(entry.translations.en);
    }
    if (langFilter === "all" || langFilter === "fr") {
      fieldsToCheck.push(entry.translations.fr);
    }
    if (langFilter === "all" && entry.example) {
      fieldsToCheck.push(entry.example);
    }

    let bestRank = Infinity;
    for (let idx = 0; idx < fieldsToCheck.length; idx++) {
      const normalizedField = normalizeDictionaryQuery(fieldsToCheck[idx]);
      if (!normalizedField) continue;
      if (normalizedField === normQuery) {
        bestRank = Math.min(bestRank, idx === 0 ? 0 : 1);
      } else if (normalizedField.startsWith(normQuery)) {
        bestRank = Math.min(bestRank, idx === 0 ? 2 : 3);
      } else if (normalizedField.includes(normQuery)) {
        bestRank = Math.min(bestRank, idx === 0 ? 4 : 5);
      }
    }

    if (bestRank < Infinity) {
      scored.push({ entry, rank: bestRank });
    }
  }

  scored.sort((a, b) => a.rank - b.rank || a.entry.spanish.localeCompare(b.entry.spanish, "es"));
  return scored.map((s) => s.entry);
}
