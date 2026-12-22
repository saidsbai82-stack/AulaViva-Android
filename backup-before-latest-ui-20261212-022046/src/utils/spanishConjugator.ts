export type ConjugationMood = "all" | "indicativo" | "subjuntivo" | "imperativo";

export type ConjugationTenseId =
  | "all"
  | "ind_presente"
  | "ind_perfecto"
  | "ind_imperfecto"
  | "ind_pluscuamperfecto"
  | "ind_indefinido"
  | "ind_futuro"
  | "ind_futuro_compuesto"
  | "ind_condicional"
  | "ind_condicional_compuesto"
  | "subj_presente"
  | "subj_perfecto"
  | "subj_imperfecto"
  | "subj_pluscuamperfecto"
  | "imp_afirmativo"
  | "imp_negativo";

export interface ConjugatedForm {
  pronoun: string;
  form: string;
  isIrregular: boolean;
}

export interface ConjugatedTenseResult {
  id: Exclude<ConjugationTenseId, "all">;
  mood: Exclude<ConjugationMood, "all">;
  titleEs: string;
  forms: ConjugatedForm[];
}

export interface VerbConjugationBundle {
  infinitive: string;
  baseVerb: string;
  isPronominal: boolean;
  ending: "ar" | "er" | "ir";
  patternLabelEs: string;
  isIrregularVerb: boolean;
  gerund: string;
  participle: string;
  tenses: ConjugatedTenseResult[];
}

export const PRONOUN_LABELS = [
  "yo",
  "tú",
  "él / ella / usted",
  "nosotros / nosotras",
  "vosotros / vosotras",
  "ellos / ellas / ustedes",
] as const;

export const MOOD_OPTIONS: { id: ConjugationMood; labelEs: string }[] = [
  { id: "all", labelEs: "Todos los modos" },
  { id: "indicativo", labelEs: "Indicativo" },
  { id: "subjuntivo", labelEs: "Subjuntivo" },
  { id: "imperativo", labelEs: "Imperativo" },
];

export const TENSE_OPTIONS: {
  id: Exclude<ConjugationTenseId, "all">;
  mood: Exclude<ConjugationMood, "all">;
  labelEs: string;
}[] = [
  { id: "ind_presente", mood: "indicativo", labelEs: "Presente" },
  { id: "ind_perfecto", mood: "indicativo", labelEs: "Pretérito perfecto compuesto" },
  { id: "ind_imperfecto", mood: "indicativo", labelEs: "Pretérito imperfecto" },
  { id: "ind_pluscuamperfecto", mood: "indicativo", labelEs: "Pretérito pluscuamperfecto" },
  { id: "ind_indefinido", mood: "indicativo", labelEs: "Pretérito indefinido" },
  { id: "ind_futuro", mood: "indicativo", labelEs: "Futuro simple" },
  { id: "ind_futuro_compuesto", mood: "indicativo", labelEs: "Futuro compuesto" },
  { id: "ind_condicional", mood: "indicativo", labelEs: "Condicional simple" },
  { id: "ind_condicional_compuesto", mood: "indicativo", labelEs: "Condicional compuesto" },
  { id: "subj_presente", mood: "subjuntivo", labelEs: "Presente de subjuntivo" },
  { id: "subj_perfecto", mood: "subjuntivo", labelEs: "Pretérito perfecto de subjuntivo" },
  { id: "subj_imperfecto", mood: "subjuntivo", labelEs: "Pretérito imperfecto de subjuntivo" },
  { id: "subj_pluscuamperfecto", mood: "subjuntivo", labelEs: "Pretérito pluscuamperfecto de subjuntivo" },
  { id: "imp_afirmativo", mood: "imperativo", labelEs: "Imperativo afirmativo" },
  { id: "imp_negativo", mood: "imperativo", labelEs: "Imperativo negativo" },
];

const REFL_PRONOUNS = ["me", "te", "se", "nos", "os", "se"] as const;

const HABER_PRESENTE = ["he", "has", "ha", "hemos", "habéis", "han"];
const HABER_IMPERFECTO = ["había", "habías", "había", "habíamos", "habíais", "habían"];
const HABER_FUTURO = ["habré", "habrás", "habrá", "habremos", "habréis", "habrán"];
const HABER_CONDICIONAL = ["habría", "habrías", "habría", "habríamos", "habríais", "habrían"];
const HABER_SUBJ_PRES = ["haya", "hayas", "haya", "hayamos", "hayáis", "hayan"];
const HABER_SUBJ_IMPF = [
  "hubiera / hubiese",
  "hubieras / hubieses",
  "hubiera / hubiese",
  "hubiéramos / hubiésemos",
  "hubierais / hubieseis",
  "hubieran / hubiesen",
];

type Tuple6 = [string, string, string, string, string, string];

interface IrregularSpec {
  presente?: Tuple6;
  imperfecto?: Tuple6;
  indefinido?: Tuple6;
  futuroStem?: string;
  subjPresente?: Tuple6;
  subjImpfStem?: string; // 3rd pl preterite stem without -ron
  impAfirmativo?: Tuple6;
  gerund?: string;
  participle?: string;
  label?: string;
}

const ACCENT_REPLACE: Record<string, string> = {
  a: "á",
  e: "é",
  i: "í",
  o: "ó",
  u: "ú",
};

const KNOWN_VERB_ACCENTS: Record<string, string> = {
  oir: "oír",
  reir: "reír",
  sonreir: "sonreír",
  freir: "freír",
  desleir: "desleír",
  engreir: "engreír",
  oirse: "oírse",
  reirse: "reírse",
  sonreirse: "sonreírse",
};

