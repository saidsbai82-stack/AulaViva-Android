import { buildUnitLesson, type RawUnitSpec } from "./builder";
import type { GrammarLesson } from "../../types";

const SPECS_123_126: RawUnitSpec[] = [
  {
    unit: 123,
    level: "A2",
    title: "médico, árbol, inglés",
    topic: "Reglas de acentuación (1)",
    durationMin: 14,
    arExplain:
      "قواعد النبر والشدّة (Tilde): 1) الكلمات المنتهية بحرف ساكن (عدا n و s) تقع شدّتها في المقطع الأخير (español, reloj). 2) المنتهية بحرف علّة أو n أو s تقع شدّتها في المقطع قبل الأخير (casa, examen, comes). 3) الكلمات التي تخالف القاعدتين تأخذ نبرة مكتوبة (café, árbol, médico). 4) كلمات المقطع الواحد لا تأخذ نبرة إلا للتمييز (tilde diacrítica): él/el, sí/si, mí/mi, tú/tu, dé/de, sé/se, té/te.",
    esExplain:
      "Reglas generales de acentuación: 1) Palabras acabadas en consonante distinta de n o s: acento en la última sílaba (hotel, reloj). 2) Acabadas en vocal, n o s: acento en la penúltima sílaba (casa, joven). 3) Si no siguen estas reglas llevan tilde (inglés, árbol, médico). Los monosílabos no llevan tilde salvo tilde diacrítica (él/el, sí/si, mí/mi, tú/tu, dé/de, sé/se, té/te) e interrogativos (qué, dónde).",
    enExplain:
      "General Spanish stress rules: words ending in a consonant (except n/s) stress the last syllable; words ending in a vowel, n, or s stress the second-to-last syllable. Exceptions take a written accent (tilde). One-syllable words take no accent except diacritic pairs (él/el, sí/si, mí/mi, tú/tu, dé/de, sé/se, té/te) and question words.",
    frExplain:
      "Règles d'accentuation : mots terminés par consonne (sauf n/s) -> dernière syllabe ; par voyelle, n ou s -> avant-dernière syllabe. Les exceptions prennent un accent écrit (tilde). Les monosyllabes utilisent l'accent diacritique pour distinguer le sens (él/el, sí/si, mí/mi, tú/tu, dé/de, sé/se, té/te).",
    table: {
      headers: ["Con tilde (diacrítica)", "Sin tilde", "Ejemplo"],
      rows: [
        ["él (pronombre)", "el (artículo)", "Él es alemán. / El coche."],
        ["sí (afirmación)", "si (condicional)", "Sí, quiero. / Si quieres..."],
        ["mí (pronombre)", "mi (posesivo)", "¿Es para mí? / Es mi padre."],
        ["tú (pronombre)", "tu (posesivo)", "Y tú, ¿dónde vives? / Tu profesor."],
        ["dé (verbo dar)", "de (preposición)", "Dile que te dé las llaves."],
        ["sé (verbo saber)", "se (pronombre)", "Sé hablar español. / Se levanta."],
        ["té (nombre)", "te (pronombre)", "No me gusta el té. / ¿Te gusta?"],
      ],
    },
    examples: [
      ["El hermano de Ángel es médico.", "شقيق أنخيل طبيب.", "Ángel y médico llevan tilde; hermano sigue la regla general.", "Ángel's brother is a doctor.", "Le frère d'Ángel est médecin."],
      ["Sí, sé dónde vive él, pero no me gusta el té.", "نعم، أعرف أين يسكن هو، لكنني لا أحب الشاي.", "Uso de tilde diacrítica e interrogativo indirecto.", "Yes, I know where he lives, but I don't like tea.", "Oui, je sais où il habite, mais je n'aime pas le thé."],
    ],
    mcq: {
      sentence: "No ___ dónde está ___ libro de español.",
      options: ["se / tu", "sé / tú", "sé / tu", "se / tú"],
      answer: "sé / tu",
      arWhy: "sé (فعل saber) يأخذ نبرة، و tu (صفة ملكية) بدون نبرة.",
      esWhy: "sé (verbo saber) lleva tilde; tu (posesivo) no lleva.",
    },
    fill: {
      sentence: "Esta carta es para ___ (mí / mi).",
      answer: "mí",
      arWhy: "الضمير الشخصي بعد حرف الجر يأخذ نبرة: mí.",
      esWhy: "Pronombre personal tras preposición -> mí.",
    },
    order: {
      words: ["gusta", "No", "té", "el", "me", "verde"],
      answer: "No me gusta el té verde",
      arWhy: "كلمة té (شاي) تأخذ نبرة للتمييز عن الضمير te.",
      esWhy: "Orden correcto con tilde diacrítica en té.",
    },
  },
  {
    unit: 124,
    level: "B1",
    title: "adiós, león, continúa",
    topic: "Reglas de acentuación (2)",
    durationMin: 14,
    arExplain:
      "نبر المجموعات الصوتية: 1) الإدغام (diptongo): اجتماع i/u مع a/e/o في مقطع واحد (can-ción, ai-re) أو i+u (ciu-dad, cuí-da-los)، ويتبع القواعد العامة؛ والنهايات -ay, -ey, -oy, -uy لا تأخذ نبرة أبداً (estoy, Uruguay). 2) التفريق الصوتي (hiato): اجتماع حرفين قويين a, e, o يشكّل مقطعين (le-ón, o-a-sis)، أو اجتماع i/u منبورة مع a/e/o فتُكتب النبرة دائماً على i/u مهما كانت القاعدة العامة (dí-a, ra-íz, con-ti-nú-o, re-ír).",
    esExplain:
      "Acentuación de grupos de vocales: 1) Diptongos (i/u + a/e/o o i+u) forman una sola sílaba y siguen las reglas generales (canción, huésped, cuídate). Las terminaciones -ay, -ey, -oy, -uy nunca llevan tilde (estoy, Paraguay). 2) Hiatos: a/e/o entre sí forman dos sílabas y siguen las reglas generales (león, héroe). Si el acento recae en i/u junto a a/e/o, siempre lleva tilde sobre i/u (día, oído, raíz, continúa, prohíbo).",
    enExplain:
      "Accenting vowel groups: diphthongs (i/u with a/e/o or i+u) form one syllable and follow standard stress rules (-ay/-ey/-oy/-uy never take an accent). Hiatuses split into two syllables: two strong vowels (a/e/o) follow standard rules, while stressed weak vowels (í/ú) next to a/e/o ALWAYS take an accent (día, raíz, continúa).",
    frExplain:
      "Accentuation des groupes vocaliques : les diphtongues forment une seule syllabe et suivent les règles générales. En hiatus, deux voyelles fortes (a/e/o) suivent les règles générales ; si l'accent tombe sur i ou u à côté de a/e/o, on met toujours l'accent sur í/ú (día, raíz, continúa).",
    table: {
      headers: ["Tipo de grupo", "Regla", "Ejemplos"],
      rows: [
        ["Diptongo (i/u + a/e/o)", "1 sílaba · regla general", "ca-mión, hués-ped, lim-piáis"],
        ["Final -ay / -ey / -oy / -uy", "Nunca llevan tilde", "estoy, rey, Paraguay, Uruguay"],
        ["Diptongo (i + u / u + i)", "Tilde en la 2.ª vocal si hace falta", "ciu-dad, rui-do, cuí-da-te"],
        ["Hiato (a, e, o)", "2 sílabas · regla general", "le-ón, o-a-sis, hé-ro-e, a-ho-ra"],
        ["Hiato (í/ú + a/e/o)", "SIEMPRE tilde en í o ú", "dí-a, o-í-do, ra-íz, con-ti-nú-o"],
      ],
    },
    examples: [
      ["Raúl continúa leyendo en el baúl de su tía.", "يواصل راؤول القراءة في صندوق خالته.", "Hiato con í/ú tónica lleva tilde siempre.", "Raúl keeps reading in his aunt's trunk.", "Raúl continue de lire dans la malle de sa tante."],
      ["Mañana saldremos hacia Paraguay desde el aeropuerto.", "غداً سننطلق نحو باراغواي من المطار.", "Paraguay acaba en -ay (sin tilde); aeropuerto forma hiato a-e.", "Tomorrow we leave for Paraguay from the airport.", "Demain nous partirons vers le Paraguay depuis l'aéroport."],
    ],
    mcq: {
      sentence: "Escoge la palabra escrita correctamente con tilde de hiato:",
      options: ["continua (verbo)", "oído", "Paraguáy", "ruído"],
      answer: "oído",
      arWhy: "في كلمة o-í-do تقع الشدّة على حرف i بجانب حرف قوي لذا تلزم النبرة دائماً.",
      esWhy: "En 'o-í-do' la vocal cerrada tónica junto a vocal abierta siempre lleva tilde.",
    },
    fill: {
      sentence: "Mi ___ (tia) vive en un país lejano.",
      answer: "tía",
      arWhy: "كلمة tí-a تحتوي على hiato (í + a) لذا نكتب النبرة على الياء.",
      esWhy: "Hiato í + a -> tía.",
    },
    order: {
      words: ["país", "Raúl", "a", "viaja", "ese", "en", "avión"],
      answer: "Raúl viaja a ese país en avión",
      arWhy: "جملة تجمع أمثلة الإدغام (avión) والتفريق الصوتي (Raúl, país).",
      esWhy: "Oración con hiatos (Raúl, país) y diptongo (avión).",
    },
  },
  {
    unit: 125,
    level: "A2",
    title: "Arturo Sánchez",
    topic: "Uso de mayúsculas",
    durationMin: 12,
    arExplain:
      "استخدام الحروف الكبيرة (Mayúsculas): تُكتب بحرف كبير بداية الجملة وبعد النقطة وبعد النقطتين في الرسائل، وأسماء الأشخاص والأماكن والمؤسسات (مع أداة التعريف إذا كانت جزءاً من الاسم مثل La Paz, El Escorial)، والكلمة الأولى فقط من عناوين الكتب والأفلام (Cien años de soledad)، والأحداث التاريخية والاختصارات (ONU, ONG). وتُكتب بحرف صغير: أيام الأسبوع والأشهر، والجنسيات، والألقاب إذا تبعها اسم شخص (el rey Juan Carlos, la señora Allende). ولا ننسى كتابة النبرة فوق الحروف الكبيرة أيضاً (Ángel).",
    esExplain:
      "Se escriben con mayúscula inicial: comienzo de texto y tras punto; tras los dos puntos en cartas; nombres propios de personas, lugares e instituciones (incluido el artículo si forma parte del nombre: La Paz); primera palabra de títulos de libros/películas (Cien años de soledad); hechos históricos y siglas (ONU, RAE). En minúscula: días, meses, gentilicios y títulos acompañados del nombre (la reina Isabel II). En ch y ll solo va en mayúscula la primera letra (Chile, Llopis). Las mayúsculas llevan tilde.",
    enExplain:
      "Capitalize the start of sentences, salutations, proper names (including articles that belong to place names like La Paz), only the first word of book/film titles, historical events, and acronyms (ONU). Keep days of the week, months, nationalities, and titles followed by a personal name lowercase (el rey Juan Carlos). Capital letters still keep accent marks (Ángel).",
    frExplain:
      "Majuscule en début de phrase, dans les formules de lettres, noms propres (avec article s'il fait partie du nom : La Paz), premier mot des titres d'œuvres, événements historiques et sigles. Minuscule pour les jours, mois, nationalités et titres suivis du nom. Les majuscules gardent l'accent écrit.",
    table: {
      headers: ["Mayúscula", "Minúscula", "Ejemplo"],
      rows: [
        ["Inicio de oración / tras punto", "Días y meses", "El martes estuve con Ángel."],
        ["Nombres propios y siglas", "Gentilicios / idiomas", "La reina Sofía es griega. / ONU"],
        ["1.ª palabra de títulos", "Resto del título", "Cien años de soledad / La maja desnuda"],
        ["Ch / Ll inicial", "Solo la 1.ª letra", "Chile, Ernesto Llamas (no CHile)"],
        ["Títulos sin nombre (el Rey)", "Títulos con nombre", "el rey Juan Carlos / la señora Allende"],
      ],
    },
    examples: [
      ["El martes estuve en el Museo de América con el señor Arroyo.", "يوم الثلاثاء كنت في متحف أمريكا مع السيد أرويو.", "martes y señor en minúscula; Museo de América y Arroyo en mayúscula.", "On Tuesday I went to the Museum of America with Mr. Arroyo.", "Mardi je suis allé au Musée d'Amérique avec monsieur Arroyo."],
      ["La reina Sofía es griega y leyó Cien años de soledad en enero.", "الملكة صوفيا يونانية وقد قرأت مئة عام من العزلة في يناير.", "Títulos con nombre, gentilicios y meses van en minúscula.", "Queen Sofía is Greek and read One Hundred Years of Solitude in January.", "La reine Sofía est grecque et a lu Cent ans de solitude en janvier."],
    ],
    mcq: {
      sentence: "Elige la frase escrita correctamente según las normas de mayúsculas:",
      options: [
        "El Martes leí El Siglo De Las Luces.",
        "El martes leí El siglo de las luces.",
        "el martes leí El siglo de las luces.",
        "El martes leí el Siglo de las Luces.",
      ],
      answer: "El martes leí El siglo de las luces.",
      arWhy: "يوم الثلاثاء martes بحرف صغير، وعنوان الكتاب يأخذ حرفاً كبيراً في الكلمة الأولى فقط.",
      esWhy: "Días en minúscula; en títulos solo lleva mayúscula la primera palabra.",
    },
    fill: {
      sentence: "Don Julio ___ (LLopis / Llopis) vivió muchos años en La Paz.",
      answer: "Llopis",
      arWhy: "في الكلمات التي تبدأ بـ ll أو ch يكتب الحرف الأول فقط كبيراً: Llopis.",
      esWhy: "En ch o ll solo va en mayúscula la primera letra: Llopis.",
    },
    order: {
      words: ["nació", "en", "enero", "en", "Ángel", "Chile"],
      answer: "Ángel nació en enero en Chile",
      arWhy: "كتابة النبرة فوق الحرف الكبير Ángel وترك الشهر enero بحرف صغير.",
      esWhy: "Mayúscula acentuada en Ángel, enero en minúscula y Chile con solo la C mayúscula.",
    },
  },
  {
    unit: 126,
    level: "B1",
    title: "Conjugación verbal con vos",
    topic: "El voseo en presente e imperativo",
    durationMin: 10,
    arExplain:
      "يُستخدم الضمير vos بدلاً من tú في مناطق واسعة من أمريكا اللاتينية (مثل الأرجنتين وباراغواي وأوروغواي وأجزاء من أمريكا الوسطى). والجمع له دائماً هو ustedes (وليس vosotros). في المضارع الإخباري تتحوّل النهايات إلى -ás / -és / -ís بنبرة على المقطع الأخير ودون تغيير الجذر (vos trabajás, comés, vivís, podés, tenés؛ والشاذ تقريباً هو ser -> vos sos). وفي صيغة الأمر المثبت نحذف حرف d من صيغة vosotros ونضع نبرة على المقطع الأخير (trabajá, comé, viví, tené, decí, vení، ولفعل ir يُستبدل بـ andá).",
    esExplain:
      "En zonas de América Latina como Argentina, Paraguay y Uruguay se usa vos en lugar de tú (y su plural es ustedes). En presente de indicativo el acento pasa a la última sílaba y no diptonga la raíz: trabajás, comés, vivís, cerrás, querés, sentís, pedís, podés, tenés (de ser -> vos sos). En imperativo afirmativo: trabajá, comé, viví, cerrá, hacé, poné, tené, decí, vení (para 'ir' suele usarse andá). Con pronombres: levantate, atrevete, subite.",
    enExplain:
      "In regions like Argentina, Paraguay, and Uruguay, vos replaces tú (and ustedes is always used for the plural). In present indicative, stress shifts to the final syllable with no stem vowel change: trabajás, comés, vivís, querés, tenés, podés (ser -> sos). Positive imperatives drop the final -d of vosotros forms and stress the last syllable: trabajá, comé, viví, tené, vení (ir -> andá).",
    frExplain:
      "Dans des pays comme l'Argentine, l'Uruguay et le Paraguay, vos remplace tú (pluriel : ustedes). Au présent, l'accent passe sur la dernière syllabe sans diphtongue : trabajás, comés, vivís, querés, tenés (ser -> sos). À l'impératif affirmatif : trabajá, comé, viví, tené, vení (ir -> andá).",
    table: {
      headers: ["Verbo", "Presente (tú → vos)", "Imperativo (tú → vos)"],
      rows: [
        ["trabajar / comer / vivir", "trabajás / comés / vivís", "trabajá / comé / viví"],
        ["cerrar / querer / sentir", "cerrás / querés / sentís", "cerrá / queré / sentí"],
        ["poder / dormir / pedir", "podés / dormís / pedís", "podé / dormí / pedí"],
        ["tener / hacer / poner", "tenés / hacés / ponés", "tené / hacé / poné"],
        ["decir / venir / salir", "decís / venís / salís", "decí / vení / salí"],
        ["ser / ir", "sos / vas", "sé / andá (en lugar de ve)"],
        ["levantarse / atreverse / subirse", "te levantás / te atrevés / te subís", "levantate / atrevete / subite"],
      ],
    },
    examples: [
      ["¿Vos querés un café? Pasá y sentate tranquilo.", "هل تريد قهوة؟ تفضّل واجلس مطمئناً.", "Uso rioplatense de voseo en presente e imperativo.", "Do you want a coffee? Come in and sit down comfortably.", "Tu veux un café ? Entre et assieds-toi tranquillement."],
      ["Vos sos muy amable; decime a qué hora venís.", "أنت لطيف جداً؛ قل لي في أي ساعة تأتي.", "Verbo ser (sos), decir (decime) y venir (venís).", "You are very kind; tell me what time you are coming.", "Tu es très gentil ; dis-moi à quelle heure tu viens."],
    ],
    mcq: {
      sentence: "¿Cómo se conjuga 'tener' en presente con vos?",
      options: ["tienes", "tenés", "tenís", "tienés"],
      answer: "tenés",
      arWhy: "مع vos لا يتغير جذر الفعل وتنتقل الشدّة للنهاية: tenés.",
      esWhy: "Con vos no diptonga la raíz y lleva tilde final: tenés.",
    },
    fill: {
      sentence: "Che, vos ___ (ser) de Buenos Aires, ¿no?",
      answer: "sos",
      arWhy: "صيغة الفعل ser مع الضمير vos هي sos.",
      esWhy: "El presente de 'ser' con vos es 'sos'.",
    },
    order: {
      words: ["decime", "Ven", "la", "o", "vení", "y", "verdad"],
      answer: "vení y decime la verdad",
      arWhy: "صيغتا الأمر مع vos هما vení و decime.",
      esWhy: "Imperativo voseante: vení y decime.",
    },
  },
];

export const UNITS_123_126: GrammarLesson[] = SPECS_123_126.map(buildUnitLesson);
