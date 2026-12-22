import type { CefrLevel, LocalizedText } from "../types";

export type PlacementLevel = "A1" | "A2" | "B1" | "B2";

export interface PlacementQuestion {
  id: number;
  level: PlacementLevel;
  skill: "grammar" | "vocabulary" | "reading" | "listening";
  audioId?: string;
  prompt: string;
  options: string[];
  correctIdx: number;
}

export interface PlacementAudioClip {
  id: string;
  level: PlacementLevel;
  title: string;
  audioUrl: string;
  durationLabel: string;
  fallbackText: string;
}

export interface PlacementStage {
  level: PlacementLevel;
  title: LocalizedText;
  rangeLabel: string;
  audioClip: PlacementAudioClip;
}

export const PLACEMENT_STAGES: PlacementStage[] = [
  {
    level: "A1",
    title: {
      ar: "المرحلة 1 · A1 (الأساسيات)",
      es: "Bloque 1 · A1 (Inicial)",
      en: "Stage 1 · A1 (Beginner)",
      fr: "Étape 1 · A1 (Débutant)",
    },
    rangeLabel: "1–10",
    audioClip: {
      id: "audio-a1",
      level: "A1",
      title: "Llamada a Supermercados Carambo",
      audioUrl: "/assets/aistudio/audio_1_A1_a1998783.mp3",
      durationLabel: "0:30",
      fallbackText:
        "Buenas tardes, Supermercados Carambo, dígame. ¿Su nombre, por favor? ¿Y su dirección? ¿A qué hora le han llevado el pedido? ¿El resto del pedido está completo? Pues no se preocupe, hoy mismo recibirá los productos que le faltan.",
    },
  },
  {
    level: "A2",
    title: {
      ar: "المرحلة 2 · A2 (الأساسي)",
      es: "Bloque 2 · A2 (Básico)",
      en: "Stage 2 · A2 (Elementary)",
      fr: "Étape 2 · A2 (Élémentaire)",
    },
    rangeLabel: "11–20",
    audioClip: {
      id: "audio-a2",
      level: "A2",
      title: "La costumbre del queso en París",
      audioUrl: "/assets/aistudio/audio_1_A2_bd4377dd.mp3",
      durationLabel: "0:42",
      fallbackText:
        "En Francia comen el queso después del postre. En mi casa en Argentina se sirve antes de comer, como una picada. Cuando fuimos a París a negociar, habíamos estado todo el día sin comer nada y teníamos muchísima hambre. Nos traen el champán para beber. Nos comimos el queso y recuerdo la desesperación del chef.",
    },
  },
  {
    level: "B1",
    title: {
      ar: "المرحلة 3 · B1 (المتوسط)",
      es: "Bloque 3 · B1 (Intermedio)",
      en: "Stage 3 · B1 (Intermediate)",
      fr: "Étape 3 · B1 (Intermédiaire)",
    },
    rangeLabel: "21–30",
    audioClip: {
      id: "audio-b1",
      level: "B1",
      title: "Llamada desde Andalucía",
      audioUrl: "/assets/aistudio/audio_2_B1_8926636c.mp3",
      durationLabel: "1:22",
      fallbackText:
        "Diana llama a su madre desde Sevilla. El jueves durmieron en Córdoba; como llegaron bastante tarde de Madrid, cenaron pronto para poder madrugar al día siguiente. El viernes visitaron la judería y la Mezquita. El sábado fueron a Granada y vieron la Alhambra, que a Miguel le pareció lo más bonito del viaje hasta ahora.",
    },
  },
  {
    level: "B2",
    title: {
      ar: "المرحلة 4 · B2 (فوق المتوسط)",
      es: "Bloque 4 · B2 (Avanzado)",
      en: "Stage 4 · B2 (Upper Intermediate)",
      fr: "Étape 4 · B2 (Intermédiaire avancé)",
    },
    rangeLabel: "31–40",
    audioClip: {
      id: "audio-b2",
      level: "B2",
      title: "Un encargo urgente para la revista",
      audioUrl: "/assets/aistudio/B2_audio_1_919ea5b1.mp3",
      durationLabel: "1:41",
      fallbackText:
        "Una editora llama a Fernando porque hace un mes encargó un artículo a un redactor, pero este asegura habérselo entregado semanas atrás y haber borrado el archivo. A ella lo que más le preocupa es entregar la revista en la imprenta la semana próxima sobre un tema que demandan los lectores.",
    },
  },
];

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  // ==================== A1 (1–10: del más fácil) ====================
  {
    id: 1,
    level: "A1",
    skill: "grammar",
    prompt: "1. ¡Hola! Me ___ Lucía y ___ de Madrid.",
    options: ["llamo / soy", "llamas / estoy", "llama / tengo", "llamo / estoy"],
    correctIdx: 0,
  },
  {
    id: 2,
    level: "A1",
    skill: "grammar",
    prompt: "2. ¿Cuántos años ___ tu hermano menor?",
    options: ["es", "está", "tiene", "hay"],
    correctIdx: 2,
  },
  {
    id: 3,
    level: "A1",
    skill: "vocabulary",
    prompt: "3. En mi mochila llevo dos ___ y un diccionario.",
    options: ["cuaderno", "cuadernos", "cuadernas", "cuadernoes"],
    correctIdx: 1,
  },
  {
    id: 4,
    level: "A1",
    skill: "grammar",
    prompt: "4. A nosotros ___ mucho viajar en tren los domingos.",
    options: ["nos gusta", "me gustan", "nos gustan", "les gusta"],
    correctIdx: 0,
  },
  {
    id: 5,
    level: "A1",
    skill: "vocabulary",
    prompt: "5. El médico trabaja en el ___ y el camarero en el restaurante.",
    options: ["mercado", "hospital", "cine", "banco"],
    correctIdx: 1,
  },
  {
    id: 6,
    level: "A1",
    skill: "grammar",
    prompt: "6. La farmacia ___ enfrente de la estación de metro.",
    options: ["es", "hay", "está", "tiene"],
    correctIdx: 2,
  },
  {
    id: 7,
    level: "A1",
    skill: "reading",
    prompt:
      "7. Lee el cartel: «Museo abierto de martes a domingo, de 10:00 a 19:00. Lunes cerrado». ¿Cuándo NO se puede visitar?",
    options: ["El martes por la tarde", "El domingo a mediodía", "El lunes", "El sábado por la mañana"],
    correctIdx: 2,
  },
  {
    id: 8,
    level: "A1",
    skill: "listening",
    audioId: "audio-a1",
    prompt: "8. [Audio A1] ¿En qué momento del día tiene lugar la llamada al supermercado?",
    options: ["Por la mañana", "Por la tarde", "Por la noche", "A medianoche"],
    correctIdx: 1,
  },
  {
    id: 9,
    level: "A1",
    skill: "listening",
    audioId: "audio-a1",
    prompt: "9. [Audio A1] ¿Qué datos personales pide la empleada al principio?",
    options: [
      "El nombre y la dirección",
      "La edad y el DNI",
      "El teléfono y el correo",
      "El número de tarjeta",
    ],
    correctIdx: 0,
  },
  {
    id: 10,
    level: "A1",
    skill: "listening",
    audioId: "audio-a1",
    prompt: "10. [Audio A1] ¿Cuándo recibirá el cliente los productos que le faltan?",
    options: ["Mañana por la mañana", "La próxima semana", "Hoy mismo", "El próximo mes"],
    correctIdx: 2,
  },

  // ==================== A2 (11–20) ====================
  {
    id: 11,
    level: "A2",
    skill: "grammar",
    prompt: "11. Ayer nosotros ___ al museo de arte contemporáneo.",
    options: ["vamos", "fuimos", "hemos ido", "íbamos"],
    correctIdx: 1,
  },
  {
    id: 12,
    level: "A2",
    skill: "grammar",
    prompt: "12. Esta semana todavía no ___ con mi profesora de español.",
    options: ["hablé", "hablaba", "he hablado", "hablaré"],
    correctIdx: 2,
  },
  {
    id: 13,
    level: "A2",
    skill: "grammar",
    prompt: "13. ¿Has visto mis llaves? No ___ encuentro por ningún sitio.",
    options: ["los", "les", "las", "lo"],
    correctIdx: 2,
  },
  {
    id: 14,
    level: "A2",
    skill: "grammar",
    prompt: "14. Cuando era niño, siempre ___ en bicicleta por el parque.",
    options: ["monté", "montaba", "he montado", "monto"],
    correctIdx: 1,
  },
  {
    id: 15,
    level: "A2",
    skill: "grammar",
    prompt: "15. Este apartamento es mucho ___ luminoso ___ el anterior.",
    options: ["tan / que", "más / que", "más / como", "mejor / de"],
    correctIdx: 1,
  },
  {
    id: 16,
    level: "A2",
    skill: "vocabulary",
    prompt: "16. Necesito ir a la ___ para comprar sellos y enviar una carta urgente.",
    options: ["ferretería", "oficina de correos", "peluquería", "zapatería"],
    correctIdx: 1,
  },
  {
    id: 17,
    level: "A2",
    skill: "reading",
    prompt:
      "17. Nota de piso: «Carlos, he salido a hacer la compra; la cena está en el horno y vuelvo a las nueve». ¿Qué debe hacer Carlos?",
    options: [
      "Ir al supermercado antes de las nueve",
      "Calentar o comer la cena que dejó su compañero",
      "Esperar en la puerta del restaurante",
      "Preparar la cena desde cero",
    ],
    correctIdx: 1,
  },
  {
    id: 18,
    level: "A2",
    skill: "listening",
    audioId: "audio-a2",
    prompt: "18. [Audio A2] ¿Cuándo se come el queso en Francia según la narradora?",
    options: [
      "Antes del primer plato",
      "Durante el desayuno",
      "Después del postre",
      "Solo como aperitivo",
    ],
    correctIdx: 2,
  },
  {
    id: 19,
    level: "A2",
    skill: "listening",
    audioId: "audio-a2",
    prompt: "19. [Audio A2] ¿Por qué habían viajado a París la narradora y sus compañeros?",
    options: [
      "De vacaciones en familia",
      "A negociar",
      "A estudiar cocina",
      "A visitar a unos amigos",
    ],
    correctIdx: 1,
  },
  {
    id: 20,
    level: "A2",
    skill: "listening",
    audioId: "audio-a2",
    prompt: "20. [Audio A2] ¿Cómo reaccionó el chef cuando vio que se habían comido el queso?",
    options: [
      "Se rió con ellos",
      "Se mostró desesperado",
      "Les trajo más queso enseguida",
      "No se dio cuenta",
    ],
    correctIdx: 1,
  },

  // ==================== B1 (21–30) ====================
  {
    id: 21,
    level: "B1",
    skill: "grammar",
    prompt: "21. Espero que mañana ___ buen tiempo para poder hacer la excursión.",
    options: ["hace", "hará", "haga", "hacía"],
    correctIdx: 2,
  },
  {
    id: 22,
    level: "B1",
    skill: "grammar",
    prompt: "22. Mientras yo ___ la cena, sonó el timbre de la puerta.",
    options: ["preparé", "preparaba", "he preparado", "preparo"],
    correctIdx: 1,
  },
  {
    id: 23,
    level: "B1",
    skill: "grammar",
    prompt: "23. Te dejo mis apuntes ___ puedas repasar todos los temas antes del examen.",
    options: ["para que", "porque", "por eso", "para"],
    correctIdx: 0,
  },
  {
    id: 24,
    level: "B1",
    skill: "grammar",
    prompt: "24. No creo que esa novela ___ tan aburrida como dicen algunos críticos.",
    options: ["es", "sea", "será", "fue"],
    correctIdx: 1,
  },
  {
    id: 25,
    level: "B1",
    skill: "grammar",
    prompt: "25. La ciudad ___ nací tiene un casco antiguo muy bien conservado.",
    options: ["que", "donde", "quien", "cuyo"],
    correctIdx: 1,
  },
  {
    id: 26,
    level: "B1",
    skill: "vocabulary",
    prompt: "26. Estudia mucho cada tarde; ___, suele sacar notas excelentes.",
    options: ["sin embargo", "por lo tanto", "a pesar de", "aunque"],
    correctIdx: 1,
  },
  {
    id: 27,
    level: "B1",
    skill: "reading",
    prompt:
      "27. «Desde que implantaron el carril bici, muchos vecinos han dejado el coche en el garaje, aunque algunos comerciantes temen perder clientes». ¿Qué refleja la frase?",
    options: [
      "Todos los ciudadanos rechazan el carril bici",
      "Hay un cambio positivo en movilidad, pero también cierta preocupación",
      "Los comerciantes ya han cerrado sus tiendas",
      "El tráfico de coches ha aumentado",
    ],
    correctIdx: 1,
  },
  {
    id: 28,
    level: "B1",
    skill: "listening",
    audioId: "audio-b1",
    prompt: "28. [Audio B1] ¿Desde qué ciudad llama Diana a su madre?",
    options: ["Madrid", "Córdoba", "Granada", "Sevilla"],
    correctIdx: 3,
  },
  {
    id: 29,
    level: "B1",
    skill: "listening",
    audioId: "audio-b1",
    prompt: "29. [Audio B1] ¿Por qué se acostaron pronto el jueves en Córdoba?",
    options: [
      "Porque el restaurante cerró temprano",
      "Para poder madrugar al día siguiente",
      "Porque estaban enfermos",
      "Porque no había luz en el hotel",
    ],
    correctIdx: 1,
  },
  {
    id: 30,
    level: "B1",
    skill: "listening",
    audioId: "audio-b1",
    prompt: "30. [Audio B1] ¿Qué ha sido lo más bonito del viaje hasta ahora según Miguel?",
    options: [
      "La Mezquita de Córdoba",
      "El barrio de Santa Cruz",
      "La Alhambra de Granada",
      "La catedral de Sevilla",
    ],
    correctIdx: 2,
  },

  // ==================== B2 (31–40: hasta el más difícil) ====================
  {
    id: 31,
    level: "B2",
    skill: "grammar",
    prompt: "31. Si ___ más tiempo libre este trimestre, me apuntaría al taller de teatro.",
    options: ["tengo", "tuviera", "tendré", "haya tenido"],
    correctIdx: 1,
  },
  {
    id: 32,
    level: "B2",
    skill: "grammar",
    prompt: "32. Me extrañó mucho que no me ___ antes de tomar esa decisión.",
    options: ["avisaras", "avisaste", "avises", "avisarás"],
    correctIdx: 0,
  },
  {
    id: 33,
    level: "B2",
    skill: "grammar",
    prompt: "33. ___ llovido intensamente toda la madrugada, el partido se celebró sin retrasos.",
    options: ["Puesto que", "A pesar de haber", "Con tal de", "Dado que"],
    correctIdx: 1,
  },
  {
    id: 34,
    level: "B2",
    skill: "grammar",
    prompt: "34. Si hubieras salido diez minutos antes, no ___ el último tren.",
    options: ["perderías", "habrías perdido", "pierdas", "perdiste"],
    correctIdx: 1,
  },
  {
    id: 35,
    level: "B2",
    skill: "vocabulary",
    prompt: "35. Tras la subida inesperada del alquiler, la familia tuvo que ___ para llegar a fin de mes.",
    options: [
      "tirar la casa por la ventana",
      "apretarse el cinturón",
      "hacer la vista gorda",
      "echar una mano",
    ],
    correctIdx: 1,
  },
  {
    id: 36,
    level: "B2",
    skill: "grammar",
    prompt: "36. No pienso firmar el contrato a menos que ___ por escrito las condiciones de garantía.",
    options: ["se especifican", "se especifiquen", "especificaron", "se especificarán"],
    correctIdx: 1,
  },
  {
    id: 37,
    level: "B2",
    skill: "reading",
    prompt:
      "37. «Lejos de fomentar el aislamiento, la digitalización de las bibliotecas locales ha atraído a lectores jóvenes que antes rara vez pisaban una sala de estudio». ¿Qué idea sostiene el texto?",
    options: [
      "Los jóvenes prefieren estudiar completamente aislados",
      "Las herramientas digitales han incrementado el acercamiento juvenil a las bibliotecas",
      "Las salas de estudio tradicionales han desaparecido",
      "La digitalización ha reducido el número de lectores",
    ],
    correctIdx: 1,
  },
  {
    id: 38,
    level: "B2",
    skill: "listening",
    audioId: "audio-b2",
    prompt: "38. [Audio B2] ¿Qué excusa dio el redactor cuando la mujer fue a pedirle el artículo?",
    options: [
      "Que estaba enfermo y no había podido empezarlo",
      "Que ya lo había entregado semanas antes y había borrado el archivo",
      "Que su ordenador se había estropeado la noche anterior",
      "Que esperaba las correcciones de portada",
    ],
    correctIdx: 1,
  },
  {
    id: 39,
    level: "B2",
    skill: "listening",
    audioId: "audio-b2",
    prompt: "39. [Audio B2] ¿Qué es lo que más preocupa ahora a la editora?",
    options: [
      "Demostrar ante la dirección que el redactor miente",
      "Recuperar el documento borrado del disco duro",
      "Entregar los artículos en la imprenta la semana próxima",
      "Suspender la reunión del jueves",
    ],
    correctIdx: 2,
  },
  {
    id: 40,
    level: "B2",
    skill: "listening",
    audioId: "audio-b2",
    prompt: "40. [Audio B2] ¿Por qué insiste en mantener ese tema y no cambiarlo por otro?",
    options: [
      "Porque es rápido de redactar",
      "Porque ya han pagado las ilustraciones",
      "Porque es un tema que demandan los lectores",
      "Porque Fernando propuso ese enfoque",
    ],
    correctIdx: 2,
  },
];