const IRREGULAR_VERBS: Record<string, IrregularSpec> = {
  ser: {
    presente: ["soy", "eres", "es", "somos", "sois", "son"],
    imperfecto: ["era", "eras", "era", "éramos", "erais", "eran"],
    indefinido: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
    subjPresente: ["sea", "seas", "sea", "seamos", "seáis", "sean"],
    subjImpfStem: "fue",
    impAfirmativo: ["—", "sé", "sea", "seamos", "sed", "sean"],
    gerund: "siendo",
    participle: "sido",
    label: "Verbo muy irregular",
  },
  ir: {
    presente: ["voy", "vas", "va", "vamos", "vais", "van"],
    imperfecto: ["iba", "ibas", "iba", "íbamos", "ibais", "iban"],
    indefinido: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
    subjPresente: ["vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"],
    subjImpfStem: "fue",
    impAfirmativo: ["—", "ve", "vaya", "vayamos", "id", "vayan"],
    gerund: "yendo",
    participle: "ido",
    label: "Verbo muy irregular",
  },
  estar: {
    presente: ["estoy", "estás", "está", "estamos", "estáis", "están"],
    indefinido: ["estuve", "estuviste", "estuvo", "estuvimos", "estuvisteis", "estuvieron"],
    subjPresente: ["esté", "estés", "esté", "estemos", "estéis", "estén"],
    subjImpfStem: "estuvie",
    impAfirmativo: ["—", "está", "esté", "estemos", "estad", "estén"],
    label: "Verbo irregular",
  },
  haber: {
    presente: ["he", "has", "ha", "hemos", "habéis", "han"],
    indefinido: ["hube", "hubiste", "hubo", "hubimos", "hubisteis", "hubieron"],
    futuroStem: "habr",
    subjPresente: ["haya", "hayas", "haya", "hayamos", "hayáis", "hayan"],
    subjImpfStem: "hubie",
    impAfirmativo: ["—", "he", "haya", "hayamos", "habed", "hayan"],
    label: "Verbo auxiliar irregular",
  },
  tener: {
    presente: ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"],
    indefinido: ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"],
    futuroStem: "tendr",
    subjPresente: ["tenga", "tengas", "tenga", "tengamos", "tengáis", "tengan"],
    subjImpfStem: "tuvie",
    impAfirmativo: ["—", "ten", "tenga", "tengamos", "tened", "tengan"],
    label: "Verbo irregular",
  },
  hacer: {
    presente: ["hago", "haces", "hace", "hacemos", "hacéis", "hacen"],
    indefinido: ["hice", "hiciste", "hizo", "hicimos", "hicisteis", "hicieron"],
    futuroStem: "har",
    subjPresente: ["haga", "hagas", "haga", "hagamos", "hagáis", "hagan"],
    subjImpfStem: "hicie",
    impAfirmativo: ["—", "haz", "haga", "hagamos", "haced", "hagan"],
    participle: "hecho",
    label: "Verbo irregular",
  },
  poder: {
    presente: ["puedo", "puedes", "puede", "podemos", "podéis", "pueden"],
    indefinido: ["pude", "pudiste", "pudo", "pudimos", "pudisteis", "pudieron"],
    futuroStem: "podr",
    subjPresente: ["pueda", "puedas", "pueda", "podamos", "podáis", "puedan"],
    subjImpfStem: "pudie",
    impAfirmativo: ["—", "puede", "pueda", "podamos", "poded", "puedan"],
    gerund: "pudiendo",
    label: "Verbo irregular",
  },
  poner: {
    presente: ["pongo", "pones", "pone", "ponemos", "ponéis", "ponen"],
    indefinido: ["puse", "pusiste", "puso", "pusimos", "pusisteis", "pusieron"],
    futuroStem: "pondr",
    subjPresente: ["ponga", "pongas", "ponga", "pongamos", "pongáis", "pongan"],
    subjImpfStem: "pusie",
    impAfirmativo: ["—", "pon", "ponga", "pongamos", "poned", "pongan"],
    participle: "puesto",
    label: "Verbo irregular",
  },
  saber: {
    presente: ["sé", "sabes", "sabe", "sabemos", "sabéis", "saben"],
    indefinido: ["supe", "supiste", "supo", "supimos", "supisteis", "supieron"],
    futuroStem: "sabr",
    subjPresente: ["sepa", "sepas", "sepa", "sepamos", "sepáis", "sepan"],
    subjImpfStem: "supie",
    impAfirmativo: ["—", "sabe", "sepa", "sepamos", "sabed", "sepan"],
    label: "Verbo irregular",
  },
  querer: {
    presente: ["quiero", "quieres", "quiere", "queremos", "queréis", "quieren"],
    indefinido: ["quise", "quisiste", "quiso", "quisimos", "quisisteis", "quisieron"],
    futuroStem: "querr",
    subjPresente: ["quiera", "quieras", "quiera", "queramos", "queráis", "quieran"],
    subjImpfStem: "quisie",
    impAfirmativo: ["—", "quiere", "quiera", "queramos", "quered", "quieran"],
    label: "Verbo irregular",
  },
  venir: {
    presente: ["vengo", "vienes", "viene", "venimos", "venís", "vienen"],
    indefinido: ["vine", "viniste", "vino", "vinimos", "vinisteis", "vinieron"],
    futuroStem: "vendr",
    subjPresente: ["venga", "vengas", "venga", "vengamos", "vengáis", "vengan"],
    subjImpfStem: "vinie",
    impAfirmativo: ["—", "ven", "venga", "vengamos", "venid", "vengan"],
    gerund: "viniendo",
    label: "Verbo irregular",
  },
  decir: {
    presente: ["digo", "dices", "dice", "decimos", "decís", "dicen"],
    indefinido: ["dije", "dijiste", "dijo", "dijimos", "dijisteis", "dijeron"],
    futuroStem: "dir",
    subjPresente: ["diga", "digas", "diga", "digamos", "digáis", "digan"],
    subjImpfStem: "dije",
    impAfirmativo: ["—", "di", "diga", "digamos", "decid", "digan"],
    gerund: "diciendo",
    participle: "dicho",
    label: "Verbo irregular",
  },
  ver: {
    presente: ["veo", "ves", "ve", "vemos", "veis", "ven"],
    imperfecto: ["veía", "veías", "veía", "veíamos", "veíais", "veían"],
    indefinido: ["vi", "viste", "vio", "vimos", "visteis", "vieron"],
    subjPresente: ["vea", "veas", "vea", "veamos", "veáis", "vean"],
    subjImpfStem: "vie",
    impAfirmativo: ["—", "ve", "vea", "veamos", "ved", "vean"],
    participle: "visto",
    label: "Verbo irregular",
  },
  dar: {
    presente: ["doy", "das", "da", "damos", "dais", "dan"],
    indefinido: ["di", "diste", "dio", "dimos", "disteis", "dieron"],
    subjPresente: ["dé", "des", "dé", "demos", "deis", "den"],
    subjImpfStem: "die",
    impAfirmativo: ["—", "da", "dé", "demos", "dad", "den"],
    label: "Verbo irregular",
  },
  salir: {
    presente: ["salgo", "sales", "sale", "salimos", "salís", "salen"],
    futuroStem: "saldr",
    subjPresente: ["salga", "salgas", "salga", "salgamos", "salgáis", "salgan"],
    impAfirmativo: ["—", "sal", "salga", "salgamos", "salid", "salgan"],
    label: "Verbo irregular",
  },
  valer: {
    presente: ["valgo", "vales", "vale", "valemos", "valéis", "valen"],
    futuroStem: "valdr",
    subjPresente: ["valga", "valgas", "valga", "valgamos", "valgáis", "valgan"],
    impAfirmativo: ["—", "val / vale", "valga", "valgamos", "valed", "valgan"],
    label: "Verbo irregular",
  },
  caber: {
    presente: ["quepo", "cabes", "cabe", "cabemos", "cabéis", "caben"],
    indefinido: ["cupe", "cupiste", "cupo", "cupimos", "cupisteis", "cupieron"],
    futuroStem: "cabr",
    subjPresente: ["quepa", "quepas", "quepa", "quepamos", "quepáis", "quepan"],
    subjImpfStem: "cupie",
    impAfirmativo: ["—", "cabe", "quepa", "quepamos", "cabed", "quepan"],
    label: "Verbo irregular",
  },
  andar: {
    indefinido: ["anduve", "anduviste", "anduvo", "anduvimos", "anduvisteis", "anduvieron"],
    subjImpfStem: "anduvie",
    label: "Pretérito irregular",
  },
  caer: {
    presente: ["caigo", "caes", "cae", "caemos", "caéis", "caen"],
    indefinido: ["caí", "caíste", "cayó", "caímos", "caísteis", "cayeron"],
    subjPresente: ["caiga", "caigas", "caiga", "caigamos", "caigáis", "caigan"],
    subjImpfStem: "caye",
    impAfirmativo: ["—", "cae", "caiga", "caigamos", "caed", "caigan"],
    gerund: "cayendo",
    participle: "caído",
    label: "Verbo irregular",
  },
  traer: {
    presente: ["traigo", "traes", "trae", "traemos", "traéis", "traen"],
    indefinido: ["traje", "trajiste", "trajo", "trajimos", "trajisteis", "trajeron"],
    subjPresente: ["traiga", "traigas", "traiga", "traigamos", "traigáis", "traigan"],
    subjImpfStem: "traje",
    impAfirmativo: ["—", "trae", "traiga", "traigamos", "traed", "traigan"],
    gerund: "trayendo",
    participle: "traído",
    label: "Verbo irregular",
  },
  oír: {
    presente: ["oigo", "oyes", "oye", "oímos", "oís", "oyen"],
    indefinido: ["oí", "oíste", "oyó", "oímos", "oísteis", "oyeron"],
    subjPresente: ["oiga", "oigas", "oiga", "oigamos", "oigáis", "oigan"],
    subjImpfStem: "oye",
    impAfirmativo: ["—", "oye", "oiga", "oigamos", "oíd", "oigan"],
    gerund: "oyendo",
    participle: "oído",
    label: "Verbo irregular",
  },
  jugar: {
    presente: ["juego", "juegas", "juega", "jugamos", "jugáis", "juegan"],
    indefinido: ["jugué", "jugaste", "jugó", "jugamos", "jugasteis", "jugaron"],
    subjPresente: ["juegue", "juegues", "juegue", "juguemos", "juguéis", "jueguen"],
    impAfirmativo: ["—", "juega", "juegue", "juguemos", "jugad", "jueguen"],
    label: "Cambio vocálico (u > ue)",
  },
  abrir: { participle: "abierto", label: "Participio irregular" },
  cubrir: { participle: "cubierto", label: "Participio irregular" },
  escribir: { participle: "escrito", label: "Participio irregular" },
  romper: { participle: "roto", label: "Participio irregular" },
  volver: {
    presente: ["vuelvo", "vuelves", "vuelve", "volvemos", "volvéis", "vuelven"],
    subjPresente: ["vuelva", "vuelvas", "vuelva", "volvamos", "volváis", "vuelvan"],
    impAfirmativo: ["—", "vuelve", "vuelva", "volvamos", "volved", "vuelvan"],
    participle: "vuelto",
    label: "Cambio vocálico (o > ue) y participio irregular",
  },
  resolver: {
    presente: ["resuelvo", "resuelves", "resuelve", "resolvemos", "resolvéis", "resuelven"],
    subjPresente: ["resuelva", "resuelvas", "resuelva", "resolvamos", "resolváis", "resuelvan"],
    impAfirmativo: ["—", "resuelve", "resuelva", "resolvamos", "resolved", "resuelvan"],
    participle: "resuelto",
    label: "Cambio vocálico (o > ue) y participio irregular",
  },
  morir: {
    presente: ["muero", "mueres", "muere", "morimos", "morís", "mueren"],
    indefinido: ["morí", "moriste", "murió", "morimos", "moristeis", "murieron"],
    subjPresente: ["muera", "mueras", "muera", "muramos", "muráis", "mueran"],
    subjImpfStem: "murie",
    impAfirmativo: ["—", "muere", "muera", "muramos", "morid", "mueran"],
    gerund: "muriendo",
    participle: "muerto",
    label: "Cambio vocálico (o > ue / u) y participio irregular",
  },
  dormir: {
    presente: ["duermo", "duermes", "duerme", "dormimos", "dormís", "duermen"],
    indefinido: ["dormí", "dormiste", "durmió", "dormimos", "dormisteis", "durmieron"],
    subjPresente: ["duerma", "duermas", "duerma", "durmamos", "durmáis", "duerman"],
    subjImpfStem: "durmie",
    impAfirmativo: ["—", "duerme", "duerma", "durmamos", "dormid", "duerman"],
    gerund: "durmiendo",
    label: "Cambio vocálico (o > ue / u)",
  },
  reír: {
    presente: ["río", "ríes", "ríe", "reímos", "reís", "ríen"],
    indefinido: ["reí", "reíste", "rio", "reímos", "reísteis", "rieron"],
    subjPresente: ["ría", "rías", "ría", "riamos", "riáis", "rían"],
    subjImpfStem: "rie",
    impAfirmativo: ["—", "ríe", "ría", "riamos", "reíd", "rían"],
    gerund: "riendo",
    participle: "reído",
    label: "Verbo irregular (e > i)",
  },
  freír: {
    presente: ["frío", "fríes", "fríe", "freímos", "freís", "fríen"],
    indefinido: ["freí", "freíste", "frio", "freímos", "freísteis", "frieron"],
    subjPresente: ["fría", "frías", "fría", "friamos", "friáis", "frían"],
    subjImpfStem: "frie",
    impAfirmativo: ["—", "fríe", "fría", "friamos", "freíd", "frían"],
    gerund: "friendo",
    participle: "frito",
    label: "Verbo irregular (e > i)",
  },
};

type StemPattern = "e_ie" | "o_ue" | "e_i" | "e_ie_i";

const STEM_CHANGERS: Record<string, StemPattern> = {
  // e -> ie (-ar / -er)
  acertar: "e_ie",
  apretar: "e_ie",
  atravesar: "e_ie",
  calentar: "e_ie",
  cerrar: "e_ie",
  comenzar: "e_ie",
  confesar: "e_ie",
  despertar: "e_ie",
  empezar: "e_ie",
  encender: "e_ie",
  entender: "e_ie",
  gobernar: "e_ie",
  helar: "e_ie",
  manifestar: "e_ie",
  merendar: "e_ie",
  negar: "e_ie",
  nevar: "e_ie",
  pensar: "e_ie",
  perder: "e_ie",
  recomendar: "e_ie",
  regar: "e_ie",
  sentar: "e_ie",
  temblar: "e_ie",
  tropezar: "e_ie",
  defender: "e_ie",
  descender: "e_ie",
  atender: "e_ie",
  extender: "e_ie",

  // o -> ue (-ar / -er)
  acordar: "o_ue",
  acostar: "o_ue",
  almorzar: "o_ue",
  aprobar: "o_ue",
  colgar: "o_ue",
  contar: "o_ue",
  costar: "o_ue",
  demostrar: "o_ue",
  encontrar: "o_ue",
  forzar: "o_ue",
  llover: "o_ue",
  morder: "o_ue",
  mostrar: "o_ue",
  mover: "o_ue",
  probar: "o_ue",
  recordar: "o_ue",
  rogar: "o_ue",
  soltar: "o_ue",
  sonar: "o_ue",
  soñar: "o_ue",
  torcer: "o_ue",
  tostar: "o_ue",
  volar: "o_ue",
  doler: "o_ue",
  oler: "o_ue",

  // e -> ie, i (-ir)
  advertir: "e_ie_i",
  arrepentir: "e_ie_i",
  consentir: "e_ie_i",
  convertir: "e_ie_i",
  divertir: "e_ie_i",
  herir: "e_ie_i",
  hervir: "e_ie_i",
  invertir: "e_ie_i",
  mentir: "e_ie_i",
  preferir: "e_ie_i",
  referir: "e_ie_i",
  sentir: "e_ie_i",
  sugerir: "e_ie_i",

  // e -> i (-ir)
  competir: "e_i",
  conseguir: "e_i",
  corregir: "e_i",
  despedir: "e_i",
  elegir: "e_i",
  impedir: "e_i",
  medir: "e_i",
  pedir: "e_i",
  perseguir: "e_i",
  reñir: "e_i",
  repetir: "e_i",
  seguir: "e_i",
  servir: "e_i",
  vestir: "e_i",
};