export interface PlacementResult {
  recommendedLevel: CefrLevel;
  totalScore: number;
  totalQuestions: number;
  listeningScore: number;
  listeningTotal: number;
  byLevel: Record<PlacementLevel, { correct: number; total: number }>;
}

export function computePlacementResult(answers: Record<number, number>): PlacementResult {
  const byLevel: Record<PlacementLevel, { correct: number; total: number }> = {
    A1: { correct: 0, total: 0 },
    A2: { correct: 0, total: 0 },
    B1: { correct: 0, total: 0 },
    B2: { correct: 0, total: 0 },
  };

  let totalScore = 0;
  let listeningScore = 0;
  let listeningTotal = 0;

  for (const q of PLACEMENT_QUESTIONS) {
    byLevel[q.level].total += 1;
    if (q.skill === "listening") listeningTotal += 1;
    if (answers[q.id] === q.correctIdx) {
      byLevel[q.level].correct += 1;
      totalScore += 1;
      if (q.skill === "listening") listeningScore += 1;
    }
  }

  let recommendedLevel: CefrLevel = "A1";
  const a1 = byLevel.A1.correct;
  const a2 = byLevel.A2.correct;
  const b1 = byLevel.B1.correct;
  const b2 = byLevel.B2.correct;

  if (totalScore >= 31 && a1 + a2 >= 14 && b1 >= 6 && b2 >= 6) {
    recommendedLevel = "B2";
  } else if (totalScore >= 22 && a1 + a2 >= 12 && b1 >= 5) {
    recommendedLevel = "B1";
  } else if (totalScore >= 13 && a1 >= 6) {
    recommendedLevel = "A2";
  } else {
    recommendedLevel = "A1";
  }

  return {
    recommendedLevel,
    totalScore,
    totalQuestions: PLACEMENT_QUESTIONS.length,
    listeningScore,
    listeningTotal,
    byLevel,
  };
}