const PREFIXED_IRREGULAR_BASES: Array<{ base: string; allowPrefixes: string[] }> = [
  { base: "tener", allowPrefixes: ["abs", "a", "con", "de", "entre", "man", "ob", "re", "sos"] },
  { base: "poner", allowPrefixes: ["ante", "com", "contra", "de", "des", "dis", "ex", "im", "o", "pos", "pre", "pro", "re", "sobre", "su", "super", "trans", "tras", "yuxta"] },
  { base: "venir", allowPrefixes: ["a", "con", "contra", "de", "des", "inter", "pre", "pro", "re", "sobre", "sub"] },
  { base: "hacer", allowPrefixes: ["des", "re", "contra"] },
  { base: "decir", allowPrefixes: ["ben", "contra", "des", "mal", "pre"] },
  { base: "traer", allowPrefixes: ["abs", "a", "con", "des", "dis", "ex", "re", "sub", "sus"] },
  { base: "ver", allowPrefixes: ["ante", "entre", "pre", "re"] },
  { base: "volver", allowPrefixes: ["de", "en", "re", "desen"] },
  { base: "escribir", allowPrefixes: ["des", "in", "pres", "pro", "re", "sus", "trans"] },
  { base: "cubrir", allowPrefixes: ["des", "en", "re"] },
  { base: "reír", allowPrefixes: ["son"] },
];

function applyOrthographicBeforeE(stem: string): string {
  if (stem.endsWith("gu")) return `${stem.slice(0, -2)}gü`;
  if (stem.endsWith("c")) return `${stem.slice(0, -1)}qu`;
  if (stem.endsWith("g")) return `${stem.slice(0, -1)}gu`;
  if (stem.endsWith("z")) return `${stem.slice(0, -1)}c`;
  return stem;
}

function applyOrthographicBeforeAO(stem: string): string {
  if (stem.endsWith("gu")) return `${stem.slice(0, -2)}g`;
  if (stem.endsWith("qu")) return `${stem.slice(0, -2)}c`;
  if (stem.endsWith("g")) return `${stem.slice(0, -1)}j`;
  if (stem.endsWith("c")) {
    // Wait: -cer/-cir after consonant (vencer -> venzo) vs after vowel (conocer -> conozco)
    const beforeC = stem.slice(-2, -1);
    if (/[aeiouáéíóú]/i.test(beforeC)) {
      return `${stem}z`; // conocer -> conozc
    }
    return `${stem.slice(0, -1)}z`; // vencer -> venz
  }
  return stem;
}

function replaceLastVowel(stem: string, from: string, to: string): string {
  const idx = stem.lastIndexOf(from);
  if (idx === -1) return stem;
  return `${stem.slice(0, idx)}${to}${stem.slice(idx + 1)}`;
}

function resolveIrregularSpec(baseVerb: string): { spec: IrregularSpec | null; prefix: string; rootBase: string } {
  if (IRREGULAR_VERBS[baseVerb]) {
    return { spec: IRREGULAR_VERBS[baseVerb], prefix: "", rootBase: baseVerb };
  }
  if (baseVerb === "satisfacer") {
    return {
      spec: {
        presente: ["satisfago", "satisfaces", "satisface", "satisfacemos", "satisfacéis", "satisfacen"],
        indefinido: ["satisfice", "satisficiste", "satisfizo", "satisficimos", "satisficisteis", "satisficieron"],
        futuroStem: "satisfar",
        subjPresente: ["satisfaga", "satisfagas", "satisfaga", "satisfagamos", "satisfagáis", "satisfagan"],
        subjImpfStem: "satisficie",
        impAfirmativo: ["—", "satisfaz / satisface", "satisfaga", "satisfagamos", "satisfaced", "satisfagan"],
        participle: "satisfecho",
        label: "Verbo irregular",
      },
      prefix: "",
      rootBase: "satisfacer",
    };
  }

  for (const entry of PREFIXED_IRREGULAR_BASES) {
    if (baseVerb.endsWith(entry.base) && baseVerb.length > entry.base.length) {
      const pref = baseVerb.slice(0, baseVerb.length - entry.base.length);
      if (entry.allowPrefixes.includes(pref)) {
        return { spec: IRREGULAR_VERBS[entry.base] || null, prefix: pref, rootBase: entry.base };
      }
    }
  }

  // -ducir verbs (conducir, producir, traducir, reducir, introducir...)
  if (baseVerb.endsWith("ducir")) {
    const stemBeforeDucir = baseVerb.slice(0, -5);
    const stem = `${stemBeforeDucir}du`;
    return {
      spec: {
        presente: [
          `${stemBeforeDucir}duzco`,
          `${stemBeforeDucir}duces`,
          `${stemBeforeDucir}duce`,
          `${stemBeforeDucir}ducimos`,
          `${stemBeforeDucir}ducís`,
          `${stemBeforeDucir}ducen`,
        ],
        indefinido: [
          `${stem}je`,
          `${stem}jiste`,
          `${stem}jo`,
          `${stem}jimos`,
          `${stem}jisteis`,
          `${stem}jeron`,
        ],
        subjPresente: [
          `${stemBeforeDucir}duzca`,
          `${stemBeforeDucir}duzcas`,
          `${stemBeforeDucir}duzca`,
          `${stemBeforeDucir}duzcamos`,
          `${stemBeforeDucir}duzcáis`,
          `${stemBeforeDucir}duzcan`,
        ],
        subjImpfStem: `${stem}je`,
        label: "Verbo irregular (-ducir)",
      },
      prefix: "",
      rootBase: baseVerb,
    };
  }

  return { spec: null, prefix: "", rootBase: baseVerb };
}

function applyPrefixToTuple(tuple: Tuple6, prefix: string, base: string): Tuple6 {
  if (!prefix) return tuple;
  return tuple.map((item) => {
    if (item === "—") return item;
    // Handle bent/monosyllable accent rules like "tú ve" -> "prevé" vs "tú pon" -> "compón"
    const joined = `${prefix}${item}`;
    if (base === "hacer" && item === "haz") return `${prefix}haz`;
    return joined;
  }) as Tuple6;
}

function attachEncliticPronoun(form: string, pronoun: string, addAccent: boolean): string {
  if (form === "—") return "—";
  if (form.includes(" / ")) {
    return form
      .split(" / ")
      .map((part) => attachEncliticPronoun(part.trim(), pronoun, addAccent))
      .join(" / ");
  }
  // If adding "-nos" to nosotros imperative ("levantemos" -> "levantemos" drop -s -> "levantemo")
  let base = form;
  if (pronoun === "nos" && base.endsWith("s")) {
    base = base.slice(0, -1);
  } else if (pronoun === "os" && base.endsWith("d")) {
    base = base === "id" ? "id" : base.slice(0, -1);
  }
  const combined = `${base}${pronoun}`;
  if (!addAccent || pronoun === "os") return combined;
  if (/[áéíóú]/.test(base)) return combined;

  // Count syllables approximately from vowel clusters in base
  const vowelMatches = [...base.matchAll(/[aeiouáéíóú]/gi)];
  // Monosyllable like "pon" + "te" = "ponte" (stress is still on penultimate syllable -> no tilde needed)
  if (vowelMatches.length <= 1) return combined;

  // Stress on penultimate vowel of base (or last vowel if ending in consonant other than n/s? Imperatives ending in consonant like "ten", "sal", "haz" are monosyllabic)
  // Find vowel index that was stressed in `base`: if base ended in vowel, n, or s -> penultimate vowel of `base`
  const lastChar = base.slice(-1).toLowerCase();
  const endsWithVowelNS = /[aeiouns]/.test(lastChar);
  const targetMatch = endsWithVowelNS
    ? vowelMatches[vowelMatches.length - 2]
    : vowelMatches[vowelMatches.length - 1];
  if (!targetMatch || targetMatch.index === undefined) return combined;

  const ch = targetMatch[0].toLowerCase();
  const accented = ACCENT_REPLACE[ch] || ch;
  return `${combined.slice(0, targetMatch.index)}${accented}${combined.slice(targetMatch.index + 1)}`;
}

function buildRegularTuple(
  stem: string,
  endings: [string, string, string, string, string, string]
): Tuple6 {
  return endings.map((e) => `${stem}${e}`) as Tuple6;
}

export function conjugateSpanishVerb(rawInput: string): VerbConjugationBundle | null {
  let clean = rawInput.trim().toLowerCase().replace(/\s+/g, "");
  if (!clean) return null;
  if (KNOWN_VERB_ACCENTS[clean]) {
    clean = KNOWN_VERB_ACCENTS[clean];
  }

  let isPronominal = false;
  let baseVerb = clean;
  if (clean.length > 4 && /(?:arse|erse|irse|írse)$/.test(clean)) {
    isPronominal = true;
    baseVerb = clean.slice(0, -2);
  }

  const normalizedEndingMatch = baseVerb.match(/(ar|er|ir|ír)$/);
  if (!normalizedEndingMatch || baseVerb.length < 2) {
    return null;
  }
  const rawEnding = normalizedEndingMatch[1];
  const ending: "ar" | "er" | "ir" =
    rawEnding === "ar" ? "ar" : rawEnding === "er" ? "er" : "ir";
  const stem = baseVerb.slice(0, -2);

  const { spec, prefix, rootBase } = resolveIrregularSpec(baseVerb);
  const stemChange = !spec ? STEM_CHANGERS[baseVerb] : undefined;
  const isUir = ending === "ir" && stem.endsWith("u") && !stem.endsWith("gu") && !stem.endsWith("qu");
  const isCerCirAfterVowel =
    (ending === "er" || ending === "ir") &&
    stem.endsWith("c") &&
    /[aeiouáéíóú]/i.test(stem.slice(-2, -1)) &&
    !spec;
  const isEer = ending === "er" && (stem.endsWith("e") || stem.endsWith("o") || stem.endsWith("a"));

  // Helper to compute stem-changed stem
  const changedStem = (mode: "ie_ue" | "i_u"): string => {
    if (stemChange === "e_ie" || stemChange === "e_ie_i") {
      return mode === "ie_ue" ? replaceLastVowel(stem, "e", "ie") : replaceLastVowel(stem, "e", "i");
    }
    if (stemChange === "o_ue") {
      return replaceLastVowel(stem, "o", "ue");
    }
    if (stemChange === "e_i") {
      return replaceLastVowel(stem, "e", "i");
    }
    return stem;
  };

  // 1. Regular baselines (used both for conjugation and irregular highlighting)
  const regPresente: Tuple6 =
    ending === "ar"
      ? buildRegularTuple(stem, ["o", "as", "a", "amos", "áis", "an"])
      : ending === "er"
      ? buildRegularTuple(stem, ["o", "es", "e", "emos", "éis", "en"])
      : buildRegularTuple(stem, ["o", "es", "e", "imos", "ís", "en"]);

  const regImperfecto: Tuple6 =
    ending === "ar"
      ? buildRegularTuple(stem, ["aba", "abas", "aba", "ábamos", "abais", "aban"])
      : buildRegularTuple(stem, ["ía", "ías", "ía", "íamos", "íais", "ían"]);

  const regIndefinido: Tuple6 =
    ending === "ar"
      ? buildRegularTuple(stem, ["é", "aste", "ó", "amos", "asteis", "aron"])
      : buildRegularTuple(stem, ["í", "iste", "ió", "imos", "isteis", "ieron"]);

  const regFuturo: Tuple6 = buildRegularTuple(baseVerb, ["é", "ás", "á", "emos", "éis", "án"]);
  const regCondicional: Tuple6 = buildRegularTuple(baseVerb, ["ía", "ías", "ía", "íamos", "íais", "ían"]);

  const regSubjPres: Tuple6 =
    ending === "ar"
      ? buildRegularTuple(stem, ["e", "es", "e", "emos", "éis", "en"])
      : buildRegularTuple(stem, ["a", "as", "a", "amos", "áis", "an"]);

  const regSubjStem = ending === "ar" ? `${stem}a` : `${stem}ie`;
  const regSubjImpf: Tuple6 = [
    `${regSubjStem}ra / ${regSubjStem}se`,
    `${regSubjStem}ras / ${regSubjStem}ses`,
    `${regSubjStem}ra / ${regSubjStem}se`,
    `${ending === "ar" ? `${stem}áramos / ${stem}ásemos` : `${stem}iéramos / ${stem}iésemos`}`,
    `${regSubjStem}rais / ${regSubjStem}seis`,
    `${regSubjStem}ran / ${regSubjStem}sen`,
  ];

  // 2. Actual conjugated forms
  let presente: Tuple6;
  if (spec?.presente) {
    presente = applyPrefixToTuple(spec.presente, prefix, rootBase);
  } else if (stemChange) {
    const sStrong = changedStem("ie_ue");
    const yoStem = applyOrthographicBeforeAO(sStrong);
    if (ending === "ar") {
      presente = [`${yoStem}o`, `${sStrong}as`, `${sStrong}a`, `${stem}amos`, `${stem}áis`, `${sStrong}an`];
    } else if (ending === "er") {
      presente = [`${yoStem}o`, `${sStrong}es`, `${sStrong}e`, `${stem}emos`, `${stem}éis`, `${sStrong}en`];
    } else {
      presente = [`${yoStem}o`, `${sStrong}es`, `${sStrong}e`, `${stem}imos`, `${stem}ís`, `${sStrong}en`];
    }
  } else if (isUir) {
    presente = [`${stem}yo`, `${stem}yes`, `${stem}ye`, `${stem}imos`, `${stem}ís`, `${stem}yen`];
  } else {
    const yoStem = applyOrthographicBeforeAO(stem);
    if (ending === "ar") {
      presente = [`${yoStem}o`, `${stem}as`, `${stem}a`, `${stem}amos`, `${stem}áis`, `${stem}an`];
    } else if (ending === "er") {
      presente = [`${yoStem}o`, `${stem}es`, `${stem}e`, `${stem}emos`, `${stem}éis`, `${stem}en`];
    } else {
      presente = [`${yoStem}o`, `${stem}es`, `${stem}e`, `${stem}imos`, `${stem}ís`, `${stem}en`];
    }
  }

  // Handle "oler" -> huelo, hueles, huele, olemos, oléis, huelen
  if (baseVerb === "oler") {
    presente = ["huelo", "hueles", "huele", "olemos", "oléis", "huelen"];
  }

  const imperfecto: Tuple6 = spec?.imperfecto
    ? applyPrefixToTuple(spec.imperfecto, prefix, rootBase)
    : regImperfecto;

  let indefinido: Tuple6;
  if (spec?.indefinido) {
    indefinido = applyPrefixToTuple(spec.indefinido, prefix, rootBase);
  } else if (ending === "ar") {
    const yoStem = applyOrthographicBeforeE(stem);
    indefinido = [`${yoStem}é`, `${stem}aste`, `${stem}ó`, `${stem}amos`, `${stem}asteis`, `${stem}aron`];
  } else if (isUir) {
    indefinido = [`${stem}í`, `${stem}iste`, `${stem}yó`, `${stem}imos`, `${stem}isteis`, `${stem}yeron`];
  } else if (isEer) {
    indefinido = [`${stem}í`, `${stem}íste`, `${stem}yó`, `${stem}ímos`, `${stem}ísteis`, `${stem}yeron`];
  } else if (stemChange === "e_ie_i" || stemChange === "e_i") {
    const s3 = changedStem("i_u");
    indefinido = [`${stem}í`, `${stem}iste`, `${s3}ió`, `${stem}imos`, `${stem}isteis`, `${s3}ieron`];
  } else {
    indefinido = regIndefinido;
  }

  const futStem = spec?.futuroStem ? `${prefix}${spec.futuroStem}` : baseVerb;
  const futuro = buildRegularTuple(futStem, ["é", "ás", "á", "emos", "éis", "án"]);
  const condicional = buildRegularTuple(futStem, ["ía", "ías", "ía", "íamos", "íais", "ían"]);

  let subjPresente: Tuple6;
  if (spec?.subjPresente) {
    subjPresente = applyPrefixToTuple(spec.subjPresente, prefix, rootBase);
  } else if (ending === "ar") {
    const sStrong = stemChange ? applyOrthographicBeforeE(changedStem("ie_ue")) : applyOrthographicBeforeE(stem);
    const sWeak = applyOrthographicBeforeE(stem);
    subjPresente = [`${sStrong}e`, `${sStrong}es`, `${sStrong}e`, `${sWeak}emos`, `${sWeak}éis`, `${sStrong}en`];
  } else if (isUir) {
    subjPresente = [`${stem}ya`, `${stem}yas`, `${stem}ya`, `${stem}yamos`, `${stem}yáis`, `${stem}yan`];
  } else if (stemChange) {
    const sStrong = applyOrthographicBeforeAO(changedStem("ie_ue"));
    const sWeak =
      stemChange === "e_ie_i" || stemChange === "e_i"
        ? applyOrthographicBeforeAO(changedStem("i_u"))
        : applyOrthographicBeforeAO(stem);
    subjPresente = [`${sStrong}a`, `${sStrong}as`, `${sStrong}a`, `${sWeak}amos`, `${sWeak}áis`, `${sStrong}an`];
  } else {
    const sSub = applyOrthographicBeforeAO(stem);
    subjPresente = [`${sSub}a`, `${sSub}as`, `${sSub}a`, `${sSub}amos`, `${sSub}áis`, `${sSub}an`];
  }

  if (baseVerb === "oler") {
    subjPresente = ["huela", "huelas", "huela", "olamos", "oláis", "huelan"];
  }

  let subjImperfecto: Tuple6;
  if (spec?.subjImpfStem) {
    const sBase = `${prefix}${spec.subjImpfStem}`;
    const accentBase = sBase.endsWith("ie")
      ? `${sBase.slice(0, -2)}ié`
      : sBase.endsWith("e")
      ? `${sBase.slice(0, -1)}é`
      : sBase;
    subjImperfecto = [
      `${sBase}ra / ${sBase}se`,
      `${sBase}ras / ${sBase}ses`,
      `${sBase}ra / ${sBase}se`,
      `${accentBase}ramos / ${accentBase}semos`,
      `${sBase}rais / ${sBase}seis`,
      `${sBase}ran / ${sBase}sen`,
    ];
  } else {
    // Derive cleanly from 3rd-person plural preterite without "-ron"
    const p3 = indefinido[5];
    const impfBase = p3.slice(0, -3); // e.g., "habla", "comie", "durmie", "construye"
    const impfAccentBase = impfBase.endsWith("ie")
      ? `${impfBase.slice(0, -2)}ié`
      : impfBase.endsWith("ye")
      ? `${impfBase.slice(0, -1)}é`
      : impfBase.endsWith("a")
      ? `${impfBase.slice(0, -1)}á`
      : impfBase;
    subjImperfecto = [
      `${impfBase}ra / ${impfBase}se`,
      `${impfBase}ras / ${impfBase}ses`,
      `${impfBase}ra / ${impfBase}se`,
      `${impfAccentBase}ramos / ${impfAccentBase}semos`,
      `${impfBase}rais / ${impfBase}seis`,
      `${impfBase}ran / ${impfBase}sen`,
    ];
  }

  const impAfirmativo: Tuple6 = spec?.impAfirmativo
    ? applyPrefixToTuple(spec.impAfirmativo, prefix, rootBase)
    : [
        "—",
        presente[2],
        subjPresente[2],
        subjPresente[3],
        `${stem}${ending === "ar" ? "ad" : ending === "er" ? "ed" : "id"}`,
        subjPresente[5],
      ];

  const impNegativo: Tuple6 = [
    "—",
    `no ${subjPresente[1]}`,
    `no ${subjPresente[2]}`,
    `no ${subjPresente[3]}`,
    `no ${subjPresente[4]}`,
    `no ${subjPresente[5]}`,
  ];

  // Gerund & Participle
  let gerund = spec?.gerund ? `${prefix}${spec.gerund}` : "";
  if (!gerund) {
    if (isUir || isEer) gerund = `${stem}yendo`;
    else if (stemChange === "e_ie_i" || stemChange === "e_i") gerund = `${changedStem("i_u")}iendo`;
    else gerund = `${stem}${ending === "ar" ? "ando" : "iendo"}`;
  }

  const participle = spec?.participle
    ? `${prefix}${spec.participle}`
    : isEer
    ? `${stem}ído`
    : `${stem}${ending === "ar" ? "ado" : "ido"}`;

  // Compound helper
  const makeCompound = (aux: string[], mood: Exclude<ConjugationMood, "all">, id: Exclude<ConjugationTenseId, "all">, titleEs: string): ConjugatedTenseResult => ({
    id,
    mood,
    titleEs,
    forms: PRONOUN_LABELS.map((pronoun, idx) => {
      const refl = isPronominal ? `${REFL_PRONOUNS[idx]} ` : "";
      const auxForm = aux[idx];
      const text = auxForm.includes(" / ")
        ? auxForm
            .split(" / ")
            .map((a) => `${refl}${a.trim()} ${participle}`)
            .join(" / ")
        : `${refl}${auxForm} ${participle}`;
      return {
        pronoun,
        form: text,
        isIrregular: !!spec?.participle,
      };
    }),
  });

  const makeSimple = (
    tuple: Tuple6,
    regularBaseline: Tuple6 | null,
    mood: Exclude<ConjugationMood, "all">,
    id: Exclude<ConjugationTenseId, "all">,
    titleEs: string,
    modeType: "finite" | "imp_af" | "imp_neg" = "finite"
  ): ConjugatedTenseResult => ({
    id,
    mood,
    titleEs,
    forms: PRONOUN_LABELS.map((pronoun, idx) => {
      let displayForm = tuple[idx];
      if (isPronominal && displayForm !== "—") {
        if (modeType === "imp_af") {
          displayForm = attachEncliticPronoun(displayForm, REFL_PRONOUNS[idx], true);
        } else if (modeType === "imp_neg") {
          displayForm = `no ${REFL_PRONOUNS[idx]} ${displayForm.replace(/^no\s+/, "")}`;
        } else {
          displayForm = `${REFL_PRONOUNS[idx]} ${displayForm}`;
        }
      }
      const isIrregular = regularBaseline ? tuple[idx] !== regularBaseline[idx] : false;
      return {
        pronoun,
        form: displayForm,
        isIrregular,
      };
    }),
  });

  const regImpAf: Tuple6 = [
    "—",
    regPresente[2],
    regSubjPres[2],
    regSubjPres[3],
    `${stem}${ending === "ar" ? "ad" : ending === "er" ? "ed" : "id"}`,
    regSubjPres[5],
  ];
  const regImpNeg: Tuple6 = [
    "—",
    `no ${regSubjPres[1]}`,
    `no ${regSubjPres[2]}`,
    `no ${regSubjPres[3]}`,
    `no ${regSubjPres[4]}`,
    `no ${regSubjPres[5]}`,
  ];

  const tenses: ConjugatedTenseResult[] = [
    makeSimple(presente, regPresente, "indicativo", "ind_presente", "Presente"),
    makeCompound(HABER_PRESENTE, "indicativo", "ind_perfecto", "Pretérito perfecto compuesto"),
    makeSimple(imperfecto, regImperfecto, "indicativo", "ind_imperfecto", "Pretérito imperfecto"),
    makeCompound(HABER_IMPERFECTO, "indicativo", "ind_pluscuamperfecto", "Pretérito pluscuamperfecto"),
    makeSimple(indefinido, regIndefinido, "indicativo", "ind_indefinido", "Pretérito indefinido"),
    makeSimple(futuro, regFuturo, "indicativo", "ind_futuro", "Futuro simple"),
    makeCompound(HABER_FUTURO, "indicativo", "ind_futuro_compuesto", "Futuro compuesto"),
    makeSimple(condicional, regCondicional, "indicativo", "ind_condicional", "Condicional simple"),
    makeCompound(HABER_CONDICIONAL, "indicativo", "ind_condicional_compuesto", "Condicional compuesto"),
    makeSimple(subjPresente, regSubjPres, "subjuntivo", "subj_presente", "Presente de subjuntivo"),
    makeCompound(HABER_SUBJ_PRES, "subjuntivo", "subj_perfecto", "Pretérito perfecto de subjuntivo"),
    makeSimple(subjImperfecto, regSubjImpf, "subjuntivo", "subj_imperfecto", "Pretérito imperfecto de subjuntivo"),
    makeCompound(HABER_SUBJ_IMPF, "subjuntivo", "subj_pluscuamperfecto", "Pretérito pluscuamperfecto de subjuntivo"),
    makeSimple(impAfirmativo, regImpAf, "imperativo", "imp_afirmativo", "Imperativo afirmativo", "imp_af"),
    makeSimple(impNegativo, regImpNeg, "imperativo", "imp_negativo", "Imperativo negativo", "imp_neg"),
  ];

  const isIrregularVerb =
    !!spec || !!stemChange || isUir || isCerCirAfterVowel || isEer || baseVerb.endsWith("car") || baseVerb.endsWith("gar") || baseVerb.endsWith("zar") || baseVerb.endsWith("ger") || baseVerb.endsWith("gir") || baseVerb.endsWith("guir");

  let patternLabelEs =
    ending === "ar"
      ? "1ª conjugación (-ar) · Regular"
      : ending === "er"
      ? "2ª conjugación (-er) · Regular"
      : "3ª conjugación (-ir) · Regular";

  if (spec?.label) {
    patternLabelEs = spec.label;
  } else if (stemChange === "e_ie" || stemChange === "e_ie_i") {
    patternLabelEs = "Cambio vocálico (e > ie)";
  } else if (stemChange === "o_ue") {
    patternLabelEs = "Cambio vocálico (o > ue)";
  } else if (stemChange === "e_i") {
    patternLabelEs = "Cambio vocálico (e > i)";
  } else if (isUir) {
    patternLabelEs = "Irregular (-uir: añade -y-)";
  } else if (isCerCirAfterVowel) {
    patternLabelEs = "Irregular (-cer/-cir: añade -z-)";
  } else if (isIrregularVerb) {
    patternLabelEs = "Cambio ortográfico";
  }

  if (isPronominal) {
    patternLabelEs = `${patternLabelEs} · Pronominal`;
  }

  const displayGerund = isPronominal ? attachEncliticPronoun(gerund, "se", true) : gerund;

  return {
    infinitive: clean,
    baseVerb,
    isPronominal,
    ending,
    patternLabelEs,
    isIrregularVerb,
    gerund: displayGerund,
    participle,
    tenses,
  };
}
