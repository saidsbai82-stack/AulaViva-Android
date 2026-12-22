import type {
  CuratedVideoSample,
  GrammarLesson,
  ListeningExercise,
  ProductionTask,
  ReadingExercise,
} from "../types";
import { ALL_GRAMMAR_UNITS } from "./grammar";

export const GRAMMAR_LESSONS: GrammarLesson[] = ALL_GRAMMAR_UNITS;

export const READING_EXERCISES: ReadingExercise[] = [
  {
    id: "read-a1-dele-1",
    level: "A1",
    category: "Carta · Tarea 1",
    title: "Solicitud de empleo en DATISA S. L.",
    estimatedMinutes: 7,
    text: `A la atención de DATISA S. L.
Oviedo, 17 de septiembre de 2013

Estimados señores:

Mi nombre es Alfredo López, tengo 27 años, soy argentino, aunque tengo también la nacionalidad española. Según el anuncio publicado la semana pasada en la Gaceta de los Negocios, buscan dependientes para su nueva tienda en Gijón, que es la ciudad en la que vivo desde hace tres años.

Les escribo porque quiero poder trabajar con ustedes, ya que tengo estudios de Ingeniería Informática y experiencia en diferentes empresas, entre las que puedo señalar la tienda de ordenadores Infotec, como dependiente y como técnico de atención a los clientes.

En estos momentos trabajo en una tienda de ropa deportiva, pero en el futuro quiero trabajar en algo relacionado con mi carrera universitaria.

Hablo inglés y francés, tengo carné de conducir y puedo empezar a trabajar inmediatamente.

Reciban un cordial saludo,
Alfredo`,
    glossary: [
      { word: "dependiente", meaning: { ar: "بائع في متجر", es: "persona que atiende y vende en una tienda", en: "shop assistant / sales clerk", fr: "vendeur / vendeuse" } },
      { word: "estudios de", meaning: { ar: "دراسة جامعية في", es: "formación académica en una materia", en: "studies / degree in", fr: "études de" } },
      { word: "carné de conducir", meaning: { ar: "رخصة القيادة", es: "documento oficial para conducir un coche", en: "driver's license", fr: "permis de conduire" } },
      { word: "inmediatamente", meaning: { ar: "فوراً / في الحال", es: "ahora mismo, sin esperar", en: "immediately / right away", fr: "immédiatement" } },
    ],
    questions: [
      {
        question: "Alfredo López escribe esta carta porque busca…",
        options: [
          "una tienda.",
          "un trabajo.",
          "un ordenador.",
          "unos estudios.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يكتب ألفريدو إلى شركة قرأ إعلانها عن حاجتها إلى بائعين، ويقول إنه يريد العمل معهم.",
          es: "La carta va dirigida a una empresa que «buscan dependientes» y Alfredo escribe porque «quiero poder trabajar con ustedes».",
          en: "Alfredo writes to a company looking for sales clerks because he wants a job with them.",
          fr: "Alfredo écrit à une entreprise qui cherche des vendeurs parce qu'il cherche un travail.",
        },
      },
      {
        question: "Según lo que dice en esta carta, Alfredo López…",
        options: [
          "vive en Argentina.",
          "quiere viajar a España.",
          "es de España.",
          "es de Argentina.",
        ],
        correctIndex: 3,
        explanation: {
          ar: "يذكر في الفقرة الأولى بوضوح: «أنا أرجنتيني» (soy argentino)، ويعيش في خيخون بإسبانيا.",
          es: "Al principio de la carta afirma directamente: «soy argentino, aunque tengo también la nacionalidad española».",
          en: "He explicitly states: 'soy argentino' (I am from Argentina), and he lives in Gijón, Spain.",
          fr: "Il écrit clairement dès le début : « soy argentino » (je suis argentin).",
        },
      },
      {
        question: "Alfredo López dice que…",
        options: [
          "quiere trabajar en Infotec.",
          "sabe mucho de ordenadores.",
          "trabaja en varias tiendas.",
          "es dependiente en Gijón.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "لديه دراسات في هندسة المعلوماتية وخبرة في متجر حواسيب (Infotec)، أي يعرف الكثير عن الحواسيب.",
          es: "Tiene «estudios de Ingeniería Informática» y trabajó en la tienda de ordenadores Infotec.",
          en: "He studied Computer Engineering and worked at a computer store (Infotec).",
          fr: "Il a étudié l'ingénierie informatique et travaillé dans un magasin d'ordinateurs.",
        },
      },
      {
        question: "Actualmente, Alfredo trabaja en…",
        options: [
          "un gimnasio.",
          "una tienda de ordenadores.",
          "una tienda de trajes.",
          "una tienda de ropa deportiva.",
        ],
        correctIndex: 3,
        explanation: {
          ar: "يوضح في الفقرة الثالثة: «في هذه اللحظات أعمل في متجر للملابس الرياضية».",
          es: "En el texto dice literalmente: «En estos momentos trabajo en una tienda de ropa deportiva».",
          en: "He literally states: 'At the moment I work in a sportswear store.'",
          fr: "Il indique littéralement qu'il travaille actuellement dans un magasin de vêtements de sport.",
        },
      },
      {
        question: "Si lo contratan, Alfredo López…",
        options: [
          "no puede trabajar hasta el mes siguiente.",
          "puede trabajar al salir de su otro trabajo.",
          "puede comenzar el trabajo ya.",
          "prefiere empezar a trabajar un mes después.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يؤكد في نهاية الرسالة أنه يستطيع البدء في العمل فوراً (inmediatamente).",
          es: "Al final dice: «puedo empezar a trabajar inmediatamente», es decir, ya.",
          en: "At the end he writes: 'I can start working immediately.'",
          fr: "À la fin, il précise qu'il peut commencer à travailler immédiatement.",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-2",
    level: "A1",
    category: "Correo electrónico · Tarea 1",
    title: "Año académico en Alemania",
    estimatedMinutes: 7,
    text: `Para: luis@gmail.com
Asunto: año académico en Alemania

Hola, Luis:

Me llamo Alberto, soy colombiano y tengo veintidós años. Desde hace tres años, estudio alemán en la Universidad y el año próximo quiero ir a Alemania a continuar mis estudios de Química. Te escribo porque soy amigo de tu prima Sonia, que me dice que, desde hace tres años, trabajas en Berlín, por eso creo que me puedes ayudar.

Tengo ya el billete de avión para llegar en octubre, pero no sé si tomar el tren o el autobús para llegar al centro. ¿Hay metro para ir desde el aeropuerto a la ciudad?

Los primeros días voy a estar en un hotel. Luego quiero vivir con una familia para aprender más rápido. Además, creo que va a ser también más barato.

Otra pregunta: ¿qué horarios tienen los cursos de alemán en alguna escuela bien comunicada y no muy cara? También quiero saber cuánto cuestan los cursos de idiomas que ofrece la Universidad, en qué lugar se hacen y en qué fecha se cierra la matrícula porque les escribo todas las semanas y algunas veces llamo por teléfono, pero nunca me responden.

Muchas gracias,
Alberto`,
    glossary: [
      { word: "año próximo", meaning: { ar: "العام القادم", es: "el año que viene", en: "next year", fr: "l'année prochaine" } },
      { word: "billete de avión", meaning: { ar: "تذكرة طيران", es: "pasaje para viajar en avión", en: "plane ticket", fr: "billet d'avion" } },
      { word: "bien comunicada", meaning: { ar: "ذات مواصلات جيدة", es: "con buen transporte público cerca", en: "well connected (by transit)", fr: "bien desservie" } },
      { word: "matrícula", meaning: { ar: "التسجيل في الدورة", es: "inscripción en un curso o universidad", en: "registration / enrollment", fr: "inscription" } },
    ],
    questions: [
      {
        question: "En este texto, Alberto habla de…",
        options: [
          "su nivel de alemán.",
          "su familia en Alemania.",
          "sus estudios en Alemania el próximo año.",
          "los medios de transporte de la ciudad.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "موضوع الرسالة الرئيسي هو العام الدراسي في ألمانيا، وخططه لمتابعة دراسة الكيمياء وتعلم الألمانية هناك العام القادم.",
          es: "El asunto es «año académico en Alemania» y explica que el año próximo quiere ir allí a continuar sus estudios de Química.",
          en: "The email subject is 'academic year in Germany' and he discusses his plans to study there next year.",
          fr: "Le courriel porte sur son année universitaire en Allemagne l'an prochain.",
        },
      },
      {
        question: "Alberto llega a Alemania en…",
        options: [
          "tren.",
          "avión.",
          "metro.",
          "autobús.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يقول ألبيرتو في الفقرة الثانية: «لدي بالفعل تذكرة الطائرة للوصول في أكتوبر».",
          es: "Escribe: «Tengo ya el billete de avión para llegar en octubre» y pregunta cómo ir desde el aeropuerto.",
          en: "He writes: 'I already have the plane ticket to arrive in October.'",
          fr: "Il écrit qu'il a déjà son billet d'avion pour arriver en octobre.",
        },
      },
      {
        question: "Alberto quiere vivir…",
        options: [
          "con una familia.",
          "con estudiantes.",
          "en un hotel.",
          "en un piso.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "سيبقى في فندق في الأيام الأولى فقط، لكنه يريد بعد ذلك العيش مع عائلة ليتعلم بسرعة أكبر.",
          es: "Explica: «Luego quiero vivir con una familia para aprender más rápido».",
          en: "He states that after a few days in a hotel, he wants to live with a family.",
          fr: "Il explique qu'après l'hôtel, il veut vivre dans une famille.",
        },
      },
      {
        question: "Alberto quiere saber…",
        options: [
          "el nombre de un hotel barato.",
          "el precio del alquiler del piso.",
          "el nivel del curso de alemán.",
          "el precio de los cursos de alemán que ofrece la Universidad.",
        ],
        correctIndex: 3,
        explanation: {
          ar: "يسأل في الفقرة الأخيرة: «أريد أيضاً أن أعرف كم تبلغ تكلفة دورات اللغات التي تقدمها الجامعة».",
          es: "Pregunta: «También quiero saber cuánto cuestan los cursos de idiomas que ofrece la Universidad».",
          en: "He asks how much the language courses offered by the University cost.",
          fr: "Il demande combien coûtent les cours de langues proposés par l'Université.",
        },
      },
      {
        question: "Alberto no sabe…",
        options: [
          "hablar mucho alemán.",
          "la distancia entre el hotel y la Universidad.",
          "la fecha del fin de la matrícula de un curso de alemán.",
          "el precio del alquiler.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يسأل في أي تاريخ يُغلق باب التسجيل (en qué fecha se cierra la matrícula) لأن الجامعة لا ترد عليه.",
          es: "Pregunta «en qué fecha se cierra la matrícula» de los cursos de la Universidad.",
          en: "He asks on what date registration for the university language courses closes.",
          fr: "Il demande à quelle date se clôturent les inscriptions aux cours.",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-3",
    level: "A1",
    category: "Noticia · Tarea 1",
    title: "Eulalia Samaniego: dos trabajos en Madrid",
    estimatedMinutes: 7,
    text: `Eulalia Samaniego, ecuatoriana de cuarenta y tres años, termina muy cansada la jornada de cuatro horas que cumple todas las mañanas. Se levanta a las seis todos los días, de lunes a domingo, porque vive muy lejos del lugar donde trabaja.

Eulalia, desde hace cinco meses, vende periódicos en una estación de metro de Madrid mientras escucha música en la radio. Samaniego gana trescientos euros al mes por este trabajo. En invierno, pasa mucho frío y, en verano, hace mucho calor. A mediodía, come deprisa en alguna cafetería o en un restaurante barato y va en autobús hasta otro lugar de la ciudad.

Después de estar de pie durante cuatro horas, empieza la segunda parte de su jornada. De tres y media a nueve y media, vende pisos por teléfono y gana mil euros al mes. Las pocas horas que le quedan libres las dedica a cuidar a su hija, especialmente los fines de semana. Entonces van a jugar a algún parque o pasean cerca de su casa.

Su esposo, su hija, su madre, dos hermanos y cuatro sobrinas viven con ella en Madrid.

(Adaptado de “Eulalia trabaja en tres sitios, a diario”, El Comercio)`,
    glossary: [
      { word: "jornada", meaning: { ar: "فترة العمل اليومية", es: "tiempo diario dedicado al trabajo", en: "working day / shift", fr: "journée de travail" } },
      { word: "deprisa", meaning: { ar: "بسرعة / على عجل", es: "con rapidez, sin tiempo", en: "quickly / in a hurry", fr: "vite / rapidement" } },
      { word: "de pie", meaning: { ar: "واقفاً على قدميه", es: "sin sentarse", en: "standing up", fr: "debout" } },
      { word: "esposo", meaning: { ar: "زوج", es: "marido", en: "husband", fr: "époux / mari" } },
    ],
    questions: [
      {
        question: "Este texto habla…",
        options: [
          "de una periodista en Madrid.",
          "del trabajo de Eulalia.",
          "de la casa de Eulalia.",
          "del tiempo libre en Madrid.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يتناول الخبر يوميات عمل أولاليا سامانييغو في وظيفتيها في مدريد وساعات عملها وراتبها.",
          es: "La noticia describe los dos trabajos diarios de Eulalia en Madrid y su horario.",
          en: "The news article focuses on Eulalia's two daily jobs in Madrid.",
          fr: "L'article décrit les deux emplois quotidiens d'Eulalia à Madrid.",
        },
      },
      {
        question: "Eulalia…",
        options: [
          "empieza a trabajar a las 6 de la mañana.",
          "trabaja cuatro horas todos los días.",
          "termina su trabajo después de las 9.",
          "trabaja nueve horas todos los días.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تعمل في الفترة الثانية من الساعة الثالثة والنصف حتى التاسعة والنصف مساءً (بعد الساعة 9)، وتستيقظ في السادسة وتعمل 10 ساعات إجمالاً.",
          es: "Trabaja «de tres y media a nueve y media» en su segundo empleo, así que termina después de las 9 (y trabaja 10 horas en total).",
          en: "Her second shift runs from 3:30 to 9:30 p.m., so she finishes after 9.",
          fr: "Son deuxième emploi se termine à 21 h 30, donc après 21 heures.",
        },
      },
      {
        question: "Eulalia todos los días vende…",
        options: [
          "billetes de metro.",
          "periódicos.",
          "teléfonos.",
          "radios.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تعمل في الصباح كل يوم في بيع الصحف (vende periódicos) في إحدى محطات مترو مدريد.",
          es: "El texto indica que «vende periódicos en una estación de metro de Madrid».",
          en: "She sells newspapers ('periódicos') at a Madrid metro station every day.",
          fr: "Elle vend des journaux (« periódicos ») dans une station de métro à Madrid.",
        },
      },
      {
        question: "Eulalia…",
        options: [
          "no tiene hijos.",
          "vive con sus tíos.",
          "está casada.",
          "no tiene jefes.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "في السطر الأخير يذكر النص أن «زوجها» (su esposo) وابنتها ووالدتها يعيشون معها، مما يعني أنها متزوجة.",
          es: "Al final dice que «Su esposo, su hija... viven con ella», por lo tanto está casada.",
          en: "The last line mentions 'su esposo' (her husband), meaning she is married.",
          fr: "La dernière phrase mentionne son mari (« su esposo »), elle est donc mariée.",
        },
      },
      {
        question: "Eulalia gana al mes…",
        options: [
          "1000 €.",
          "300 €.",
          "1300 €.",
          "no se sabe.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تكسب 300 يورو من بيع الصحف و1000 يورو من بيع الشقق عبر الهاتف، أي 1300 يورو شهرياً.",
          es: "Gana 300 € por vender periódicos más 1000 € por vender pisos por teléfono: 1300 € en total.",
          en: "She earns 300 € selling newspapers plus 1000 € selling apartments by phone, totaling 1300 €.",
          fr: "Elle gagne 300 € plus 1000 €, soit 1300 € par mois au total.",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-4",
    level: "A1",
    category: "Correo electrónico · Tarea 1",
    title: "Viaje a Madrid en cinco días",
    estimatedMinutes: 7,
    text: `Para: juanyfer@gmail.com
Asunto: viaje a Madrid

Hola, chicos:

Llegáis esta noche, ¿no? Ya tengo un programa para pasear por Madrid. Creo que os va a gustar y vamos a hacer muchas cosas.

Mañana vamos a ver museos y, si no estáis muy cansados, podemos ir a algún teatro por la noche o a pasear por la Gran Vía. El viernes vamos al parque del Retiro y paseamos por algunos barrios del centro.

El sábado por la mañana, podemos ir de compras. Después de comer, vamos al Teatro Real y, por la noche, a tomar algo a la Plaza de Oriente; sé que vamos a estar muy cansados, pero podemos volver pronto para levantarnos temprano al día siguiente.

El domingo, vamos al Rastro, el mercado al aire libre. Luego vamos a la Plaza Mayor. Después, podemos ir a la Puerta del Sol, el punto de encuentro de mucha gente. Por la noche, vamos a cenar en casa para descansar un poco, porque el lunes vuestro tren sale muy temprano. Nos van a quedar muchas cosas por ver y por hacer. Cinco días es muy poco tiempo.

Eduardo`,
    glossary: [
      { word: "programa", meaning: { ar: "برنامج الزيارات", es: "plan de actividades para los días del viaje", en: "schedule / itinerary", fr: "programme" } },
      { word: "ir de compras", meaning: { ar: "الذهاب للتسوق", es: "ir a tiendas a comprar ropa u objetos", en: "to go shopping", fr: "faire des achats / du shopping" } },
      { word: "al aire libre", meaning: { ar: "في الهواء الطلق", es: "en la calle o en un espacio abierto", en: "open-air / outdoors", fr: "en plein air" } },
      { word: "punto de encuentro", meaning: { ar: "نقطة التقاء", es: "lugar donde quedan muchas personas", en: "meeting point", fr: "point de rendez-vous" } },
    ],
    questions: [
      {
        question: "Según este correo, los amigos de Eduardo llegan a Madrid…",
        options: [
          "el miércoles.",
          "el día siguiente.",
          "la noche anterior.",
          "el domingo.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يصلون «هذه الليلة»، وبما أن «غداً» هو اليوم الذي يسبق «الجمعة» (أي الخميس)، فإنه يكتب يوم الأربعاء.",
          es: "Dice «Llegáis esta noche» y «Mañana vamos a ver museos... El viernes vamos al Retiro»; si mañana es jueves, llegan hoy miércoles.",
          en: "He writes 'You arrive tonight' and 'Tomorrow...' before 'Friday', meaning tomorrow is Thursday and they arrive Wednesday.",
          fr: "Il écrit « Vous arrivez ce soir » et « Demain... » avant « Vendredi » : demain étant jeudi, ils arrivent mercredi.",
        },
      },
      {
        question: "Eduardo les escribe a sus amigos para…",
        options: [
          "preguntarles qué prefieren hacer.",
          "invitarlos a pasar unos días en Madrid.",
          "contarles su programa de visitas.",
          "preguntarles cuándo llegan a Madrid.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يخبرهم في المقدمة: «لديّ بالفعل برنامج للتجول في مدريد» ثم يشرح لهم أنشطة كل يوم.",
          es: "Les dice «Ya tengo un programa para pasear por Madrid» y detalla los planes del jueves al domingo.",
          en: "He writes to share the sightseeing itinerary he has prepared for Madrid.",
          fr: "Il leur écrit pour leur présenter le programme de visites qu'il a préparé.",
        },
      },
      {
        question: "A la mañana siguiente, Eduardo propone…",
        options: [
          "descansar del viaje.",
          "ver alguna obra de teatro.",
          "pasear si no están cansados.",
          "visitar algunos museos.",
        ],
        correctIndex: 3,
        explanation: {
          ar: "في الفقرة الثانية يذكر أنهم غداً سيذهبون لرؤية المتاحف (vamos a ver museos).",
          es: "Para el día siguiente («Mañana») propone directamente: «Mañana vamos a ver museos».",
          en: "For the next day ('Mañana'), he proposes visiting museums.",
          fr: "Pour le lendemain (« Mañana »), il propose d'aller visiter des musées.",
        },
      },
      {
        question: "El sábado, pueden…",
        options: [
          "salir por la noche al teatro.",
          "ir de compras.",
          "comprar en un mercado de fruta.",
          "ir al supermercado.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يقترح ليوم السبت صباحاً الذهاب للتسوق (El sábado por la mañana, podemos ir de compras).",
          es: "En el correo dice: «El sábado por la mañana, podemos ir de compras» (y al teatro van después de comer).",
          en: "On Saturday morning he suggests going shopping ('ir de compras').",
          fr: "Le samedi matin, il propose d'aller faire des achats (« ir de compras »).",
        },
      },
      {
        question: "El domingo, por la mañana, van a…",
        options: [
          "comer en casa.",
          "comprar en el Rastro.",
          "encontrarse en Sol.",
          "levantarse muy tarde.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في الفقرة الأخيرة يقول إنهم يوم الأحد سيذهبون إلى سوق «إل راسترو» المفتوح، ثم ساحة مايور وبويرتا ديل سول.",
          es: "Empieza el domingo diciendo: «El domingo, vamos al Rastro, el mercado al aire libre».",
          en: "On Sunday they start at El Rastro, Madrid's famous open-air market.",
          fr: "Le dimanche matin, ils vont au Rastro, le marché aux puces en plein air.",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-5",
    level: "A1",
    category: "Correo electrónico · Tarea 1",
    title: "La receta de la tortilla de patatas",
    estimatedMinutes: 7,
    text: `Para: alicia@gmail.com
Asunto: tortilla de patatas

Hola, Alicia:

Gracias por tu fiesta de cumpleaños el otro día: buena música, buena compañía; tus padres son muy simpáticos y la comida… exquisita, sobre todo la tortilla de patatas.

Te escribo porque esta semana termina mi curso de bailes latinos y queremos hacer una pequeña fiesta en casa del profesor: cada uno va a preparar algún plato típico (como hay gente de muchos países va a ser un buen momento para probar comidas de todo el mundo). A mí me toca hacer algunas cosas, entre ellas, la tortilla de patatas y la verdad es que tu tortilla me gusta mucho, siempre la haces perfecta, con la sal necesaria, sin mucho aceite.

¿Puedes darme la receta? Huevos, aceite, patatas y cebolla son los ingredientes, ¿no?, ¿tienes algún ingrediente secreto?, porque creo que la tuya es diferente, ¿lleva algo más? Te prometo que no se lo voy a decir a nadie más, pero el próximo sábado quiero sorprender a mis compañeros, y especialmente a Ignacio, que es mi pareja de baile y es un chico muy simpático.

Espero tu correo. Gracias y un beso,
Elisa`,
    glossary: [
      { word: "exquisita", meaning: { ar: "لذيذة جداً", es: "muy rica o deliciosa", en: "delicious / exquisite", fr: "délicieuse / exquise" } },
      { word: "plato típico", meaning: { ar: "طبق تقليدي", es: "comida tradicional de un país o región", en: "traditional dish", fr: "plat typique" } },
      { word: "receta", meaning: { ar: "وصفة طبخ", es: "instrucciones e ingredientes para preparar un plato", en: "recipe", fr: "recette" } },
      { word: "pareja de baile", meaning: { ar: "شريك الرقص", es: "persona con la que se baila", en: "dance partner", fr: "partenaire de danse" } },
    ],
    questions: [
      {
        question: "Elisa escribe este correo a Alicia para…",
        options: [
          "contarle un viaje.",
          "invitarla a una fiesta.",
          "pedirle una receta.",
          "felicitar su cumpleaños.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تطلب إليسا من صديقتها أليسيا وصفة التورتيا بالبطاطا: «هل يمكنك إعطائي الوصفة؟».",
          es: "En el tercer párrafo le pregunta directamente: «¿Puedes darme la receta?».",
          en: "Elisa writes to ask Alicia for her tortilla de patatas recipe.",
          fr: "Elisa écrit à Alicia pour lui demander sa recette de tortilla de pommes de terre.",
        },
      },
      {
        question: "A Elisa le sorprende el carácter de…",
        options: [
          "la música.",
          "sus padres.",
          "su comida.",
          "los bailes.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تمدح إليسا والدي أليسيا وتصفهما بأنهما لطيفان جداً (tus padres son muy simpáticos).",
          es: "En la primera frase destaca la personalidad de sus padres: «tus padres son muy simpáticos».",
          en: "She notes the personality of Alicia's parents, calling them 'muy simpáticos' (very nice).",
          fr: "Elle souligne le caractère des parents d'Alicia qu'elle trouve très sympathiques.",
        },
      },
      {
        question: "Elisa aprende a…",
        options: [
          "organizar fiestas.",
          "cocinar platos.",
          "tocar música.",
          "bailar.",
        ],
        correctIndex: 3,
        explanation: {
          ar: "تذكر أنها تنهي هذا الأسبوع دورة في الرقص اللاتيني (curso de bailes latinos) ولديها شريك رقص.",
          es: "Dice que esta semana termina su «curso de bailes latinos» y menciona a su «pareja de baile».",
          en: "She is finishing a Latin dance course ('curso de bailes latinos').",
          fr: "Elle suit un cours de danses latines (« curso de bailes latinos »).",
        },
      },
      {
        question: "Elisa va a ir a la casa del profesor…",
        options: [
          "con una comida.",
          "a practicar bailes latinos.",
          "con algunos ingredientes.",
          "a aprender otras recetas.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "سيعدّ كل طالب طبقاً تقليدياً، ودور إليسا هو تحضير التورتيا وأطباق أخرى وإحضارها معها.",
          es: "Cada alumno va a preparar algún plato típico y a ella le toca llevar, entre otras cosas, la tortilla.",
          en: "Each student will bring a traditional dish to the teacher's house.",
          fr: "Chaque élève va préparer et apporter un plat typique chez le professeur.",
        },
      },
      {
        question: "La tortilla de patatas que hace Alicia no lleva…",
        options: [
          "patatas.",
          "huevos.",
          "aceite.",
          "leche.",
        ],
        correctIndex: 3,
        explanation: {
          ar: "تذكر إليسا المكونات: البيض والزيت والبطاطا والبصل، ولا تذكر الحليب (leche) ضمنها.",
          es: "Los ingredientes mencionados en el correo son «huevos, aceite, patatas y cebolla», pero no leche.",
          en: "The email lists eggs, oil, potatoes, and onion—not milk ('leche').",
          fr: "Le texte cite les œufs, l'huile, les pommes de terre et l'oignon, mais pas de lait.",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-6",
    level: "A1",
    category: "Diálogos · Tarea 2",
    title: "Diálogos cotidianos y sus lugares",
    estimatedMinutes: 8,
    text: `Relacione cada lugar con el diálogo correspondiente (A es el ejemplo: En el restaurante).

A. (Ejemplo: En el restaurante)
— ¿Qué van a tomar de primero?
— Para mí, una sopa, por favor.
— Yo quiero una ensalada de lechuga.

B.
— ¿Me enseña su carné de conducir?
— Sí, claro, aquí lo tiene.
— ¿Tiene la documentación del coche?
— Sí, está junto al carnet.

C.
— ¿Dónde va?
— Voy a la calle Arenal.
— ¿A qué número?
— No sé el número, pero es el hotel Pacífico.
— De acuerdo, entonces vamos por la avenida Constitución.

D.
— ¿A qué hora llega el director?
— Hoy no viene, está de vacaciones.
— ¿Cuándo vuelve?
— El martes, porque tiene una reunión con los jefes.

E.
— No puedo abrir mi correo electrónico.
— Pero ¿funciona Internet?
— Estoy conectado, y la página web se abre.

F.
— ¿Me puede dar su entrada?
— Sí, aquí tiene.
— Puede pasar.

G.
— ¿Qué desea tomar?
— Un agua mineral.
— ¿Con gas o sin gas?
— Sin gas.
— ¿Algo para comer?
— No, gracias.

H.
— ¿Puedo hablar con el señor Alameda?
— Sí, ¿quién lo llama?
— Soy Antonia López, del periódico Libertad.
— Le paso la llamada.

I.
— ¿A qué hora empieza la clase de historia?
— A las once y media.
— ¿En qué aula?
— En el aula 23, que está en la segunda planta.

J.
— ¿Te gustan estos cuadros?
— No me gustan mucho, prefiero los de Picasso.
— Pues, en la siguiente sala, hay varios cuadros de él.`,
    glossary: [
      { word: "entrada", meaning: { ar: "تذكرة دخول", es: "billete para entrar a un cine, teatro o museo", en: "ticket / admission pass", fr: "billet d'entrée" } },
      { word: "aula", meaning: { ar: "قاعة دراسية", es: "sala de clase en un colegio o universidad", en: "classroom / lecture hall", fr: "salle de classe" } },
      { word: "le paso la llamada", meaning: { ar: "أحوّل لك المكالمة", es: "conecto su teléfono con la otra persona", en: "I'm putting you through", fr: "je vous passe la communication" } },
      { word: "sin gas", meaning: { ar: "بدون غاز (ماء عادي)", es: "agua mineral natural sin burbujas", en: "still (water)", fr: "plate (eau)" } },
    ],
    questions: [
      {
        question: "¿Qué diálogo corresponde al lugar «En el cine»?",
        options: [
          "B (¿Me enseña su carné de conducir?)",
          "F (¿Me puede dar su entrada?)",
          "J (¿Te gustan estos cuadros?)",
          "D (¿A qué hora llega el director?)",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في الحوار F يطلب الموظف تذكرة الدخول (entrada) ويسمح له بالدخول: «تفضل بالمرور»، وهو ما يحدث عند مدخل السينما.",
          es: "En el diálogo F el acomodador pide la entrada antes de dejar pasar al espectador a la sala.",
          en: "In dialogue F the usher asks for the ticket ('entrada') before letting the person enter.",
          fr: "Dans le dialogue F, on demande le billet d'entrée (« entrada ») avant de laisser passer.",
        },
      },
      {
        question: "¿Qué diálogo corresponde al lugar «En la universidad»?",
        options: [
          "E (No puedo abrir mi correo electrónico.)",
          "H (Soy Antonia López, del periódico Libertad.)",
          "I (¿A qué hora empieza la clase de historia?)",
          "G (¿Con gas o sin gas?)",
        ],
        correctIndex: 2,
        explanation: {
          ar: "في الحوار I يسأل عن موعد حصة التاريخ ورقم القاعة (aula 23) في الطابق الثاني.",
          es: "El diálogo I habla de la hora de una «clase de historia» y del número de «aula».",
          en: "Dialogue I asks what time the history class starts and in which lecture room ('aula 23').",
          fr: "Le dialogue I porte sur l'heure du cours d'histoire et la salle de classe.",
        },
      },
      {
        question: "¿Qué diálogo corresponde a «Por teléfono»?",
        options: [
          "C (Voy a la calle Arenal.)",
          "D (Hoy no viene, está de vacaciones.)",
          "H (¿Puedo hablar con el señor Alameda? / Le paso la llamada.)",
          "E (Estoy conectado, y la página web se abre.)",
        ],
        correctIndex: 2,
        explanation: {
          ar: "في الحوار H تطلب المتصلة التحدث مع السيد ألاميدا فترد الموظفة: «من المتصل؟ ... سأحوّل لك المكالمة».",
          es: "En H preguntan «¿quién lo llama?» y responden «Le paso la llamada», expresiones típicas del teléfono.",
          en: "Dialogue H uses telephone phrases like '¿quién lo llama?' and 'Le paso la llamada.'",
          fr: "Le dialogue H contient les formules téléphoniques « qui appelle ? » et « je vous passe l'appel ».",
        },
      },
      {
        question: "¿Qué diálogo corresponde al lugar «En la cafetería»?",
        options: [
          "G (¿Qué desea tomar? / Un agua mineral.)",
          "F (¿Me puede dar su entrada?)",
          "B (¿Tiene la documentación del coche?)",
          "I (En el aula 23, que está en la segunda planta.)",
        ],
        correctIndex: 0,
        explanation: {
          ar: "في الحوار G يسأل النادل عن المشروب والطعام، وتطلب الزبونة ماءً معدنياً بدون غاز.",
          es: "En el diálogo G se pide «un agua mineral sin gas» y preguntan si desea algo para comer.",
          en: "In G someone orders still mineral water and declines food, typical of a café.",
          fr: "Dans G, on commande une eau minérale plate dans un café.",
        },
      },
      {
        question: "¿Qué diálogo corresponde al lugar «En un taxi»?",
        options: [
          "B (¿Me enseña su carné de conducir?)",
          "C (¿Dónde va? / Voy a la calle Arenal.)",
          "J (Prefiero los de Picasso.)",
          "D (El martes, porque tiene una reunión con los jefes.)",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في الحوار C يسأل السائق الراكب إلى أين يذهب (شارع أرينال / فندق باسيفيكو) ويحدد المسار.",
          es: "En C el taxista pregunta «¿Dónde va?» y elige el recorrido por la avenida Constitución.",
          en: "In C the driver asks 'Where are you going?' and chooses the route to the hotel.",
          fr: "Dans C, le chauffeur demande la destination et choisit l'itinéraire.",
        },
      },
      {
        question: "¿Qué diálogo corresponde a «En el ordenador»?",
        options: [
          "E (No puedo abrir mi correo electrónico. / ¿Funciona Internet?)",
          "H (Le paso la llamada.)",
          "F (Sí, aquí tiene. Puede pasar.)",
          "G (¿Con gas o sin gas?)",
        ],
        correctIndex: 0,
        explanation: {
          ar: "في الحوار E يتحدثان عن البريد الإلكتروني والإنترنت وفتح صفحات الويب على الحاسوب.",
          es: "El diálogo E trata de problemas para abrir el correo electrónico y comprobar Internet y una página web.",
          en: "Dialogue E deals with email, Internet connection, and opening a web page.",
          fr: "Le dialogue E porte sur la messagerie électronique, Internet et une page web.",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-7",
    level: "A1",
    category: "Mensajes y carteles · Tarea 2",
    title: "Carteles, notas y anuncios cotidianos",
    estimatedMinutes: 8,
    text: `Relacione cada frase con el mensaje o cartel correspondiente (A es el ejemplo: Es más barato).

A. (Ejemplo) Rebajas de verano. Jersey de lana. Antes: 45 €. Ahora: 30 €.

B. Con el AVE llegas antes. Nuestros trenes viajan a 250 km/hora.

C. Gel de baño. 250 ml Gratis. Ahora en botellas de un litro.

D. Más información en nuestra página web.

E. Una vez comenzada la función, no se permite la entrada en la sala.

F. La máquina de café no funciona.

G. Alquilo piso. 3 habitaciones. A 100 metros de la parada de autobús y metro.

H. SILENCIO. En todo el hospital.

I. Doy clases de matemáticas y física, todos los niveles. 30 €/hora.

J. ENTRADA — Cine Montemar — "Lugares comunes" — 18:30 — Fila: 12, Butaca: 6.`,
    glossary: [
      { word: "rebajas", meaning: { ar: "تخفيضات", es: "descuentos en el precio de las tiendas", en: "sales / discounts", fr: "soldes" } },
      { word: "función", meaning: { ar: "عرض مسرحي أو سينمائي", es: "representación de teatro, música o cine", en: "show / performance", fr: "représentation / séance" } },
      { word: "parada", meaning: { ar: "موقف الحافلات أو المترو", es: "lugar donde paran los autobuses o trenes", en: "stop / station", fr: "arrêt" } },
      { word: "butaca", meaning: { ar: "مقعد في السينما أو المسرح", es: "asiento numerado en un cine o teatro", en: "seat (in cinema/theater)", fr: "fauteuil / place" } },
    ],
    questions: [
      {
        question: "¿Qué mensaje corresponde a la frase «Está bien comunicado»?",
        options: [
          "D (Más información en nuestra página web.)",
          "G (Alquilo piso. A 100 metros de la parada de autobús y metro.)",
          "B (Nuestros trenes viajan a 250 km/hora.)",
          "H (SILENCIO. En todo el hospital.)",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في الإعلان G الشقة قريبة جداً (100 متر) من موقف الحافلة والمترو، وهذا معنى «مواصلاتها جيدة».",
          es: "El mensaje G anuncia un piso «a 100 metros de la parada de autobús y metro», es decir, bien comunicado.",
          en: "Notice G mentions an apartment 100 meters from bus and metro stops ('bien comunicado').",
          fr: "L'annonce G propose un appartement à 100 m des arrêts de bus et de métro.",
        },
      },
      {
        question: "¿Qué mensaje corresponde a la frase «La película empieza a las seis y media»?",
        options: [
          "E (No se permite la entrada en la sala.)",
          "F (La máquina de café no funciona.)",
          "J (Cine Montemar — 18:30 — Fila: 12, Butaca: 6.)",
          "D (Más información en nuestra página web.)",
        ],
        correctIndex: 2,
        explanation: {
          ar: "التذكرة J خاصة بسينما مونتيمار وتبدأ الساعة 18:30 أي السادسة والنصف مساءً.",
          es: "El mensaje J es una entrada de cine para las 18:30 (las seis y media de la tarde).",
          en: "Message J is a cinema ticket showing the start time 18:30 (six thirty).",
          fr: "Le message J est un billet de cinéma pour la séance de 18 h 30.",
        },
      },
      {
        question: "¿Qué mensaje corresponde a la frase «No se puede llegar tarde»?",
        options: [
          "E (Una vez comenzada la función, no se permite la entrada en la sala.)",
          "H (SILENCIO. En todo el hospital.)",
          "F (La máquina de café no funciona.)",
          "B (Con el AVE llegas antes.)",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يحذّر الإعلان E من أنه بمجرد بدء العرض لا يُسمح بالدخول إلى القاعة، لذا لا يمكن التأخر.",
          es: "El cartel E indica que una vez empezada la función no se permite entrar, así que hay que llegar puntual.",
          en: "Sign E states entry is prohibited once the show begins, so you cannot be late.",
          fr: "L'affiche E interdit l'entrée une fois la séance commencée : on ne peut pas arriver en retard.",
        },
      },
      {
        question: "¿Qué mensaje corresponde a la frase «Es más grande»?",
        options: [
          "G (Alquilo piso. 3 habitaciones.)",
          "C (Gel de baño. 250 ml Gratis. Ahora en botellas de un litro.)",
          "A (Jersey de lana. Ahora: 30 €.)",
          "I (Doy clases, todos los niveles.)",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الإعلان C يتحدث عن عبوة سائل الاستحمام التي أصبحت بحجم أكبر (لتر واحد، مع 250 مل مجاناً).",
          es: "El mensaje C habla de un bote de gel que ahora tiene más cantidad (un litro, 250 ml gratis).",
          en: "Message C advertises a larger shower gel bottle (now 1 liter with 250 ml free).",
          fr: "L'annonce C concerne un flacon de gel douche plus grand (maintenant un litre).",
        },
      },
      {
        question: "¿Qué mensaje corresponde a la frase «Es profesor»?",
        options: [
          "H (SILENCIO. En todo el hospital.)",
          "D (Más información en nuestra página web.)",
          "I (Doy clases de matemáticas y física, todos los niveles.)",
          "F (La máquina de café no funciona.)",
        ],
        correctIndex: 2,
        explanation: {
          ar: "في الإعلان I يعرض شخص تقديم دروس في الرياضيات والفيزياء لجميع المستويات مقابل 30 يورو للساعة.",
          es: "El anuncio I ofrece «clases de matemáticas y física», es decir, es un profesor particular.",
          en: "Ad I offers private math and physics lessons for all levels.",
          fr: "L'annonce I propose des cours de mathématiques et de physique.",
        },
      },
      {
        question: "¿Qué mensaje corresponde a la frase «Son muy rápidos»?",
        options: [
          "B (Con el AVE llegas antes. Nuestros trenes viajan a 250 km/hora.)",
          "C (Ahora en botellas de un litro.)",
          "G (A 100 metros de la parada de autobús.)",
          "J (Cine Montemar — 18:30.)",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يتحدث الإعلان B عن قطارات AVE التي تسير بسرعة 250 كم/ساعة وتصل بها أسرع.",
          es: "El mensaje B describe los trenes AVE que viajan a 250 km/hora, es decir, muy rápidos.",
          en: "Message B describes AVE trains traveling at 250 km/h—very fast.",
          fr: "L'annonce B parle des trains à grande vitesse (250 km/h).",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-8",
    level: "A1",
    category: "Diálogos · Tarea 2",
    title: "Diálogos en la ciudad",
    estimatedMinutes: 8,
    text: `Relacione cada lugar con el diálogo correspondiente (A es el ejemplo: En una tienda de ropa).

A. (Ejemplo: En una tienda de ropa)
— ¿De qué talla los quiere?
— Uso la talla 40.
— Allí puede encontrarlos.
— Muchas gracias.

B.
— ¿Me puede dejar su pasaporte?
— Sí, aquí tiene.
— ¿Cuándo vuelve a su país?
— La semana que viene, vengo a hacer turismo.

C.
— Por favor, ¿nos trae la cuenta?
— ¿Va a pagar con tarjeta o en efectivo?
— Con tarjeta.
— Ahora mismo le traigo la cuenta.

D.
— ¿Qué periódico quiere?
— ¿Tiene La Voz?
— No, no me queda el periódico La Voz. Solo me queda La Voz Semanal.
— Es que no tengo tiempo para leer revistas.

E.
— ¿Qué desea?
— Quiero comprar un piso.
— ¿En qué lugar?
— En el centro de la ciudad.

F.
— ¿A qué piso va?
— Voy al octavo, ¿y usted?
— Yo voy al cuarto.

G.
— Aquí vamos a poner el sofá.
— ¿Y las sillas?
— Alrededor de la mesa.

H.
— ¿Tiene sellos?
— Sí, ¿dónde va a enviar la carta?
— A Francia.
— Entonces son dos euros.

I.
— Vengo a cambiar dinero.
— ¿Cuánto quiere cambiar?
— Doscientos euros.
— ¿En qué moneda?
— En libras esterlinas.

J.
— ¿Cómo se llama ese actor?
— Es muy famoso, pero no lo sé.
— Sale en muchas películas y en la tele.
— Sí, pero no recuerdo cómo se llama.`,
    glossary: [
      { word: "en efectivo", meaning: { ar: "نقداً", es: "pagar con billetes y monedas", en: "in cash", fr: "en espèces" } },
      { word: "cuenta", meaning: { ar: "الفاتورة / الحساب", es: "nota con lo que hay que pagar en un restaurante", en: "the bill / check", fr: "l'addition" } },
      { word: "cambiar dinero", meaning: { ar: "صرف العملات", es: "cambiar euros por otra moneda extranjera", en: "to exchange money", fr: "changer de l'argent" } },
      { word: "alrededor de", meaning: { ar: "حول", es: "en círculo o en torno a algo", en: "around", fr: "autour de" } },
    ],
    questions: [
      {
        question: "¿Qué diálogo corresponde al lugar «En un apartamento»?",
        options: [
          "E (Quiero comprar un piso.)",
          "G (Aquí vamos a poner el sofá. / Alrededor de la mesa.)",
          "F (Voy al octavo, ¿y usted?)",
          "H (¿Dónde va a enviar la carta?)",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في الحوار G يرتبان الأثاث داخل الشقة: «هنا سنضع الأريكة، والكراسي حول الطاولة» (أما E ففي وكالة عقارات).",
          es: "En el diálogo G están dentro de la vivienda colocando los muebles («vamos a poner el sofá... las sillas alrededor de la mesa»).",
          en: "In G they are inside an apartment deciding where to place the sofa and chairs.",
          fr: "Dans G, ils sont dans un appartement et placent le canapé et les chaises.",
        },
      },
      {
        question: "¿Qué diálogo corresponde al lugar «En el banco»?",
        options: [
          "C (¿Va a pagar con tarjeta o en efectivo?)",
          "I (Vengo a cambiar dinero... En libras esterlinas.)",
          "H (Entonces son dos euros.)",
          "B (¿Me puede dejar su pasaporte?)",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في الحوار I يأتي الزبون لصرف 200 يورو إلى جنيه إسترليني، وهو ما يتم في البنك.",
          es: "En I el cliente pide «cambiar dinero» de euros a libras esterlinas, gestión propia de un banco.",
          en: "In I the customer exchanges 200 euros into pounds sterling at a bank.",
          fr: "Dans I, le client vient changer 200 euros en livres sterling à la banque.",
        },
      },
      {
        question: "¿Qué diálogo corresponde al lugar «En el quiosco»?",
        options: [
          "D (¿Qué periódico quiere? / ¿Tiene La Voz?)",
          "J (¿Cómo se llama ese actor?)",
          "H (¿Tiene sellos?)",
          "A (Uso la talla 40.)",
        ],
        correctIndex: 0,
        explanation: {
          ar: "في الحوار D يُباع الصحف والمجلات الأسبوعية، وهذا هو عمل كشك الصحف.",
          es: "En el diálogo D buscan un periódico («La Voz») y ofrecen una revista semanal en un quiosco.",
          en: "In D they ask for a newspaper and are offered a weekly magazine at a newsstand.",
          fr: "Dans D, il s'agit d'acheter un journal ou un magazine au kiosque.",
        },
      },
      {
        question: "¿Qué diálogo corresponde al lugar «En el restaurante»?",
        options: [
          "G (Alrededor de la mesa.)",
          "C (Por favor, ¿nos trae la cuenta? / Con tarjeta.)",
          "I (¿Cuánto quiere cambiar?)",
          "E (En el centro de la ciudad.)",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في الحوار C يطلب الزبون الحساب (la cuenta) ويدفع بالبطاقة.",
          es: "Pedir la cuenta («¿nos trae la cuenta?») y elegir tarjeta o efectivo ocurre en el restaurante (C).",
          en: "Asking for the bill ('la cuenta') and paying by card takes place in a restaurant (C).",
          fr: "Demander l'addition (« la cuenta ») et payer par carte se passe au restaurant (C).",
        },
      },
      {
        question: "¿Qué diálogo corresponde al lugar «En el ascensor»?",
        options: [
          "F (¿A qué piso va? / Voy al octavo.)",
          "G (Aquí vamos a poner el sofá.)",
          "E (Quiero comprar un piso.)",
          "B (La semana que viene.)",
        ],
        correctIndex: 0,
        explanation: {
          ar: "في الحوار F يسأل الشخصان بعضهما: «إلى أي طابق تصعد؟» «إلى الثامن» «وأنا إلى الرابع».",
          es: "En F preguntan «¿A qué piso va?» (al octavo / al cuarto), conversación típica dentro de un ascensor.",
          en: "In F two people ask which floor they are going to inside an elevator.",
          fr: "Dans F, ils se demandent à quel étage ils montent dans l'ascenseur.",
        },
      },
      {
        question: "¿Qué diálogo corresponde al lugar «En la frontera»?",
        options: [
          "H (¿Dónde va a enviar la carta?)",
          "B (¿Me puede dejar su pasaporte? / Vengo a hacer turismo.)",
          "I (En libras esterlinas.)",
          "C (Con tarjeta.)",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في الحوار B يُطلب جواز السفر (pasaporte) وتاريخ العودة إلى البلد وسبب القدوم (السياحة)، وذلك عند الحدود.",
          es: "En B piden el pasaporte y preguntan cuánto tiempo se queda y por qué viaja (en la frontera).",
          en: "In B an officer asks for a passport and when the tourist returns to their country.",
          fr: "Dans B, on demande le passeport et la date de retour au pays à la frontière.",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-9",
    level: "A1",
    category: "Mensajes y avisos · Tarea 2",
    title: "Mensajes, tarjetas y avisos",
    estimatedMinutes: 8,
    text: `Relacione cada enunciado con el mensaje correspondiente (A es el ejemplo: Va a estar más delgado).

A. (Ejemplo) En una semana, 5 kilos menos con la dieta Justina.

B. No lo olvides: Juan se casa hoy a las 6. Nos vemos en la puerta de la iglesia.

C. Entra en Amelia.com, introduce tu apellido y dirección de correo electrónico y ya puedes usar tu tarjeta Minustaurus.

D. Ahora puedes conocer Asturias en un fin de semana. Vuelos semanales. Salida: los viernes desde Madrid, a las 17 horas. Regreso: los domingos, a las 16 horas.

E. Con los frigoríficos Simón, los alimentos se conservan mejor durante más tiempo. Nuevos modelos para tu hogar.

F. La película favorita de todos los niños. En tu cine de siempre. Los domingos, ven al cine en familia con nuestra oferta de fin de semana.

G. ¿Necesitas una bici? Tenemos todos los modelos, de paseo y de montaña. Te la entregamos gratis en tu casa, por solo 16 €/mes.

H. La Tarjeta Selección 321 te permite sacar dinero en más de 600 000 cajeros automáticos en todo el mundo y pagar en tiendas, restaurantes, agencias de viaje…

I. Restaurante “Ganga”. Comida para llevar. Menú del día 10,50 €, de lunes a viernes. Abierto todos los días de 13:00 a 16:00 y de 20:00 a 24:00 h.

J. Habitación para estudiantes. Muy barata. Gastos de electricidad y agua incluidos. Ambiente familiar y de estudio.`,
    glossary: [
      { word: "se casa", meaning: { ar: "يتزوج", es: "contrae matrimonio", en: "gets married", fr: "se marie" } },
      { word: "frigorífico", meaning: { ar: "ثلاجة", es: "electrodoméstico para enfriar y conservar alimentos", en: "refrigerator / fridge", fr: "réfrigérateur" } },
      { word: "cajero automático", meaning: { ar: "صراف آلي", es: "máquina bancaria para sacar dinero", en: "ATM / cash machine", fr: "distributeur automatique" } },
      { word: "comida para llevar", meaning: { ar: "طعام سفري", es: "comida preparada para comer fuera del local", en: "takeaway food", fr: "plats à emporter" } },
    ],
    questions: [
      {
        question: "¿Qué mensaje corresponde a la frase «Más frío»?",
        options: [
          "E (Con los frigoríficos Simón, los alimentos se conservan mejor.)",
          "J (Gastos de electricidad y agua incluidos.)",
          "D (Vuelos semanales a Asturias.)",
          "F (La película favorita de todos los niños.)",
        ],
        correctIndex: 0,
        explanation: {
          ar: "الإعلان E خاص بثلاجات سيمون لحفظ الطعام بارداً بشكل أفضل ولمدة أطول.",
          es: "El anuncio E promociona los frigoríficos Simón, que mantienen el frío para conservar alimentos.",
          en: "Ad E advertises Simón refrigerators ('frigoríficos') to keep food fresh and cold.",
          fr: "L'annonce E fait la publicité des réfrigérateurs Simón.",
        },
      },
      {
        question: "¿Qué mensaje corresponde a la frase «No hace falta el nombre»?",
        options: [
          "H (La Tarjeta Selección 321 te permite sacar dinero.)",
          "C (Introduce tu apellido y dirección de correo electrónico.)",
          "B (Juan se casa hoy a las 6.)",
          "I (Menú del día 10,50 €.)",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في الرسالة C يُطلب إدخال اسم العائلة (apellido) والبريد الإلكتروني فقط، دون طلب الاسم الأول.",
          es: "El texto C solo pide introducir «tu apellido y dirección de correo electrónico», sin pedir el nombre.",
          en: "Notice C only asks for your last name ('apellido') and email—no first name needed.",
          fr: "Le texte C demande seulement le nom de famille et l'e-mail, sans le prénom.",
        },
      },
      {
        question: "¿Qué mensaje corresponde a la frase «Van a una boda»?",
        options: [
          "B (Juan se casa hoy a las 6. Nos vemos en la puerta de la iglesia.)",
          "F (Ven al cine en familia.)",
          "D (Salida los viernes desde Madrid.)",
          "J (Ambiente familiar y de estudio.)",
        ],
        correctIndex: 0,
        explanation: {
          ar: "في الرسالة B يذكّرون بأن خوان سيتزوج اليوم الساعة السادسة ويلتقون عند باب الكنيسة.",
          es: "En B se lee «Juan se casa hoy a las 6. Nos vemos en la puerta de la iglesia», es decir, van a una boda.",
          en: "B reminds the reader that Juan is getting married today at 6 at the church.",
          fr: "B rappelle que Juan se marie aujourd'hui à 18 h devant l'église.",
        },
      },
      {
        question: "¿Qué mensaje corresponde a la frase «Se puede utilizar en muchos lugares»?",
        options: [
          "G (Te la entregamos gratis en tu casa.)",
          "C (Entra en Amelia.com.)",
          "H (Sacar dinero en más de 600 000 cajeros en todo el mundo y pagar en tiendas, restaurantes...)",
          "D (Ahora puedes conocer Asturias.)",
        ],
        correctIndex: 2,
        explanation: {
          ar: "البطاقة في الإعلان H صالحة في أكثر من 600 ألف صراف آلي حول العالم وفي المتاجر والمطاعم ووكالات السفر.",
          es: "La Tarjeta Selección 321 (H) sirve en todo el mundo: en cajeros, tiendas, restaurantes y agencias de viaje.",
          en: "Card H can be used in over 600,000 ATMs worldwide plus shops, restaurants, and travel agencies.",
          fr: "La carte H s'utilise dans plus de 600 000 distributeurs et commerces du monde entier.",
        },
      },
      {
        question: "¿Qué mensaje corresponde a la frase «Abre por la noche»?",
        options: [
          "I (Restaurante “Ganga”... Abierto todos los días de 13:00 a 16:00 y de 20:00 a 24:00 h.)",
          "F (Los domingos, ven al cine en familia.)",
          "D (Regreso los domingos a las 16 horas.)",
          "B (Hoy a las 6.)",
        ],
        correctIndex: 0,
        explanation: {
          ar: "المطعم I مفتوح يومياً أيضاً في الفترة المسائية/الليلية من 20:00 حتى 24:00 منتصف الليل.",
          es: "El restaurante «Ganga» (I) abre por las noches «de 20:00 a 24:00 h» todos los días.",
          en: "Restaurant Ganga (I) is open every night from 20:00 to 24:00.",
          fr: "Le restaurant Ganga (I) est ouvert tous les soirs de 20 h à minuit.",
        },
      },
      {
        question: "¿Qué mensaje corresponde a la frase «Para hacer deporte en tu tiempo libre»?",
        options: [
          "E (Nuevos modelos para tu hogar.)",
          "G (¿Necesitas una bici? Modelos de paseo y de montaña.)",
          "F (La película favorita de todos los niños.)",
          "J (Habitación para estudiantes.)",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الإعلان G يعرض تأجير دراجات هوائية للنزهة أو الجبال بمقابل 16 يورو شهرياً.",
          es: "El anuncio G ofrece bicicletas de paseo y de montaña para practicar ciclismo en tu tiempo libre.",
          en: "Ad G offers city and mountain bikes for riding in your free time.",
          fr: "L'annonce G propose des vélos de ville et VTT pour le sport et les loisirs.",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-10",
    level: "A1",
    category: "Anuncios · Tarea 3",
    title: "Restaurantes y cafeterías",
    estimatedMinutes: 8,
    text: `Relacione a cada persona con el restaurante o cafetería adecuado (A es el ejemplo).

A. Hamburguesas y bocadillos (Ejemplo: «Queremos salir a comer después de clase; no tenemos mucho dinero porque somos estudiantes.»)
Fríos y calientes, ofertas especiales durante la semana. Estamos cerca de la Universidad. El menú incluye bebida no alcohólica.

B. Cafetería El Carmen
En el parque de La Alameda, abrimos todos los días, desde las 7 de la mañana. Prensa nacional e internacional.

C. Comida tradicional
Especialidad en platos regionales. Cerramos los fines de semana.

D. Salones
Amplios salones para todo tipo de fiestas y celebraciones. Preparamos desayunos, comidas, meriendas y cenas.

E. Televisiones con gran pantalla
Pasa una tarde inolvidable en la mejor compañía; tenemos televisiones de gran pantalla. Los fines de semana, precios más baratos.

F. Vegetariano “La Lechuga”
Productos frescos y naturales, recién recogidos. Nuevos menús. Abrimos los domingos.

G. Marisquería “La Gamba de Oro”
Pescados frescos todos los días de la semana. Frente al puerto, en la playa de La Victoria.

H. Citas y encuentros
Música en vivo por la noche; el ambiente ideal para venir con tu pareja. Menú especial para el día de los enamorados.

I. Para niños “Los Pitufos”
Todas las tardes puedes pasar un momento agradable con toda la familia. Salas de juegos para niños y bebidas variadas.

J. Discoteca
Un lugar de fiesta para todas las noches de la semana; la música más divertida con la que bailar hasta las tres de la mañana.`,
    glossary: [
      { word: "prensa", meaning: { ar: "الصحافة والصحف", es: "periódicos y revistas", en: "press / newspapers", fr: "presse / journaux" } },
      { word: "pareja", meaning: { ar: "شريك / خطيبة أو زوجة", es: "persona con la que se tiene una relación sentimental", en: "partner / couple", fr: "partenaire / couple" } },
      { word: "merienda", meaning: { ar: "وجبة خفيفة بعد الظهر", es: "comida ligera que se toma por la tarde", en: "afternoon snack", fr: "goûter" } },
      { word: "recién recogidos", meaning: { ar: "طازجة ومقطوفة حديثاً", es: "cosechados hace muy poco tiempo", en: "freshly picked", fr: "fraîchement cueillis" } },
    ],
    questions: [
      {
        question: "«Voy a llevar a mi novia a cenar a un sitio romántico; es nuestro aniversario.» ¿Qué anuncio elige?",
        options: [
          "D. Salones",
          "H. Citas y encuentros",
          "J. Discoteca",
          "C. Comida tradicional",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في الإعلان H موسيقى حية مساءً وأجواء مثالية للثنائي وقائمة خاصة بعيد الحب.",
          es: "«Citas y encuentros» (H) ofrece música en vivo por la noche y el ambiente ideal para venir con tu pareja.",
          en: "Ad H ('Citas y encuentros') features live evening music and a romantic setting for couples.",
          fr: "L'annonce H propose de la musique en direct et un cadre romantique idéal pour un couple.",
        },
      },
      {
        question: "«Me gusta desayunar en un sitio tranquilo, leer el periódico y tomar un café al aire libre.»",
        options: [
          "B. Cafetería El Carmen",
          "C. Comida tradicional",
          "G. Marisquería “La Gamba de Oro”",
          "E. Televisiones con gran pantalla",
        ],
        correctIndex: 0,
        explanation: {
          ar: "مقهى إل كارمن (B) يقع داخل الحديقة (في الهواء الطلق)، ويفتح من السابعة صباحاً ويوفر صحفاً محلية ودولية.",
          es: "La Cafetería El Carmen (B) está en el parque de La Alameda (aire libre), abre desde las 7 y tiene prensa.",
          en: "Cafetería El Carmen (B) is in a park (open air), opens at 7 a.m., and provides newspapers.",
          fr: "La Cafetería El Carmen (B) est dans un parc, ouvre dès 7 h et propose la presse.",
        },
      },
      {
        question: "«Mis amigos y yo vamos a ir a ver el fútbol juntos mientras bebemos unas cervezas.»",
        options: [
          "J. Discoteca",
          "E. Televisiones con gran pantalla",
          "D. Salones",
          "I. Para niños “Los Pitufos”",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الإعلان E يوفّر شاشات تلفاز عملاقة لمشاهدة المباريات مع الأصدقاء.",
          es: "El local E destaca sus «televisiones de gran pantalla», ideal para ver partidos de fútbol con amigos.",
          en: "Venue E offers big-screen TVs ('televisiones de gran pantalla'), ideal for watching football.",
          fr: "L'annonce E dispose de télévisions grand écran, parfaites pour voir le foot entre amis.",
        },
      },
      {
        question: "«El fin de semana siempre salimos con los niños a merendar, a beber un refresco o tomar chocolate caliente.»",
        options: [
          "I. Para niños “Los Pitufos”",
          "D. Salones",
          "F. Vegetariano “La Lechuga”",
          "H. Citas y encuentros",
        ],
        correctIndex: 0,
        explanation: {
          ar: "في الإعلان I «لوس بيتوفوس» قاعات ألعاب للأطفال ومشروبات متنوعة للعائلات كل مساء.",
          es: "El local I («Los Pitufos») está pensado para familias y tiene salas de juegos para niños y bebidas variadas.",
          en: "Ad I ('Los Pitufos') has playrooms for children and varied drinks for families in the afternoon.",
          fr: "L'annonce I (« Los Pitufos ») propose des salles de jeux pour enfants et des boissons variées.",
        },
      },
      {
        question: "«Cumplo cuarenta años. Quiero hacer una comida con muchos amigos en un restaurante.»",
        options: [
          "C. Comida tradicional",
          "D. Salones",
          "G. Marisquería “La Gamba de Oro”",
          "B. Cafetería El Carmen",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الإعلان D يقدّم قاعات واسعة (Amplios salones) لجميع أنواع الحفلات والاحتفالات ويُعد وجبات الغداء والعشاء.",
          es: "El anuncio D ofrece «amplios salones para todo tipo de fiestas y celebraciones».",
          en: "Ad D offers spacious dining halls ('amplios salones') for parties and group celebrations.",
          fr: "L'annonce D propose de grandes salles pour les fêtes et repas de groupe.",
        },
      },
      {
        question: "«No nos gusta la carne ni el pescado, pero nos encanta la verdura.»",
        options: [
          "G. Marisquería “La Gamba de Oro”",
          "C. Comida tradicional",
          "F. Vegetariano “La Lechuga”",
          "A. Hamburguesas y bocadillos",
        ],
        correctIndex: 2,
        explanation: {
          ar: "المطعم النباتي «لا ليتشوغا» (F) يقدّم منتجات طازجة وطبيعية بدون لحوم أو أسماك.",
          es: "El Restaurante vegetariano «La Lechuga» (F) ofrece productos frescos y naturales sin carne ni pescado.",
          en: "Vegetarian restaurant 'La Lechuga' (F) specializes in fresh vegetables with no meat or fish.",
          fr: "Le restaurant végétarien « La Lechuga » (F) propose des produits frais sans viande ni poisson.",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-11",
    level: "A1",
    category: "Ofertas de empleo · Tarea 3",
    title: "Anuncios de trabajo",
    estimatedMinutes: 8,
    text: `Relacione cada perfil con la oferta de trabajo adecuada (A es el ejemplo).

A. Abogado (Ejemplo: «Este año acabo de licenciarme en Derecho y también me gustan mucho las lenguas.»)
Empresa de productos de alimentación con tiendas en el extranjero necesita abogado con conocimientos de idiomas.

B. Médico
El Hospital de las Luces necesita un médico de familia para visitar a domicilio a nuestros pacientes y realizar consultas a los enfermos del hospital.

C. Camarero
Se necesitan camareros para los fines de semana en el bar “La Perla”. Horario de trabajo: solo tardes.

D. Guía
Necesitamos guía turístico para visitar los principales monumentos de la ciudad con grupos de turistas extranjeros. Imprescindible hablar inglés.

E. Secretaria
Necesitamos secretaria de dirección para empresa de turismo. Imprescindible conocer programas informáticos y hablar idiomas.

F. Taxista
Se necesitan conductores de taxi con coche propio y 2 años de experiencia con carnet de conducir B1. Zona del aeropuerto.

G. Estrella de cine
Buscamos a la protagonista de nuestra próxima película. Si te gusta el mundo del cine, puedes llegar a ser una estrella.

H. Cajeros/as
Por la próxima apertura de supermercado, necesitamos cajeros/as. Trabajo 5 días a la semana, en horario de mañana o tarde.

I. Profesor
Academia “El Suspense”. Buscamos profesores para todas las asignaturas de primaria y secundaria.

J. Dependiente
Necesitamos chicos/as jóvenes como dependientes en tienda de ropa juvenil. No es necesario tener experiencia.`,
    glossary: [
      { word: "imprescindible", meaning: { ar: "ضروري للغاية / لا غنى عنه", es: "totalmente necesario", en: "essential / required", fr: "indispensable" } },
      { word: "asignaturas", meaning: { ar: "مواد دراسية", es: "materias que se estudian en el colegio", en: "school subjects", fr: "matières scolaires" } },
      { word: "atascos", meaning: { ar: "اختناقات مرورية", es: "muchos coches parados en la calle", en: "traffic jams", fr: "embouteillages" } },
      { word: "fines de semana", meaning: { ar: "عطلات نهاية الأسبوع", es: "sábados y domingos", en: "weekends", fr: "week-ends" } },
    ],
    questions: [
      {
        question: "«Me gusta enseñar a niños y adolescentes, sobre todo, me gusta hacer con ellos ejercicios de matemáticas y problemas.»",
        options: [
          "D. Guía",
          "I. Profesor",
          "B. Médico",
          "E. Secretaria",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تبحث أكاديمية «إل سوسبينسي» (I) عن أساتذة لجميع مواد المرحلتين الابتدائية والثانوية.",
          es: "La academia (I) busca «profesores para todas las asignaturas de primaria y secundaria» (niños y adolescentes).",
          en: "The academy in ad I needs teachers for all primary and secondary school subjects.",
          fr: "L'annonce I recherche des professeurs pour le primaire et le secondaire.",
        },
      },
      {
        question: "«Creo que lo más bonito de mi trabajo es pasar todo el día en las calles de la ciudad, no estar en una oficina quieto y conocer a mucha gente, pero no me gustan los semáforos y los atascos.»",
        options: [
          "F. Taxista",
          "D. Guía",
          "C. Camarero",
          "H. Cajeros/as",
        ],
        correctIndex: 0,
        explanation: {
          ar: "العمل في شوارع المدينة طوال اليوم والانزعاج من إشارات المرور والازدحام يخص سائق التاكسي (F).",
          es: "Trabajar conduciendo por las calles entre semáforos y atascos corresponde a «Taxista» (F).",
          en: "Driving through city streets and dealing with traffic lights and jams matches 'Taxista' (F).",
          fr: "Circuler en ville entre feux rouges et embouteillages correspond au poste de chauffeur de taxi (F).",
        },
      },
      {
        question: "«Como estudio, tengo los fines de semana libres y quiero ganar un poco de dinero para mis gastos.»",
        options: [
          "H. Cajeros/as",
          "C. Camarero",
          "J. Dependiente",
          "E. Secretaria",
        ],
        correctIndex: 1,
        explanation: {
          ar: "إعلان النادل (C) يطلب موظفين لعطلات نهاية الأسبوع فقط وفي فترة المساء، مما يناسب الطالب.",
          es: "El bar «La Perla» (C) busca camareros «para los fines de semana» y «solo tardes», ideal para un estudiante.",
          en: "Waiter/waitress (C) is specifically for weekends ('fines de semana') in the afternoon.",
          fr: "L'offre de serveur (C) est uniquement pour les week-ends l'après-midi.",
        },
      },
      {
        question: "«Estudio arte dramático, de vez en cuando hago alguna obra de teatro, pero mi máximo deseo es poder trabajar algún día con un director famoso y ganar un Goya… o un Óscar.»",
        options: [
          "G. Estrella de cine",
          "I. Profesor",
          "D. Guía",
          "J. Dependiente",
        ],
        correctIndex: 0,
        explanation: {
          ar: "طالبة التمثيل التي تحلم بالسينما وجائزة غويا أو أوسكار تختار إعلان البحث عن بطلة الفيلم القادم (G).",
          es: "La oferta G busca «a la protagonista de nuestra próxima película» para quien sueña con el cine.",
          en: "Ad G looks for the star actress of an upcoming film ('Estrella de cine').",
          fr: "L'annonce G recherche l'actrice principale d'un prochain film.",
        },
      },
      {
        question: "«Me gusta mucho el mundo de la moda, siempre veo revistas para saber qué pantalones o qué camisas se llevan.»",
        options: [
          "H. Cajeros/as",
          "J. Dependiente",
          "E. Secretaria",
          "C. Camarero",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الإعلان J يبحث عن بائعين شباب في متجر ملابس شبابية (tienda de ropa juvenil).",
          es: "El puesto de «Dependiente» (J) es para una «tienda de ropa juvenil», ideal para quien ama la moda.",
          en: "Sales assistant (J) is for a youth clothing store, suited to someone interested in fashion.",
          fr: "Le poste de vendeur (J) concerne un magasin de vêtements pour jeunes.",
        },
      },
      {
        question: "«Me encanta trabajar en una oficina, escribir cartas y correos electrónicos en el ordenador, en español y, a veces, en alemán, otras, en inglés.»",
        options: [
          "D. Guía",
          "E. Secretaria",
          "I. Profesor",
          "B. Médico",
        ],
        correctIndex: 1,
        explanation: {
          ar: "إعلان السكرتيرة (E) يشترط معرفة برامج الحاسوب والتحدث باللغات والعمل في مكتب شركة سياحة.",
          es: "La oferta de «Secretaria» (E) exige «conocer programas informáticos y hablar idiomas» en una oficina.",
          en: "Secretary (E) requires computer software skills and foreign languages in an office.",
          fr: "Le poste de secrétaire (E) exige la maîtrise de l'informatique et des langues.",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-12",
    level: "A1",
    category: "Tiempo libre · Tarea 3",
    title: "Lugares de ocio y tiempo libre",
    estimatedMinutes: 8,
    text: `Relacione cada comentario con el lugar o actividad de ocio correspondiente (A es el ejemplo).

A. Piscinas (Ejemplo: «Como no tenemos playa y a mí me gusta nadar, los fines de semana voy y paso allí todo el día con mis hijos.»)
Las piscinas de tu ciudad tienen todo lo que necesitas. Abiertas desde las 12 del mediodía, con zonas de juego especiales para niños.

B. Biblioteca
De lunes a sábado, desde las 9 de la mañana a las 8 de la tarde, puedes leer las obras de los grandes autores de la literatura universal, sin pagar, totalmente gratis.

C. Discoteca
Para bailar toda la noche, con la mejor música actual, desde las 9 de la noche hasta las 4 de la madrugada. Solo cerramos los lunes.

D. Cine
Las películas más divertidas, las que más te gustan, ahora muy cerca de ti. Nuevos horarios. El miércoles, día del espectador, las entradas a mitad de precio.

E. Circo
Toda la emoción del circo, el mayor espectáculo del mundo llega a tu ciudad. Leones, payasos, tigres…, todo pensado para la diversión de toda la familia.

F. Exposición
Abierto de martes a domingo, de 10 de la mañana a 8 de la tarde. Exposiciones de obras de arte y pinturas de los mejores artistas del país.

G. Comedia
La comedia más vista en España llega ahora a tu ciudad. Con los mejores actores del momento, vas a pasar dos horas de amor y de humor.

H. Meriendas
Ven a merendar con tu familia a nuestros jardines. Servicio de bar, cafetería y restaurante todos los fines de semana del año.

I. Juegos para niños
Los pequeños se divierten en la piscina de bolas, con los dibujos y pinturas, los muñecos, y los coches.

J. Fútbol
El próximo sábado, a las 9 de la noche, los dos mejores equipos del campeonato juegan el partido más importante de la temporada.`,
    glossary: [
      { word: "gratis", meaning: { ar: "مجاناً", es: "sin tener que pagar dinero", en: "free (of charge)", fr: "gratuit" } },
      { word: "a mitad de precio", meaning: { ar: "بنصف السعر", es: "pagando el 50 % menos", en: "at half price", fr: "à moitié prix" } },
      { word: "temporada", meaning: { ar: "موسم رياضي", es: "período anual de competiciones", en: "season", fr: "saison" } },
      { word: "en directo", meaning: { ar: "بشكل مباشر (في الملعب)", es: "presencialmente, en el momento real", en: "live / in person", fr: "en direct / sur place" } },
    ],
    questions: [
      {
        question: "«Cuando no puedo ir al campo lo veo por la tele, pero es mucho más emocionante verlo en directo.»",
        options: [
          "E. Circo",
          "J. Fútbol",
          "G. Comedia",
          "C. Discoteca",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الذهاب إلى الملعب (campo) لمشاهدة المباراة مباشرةً يرتبط بإعلان كرة القدم (J) وأهم مباراة في الموسم.",
          es: "Habla de ir al campo a ver un partido en directo, que corresponde al anuncio J («Fútbol»).",
          en: "Going to the stadium ('campo') to watch the match live corresponds to ad J ('Fútbol').",
          fr: "Aller au stade voir le match en direct correspond à l'annonce J (« Fútbol »).",
        },
      },
      {
        question: "«Quiero salir esta noche después de cenar para tomar una copa.»",
        options: [
          "C. Discoteca",
          "H. Meriendas",
          "B. Biblioteca",
          "D. Cine",
        ],
        correctIndex: 0,
        explanation: {
          ar: "السهر بعد العشاء ليلاً يناسب الديسكو (C) المفتوح من 9 مساءً حتى 4 فجراً.",
          es: "La discoteca (C) abre por la noche, «desde las 9 de la noche hasta las 4 de la madrugada».",
          en: "Going out at night after dinner matches the nightclub ('Discoteca', C).",
          fr: "Sortir le soir après le dîner correspond à la discothèque (C).",
        },
      },
      {
        question: "«Al salir del colegio me llevo al niño a jugar un rato, pero en invierno, como hace frío, no lo puedo llevar al parque.»",
        options: [
          "H. Meriendas",
          "I. Juegos para niños",
          "E. Circo",
          "A. Piscinas",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في الإعلان I منطقة ألعاب داخلية للأطفال (حوض كرات، رسم، دمى) مناسبة في الشتاء بدلاً من الحديقة.",
          es: "«Juegos para niños» (I) es un espacio cerrado con piscina de bolas, dibujos y muñecos para jugar cuando hace frío.",
          en: "Indoor play center (I) has a ball pit, drawings, and toys—ideal when it is too cold for the park.",
          fr: "L'espace de jeux couvert pour enfants (I) est idéal quand il fait trop froid pour le parc.",
        },
      },
      {
        question: "«Tengo poco dinero para comprar libros, por eso todas las tardes voy un rato.»",
        options: [
          "F. Exposición",
          "B. Biblioteca",
          "D. Cine",
          "G. Comedia",
        ],
        correctIndex: 1,
        explanation: {
          ar: "المكتبة (B) تتيح قراءة أعمال كبار المؤلفين مجاناً تماماً من 9 صباحاً حتى 8 مساءً.",
          es: "En la Biblioteca (B) puedes leer grandes obras «sin pagar, totalmente gratis» hasta las 8 de la tarde.",
          en: "The Library (B) lets you read books completely free of charge until 8 p.m.",
          fr: "La bibliothèque (B) permet de lire gratuitement jusqu'à 20 h.",
        },
      },
      {
        question: "«Este domingo quiero ir a ver los cuadros de Antonio López; seguro que, si vienes conmigo, te gustan.»",
        options: [
          "B. Biblioteca",
          "G. Comedia",
          "F. Exposición",
          "E. Circo",
        ],
        correctIndex: 2,
        explanation: {
          ar: "لمشاهدة اللوحات (cuadros) يوم الأحد، نختار المعرض الفني (F) المفتوح من الثلاثاء إلى الأحد.",
          es: "«Exposición» (F) abre los domingos y muestra «obras de arte y pinturas de los mejores artistas del país».",
          en: "'Exposición' (F) is open on Sundays and showcases paintings by top national artists.",
          fr: "L'exposition (F) est ouverte le dimanche et présente des tableaux des meilleurs artistes.",
        },
      },
      {
        question: "«¿Por qué no vamos el día que es más barato? Ponen Babosas IV, te va a encantar.»",
        options: [
          "D. Cine",
          "G. Comedia",
          "C. Discoteca",
          "J. Fútbol",
        ],
        correctIndex: 0,
        explanation: {
          ar: "إعلان السينما (D) يوضح أن يوم الأربعاء هو يوم المشاهد وتكون التذاكر فيه بنصف السعر.",
          es: "El Cine (D) señala que «el miércoles, día del espectador, las entradas a mitad de precio».",
          en: "The cinema (D) has half-price tickets on Wednesdays ('día del espectador').",
          fr: "Le cinéma (D) propose des places à moitié prix le mercredi.",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-13",
    level: "A1",
    category: "Compras · Tarea 3",
    title: "Productos del supermercado",
    estimatedMinutes: 8,
    text: `Relacione la necesidad de cada comprador con la sección del supermercado correspondiente (A es el ejemplo).

A. Filete de ternera (Ejemplo: «Voy a salir de excursión y quiero hacer unas tortillas y algún bocadillo de carne.»)
Con la compra de 2 kilos, regalamos una docena de huevos. Solo esta semana, a 7 €/kilo.

B. Frutas
Naranjas, manzanas, peras. Precios especiales. Ideales para hacer zumos naturales o mermeladas. Máxima calidad al mejor precio.

C. Quesos
Nacionales y extranjeros de todos los tipos, para bocadillos, ensaladas, postres y todo tipo de recetas. Este mes, grandes descuentos si compras 1 kilo.

D. Helados
Ahora que se acerca el verano, nuestros frigoríficos te ofrecen helados de todos los sabores: chocolate, vainilla, naranja, mango, limón.

E. Limpieza
Productos de limpieza para el hogar. Primeras marcas, calidad y buen precio. Detergentes, jabones, todo lo que necesitas para tener tu casa limpia y perfecta.

F. Pescado
Fresco y congelado, siempre elegimos el mejor. Del mar a su mesa. Amplia variedad de mariscos y de pescados en conserva.

G. Productos de higiene
Gran selección de productos de higiene. Gel de ducha y baño, champú y cepillos de dientes con el 10% de descuento.

H. Chocolate y dulces
Para regalar, para celebrar una fiesta, para endulzar tu vida. Prueba nuestros nuevos bombones de chocolate.

I. Lácteos
Leche entera, desnatada y semidesnatada, pero también puede encontrar yogures de todos los sabores y para todas las edades.

J. Horno de pan
Pan del día, recién hecho, tartas y bollería fina.`,
    glossary: [
      { word: "tostadas", meaning: { ar: "شرائح خبز محمصة", es: "rebanadas de pan tostado para el desayuno", en: "toast", fr: "tartines grillées" } },
      { word: "fregar", meaning: { ar: "مسح الأرضية أو غسلها", es: "limpiar el suelo o los platos con agua", en: "to mop / scrub", fr: "laver (le sol / la vaisselle)" } },
      { word: "mariscos", meaning: { ar: "مأكولات بحرية", es: "animales del mar como gambas o mejillones", en: "seafood / shellfish", fr: "fruits de mer" } },
      { word: "zumo", meaning: { ar: "عصير", es: "líquido que se saca de la fruta", en: "juice", fr: "jus" } },
    ],
    questions: [
      {
        question: "«Ya solo me falta ir a la panadería para preparar mañana tostadas en el desayuno.»",
        options: [
          "I. Lácteos",
          "J. Horno de pan",
          "C. Quesos",
          "B. Frutas",
        ],
        correctIndex: 1,
        explanation: {
          ar: "لشراء الخبز الطازج وإعداد الخبز المحمص يذهب إلى قسم المخبز «Horno de pan» (J).",
          es: "La panadería en el supermercado es la sección J («Horno de pan: Pan del día, recién hecho»).",
          en: "The bakery section for fresh bread is J ('Horno de pan').",
          fr: "La boulangerie du supermarché correspond au rayon J (« Horno de pan »).",
        },
      },
      {
        question: "«Tengo una cena de cumpleaños y quiero llevar de regalo algo dulce.»",
        options: [
          "H. Chocolate y dulces",
          "D. Helados",
          "C. Quesos",
          "J. Horno de pan",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يذكر الإعلان H: «للإهداء، للاحتفال بحفلة، لتحلية حياتك» مع شوكولاتة البونبون الجديدة.",
          es: "La sección H («Chocolate y dulces») indica expresamente: «Para regalar, para celebrar una fiesta».",
          en: "Section H ('Chocolate y dulces') is specifically advertised for gifts and parties.",
          fr: "Le rayon H (« Chocolate y dulces ») est recommandé pour offrir et fêter un anniversaire.",
        },
      },
      {
        question: "«Este fin de semana, además de barrer y fregar toda la casa, tengo que poner una lavadora.»",
        options: [
          "G. Productos de higiene",
          "E. Limpieza",
          "I. Lácteos",
          "F. Pescado",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الغسيل ومسح المنزل يحتاجان إلى المنظفات والصابون في قسم «Limpieza» (E).",
          es: "Para limpiar la casa y poner la lavadora se necesitan detergentes y jabones del hogar («Limpieza», E).",
          en: "Cleaning the house and doing laundry requires detergents from section E ('Limpieza').",
          fr: "Le ménage et la lessive nécessitent les produits d'entretien du rayon E (« Limpieza »).",
        },
      },
      {
        question: "«Estoy cansado de comer carne; todos los días como algo de carne, una hamburguesa, un filete, por eso quiero preparar algo diferente: trucha, merluza, no sé, tal vez unas gambas.»",
        options: [
          "A. Filete de ternera",
          "F. Pescado",
          "C. Quesos",
          "B. Frutas",
        ],
        correctIndex: 1,
        explanation: {
          ar: "التروتة والنازلي والجمبري كلها أسماك ومأكولات بحرية، وتوجد في قسم الأسماك «Pescado» (F).",
          es: "La trucha, la merluza y las gambas son pescados y mariscos, disponibles en la sección F («Pescado»).",
          en: "Trout, hake, and prawns are fish and seafood found in section F ('Pescado').",
          fr: "La truite, le merlu et les crevettes se trouvent au rayon poissonnerie (F).",
        },
      },
      {
        question: "«Me gusta preparar mis propios zumos por la mañana, para el desayuno.»",
        options: [
          "I. Lácteos",
          "B. Frutas",
          "D. Helados",
          "H. Chocolate y dulces",
        ],
        correctIndex: 1,
        explanation: {
          ar: "قسم الفواكه (B) يذكر أن البرتقال والتفاح والإجاص مثالية لصنع العصائر الطبيعية.",
          es: "La sección B («Frutas») señala que naranjas, manzanas y peras son «ideales para hacer zumos naturales».",
          en: "Section B ('Frutas') highlights oranges, apples, and pears as ideal for making fresh juices.",
          fr: "Le rayon B (« Frutas ») précise que ces fruits sont idéaux pour faire des jus naturels.",
        },
      },
      {
        question: "«Me gusta muy frío; después de comer, siempre tomo uno, no importa si hace frío o calor. Lo tomo todo el año.»",
        options: [
          "D. Helados",
          "H. Chocolate y dulces",
          "I. Lácteos",
          "G. Productos de higiene",
        ],
        correctIndex: 0,
        explanation: {
          ar: "التحلية الباردة جداً التي تُؤكل بعد الغداء من نكهات مختلفة هي المثلجات «Helados» (D).",
          es: "Lo que se toma muy frío después de comer de distintos sabores son los «Helados» (D).",
          en: "A very cold treat eaten after lunch in various flavors refers to ice cream ('Helados', D).",
          fr: "Ce dessert très froid dégusté après le repas correspond aux glaces (« Helados », D).",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-14",
    level: "A1",
    category: "Tabla semanal · Tarea 4",
    title: "Menú de la semana de Fernando",
    estimatedMinutes: 7,
    text: `MENÚ DE LA SEMANA (27-31 de agosto de 2012)
Ejemplo: Fernando hace paella el jueves.

• LUNES
  - Desayuno: café con leche
  - Comida: 1.º huevos fritos · 2.º hamburguesa
  - Cena: 1.º sopa de pescado · Postre: fruta

• MARTES
  - Desayuno: café solo
  - Comida: 1.º tortilla · 2.º carne
  - Cena: 1.º verdura · 2.º pescado

• MIÉRCOLES
  - Desayuno: té
  - Comida: 1.º espaguetis · 2.º pescado
  - Cena: 1.º sopa de verduras · 2.º hamburguesa

• JUEVES
  - Desayuno: café con leche
  - Comida: 1.º ensalada · 2.º paella de pollo
  - Cena: 1.º ensalada de arroz · Postre: fruta

• VIERNES
  - Desayuno: café cortado
  - Comida: 1.º verdura · 2.º carne
  - Cena: 1.º sándwich · Postre: helado`,
    glossary: [
      { word: "café cortado", meaning: { ar: "قهوة مع قليل من الحليب", es: "café con un poco de leche", en: "espresso with a dash of milk", fr: "café noisette" } },
      { word: "a mediodía", meaning: { ar: "عند الظهر (وقت الغداء)", es: "a la hora de la comida", en: "at midday / lunchtime", fr: "à midi" } },
      { word: "de primero / de segundo", meaning: { ar: "كطبق أول / كطبق ثانٍ", es: "el primer plato o el segundo plato del menú", en: "for the starter / main course", fr: "en entrée / en plat principal" } },
      { word: "postre", meaning: { ar: "التحلية بعد الأكل", es: "plato dulce o fruta al final de la comida", en: "dessert", fr: "dessert" } },
    ],
    questions: [
      {
        question: "De primero, el martes a mediodía come…",
        options: [
          "espaguetis.",
          "tortilla.",
          "carne.",
          "verdura.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يوم الثلاثاء في وجبة الغداء (a mediodía)، الطبق الأول هو التورتيا (tortilla) والطبق الثاني هو اللحم.",
          es: "En la fila de Comida del Martes, el primer plato es «tortilla» (y de segundo, carne).",
          en: "On Tuesday for lunch ('Comida'), the first course is 'tortilla.'",
          fr: "Le mardi midi, le premier plat est une omelette (« tortilla »).",
        },
      },
      {
        question: "Antes del postre, Fernando el jueves cena…",
        options: [
          "ensalada de arroz.",
          "paella de pollo.",
          "sopa de verduras.",
          "fruta.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يوم الخميس في العشاء يتناول سلطة الأرز (ensalada de arroz) ثم الفاكهة كتحلية.",
          es: "El jueves en la Cena aparece «ensalada de arroz» antes de la fruta (el postre).",
          en: "On Thursday for dinner, before dessert (fruit), he has rice salad ('ensalada de arroz').",
          fr: "Le jeudi soir, avant le dessert (fruit), il dîne d'une salade de riz.",
        },
      },
      {
        question: "Completa la frase: «La ___ se hace con verduras.»",
        options: [
          "paella",
          "tortilla",
          "sopa",
          "ensalada",
        ],
        correctIndex: 2,
        explanation: {
          ar: "في عشاء يوم الأربعاء يوجد حساء الخضار (sopa de verduras)، لذا فكلمة «sopa» هي المكملة الصحيحة مع أداة التعريف «La».",
          es: "El miércoles cena «sopa de verduras», por eso la frase correcta es «La sopa se hace con verduras».",
          en: "On Wednesday dinner he has vegetable soup ('sopa de verduras').",
          fr: "Le mercredi soir, il mange de la soupe de légumes (« sopa de verduras »).",
        },
      },
      {
        question: "Fernando cena sopa ___ veces.",
        options: [
          "tres",
          "cuatro",
          "dos",
          "cinco",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يتناول الحساء في العشاء مرتين: يوم الإثنين (حساء السمك) ويوم الأربعاء (حساء الخضار).",
          es: "Cena sopa dos veces: el lunes («sopa de pescado») y el miércoles («sopa de verduras»).",
          en: "He has soup for dinner twice: Monday (fish soup) and Wednesday (vegetable soup).",
          fr: "Il dîne de la soupe deux fois : lundi et mercredi.",
        },
      },
      {
        question: "Fernando desayuna lo mismo el…",
        options: [
          "lunes y el martes.",
          "lunes y el jueves.",
          "martes y el viernes.",
          "miércoles y el viernes.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يتناول قهوة بالحليب (café con leche) في الفطور يومي الإثنين والخميس.",
          es: "Tanto el lunes como el jueves desayuna «café con leche».",
          en: "He has the same breakfast ('café con leche') on Monday and Thursday.",
          fr: "Il prend le même petit-déjeuner (« café con leche ») le lundi et le jeudi.",
        },
      },
      {
        question: "De segundo, Fernando el martes cena…",
        options: [
          "carne.",
          "verdura.",
          "pescado.",
          "hamburguesa.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "في عشاء يوم الثلاثاء الطبق الأول خضار والطبق الثاني سمك (pescado).",
          es: "El martes cena de primero verdura y de segundo «pescado».",
          en: "Tuesday's dinner second course is fish ('pescado').",
          fr: "Le mardi soir, le deuxième plat est du poisson (« pescado »).",
        },
      },
      {
        question: "Dos días, a mediodía, come…",
        options: [
          "huevos fritos.",
          "paella.",
          "carne.",
          "espaguetis.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يتناول اللحم (carne) في وجبة الغداء يومين في الأسبوع: الثلاثاء والجمعة.",
          es: "A mediodía come «carne» dos días de la semana: el martes y el viernes.",
          en: "He eats meat ('carne') for lunch on two days: Tuesday and Friday.",
          fr: "Il mange de la viande (« carne ») deux midis : le mardi et le vendredi.",
        },
      },
    ],
  },
  {
    id: "read-a1-dele-15",
    level: "A1",
    category: "Horario de trenes · Tarea 4",
    title: "Horario de trenes (Ciudad Real – Sevilla)",
    estimatedMinutes: 8,
    text: `HORARIO DE TRENES · Ciudad Real – Sevilla
Ejemplo: Los sábados no se puede viajar en el Regional.

1. EXPRESO | Salida: 07:51 | Llegada: 09:35
   Días de circulación: Diario, del 13-12 al 03-04. No sale el 25-12 ni el 01-01.
   Paradas: Puertollano, Córdoba
   Precio: Turista 36,70 € · Primera 45,55 €
   Servicios: Bar-Cafetería

2. AVE | Salida: 07:19 | Llegada: 09:05
   Días de circulación: De lunes a sábado, del 13-02 al 12-12.
   Paradas: Córdoba
   Precio: Turista 52,90 € · Primera 79,90 €
   Servicios: Restaurante, Vídeo, Música, Bar-Cafetería, Aire acondicionado

3. INTERCITY | Salida: 10:57 | Llegada: 13:07
   Días de circulación: Viernes, sábado y domingo, del 19-09 al 06-07.
   Paradas: Puertollano, Córdoba
   Precio: Turista 41,20 € · Primera 53,50 €
   Servicios: Vídeo, Música, Cafetería, Aire acondicionado

4. TALGO | Salida: 12:05 | Llegada: 14:15
   Días de circulación: Fines de semana y festivos, del 03-06 al 14-09.
   Paradas: Puertollano, Córdoba
   Precio: Turista 46,30 € · Primera 55,15 €
   Servicios: Restaurante, Vídeo, Música, Cafetería, Aire acondicionado

5. AVE | Salida: 13:20 | Llegada: 15:05
   Días de circulación: Diario, del 02-01 al 30-12.
   Paradas: Directo
   Precio: Turista 54,25 € · Primera 82,30 €
   Servicios: Restaurante, Vídeo, Música, Bar-Cafetería, Aire acondicionado

6. INTERCITY | Salida: 19:50 | Llegada: 22:01
   Días de circulación: Diario.
   Paradas: Puertollano, Córdoba
   Precio: Turista 41,20 € · Primera 53,50 €
   Servicios: Vídeo, Música, Cafetería, Aire acondicionado

7. REGIONAL | Salida: 22:51 | Llegada: 01:22
   Días de circulación: De domingo a viernes, del 04-04 al 12-12.
   Paradas: Puertollano, Córdoba
   Precio: Turista 33,20 € · Primera 37,85 €
   Servicios: Vídeo, Cafetería, Aire acondicionado`,
    glossary: [
      { word: "salida / llegada", meaning: { ar: "المغادرة / الوصول", es: "hora a la que parte y hora a la que arriba el tren", en: "departure / arrival", fr: "départ / arrivée" } },
      { word: "paradas", meaning: { ar: "محطات التوقف", es: "estaciones intermedias donde se detiene el tren", en: "stops", fr: "arrêts" } },
      { word: "directo", meaning: { ar: "مباشر (دون توقف)", es: "que va de una ciudad a otra sin paradas", en: "nonstop / direct", fr: "direct (sans arrêt)" } },
      { word: "festivos", meaning: { ar: "أيام العطل الرسمية", es: "días de fiesta nacional o local", en: "public holidays", fr: "jours fériés" } },
    ],
    questions: [
      {
        question: "El primer día del año no se puede viajar en el…",
        options: [
          "Intercity.",
          "Expreso.",
          "Talgo.",
          "Regional.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في جدول قطار «Expreso» يُذكر أنه لا يخرج يوم 25-12 ولا يوم 01-01 (أول أيام السنة).",
          es: "El tren Expreso indica: «No sale el 25-12 ni el 01-01» (1 de enero, primer día del año).",
          en: "The Expreso schedule notes: 'Does not run on 25-12 or 01-01' (New Year's Day).",
          fr: "Le train Expreso ne circule ni le 25-12 ni le 01-01 (le premier jour de l'an).",
        },
      },
      {
        question: "Se puede pedir un menú en los trenes…",
        options: [
          "Expreso y Regional.",
          "Intercity y Talgo.",
          "AVE y Talgo.",
          "AVE y Regional.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "خدمة المطعم (Restaurante) متوفرة فقط في قطارات AVE و Talgo.",
          es: "Solo los trenes AVE y Talgo ofrecen el servicio de «Restaurante» donde pedir un menú.",
          en: "Only AVE and Talgo trains list 'Restaurante' among their onboard services.",
          fr: "Seuls les trains AVE et Talgo disposent d'un wagon-restaurant (« Restaurante »).",
        },
      },
      {
        question: "No tiene paradas el tren que sale a…",
        options: [
          "las 07:19.",
          "las 10:57.",
          "las 13:20.",
          "las 19:50.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "قطار AVE الذي يغادر الساعة 13:20 مكتوب في خانة التوقفات أنه مباشر (Directo).",
          es: "El AVE de las 13:20 indica en Paradas: «Directo», sin paradas intermedias.",
          en: "The 13:20 AVE train lists 'Directo' (nonstop) under stops.",
          fr: "Le train AVE de 13 h 20 est indiqué « Directo » (sans arrêt).",
        },
      },
      {
        question: "En primera clase, el precio más barato es el del…",
        options: [
          "Expreso (45,55 €).",
          "Intercity (53,50 €).",
          "Regional (37,85 €).",
          "Talgo (55,15 €).",
        ],
        correctIndex: 2,
        explanation: {
          ar: "سعر الدرجة الأولى في قطار Regional هو 37,85 يورو، وهو الأرخص بين جميع القطارات.",
          es: "El billete de Primera clase más económico cuesta 37,85 € y corresponde al tren Regional.",
          en: "The cheapest First Class ticket is 37.85 € on the Regional train.",
          fr: "Le tarif le moins cher en première classe est celui du Regional (37,85 €).",
        },
      },
      {
        question: "Para llegar a las nueve y cinco a Sevilla, en clase turista, pagas…",
        options: [
          "36,70 €.",
          "52,90 €.",
          "41,20 €.",
          "54,25 €.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "القطار الذي يصل الساعة 09:05 هو قطار AVE الصباحي، وتبلغ تذكرة الدرجة السياحية فيه 52,90 يورو.",
          es: "El AVE que llega a las 09:05 cuesta 52,90 € en clase Turista.",
          en: "The AVE arriving at 09:05 costs 52.90 € in Tourist class.",
          fr: "Le train AVE arrivant à 9 h 05 coûte 52,90 € en classe Touriste.",
        },
      },
      {
        question: "Todo el año se puede viajar en el tren de las…",
        options: [
          "07:51 (Expreso).",
          "13:20 (AVE).",
          "19:50 (Intercity).",
          "22:51 (Regional).",
        ],
        correctIndex: 2,
        explanation: {
          ar: "قطار Intercity الساعة 19:50 يعمل يومياً (Diario) دون أي قيود على التواريخ طوال العام.",
          es: "El Intercity de las 19:50 circula «Diario» sin limitación de fechas (el AVE de las 13:20 excluye el 01-01 y el 31-12).",
          en: "The 19:50 Intercity runs daily ('Diario') all year round without restricted dates.",
          fr: "L'Intercity de 19 h 50 circule tous les jours (« Diario ») toute l'année sans restriction.",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-1",
    level: "A2",
    category: "Correo electrónico · Tarea 2",
    title: "Oferta de trabajo en Caracas",
    estimatedMinutes: 10,
    text: `Para: santi@retemail.com
Asunto: oferta de trabajo

Hola, Santi:
Me ha hecho mucha ilusión recibir tu último correo; así que te respondo rápidamente a las preguntas que me haces sobre el trabajo en mi ciudad.

La verdad es que ahora mismo hay muchas empresas nuevas que necesitan a trabajadores como tú y como yo, ingenieros que han estudiado en Europa. Yo estoy trabajando desde que volví a Caracas y muchos de nuestros compañeros de facultad (Alba, Pablo, Andrés y Luis, ¿te acuerdas de ellos?) están en buenas empresas desde hace tiempo.

Estos días tengo mucho trabajo, voy a llamarlos por teléfono este fin de semana y el lunes te escribo diciéndote si ellos conocen alguna oferta de trabajo adecuada para ti.

Por cierto, Pablo y Alba se casaron hace dos años y han tenido un niño precioso; si, finalmente, vienes a trabajar aquí, vas a conocerlo y, además, te presento a mi marido, porque lo conocí cuando volví de Francia, hace ya tres años, ¡qué rápido pasa el tiempo!, el mismo tiempo que hace que nos despedimos y me prometiste venir a verme, pero no lo has hecho todavía. Así, si hay algún trabajo interesante y te decides, puedes cumplir tu palabra porque tengo muchas ganas de volver a verte.

Un abrazo muy fuerte,
Yolanda`,
    glossary: [
      {
        word: "hacer ilusión",
        meaning: { ar: "يسعد كثيراً / يبهج", es: "dar mucha alegría o emoción", en: "to make very happy / excited", fr: "faire très plaisir" },
      },
      {
        word: "facultad",
        meaning: { ar: "كلية جامعية", es: "centro universitario donde se estudia una carrera", en: "university faculty / school", fr: "faculté" },
      },
      {
        word: "oferta adecuada",
        meaning: { ar: "عرض عمل مناسب", es: "oportunidad apropiada para alguien", en: "suitable job offer", fr: "offre adaptée" },
      },
      {
        word: "cumplir tu palabra",
        meaning: { ar: "تفي بوعدك", es: "hacer lo que se prometió", en: "to keep your promise", fr: "tenir parole" },
      },
    ],
    questions: [
      {
        question: "Yolanda escribe a Santi para…",
        options: [
          "ofrecerle trabajo en su ciudad.",
          "informarle sobre algunos sucesos.",
          "contestar a su petición de información.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تذكر يولاندا في البداية أنها ترد على الأسئلة التي طرحها سانتي حول العمل في مدينتها.",
          es: "Al comienzo dice: «te respondo rápidamente a las preguntas que me haces sobre el trabajo en mi ciudad».",
          en: "At the beginning she writes: 'I am replying quickly to the questions you ask me about work in my city.'",
          fr: "Au début, elle écrit qu'elle répond aux questions qu'il lui pose sur le travail dans sa ville.",
        },
      },
      {
        question: "En este correo se dice que…",
        options: [
          "Yolanda ha tenido un hijo.",
          "Santi está trabajando en Francia.",
          "Yolanda y Santi estudiaron juntos.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تشير يولاندا إلى أنهما مهندسان درسا في أوروبا وتتحدث عن «زملائنا في الكلية».",
          es: "Habla de «ingenieros que han estudiado en Europa» y de «nuestros compañeros de facultad».",
          en: "She refers to 'our faculty classmates', showing they studied at university together.",
          fr: "Elle parle de « nos camarades de faculté », ce qui montre qu'ils ont étudié ensemble.",
        },
      },
      {
        question: "La semana próxima, Yolanda…",
        options: [
          "tiene mucho trabajo.",
          "vuelve a escribirle a Santi.",
          "llama por teléfono a Pablo.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تقول إنها ستتصل بأصدقائها نهاية هذا الأسبوع، وفي يوم الإثنين (الأسبوع المقبل) ستكتب لسانتي مجدداً.",
          es: "Dice que llamará este fin de semana y que «el lunes te escribo».",
          en: "She says she will call them this weekend and write to Santi on Monday (next week).",
          fr: "Elle dit qu'elle les appellera ce week-end et qu'elle lui écrira lundi.",
        },
      },
      {
        question: "Yolanda cuenta que…",
        options: [
          "sus compañeros viven en otra ciudad.",
          "se casó cuando acabó sus estudios.",
          "va a ver este fin de semana a Andrés.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تذكر أنها تعرفت على زوجها وتزوجت بعد عودتها من الدراسة في فرنسا قبل ثلاث سنوات.",
          es: "Explica que conoció a su marido cuando volvió de Francia hace tres años tras estudiar en Europa.",
          en: "She explains she met her husband when she returned from studying in France three years ago.",
          fr: "Elle raconte avoir rencontré son mari à son retour de France après ses études.",
        },
      },
      {
        question: "Yolanda y Santi no se ven desde…",
        options: [
          "hace tres años.",
          "la boda de Santi.",
          "que Yolanda trabaja.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "تقول إن نفس المدة التي مضت على عودتها من فرنسا قبل ثلاث سنوات هي المدة التي ودعا فيها بعضهما.",
          es: "Dice: «hace ya tres años... el mismo tiempo que hace que nos despedimos».",
          en: "She states they said goodbye three years ago, the same time she returned from France.",
          fr: "Elle précise qu'ils se sont dit au revoir il y a trois ans.",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-2",
    level: "A2",
    category: "Carta a una revista · Tarea 2",
    title: "Conciliar el trabajo y la familia",
    estimatedMinutes: 10,
    text: `En 1930, mi abuela fue una de las primeras mujeres que trabajó como secretaria en lo que ahora es la Comunidad de Madrid. Fue madre de familia y mujer trabajadora cuando eso no era algo normal.
Yo tengo treinta y nueve años, soy madre y, por mi trabajo, vivo entre España y México. Hace poco estuve en un curso de formación para mujeres y comprendí que aún tenemos mucho camino por delante hasta conseguir la igualdad.

Tengo un niño de cuatro años y cada día me preguntan cuándo voy a tener otro hijo. A mi marido y a mí nos gustaría poder tenerlo, pero cada vez es más difícil tener una vida personal y familiar agradable, con las obligaciones del trabajo y la vida profesional. Hasta ahora, con nuestro pequeño, hemos podido trabajar y ocuparnos de él gracias, sobre todo, a nuestros padres, sus abuelos. Sin ellos, con la madre y el padre en el trabajo, cuidar a los hijos es imposible. La verdad es que si no encuentras un colegio cerca de casa y no tienes familiares para ayudarte, piensas que lo mejor es no tener más hijos. Por eso quiero saber si las empresas van a ayudarnos y, en nuestros trabajos, nuestros jefes van a comprender que nuestros horarios de trabajo no pueden ser los mismos que para un soltero o para un trabajador sin hijos.

Elena Martín (Gijón)`,
    glossary: [
      {
        word: "igualdad",
        meaning: { ar: "المساواة", es: "mismos derechos y oportunidades", en: "equality", fr: "égalité" },
      },
      {
        word: "obligaciones",
        meaning: { ar: "التزامات / واجبات", es: "deberes o responsabilidades", en: "duties / obligations", fr: "obligations" },
      },
      {
        word: "ocuparse de",
        meaning: { ar: "الاعتناء بـ", es: "cuidar o atender a alguien", en: "to take care of", fr: "s'occuper de" },
      },
      {
        word: "horarios",
        meaning: { ar: "ساعات العمل / الجداول", es: "distribución de horas de trabajo", en: "work schedules", fr: "horaires" },
      },
    ],
    questions: [
      {
        question: "La abuela de Elena…",
        options: [
          "fue ama de casa.",
          "cuida a su hijo.",
          "trabajaba fuera de casa.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يوضح النص أن جدتها كانت من أوائل النساء اللواتي عملن كسكرتيرة خارج المنزل.",
          es: "El texto dice que en 1930 trabajó como secretaria y fue mujer trabajadora.",
          en: "The text says her grandmother worked as a secretary outside the home in 1930.",
          fr: "Le texte indique que sa grand-mère a travaillé comme secrétaire en 1930.",
        },
      },
      {
        question: "Los amigos de Elena…",
        options: [
          "recogen al niño en el colegio.",
          "no comprenden por qué no tiene más hijos.",
          "no saben que ella trabaja en México.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تذكر إيلينا أن الناس يسألونها كل يوم متى ستنجب طفلاً آخر.",
          es: "Dice que «cada día me preguntan cuándo voy a tener otro hijo».",
          en: "She says people ask her every day when she is going to have another child.",
          fr: "Elle écrit qu'on lui demande tous les jours quand elle aura un autre enfant.",
        },
      },
      {
        question: "Según el texto, en 1930 lo habitual para una mujer era…",
        options: [
          "tener muchos hijos.",
          "trabajar fuera de casa.",
          "ser ama de casa.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تشير إلى أن كون المرأة أماً وعاملة في عام 1930 لم يكن أمراً عادياً، أي أن المعتاد كان البقاء في المنزل.",
          es: "Indica que ser madre y mujer trabajadora en 1930 «no era algo normal».",
          en: "She notes that being both a mother and a working woman in 1930 was not considered normal.",
          fr: "Elle précise qu'être mère et travailler à l'extérieur en 1930 n'était pas habituel.",
        },
      },
      {
        question: "Para cuidar a su hijo, Elena y su marido…",
        options: [
          "tienen la ayuda de sus padres.",
          "trabajan en su propia casa.",
          "contratan a una cuidadora.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "تمكنا من العمل والاعتناء بطفلهما بفضل والديهما (أجداد الطفل).",
          es: "Explica que han podido ocuparse de él «gracias, sobre todo, a nuestros padres, sus abuelos».",
          en: "She explains they manage to work and care for their son thanks to their parents.",
          fr: "Elle explique qu'ils y arrivent surtout grâce à l'aide de leurs parents.",
        },
      },
      {
        question: "Elena, en esta carta, propone…",
        options: [
          "no tener hijos si se trabaja.",
          "tener un horario adecuado.",
          "no trabajar durante unos años.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تطالب الشركات والرؤساء بتفهم أن ساعات عمل الآباء لا يمكن أن تكون مثل العزاب أو من ليس لديهم أطفال.",
          es: "Pide que las empresas comprendan que sus horarios no pueden ser iguales que los de alguien sin hijos.",
          en: "She asks companies to adapt work schedules for parents with children.",
          fr: "Elle demande aux entreprises d'adapter les horaires des travailleurs ayant des enfants.",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-3",
    level: "A2",
    category: "Correo electrónico · Tarea 2",
    title: "Vacaciones en Santander",
    estimatedMinutes: 10,
    text: `Para: joaquin@clavemail.com
Asunto: información

Querido Joaquín:
Ya sé que estás muy ocupado (me escribió Alberto diciéndome que ahora estás cambiando de casa), así que no espero tu respuesta. No sé qué llevarte de regalo: solo he comprado una camiseta para tu hija y otra para ti (las dos son tradicionales de Panamá y son muy bonitas, es decir, a mí me gustan mucho y creo que a vosotros os van a gustar). Mi marido y yo estamos haciendo las maletas y pensando en el viaje desde hace varias semanas. Estos días estoy intentando terminar el curso de informática, que es muy útil para mi nuevo trabajo, pero, de todas maneras, hemos descansado un poco estos días antes de salir de vacaciones. Me dijo Fernando que ibas a buscarnos el día 10, en Santander, pero, verdaderamente, no es necesario, porque tenemos la dirección del hotel y vamos a llegar muy tarde. Nuestro avión llega a Barcelona a las 18:00 y todavía no sabemos si vamos a ir a Santander en tren o en autobús (conocemos los horarios); lo que es seguro es que vamos a encontrar el hotel fácilmente. Creo que Esperanza no va a estar en el mismo hotel que nosotros, ¿no? Llega un día antes que nosotros a Barcelona porque encontró un billete de avión muy barato, así que no sé cuándo viajará a Santander. Bueno, tengo muchas ganas de verte pronto; vamos a tener muchas horas para poder hablar de nuestras vidas, divertirnos en la playa y visitar tu ciudad.

Un beso,
Luisa`,
    glossary: [
      {
        word: "cambiar de casa",
        meaning: { ar: "الانتقال إلى منزل جديد", es: "mudarse de vivienda", en: "to move house", fr: "déménager" },
      },
      {
        word: "hacer las maletas",
        meaning: { ar: "تجهيز الحقائب", es: "preparar el equipaje para viajar", en: "to pack one's bags", fr: "faire les valises" },
      },
      {
        word: "billete",
        meaning: { ar: "تذكرة سفر", es: "pasaje para viajar en avión o tren", en: "ticket", fr: "billet" },
      },
      {
        word: "horarios",
        meaning: { ar: "مواعيد الرحلات", es: "horas de salida y llegada", en: "timetables", fr: "horaires" },
      },
    ],
    questions: [
      {
        question: "En este correo, Luisa habla del viaje que va a hacer con…",
        options: [
          "sus hijos.",
          "su marido.",
          "su familia.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تكتب لويسا: «أنا وزوجي نحضر الحقائب ونفكر في الرحلة منذ عدة أسابيع».",
          es: "Luisa dice: «Mi marido y yo estamos haciendo las maletas».",
          en: "Luisa writes: 'My husband and I are packing our bags.'",
          fr: "Luisa écrit : « Mon mari et moi sommes en train de faire les valises. »",
        },
      },
      {
        question: "Según el correo…",
        options: [
          "Alberto está cambiando de casa.",
          "el vuelo de Luisa llega a Barcelona.",
          "Fernando va a buscar a Luisa en Santander.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "توضح في الرسالة أن طائرتهما تصل إلى برشلونة الساعة السادسة مساءً (18:00).",
          es: "En el correo indica: «Nuestro avión llega a Barcelona a las 18:00».",
          en: "The email states: 'Our plane arrives in Barcelona at 18:00.'",
          fr: "Le courriel indique que leur avion arrive à Barcelone à 18 h 00.",
        },
      },
      {
        question: "Luisa no sabe…",
        options: [
          "la dirección del hotel en Santander.",
          "el precio del autobús a Santander.",
          "qué día llega Esperanza a Santander.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تقول لويسا عن إسبيرانزا: «لذلك لا أعرف متى ستسافر إلى سانتاندير».",
          es: "Sobre Esperanza escribe: «así que no sé cuándo viajará a Santander».",
          en: "About Esperanza, she writes: 'so I don't know when she will travel to Santander.'",
          fr: "À propos d'Esperanza, elle écrit qu'elle ne sait pas quand elle ira à Santander.",
        },
      },
      {
        question: "Según el correo, Luisa…",
        options: [
          "ya ha estado en Santander.",
          "desea respuesta de Joaquín.",
          "está contenta por viajar.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تعبّر عن حماسها وشوقها لرؤيته قريباً والاستمتاع بالشاطئ وزيارة مدينته.",
          es: "Dice que tiene muchas ganas de verlo, divertirse en la playa y visitar su ciudad.",
          en: "She says she is really looking forward to seeing him, enjoying the beach, and visiting his city.",
          fr: "Elle dit avoir très envie de le voir et de profiter de la plage et de la ville.",
        },
      },
      {
        question: "Luisa y su marido…",
        options: [
          "han comprado algunos regalos.",
          "llegan a Santander por la tarde.",
          "están en el mismo hotel que Esperanza.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "اشترت قميصاً تقليدياً من بنما لابنة خواكين وآخر له كهدية.",
          es: "Comenta que compró dos camisetas tradicionales de Panamá como regalo para Joaquín y su hija.",
          en: "She mentions buying two traditional Panamanian T-shirts as gifts for Joaquín and his daughter.",
          fr: "Elle explique avoir acheté deux t-shirts traditionnels du Panama en cadeau.",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-4",
    level: "A2",
    category: "Correo electrónico · Tarea 2",
    title: "Solicitud del curso Cocina sana",
    estimatedMinutes: 10,
    text: `Para: info@cursos.com
Asunto: curso

Estimados señores:
Les escribo porque hace unos meses envié a su escuela la solicitud de inscripción en el curso Cocina sana que comienza dentro de quince días y todavía no he recibido el programa del curso. Supongo que mi solicitud ha sido aceptada, pero necesito saber dónde van a celebrarse las clases, cuándo comienza el curso exactamente y cuándo acaba el plazo para pagar la matrícula. También quiero saber a qué hora son las clases y cuántos días a la semana. Además, no sé si hay que llevar los ingredientes o la escuela se ocupa de ese asunto.

He llamado varias veces por teléfono al número que aparece en su publicidad, pero siempre está ocupado. ¿Pueden ustedes llamarme al 607 44 32 51?

Como les informé en la carta que acompañaba a la solicitud de inscripción, es la primera vez que hago un curso de cocina, aunque llevo mucho tiempo leyendo libros y recetas porque me interesa, sobre todo, aprender a hacer platos regionales y comida tradicional.

A la espera de recibir sus noticias lo más pronto posible, reciban un cordial saludo,
Merche`,
    glossary: [
      {
        word: "solicitud de inscripción",
        meaning: { ar: "طلب التسجيل", es: "documento para pedir plaza en un curso", en: "enrollment application", fr: "demande d'inscription" },
      },
      {
        word: "plazo",
        meaning: { ar: "الموعد النهائي / المهلة", es: "tiempo límite para hacer algo", en: "deadline / period", fr: "délai" },
      },
      {
        word: "matrícula",
        meaning: { ar: "رسوم التسجيل", es: "dinero que se paga por inscribirse", en: "tuition / registration fee", fr: "frais d'inscription" },
      },
      {
        word: "platos regionales",
        meaning: { ar: "أطباق إقليمية تقليدية", es: "comidas típicas de cada zona", en: "regional dishes", fr: "plats régionaux" },
      },
    ],
    questions: [
      {
        question: "Merche escribe este correo para…",
        options: [
          "pedir recetas de cocina.",
          "matricularse en un curso.",
          "saber las fechas del curso.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تكتب لتعرف مكان الدروس ومتى يبدأ الدورة بالضبط ومتى ينتهي موعد دفع الرسوم.",
          es: "Escribe para saber dónde son las clases, cuándo empieza exactamente el curso y los horarios.",
          en: "She writes to find out where classes take place, exact start dates, and deadlines.",
          fr: "Elle écrit pour connaître les dates exactes, les horaires et le lieu du cours.",
        },
      },
      {
        question: "Según este correo, Merche…",
        options: [
          "no ha pagado la matrícula.",
          "no tiene la dirección del centro.",
          "no sabe nada de cocina.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "تسأل متى ينتهي أجل دفع رسوم التسجيل، مما يدل على أنها لم تدفعها بعد.",
          es: "Pregunta cuándo acaba el plazo para pagar la matrícula, porque aún no la ha pagado.",
          en: "She asks when the deadline to pay the registration fee ends, meaning she hasn't paid yet.",
          fr: "Elle demande la date limite pour payer les frais d'inscription, preuve qu'elle ne l'a pas encore fait.",
        },
      },
      {
        question: "Para recibir información, Merche propone…",
        options: [
          "contestar este correo.",
          "llamarla por teléfono.",
          "enviarle una carta.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تطلب منهم الاتصال بها على رقم هاتفها (607 44 32 51) لأن خط المدرسة مشغول دائماً.",
          es: "Les pregunta directamente: «¿Pueden ustedes llamarme al 607 44 32 51?».",
          en: "She asks them directly: 'Could you please call me at 607 44 32 51?'",
          fr: "Elle leur demande de l'appeler au 607 44 32 51.",
        },
      },
      {
        question: "Antes de este curso, Merche…",
        options: [
          "ha asistido a otros cursos.",
          "ha coleccionado recetas.",
          "ha leído libros de cocina.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تذكر أنها تقرأ الكتب والوصفات منذ وقت طويل رغم أنها المرة الأولى التي تأخذ فيها دورة طبخ.",
          es: "Dice: «llevo mucho tiempo leyendo libros y recetas».",
          en: "She says she has been reading cooking books and recipes for a long time.",
          fr: "Elle précise qu'elle lit des livres et des recettes depuis longtemps.",
        },
      },
      {
        question: "Según el texto,…",
        options: [
          "la solicitud de Merche fue aceptada.",
          "este curso empieza dentro de dos semanas.",
          "el alumno debe llevar los ingredientes.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تذكر أن الدورة تبدأ «خلال خمسة عشر يوماً»، أي خلال أسبوعين تقريباً.",
          es: "El texto dice que el curso «comienza dentro de quince días», es decir, en dos semanas.",
          en: "The text states the course starts 'within fifteen days' (in about two weeks).",
          fr: "Le texte précise que le cours commence dans quinze jours, soit environ deux semaines.",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-5",
    level: "A2",
    category: "Correo electrónico · Tarea 2",
    title: "Alquiler de piso en Santander",
    estimatedMinutes: 10,
    text: `Para: aperal@cunamail.com
Asunto: Piso

Estimado señor Peral:
Hemos recibido las fotografías del piso que nos interesa alquilar estas vacaciones en Santander y mi mujer y yo hemos decidido alquilarlo, pero, como le dijimos por teléfono, llevamos a nuestros dos hijos, por lo que necesitamos una cama más en el dormitorio que da a la terraza. Nos ha gustado sobre todo el salón, pero la mesa de la cocina nos parece muy pequeña.

Además, es necesario incluir en el precio del alquiler una plaza de garaje, porque unos amigos que conocen la zona y han pasado allí varios años nos dicen que es casi imposible encontrar aparcamiento durante los meses de verano. Hemos visto muchos pisos parecidos por el precio y el número de habitaciones y todos ellos incluyen una plaza de garaje; nuestra intención es recoger las llaves del apartamento a mediodía del 1 de agosto y devolverla el último día del mes por la tarde, ya que el 1 de septiembre tenemos que estar en Madrid para volver al trabajo.

Por otra parte, mi mujer y yo estamos interesados en comprar un piso de estas características en esa zona; no sabemos si tiene usted el piso en venta o solo lo alquila, pero, si realmente nos gusta, podemos empezar a hablar del precio después de las vacaciones.

A la espera de sus noticias, reciba un cordial saludo,
Raúl`,
    glossary: [
      {
        word: "alquilar",
        meaning: { ar: "استئجار", es: "tomar o ceder algo por un precio temporal", en: "to rent", fr: "louer" },
      },
      {
        word: "plaza de garaje",
        meaning: { ar: "موقف سيارة خاص", es: "espacio reservado para aparcar un coche", en: "parking space / garage spot", fr: "place de parking" },
      },
      {
        word: "aparcamiento",
        meaning: { ar: "موقف سيارات", es: "lugar para dejar el vehículo", en: "parking", fr: "stationnement" },
      },
      {
        word: "en venta",
        meaning: { ar: "معروض للبيع", es: "disponible para ser comprado", en: "for sale", fr: "à vendre" },
      },
    ],
    questions: [
      {
        question: "Raúl escribe este correo para…",
        options: [
          "buscar una plaza de aparcamiento.",
          "agradecer las fotos recibidas.",
          "alquilar un piso en verano.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يكتب راؤول ليؤكد قرارهما استئجار الشقة في سانتاندير خلال عطلة أغسطس.",
          es: "Raúl escribe porque han recibido las fotos y han decidido alquilar el piso para sus vacaciones.",
          en: "Raúl writes to confirm they want to rent the apartment in Santander for the summer holidays.",
          fr: "Raúl écrit parce qu'ils ont décidé de louer l'appartement pour leurs vacances d'été.",
        },
      },
      {
        question: "En Santander, durante el verano…",
        options: [
          "es muy difícil aparcar el coche.",
          "es fácil tomar algo en la terraza.",
          "hay muchos atascos de tráfico.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يخبره أصدقاؤهم أن العثور على موقف للسيارة في أشهر الصيف يكاد يكون مستحيلاً.",
          es: "Sus amigos dicen que «es casi imposible encontrar aparcamiento durante los meses de verano».",
          en: "Their friends say it is nearly impossible to find parking during the summer months.",
          fr: "Leurs amis affirment qu'il est presque impossible de se garer en été.",
        },
      },
      {
        question: "Raúl…",
        options: [
          "quiere comprar un coche.",
          "trabaja en septiembre.",
          "vuelve a Madrid el día 1.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يوضح أنهما يجب أن يكونا في مدريد يوم 1 سبتمبر للعودة إلى العمل (أي يعمل في سبتمبر، ويعود مساء آخر يوم في أغسطس).",
          es: "Dice que «el 1 de septiembre tenemos que estar en Madrid para volver al trabajo».",
          en: "He says they must be back in Madrid on September 1 to return to work.",
          fr: "Il explique qu'ils doivent être à Madrid le 1er septembre pour reprendre le travail.",
        },
      },
      {
        question: "Una de las habitaciones necesita…",
        options: [
          "las llaves.",
          "una cama.",
          "una mesa.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "بما أنهما يصطحبان طفليهما، يطلبان سريراً إضافياً في غرفة النوم المطلة على الشرفة.",
          es: "Pide «una cama más en el dormitorio que da a la terraza» porque van con sus dos hijos.",
          en: "He asks for an extra bed in the bedroom facing the terrace for their two children.",
          fr: "Il demande un lit supplémentaire dans la chambre donnant sur la terrasse.",
        },
      },
      {
        question: "Según este correo, Raúl y su mujer…",
        options: [
          "van a llamar por teléfono al señor Peral.",
          "creen que la cocina es demasiado pequeña.",
          "quieren comprar un piso en Santander.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يذكر في الفقرة الأخيرة أنه وزوجته مهتمان بشراء شقة بهذه المواصفات في تلك المنطقة.",
          es: "Dice: «mi mujer y yo estamos interesados en comprar un piso de estas características en esa zona».",
          en: "He writes that he and his wife are interested in buying an apartment like this in that area.",
          fr: "Il écrit que sa femme et lui aimeraient acheter un appartement similaire dans ce quartier.",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-6",
    level: "A2",
    category: "Biografía · Tarea 5",
    title: "Miguel Hernández y Luis Rosales",
    estimatedMinutes: 15,
    text: `Miguel Hernández y Luis Rosales, dos grandes poetas del siglo XX, nacieron en 1910.
La vida los acercó y los alejó y los volvió a juntar formando una historia muy interesante para el lector de poesía. Miguel Hernández era un muchacho seguro de sí mismo, dispuesto a crecer en el ambiente de su pueblo, Orihuela, con la misma fuerza que demostró después en su vida madrileña y durante la Guerra Civil.

Escribió poemas y obras de teatro que defendían cosas muy diferentes, según la época en que los escribió. Luis Rosales era un muchacho tímido, oculto detrás de unas gafas grandes, que vivió tranquilo y alegre en su Granada natal.

Cuando los dos, Miguel y Luis, coinciden, en 1935, en la presentación del último número de la revista El gallo crisis, Miguel Hernández está empezando a cambiar. Utiliza ya su conocimiento del verso para darle entrada a una realidad urbana y sentimental. Es el mundo que al año siguiente madura en su libro El rayo que no cesa.

Luis Rosales mantiene en su primer libro, Abril, el interés por la forma. Los dos libros son obras importantes en una generación que valora mucho el contenido de los poemas.
Rosales intenta relacionar el presente y el pasado: la memoria y la esperanza. Miguel, por su parte, con poca formación intelectual, pero con una fuerza poética grandísima, utiliza la poesía para expresar sus problemas y sus inquietudes.

Pero ninguno de los dos poetas pudo hacer una poesía clásica. En una foto del año 1936 se ve a un grupo de poetas que se han reunido en Madrid, en el restaurante Buenos Aires, para celebrar la publicación del libro de Vicente Aleixandre La destrucción o el amor. De pie, empezando por la izquierda, aparecen Miguel Hernández y Luis Rosales. Allí se encuentran los dos entre sus compañeros y amigos, Neruda y los maestros de la Generación del 27. Miguel sonríe mirando hacia el grupo; Rosales mira hacia la cámara detrás de sus gafas.`,
    glossary: [
      {
        word: "siglo",
        meaning: { ar: "قرن (مئة عام)", es: "período de cien años", en: "century", fr: "siècle" },
      },
      {
        word: "tímido",
        meaning: { ar: "خجول", es: "persona vergonzosa o reservada", en: "shy", fr: "timide" },
      },
      {
        word: "verso",
        meaning: { ar: "بيت شعري", es: "cada línea de un poema", en: "verse / line of poetry", fr: "vers" },
      },
      {
        word: "inquietudes",
        meaning: { ar: "هواجس / اهتمامات", es: "preocupaciones o deseos de saber", en: "concerns / worries", fr: "préoccupations" },
      },
    ],
    questions: [
      {
        question: "En este texto, se habla de…",
        options: [
          "la vida de dos poetas.",
          "la obra de dos novelistas.",
          "las ciudades de dos escritores.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يستعرض النص سيرة الشاعرين الإسبانيين الكبيرين ميغيل إيرنانديث ولويس روساليس.",
          es: "Desde la primera línea los presenta como «dos grandes poetas del siglo XX» y narra su trayectoria.",
          en: "The text introduces them as two great 20th-century poets and tells their story.",
          fr: "Le texte présente la vie et le parcours de deux grands poètes du XXe siècle.",
        },
      },
      {
        question: "Entre los dos autores…",
        options: [
          "hay grandes diferencias.",
          "existen muchos parecidos.",
          "hay algunos hechos en común.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "كلاهما وُلد عام 1910 والتقيا في مدريد ونشرا أعمالهما في الجيل نفسه رغم اختلاف طباعهما.",
          es: "Comparten año de nacimiento (1910), generación poética y encuentros, aunque sus caracteres son distintos.",
          en: "They share birth year (1910), literary generation, and key events, despite differing personalities.",
          fr: "Ils ont des points et événements en commun (nés en 1910, même génération), malgré des caractères différents.",
        },
      },
      {
        question: "Miguel Hernández…",
        options: [
          "nació en una ciudad importante.",
          "cambió de opinión a lo largo de su vida.",
          "escribió su teatro como poemas.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يذكر النص أنه كتب قصائد ومسرحيات دافعت عن أفكار مختلفة جداً حسب المرحلة التي عاشها.",
          es: "Dice que escribió obras «que defendían cosas muy diferentes, según la época».",
          en: "It states he wrote works defending very different ideas depending on the period.",
          fr: "Il a défendu des idées très différentes selon les époques dans ses écrits.",
        },
      },
      {
        question: "Luis Rosales y Miguel Hernández se conocieron…",
        options: [
          "en la presentación de un libro.",
          "en un restaurante de Argentina.",
          "en la presentación de una revista.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "التقيا عام 1935 في حفل تقديم العدد الأخير من مجلة «El gallo crisis».",
          es: "Coinciden en 1935 «en la presentación del último número de la revista El gallo crisis».",
          en: "They met in 1935 at the launch of the final issue of the magazine El gallo crisis.",
          fr: "Ils se sont rencontrés en 1935 lors de la présentation du dernier numéro d'une revue.",
        },
      },
      {
        question: "Según el texto, El rayo que no cesa…",
        options: [
          "se publicó en 1936.",
          "es su primer libro.",
          "es un drama.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "التقيا عام 1935، ويذكر النص أنه في العام التالي (أي 1936) نضج هذا العالم في كتابه El rayo que no cesa.",
          es: "Si se reúnen en 1935 y madura «al año siguiente» en ese libro, corresponde a 1936.",
          en: "After 1935, 'the following year' (1936) saw his book El rayo que no cesa.",
          fr: "Après leur rencontre en 1935, « l'année suivante » correspond à 1936.",
        },
      },
      {
        question: "Según el texto…",
        options: [
          "Luis Rosales unió el pasado y la memoria en su poesía.",
          "los dos escritores quisieron hacer una poesía clásica.",
          "Miguel Hernández solucionó sus problemas escribiendo.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يذكر النص: «ولكن لم يتمكن أي من الشاعرين من كتابة شعر كلاسيكي» (أرادا ذلك ولم يستطيعا في تلك المرحلة).",
          es: "El texto señala que «ninguno de los dos poetas pudo hacer una poesía clásica».",
          en: "The text notes that neither of the two poets was able to write classical poetry.",
          fr: "Le texte indique qu'aucun des deux poètes n'a pu faire une poésie classique.",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-7",
    level: "A2",
    category: "Literatura · Tarea 5",
    title: "Salvador Dalí y los diarios",
    estimatedMinutes: 15,
    text: `DALÍ, Salvador (Figueres, 1904-1989). Era mejor escritor que pintor. Yo, cuando era muy joven, me divertía mucho en Cadaqués, muy cerca de su casa, leyendo Diario de un genio. Me sabía de memoria algunos párrafos y solía leerlos en reuniones con los amigos. Me acuerdo de un párrafo: “Hoy he recibido la visita de tres suecos perfectamente estúpidos”. Esta cita la escribo de memoria, porque no he podido encontrarla en el libro que tengo.
¿Me la he inventado? Si es así, pido perdón a los suecos.

Recuerdo también de ese diario las enfermedades de estómago y de espalda que padeció y que a él le parecían maravillosas: “¡Esta enfermedad ha sido un regalo!”.

Sin embargo, prefiero el diario que escribió Dalí cuando era adolescente y que se publicó en Cataluña hace poco tiempo. Esas páginas adolescentes son superiores a Diario de un genio, son más espontáneas. He llamado hace una hora al poeta Pedro Gimferrer para preguntarle cuál de los dos diarios de Dalí prefiere.

“Para qué quieres saberlo”, me ha preguntado Gimferrer, que es muy aficionado a querer saberlo todo. “No sé si quiero saberlo”, le he dicho, “en realidad te he llamado porque quiero contar esta llamada en el diario que estoy escribiendo y que se ha convertido en novela y diccionario y cada vez se parece menos a un diario, sobre todo desde que hablo de cosas del pasado; por eso te he llamado, tal vez para tener algo que contar, para decir lo que ha ocurrido hoy, lo que ha pasado este jueves en la vida real: necesito un poco de presente”.

Breve silencio al otro lado del teléfono. “Si quieres”, ha dicho de pronto Gimferrer, “te digo lo que para mí significa un diario de escritor”. “Muy buena idea”, le he contestado. “Lo que define un diario”, me ha dicho, “es la existencia moral del individuo que escribe”.
“Te comprendo, te comprendo muy bien”, le he dicho. Nuevo silencio. “¿Quieres decirme algo más?”, he preguntado. “No olvides”, me ha dicho, “que la verdadera sustancia de un diario no son los acontecimientos externos, sino la evolución moral del autor”.
“Gracias, Pedro”, le he dicho, “muchas gracias, ahora puedo incluir algo de vida cotidiana en el diario, muchísimas gracias”.
“No hay de qué, la vida es bella”, ha dicho el poeta. Y ha colgado.

(Adaptado de El mal de Montano, Antonio Vila-Matas)`,
    glossary: [
      {
        word: "de memoria",
        meaning: { ar: "عن ظهر قلب", es: "recordando exactamente sin leer", en: "by heart", fr: "par cœur" },
      },
      {
        word: "párrafo",
        meaning: { ar: "فقرة نصية", es: "fragmento de un texto escrito", en: "paragraph", fr: "paragraphe" },
      },
      {
        word: "padecer",
        meaning: { ar: "يعاني من (مرض)", es: "sufrir una enfermedad o dolor", en: "to suffer from", fr: "souffrir de" },
      },
      {
        word: "colgar",
        meaning: { ar: "أنهى المكالمة الهاتفية", es: "terminar una llamada de teléfono", en: "to hang up", fr: "raccrocher" },
      },
    ],
    questions: [
      {
        question: "El texto habla de…",
        options: [
          "las enfermedades del pintor Dalí.",
          "los textos autobiográficos de Dalí.",
          "las visitas que recibía Dalí en Cadaqués.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يدور النص حول يوميات سلفادور دالي ومقارنتها بمفهوم كتابة اليوميات الأدبية.",
          es: "El texto gira en torno a dos diarios escritos por Dalí (Diario de un genio y su diario adolescente).",
          en: "The passage centers on Dalí's autobiographical diaries and writing diaries in general.",
          fr: "Le texte porte sur les journaux intimes écrits par Salvador Dalí.",
        },
      },
      {
        question: "Según el autor,…",
        options: [
          "Dalí era un buen pintor.",
          "Dalí era un mal pintor.",
          "Dalí era un buen escritor.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "في السطر الأول يقول المؤلف: «كان كاتباً أفضل منه رساماً»، ويشيد بصفحات يومياته.",
          es: "Dice que «era mejor escritor que pintor» y elogia la espontaneidad de sus diarios.",
          en: "The author opens by saying Dalí 'was a better writer than painter' and praises his diaries.",
          fr: "L'auteur affirme qu'il « était meilleur écrivain que peintre » et loue ses journaux.",
        },
      },
      {
        question: "Según el texto,…",
        options: [
          "el autor vivía en la casa de Dalí.",
          "Dalí escribió su diario en Cataluña.",
          "el autor leyó el diario en Cadaqués.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يذكر أنه عندما كان شاباً كان يستمتع في كاداكيس بقراءة «يوميات عبقري».",
          es: "Cuenta: «me divertía mucho en Cadaqués, muy cerca de su casa, leyendo Diario de un genio».",
          en: "He mentions having fun in Cadaqués, near Dalí's house, reading Diario de un genio.",
          fr: "Il raconte qu'il lisait le journal de Dalí à Cadaqués quand il était jeune.",
        },
      },
      {
        question: "Para Dalí, la enfermedad…",
        options: [
          "era algo positivo.",
          "era muy dolorosa.",
          "era algo interesante.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "كانت أمراضه تبدو له رائعة، حتى أنه كتب: «لقد كان هذا المرض هدية!».",
          es: "Las enfermedades le parecían maravillosas y decía: «¡Esta enfermedad ha sido un regalo!».",
          en: "He viewed his illnesses as wonderful, even writing: 'This illness has been a gift!'",
          fr: "Il trouvait ses maladies merveilleuses et les considérait comme un cadeau.",
        },
      },
      {
        question: "La intención del autor al llamar a su amigo era…",
        options: [
          "leerle un texto de Dalí.",
          "tener algo que contar.",
          "pedirle prestado un libro.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يعترف بأنه اتصل ليروي هذه المكالمة في يومياته وللحصول على حدث من الحاضر ليكتب عنه.",
          es: "Le explica: «te he llamado, tal vez para tener algo que contar... necesito un poco de presente».",
          en: "He tells Gimferrer: 'I called you, perhaps to have something to tell... I need a bit of the present.'",
          fr: "Il avoue l'avoir appelé pour avoir quelque chose d'actuel à raconter dans son journal.",
        },
      },
      {
        question: "La conversación telefónica termina…",
        options: [
          "porque se corta la línea.",
          "porque el autor se aburre.",
          "porque su amigo la acaba.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "في نهاية النص يقول الشاعر بيدرو جيمفيرير «الحياة جميلة» ويغلق الهاتف.",
          es: "Al final, Gimferrer dice «No hay de qué, la vida es bella» y cuelga el teléfono.",
          en: "At the end, Gimferrer says 'life is beautiful' and hangs up the phone.",
          fr: "À la fin, le poète dit « la vie est belle » et raccroche le téléphone.",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-8",
    level: "A2",
    category: "Relato · Tarea 5",
    title: "Un día en Barcelona",
    estimatedMinutes: 15,
    text: `A las ocho de la mañana, llueve en Barcelona. Decido no salir, quedarme en casa y hacer la limpieza. A las nueve estoy cansadísimo. Para pasar el tiempo veo un poco la televisión. Salen varios individuos. Estoy viendo un concurso parecido a los que tanto gustan en mi país.
A una pareja le preguntan cómo se apellidaba Napoleón. La mujer contesta: “Benavente”. La respuesta no es correcta. Ahora tiene que contestar el otro matrimonio, pero su respuesta tampoco es correcta. El presentador informa a las parejas concursantes que han perdido medio millón de pesetas. Entra una nueva concursante, que lleva viniendo al concurso veintidós meses seguidos. Me canso del programa y apago la televisión.

A las once de la mañana salgo a hacer algunas compras. Entro en una tienda de ropa y me pruebo una camisa. Al final compro una corbata. Más tarde, entro en un quiosco y compro dos periódicos y una revista. En la tienda de electrodomésticos me gusta todo, pero al final solo puedo llevarme una cafetera. Sin embargo, en la joyería, me compro un reloj de pulsera, automático. Pienso que tengo que hacer un regalo a mi mujer por su cumpleaños y que lo mejor es ir a la perfumería.

Mientras paseo por las Ramblas, el cielo se cubre de nubes: es evidente que va a llover. Como es la hora de la comida, entro en un restaurante chino que hay cerca de casa.
El propietario del restaurante es Kiang-Si; de niño emigró a Barcelona. Se ha casado y tiene cuatro hijos. Trabaja de lunes a sábado y descansa el domingo, cuando sale con su familia de excursión. Me dice que quiere volver a China, que trabaja y ahorra para eso. Me pregunta a qué me dedico. Le digo que soy cantante de boleros. A él le gustan mucho los boleros porque le recuerdan a su país.

Vuelvo a casa, pero en la puerta del ascensor hay un cartel que dice: “No funciona”. Subo a pie y al pasar frente a la puerta del piso de mi vecina me paro porque se escucha a su hijo gritando porque no quiere comerse el plato de verdura que ella ha preparado. Entro en mi apartamento y me pongo el pijama; me acuesto y decido dedicar el resto del día a descansar.
Inicio la lectura de la narrativa española contemporánea, muy conocida dentro y fuera del país, y empiezo por la novela Bertoldo, Bertoldino y Cacaseno.

(Adaptado de Sin noticias de Gurb, Eduardo Mendoza)`,
    glossary: [
      {
        word: "concurso",
        meaning: { ar: "برنامج مسابقات", es: "programa donde los participantes compiten por un premio", en: "game show / quiz show", fr: "jeu télévisé" },
      },
      {
        word: "quiosco",
        meaning: { ar: "كشك صحف", es: "puesto callejero donde venden prensa y revistas", en: "newsstand", fr: "kiosque à journaux" },
      },
      {
        word: "electrodomésticos",
        meaning: { ar: "أجهزة كهربائية منزلية", es: "aparatos eléctricos para el hogar", en: "home appliances", fr: "électroménager" },
      },
      {
        word: "ahorrar",
        meaning: { ar: "يدخر المال", es: "guardar dinero para el futuro", en: "to save money", fr: "économiser" },
      },
    ],
    questions: [
      {
        question: "El texto trata de…",
        options: [
          "los gustos del protagonista.",
          "la vida diaria del protagonista.",
          "la ciudad del protagonista.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يسرد البطل تفاصيل يومه العادي من الثامنة صباحاً حتى المساء: التنظيف، التسوق، الغداء، والعودة للشقة.",
          es: "Narra paso a paso lo que hace durante un día normal desde la mañana hasta la noche.",
          en: "It describes the protagonist's everyday routine from morning until night.",
          fr: "Le texte raconte la journée ordinaire du protagoniste du matin au soir.",
        },
      },
      {
        question: "Según el texto,…",
        options: [
          "Kiang-Si va de excursión con su familia cuando no trabaja.",
          "los concursantes de la televisión ganaron mucho dinero.",
          "el protagonista vive con su familia en un piso alquilado.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يذكر النص أن كيانغ سي يعمل من الإثنين للسبت ويستريح الأحد حيث يخرج في نزهة مع عائلته.",
          es: "Dice que Kiang-Si «descansa el domingo, cuando sale con su familia de excursión».",
          en: "It states Kiang-Si rests on Sundays, when he goes on excursions with his family.",
          fr: "Le texte indique que Kiang-Si se repose le dimanche et part en excursion avec sa famille.",
        },
      },
      {
        question: "El protagonista…",
        options: [
          "está divorciado.",
          "vive en un piso.",
          "está en paro.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "عند عودته يجد المصعد معطلاً ويصعد على قدميه إلى شقته في البناية («Entro en mi apartamento»).",
          es: "Sube a pie frente al piso de su vecina y entra en su apartamento.",
          en: "He walks up past his neighbor's flat and goes into his own apartment.",
          fr: "Il monte à pied devant l'appartement de sa voisine et entre dans le sien.",
        },
      },
      {
        question: "El día del que habla el relato…",
        options: [
          "hacía mal tiempo en Barcelona.",
          "el protagonista compró comida.",
          "las tiendas estaban cerradas.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "في الصباح تمطر في برشلونة، وعند الظهر تتلبد السماء بالغيوم ويكون واضحاً أنها ستمطر مجدداً.",
          es: "A las ocho llueve en Barcelona y al mediodía el cielo se cubre de nubes.",
          en: "It rains in the morning and clouds over again at midday.",
          fr: "Il pleut le matin et le ciel se couvre de nouveau à midi.",
        },
      },
      {
        question: "Según el texto, la vecina del protagonista…",
        options: [
          "vive enfrente de él.",
          "está recién divorciada.",
          "ha hecho la comida.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يسمع البطل صراخ ابن الجارة لأنه لا يريد أكل طبق الخضار الذي أعدته هي.",
          es: "El niño grita porque no quiere comerse «el plato de verdura que ella ha preparado».",
          en: "Her son is shouting because he doesn't want to eat the vegetable dish she cooked.",
          fr: "Son fils crie parce qu'il refuse de manger le plat de légumes qu'elle a préparé.",
        },
      },
      {
        question: "Según el texto, el protagonista se dedica a…",
        options: [
          "la música profesionalmente.",
          "hacer la limpieza en casa.",
          "enseñar literatura española.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "عندما سأله صاحب المطعم عن مهنته، أجابه أنه مغني بوليرو (cantante de boleros).",
          es: "Cuando le preguntan a qué se dedica, responde: «Le digo que soy cantante de boleros».",
          en: "When asked what he does for a living, he answers that he is a bolero singer.",
          fr: "Quand on lui demande son métier, il répond qu'il est chanteur de boléros.",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-9",
    level: "A2",
    category: "Biografía · Tarea 5",
    title: "Luis Rojas Marcos, psiquiatra en Nueva York",
    estimatedMinutes: 15,
    text: `Luis Rojas Marcos nació en Sevilla en 1943. Fue un niño nervioso, abierto y generoso. Con talento para la música, aprendió de pequeño a tocar el piano, la guitarra y, posteriormente, la batería.
Desde muy joven quiso estudiar Medicina. En 1968, a los veinticuatro años, recién terminados sus estudios de Medicina en la Universidad de Sevilla, se fue a Nueva York, donde reside desde entonces y se dedica a la medicina y la salud pública. Es doctor en Medicina por la Universidad de Bilbao y en Ciencias Médicas por la Universidad del Estado de Nueva York. En 1972, el Instituto Nacional de Salud Mental estadounidense le dio una ayuda de tres años para investigar los problemas que tienen con el lenguaje los inmigrantes. Sus estudios se publicaron en las revistas científicas más importantes de Estados Unidos.

A principios de la década de 1980 lo nombraron director de los Servicios Psiquiátricos de la red de hospitales públicos de Nueva York y en 1992 pasó a ocupar el cargo de responsable de los Servicios Municipales de Salud Mental de la ciudad. En este puesto creó los primeros programas de salud para las comunidades hispanoamericana, china, rusa y caribeña. Tres años después, el alcalde lo eligió presidente ejecutivo del Sistema de Sanidad y Hospitales Públicos de Nueva York, que incluían dieciséis hospitales municipales y una gran cantidad de centros sanitarios. Este organismo tiene más de cuarenta mil trabajadores.

Durante los seis años que dirigió este centro tuvo que vivir el 11 de septiembre y ayudar a los heridos como miembro del Consejo de Emergencias de Nueva York. Contó sus experiencias personales en la obra Más allá del 11 de septiembre.
“Me levanto temprano, sobre las cinco de la mañana, y voy a correr al Central Park hasta cuatro veces por semana. Llevo dieciséis años corriendo en el maratón de Nueva York y espero estar en la salida el próximo 1 de noviembre”, confiesa con alegría el psiquiatra español más conocido internacionalmente.

En la actualidad, Rojas Marcos es profesor de Psiquiatría en la Universidad de Nueva York y autor de numerosos artículos de opinión y de varios libros, entre los que se encuentran La ciudad y sus desafíos, La pareja rota, Las semillas de la violencia y La fuerza del optimismo. Está casado, es padre de cuatro hijos, le encanta la música y cada vez que puede practica su deporte favorito.`,
    glossary: [
      {
        word: "salud pública",
        meaning: { ar: "الصحة العامة", es: "atención sanitaria de toda la población", en: "public health", fr: "santé publique" },
      },
      {
        word: "inmigrantes",
        meaning: { ar: "مهاجرون", es: "personas que llegan a vivir a otro país", en: "immigrants", fr: "immigrés" },
      },
      {
        word: "cargo",
        meaning: { ar: "منصب وظيفي", es: "puesto de responsabilidad en una institución", en: "post / position", fr: "poste / fonction" },
      },
      {
        word: "heridos",
        meaning: { ar: "جرحى / مصابون", es: "personas que sufren daño físico", en: "injured people", fr: "blessés" },
      },
    ],
    questions: [
      {
        question: "El texto habla de…",
        options: [
          "un médico español que triunfó en Estados Unidos.",
          "un médico norteamericano famoso en España.",
          "un cardiólogo famoso en el mundo entero.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "لويس روخاس ماركوس طبيب نفسي إسباني وُلد في إشبيلية وحقق مسيرة مهنية بارزة في نيويورك.",
          es: "Nació en Sevilla, estudió Medicina y ocupó los cargos sanitarios más altos en Nueva York.",
          en: "Born in Seville, he built an influential medical and public health career in New York.",
          fr: "Né à Séville, ce médecin espagnol a mené une brillante carrière aux États-Unis.",
        },
      },
      {
        question: "Actualmente, Luis Rojas Marcos…",
        options: [
          "es un deportista de alta competición.",
          "escribe libros sobre Nueva York.",
          "trabaja en una universidad americana.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "في الفقرة الأخيرة يذكر النص أنه في الوقت الحالي أستاذ للطب النفسي في جامعة نيويورك.",
          es: "Dice que «En la actualidad, Rojas Marcos es profesor de Psiquiatría en la Universidad de Nueva York».",
          en: "The final paragraph says he is currently a Professor of Psychiatry at New York University.",
          fr: "Le dernier paragraphe indique qu'il enseigne actuellement à l'université de New York.",
        },
      },
      {
        question: "De pequeño, Luis quería ser…",
        options: [
          "músico.",
          "médico.",
          "deportista.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يوضح النص: «منذ صغره أراد دراسة الطب».",
          es: "El texto afirma: «Desde muy joven quiso estudiar Medicina».",
          en: "The text states: 'From a very young age he wanted to study Medicine.'",
          fr: "Le texte précise que dès son plus jeune âge, il a voulu étudier la médecine.",
        },
      },
      {
        question: "En Estados Unidos, Luis trabajó como…",
        options: [
          "alcalde de la ciudad.",
          "escritor de novelas.",
          "director de hospital.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تولى إدارة الخدمات النفسية في شبكة المستشفيات الحكومية ثم رئاسة نظام المستشفيات العامة في نيويورك.",
          es: "Fue director de los Servicios Psiquiátricos y presidente del Sistema de Hospitales Públicos de Nueva York.",
          en: "He served as director and executive president of New York's public hospital system.",
          fr: "Il a dirigé les services psychiatriques et le réseau des hôpitaux publics de New York.",
        },
      },
      {
        question: "Según el texto, a Luis le gusta mucho…",
        options: [
          "ayudar a inmigrantes.",
          "escuchar música.",
          "levantarse temprano.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تُختتم السيرة بذكر أنه «يعشق الموسيقى» (le encanta la música) كما عزف البيانو والغيتار في صغره.",
          es: "Al final del texto se dice expresamente que «le encanta la música».",
          en: "At the end, the text explicitly states that 'he loves music' ('le encanta la música').",
          fr: "La fin du texte mentionne explicitement qu'il adore la musique.",
        },
      },
      {
        question: "Cuando era pequeño, Luis…",
        options: [
          "era un buen estudiante.",
          "actuaba en conciertos.",
          "no era muy tranquilo.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يصفه النص في السطر الأول بأنه كان طفلاً «nervioso» (نشيطاً/غير هادئ).",
          es: "En la primera línea dice que «Fue un niño nervioso, abierto y generoso».",
          en: "The first sentence describes him as 'a restless (nervioso), open, and generous child.'",
          fr: "La première phrase indique qu'il était un enfant « nerveux » (agité, peu calme).",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-10",
    level: "A2",
    category: "Biografía · Tarea 5",
    title: "La escultora Cristina Iglesias",
    estimatedMinutes: 15,
    text: `Premio Nacional de Artes Plásticas en el año 2000, la obra de Cristina Iglesias está presente en colecciones y museos de todo el mundo. Ha sido catedrática en la Escuela de Bellas Artes de Múnich; ha expuesto en los grandes museos, galerías y bienales de arte, y esta temporada ha reaparecido en España, después de nueve años de silencio, con varias exposiciones en Madrid y, sobre todo, con la puerta que ha diseñado para el Museo del Prado. El éxito ha sido absoluto. “Mucha gente me ha dicho cosas muy hermosas, que me han emocionado”, comenta semanas después de la presentación del proyecto de la puerta a los medios de comunicación.

En la cocina de su casa de Torrelodones (Madrid), Cristina Iglesias es la otra cara del espejo público de la escultora. Vestida de negro, morena, delgada, de grandes ojos oscuros, habla de su obra con reflexión y tranquilidad. “Quiero ver a la gente, ver mis obras con alegría, vivirlas”. Sus obras, tan difíciles de comprender a veces, invitan al sueño.

Cristina es la tercera de cinco hermanos, todos artistas. Una característica de la familia. El mayor, Eduardo, es escritor (ha publicado varias novelas y algunos libros de viaje); Alberto es compositor y ha compuesto muchas de las músicas que escuchamos en las películas de Julio Medem o Pedro Almodóvar; Lourdes, su única hermana, es guionista de cine y televisión y escritora, como el hermano mayor; José Luis, el menor, murió hace unos años y se dedicaba al mundo del cine.

A Cristina le costó decidirse por el arte; pensó estudiar Arquitectura, pero también le gustaba la ciencia; por eso estudió dos años de Química. Sin embargo, la vida de un químico no le gustó, por lo que estudió dibujo y cerámica en Barcelona y viajó a Londres para estudiar Bellas Artes, donde eligió definitivamente la escultura.

Más tarde, ya en España, conoció a Juan Muñoz, el escultor joven más importante de España, con quien se casó unos años después. Las fotografías de sus dos hijos, Lucía y Diego (de diecisiete y once años, respectivamente) se encuentran en las estanterías cubiertas de libros. La mesa de su estudio, abierta a un jardín verde, está llena de dibujos y de imágenes que pinta antes de convertirlas en esculturas. En las mesas que tiene en su casa crea, inventa y trabaja con sus ayudantes, Julián López y Rubén Polanco, para crear obras como el Paisaje suspendido que hizo para el Centro de Convenciones de Barcelona en 2004.`,
    glossary: [
      {
        word: "escultora",
        meaning: { ar: "نحّاتة", es: "artista que crea figuras en tres dimensiones", en: "sculptor", fr: "sculptrice" },
      },
      {
        word: "catedrática",
        meaning: { ar: "أستاذة جامعية", es: "profesora de máximo rango académico", en: "full professor", fr: "professeure titulaire" },
      },
      {
        word: "guionista",
        meaning: { ar: "كاتبة سيناريو", es: "persona que escribe historias para cine o TV", en: "screenwriter", fr: "scénariste" },
      },
      {
        word: "ayudantes",
        meaning: { ar: "مساعدون", es: "personas que colaboran en un taller o trabajo", en: "assistants", fr: "assistants" },
      },
    ],
    questions: [
      {
        question: "El texto trata de…",
        options: [
          "una familia de músicos.",
          "una escritora española.",
          "la vida de una artista.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يتناول المقال سيرة النحاتة الإسبانية كريستينا إغليسياس ومسيرتها الفنية وعائلتها.",
          es: "El texto describe la trayectoria, familia y vida cotidiana de la escultora Cristina Iglesias.",
          en: "The text profiles the life, career, and family of sculptor Cristina Iglesias.",
          fr: "Le texte retrace la vie et la carrière de la sculptrice Cristina Iglesias.",
        },
      },
      {
        question: "Según el texto…",
        options: [
          "Cristina trabaja en el Museo del Prado.",
          "Cristina recibió un premio importante.",
          "las obras de Cristina provocan sueño.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "حصلت عام 2000 على الجائزة الوطنية للفنون التشكيلية (Premio Nacional de Artes Plásticas).",
          es: "La primera frase indica que ganó el «Premio Nacional de Artes Plásticas en el año 2000».",
          en: "The opening line mentions she won Spain's National Prize for Visual Arts in 2000.",
          fr: "La première phrase indique qu'elle a reçu le Prix national des arts plastiques en 2000.",
        },
      },
      {
        question: "Cristina conoció a su marido…",
        options: [
          "después de estudiar en Londres.",
          "en el Museo de Bellas Artes.",
          "cuando vivía en Barcelona.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "بعد دراستها الفنون الجميلة في لندن، عادت إلى إسبانيا حيث تعرفت على النحات خوان مونيوز.",
          es: "Tras estudiar en Londres, «Más tarde, ya en España, conoció a Juan Muñoz».",
          en: "After studying in London, she returned to Spain and met Juan Muñoz.",
          fr: "Après ses études à Londres, de retour en Espagne, elle a rencontré Juan Muñoz.",
        },
      },
      {
        question: "Antes de dedicarse a la escultura, Cristina…",
        options: [
          "estudió otras técnicas artísticas.",
          "trabajó en una empresa química.",
          "se casó y tuvo a su primer hijo.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "درست الرسم والخزف في برشلونة قبل أن تسافر إلى لندن وتختار النحت بشكل نهائي.",
          es: "Antes de elegir la escultura en Londres, estudió dibujo y cerámica en Barcelona.",
          en: "Before choosing sculpture in London, she studied drawing and ceramics in Barcelona.",
          fr: "Avant de choisir la sculpture, elle a étudié le dessin et la céramique à Barcelone.",
        },
      },
      {
        question: "Según el texto,…",
        options: [
          "todos sus hermanos han hecho películas.",
          "al hermano mayor le gusta el cine de Medem.",
          "Cristina y Juan tienen la misma profesión.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "كلاهما نحّات؛ فالنص يصف زوجها خوان مونيوز بأنه «أهم نحّات شاب في إسبانيا».",
          es: "Cristina es escultora y Juan Muñoz también era «el escultor joven más importante de España».",
          en: "Both Cristina and her husband Juan Muñoz are sculptors.",
          fr: "Cristina et son mari Juan Muñoz exerçaient tous deux le métier de sculpteur.",
        },
      },
      {
        question: "En este momento, Cristina Iglesias…",
        options: [
          "trabaja en un jardín.",
          "trabaja con un equipo.",
          "se dedica a la cocina.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يوضح السطر الأخير أنها تبدع وتعمل في منزلها مع مساعديها خوليان لوبيث وروبين بولانكو.",
          es: "El texto explica que en su casa «crea, inventa y trabaja con sus ayudantes, Julián López y Rubén Polanco».",
          en: "The text states she creates and works at home with her assistants, Julián López and Rubén Polanco.",
          fr: "Le texte précise qu'elle crée et travaille chez elle avec ses assistants.",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-11",
    level: "A2",
    category: "Correo electrónico · Tarea 2",
    title: "Correo de Miguel a Andrés (Julia y Londres)",
    estimatedMinutes: 8,
    text: `Hola, Andrés:
¿Qué tal estás? Te escribo porque hace varias semanas que no sé nada de ti. Imagino que sigues bien con tu curso de inglés y que estás muy ocupado con las clases en Inglaterra. Yo llevo varias semanas trabajando en una tienda de informática, solo por las mañanas y, por las tardes, estudio para los exámenes en la universidad, pero la otra tarde salí al cine con unos amigos y me presentaron a Julia.
Entre ella y yo ha nacido una relación muy especial. Es una chica muy agradable, con la que me gusta hablar y reír; es muy simpática, muy guapa, alta, delgada, lleva gafas y tiene los ojos oscuros. Desde que la conocí, mi vida ha cambiado.
A ella le gusta la música que me gusta a mí y estamos preparando un viaje a Londres para asistir a un concierto de nuestro grupo favorito; como ella tiene amigas que trabajan en Inglaterra va a quedarse en su piso y yo espero poder estar en tu casa unos días, así podrás conocerla y darme tu opinión sobre ella.
Ya me ha presentado a su familia; son todos muy simpáticos y amables conmigo. Su padre es profesor en un instituto y su madre trabaja en una perfumería. Tiene dos hermanos, mayores que ella, y me han invitado a pasar el próximo fin de semana en el pueblo de sus abuelos.
Por cierto, ¿en Londres hace buen tiempo ahora? No sé si llevar abrigo y paraguas o es suficiente viajar con jerséis y ropa de manga larga. Aquí ya ha empezado a hacer calor, aunque algunos días llueve. Espero tu respuesta y verte pronto.
Un abrazo y hasta pronto,
Miguel`,
    glossary: [
      { word: "llevar varias semanas", meaning: { ar: "يعمل منذ عدة أسابيع", es: "hacer algo durante varias semanas", en: "to have been doing something for several weeks", fr: "faire quelque chose depuis plusieurs semaines" } },
      { word: "agradable", meaning: { ar: "لطيفة ومحبوبة", es: "simpática y amable en el trato", en: "pleasant / nice", fr: "agréable / sympathique" } },
      { word: "asistir a", meaning: { ar: "يحضر (حفلاً أو فعالية)", es: "ir a un acto o espectáculo", en: "to attend", fr: "assister à" } },
      { word: "manga larga", meaning: { ar: "أكمام طويلة", es: "parte de la prenda que cubre todo el brazo", en: "long sleeve", fr: "manches longues" } },
    ],
    questions: [
      {
        question: "Miguel cuenta que hace unas semanas…",
        options: [
          "inició su curso en la universidad.",
          "empezó a trabajar por las mañanas.",
          "fue al pueblo de sus abuelos.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يقول ميغيل: «لديّ عدة أسابيع أعمل في متجر للحاسوب، في الصباح فقط».",
          es: "Miguel dice: «Yo llevo varias semanas trabajando en una tienda de informática, solo por las mañanas».",
          en: "Miguel says he has been working in a computer shop in the mornings for several weeks.",
          fr: "Miguel indique qu'il travaille dans un magasin d'informatique le matin depuis plusieurs semaines.",
        },
      },
      {
        question: "Andrés está en Londres…",
        options: ["trabajando.", "estudiando.", "de vacaciones."],
        correctIndex: 1,
        explanation: {
          ar: "يتخيّل ميغيل أن أندريس بخير في دورته لتعلّم الإنجليزية ومشغول بالدروس في إنجلترا.",
          es: "Miguel escribe: «Imagino que sigues bien con tu curso de inglés y que estás muy ocupado con las clases en Inglaterra».",
          en: "Miguel mentions Andrés's English course and classes in England.",
          fr: "Miguel évoque son cours d'anglais et ses classes en Angleterre.",
        },
      },
      {
        question: "En su familia, Julia es…",
        options: [
          "la hija más pequeña.",
          "la hermana mayor.",
          "la hija más guapa.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يقول النص إن لديها شقيقين أكبر منها سناً، لذا فهي الابنة الصغرى.",
          es: "El texto dice que Julia «tiene dos hermanos, mayores que ella», por lo tanto es la menor.",
          en: "She has two brothers older than her, making her the youngest child.",
          fr: "Elle a deux frères plus âgés qu'elle ; elle est donc la plus jeune.",
        },
      },
      {
        question: "El sábado próximo, Miguel va…",
        options: [
          "a conocer a los abuelos de Julia.",
          "a Londres para asistir a un concierto.",
          "al pueblo de sus abuelos.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "دعاه إخوة خوليا لقضاء عطلة نهاية الأسبوع القادمة في قرية أجدادها.",
          es: "Los hermanos de Julia lo han invitado «a pasar el próximo fin de semana en el pueblo de sus abuelos».",
          en: "Julia's brothers invited him to spend next weekend in her grandparents' village.",
          fr: "Les frères de Julia l'ont invité à passer le week-end prochain dans le village de ses grands-parents.",
        },
      },
      {
        question: "Miguel piensa que…",
        options: [
          "en Londres hace mucho frío.",
          "su vida es diferente ahora.",
          "Andrés trabaja demasiado.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يقول ميغيل بوضوح: «منذ أن تعرّفتُ عليها، تغيّرت حياتي».",
          es: "Miguel afirma expresamente: «Desde que la conocí, mi vida ha cambiado».",
          en: "Miguel explicitly writes: 'Since I met her, my life has changed.'",
          fr: "Miguel affirme clairement : « Depuis que je l'ai rencontrée, ma vie a changé ».",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-12",
    level: "A2",
    category: "Anuncios · Tarea 3",
    title: "Seis anuncios cotidianos (Vivienda, viajes, cursos y ocio)",
    estimatedMinutes: 10,
    text: `TEXTO 1
Alquilo habitación doble en piso cerca del metro y de la policía. Baño individual. Para una sola persona. 330 € al mes, gastos incluidos. Piscina e Internet.

TEXTO 2
El hotel Gran Sol y la revista Qué me cuentas invitan a dos lectores. Gana un viaje al Caribe mexicano para dos personas, en el hotel Gran Sol de Riviera Maya. Envía un mensaje contando lo que te gusta más del país centroamericano al 678 72 43 45. Precio: 3,48 € por mensaje, impuestos incluidos. Duración del concurso: hasta el 31 de enero.

TEXTO 3
2.ª edición - Curso superior: Comercialización de publicidad en los medios de comunicación. Título universitario de la Universidad San Jaime. Horario compatible con el trabajo profesional. Prácticas en un periódico, radio o televisión. Duración del curso: del 5 de febrero al 11 de junio. Para más información: 914 435 336 o www.conferenciasyformacion.com.

TEXTO 4
Vuelven los 70. Actuación en vivo. Ven a bailar todos los sábados y domingos al Cañaveral. Sábados: 21:30. Domingos: 18:00 a 22:00. Entrada 10 € (1 bebida). Sonido en directo. Canciones de todos los estilos. Finca Cañaveral. Tfno. 986 145 895.

TEXTO 5
Anuncios por palabras gratuitos en RD. Rivas al Día. La extensión no puede ser superior a 30 palabras. Enviar a: rivasaldia@rivas-vaciamadrid.org. Correo postal: Rd. Rivas al día, Ayuntamiento de Rivas Vaciamadrid, Plaza de la Constitución, 1, 28522 Rivas Vaciamadrid.

TEXTO 6
Oferta de empleo. Plenarium abre las puertas de un nuevo centro. Buscamos: peluqueros-estilistas, esteticistas-masajistas, cocineros-camareros, personal de limpieza, médicos con experiencia en masajes deportivos. Enviar CV a: info@plenarium.es.`,
    glossary: [
      { word: "gastos incluidos", meaning: { ar: "شامل الفواتير والمصاريف", es: "con agua, luz y comunidad ya dentro del precio", en: "bills / utilities included", fr: "charges comprises" } },
      { word: "prácticas", meaning: { ar: "تدريب عملي في مؤسسة", es: "periodo de formación laboral en una empresa", en: "internship / work placement", fr: "stage" } },
      { word: "actuación en vivo", meaning: { ar: "عرض موسيقي حيّ ومباشر", es: "espectáculo musical en directo", en: "live performance", fr: "spectacle en direct" } },
      { word: "extensión", meaning: { ar: "طول النص أو عدد كلماته", es: "longitud o número máximo de palabras", en: "length (of a text)", fr: "longueur (d'un texte)" } },
    ],
    questions: [
      {
        question: "Según el Texto 1, la luz, el agua y la comunidad de este piso…",
        options: [
          "se pagan según el mes.",
          "se pagan en el alquiler.",
          "cuestan unos 300 euros.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يذكر الإعلان الأول «330 € شهرياً، شاملةً المصاريف» (gastos incluidos).",
          es: "El anuncio indica «330 € al mes, gastos incluidos», es decir, están incluidos en el alquiler.",
          en: "Text 1 says '330 € a month, utilities included,' meaning they are part of the rent.",
          fr: "Le texte 1 indique « 330 € par mois, charges comprises ».",
        },
      },
      {
        question: "Según el Texto 2, para conseguir un viaje gratis…",
        options: [
          "se debe llamar por teléfono.",
          "tiene que escribir un texto breve.",
          "hay que contestar una pregunta.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "للمشاركة في المسابقة يجب إرسال رسالة نصية تذكر فيها ما يعجبك أكثر في المكسيك.",
          es: "El texto pide enviar un mensaje «contando lo que te gusta más del país centroamericano».",
          en: "You must send a short text message saying what you like most about Mexico.",
          fr: "Il faut envoyer un bref message expliquant ce que l'on préfère dans ce pays.",
        },
      },
      {
        question: "Según el Texto 3, en este curso…",
        options: [
          "se hacen prácticas en una empresa.",
          "hay que trabajar en un periódico.",
          "se debe tener un título universitario.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يقدّم البرنامج تدريباً عملياً في صحيفة أو إذاعة أو تلفزيون.",
          es: "El anuncio destaca que ofrece «Prácticas en un periódico, radio o televisión».",
          en: "The course includes work placements ('prácticas') at a newspaper, radio, or TV station.",
          fr: "La formation comprend des stages dans un journal, une radio ou une télévision.",
        },
      },
      {
        question: "Según el Texto 4, si va a este espectáculo musical,…",
        options: [
          "va a tener que bailar.",
          "va a escuchar música variada.",
          "debe pagar una bebida.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يشير الإعلان إلى وجود «أغانٍ من جميع الأنماط» (Canciones de todos los estilos).",
          es: "El texto especifica que habrá «Canciones de todos los estilos» y que la entrada ya incluye 1 bebida.",
          en: "Text 4 promises 'Songs of all styles' (and the ticket already includes one drink).",
          fr: "Le texte promet des « chansons de tous styles » (une boisson est déjà comprise).",
        },
      },
      {
        question: "Según el Texto 5, los anuncios en este periódico…",
        options: [
          "cuestan poco dinero.",
          "solo se hacen por correo electrónico.",
          "tienen que ser muy breves.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يوضح الإعلان أن الإعلانات مجانية ولا يجوز أن يتجاوز طولها 30 كلمة.",
          es: "El texto advierte que «La extensión no puede ser superior a 30 palabras» (además son gratuitos).",
          en: "The ads are free and cannot exceed 30 words, so they must be very brief.",
          fr: "Les annonces sont gratuites et limitées à 30 mots maximum.",
        },
      },
      {
        question: "Según el Texto 6, en este anuncio, la empresa…",
        options: [
          "necesita personas para trabajar.",
          "ofrece cuidados a deportistas.",
          "informa de una nueva tienda.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "إنه عرض عمل يبحث عن مصففي شعر وطباخين وموظفي نظافة وأطباء.",
          es: "Es una «Oferta de empleo» que empieza diciendo «Buscamos: peluqueros-estilistas... Enviar CV».",
          en: "It is a job offer listing several positions and asking applicants to send their CV.",
          fr: "C'est une offre d'emploi qui recrute plusieurs profils.",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-13",
    level: "A2",
    category: "Cultura y fiestas · Tarea 4",
    title: "Fiestas españolas (Guía cultural)",
    estimatedMinutes: 10,
    text: `FIESTAS ESPAÑOLAS (Guía cultural)

A. Los Sanfermines (Ejemplo)
El 7 de julio la ciudad de Pamplona se convierte en la capital internacional de la fiesta con la celebración de sus famosos Sanfermines. Sus encierros taurinos encantaron al escritor estadounidense Ernest Hemingway.

B. Descenso del Sella
La prueba de piragüismo que se celebra en el río Sella es un motivo ideal para concentrar a miles de personas que quieren disfrutar de una de las fiestas más divertidas de España.

C. La Tomatina
Una gran batalla en la que muchísimas personas se lanzan miles y miles de tomates. Desde 1945 esta fiesta se celebra cada 29 de agosto en el pueblo valenciano de Buñol.

D. Feira Franca
Cada primer fin de semana de septiembre, Pontevedra se transforma en una máquina del tiempo capaz de llevar al visitante a la Edad Media. Mercados, juegos y exhibiciones llenan la ciudad gallega.

E. Carreras de caballos de Sanlúcar
Con el magnífico escenario de sus playas, en Sanlúcar de Barrameda se celebran las carreras de caballos más antiguas de España.

F. La Mercè
En torno al 24 de septiembre, un espectáculo cultural lleno de agradables sorpresas, como el importante festival de música que todos los años se celebra en una antigua fábrica de cerveza.

G. La Verbena de la Paloma
Se celebra cada año el 15 de agosto. Los madrileños suelen vestirse con el traje típico. Por esas fechas se baila la música tradicional y en muchos lugares se venden churros, el dulce más típico de Madrid.

H. La fiesta de Moros y Cristianos
Se celebra en distintas ciudades y pueblos y es una de las fiestas de más tradición en toda España. La música siempre ha acompañado a esta fiesta.

I. La Semana Santa
Se celebra con la salida a la calle de procesiones. En cada procesión suelen sacar a la calle imágenes religiosas. Es un momento especial en el inicio de la primavera.

J. El Carnaval de Cádiz
El mes de carnaval es el más esperado por los habitantes de Cádiz, que esperan todo el año para disfrazarse con trajes que preparan durante meses. Durante diez días, toda la ciudad es una fiesta, pero, sobre todo, los barrios del casco histórico.

(Adaptado de “Let’s fiesta!”. Babylon Magazine. Nº 9)`,
    glossary: [
      { word: "piragüismo", meaning: { ar: "رياضة التجديف بالقوارب", es: "deporte náutico en piragua o canoa", en: "canoeing / kayaking", fr: "canoë-kayak" } },
      { word: "Edad Media", meaning: { ar: "العصور الوسطى", es: "período histórico entre los siglos V y XV", en: "Middle Ages", fr: "Moyen Âge" } },
      { word: "traje típico", meaning: { ar: "الزي الشعبي التقليدي", es: "vestimenta tradicional de un lugar", en: "traditional costume", fr: "costume traditionnel" } },
      { word: "disfrazarse", meaning: { ar: "يتنكّر بزي احتفالي", es: "ponerse un traje especial para divertirse", en: "to dress up / wear a costume", fr: "se déguiser" } },
    ],
    questions: [
      {
        question: "¿Qué fiesta corresponde al enunciado «Un producto del campo es necesario»?",
        options: [
          "B. Descenso del Sella",
          "C. La Tomatina",
          "F. La Mercè",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في مهرجان «لا توماتينا» يتقاذف الناس آلاف حبات الطماطم، وهي محصول زراعي.",
          es: "En La Tomatina (C) «se lanzan miles y miles de tomates», un producto agrícola.",
          en: "In La Tomatina (C), participants throw thousands of tomatoes, a farm product.",
          fr: "Dans La Tomatina (C), on se lance des milliers de tomates, un produit agricole.",
        },
      },
      {
        question: "¿Qué fiesta corresponde al enunciado «Corren unos animales cerca del mar»?",
        options: [
          "A. Los Sanfermines",
          "E. Carreras de caballos de Sanlúcar",
          "J. El Carnaval de Cádiz",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تُقام سباقات الخيل في سانلوكار على شواطئها بالقرب من البحر.",
          es: "En las Carreras de caballos de Sanlúcar (E), los caballos corren «en el magnífico escenario de sus playas».",
          en: "The horse races in Sanlúcar (E) take place right on the beaches by the sea.",
          fr: "Les courses de chevaux de Sanlúcar (E) se déroulent sur ses plages au bord de la mer.",
        },
      },
      {
        question: "¿Qué fiesta corresponde al enunciado «Se realiza en varias localidades»?",
        options: [
          "D. Feira Franca",
          "H. La fiesta de Moros y Cristianos",
          "I. La Semana Santa",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يذكر النص H أن مهرجان «الموروس وكريستيانوس» يُحتفل به في مدن وقرى مختلفة.",
          es: "La fiesta de Moros y Cristianos (H) «se celebra en distintas ciudades y pueblos».",
          en: "Moros y Cristianos (H) is explicitly described as celebrated 'in different cities and towns.'",
          fr: "Moros y Cristianos (H) est célébrée « dans différentes villes et villages ».",
        },
      },
      {
        question: "¿Qué fiesta corresponde al enunciado «Visten ropas tradicionales»?",
        options: [
          "G. La Verbena de la Paloma",
          "J. El Carnaval de Cádiz",
          "C. La Tomatina",
        ],
        correctIndex: 0,
        explanation: {
          ar: "في فيربينا دي لا بالوما يرتدي أهل مدريد الزي التقليدي (el traje típico).",
          es: "En La Verbena de la Paloma (G), «los madrileños suelen vestirse con el traje típico».",
          en: "During La Verbena de la Paloma (G), Madrid residents wear their traditional costume.",
          fr: "Pendant La Verbena de la Paloma (G), les Madrilènes portent le costume traditionnel.",
        },
      },
      {
        question: "¿Qué fiesta corresponde al enunciado «Se celebra en el agua»?",
        options: [
          "B. Descenso del Sella",
          "E. Carreras de caballos de Sanlúcar",
          "F. La Mercè",
        ],
        correctIndex: 0,
        explanation: {
          ar: "«نزول نهر سيا» هو سباق تجديف بالقوارب يُقام في النهر.",
          es: "El Descenso del Sella (B) es una «prueba de piragüismo que se celebra en el río Sella».",
          en: "Descenso del Sella (B) is a canoeing race held in the Sella river.",
          fr: "Le Descenso del Sella (B) est une épreuve de canoë sur la rivière Sella.",
        },
      },
      {
        question: "¿Qué fiesta corresponde al enunciado «Se pueden comprar objetos de otra época»?",
        options: [
          "D. Feira Franca",
          "G. La Verbena de la Paloma",
          "H. La fiesta de Moros y Cristianos",
        ],
        correctIndex: 0,
        explanation: {
          ar: "في «فيرا فرانكا» تعود بونتيفيدرا إلى العصور الوسطى وتنتشر الأسواق والألعاب التاريخية في المدينة.",
          es: "En la Feira Franca (D), Pontevedra viaja a la Edad Media y «mercados, juegos y exhibiciones llenan la ciudad».",
          en: "Feira Franca (D) recreates the Middle Ages with medieval markets across Pontevedra.",
          fr: "La Feira Franca (D) reconstitue le Moyen Âge avec des marchés historiques.",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-14",
    level: "A2",
    category: "Autobiografía · Tarea 5",
    title: "La infancia de Pablo Neruda (Confieso que he vivido)",
    estimatedMinutes: 12,
    text: `Comenzaré por decir que mi único personaje de los días y los años de mi infancia fue la lluvia, la gran lluvia que cae desde los cielos hasta la frontera. En esta frontera de mi país nací a la vida, a la tierra, a la poesía y a la lluvia.
Me parece que se ha perdido ese arte de llover que veía en mi Araucanía natal. Llovía meses enteros, años enteros. La lluvia caía en hilos que se rompían en los techos y cada casa era un barco que difícilmente llegaba a puerto en aquel océano de invierno. Por los caminos, entre piedras, contra frío y lluvia, andábamos hacia el colegio. Los paraguas se los llevaba el viento. Los abrigos eran caros, los guantes no me gustaban y los zapatos se llenaban de agua. Siempre recordaré los calcetines mojados junto a la mesa.
Temuco es una ciudad sin pasado, pero con tiendas, zapaterías y supermercados. Mis padres llegaron a Temuco, donde yo nací, desde Parral, para trabajar. Allí, en el centro de Chile, nací el 12 de julio de 1904. La vida era dura para los pequeños agricultores del centro del país. Mi abuelo, don José Ángel Reyes, tenía poca tierra y muchos hijos. Mi padre se llamaba José y salió muy joven de la casa de mi abuelo; trabajó como obrero en el puerto y fue conductor de trenes.
En mi casa había una habitación con objetos maravillosos. En el fondo, junto a la ventana, había un calendario con una fotografía de un castillo que yo imaginaba en Europa o en cualquier país lejano. Pero en aquella habitación estaba también el mueble donde se guardaban los libros, y allí estaban las primeras novelas de amor que leí, unos cuantos libros de poesía romántica y una enciclopedia con dibujos que me gustaba mirar una y otra vez.
Llegó el año 1910, un año que recuerdo porque fue cuando comencé a ir al colegio, en un edificio con grandes salas muy oscuras que estaba cerca de un río. En primavera, dejábamos de ir a clase para meter los pies en el agua fría que corría sobre las piedras blancas.
Fui creciendo. Me empezaron a interesar los libros. Los primeros amores se desarrollaban en cartas de amor que escribía a Blanca Wilson, la hija del médico del pueblo. Uno de mis amigos estaba enamorado de ella y me pidió escribirle sus cartas de amor. Un día, me encontré con Blanca por la calle y me preguntó si yo era el autor de las cartas que mi amigo le enviaba. No pude mentirle y le respondí que sí. Entonces me regaló una naranja que no quise comer y guardé como un tesoro. A partir de ese momento, continué escribiéndole larguísimas cartas de amor y recibiendo naranjas.

(Adaptado de Confieso que he vivido, Pablo Neruda)`,
    glossary: [
      { word: "calcetines mojados", meaning: { ar: "جوارب مبللة", es: "prendas de los pies empapadas de agua", en: "wet socks", fr: "chaussettes mouillées" } },
      { word: "obrero", meaning: { ar: "عامل يدوي", es: "trabajador manual", en: "laborer / worker", fr: "ouvrier" } },
      { word: "mueble", meaning: { ar: "خزانة أو قطعة أثاث", es: "objeto de madera para guardar cosas", en: "piece of furniture / cabinet", fr: "meuble" } },
      { word: "tesoro", meaning: { ar: "كنز ثمين", es: "algo muy valioso y apreciado", en: "treasure", fr: "trésor" } },
    ],
    questions: [
      {
        question: "El texto habla de…",
        options: [
          "las casas de Pablo Neruda.",
          "los poemas de este autor.",
          "la infancia del poeta chileno.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يتحدّث النص عن سنوات طفولة الشاعر التشيلي بابلو نيرودا وميلاده في تيموكو ومدرسته وذكرياته الأولى.",
          es: "El fragmento relata los recuerdos de la infancia de Pablo Neruda en Chile.",
          en: "The passage recounts the childhood memories of Chilean poet Pablo Neruda.",
          fr: "Le texte raconte l'enfance du poète chilien Pablo Neruda.",
        },
      },
      {
        question: "Lo que más recuerda el autor de su infancia era…",
        options: [
          "la lluvia que caía a todas horas.",
          "el precio de los abrigos y guantes.",
          "las casas y los barcos en invierno.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يبدأ بقوله: «الشخصية الوحيدة في أيام طفولتي وسنواتها كانت المطر» الذي كان يهطل شهوراً وسنوات كاملة.",
          es: "Afirma que «mi único personaje de los días y los años de mi infancia fue la lluvia», que llovía meses y años enteros.",
          en: "He begins by saying the sole character of his childhood years was the constant rain.",
          fr: "Il explique que le seul personnage de son enfance était la pluie incessante.",
        },
      },
      {
        question: "Según el texto,…",
        options: [
          "ahora llueve más que antes.",
          "ahora llueve de otra forma.",
          "ahora no llueve.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يقول الكاتب: «يبدو لي أن فن هطول المطر الذي كنت أراه في أراوكانيا مسقط رأسي قد فُقد».",
          es: "El poeta comenta: «Me parece que se ha perdido ese arte de llover que veía en mi Araucanía natal».",
          en: "He remarks that 'that art of raining' from his childhood seems to have been lost.",
          fr: "Il remarque que « cet art de pleuvoir » d'autrefois s'est perdu.",
        },
      },
      {
        question: "En la casa de Neruda había…",
        options: [
          "fotos de castillos de Europa.",
          "muchos libros que le gustaban.",
          "muebles de países lejanos.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "كان في تلك الغرفة أثاث تُحفظ فيه الروايات وكتب الشعر الرومانسي والموسوعة ذات الرسوم التي كان يحب تأمّلها مراراً.",
          es: "En su casa estaba «el mueble donde se guardaban los libros»: novelas de amor, poesía romántica y una enciclopedia que miraba una y otra vez.",
          en: "His house had a cabinet filled with romance novels, poetry books, and an illustrated encyclopedia he loved.",
          fr: "Chez lui, un meuble renfermait des romans, de la poésie et une encyclopédie illustrée qu'il adorait.",
        },
      },
      {
        question: "El padre de Pablo Neruda…",
        options: [
          "tenía muchos hermanos.",
          "era taxista profesional.",
          "trabajó en el aeropuerto.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يذكر النص أن جده دون خوسيه أنخل رييس «كان لديه القليل من الأرض والكثير من الأبناء».",
          es: "El texto dice que su abuelo «tenía poca tierra y muchos hijos», así que su padre tenía muchos hermanos.",
          en: "His grandfather had 'little land and many children,' so Neruda's father had many siblings.",
          fr: "Son grand-père avait beaucoup d'enfants, donc son père avait de nombreux frères et sœurs.",
        },
      },
      {
        question: "Blanca Wilson era…",
        options: [
          "la novia de su amigo.",
          "el primer amor de Neruda.",
          "la chica que le gustaba.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يكتب نيرودا: «الحب الأول كان يتشكّل في رسائل الحب التي كنت أكتبها لبلانكا ويلسون».",
          es: "Neruda escribe: «Los primeros amores se desarrollaban en cartas de amor que escribía a Blanca Wilson».",
          en: "Neruda introduces Blanca Wilson when talking about his 'first loves' and love letters.",
          fr: "Neruda présente Blanca Wilson en évoquant ses « premiers amours » et ses lettres.",
        },
      },
    ],
  },
  {
    id: "read-a2-dele-15",
    level: "A2",
    category: "Biografía · Tarea 5",
    title: "El cineasta Daniel Sánchez Arévalo",
    estimatedMinutes: 12,
    text: `Daniel Sánchez Arévalo (Madrid, 1970) no supo que quería ser director de cine hasta muy tarde, como le pasó a Luis Buñuel. No fue de esos niños a los que su padre regaló una cámara de vídeo y desde muy pequeño ya sabían que querían dedicarse al cine. Daniel no tenía claro lo que quería hacer, como muchos chicos de su edad, con problemas, como los jóvenes que se encontraba en la calle donde ha vivido toda su vida, cerca de su madre, su tía y sus amigos, una calle donde ha rodado su primera película, Azuloscurocasinegro.
Daniel estudió Empresariales porque sabía que podía trabajar, aunque no le gustaba. Siempre ha tenido mucho sentido de la responsabilidad, algo por lo que su psicólogo se ha enfadado siempre con él; ha cargado con problemas que no son suyos sin preguntar por qué, como el protagonista de Azuloscurocasinegro, que fue la gran sorpresa del pasado Festival de Málaga de cine español y que lo presentó como uno de los cineastas jóvenes con más posibilidades de éxito y de futuro.
Daniel nació en una familia de artistas, con un padre pintor, José Ramón Sánchez, una madre actriz, Carmen Arévalo, su hermana Paula, que es bailarina en el Teatro de la Danza de Holanda, y un hermano realizador de televisión, Ignacio; pero él no quería dedicarse al mundo artístico. Sin embargo, por las tardes, al salir del colegio Montserrat –uno de los centros públicos más famosos de Madrid– con el bocadillo entre los dientes, le encantaba mirar a su padre pintando en su estudio, en silencio. Hoy vive entre cuadros suyos, y guarda los carteles que su padre hizo en 1979 con las ciudades llenas de parques y los niños corriendo por las calles. Su padre creyó en un mundo feliz, ideal, cuando comenzó la democracia española.
Entre las pocas cosas que le hacían reír a Daniel estaba la televisión, algunas series de su adolescencia. Ese gusto por la televisión lo llevó a escribir en secreto un guión de la serie española Farmacia de guardia, que dio a su hermano. A Ignacio le gustó y se lo entregó al director, Antonio Mercero, que decidió contratarlo como guionista. Así ha aprendido Sánchez Arévalo su profesión. Hizo algunos cortometrajes hasta que pudo filmar su primera película, con muy poco dinero. “Estudiar Empresariales me ha enseñado que ahorrar es muy importante”.
Para poder llegar hasta aquí ha tenido que ir aprendiendo en cada trabajo. Sus primeros cortometrajes (Gol, Carrefouring y Profilaxis), fueron hechos con mucho sentido del humor, y Express fue el corto que le gustó a Julio Medem, que le pagó su siguiente proyecto. Ahora está contando la historia de un portero y su hijo, que no quiere trabajar en la misma casa que su padre.

(Adaptado de El País Semanal. Nº 1559)`,
    glossary: [
      { word: "rodar una película", meaning: { ar: "يصوّر فيلماً", es: "filmar o grabar una película", en: "to shoot / film a movie", fr: "tourner un film" } },
      { word: "Empresariales", meaning: { ar: "إدارة الأعمال", es: "estudios universitarios sobre gestión de empresas", en: "business studies", fr: "études de gestion / commerce" } },
      { word: "guionista", meaning: { ar: "كاتب سيناريو", es: "persona que escribe los guiones de cine o televisión", en: "screenwriter", fr: "scénariste" } },
      { word: "cortometraje", meaning: { ar: "فيلم قصير", es: "película de poca duración", en: "short film", fr: "court-métrage" } },
    ],
    questions: [
      {
        question: "El texto trata sobre…",
        options: [
          "un chico que no quería estudiar.",
          "cómo llegó Daniel a hacer cine.",
          "una familia de economistas.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يروي المقال مسيرة دانييل سانتشيث أريبالو من دراسة إدارة الأعمال إلى كتابة السيناريو وإخراج الأفلام.",
          es: "La biografía explica cómo Daniel Sánchez Arévalo descubrió su vocación y llegó a dirigir películas.",
          en: "The biography traces how Daniel Sánchez Arévalo ended up becoming a film director.",
          fr: "L'article retrace le parcours qui a mené Daniel à la réalisation cinématographique.",
        },
      },
      {
        question: "Además de director de cine, Daniel ha trabajado como…",
        options: ["portero.", "economista.", "guionista."],
        correctIndex: 2,
        explanation: {
          ar: "تعاقد معه المخرج أنطونيو ميرثيرو ككاتب سيناريو (guionista) لمسلسل Farmacia de guardia.",
          es: "Antonio Mercero «decidió contratarlo como guionista. Así ha aprendido Sánchez Arévalo su profesión».",
          en: "Director Antonio Mercero hired him as a screenwriter ('guionista'), which is how he learned his craft.",
          fr: "Il a été engagé comme scénariste (« guionista ») par Antonio Mercero.",
        },
      },
      {
        question: "Actualmente, Daniel…",
        options: [
          "está trabajando en una nueva película.",
          "ahorra para su próxima película.",
          "no quiere trabajar con su padre.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "في الجملة الأخيرة يوضح النص أنه «يروي الآن قصة بواب وابنه» في مشروعه الحالي.",
          es: "El final del texto dice: «Ahora está contando la historia de un portero y su hijo».",
          en: "The closing sentence notes he is currently working on the story of a concierge and his son.",
          fr: "La fin du texte indique qu'il travaille actuellement sur l'histoire d'un concierge et de son fils.",
        },
      },
      {
        question: "Cuando era niño…",
        options: [
          "iba a un colegio cerca de su casa.",
          "solo quería ser director de cine.",
          "nunca cambió de barrio.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يذكر النص أنه التقى بالشباب «في الشارع الذي عاش فيه طوال حياته» (en la calle donde ha vivido toda su vida).",
          es: "El texto señala que se encontraba con los jóvenes «en la calle donde ha vivido toda su vida».",
          en: "The text says he grew up 'on the street where he has lived his entire life.'",
          fr: "Le texte précise qu'il a grandi « dans la rue où il a vécu toute sa vie ».",
        },
      },
      {
        question: "Según el texto, el padre de Daniel…",
        options: [
          "vivía en un estudio lleno de cuadros.",
          "le regaló una cámara de vídeo.",
          "creía en la democracia española.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يذكر النص حرفياً: «آمن والده بعالم سعيد ومثالي عندما بدأت الديمقراطية الإسبانية».",
          es: "Se indica literalmente que «Su padre creyó en un mundo feliz, ideal, cuando comenzó la democracia española».",
          en: "The text states his father believed in an ideal, happy world when Spanish democracy began.",
          fr: "Le texte affirme que son père croyait en un monde heureux au début de la démocratie espagnole.",
        },
      },
      {
        question: "Según el texto…",
        options: [
          "Daniel no quiere trabajar en lo mismo que su padre.",
          "su película Azuloscurocasinegro gustó al público.",
          "trabaja como actor en algunas series de televisión.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "كانت فيلمه الأول «المفاجأة الكبرى في مهرجان مالقة» وقدّمه كأحد المخرجين الشباب الواعدين.",
          es: "Su película Azuloscurocasinegro «fue la gran sorpresa del pasado Festival de Málaga».",
          en: "His debut film Azuloscurocasinegro was the big surprise of the Málaga Film Festival.",
          fr: "Son film Azuloscurocasinegro a été la grande surprise du Festival de Malaga.",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-1",
    level: "B1",
    category: "Reseñas de libros · Tarea 1",
    title: "Gustos literarios y revista de libros",
    estimatedMinutes: 12,
    text: `REVISTA LITERARIA — Diez resúmenes de libros:

A. El ángel gordo. José A. Ramírez Lozano.
Un delicioso cuento para niños de seis años o más, que narra las aventuras de Belmiro, el ángel más niño de todo el cielo, en su primer viaje a la Tierra, para trabajar como ángel que ayuda a los niños de su edad. Pero aquí, como le gustan tanto los dulces, no hace más que cometer errores…

B. Adaptarse a la marea. Eduardo Punset.
En este libro, Punset traslada las enseñanzas de la física, la biología y la psicología evolutiva a las dificultades del día a día, y las convierte en la fórmula para triunfar en nuestra vida cotidiana.

C. La vida en rojo. Jorge Castañeda.
El autor descubre las caras más desconocidas de Ernesto “Che” Guevara, el hombre que marcó la vida de varias generaciones. El Che es analizado aquí a la luz de varias fuentes y documentos, que nunca antes se habían publicado.

D. Los días que vivimos peligrosamente. Mariano Guindal.
La cara desconocida de la peor crisis económica que ha vivido España, explicada por uno de los periodistas económicos más conocidos, testigo directo de todo este proceso. El libro cuenta lo que pasó en los días que el país vivió graves dificultades después de la dimisión del ministro de Economía.

E. Los personajes y la democracia. Inocencio Arias.
Un revelador viaje por la política internacional española de la mano de Inocencio Arias, uno de los pocos diplomáticos que ha trabajado para varios presidentes españoles en la etapa democrática. Un libro imprescindible para conocer los secretos de la diplomacia española.

F. Tanta pasión para nada. Julio Llamazares.
Esta recopilación de cuentos comprende la mayoría de los que ha escrito el novelista desde hace años. En una época como esta, en la que los escaparates de las librerías están llenos de libros de ayuda y de novelas de entretenimiento, el título quizá sorprenda, pero se corresponde con el contenido de los textos.

G. Caligrafía de los sueños. Juan Marsé.
A mediados de los años cuarenta, Ringo era un chico de quince años que pasaba las horas sin hacer nada en el bar de la señora Paquita, moviendo los dedos sobre la mesa. En ese local del barrio de Gracia barcelonés, el chico es testigo de la historia de amor entre Vicky Mir y el señor Alonso.

H. El retorno del Doctor Eclipse. Moni Pérez y Guillermo Martínez.
Solo unos pocos conocen la existencia de Kinesia. En este pueblo secreto, los científicos más brillantes de la Tierra trabajan en los inventos del futuro, alejados de las preocupaciones del mundo. Pero el secreto mejor guardado de Kinesia es una familia: ¡los cinco Cinéticos!

I. 16 olímpicos muy, muy importantes. César Fernández.
Un fantástico álbum para los que quieren conocer mejor la vida y el trabajo de algunos de los deportistas olímpicos más importantes del mundo (Miguel Induráin, Nadia Comaneci, Marc Spitz, Rafa Nadal…). Con enlaces a páginas de Internet para completar la información y con dibujos de Violeta Monreal.

J. La más bella historia de amor de Paula Cortázar. Antonio Gómez Rufo.
Daniel, un soldado español, regresa herido de Afganistán. Una bomba le ha dejado desfigurada la cara, pero la cirugía estética lo convierte en un hombre de una belleza ideal. Con lo que él no cuenta, ni tampoco Paula, su novia, es con la cantidad de sorpresas que van a vivir.

(Fuente: Librerías L.)`,
    glossary: [
      { word: "recopilación", meaning: { ar: "مجموعة مختارة / ديوان", es: "colección reunida de obras", en: "compilation / collection", fr: "recueil / compilation" } },
      { word: "escaparate", meaning: { ar: "واجهة عرض المتجر", es: "vitrina de una tienda", en: "shop window", fr: "vitrine" } },
      { word: "divulgación científica", meaning: { ar: "تبسيط العلوم للجمهور", es: "difusión accesible de la ciencia", en: "popular science", fr: "vulgarisation scientifique" } },
      { word: "dimisión", meaning: { ar: "استقالة", es: "renuncia a un cargo", en: "resignation", fr: "démission" } },
    ],
    questions: [
      {
        question: "Juan: «A mi hijo Pablo, que tiene 15 años, le encantan las novelas de ciencia-ficción.»",
        options: [
          "A. El ángel gordo",
          "G. Caligrafía de los sueños",
          "H. El retorno del Doctor Eclipse",
          "I. 16 olímpicos muy, muy importantes",
        ],
        correctIndex: 2,
        explanation: {
          ar: "رواية «عودة الدكتور إكليبس» (H) تدور في قرية سرية يعمل فيها ألمع العلماء على اختراعات المستقبل، ما يناسب محبّي الخيال العلمي.",
          es: "En «El retorno del Doctor Eclipse» (H), los científicos más brillantes trabajan en los inventos del futuro en un pueblo secreto.",
          en: "Book H features scientists working on future inventions in a secret town, matching science fiction.",
          fr: "Le livre H présente des scientifiques travaillant sur les inventions du futur dans un village secret.",
        },
      },
      {
        question: "Gabriel: «No me gusta leer novelas, prefiero historias más cortas para poder leer cuando voy en el autobús al trabajo. Siempre que puedo compro un volumen con toda la obra de un autor.»",
        options: [
          "B. Adaptarse a la marea",
          "F. Tanta pasión para nada",
          "G. Caligrafía de los sueños",
          "J. La más bella historia de amor de Paula Cortázar",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الكتاب (F) عبارة عن مجموعة قصصية تضم معظم ما كتبه المؤلف منذ سنوات، وهي مثالية لمن يفضل القصص القصيرة على الروايات.",
          es: "«Tanta pasión para nada» (F) es una recopilación de cuentos que reúne la mayoría de los relatos escritos por el autor.",
          en: "Book F is a collection of short stories compiling most of the author's shorter fiction.",
          fr: "Le livre F est un recueil de nouvelles regroupant la majorité des récits courts de l'auteur.",
        },
      },
      {
        question: "Rocío: «Me encantan las novelas de amor, sobre todo si tienen muchas aventuras y a los personajes les pasan muchas cosas.»",
        options: [
          "C. La vida en rojo",
          "F. Tanta pasión para nada",
          "G. Caligrafía de los sueños",
          "J. La más bella historia de amor de Paula Cortázar",
        ],
        correctIndex: 3,
        explanation: {
          ar: "الكتاب (J) يروي قصة حب مليئة بالمفاجآت والأحداث غير المتوقعة بين جندي عائد من أفغانستان وحبيبته باولا.",
          es: "La novela J cuenta la historia de amor entre Daniel y Paula, marcada por una gran cantidad de sorpresas.",
          en: "Book J tells a love story full of dramatic twists and surprises for Daniel and Paula.",
          fr: "Le roman J raconte une histoire d'amour pleine de péripéties et de surprises.",
        },
      },
      {
        question: "Antonio: «Me gustan los libros de divulgación científica, que tengan un poco de muchos temas y que se puedan leer fácilmente.»",
        options: [
          "B. Adaptarse a la marea",
          "D. Los días que vivimos peligrosamente",
          "H. El retorno del Doctor Eclipse",
          "I. 16 olímpicos muy, muy importantes",
        ],
        correctIndex: 0,
        explanation: {
          ar: "كتاب إدواردو بونسيت (B) ينقل دروس الفيزياء والأحياء وعلم النفس التطوري بلغة عملية تساعد القارئ في حياته اليومية.",
          es: "En «Adaptarse a la marea» (B), Punset acerca la física, la biología y la psicología evolutiva a la vida cotidiana.",
          en: "Book B brings physics, biology, and evolutionary psychology into everyday life in an accessible way.",
          fr: "Le livre B vulgarise la physique, la biologie et la psychologie pour le quotidien.",
        },
      },
      {
        question: "Estela: «Quiero regalarle a Sara, mi hija pequeña, que está aprendiendo a leer, un libro que sea divertido y que tenga un protagonista de su edad más o menos.»",
        options: [
          "A. El ángel gordo",
          "G. Caligrafía de los sueños",
          "H. El retorno del Doctor Eclipse",
          "I. 16 olímpicos muy, muy importantes",
        ],
        correctIndex: 0,
        explanation: {
          ar: "كتاب «الملاك السمين» (A) قصة طريفة للأطفال من سن 6 سنوات، بطلها أصغر ملاك يساعد الأطفال في مثل عمره ويرتكب أخطاءً مضحكة.",
          es: "«El ángel gordo» (A) es un cuento para niños desde seis años con un joven protagonista cómico de su edad.",
          en: "Book A is a humorous story for children aged 6+ whose protagonist helps kids his own age.",
          fr: "Le livre A est un conte amusant dès 6 ans dont le héros aide des enfants de son âge.",
        },
      },
      {
        question: "Nuria: «Me interesa mucho la historia, las relaciones internacionales y también la vida pública. Quiero informarme de lo que ha pasado y conocer cómo se han tomado decisiones importantes.»",
        options: [
          "C. La vida en rojo",
          "D. Los días que vivimos peligrosamente",
          "E. Los personajes y la democracia",
          "I. 16 olímpicos muy, muy importantes",
        ],
        correctIndex: 2,
        explanation: {
          ar: "كتاب الدبلوماسي إينوسينسيو أرياس (E) يقدم رحلة كاشفة عبر السياسة الدولية الإسبانية وأسرار الدبلوماسية في المرحلة الديمقراطية.",
          es: "«Los personajes y la democracia» (E) trata sobre política internacional, diplomacia y presidentes españoles en democracia.",
          en: "Book E explores international politics, diplomacy, and democratic leadership in Spain.",
          fr: "Le livre E retrace la politique internationale et les secrets de la diplomatie espagnole.",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-2",
    level: "B1",
    category: "Cartelera de ocio · Tarea 1",
    title: "Propuestas de ocio en Madrid",
    estimatedMinutes: 12,
    text: `PROPUESTAS DE OCIO:

A. Gasset Habana es un restaurante temático dedicado a la Cuba colonial. Este local recupera todas las tradiciones cubanas, tanto en costumbres como en gastronomía. Destacan los mojitos, los daiquiris y una selección de cubalibres y gin-tonics preparados a partir de diferentes tipos de ron y ginebra.

B. Faunia acoge hasta el 30 de septiembre la muestra “Experiencia dinosaurios” en el que los visitantes pueden disfrutar de once figuras a tamaño real, con sonidos y movimientos mecanizados. Las figuras están colocadas entre los árboles del parque para que la experiencia sea lo más parecida posible a las ya míticas aventuras de la película Parque Jurásico.

C. El Festival de Jazz de Vitoria celebra este año su trigésimo séptima edición. Desde el 16 al 20 de julio, el jazz llenará los dos escenarios del festival: el Polideportivo Mendizorroza, en el que actuarán grandes estrellas, y el Teatro Principal, con actuaciones de artistas menos conocidos. La mezcla de grupos y solistas famosos con otros que comienzan a despegar, es una de las señas de identidad del Festival de Jazz vitoriano.

D. El Círculo de Bellas Artes es una entidad fundada a finales del siglo XIX. Ocupa un palacio, declarado monumento nacional, que se encuentra entre la Puerta de Alcalá y la Puerta del Sol. Su actividad se caracteriza por la programación de exposiciones y actos culturales. Desde su terraza se puede disfrutar de una vista espectacular de Madrid.

E. Lolina Café. Para aquellos que piensan que cualquier tiempo pasado fue mejor, les encantará saber que en Madrid se puede viajar en el tiempo a los años sesenta y setenta. Los nostálgicos disfrutarán de este sitio que se encuentra en pleno barrio de Malasaña y en el que se puede desayunar, comer, merendar o cenar junto a la pista de baile. La carta tiene diferentes tipos de ensaladas, deliciosos platos para picar, grandes bocadillos calientes y una amplia selección de tartas caseras.

F. ¡Ay Carmela! El director Andrés Lima estrena la versión musical de una obra que ya ha tenido varias versiones teatrales. Una mirada hacia la comedia musical española partiendo de la raíz del folclore hispano, aunque desde una sonoridad de técnica moderna, que une los pasodobles, las marchas militares y los himnos religiosos con las nuevas piezas originales compuestas para esta obra.

G. MULAFEST es el festival de Tendencias Urbanas de Madrid. Es un gran espacio para la creatividad que reúne en un mismo espacio, y durante cuatro días, a los amantes del tatuaje, el motor, el arte urbano, la música… Un festival único que el año pasado reunió a más de 25.000 asistentes. MULAFEST también es música, por eso este año habrá una programación de conciertos al aire libre.

H. Martínez Bar es una de las coctelerías con más personalidad de Madrid. Está inspirada en los grandes bares de los años treinta y ha sabido reinventar lo clásico para convertirlo en modernidad. Cada sábado a partir de las 14 h. suenan canciones de principios del siglo XX en un auténtico gramófono. Todos los discos que pinchan son auténticas piezas de museo.

I. Chocolatería de San Ginés es uno de los rincones míticos de Madrid, ya que su nombre y su historia han acompañado a varias generaciones. En sus dos plantas y su terracita, puedes disfrutar del más típico desayuno madrileño: churros y porras con chocolate. Abre todos los días del año hasta altas horas de la madrugada. Situada cerca de la Puerta del Sol es el lugar donde mucha gente suele desayunar después de una noche de marcha.

J. La terraza del hotel Emperador ofrece 500 metros con las mejores vistas de Madrid. Este año, también se transforma en un club de playa para quienes no pueden viajar a la costa. Además de la vista, hay platos ligeros, cócteles variados y un montón de ofertas (música incluida) para disfrutar del verano urbano.`,
    glossary: [
      { word: "de marcha", meaning: { ar: "في سهرة ليلية", es: "de fiesta nocturna", en: "out partying at night", fr: "en sortie nocturne" } },
      { word: "al aire libre", meaning: { ar: "في الهواء الطلق", es: "en un espacio abierto exterior", en: "outdoors / open-air", fr: "en plein air" } },
      { word: "despegar", meaning: { ar: "ينطلق / يحقق نجاحاً", es: "empezar a tener éxito", en: "to take off (career)", fr: "décoller / percer" } },
      { word: "acoger", meaning: { ar: "يستضيف", es: "albergar un evento", en: "to host", fr: "accueillir" } },
    ],
    questions: [
      {
        question: "César: «Me encantan los conciertos en espacios abiertos.»",
        options: [
          "C. El Festival de Jazz de Vitoria",
          "F. ¡Ay Carmela!",
          "G. MULAFEST",
          "H. Martínez Bar",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يذكر وصف مهرجان MULAFEST (G) أن برنامج هذا العام سيتضمن حفلات موسيقية في الهواء الطلق (conciertos al aire libre).",
          es: "La propuesta G indica explícitamente que habrá «una programación de conciertos al aire libre».",
          en: "Option G explicitly states it features an open-air concert program.",
          fr: "La proposition G annonce une programmation de concerts en plein air.",
        },
      },
      {
        question: "Liliana: «Queremos ir a desayunar cuando salgamos de la discoteca.»",
        options: [
          "A. Gasset Habana",
          "E. Lolina Café",
          "I. Chocolatería de San Ginés",
          "J. La terraza del hotel Emperador",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تُعدّ Chocolatería de San Ginés (I) المكان المعتاد لتناول الإفطار المدريدي بعد سهرة ليلية (después de una noche de marcha).",
          es: "San Ginés (I) abre hasta la madrugada y es donde «mucha gente suele desayunar después de una noche de marcha».",
          en: "San Ginés (I) stays open until the early hours and is famous for breakfast after a night out.",
          fr: "San Ginés (I) est l'endroit typique pour prendre le petit-déjeuner après une nuit de fête.",
        },
      },
      {
        question: "Salva: «Me encantaría tomar el sol y bañarme, pero no puedo salir de la ciudad porque el próximo lunes trabajo.»",
        options: [
          "B. Faunia («Experiencia dinosaurios»)",
          "D. El Círculo de Bellas Artes",
          "G. MULAFEST",
          "J. La terraza del hotel Emperador",
        ],
        correctIndex: 3,
        explanation: {
          ar: "تتحول شرفة فندق Emperador (J) إلى نادي شاطئ حضري لمن لا يستطيعون السفر إلى الساحل.",
          es: "La terraza del hotel Emperador (J) se transforma en un club de playa «para quienes no pueden viajar a la costa».",
          en: "The Hotel Emperador rooftop (J) turns into an urban beach club for those who cannot travel to the coast.",
          fr: "La terrasse de l'hôtel Emperador (J) devient un club de plage pour ceux qui restent en ville.",
        },
      },
      {
        question: "Óscar: «Me encantan los espectáculos basados en canciones.»",
        options: [
          "C. El Festival de Jazz de Vitoria",
          "E. Lolina Café",
          "F. ¡Ay Carmela!",
          "H. Martínez Bar",
        ],
        correctIndex: 2,
        explanation: {
          ar: "عمل «¡Ay Carmela!» (F) هو نسخة موسيقية تجمع الباسودوبلي والأناشيد ومقطوعات أصلية جديدة.",
          es: "¡Ay Carmela! (F) es la «versión musical» de la obra teatral con piezas originales y canciones tradicionales.",
          en: "¡Ay Carmela! (F) is a musical comedy stage adaptation built around songs.",
          fr: "¡Ay Carmela! (F) est l'adaptation musicale d'une pièce de théâtre.",
        },
      },
      {
        question: "Pedro: «Mis pequeños disfrutan cuando los llevo a zoológicos o a exposiciones sobre animales, sobre todo si son prehistóricos.»",
        options: [
          "B. Faunia («Experiencia dinosaurios»)",
          "D. El Círculo de Bellas Artes",
          "G. MULAFEST",
          "I. Chocolatería de San Ginés",
        ],
        correctIndex: 0,
        explanation: {
          ar: "تستضيف حديقة Faunia (B) معرض «تجربة الديناصورات» الذي يضم مجسمات بحجم طبيعي وأصوات وحركات ميكانيكية.",
          es: "Faunia (B) acoge la muestra «Experiencia dinosaurios» con figuras a tamaño real en el parque.",
          en: "Faunia (B) hosts the life-size 'Dinosaur Experience' exhibition among the park's trees.",
          fr: "Faunia (B) accueille l'exposition « Expérience dinosaures » avec des figures grandeur nature.",
        },
      },
      {
        question: "Maya: «Me encantan las vistas panorámicas y sobre todo los edificios dedicados a promocionar actividades artísticas.»",
        options: [
          "A. Gasset Habana",
          "D. El Círculo de Bellas Artes",
          "E. Lolina Café",
          "J. La terraza del hotel Emperador",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يشغل Círculo de Bellas Artes (D) قصراً مخصصاً للمعارض والفعاليات الثقافية، وتوفر شرفته إطلالة بانورامية رائعة على مدريد.",
          es: "El Círculo de Bellas Artes (D) programa exposiciones y actos culturales y ofrece una vista espectacular de Madrid.",
          en: "El Círculo de Bellas Artes (D) hosts art exhibitions and cultural events and has panoramic views from its rooftop.",
          fr: "Le Círculo de Bellas Artes (D) propose des expositions culturelles et une vue panoramique sur Madrid.",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-3",
    level: "B1",
    category: "Artículo cultural · Tarea 2",
    title: "Historia de la moda en España",
    estimatedMinutes: 14,
    text: `Seguramente no hay en la historia de la moda un siglo con tanto movimiento como el que dejamos atrás hace poco más de una década. El siglo XX, con sus continuos avances sociales, significó para las mujeres la conquista de muchas reivindicaciones que afectaron no solo a sus derechos, sino también a su forma de vestir.

En España, deprimida por la reciente pérdida de las colonias, a principio de siglo, para la mayoría de las mujeres, la moda casi no existía. Educadas en las labores de costura y de bordados, las clases más pobres hacían su propia ropa, mientras que la burguesía dejaba el tema en manos de modistas, sastres y costureras.

En 1909 nació en Barcelona Hogar y Moda, una de las primeras revistas para mujeres. A través de sus páginas, las españolas se enteraron de lo que se llevaba en Londres o en París, y un par de décadas más tarde, en el cine americano. En ella aparecieron las primeras mujeres con el pelo corto que bebían, fumaban y bailaban. Los locos años 20 llegaron a nuestro país casi en los 30.

En San Sebastián, la burguesía invadía las playas para intentar coger un rayo de sol. Poco a poco, se descubrió que las españolas tenían brazos, hombros y piernas. Solo unas pocas jóvenes ricas de Madrid, Barcelona u otras ciudades grandes, se atrevían a ser modernas o podían permitírselo. Las más adelantadas imitaban el estilo francés. Aquellas figuras masculinas eran mucho más que una simple apariencia. Estas inconformistas renunciaban a ser delicadas mujeres guiadas por los hombres. Querían vestirse y comportarse a su gusto.

Cuando parecía que las mujeres de nuestro país empezaban a tener un futuro, la llegada de la dictadura del general Primo de Rivera significó un nuevo paso atrás en las libertades.

Afortunadamente para las mujeres, el 14 de abril de 1931 se proclamó la República, un régimen que significó grandes avances como la llegada del voto femenino, el divorcio y el matrimonio civil. A pesar de ello, no todas se vieron igualmente beneficiadas: en los pueblos, las mujeres seguían vistiendo de negro. La dictadura franquista aisló a España del resto del mundo y la miseria de la posguerra cambió las prioridades: era más importante comer que vestir bien.

Con la década de los 50 comienza la época del desarrollo, la industrialización y el turismo. Otra gran revolución fue la aparición de las fibras sintéticas a finales de los 40. Permitían dotar de elasticidad a los tejidos y las prendas se adaptaban al cuerpo.

(Adaptado de Anna Vallés. “La vida interior de las españolas”. El País, 6 de mayo de 2012.)`,
    glossary: [
      { word: "reivindicaciones", meaning: { ar: "مطالبات بالحقوق", es: "demandas de derechos", en: "demands / claims", fr: "revendications" } },
      { word: "costura y bordados", meaning: { ar: "الخياطة والتطريز", es: "coser y adornar telas con hilo", en: "sewing and embroidery", fr: "couture et broderie" } },
      { word: "inconformistas", meaning: { ar: "رافضات للقيود التقليدية", es: "personas que rechazan las normas impuestas", en: "nonconformists", fr: "anticonformistes" } },
      { word: "fibras sintéticas", meaning: { ar: "ألياف اصطناعية", es: "tejidos creados artificialmente", en: "synthetic fibers", fr: "fibres synthétiques" } },
    ],
    questions: [
      {
        question: "Este texto fue escrito…",
        options: [
          "a finales del siglo XX.",
          "a principios del siglo XX.",
          "a principios del siglo XXI.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يبدأ النص بذكر أننا تركنا القرن العشرين قبل أكثر من عقد بقليل، والمقال منشور في مايو 2012 (بداية القرن الحادي والعشرين).",
          es: "El texto habla del siglo XX como algo que «dejamos atrás hace poco más de una década» y data de 2012 (principios del siglo XXI).",
          en: "The opening says we left the 20th century behind 'just over a decade ago' (published in 2012, early 21st century).",
          fr: "Le texte évoque le XXe siècle comme achevé « il y a un peu plus d'une décennie » (publié en 2012, début XXIe).",
        },
      },
      {
        question: "Según el texto, las mujeres pobres de principios de siglo…",
        options: [
          "no podían vestir a la moda por falta de dinero.",
          "cosían sus vestidos porque les habían enseñado.",
          "compraban en tiendas la ropa que usaban.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تعلّمت نساء الطبقات الفقيرة الخياطة والتطريز وكنّ يصنعن ملابسهن بأنفسهن.",
          es: "«Educadas en las labores de costura y de bordados, las clases más pobres hacían su propia ropa».",
          en: "Trained in sewing and embroidery, poorer women made their own clothes.",
          fr: "Éduquées à la couture et à la broderie, les femmes des classes populaires confectionnaient leurs vêtements.",
        },
      },
      {
        question: "La revista Hogar y Moda…",
        options: [
          "se publicaba fuera de España.",
          "mostraba a las actrices de cine.",
          "enseñaba a bailar mejor en público.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "وُلدت المجلة في برشلونة ونقلت صيحات لندن وباريس، ثم ظهرت فيها نجمات السينما الأمريكية بقصّات الشعر القصير.",
          es: "Nació en Barcelona y sus páginas mostraban lo que se llevaba en Europa y después en el cine americano.",
          en: "Founded in Barcelona, it informed readers about styles in London, Paris, and later American cinema.",
          fr: "Née à Barcelone, elle présentait la mode de Londres, Paris et ensuite du cinéma américain.",
        },
      },
      {
        question: "Las mujeres empezaron a mostrar partes de su cuerpo…",
        options: [
          "con la costumbre de tomar el sol.",
          "porque llevaban el pelo muy corto.",
          "durante la dictadura de Primo de Rivera.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "على شواطئ سان سيباستيان للتشمس بدأ الناس يرون أذرع النساء وأكتافهن وسيقانهن.",
          es: "En las playas de San Sebastián, «para intentar coger un rayo de sol», se descubrió que tenían «brazos, hombros y piernas».",
          en: "On San Sebastián beaches, sunbathing gradually led women to uncover arms, shoulders, and legs.",
          fr: "Sur les plages de Saint-Sébastien, en prenant le soleil, les femmes commencèrent à découvrir bras et jambes.",
        },
      },
      {
        question: "Las primeras españolas que copiaron la moda francesa…",
        options: [
          "fueron las chicas de San Sebastián.",
          "lo hicieron aconsejadas por sus maridos.",
          "lo hicieron para decidir con libertad.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "قلّدت الشابات الأكثر تقدماً في المدن الكبرى الأسلوب الفرنسي لأنهنّ أردن اختيار لباسهن وتصرفاتهن بحرية دون توجيه من الرجال.",
          es: "Las inconformistas que imitaban el estilo francés «querían vestirse y comportarse a su gusto», sin ser guiadas por los hombres.",
          en: "Those who imitated the French style wanted to dress and behave freely as they chose.",
          fr: "Celles qui imitaient le style français voulaient s'habiller et agir librement à leur guise.",
        },
      },
      {
        question: "En la España rural, después de la guerra civil…",
        options: [
          "las mujeres siguieron vistiendo igual.",
          "reapareció el interés por la moda.",
          "se popularizaron las fibras sintéticas.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "في القرى ظلّت النساء يرتدين الأسود، وبعد الحرب الأهلية كانت الأولوية للطعام لا للموضة.",
          es: "«En los pueblos, las mujeres seguían vistiendo de negro» y la miseria de la posguerra hizo más importante comer que vestir bien.",
          en: "In rural villages women continued wearing black, and postwar poverty pushed fashion aside.",
          fr: "Dans les villages, les femmes continuaient de s'habiller en noir et la misère d'après-guerre primait sur la mode.",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-4",
    level: "B1",
    category: "Historia del cine · Tarea 2",
    title: "Los inicios del cine en Perú",
    estimatedMinutes: 14,
    text: `Los peruanos conocieron el cine el sábado 2 de enero de 1897, cuando se realizó la primera función pública en la ciudad de Lima, capital del Perú. El aparato de imágenes móviles usado en esa sesión fue el Vitascopio de Edison. El cinematógrafo Lumière llegó pocos días después y su presentación en sociedad fue el 2 de febrero de 1897.

Los espectadores de esos primeros aparatos fueron testigos de la Guerra del Pacífico, que había enfrentado a Bolivia y Perú contra Chile menos de veinte años antes. La ocupación de Lima por las tropas chilenas durante la guerra, la pérdida de territorios y los problemas económicos que dejó la guerra ocasionaron la crisis más grave sufrida por el país desde su independencia en 1821.

El cine llegó durante el gobierno de Nicolás de Piérola, líder civil, personaje legendario de la historia peruana, uno de los creadores de la normalización tras la guerra. Eran los días de una sociedad basada en el poder de un hombre fuerte en el gobierno (como en el México de Porfirio Díaz o en los gobiernos hispanoamericanos característicos de esos años).

Los peruanos conocieron el cine en compañía de don Nicolás de Piérola, invitado de honor en las sesiones que mostraron las imágenes proyectadas por el Vitascopio y el Cinematógrafo. En la vida cotidiana, Lima miraba hacia Europa, sobre todo hacia París. No sorprendió por eso la buena recepción que se dio al Cinematógrafo, que representaba la novedad de la tecnología llegada de Europa. Gracias a ese aparato, los Campos Elíseos, el Arco del Triunfo y la Torre Eiffel dejaban de ser imágenes quietas para convertirse en paisajes llenos de gente que se movía y caminaba con prisa pero en silencio.

Un trabajador anónimo grabó hacia 1899 las primeras imágenes en movimiento del Perú. El 23 de abril de 1899, en el Teatro Politeama de Lima se proyectaron veinte películas muy breves, entre las que se encontraban “La Catedral de Lima” y “Camino de La Oroya”. Esas fueron las primeras imágenes de la geografía peruana proyectadas por un aparato cinematográfico.

Empezó así una época de gran actividad en el campo del cine documental. Los directores recorrían las regiones naturales del Perú (la costa que limita con el Océano Pacífico, los Andes y la región amazónica) con sus equipos para grabar paisajes, fiestas, obras públicas, trabajos diversos y, por qué no, exotismos que encantaban al público extranjero. La producción de películas con argumento, sin embargo, se hizo esperar un tiempo más: la primera película peruana de ficción fue “Negocio al agua”, una comedia en 5 partes, estrenada el 14 de abril de 1913, grabada por Jorge Goitizolo en diversos lugares del barrio limeño de Barranco, escrita por Federico Blume, un periodista crítico muy conocido en ese momento.

(Ricardo Bedoya. Entre fauces y colmillos. Las películas de Francisco Lombardi.)`,
    glossary: [
      { word: "función pública", meaning: { ar: "عرض جماهيري مفتوح", es: "proyección abierta al público", en: "public screening", fr: "projection publique" } },
      { word: "testigos", meaning: { ar: "شهود عيان", es: "personas que presenciaron un hecho", en: "witnesses", fr: "témoins" } },
      { word: "imágenes quietas", meaning: { ar: "صور ثابتة", es: "fotografías sin movimiento", en: "still images", fr: "images fixes" } },
      { word: "películas con argumento", meaning: { ar: "أفلام روائية ذات قصة", es: "cine de ficción con historia", en: "narrative / fiction films", fr: "films de fiction" } },
    ],
    questions: [
      {
        question: "Según el texto, en Perú se vio por primera vez una película…",
        options: [
          "a principios de siglo.",
          "a finales de año.",
          "en fin de semana.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "أُقيم أول عرض عام يوم السبت 2 يناير 1897، أي في عطلة نهاية الأسبوع.",
          es: "La primera función pública se realizó «el sábado 2 de enero de 1897», es decir, en fin de semana.",
          en: "The first public screening took place on Saturday, January 2, 1897—a weekend.",
          fr: "La première séance publique eut lieu le samedi 2 janvier 1897, donc un week-end.",
        },
      },
      {
        question: "La guerra de Perú contra Chile…",
        options: [
          "acababa de terminar cuando apareció el cine.",
          "permitió la independencia de los dos países.",
          "tenía todavía a mucha gente en la pobreza.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "خلّفت الحرب مشاكل اقتصادية تسببت في أخطر أزمة منذ الاستقلال عام 1821.",
          es: "La guerra había ocurrido casi veinte años antes y dejó problemas económicos que provocaron «la crisis más grave» del país.",
          en: "The war had ended nearly twenty years earlier and caused Peru's worst economic crisis since 1821.",
          fr: "La guerre, survenue presque vingt ans plus tôt, avait provoqué une grave crise économique.",
        },
      },
      {
        question: "Según el texto, en esa época, la forma de gobierno en Perú…",
        options: [
          "fue el resultado de la normalidad.",
          "se parecía a la de otros países.",
          "parece más bien una leyenda.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يشبّه النص نظام الحكم آنذاك بحكومة بورفيريو دياث في المكسيك وبحكومات أمريكا اللاتينية المميزة لتلك السنوات.",
          es: "Era una sociedad basada en un hombre fuerte, «como en el México de Porfirio Díaz o en los gobiernos hispanoamericanos característicos de esos años».",
          en: "It resembled other Latin American strongman governments of that period, such as Porfirio Díaz's Mexico.",
          fr: "Le gouvernement ressemblait à d'autres régimes latino-américains de l'époque, comme celui de Porfirio Díaz.",
        },
      },
      {
        question: "En el texto se afirma que, gracias al cine…",
        options: [
          "en Lima se empezó a admirar París.",
          "se podían ver escenas de otros lugares.",
          "llegó a Perú la modernidad tecnológica.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "أظهر الجهاز مشاهد حية لباريس مثل الشانزليزيه وبرج إيفل وقوس النصر، وهي أماكن بعيدة تنبض بالحركة.",
          es: "Gracias al Cinematógrafo se veían los Campos Elíseos, el Arco del Triunfo y la Torre Eiffel llenos de gente en movimiento.",
          en: "Thanks to cinema, Lima audiences saw moving scenes of distant landmarks in Paris.",
          fr: "Grâce au cinématographe, le public pouvait voir des scènes animées d'autres lieux comme Paris.",
        },
      },
      {
        question: "Las primeras películas sobre Perú…",
        options: [
          "las grabó un obrero desconocido.",
          "tardaron mucho en proyectarse.",
          "no se han conservado completas.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يذكر النص حرفياً أن عاملاً مجهولاً (un trabajador anónimo) صوّر نحو عام 1899 أولى الصور المتحركة لبيرو.",
          es: "El texto señala que «un trabajador anónimo grabó hacia 1899 las primeras imágenes en movimiento del Perú».",
          en: "An anonymous worker filmed the first moving images of Peru around 1899.",
          fr: "Un travailleur anonyme filma vers 1899 les premières images animées du Pérou.",
        },
      },
      {
        question: "Según este texto, las primeras películas peruanas de ficción…",
        options: [
          "gustaron más a los extranjeros que a los peruanos.",
          "mostraron una gran cantidad de tradiciones locales.",
          "se grabaron una década después de la llegada del cine.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تأخّر إنتاج الأفلام الروائية ذات الحبكة حتى عام 1913 مع فيلم «Negocio al agua»، أي بعد وصول السينما بأكثر من عقد.",
          es: "Tras la llegada del cine en 1897, la primera película de ficción («Negocio al agua») no se estrenó hasta 1913.",
          en: "While cinema arrived in 1897, Peru's first fiction film did not appear until 1913.",
          fr: "Après l'arrivée du cinéma en 1897, le premier film de fiction péruvien n'arriva qu'en 1913.",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-5",
    level: "B1",
    category: "Testimonios · Tarea 3",
    title: "El regreso a las aulas: Manuel, Cristina y Junior",
    estimatedMinutes: 13,
    text: `A. MANUEL
Me tuve que poner a trabajar a los dieciséis años, porque en mi casa hacía falta el dinero; había repetido un curso y estaba a punto de repetir de nuevo, así que abandoné. Entré a trabajar en una fábrica de galletas, donde aún trabajaba mi padre. Primero, mi empleo consistía en envasar y después pasé a desarrollar labores de logística. Hace dos años, la crisis llegó a la empresa y nos despidieron a siete trabajadores. Estuve buscando trabajo, pero sabía que sin el título de Enseñanza Secundaria no iba a encontrar nada, así que volví a estudiar en el centro de educación de adultos; no me ha resultado muy difícil retomar los libros y este año, con suerte, sacaré por fin el título de Secundaria.

B. CRISTINA
La primera vez que dejé el instituto fue porque no me gustaba estudiar, simplemente no le veía sentido. Tenía 16 años. Retomé los libros un par de años después, pero no sé por qué no llegué a examinarme entonces de las pruebas libres de Secundaria cuando estaba a punto de hacerlo. Ahora trabajo en un empleo de temporada, los veranos, en una lavandería industrial, y nunca me he quedado en paro, pero he vuelto a estudiar simplemente porque quiero mejorar. Me quedan dos años para obtener el título básico, y entonces ya veremos, pasito a pasito, supongo que seguiré estudios en Formación Profesional o, tal vez, el Bachillerato y si todo va bien, ojalá algún día pueda estudiar en la Universidad.

C. JUNIOR
Tengo 18 años, estudio en el centro de adultos de Inca, porque sin título no hay trabajo. Nací en la República Dominicana, pero llegué a España a los ocho años; mi padre es carpintero, mi madre está en paro y tengo un hermano de quince años que sigue en el Instituto. Nunca he abandonado los estudios, pero de la Educación Secundaria Obligatoria he tenido que pasar a un programa de cualificación profesional que he suspendido ya dos veces, así que del instituto he pasado directamente a un curso de la escuela de adultos, donde vuelvo a empezar desde el principio y sé que ahora me quedan tres cursos hasta conseguir el título.

(El País, J. A. Aunión, “La paradoja del regreso a las aulas”, 3 de febrero de 2013.)`,
    glossary: [
      { word: "quedarse en paro", meaning: { ar: "يصبح عاطلاً عن العمل", es: "perder el empleo", en: "to become unemployed", fr: "se retrouver au chômage" } },
      { word: "retomar los libros", meaning: { ar: "يعود إلى الدراسة", es: "volver a estudiar", en: "to go back to studying", fr: "reprendre les études" } },
      { word: "empleo de temporada", meaning: { ar: "عمل موسمي", es: "trabajo solo durante una época del año", en: "seasonal job", fr: "emploi saisonnier" } },
      { word: "suspender", meaning: { ar: "يرسب في الامتحان أو المادة", es: "no aprobar un examen o curso", en: "to fail an exam/course", fr: "échouer à un examen" } },
    ],
    questions: [
      {
        question: "¿Quién ha vuelto a estudiar al quedarse en paro?",
        options: ["A. Manuel", "B. Cristina", "C. Junior"],
        correctIndex: 0,
        explanation: {
          ar: "مانويل (A) فُصل من مصنع البسكويت بسبب الأزمة، وعندما أدرك أنه لن يجد عملاً بلا شهادة الثانوية عاد للدراسة.",
          es: "Manuel (A) explica que lo despidieron de la fábrica y volvió a estudiar porque sin el título no iba a encontrar trabajo.",
          en: "Manuel (A) was laid off and returned to school because he needed the certificate to find a job.",
          fr: "Manuel (A) a été licencié et a repris ses études pour obtenir le diplôme nécessaire à un emploi.",
        },
      },
      {
        question: "¿Quién dejó de estudiar dos veces?",
        options: ["A. Manuel", "B. Cristina", "C. Junior"],
        correctIndex: 1,
        explanation: {
          ar: "كريستينا (B) تركت المعهد في سن 16، ثم عادت بعد عامين لكنها لم تتقدم للامتحان، قبل أن تعود للدراسة مجدداً الآن.",
          es: "Cristina (B) abandonó a los 16 años y más tarde volvió a dejarlo justo antes de examinarse de las pruebas libres.",
          en: "Cristina (B) quit school at 16 and dropped out again right before sitting her exams two years later.",
          fr: "Cristina (B) a arrêté à 16 ans puis une deuxième fois juste avant de passer les examens.",
        },
      },
      {
        question: "¿Quién tiene proyectos de continuar sus estudios?",
        options: ["A. Manuel", "B. Cristina", "C. Junior"],
        correctIndex: 1,
        explanation: {
          ar: "تخطط كريستينا (B) بعد نيل الشهادة الأساسية لمواصلة التكوين المهني أو البكالوريا وربما الجامعة.",
          es: "Cristina (B) planea seguir estudios de Formación Profesional, Bachillerato y quizá algún día la Universidad.",
          en: "Cristina (B) plans to continue into vocational training, high school, and hopefully university.",
          fr: "Cristina (B) envisage de poursuivre en formation professionnelle, au baccalauréat puis à l'université.",
        },
      },
      {
        question: "¿A quién le queda un curso para terminar sus estudios?",
        options: ["A. Manuel", "B. Cristina", "C. Junior"],
        correctIndex: 0,
        explanation: {
          ar: "يقول مانويل (A) إنه سينال شهادة الثانوية هذا العام بإذن الله (أي تبقّت له سنة واحدة)، بينما لكريستينا عامان ولجونيور ثلاثة.",
          es: "Manuel (A) afirma que «este año, con suerte, sacaré por fin el título de Secundaria».",
          en: "Manuel (A) expects to get his Secondary diploma this year (whereas Cristina needs two years and Junior three).",
          fr: "Manuel (A) indique qu'il obtiendra son diplôme cette année même.",
        },
      },
      {
        question: "¿Quién no ha aprobado en dos ocasiones el mismo curso?",
        options: ["A. Manuel", "B. Cristina", "C. Junior"],
        correctIndex: 2,
        explanation: {
          ar: "يذكر جونيور (C) أنه رسب مرتين في برنامج التأهيل المهني (he suspendido ya dos veces).",
          es: "Junior (C) cuenta que pasó a un programa de cualificación profesional «que he suspendido ya dos veces».",
          en: "Junior (C) says he has already failed his vocational qualification program twice.",
          fr: "Junior (C) explique qu'il a déjà redoublé deux fois son programme de qualification.",
        },
      },
      {
        question: "¿Quién fue progresando en su trabajo?",
        options: ["A. Manuel", "B. Cristina", "C. Junior"],
        correctIndex: 0,
        explanation: {
          ar: "بدأ مانويل (A) في التغليف ثم ترقّى إلى مهام اللوجستيات داخل المصنع.",
          es: "Manuel (A) empezó envasando galletas y luego «pasé a desarrollar labores de logística».",
          en: "Manuel (A) started out packing cookies and later moved up to logistics tasks.",
          fr: "Manuel (A) a commencé à l'emballage avant de passer aux tâches logistiques.",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-6",
    level: "B1",
    category: "Experiencias laborales · Tarea 3",
    title: "Volver a encontrar trabajo: Eva, Mariano y María José",
    estimatedMinutes: 13,
    text: `A. EVA
Llevaba doce años en una empresa de comunicación cuando me despidieron. He empezado a hacer un curso de búsqueda de empleo porque confío en este programa y quiero ponerme al día en las nuevas tendencias, las nuevas formas para redactar y presentar el currículo, cómo tengo que presentarme en las redes sociales y de qué manera debo destacar mis ventajas y disimular mis defectos. Me va a resultar un poco difícil volver a empezar, pero por eso, además de los planes de búsqueda de empleo a los que asisto cada semana, estoy haciendo un máster en márketing digital y publicidad.

B. MARIANO
Trabajé como director en una empresa multinacional del sector alimentario y ahora estoy redirigiendo mi carrera. Lo que más me interesa es la ayuda a la orientación profesional y el mantenimiento de la conexión con el mercado de trabajo. Asistir a un curso de búsqueda de empleo me aporta, según la experiencia que estoy teniendo, optimismo y seguridad desde el punto de vista psicológico además de estabilidad. Sin embargo, echo de menos una colaboración más cercana con los profesores y una mayor coordinación entre ellos para saber exactamente qué piden las empresas, cómo presentar mi perfil para tener más posibilidades de ser contratado.

C. MARÍA JOSÉ
Tengo una doble licenciatura, en Farmacia y en Ingeniería Industrial, y un máster en liderazgo; aun así, cuando las circunstancias me obligaron a volver a buscar trabajo me sentí un poco extraña. El plan de búsqueda de empleo me ayudó a comprender que mi nueva situación no tenía por qué convertirse en un trauma, y me ofreció la posibilidad de analizar mis habilidades, olvidándome de los objetivos empresariales que antes dirigían mi vida, y me he centrado más en mis propios objetivos. A todo el que todavía tenga trabajo le recomiendo que tenga actualizado su currículo, porque en él va quedando reflejado nuestro estado de ánimo.

(A. Bustillo. “En primera persona”. Emprendedores & Empleo. Expansión/El Mundo.)`,
    glossary: [
      { word: "ponerse al día", meaning: { ar: "يواكب المستجدات", es: "actualizarse en algo", en: "to get up to date", fr: "se mettre à jour" } },
      { word: "echar de menos", meaning: { ar: "يفتقد شيئاً أو يشعر بنقصه", es: "sentir la falta de algo", en: "to miss / feel the lack of", fr: "regretter l'absence de" } },
      { word: "redirigir", meaning: { ar: "يعيد توجيه (مساره المهني)", es: "cambiar de orientación", en: "to redirect", fr: "réorienter" } },
      { word: "estado de ánimo", meaning: { ar: "الحالة النفسية أو المزاجية", es: "situación emocional", en: "state of mind / mood", fr: "état d'esprit" } },
    ],
    questions: [
      {
        question: "¿Quién se siente mejor formándose en la búsqueda de empleo?",
        options: ["A. Eva", "B. Mariano", "C. María José"],
        correctIndex: 1,
        explanation: {
          ar: "يؤكد ماريانو (B) أن دورة البحث عن عمل تمنحه التفاؤل والثقة النفسية والاستقرار.",
          es: "Mariano (B) señala que asistir al curso le aporta «optimismo y seguridad desde el punto de vista psicológico además de estabilidad».",
          en: "Mariano (B) says the job-search course gives him psychological optimism, confidence, and stability.",
          fr: "Mariano (B) explique que la formation lui apporte optimisme, confiance psychologique et stabilité.",
        },
      },
      {
        question: "¿Quién considera importante no alejarse de las ofertas de trabajo?",
        options: ["A. Eva", "B. Mariano", "C. María José"],
        correctIndex: 1,
        explanation: {
          ar: "يهتم ماريانو (B) بالحفاظ على الاتصال المستمر بسوق العمل (mantenimiento de la conexión con el mercado de trabajo).",
          es: "A Mariano (B) lo que más le interesa es «el mantenimiento de la conexión con el mercado de trabajo».",
          en: "Mariano (B) highlights maintaining a strong connection with the job market.",
          fr: "Mariano (B) souligne l'importance de rester connecté au marché du travail.",
        },
      },
      {
        question: "¿Quién ha aprendido a ocuparse más de sí mismo/a?",
        options: ["A. Eva", "B. Mariano", "C. María José"],
        correctIndex: 2,
        explanation: {
          ar: "تركت ماريا خوسيه (C) أهداف الشركات وركّزت أكثر على أهدافها الشخصية (me he centrado más en mis propios objetivos).",
          es: "María José (C) dejó atrás los objetivos empresariales y ahora «me he centrado más en mis propios objetivos».",
          en: "María José (C) moved away from corporate targets to focus more on her own personal goals.",
          fr: "María José (C) s'est recentrée sur ses propres objectifs personnels.",
        },
      },
      {
        question: "¿A quién le gustaría tener más contacto con los docentes?",
        options: ["A. Eva", "B. Mariano", "C. María José"],
        correctIndex: 1,
        explanation: {
          ar: "يفتقد ماريانو (B) تعاوناً أقرب مع الأساتذة وتنسيقاً أكبر بينهم.",
          es: "Mariano (B) confiesa que «echo de menos una colaboración más cercana con los profesores».",
          en: "Mariano (B) says he misses closer collaboration and coordination with the teachers.",
          fr: "Mariano (B) regrette le manque de collaboration proche avec les enseignants.",
        },
      },
      {
        question: "¿Quién quiere aprovechar las Tecnologías de la Información para buscar trabajo?",
        options: ["A. Eva", "B. Mariano", "C. María José"],
        correctIndex: 0,
        explanation: {
          ar: "تتعلّم إيفا (A) كيفية تقديم نفسها على شبكات التواصل الاجتماعي وتدرس ماجستيراً في التسويق الرقمي.",
          es: "Eva (A) quiere saber presentarse en las redes sociales y estudia un máster en márketing digital y publicidad.",
          en: "Eva (A) focuses on presenting herself on social networks and is studying digital marketing.",
          fr: "Eva (A) apprend à se présenter sur les réseaux sociaux et suit un master en marketing digital.",
        },
      },
      {
        question: "¿Quién considera importante no dejar de incorporar datos en el currículum?",
        options: ["A. Eva", "B. Mariano", "C. María José"],
        correctIndex: 2,
        explanation: {
          ar: "تنصح ماريا خوسيه (C) كل من ما زال يعمل بأن يُبقي سيرته الذاتية محدّثة باستمرار.",
          es: "María José (C) recomienda a todo el mundo «que tenga actualizado su currículo».",
          en: "María José (C) advises anyone who still has a job to keep their CV continuously updated.",
          fr: "María José (C) conseille à chacun de garder son CV toujours à jour.",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-7",
    level: "B1",
    category: "Texto incompleto · Tarea 4",
    title: "Quito, la ciudad de las nubes",
    estimatedMinutes: 14,
    text: `Pocas ciudades del mundo pueden presentar una localización parecida a la de Quito, en medio de la zona más calurosa del planeta, en uno de los puntos de la mitad ecuatorial, a igual distancia de los Polos. No son muchos los países ecuatoriales (además de Colombia y Brasil en América, están Indonesia en Asia y en África Santo Tomé, Gabón, Congo, Zaire, Uganda, Kenia y Somalia). [1] ____________________. Casi todas ellas, por estar en el trópico, son poblaciones poco adecuadas para el desarrollo de la vida humana. Quito, en cambio, goza de una “eterna primavera”, por encontrarse sobre los Andes.

En efecto, la ciudad de Quito se encuentra en el sistema montañoso del Pichincha. [2] ____________________. Elevada a 2.860 metros sobre el nivel del mar, ha sido llamada “ciudad de las nubes”. Para llegar hasta ella, todos los caminos suben.

La ciudad, ya desde lejos, parece uno de esos “belenes” o “nacimientos” que hacemos en Navidad, en los que se colocan decenas de casitas en medio de montañas, unas y otras de cartón, tela y papel, adornadas para parecer reales. [3] ____________________. Miremos desde donde miremos, desde las alturas o desde lejos, al acercarse a la ciudad por cualquier camino o al verla desde las alturas de la Cordillera Oriental, siempre tenemos esa impresión de que es una ciudad preciosa.

Complemento de esa belleza es el cielo de Quito, tan cantado por los poetas. Realmente es único, tanto si está limpio, sin nubes (algo que sucede con frecuencia, sobre todo en las mañanas de julio), como si está lleno de nubes y amenazando tempestad. [4] ____________________. Cada atardecer, al igual que cada madrugada, son distintos e irrepetibles.

Todos los días sale el sol a las seis en punto de la mañana; todos los días, se oculta a las seis en punto de la tarde. ¡Durante todo el año! Los ecuatorianos, acostumbrados a esa realidad en la que han nacido, no se dan cuenta de lo que tiene de extraordinario, para la mayoría de los seres humanos nacidos en lugares donde con las cuatro estaciones cambia la duración de los días y las noches.

El clima de Quito, como se ha dicho, es el de la primavera perpetua. Una agradable temperatura media de 13º, con algo de frío a la madrugada y al anochecer, y un poco de calor a mediodía. En Quito no se necesita nunca la calefacción. [5] ____________________. Nunca en la historia Quito ha registrado una temperatura de 0º, ni siquiera en la madrugada.

El clima de Quito es tan excepcional que permite todos los cultivos, algo que sucede en muy pocos lugares del mundo. [6] ____________________. Igualmente, todas las flores de la Tierra pueden cultivarse en los jardines de Quito: las rosas y la magnolia que perfuma el ambiente, las orquídeas, los lirios y las violetas.

(Jorge Benavides Solís. Quito. Ediciones de Cultura)`,
    glossary: [
      { word: "localización", meaning: { ar: "موقع جغرافي", es: "ubicación geográfica", en: "location", fr: "localisation" } },
      { word: "amenazando tempestad", meaning: { ar: "ينذر بعاصفة", es: "a punto de estallar una tormenta", en: "threatening a storm", fr: "menaçant d'orage" } },
      { word: "calefacción", meaning: { ar: "تدفئة", es: "sistema para calentar una casa", en: "heating", fr: "chauffage" } },
      { word: "cultivos", meaning: { ar: "محاصيل زراعية", es: "plantas sembradas en la tierra", en: "crops", fr: "cultures" } },
    ],
    questions: [
      {
        question: "Elige el fragmento adecuado para el hueco [1]:",
        options: [
          "Sin embargo, ninguno de ellos tiene una ciudad de un millón de habitantes sobre la misma Línea, o a escasa distancia, como Quito",
          "El rey de Quito, en la prehistoria, se llamaba Chiri, Shiri o Scyri (que en quechua significa frío), es decir, “el señor del frío”",
          "Cada año, durante varios días, se puede ver, desde muchos sitios de la ciudad, la presencia magnífica de todas las cumbres del Chimborazo",
          "Incluso las chimeneas son, normalmente, un adorno en los salones de las casas",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يُشير الضمير «ninguno de ellos» إلى البلدان الاستوائية المذكورة قبل الفراغ، وتُمهد «como Quito» للجملة التالية «Casi todas ellas...».",
          es: "«Ninguno de ellos» retoma la lista de países ecuatoriales anteriores y contrasta su falta de grandes urbes con el caso de Quito.",
          en: "'Ninguno de ellos' refers back to the equatorial countries listed just before the gap.",
          fr: "« Ninguno de ellos » renvoie aux pays équatoriaux énumérés juste avant.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [2]:",
        options: [
          "El pino nórdico crece junto a la palmera tropical y a otros árboles que solo se encuentran en las zonas templadas del planeta",
          "Es una de las ciudades más altas del mundo: entre las capitales, solamente La Paz, en Bolivia, y Lhasa, en el Tíbet, la superan",
          "El rey de Quito, en la prehistoria, se llamaba Chiri, Shiri o Scyri (que en quechua significa frío), es decir, “el señor del frío”",
          "Pero la belleza misma del paisaje de Quito supera la imaginación, vista la ciudad desde cualquier punto de vista",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يربط الفراغ الثاني الحديث عن جبال بيتشينتشا بارتفاع كيتو، ثم تليه مباشرة جملة الارتفاع الدقيق «Elevada a 2.860 metros...».",
          es: "La mención a ser «una de las ciudades más altas del mundo» enlaza directamente con la frase siguiente: «Elevada a 2.860 metros sobre el nivel del mar...».",
          en: "Stating it is one of the highest cities in the world leads naturally into its exact elevation of 2,860 meters.",
          fr: "La mention de la haute altitude introduit logiquement le chiffre de 2 860 mètres qui suit.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [3]:",
        options: [
          "Vale la pena subir alguna de las colinas cercanas para ver salir el sol, y también esperar doce horas para verlo ocultarse detrás del Pichincha",
          "Cada año, durante varios días, se puede ver, desde muchos sitios de la ciudad, la presencia magnífica de todas las cumbres del Chimborazo",
          "Pero la belleza misma del paisaje de Quito supera la imaginación, vista la ciudad desde cualquier punto de vista",
          "Sin embargo, ninguno de ellos tiene una ciudad de un millón de habitantes sobre la misma Línea, o a escasa distancia, como Quito",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يُثني المقطع المختار على جمال منظر كيتو «desde cualquier punto de vista» قبل التوكيد اللاحق «Miremos desde donde miremos».",
          es: "«vista la ciudad desde cualquier punto de vista» conecta con la frase siguiente: «Miremos desde donde miremos... siempre tenemos esa impresión de que es una ciudad preciosa».",
          en: "Saying 'seen from any point of view' directly connects to 'Wherever we look from...'.",
          fr: "L'idée « quel que soit le point de vue » s'enchaîne avec « D'où que l'on regarde... ».",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [4]:",
        options: [
          "Incluso las chimeneas son, normalmente, un adorno en los salones de las casas",
          "Vale la pena subir alguna de las colinas cercanas para ver salir el sol, y también esperar doce horas para verlo ocultarse detrás del Pichincha",
          "Es una de las ciudades más altas del mundo: entre las capitales, solamente La Paz, en Bolivia, y Lhasa, en el Tíbet, la superan",
          "El rey de Quito, en la prehistoria, se llamaba Chiri, Shiri o Scyri (que en quechua significa frío), es decir, “el señor del frío”",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تذكر الجملة الشروق والغروب فوق بيتشينتشا، وهو ما تمهّد به للجملة التالية «Cada atardecer, al igual que cada madrugada...».",
          es: "Hablar de «ver salir el sol» y «verlo ocultarse» introduce directamente «Cada atardecer, al igual que cada madrugada».",
          en: "Mentioning sunrise and sunset connects smoothly to 'Every dusk, just like every dawn...'.",
          fr: "Évoquer le lever et le coucher du soleil prépare directement la phrase sur chaque crépuscule et chaque aube.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [5]:",
        options: [
          "Incluso las chimeneas son, normalmente, un adorno en los salones de las casas",
          "El pino nórdico crece junto a la palmera tropical y a otros árboles que solo se encuentran en las zonas templadas del planeta",
          "Cada año, durante varios días, se puede ver, desde muchos sitios de la ciudad, la presencia magnífica de todas las cumbres del Chimborazo",
          "Pero la belleza misma del paisaje de Quito supera la imaginación, vista la ciudad desde cualquier punto de vista",
        ],
        correctIndex: 0,
        explanation: {
          ar: "تأتي بعد جملة «لا يُحتاج إلى التدفئة أبداً» معلومة أن المدافئ نفسها مجرد زينة في غرف الجلوس.",
          es: "Tras decir que «no se necesita nunca la calefacción», añade que «Incluso las chimeneas son, normalmente, un adorno».",
          en: "Right after stating heating is never needed, adding that fireplaces are purely decorative fits naturally.",
          fr: "Juste après l'absence de chauffage, préciser que les cheminées sont purement décoratives est très logique.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [6]:",
        options: [
          "Vale la pena subir alguna de las colinas cercanas para ver salir el sol, y también esperar doce horas para verlo ocultarse detrás del Pichincha",
          "El pino nórdico crece junto a la palmera tropical y a otros árboles que solo se encuentran en las zonas templadas del planeta",
          "Sin embargo, ninguno de ellos tiene una ciudad de un millón de habitantes sobre la misma Línea, o a escasa distancia, como Quito",
          "El rey de Quito, en la prehistoria, se llamaba Chiri, Shiri o Scyri (que en quechua significa frío), es decir, “el señor del frío”",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تتحدث الفقرة الأخيرة عن تنوّع المزروعات الاستثنائي، وهو ما يوضحه مثال نمو الصنوبر الشمالي بجانب النخيل الاستوائي قبل ذكر الزهور.",
          es: "Ilustra que el clima «permite todos los cultivos» con árboles de climas opuestos antes de pasar a las flores («Igualmente, todas las flores...»).",
          en: "Illustrating how diverse trees grow side by side supports the claim about crops and leads into flowers.",
          fr: "L'exemple d'arbres nordiques et tropicaux illustre la variété des cultures avant d'aborder les fleurs.",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-8",
    level: "B1",
    category: "Texto incompleto · Tarea 4",
    title: "¿Cuánta comida tiramos? (Caducidad y consumo)",
    estimatedMinutes: 14,
    text: `La mejor manera de no tirar comida es planificar. [1] ____________________. Por ejemplo, siete de cada diez encuestados afirma que comprueba el frigorífico antes de comprar, pero todavía hay un 9% que sale a comprar sin revisar lo que tiene en casa.

[2] ____________________. Frente a una mayoría de hogares que sí lo hace, el 15% de encuestados confirma que nunca van a comprar con una lista o que lo hacen muy pocas veces. Menos aún son las personas que preparan un menú antes de pensar en la compra. [3] ____________________.

Cuando llega el momento de hacer la compra, los consumidores valoran fundamentalmente dos aspectos: el precio y la calidad de los productos. Sin embargo, en la compra debe intervenir también un hábito importante: fijarse en la fecha de caducidad o de consumo preferente.

La fecha de caducidad indica en qué momento deja el producto de ser seguro para el consumo alimentario. [4] ____________________. ¿Distinguen los consumidores ambos conceptos? ¿Saben que es seguro consumir algo fuera de su fecha de consumo preferente, pero no de su fecha de caducidad? Para averiguarlo, se preguntó a los responsables de los alimentos de los hogares sobre estas dos fechas.

Se comprobó así que uno de cada cuatro confunde los dos conceptos. Por un lado, un 26% cree que la fecha de caducidad quiere decir que a partir de esa fecha el alimento ya no conserva sus cualidades específicas pero que es seguro comerlo. [5] ____________________. Esto último puede provocar que gran cantidad de alimentos en perfecto estado vayan a parar al cubo de la basura.

Otro de los objetivos de la encuesta era conocer el comportamiento de los responsables de la gestión de los alimentos en el hogar respecto a estas dos fechas que miden la vida del producto. Tan solo el 15% de ellos tiran todos los alimentos caducados. [6] ____________________. En cuanto al comportamiento de los entrevistados cuando ha pasado la fecha de consumo preferente, el 44% afirma que tiran solo algunos alimentos y casi la mitad declara que siempre los aprovechan. En ambos casos, utilizan el olor o el gusto para comprobar si el producto está en buen estado.

(“¿Cuánta comida tiramos?”. Eroski Consumer. Nº 171)`,
    glossary: [
      { word: "fecha de caducidad", meaning: { ar: "تاريخ انتهاء الصلاحية الصحية", es: "límite de seguridad para comer un alimento", en: "use-by date", fr: "date limite de consommation" } },
      { word: "consumo preferente", meaning: { ar: "يفضّل استهلاكه قبل (لجودة الطعم)", es: "fecha hasta la que conserva sus cualidades óptimas", en: "best-before date", fr: "date de durabilité minimale" } },
      { word: "encuestados", meaning: { ar: "المستطلعة آراؤهم", es: "personas que responden a una encuesta", en: "respondents / surveyed people", fr: "personnes interrogées" } },
      { word: "aprovechar", meaning: { ar: "يستفيد من / لا يرمي", es: "usar sin desperdiciar", en: "to make use of / not waste", fr: "profiter / utiliser sans gaspiller" } },
    ],
    questions: [
      {
        question: "Elige el fragmento adecuado para el hueco [1]:",
        options: [
          "En concreto, planificar mejor la compra de acuerdo al consumo del hogar",
          "Elaborar una lista previa es otro paso clave para no acabar echando comida a la basura",
          "Sin embargo, no todos los hogares tienen esta costumbre",
          "La gran mayoría declara que no tira ningún o casi ningún alimento por este motivo",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يوضح المقطع المقصود بالتخطيط المذكور في الجملة الافتتاحية «La mejor manera de no tirar comida es planificar».",
          es: "«En concreto, planificar mejor la compra...» concreta la idea general de la primera frase antes de dar datos concretos.",
          en: "'En concreto, planificar mejor...' specifies what planning means right after the opening sentence.",
          fr: "« En concreto, planificar mejor... » précise la notion de planification énoncée dans la première phrase.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [2]:",
        options: [
          "El 26% de los encuestados dice que casi nunca o nunca lo hace",
          "Elaborar una lista previa es otro paso clave para no acabar echando comida a la basura",
          "Sin embargo, no todos los hogares tienen esta costumbre",
          "La de consumo preferente señala en qué momento el producto puede perder sus cualidades, sin que ello suponga un peligro para la salud",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تشير الجملة التالية «Frente a una mayoría de hogares que sí lo hace» إلى إعداد قائمة التسوق المذكور في (E).",
          es: "La frase siguiente («que sí lo hace... ir a comprar con una lista») retoma directamente la idea de «Elaborar una lista previa».",
          en: "The next sentence ('Frente a una mayoría de hogares que sí lo hace... comprar con una lista') refers back to making a shopping list.",
          fr: "La phrase suivante sur la majorité qui le fait renvoie directement à l'élaboration d'une liste préalable.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [3]:",
        options: [
          "Pero casi seis de cada diez los tiran dependiendo del tipo de alimento o del tiempo que ha pasado",
          "Y por otro lado, otro 25% opina que la fecha de consumo preferente significa que a partir de esa fecha no es del todo seguro comer ese producto",
          "El 26% de los encuestados dice que casi nunca o nunca lo hace",
          "En concreto, planificar mejor la compra de acuerdo al consumo del hogar",
        ],
        correctIndex: 2,
        explanation: {
          ar: "بعد ذكر أن عدداً أقل يُعدّ قائمة طعام مسبقة، تأتي النسبة المحددة «26% يقولون إنهم نادراً أو لا يفعلون ذلك أبداً».",
          es: "Tras indicar que menos personas preparan un menú previo, se aporta el porcentaje exacto: el 26% casi nunca o nunca lo hace.",
          en: "Right after saying even fewer plan a menu beforehand, the text gives the exact figure (26% almost never or never do so).",
          fr: "Après avoir mentionné que moins de gens préparent un menu, le chiffre exact (26 %) complète l'idée.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [4]:",
        options: [
          "La de consumo preferente señala en qué momento el producto puede perder sus cualidades, sin que ello suponga un peligro para la salud",
          "La gran mayoría declara que no tira ningún o casi ningún alimento por este motivo",
          "Sin embargo, no todos los hogares tienen esta costumbre",
          "Elaborar una lista previa es otro paso clave para no acabar echando comida a la basura",
        ],
        correctIndex: 0,
        explanation: {
          ar: "تشرح الجملة الأولى تاريخ «caducidad»، ويأتي المقطع ليشرح المفهوم المقابل «consumo preferente» قبل سؤال التمييز بينهما.",
          es: "La frase anterior define la fecha de caducidad y este fragmento define la de consumo preferente; luego pregunta si distinguen «ambos conceptos».",
          en: "After defining the use-by date, this fragment defines the best-before date before asking if people distinguish both concepts.",
          fr: "Après la définition de la date de péremption, ce fragment définit la date de consommation préférentielle.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [5]:",
        options: [
          "El 26% de los encuestados dice que casi nunca o nunca lo hace",
          "Y por otro lado, otro 25% opina que la fecha de consumo preferente significa que a partir de esa fecha no es del todo seguro comer ese producto",
          "Pero casi seis de cada diez los tiran dependiendo del tipo de alimento o del tiempo que ha pasado",
          "En concreto, planificar mejor la compra de acuerdo al consumo del hogar",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تُقابل عبارة «Por un lado, un 26%...» عبارة «Y por otro lado, otro 25%...»، وإليها يعود «Esto último» في الجملة الختامية.",
          es: "«Por un lado, un 26%...» se completa con «Y por otro lado, otro 25%...», que explica el desperdicio mencionado en «Esto último».",
          en: "'Por un lado, un 26%...' pairs directly with 'Y por otro lado, otro 25%...', explaining 'Esto último'.",
          fr: "« Por un lado, un 26 %... » appelle son symétrique « Y por otro lado, otro 25 %... ».",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [6]:",
        options: [
          "La gran mayoría declara que no tira ningún o casi ningún alimento por este motivo",
          "Sin embargo, no todos los hogares tienen esta costumbre",
          "Pero casi seis de cada diez los tiran dependiendo del tipo de alimento o del tiempo que ha pasado",
          "La de consumo preferente señala en qué momento el producto puede perder sus cualidades, sin que ello suponga un peligro para la salud",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يستكمل هذا المقطع إحصائية التخلص من الأطعمة منتهية الصلاحية بمقابلة الـ 15% مع «قرابة ستة من كل عشرة يرمونها حسب نوع الطعام».",
          es: "«Tan solo el 15% tiran todos los alimentos caducados. Pero casi seis de cada diez los tiran dependiendo del tipo de alimento...» mantiene la coherencia.",
          en: "It contrasts the 15% who throw away all expired food with the nearly 6 in 10 who decide depending on food type or time.",
          fr: "Il contraste les 15 % qui jettent tout avec les près de six personnes sur dix qui décident selon le type d'aliment.",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-9",
    level: "B1",
    category: "Gramática en contexto · Tarea 5",
    title: "Una cara en el metro (Antonio Muñoz Molina)",
    estimatedMinutes: 10,
    text: `El miércoles es el día de más trabajo [1] ________ mí. Durante la mañana, tengo las horas de consulta con los estudiantes; por la tarde, doy mis clases. Vuelvo a casa muy cansado a la hora en la que hay más gente, entre las seis y las siete. A todos se nos nota el cansancio en las caras: has trabajado, vas [2] ________ tu casa, puedes estar tranquilo.

[3] ________ salir del metro miro desde el andén hacia el interior del vagón y veo a alguien que me mira un momento: esa mujer de pelo rojo recogido, de ojos grandes, de piel muy blanca, es alguien a quien conozco, aunque ahora mismo no sé por qué motivo o razón. Me pregunto dónde [4] ________ esa cara que sigue tan clara en el recuerdo, de qué conozco a esa mujer.

Entonces me doy cuenta. Es exactamente una cara que aparece en varios cuadros de Manet: mira siempre [5] ________ el otro lado del cuadro como debió de mirar al pintor cuando la [6] ________. Una doble o una descendiente suya viajaba hoy en el metro y su mirada se ha encontrado con la mía.

(Antonio Muñoz Molina. Escrito en un instante)`,
    glossary: [
      { word: "horas de consulta", meaning: { ar: "ساعات الاستشارة واللقاء مع الطلبة", es: "horario de atención a estudiantes", en: "office hours", fr: "heures de permanence" } },
      { word: "andén", meaning: { ar: "رصيف القطار أو المترو", es: "plataforma junto a las vías", en: "subway platform", fr: "quai de métro" } },
      { word: "recuerdo", meaning: { ar: "ذاكرة / ذكرى", es: "memoria", en: "memory", fr: "souvenir" } },
      { word: "descendiente", meaning: { ar: "حفيدة / من نسل", es: "persona que desciende de otra", en: "descendant", fr: "descendant(e)" } },
    ],
    questions: [
      {
        question: "Elige la opción correcta para el hueco [1]:",
        options: ["para", "por", "de"],
        correctIndex: 0,
        explanation: {
          ar: "يُستعمل حرف الجر «para» للتعبير عن الرأي أو التقدير الشخصي: «el día de más trabajo para mí».",
          es: "Se usa la preposición «para» para expresar perspectiva o valoración personal («para mí»).",
          en: "We use 'para mí' to express personal perspective or how something affects someone.",
          fr: "On emploie « para mí » pour exprimer le point de vue personnel.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [2]:",
        options: ["en", "de", "a"],
        correctIndex: 2,
        explanation: {
          ar: "يأخذ الفعل «ir» حرف الجر «a» للدلالة على الاتجاه أو الوجهة: «vas a tu casa».",
          es: "El verbo de movimiento «ir» exige la preposición «a» para indicar destino («vas a tu casa»).",
          en: "The motion verb 'ir' requires 'a' to indicate destination ('vas a tu casa').",
          fr: "Le verbe de mouvement « ir » se construit avec « a » pour la destination.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [3]:",
        options: ["Por", "Con", "Al"],
        correctIndex: 2,
        explanation: {
          ar: "الصيغة «Al + مصدر» تعبّر عن التزامن المباشر (عند الخروج من المترو).",
          es: "La estructura «Al + infinitivo» («Al salir») expresa simultaneidad temporal: en el momento de salir.",
          en: "'Al + infinitive' ('Al salir') means 'upon / when exiting'.",
          fr: "« Al + infinitif » (« Al salir ») exprime la simultanéité (« en sortant »).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [4]:",
        options: ["vea", "he visto", "veo"],
        correctIndex: 1,
        explanation: {
          ar: "السياق يشير إلى تجربة سابقة ما زال أثرها في الذاكرة، لذا يُستعمل الماضي المركب «he visto».",
          es: "Se refiere a una experiencia pasada conectada con el presente («que sigue tan clara en el recuerdo»): «dónde he visto».",
          en: "Present perfect 'he visto' refers to a past experience whose memory remains clear now.",
          fr: "Le passé composé « he visto » exprime une expérience passée encore présente dans le souvenir.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [5]:",
        options: ["por", "en", "desde"],
        correctIndex: 2,
        explanation: {
          ar: "حرف الجر «desde» يدل على نقطة الانطلاق المكانية للنظرة: من الجانب الآخر للوحة.",
          es: "La preposición «desde» señala el origen espacial desde el cual mira la figura («desde el otro lado del cuadro»).",
          en: "'Desde' indicates the spatial origin/vantage point from which she gazes ('from the other side of the painting').",
          fr: "« Desde » indique le point de départ spatial du regard (« depuis l'autre côté du tableau »).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [6]:",
        options: ["pintará", "pintaba", "pinte"],
        correctIndex: 1,
        explanation: {
          ar: "لوصف فعل مستمر في الماضي أثناء قيام الرسام بالرسم نستخدم الماضي الناقص «cuando la pintaba».",
          es: "Para describir la acción en proceso en el pasado en paralelo a «debió de mirar», se usa el pretérito imperfecto: «pintaba».",
          en: "Imperfect 'pintaba' describes an ongoing past action while Manet was painting her.",
          fr: "L'imparfait « pintaba » décrit l'action en cours dans le passé pendant qu'il la peignait.",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-10",
    level: "B1",
    category: "Gramática en contexto · Tarea 5",
    title: "La cocina vasca de San Sebastián (Fernando Savater)",
    estimatedMinutes: 10,
    text: `El ingrediente fundamental de la cocina vasca es, sin duda, la excelencia de las materias primas empleadas; [1] ________ segundo lugar, la afición generalizada a la buena mesa. He oído a muchos extranjeros repetir que “en San Sebastián se come bien en cualquier parte”, lo que quizá alguna vez fue cierto pero ya no lo es.

Si yo tengo que aconsejar a un amigo sobre su primera comida en San Sebastián, le [2] ________ elegir los platos de pescado tradicionales. En mi tierra, la merluza no es la comida sosa de enfermos que [3] ________ a ser en otras partes: a la plancha o frita, merece todo nuestro elogio. El bonito, más fino que el atún, es otro pescado que en temporada puede competir con el mejor plato por su sabor. En lugar de ponerle tomate, es preferible tomarlo [4] ________ la parrilla, con patatas y pimientos verdes. En el puerto hay varios establecimientos al aire libre donde suelen probarse sardinas asadas, [5] ________ no son tan típicas y auténticas como suelen creer los aficionados a la tradición gastronómica local.

La mejor entrada para una buena comida o cena de pescado es un plato de verdura del tiempo, judías verdes, alcachofas, acelgas o espinacas. Los guisantes son difíciles de encontrar, pero cuando los hay [6] ________ a los platos más elaborados.

(Fernando Savater. San Sebastián. Ediciones Destino)`,
    glossary: [
      { word: "materias primas", meaning: { ar: "مواد أولية / مكونات أساسية", es: "ingredientes básicos naturales", en: "raw ingredients", fr: "matières premières" } },
      { word: "sosa", meaning: { ar: "قليلة الملح أو عديمة النكهة", es: "sin sabor o sin sal", en: "bland / tasteless", fr: "fade" } },
      { word: "a la parrilla", meaning: { ar: "مشوي على الشواية", es: "asado sobre rejilla al fuego", en: "grilled", fr: "grillé au barbecue" } },
      { word: "verdura del tiempo", meaning: { ar: "خضروات موسمية طازجة", es: "verduras frescas de temporada", en: "seasonal vegetables", fr: "légumes de saison" } },
    ],
    questions: [
      {
        question: "Elige la opción correcta para el hueco [1]:",
        options: ["por", "de", "en"],
        correctIndex: 2,
        explanation: {
          ar: "الرابط الترتيبي الثابت في الإسبانية هو «en segundo lugar» (في المقام الثاني).",
          es: "La expresión conectora fija para ordenar ideas es «en segundo lugar».",
          en: "The standard Spanish ordering phrase is 'en segundo lugar' (in second place).",
          fr: "La locution figée pour ordonner des arguments est « en segundo lugar ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [2]:",
        options: ["recomendé", "recomendaría", "recomiende"],
        correctIndex: 1,
        explanation: {
          ar: "بعد الجملة الشرطية في الحاضر «Si yo tengo que aconsejar...» يُستخدم الشرط البسيط لتخفيف النصيحة: «le recomendaría».",
          es: "Para dar un consejo hipotético con «Si tengo que aconsejar...», se emplea el condicional simple: «recomendaría».",
          en: "The conditional 'recomendaría' is used to give polite advice in 'If I have to advise a friend, I would recommend...'.",
          fr: "Le conditionnel « recomendaría » exprime un conseil (« je lui recommanderais »).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [3]:",
        options: ["llegaba", "ha llegado", "llegue"],
        correctIndex: 1,
        explanation: {
          ar: "يعبّر الماضي المركب «ha llegado a ser» عن وضع تشكّل ووصل إلى الحاضر (ما أصبحت عليه في أماكن أخرى).",
          es: "El pretérito perfecto «ha llegado a ser» expresa un resultado que llega hasta la actualidad.",
          en: "'Ha llegado a ser' expresses how it has ended up becoming elsewhere up to the present.",
          fr: "Le passé composé « ha llegado a ser » décrit un résultat abouti jusqu'au présent.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [4]:",
        options: ["en", "a", "de"],
        correctIndex: 1,
        explanation: {
          ar: "طرق الطهي في الإسبانية تستعمل حرف الجر «a»: «a la parrilla»، «a la plancha».",
          es: "Los modos de preparación culinaria se construyen con «a»: «a la parrilla», «a la plancha».",
          en: "Cooking styles take the preposition 'a': 'a la parrilla' (grilled).",
          fr: "Les modes de cuisson utilisent la préposition « a » : « a la parrilla ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [5]:",
        options: ["pero", "sino", "si no"],
        correctIndex: 0,
        explanation: {
          ar: "يُستعمل «pero» لتقييد الجملة الأولى وتصحيح الانطباع الشائع، لأن الجزء الأول جملة مثبتة وليست منفية.",
          es: "Se usa «pero» porque la oración anterior es afirmativa y se introduce una matización («pero no son tan típicas»).",
          en: "'Pero' introduces a contrast after an affirmative clause ('sino' requires a preceding negation).",
          fr: "On utilise « pero » après une phrase affirmative pour introduire une nuance.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [6]:",
        options: ["superen", "superan", "han superado"],
        correctIndex: 1,
        explanation: {
          ar: "في جملة شرطية عامة تعبّر عن حقيقة معتادة «cuando los hay...»، يتبعها المضارع الإخباري «superan».",
          es: "Con «cuando» de hábito o verdad general en presente («cuando los hay»), se emplea el presente de indicativo: «superan».",
          en: "General truth with 'cuando + present indicative' ('cuando los hay') takes present indicative 'superan'.",
          fr: "Une vérité générale introduite par « cuando los hay » appelle le présent de l'indicatif « superan ».",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-11",
    level: "B1",
    category: "Propuestas de ocio · Tarea 1",
    title: "Propuestas de vacaciones y tiempo libre",
    estimatedMinutes: 12,
    text: `PROPUESTAS DE ACTIVIDADES DE VERANO Y TIEMPO LIBRE

A. Los jueves vuelve el Mercado de Segunda Mano. Desde las 7 de la tarde podrás disfrutar de una gran variedad de artículos: ropa, discos, accesorios, decoración, libros, antigüedades, etc. También habrá espectáculos, clases de salsa gratuitas, música en directo, etc.

B. Heladería La Alcoyana. Abierta desde el mediodía hasta la medianoche. Helados para todos los gustos, refrescos, batidos, zumos naturales. Disfruta de nuestra terraza y de nuestras especialidades a cualquier hora del día.

C. La Feria de Antigüedades reúne a los aficionados a las piezas antiguas, coleccionistas, amantes del arte y público en general. En la exposición conviven artículos muy diferentes –muebles, cuadros, ropa de hogar, joyas, libros, monedas, etc.– que cumplen el requisito de superar los cincuenta años de antigüedad.

D. Los Ayuntamientos de Pego y Los Valles han organizado una serie de rutas turísticas y culturales por el valle para las próximas semanas. La primera salida tendrá lugar el próximo sábado 1 de mayo.

E. La Casa Encendida ofrece cada semana múltiples actividades para los más pequeños. Uno de los espacios que más importancia tiene es su Biblioteca joven, destinada a fomentar la lectura y los valores educativos entre niños y jóvenes. A través de talleres, cuentacuentos y otras propuestas didácticas, los participantes se van familiarizando con el mundo de la creatividad y la literatura.

F. Todos los martes de este verano, a las 10 de la noche, tienes una cita en la playa. Cada semana podrás ver totalmente gratis películas elegidas para que gusten a toda la familia. Todas se verán en español, con subtítulos en inglés.

G. Cine Joven presenta una exposición con los dibujos originales que Javier Mariscal creó para la película de dibujos animados “Chico & Rita”, en la que se une el dibujo con el jazz latino.

H. El próximo 20 de julio, con su actuación en el Festival de Jazz de Peñíscola, inicia su gira española el músico norteamericano B. B. King. Este primer concierto se celebrará en el puerto, un lugar con capacidad para más de cuatro mil personas.

I. Bar de playa con estilo. Un lugar diferente y silencioso con estética industrial a orillas del mar. Te ofrecemos un menú a base de ensaladas, arroces y pescados preparados con recetas típicas de la región. Puedes llegar en metro, en autobús y en tranvía.

J. La provincia de Alicante celebra la segunda semana gastronómica “Tapas, vinos y pescados”, en la que participarán un total de 54 restaurantes de toda la provincia. En la guía “Lo mejor de la gastronomía” puede encontrar toda la información sobre esta actividad.

(Librerías L. Nº 30)`,
    glossary: [
      { word: "segunda mano", meaning: { ar: "سلع مستعملة", es: "artículos ya usados que se vuelven a vender", en: "secondhand", fr: "d'occasion" } },
      { word: "antigüedad", meaning: { ar: "قِدم / تحفة أثرية", es: "objeto antiguo o tiempo que tiene algo", en: "age / antique", fr: "ancienneté / antiquité" } },
      { word: "cuentacuentos", meaning: { ar: "حكواتي / راوي قصص للأطفال", es: "actividad de narración oral de historias", en: "storytelling", fr: "conteur / heure du conte" } },
      { word: "a orillas del mar", meaning: { ar: "على شاطئ البحر", es: "junto a la costa o la playa", en: "by the sea / seaside", fr: "au bord de la mer" } },
    ],
    questions: [
      {
        question: "Paqui: «Me gustaría ver alguna muestra artística relacionada con el cine y la música, mis dos grandes pasiones.»",
        options: [
          "A. Mercado de Segunda Mano",
          "E. La Casa Encendida",
          "G. Cine Joven («Chico & Rita»)",
          "H. Festival de Jazz de Peñíscola",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يقدم «سينما الشباب» (G) معرضاً للرسوم الأصلية لفيلم رسوم متحركة يجمع بين السينما وموسيقى الجاز اللاتيني.",
          es: "Cine Joven (G) ofrece una exposición de dibujos originales de una película de animación que une dibujo y jazz latino.",
          en: "Cine Joven (G) features an art exhibition of original drawings for the animated musical film 'Chico & Rita'.",
          fr: "Cine Joven (G) propose une exposition artistique liant dessin animé et jazz latino.",
        },
      },
      {
        question: "Leonor: «Quiero tomar algo tradicional en un sitio tranquilo al aire libre; no soporto la música en los locales de playa.»",
        options: [
          "B. Heladería La Alcoyana",
          "I. Bar de playa con estilo",
          "J. Semana gastronómica de Alicante",
          "A. Mercado de Segunda Mano",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الإعلان I يصف مقهى شاطئياً هادئاً (silencioso) على البحر يقدّم أطباقاً بوصفات تقليدية للمنطقة.",
          es: "El Bar de playa con estilo (I) es un lugar «silencioso a orillas del mar» con recetas típicas de la región.",
          en: "Option I describes a quiet ('silencioso') seaside bar serving salads, rice, and fish with regional recipes.",
          fr: "L'option I décrit un bar de plage calme (« silencioso ») servant des recettes typiques régionales.",
        },
      },
      {
        question: "Eduardo: «Tengo ganas de salir a pasear por el campo con mis amigos; nos encanta la naturaleza.»",
        options: [
          "C. Feria de Antigüedades",
          "D. Rutas por Pego y Los Valles",
          "F. Cine gratis en la playa",
          "I. Bar de playa con estilo",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الإعلان D ينظّم مسارات سياحية وثقافية للمشي عبر الوادي في الطبيعة.",
          es: "Las rutas turísticas y culturales por el valle de Pego y Los Valles (D) son ideales para pasear por el campo.",
          en: "The guided routes through Pego and Los Valles (D) take visitors out into the valley and countryside.",
          fr: "Les itinéraires dans la vallée de Pego et Los Valles (D) correspondent à des balades dans la nature.",
        },
      },
      {
        question: "Carmen: «Después de cenar solemos salir a tomar algo con los niños.»",
        options: [
          "B. Heladería La Alcoyana",
          "E. La Casa Encendida",
          "F. Cine gratis en la playa",
          "J. Semana gastronómica de Alicante",
        ],
        correctIndex: 0,
        explanation: {
          ar: "محل المثلجات (B) مفتوح حتى منتصف الليل ويقدم المثلجات والمشروبات والعصائر في شرفة مناسبة للعائلة بعد العشاء.",
          es: "La Heladería La Alcoyana (B) abre «hasta la medianoche» con helados, refrescos y batidos en su terraza.",
          en: "Heladería La Alcoyana (B) stays open until midnight serving ice cream, milkshakes, and juices on its terrace.",
          fr: "Le glacier La Alcoyana (B) est ouvert jusqu'à minuit pour prendre une glace ou un jus en terrasse.",
        },
      },
      {
        question: "Alejandra: «A mis compañeros de clase y a mí nos encantan los conciertos al aire libre, las fiestas y pasar la noche en la playa.»",
        options: [
          "A. Mercado de Segunda Mano",
          "G. Cine Joven («Chico & Rita»)",
          "H. Festival de Jazz de Peñíscola",
          "I. Bar de playa con estilo",
        ],
        correctIndex: 2,
        explanation: {
          ar: "مهرجان الجاز في بينيسكولا (H) يقدم حفلاً موسيقياً ضخماً في الميناء في الهواء الطلق.",
          es: "El Festival de Jazz de Peñíscola (H) celebra un gran concierto al aire libre en el puerto junto al mar.",
          en: "The Peñíscola Jazz Festival (H) features an open-air concert at the harbor.",
          fr: "Le Festival de Jazz de Peñíscola (H) organise un grand concert en plein air sur le port.",
        },
      },
      {
        question: "Guille: «No nos gusta quedarnos en casa con los niños viendo la tele por las noches, pero tampoco queremos gastar mucho dinero.»",
        options: [
          "B. Heladería La Alcoyana",
          "D. Rutas por Pego y Los Valles",
          "E. La Casa Encendida",
          "F. Cine gratis en la playa",
        ],
        correctIndex: 3,
        explanation: {
          ar: "السينما المجانية على الشاطئ (F) تعرض أفلاماً لكل العائلة الساعة العاشرة ليلاً مجاناً بالكامل.",
          es: "El cine en la playa (F) ofrece a las 10 de la noche películas «totalmente gratis» y pensadas para toda la familia.",
          en: "Free beach cinema (F) shows family-friendly movies at 10 p.m. completely free of charge.",
          fr: "Le cinéma gratuit sur la plage (F) projette à 22 h des films familiaux entièrement gratuits.",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-12",
    level: "B1",
    category: "Cultura y música · Tarea 2",
    title: "El origen del tango",
    estimatedMinutes: 14,
    text: `Dicen que el tango llegó de España. Algunos dicen que nació en Francia o Alemania. Otros dicen que en Puerto Rico, Argentina o Uruguay. Todos relacionan el tango con un instrumento llamado bandoneón, cuyo ritmo provoca a las parejas de baile de los salones del Río de la Plata. Y es cierto que allí alcanzó toda la popularidad para seguir siendo su lugar de nacimiento. Un argentino del tercer cuarto del siglo XIX podía decir que el tango es suyo, tal vez también un parisino de fin de siglo, y primeras décadas del siglo XX. Aunque a muchos les duela y otros queden sorprendidos, hace más de 180 años se creía que el tango era de origen cubano.
La palabra “tango” se encuentra en las culturas africana, hispánica y colonial. Según algunas teorías, tango derivaría de “tang”, que en una de las lenguas habladas en el continente africano significa “tocar y acercarse”. Así, el contenido hispánico de la palabra se acerca a la africana. Los historiadores sostienen que el tango era la palabra que utilizaban los negros para referirse a los tambores. El tango eran también los bailes que organizaban los africanos cuando llegaban, obligados, al Río de la Plata. En esas reuniones se creaban tales desórdenes, que los montevideanos ricos llegaron a pedir al virrey Francisco Javier Elío prohibir “los tangos de los negros”.
Esta música nació por la misma época que el bolero, es decir, hacia 1800 o 1810 y se mezcló con la milonga. Las raíces primeras del tango fueron marginales. De origen urbano, derivado de su naturaleza popular, surgió y se desarrolló en los barrios de trabajadores que rodeaban a las ciudades rioplatenses: el puerto de Buenos Aires, una frontera dentro de la ciudad.
El grupo social que dio origen al tango fue una mezcla de inmigrantes europeos que llegaron a las orillas del Río de la Plata y que convivieron allí con antiguos esclavos negros y con soldados y campesinos pobres llegados del campo en busca de trabajo. El tango rioplatense tuvo suerte en cafeterías pobres y de mala fama. Los primeros tangos no tenían autores, a veces eran canciones populares a las que se les añadían letras amorosas. El primer tango con autor conocido es “El entrerriano”, de Rosendo Mendizábal, estrenado en 1896. Veinte años después triunfó Carlos Gardel, el gran cantante de tangos, muchos de ellos escritos por Enrique Santos Discépolo, uno de los máximos poetas del tango, que lo definió como “un pensamiento triste que se baila”, y así ha pasado el tiempo hasta que en 2009 la UNESCO incluyó esta música popular en su lista del Patrimonio Cultural Inmaterial de la Humanidad.

(Adaptado de Iris M. Zavala. Tango)`,
    glossary: [
      { word: "bandoneón", meaning: { ar: "آلة موسيقية تشبه الأكورديون تُميّز التانغو", es: "instrumento de viento similar al acordeón típico del tango", en: "bandoneon (tango concertina)", fr: "bandonéon" } },
      { word: "virrey", meaning: { ar: "نائب الملك في المستعمرات", es: "máxima autoridad colonial representante del rey", en: "viceroy", fr: "vice-roi" } },
      { word: "marginal", meaning: { ar: "هامشي / نشأ في الأحياء الفقيرة", es: "perteneciente a sectores humildes o periféricos", en: "marginal / working-class outskirts", fr: "marginal / populaire" } },
      { word: "estrenado", meaning: { ar: "عُرض أو عُزف لأول مرة", es: "interpretado o presentado por primera vez en público", en: "premiered", fr: "créé / interprété pour la première fois" } },
    ],
    questions: [
      {
        question: "Según el texto, el tango…",
        options: [
          "no tiene un solo país de origen.",
          "debe su nombre a un centro de espectáculos.",
          "empezó a ser famoso en el Río de la Plata.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يوضح النص أن منطقة ريو دي لا بلاتا هي المكان الذي «بلغ فيه التانغو كل شهرته» وبقي يُعدّ موطن ميلاده.",
          es: "El texto afirma que «en los salones del Río de la Plata... alcanzó toda la popularidad para seguir siendo su lugar de nacimiento».",
          en: "The text states it was in the Río de la Plata halls that tango achieved its fame and became established.",
          fr: "Le texte indique que c'est dans le Río de la Plata qu'il a connu toute sa popularité.",
        },
      },
      {
        question: "En español y en una lengua africana, la palabra “tango”…",
        options: [
          "se refiere a un instrumento musical.",
          "tiene significados bastante parecidos.",
          "se ha utilizado con diferentes sentidos.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "كانت الكلمة تعني في لغة أفريقية «اللمس والاقتراب»، كما استُخدمت للإشارة إلى الطبول وإلى الرقصات التي تُنظم هناك.",
          es: "La palabra se ha usado con sentidos distintos: «tocar y acercarse», «tambores» y «los bailes que organizaban los africanos».",
          en: "The word has been used in various senses: 'touch and approach,' drums, and African dances.",
          fr: "Le mot « tango » a eu plusieurs sens : toucher/approcher, tambours et danses.",
        },
      },
      {
        question: "En el texto se afirma que los africanos…",
        options: [
          "bailaban el tango en señal de alegría al llegar.",
          "eran obligados a bailar cuando llegaban a América.",
          "hacían mucho ruido y daban problemas al bailar.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يقول النص إن تلك التجمعات كانت تثير «مثل هذه الاضطرابات والفوضى» حتى طلب الأثرياء من نائب الملك حظرها.",
          es: "En aquellas reuniones «se creaban tales desórdenes» que los vecinos ricos pidieron al virrey prohibirlas.",
          en: "The text notes that 'such disorders were created' at those gatherings that wealthy locals asked the viceroy to ban them.",
          fr: "Ces réunions créaient de tels désordres que les habitants riches demandèrent leur interdiction.",
        },
      },
      {
        question: "El tango empezó siendo…",
        options: [
          "una música de dos países cercanos.",
          "un género cantado por campesinos.",
          "una expresión de personas pobres.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "نشأ التانغو في أحياء العمال الفقيرة وفي المقاهي المتواضعة بين المهاجرين والعبيد السابقين والفقراء.",
          es: "Sus raíces fueron «marginales»: surgió en barrios de trabajadores pobres, entre inmigrantes, antiguos esclavos y soldados humildes.",
          en: "Its earliest roots were working-class and marginal, born among immigrants, former slaves, and poor laborers.",
          fr: "Ses premières racines étaient populaires et marginales, nées dans les quartiers ouvriers.",
        },
      },
      {
        question: "El texto afirma que…",
        options: [
          "los tangos fueron anónimos hasta final del siglo XIX.",
          "los tangos hicieron famosos a muchos músicos.",
          "la suerte de los tangos dependía del tipo de local.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "لم يكن للتانغو الأوائل مؤلفون معروفون، وأول تانغو بمؤلف معروف عُرض عام 1896.",
          es: "«Los primeros tangos no tenían autores» y el primero con autor conocido («El entrerriano») se estrenó en 1896, al final del XIX.",
          en: "Early tangos had no known authors until Rosendo Mendizábal's 'El entrerriano' premiered in 1896.",
          fr: "Les premiers tangos étaient anonymes jusqu'en 1896, fin du XIXe siècle.",
        },
      },
      {
        question: "Según el texto…",
        options: [
          "el primer tango conocido lo cantó Carlos Gardel.",
          "gran parte de los tangos de Gardel los escribió Discépolo.",
          "un tango de Mendizábal hizo famoso a Gardel.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يذكر النص أن غارديل اشتهر بتأدية أغانٍ «كتب كثيراً منها إنريكي سانتوس ديسيبولو».",
          es: "El texto dice que triunfó Carlos Gardel cantando tangos, «muchos de ellos escritos por Enrique Santos Discépolo».",
          en: "The text says Carlos Gardel sang tangos 'many of them written by Enrique Santos Discépolo.'",
          fr: "Le texte indique que beaucoup des tangos chantés par Gardel furent écrits par Discépolo.",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-13",
    level: "B1",
    category: "Cine y semblanzas · Tarea 3",
    title: "Tres miradas sobre el cine: Jorge, Bigas y Javier",
    estimatedMinutes: 13,
    text: `A. JORGE
La primera vez que vi a Maribel Verdú fue en las pruebas de El año de las luces, de Fernando Trueba. Éramos dos muchachos. La prueba transcurría en un sofá de la casa del director. Ahí estábamos los dos, jugando a ser actores. Ella demostró entonces la extraordinaria capacidad de concentración que hoy la ha convertido en una inmensa actriz. Maribel es un fenómeno, ha nacido para actuar. Ya forma parte de la memoria colectiva de España. Es un nombre asociado a una imagen que todo el mundo reconoce. La imagen de una mujer muy franca, muy bella, inteligente y que siempre dice lo que piensa. Y hay algo que me sigue fascinando: la mayoría antepone su carrera ante todo; ella coloca su felicidad por encima de todas las cosas.

B. BIGAS
De Penélope me enamoró la forma de caminar. Siempre me ha fascinado ese plano de Jamón jamón en el que ella echaba a andar cuando Javier Bardem le decía que era “una jamona”. Cuando la película se estrenó en Japón, aquella escena gustó tanto que en el cartel de la película, Penélope aparecía caminando de espaldas. Toda su carrera me ha impresionado. Ha sabido medirla, trabajarla y gestionarla de una manera perfecta. Siempre he dicho que en la vida un 25% supone ser bueno, otro 25% hacer los deberes, un 25% salud y el otro 25% consiste en la suerte. En los cuatro, Penélope ostenta un porcentaje altísimo.

C. JAVIER
Nerea Camacho no empezó desde cero cuando rodó Camino, tenía 11 años de experiencia. Once años de niñez. La experiencia es algo que se va perdiendo con los años y que se recupera nuevamente en la vejez, cuando el alzheimer nos arrebata todo lo innecesario y nos devuelve al momento en que fuimos expertos: la infancia. Nerea abre de forma casi imposible sus enormes ojos cuando le cuentas algo nuevo, algo que le interesa, cualquier detalle del que pueda aprender. Al desplegar esa mirada, en realidad está abriendo su alma de niña inquieta, inocente, traviesa y agradecida. El alma más bella que jamás he retratado.

(El País Semanal)`,
    glossary: [
      { word: "franca", meaning: { ar: "صريحة وواضحة", es: "sincera y directa al hablar", en: "frank / candid", fr: "franche / sincère" } },
      { word: "anteponer", meaning: { ar: "يُقدّم أمراً على آخر", es: "dar preferencia o prioridad a algo", en: "to put first / prioritize", fr: "faire passer avant" } },
      { word: "ostentar", meaning: { ar: "يمتلك أو يتميّز بـ", es: "poseer o mostrar en alto grado", en: "to hold / boast", fr: "détenir / afficher" } },
      { word: "inquieta", meaning: { ar: "فضولية ومفعمة بالحيوية", es: "curiosa, activa y despierta", en: "restless / curious", fr: "curieuse / vive" } },
    ],
    questions: [
      {
        question: "¿Quién dice que la actriz se muestra muy curiosa?",
        options: ["A. Jorge", "B. Bigas", "C. Javier"],
        correctIndex: 2,
        explanation: {
          ar: "يصف خافيير (C) نيريا بأنها تفتح عينيها بدهشة عندما تحكي لها شيئاً جديداً يثير اهتمامها لتتعلّم منه.",
          es: "Javier (C) destaca que Nerea abre sus enormes ojos «cuando le cuentas algo nuevo, algo que le interesa, cualquier detalle del que pueda aprender».",
          en: "Javier (C) describes Nerea opening her eyes wide whenever you tell her something new she can learn from.",
          fr: "Javier (C) montre la grande curiosité de Nerea pour tout ce qu'elle peut apprendre.",
        },
      },
      {
        question: "¿Quién dice que, cuando era joven, la actriz ya se parecía a la mujer de ahora?",
        options: ["A. Jorge", "B. Bigas", "C. Javier"],
        correctIndex: 0,
        explanation: {
          ar: "يذكر خورخي (A) أن ماريبل فيردو أظهرت في تجربة الأداء الأولى نفس القدرة الاستثنائية على التركيز التي صنعت منها ممثلة عظيمة اليوم.",
          es: "Jorge (A) cuenta que ya entonces demostró «la extraordinaria capacidad de concentración que hoy la ha convertido en una inmensa actriz».",
          en: "Jorge (A) notes that even as a teenager she already showed the extraordinary focus she has today.",
          fr: "Jorge (A) explique qu'elle avait déjà à l'époque la même concentration qu'aujourd'hui.",
        },
      },
      {
        question: "¿Quién dice que la actriz ha decidido correctamente al elegir sus trabajos?",
        options: ["A. Jorge", "B. Bigas", "C. Javier"],
        correctIndex: 1,
        explanation: {
          ar: "يمدح بيغاس (B) مسيرة بينيلوبي قائلاً إنها «عرفت كيف تزنها وتعمل عليها وتديرها بطريقة مثالية».",
          es: "Bigas (B) elogia toda su carrera porque Penélope «ha sabido medirla, trabajarla y gestionarla de una manera perfecta».",
          en: "Bigas (B) praises how Penélope has measured, worked on, and managed her career perfectly.",
          fr: "Bigas (B) souligne que Penélope a su gérer sa carrière de façon parfaite.",
        },
      },
      {
        question: "¿Quién dice que toda la vida de la actriz ha sido un aprendizaje?",
        options: ["A. Jorge", "B. Bigas", "C. Javier"],
        correctIndex: 2,
        explanation: {
          ar: "يقول خافيير (C) إن نيريا لم تبدأ من الصفر بل كانت تمتلك «11 عاماً من الخبرة: إحدى عشرة سنة من الطفولة».",
          es: "Javier (C) afirma que Nerea no empezó desde cero porque «tenía 11 años de experiencia. Once años de niñez».",
          en: "Javier (C) says Nerea didn't start from scratch: she had '11 years of experience—11 years of childhood.'",
          fr: "Javier (C) affirme qu'elle avait déjà « 11 ans d'expérience, onze ans d'enfance ».",
        },
      },
      {
        question: "¿Quién dice que esa actriz es sincera?",
        options: ["A. Jorge", "B. Bigas", "C. Javier"],
        correctIndex: 0,
        explanation: {
          ar: "يصف خورخي (A) ماريبل بأنها «امرأة صريحة جداً (muy franca)... وتقول دائماً ما تفكر فيه».",
          es: "Jorge (A) define a Maribel como «una mujer muy franca... y que siempre dice lo que piensa».",
          en: "Jorge (A) describes Maribel as 'a very frank woman who always says what she thinks.'",
          fr: "Jorge (A) décrit Maribel comme « une femme très franche qui dit toujours ce qu'elle pense ».",
        },
      },
      {
        question: "¿Quién dice que la conoció cuando ella estaba buscando trabajo?",
        options: ["A. Jorge", "B. Bigas", "C. Javier"],
        correctIndex: 0,
        explanation: {
          ar: "تعرّف خورخي (A) عليها أول مرة أثناء اختبارات الأداء (pruebas) لفيلم فرناندو ترويبا.",
          es: "Jorge (A) la vio por primera vez «en las pruebas de El año de las luces, de Fernando Trueba».",
          en: "Jorge (A) first met her at the auditions ('pruebas') for Fernando Trueba's film.",
          fr: "Jorge (A) l'a rencontrée lors des auditions du film de Fernando Trueba.",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-14",
    level: "B1",
    category: "Texto incompleto · Tarea 4",
    title: "Formas peligrosas de ver la vida (Jenny Moix)",
    estimatedMinutes: 14,
    text: `Vivimos la vida según la vemos. Así que la gran pregunta es: ¿cómo la vemos? [1] ____________________. Está claro: el mundo es uno, y en cambio todos y cada uno de nosotros lo ve de forma distinta. Y en el fondo, nuestra sensación más íntima es que nosotros lo percibimos tal y como es. Nos equivocamos porque incluso nosotros, aunque no nos lo parezca, distorsionamos. Si todos tenemos una visión deformada, podríamos pensar que vivir la vida de una forma más o menos plena podría depender del grado de distorsión de nuestras gafas. Nuestro lenguaje demuestra que una de las formas en que desfiguramos la visión de la vida es a través de las metáforas: “vivo en una cárcel”, “trabajo como una máquina”, “los acontecimientos me arrastran”, etc.
Las metáforas con las que describimos nuestra existencia determinan cómo la vivimos. Así podríamos decir que existen metáforas que pueden resultar útiles para vivir y otras más bien devastadoras. [2] ____________________.
Cuando volvemos de vacaciones, una expresión muy común es: “Me ha ido fenomenal porque he cargado pilas”. [3] ____________________. Si vivimos la vida de esta manera, cuando estemos cansados, la solución que primero nos vendrá a la mente es tomarnos unos días de descanso para volver a cargar. No veremos otra opción.
¿Realmente es útil ver la vida de esta forma? Quizá la solución no resida en el descanso. Sabemos que la forma en que definimos el problema es esencial para descubrir las soluciones.
“Estoy muy contenta porque hoy he cerrado muchos temas”. Esta frase es habitual en muchos de nosotros. La metáfora en este caso sería: la vida como temas a cerrar o listas de tareas a tachar. Si nos fijamos, cuando escribimos una lista de trabajos a realizar, nos produce un especial goce ir tachándolos. [4] ____________________.
No solo tenemos interminables listados de obligaciones, sino también largas listas de actividades de diversión que, de alguna forma, sentimos como una presión. [5] ____________________. Cuando algún amigo nos recomienda una película, un libro o un nuevo parque de atracciones para llevar a los niños, en lugar de trasladarnos una ilusión, a veces lo que nos provoca es agobio porque es otra actividad más a incluir en la lista de cosas que nunca acabamos de tachar.
[6] ____________________. ¿Cómo vamos a hacerlo si lo que queremos es terminar lo que estamos haciendo en cada momento?

(Jenny Moix. “Formas peligrosas de ver la vida”. El País Semanal)`,
    glossary: [
      { word: "distorsionar", meaning: { ar: "يشوّه أو يحرّف الصورة", es: "deformar o alterar la percepción real de algo", en: "to distort", fr: "déformer / fausser" } },
      { word: "cargar pilas", meaning: { ar: "يشحن طاقته ويستعيد نشاطه", es: "recuperar energía descansando", en: "to recharge one's batteries", fr: "recharger ses batteries" } },
      { word: "tachar", meaning: { ar: "يشطب بنداً من قائمة بعد إنجازه", es: "marcar con una raya una tarea ya terminada", en: "to cross off (a list)", fr: "rayer / cocher" } },
      { word: "agobio", meaning: { ar: "ضغط نفسي وشعور بالضيق", es: "sensación de presión, cansancio o estrés", en: "overwhelm / stress", fr: "accablement / stress" } },
    ],
    questions: [
      {
        question: "Elige el fragmento adecuado para el hueco [1]:",
        options: [
          "Pues a través de una visión que se encuentra lejos de ser lógica y racional",
          "Pero la clave no está en cuánto deformamos la realidad, sino en cómo",
          "Por eso nos cuesta tanto practicar lo que tantos sabios aconsejan: vivir el presente",
          "¿Tenemos que partir de la idea de que el agotamiento se encuentra implícito en el trabajo o en la vida cotidiana?",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يجيب المقطع مباشرة عن السؤال «¿cómo la vemos?» (كيف نراها؟) بقوله: «عبر رؤية بعيدة عن المنطق والعقلانية».",
          es: "Responde directamente a la pregunta «¿cómo la vemos?» explicando que lo hacemos «a través de una visión que se encuentra lejos de ser lógica y racional».",
          en: "It directly answers the question 'how do we see it?' ('through a vision far from logical and rational').",
          fr: "Il répond directement à la question « comment la voyons-nous ? ».",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [2]:",
        options: [
          "Vamos a analizar algunas de las principales metáforas de este segundo tipo que, en nuestra cultura, impregnan nuestra visión de la vida y constituyen un gran generador de estrés",
          "Parece como si el placer no estuviera en realizar proyectos sino en acabarlos",
          "Así, no solo tenemos estrés de trabajo sino también ¡estrés de ocio!",
          "Pero la clave no está en cuánto deformamos la realidad, sino en cómo",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يشير إلى «هذا النوع الثاني» أي الاستعارات المدمّرة (devastadoras) التي تسبق الفراغ، ويمهد لتحليل أمثلتها في الفقرات التالية.",
          es: "«Este segundo tipo» retoma «otras más bien devastadoras» de la frase anterior e introduce los ejemplos siguientes.",
          en: "'Este segundo tipo' picks up 'devastating metaphors' from the previous sentence and introduces the examples.",
          fr: "« Ce second type » reprend les métaphores dévastatrices évoquées juste avant.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [3]:",
        options: [
          "Esta simple frase implica que vemos la vida cotidiana, el trabajo, como algo que nos desgasta y nos va consumiendo energía, hasta que llegan las vacaciones y volvemos a cargar las pilas, para que su energía se vaya consumiendo otra vez a la vuelta del trabajo, y así la vida se convierte en un ciclo de consumir y cargar energía",
          "¿Tenemos que partir de la idea de que el agotamiento se encuentra implícito en el trabajo o en la vida cotidiana?",
          "Así, no solo tenemos estrés de trabajo sino también ¡estrés de ocio!",
          "Parece como si el placer no estuviera en realizar proyectos sino en acabarlos",
        ],
        correctIndex: 0,
        explanation: {
          ar: "تحلّل العبارة البسيطة المذكورة للتو («شحنتُ بطاريتي») وكيف تحوّل العمل إلى استنزاف مستمر للطاقة.",
          es: "«Esta simple frase» se refiere directamente a «Me ha ido fenomenal porque he cargado pilas».",
          en: "'Esta simple frase' directly unpacks the 'recharged my batteries' expression in the previous sentence.",
          fr: "« Cette simple phrase » commente directement l'expression « j'ai rechargé les batteries ».",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [4]:",
        options: [
          "Parece como si el placer no estuviera en realizar proyectos sino en acabarlos",
          "Por eso nos cuesta tanto practicar lo que tantos sabios aconsejan: vivir el presente",
          "Pero la clave no está en cuánto deformamos la realidad, sino en cómo",
          "Pues a través de una visión que se encuentra lejos de ser lógica y racional",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يعلّق على المتعة الخاصة بشطب المهام المنجزة: يبدو أن المتعة ليست في تنفيذ المشاريع بل في إنهائها.",
          es: "Conecta directamente con «nos produce un especial goce ir tachándolos», reflexionando sobre el placer de acabar cosas.",
          en: "It follows up on the joy of crossing tasks off a list: the pleasure lies in finishing rather than doing.",
          fr: "Il prolonge l'idée du plaisir de rayer les tâches : le plaisir vient de la fin plutôt que de l'action.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [5]:",
        options: [
          "Así, no solo tenemos estrés de trabajo sino también ¡estrés de ocio!",
          "Vamos a analizar algunas de las principales metáforas de este segundo tipo que, en nuestra cultura, impregnan nuestra visión de la vida y constituyen un gran generador de estrés",
          "¿Tenemos que partir de la idea de que el agotamiento se encuentra implícito en el trabajo o en la vida cotidiana?",
          "Parece como si el placer no estuviera en realizar proyectos sino en acabarlos",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يلخّص الفكرة السابقة حول قوائم الواجبات وقوائم أنشطة الترفيه التي تتحوّل إلى ضغط: «ضغط وقت الفراغ أيضاً».",
          es: "Resume la idea de tener listas tanto de obligaciones como de diversión: «no solo estrés de trabajo sino también ¡estrés de ocio!».",
          en: "It caps the contrast between obligation lists and leisure lists: we now suffer from 'leisure stress' too.",
          fr: "Il conclut le contraste entre obligations et loisirs : nous souffrons aussi de « stress des loisirs ».",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [6]:",
        options: [
          "Por eso nos cuesta tanto practicar lo que tantos sabios aconsejan: vivir el presente",
          "Pero la clave no está en cuánto deformamos la realidad, sino en cómo",
          "Pues a través de una visión que se encuentra lejos de ser lógica y racional",
          "Así, no solo tenemos estrés de trabajo sino también ¡estrés de ocio!",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يطرح فكرة صعوبة «عيش اللحظة الحاضرة»، وهو ما يُحال إليه السؤال الختامي مباشرة: «كيف سنفعل ذلك (أي نعيش الحاضر)...؟».",
          es: "Introduce «vivir el presente», antecedente exacto de «¿Cómo vamos a hacerlo...?» en la frase final.",
          en: "It introduces 'living in the present,' which '¿Cómo vamos a hacerlo?' directly refers back to.",
          fr: "Il introduit « vivre le présent », repris immédiatement par « Comment allons-nous le faire ? ».",
        },
      },
    ],
  },
  {
    id: "read-b1-dele-15",
    level: "B1",
    category: "Prensa y gramática · Tarea 5",
    title: "Incendio en la sierra de Mijas",
    estimatedMinutes: 10,
    text: `El peor incendio de la provincia de Málaga en los últimos años se inició el domingo [1] ___ última hora de la tarde en la localidad de Mijas. En apenas 15 horas, las llamas destruyeron más de 400 hectáreas de bosque. Según el concejal de Urbanismo de Mijas, el fuego, avivado [2] ___ el viento, quemó también 14 viviendas de la sierra.
Las llamas se iniciaron en dos lugares diferentes, al empezar la noche, cuando los medios aéreos no pueden actuar, por lo que los técnicos piensan que se trata de un incendio intencionado. Algunas personas cuentan que a la hora de iniciarse el fuego, unos hombres [3] ___ moto, circulaban por los alrededores.
El fuego avanzó unos siete kilómetros desde Entrerríos hasta las cercanías de la urbanización Calanova, al norte de la autopista de peaje AP-7. “[4] ___ regando las plantas cuando de repente vi una columna de humo en la zona de Mijas. Al poco rato, otra por la parte de Ojén. Y yo pensaba que este año no [5] ___ incendios…”, comenta Antonia en la terraza de su casa, desde donde se puede apreciar el recorrido casi completo de las llamas. En la última década se han registrado al menos cinco incendios en la sierra de Mijas. El más violento afectó, en el año 2001, a 590 hectáreas y fue provocado [6] ___ una chispa que salió del motor de un coche.

(Fernando J. Pérez. “Un incendio en Mijas devora 14 casas y 400 hectáreas de árboles”. El País)`,
    glossary: [
      { word: "hectárea", meaning: { ar: "هكتار (وحدة مساحة زراعية)", es: "medida de superficie equivalente a 10.000 metros cuadrados", en: "hectare", fr: "hectare" } },
      { word: "avivado", meaning: { ar: "مُشتعل بقوة أكبر (بفعل الرياح)", es: "intensificado o hecho más fuerte", en: "fanned / stoked", fr: "attisé" } },
      { word: "intencionado", meaning: { ar: "متعمّد ومفتعل", es: "provocado a propósito", en: "intentional / arson", fr: "intentionnel / criminel" } },
      { word: "chispa", meaning: { ar: "شرارة نار", es: "partícula encendida que salta de algo", en: "spark", fr: "étincelle" } },
    ],
    questions: [
      {
        question: "Elige la opción correcta para el hueco [1]:",
        options: ["por", "a", "de"],
        correctIndex: 1,
        explanation: {
          ar: "التعبير الزمني الثابت في الإسبانية هو «a última hora de la tarde» (في الساعات الأخيرة من المساء).",
          es: "La expresión temporal fija en español es «a última hora de la tarde».",
          en: "The fixed Spanish time expression is 'a última hora de la tarde' (late in the afternoon/evening).",
          fr: "L'expression temporelle consacrée est « a última hora de la tarde ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [2]:",
        options: ["desde", "para", "por"],
        correctIndex: 2,
        explanation: {
          ar: "يُقدَّم الفاعل في التركيب المبني للمجهول بعد اسم المفعول بحرف الجر «por» («avivado por el viento»).",
          es: "El complemento agente tras el participio «avivado» se introduce con «por»: «avivado por el viento».",
          en: "The passive agent after the participle 'avivado' takes 'por' ('fanned by the wind').",
          fr: "Le complément d'agent après le participe « avivado » s'introduit par « por ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [3]:",
        options: ["en", "sobre", "a"],
        correctIndex: 0,
        explanation: {
          ar: "لوسائل النقل نستخدم حرف الجر «en» («unos hombres en moto»).",
          es: "Con los medios de transporte se utiliza la preposición «en»: «en moto».",
          en: "Modes of transport use the preposition 'en' ('en moto' = on a motorbike).",
          fr: "Les moyens de transport s'emploient avec « en » (« en moto »).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [4]:",
        options: ["Estaba", "Estuve", "He estado"],
        correctIndex: 0,
        explanation: {
          ar: "لوصف فعل كان مستمراً في الماضي عندما قاطعه حدث مفاجئ («cuando de repente vi...»)، نستخدم الماضي المستمر «Estaba regando».",
          es: "Una acción en desarrollo interrumpida por otra puntual («cuando de repente vi») requiere pretérito imperfecto: «Estaba regando».",
          en: "An ongoing past action interrupted by a sudden event ('cuando de repente vi') uses the imperfect: 'Estaba regando'.",
          fr: "Une action en cours interrompue par un événement soudain exige l'imparfait : « Estaba regando ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [5]:",
        options: ["hay", "haya", "habría"],
        correctIndex: 2,
        explanation: {
          ar: "للتعبير عن مستقبلٍ في سياق الماضي بعد «pensaba que...»، نستخدم صيغة الشرط البسيط «habría».",
          es: "El futuro en el pasado tras «pensaba que» se expresa con el condicional simple: «habría».",
          en: "Future-in-the-past after 'pensaba que' takes the conditional: 'habría'.",
          fr: "Le futur dans le passé après « pensaba que » s'exprime au conditionnel : « habría ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [6]:",
        options: ["por", "a", "de"],
        correctIndex: 0,
        explanation: {
          ar: "في المبني للمجهول «fue provocado...» يُستخدم حرف الجر «por» لتقديم السبب أو الفاعل.",
          es: "En la voz pasiva («fue provocado»), el agente se introduce con «por».",
          en: "Passive voice ('fue provocado') introduces the agent with 'por'.",
          fr: "À la voix passive (« fue provocado »), l'agent s'introduit par « por ».",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-1",
    level: "B2",
    category: "Relato autobiográfico · Tarea 1",
    title: "Mi primer encuentro con Josefina Manresa (Librería en Madrid)",
    estimatedMinutes: 14,
    text: `Llegué a la aduana española, en tren desde Milán, en plena noche, y esperé largamente mientras los miembros de la policía de fronteras me abrían con lentitud y detenimiento maleta y mochila. Volcaron toda la ropa y los objetos sobre una larga mesa de madera, mientras me preguntaban por qué iba a España, cuánto tiempo me quedaría y a quién pensaba encontrar.

Recuerdo aquella madrugada de luces inciertas mientras, cansado, subía a un viejo y destartalado tren español que parecía abandonado en un andén cercano y que me conduciría a Barcelona. Una vez dentro del departamento, caí en un sueño profundo, pero me despertaron poco después los bruscos saltos que daba el vagón. Tardé tres días en llegar a Madrid.

Ahorro al lector la descripción de la miseria de la pensión en que me quedé a vivir el tiempo que estuve allí. Solo contaré mi primer encuentro con un librero de la capital, a cuya tienda me acerqué para comprar las Obras completas de Miguel Hernández. La librería en que entré era grande y espaciosa, y se situaba en la parte central de Madrid, aunque ahora no recuerdo exactamente su dirección. Pero, en fin, era un establecimiento importante y bien abastecido de libros, sobre todo de literatura española. Pregunté en voz alta al librero si tenía la obra completa del poeta Miguel Hernández. Él me examinó, pero, hablando a otro cliente que había llegado tras de mí pidiendo libros de Mariano José de Larra, repetía en voz alta: “Vuelva usted mañana”. Yo le sonreí, creyendo que era el comportamiento habitual de los dependientes hablar en voz alta con todos los presentes a la vez mientras atendía a un cliente que le exponía sus necesidades. Este, un señor gordo y bajito, poco después sacó del estante un libro y, mirando la cubierta, dijo: “No quiero Vuelva usted mañana, sino los artículos de costumbres. Aquí está la edición que buscaba; me la llevo”. Levantó el ejemplar acercándose al librero, pagó y se marchó.

Me quedé solo en la tienda y, de pronto, el dueño se dirigió hacia mí y me gritó:
–Usted, caballero, debe saber que su poeta aquí no puede nombrarse. Por eso le estaba diciendo que volviera mañana. Debe aprender a vivir en España.

Al día siguiente, muy de mañana, yo estaba delante de la librería, pero con la lección aprendida, me quedé fuera dando vueltas frente al escaparate. De vez en cuando levantaba los ojos hacia el mostrador del librero quien, al final, tras advertir mi presencia, salió y, con un ademán de la mano me invitó a entrar. En silencio, extrajo del fondo de una caja algo forrado con un papel de color amarillo y me lo colocó en la mano diciéndome su precio y luego me pidió en voz baja:
–Caballero, ábralo en su casa.

(Fuente: Gabriele Morelli. “Mi primer encuentro con Josefina Manresa”. En Canelobre)`,
    glossary: [
      { word: "detenimiento", meaning: { ar: "تمهّل وتدقيق شديد", es: "atención cuidadosa y sin prisa", en: "thoroughness / care", fr: "soin / minutie" } },
      { word: "destartalado", meaning: { ar: "متهالك ومفكك", es: "viejo, deteriorado y descompuesto", en: "rickety / dilapidated", fr: "délabré" } },
      { word: "bien abastecido", meaning: { ar: "مزوّد جيداً بالبضائع", es: "surtido con abundancia de mercancía", en: "well-stocked", fr: "bien approvisionné" } },
      { word: "ademán", meaning: { ar: "إيماءة أو إشارة باليد", es: "gesto o movimiento de la mano", en: "gesture / wave", fr: "geste / signe" } },
    ],
    questions: [
      {
        question: "La policía, en la frontera, inspeccionó el equipaje…",
        options: [
          "con desinterés.",
          "apresuradamente.",
          "muy despacio.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يذكر النص أن شرطة الحدود فتحت حقيبته «con lentitud y detenimiento» أي ببطء شديد وتأنٍّ.",
          es: "El texto dice que la policía le abrió la maleta y la mochila «con lentitud y detenimiento» (muy despacio).",
          en: "The text states that border police opened his bags 'con lentitud y detenimiento' (very slowly and carefully).",
          fr: "Le texte précise que la police a fouillé ses bagages « con lentitud y detenimiento » (très lentement).",
        },
      },
      {
        question: "En opinión del autor, el tren en el que se montó para ir a Barcelona, estaba…",
        options: [
          "descuidado.",
          "desocupado.",
          "desordenado.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يصف الكاتب القطار بأنه قديم ومتهالك (viejo y destartalado) وبدا كأنه مهجور (parecía abandonado)، أي مهمل وغير معتنى به.",
          es: "Lo describe como un «viejo y destartalado tren español que parecía abandonado», es decir, descuidado.",
          en: "He describes it as an old, rickety train that looked abandoned—meaning neglected / poorly maintained.",
          fr: "Il le décrit comme un vieux train délabré qui semblait abandonné, donc négligé.",
        },
      },
      {
        question: "Según el texto, su lugar de alojamiento era…",
        options: [
          "enorme.",
          "frío.",
          "pobre.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يشير الراوي إلى «بؤس النُّزُل» (la miseria de la pensión) الذي أقام فيه، ما يدل على فقره الشديد.",
          es: "El narrador menciona «la miseria de la pensión en que me quedé a vivir», lo que equivale a un lugar pobre.",
          en: "The narrator mentions 'la miseria de la pensión', indicating a poor, miserable lodging.",
          fr: "Le narrateur évoque « la miseria de la pensión », ce qui indique un logement pauvre.",
        },
      },
      {
        question: "En la librería, cuando preguntó por el libro que buscaba, el dependiente…",
        options: [
          "le hizo preguntas.",
          "lo miró a fondo.",
          "no le hizo caso.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يقول النص «Él me examinó» أي تفحّصه ونظر إليه بتمعّن قبل أن يرد بشكل غير مباشر عبر زبون آخر.",
          es: "Cuando preguntó por el libro, «Él me examinó» (lo miró a fondo) y le lanzó una indirecta hablando con otro cliente.",
          en: "When asked for the book, 'Él me examinó' (looked him over carefully) before sending a veiled warning.",
          fr: "Lorsqu'il a demandé le livre, le libraire « me examinó » (l'a observé attentivement).",
        },
      },
      {
        question: "En opinión del librero, el narrador y protagonista de esta historia…",
        options: [
          "buscaba un libro que no se vendía en la librería.",
          "debería saber comportarse adecuadamente.",
          "tendría que aprender leyendo a otros autores.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يوبّخه صاحب المكتبة قائلاً إن عليه ألا ينطق باسم ذلك الشاعر في العلن وأن «يتعلّم كيف يعيش في إسبانيا» (يتصرف بحذر وملاءمة).",
          es: "El dueño le recrimina que ese poeta no puede nombrarse ahí y le advierte: «Debe aprender a vivir en España».",
          en: "The owner tells him that the poet cannot be named openly and that he 'must learn how to live in Spain.'",
          fr: "Le propriétaire lui reproche son imprudence et lui dit qu'il « doit apprendre à vivre en Espagne ».",
        },
      },
      {
        question: "El segundo día, el narrador no entró en la librería…",
        options: [
          "hasta que el librero se lo permitió.",
          "porque quería ver el escaparate.",
          "para no volver a cometer un error.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "انتظر الراوي خارجاً أمام الواجهة حتى لاحظه صاحب المكتبة وخرج وأشار له بيده داعياً إياه إلى الدخول.",
          es: "Se quedó fuera hasta que el librero «tras advertir mi presencia, salió y, con un ademán de la mano me invitó a entrar».",
          en: "He waited outside until the bookseller noticed him, came out, and gestured for him to enter.",
          fr: "Il resta dehors jusqu'à ce que le libraire sorte et l'invite d'un signe de la main à entrer.",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-2",
    level: "B2",
    category: "Crónica histórica · Tarea 1",
    title: "La primera escalada al Naranjo de Bulnes",
    estimatedMinutes: 14,
    text: `El Naranjo de Bulnes tiene una excepcional importancia en la historia de la escalada en España. Quien conoce un poco las peripecias vividas en las paredes del Naranjo disfruta de un placer añadido, más íntimo y enriquecedor que el mero disfrute estético. Para quien sabe ver, su perfecta y lisa superficie resulta irresistible. Las fisuras en sus paredes son los trazos con los que se escribe buena parte de la historia del alpinismo en España. Desde hace más de un siglo, los más brillantes representantes de las sucesivas generaciones de alpinistas españoles se han medido con el gigante de roca y en él han aprendido lecciones fundamentales.

Todo comenzó en el lejano verano de 1904. A don Pedro Pidal y Bernaldo de Quirós, marqués de Villaviciosa de Asturias, le rondaba desde hacía tiempo la idea de subir a aquel impresionante monolito de roca cortado a pico por sus cuatro costados. Era consciente de que muchos lo tacharían de chiflado, pero para él resultaba una hazaña incomparable. Hombre culto y apasionado de las actividades al aire libre (sería uno de los primeros españoles en lograr una medalla olímpica) conocía la proeza lograda por Edward Whymper, quien escaló el Cervino en 1865. A pesar de la tragedia acaecida en la bajada, cuando se despeñaron cuatro de los siete primeros ascensionistas, quiso imitar su ejemplo y se decidió a escalar el Naranjo de Bulnes. Lo animaba además un espíritu patriótico, muy propio de la época: “¿Qué idea me formaría de mí mismo y de mis compatriotas, si un día llegase a mis oídos la noticia de que unos alpinistas extranjeros habían tremolado la bandera de su patria sobre la cumbre virgen del Naranjo?”. Con esta frase daba comienzo una historia, clave en el alpinismo español.

Así pues, Pedro Pidal compró una buena cuerda en Londres y se fue a entrenarse a la meca del alpinismo, a Chamonix, para dirigirse luego a sus queridos Picos de Europa. Allí lo esperaba un hombre que resultaría crucial para el éxito. Gregorio Pérez, conocido como “El Cainejo”, un pastor natural de Caín, una aldea perdida en el interior de los Picos, que ya había acompañado al marqués en algunas escaladas. El amanecer del 5 de agosto de 1904 los atrapó al pie del monte, camino de su pared norte, la única que no les había parecido del todo inaccesible, gracias a una grieta que atraviesa la parte superior de la pared. Gregorio iba casi siempre a la cabeza, ascendiendo descalzo por la roca, y luego aseguraba con la cuerda a Pedro Pidal. En ocasiones tenía que ponerse encima de los hombros y la cabeza del marqués para alcanzar un punto de apoyo. Solo la enorme decisión, el coraje y la pericia de ambos, y probablemente algo de fortuna, explican que pudieran llegar a la ansiada cima del Naranjo de Bulnes.

(Sebastián Álvaro. Momentos estelares de Al filo de lo imposible. RBA Libros)`,
    glossary: [
      { word: "peripecias", meaning: { ar: "مغامرات وتقلّبات مثيرة", es: "aventuras o lances imprevistos", en: "adventures / eventful episodes", fr: "péripéties" } },
      { word: "cortado a pico", meaning: { ar: "شديد الانحدار كالجدار العمودي", es: "vertical y muy escarpado", en: "sheer / cliff-steep", fr: "taillé à pic" } },
      { word: "tremolar", meaning: { ar: "يرفع العلم ويرفرفه", es: "ondear en alto una bandera", en: "to hoist and wave a flag", fr: "faire flotter un drapeau" } },
      { word: "pericia", meaning: { ar: "مهارة وحنكة عالية", es: "destreza y habilidad técnica", en: "skill / expertise", fr: "habileté / maîtrise" } },
    ],
    questions: [
      {
        question: "Según el texto, quienes conocen la historia de esta montaña…",
        options: [
          "no pueden negarse a subir alguna vez.",
          "saben mejor cómo puede escalarse.",
          "se sienten más satisfechos al verla.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "ينصّ السطر الثاني على أن من يعرف تاريخ الجبل يستمتع «بمتعة إضافية أكثر عمقاً وإثراءً من مجرد الإعجاب الجمالي».",
          es: "El texto afirma que quien conoce las peripecias vividas en el Naranjo «disfruta de un placer añadido, más íntimo y enriquecedor».",
          en: "The text says those who know the mountain's history enjoy an added, deeper pleasure beyond mere aesthetic enjoyment.",
          fr: "Le texte indique que ceux qui connaissent son histoire éprouvent un plaisir ajouté, plus intime et enrichissant.",
        },
      },
      {
        question: "El marqués de Villaviciosa de Asturias…",
        options: [
          "estuvo mucho tiempo pensando subir al Naranjo.",
          "decidió de pronto que quería escalar el Naranjo.",
          "pensaba que no era tan difícil ascender al Naranjo.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يقول النص «le rondaba desde hacía tiempo la idea de subir» أي كانت الفكرة تراوده منذ وقت طويل.",
          es: "A Pedro Pidal «le rondaba desde hacía tiempo la idea de subir» al Naranjo de Bulnes.",
          en: "The idea of climbing it 'had been on his mind for a long time' ('le rondaba desde hacía tiempo').",
          fr: "L'idée de gravir le pic lui trottait dans la tête « desde hacía tiempo » (depuis longtemps).",
        },
      },
      {
        question: "Según el texto, cuando Pedro Pidal decidió subir al Naranjo…",
        options: [
          "ya había participado en unos Juegos Olímpicos.",
          "todavía no había ganado una competición olímpica.",
          "quería prepararse para participar en una Olimpiada.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يُستخدم زمن المستقبل بالصيغة الشرطية «sería uno de los primeros españoles en lograr una medalla olímpica» للدلالة على أن فوزه بالميدالية وقع بعد عام 1904.",
          es: "La expresión «sería uno de los primeros españoles en lograr una medalla olímpica» indica posterioridad a 1904 (todavía no la había ganado).",
          en: "The prospective phrasing '(sería uno de los primeros...)' shows he had not yet won an Olympic medal when he climbed in 1904.",
          fr: "La tournure « sería uno de los primeros... » indique un fait ultérieur à 1904 : il n'avait pas encore remporté de médaille.",
        },
      },
      {
        question: "Antes de iniciar la escalada del Naranjo, Pedro Pidal…",
        options: [
          "estudió los problemas que había presentado la escalada del Cervino.",
          "sabía que otro grupo estaba preparando esta expedición al Naranjo.",
          "quería que un deportista español fuera el primero en subir al Naranjo.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "دفعه حسّه الوطني إلى الخوف من أن يسبقهم متسلقون أجانب إلى رفع علم بلادهم على القمة البكر، أي أراد أن يكون السبق للإسبان.",
          es: "Lo movía el espíritu patriótico de evitar que «unos alpinistas extranjeros» coronasen antes la cumbre virgen del Naranjo.",
          en: "He was driven by patriotism—he did not want foreign climbers to plant their flag on the virgin summit first.",
          fr: "Animé d'un esprit patriotique, il ne voulait pas que des alpinistes étrangers atteignent le sommet avant les Espagnols.",
        },
      },
      {
        question: "En el texto se dice que Gregorio Pérez…",
        options: [
          "fue decisivo para que aquella aventura acabara bien.",
          "conoció a Pedro Pidal cuando preparaba la escalada.",
          "se ofreció para ser el acompañante de Pedro Pidal.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يصفه النص حرفياً بأنه «رجل سيغدو حاسماً لنجاح المهمة» (resultaría crucial para el éxito)، وقد سبق له مرافقة الماركيز من قبل.",
          es: "El texto señala literalmente que Gregorio Pérez «resultaría crucial para el éxito» (y ya lo conocía de escaladas anteriores).",
          en: "The text explicitly states Gregorio Pérez 'would prove crucial to their success' and had already climbed with him before.",
          fr: "Le texte précise que Gregorio Pérez « allait s'avérer crucial pour le succès » de l'ascension.",
        },
      },
      {
        question: "Según el texto…",
        options: [
          "al inicio de la escalada quedaron atrapados en la cara Norte.",
          "Gregorio Pérez abría paso a Pedro Pidal subiendo primero.",
          "el éxito se debió solamente a la habilidad de los montañeros.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "كان غريغوريو يصعد في المقدمة تقريباً دائماً حافي القدمين ثم يؤمّن بيدرو بيدال بالحبل (Gregorio iba casi siempre a la cabeza).",
          es: "«Gregorio iba casi siempre a la cabeza, ascendiendo descalzo por la roca, y luego aseguraba con la cuerda a Pedro Pidal».",
          en: "Gregorio almost always went ahead first barefoot and then belayed Pedro Pidal with the rope.",
          fr: "Gregorio grimpait presque toujours en tête pieds nus, puis assurait Pedro Pidal avec la corde.",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-3",
    level: "B2",
    category: "Reseña cultural · Tarea 1",
    title: "Un siglo de música grabada (Timothy Day)",
    estimatedMinutes: 14,
    text: `El siglo XX se ha caracterizado por el avance de la técnica, y el mundo musical también se ha visto afectado por esta revolución tecnológica. Es la primera vez que en la historia de la humanidad se han podido registrar sonoramente las obras de los compositores y sus interpretaciones; con anterioridad a este hecho la percepción física de una obra musical solo era posible en el momento de su ejecución.

Con la aparición de las grabaciones, el panorama se transformó de manera radical, y es precisamente esta transformación la que Timothy Day examina en su libro Un siglo de música grabada. En el texto, el autor utiliza las grabaciones como herramienta para analizar un enfoque de la historia musical del siglo XX. A primera vista, el título del libro sugiere una historia de la música grabada, pero Day no se queda solamente en este plano, sino que se adentra en las consecuencias que las grabaciones sonoras han tenido en la interpretación y la creación musical, en la formación de los oyentes y en la investigación.

En el primer capítulo, el autor examina con una gran precisión la evolución técnica de las grabaciones. Habla de los problemas en las grabaciones de los primeros discos. Observa las ventajas de las grabaciones eléctricas que abrieron nuevas perspectivas en terrenos como la edición o la mezcla y la reacción de los músicos hacia ellas.

En el siguiente capítulo, Timothy Day profundiza sobre las consecuencias democratizadoras que ha supuesto grabar el repertorio de la música clásica. Así, pasa revista de una manera exhaustiva al repertorio grabado en las diferentes décadas y razona el porqué del mismo y del importantísimo papel que desempeñó la radio de entreguerras en cuanto a la divulgación de la música. Indaga también en el papel educativo que tuvieron y lo que eso supuso para la sociedad de la época.

El capítulo final lo dedica a reflexionar sobre la influencia que han tenido en la sociedad las nuevas formas de experimentar la música que las grabaciones generan. Lo aborda de manera exhaustiva desde cuatro puntos de vista: el del público, el del intérprete, el del compositor y el del musicólogo.

Day afirma en el prefacio que se trata de una obra de carácter introductorio, y a pesar de que la abrumadora información ofrecida a través de los datos y de la gran cantidad de notas pudiera hacer pensar que se trata de una obra para expertos, este carácter se ve reflejado en la claridad expositiva del texto y, además, deja plena constancia de que la precisión no impide la divulgación de los conocimientos.

(Josep Jofré. Quodlibet. Nº 41. Mayo-agosto 2008)`,
    glossary: [
      { word: "registrar sonoramente", meaning: { ar: "يسجّل صوتياً", es: "grabar el sonido de algo", en: "to record in sound", fr: "enregistrer le son" } },
      { word: "democratizador", meaning: { ar: "يعمّم الوصول للجميع", es: "que hace algo accesible a todo el público", en: "democratizing / broadening access", fr: "démocratisant" } },
      { word: "entreguerras", meaning: { ar: "فترة ما بين الحربين العالميتين", es: "período entre las dos guerras mundiales", en: "interwar period", fr: "entre-deux-guerres" } },
      { word: "divulgación", meaning: { ar: "نشر المعرفة وتبسيطها للجمهور", es: "difusión accesible del saber", en: "popularization / dissemination", fr: "vulgarisation" } },
    ],
    questions: [
      {
        question: "Según el texto…",
        options: [
          "por primera vez podemos escuchar una obra interpretada por sus autores.",
          "la tecnología ha permitido hacer una nueva interpretación de los autores.",
          "gracias a las grabaciones, los autores pueden escuchar sus interpretaciones.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يوضح النص أنه لأول مرة في التاريخ صار ممكناً تسجيل أعمال المؤلفين وعزفهم صوتياً، بينما سابقاً لم يكن السماع ممكناً إلا لحظة الأداء الحي.",
          es: "Es la primera vez que se han podido registrar sonoramente «las obras de los compositores y sus interpretaciones» para volver a escucharlas.",
          en: "For the first time in history, composers' works and performances can be recorded in sound and heard outside live execution.",
          fr: "Pour la première fois, les œuvres des compositeurs et leurs interprétations ont pu être enregistrées et réécoutées.",
        },
      },
      {
        question: "En el texto se afirma que…",
        options: [
          "con las grabaciones se fue transformando progresivamente la música.",
          "las grabaciones fueron el instrumento para la transformación de la música.",
          "las grabaciones conllevaron un cambio sustancial en la música del siglo XX.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يقول النص إنه بظهور التسجيلات «تغيّر المشهد تغيراً جذرياً» (el panorama se transformó de manera radical)، أي أحدثت تحولاً جوهرياً.",
          es: "Con la aparición de las grabaciones «el panorama se transformó de manera radical» en la música del siglo XX.",
          en: "With recordings, the musical landscape 'transformed radically' (a substantial change in 20th-century music).",
          fr: "Avec l'apparition des enregistrements, le paysage musical du XXe siècle s'est transformé radicalement.",
        },
      },
      {
        question: "Según el título de este libro, en él…",
        options: [
          "se aborda la influencia de las grabaciones en la forma de tocar.",
          "solamente se tratan las grabaciones en la historia de la música.",
          "se analizan las consecuencias de las grabaciones en la composición.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "للوهلة الأولى يوحي عنوان الكتاب بأنه تاريخ للموسيقى المسجّلة فقط، لكن المؤلف لا يتوقف عند هذا المستوى بل يدرس آثارها الأخرى.",
          es: "«A primera vista, el título del libro sugiere una historia de la música grabada, pero Day no se queda solamente en este plano».",
          en: "At first glance, the title suggests a history solely of recorded music, though the book actually goes much further.",
          fr: "À première vue, le titre suggère uniquement une histoire de la musique enregistrée, bien que le livre aille au-delà.",
        },
      },
      {
        question: "Al inicio del libro, el autor explica…",
        options: [
          "por qué se presentaron los primeros problemas en las grabaciones musicales.",
          "con detalle cómo han ido desarrollándose los aspectos técnicos de la grabación.",
          "qué opinión tenían los músicos sobre las técnicas de mezcla en la grabación.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في الفصل الأول يدرس المؤلف «بدقة كبيرة التطور التقني للتسجيلات» (examina con una gran precisión la evolución técnica).",
          es: "En el primer capítulo, el autor «examina con una gran precisión la evolución técnica de las grabaciones».",
          en: "In chapter one, Day examines the technical evolution of recordings in great detail.",
          fr: "Dans le premier chapitre, l'auteur examine avec précision l'évolution technique des enregistrements.",
        },
      },
      {
        question: "En el segundo capítulo del libro, Day expone que gracias a…",
        options: [
          "las revistas musicales se educó el gusto musical del pueblo.",
          "las grabaciones han ido haciendo popular la música culta.",
          "la radio se llegó a popularizar cualquier tipo de música.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يتعمق الفصل الثاني في الآثار الديمقراطية لتسجيل ذخيرة الموسيقى الكلاسيكية (consecuencias democratizadoras de grabar la música clásica).",
          es: "El capítulo aborda «las consecuencias democratizadoras que ha supuesto grabar el repertorio de la música clásica».",
          en: "Chapter two explores the democratizing effect of recording the classical music repertoire.",
          fr: "Le deuxième chapitre analyse la démocratisation apportée par l'enregistrement du répertoire classique.",
        },
      },
      {
        question: "Entre las reflexiones iniciales del libro de Day se encuentra…",
        options: [
          "que la gran cantidad de datos que facilita es para los expertos.",
          "la idea de que se puede ser preciso y dirigirse a un público amplio.",
          "cómo hoy los autores perciben de una forma diferente la música.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يؤكد داي في المقدمة (التمهيد) أن كتابه تمهيدي وواضح الأسلوب ويثبت أن «الدقة لا تمنع تعميم المعرفة ونشرها للجميع».",
          es: "En el prefacio sostiene que es una obra introductoria de gran claridad expositiva y que «la precisión no impide la divulgación de los conocimientos».",
          en: "In the preface, Day emphasizes clarity for a broad audience and shows that accuracy does not prevent popularization.",
          fr: "Dans la préface, il montre que la précision scientifique n'empêche pas la vulgarisation auprès d'un large public.",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-4",
    level: "B2",
    category: "Entrevistas · Tarea 2",
    title: "Coleccionistas de arte: Fernando, Ainhoa, Elsa y Guillermo",
    estimatedMinutes: 16,
    text: `A. FERNANDO
Me casé hace 30 años y uno de los invitados, un artista joven, me regaló una escultura. Él fue el que nos animó a frecuentar exposiciones en Bilbao, donde vivíamos, y talleres de artistas de la zona. Luego nos fuimos a vivir a la capital y empecé a comprar obras de artistas nacionales y unos años después di el salto al arte internacional y empecé a comprar fuera. Mi mujer comparte mi afición, porque no se puede ser coleccionista si tu pareja no lo es. Una vez le había prometido hacerle un regalo importante, pero con ese dinero terminamos financiando a un artista que hoy es muy conocido. Ella sabe que tengo buen olfato, pero si no está conforme lo dice. Toda mi vida me he asesorado, aunque nunca de forma retribuida. Hay varios galeristas que son muy amigos y me aconsejan de manera eficaz. Un galerista me preguntó un día: “¿Qué criterio sigues a la hora de comprar?”. “Que me guste”, le respondí. Me aconsejó que no me limitara a ello. Hay que preguntarse de qué artista se trata, dónde ha expuesto, qué críticas ha tenido, si tiene una obra sólida… y de conformidad con ello eliges una obra que te gusta.

B. AINHOA
Me entusiasmé con el arte trabajando en una galería. Ahora dirijo una fundación de arte cuyo principal objetivo es comprar para la colección permanente del museo. Me hubiera gustado estudiar Historia del Arte pero me decanté por las finanzas. En la fundación me he centrado en el arte contemporáneo. En mi colección particular, la estrella de mi casa es una obra de Antonio Tàpies, uno de mis artistas de referencia, que es de las primeras obras en las que incluye la escritura. Otra es un busto romano del siglo II a. de C., comprado en una subasta en Nueva York. Tengo preferencia por los artistas vascos de varias generaciones, porque tienen en común que transmiten una identidad muy marcada y poseen mucha fuerza. En cuanto a los circuitos artísticos en los que me muevo, me interesa siempre la Bienal de Venecia, el Art Basel, como feria más internacional, y ARCO, por fidelidad y para apoyar a nuestros galeristas.

C. ELSA
De adolescente, quería ser artista y terminé siendo galerista. Mi colección siempre está en continuo préstamo para exposiciones ajenas organizadas por diferentes instituciones. Empecé a coleccionar como si fuera un proceso orgánico. Al principio compraba obras para admirarlas y se convirtió en una pasión casi obsesiva. Mi primera adquisición fue hace 30 años, una pieza del venezolano Jesús Soto. Primero coleccioné maestros latinoamericanos y luego me fui interesando por lo abstracto. Ahí sigo, pero también tengo gran curiosidad por los artistas emergentes. Mi fundación se dedica en buena medida a ella. No puedo decir que tenga una obra preferida, porque elegir entre las casi dos mil piezas es como escoger entre los hijos. Colecciono en profundidad y hay muchos artistas de los que he adquirido conjuntos, pero sobre todo se puede decir que el arte abstracto latinoamericano lo llevo muy cerca del corazón. Aparte de esta corriente, tan fuerte en fotografía y vídeo, he adquirido muchas instalaciones de gran formato. Soy muy proclive a apoyar a las mujeres y últimamente he ampliado la sección de abstractos cubanos de los 50 y de los pioneros del arte conceptual. Lo más valioso que he aprendido del arte es que el proceso es lo interesante y enriquecedor, porque las obras pertenecen al mundo. Los coleccionistas solo somos sus guardianes para el futuro.

D. GUILLERMO
Amé el arte desde niño, en la galería de mis padres en Madrid, y lo convertí en profesión en Londres. Recuerdo las exposiciones a las que iba con mis padres de pequeño. No entendía nada, pero no me aburría; la belleza y complejidad me hacían despertar un deseo atroz de pertenecer a tan apasionante mundo. El arte es necesario para entender nuestro pasado, presente y futuro. En Londres, con 20 años, parte de lo que ganaba lo destinaba a alguna obra pequeña que me gustaba. Hice algunos cambios por entonces. Una obra no se concibe con un fin especulativo, otra cosa es el deseo de posesión que produce y la intención por la que uno la compra. Pero no hay o no debería haber obras para invertir. Con 27 años, después de trabajar en diferentes empresas, tomé las riendas de la sala de mi familia, cambié su rumbo hacia el arte conceptual. Mi prioridad son los artistas que represento, intento apoyarlos y mostrarles mi confianza; las demás obras siempre irán en el contexto de las suyas. Es una prolongación de la galería. Intento mantener rigurosidad y coherencia a la hora de comprar, pero en definitiva compro lo que me gusta, lo que más cercano siento. Suelen ser encuentros casuales. El mercado es difícil pero alentador, porque son tiempos de cambio; de todos modos, ¿cuándo fue fácil? Soy miembro del comité organizador de ARCO y mi última adquisición es mi hija Manuela, que tiene un mes.`,
    glossary: [
      { word: "de forma retribuida", meaning: { ar: "بمقابل مالي / مدفوع الأجر", es: "pagando por un servicio", en: "paid / remunerated", fr: "contre rémunération" } },
      { word: "decantarse por", meaning: { ar: "يميل إلى / يختار", es: "inclinarse o elegir una opción", en: "to opt for / choose", fr: "opter pour" } },
      { word: "artistas emergentes", meaning: { ar: "فنانون صاعدون", es: "artistas jóvenes que empiezan a destacar", en: "emerging artists", fr: "artistes émergents" } },
      { word: "tomar las riendas", meaning: { ar: "يتولى القيادة والإدارة", es: "asumir la dirección de algo", en: "to take over the reins", fr: "prendre les rênes" } },
    ],
    questions: [
      {
        question: "¿Quién dice que ha comprado obras de grandes dimensiones?",
        options: ["A. Fernando", "B. Ainhoa", "C. Elsa", "D. Guillermo"],
        correctIndex: 2,
        explanation: {
          ar: "تذكر إلسا (C) أنها اقتنت العديد من الأعمال التركيبية ذات الحجم الكبير (instalaciones de gran formato).",
          es: "Elsa (C) afirma: «he adquirido muchas instalaciones de gran formato».",
          en: "Elsa (C) says she has acquired many large-format installations ('instalaciones de gran formato').",
          fr: "Elsa (C) déclare avoir acquis de nombreuses « installations de grand format ».",
        },
      },
      {
        question: "¿Quién dice que antes compraba guiándose solo por sus preferencias?",
        options: ["A. Fernando", "B. Ainhoa", "C. Elsa", "D. Guillermo"],
        correctIndex: 0,
        explanation: {
          ar: "يروي فرناندو (A) أنه عندما سُئل عن معياره في الشراء أجاب «أن يعجبني»، فنصحه صاحب المعرض ألا يقتصر على ذلك.",
          es: "Fernando (A) recuerda que respondía «Que me guste», hasta que un galerista le aconsejó que no se limitara a ello.",
          en: "Fernando (A) recalls saying his only criterion used to be 'That I like it' before a gallerist advised broader criteria.",
          fr: "Fernando (A) raconte que son seul critère était autrefois « Que ça me plaise » avant les conseils d'un galeriste.",
        },
      },
      {
        question: "¿Quién dice que pasó de interesarse por artistas de un lugar a una tendencia?",
        options: ["A. Fernando", "B. Ainhoa", "C. Elsa", "D. Guillermo"],
        correctIndex: 2,
        explanation: {
          ar: "تقول إلسا (C) إنها جمعت أولاً أعمال كبار الفنانين اللاتينيين (مكان) ثم اتجهت إلى الفن التجريدي (تيار فني).",
          es: "Elsa (C) explica: «Primero coleccioné maestros latinoamericanos y luego me fui interesando por lo abstracto».",
          en: "Elsa (C) says she first collected Latin American masters and later grew interested in abstract art.",
          fr: "Elsa (C) explique être passée des maîtres latino-américains à l'art abstrait.",
        },
      },
      {
        question: "¿Quién dice que se orientó académicamente en otra dirección?",
        options: ["A. Fernando", "B. Ainhoa", "C. Elsa", "D. Guillermo"],
        correctIndex: 1,
        explanation: {
          ar: "تذكر آينوا (B) أنها كانت تود دراسة تاريخ الفن، لكنها اختارت في النهاية دراسة التمويل (me decanté por las finanzas).",
          es: "Ainhoa (B) dice: «Me hubiera gustado estudiar Historia del Arte pero me decanté por las finanzas».",
          en: "Ainhoa (B) notes she would have liked to study Art History, but opted for finance instead.",
          fr: "Ainhoa (B) explique qu'elle aurait aimé étudier l'histoire de l'art, mais a choisi la finance.",
        },
      },
      {
        question: "¿Quién dice que nunca ha pagado por los consejos que le dan?",
        options: ["A. Fernando", "B. Ainhoa", "C. Elsa", "D. Guillermo"],
        correctIndex: 0,
        explanation: {
          ar: "يؤكد فرناندو (A) أنه استشار طوال حياته أصدقاءه من أصحاب المعارض، «ولكن لم يكن ذلك قط بأجر مالي» (nunca de forma retribuida).",
          es: "Fernando (A) señala: «Toda mi vida me he asesorado, aunque nunca de forma retribuida».",
          en: "Fernando (A) states he has always sought advice, though 'never on a paid basis' ('nunca de forma retribuida').",
          fr: "Fernando (A) précise qu'il s'est toujours fait conseiller, mais « jamais contre rémunération ».",
        },
      },
      {
        question: "¿Quién dice que compró las primeras obras con una parte de su sueldo?",
        options: ["A. Fernando", "B. Ainhoa", "C. Elsa", "D. Guillermo"],
        correctIndex: 3,
        explanation: {
          ar: "يحكي غييرمو (D) أنه في العشرين من عمره في لندن كان يخصّص جزءاً مما يكسبه (parte de lo que ganaba) لشراء أعمال صغيرة.",
          es: "Guillermo (D) cuenta que en Londres, «con 20 años, parte de lo que ganaba lo destinaba a alguna obra pequeña que me gustaba».",
          en: "Guillermo (D) explains that at age 20 in London he used part of his earnings to buy small artworks.",
          fr: "Guillermo (D) raconte qu'à 20 ans à Londres, il consacrait une partie de ses revenus à de petites œuvres.",
        },
      },
      {
        question: "¿Quién dice que se interesa por los artistas de una región española?",
        options: ["A. Fernando", "B. Ainhoa", "C. Elsa", "D. Guillermo"],
        correctIndex: 1,
        explanation: {
          ar: "تُبدي آينوا (B) تفضيلها للفنانين الباسكيين (los artistas vascos) من مختلف الأجيال.",
          es: "Ainhoa (B) declara: «Tengo preferencia por los artistas vascos de varias generaciones».",
          en: "Ainhoa (B) states she has a preference for Basque artists across several generations.",
          fr: "Ainhoa (B) exprime sa préférence pour les artistes basques de plusieurs générations.",
        },
      },
      {
        question: "¿Quién dice que adquirió algunas obras dando otras en su lugar?",
        options: ["A. Fernando", "B. Ainhoa", "C. Elsa", "D. Guillermo"],
        correctIndex: 3,
        explanation: {
          ar: "يشير غييرمو (D) إلى أنه قام آنذاك ببعض المقايضات أو التبادلات (Hice algunos cambios por entonces).",
          es: "Guillermo (D) comenta sobre sus primeras obras en Londres: «Hice algunos cambios por entonces».",
          en: "Guillermo (D) mentions doing swaps/trades back then ('Hice algunos cambios por entonces').",
          fr: "Guillermo (D) indique avoir effectué quelques échanges d'œuvres à cette époque.",
        },
      },
      {
        question: "¿Quién dice que le interesan los artistas que están empezando a triunfar?",
        options: ["A. Fernando", "B. Ainhoa", "C. Elsa", "D. Guillermo"],
        correctIndex: 2,
        explanation: {
          ar: "تؤكد إلسا (C) أن لديها فضولاً كبيراً تجاه «الفنانين الصاعدين» (los artistas emergentes).",
          es: "Elsa (C) dice que siente «gran curiosidad por los artistas emergentes».",
          en: "Elsa (C) highlights her strong curiosity about emerging artists ('artistas emergentes').",
          fr: "Elsa (C) souligne sa grande curiosité pour les artistes émergents.",
        },
      },
      {
        question: "¿Quién dice que ayudó a un artista famoso en sus inicios?",
        options: ["A. Fernando", "B. Ainhoa", "C. Elsa", "D. Guillermo"],
        correctIndex: 0,
        explanation: {
          ar: "يذكر فرناندو (A) أنه وزوجته مولّا بمال هديةٍ فناناً «أصبح اليوم معروفاً جداً» (terminamos financiando a un artista que hoy es muy conocido).",
          es: "Fernando (A) cuenta que con el dinero de un regalo «terminamos financiando a un artista que hoy es muy conocido».",
          en: "Fernando (A) recalls that he and his wife funded an artist who is now very famous.",
          fr: "Fernando (A) raconte avoir financé un jeune artiste aujourd'hui très célèbre.",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-5",
    level: "B2",
    category: "Testimonios · Tarea 2",
    title: "Emigrantes en Estados Unidos: Javier, Luis, Mónica y Belén",
    estimatedMinutes: 16,
    text: `A. JAVIER
Llegué a Estados Unidos hace seis años. Decidí trasladarme a este país para estudiar un Máster en Administración de empresas en la Universidad de Stanford. Cuando vine a América descubrí Facebook, y durante mis años de estudio conocí a varios miembros del equipo. Al terminar el máster supe que Facebook buscaba a una persona para su división internacional y entré a trabajar en la empresa. Para mí, lo más positivo de mi vida en Estados Unidos es el trabajo y las oportunidades profesionales que te brinda este país. Si uno está interesado en tecnología y en empresas innovadoras, no hay ningún sitio en el mundo como Silicon Valley. Los norteamericanos son gente práctica, trabajadora y competitiva. Pero, como con todo en la vida, no se puede generalizar, ya que especialmente mi entorno no es una muestra representativa del resto de la población de Estados Unidos.

B. LUIS
Emigré a Estados Unidos en junio de 1968, cuando era un joven aprendiz de médico, que apenas chapurreaba el inglés. Me fui por curiosidad, aventura y el deseo de salir de un ambiente social enrarecido. Mi perspectiva en este país está moldeada por mi vida en Nueva York. He sido muy afortunado por contar con las ondas estimulantes que emana esta urbe universal, abierta y generosa, donde las metas te persiguen, y en las que la esperanza del buen futuro siempre entierra al mal pasado. Estados Unidos es un país joven y un paradigma de contrastes. Es el paraíso de la creatividad, de las libertades y de las oportunidades. Pero también es el epicentro del materialismo, del estrés y la violencia. Aunque si miramos en la historia de este pueblo, reconforta comprobar que la razón y la ecuanimidad terminan imponiéndose sobre el despotismo.

C. MÓNICA
Llegué a Nueva York hace casi dos años para estudiar inglés, vivir en el extranjero y alcanzar el éxito profesional. El despido por cierre de la empresa en la que trabajé los últimos tres años en España como diseñadora de moda fue otro motivo. Desde hace seis meses trabajo en un restaurante español situado en Nolita. En esta ciudad todo resplandece durante los primeros minutos, pero una vez terminado el primer impacto, profundizar es difícil. Todo el mundo tiene una misión, un objetivo. Están tan seguros de todo que no puedo imaginar cómo encajan el fracaso. La ambición y la competición acompañan a cualquier misión. No sé el tiempo que me queda en esta ciudad, que es durísima. A la que he traducido en el sentido opuesto a su lectura literal. He transformado multitud en soledad, consumismo en austeridad, agresividad en calma, e indiferencia en sensibilidad.

D. BELÉN
Estoy trabajando como directora de la autopista de peaje Tarrant Norte, que Ferrovial está construyendo y va a operar en la zona de Dallas. Llevo casi siete años en Estados Unidos. Me he adaptado muy bien, mis dos hijos nacieron aquí y poco a poco nos hemos acostumbrado a este tipo de vida. Vivir en Estados Unidos es muy cómodo. Los espacios son muy grandes, hay muchos parques, aparcamiento en todos los sitios y hace muy buen tiempo todo el año. A cambio, no hay la vida social española: tomarse el aperitivo, pasear, ir de tiendas… Desde un punto de vista profesional, los americanos son muy eficientes y especializados. Aquí hay mucha gente muy emprendedora. Es un país donde es fácil hablar de proyectos o ideas. Pero Estados Unidos también tiene problemas. Por ejemplo, la educación primaria, la sanidad o el poder de las corporaciones sobre el país.

(Á. Corcuera y J. Ruiz Mantilla [2011]. Cómo les vemos… El País Semanal, 3 de julio de 2011)`,
    glossary: [
      { word: "chapurrear", meaning: { ar: "يتحدث لغةً بصعوبة وتعثّر", es: "hablar un idioma con dificultad e imperfección", en: "to speak haltingly / brokenly", fr: "baragouiner" } },
      { word: "ambiente enrarecido", meaning: { ar: "مناخ اجتماعي متوتر أو خانق", es: "entorno tenso o poco saludable", en: "tense / stifling atmosphere", fr: "climat pesant / tendu" } },
      { word: "ecuanimidad", meaning: { ar: "اتزان وإنصاف", es: "igualdad de ánimo, imparcialidad", en: "even-handedness / fairness", fr: "équanimité / mesure" } },
      { word: "austeridad", meaning: { ar: "بساطة وتقشّف", es: "sobriedad y sencillez sin excesos", en: "austerity / simplicity", fr: "austérité / sobriété" } },
    ],
    questions: [
      {
        question: "¿Quién dice que se mueve en un ambiente que no representa realmente cómo es Estados Unidos?",
        options: ["A. Javier", "B. Luis", "C. Mónica", "D. Belén"],
        correctIndex: 0,
        explanation: {
          ar: "يذكر خافيير (A) حرفياً أن محيطه في وادي السيليكون «ليس عينة ممثلة لبقية سكان الولايات المتحدة».",
          es: "Javier (A) afirma que «especialmente mi entorno no es una muestra representativa del resto de la población de Estados Unidos».",
          en: "Javier (A) explicitly notes that his Silicon Valley circle 'is not a representative sample of the rest of the US population.'",
          fr: "Javier (A) précise que son environnement « n'est pas représentatif du reste de la population américaine ».",
        },
      },
      {
        question: "¿Quién dice que no puede tener las mismas costumbres que en España?",
        options: ["A. Javier", "B. Luis", "C. Mónica", "D. Belén"],
        correctIndex: 3,
        explanation: {
          ar: "توضح بيلين (D) أنه لا توجد في تكساس الحياة الاجتماعية الإسبانية مثل شرب المقبلات والتنزّه والتسوق.",
          es: "Belén (D) señala que allí «no hay la vida social española: tomarse el aperitivo, pasear, ir de tiendas…».",
          en: "Belén (D) observes there is none of the Spanish social lifestyle (having aperitifs, strolling, shopping).",
          fr: "Belén (D) explique qu'il n'y a pas la vie sociale espagnole : apéritifs, promenades, lèche-vitrines.",
        },
      },
      {
        question: "¿Quién dice que salió de España porque no le gustaba lo que había allí?",
        options: ["A. Javier", "B. Luis", "C. Mónica", "D. Belén"],
        correctIndex: 1,
        explanation: {
          ar: "يذكر لويس (B) أنه هاجر عام 1968 بدافع الفضول والمغامرة و«الرغبة في الخروج من مناخ اجتماعي خانق ومُعتلّ».",
          es: "Luis (B) cuenta que se fue de España por «el deseo de salir de un ambiente social enrarecido».",
          en: "Luis (B) left in 1968 out of a desire 'to escape a stifling / tense social atmosphere.'",
          fr: "Luis (B) est parti par « désir de quitter un climat social pesant ».",
        },
      },
      {
        question: "¿Quién dice que ha tenido descendencia en Estados Unidos?",
        options: ["A. Javier", "B. Luis", "C. Mónica", "D. Belén"],
        correctIndex: 3,
        explanation: {
          ar: "تقول بيلين (D) إن طفليها الاثنين وُلدا هناك (mis dos hijos nacieron aquí).",
          es: "Belén (D) indica que «mis dos hijos nacieron aquí».",
          en: "Belén (D) says 'my two children were born here.'",
          fr: "Belén (D) précise que ses « deux enfants sont nés ici ».",
        },
      },
      {
        question: "¿Quién dice que llegó a Estados Unidos buscando trabajo?",
        options: ["A. Javier", "B. Luis", "C. Mónica", "D. Belén"],
        correctIndex: 2,
        explanation: {
          ar: "تشرح مونيكا (C) أنها جاءت إلى نيويورك لتحقيق النجاح المهني بعد تسريحها إثر إغلاق الشركة التي عملت بها في إسبانيا.",
          es: "Mónica (C) emigró para «alcanzar el éxito profesional» tras sufrir «el despido por cierre de la empresa» en España.",
          en: "Mónica (C) came to New York to pursue professional success after losing her job when her company in Spain closed.",
          fr: "Mónica (C) est partie chercher la réussite professionnelle après son licenciement en Espagne.",
        },
      },
      {
        question: "¿Quién dice que trabaja en una empresa porque se había relacionado anteriormente con sus directivos?",
        options: ["A. Javier", "B. Luis", "C. Mónica", "D. Belén"],
        correctIndex: 0,
        explanation: {
          ar: "تعرّف خافيير (A) خلال دراسته في ستانفورد على عدة أعضاء من فريق فيسبوك، وعند التخرّج علم بوجود شاغر وانضم للشركة.",
          es: "Javier (A) conoció durante sus estudios a varios miembros del equipo de Facebook y al terminar entró a trabajar allí.",
          en: "Javier (A) met several Facebook team members while studying at Stanford and joined the company upon graduating.",
          fr: "Javier (A) a connu des membres de l'équipe de Facebook pendant ses études avant d'être embauché.",
        },
      },
      {
        question: "¿Quién dice que casi no sabía inglés cuando llegó a Estados Unidos?",
        options: ["A. Javier", "B. Luis", "C. Mónica", "D. Belén"],
        correctIndex: 1,
        explanation: {
          ar: "يعترف لويس (B) أنه عندما هاجر عام 1968 «لم يكن يكاد يتقن سوى كلمات متعثّرة من الإنجليزية» (apenas chapurreaba el inglés).",
          es: "Luis (B) recuerda que cuando emigró en 1968 «apenas chapurreaba el inglés».",
          en: "Luis (B) notes that when he emigrated he 'barely spoke broken English' ('apenas chapurreaba el inglés').",
          fr: "Luis (B) raconte qu'à son arrivée il « baragouinait à peine l'anglais ».",
        },
      },
      {
        question: "¿Quién dice que el carácter de los norteamericanos es ambicioso?",
        options: ["A. Javier", "B. Luis", "C. Mónica", "D. Belén"],
        correctIndex: 2,
        explanation: {
          ar: "تصف مونيكا (C) أهل نيويورك بقولها: «الطموح والمنافسة يرافقان كل مهمة» (La ambición y la competición acompañan a cualquier misión).",
          es: "Mónica (C) observa que en la sociedad estadounidense «la ambición y la competición acompañan a cualquier misión».",
          en: "Mónica (C) states that 'ambition and competition accompany every mission.'",
          fr: "Mónica (C) note que « l'ambition et la compétition accompagnent chaque mission ».",
        },
      },
      {
        question: "¿Quién dice que está preocupado/a por si un día necesita atención médica?",
        options: ["A. Javier", "B. Luis", "C. Mónica", "D. Belén"],
        correctIndex: 3,
        explanation: {
          ar: "تذكر بيلين (D) أن من مشكلات الولايات المتحدة الرئيسية: التعليم الابتدائي، و«الرعاية الصحية» (la sanidad).",
          es: "Belén (D) advierte que Estados Unidos tiene problemas importantes en áreas como «la educación primaria, la sanidad…».",
          en: "Belén (D) specifically points out healthcare ('la sanidad') among America's major problems.",
          fr: "Belén (D) cite la santé (« la sanidad ») parmi les problèmes majeurs aux États-Unis.",
        },
      },
      {
        question: "¿Quién dice que las señas de identidad del pueblo norteamericano han sido siempre la igualdad y la tolerancia?",
        options: ["A. Javier", "B. Luis", "C. Mónica", "D. Belén"],
        correctIndex: 1,
        explanation: {
          ar: "يرى لويس (B) أن أمريكا فردوس الحريات والفرص وأن العقل والاتزان ينتصران في تاريخ هذا الشعب على الاستبداد.",
          es: "Luis (B) destaca las libertades y oportunidades del país y afirma que en su historia «la razón y la ecuanimidad terminan imponiéndose sobre el despotismo».",
          en: "Luis (B) highlights freedoms and opportunities, noting that historically 'reason and fairness prevail over despotism.'",
          fr: "Luis (B) souligne les libertés et affirme que, dans l'histoire de ce peuple, « la raison et l'équanimité l'emportent sur le despotisme ».",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-6",
    level: "B2",
    category: "Texto incompleto · Tarea 3",
    title: "Marchando un bistec de lentejas (Tecnología alimentaria)",
    estimatedMinutes: 15,
    text: `Si un teléfono puede ser inteligente, por qué no una caja de cartón. Los envases del pescado ya advierten en los supermercados japoneses si el alimento no está en buenas condiciones. [1] ____________________. Es una de las novedades de los salones de la tecnología de la alimentación que esta semana se celebran en Barcelona.

“Los sensores que informan del estado del producto ya son una realidad”, dice Nuria Herranz, del Instituto Tecnológico del Embalaje. “Se investiga en desarrollos de bajo coste para que se generalice su aplicación”. [2] ____________________. “Antes de un año estará en las neveras”, pronostica José María Lagarón, investigador del Centro Superior de Investigaciones Científicas.

Por su parte, Rafael Guevara, del Instituto de Agroquímica y Tecnología de Alimentos, ha desarrollado un envase que reduce el colesterol de la leche en un 25%, y el Instituto Tecnológico de Óptica, Color e Imagen trabaja en el envase antirrobo, que incorpora un sensor de apertura y un circuito electrónico. [3] ____________________.

Una nueva tecnología consigue secar el embutido en minutos en lugar de tardar varias semanas. En parte hay truco, pues se trata de secar en lonchas en lugar del embutido entero, sin perder calidad. [4] ____________________. Y para la prevención de la osteoporosis, está el K2-7, que es una vitamina que ha ido desapareciendo de las dietas y que la comercializa la empresa Zeus Química, junto a un antioxidante que se disuelve en el agua. [5] ____________________. Entre tanta química y tecnología para desarrollar alimentos con colores y sabores “naturales”, destaca una empresa de Tudela (Navarra) cuyo nombre es Bistec Judía; ellos han creado las chuletas de lentejas y las hamburguesas de arroz, de alubias o de garbanzos. [6] ____________________. Se trata de productos naturales sin aditivos, con un 50% de proteínas. El producto está deshidratado, por lo que basta hervir la pasta de legumbres. Alonso se ha traído una plancha al Salón de la Tecnología de la Alimentación y va friendo sus milanesas de garbanzos y sus hamburguesas de alubias.

(“Marchando un bistec de lentejas”. Javier Martín. El País, 16 de mayo de 2012)`,
    glossary: [
      { word: "embalaje", meaning: { ar: "تغليف وتعبئة", es: "envoltura o envase protector", en: "packaging", fr: "emballage" } },
      { word: "embutido", meaning: { ar: "لحوم مقدّدة / نقانق", es: "producto cárnico curado", en: "cured sausage / cold cuts", fr: "charcuterie" } },
      { word: "lonchas", meaning: { ar: "شرائح رقيقة", es: "rebanadas finas", en: "thin slices", fr: "tranches fines" } },
      { word: "legumbres", meaning: { ar: "بقوليات", es: "alimentos vegetales en vaina (lentejas, garbanzos...)", en: "legumes / pulses", fr: "légumineuses" } },
    ],
    questions: [
      {
        question: "Elige el fragmento adecuado para el hueco [1]:",
        options: [
          "Este predictor alimentario cambia el color del plástico según el estado del producto",
          "Los rayos X pueden detectar vidrios, metales, huesos o piedras en los productos empaquetados",
          "El resultado es chocante, porque huele muy bien, pero su sabor es completamente insípido",
          "Además, la reducción del tiempo de secado impide el nacimiento de bacterias",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يوضح المقطع الأول كيف يُنذر غلاف السمك الذكي المستهلك بحالة الطعام عبر تغيير لون البلاستيك.",
          es: "«Este predictor alimentario cambia el color del plástico» explica cómo advierten los envases japoneses mencionados en la frase anterior.",
          en: "'This food predictor changes the plastic's color...' explains how the smart fish packaging warns shoppers.",
          fr: "« Ce prédicteur alimentaire change la couleur du plastique... » explique comment l'emballage japonais alerte les clients.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [2]:",
        options: [
          "Cuando se abre, por ejemplo, una caja de galletas, el sensor da la señal de alarma, activándose un dispositivo luminoso",
          "Dicho Instituto ya tiene envases que frenan la proliferación de hongos en las fresas (principal pérdida de la fruta) o una bolsa que libera partículas para mantener frescas las lechugas",
          "Los rayos X pueden detectar vidrios, metales, huesos o piedras en los productos empaquetados",
          "Asimismo, ha patentado la innovación tecnológica realizada con una planta originaria del Amazonas convertida en un edulcorante veinte veces más poderoso que el azúcar",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يعود تعبير «Dicho Instituto» إلى المعهد التكنولوجي للتغليف المذكور مباشرة قبل الفراغ.",
          es: "«Dicho Instituto» retoma el Instituto Tecnológico del Embalaje citado justo antes por Nuria Herranz.",
          en: "'Dicho Instituto' refers directly back to the Packaging Technology Institute mentioned just before the gap.",
          fr: "« Dicho Instituto » reprend directement l'Institut technologique de l'emballage mentionné juste avant.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [3]:",
        options: [
          "Cuando se abre, por ejemplo, una caja de galletas, el sensor da la señal de alarma, activándose un dispositivo luminoso",
          "El resultado es chocante, porque huele muy bien, pero su sabor es completamente insípido",
          "Además, la reducción del tiempo de secado impide el nacimiento de bacterias",
          "Este predictor alimentario cambia el color del plástico según el estado del producto",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يشرح المقطع آلية عمل «التغليف المضاد للسرقة» المزوّد بمستشعر فتح ودائرة إلكترونية.",
          es: "Detalla cómo funciona el «envase antirrobo» con sensor de apertura («Cuando se abre, por ejemplo, una caja de galletas...»).",
          en: "It illustrates how the anti-theft package with an opening sensor actually triggers its alarm.",
          fr: "Ce passage explique le fonctionnement de l'emballage antivol doté d'un capteur d'ouverture.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [4]:",
        options: [
          "Los rayos X pueden detectar vidrios, metales, huesos o piedras en los productos empaquetados",
          "Además, la reducción del tiempo de secado impide el nacimiento de bacterias",
          "El resultado es chocante, porque huele muy bien, pero su sabor es completamente insípido",
          "Eugenio Alonso, portavoz de esta compañía, demuestra la bondad de sus filetes de legumbres, por ser nutritivos, tener buen sabor y además ser baratos",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يرتبط «تقليص مدة التجفيف» (reducción del tiempo de secado) مباشرة بتقنية تجفيف اللحوم المقددة في دقائق المذكورة قبل الفراغ.",
          es: "«la reducción del tiempo de secado» enlaza directamente con la tecnología que permite «secar el embutido en minutos».",
          en: "'Reducing the drying time' connects directly to the sentence about drying cured meats in minutes.",
          fr: "« La réduction du temps de séchage » poursuit logiquement l'idée de sécher la charcuterie en quelques minutes.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [5]:",
        options: [
          "Dicho Instituto ya tiene envases que frenan la proliferación de hongos en las fresas (principal pérdida de la fruta) o una bolsa que libera partículas para mantener frescas las lechugas",
          "Asimismo, ha patentado la innovación tecnológica realizada con una planta originaria del Amazonas convertida en un edulcorante veinte veces más poderoso que el azúcar",
          "Este predictor alimentario cambia el color del plástico según el estado del producto",
          "El resultado es chocante, porque huele muy bien, pero su sabor es completamente insípido",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الضمير المستتر في «ha patentado» يعود إلى شركة «Zeus Química» المذكورة قبل الفراغ، مضيفاً براءة اختراع أخرى لها.",
          es: "«Asimismo, ha patentado...» añade otra innovación de la empresa Zeus Química mencionada justo antes.",
          en: "'Asimismo, ha patentado...' adds a second patent by the company Zeus Química introduced right before the gap.",
          fr: "« Asimismo, ha patentado... » ajoute une autre innovation brevetée par l'entreprise Zeus Química.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [6]:",
        options: [
          "Los rayos X pueden detectar vidrios, metales, huesos o piedras en los productos empaquetados",
          "Eugenio Alonso, portavoz de esta compañía, demuestra la bondad de sus filetes de legumbres, por ser nutritivos, tener buen sabor y además ser baratos",
          "Además, la reducción del tiempo de secado impide el nacimiento de bacterias",
          "Cuando se abre, por ejemplo, una caja de galletas, el sensor da la señal de alarma, activándose un dispositivo luminoso",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يُقدّم المقطع اسم «Eugenio Alonso» المتحدث باسم شركة Bistec Judía، ما يفسّر الإشارة إليه بلقب عائلته «Alonso» في نهاية الفقرة.",
          es: "Presenta a «Eugenio Alonso, portavoz de esta compañía» (Bistec Judía), lo cual justifica que la última frase diga «Alonso se ha traído una plancha...».",
          en: "It introduces 'Eugenio Alonso, spokesperson for this company', explaining why the final sentence refers simply to 'Alonso'.",
          fr: "Ce fragment présente Eugenio Alonso (porte-parole de Bistec Judía), repris ensuite simplement par « Alonso ».",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-7",
    level: "B2",
    category: "Ensayo científico · Tarea 3",
    title: "La ciencia en la vida cotidiana (y la sopa)",
    estimatedMinutes: 15,
    text: `La ciencia no solo forma parte de nuestra cultura sino que también la moldea o la conforma. La ciencia está inserta en nuestra vida cotidiana mediante los artefactos de la técnica: desde la taza en la que nos servimos el café, o el agua, hasta la serie de procesos –que normalmente no vemos– que permiten la maravilla de tener agua en nuestro grifo o café tostado y molido en nuestra cocina. [1] ____________________. Es posible que para nosotros el Internet o un procesador de 64 bits nos parezcan artificiales, pero nos parece de lo más natural del mundo preparar una sopa. [2] ____________________. Para concebir una sopa, se tienen que tener más o menos en cuenta toda una serie de fenómenos. [3] ____________________. Y resulta que la cantidad de especies vegetales que tienen por lo menos partes comestibles y sabrosas es mucho menor que el número de vegetales no comestibles. Por lo tanto nos encontramos con cientos o miles de experimentos, de ensayos de prueba y error, solo para determinar las plantas que nos podemos comer sin enfermarnos o algo peor. [4] ____________________. Y, para esto, ¿cómo vamos a cocer algo en agua? ¿Por cuánto tiempo? ¿Cómo se mide? ¿En qué recipiente? ¿Con qué fuego? ¿Sabemos lo que es el fuego? [5] ____________________. ¿Le vamos a poner algo de carne? Etcétera.

Pero lo más maravilloso de todo esto es: cómo es que a alguien se le ocurrió que iba a saber bien el agua caliente con verduras. Ahora lo damos por sentado.

Ahora bien, de forma similar a como nosotros, la sociedad, comenzamos a concebir como naturales toda una serie de procesos, artefactos y productos artificiales, también modificamos la concepción de nuestro entorno, de la naturaleza, a partir de ideas o teorías científicas. [6] ____________________.

En contra del sentido común que percibe un sol en movimiento y una tierra fija se cambió a la idea de un sol fijo y un planeta en movimiento. Como bien se sabe esto tuvo repercusiones que fueron más allá de lo que ahora consideramos el ámbito propio de la astronomía (y la navegación).

(Luis Felipe Gómez Lomelí [2006]. “Relaciones ciencia y sociedad: los ecologistas y los bárbaros”.)`,
    glossary: [
      { word: "moldear / conformar", meaning: { ar: "يشكّل ويصوغ", es: "dar forma o configurar", en: "to shape / mold", fr: "façonner / conformer" } },
      { word: "ensayos de prueba y error", meaning: { ar: "تجارب المحاولة والخطأ", es: "experimentación probando y corrigiendo fallos", en: "trial-and-error tests", fr: "essais par tâtonnements" } },
      { word: "dar por sentado", meaning: { ar: "يعدّ الشيء أمراً مسلّماً به", es: "asumir algo como obvio sin cuestionarlo", en: "to take for granted", fr: "tenir pour acquis" } },
      { word: "repercusiones", meaning: { ar: "تداعيات وآثار ممتدة", es: "consecuencias o efectos importantes", en: "repercussions / impacts", fr: "répercussions" } },
    ],
    questions: [
      {
        question: "Elige el fragmento adecuado para el hueco [1]:",
        options: [
          "La ciencia y sus productos están tan inmersos en nuestros días que los tomamos como algo natural",
          "Con el tiempo, lo artificial comienza a verse como algo dado, como algo natural: ya sea un caldo o un microprocesador",
          "Sin embargo, si nos detenemos un momento, nos daremos cuenta que imaginar su existencia desde cero es tan complicado como concebir el funcionamiento de un microprocesador",
          "De qué animal",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يُجمل هذا المقطع الفكرة الافتتاحية بأن العلم ومنتجاته متداخلة في حياتنا اليومية حتى صرنا نراها أمراً طبيعياً، وهو ما يمهّد لمثال الإنترنت والحساء.",
          es: "Sintetiza que «la ciencia y sus productos están tan inmersos en nuestros días que los tomamos como algo natural», preparando la comparación siguiente.",
          en: "It summarizes that science and its products are so embedded in daily life that we take them as natural, leading into the next sentence.",
          fr: "Ce passage résume l'omniprésence de la science que l'on finit par percevoir comme naturelle.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [2]:",
        options: [
          "Y si no lo sabemos, tenemos alguna idea de cómo controlarlo",
          "Sin embargo, si nos detenemos un momento, nos daremos cuenta que imaginar su existencia desde cero es tan complicado como concebir el funcionamiento de un microprocesador",
          "La ciencia y sus productos están tan inmersos en nuestros días que los tomamos como algo natural",
          "Con el tiempo, lo artificial comienza a verse como algo dado, como algo natural: ya sea un caldo o un microprocesador",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يقابل عبارة «يبدو تحضير الحساء أمراً طبيعياً» باستدراك «Sin embargo»: تخيّل وجوده من الصفر معقّد مثل فهم معالج حاسوبي.",
          es: "«Sin embargo... imaginar su existencia desde cero» contrasta con «nos parece de lo más natural del mundo preparar una sopa».",
          en: "'Sin embargo... imaginar su existencia desde cero' contrasts sharply with how natural making soup seems.",
          fr: "« Sin embargo... » oppose la simplicité apparente de la soupe à la complexité de son invention.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [3]:",
        options: [
          "Por ejemplo, qué partes de las plantas son comestibles (de la zanahoria, la raíz; de la lechuga, las hojas; de los frijoles, la semilla, etc.)",
          "Además, para hacer una sopa, habría que investigar cuáles de estas plantas saben bien después de ser cocidas en agua",
          "De qué animal",
          "La modificación más conocida sobre cómo vemos nuestro entorno se conoce como la “revolución copernicana”",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يقدم المقطع مثالاً على الظواهر التي يجب مراعاتها قبل الحساء: معرفة الأجزاء الصالحة للأكل من النباتات، وتتلوه جملة الأنواع النباتية الصالحة للأكل.",
          es: "Ilustra con «Por ejemplo, qué partes de las plantas son comestibles...» la «serie de fenómenos» de la frase previa y conecta con «especies vegetales».",
          en: "It gives an example ('which parts of plants are edible') connecting 'phenomena' to the next sentence about plant species.",
          fr: "Il illustre la « série de phénomènes » par l'exemple des parties comestibles des plantes.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [4]:",
        options: [
          "Con el tiempo, lo artificial comienza a verse como algo dado, como algo natural: ya sea un caldo o un microprocesador",
          "Además, para hacer una sopa, habría que investigar cuáles de estas plantas saben bien después de ser cocidas en agua",
          "Por ejemplo, qué partes de las plantas son comestibles (de la zanahoria, la raíz; de la lechuga, las hojas; de los frijoles, la semilla, etc.)",
          "Y si no lo sabemos, tenemos alguna idea de cómo controlarlo",
        ],
        correctIndex: 1,
        explanation: {
          ar: "بعد تحديد النباتات الآمنة، يضيف المقطع خطوة الطهي في الماء، ما يفسّر قول الكاتب بعدها مباشرة «Y, para esto, ¿cómo vamos a cocer algo en agua?».",
          es: "Introduce la cocción en agua («plantas [que] saben bien después de ser cocidas en agua»), retomada justo después por «Y, para esto, ¿cómo vamos a cocer algo en agua?».",
          en: "It introduces cooking plants in water, which the very next sentence picks up with 'And for this, how do we boil something in water?'.",
          fr: "Il introduit la cuisson dans l'eau, reprise immédiatement par « Et pour cela, comment cuire quelque chose dans l'eau ? ».",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [5]:",
        options: [
          "De qué animal",
          "Y si no lo sabemos, tenemos alguna idea de cómo controlarlo",
          "La ciencia y sus productos están tan inmersos en nuestros días que los tomamos como algo natural",
          "Sin embargo, si nos detenemos un momento, nos daremos cuenta que imaginar su existencia desde cero es tan complicado como concebir el funcionamiento de un microprocesador",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يرد مباشرة على السؤال «¿Sabemos lo que es el fuego?» (هل نعرف ما هي النار؟) بقوله «وإن لم نكن نعرف، فلدينا فكرة عن كيفية التحكم بها».",
          es: "Responde directamente a la pregunta «¿Sabemos lo que es el fuego?» con «Y si no lo sabemos, tenemos alguna idea de cómo controlarlo».",
          en: "It directly answers the question 'Do we know what fire is?' with 'And if we don't, we have some idea of how to control it.'",
          fr: "Il répond directement à la question « Savons-nous ce qu'est le feu ? » par « Et si nous ne le savons pas, nous savons comment le contrôler ».",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [6]:",
        options: [
          "La modificación más conocida sobre cómo vemos nuestro entorno se conoce como la “revolución copernicana”",
          "Con el tiempo, lo artificial comienza a verse como algo dado, como algo natural: ya sea un caldo o un microprocesador",
          "Además, para hacer una sopa, habría que investigar cuáles de estas plantas saben bien después de ser cocidas en agua",
          "Por ejemplo, qué partes de las plantas son comestibles (de la zanahoria, la raíz; de la lechuga, las hojas; de los frijoles, la semilla, etc.)",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يمهد ذكر «الثورة الكوبرنيكية» مباشرة للفقرة الأخيرة التي تشرح التحوّل من فكرة ثبات الأرض إلى دورانها حول الشمس.",
          es: "La mención de la «revolución copernicana» introduce directamente el último párrafo sobre el paso de una Tierra fija a un Sol fijo.",
          en: "Mentioning the 'Copernican revolution' leads directly into the final paragraph about the heliocentric shift.",
          fr: "La mention de la « révolution copernicienne » introduit le dernier paragraphe sur le mouvement du Soleil et de la Terre.",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-8",
    level: "B2",
    category: "Texto incompleto · Tarea 3",
    title: "Cómo sobrevivir a una lluvia de millones",
    estimatedMinutes: 15,
    text: `¿Qué haría si le tocaran 129 millones de euros? ¿Dejar el trabajo? ¿Marcharse a vivir a algún lugar exótico? ¿Comprarse una isla? No se precipite. Aquí le proponemos un decálogo para sobrevivir al impacto de ser el ganador.

“Un trabajador con un salario medio tendría que trabajar 6.000 años para ganar una cantidad de este calibre”, asegura la empresa que gestiona Loterías del Estado por Internet desde 2002, para proporcionar una idea del gran premio que se sortea este mes, uno de los mayores de la historia y que, sin duda, convertirá al ganador “en una de las personas más ricas de Europa”.

Antes de leer los consejos para disfrutar de los 129 millones, y si de verdad desea optar a semejante bote, le aconsejamos que participe. Después, sólo hay que esperar. [1] ____________________. Se trata de sobrevivir al premio y no morir de un infarto, por lo menos, antes de cobrarlo.

“Primero, claro, damos rienda suelta a las emociones, saltamos de alegría, lloramos, gritamos, reímos o todo a la vez. Pero una vez pasado el primer impulso, deberíamos esforzarnos por controlar nuestras emociones y empezar a pensar”, reza el primer punto del decálogo.

Y a partir de ese momento, discreción. “Pensar con calma y decidir a quién confiar la noticia, a alguien de total confianza”. [2] ____________________. Es importante, si ha decidido ser prudente, “cobrar el dinero sin que nadie se entere de su identidad”. [3] ____________________.

El punto número cuatro podría ser el más difícil de cumplir, pero sin duda fundamental si desea evitar ser el centro de todas las envidias hasta que haya tenido la oportunidad de centrarse y pensar con claridad. ¡129 millones desequilibran a cualquiera! [4] ____________________. Suponemos que esto incluye cumplir con sus responsabilidades y, si es posible, sobrio. Tiene el domingo para dormir la borrachera del viernes y el sábado.

[5] ____________________. Reunir información sobre empresas de asesoría financiera para asegurarse de que invierte con sensatez. Seleccionar un buen asesor legal y fiscal. [6] ____________________.

Y por último, el decálogo aconseja “pensar tranquilamente qué quiere hacer con su nueva vida, sin prisa y empezar a cambiarla poco a poco evitando cambios drásticos que puedan desestabilizar su vida y la de su entorno”.

Ganar tanto dinero no es una broma. La empresa que ha desarrollado su decálogo se ha servido de “la propia experiencia de sus trabajadores”, que han tenido que prepararse para comunicar este tipo de noticias y no matar de la impresión al premiado.`,
    glossary: [
      { word: "decálogo", meaning: { ar: "قائمة من عشر وصايا أو قواعد", es: "conjunto de diez normas o consejos", en: "ten-point guide / decalogue", fr: "décalogue" } },
      { word: "dar rienda suelta", meaning: { ar: "يطلق العنان لمشاعره", es: "dejar manifestar libremente las emociones", en: "to give free rein to", fr: "donner libre cours à" } },
      { word: "sensatez", meaning: { ar: "حكمة ورجاحة عقل", es: "prudencia y buen juicio", en: "good sense / prudence", fr: "bon sens / sagesse" } },
      { word: "pan comido", meaning: { ar: "سهل للغاية", es: "algo muy fácil de hacer", en: "a piece of cake", fr: "du gâteau / très facile" } },
    ],
    questions: [
      {
        question: "Elige el fragmento adecuado para el hueco [1]:",
        options: [
          "Este viernes, el sorteo de Euromillones ha acumulado un bote de más de 21.000 millones de las antiguas pesetas",
          "Y si mañana por la noche descubre que tiene en su bolsillo los números afortunados, respire hondo",
          "Si ha seguido los primeros consejos, los siguientes son pan comido",
          "Recuerde que ahora es rico, mucho más que rico, y no conviene dejar de serlo por un mal confidente",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يأتي بعد عبارة «ما عليك سوى الانتظار»: «وإذا اكتشفت غداً أن الأرقام الرابحة في جيبك، فخذ نفساً عميقاً» تمهيداً لعدم الإصابة بنوبة قلبية.",
          es: "Tras «Después, sólo hay que esperar», enlaza con «Y si mañana por la noche descubre que tiene... los números afortunados, respire hondo».",
          en: "Right after 'just wait', it moves to 'And if tomorrow night you discover you have the winning numbers, take a deep breath.'",
          fr: "Juste après « il suffit d'attendre », ce fragment enchaîne avec la découverte du ticket gagnant et le conseil de respirer profondément.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [2]:",
        options: [
          "Recuerde que ahora es rico, mucho más que rico, y no conviene dejar de serlo por un mal confidente",
          "Compartir es fácil, lo difícil es responder a las preguntas de la familia y amigos sobre los repartos y cantidades",
          "Puede delegar el cobro a un banco ubicado fuera de la localidad en la que reside habitualmente y así mantendrá el secreto",
          "Pensar qué cantidad razonable donar a ONG o regalar a familiares y amigos",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يكمل التحذير بشأن «decidir a quién confiar la noticia» بذكر خطورة «un mal confidente» (المؤتمن السيئ على السر).",
          es: "«un mal confidente» retoma la idea de «decidir a quién confiar la noticia, a alguien de total confianza».",
          en: "'Por un mal confidente' directly picks up 'deciding whom to trust with the news.'",
          fr: "« Un mal confidente » fait directement écho au choix de la personne de confiance à qui annoncer la nouvelle.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [3]:",
        options: [
          "Puede delegar el cobro a un banco ubicado fuera de la localidad en la que reside habitualmente y así mantendrá el secreto",
          "Decíamos, mantenga la calma y \"acuda al trabajo como cualquier día antes de ganar\"",
          "Este viernes, el sorteo de Euromillones ha acumulado un bote de más de 21.000 millones de las antiguas pesetas",
          "Compartir es fácil, lo difícil es responder a las preguntas de la familia y amigos sobre los repartos y cantidades",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يجيب عن كيفية «قبض المال دون أن يعرف أحد هويتك» بتفويض بنك في بلدة أخرى للحفاظ على السرية.",
          es: "Explica cómo «cobrar el dinero sin que nadie se entere de su identidad»: delegar el cobro en un banco de otra localidad.",
          en: "It explains how to collect the prize anonymously: by having an out-of-town bank handle it.",
          fr: "Il explique comment encaisser l'argent discrètement en passant par une banque hors de sa commune.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [4]:",
        options: [
          "Si ha seguido los primeros consejos, los siguientes son pan comido",
          "Decíamos, mantenga la calma y \"acuda al trabajo como cualquier día antes de ganar\"",
          "Y si mañana por la noche descubre que tiene en su bolsillo los números afortunados, respire hondo",
          "Recuerde que ahora es rico, mucho más que rico, y no conviene dejar de serlo por un mal confidente",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يوصي بالذهاب إلى العمل كأي يوم عادي، وهو ما تفسّره الجملة التالية عن «الوفاء بمسؤولياتك» والنوم يوم الأحد بعد نهاية الأسبوع.",
          es: "El consejo «acuda al trabajo como cualquier día antes de ganar» da sentido a la frase siguiente sobre cumplir con sus responsabilidades y dormir el domingo.",
          en: "Advising the winner to go to work as usual explains the following joke about fulfilling responsibilities sober on Monday.",
          fr: "Le conseil d'aller travailler normalement explique la phrase suivante sur le fait d'assumer ses responsabilités.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [5]:",
        options: [
          "Si ha seguido los primeros consejos, los siguientes son pan comido",
          "Compartir es fácil, lo difícil es responder a las preguntas de la familia y amigos sobre los repartos y cantidades",
          "Pensar qué cantidad razonable donar a ONG o regalar a familiares y amigos",
          "Este viernes, el sorteo de Euromillones ha acumulado un bote de más de 21.000 millones de las antiguas pesetas",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يفتتح المقطع الفقرة الجديدة بربط الخطوات الأولى بالخطوات التالية السهلة (جمع المعلومات والاستعانة بمستشارين).",
          es: "Abre el nuevo párrafo marcando la transición hacia los pasos finales de planificación financiera y legal.",
          en: "It opens the next paragraph as a transition from the hard initial rules to the easier planning steps.",
          fr: "Il ouvre le paragraphe suivant en assurant la transition vers les conseils suivants.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [6]:",
        options: [
          "Pensar qué cantidad razonable donar a ONG o regalar a familiares y amigos",
          "Puede delegar el cobro a un banco ubicado fuera de la localidad en la que reside habitualmente y así mantendrá el secreto",
          "Compartir es fácil, lo difícil es responder a las preguntas de la familia y amigos sobre los repartos y cantidades",
          "Decíamos, mantenga la calma y \"acuda al trabajo como cualquier día antes de ganar\"",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يتبع الأسلوب المصدري نفسه للجمل السابقة في الفقرة: «Reunir información... Seleccionar un buen asesor... Pensar qué cantidad razonable donar...».",
          es: "Mantiene la misma serie de infinitivos de las frases precedentes («Reunir... Seleccionar... Pensar qué cantidad razonable donar...»).",
          en: "It continues the parallel infinitive checklist ('Reunir... Seleccionar... Pensar qué cantidad razonable donar...').",
          fr: "Il poursuit la série d'infinitifs de la liste (« Reunir... Seleccionar... Pensar... »).",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-9",
    level: "B2",
    category: "Gramática en contexto · Tarea 4",
    title: "Detrás del lanzamiento de una novela (María Dueñas)",
    estimatedMinutes: 16,
    text: `Tengo una novela que sale a la calle estos días, fresca y luminosa como una joven novia enamorada. A lo largo de los próximos meses charlaré sobre ella en salas de conferencias, [1] ________ micrófonos de radio y en entrevistas de tú a tú. Recorreré un montón de ciudades y firmaré todos los ejemplares que [2] ________ a mis manos. Será un otoño absorbente e intenso, apasionante también.

Tan importante [3] ________ lo que viene ahora, sin embargo, es lo que ha quedado atrás. Y no me refiero solo [4] ________ las largas horas que hemos luchado a tres bandas mi imaginación, mi ordenador y yo, [5] ________ que hablo también del empeño común, de una ilusión compartida con unos profesionales excelentes que han absorbido este proyecto con un entusiasmo paralelo al mío.

¿Qué hay detrás del lanzamiento de un libro, quién participa en sus distintas fases, qué responsabilidad tiene [6] ________ cual? Sería interesante que un pequeño diccionario lo [7] ________: una guía del quién es quién. Como no creo que sea posible hallar [8] ________ cosa en el mercado, permítanme que se lo cuente hoy a ustedes al hilo de mi experiencia.

A menudo me preguntan por el papel de dos figuras fundamentales en el proceso de publicación de un libro: el agente y el editor. Un agente es quien se encarga de encontrar editorial para los libros de los escritores a [9] ________ representa: quien negocia y supervisa diferentes opciones, propuestas y contratos, busca oportunidades de traducción y quien vela por los derechos de autor. Un editor –o para ser más precisos, una editora de nuevo en mi caso personal y en casi todos los casos, porque las mujeres aquí son también la mayoría– es, en cierto modo, la otra cara de la moneda.

Un editor es quien busca o recibe manuscritos, evalúa su potencial y, una vez convencido de que [10] ________ la pena un proyecto concreto, pone la máquina en marcha. De su mano arranca, a partir de ahí, el proceso entero de convertir unos cuantos cientos de folios o una simple promesa [11] ________ un libro de verdad. Establece plazos y fechas con el autor, permanece al tanto del avance del texto si este está [12] ________ en proceso creativo, da opinión y consejo cuando se necesita, [13] ________ a la criatura literaria como a un hijo y se convierte en un implacable abogado defensor del proyecto dispuesto a dejarse la [14] ________ por él.

Gran parte de su trabajo consiste en coordinar esfuerzos para que la criatura acabe llegando a buen puerto en las mejores condiciones.

(María Dueñas. La Vanguardia Magazine)`,
    glossary: [
      { word: "de tú a tú", meaning: { ar: "وجهاً لوجه / بأسلوب مباشر وودي", es: "directamente, de igual a igual", en: "one-on-one / face to face", fr: "en tête-à-tête" } },
      { word: "a tres bandas", meaning: { ar: "بين ثلاثة أطراف", es: "con participación de tres partes", en: "three-way", fr: "à trois" } },
      { word: "velar por", meaning: { ar: "يسهر على حماية / يرعى", es: "cuidar o proteger algo", en: "to look after / safeguard", fr: "veiller sur" } },
      { word: "llegar a buen puerto", meaning: { ar: "يصل إلى نتيجة ناجحة", es: "culminar con éxito", en: "to reach a successful outcome", fr: "arriver à bon port" } },
    ],
    questions: [
      {
        question: "Elige la opción correcta para el hueco [1]:",
        options: ["enfrente de", "frente a", "enfrente a"],
        correctIndex: 1,
        explanation: {
          ar: "تُستعمل العبارة «frente a micrófonos de radio» (أمام ميكروفونات الإذاعة)، بينما «enfrente a» غير صحيحة نحوياً و«enfrente de» تعني المقابل المكاني المباشر.",
          es: "La locución prepositiva adecuada es «frente a micrófonos de radio» («enfrente a» es incorrecta).",
          en: "'Frente a' is the idiomatic preposition here ('in front of radio microphones').",
          fr: "La locution correcte est « frente a » (devant les micros de radio).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [2]:",
        options: ["llegan", "llegarán", "lleguen"],
        correctIndex: 2,
        explanation: {
          ar: "في الجملة الموصولة التي تشير إلى نسخ مستقبلية غير محددة بعد «firmaré todos los ejemplares que...»، نستخدم المضارع المنصوب «lleguen».",
          es: "Al referirse a una acción futura e indeterminada («firmaré todos los ejemplares que...»), se emplea el subjuntivo «lleguen».",
          en: "Subjunctive 'lleguen' is required for an unspecified future relative clause ('all the copies that come into my hands').",
          fr: "Le subjonctif « lleguen » s'impose pour une relative à valeur future et indéterminée.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [3]:",
        options: ["de", "que", "como"],
        correctIndex: 2,
        explanation: {
          ar: "صيغة المقارنة المتكافئة في الإسبانية هي «tan + صفة + como»: «Tan importante como lo que viene ahora».",
          es: "La correlación comparativa de igualdad es «tan... como»: «Tan importante como lo que viene ahora».",
          en: "Comparisons of equality follow the structure 'tan + adjective + como'.",
          fr: "Le comparatif d'égalité suit la structure « tan... como ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [4]:",
        options: ["a", "de", "en"],
        correctIndex: 0,
        explanation: {
          ar: "الفعل «referirse» يأخذ دائماً حرف الجر «a»: «no me refiero solo a las largas horas».",
          es: "El verbo «referirse» rige siempre la preposición «a».",
          en: "The verb 'referirse' always takes the preposition 'a' ('refer to').",
          fr: "Le verbe « referirse » se construit avec la préposition « a ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [5]:",
        options: ["pero", "sino", "mas"],
        correctIndex: 1,
        explanation: {
          ar: "عند النفي في الجزء الأول «no me refiero solo a..., sino que...» نستعمل «sino» لتصحيح المعنى وإضافة المكمّل.",
          es: "La estructura correlativa negativa es «no solo..., sino que...».",
          en: "After 'no me refiero solo a...', the contrastive conjunction is 'sino (que)'.",
          fr: "Après « no solo... », on emploie « sino que ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [6]:",
        options: ["cada", "todo", "aquel"],
        correctIndex: 0,
        explanation: {
          ar: "التعبير الثابت في الإسبانية بمعنى «كلّ واحد منهم» هو «cada cual».",
          es: "La expresión pronominal fija es «cada cual» (cada persona o papel).",
          en: "The fixed Spanish idiom is 'cada cual' (each one / each role).",
          fr: "L'expression figée est « cada cual » (chacun).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [7]:",
        options: ["aclara", "aclare", "aclarara"],
        correctIndex: 2,
        explanation: {
          ar: "بعد الشرط «Sería interesante que...» يجب أن يأتي الفعل في الماضي الناقص المنصوب «aclarara» لتوافق الأزمنة.",
          es: "Tras un condicional («Sería interesante que...»), la concordancia exige pretérito imperfecto de subjuntivo: «aclarara».",
          en: "Following the conditional 'Sería interesante que...', sequence of tenses requires imperfect subjunctive 'aclarara'.",
          fr: "Après « Sería interesante que... », la concordance appelle l'imparfait du subjonctif « aclarara ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [8]:",
        options: ["tan", "tal", "tanta"],
        correctIndex: 1,
        explanation: {
          ar: "يُستعمل المحدّد «tal» قبل الاسم المفرد بمعنى «مثل هذا الشيء»: «hallar tal cosa».",
          es: "«Tal» precede directamente a sustantivos sin artículo («hallar tal cosa» = semejante cosa).",
          en: "'Tal' means 'such' before a singular noun ('hallar tal cosa' = find such a thing).",
          fr: "« Tal » signifie « une telle (chose) » devant un nom sans article.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [9]:",
        options: ["que", "los que", "cuyos"],
        correctIndex: 1,
        explanation: {
          ar: "بعد حرف الجر «a» والإشارة إلى جمع «los escritores» نستخدم اسم الموصول المعرّف «los que»: «a los que representa».",
          es: "Tras preposición («a») con antecedente plural («los escritores»), se usa «los que» («a los que representa»).",
          en: "After the preposition 'a' referring to 'los escritores', the relative pronoun is 'los que'.",
          fr: "Après la préposition « a » et l'antécédent pluriel « los escritores », on emploie « los que ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [10]:",
        options: ["merece", "merezca", "mereciera"],
        correctIndex: 0,
        explanation: {
          ar: "فعل اليقين المثبت «convencido de que» يأخذ صيغة الإخبار «merece la pena».",
          es: "«Estar convencido de que» expresa certeza afirmativa y rige modo indicativo: «merece».",
          en: "'Convencido de que' expresses certainty and takes the indicative: 'merece'.",
          fr: "« Convencido de que » exprime la certitude et appelle l'indicatif « merece ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [11]:",
        options: ["por", "en", "de"],
        correctIndex: 1,
        explanation: {
          ar: "الفعل «convertir» يتعدّى بحرف الجر «en» للدلالة على التحوّل: «convertir ... en un libro de verdad».",
          es: "El verbo «convertir» se construye con «en» («convertir algo en un libro»).",
          en: "The verb 'convertir' requires 'en' ('to turn something into a real book').",
          fr: "Le verbe « convertir » se construit avec « en » (« convertir en un vrai livre »).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [12]:",
        options: ["ya", "aún", "mientras"],
        correctIndex: 1,
        explanation: {
          ar: "يعبّر الظرف «aún» (لا يزال) عن استمرار العمل الإبداعي في تلك اللحظة.",
          es: "El adverbio temporal «aún» (todavía) indica que el texto sigue en proceso creativo.",
          en: "'Aún' (still) shows the manuscript is still undergoing its creative process.",
          fr: "L'adverbe « aún » (encore) indique que le texte est toujours en cours d'écriture.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [13]:",
        options: ["acepta", "adopta", "adapta"],
        correctIndex: 1,
        explanation: {
          ar: "التعبير المجازي هنا «يتبنّى المولود الأدبي كابن له»: «adopta a la criatura literaria como a un hijo».",
          es: "Por coherencia metafórica con «como a un hijo», el verbo preciso es «adopta».",
          en: "Matching the metaphor 'como a un hijo' (like a child), the verb is 'adopta' (adopts).",
          fr: "En lien avec la métaphore « como a un hijo », le verbe juste est « adopta » (adopte).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [14]:",
        options: ["cabeza", "mano", "piel"],
        correctIndex: 2,
        explanation: {
          ar: "التعبير الاصطلاحي الإسباني لبذل أقصى جهد وتضحية هو «dejarse la piel».",
          es: "La locución idiomática para esforzarse al máximo por algo es «dejarse la piel».",
          en: "The Spanish idiom meaning to give one's all / work tirelessly for something is 'dejarse la piel'.",
          fr: "L'expression idiomatique signifiant se donner à fond est « dejarse la piel ».",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-10",
    level: "B2",
    category: "Gramática en contexto · Tarea 4",
    title: "Leer era cosa de hombres (Antonia Gutiérrez Bueno)",
    estimatedMinutes: 16,
    text: `Con una carta de 20 líneas, escrita en 1837 por Antonia Gutiérrez Bueno, [1] ________ nombre nadie recuerda hoy, se sepultó para siempre la discriminación de género que la Biblioteca Nacional de España arrastraba desde su fundación en 1713.

Es muy probable que Antonia Gutiérrez [2] ________ que si no redactaba la carta nunca conseguiría su objetivo, porque en ese momento la Biblioteca era un lugar tan inaccesible para las mujeres como la luna, con la excepción de los días festivos, cuando las damas podían recorrerla en lo que [3] ________ hoy a una visita guiada.

Cuando se sentó a escribir su carta, Antonia Gutiérrez tenía 56 años, un hijo diplomático y dos obras impresas: en 1835 publicó el primer volumen de un Diccionario histórico y biográfico de mujeres célebres y, antes, en 1832, un librito con artículos que ella misma [4] ________ traducido del francés sobre higiene femenina. Ambos libros muestran la ambición intelectual y el interés [5] ________ la salud pública de la autora, que había vivido en París hasta la muerte de su marido y había crecido en una casa con libros, diccionarios y gramáticas de distintas lenguas, tratados científicos y partituras musicales. Antonia fue la tercera hija de Pedro Gutiérrez, un ilustrado que [6] ________ siendo farmacéutico mayor del rey.

Gema Hernández, jefa del Museo de la Biblioteca Nacional de España, sospecha que Antonia Gutiérrez utilizó su Diccionario como una excusa para lograr que le [7] ________ las puertas de la biblioteca. Lo cierto es que nunca [8] ________ los siguientes volúmenes de aquella obra.

En la carta de 1837 solicitaba al ministro un permiso para investigar en la Biblioteca Nacional. Un mes después se había cambiado la historia, tal vez por la extraña circunstancia de que España estaba gobernada por otra mujer, la reina regente María Cristina, que ordenó que le [9] ________ la entrada y la consulta de libros; a ella y a todas las mujeres deseosas de acceder a un espacio reservado hasta entonces [10] ________ los hombres.

En el expediente que se conserva en el archivo de la Biblioteca no figura el día en que Antonia entró en una biblioteca donde antes que ella [11] ________ ingresado su obra. Después de esa fecha no publicó más que artículos, [12] ________ en defensa del derecho a la educación de las mujeres. Derribó un muro. En el futuro lo [13] ________ otras, como Ángela García Rivas, quien hace un siglo se convirtió en la primera bibliotecaria de una institución que aún [14] ________ que esperar hasta 1990 para ser dirigida por una mujer.

(Tereixa Constenla. “Leer era cosa de hombres”. El País, 10 de marzo de 2013)`,
    glossary: [
      { word: "sepultar", meaning: { ar: "يدفن / يُنهي إلى الأبد", es: "poner fin definitivo a algo", en: "to bury / put an end to", fr: "enterrer / mettre fin à" } },
      { word: "ilustrado", meaning: { ar: "مثقف من عصر التنوير", es: "persona culta vinculada a la Ilustración", en: "Enlightenment scholar", fr: "homme éclairé / des Lumières" } },
      { word: "reina regente", meaning: { ar: "ملكة وصيّة على العرش", es: "reina que gobierna durante la minoría de edad del heredero", en: "queen regent", fr: "reine régente" } },
      { word: "expediente", meaning: { ar: "ملف رسمي أو سجل وثائقي", es: "conjunto de documentos oficiales de un asunto", en: "official dossier / file", fr: "dossier officiel" } },
    ],
    questions: [
      {
        question: "Elige la opción correcta para el hueco [1]:",
        options: ["cuyo", "quien", "la que"],
        correctIndex: 0,
        explanation: {
          ar: "يدل الموصول الملكي «cuyo nombre» على الملكية (التي لا يذكر أحد اسمها اليوم).",
          es: "Se necesita el relativo posesivo «cuyo» concordando con «nombre» («cuyo nombre nadie recuerda»).",
          en: "Possessive relative 'cuyo' agrees with 'nombre' ('whose name nobody remembers today').",
          fr: "Le relatif possessif « cuyo » s'accorde avec « nombre » (« dont personne ne se souvient du nom »).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [2]:",
        options: ["creyó", "crea", "creyera"],
        correctIndex: 2,
        explanation: {
          ar: "تعبير الاحتمال «Es muy probable que...» عن حدث في الماضي يتطلب الماضي الناقص المنصوب «creyera».",
          es: "La expresión de probabilidad «Es muy probable que...» referida al pasado rige imperfecto de subjuntivo: «creyera».",
          en: "'Es muy probable que...' referring to a past event requires imperfect subjunctive 'creyera'.",
          fr: "« Es muy probable que... » suivi d'un fait passé exige l'imparfait du subjonctif « creyera ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [3]:",
        options: ["equivalga", "equivaldría", "equivaliera"],
        correctIndex: 1,
        explanation: {
          ar: "للتعبير عن التشبيه والتقدير الممكن في الحاضر «ما قد يعادل اليوم جولة إرشادية» نستخدم الشرط البسيط «equivaldría».",
          es: "El condicional «equivaldría» expresa aproximación o equivalencia hipotética con la actualidad («en lo que equivaldría hoy»).",
          en: "Conditional 'equivaldría' expresses hypothetical equivalence with today ('what would today be equivalent to').",
          fr: "Le conditionnel « equivaldría » exprime l'équivalence actuelle (« ce qui équivaudrait aujourd'hui à... »).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [4]:",
        options: ["había", "ha", "haya"],
        correctIndex: 0,
        explanation: {
          ar: "لأن الترجمة سبقت نشر الكتاب عام 1832 في الماضي، نستخدم الماضي التام الأسبق «había traducido».",
          es: "Para una acción pasada anterior a 1832 se emplea el pretérito pluscuamperfecto: «había traducido».",
          en: "Pluperfect 'había traducido' marks an action completed prior to the 1832 publication.",
          fr: "Le plus-que-parfait « había traducido » marque l'antériorité par rapport à 1832.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [5]:",
        options: ["de", "para", "por"],
        correctIndex: 2,
        explanation: {
          ar: "الاسم «interés» يأخذ حرف الجر «por» عند الإشارة إلى موضوع الاهتمام: «el interés por la salud pública».",
          es: "El sustantivo «interés» rige la preposición «por» («el interés por la salud pública»).",
          en: "The noun 'interés' takes 'por' ('interest in public health').",
          fr: "Le nom « interés » se construit avec la préposition « por ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [6]:",
        options: ["acababa", "acabara", "acabaría"],
        correctIndex: 2,
        explanation: {
          ar: "في السرد التاريخي، يعبّر الشرط البسيط «acabaría siendo» عن مستقبل في الماضي (سيصبح لاحقاً).",
          es: "El condicional con valor de futuro en el pasado («acabaría siendo») narra un hecho posterior dentro de la biografía.",
          en: "Conditional 'acabaría siendo' serves as a future-in-the-past ('who would end up becoming...').",
          fr: "Le conditionnel « acabaría siendo » exprime un futur dans le passé.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [7]:",
        options: ["abran", "abrieran", "abrirían"],
        correctIndex: 1,
        explanation: {
          ar: "بعد «para lograr que...» في سياق ماضٍ («utilizó...») نستخدم الماضي الناقص المنصوب «abrieran».",
          es: "La subordinada final en pasado («utilizó... para lograr que le...») exige imperfecto de subjuntivo: «abrieran».",
          en: "Past-tense purpose clause ('utilizó... para lograr que le...') requires imperfect subjunctive 'abrieran'.",
          fr: "La subordonnée de but au passé (« para lograr que... ») appelle l'imparfait du subjonctif « abrieran ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [8]:",
        options: ["publique", "publicaría", "publicara"],
        correctIndex: 1,
        explanation: {
          ar: "العبارة «Lo cierto es que nunca publicaría...» تستخدم صيغة الشرط بمعنى المستقبل في الماضي في الأسلوب الصحفي الإسباني.",
          es: "El condicional «publicaría» indica posterioridad en el relato histórico tras «Lo cierto es que» (no se usa subjuntivo).",
          en: "Indicative future-in-the-past ('publicaría') is used after 'Lo cierto es que' to state she would never publish the rest.",
          fr: "Après « Lo cierto es que », le conditionnel « publicaría » exprime le futur dans le passé.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [9]:",
        options: ["autorizasen", "autoricen", "autorizaban"],
        correctIndex: 0,
        explanation: {
          ar: "الفعل «ordenó que...» في الماضي يستوجب الماضي الناقص المنصوب «autorizasen».",
          es: "El verbo de mandato en pasado («ordenó que...») rige imperfecto de subjuntivo: «autorizasen».",
          en: "Past command verb ('ordenó que...') triggers imperfect subjunctive 'autorizasen'.",
          fr: "Le verbe d'ordre au passé (« ordenó que... ») exige l'imparfait du subjonctif « autorizasen ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [10]:",
        options: ["de", "por", "a"],
        correctIndex: 2,
        explanation: {
          ar: "تأخذ الصفة «reservado» حرف الجر «a» لتحديد الفئة المخصّص لها المكان: «reservado a los hombres».",
          es: "El participio «reservado» se construye con «a» («reservado hasta entonces a los hombres»).",
          en: "'Reservado a' is the standard construction ('reserved exclusively for men').",
          fr: "L'adjectif « reservado » se construit avec « a » (« réservé aux hommes »).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [11]:",
        options: ["haya", "había", "ha"],
        correctIndex: 1,
        explanation: {
          ar: "لأن كتابها دخل المكتبة قبل دخولها هي في الماضي، نستخدم الماضي التام الأسبق «había ingresado».",
          es: "Se usa el pluscuamperfecto «había ingresado» para señalar un hecho anterior al momento pasado en que Antonia entró.",
          en: "Pluperfect 'había ingresado' indicates her book had entered the library before she did.",
          fr: "Le plus-que-parfait « había ingresado » marque l'antériorité dans le passé.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [12]:",
        options: ["los cuales", "algunos", "ellos"],
        correctIndex: 1,
        explanation: {
          ar: "يُكمل الاسم «artículos» بعطفٍ توضيحي «algunos en defensa del derecho...» (بعضها دفاعاً عن...) دون حاجة لفعل.",
          es: "La aposición partitiva correcta sin verbo es «artículos, algunos en defensa del derecho...».",
          en: "The partitive apposition 'algunos' ('some of them in defense of...') fits without needing another verb.",
          fr: "L'apposition partitive « algunos » (certains d'entre eux) convient sans nécessiter de verbe.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [13]:",
        options: ["hicieran", "harían", "hagan"],
        correctIndex: 1,
        explanation: {
          ar: "بعد «En el futuro» في سرد الأحداث الماضية نستخدم صيغة المستقبل في الماضي «lo harían otras».",
          es: "Desde la perspectiva del pasado («Derribó un muro. En el futuro...»), se usa el condicional «harían».",
          en: "From the past narrative vantage point, 'En el futuro lo harían otras' uses conditional 'harían' (future-in-the-past).",
          fr: "Depuis le point de vue du passé, le futur dans le passé s'exprime par le conditionnel « harían ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [14]:",
        options: ["tuvo", "debió", "hubo"],
        correctIndex: 0,
        explanation: {
          ar: "صيغة الالتزام والاضطرار مع «que + مصدر» هي «tuvo que esperar» (اضطرت إلى الانتظار حتى عام 1990).",
          es: "La perífrasis de obligación con «que + infinitivo» es «tener que» («tuvo que esperar»).",
          en: "The obligation periphrasis with 'que + infinitive' requires 'tuvo' ('tuvo que esperar' = had to wait).",
          fr: "La périphrase d'obligation avec « que + infinitif » est « tuvo que esperar ».",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-11",
    level: "B2",
    category: "Experiencia literaria · Tarea 1",
    title: "Publicar la primera novela en inglés (Elena Moya)",
    estimatedMinutes: 14,
    text: `Soy de Tarragona y siempre sonrío cuando me preguntan si soy real y originalmente hispana. Os aseguro que soy española de pies a cabeza y nunca llegué a imaginar que pudiera publicar una novela en inglés. Pero la vida realmente da sorpresas. Llevo doce años en Londres; llegué aquí después de haber estudiado un Máster en Periodismo Económico, gracias a una beca, en Estados Unidos. Lo mío siempre ha sido el periodismo financiero. Al cabo de unos años, mientras recorría el Camino Inca hacia el Machu Picchu, me di cuenta de que si no ponía un poco de creatividad a mi vida acabaría convertida en un robot.

Me apunté a una diplomatura universitaria en Londres, “Escritura Creativa”. A pesar de todo el trabajo que conllevaba, era un respiro escaparme de los movimientos de la Bolsa para pensar en personajes, tramas, descripciones y diálogos. Tras acabar el curso, unos cuantos seguimos la tradición universitaria inglesa y formamos un grupito para seguir con nuestros proyectos.

Todos los meses, cinco personas nos reuníamos en una casa y comentábamos los capítulos que cada miembro del grupo había mandado por correo electrónico a los demás, una semana antes de la reunión. El beneficio de cuatro comentarios era máximo, como también el trabajo de preparar el propio capítulo, además de leer el de los demás. Pero la crítica era buena y, sobre todo, constructiva: no se podía decir “no me gusta” a secas. Si algo no funcionaba había que explicar por qué y, sobre todo, dar alternativas.

Este ejercicio nunca lo hubiera podido hacer en español, mi lengua materna, porque los del grupo eran ingleses. De hecho, creo que de no haber pertenecido al grupo nunca hubiera acabado la novela: primero, porque era muy novel y necesitaba ayuda y apoyo; y sobre todo porque al tener que trabajar siempre a tiempo completo seguramente no hubiera tenido la disciplina de escribir y reescribir tanto.

Lo mejor de las novelas, y de las profesiones creativas, es que no hay límites, los ponemos nosotros mismos, y cualquier aventura vale para agilizar la imaginación.

El esfuerzo y las horas ante el ordenador empezaron a dar sus frutos a partir del tercer año. Finalmente llegué a tener la sensación de control: una novela de 120.000 palabras alberga muchos detalles y es muy difícil mantenerlos todos en la cabeza a la vez, cuando uno tiene que currar para pagar la hipoteca. Pero poco a poco la cosa va cristalizando y los personajes empiezan a tener vida propia. Ese es el momento más dulce. Ese proceso interior, para mí, ha sido el más gratificante. Luego, ante mi sorpresa, conseguí que me publicaran la novela. Unos cuarenta agentes me rechazaron, pero justo la primera editorial que contacté me fichó.

(Elena Moya. “La guerra civil al otro lado del Canal”. Qué leer nº 152)`,
    glossary: [
      { word: "de pies a cabeza", meaning: { ar: "من الرأس إلى أخمص القدمين / تماماً", es: "completamente, por entero", en: "from head to toe / through and through", fr: "de la tête aux pieds" } },
      { word: "a secas", meaning: { ar: "بلا إضافة أو تبرير", es: "sin añadir explicaciones ni matices", en: "plainly / just like that", fr: "tout court / sans explication" } },
      { word: "novel", meaning: { ar: "مبتدئ / حديث العهد", es: "principiante o con poca experiencia", en: "novice / inexperienced", fr: "novice / débutant" } },
      { word: "currar", meaning: { ar: "يعمل بكدّ (عامية إسبانية)", es: "trabajar (registro coloquial en España)", en: "to work / grind (colloquial)", fr: "bosser (familier)" } },
    ],
    questions: [
      {
        question: "Para esta escritora, lo más sorprendente es…",
        options: [
          "haber publicado una novela en otra lengua.",
          "que le pregunten por su procedencia.",
          "llevar años viviendo en el extranjero.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "تؤكد الكاتبة في البداية أنها لم تتخيل أبداً نشر رواية باللغة الإنجليزية: «لكن الحياة تعطي مفاجآت حقاً».",
          es: "La autora afirma: «nunca llegué a imaginar que pudiera publicar una novela en inglés. Pero la vida realmente da sorpresas».",
          en: "She explicitly states she never imagined publishing a novel in English: 'life really brings surprises.'",
          fr: "L'autrice avoue n'avoir jamais imaginé publier un roman en anglais.",
        },
      },
      {
        question: "Elena Moya se matriculó en el curso…",
        options: [
          "porque no quería trabajar sin descanso.",
          "para poder pensar en cosas diferentes.",
          "ya que le habían concedido una ayuda.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "كان الدبلوم متنفساً للهروب من أخبار البورصة والتفكير في الشخصيات والحبكات والحوارات، وإدخال الإبداع إلى حياتها.",
          es: "Explica que «era un respiro escaparme de los movimientos de la Bolsa para pensar en personajes, tramas, descripciones y diálogos».",
          en: "The course gave her an escape from stock market journalism to think about characters, plots, and dialogues.",
          fr: "Ce cursus lui permettait d'échapper à la Bourse pour penser à des personnages et des intrigues.",
        },
      },
      {
        question: "Cada miembro del grupo que formaron tenía que…",
        options: [
          "escribir un relato cada semana.",
          "enviar el texto con antelación.",
          "presentar su texto en público.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "كان على كل عضو إرسال فصله بالبريد الإلكتروني إلى البقية قبل الاجتماع بأسبوع.",
          es: "El texto explica que cada miembro «había mandado por correo electrónico a los demás, una semana antes de la reunión».",
          en: "Each member emailed their chapter to the others one week before the monthly meeting.",
          fr: "Chaque membre devait envoyer son chapitre par courriel une semaine avant la réunion.",
        },
      },
      {
        question: "La mayor dificultad que representó para Elena Moya escribir una novela fue…",
        options: [
          "no tener paciencia para corregir.",
          "no saber suficiente gramática.",
          "no tener experiencia previa.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تشرح أنها لولا المجموعة لما أنهت الرواية «أولاً، لأنها كانت مبتدئة جداً (muy novel) وتحتاج إلى المساعدة والدعم».",
          es: "Indica claramente: «primero, porque era muy novel y necesitaba ayuda y apoyo».",
          en: "She notes first and foremost that she was 'a complete novice' ('muy novel') and needed help and support.",
          fr: "Elle précise d'abord qu'elle était « très novice » et avait besoin d'aide.",
        },
      },
      {
        question: "Según este texto, a la escritora…",
        options: [
          "le costó demasiado tiempo terminar la novela.",
          "le resulta difícil compaginar trabajo y creación.",
          "los problemas de casa le impedían concentrarse.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تؤكد صعوبة العمل بدوام كامل لدفع الرهن العقاري مع الحفاظ على انضباط الكتابة وتفاصيل الرواية في الرأس.",
          es: "Explica lo difícil que es mantener la disciplina y todos los detalles de la novela «cuando uno tiene que currar para pagar la hipoteca» a tiempo completo.",
          en: "She highlights how hard it is to keep discipline and 120,000 words in mind while working full-time to pay the mortgage.",
          fr: "Elle souligne la difficulté de concilier un emploi à plein temps avec l'écriture d'un long roman.",
        },
      },
      {
        question: "Sorprendentemente,",
        options: [
          "consiguió publicar al primer intento.",
          "ninguna editorial quiso publicar su novela.",
          "nadie quiso ser su representante.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "على الرغم من رفض نحو أربعين وكيلاً أدبياً، تعاقدت معها «أول دار نشر تواصلت معها».",
          es: "Aunque la rechazaron unos cuarenta agentes, «justo la primera editorial que contacté me fichó».",
          en: "Despite being rejected by ~40 agents, the very first publisher she contacted signed her.",
          fr: "Malgré le refus d'environ quarante agents, la toute première maison d'édition contactée l'a publiée.",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-12",
    level: "B2",
    category: "Ensayo social · Tarea 1",
    title: "Los niños, la televisión y el consumo",
    estimatedMinutes: 14,
    text: `Mientras la última estadística de hábitos de lectura en España revela que los muchachos urbanos comprendidos en la franja de edad entre 14 y 24 años son los que más leen en España (algo que hacen habitualmente siete de cada diez, en un país donde la mitad de la población confiesa no abrir jamás un libro), otros estudios advierten que nuestros niños ven como promedio dos horas de televisión los días laborables y tres los fines de semana, comienzan a sentarse ante el televisor a los dos años y medio y cuando cumplan los 15 habrán perdido doce mil horas de su vida, equivalentes a 17 meses, contemplando pasivamente la pequeña pantalla. Curiosamente, ni uno solo de nuestros encuestados ha contestado “ver la tele” a la pregunta “¿a qué te gusta jugar?” y, sin embargo, esta y no otra es la actividad “lúdica” a la que más tiempo dedican todos ellos, evidentemente porque –según diversos estudios– no tienen otra opción mejor.

La televisión se ha adoptado como una niñera económica y eficaz por parte de los padres, lo que entraña un peligro no solo porque sus contenidos actuales resultan extremadamente violentos, sexistas y perniciosos para la educación del menor, sino porque inmoviliza a los niños y los corrompe al hacerlos consumidores.

Una revista sobre hábitos de consumo analizó recientemente ciento tres horas de programación con contenidos para niños, de once canales de televisión, y su conclusión fue demoledora: en las parrillas se ha desarrollado una fórmula de programación infantil basada en contenidos en los que se insertan productos de escasa calidad y nula continuidad argumental, con valores poco adecuados a la infancia y cuya inclusión se debe mucho más a una intención puramente comercial que a una lógica artística, educativa y de entretenimiento. En algunos casos, todo el producto televisivo se basa en la comercialización de un determinado juguete (por el procedimiento engañoso de dramatizar en dibujos animados la actuación de muñecos que, en realidad, son estáticos) y de la promoción de otros de la misma marca, que se emite en los intervalos publicitarios.

Los niños son grandes consumidores, fácilmente manipulables mediante la publicidad adecuada, y el mercado destinado a ese colectivo mueve millones de euros, especialmente en la época navideña, cuando el bombardeo es constante. Además, tanto en la población infantil como en la adulta, el ocio se ha convertido en pocos años en sinónimo de gasto. Ya no se trata, como en otros tiempos, de un tiempo libre sin costes, sino de todo lo contrario: de una actividad que implica gastar, consumir bienes y servicios costosos y desembolsar, en los pocos momentos que nos quedan entre obligación y obligación, todo el dinero disponible.

(Isabel San Sebastián, Javier San Sebastián [2004]. ¿A qué juegan nuestros niños?)`,
    glossary: [
      { word: "pernicioso", meaning: { ar: "ضارّ ومؤذٍ للغاية", es: "gravemente dañino o perjudicial", en: "harmful / pernicious", fr: "pernicieux / nuisible" } },
      { word: "demoledor", meaning: { ar: "قاسٍ وساحق (نقد أو استنتاج)", es: "muy duro, contundente y crítico", en: "devastating / damning", fr: "accablant / dévastateur" } },
      { word: "parrilla (de TV)", meaning: { ar: "جدول البرامج التلفزيونية", es: "programación organizada de una cadena de televisión", en: "TV schedule / programming lineup", fr: "grille des programmes" } },
      { word: "desembolsar", meaning: { ar: "يدفع أو ينفق المال", es: "entregar o gastar una cantidad de dinero", en: "to shell out / spend", fr: "débourser" } },
    ],
    questions: [
      {
        question: "En el texto se afirma que…",
        options: [
          "uno de cada dos jóvenes españoles no leen.",
          "el 50% de los españoles no lee nunca.",
          "el 70% de los jóvenes españoles no lee.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يذكر النص أن إسبانيا بلد «يعترف نصف سكانه (50%) بعدم فتح كتاب قط»، بينما يقرأ 7 من كل 10 شبان.",
          es: "Se afirma que España es «un país donde la mitad de la población confiesa no abrir jamás un libro».",
          en: "The text notes that 'half of the population [50%] admits to never opening a book.'",
          fr: "Le texte indique que « la moitié de la population avoue ne jamais ouvrir un livre ».",
        },
      },
      {
        question: "Según las respuestas de los encuestados, los niños españoles…",
        options: [
          "ven la televisión dos horas y media los martes.",
          "ven más televisión hasta los 15 años que después.",
          "no creen que ver la televisión sea un juego.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "لم يجب أي طفل بـ«مشاهدة التلفاز» عندما سُئلوا «بماذا تحب أن تلعب؟».",
          es: "«Ni uno solo de nuestros encuestados ha contestado “ver la tele” a la pregunta “¿a qué te gusta jugar?”».",
          en: "Not a single surveyed child answered 'watching TV' when asked what they like to play.",
          fr: "Aucun enfant interrogé n'a répondu « regarder la télé » à la question sur ses jeux préférés.",
        },
      },
      {
        question: "En opinión de los autores…",
        options: [
          "los padres utilizan la televisión para que entretenga a sus hijos.",
          "los programas televisivos incluyen mucha información sobre sexo.",
          "lo mejor que pueden hacer los niños es jugar viendo la televisión.",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يرى المؤلفان أن الآباء يتبنّون التلفاز بوصفه «مربية أطفال اقتصادية وفعّالة».",
          es: "Los autores sostienen que «la televisión se ha adoptado como una niñera económica y eficaz por parte de los padres».",
          en: "The authors state parents have adopted TV as an inexpensive, effective babysitter.",
          fr: "Les auteurs estiment que les parents utilisent la télévision comme une baby-sitter économique.",
        },
      },
      {
        question: "Las conclusiones del estudio sobre la programación infantil…",
        options: [
          "indican que hay muchas horas para niños en todos los canales.",
          "son un poco pesimistas porque destacan los valores educativos.",
          "señalan que no se corresponde con la edad de los destinatarios.",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تشير الدراسة إلى وجود «قيم غير مناسبة للطفولة» (con valores poco adecuados a la infancia).",
          es: "La conclusión señala contenidos «con valores poco adecuados a la infancia» y de intención puramente comercial.",
          en: "The study concludes the programming contains 'values ill-suited for childhood.'",
          fr: "L'étude conclut que les programmes véhiculent des « valeurs peu adaptées à l'enfance ».",
        },
      },
      {
        question: "Según el texto…",
        options: [
          "los muñecos que más gustan a los niños son los que pueden moverse.",
          "los dibujos animados son una técnica publicitaria para vender juguetes.",
          "los vendedores hacen publicidad de muñecos que no se han fabricado.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في بعض الحالات يقوم العمل التلفزيوني كاملاً على تسويق لعبة عبر تمثيل دمى ثابتة في رسوم متحركة كأسلوب تسويقي مضلّل.",
          es: "El producto televisivo se basa en comercializar un juguete dramatizando en dibujos animados muñecos estáticos.",
          en: "Some shows exist purely to market a toy by animating static dolls to promote sales.",
          fr: "Certains dessins animés servent avant tout de procédé publicitaire pour vendre des jouets.",
        },
      },
      {
        question: "En el texto se afirma que…",
        options: [
          "la publicidad de juguetes es muy agresiva todo el año.",
          "los anuncios suelen influir en la voluntad de los niños.",
          "el tiempo libre se ha asociado desde antiguo al gasto.",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يؤكد النص أن «الأطفال مستهلكون كبار يسهل التلاعب بهم من خلال الإعلانات المناسبة».",
          es: "Se afirma textualmente que «los niños son grandes consumidores, fácilmente manipulables mediante la publicidad adecuada».",
          en: "The text says children are major consumers who are 'easily manipulated by targeted advertising.'",
          fr: "Le texte affirme que les enfants sont facilement manipulables par la publicité.",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-13",
    level: "B2",
    category: "Testimonios · Tarea 2",
    title: "Vivir y trabajar en España: Tony, Ana, Munira y Zaryn",
    estimatedMinutes: 16,
    text: `A. TONY
Soy un afroamericano de Nueva York que vive en Madrid. Licenciado en informática, MBA y posgrado en marketing. Llegué hace 10 años a España como director de marketing de producto para una de las más importantes compañías de equipos de telecomunicaciones de Estados Unidos. Encontré que los españoles estaban orgullosos de su cultura y mostraban una actitud abierta y gran deseo de introducir a los extranjeros en su forma de vida. Me enamoré del estilo de vida, de la exquisita comida y de los vinos, de la vibrante vida nocturna, la arquitectura, los paisajes, el arte,… Poco después conocí a mi mujer, Victoria, y estamos esperando el nacimiento de nuestro primer hijo, que será fruto de ambas culturas. Armado con experiencia y contactos –particularmente en cine, moda y música– he lanzado una empresa especializada en marketing experiencial y multicultural que tiende puentes entre la comunidad audiovisual española y afroamericana.

B. ANA
Muchos me preguntan: “¿Por qué dejaste Nueva York por Madrid?”. Suelo contestar que el viento me llevó y las circunstancias me mantienen. Vine por primera vez de turista a los 19 años, con mi hermano, en un viaje relámpago por todo el país. Me enamoré de la cultura española y me dije: “Tengo que vivir aquí”. En 1995, después de licenciarme en la Universidad, vendí la mayoría de mis pertenencias y compré un billete a Madrid. Supe que esta sería mi ciudad. En España perseguí mis sueños profesionales y personales. Aquí logré aplicar disciplina y estilo en mi trabajo. Me motivaba construir un puente fotográfico entre las dos culturas. Es muy fácil tener Madrid como base. Puedo trabajar y en nada de tiempo escaparme al campo, la playa, a otro continente… Tras varios años, he encontrado una tierra diversa, con complicaciones y diferencias, pero sobre todo una calidad de vida espectacular y divertida. Es la mejor manera de sentirse español, con la ambición y educación americanas que me dan equilibrio.

C. MUNIRA
Llegué a Granada una noche de diciembre de 1977, cuando el viejo coche en el que viajaba dijo basta. Ya era hora de ir pensando en regresar, aunque desde el primer día en que puse los pies en Europa hice una petición al destino para que sucediera algo en este viaje y no tener que volver… Ese algo lo encontré en Las Alpujarras. Allí me enamoré y finalmente me establecí. Han pasado 35 años. Ahora vivo en Granada y tengo cuatro maravillosos hijos. Dirijo un taller de cuero donde fabricamos todo tipo de artículos de marroquinería. Mi especialidad es el cuero repujado. Aprendí del último maestro repujador de Granada, Diego Campos Mariscal, de cuya colaboración y compañía sigo disfrutando. Después de tantos años, siento que Granada es mi hogar. Me encanta la vida aquí, los españoles, el clima y el destino que me hizo quedarme.

D. ZARYN
Nací en Santa Bárbara (California) y, con 13 años, pasé una temporada en España con motivo de un intercambio de estudios. Me volví a California para matricularme en la Universidad de California y en el Colegio Occidental, especializándome en relaciones internacionales y literatura española. Casi de inmediato participé en el lanzamiento de una pequeña empresa de innovación en la Red allí en Estados Unidos. Un año después, en octubre de 2006, decidí volver a España y en compañía de tres amigos, arrancamos Tuenti, el sitio web más importante en España (cerca de 11 millones de usuarios). Hoy es una pequeña gran familia que creamos de la nada. España me entusiasma por su cultura y su pluralidad, por su alegría y su enorme hospitalidad. En estos años he visto crecer y mejorar a España hasta convertirse en un país desarrollado y puntero en Europa; es el mejor lugar donde he vivido, por cuatro motivos: la gente, el clima, el idioma y el coste de la vida.

(Á. Corcuera y J. Ruiz Mantilla. Cómo nos ve... El País Semanal)`,
    glossary: [
      { word: "viaje relámpago", meaning: { ar: "رحلة خاطفة وسريعة جداً", es: "viaje muy breve y rápido", en: "whirlwind / lightning trip", fr: "voyage éclair" } },
      { word: "decir basta", meaning: { ar: "يتعطّل أو يتوقّف عن العمل (السيارة)", es: "averiarse o dejar de funcionar", en: "to break down / give out", fr: "lâcher / tomber en panne" } },
      { word: "marroquinería", meaning: { ar: "صناعة الجلود والمصنوعات الجلدية", es: "artesanía y fabricación de artículos de cuero", en: "leathercraft", fr: "maroquinerie" } },
      { word: "puntero", meaning: { ar: "رائد ومتقدّم", es: "muy avanzado o destacado en su campo", en: "cutting-edge / leading", fr: "de pointe / en tête" } },
    ],
    questions: [
      {
        question: "¿Quién dice que lo dejó casi todo en su país?",
        options: ["A. Tony", "B. Ana", "C. Munira", "D. Zaryn"],
        correctIndex: 1,
        explanation: {
          ar: "تقول آنا (B): «بعتُ معظم ممتلكاتي واشتريتُ تذكرة إلى مدريد».",
          es: "Ana (B) cuenta que tras licenciarse «vendí la mayoría de mis pertenencias y compré un billete a Madrid».",
          en: "Ana (B) says she 'sold most of my belongings and bought a ticket to Madrid.'",
          fr: "Ana (B) raconte avoir « vendu la plupart de ses affaires » pour partir à Madrid.",
        },
      },
      {
        question: "¿Quién dice que viajó por primera vez a España cuando era adolescente?",
        options: ["A. Tony", "B. Ana", "C. Munira", "D. Zaryn"],
        correctIndex: 3,
        explanation: {
          ar: "زار زارين (D) إسبانيا أول مرة في سن الثالثة عشرة ضمن برنامج تبادل دراسي.",
          es: "Zaryn (D) explica: «con 13 años, pasé una temporada en España con motivo de un intercambio de estudios».",
          en: "Zaryn (D) first spent time in Spain at age 13 on a student exchange.",
          fr: "Zaryn (D) est venu en Espagne à 13 ans lors d'un échange scolaire.",
        },
      },
      {
        question: "¿Quién dice que conoció España gracias a su trabajo?",
        options: ["A. Tony", "B. Ana", "C. Munira", "D. Zaryn"],
        correctIndex: 0,
        explanation: {
          ar: "وصل توني (A) إلى إسبانيا مديراً لتسويق المنتجات لإحدى كبرى شركات الاتصالات الأمريكية.",
          es: "Tony (A) llegó hace diez años «como director de marketing de producto» para una compañía estadounidense.",
          en: "Tony (A) came to Spain as a product marketing director for a major US telecom company.",
          fr: "Tony (A) est arrivé en Espagne pour son poste de directeur marketing.",
        },
      },
      {
        question: "¿Quién dice que ha sido testigo de la transformación de España?",
        options: ["A. Tony", "B. Ana", "C. Munira", "D. Zaryn"],
        correctIndex: 3,
        explanation: {
          ar: "يذكر زارين (D) أنه «شهد خلال هذه السنوات نمو إسبانيا وتحسّنها حتى أصبحت بلداً متقدماً ورائداً في أوروبا».",
          es: "Zaryn (D) afirma: «En estos años he visto crecer y mejorar a España hasta convertirse en un país desarrollado y puntero».",
          en: "Zaryn (D) says he has watched Spain grow and improve into a leading developed country in Europe.",
          fr: "Zaryn (D) dit avoir vu l'Espagne grandir et se moderniser.",
        },
      },
      {
        question: "¿Quién dice que una avería le permitió descubrir dónde quería quedarse?",
        options: ["A. Tony", "B. Ana", "C. Munira", "D. Zaryn"],
        correctIndex: 2,
        explanation: {
          ar: "وصلت منيرة (C) إلى غرناطة عندما «توقّفت سيارتها القديمة عن العمل» (dijo basta)، وهناك وقعت في الحب واستقرت.",
          es: "Munira (C) llegó a Granada «cuando el viejo coche en el que viajaba dijo basta» y acabó quedándose en Las Alpujarras.",
          en: "Munira (C) ended up staying in Granada after her old car broke down ('dijo basta').",
          fr: "Munira (C) est restée à Grenade après la panne de sa vieille voiture.",
        },
      },
      {
        question: "¿Quién dice que hizo un primer viaje muy corto?",
        options: ["A. Tony", "B. Ana", "C. Munira", "D. Zaryn"],
        correctIndex: 1,
        explanation: {
          ar: "تصف آنا (B) زيارتها الأولى مع شقيقها بأنها «رحلة خاطفة» (un viaje relámpago).",
          es: "Ana (B) vino por primera vez de turista «en un viaje relámpago por todo el país».",
          en: "Ana (B) describes her first tourist visit as a 'whirlwind trip' ('viaje relámpago').",
          fr: "Ana (B) évoque son premier séjour comme un « voyage éclair ».",
        },
      },
      {
        question: "¿Quién ha tenido descendencia en España?",
        options: ["A. Tony", "B. Ana", "C. Munira", "D. Zaryn"],
        correctIndex: 2,
        explanation: {
          ar: "تقول منيرة (C) إنها تعيش في غرناطة ولديها أربعة أبناء رائعين (بينما توني ما زال ينتظر مولوده الأول).",
          es: "Munira (C) afirma: «Ahora vivo en Granada y tengo cuatro maravillosos hijos» (Tony aún espera el nacimiento del primero).",
          en: "Munira (C) has four children in Granada (whereas Tony is still expecting his first).",
          fr: "Munira (C) a quatre enfants à Grenade (Tony attend encore son premier).",
        },
      },
      {
        question: "¿Quién dice que creó una empresa en Estados Unidos?",
        options: ["A. Tony", "B. Ana", "C. Munira", "D. Zaryn"],
        correctIndex: 3,
        explanation: {
          ar: "شارك زارين (D) فور تخرّجه في إطلاق شركة ابتكار صغيرة على الإنترنت في الولايات المتحدة.",
          es: "Zaryn (D) relata que participó «en el lanzamiento de una pequeña empresa de innovación en la Red allí en Estados Unidos».",
          en: "Zaryn (D) helped launch a small web innovation company in the United States.",
          fr: "Zaryn (D) a lancé une petite entreprise sur Internet aux États-Unis.",
        },
      },
      {
        question: "¿Quién pudo crear una nueva empresa gracias a sus trabajos anteriores?",
        options: ["A. Tony", "B. Ana", "C. Munira", "D. Zaryn"],
        correctIndex: 0,
        explanation: {
          ar: "يوضح توني (A) أنه بفضل «الخبرة والعلاقات» أسّس شركة متخصصة في التسويق التجريبي.",
          es: "Tony (A) dice: «Armado con experiencia y contactos... he lanzado una empresa especializada en marketing experiencial».",
          en: "Tony (A) explains that 'armed with experience and contacts' he launched his own marketing company.",
          fr: "Tony (A) explique qu'armé de son expérience et de ses contacts, il a fondé son entreprise.",
        },
      },
      {
        question: "¿A quién le parece que está cerca de cualquier lugar?",
        options: ["A. Tony", "B. Ana", "C. Munira", "D. Zaryn"],
        correctIndex: 1,
        explanation: {
          ar: "تؤكد آنا (B) أن مدريد قاعدة سهلة تتيح لها الهروب «في لمح البصر» إلى الريف أو الشاطئ أو قارة أخرى.",
          es: "Ana (B) destaca de Madrid: «Puedo trabajar y en nada de tiempo escaparme al campo, la playa, a otro continente…».",
          en: "Ana (B) loves using Madrid as a base because she can reach the countryside, beach, or another continent in no time.",
          fr: "Ana (B) apprécie Madrid car elle peut rejoindre la campagne, la plage ou un autre continent en un rien de temps.",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-14",
    level: "B2",
    category: "Texto incompleto · Tarea 3",
    title: "A la caza del cupón (Compra colectiva)",
    estimatedMinutes: 15,
    text: `Laura Gómez se despierta a las siete y media de la mañana. Con el primer café repasa las ofertas del día. [1] ____________________: dos noches en Gredos por 44 euros. Menú japonés para dos personas por 39 euros. Blanqueamiento dental con el 83% de descuento”. Luego se ducha y se arregla para ir a trabajar. Es consultora. Durante la jornada le llegará alguna que otra promoción más. Pero no le molesta ese tráfico en su bandeja de entrada. “Soy receptiva”. Si le gusta algo, aprovecha la hora de comer o la tarde para comprarlo. “Si no reaccionas con rapidez, te pierdes la oferta. A mí una vez se me escaparon unas entradas de cine… No me ha vuelto a pasar”, presume. [2] ____________________: viajes, cenas, tratamientos faciales, sesiones de fotodepilación, una limpieza bucal… Ella se declara incondicional de la compra colectiva, una tendencia de consumo cuya corta vida no puede explicarse sin hacer mención obligada de términos como fenómeno o furor.

“Es un fenómeno que aún no está en su madurez. Surgen nuevos sitios mes a mes porque hay un interés brutal”, asegura David Sánchez, director de Media Analitics. [3] ____________________: diariamente envían a sus suscriptores tentadoras ofertas, con descuentos de más del 70%. Para que el cupón sea válido, tienen que comprarlo un determinado número de usuarios, y la oferta caduca a las 24 horas o incluso antes; a mayor número de compradores, mejor precio.

[4] ____________________: protagonizan las escasas historias positivas en secciones económicas de los diarios. “Han crecido al abrigo de la crisis porque ahora los descuentos vienen muy bien. Muchos usuarios hacen en ellas compras inteligentes, o al menos así las perciben. Además, también se pueden ver como un entretenimiento”, explica Julián Villanueva, profesor de marketing.

[5] ____________________: nos hemos entregado a los cupones de productos y servicios más o menos prescindibles (pantalón deportivo adelgazante, escapada al valle del Jerte…) nosotros, que siempre hemos desdeñado los vales descuento para artículos de primera necesidad. Hace diez años, quizá por nuestra mentalidad, los rechazábamos porque parecían de pobres, pero eso está cambiando.

Los adultos mayores de 35 años –hombres y mujeres, prácticamente a partes iguales– son quienes más frecuentan este tipo de portales. [6] ____________________: hay buscadores de gangas, pero muchos otros que no lo son, pero no son idiotas y prefieren comprar a mejor precio, porque ahora todos tratamos de consumir de forma más prudente.

(Virginia Collado. “A la caza del cupón”. El País Semanal)`,
    glossary: [
      { word: "bandeja de entrada", meaning: { ar: "صندوق البريد الوارد", es: "carpeta donde llegan los correos electrónicos nuevos", en: "inbox", fr: "boîte de réception" } },
      { word: "prescindible", meaning: { ar: "غير ضروري / يمكن الاستغناء عنه", es: "algo de lo que se puede pasar sin problema", en: "dispensable / non-essential", fr: "superflu / non indispensable" } },
      { word: "desdeñar", meaning: { ar: "يزدري أو يتجاهل باستعلاء", es: "despreciar o rechazar algo por considerarlo inferior", en: "to disdain / look down on", fr: "dédaigner / mépriser" } },
      { word: "ganga", meaning: { ar: "صفقة رخيصة جداً", es: "producto o servicio comprado a precio muy bajo", en: "bargain", fr: "bonne affaire / aubaine" } },
    ],
    questions: [
      {
        question: "Elige el fragmento adecuado para el hueco [1]:",
        options: [
          "Recibe, como mínimo, siete correos electrónicos de sus portales de cupones predilectos",
          "Entre sus adquisiciones",
          "Todos estos competidores comparten la misma forma de actuar",
          "La ecuación no es nueva",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يوضح كيف تراجع العروض مع قهوة الصباح («تستقبل على الأقل سبع رسائل من مواقع القسائم»)، وهو ما يتبعه سرد أمثلة تلك العروض بعد النقطتين.",
          es: "Explica cómo repasa las ofertas al desayunar («Recibe, como mínimo, siete correos electrónicos...») y precede la enumeración tras los dos puntos.",
          en: "It explains how she receives at least seven emails from coupon sites, introducing the colon list of deals.",
          fr: "Il explique qu'elle reçoit au moins sept courriels, introduisant la liste d'offres après les deux-points.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [2]:",
        options: [
          "Es un verdadero profesional",
          "Entre sus adquisiciones",
          "Con todo, su perfil no está demasiado definido",
          "No obstante, este furor por los cupones en España encierra una paradoja",
        ],
        correctIndex: 1,
        explanation: {
          ar: "«من بين مشترياتها» يمهّد مباشرة للقائمة بعد النقطتين: السفر والعشاء وعلاجات الوجه وتنظيف الأسنان.",
          es: "«Entre sus adquisiciones:» introduce perfectamente la lista de compras que ha hecho Laura (viajes, cenas, tratamientos...).",
          en: "'Entre sus adquisiciones:' ('Among her purchases:') directly introduces the list after the colon.",
          fr: "« Entre sus adquisiciones : » introduit directement l'énumération des achats de Laura.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [3]:",
        options: [
          "Todos estos competidores comparten la misma forma de actuar",
          "En estos momentos de dificultades económicas, estas compañías ponen la nota discordante",
          "La ecuación no es nueva",
          "Recibe, como mínimo, siete correos electrónicos de sus portales de cupones predilectos",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يشير إلى المواقع الجديدة التي تظهر شهرياً («كل هذه المواقع المتنافسة تتبع أسلوب العمل نفسه»)، ثم يشرح آليتها بعد النقطتين.",
          es: "«Todos estos competidores...» retoma «Surgen nuevos sitios mes a mes» y explica su funcionamiento tras los dos puntos.",
          en: "'Todos estos competidores...' picks up the new sites emerging every month and explains their business model.",
          fr: "« Todos estos competidores... » renvoie aux nouveaux sites qui apparaissent et décrit leur fonctionnement.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [4]:",
        options: [
          "En estos momentos de dificultades económicas, estas compañías ponen la nota discordante",
          "No obstante, este furor por los cupones en España encierra una paradoja",
          "Con todo, su perfil no está demasiado definido",
          "Es un verdadero profesional",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يوضح أن هذه الشركات تمثل الاستثناء الإيجابي في زمن الصعوبات الاقتصادية، وهو ما تشرحه الجملة التالية عن أخبار الاقتصاد.",
          es: "«ponen la nota discordante» explica por qué «protagonizan las escasas historias positivas en secciones económicas».",
          en: "Noting they strike a contrasting note during hard times explains why they are rare positive business stories.",
          fr: "Cette note contrastée dans un contexte difficile explique les rares nouvelles économiques positives.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [5]:",
        options: [
          "No obstante, este furor por los cupones en España encierra una paradoja",
          "Entre sus adquisiciones",
          "La ecuación no es nueva",
          "Todos estos competidores comparten la misma forma de actuar",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يقدّم «مفارقة» الإقبال على قسائم الكماليات بينما كان الناس يرفضون سابقاً قسائم الضروريات.",
          es: "La «paradoja» consiste en abrazar cupones de ocio prescindible cuando antes se desdeñaban los vales de primera necesidad.",
          en: "The 'paradox' introduces the irony of loving coupons for luxuries after rejecting discounts on essentials.",
          fr: "Le « paradoxe » introduit le contraste entre l'attrait pour les loisirs en promo et l'ancien mépris des bons de réduction.",
        },
      },
      {
        question: "Elige el fragmento adecuado para el hueco [6]:",
        options: [
          "Con todo, su perfil no está demasiado definido",
          "Es un verdadero profesional",
          "En estos momentos de dificultades económicas, estas compañías ponen la nota discordante",
          "La ecuación no es nueva",
        ],
        correctIndex: 0,
        explanation: {
          ar: "يعود الضمير «su perfil» على البالغين فوق 35 عاماً في الجملة السابقة، ممهّداً لتنوّع أنواعهم بعد النقطتين.",
          es: "«su perfil» hace referencia a los adultos mayores de 35 años de la frase anterior y explica su variedad tras los dos puntos.",
          en: "'su perfil' ('their profile') refers to adults over 35 and introduces the variety of buyers that follows.",
          fr: "« su perfil » renvoie aux adultes de plus de 35 ans et annonce la diversité décrite ensuite.",
        },
      },
    ],
  },
  {
    id: "read-b2-dele-15",
    level: "B2",
    category: "Gramática en contexto · Tarea 4",
    title: "Balnearios en Extremadura (Historia y modernización)",
    estimatedMinutes: 16,
    text: `Las ayudas para la modernización, adaptación y construcción de balnearios en Extremadura se [1] ___ desde principios de los años 90 del pasado siglo para que los propietarios de establecimientos de baños termales [2] ___ las infraestructuras de sus establecimientos. Las convocatorias de estas ayudas son de carácter anual, y han llegado a superar los 600.000 euros anuales, [3] ___ en los últimos años el volumen de inversión ha descendido, puesto que las instalaciones de los balnearios extremeños se encuentran finalizadas y en buen estado, de modo que la necesidad de dinero para su mejora y modernización es inferior a la de años anteriores.

Además, desde 2007 se viene [4] ___ gran importancia a las inversiones destinadas a mejorar la calidad, accesibilidad y competitividad de los establecimientos. Así, gracias a las inversiones realizadas [5] ___ fondos europeos y al esfuerzo de las empresas vinculadas a estos balnearios se ha asistido a la renovación total de algunos de ellos.

Baños de Montemayor posee uno de los centros termales más modernos y atractivos de Europa, pero las referencias más antiguas que se [6] ___ sobre los beneficios de las aguas termales de esta zona datan del siglo II antes de Cristo; las primitivas termas fueron utilizadas por romanos e hispanos, como queda [7] ___ por las piezas que se conservan en el Museo del Balneario.

El balneario de Alange se encuentra en la localidad del mismo nombre, a solo 18 kilómetros de Mérida. Las primeras noticias sobre este balneario nos llevan también a la época romana, cuando las virtudes curativas de sus aguas [8] ___ ya famosas en toda la Península. La estructura de las termas responde a la tipología propia de los antiguos establecimientos termales de la antigua Roma.

Los baños de San Gregorio [9] ___ junto a la localidad cacereña de Brozas, y reciben su nombre de la cercana ermita de San Gregorio. [10] ___ de que las instalaciones actuales nada tienen que ver con las primitivas, no hay razones para pensar que su origen se [11] ___ en la época romana. Desde el año 2000 el establecimiento ha sufrido una transformación total: [12] ___ de la construcción de instalaciones modernas con habitaciones, restaurante y cafetería, el balneario se ha ampliado y equipado con las más modernas técnicas, se han acondicionado terrazas dedicadas a solarium y zonas de descanso para los bañistas y se han recuperado los jardines del entorno, de modo que los visitantes [13] ___ disfrutar de un paisaje típico, con grandes extensiones de encinares habitadas [14] ___ aves de todo tipo.

(Francisco Sánchez Lomba y Alicia Robado Quirós [2010]. Cultura y Turismo. Extremadura)`,
    glossary: [
      { word: "balneario", meaning: { ar: "منتجع مياه معدنية وعلاجية", es: "establecimiento con aguas termales medicinales", en: "thermal spa / bathhouse", fr: "station thermale" } },
      { word: "convocatoria", meaning: { ar: "إعلان فتح باب التقديم (للمنح)", es: "llamamiento oficial para solicitar ayudas o plazas", en: "call for applications / grant cycle", fr: "appel à candidatures" } },
      { word: "termas", meaning: { ar: "حمّامات رومانية ساخنة", es: "baños públicos de aguas calientes de época romana", en: "Roman thermal baths", fr: "thermes" } },
      { word: "encinar", meaning: { ar: "غابة أشجار البلوط الدائم الخضرة", es: "terreno poblado de encinas", en: "holm oak grove", fr: "bois de chênes verts" } },
    ],
    questions: [
      {
        question: "Elige la opción correcta para el hueco [1]:",
        options: ["concedió", "concediera", "han concedido"],
        correctIndex: 2,
        explanation: {
          ar: "الفاعل جمع («Las ayudas») والفعل مستمر من التسعينيات حتى الحاضر («desde principios de los años 90»)، لذا نستخدم «han concedido».",
          es: "Con el sujeto plural «las ayudas» y «desde principios de los años 90» vigente hasta hoy, corresponde «han concedido».",
          en: "Plural subject 'las ayudas' and duration up to the present ('desde...') require 'han concedido'.",
          fr: "Le sujet pluriel « las ayudas » et la durée jusqu'au présent appellent « han concedido ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [2]:",
        options: ["renueven", "renovaran", "hayan renovado"],
        correctIndex: 0,
        explanation: {
          ar: "بعد أداة الغاية «para que» في سياق الحاضر التام المستمر نستخدم المضارع المنصوب (subjuntivo presente): «renueven».",
          es: "Tras «para que» en un marco temporal presente-perfecto se emplea el presente de subjuntivo: «renueven».",
          en: "After purpose clause 'para que' in a present/perfect context, use present subjunctive 'renueven'.",
          fr: "Après « para que » dans un contexte présent/passé composé, on emploie le subjonctif présent « renueven ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [3]:",
        options: ["aún", "aunque", "porque"],
        correctIndex: 1,
        explanation: {
          ar: "الجملة تورد استدراكاً ومقابلةً بين ارتفاع المنح سابقاً وانخفاض حجم الاستثمار مؤخراً، لذا نستخدم «aunque».",
          es: "Se contrasta el máximo de 600.000 euros con el descenso reciente mediante la conjunción concesiva «aunque».",
          en: "The sentence contrasts the high grants with the recent decline using concessive 'aunque' ('although').",
          fr: "La phrase oppose le plafond des aides à leur baisse récente avec la concessive « aunque ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [4]:",
        options: ["dando", "dado", "dada"],
        correctIndex: 0,
        explanation: {
          ar: "الصيغة الاستمرارية «venir + اسم الفاعل (gerundio)» تعبّر عن استمرار الفعل منذ 2007: «se viene dando».",
          es: "La perífrasis durativa «venir + gerundio» («se viene dando») expresa una acción continuada desde 2007.",
          en: "The progressive periphrasis 'venir + gerund' ('se viene dando') expresses ongoing action since 2007.",
          fr: "La périphrase « venir + gérondif » (« se viene dando ») exprime une action continue depuis 2007.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [5]:",
        options: ["de", "por", "con"],
        correctIndex: 2,
        explanation: {
          ar: "الاستثمارات المنجزة «بواسطة / بـ» أموال أوروبية تأخذ حرف الجر «con» («realizadas con fondos europeos»).",
          es: "El medio o recurso con el que se realizan las inversiones se introduce con «con»: «realizadas con fondos europeos».",
          en: "Funding means takes 'con' ('realizadas con fondos europeos' = carried out with European funds).",
          fr: "Le moyen financier s'introduit avec « con » (« réalisées avec des fonds européens »).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [6]:",
        options: ["tiene", "tenga", "tienen"],
        correctIndex: 2,
        explanation: {
          ar: "يعود الفعل في صيغة المبني للمجهول الانعكاسي على الاسم الجمع «las referencias»، لذا يتفق معه جمعاً: «se tienen».",
          es: "En pasiva refleja con sujeto plural («las referencias más antiguas que se tienen»), el verbo concuerda en plural: «tienen».",
          en: "Passive-reflexive agrees with plural subject 'las referencias', requiring plural 'tienen'.",
          fr: "La tournure passive pronominale s'accorde avec le sujet pluriel « las referencias » : « tienen ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [7]:",
        options: ["demostrado", "demostrando", "demostrar"],
        correctIndex: 0,
        explanation: {
          ar: "الفعل «quedar» يليه اسم المفعول للدلالة على النتيجة الثابتة: «como queda demostrado».",
          es: "La construcción «quedar + participio» («como queda demostrado») indica un hecho comprobado.",
          en: "'Quedar + past participle' ('como queda demostrado') expresses an established result.",
          fr: "« Quedar + participe passé » (« como queda demostrado ») indique un fait établi.",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [8]:",
        options: ["estaban", "eran", "estuvieron"],
        correctIndex: 1,
        explanation: {
          ar: "صفة دائمة ومعروفة في الماضي («كانت شهيرة») تأخذ فعل «ser» في الماضي الناقص: «eran ya famosas».",
          es: "Una cualidad característica sostenida en el pasado requiere el imperfecto de «ser»: «eran ya famosas».",
          en: "An ongoing characteristic quality in the past uses imperfect 'ser': 'eran ya famosas'.",
          fr: "Une caractéristique durable dans le passé appelle l'imparfait de « ser » : « eran ya famosas ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [9]:",
        options: ["están situados", "sitúan", "son situados"],
        correctIndex: 0,
        explanation: {
          ar: "لتحديد الموقع الجغرافي الثابت نستخدم «estar + situado»: «están situados junto a...».",
          es: "La localización espacial se expresa con «estar + participio»: «están situados junto a la localidad».",
          en: "Physical location in Spanish uses 'estar + situado' ('están situados').",
          fr: "La localisation géographique s'exprime avec « estar + situado » (« están situados »).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [10]:",
        options: ["Pese", "A pesar", "Aunque"],
        correctIndex: 1,
        explanation: {
          ar: "لوجود حرف الجر «de que» بعد الفراغ مباشرة، التركيب الصحيح هو «A pesar de que» (بينما «Pese» تأخذ «a que» و«Aunque» بدون حرف جر).",
          es: "Al ir seguido de «de que», la locución concesiva correcta es «A pesar» («Pese» exige «a» y «aunque» no lleva preposición).",
          en: "Because 'de que' follows immediately, the correct concessive phrase is 'A pesar' ('A pesar de que').",
          fr: "Comme « de que » suit immédiatement, la locution correcte est « A pesar » (« A pesar de que »).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [11]:",
        options: ["encuentre", "encontraría", "encontraba"],
        correctIndex: 0,
        explanation: {
          ar: "نفي التفكير أو الاعتقاد («no hay razones para pensar que...») يستدعي صيغة التمني/الشك (subjuntivo): «se encuentre».",
          es: "El verbo de opinión negado («no hay razones para pensar que») rige subjuntivo: «se encuentre».",
          en: "Negated opinion ('no hay razones para pensar que') triggers the subjunctive: 'se encuentre'.",
          fr: "L'expression d'opinion niée (« no hay razones para pensar que ») entraîne le subjonctif : « se encuentre ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [12]:",
        options: ["también", "junto", "además"],
        correctIndex: 2,
        explanation: {
          ar: "بوجود «de» بعد الفراغ، التركيب الصحيح للإضافة هو «además de» (فضلاً عن بناء مرافق حديثة).",
          es: "Seguido de «de», el conector aditivo correcto es «además» («además de la construcción...»).",
          en: "Followed by 'de', the additive connector is 'además' ('además de' = in addition to).",
          fr: "Suivi de « de », le connecteur d'addition correct est « además » (« además de »).",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [13]:",
        options: ["podrían", "puedan", "pudieron"],
        correctIndex: 1,
        explanation: {
          ar: "بعد «de modo que» بمعنى الغاية والنتيجة المأمولة في الحاضر نستخدم المضارع المنصوب «puedan».",
          es: "Con valor final en el presente, «de modo que» rige presente de subjuntivo: «puedan disfrutar».",
          en: "When 'de modo que' expresses purpose/intended result in the present, it takes present subjunctive 'puedan'.",
          fr: "Avec une valeur finale au présent, « de modo que » appelle le subjonctif présent « puedan ».",
        },
      },
      {
        question: "Elige la opción correcta para el hueco [14]:",
        options: ["con", "para", "por"],
        correctIndex: 2,
        explanation: {
          ar: "الفاعل في التركيب المبني للمجهول بعد اسم المفعول «habitadas» يأخذ حرف الجر «por» («habitadas por aves»).",
          es: "El complemento agente del participio «habitadas» se introduce con «por»: «habitadas por aves de todo tipo».",
          en: "The passive agent after the participle 'habitadas' takes 'por' ('inhabited by birds').",
          fr: "Le complément d'agent après le participe « habitadas » s'introduit par « por ».",
        },
      },
    ],
  },
];

export const LISTENING_EXERCISES: ListeningExercise[] = [
  {
    id: "list-a1-carambo",
    level: "A1",
    title: "Llamada a Supermercados Carambo",
    context: {
      ar: "مكالمة هاتفية لخدمة العملاء في سوبرماركت بخصوص طلبية لم تصل كاملة",
      es: "Llamada telefónica de atención al cliente en un supermercado por un pedido incompleto",
      en: "Customer service phone call at a supermarket regarding missing delivery items",
      fr: "Appel au service client d'un supermarché pour une commande incomplète",
    },
    durationLabel: "0:30",
    audioUrl: "/assets/aistudio/audio_1_A1_a1998783.mp3",
    transcript: `—Buenas tardes, Supermercados Carambo, dígame.
—...
—¿Su nombre, por favor?
—...
—¿Y su dirección?
—...
—¿A qué hora le han llevado el pedido?
—...
—¿El resto del pedido está completo?
—...
—Pues no se preocupe, hoy mismo recibirá los productos que le faltan.`,
    questions: [
      {
        type: "true_false",
        question: "La llamada tiene lugar por la mañana.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ بدأت الموظفة المكالمة بعبارة «Buenas tardes» أي مساءً.",
          es: "Falso. La empleada saluda diciendo «Buenas tardes».",
          en: "False. The operator greets the caller with 'Buenas tardes' (good afternoon).",
          fr: "Faux. L'employée dit « Buenas tardes » (bon après-midi).",
        },
      },
      {
        type: "mcq",
        question: "¿Cómo se llama el supermercado?",
        options: [
          "Supermercados Carambo",
          "Supermercados Caramelo",
          "Supermercados Campos",
          "Supermercados Carmelo",
        ],
        correctIndex: 0,
        explanation: {
          ar: "ذكرت الموظفة في البداية اسم «Supermercados Carambo».",
          es: "La empleada responde diciendo: «Supermercados Carambo, dígame».",
          en: "She answers the phone saying 'Supermercados Carambo'.",
          fr: "Elle répond « Supermercados Carambo, dígame ».",
        },
      },
      {
        type: "mcq",
        question: "¿Qué datos personales pide la empleada al principio?",
        options: [
          "El número de tarjeta y la edad",
          "El nombre y la dirección",
          "El correo electrónico y el DNI",
          "La profesión y el teléfono",
        ],
        correctIndex: 1,
        explanation: {
          ar: "طلبت الاسم (su nombre) ثم العنوان (su dirección).",
          es: "Pregunta: «¿Su nombre, por favor?» y «¿Y su dirección?».",
          en: "She asks for the customer's name and address.",
          fr: "Elle demande le nom et l'adresse du client.",
        },
      },
      {
        type: "fill",
        question: "¿A qué hora le han llevado el _______?",
        answer: "pedido",
        acceptedAnswers: ["pedido"],
        maxWords: 3,
        explanation: {
          ar: "الكلمة المفقودة هي «pedido» (الطلبية).",
          es: "La pregunta completa es: «¿A qué hora le han llevado el pedido?».",
          en: "The missing word is 'pedido' (order/delivery).",
          fr: "Le mot manquant est « pedido » (la commande).",
        },
      },
      {
        type: "true_false",
        question: "El cliente recibirá los productos que faltan la próxima semana.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تؤكد الموظفة أنه سيستلمها اليوم نفسه (hoy mismo).",
          es: "Falso. La empleada asegura que los recibirá hoy mismo.",
          en: "False. She promises the missing items will arrive today ('hoy mismo').",
          fr: "Faux. Il recevra les produits manquants aujourd'hui même.",
        },
      },
      {
        type: "mcq",
        question: "¿Cuál es el problema con la compra del cliente?",
        options: [
          "El pedido llegó a una dirección equivocada",
          "Faltan algunos productos en el pedido",
          "La fruta estaba en mal estado",
          "El repartidor cobró de más",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تسأل الموظفة عما إذا كان باقي الطلبية مكتملاً وتعد بإرسال المنتجات الناقصة (los productos que le faltan).",
          es: "Pregunta si el resto está completo y promete enviar «los productos que le faltan».",
          en: "She asks if the rest of the order is complete and says they will send the missing products.",
          fr: "Elle demande si le reste de la commande est complet et promet d'envoyer les produits manquants.",
        },
      },
      {
        type: "fill",
        question: "Pues no se preocupe, _______ recibirá los productos que le faltan.",
        answer: "hoy mismo",
        acceptedAnswers: ["hoy mismo", "hoy"],
        maxWords: 3,
        explanation: {
          ar: "التكملة الصحيحة هي «hoy mismo» (اليوم نفسه).",
          es: "Dice exactamente: «hoy mismo recibirá los productos que le faltan».",
          en: "The exact phrase heard is 'hoy mismo' (today itself).",
          fr: "L'expression exacte est « hoy mismo ».",
        },
      },
    ],
  },
  {
    id: "list-a1-datos",
    level: "A1",
    title: "Preguntas sobre datos personales",
    context: {
      ar: "سلسلة أسئلة بسيطة للتعرف على البيانات الشخصية باللغة الإسبانية",
      es: "Serie de preguntas básicas para pedir datos personales",
      en: "Set of basic questions asking for personal details",
      fr: "Série de questions simples pour demander des informations personnelles",
    },
    durationLabel: "0:20",
    audioUrl: "/assets/aistudio/audio_2_A1_cdca44f0.mp3",
    transcript: `¿Cómo te apellidas?
¿De dónde eres?
¿Cuántos años tienes?
¿Dónde vives?
¿Cuál es tu número de teléfono?
¿Tienes dirección electrónica?`,
    questions: [
      {
        type: "mcq",
        question: "¿Cuál es la primera pregunta del audio?",
        options: [
          "¿Cómo te llamas?",
          "¿Cómo te apellidas?",
          "¿Dónde vives?",
          "¿De dónde eres?",
        ],
        correctIndex: 1,
        explanation: {
          ar: "السؤال الأول هو «¿Cómo te apellidas?» أي ما هو لقبك العائلي.",
          es: "La grabación empieza preguntando por el apellido: «¿Cómo te apellidas?».",
          en: "The first question asks for the surname: '¿Cómo te apellidas?'.",
          fr: "La première question demande le nom de famille : « ¿Cómo te apellidas? ».",
        },
      },
      {
        type: "true_false",
        question: "La persona que habla trata al oyente de «usted» (forma formal).",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تستخدم المتحدثة صيغة المخاطب غير الرسمية «tú» (te apellidas, eres, tienes, vives, tu).",
          es: "Falso. Usa todo el tiempo la forma informal «tú» (te apellidas, tienes, vives).",
          en: "False. All questions use the informal 'tú' form.",
          fr: "Faux. Toutes les questions emploient le tutoiement (« tú »).",
        },
      },
      {
        type: "fill",
        question: "¿Cuántos _______ tienes?",
        answer: "años",
        acceptedAnswers: ["años"],
        maxWords: 3,
        explanation: {
          ar: "للسؤال عن العمر نقول «¿Cuántos años tienes?».",
          es: "La pregunta de edad es: «¿Cuántos años tienes?».",
          en: "The missing word is 'años' (years).",
          fr: "Le mot manquant est « años ».",
        },
      },
      {
        type: "mcq",
        question: "¿Qué significa la última pregunta «¿Tienes dirección electrónica?»?",
        options: [
          "Si tienes coche eléctrico",
          "Si tienes correo electrónico (e-mail)",
          "Si vives cerca de una tienda de electrónica",
          "Si sabes usar el teléfono móvil",
        ],
        correctIndex: 1,
        explanation: {
          ar: "«Dirección electrónica» تعني عنوان البريد الإلكتروني.",
          es: "«Dirección electrónica» equivale a dirección de correo electrónico.",
          en: "'Dirección electrónica' means an email address.",
          fr: "« Dirección electrónica » signifie adresse e-mail.",
        },
      },
      {
        type: "true_false",
        question: "En el audio se pregunta dónde trabaja la persona.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تسأل عن مكان السكن «¿Dónde vives?» والأصل «¿De dónde eres?» وليس عن مكان العمل.",
          es: "Falso. Pregunta de dónde es y dónde vive, pero no dónde trabaja.",
          en: "False. It asks where the person is from and lives, not where they work.",
          fr: "Faux. On demande d'où la personne vient et où elle habite, pas où elle travaille.",
        },
      },
      {
        type: "fill",
        question: "¿Cuál es tu _______ de teléfono?",
        answer: "número",
        acceptedAnswers: ["número", "numero"],
        maxWords: 3,
        explanation: {
          ar: "التركيب الكامل هو «¿Cuál es tu número de teléfono?».",
          es: "La pregunta exacta es: «¿Cuál es tu número de teléfono?».",
          en: "The missing word is 'número'.",
          fr: "Le mot manquant est « número ».",
        },
      },
      {
        type: "mcq",
        question: "¿Cuántas preguntas diferentes aparecen en total en esta grabación?",
        options: ["Cuatro", "Cinco", "Seis", "Siete"],
        correctIndex: 2,
        explanation: {
          ar: "تطرح المتحدثة 6 أسئلة: اللقب، البلد، العمر، السكن، رقم الهاتف، والبريد الإلكتروني.",
          es: "Se escuchan seis preguntas en total: apellido, origen, edad, residencia, teléfono y correo.",
          en: "There are six distinct questions in total.",
          fr: "On entend six questions au total.",
        },
      },
    ],
  },
  {
    id: "list-a1-cantidades",
    level: "A1",
    title: "Cantidades, pesos y medidas en la compra",
    context: {
      ar: "خمسة حوارات قصيرة حول الأوزان والكميات عند التسوق وإعداد الطعام",
      es: "Cinco minidiálogos sobre pesos y cantidades al comprar o cocinar",
      en: "Five short dialogues about weights and quantities when shopping or cooking",
      fr: "Cinq mini-dialogues sur les poids et les quantités pour faire les courses ou cuisiner",
    },
    durationLabel: "0:37",
    audioUrl: "/assets/aistudio/audio_4_A1_cb0b45d3.mp3",
    transcript: `1. —¿Cuánto queso necesitamos?
—Pues unos 250 gramos.
2. —¿Cuánto pesa el pollo que has comprado?
—Un kilo y cuarto.
3. —La receta dice que lleva un cuarto de litro de vino blanco.
—¿Un cuarto de litro? Pues no hay suficiente.
4. —¿Esta botella de agua es de un litro?
—No, de litro y medio.
5. —¿No hay tomates?
—Sí, esta mañana he comprado un kilo y medio.`,
    questions: [
      {
        type: "mcq",
        question: "¿Cuánto queso necesitan en el diálogo 1?",
        options: [
          "Unos 150 gramos",
          "Unos 250 gramos",
          "Unos 500 gramos",
          "Un kilo",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تذكر المتحدثة أنهم يحتاجون نحو 250 غراماً من الجبن (unos 250 gramos).",
          es: "Responde: «Pues unos 250 gramos».",
          en: "They need about 250 grams of cheese.",
          fr: "Ils ont besoin d'environ 250 grammes de fromage.",
        },
      },
      {
        type: "fill",
        question: "El pollo que ha comprado pesa un kilo y _______.",
        answer: "cuarto",
        acceptedAnswers: ["cuarto", "un cuarto"],
        maxWords: 3,
        explanation: {
          ar: "وزن الدجاجة كيلو وربع (un kilo y cuarto).",
          es: "Dice exactamente: «Un kilo y cuarto».",
          en: "The chicken weighs one and a quarter kilos ('un kilo y cuarto').",
          fr: "Le poulet pèse un kilo et quart (« un kilo y cuarto »).",
        },
      },
      {
        type: "true_false",
        question: "En casa hay vino blanco suficiente para hacer la receta.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تقول المتحدثة «Pues no hay suficiente» (لا يوجد ما يكفي).",
          es: "Falso. En el diálogo 3 dice: «Pues no hay suficiente».",
          en: "False. In dialogue 3 she says there isn't enough white wine.",
          fr: "Faux. Elle dit qu'il n'y en a pas assez.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué capacidad tiene la botella de agua del diálogo 4?",
        options: [
          "Medio litro",
          "Un litro",
          "Un litro y medio",
          "Dos litros",
        ],
        correctIndex: 2,
        explanation: {
          ar: "زجاجة الماء سعتها لتر ونصف (de litro y medio).",
          es: "Aclara: «No, de litro y medio».",
          en: "The bottle is one and a half liters.",
          fr: "La bouteille fait un litre et demi.",
        },
      },
      {
        type: "true_false",
        question: "La receta del diálogo 3 lleva un cuarto de litro de vino tinto.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ الوصفة تتطلب ربع لتر من النبيذ الأبيض (vino blanco) وليس الأحمر.",
          es: "Falso. Lleva un cuarto de litro de «vino blanco».",
          en: "False. It calls for white wine ('vino blanco'), not red.",
          fr: "Faux. La recette demande du vin blanc (« vino blanco »).",
        },
      },
      {
        type: "fill",
        question: "Esta mañana ha comprado _______ de tomates.",
        answer: "un kilo y medio",
        acceptedAnswers: ["un kilo y medio", "kilo y medio", "1 kilo y medio", "1,5 kg"],
        maxWords: 3,
        explanation: {
          ar: "اشترى هذا الصباح كيلو ونصف من الطماطم (un kilo y medio).",
          es: "Dice: «esta mañana he comprado un kilo y medio».",
          en: "He bought one and a half kilos ('un kilo y medio').",
          fr: "Il a acheté un kilo et demi (« un kilo y medio ») de tomates.",
        },
      },
      {
        type: "mcq",
        question: "¿Cuándo compró los tomates el hombre del diálogo 5?",
        options: [
          "Ayer por la tarde",
          "Esta mañana",
          "El fin de semana",
          "Hace dos días",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يقول إنه اشتراها هذا الصباح (esta mañana).",
          es: "Responde: «Sí, esta mañana he comprado un kilo y medio».",
          en: "He bought them this morning ('esta mañana').",
          fr: "Il les a achetées ce matin (« esta mañana »).",
        },
      },
      {
        type: "true_false",
        question: "La botella de agua del diálogo 4 es de un litro exacto.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يجيب بـ «No, de litro y medio».",
          es: "Falso. Es de litro y medio.",
          en: "False. It is 1.5 liters, not 1 liter.",
          fr: "Faux. Elle fait un litre et demi.",
        },
      },
    ],
  },
  {
    id: "list-a1-adivinar-personas",
    level: "A1",
    title: "Adivinar a quién describe",
    context: {
      ar: "لعبة وصف جسدي وشخصي لاثنين من الأشخاص باللغة الإسبانية",
      es: "Juego de adivinanzas con la descripción física y de carácter de dos personas",
      en: "Guessing game featuring physical and personality descriptions of two people",
      fr: "Jeu de devinettes avec la description physique et morale de deux personnes",
    },
    durationLabel: "0:32",
    audioUrl: "/assets/aistudio/audio_5_A1_defe4f6e.mp3",
    transcript: `—Pues voy con el primero, a ver si lo adivináis.
—Que sea fácil.
—Sí, sí. Las chicas dicen que es muy guapo, es bastante alto, muy moreno, con los ojos oscuros, marrones creo. Es muy delgado. Tiene el pelo largo y liso. ¿Lo tenéis?
—Sí, ya lo tengo.
—De acuerdo. Bueno, pues el segundo es muy simpático. Es normal, ni alto ni bajo. Es moreno y tiene el pelo muy corto. Y lo último: lleva gafas.
—Yo también lo sé.`,
    questions: [
      {
        type: "mcq",
        question: "¿Cómo es la estatura del primer chico?",
        options: [
          "Muy bajo",
          "Normal, ni alto ni bajo",
          "Bastante alto",
          "No se menciona su estatura",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يقول المتحدث عن الشخص الأول إنه طويل القامة إلى حد ما (es bastante alto).",
          es: "Sobre el primero afirma: «es bastante alto».",
          en: "The first person is quite tall ('bastante alto').",
          fr: "La première personne est assez grande (« bastante alto »).",
        },
      },
      {
        type: "fill",
        question: "El primer chico tiene los ojos oscuros, _______ creo.",
        answer: "marrones",
        acceptedAnswers: ["marrones"],
        maxWords: 3,
        explanation: {
          ar: "عيناه داكنتان، بنيّتان على ما يعتقد (marrones).",
          es: "Dice: «con los ojos oscuros, marrones creo».",
          en: "His eyes are dark, brown ('marrones').",
          fr: "Ses yeux sont foncés, marron (« marrones »).",
        },
      },
      {
        type: "true_false",
        question: "El primer chico es bastante gordito.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ على العكس تماماً، يصفه بأنه نحيف جداً (Es muy delgado).",
          es: "Falso. Dice claramente: «Es muy delgado».",
          en: "False. He is described as very thin ('muy delgado').",
          fr: "Faux. Il est très mince (« muy delgado »).",
        },
      },
      {
        type: "mcq",
        question: "¿Cómo tiene el pelo el primer chico?",
        options: [
          "Corto y rizado",
          "Largo y liso",
          "Rubio y corto",
          "Largo y ondulado",
        ],
        correctIndex: 1,
        explanation: {
          ar: "شعره طويل وأملس (Tiene el pelo largo y liso).",
          es: "Lo describe así: «Tiene el pelo largo y liso».",
          en: "He has long, straight hair ('pelo largo y liso').",
          fr: "Il a les cheveux longs et raides (« pelo largo y liso »).",
        },
      },
      {
        type: "true_false",
        question: "El segundo chico es muy alto.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ قامته متوسطة، لا طويل ولا قصير (Es normal, ni alto ni bajo).",
          es: "Falso. Dice que «es normal, ni alto ni bajo».",
          en: "False. He is average height, neither tall nor short.",
          fr: "Faux. Il est de taille moyenne, ni grand ni petit.",
        },
      },
      {
        type: "fill",
        question: "El segundo es muy _______ y tiene el pelo muy corto.",
        answer: "simpático",
        acceptedAnswers: ["simpático", "simpatico"],
        maxWords: 3,
        explanation: {
          ar: "الشخص الثاني لطيف جداً (muy simpático).",
          es: "Empieza la segunda descripción diciendo: «el segundo es muy simpático».",
          en: "The second person is very friendly/nice ('simpático').",
          fr: "Le deuxième est très sympathique (« simpático »).",
        },
      },
      {
        type: "mcq",
        question: "¿Qué detalle menciona al final sobre el segundo chico?",
        options: [
          "Que tiene barba",
          "Que lleva gafas",
          "Que es rubio",
          "Que tiene los ojos verdes",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يختم الوصف الثاني بقوله إنه يرتدي نظارات (Y lo último: lleva gafas).",
          es: "La última pista es: «lleva gafas».",
          en: "The final clue is that he wears glasses ('lleva gafas').",
          fr: "Le dernier indice est qu'il porte des lunettes (« lleva gafas »).",
        },
      },
      {
        type: "true_false",
        question: "Los dos chicos descritos son morenos.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ الأول أسمر جداً (muy moreno) والثاني أسمر أيضاً (es moreno).",
          es: "Verdadero. El primero es «muy moreno» y el segundo también «es moreno».",
          en: "True. Both are described as dark-haired/brunet ('moreno').",
          fr: "Vrai. Tous les deux sont bruns (« moreno »).",
        },
      },
    ],
  },
  {
    id: "list-a1-apartamento",
    level: "A1",
    title: "Mi nuevo apartamento",
    context: {
      ar: "حوار بين صديقين حول موقع ومواصفات شقة سكنية جديدة",
      es: "Conversación sobre la ubicación, habitaciones y comodidades de un apartamento nuevo",
      en: "Conversation about the location, rooms, and features of a new apartment",
      fr: "Conversation sur l'emplacement et les équipements d'un nouvel appartement",
    },
    durationLabel: "0:47",
    audioUrl: "/assets/aistudio/audio_6_A1_0d77557c.mp3",
    transcript: `—Oye, ¿sabes que ya tengo apartamento?
—¿Sí? ¡Qué bien! ¿Y dónde?
—Pues está cerca del centro, en la avenida de Francia.
—¿Cerca del hospital?
—Al lado.
—Está muy bien situado, ¿no? ¿Y cómo es?
—Pues es bastante pequeño. Solo tiene un dormitorio y un salón, pero es muy bonito.
—¿Es nuevo?
—Sí, nuevo, nuevo, a estrenar.
—¡Qué bien!
—Y tiene también una terracita estupenda para tomar el sol, y mucha luz, porque está en un quinto piso.
—Con ascensor, ¿no?
—Sí, claro, y plaza de garaje.
—¿Y tiene también aire acondicionado?
—No, aire acondicionado no, pero sí tiene calefacción.
—Bueno, está muy bien. ¿La cocina es independiente?
—Sí, y además está equipada con lavadora, lavaplatos y microondas.
—Entonces está todo listo para recibir amigos, ¿no?
—Bueno, no está mal. ¿Vienes a comer y lo ves?
—Claro.`,
    questions: [
      {
        type: "mcq",
        question: "¿Dónde está situado el nuevo apartamento?",
        options: [
          "En las afueras, lejos del centro",
          "En la avenida de Francia, al lado del hospital",
          "Frente a la estación de trenes",
          "En la plaza Mayor, junto al mercado",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تقع الشقة بالقرب من المركز في شارع فرنسا (avenida de Francia) وبجانب المستشفى مباشرة.",
          es: "Está cerca del centro, en la avenida de Francia, al lado del hospital.",
          en: "It is near the center on Avenida de Francia, right next to the hospital.",
          fr: "Il est près du centre, avenue de France, juste à côté de l'hôpital.",
        },
      },
      {
        type: "true_false",
        question: "El apartamento es muy grande y tiene tres dormitorios.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ الشقة صغيرة نسبياً وتضم غرفة نوم واحدة وصالة فقط.",
          es: "Falso. Es bastante pequeño y solo tiene un dormitorio y un salón.",
          en: "False. It is quite small with only one bedroom and a living room.",
          fr: "Faux. Il est assez petit avec une seule chambre et un salon.",
        },
      },
      {
        type: "fill",
        question: "El piso es totalmente nuevo, está _______.",
        answer: "a estrenar",
        acceptedAnswers: ["a estrenar", "nuevo"],
        maxWords: 3,
        explanation: {
          ar: "يؤكد أنها جديدة تماماً ولم تُسكن من قبل (a estrenar).",
          es: "Dice: «Sí, nuevo, nuevo, a estrenar».",
          en: "It is brand new ('a estrenar').",
          fr: "Il est tout neuf, jamais habité (« a estrenar »).",
        },
      },
      {
        type: "mcq",
        question: "¿En qué planta está el apartamento?",
        options: [
          "En un bajo",
          "En un segundo piso",
          "En un quinto piso",
          "En un octavo piso",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تقع الشقة في الطابق الخامس، ولذلك يدخلها الكثير من الضوء.",
          es: "Tiene mucha luz porque «está en un quinto piso».",
          en: "It is on the fifth floor ('quinto piso').",
          fr: "L'appartement est au cinquième étage (« quinto piso »).",
        },
      },
      {
        type: "true_false",
        question: "El edificio no tiene ascensor, así que hay que subir por las escaleras.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يضم المبنى مصعداً وموقف سيارات خاصاً (Sí, claro, y plaza de garaje).",
          es: "Falso. Confirma que sí tiene ascensor y plaza de garaje.",
          en: "False. It has an elevator and a garage parking space.",
          fr: "Faux. Il y a un ascenseur et une place de parking.",
        },
      },
      {
        type: "fill",
        question: "No tiene aire acondicionado, pero sí tiene _______.",
        answer: "calefacción",
        acceptedAnswers: ["calefacción", "calefaccion"],
        maxWords: 3,
        explanation: {
          ar: "لا يوجد تكييف هواء، لكن توجد تدفئة (calefacción).",
          es: "Aclara: «aire acondicionado no, pero sí tiene calefacción».",
          en: "It has heating ('calefacción'), though no air conditioning.",
          fr: "Il n'y a pas de climatisation mais il y a le chauffage (« calefacción »).",
        },
      },
      {
        type: "mcq",
        question: "¿Para qué sirve la terracita del apartamento según el propietario?",
        options: [
          "Para aparcar la bicicleta",
          "Para tomar el sol",
          "Para tender la ropa",
          "Para poner las plantas",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يذكر أن فيها شرفة صغيرة رائعة لأخذ حمام شمس (para tomar el sol).",
          es: "Dice: «tiene también una terracita estupenda para tomar el sol».",
          en: "He mentions a great little terrace for sunbathing.",
          fr: "Il parle d'une superbe petite terrasse pour prendre le soleil.",
        },
      },
      {
        type: "true_false",
        question: "La cocina es independiente y tiene lavadora, lavaplatos y microondas.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ المطبخ مستقل ومجهّز بغسالة ملابس وغسالة صحون وميكروويف.",
          es: "Verdadero. Confirma que es independiente y está equipada con esos tres electrodomésticos.",
          en: "True. The kitchen is separate and equipped with a washing machine, dishwasher, and microwave.",
          fr: "Vrai. La cuisine est séparée et équipée d'un lave-linge, d'un lave-vaisselle et d'un micro-ondes.",
        },
      },
      {
        type: "fill",
        question: "Tiene mucha _______ porque está en un piso alto.",
        answer: "luz",
        acceptedAnswers: ["luz"],
        maxWords: 3,
        explanation: {
          ar: "الشقة مضيئة جداً (tiene mucha luz).",
          es: "Dice: «y mucha luz, porque está en un quinto piso».",
          en: "It gets a lot of light ('luz').",
          fr: "Il y a beaucoup de lumière (« luz »).",
        },
      },
      {
        type: "mcq",
        question: "¿Qué invita a hacer el chico a su amiga al final del diálogo?",
        options: [
          "A ayudarle a pintar el salón",
          "A ir a comer para ver el apartamento",
          "A pasear por la avenida de Francia",
          "A comprar muebles juntos",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يدعوها في النهاية لتناول الغداء ومشاهدة الشقة (¿Vienes a comer y lo ves?).",
          es: "Le propone: «¿Vienes a comer y lo ves?».",
          en: "He invites her to come for lunch and see it.",
          fr: "Il l'invite à venir déjeuner pour voir l'appartement.",
        },
      },
    ],
  },
  {
    id: "list-a1-planes-monica",
    level: "A1",
    title: "Planes de cena, cine y fiesta",
    context: {
      ar: "ثلاث رسائل صوتية قصيرة حول العشاء في مطعم صيني، والسينما، وحفلة خوليان",
      es: "Tres mensajes cortos sobre una reserva de restaurante, ir al cine y una fiesta",
      en: "Three short messages about a restaurant booking, going to the movies, and a party",
      fr: "Trois courts messages sur un restaurant, une séance de cinéma et une fête",
    },
    durationLabel: "0:28",
    audioUrl: "/assets/aistudio/audio_7__A1_ddea5bf8.mp3",
    transcript: `1. Sí, tengo una reserva para las nueve. Es que a Mónica le encanta la comida china y este me lo ha recomendado un compañero de trabajo.
2. No, todavía no tengo las entradas, porque yo quiero ver la de Clint Eastwood, pero a Mónica no le apetece mucho.
3. A mí me apetece mucho ir, ya sabes, habrá buena música, comida... Yo creo que va a ser muy divertido, porque Julián siempre organiza muy bien estas cosas.`,
    questions: [
      {
        type: "mcq",
        question: "¿A qué hora es la reserva del restaurante en el mensaje 1?",
        options: [
          "A las ocho",
          "A las nueve",
          "A las nueve y media",
          "A las diez",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الحجز في المطعم الساعة التاسعة (para las nueve).",
          es: "Dice: «tengo una reserva para las nueve».",
          en: "The reservation is for nine o'clock.",
          fr: "La réservation est pour neuf heures.",
        },
      },
      {
        type: "fill",
        question: "A Mónica le encanta la _______ china.",
        answer: "comida",
        acceptedAnswers: ["comida"],
        maxWords: 3,
        explanation: {
          ar: "مونيكا تحب الطعام الصيني كثيراً (la comida china).",
          es: "Explica: «a Mónica le encanta la comida china».",
          en: "Mónica loves Chinese food ('comida').",
          fr: "Mónica adore la cuisine (« comida ») chinoise.",
        },
      },
      {
        type: "true_false",
        question: "Un hermano suyo le recomendó el restaurante chino.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ أوصاه به زميل في العمل (un compañero de trabajo).",
          es: "Falso. Se lo ha recomendado «un compañero de trabajo».",
          en: "False. A coworker recommended it to him.",
          fr: "Faux. C'est un collègue de travail qui le lui a recommandé.",
        },
      },
      {
        type: "true_false",
        question: "En el mensaje 2 ya ha comprado las entradas del cine.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يقول «todavía no tengo las entradas» (لم أحصل على التذاكر بعد).",
          es: "Falso. Dice: «No, todavía no tengo las entradas».",
          en: "False. He does not have the tickets yet.",
          fr: "Faux. Il n'a pas encore les billets.",
        },
      },
      {
        type: "mcq",
        question: "¿Por qué no han elegido todavía película en el mensaje 2?",
        options: [
          "Porque el cine está cerrado hoy",
          "Porque a Mónica no le apetece ver la de Clint Eastwood",
          "Porque no quedan asientos disponibles",
          "Porque la película empieza muy tarde",
        ],
        correctIndex: 1,
        explanation: {
          ar: "هو يريد مشاهدة فيلم كلينت إيستوود، لكن مونيكا لا ترغب في ذلك كثيراً.",
          es: "Él quiere ver la de Clint Eastwood, «pero a Mónica no le apetece mucho».",
          en: "He wants to see Clint Eastwood's film, while Mónica isn't keen on it.",
          fr: "Il veut voir le film de Clint Eastwood, mais Mónica n'en a pas très envie.",
        },
      },
      {
        type: "fill",
        question: "En la fiesta habrá buena _______ y comida.",
        answer: "música",
        acceptedAnswers: ["música", "musica"],
        maxWords: 3,
        explanation: {
          ar: "في الحفلة ستكون هناك موسيقى جيدة وطعام (buena música, comida).",
          es: "Dice: «habrá buena música, comida...».",
          en: "There will be good music ('música') and food.",
          fr: "Il y aura de la bonne musique (« música ») et de la nourriture.",
        },
      },
      {
        type: "mcq",
        question: "¿Quién organiza la fiesta del mensaje 3?",
        options: ["Mónica", "Clint", "Julián", "Un compañero de trabajo"],
        correctIndex: 2,
        explanation: {
          ar: "خوليان (Julián) هو من ينظم الحفلة ودائماً ينظم هذه الأمور بشكل رائع.",
          es: "Señala que «Julián siempre organiza muy bien estas cosas».",
          en: "Julián is organizing it.",
          fr: "C'est Julián qui organise la fête.",
        },
      },
      {
        type: "true_false",
        question: "El hablante cree que la fiesta de Julián va a ser muy divertida.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ يقول «Yo creo que va a ser muy divertido».",
          es: "Verdadero. Dice: «Yo creo que va a ser muy divertido».",
          en: "True. He thinks it will be very fun.",
          fr: "Vrai. Il pense que ce sera très amusant.",
        },
      },
    ],
  },
  {
    id: "list-a1-presentacion-oficina",
    level: "A1",
    title: "Presentación en la oficina",
    context: {
      ar: "حوار تعارف مهني قصير لتقديم سكرتيرة جديدة لرئيسة القسم",
      es: "Breve diálogo formal de presentación entre la nueva secretaria y la jefa de sección",
      en: "Short workplace introduction between a new secretary and the section head",
      fr: "Bref dialogue de présentation professionnelle entre la nouvelle secrétaire et la chef de service",
    },
    durationLabel: "0:12",
    audioUrl: "/assets/aistudio/audio_8_A1_b57ba168.mp3",
    transcript: `—Mira, Elena, te presento a Carmen Benítez, la nueva secretaria. Carmen, esta es Elena Valdés, la jefa de sección.
—Encantada, Carmen, y bienvenida.
—Encantada, muchas gracias.`,
    questions: [
      {
        type: "mcq",
        question: "¿Cómo se llama la nueva secretaria?",
        options: [
          "Elena Valdés",
          "Carmen Benítez",
          "Elena Benítez",
          "Carmen Valdés",
        ],
        correctIndex: 1,
        explanation: {
          ar: "السكرتيرة الجديدة اسمها كارمن بينيتيث (Carmen Benítez).",
          es: "La presenta como «Carmen Benítez, la nueva secretaria».",
          en: "The new secretary is Carmen Benítez.",
          fr: "La nouvelle secrétaire s'appelle Carmen Benítez.",
        },
      },
      {
        type: "fill",
        question: "Elena Valdés es la _______ de sección.",
        answer: "jefa",
        acceptedAnswers: ["jefa"],
        maxWords: 3,
        explanation: {
          ar: "إيلينا فالديس هي رئيسة القسم (la jefa de sección).",
          es: "Dice: «Elena Valdés, la jefa de sección».",
          en: "Elena Valdés is the section head ('jefa').",
          fr: "Elena Valdés est la chef (« jefa ») de service.",
        },
      },
      {
        type: "true_false",
        question: "Carmen y Elena ya se conocían desde hace mucho tiempo.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يتم تقديمهما لبعضهما للمرة الأولى وتقولان «Encantada» (تشرفت).",
          es: "Falso. Se acaban de conocer y se saludan diciendo «Encantada».",
          en: "False. They are being introduced for the first time.",
          fr: "Faux. Elles viennent d'être présentées pour la première fois.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué expresión usa Elena para recibir a Carmen?",
        options: [
          "«Adiós, hasta pronto»",
          "«Encantada, Carmen, y bienvenida»",
          "«Mucho gusto, hasta mañana»",
          "«Buenos días, por favor»",
        ],
        correctIndex: 1,
        explanation: {
          ar: "ترحب بها إيلينا بقولها «Encantada, Carmen, y bienvenida».",
          es: "Elena le dice: «Encantada, Carmen, y bienvenida».",
          en: "Elena says 'Encantada, Carmen, y bienvenida'.",
          fr: "Elena lui dit « Encantada, Carmen, y bienvenida ».",
        },
      },
      {
        type: "fill",
        question: "Mira, Elena, te _______ a Carmen Benítez.",
        answer: "presento",
        acceptedAnswers: ["presento"],
        maxWords: 3,
        explanation: {
          ar: "للتقديم نستخدم الفعل «te presento a...» (أقدّم لكِ...).",
          es: "La frase exacta es: «te presento a Carmen Benítez».",
          en: "The missing verb is 'presento' (introduce).",
          fr: "Le verbe manquant est « presento ».",
        },
      },
      {
        type: "true_false",
        question: "Carmen agradece la bienvenida diciendo «muchas gracias».",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ تجيب كارمن «Encantada, muchas gracias».",
          es: "Verdadero. Responde: «Encantada, muchas gracias».",
          en: "True. Carmen replies 'Encantada, muchas gracias'.",
          fr: "Vrai. Carmen répond « Encantada, muchas gracias ».",
        },
      },
    ],
  },
  {
    id: "list-a1-retraso-trabajo",
    level: "A1",
    title: "Discusión en la empresa y despido",
    context: {
      ar: "شخص يروي خلافه مع مسؤول الموارد البشرية بسبب التأخير الصباحي وفقدانه لعمله",
      es: "Un trabajador cuenta una discusión por llegar tarde y cómo perdió su empleo",
      en: "A worker recounts an argument over arriving late and losing his job",
      fr: "Un employé raconte une dispute pour des retards et la perte de son emploi",
    },
    durationLabel: "0:21",
    audioUrl: "/assets/aistudio/audio_9_A1_11ccee7b.mp3",
    transcript: `Hace unos meses discutí con el responsable de personal de la empresa. Él me acusó de haber llegado tarde al trabajo varios días. Y era verdad que yo había llegado tarde, pero la culpa no era mía, sino del tráfico.
Lo que no me esperaba es que a las dos semanas de aquella discusión me dijera que la empresa ya no necesitaba mis servicios.`,
    questions: [
      {
        type: "mcq",
        question: "¿Con quién discutió el protagonista hace unos meses?",
        options: [
          "Con un cliente importante",
          "Con el responsable de personal",
          "Con su compañero de oficina",
          "Con el conductor del autobús",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تشاجر مع مسؤول شؤون الموظفين في الشركة (el responsable de personal).",
          es: "Dice: «discutí con el responsable de personal de la empresa».",
          en: "He argued with the HR / personnel manager ('responsable de personal').",
          fr: "Il s'est disputé avec le responsable du personnel.",
        },
      },
      {
        type: "true_false",
        question: "El trabajador niega haber llegado tarde al trabajo.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يعترف بأنه تأخر فعلاً، لكنه يلقي اللوم على الازدحام المروري.",
          es: "Falso. Reconoce: «era verdad que yo había llegado tarde».",
          en: "False. He admits he had indeed arrived late.",
          fr: "Faux. Il reconnaît qu'il était bien arrivé en retard.",
        },
      },
      {
        type: "fill",
        question: "Según él, la culpa de sus retrasos era del _______.",
        answer: "tráfico",
        acceptedAnswers: ["tráfico", "trafico"],
        maxWords: 3,
        explanation: {
          ar: "يرى أن الذنب لم يكن ذنبه بل ذنب حركة المرور (el tráfico).",
          es: "Afirma: «la culpa no era mía, sino del tráfico».",
          en: "He blames the traffic ('tráfico').",
          fr: "Il attribue la faute à la circulation (« tráfico »).",
        },
      },
      {
        type: "mcq",
        question: "¿Cuánto tiempo después de la discusión perdió su trabajo?",
        options: [
          "Al día siguiente",
          "A las dos semanas",
          "Al cabo de dos meses",
          "Un año más tarde",
        ],
        correctIndex: 1,
        explanation: {
          ar: "بعد أسبوعين من ذلك النقاش أبلغوه بالاستغناء عن خدماته.",
          es: "Indica: «a las dos semanas de aquella discusión».",
          en: "Two weeks ('a las dos semanas') after the argument.",
          fr: "Deux semaines (« a las dos semanas ») après cette dispute.",
        },
      },
      {
        type: "true_false",
        question: "El trabajador esperaba desde el principio que lo despidieran.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يقول «Lo que no me esperaba es que...» أي أن الأمر فاجأه ولم يتوقعه.",
          es: "Falso. Empieza diciendo «Lo que no me esperaba es que...».",
          en: "False. He says he did not expect to be let go.",
          fr: "Faux. Il dit qu'il ne s'y attendait pas.",
        },
      },
      {
        type: "fill",
        question: "Le dijeron que la empresa ya no necesitaba sus _______.",
        answer: "servicios",
        acceptedAnswers: ["servicios"],
        maxWords: 3,
        explanation: {
          ar: "أخبروه بأن الشركة لم تعد بحاجة إلى خدماته (mis servicios).",
          es: "Termina diciendo: «la empresa ya no necesitaba mis servicios».",
          en: "The company no longer needed his services ('servicios').",
          fr: "L'entreprise n'avait plus besoin de ses services (« servicios »).",
        },
      },
      {
        type: "mcq",
        question: "¿De qué lo acusó exactamente el responsable de personal?",
        options: [
          "De cometer errores en los informes",
          "De haber llegado tarde varios días",
          "De salir demasiado pronto",
          "De discutir con los clientes",
        ],
        correctIndex: 1,
        explanation: {
          ar: "اتهمه بالوصول متأخراً إلى العمل عدة أيام (haber llegado tarde al trabajo varios días).",
          es: "Lo acusó de «haber llegado tarde al trabajo varios días».",
          en: "He accused him of arriving late to work on several days.",
          fr: "Il l'a accusé d'être arrivé en retard plusieurs jours.",
        },
      },
    ],
  },
  {
    id: "list-a1-viajes-calderon",
    level: "A1",
    title: "Contestador telefónico de Viajes Calderón",
    context: {
      ar: "رسالة هاتفية آلية لوكالة أسفار توضح أرقام الأقسام والموقع الإلكتروني",
      es: "Locución automática de atención telefónica de una agencia de viajes",
      en: "Automated phone menu for a travel agency with extension options",
      fr: "Serveur vocal d'une agence de voyages indiquant les touches à composer",
    },
    durationLabel: "0:43",
    audioUrl: "/assets/aistudio/audio_10_A1_09381484.mp3",
    transcript: `Ha llamado usted al servicio de atención telefónica de Viajes Calderón. En este momento todas nuestras líneas están ocupadas.
Si desea pedir información sobre sus reservas, pulse la tecla 1.
Si desea conocer nuestras ofertas de última hora, pulse la tecla 2.
Si desea presentar una queja o hacer una reclamación, pulse 3.
Recuerde que puede gestionar todas sus peticiones a través de nuestra página web.
Si lo que desea es hablar con uno de nuestros agentes, vuelva a llamar dentro de unos minutos.`,
    questions: [
      {
        type: "mcq",
        question: "¿Por qué responde una grabación automática en lugar de una persona?",
        options: [
          "Porque la oficina está cerrada por vacaciones",
          "Porque todas las líneas están ocupadas",
          "Porque hoy es día festivo",
          "Porque solo atienden por la mañana",
        ],
        correctIndex: 1,
        explanation: {
          ar: "توضح الرسالة أن جميع الخطوط مشغولة في هذه اللحظة (todas nuestras líneas están ocupadas).",
          es: "Informa: «En este momento todas nuestras líneas están ocupadas».",
          en: "All phone lines are currently busy.",
          fr: "Toutes les lignes sont actuellement occupées.",
        },
      },
      {
        type: "fill",
        question: "Para pedir información sobre sus _______, hay que pulsar la tecla 1.",
        answer: "reservas",
        acceptedAnswers: ["reservas"],
        maxWords: 3,
        explanation: {
          ar: "الرقم 1 مخصص للاستعلام عن الحجوزات (sus reservas).",
          es: "Dice: «Si desea pedir información sobre sus reservas, pulse la tecla 1».",
          en: "Press 1 for information about reservations ('reservas').",
          fr: "Tapez 1 pour obtenir des informations sur vos réservations (« reservas »).",
        },
      },
      {
        type: "mcq",
        question: "¿Qué tecla debe pulsar si busca ofertas de última hora?",
        options: ["La tecla 1", "La tecla 2", "La tecla 3", "La tecla 0"],
        correctIndex: 1,
        explanation: {
          ar: "لعروض اللحظة الأخيرة يجب الضغط على الزر 2 (pulse la tecla 2).",
          es: "Para conocer ofertas de última hora, hay que pulsar la tecla 2.",
          en: "Press key 2 for last-minute offers.",
          fr: "Tapez 2 pour connaître les offres de dernière minute.",
        },
      },
      {
        type: "true_false",
        question: "Si un cliente quiere hacer una reclamación, debe pulsar el número 3.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ لتقديم شكوى أو مطالبة يجب الضغط على الرقم 3.",
          es: "Verdadero. «Si desea presentar una queja o hacer una reclamación, pulse 3».",
          en: "True. Press 3 to file a complaint or claim.",
          fr: "Vrai. Tapez 3 pour déposer une réclamation.",
        },
      },
      {
        type: "fill",
        question: "Puede gestionar todas sus peticiones a través de nuestra _______.",
        answer: "página web",
        acceptedAnswers: ["página web", "pagina web", "web"],
        maxWords: 3,
        explanation: {
          ar: "يمكن تنفيذ جميع الطلبات عبر الموقع الإلكتروني (página web).",
          es: "Recuerda que se puede gestionar todo «a través de nuestra página web».",
          en: "Requests can be managed via their website ('página web').",
          fr: "Toutes les demandes peuvent être gérées sur le site internet (« página web »).",
        },
      },
      {
        type: "true_false",
        question: "Si quiere hablar con un agente, le piden que envíe un correo electrónico.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تطلب الرسالة معاودة الاتصال بعد بضع دقائق (vuelva a llamar dentro de unos minutos).",
          es: "Falso. Le indican que «vuelva a llamar dentro de unos minutos».",
          en: "False. They ask callers to call back in a few minutes.",
          fr: "Faux. On demande de rappeler dans quelques minutes.",
        },
      },
      {
        type: "mcq",
        question: "¿Cómo se llama la empresa de viajes?",
        options: [
          "Viajes Caribe",
          "Viajes Calderón",
          "Viajes Castellón",
          "Viajes Cantabria",
        ],
        correctIndex: 1,
        explanation: {
          ar: "اسم الوكالة هو «Viajes Calderón».",
          es: "El mensaje identifica a «Viajes Calderón».",
          en: "The agency is called Viajes Calderón.",
          fr: "L'agence s'appelle Viajes Calderón.",
        },
      },
      {
        type: "true_false",
        question: "El mensaje trata al cliente de forma formal («usted»).",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ تخاطب المتصل بصيغة الاحترام «usted» (Ha llamado usted, Si desea, pulse, Recuerde).",
          es: "Verdadero. Utiliza todo el tiempo el tratamiento formal de «usted».",
          en: "True. It consistently uses the formal 'usted' form.",
          fr: "Vrai. Le message emploie le vouvoiement (« usted »).",
        },
      },
    ],
  },
  {
    id: "list-a1-reparaciones-gustavo",
    level: "A1",
    title: "Horario de Reparaciones Gustavo",
    context: {
      ar: "جهاز رد آلي لشركة تصليح الأجهزة المنزلية يوضح مواعيد العمل ورقم الطوارئ",
      es: "Contestador automático con los horarios y teléfono de urgencias de un servicio técnico",
      en: "Answering machine giving business hours and an emergency number for appliance repairs",
      fr: "Répondeur indiquant les horaires et le numéro d'urgence d'un service de dépannage",
    },
    durationLabel: "0:26",
    audioUrl: "/assets/aistudio/audio_11_A1_89dbae86.mp3",
    transcript: `Este es el contestador automático de Reparaciones de Electrodomésticos Gustavo.
Nuestro horario de atención al público es de lunes a viernes, de 8 de la mañana a 2 de la tarde, y de 4 a 7 de la tarde.
Los sábados abrimos de 10 a 1.
En caso de emergencia fuera de estos horarios o en días festivos, llame al 807 20 21 22.`,
    questions: [
      {
        type: "mcq",
        question: "¿Qué tipo de servicio ofrece la empresa Gustavo?",
        options: [
          "Alquiler de coches",
          "Reparación de electrodomésticos",
          "Venta de muebles de cocina",
          "Instalación de internet",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الشركة متخصصة في تصليح الأجهزة الكهربائية المنزلية (Reparaciones de Electrodomésticos Gustavo).",
          es: "Es «Reparaciones de Electrodomésticos Gustavo».",
          en: "It is an appliance repair service.",
          fr: "C'est une entreprise de réparation d'appareils électroménagers.",
        },
      },
      {
        type: "true_false",
        question: "De lunes a viernes abren a mediodía sin cerrar (horario continuo).",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يفتحون صباحاً من 8 إلى 2، ثم يغلقون ويعودون من 4 إلى 7 مساءً.",
          es: "Falso. Cierran entre las 2 y las 4 de la tarde.",
          en: "False. They are closed from 2 p.m. to 4 p.m.",
          fr: "Faux. Ils ferment entre 14 h et 16 h.",
        },
      },
      {
        type: "fill",
        question: "Por la tarde, de lunes a viernes, atienden de cuatro a _______.",
        answer: "siete",
        acceptedAnswers: ["siete", "7", "las siete", "7 de la tarde"],
        maxWords: 3,
        explanation: {
          ar: "فترة المساء من الساعة 4 إلى الساعة 7 (de 4 a 7 de la tarde).",
          es: "Su horario de tarde es «de 4 a 7 de la tarde».",
          en: "Afternoon hours are from 4 to 7 ('siete').",
          fr: "L'après-midi, ils sont ouverts de 16 h à 19 h (« siete »).",
        },
      },
      {
        type: "mcq",
        question: "¿Qué horario tienen los sábados?",
        options: [
          "Están cerrados todo el día",
          "De 8 a 2",
          "De 10 a 1",
          "De 4 a 7",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يوم السبت يفتحون من العاشرة صباحاً حتى الواحدة ظهراً (de 10 a 1).",
          es: "El audio indica: «Los sábados abrimos de 10 a 1».",
          en: "On Saturdays they open from 10 to 1.",
          fr: "Le samedi, ils ouvrent de 10 h à 13 h.",
        },
      },
      {
        type: "true_false",
        question: "Los sábados abren también por la tarde.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يفتحون يوم السبت صباحاً فقط من 10 إلى 1.",
          es: "Falso. Los sábados solo abren por la mañana, de 10 a 1.",
          en: "False. Saturdays are mornings only (10 to 1).",
          fr: "Faux. Le samedi ils n'ouvrent que le matin, de 10 h à 13 h.",
        },
      },
      {
        type: "fill",
        question: "En caso de _______ o en días festivos, hay un número especial.",
        answer: "emergencia",
        acceptedAnswers: ["emergencia"],
        maxWords: 3,
        explanation: {
          ar: "في حالة الطوارئ (En caso de emergencia) أو في أيام العطل.",
          es: "Dice: «En caso de emergencia fuera de estos horarios o en días festivos...».",
          en: "The missing word is 'emergencia' (emergency).",
          fr: "Le mot manquant est « emergencia » (urgence).",
        },
      },
      {
        type: "mcq",
        question: "¿Cuál es el teléfono de emergencias?",
        options: [
          "807 20 21 22",
          "807 10 21 22",
          "807 20 22 21",
          "806 20 21 22",
        ],
        correctIndex: 0,
        explanation: {
          ar: "رقم الطوارئ هو 807 20 21 22.",
          es: "El número dictado al final es «807 20 21 22».",
          en: "The emergency phone number is 807 20 21 22.",
          fr: "Le numéro d'urgence est le 807 20 21 22.",
        },
      },
      {
        type: "true_false",
        question: "El servicio de atención al público abre por la mañana a las ocho de lunes a viernes.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ يبدأ الدوام من الإثنين إلى الجمعة الساعة الثامنة صباحاً.",
          es: "Verdadero. Abren «de lunes a viernes, de 8 de la mañana a 2 de la tarde».",
          en: "True. Weekday opening time is 8:00 a.m.",
          fr: "Vrai. Du lundi au vendredi, ils ouvrent à 8 h du matin.",
        },
      },
    ],
  },
  {
    id: "list-a2-queso",
    level: "A2",
    title: "La costumbre del queso en París",
    context: {
      ar: "حكاية طريفة لمتحدثة أرجنتينية في باريس حول اختلاف عادات تقديم الجبن",
      es: "Anécdota de una argentina en París sobre las distintas costumbres al servir el queso",
      en: "Humorous anecdote from an Argentine speaker in Paris about cheese-serving customs",
      fr: "Anecdote d'une Argentine à Paris sur les différences culturelles autour du fromage",
    },
    durationLabel: "0:42",
    audioUrl: "/assets/aistudio/audio_1_A2_bd4377dd.mp3",
    transcript: `En Francia comen el queso después del postre. En mi casa en Argentina se sirve antes de comer, como una picada, ¿viste?, como lo llamamos nosotros.
Cuando fuimos a París a negociar, habíamos estado todo el día sin comer nada y teníamos muchísima hambre. Nos hacen entrar en una gran sala donde se serviría la comida y nos traen el champán para beber.
En un extremo bien alejado de la habitación había una mesa con quesos y nosotros fuimos ingeniándonos para desplazarnos hacia ese lugar y picar algo mientras esperábamos la comida.
Nos comimos el queso. Hasta el día de hoy recuerdo la desesperación del chef y nuestras explicaciones acerca de las costumbres locales.`,
    questions: [
      {
        type: "mcq",
        question: "¿Cuándo se come el queso en Francia según la narradora?",
        options: [
          "Antes del primer plato",
          "Después del postre",
          "Durante el desayuno",
          "Solo en las reuniones de trabajo",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تبدأ المتحدثة بقولها إنهم في فرنسا يأكلون الجبن بعد الحلوى (después del postre).",
          es: "Al principio afirma: «En Francia comen el queso después del postre».",
          en: "She states right away that in France cheese is eaten after dessert.",
          fr: "Elle précise dès le début qu'en France on mange le fromage après le dessert.",
        },
      },
      {
        type: "fill",
        question: "En Argentina se sirve el queso antes de comer, como una _______.",
        answer: "picada",
        acceptedAnswers: ["picada"],
        maxWords: 3,
        explanation: {
          ar: "في الأرجنتين يُقدَّم قبل الأكل كمقبلات تُسمى «picada».",
          es: "En Argentina lo llaman «una picada».",
          en: "In Argentina it is called a 'picada'.",
          fr: "En Argentine, on appelle cela « una picada ».",
        },
      },
      {
        type: "true_false",
        question: "Cuando llegaron al restaurante en París, ya habían almorzado bien.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ كانوا طوال اليوم دون أكل وكانوا يشعرون بجوع شديد.",
          es: "Falso. Habían estado todo el día sin comer nada y tenían muchísima hambre.",
          en: "False. They hadn't eaten all day and were very hungry.",
          fr: "Faux. Ils n'avaient rien mangé de la journée et avaient très faim.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué les trajeron primero para beber en la gran sala?",
        options: ["Vino tinto", "Agua mineral", "Champán", "Cerveza artesanal"],
        correctIndex: 2,
        explanation: {
          ar: "أحضروا لهم الشامبانيا للشرب (nos traen el champán para beber).",
          es: "Les sirvieron champán mientras esperaban la comida.",
          en: "They were brought champagne to drink.",
          fr: "On leur a apporté du champagne à boire.",
        },
      },
      {
        type: "fill",
        question: "Cuando fuimos a París a _______, habíamos estado todo el día sin comer nada.",
        answer: "negociar",
        acceptedAnswers: ["negociar"],
        maxWords: 3,
        explanation: {
          ar: "سافروا إلى باريس للتفاوض (a negociar).",
          es: "El motivo del viaje era ir a «negociar».",
          en: "They went to Paris to negotiate ('a negociar').",
          fr: "Ils étaient allés à Paris pour négocier (« a negociar »).",
        },
      },
      {
        type: "true_false",
        question: "La mesa con quesos estaba justo en el centro de la habitación.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ كانت الطاولة في طرف بعيد جداً من القاعة (en un extremo bien alejado).",
          es: "Falso. Estaba «en un extremo bien alejado de la habitación».",
          en: "False. The cheese table was in a far corner of the room.",
          fr: "Faux. La table se trouvait à une extrémité très éloignée de la salle.",
        },
      },
      {
        type: "mcq",
        question: "¿Cómo reaccionó el chef cuando vio lo que habían hecho?",
        options: [
          "Se rió mucho con ellos",
          "Se mostró desesperado",
          "Les trajo más queso de inmediato",
          "No se dio cuenta de nada",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تذكر المتحدثة يأس الطاهي (la desesperación del chef) عندما أكلوا الجبن قبل الوجبة.",
          es: "Recuerda claramente «la desesperación del chef».",
          en: "She recalls the chef's despair ('la desesperación del chef').",
          fr: "Elle se souvient du désespoir du chef (« la desesperación del chef »).",
        },
      },
      {
        type: "fill",
        question: "Tuvimos que darle explicaciones acerca de las _______ locales.",
        answer: "costumbres",
        acceptedAnswers: ["costumbres"],
        maxWords: 3,
        explanation: {
          ar: "قدّموا تفسيرات حول العادات المحلية (costumbres locales).",
          es: "Habla de «nuestras explicaciones acerca de las costumbres locales».",
          en: "The missing word is 'costumbres' (customs).",
          fr: "Le mot manquant est « costumbres » (coutumes).",
        },
      },
      {
        type: "true_false",
        question: "La narradora todavía se acuerda de aquella anécdota con humor hoy en día.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ تقول «Hasta el día de hoy recuerdo...» وتضحك أثناء السرد.",
          es: "Verdadero. Dice: «Hasta el día de hoy recuerdo la desesperación del chef».",
          en: "True. She says she remembers it to this day.",
          fr: "Vrai. Elle s'en souvient encore aujourd'hui.",
        },
      },
    ],
  },
  {
    id: "list-a2-cafe-holanda",
    level: "A2",
    title: "El café «self-service» en Holanda",
    context: {
      ar: "موقف محرج لطالب في يومه الأول بجامعة نايميخن في هولندا عند أخذ القهوة",
      es: "Malentendido de un estudiante en su primer día en una universidad de Holanda",
      en: "A student's embarrassing misunderstanding on his first day at a Dutch university",
      fr: "Quiproquo d'un étudiant lors de son premier jour dans une université aux Pays-Bas",
    },
    durationLabel: "0:46",
    audioUrl: "/assets/aistudio/audio_2_A2_428fbaf1.mp3",
    transcript: `Era mi primer día de clases en la Universidad de Nijmegen, Holanda. Antes de ir a clase fui a tomar un café al bar de la facultad. Se trataba de un self-service y en la caja no había nadie.
Vi que sobre la mesita que había al lado de la caja había algunas monedas y creí que algún tonto las había dejado allí. Pues, ¿quién iba a pagar el café si no había nadie en la caja? Así que me serví el café en un vaso de papel y me senté tranquilamente, creyendo sin dudarlo lo más mínimo que todos hacían lo mismo.
Una vez sentado me di cuenta de que todas las personas que se llevaban un café iban dejando el dinero sobre la mesa, o dejaban la moneda y tomaban el cambio correspondiente. Me ruboricé, no sabía hacia dónde mirar; quería desaparecer, especialmente cuando vi de reojo que algunas personas me estaban observando y hablando de mí.`,
    questions: [
      {
        type: "mcq",
        question: "¿Dónde ocurre esta historia?",
        options: [
          "En una cafetería del aeropuerto de Ámsterdam",
          "En el bar de la facultad en la Universidad de Nijmegen",
          "En una biblioteca de Alemania",
          "En la residencia de estudiantes de Madrid",
        ],
        correctIndex: 1,
        explanation: {
          ar: "وقعت القصة في مقهى الكلية بجامعة نايميخن في هولندا.",
          es: "Ocurre en el bar de la facultad de la Universidad de Nijmegen, Holanda.",
          en: "It takes place at the faculty bar at the University of Nijmegen, Netherlands.",
          fr: "L'histoire se passe au bar de la faculté à l'Université de Nimègue, aux Pays-Bas.",
        },
      },
      {
        type: "true_false",
        question: "Había un empleado cobrando en la caja cuando entró el narrador.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يذكر أنه كان مقهى خدمة ذاتية ولم يكن هناك أحد عند الصندوق (en la caja no había nadie).",
          es: "Falso. Era un self-service y «en la caja no había nadie».",
          en: "False. It was self-service and there was nobody at the register.",
          fr: "Faux. C'était un self-service et il n'y avait personne à la caisse.",
        },
      },
      {
        type: "fill",
        question: "Sobre la mesita al lado de la caja había algunas _______.",
        answer: "monedas",
        acceptedAnswers: ["monedas"],
        maxWords: 3,
        explanation: {
          ar: "رأى بعض العملات المعدنية (algunas monedas) على الطاولة الصغيرة.",
          es: "Dice: «Vi que sobre la mesita... había algunas monedas».",
          en: "He saw some coins ('algunas monedas') on the small table.",
          fr: "Il a vu quelques pièces de monnaie (« algunas monedas »).",
        },
      },
      {
        type: "mcq",
        question: "¿Qué pensó al principio el estudiante sobre aquellas monedas?",
        options: [
          "Que eran propinas para el camarero",
          "Que alguien distraído las había olvidado allí",
          "Que eran falsas y no servían",
          "Que estaban allí para regalarlas",
        ],
        correctIndex: 1,
        explanation: {
          ar: "ظنّ أن شخصاً غافلاً قد تركها هناك (creí que algún tonto las había dejado allí).",
          es: "Pensó que «algún tonto las había dejado allí».",
          en: "He thought some careless person had left them behind.",
          fr: "Il a cru que quelqu'un les avait oubliées là par étourderie.",
        },
      },
      {
        type: "fill",
        question: "Se sirvió el café en un _______ y se sentó tranquilamente.",
        answer: "vaso de papel",
        acceptedAnswers: ["vaso de papel"],
        maxWords: 3,
        explanation: {
          ar: "سكب القهوة في كوب ورقي (vaso de papel).",
          es: "Exactamente: «me serví el café en un vaso de papel».",
          en: "He poured the coffee into a paper cup ('vaso de papel').",
          fr: "Il s'est servi le café dans un gobelet en carton (« vaso de papel »).",
        },
      },
      {
        type: "mcq",
        question: "¿Cómo pagaban realmente el café los demás clientes?",
        options: [
          "Con tarjeta en una máquina automática",
          "Al final del mes en la secretaría",
          "Dejando el dinero en la mesa y cogiendo el cambio si hacía falta",
          "El café era gratuito para todos los estudiantes",
        ],
        correctIndex: 2,
        explanation: {
          ar: "كان الزبائن يتركون النقود على الطاولة ويأخذون الباقي المناسب بأنفسهم.",
          es: "Iban dejando el dinero sobre la mesa y tomaban el cambio correspondiente.",
          en: "Customers left money on the table and took their own change.",
          fr: "Les clients laissaient l'argent sur la table et prenaient la monnaie correspondante.",
        },
      },
      {
        type: "true_false",
        question: "Al darse cuenta de su error, el protagonista sintió mucha vergüenza.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ قال «Me ruboricé... quería desaparecer» (احمرّ وجهي خجلاً وأردت الاختفاء).",
          es: "Verdadero. Dice: «Me ruboricé, no sabía hacia dónde mirar; quería desaparecer».",
          en: "True. He blushed and wanted to disappear.",
          fr: "Vrai. Il a rougi et voulait disparaître.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué empeoró aún más la incomodidad del narrador?",
        options: [
          "Se le derramó el café caliente encima",
          "Vio de reojo que otras personas lo miraban y hablaban de él",
          "Llegó tarde a su primera clase",
          "El profesor lo llamó delante de todos",
        ],
        correctIndex: 1,
        explanation: {
          ar: "لاحظ بطرف عينه أن بعض الأشخاص يراقبونه ويتحدثون عنه.",
          es: "Vio de reojo que «algunas personas me estaban observando y hablando de mí».",
          en: "He noticed out of the corner of his eye people watching and talking about him.",
          fr: "Il a vu du coin de l'œil des personnes l'observer et parler de lui.",
        },
      },
      {
        type: "true_false",
        question: "El narrador ya llevaba varios años estudiando en esa universidad.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ كان ذلك يومه الأول في الدراسة هناك (Era mi primer día de clases).",
          es: "Falso. Era su primer día de clases.",
          en: "False. It was his very first day of classes.",
          fr: "Faux. C'était son tout premier jour de cours.",
        },
      },
      {
        type: "fill",
        question: "Cuando entendió el sistema, el estudiante _______.",
        answer: "se ruborizó",
        acceptedAnswers: ["se ruborizó", "se ruborizo", "me ruboricé", "me ruborice"],
        maxWords: 3,
        explanation: {
          ar: "عبر عن خجله بقوله «Me ruboricé» (أو بصيغة الغائب: se ruborizó).",
          es: "El texto dice «Me ruboricé» (se puso rojo de vergüenza).",
          en: "He blushed ('se ruborizó' / 'me ruboricé').",
          fr: "Il a rougi (« se ruborizó »).",
        },
      },
    ],
  },
  {
    id: "list-a2-familia-foto",
    level: "A2",
    title: "Identificando a la familia en una fiesta",
    context: {
      ar: "حوار بين صديقتين للتعرف على أفراد العائلة من خلال الوصف الجسدي والمكان",
      es: "Conversación en la que una amiga presenta a varios familiares describiéndolos",
      en: "Conversation where a woman points out and describes her relatives",
      fr: "Conversation dans laquelle une amie décrit plusieurs membres de sa famille",
    },
    durationLabel: "0:33",
    audioUrl: "/assets/aistudio/audio_3_A2_cb63142f.mp3",
    transcript: `—Pues a ver que te explico. ¿Ves a ese señor alto tan gordito, el de la izquierda?
—Sí.
—Pues es mi padre.
—¡Ah! ¿Y la señora de pelo corto que baila con él es tu madre?
—No, es mi tía Pilar, la hermana de mi padre. Mi madre es esa señora rubia y delgada, la de gafas.
—Pues es muy guapa.
—Sí, es guapa, ¿verdad?
—Oye, ¿y quién es ese chico de la derecha?
—¿Quién, el rubio?
—Sí, ese, es muy atractivo.
—Es mi primo Víctor. Estudia en Alemania, pero ahora está aquí de vacaciones.
—Oye, ¿y dónde está tu hermana? No la veo.
—¿Paula? Está ahí enfrente con la niña. ¿La ves, la morena de pelo corto?
—Ah, sí, ya la veo.`,
    questions: [
      {
        type: "mcq",
        question: "¿Cómo es el padre de la chica que explica?",
        options: [
          "Bajo, rubio y con gafas",
          "Alto y gordito, situado a la izquierda",
          "Moreno, delgado y de pelo corto",
          "Joven y muy atractivo, a la derecha",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تصف والدها بأنه الرجل الطويل الممتلئ قليلاً الواقف على اليسار.",
          es: "Lo describe como «ese señor alto tan gordito, el de la izquierda».",
          en: "She describes him as the tall, chubby man on the left.",
          fr: "Elle le décrit comme le monsieur grand et un peu rond à gauche.",
        },
      },
      {
        type: "true_false",
        question: "La mujer de pelo corto que baila con su padre es su madre.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ بل هي عمتها بيلار، أخت والدها (mi tía Pilar, la hermana de mi padre).",
          es: "Falso. Es su tía Pilar, la hermana de su padre.",
          en: "False. She is her aunt Pilar, her father's sister.",
          fr: "Faux. C'est sa tante Pilar, la sœur de son père.",
        },
      },
      {
        type: "fill",
        question: "La madre de la chica es una señora rubia, delgada y lleva _______.",
        answer: "gafas",
        acceptedAnswers: ["gafas"],
        maxWords: 3,
        explanation: {
          ar: "الأم شقراء ونحيفة وترتدي نظارات (la de gafas).",
          es: "Dice: «Mi madre es esa señora rubia y delgada, la de gafas».",
          en: "Her mother wears glasses ('gafas').",
          fr: "Sa mère porte des lunettes (« gafas »).",
        },
      },
      {
        type: "mcq",
        question: "¿Quién es el chico rubio que está a la derecha?",
        options: [
          "Su hermano menor",
          "Un amigo de la universidad",
          "Su primo Víctor",
          "El marido de Paula",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تقول إنه ابن عمها فيكتور (Es mi primo Víctor).",
          es: "Responde: «Es mi primo Víctor».",
          en: "He is her cousin Víctor.",
          fr: "C'est son cousin Víctor.",
        },
      },
      {
        type: "fill",
        question: "Víctor estudia en _______, pero ahora está de vacaciones.",
        answer: "Alemania",
        acceptedAnswers: ["Alemania"],
        maxWords: 3,
        explanation: {
          ar: "فيكتور يدرس في ألمانيا (Estudia en Alemania).",
          es: "Dice exactamente: «Estudia en Alemania».",
          en: "Víctor studies in Germany ('Alemania').",
          fr: "Víctor étudie en Allemagne (« Alemania »).",
        },
      },
      {
        type: "true_false",
        question: "La amiga piensa que Víctor es muy atractivo.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ قالت الصديقة «Sí, ese, es muy atractivo».",
          es: "Verdadero. La amiga comenta: «Sí, ese, es muy atractivo».",
          en: "True. Her friend calls him very attractive.",
          fr: "Vrai. Son amie trouve qu'il est très séduisant.",
        },
      },
      {
        type: "mcq",
        question: "¿Dónde está Paula, la hermana, y cómo es?",
        options: [
          "A la izquierda, rubia y con pelo largo",
          "Enfrente con una niña, morena y de pelo corto",
          "Bailando con Víctor en el centro",
          "Sentada junto a su tía Pilar",
        ],
        correctIndex: 1,
        explanation: {
          ar: "باولا تقف في الأمام مع الطفلة، وهي سمراء ذات شعر قصير.",
          es: "Está «ahí enfrente con la niña» y es «la morena de pelo corto».",
          en: "Paula is across the way with the little girl, brunette with short hair.",
          fr: "Paula est en face avec la petite fille, brune aux cheveux courts.",
        },
      },
      {
        type: "fill",
        question: "La tía Pilar es la _______ de mi padre.",
        answer: "hermana",
        acceptedAnswers: ["hermana"],
        maxWords: 3,
        explanation: {
          ar: "العمّة بيلار هي أخت الأب (la hermana de mi padre).",
          es: "Aclara: «es mi tía Pilar, la hermana de mi padre».",
          en: "Aunt Pilar is her father's sister ('hermana').",
          fr: "La tante Pilar est la sœur (« hermana ») de son père.",
        },
      },
      {
        type: "true_false",
        question: "Al final del diálogo, la amiga no logra ver a Paula.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ في النهاية تقول الصديقة «Ah, sí, ya la veo» (نعم، أراها الآن).",
          es: "Falso. Termina diciendo: «Ah, sí, ya la veo».",
          en: "False. At the end she says 'Ah, sí, ya la veo' (Yes, I see her now).",
          fr: "Faux. À la fin, elle dit « Ah, sí, ya la veo ».",
        },
      },
    ],
  },
  {
    id: "list-a2-cursos",
    level: "A2",
    title: "Planes de cursos y tiempo libre",
    context: {
      ar: "حوار حول الرغبة في التسجيل بدورات جديدة: التصوير الفوتوغرافي والفن ورقص التانغو",
      es: "Diálogo sobre matricularse en cursos de fotografía, arte y baile",
      en: "Dialogue about signing up for photography, art, and tango classes",
      fr: "Dialogue sur l'inscription à des cours de photographie, d'art et de tango",
    },
    durationLabel: "0:49",
    audioUrl: "/assets/aistudio/audio_4_A2_75e259b4.mp3",
    transcript: `—¿Sabes qué? Creo que me voy a matricular en algo. Tanto trabajar y trabajar, quiero hacer algo diferente.
—¿Como qué?
—Pues mira, yo siempre quise aprender fotografía, y como ahora tengo una cámara nueva, pues creo que es el momento de empezar.
—Ah, pues si te apuntas a algún curso ya me contarás.
—Sí, claro. Pero además quiero aprender arte.
—¿Arte? ¿Y eso?
—Sí, bueno, las cosas básicas sobre estilos, movimientos... Estoy harta de visitar lugares y no saber si son barrocos o góticos o...
—Bueno, eso le pasa a mucha gente.
—Sí, pero a mí me gusta saber esas cosas. Y ¿sabes?, también estoy pensando en meterme en una academia de baile o algo así y aprender a bailar.
—¿Qué dices? ¿Estás loca? Pero si tú ya bailas muy bien.
—No, lo que quiero hacer es aprender a bailar el tango.
—Ah, el tango es muy lindo.
—Sí, pero tiene que ser muy difícil.`,
    questions: [
      {
        type: "mcq",
        question: "¿Por qué quiere la mujer matricularse en algún curso?",
        options: [
          "Porque perdió su empleo hace poco",
          "Porque trabaja mucho y quiere hacer algo diferente",
          "Porque necesita créditos para la universidad",
          "Porque su amigo se lo pidió",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تقول إنها تعمل كثيراً وتريد القيام بشيء مختلف (Tanto trabajar y trabajar, quiero hacer algo diferente).",
          es: "Dice: «Tanto trabajar y trabajar, quiero hacer algo diferente».",
          en: "She says she works too much and wants to do something different.",
          fr: "Elle travaille énormément et veut faire quelque chose de différent.",
        },
      },
      {
        type: "fill",
        question: "Quiere aprender fotografía porque ahora tiene una _______ nueva.",
        answer: "cámara",
        acceptedAnswers: ["cámara", "camara"],
        maxWords: 3,
        explanation: {
          ar: "لديها الآن كاميرا جديدة (una cámara nueva).",
          es: "Explica: «como ahora tengo una cámara nueva, pues creo que es el momento de empezar».",
          en: "She now has a new camera ('cámara').",
          fr: "Elle a maintenant un nouvel appareil photo (« cámara »).",
        },
      },
      {
        type: "true_false",
        question: "Es la primera vez en su vida que se interesa por la fotografía.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تقول إنها لطالما أرادت تعلم التصوير الفوتوغرافي (siempre quise aprender fotografía).",
          es: "Falso. Dice «yo siempre quise aprender fotografía».",
          en: "False. She says she has always wanted to learn photography.",
          fr: "Faux. Elle dit qu'elle a toujours voulu apprendre la photographie.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué le molesta cuando visita monumentos o lugares turísticos?",
        options: [
          "Que las entradas sean muy caras",
          "No distinguir si los estilos son barrocos o góticos",
          "Que haya demasiados turistas",
          "Que no le dejen sacar fotos",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تقول إنها سئمت من زيارة الأماكن دون معرفة إن كانت على الطراز الباروكي أو القوطي.",
          es: "Está harta de visitar lugares «y no saber si son barrocos o góticos».",
          en: "She is tired of visiting places and not knowing if they are Baroque or Gothic.",
          fr: "Elle en a assez de visiter des lieux sans savoir s'ils sont baroques ou gothiques.",
        },
      },
      {
        type: "true_false",
        question: "El amigo opina que ella no sabe bailar nada bien.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يتفاجأ الصديق قائلاً «Pero si tú ya bailas muy bien» (أنتِ أصلاً ترقصين جيداً).",
          es: "Falso. Él le dice: «Pero si tú ya bailas muy bien».",
          en: "False. Her friend says she already dances very well.",
          fr: "Faux. Son ami lui répond qu'elle danse déjà très bien.",
        },
      },
      {
        type: "fill",
        question: "Está pensando en meterse en una academia para aprender a bailar el _______.",
        answer: "tango",
        acceptedAnswers: ["tango"],
        maxWords: 3,
        explanation: {
          ar: "تريد تحديداً تعلم رقص التانغو (el tango).",
          es: "Aclara: «lo que quiero hacer es aprender a bailar el tango».",
          en: "She specifically wants to learn tango.",
          fr: "Elle veut apprendre à danser le tango.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué piensa el hombre sobre el tango?",
        options: [
          "Que es aburrido y antiguo",
          "Que es muy lindo",
          "Que es demasiado caro",
          "Que es igual que la salsa",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يعلّق الرجل بقوله «Ah, el tango es muy lindo».",
          es: "El hombre responde: «Ah, el tango es muy lindo».",
          en: "He says that tango is very lovely ('muy lindo').",
          fr: "Il dit que le tango est très joli (« muy lindo »).",
        },
      },
      {
        type: "fill",
        question: "Ella quiere aprender cosas básicas de arte sobre estilos y _______.",
        answer: "movimientos",
        acceptedAnswers: ["movimientos"],
        maxWords: 3,
        explanation: {
          ar: "تريد تعلم الأساسيات عن الأساليب والحركات الفنية (estilos, movimientos).",
          es: "Menciona: «las cosas básicas sobre estilos, movimientos».",
          en: "The missing word is 'movimientos' (movements).",
          fr: "Le mot manquant est « movimientos » (mouvements).",
        },
      },
      {
        type: "true_false",
        question: "La mujer cree que aprender tango debe ser muy difícil.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ تختم بقولها «Sí, pero tiene que ser muy difícil».",
          es: "Verdadero. Termina diciendo: «Sí, pero tiene que ser muy difícil».",
          en: "True. She says it must be very difficult.",
          fr: "Vrai. Elle conclut que cela doit être très difficile.",
        },
      },
    ],
  },
  {
    id: "list-a2-almodovar",
    level: "A2",
    title: "Estreno de «Los amantes pasajeros» de Almodóvar",
    context: {
      ar: "خبر ثقافي حول عرض فيلم المخرج بيدرو ألمودوبار الجديد في بلدته الأم ومدريد",
      es: "Noticia cultural sobre el estreno de una película de Pedro Almodóvar",
      en: "Cultural news item about the premiere of a Pedro Almodóvar film",
      fr: "Actualité culturelle sur la sortie d'un film de Pedro Almodóvar",
    },
    durationLabel: "0:31",
    audioUrl: "/assets/aistudio/audio_5_A2_e102a6e7.mp3",
    transcript: `«Los amantes pasajeros», la última película del director manchego Pedro Almodóvar, se estrenará el próximo viernes en su pueblo natal, Calzada de Calatrava, a la vez que se estrena en Madrid.
El Centro Cultural Rafael Serrano acogerá el estreno, organizado por la asociación cultural en su sede.
La película, además de poder verse el próximo día 8, se exhibirá durante cinco días más los dos fines de semana siguientes a su primera proyección.`,
    questions: [
      {
        type: "mcq",
        question: "¿Cómo se titula la última película de Pedro Almodóvar mencionada en la noticia?",
        options: [
          "Volver al pueblo",
          "Los amantes pasajeros",
          "Viajeros en Madrid",
          "Noches manchegas",
        ],
        correctIndex: 1,
        explanation: {
          ar: "عنوان الفيلم هو «Los amantes pasajeros».",
          es: "La noticia comienza citando el título: «Los amantes pasajeros».",
          en: "The film is titled 'Los amantes pasajeros'.",
          fr: "Le film s'intitule « Los amantes pasajeros ».",
        },
      },
      {
        type: "fill",
        question: "El pueblo natal del director se llama _______ de Calatrava.",
        answer: "Calzada",
        acceptedAnswers: ["Calzada"],
        maxWords: 3,
        explanation: {
          ar: "مسقط رأس المخرج هو «Calzada de Calatrava».",
          es: "Dice: «en su pueblo natal, Calzada de Calatrava».",
          en: "His hometown is Calzada de Calatrava.",
          fr: "Son village natal s'appelle Calzada de Calatrava.",
        },
      },
      {
        type: "true_false",
        question: "La película se estrenará primero en Madrid y un mes después en el pueblo.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ سيُعرض الفيلم يوم الجمعة المقبل في بلدته بالتزامن مع عرضه في مدريد (a la vez que se estrena en Madrid).",
          es: "Falso. Se estrena en su pueblo «a la vez que se estrena en Madrid».",
          en: "False. It premieres in his hometown at the same time as in Madrid.",
          fr: "Faux. Le film sort dans son village en même temps qu'à Madrid.",
        },
      },
      {
        type: "mcq",
        question: "¿Dónde tendrá lugar la proyección en el pueblo?",
        options: [
          "En el Ayuntamiento",
          "En el Centro Cultural Rafael Serrano",
          "En el Teatro Cervantes",
          "En la plaza principal",
        ],
        correctIndex: 1,
        explanation: {
          ar: "سيستضيف المركز الثقافي رافائيل سيرانو العرض الأول.",
          es: "Indica que «El Centro Cultural Rafael Serrano acogerá el estreno».",
          en: "The Rafael Serrano Cultural Center will host the premiere.",
          fr: "Le Centre Culturel Rafael Serrano accueillera la première.",
        },
      },
      {
        type: "fill",
        question: "El evento está organizado por la _______ en su sede.",
        answer: "asociación cultural",
        acceptedAnswers: ["asociación cultural", "asociacion cultural"],
        maxWords: 3,
        explanation: {
          ar: "الحدث من تنظيم الجمعية الثقافية (la asociación cultural).",
          es: "Dice: «organizado por la asociación cultural en su sede».",
          en: "It is organized by the cultural association ('asociación cultural').",
          fr: "L'événement est organisé par l'association culturelle (« asociación cultural »).",
        },
      },
      {
        type: "true_false",
        question: "El primer día en que podrá verse la película es el próximo día 8.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ يذكر الخبر أنه يمكن مشاهدته في اليوم الثامن المقبل (el próximo día 8).",
          es: "Verdadero. Dice que podrá verse «el próximo día 8».",
          en: "True. It can be seen on the upcoming 8th.",
          fr: "Vrai. Le film pourra être vu le 8 prochain.",
        },
      },
      {
        type: "mcq",
        question: "¿Cuántos días más se exhibirá la película después del estreno?",
        options: [
          "Dos días más",
          "Tres días más",
          "Cinco días más",
          "Diez días más",
        ],
        correctIndex: 2,
        explanation: {
          ar: "سيُعرض لمدة خمسة أيام إضافية خلال عطلتي نهاية الأسبوع التاليتين.",
          es: "Se exhibirá «durante cinco días más los dos fines de semana siguientes».",
          en: "It will be shown for five more days over the following two weekends.",
          fr: "Il sera projeté pendant cinq jours supplémentaires les deux week-ends suivants.",
        },
      },
      {
        type: "true_false",
        question: "Pedro Almodóvar es un director de origen manchego.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ تصفه النشرة بأنه المخرج المنشي (el director manchego).",
          es: "Verdadero. Lo presenta como «el director manchego Pedro Almodóvar».",
          en: "True. He is described as 'el director manchego'.",
          fr: "Vrai. Il est présenté comme le réalisateur manchego.",
        },
      },
    ],
  },
  {
    id: "list-a2-medico-estomago",
    level: "A2",
    title: "Consulta médica y dolor de estómago",
    context: {
      ar: "حوار حول الذهاب إلى الطبيب بسبب ألم في المعدة ناتج عن تناول حبوب قوية للأسنان",
      es: "Diálogo sobre una visita al médico por un dolor de estómago causado por pastillas",
      en: "Dialogue about going to the doctor due to stomach pain caused by strong medication",
      fr: "Dialogue sur une visite chez le médecin pour des maux d'estomac dus à des médicaments",
    },
    durationLabel: "0:30",
    audioUrl: "/assets/aistudio/audio_6_A2_9d05ef0a.mp3",
    transcript: `—Tengo que ir esta mañana al médico.
—¿Qué te pasa? ¿Te han vuelto a doler las muelas esta noche?
—No, ya hace tiempo que no me duelen, porque tomo unas pastillas muy fuertes que me han afectado al estómago y por las mañanas me duele mucho.
—Eso me pasó a mí cuando tuve problemas con la espalda; pero si tomas un protector de estómago, normalmente no duele.`,
    questions: [
      {
        type: "mcq",
        question: "¿Cuándo tiene que ir al médico la mujer?",
        options: [
          "Esta mañana",
          "Esta tarde",
          "Mañana por la noche",
          "El próximo lunes",
        ],
        correctIndex: 0,
        explanation: {
          ar: "تقول في الجملة الأولى إنها مضطرة للذهاب إلى الطبيب هذا الصباح (esta mañana).",
          es: "Comienza diciendo: «Tengo que ir esta mañana al médico».",
          en: "She has to go to the doctor this morning.",
          fr: "Elle doit aller chez le médecin ce matin.",
        },
      },
      {
        type: "true_false",
        question: "La mujer va al médico porque anoche le dolieron mucho las muelas.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تؤكد أن أضراسها لم تعد تؤلمها منذ مدة، بل مشكلتها الآن في المعدة.",
          es: "Falso. Responde que ya hace tiempo que no le duelen las muelas.",
          en: "False. Her teeth haven't hurt in a while; her stomach hurts.",
          fr: "Faux. Elle n'a plus mal aux dents depuis longtemps ; c'est son estomac qui lui fait mal.",
        },
      },
      {
        type: "fill",
        question: "Toma unas _______ muy fuertes que le han afectado al estómago.",
        answer: "pastillas",
        acceptedAnswers: ["pastillas"],
        maxWords: 3,
        explanation: {
          ar: "تتناول أقراصاً دوائية قوية جداً (unas pastillas muy fuertes).",
          es: "Dice: «tomo unas pastillas muy fuertes que me han afectado al estómago».",
          en: "She takes very strong pills ('pastillas').",
          fr: "Elle prend des comprimés (« pastillas ») très forts.",
        },
      },
      {
        type: "mcq",
        question: "¿En qué momento del día le duele mucho el estómago?",
        options: [
          "Después de cenar",
          "Por las mañanas",
          "A mediodía",
          "Durante toda la noche",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يؤلمها بطنها كثيراً في الصباح (por las mañanas me duele mucho).",
          es: "Explica: «por las mañanas me duele mucho».",
          en: "Her stomach hurts a lot in the mornings.",
          fr: "Elle a très mal à l'estomac le matin.",
        },
      },
      {
        type: "fill",
        question: "El amigo tuvo una experiencia parecida cuando tuvo problemas con la _______.",
        answer: "espalda",
        acceptedAnswers: ["espalda"],
        maxWords: 3,
        explanation: {
          ar: "حدث له الأمر نفسه عندما كانت لديه مشاكل في الظهر (la espalda).",
          es: "Cuenta: «cuando tuve problemas con la espalda».",
          en: "He had back ('espalda') problems.",
          fr: "Il a eu des problèmes de dos (« espalda »).",
        },
      },
      {
        type: "true_false",
        question: "El amigo nunca ha tenido problemas de estómago por tomar medicamentos.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يقول «Eso me pasó a mí» أي أن الشيء نفسه حدث له.",
          es: "Falso. Dice que a él le pasó exactamente lo mismo.",
          en: "False. The exact same thing happened to him.",
          fr: "Faux. La même chose lui est arrivée.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué consejo le da el hombre para evitar el dolor?",
        options: [
          "Dejar de comer por la mañana",
          "Tomar un protector de estómago",
          "Beber leche caliente antes de dormir",
          "Ir a urgencias inmediatamente",
        ],
        correctIndex: 1,
        explanation: {
          ar: "ينصحها بأخذ دواء واقٍ للمعدة (un protector de estómago).",
          es: "Le aconseja: «si tomas un protector de estómago, normalmente no duele».",
          en: "He advises taking a stomach protector.",
          fr: "Il lui conseille de prendre un protecteur gastrique.",
        },
      },
      {
        type: "true_false",
        question: "Según el hombre, con un protector de estómago normalmente deja de doler.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ يقول في النهاية «normalmente no duele».",
          es: "Verdadero. Afirma que así normalmente no duele.",
          en: "True. He says it normally doesn't hurt if you take one.",
          fr: "Vrai. Il dit qu'avec cela, on n'a normalement pas mal.",
        },
      },
    ],
  },
  {
    id: "list-a2-salamanca",
    level: "A2",
    title: "Descubriendo la ciudad de Salamanca",
    context: {
      ar: "حوار وصفي عن مدينة سالامانكا الإسبانية وجامعتها ومعالمها وسكانها",
      es: "Entrevista descriptiva sobre la ciudad de Salamanca, su ambiente y sus monumentos",
      en: "Descriptive dialogue about the city of Salamanca, its university life, and monuments",
      fr: "Entretien descriptif sur la ville de Salamanque, ses monuments et ses habitants",
    },
    durationLabel: "1:34",
    audioUrl: "/assets/aistudio/audio_7_A2_c3142411.mp3",
    transcript: `—Salamanca... ¿Y cómo es Salamanca?
—Salamanca, la ciudad donde está la conocida universidad del mismo nombre, es una ciudad viva y tranquila, antigua y, sin embargo, moderna.
—¿Antigua y, sin embargo, moderna?
—Sí. Es antigua porque hay edificios que tienen muchos años y, a la vez, es moderna porque en ella viven muchos jóvenes universitarios que la mantienen activa día y noche.
—¿Qué podemos hacer un fin de semana en Salamanca?
—Pues en un fin de semana puedes visitar sus iglesias, sus colegios, sus monumentos, sus palacios...
—España tiene ciudades con catedrales muy bonitas. ¿Tiene catedral Salamanca?
—Sí. Además, no solo tiene una catedral: Salamanca tiene dos catedrales.
—Y para terminar, ¿cómo son los habitantes de Salamanca?
—Pues los habitantes de Salamanca son muy sociables. Viven en la calle y, por eso, esta ciudad universitaria tan importante es también un lugar perfecto para vivir y para ser feliz.`,
    questions: [
      {
        type: "mcq",
        question: "¿Por qué institución famosa es conocida Salamanca?",
        options: [
          "Por su aeropuerto internacional",
          "Por su conocida universidad",
          "Por sus playas",
          "Por sus fábricas de coches",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تشتهر المدينة بجامعتها المعروفة التي تحمل الاسم نفسه.",
          es: "Es «la ciudad donde está la conocida universidad del mismo nombre».",
          en: "It is famous for its well-known university.",
          fr: "Elle est connue pour sa célèbre université.",
        },
      },
      {
        type: "true_false",
        question: "Según la hablante, Salamanca es una ciudad aburrida y sin jóvenes.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تصفها بأنها مدينة حيوية وهادئة ويعيش فيها كثير من الشباب الجامعيين الذين يبقونها نشيطة ليلاً ونهاراً.",
          es: "Falso. Es una ciudad viva y en ella viven muchos jóvenes universitarios que la mantienen activa.",
          en: "False. It is lively with many university students keeping it active day and night.",
          fr: "Faux. C'est une ville vivante où résident de nombreux jeunes étudiants.",
        },
      },
      {
        type: "fill",
        question: "Es antigua porque hay _______ que tienen muchos años.",
        answer: "edificios",
        acceptedAnswers: ["edificios"],
        maxWords: 3,
        explanation: {
          ar: "هي قديمة لأن فيها مبانٍ عمرها سنوات كثيرة (edificios).",
          es: "Explica: «Es antigua porque hay edificios que tienen muchos años».",
          en: "It has very old buildings ('edificios').",
          fr: "Elle possède des bâtiments (« edificios ») très anciens.",
        },
      },
      {
        type: "mcq",
        question: "¿Quiénes mantienen Salamanca activa día y noche?",
        options: [
          "Los turistas extranjeros",
          "Los jóvenes universitarios",
          "Los comerciantes del puerto",
          "Los músicos ambulantes",
        ],
        correctIndex: 1,
        explanation: {
          ar: "الشباب الجامعيون (jóvenes universitarios) هم من يبقونها نشيطة ليلاً ونهاراً.",
          es: "Los «muchos jóvenes universitarios que la mantienen activa día y noche».",
          en: "The many young university students.",
          fr: "Les nombreux jeunes étudiants universitaires.",
        },
      },
      {
        type: "true_false",
        question: "Un fin de semana se pueden visitar iglesias, colegios, monumentos y palacios.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ تذكر هذه الأماكن الأربعة حرفياً لزيارتها في عطلة نهاية الأسبوع.",
          es: "Verdadero. Enumera exactamente «sus iglesias, sus colegios, sus monumentos, sus palacios».",
          en: "True. She lists churches, colleges, monuments, and palaces.",
          fr: "Vrai. Elle cite les églises, les collèges, les monuments et les palais.",
        },
      },
      {
        type: "fill",
        question: "Salamanca no tiene solo una catedral, tiene _______.",
        answer: "dos catedrales",
        acceptedAnswers: ["dos catedrales", "dos", "2"],
        maxWords: 3,
        explanation: {
          ar: "في سالامانكا كاتدرائيتان اثنتان (dos catedrales).",
          es: "Sorprende diciendo: «Salamanca tiene dos catedrales».",
          en: "Salamanca has two cathedrals ('dos catedrales').",
          fr: "Salamanque possède deux cathédrales (« dos catedrales »).",
        },
      },
      {
        type: "mcq",
        question: "¿Cómo describe a los habitantes de Salamanca?",
        options: [
          "Tímidos y solitarios",
          "Muy sociables",
          "Demasiado apresurados",
          "Serios y formales",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تصف السكان بأنهم اجتماعيون جداً (muy sociables) ويقضون وقتهم في الشارع.",
          es: "Afirma: «los habitantes de Salamanca son muy sociables».",
          en: "She describes them as very sociable.",
          fr: "Elle les décrit comme très sociables.",
        },
      },
      {
        type: "fill",
        question: "Los habitantes son sociables y viven en la _______.",
        answer: "calle",
        acceptedAnswers: ["calle"],
        maxWords: 3,
        explanation: {
          ar: "تقول إنهم يعيشون في الشارع (Viven en la calle) لكثرة تواصلهم الاجتماعي.",
          es: "Dice: «Viven en la calle».",
          en: "They spend their social life outdoors in the street ('calle').",
          fr: "Ils vivent dans la rue (« calle »).",
        },
      },
      {
        type: "true_false",
        question: "La hablante considera que Salamanca es antigua y moderna al mismo tiempo.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ تصفها بأنها قديمة ومع ذلك حديثة (antigua y, sin embargo, moderna).",
          es: "Verdadero. Combina la historia de sus edificios con la modernidad universitaria.",
          en: "True. She emphasizes both its ancient and modern sides.",
          fr: "Vrai. Elle est à la fois ancienne et moderne.",
        },
      },
      {
        type: "mcq",
        question: "¿Con qué idea concluye la descripción de Salamanca?",
        options: [
          "Que es demasiado cara para los estudiantes",
          "Que es un lugar perfecto para vivir y para ser feliz",
          "Que hace demasiado frío todo el año",
          "Que solo merece la pena ir en verano",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تختم بأنها مكان مثالي للعيش وللسعادة (un lugar perfecto para vivir y para ser feliz).",
          es: "Concluye diciendo que es «un lugar perfecto para vivir y para ser feliz».",
          en: "She concludes it is a perfect place to live and be happy.",
          fr: "Elle conclut que c'est un endroit parfait pour vivre et être heureux.",
        },
      },
    ],
  },
  {
    id: "list-a2-dia-manuel",
    level: "A2",
    title: "Un día normal en la vida de Manuel",
    context: {
      ar: "مقابلة مع مانويل يحكي فيها روتينه اليومي من الصباح حتى المساء",
      es: "Entrevista a Manuel sobre su rutina diaria, su transporte y su horario laboral",
      en: "Interview with Manuel about his daily routine, commute, and workday",
      fr: "Entretien avec Manuel sur sa routine quotidienne, ses trajets et son travail",
    },
    durationLabel: "1:31",
    audioUrl: "/assets/aistudio/audio_8_A2_5bd5557e.mp3",
    transcript: `Un día normal.
—Hola, Manuel. ¿Qué haces cada día?
—Me levanto muy temprano, a las siete de la mañana. Después de desayunar, dejo a mi hijo en el colegio y voy al trabajo.
—¿Y qué medio de transporte utilizas? ¿Coche? ¿Autobús?
—Como vivo en un barrio que está mal comunicado, lejos del centro, cojo el coche.
—¿Y cuánto tardas en llegar al trabajo?
—Cincuenta minutos, casi una hora. Mientras conduzco, escucho música y noticias.
—¿Y qué haces a mediodía?
—Pues en diez o quince minutos como un bocadillo en mi mesa de trabajo mientras termino de leer el correo electrónico.
—¿Y por la tarde?
—Por la tarde, cansado, cojo de nuevo el coche para volver a casa. En la carretera me encuentro con otros muchos trabajadores, también cansados, que regresan a casa. A veces, mientras conduzco, suena el teléfono móvil: es mi mujer, que me llama para preguntarme qué quiero cenar.`,
    questions: [
      {
        type: "mcq",
        question: "¿A qué hora se levanta Manuel cada día?",
        options: [
          "A las seis de la mañana",
          "A las siete de la mañana",
          "A las ocho de la mañana",
          "A las ocho y media",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يستيقظ مانويل مبكراً جداً في السابعة صباحاً (a las siete de la mañana).",
          es: "Dice: «Me levanto muy temprano, a las siete de la mañana».",
          en: "Manuel gets up at 7:00 a.m.",
          fr: "Manuel se lève à sept heures du matin.",
        },
      },
      {
        type: "true_false",
        question: "Antes de ir al trabajo, Manuel lleva a su hijo al colegio.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ بعد الإفطار يوصل ابنه إلى المدرسة ثم يذهب إلى العمل.",
          es: "Verdadero. «Después de desayunar, dejo a mi hijo en el colegio y voy al trabajo».",
          en: "True. After breakfast he drops his son off at school before going to work.",
          fr: "Vrai. Après le petit-déjeuner, il dépose son fils à l'école.",
        },
      },
      {
        type: "mcq",
        question: "¿Por qué va Manuel en coche y no en transporte público?",
        options: [
          "Porque el autobús es demasiado caro",
          "Porque vive en un barrio mal comunicado y lejos del centro",
          "Porque transporta material pesado",
          "Porque trabaja a solo cinco minutos",
        ],
        correctIndex: 1,
        explanation: {
          ar: "لأنه يسكن في حي ضعيف المواصلات وبعيد عن المركز (mal comunicado, lejos del centro).",
          es: "Explica: «Como vivo en un barrio que está mal comunicado, lejos del centro, cojo el coche».",
          en: "Because he lives far from the center in a poorly connected neighborhood.",
          fr: "Parce qu'il habite un quartier mal desservi et loin du centre.",
        },
      },
      {
        type: "fill",
        question: "Tarda en llegar al trabajo _______ minutos, casi una hora.",
        answer: "cincuenta",
        acceptedAnswers: ["cincuenta", "50"],
        maxWords: 3,
        explanation: {
          ar: "يستغرق للوصول إلى عمله خمسين دقيقة (cincuenta minutos).",
          es: "Responde: «Cincuenta minutos, casi una hora».",
          en: "His commute takes fifty ('cincuenta') minutes.",
          fr: "Le trajet dure cinquante (« cincuenta ») minutes.",
        },
      },
      {
        type: "true_false",
        question: "Durante el trayecto en coche escucha música y noticias.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ يستمع أثناء القيادة إلى الموسيقى والأخبار (escucho música y noticias).",
          es: "Verdadero. Dice: «Mientras conduzco, escucho música y noticias».",
          en: "True. He listens to music and news while driving.",
          fr: "Vrai. En conduisant, il écoute de la musique et les informations.",
        },
      },
      {
        type: "fill",
        question: "A mediodía come un _______ en diez o quince minutos.",
        answer: "bocadillo",
        acceptedAnswers: ["bocadillo"],
        maxWords: 3,
        explanation: {
          ar: "يتناول شطيرة سريعة (un bocadillo) في 10 أو 15 دقيقة على مكتبه.",
          es: "Cuenta: «en diez o quince minutos como un bocadillo en mi mesa de trabajo».",
          en: "He eats a sandwich ('bocadillo') at his desk.",
          fr: "Il mange un sandwich (« bocadillo ») à son bureau.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué hace mientras almuerza en su mesa de trabajo?",
        options: [
          "Lee el periódico impreso",
          "Habla por teléfono con su mujer",
          "Termina de leer el correo electrónico",
          "Sale a dar un paseo",
        ],
        correctIndex: 2,
        explanation: {
          ar: "ينهي قراءة بريده الإلكتروني أثناء تناول الشطيرة.",
          es: "Come «mientras termino de leer el correo electrónico».",
          en: "He finishes reading his email while eating.",
          fr: "Il finit de lire ses e-mails en mangeant.",
        },
      },
      {
        type: "true_false",
        question: "A la vuelta por la tarde, la carretera suele estar completamente vacía.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يقابل في الطريق الكثير من العمال الآخرين العائدين إلى منازلهم.",
          es: "Falso. Se encuentra «con otros muchos trabajadores, también cansados».",
          en: "False. He runs into many other tired commuters heading home.",
          fr: "Faux. Il croise beaucoup d'autres travailleurs qui rentrent chez eux.",
        },
      },
      {
        type: "fill",
        question: "Su _______ lo llama a veces al móvil mientras conduce de regreso.",
        answer: "mujer",
        acceptedAnswers: ["mujer", "esposa"],
        maxWords: 3,
        explanation: {
          ar: "تتصل به زوجته (mi mujer) أحياناً على هاتفه المحمول.",
          es: "Dice: «es mi mujer, que me llama».",
          en: "His wife ('mujer') sometimes calls him on his mobile.",
          fr: "Sa femme (« mujer ») l'appelle parfois sur son portable.",
        },
      },
      {
        type: "mcq",
        question: "¿Para qué lo llama su mujer cuando vuelve del trabajo?",
        options: [
          "Para pedirle que pase por el supermercado",
          "Para preguntarle qué quiere cenar",
          "Para recordarle recoger a su hijo",
          "Para decirle que llegará tarde",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تتصل لتسأله ماذا يريد أن يتناول على العشاء (para preguntarme qué quiero cenar).",
          es: "Le llama «para preguntarme qué quiero cenar».",
          en: "She calls to ask what he wants for dinner.",
          fr: "Elle l'appelle pour lui demander ce qu'il veut dîner.",
        },
      },
    ],
  },
  {
    id: "list-b1-viaje-andalucia",
    level: "B1",
    title: "Llamada desde Andalucía: Córdoba, Granada y Sevilla",
    context: {
      ar: "مكالمة بين أم وابنتها ديانا تحكي فيها تفاصيل رحلتها السياحية في الأندلس",
      es: "Conversación telefónica entre madre e hija sobre un viaje por Andalucía",
      en: "Phone call between mother and daughter Diana about an Andalusian trip",
      fr: "Appel entre une mère et sa fille Diana à propos d'un voyage en Andalousie",
    },
    durationLabel: "1:22",
    audioUrl: "/assets/aistudio/audio_2_B1_8926636c.mp3",
    transcript: `—¿Diana? ¿Qué tal estás, hija?
—Muy bien, lo estamos pasando estupendamente.
—¿Desde dónde me llamas?
—Desde Sevilla.
—¿Y qué tal?
—Nos encanta, es una ciudad preciosa, como tú me dijiste.
—Sí, ¿verdad? Oye, ¿y qué habéis hecho?
—Pues el jueves dormimos en Córdoba. Como llegamos de Madrid bastante tarde, dejamos las maletas en el hotel y salimos a cenar para acostarnos pronto y poder madrugar al día siguiente. Cenamos en una terraza muy bonita: un gazpacho y unos pescaditos buenísimos.
—¿Y cuántos días estuvisteis en Córdoba?
—Solo uno, el viernes, pero tuvimos tiempo de ver muchas cosas: dimos un paseo por la judería, vimos la Mezquita...
—Mmm, ya veo que estáis aprovechando muy bien el tiempo. ¿Y dónde más habéis estado?
—Pues al día siguiente salimos muy temprano hacia Granada y pasamos otro día entero allí.
—¡Ay, en Granada! Me acuerdo de la última vez que estuve allí con tu padre. ¿Os gustó?
—Ya lo creo. Por la mañana recorrimos la zona vieja y por la tarde visitamos la Alhambra. A Miguel le ha encantado; dice que ha sido lo más bonito del viaje hasta ahora.
—Mmm, pues todavía no ha visto Sevilla, ¿no? ¿Cuándo habéis llegado?
—Ayer por la mañana. Ya hemos visto un poco: hoy hemos dado un paseo por el barrio de Santa Cruz y hemos hecho un montón de fotos.
—¡Qué bien! ¿Y la catedral? ¿Habéis visto la catedral?
—Claro, mamá, la vimos ayer y subimos a la Giralda para ver la ciudad desde arriba.
—¿Y hasta cuándo vais a quedaros allí?
—Miguel quiere pasar otro día más y luego seguramente iremos...`,
    questions: [
      {
        type: "mcq",
        question: "¿Desde qué ciudad llama Diana a su madre?",
        options: ["Madrid", "Córdoba", "Granada", "Sevilla"],
        correctIndex: 3,
        explanation: {
          ar: "تجيب ديانا بأنها تتصل من إشبيلية (Desde Sevilla).",
          es: "Al comienzo responde directamente: «Desde Sevilla».",
          en: "She tells her mother she is calling from Seville.",
          fr: "Elle répond dès le début qu'elle appelle depuis Séville.",
        },
      },
      {
        type: "true_false",
        question: "El jueves por la noche llegaron temprano a Córdoba desde Madrid.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ وصلوا من مدريد متأخرين نسبياً (bastante tarde)، فتركوا حقائبهم وخرجوا للعشاء ثم للنوم مبكراً.",
          es: "Falso. Dice que llegaron «de Madrid bastante tarde».",
          en: "False. They arrived from Madrid quite late.",
          fr: "Faux. Ils sont arrivés de Madrid assez tard.",
        },
      },
      {
        type: "fill",
        question: "En Córdoba cenaron en una terraza un _______ y unos pescaditos.",
        answer: "gazpacho",
        acceptedAnswers: ["gazpacho"],
        maxWords: 3,
        explanation: {
          ar: "تناولا في العشاء حساء غازباتشو وسمكاً صغيراً مقلياً (gazpacho y unos pescaditos).",
          es: "Cenaron «un gazpacho y unos pescaditos buenísimos».",
          en: "They had 'gazpacho' and fried fish.",
          fr: "Ils ont dîné d'un « gazpacho » et de petits poissons frits.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué visitaron en Córdoba el viernes?",
        options: [
          "El Alcázar y el puerto",
          "La judería y la Mezquita",
          "La Giralda y el museo",
          "La Alhambra y el Albaicín",
        ],
        correctIndex: 1,
        explanation: {
          ar: "في قرطبة تجولا في الحي اليهودي (la judería) وزارا المسجد الجامع (la Mezquita).",
          es: "Dieron un paseo por la judería y vieron la Mezquita.",
          en: "They walked through the Jewish quarter (judería) and saw the Mosque (Mezquita).",
          fr: "Ils se sont promenés dans la judería et ont visité la Mosquée.",
        },
      },
      {
        type: "true_false",
        question: "La madre de Diana nunca había estado en Granada.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تتذكر الأم آخر مرة زارت فيها غرناطة مع والد ديانا.",
          es: "Falso. La madre recuerda la última vez que estuvo allí con el padre de Diana.",
          en: "False. Her mother remembers the last time she went there with Diana's father.",
          fr: "Faux. Sa mère se souvient de la dernière fois où elle y est allée avec le père de Diana.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué ha sido lo más bonito del viaje hasta ahora para Miguel?",
        options: [
          "La Mezquita de Córdoba",
          "El barrio de Santa Cruz",
          "La Alhambra de Granada",
          "La terraza donde cenaron",
        ],
        correctIndex: 2,
        explanation: {
          ar: "زارا قصر الحمراء (la Alhambra) بعد الظهر وأعجب ميغيل كثيراً، وقال إنه أجمل ما في الرحلة حتى الآن.",
          es: "Visitaron la Alhambra por la tarde y Miguel dice que ha sido lo más bonito hasta ahora.",
          en: "Miguel loved the Alhambra and called it the loveliest part of the trip so far.",
          fr: "Miguel a adoré l'Alhambra et a trouvé que c'était le plus beau moment du voyage.",
        },
      },
      {
        type: "fill",
        question: "Subieron a la _______ para ver la ciudad de Sevilla desde arriba.",
        answer: "Giralda",
        acceptedAnswers: ["Giralda", "la Giralda"],
        maxWords: 3,
        explanation: {
          ar: "صعدا إلى برج الخيرالدا (la Giralda) لمشاهدة المدينة من الأعلى.",
          es: "Diana cuenta: «subimos a la Giralda para ver la ciudad desde arriba».",
          en: "They climbed the Giralda tower.",
          fr: "Ils sont montés à la Giralda.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué hicieron hoy en Sevilla?",
        options: [
          "Fueron en barco por el río",
          "Pasearon por el barrio de Santa Cruz e hicieron muchas fotos",
          "Compraron recuerdos en un mercado",
          "Salieron temprano hacia Málaga",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تقول: «اليوم تجولنا في حي سانتا كروث والتقطنا الكثير من الصور».",
          es: "Hoy pasearon por el barrio de Santa Cruz e hicieron un montón de fotos.",
          en: "Today they walked through the Santa Cruz neighborhood and took lots of photos.",
          fr: "Aujourd'hui ils se sont promenés dans le quartier de Santa Cruz et ont pris beaucoup de photos.",
        },
      },
      {
        type: "fill",
        question: "Por la mañana en Granada recorrieron la _______.",
        answer: "zona vieja",
        acceptedAnswers: ["zona vieja"],
        maxWords: 3,
        explanation: {
          ar: "في الصباح تجولا في الحي القديم (la zona vieja).",
          es: "Dice: «Por la mañana recorrimos la zona vieja».",
          en: "In the morning they walked around the old town ('zona vieja').",
          fr: "Le matin, ils ont parcouru la vieille ville (« zona vieja »).",
        },
      },
      {
        type: "true_false",
        question: "Miguel quiere quedarse un día más en Sevilla.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ تقول ديانا في النهاية «Miguel quiere pasar otro día más».",
          es: "Verdadero. Diana indica que Miguel quiere pasar otro día más allí.",
          en: "True. Miguel wants to spend one more day in Seville.",
          fr: "Vrai. Miguel souhaite passer un jour de plus à Séville.",
        },
      },
    ],
  },
  {
    id: "list-b1-anuncios-empleo",
    level: "B1",
    title: "Dos ofertas de empleo: turismo y dirección",
    context: {
      ar: "إعلانان إذاعيان عن وظيفتين: منشّط سياحي في فنادق ومنصب سكرتيرة إدارة",
      es: "Dos anuncios de trabajo: animadores turísticos y secretaria de dirección",
      en: "Two job ads: tourist entertainers for hotels and an executive secretary",
      fr: "Deux offres d'emploi : animateurs touristiques et secrétaire de direction",
    },
    durationLabel: "1:04",
    audioUrl: "/assets/aistudio/audio_3_B1_5d3cd621.mp3",
    transcript: `En Soliplaya buscamos animadores turísticos para nuestros hoteles. Si tienes entre 25 y 35 años, hablas inglés, eres simpático y tienes buena presencia, ¿a qué esperas?
En Soliplaya puedes encontrar tu trabajo ideal como animador y con muy buenas condiciones: formación a cargo de la empresa, un interesante salario, alojamiento y manutención. Envía tu currículum y una foto reciente al apartado 1550 de Málaga, referencia «Animadores Soliplaya».

Se necesita secretaria de dirección para empresa consultora líder en el sector. Imprescindible bilingüe en francés y español y con buenos conocimientos de inglés. Se ofrece incorporación inmediata con contrato indefinido y alto salario. Interesadas envíen su currículum vítae al apartado 2305 de Barcelona, referencia «Secretaria de dirección».`,
    questions: [
      {
        type: "mcq",
        question: "¿Qué edad deben tener los candidatos para el puesto en Soliplaya?",
        options: [
          "Entre 18 y 25 años",
          "Entre 25 y 35 años",
          "Mayores de 35 años",
          "No se menciona ningún límite de edad",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يشترط الإعلان الأول أن يكون عمر المتقدم بين 25 و35 سنة.",
          es: "El anuncio especifica: «Si tienes entre 25 y 35 años».",
          en: "Applicants must be between 25 and 35 years old.",
          fr: "Les candidats doivent avoir entre 25 et 35 ans.",
        },
      },
      {
        type: "true_false",
        question: "Los animadores turísticos elegidos tendrán que pagar su propia formación.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ التكوين والتدريب على نفقة الشركة (formación a cargo de la empresa).",
          es: "Falso. Ofrecen «formación a cargo de la empresa».",
          en: "False. Training is paid for by the company.",
          fr: "Faux. La formation est prise en charge par l'entreprise.",
        },
      },
      {
        type: "fill",
        question: "Además del salario, Soliplaya ofrece alojamiento y _______.",
        answer: "manutención",
        acceptedAnswers: ["manutención", "manutencion"],
        maxWords: 3,
        explanation: {
          ar: "توفر الشركة السكن والإطعام/النفقة (alojamiento y manutención).",
          es: "Ofrece «un interesante salario, alojamiento y manutención».",
          en: "They offer accommodation and board ('manutención').",
          fr: "L'offre inclut le logement et la nourriture (« manutención »).",
        },
      },
      {
        type: "mcq",
        question: "¿Qué deben enviar junto al currículum quienes soliciten el puesto de animador?",
        options: [
          "Una carta de recomendación",
          "Una copia del título universitario",
          "Una foto reciente",
          "Un vídeo de presentación",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يُطلب إرسال السيرة الذاتية مع صورة حديثة (una foto reciente).",
          es: "Piden enviar el currículum y «una foto reciente» al apartado 1550 de Málaga.",
          en: "Applicants must send their CV and a recent photo.",
          fr: "Il faut envoyer un CV et une photo récente.",
        },
      },
      {
        type: "true_false",
        question: "Para el puesto de secretaria de dirección, el inglés es más importante que el francés.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يشترط أن تكون ثنائية اللغة في الفرنسية والإسبانية (imprescindible bilingüe en francés y español) مع معرفة جيدة بالإنجليزية.",
          es: "Falso. Es imprescindible ser bilingüe en francés y español, y tener buenos conocimientos de inglés.",
          en: "False. Being bilingual in French and Spanish is essential, with good English skills.",
          fr: "Faux. Être bilingue français-espagnol est indispensable, avec de bonnes connaissances en anglais.",
        },
      },
      {
        type: "fill",
        question: "La empresa consultora ofrece incorporación inmediata con _______.",
        answer: "contrato indefinido",
        acceptedAnswers: ["contrato indefinido"],
        maxWords: 3,
        explanation: {
          ar: "تقدم الشركة توظيفاً فورياً بعقد دائم غير محدد المدة (contrato indefinido).",
          es: "Se ofrece «incorporación inmediata con contrato indefinido y alto salario».",
          en: "They offer a permanent contract ('contrato indefinido').",
          fr: "L'entreprise propose un contrat à durée indéterminée (« contrato indefinido »).",
        },
      },
      {
        type: "mcq",
        question: "¿A qué ciudad hay que enviar la solicitud para secretaria de dirección?",
        options: ["Málaga", "Madrid", "Valencia", "Barcelona"],
        correctIndex: 3,
        explanation: {
          ar: "يجب إرسال الطلب إلى صندوق البريد 2305 في برشلونة.",
          es: "Indica enviarlo al «apartado 2305 de Barcelona».",
          en: "Applications must be sent to PO Box 2305 in Barcelona.",
          fr: "Les candidatures doivent être envoyées à la boîte postale 2305 à Barcelone.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué rasgo de personalidad se pide explícitamente en el anuncio de Soliplaya?",
        options: [
          "Ser puntual y reservado",
          "Ser simpático",
          "Tener experiencia previa de diez años",
          "Tener carné de conducir",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يشترط الإعلان أن يكون المتقدم لطيفاً وودوداً (eres simpático).",
          es: "Pide: «hablas inglés, eres simpático y tienes buena presencia».",
          en: "It asks for candidates who are friendly ('simpático').",
          fr: "L'annonce demande d'être sympathique (« simpático »).",
        },
      },
      {
        type: "fill",
        question: "La empresa consultora se describe como _______ en el sector.",
        answer: "líder",
        acceptedAnswers: ["líder", "lider"],
        maxWords: 3,
        explanation: {
          ar: "تُعرّف الشركة الاستشارية نفسها بأنها رائدة في القطاع (líder en el sector).",
          es: "Dice: «para empresa consultora líder en el sector».",
          en: "It is described as a leader ('líder') in the sector.",
          fr: "Elle est décrite comme leader (« líder ») dans son secteur.",
        },
      },
      {
        type: "true_false",
        question: "Ambas ofertas piden enviar el currículum por correo electrónico.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ كلا الإعلانين يطلبان الإرسال إلى صندوق بريد (apartado de correos) في ملقا وبرشلونة.",
          es: "Falso. Ambas ofertas dan una dirección postal (apartado de Málaga y apartado de Barcelona).",
          en: "False. Both ads give postal PO Box addresses rather than email addresses.",
          fr: "Faux. Les deux annonces donnent une boîte postale, pas une adresse e-mail.",
        },
      },
    ],
  },
  {
    id: "list-b1-exposicion-ropa",
    level: "B1",
    title: "Invitación a una exposición y consejos de ropa",
    context: {
      ar: "مكالمة بين صديقتين حول دعوة لحضور افتتاح معرض فني واختيار الملابس المناسبة",
      es: "Llamada entre Adela y Silvia sobre una exposición de arte y qué ropa llevar",
      en: "Phone call between Adela and Silvia about an art exhibition opening and outfit advice",
      fr: "Appel entre Adela et Silvia à propos d'un vernissage et de conseils vestimentaires",
    },
    durationLabel: "1:18",
    audioUrl: "/assets/aistudio/audio_4_B1_374543ea.mp3",
    transcript: `—¿Sí?
—¿Adela?
—Sí, soy yo. ¡Ah, hola, Silvia! ¿Qué tal?
—Hola, bien, bien. ¿A que no sabes dónde voy el próximo viernes?
—Pues no, chica, pero me lo vas a contar.
—Pues por medio de un compañero de trabajo me han invitado a un cóctel de inauguración de una exposición de Valenti, el viernes a las siete.
—¿En serio? Pero si es uno de los pintores jóvenes más cotizados. ¡Qué suerte!
—Ya ves, me hace mucha ilusión, me gusta mucho Valenti. Además, va a ir gente del mundo de la cultura, del arte...
—¿Y qué te vas a poner? Porque en una ocasión como esa conviene ir vestida adecuadamente. Es por la tarde, ¿no?
—Sí, sí, a las siete.
—Pues entonces no te pongas falda ni vestido largo; lo mejor es que te pongas algo corto.
—Pues no tengo ningún vestido corto.
—Ay, pues no sé... Entonces ponte un pantalón de vestir, no pasa nada. Eso sí, deberías llevar una blusa un poco elegante.
—De acuerdo, llevaré mi blusa beige. ¿Y de zapatos?
—Pues yo creo que tienes que llevar unos con tacón.
—Bueno.
—Y otra cosa: deberías llevar el bolso que te regaló tu madre, el pequeño; me gusta mucho y creo que te va a ir muy bien.
—Pues me has vestido en un momento, hija, ¡qué maravilla!
—Bueno, mujer, para eso estamos las amigas. Ya me contarás qué tal.`,
    questions: [
      {
        type: "mcq",
        question: "¿Cómo consiguió Silvia la invitación al cóctel de inauguración?",
        options: [
          "Comprando una entrada por internet",
          "A través de un compañero de trabajo",
          "Porque conoce personalmente al pintor",
          "Por medio de su madre",
        ],
        correctIndex: 1,
        explanation: {
          ar: "حصلت سيلفيا على الدعوة عن طريق زميل في العمل (por medio de un compañero de trabajo).",
          es: "Silvia explica: «por medio de un compañero de trabajo me han invitado».",
          en: "She was invited through a coworker.",
          fr: "Elle a été invitée par l'intermédiaire d'un collègue de travail.",
        },
      },
      {
        type: "true_false",
        question: "Valenti es un pintor joven poco conocido por el público.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تقول أديلا إنه أحد أكثر الرسامين الشباب قيمةً وشهرةً (uno de los pintores jóvenes más cotizados).",
          es: "Falso. Adela dice que «es uno de los pintores jóvenes más cotizados».",
          en: "False. Adela calls him one of the most sought-after young painters.",
          fr: "Faux. Adela dit que c'est l'un des jeunes peintres les plus cotés.",
        },
      },
      {
        type: "fill",
        question: "La inauguración será el próximo viernes a las _______ de la tarde.",
        answer: "siete",
        acceptedAnswers: ["siete", "7"],
        maxWords: 3,
        explanation: {
          ar: "سيكون الافتتاح يوم الجمعة الساعة السابعة مساءً (a las siete).",
          es: "El evento es «el viernes a las siete».",
          en: "The opening is at seven ('siete') in the evening.",
          fr: "Le vernissage a lieu à sept heures (« siete »).",
        },
      },
      {
        type: "mcq",
        question: "¿Qué prenda le aconseja Adela que NO se ponga por ser un evento de tarde?",
        options: [
          "Pantalón de vestir",
          "Una blusa elegante",
          "Falda o vestido largo",
          "Zapatos con tacón",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تنصحها أديلا بألا ترتدي تنورة أو فستاناً طويلاً لأن الحفل في المساء الباكر (السابعة).",
          es: "Le dice: «no te pongas falda ni vestido largo; lo mejor es que te pongas algo corto».",
          en: "Adela advises against wearing a long skirt or long dress.",
          fr: "Adela lui déconseille de porter une jupe ou une robe longue.",
        },
      },
      {
        type: "true_false",
        question: "Silvia decide ponerse un vestido corto nuevo que compró hace poco.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ لا تملك سيلفيا أي فستان قصير، لذا ستلبس بنطالاً أنيقاً مع بلوزة بيج.",
          es: "Falso. Silvia confiesa: «Pues no tengo ningún vestido corto».",
          en: "False. Silvia says she does not own any short dress.",
          fr: "Faux. Silvia répond qu'elle n'a aucune robe courte.",
        },
      },
      {
        type: "fill",
        question: "Silvia decide ponerse un pantalón de vestir y su blusa _______.",
        answer: "beige",
        acceptedAnswers: ["beige"],
        maxWords: 3,
        explanation: {
          ar: "تختار سيلفيا بلوزتها ذات اللون البيج (mi blusa beige).",
          es: "Dice: «De acuerdo, llevaré mi blusa beige».",
          en: "She decides to wear her 'beige' blouse.",
          fr: "Elle choisit sa blouse « beige ».",
        },
      },
      {
        type: "mcq",
        question: "¿Qué tipo de calzado le recomienda Adela?",
        options: [
          "Botas planas y cómodas",
          "Zapatillas deportivas",
          "Zapatos con tacón",
          "Sandalias de playa",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تنصحها أديلا بارتداء حذاء بكعب عالٍ (unos con tacón).",
          es: "Adela opina: «tienes que llevar unos con tacón».",
          en: "Adela recommends shoes with heels ('con tacón').",
          fr: "Adela lui conseille des chaussures à talons (« con tacón »).",
        },
      },
      {
        type: "fill",
        question: "También le sugiere llevar el bolso pequeño que le regaló su _______.",
        answer: "madre",
        acceptedAnswers: ["madre"],
        maxWords: 3,
        explanation: {
          ar: "تنصحها بأخذ الحقيبة الصغيرة التي أهدتها إياها والدتها (tu madre).",
          es: "Menciona «el bolso que te regaló tu madre, el pequeño».",
          en: "It was a gift from her mother ('madre').",
          fr: "C'est le petit sac offert par sa mère (« madre »).",
        },
      },
      {
        type: "true_false",
        question: "A Silvia le ilusiona mucho asistir porque admira la obra de Valenti.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ تقول سيلفيا إن ذلك يسعدها كثيراً وإنها تحب أعمال فالينتي.",
          es: "Verdadero. Dice: «me hace mucha ilusión, me gusta mucho Valenti».",
          en: "True. She says she is very excited and really likes Valenti.",
          fr: "Vrai. Elle est ravie car elle aime beaucoup Valenti.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué tipo de público asistirá también a la inauguración?",
        options: [
          "Deportistas profesionales",
          "Gente del mundo de la cultura y del arte",
          "Solo familiares del pintor",
          "Estudiantes de instituto",
        ],
        correctIndex: 1,
        explanation: {
          ar: "سيحضر الحفل أشخاص من عالم الثقافة والفن (gente del mundo de la cultura, del arte).",
          es: "Silvia señala que irá «gente del mundo de la cultura, del arte».",
          en: "People from the world of culture and art will be attending.",
          fr: "Des personnes du monde de la culture et de l'art seront présentes.",
        },
      },
    ],
  },
  {
    id: "list-b1-series-tv",
    level: "B1",
    title: "Recuerdos de series clásicas de televisión",
    context: {
      ar: "حوار ودي بين أصدقاء يسترجعون فيه ذكرياتهم مع مسلسلات التلفزيون القديمة",
      es: "Charla nostálgica entre amigos sobre sus series de televisión favoritas de la infancia",
      en: "Nostalgic conversation among friends about favorite childhood TV series",
      fr: "Discussion nostalgique entre amis sur leurs séries télévisées d'enfance",
    },
    durationLabel: "1:18",
    audioUrl: "/assets/aistudio/audio1_B1_74fe3731.mp3",
    transcript: `—¿Te acuerdas de la televisión de aquellos años?
—¡Claro que sí! Mi serie favorita era Starsky y Hutch. La ponían en los años setenta.
—Sí, acá también. Eran policías, ¿no?
—Sí, era la clásica serie de policías y ladrones. Los protagonistas, los dos policías, eran muy populares entre las niñas de la escuela: a unas les gustaba el policía rubio y a otras el moreno. En el colegio jugábamos también a los policías; siempre atrapaban a los ladrones.
—A mí también me gustaba, aunque yo soy más joven que tú. La veía porque a mis hermanos les encantaba, aunque yo era muy pequeño y casi no me enteraba de nada.
—Pues no sé qué decirte... De pequeña, a mí me encantaban Los ángeles de Charlie.
—¿Los ángeles de Charlie? ¡No me digas! A mí también.
—Las tres chicas eran muy guapas, muy listas e inteligentes, y tenían que trabajar muy duro para resolver los casos. Mi favorita era una morena; no recuerdo su nombre. Recuerdo que mis primos tenían un gato que se llamaba Charlie por la serie. Ahora la ponen a veces en televisión y, si puedo, la veo. Me recuerda tanto a cuando era niña...
—¿Y Expediente X?
—¿Cuál?
—Expediente X, ¿no se acuerdan? Cada semana ponían un capítulo: dos detectives, un hombre y una mujer, investigaban un caso muy, muy extraño de misterio, con elementos paranormales. ¡Qué miedo! Pero me encantaba.`,
    questions: [
      {
        type: "mcq",
        question: "¿En qué década emitían la serie favorita del primer hablante?",
        options: [
          "En los años sesenta",
          "En los años setenta",
          "En los años ochenta",
          "En los años noventa",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يذكر أن مسلسل «Starsky y Hutch» كان يُعرض في السبعينيات (en los años setenta).",
          es: "Dice: «Mi serie favorita era Starsky y Hutch. La ponían en los años setenta».",
          en: "He says it aired in the 1970s ('los años setenta').",
          fr: "Il précise que la série passait dans les années soixante-dix.",
        },
      },
      {
        type: "true_false",
        question: "El segundo hombre tiene exactamente la misma edad que su amigo.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يقول المتحدث الثاني إنه أصغر سناً منه (yo soy más joven que tú) وكان يشاهدها بسبب إخوته.",
          es: "Falso. Aclara: «aunque yo soy más joven que tú».",
          en: "False. He explicitly says he is younger than his friend.",
          fr: "Faux. Il précise qu'il est plus jeune que son ami.",
        },
      },
      {
        type: "fill",
        question: "En el colegio los niños jugaban a los _______ y siempre atrapaban a los ladrones.",
        answer: "policías",
        acceptedAnswers: ["policías", "policias"],
        maxWords: 3,
        explanation: {
          ar: "كان الأولاد يلعبون لعبة الشرطة واللصوص في المدرسة (jugábamos también a los policías).",
          es: "Cuenta: «En el colegio jugábamos también a los policías».",
          en: "They used to play cops ('policías') at school.",
          fr: "À l'école, ils jouaient aux policiers (« policías »).",
        },
      },
      {
        type: "mcq",
        question: "¿Por qué veía el chico más joven la serie Starsky y Hutch si casi no la entendía?",
        options: [
          "Porque se la recomendó su profesora",
          "Porque a sus hermanos les encantaba",
          "Porque no había otro televisor en el barrio",
          "Porque quería ser policía de mayor",
        ],
        correctIndex: 1,
        explanation: {
          ar: "كان يشاهدها لأنها كانت تعجب إخوته كثيراً (a mis hermanos les encantaba).",
          es: "Explica: «La veía porque a mis hermanos les encantaba».",
          en: "He watched it because his brothers loved it.",
          fr: "Il la regardait parce que ses frères l'adoraient.",
        },
      },
      {
        type: "true_false",
        question: "La amiga recuerda perfectamente el nombre de su personaje favorito de Los ángeles de Charlie.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تقول إن المفضلة لديها كانت سمراء لكنها لا تتذكر اسمها (no recuerdo su nombre).",
          es: "Falso. Dice: «Mi favorita era una morena; no recuerdo su nombre».",
          en: "False. She says she doesn't remember her favorite character's name.",
          fr: "Faux. Elle dit qu'elle ne se souvient plus de son prénom.",
        },
      },
      {
        type: "fill",
        question: "Los primos de la mujer tenían un _______ llamado Charlie por la serie.",
        answer: "gato",
        acceptedAnswers: ["gato"],
        maxWords: 3,
        explanation: {
          ar: "كان لدى أبناء عمها قط اسمه تشارلي تيمناً بالمسلسل.",
          es: "Recuerda que «mis primos tenían un gato que se llamaba Charlie».",
          en: "Her cousins had a cat ('gato') named Charlie.",
          fr: "Ses cousins avaient un chat (« gato ») appelé Charlie.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué siente la mujer cuando ve hoy en día Los ángeles de Charlie en televisión?",
        options: [
          "Le parece lenta y aburrida",
          "Le recuerda mucho a su niñez",
          "Cambia de canal enseguida",
          "Se sorprende de los efectos especiales",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تقول إن مشاهدتها اليوم تذكرها كثيراً بطفولتها (Me recuerda tanto a cuando era niña).",
          es: "Afirma: «Me recuerda tanto a cuando era niña».",
          en: "It reminds her so much of when she was a little girl.",
          fr: "Cela lui rappelle beaucoup son enfance.",
        },
      },
      {
        type: "mcq",
        question: "¿De qué trataba la serie Expediente X según el audio?",
        options: [
          "De dos amigos policías en un coche rojo",
          "De tres mujeres detectives en California",
          "De dos detectives que investigaban casos misteriosos y paranormales",
          "De médicos que trabajaban en un hospital antiguo",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يصفه بأنه مسلسل أسبوعي عن محققَين (رجل وامرأة) يحققان في قضايا غامضة وخارقة للطبيعة.",
          es: "Dos detectives (un hombre y una mujer) investigaban casos extraños con elementos paranormales.",
          en: "Two detectives investigated very strange mysterious cases with paranormal elements.",
          fr: "Deux détectives enquêtaient sur des affaires mystérieuses et paranormales.",
        },
      },
      {
        type: "fill",
        question: "En Expediente X ponían un capítulo cada _______.",
        answer: "semana",
        acceptedAnswers: ["semana"],
        maxWords: 3,
        explanation: {
          ar: "كان يُعرض حلقة كل أسبوع (Cada semana ponían un capítulo).",
          es: "Dice exactamente: «Cada semana ponían un capítulo».",
          en: "A new episode aired every week ('semana').",
          fr: "Un épisode était diffusé chaque semaine (« semana »).",
        },
      },
      {
        type: "true_false",
        question: "Al chico le daba miedo Expediente X, pero aun así le encantaba.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ يقول في النهاية «¡Qué miedo! Pero me encantaba».",
          es: "Verdadero. Exclama: «¡Qué miedo! Pero me encantaba».",
          en: "True. He says it was scary, yet he loved it.",
          fr: "Vrai. Il dit que ça faisait peur mais qu'il adorait ça.",
        },
      },
    ],
  },
  {
    id: "list-b1-santiago",
    level: "B1",
    title: "Santiago de Compostela, ciudad de piedra y estudiantes",
    context: {
      ar: "عرض ثقافي عن مدينة سانتياغو دي كومبوستيلا: تاريخها، معالمها، جامعتها وحياتها الحديثة.",
      es: "Descripción cultural de Santiago de Compostela: historia, monumentos, universidad y zona nueva.",
      en: "Cultural overview of Santiago de Compostela: its history, landmarks, university, and modern leisure area.",
      fr: "Présentation culturelle de Saint-Jacques-de-Compostelle : histoire, monuments, université et quartier moderne.",
    },
    durationLabel: "1:23",
    audioUrl: "/assets/aistudio/audio_5_B1_c5083744.mp3",
    transcript: `Santiago de Compostela es una preciosa ciudad de piedra, fascinante, antigua y moderna al mismo tiempo. Tiene algo más de 100.000 habitantes y es la capital de Galicia, comunidad que está situada al noroeste de España. Hasta aquí conducía uno de los caminos más largos e interesantes de la Edad Media, el Camino de Santiago.
Santiago de Compostela tiene una zona monumental o ciudad vieja. En ella hay preciosas calles estrechas donde encontramos importantes y bellos monumentos, como su famosa y espectacular catedral románica, además de antiguos edificios, iglesias, museos, tiendas, bares, restaurantes típicos, etcétera.
En esta ciudad también hay bonitas zonas verdes, como el Parque de la Herradura, que está en el corazón de Santiago, o los campus de la universidad, una de las más antiguas de Europa y que cada año tiene más de 35.000 estudiantes que dan vida a la ciudad.
En Santiago, además, hay una zona nueva que no es tan típica y romántica como la ciudad vieja, pero sí tiene lugares interesantes para pasar nuestro tiempo de ocio. En esta zona están las tiendas y establecimientos más modernos y las discotecas más animadas, además de varios bares y restaurantes.`,
    questions: [
      {
        type: "mcq",
        question: "¿Dónde está situada la comunidad de Galicia según la grabación?",
        options: [
          "Al noreste de España",
          "Al noroeste de España",
          "En el centro de la península",
          "En el sureste de España",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تقع غاليسيا في شمال غرب إسبانيا (al noroeste de España).",
          es: "La grabación indica que Galicia «está situada al noroeste de España».",
          en: "The speaker states Galicia is located in northwestern Spain ('al noroeste').",
          fr: "L'audio précise que la Galice est située au nord-ouest de l'Espagne.",
        },
      },
      {
        type: "true_false",
        question: "Santiago de Compostela tiene menos de 100.000 habitantes.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ عدد سكانها يزيد قليلاً عن 100 ألف نسمة (algo más de 100.000 habitantes).",
          es: "Falso. Tiene «algo más de 100.000 habitantes».",
          en: "False. It has slightly more than 100,000 inhabitants.",
          fr: "Faux. Elle compte un peu plus de 100 000 habitants.",
        },
      },
      {
        type: "fill",
        question: "El famoso Camino de Santiago fue una ruta muy importante durante la _______.",
        answer: "Edad Media",
        acceptedAnswers: ["edad media", "la edad media"],
        maxWords: 3,
        explanation: {
          ar: "يُذكر أن طريق سانتياغو كان من أطول الطرق وأكثرها إثارة في العصور الوسطى (Edad Media).",
          es: "Dice que era «uno de los caminos más largos e interesantes de la Edad Media».",
          en: "It was one of the longest routes of the Middle Ages ('Edad Media').",
          fr: "C'était l'un des chemins les plus longs du Moyen Âge (« Edad Media »).",
        },
      },
      {
        type: "mcq",
        question: "¿Qué estilo arquitectónico tiene la famosa catedral de Santiago mencionada en el audio?",
        options: ["Gótica", "Barroca", "Románica", "Renacentista"],
        correctIndex: 2,
        explanation: {
          ar: "تشتهر المدينة بكاتدرائيتها الرومانسكية المذهلة (catedral románica).",
          es: "Destaca «su famosa y espectacular catedral románica».",
          en: "The text refers to its spectacular Romanesque cathedral ('catedral románica').",
          fr: "L'audio mentionne sa spectaculaire cathédrale romane (« catedral románica »).",
        },
      },
      {
        type: "fill",
        question: "El Parque de la _______ es una bonita zona verde en el corazón de Santiago.",
        answer: "Herradura",
        acceptedAnswers: ["herradura", "la herradura"],
        maxWords: 3,
        explanation: {
          ar: "يذكر المتحدث منتزه «لا إرادورا» (Parque de la Herradura) في قلب المدينة.",
          es: "Cita «el Parque de la Herradura, que está en el corazón de Santiago».",
          en: "The green area mentioned in the heart of Santiago is Parque de la Herradura.",
          fr: "L'espace vert cité au cœur de la ville est le Parque de la Herradura.",
        },
      },
      {
        type: "true_false",
        question: "La universidad de Santiago es una institución muy reciente fundada este siglo.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ بل هي واحدة من أقدم جامعات أوروبا (una de las más antiguas de Europa).",
          es: "Falso. Es «una de las más antiguas de Europa».",
          en: "False. It is one of the oldest universities in Europe.",
          fr: "Faux. C'est l'une des universités les plus anciennes d'Europe.",
        },
      },
      {
        type: "mcq",
        question: "¿Cuántos estudiantes dan vida a la ciudad cada año aproximadamente?",
        options: [
          "Más de 15.000 estudiantes",
          "Unos 20.000 estudiantes",
          "Más de 35.000 estudiantes",
          "Casi 100.000 estudiantes",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تستقبل الجامعة كل عام أكثر من 35,000 طالب (más de 35.000 estudiantes).",
          es: "Cada año tiene «más de 35.000 estudiantes que dan vida a la ciudad».",
          en: "Every year it has more than 35,000 students.",
          fr: "Elle accueille plus de 35 000 étudiants chaque année.",
        },
      },
      {
        type: "mcq",
        question: "¿Cómo describe el hablante la zona nueva de Santiago?",
        options: [
          "Es igual de romántica y antigua que la ciudad vieja",
          "No tiene ni bares ni tiendas, solo oficinas",
          "Es menos típica y romántica, pero con tiendas modernas y discotecas animadas",
          "Está cerrada por obras durante todo el año",
        ],
        correctIndex: 2,
        explanation: {
          ar: "المنطقة الجديدة ليست تقليدية أو رومانسية كالبلدة القديمة، لكنها تضم متاجر حديثة وملاهي ليلية حيوية.",
          es: "Explica que «no es tan típica y romántica como la ciudad vieja», pero tiene tiendas modernas y discotecas animadas.",
          en: "It is not as romantic as the old town, yet offers modern shops and lively clubs.",
          fr: "Elle est moins romantique que la vieille ville, mais offre boutiques modernes et discothèques animées.",
        },
      },
      {
        type: "fill",
        question: "En la zona monumental hay preciosas calles _______ llenas de edificios antiguos.",
        answer: "estrechas",
        acceptedAnswers: ["estrechas"],
        maxWords: 3,
        explanation: {
          ar: "شوارع المنطقة الأثرية ضيقة وجميلة (preciosas calles estrechas).",
          es: "Dice que en la ciudad vieja «hay preciosas calles estrechas».",
          en: "The old town has beautiful narrow ('estrechas') streets.",
          fr: "La vieille ville compte de belles rues étroites (« estrechas »).",
        },
      },
      {
        type: "true_false",
        question: "Solo hay restaurantes y bares en la zona vieja de la ciudad.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ ففي المنطقة الجديدة أيضاً توجد عدة حانات ومطاعم بالإضافة إلى المتاجر الحديثة.",
          es: "Falso. En la zona nueva también hay «varios bares y restaurantes».",
          en: "False. There are several bars and restaurants in the new district too.",
          fr: "Faux. Le quartier moderne compte aussi plusieurs bars et restaurants.",
        },
      },
    ],
  },
  {
    id: "list-b1-cantabria",
    level: "B1",
    title: "El pueblo de Antón en Cantabria",
    context: {
      ar: "حوار يصف فيه أنطون قريته الهادئة والمحاطة بالطبيعة في إقليم كانتابريا شمال إسبانيا.",
      es: "Diálogo en el que Antón describe su pequeño pueblo rodeado de naturaleza en Cantabria.",
      en: "Dialogue in which Antón describes his quiet, green village in Cantabria.",
      fr: "Dialogue où Antón décrit son petit village calme et verdoyant en Cantabrie.",
    },
    durationLabel: "0:52",
    audioUrl: "/assets/aistudio/audio_6_B1_6e5cef2f.mp3",
    transcript: `—¿Y dónde está tu pueblo, Antón?
—Está en Cantabria, no muy lejos de Santander.
—¿Ah, sí? ¿Y es pequeño?
—Pues sí, es muy pequeño. Es un pueblo que solo tiene unos mil habitantes, muy tranquilo.
—¡Ah! ¿Y es bonito?
—Sí, es muy bonito, la verdad. Todas las casas son las típicas casas de piedra y el pueblo está en un valle, entre colinas.
—Todo muy verde, ¿no?
—Sí, claro. Es un valle muy verde, con prados muy extensos y con bosques muy frondosos en las montañas.
—¡Ah, qué bien!
—Sí, y además hay un río que pasa a la izquierda del pueblo, y muy cerca hay un lago pequeño pero muy bonito.
—¿Un lago? ¿Y te puedes bañar en él?
—Sí, no tiene playa, y tiene un agua muy fría, pero te puedes bañar, y en el río también.
—Y seguro que no hay turistas.
—No, es un pueblo muy bonito, pero no es turístico.
—Oye, ¿y cuándo me invitas a ir?
—Cuando quieras, hombre.`,
    questions: [
      {
        type: "mcq",
        question: "¿Cerca de qué ciudad se encuentra el pueblo de Antón?",
        options: ["Bilbao", "Santander", "Oviedo", "Burgos"],
        correctIndex: 1,
        explanation: {
          ar: "تقع القرية في كانتابريا وليست بعيدة عن سانتاندير (no muy lejos de Santander).",
          es: "Antón dice que está «en Cantabria, no muy lejos de Santander».",
          en: "Antón says his village is in Cantabria, not far from Santander.",
          fr: "Antón précise que son village est en Cantabrie, près de Santander.",
        },
      },
      {
        type: "fill",
        question: "El pueblo de Antón es muy tranquilo y solo tiene unos _______ habitantes.",
        answer: "mil",
        acceptedAnswers: ["mil", "1000", "1.000"],
        maxWords: 3,
        explanation: {
          ar: "يبلغ عدد سكان القرية حوالي ألف نسمة (unos mil habitantes).",
          es: "Comenta que «solo tiene unos mil habitantes».",
          en: "The village only has around a thousand ('mil') inhabitants.",
          fr: "Le village compte seulement environ mille (« mil ») habitants.",
        },
      },
      {
        type: "mcq",
        question: "¿De qué material están construidas todas las casas del pueblo?",
        options: ["De madera", "De ladrillo rojo", "De piedra", "De adobe blanco"],
        correctIndex: 2,
        explanation: {
          ar: "جميع المنازل مبنية من الحجر التقليدي (típicas casas de piedra).",
          es: "Explica que «todas las casas son las típicas casas de piedra».",
          en: "All the houses are traditional stone ('piedra') houses.",
          fr: "Toutes les maisons sont des maisons typiques en pierre (« piedra »).",
        },
      },
      {
        type: "true_false",
        question: "El pueblo está situado en lo alto de una montaña rocosa y seca.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ القرية تقع في وادٍ أخضر بين التلال (en un valle, entre colinas).",
          es: "Falso. Está «en un valle, entre colinas» muy verde.",
          en: "False. The village lies in a lush green valley between hills.",
          fr: "Faux. Le village est situé dans une vallée verdoyante entre des collines.",
        },
      },
      {
        type: "fill",
        question: "El río pasa exactamente a la _______ del pueblo.",
        answer: "izquierda",
        acceptedAnswers: ["izquierda"],
        maxWords: 3,
        explanation: {
          ar: "يمر النهر على يسار القرية (a la izquierda del pueblo).",
          es: "Indica que «hay un río que pasa a la izquierda del pueblo».",
          en: "The river runs to the left ('izquierda') of the village.",
          fr: "La rivière passe à gauche (« izquierda ») du village.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué dice Antón sobre bañarse en el lago?",
        options: [
          "Está prohibido bañarse porque es peligroso",
          "Tiene una gran playa de arena y agua templada",
          "No tiene playa y el agua está muy fría, pero sí se puede bañar",
          "Solo se pueden bañar los turistas en verano",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يوضح أنه بلا شاطئ وماؤه بارد جداً، لكن يمكن السباحة فيه وفي النهر أيضاً.",
          es: "Dice: «no tiene playa, y tiene un agua muy fría, pero te puedes bañar, y en el río también».",
          en: "It has no beach and the water is very cold, yet you can swim in it.",
          fr: "Il n'a pas de plage et l'eau est très froide, mais on peut s'y baigner.",
        },
      },
      {
        type: "true_false",
        question: "Además del lago, también es posible bañarse en el río.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ يؤكد أنطون «y en el río también».",
          es: "Verdadero. Añade explícitamente: «y en el río también».",
          en: "True. He explicitly adds you can swim in the river too.",
          fr: "Vrai. Il ajoute qu'on peut aussi se baigner dans la rivière.",
        },
      },
      {
        type: "true_false",
        question: "Cada verano llegan miles de turistas extranjeros al pueblo.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يؤكد أنطون أن القرية جميلة لكنها ليست سياحية ولا يوجد فيها سياح.",
          es: "Falso. Confirma que «no hay turistas» y «no es turístico».",
          en: "False. Antón confirms there are no tourists; it is not touristic.",
          fr: "Faux. Antón confirme que le village n'est pas touristique.",
        },
      },
      {
        type: "fill",
        question: "En las montañas que rodean el valle hay bosques muy _______.",
        answer: "frondosos",
        acceptedAnswers: ["frondosos"],
        maxWords: 3,
        explanation: {
          ar: "في الجبال توجد غابات كثيفة ومورقة (bosques muy frondosos).",
          es: "Describe el paisaje con «prados muy extensos y con bosques muy frondosos en las montañas».",
          en: "The mountains have lush, dense ('frondosos') forests.",
          fr: "Les montagnes abritent des forêts très touffues (« frondosos »).",
        },
      },
    ],
  },
  {
    id: "list-b1-alejandro",
    level: "B1",
    title: "Costumbres y manías de Alejandro",
    context: {
      ar: "حوار إذاعي حول حياة الفنان أليخاندرو: أذواقه الموسيقية، عمله الليلي، خرافاته وعاداته اليومية.",
      es: "Conversación sobre las aficiones, horarios nocturnos, supersticiones y rutinas del artista Alejandro.",
      en: "Dialogue about musician Alejandro's tastes, night schedule, superstitions, and daily routines.",
      fr: "Discussion sur les goûts, horaires nocturnes, superstitions et habitudes de l'artiste Alejandro.",
    },
    durationLabel: "1:28",
    audioUrl: "/assets/aistudio/audio_7_B1_e7f376fe.mp3",
    transcript: `—Tú que lo sabes casi todo de Alejandro, ¿qué tipo de música escucha?
—Bueno, de lo más variada: pop, canción melódica, flamenco y jazz clásico. Además tiene pasión por la lectura. Lee o escribe antes de acostarse. Siempre lleva una libretita por si le asalta la inspiración.
—¿Un cuaderno para tomar notas en cualquier lugar? O sea, ¿que trabaja a cualquier hora?
—No exactamente. Trabaja especialmente en la madrugada, entre las dos y las ocho de la mañana. Muchas veces pasa todo el día en casa, sale un par de horas por la noche a ver a los amigos y a la una o las dos vuelve y se pone a trabajar. Sí, sí, a la una o las dos de la madrugada empieza a trabajar.
—Como buen artista, tendrá sus manías. Quiero decir que si hay algo que le molesta o incomoda especialmente.
—Pues... sí que tiene alguna que otra superstición, como no permitir a nadie de su equipo que lleve ropa amarilla sobre el escenario, por ejemplo. Pero no hace cosas como leer los horóscopos, eso no le interesa.
—¿Y alguna otra curiosidad que solo sepáis los fans?
—Sí, a ver... Por ejemplo, le gusta... le gusta mucho tomar el sol. En los conciertos bebe bebidas isotónicas, y se ducha y cambia de ropa casi siempre que entra y sale de casa. Él mismo dice que no hay nada como pasar cinco minutos bajo el agua caliente; es la mejor forma de tonificar el cuerpo. También intenta ir cada día al gimnasio y ha estado federado en tenis, su deporte favorito. Además tiene algunas excentricidades, pero son privadas, no para decir en la radio.`,
    questions: [
      {
        type: "mcq",
        question: "¿Qué hace siempre Alejandro antes de acostarse?",
        options: [
          "Escucha jazz clásico a todo volumen",
          "Lee o escribe",
          "Sale a correr por el parque",
          "Lee su horóscopo en el móvil",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يقرأ أو يكتب دائماً قبل النوم، ويحمل دفتراً صغيراً لتدوين أفكاره.",
          es: "La entrevistada dice que «lee o escribe antes de acostarse».",
          en: "She states he reads or writes before going to bed.",
          fr: "Elle explique qu'il lit ou écrit avant de se coucher.",
        },
      },
      {
        type: "fill",
        question: "Trabaja especialmente en la madrugada, entre las _______ y las ocho de la mañana.",
        answer: "dos",
        acceptedAnswers: ["dos", "2"],
        maxWords: 3,
        explanation: {
          ar: "يعمل خصوصاً في الفجر ما بين الساعة الثانية والثامنة صباحاً.",
          es: "Explica que trabaja «entre las dos y las ocho de la mañana».",
          en: "He works mainly between two ('dos') and eight in the morning.",
          fr: "Il travaille surtout entre deux heures (« dos ») et huit heures du matin.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué superstición tiene Alejandro en sus actuaciones?",
        options: [
          "No empieza ningún concierto en martes",
          "Prohíbe a su equipo llevar ropa amarilla en el escenario",
          "Siempre entra al escenario con el pie derecho",
          "Lee los horóscopos antes de cada gira",
        ],
        correctIndex: 1,
        explanation: {
          ar: "لا يسمح لأحد من فريقه بارتداء ملابس صفراء على المسرح (ropa amarilla sobre el escenario).",
          es: "No permite «a nadie de su equipo que lleve ropa amarilla sobre el escenario».",
          en: "He forbids anyone on his team from wearing yellow clothes on stage.",
          fr: "Il interdit à son équipe de porter des vêtements jaunes sur scène.",
        },
      },
      {
        type: "true_false",
        question: "Alejandro suele consultar los horóscopos todos los días.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ توضح المتحدثة أنه لا يقرأ الأبراج ولا يهمه هذا الأمر (eso no le interesa).",
          es: "Falso. Aclara que «no hace cosas como leer los horóscopos, eso no le interesa».",
          en: "False. He has no interest in reading horoscopes.",
          fr: "Faux. Les horoscopes ne l'intéressent pas du tout.",
        },
      },
      {
        type: "fill",
        question: "Durante los conciertos, Alejandro bebe bebidas _______.",
        answer: "isotónicas",
        acceptedAnswers: ["isotónicas", "isotonicas"],
        maxWords: 3,
        explanation: {
          ar: "في الحفلات يشرب مشروبات متوازنة الأملاح (bebidas isotónicas).",
          es: "Dice que «en los conciertos bebe bebidas isotónicas».",
          en: "During concerts he drinks isotonic ('isotónicas') drinks.",
          fr: "Pendant ses concerts, il boit des boissons isotoniques (« isotónicas »).",
        },
      },
      {
        type: "mcq",
        question: "¿Cuánto tiempo recomienda pasar bajo el agua caliente para tonificar el cuerpo?",
        options: ["Dos minutos", "Cinco minutos", "Quince minutos", "Media hora"],
        correctIndex: 1,
        explanation: {
          ar: "يقول إن قضاء خمس دقائق تحت الماء الساخن هو أفضل طريقة لتنشيط الجسم.",
          es: "Dice que «no hay nada como pasar cinco minutos bajo el agua caliente».",
          en: "He says five minutes under hot water is the best way to tone the body.",
          fr: "Il dit que passer cinq minutes sous l'eau chaude est idéal pour tonifier le corps.",
        },
      },
      {
        type: "true_false",
        question: "Se ducha y se cambia de ropa casi cada vez que entra y sale de casa.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ يستحم ويغير ملابسه تقريباً في كل مرة يدخل فيها البيت أو يخرج منه.",
          es: "Verdadero. «Se ducha y cambia de ropa casi siempre que entra y sale de casa».",
          en: "True. He showers and changes clothes almost every time he enters or leaves home.",
          fr: "Vrai. Il se douche et se change presque à chaque entrée et sortie de chez lui.",
        },
      },
      {
        type: "fill",
        question: "Ha estado federado en _______, que es su deporte favorito.",
        answer: "tenis",
        acceptedAnswers: ["tenis", "el tenis"],
        maxWords: 3,
        explanation: {
          ar: "رياضته المفضلة هي التنس وقد كان لاعباً مسجلاً في الاتحاد (federado en tenis).",
          es: "Indica que «ha estado federado en tenis, su deporte favorito».",
          en: "His favorite sport, in which he was federated, is tennis ('tenis').",
          fr: "Son sport favori est le tennis (« tenis »).",
        },
      },
      {
        type: "mcq",
        question: "¿Qué estilo musical NO se menciona entre los gustos de Alejandro?",
        options: ["Pop", "Flamenco", "Ópera", "Jazz clásico"],
        correctIndex: 2,
        explanation: {
          ar: "يذكر البوب والأغنية اللحنية والفلامنكو والجاز الكلاسيكي، ولم يذكر الأوبرا.",
          es: "Escucha pop, canción melódica, flamenco y jazz clásico; no se menciona la ópera.",
          en: "Pop, melodic song, flamenco, and classic jazz are mentioned—not opera.",
          fr: "Sont cités : pop, chanson mélodique, flamenco et jazz classique, pas l'opéra.",
        },
      },
      {
        type: "true_false",
        question: "La fan revela en la radio todas las excentricidades privadas de Alejandro.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تقول في النهاية إن له بعض الغرائب لكنها خاصة وليست للحديث عنها في الإذاعة.",
          es: "Falso. Señala que «son privadas, no para decir en la radio».",
          en: "False. She says those eccentricities are private and not for the radio.",
          fr: "Faux. Elle précise qu'elles sont privées et pas faites pour la radio.",
        },
      },
    ],
  },
  {
    id: "list-b1-rodajas-vida",
    level: "B1",
    title: "La red social «Rodajas de vida»",
    context: {
      ar: "حوار بين صديقين حول شبكة تواصل اجتماعي للتصوير الفوتوغرافي للأطباق والفواكه أنشأتها خريجة تاريخ فن.",
      es: "Diálogo sobre una red social fotográfica de cocina y frutas creada por una licenciada en Historia del Arte.",
      en: "Dialogue about a photo-blog social network focused on cooking and fruit slices.",
      fr: "Dialogue sur un réseau social photographique de cuisine et de tranches de fruits.",
    },
    durationLabel: "2:47",
    audioUrl: "/assets/aistudio/audio_8_B1_ef9afe75.mp3",
    transcript: `—¿Sabes que ya he creado mi propio blog? Pero no un blog cualquiera, ¿eh? Es algo diferente.
—No, no lo sabía, pero dime cómo se llama para que pueda seguirte. Y dime también por qué es tan especial.
—Se llama «Rodajas de vida». Y no es un blog escrito, sino que es una red social donde voy colgando mis fotografías o añadiendo las fotografías que me gustan de otras personas; eso sí, citando siempre la procedencia.
—Me gusta el título, «Rodajas de vida». Seguro que ahí cuelgas las fotografías de lo que te va pasando cada día, ¿no?
—No, no es exactamente eso. Ya sabes que a mí me gusta mucho la cocina y también soy licenciada en Historia del Arte, así que siempre me han gustado expresiones artísticas como la pintura o la fotografía. Y, como me han regalado una cámara de fotos digital, pero casi profesional, me he puesto a hacer fotos últimamente, pero sobre todo de los platos que voy haciendo.
—Pero esa es una idea fantástica, además de muy apetitosa. O sea, que estás mezclando en el título lo de la cocina con eso de rodajas, refiriéndote a platos como la merluza o el salmón. Y por otra...
—Bueno, bueno, yo no pensaba precisamente en las rodajas de pescado, porque como sabes no es precisamente mi fuerte. Yo pensaba más bien en fruta, y esa es la fotografía que he puesto en mi perfil: rodajas de piña, de limón, de melón...
—¡Ah, ahora ya entiendo un poco mejor lo del título! Pero dime cómo funciona eso de la red social, porque me tienes un poco intrigado.
—Pues nada, es una red social como hay otras donde cuelgas vídeos o fotografías o mantienes contacto con amigos, pero esta se caracteriza porque tiene forma de blog, pero lo que se publica no son textos ni reflexiones, sino solo fotografías.
—Ah, pues no sabía que eso existiera. Pero a mí, la verdad, eso del blog me parece una esclavitud tener que publicar todos los días.
—Tampoco es que tengas que publicar a diario. Yo lo hago cuando tengo un rato libre. Es más una costumbre y una necesidad, como hacer ejercicio, ducharse o preparar la comida. Todos los días a una hora sabes que tienes que hacerlo.
—Ya, pero yo eso es que no tengo tiempo ni para respirar, así que como para ponerme a hacer todos los días algo, me da un ataque.
—Bueno, pero aunque estés tan atareado, por lo menos podrás visitar «Rodajas de vida», ¿verdad?
—Eso sí, claro. Luego me dices exactamente cómo entro en esa red social, porque tampoco es que yo sea muy ducho en nuevas tecnologías ni esté muy puesto.`,
    questions: [
      {
        type: "mcq",
        question: "¿Qué hace la mujer cuando añade a su blog fotografías que pertenecen a otras personas?",
        options: [
          "Les cambia los colores para que parezcan suyas",
          "Pide permiso por correo a los moderadores",
          "Cita siempre la procedencia de cada foto",
          "Solo las comparte de forma privada",
        ],
        correctIndex: 2,
        explanation: {
          ar: "تؤكد أنها تضيف صور الآخرين التي تعجبها مع ذكر مصدرها دائماً (citando siempre la procedencia).",
          es: "Aclara que añade fotos de otros «eso sí, citando siempre la procedencia».",
          en: "She always credits the source ('citando siempre la procedencia').",
          fr: "Elle cite toujours la provenance des photos des autres.",
        },
      },
      {
        type: "fill",
        question: "La creadora del blog es licenciada en Historia del _______.",
        answer: "Arte",
        acceptedAnswers: ["arte"],
        maxWords: 3,
        explanation: {
          ar: "توضح أنها مجازة في تاريخ الفن (licenciada en Historia del Arte).",
          es: "Dice: «también soy licenciada en Historia del Arte».",
          en: "She holds a degree in Art History ('Historia del Arte').",
          fr: "Elle est diplômée en Histoire de l'Art (« Historia del Arte »).",
        },
      },
      {
        type: "true_false",
        question: "Su amigo adivina enseguida que el título «Rodajas de vida» se refiere a fotos de su rutina diaria.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ هو ظن أنها صور ليومياتها أو لشرائح السمك، لكنها تقصد شرائح الفاكهة والأطباق.",
          es: "Falso. Ella le corrige explicando que se trata de platos de cocina y rodajas de fruta.",
          en: "False. She corrects him twice—first about daily life, then about fish slices.",
          fr: "Faux. Elle lui explique qu'il s'agit en réalité de cuisine et de tranches de fruits.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué objeto le han regalado recientemente que la motivó a hacer fotos de sus platos?",
        options: [
          "Un teléfono móvil de última generación",
          "Un libro de recetas antiguas",
          "Una cámara de fotos digital casi profesional",
          "Un curso de cocina japonesa",
        ],
        correctIndex: 2,
        explanation: {
          ar: "أُهديت لها كاميرا رقمية شبه احترافية (una cámara de fotos digital, pero casi profesional).",
          es: "Cuenta: «me han regalado una cámara de fotos digital, pero casi profesional».",
          en: "She received an almost professional digital camera as a gift.",
          fr: "On lui a offert un appareil photo numérique presque professionnel.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué imagen ha puesto finalmente en su perfil?",
        options: [
          "Rodajas de merluza y salmón",
          "Rodajas de piña, limón y melón",
          "Retratos en blanco y negro de sus amigos",
          "Cuadros famosos de museos europeos",
        ],
        correctIndex: 1,
        explanation: {
          ar: "اختارت لصورة ملفها الشخصي شرائح الأناناس والليمون والبطيخ (rodajas de piña, de limón, de melón).",
          es: "En su perfil ha puesto «rodajas de piña, de limón, de melón».",
          en: "Her profile photo shows slices of pineapple, lemon, and melon.",
          fr: "Sa photo de profil montre des tranches d'ananas, de citron et de melon.",
        },
      },
      {
        type: "true_false",
        question: "En esa red social está prohibido publicar textos o reflexiones: solo se publican fotografías.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ ما يُنشر فيها ليس نصوصاً ولا تأملات، بل صور فوتوغرافية فقط.",
          es: "Verdadero. Dice que «lo que se publica no son textos ni reflexiones, sino solo fotografías».",
          en: "True. Only photographs are published, not texts or reflections.",
          fr: "Vrai. On n'y publie ni textes ni réflexions, uniquement des photographies.",
        },
      },
      {
        type: "fill",
        question: "El amigo cree que tener que publicar todos los días en un blog es una _______.",
        answer: "esclavitud",
        acceptedAnswers: ["esclavitud", "una esclavitud"],
        maxWords: 3,
        explanation: {
          ar: "يصف الصديق فكرة النشر اليومي في المدونة بأنها عبودية (una esclavitud).",
          es: "Opina: «eso del blog me parece una esclavitud tener que publicar todos los días».",
          en: "He thinks having to post daily sounds like slavery ('esclavitud').",
          fr: "Il trouve que devoir publier chaque jour est un esclavage (« esclavitud »).",
        },
      },
      {
        type: "mcq",
        question: "¿Cómo ve la mujer la actividad de subir fotos a su blog?",
        options: [
          "Como una obligación estresante del trabajo",
          "Como una costumbre sana que hace en su rato libre",
          "Como una pérdida de tiempo",
          "Como un negocio para vender cámaras",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تفعل ذلك في وقت فراغها وتراه كعادة وضرورة صحية مثل الرياضة أو الاستحمام.",
          es: "Lo hace cuando tiene un rato libre y lo compara con hacer ejercicio, ducharse o preparar la comida.",
          en: "She does it in her spare time, like a healthy daily habit.",
          fr: "Elle le fait pendant son temps libre, comme une habitude saine.",
        },
      },
      {
        type: "fill",
        question: "Al final, el amigo reconoce que no es muy _______ en nuevas tecnologías.",
        answer: "ducho",
        acceptedAnswers: ["ducho"],
        maxWords: 3,
        explanation: {
          ar: "يعترف في النهاية بأنه ليس ماهراً جداً في التقنيات الحديثة (no sea muy ducho).",
          es: "Confiesa: «tampoco es que yo sea muy ducho en nuevas tecnologías».",
          en: "He admits he is not very skilled ('ducho') with new technologies.",
          fr: "Il avoue qu'il n'est pas très doué (« ducho ») en nouvelles technologies.",
        },
      },
      {
        type: "true_false",
        question: "El hombre se niega rotundamente a visitar el blog porque no tiene nada de tiempo.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يوافق على زيارتها ويطلب منها أن تشرح له لاحقاً كيفية الدخول إلى الشبكة.",
          es: "Falso. Acepta visitarla («Eso sí, claro») y le pide que le explique cómo entrar.",
          en: "False. He agrees to visit it and asks how to log in.",
          fr: "Faux. Il accepte de la visiter et lui demande comment s'y connecter.",
        },
      },
    ],
  },
  {
    id: "list-b1-dieta-chile",
    level: "B1",
    title: "A dieta y rumbo a Chile",
    context: {
      ar: "حوار ودي بين صديقين حول الحمية الغذائية بعد إصابة في الركبة وخطط السفر إلى تشيلي.",
      es: "Charla entre amigos sobre una lesión de rodilla, el inicio de una dieta y un próximo viaje a Chile.",
      en: "Friendly chat about a knee injury, starting a diet, and an upcoming summer trip to Chile.",
      fr: "Discussion entre amis sur un régime après une blessure au genou et un futur voyage au Chili.",
    },
    durationLabel: "1:17",
    audioUrl: "/assets/aistudio/audio_9_B1_88792c7f.mp3",
    transcript: `—¿Quieres un poco más de tarta?
—No, gracias, es que estoy a dieta desde hace un mes.
—¡Pero si no estás gordo!
—Ya, pero es que he dejado de hacer ejercicio desde que me di un golpe en la rodilla en el último partido con los compañeros de la oficina.
—¡Ay! Pero puedes hacer como yo: ve caminando al trabajo.
—Bueno, tengo que pensármelo; a lo mejor cuando vuelva de Chile.
—¿Qué dices? ¿Vas a Chile? No me habías dicho nada.
—Bueno, todavía tengo que renovar el pasaporte, pero estoy preparándolo todo para pasar allí dos semanas este verano.
—Pues el otro día vi un programa en la televisión sobre algunas ciudades chilenas, pero lo empecé a ver cuando estaba terminando.
—Qué pena, porque me podrías haber contado lo que viste.
—No pasa nada, puedo contarte muchas cosas porque estuve en Chile hace tres años y vine cargada con cuatro maletas llenas de artesanía local y regalos para todos mis amigos.
—Pero solo te permitirían facturar dos maletas, ¿no?
—Sí, pero es que me gustaba todo lo que veía.`,
    questions: [
      {
        type: "mcq",
        question: "¿Por qué rechaza el hombre otro trozo de tarta?",
        options: [
          "Porque no le gusta el sabor de la tarta",
          "Porque lleva un mes haciendo dieta",
          "Porque acaba de llegar de Chile",
          "Porque el médico se lo prohibió ayer",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يرفض قطعة الكعك الإضافية لأنه يتبع حمية غذائية منذ شهر (estoy a dieta desde hace un mes).",
          es: "Responde: «No, gracias, es que estoy a dieta desde hace un mes».",
          en: "He explains he has been on a diet for a month.",
          fr: "Il refuse parce qu'il est au régime depuis un mois.",
        },
      },
      {
        type: "fill",
        question: "Dejó de hacer ejercicio porque se dio un golpe en la _______.",
        answer: "rodilla",
        acceptedAnswers: ["rodilla", "la rodilla"],
        maxWords: 3,
        explanation: {
          ar: "توقف عن ممارسة الرياضة بعد أن أصيب بضربة في ركبته (en la rodilla) أثناء مباراة مع زملاء المكتب.",
          es: "Explica que «me di un golpe en la rodilla en el último partido con los compañeros de la oficina».",
          en: "He hurt his knee ('rodilla') during a match with coworkers.",
          fr: "Il s'est cogné le genou (« rodilla ») lors d'un match avec ses collègues.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué consejo le da su amiga para hacer algo de ejercicio?",
        options: [
          "Apuntarse a natación todos los domingos",
          "Ir caminando al trabajo como hace ella",
          "Comprar una bicicleta estática",
          "Jugar otro partido con la oficina",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تقترح عليه أن يذهب إلى العمل سيراً على الأقدام مثلها (ve caminando al trabajo).",
          es: "Le aconseja: «puedes hacer como yo: ve caminando al trabajo».",
          en: "She suggests walking to work just like she does.",
          fr: "Elle lui conseille d'aller travailler à pied comme elle.",
        },
      },
      {
        type: "true_false",
        question: "El hombre ya tiene el pasaporte listo y renovado para viajar a Chile.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يقول إنه لا يزال بحاجة إلى تجديد جواز السفر (todavía tengo que renovar el pasaporte).",
          es: "Falso. Aclara que «todavía tengo que renovar el pasaporte».",
          en: "False. He still needs to renew his passport.",
          fr: "Faux. Il doit encore renouveler son passeport.",
        },
      },
      {
        type: "fill",
        question: "Piensa pasar _______ semanas en Chile este verano.",
        answer: "dos",
        acceptedAnswers: ["dos", "2"],
        maxWords: 3,
        explanation: {
          ar: "يخطط لقضاء أسبوعين (dos semanas) في تشيلي هذا الصيف.",
          es: "Está preparándolo todo «para pasar allí dos semanas este verano».",
          en: "He plans to spend two ('dos') weeks in Chile this summer.",
          fr: "Il prévoit de passer deux (« dos ») semaines au Chili cet été.",
        },
      },
      {
        type: "true_false",
        question: "La mujer vio completo desde el principio el programa de televisión sobre ciudades chilenas.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ بدأت مشاهدته عندما كان يوشك على الانتهاء (cuando estaba terminando).",
          es: "Falso. Dice: «lo empecé a ver cuando estaba terminando».",
          en: "False. She started watching it right when it was ending.",
          fr: "Faux. Elle a commencé à le regarder au moment où il se terminait.",
        },
      },
      {
        type: "mcq",
        question: "¿Hace cuánto tiempo estuvo la mujer en Chile?",
        options: ["El verano pasado", "Hace dos años", "Hace tres años", "Hace diez años"],
        correctIndex: 2,
        explanation: {
          ar: "زارت تشيلي قبل ثلاث سنوات (hace tres años).",
          es: "Cuenta: «estuve en Chile hace tres años».",
          en: "She visited Chile three years ago.",
          fr: "Elle est allée au Chili il y a trois ans.",
        },
      },
      {
        type: "fill",
        question: "Regresó de Chile con cuatro maletas llenas de _______ local y regalos.",
        answer: "artesanía",
        acceptedAnswers: ["artesanía", "artesania"],
        maxWords: 3,
        explanation: {
          ar: "عادت بأربع حقائب مليئة بالحرف اليدوية المحلية (artesanía local) والهدايا لأصدقائها.",
          es: "Vino «cargada con cuatro maletas llenas de artesanía local y regalos».",
          en: "She returned with suitcases full of local handicrafts ('artesanía').",
          fr: "Elle est revenue avec des valises remplies d'artisanat (« artesanía ») local.",
        },
      },
      {
        type: "mcq",
        question: "¿Cuántas maletas le permitían facturar normalmente en el vuelo?",
        options: ["Una maleta", "Dos maletas", "Tres maletas", "Cuatro maletas"],
        correctIndex: 1,
        explanation: {
          ar: "كان يُسمح لها بشحن حقيبتين فقط (facturar dos maletas)، لكنها أحبت كل ما رأته فاشترت الكثير.",
          es: "El amigo señala que «solo te permitirían facturar dos maletas» y ella confirma «Sí».",
          en: "She was only allowed to check two suitcases.",
          fr: "Elle n'avait droit qu'à deux valises en soute.",
        },
      },
      {
        type: "true_false",
        question: "La mujer ya le había contado anteriormente al hombre que iba a viajar este verano.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ بل الرجل هو من سيسافر إلى تشيلي ولم يكن قد أخبرها بذلك من قبل.",
          es: "Falso. Quien viaja este verano es él, y ella se sorprende porque no se lo había contado.",
          en: "False. He is the one traveling this summer, and he hadn't told her yet.",
          fr: "Faux. C'est l'homme qui part cet été et il ne le lui avait pas encore dit.",
        },
      },
    ],
  },
  {
    id: "list-b2-articulo-revista",
    level: "B2",
    title: "Un encargo urgente para la revista",
    context: {
      ar: "محادثة عمل بين رئيسة تحرير وزميلها فرناندو حول مقال مفقود قبل موعد الطباعة واجتماع الخميس.",
      es: "Conversación laboral entre una editora y Fernando sobre un artículo no entregado antes de enviar la revista a imprenta.",
      en: "Workplace dialogue between an editor and Fernando about a missing article before print deadline.",
      fr: "Dialogue professionnel entre une rédactrice en chef et Fernando au sujet d'un article manquant avant l'impression.",
    },
    durationLabel: "1:41",
    audioUrl: "/assets/aistudio/B2_audio_1_919ea5b1.mp3",
    transcript: `Resumen de escucha (B2): Una responsable de revista llama a su compañero Fernando para pedirle un favor urgente. Hace un mes encargó un artículo a un redactor, quien aún no lo ha entregado. Al reclamárselo, el redactor aseguró habérselo dado semanas atrás y haber borrado el archivo de su ordenador. Fernando duda de si ella lo habrá traspapelado, pero ella insiste en que ordena todos los papeles y que lo prioritario es entregar los artículos en la imprenta la semana próxima sobre un tema que demandan los lectores. Le pide a Fernando que encargue el texto con urgencia a alguno de sus amigos. Fernando acepta llamarla en cuanto sepa algo. Antes de colgar, ella le recuerda que el jueves, tras la reunión en su despacho, deberán decidir los temas de portada y el monográfico del próximo mes.`,
    questions: [
      {
        type: "mcq",
        question: "¿Cuándo encargó la mujer el artículo al redactor?",
        options: [
          "La semana pasada",
          "Hace un mes",
          "Hace tres meses",
          "El jueves por la mañana",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تذكر أنها كلفت أحد المحررين بكتابة المقال قبل شهر (hace un mes).",
          es: "Explica que «hace un mes le encargué un artículo para la revista a uno de los redactores».",
          en: "She says she commissioned the article a month ago ('hace un mes').",
          fr: "Elle précise lui avoir commandé l'article il y a un mois.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué excusa dio el redactor cuando la mujer fue a pedirle el artículo?",
        options: [
          "Que estaba enfermo y no había podido empezarlo",
          "Que ya se lo había entregado semanas antes y había borrado el archivo",
          "Que el ordenador se le había estropeado el día anterior",
          "Que pensaba entregarlo después de la reunión del jueves",
        ],
        correctIndex: 1,
        explanation: {
          ar: "ادعى المحرر أنه سلمها المقال قبل أسابيع وأنه حذف الملف من حاسوبه.",
          es: "Dijo que «hacía semanas me lo había entregado y que el archivo lo había borrado de su ordenador».",
          en: "He claimed he had handed it in weeks earlier and deleted the file.",
          fr: "Il a affirmé le lui avoir remis des semaines plus tôt et avoir supprimé le fichier.",
        },
      },
      {
        type: "true_false",
        question: "Fernando sugiere que tal vez la mujer haya traspapelado el artículo.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ يقترح فرناندو احتمال أنها ربما أضاعت الأوراق بين مستندات أخرى (a lo mejor lo has traspapelado).",
          es: "Verdadero. Fernando pregunta: «¿A lo mejor lo has traspapelado?».",
          en: "True. Fernando asks whether she might have misplaced it.",
          fr: "Vrai. Fernando suggère qu'elle l'a peut-être égaré.",
        },
      },
      {
        type: "fill",
        question: "La mujer asegura que organiza y ordena todos los _______ que le entregan.",
        answer: "papeles",
        acceptedAnswers: ["papeles", "los papeles"],
        maxWords: 3,
        explanation: {
          ar: "تؤكد أنها تنظم وترتب جميع الأوراق (todos los papeles) التي تتسلمها.",
          es: "Responde que no deja de «organizar y ordenar todos los papeles que me entregan».",
          en: "She insists she organizes all the papers ('papeles') handed to her.",
          fr: "Elle affirme trier et ranger tous les papiers (« papeles ») qu'on lui remet.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué es lo que más preocupa ahora a la mujer?",
        options: [
          "Demostrar delante del jefe que el redactor está mintiendo",
          "Recuperar el archivo borrado del ordenador",
          "Entregar los artículos en la imprenta la semana que viene",
          "Cambiar de imprenta antes de fin de mes",
        ],
        correctIndex: 2,
        explanation: {
          ar: "ما يقلقها حقاً هو تسليم المقالات للمطبعة الأسبوع المقبل، وبموضوع يطلبه القراء.",
          es: "Dice que «lo que me preocupa es que la semana que viene tengo que entregar en la imprenta los artículos».",
          en: "Her main concern is sending the articles to the printer next week.",
          fr: "Sa priorité est de remettre les articles à l'imprimerie la semaine prochaine.",
        },
      },
      {
        type: "fill",
        question: "El favor que le pide a Fernando es que encargue el texto urgentemente a uno de sus _______.",
        answer: "amigos",
        acceptedAnswers: ["amigos", "sus amigos"],
        maxWords: 3,
        explanation: {
          ar: "تطلب منه أن يكلف أحد أصدقائه (alguno de tus amigos) بكتابة المقال بشكل عاجل.",
          es: "Le pide «que se lo encargues a alguno de tus amigos, pero de forma urgente».",
          en: "She wants him to ask one of his friends ('amigos') to write it urgently.",
          fr: "Elle lui demande de confier l'article d'urgence à l'un de ses amis (« amigos »).",
        },
      },
      {
        type: "true_false",
        question: "La mujer quiere sustituir el tema del artículo por otro porque a los lectores no les interesa.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ على العكس، تريد الإبقاء على الموضوع نفسه لأن القراء يطلبونه (es algo que demandan nuestros lectores).",
          es: "Falso. Quiere que se trate ese tema «porque es algo que demandan nuestros lectores».",
          en: "False. She insists on keeping that topic because readers are asking for it.",
          fr: "Faux. Elle tient à ce sujet car il est demandé par les lecteurs.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué tienen que decidir el jueves después de la reunión?",
        options: [
          "El sueldo de los nuevos redactores",
          "Los temas de portada y el monográfico del próximo mes",
          "La fecha de las vacaciones de verano",
          "El nuevo diseño de la página web",
        ],
        correctIndex: 1,
        explanation: {
          ar: "بعد اجتماع الخميس يجب أن يقررا مواضيع الغلاف والملف الخاص بالشهر القادم.",
          es: "Recuerda que «tenemos que decidir los temas de portada y el monográfico del próximo mes».",
          en: "They have to decide the cover stories and next month's special feature.",
          fr: "Ils doivent choisir les sujets de couverture et le dossier du mois prochain.",
        },
      },
      {
        type: "fill",
        question: "La reunión del jueves tendrá lugar en el _______ de ella, como siempre.",
        answer: "despacho",
        acceptedAnswers: ["despacho", "su despacho"],
        maxWords: 3,
        explanation: {
          ar: "سيُعقد الاجتماع في مكتبها (en mi despacho) كالمعتاد.",
          es: "Cuando Fernando pregunta dónde será, responde: «En mi despacho, como siempre».",
          en: "The meeting will be held in her office ('despacho'), as always.",
          fr: "La réunion aura lieu dans son bureau (« despacho »), comme d'habitude.",
        },
      },
      {
        type: "true_false",
        question: "Al final, la mujer le pide a Fernando que procure no llegar muy tarde el jueves.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ توصيه في نهاية المكالمة بألا يتأخر كثيراً (y procura no llegar muy tarde).",
          es: "Verdadero. Termina diciéndole: «y procura no llegar muy tarde».",
          en: "True. She ends by reminding him not to arrive too late.",
          fr: "Vrai. Elle termine en lui demandant de ne pas arriver trop tard.",
        },
      },
    ],
  },
  {
    id: "list-b2-barcelona-rincones",
    level: "B2",
    title: "Entrevista a Albert Winterhalder: 500 rincones de Barcelona",
    context: {
      ar: "مقابلة إذاعية مع المصور ألبرت وينترهالدر حول كتابه المصوّر عن زوايا برشلونة التاريخية والسينمائية والسياحية.",
      es: "Entrevista radiofónica al fotógrafo Albert Winterhalder sobre la guía «500 rincones desconocidos de Barcelona».",
      en: "Radio interview with photographer Albert Winterhalder on his book exploring 500 hidden corners of Barcelona.",
      fr: "Interview radio du photographe Albert Winterhalder sur son guide des 500 recoins méconnus de Barcelone.",
    },
    durationLabel: "4:54",
    audioUrl: "/assets/aistudio/B2_audio_2_4a1d273e.mp3",
    transcript: `Resumen de escucha (B2): El locutor entrevista al fotógrafo Albert Winterhalder sobre el libro «500 rincones desconocidos de Barcelona», escrito junto a Roger. La guía reúne unas 100 fotografías, 22 mapas y casi 100 páginas que recorren desde la Barcelona romana y templaria hasta la ciudad de brujas, alquimistas, el Paralelo anarquista y los escenarios cinematográficos de Almodóvar o Woody Allen. Albert explica que realizó las fotos en agosto y coincidió con el rodaje de Woody Allen en el Parque Güell y Las Ramblas. Entre sus capítulos favoritos cita la Barcelona de la Guerra Civil —como el episodio de George Orwell en Las Ramblas—, el cine, las brujas y las antiguas masías. Sobre el turismo masivo, señala que Barcelona es más pequeña y de calles estrechas en el centro que París o Berlín, por lo que los visitantes se concentran en la misma zona.`,
    questions: [
      {
        type: "mcq",
        question: "¿Qué papel tuvo Albert Winterhalder en la creación del libro?",
        options: [
          "Fue el editor jefe de la colección",
          "Fue el fotógrafo del libro",
          "Tradujo la guía al alemán",
          "Dibujó los retratos de escritores",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يوضح ألبرت أنه المصور الذي التقط صور الكتاب (yo soy el fotógrafo).",
          es: "Albert explica que es el fotógrafo que hizo las fotografías del libro, junto a los textos de Roger.",
          en: "Albert states he was the photographer for the book.",
          fr: "Albert précise qu'il est le photographe qui a réalisé les clichés du livre.",
        },
      },
      {
        type: "fill",
        question: "La guía contiene unas cien fotografías, veintidós _______ y casi cien páginas.",
        answer: "mapas",
        acceptedAnswers: ["mapas"],
        maxWords: 3,
        explanation: {
          ar: "يضم الدليل نحو مئة صورة و22 خريطة (22 mapas) وما يقارب مئة صفحة.",
          es: "Comenta que el libro recorre la ciudad «a través de cien fotografías, veintidós mapas y casi cien páginas».",
          en: "The book features around 100 photos, 22 maps ('mapas'), and nearly 100 pages.",
          fr: "Le guide comprend une centaine de photos, 22 cartes (« mapas ») et près de 100 pages.",
        },
      },
      {
        type: "true_false",
        question: "A Albert le apena pensar que sus fotografías puedan llenar de gente sus rincones favoritos.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يقول إن المهم هو أن يأتي الناس ويستمتعوا بالمدينة مثلما استمتع هو وروجر.",
          es: "Falso. Dice que «lo importante es que la gente venga y disfrute igual que nosotros hemos hecho».",
          en: "False. He says the important thing is for visitors to come and enjoy it as they did.",
          fr: "Faux. Il affirme que l'important est que les gens viennent et profitent comme eux.",
        },
      },
      {
        type: "mcq",
        question: "¿En qué mes realizó Albert el reportaje fotográfico para ilustrar el libro?",
        options: ["En abril", "En agosto", "En octubre", "En diciembre"],
        correctIndex: 1,
        explanation: {
          ar: "التقط ألبرت الصور خلال شهر أغسطس الماضي (el mes de agosto pasado).",
          es: "Cuenta que «pasé el mes de agosto pasado haciendo fotografías de arriba abajo de la ciudad».",
          en: "He spent the previous August taking photographs all across the city.",
          fr: "Il a passé le mois d'août précédent à photographier toute la ville.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué escritor aparece mencionado en la parte favorita de Albert sobre la Guerra Civil en Las Ramblas?",
        options: [
          "Ernest Hemingway",
          "George Orwell",
          "Federico García Lorca",
          "Julio Verne",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يذكر جورج أورويل الذي دافع عن موقعه بالرصاص في لاس رامبلاس أثناء الحرب الأهلية.",
          es: "Cita la Barcelona de la Guerra Civil, donde «George Orwell se defendió a tiros en Las Ramblas».",
          en: "He mentions George Orwell defending himself on Las Ramblas during the Civil War.",
          fr: "Il cite George Orwell sur les Ramblas pendant la Guerre civile.",
        },
      },
      {
        type: "fill",
        question: "Durante su trabajo fotográfico coincidió con el rodaje de una película de Woody _______.",
        answer: "Allen",
        acceptedAnswers: ["allen", "woody allen"],
        maxWords: 3,
        explanation: {
          ar: "تزامن عمله في التصوير مع تصوير فيلم لوودي آلن (Woody Allen) في بارك غويل ولاس رامبلاس.",
          es: "Explica que coincidió con el rodaje de Woody Allen en el Parque Güell y en Las Ramblas.",
          en: "He crossed paths with Woody Allen's film shoot in Barcelona.",
          fr: "Il a croisé le tournage du film de Woody Allen à Barcelone.",
        },
      },
      {
        type: "true_false",
        question: "El libro abarca solamente la historia contemporánea de Barcelona del siglo XX.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ الدليل يبدأ من العصر الروماني وعصر فرسان الهيكل والساحرات وصولاً إلى الحاضر.",
          es: "Falso. Empieza en «la época de los romanos hasta la actualidad», pasando por templarios y brujas.",
          en: "False. It spans from Roman times and the Templars through to the present.",
          fr: "Faux. Le guide couvre de l'époque romaine et des Templiers jusqu'à nos jours.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué elemento tradicional rural dentro de la ciudad menciona Albert como un capítulo que disfrutó fotografiar?",
        options: [
          "Los faros del puerto",
          "Las viejas masías",
          "Los mercados de ganado",
          "Las estaciones de tren abandonadas",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يذكر المزارع القديمة «masías» التي ما زالت باقية في المدينة بوصفها فصلاً أحب تصويره.",
          es: "Destaca «las viejas masías que aún quedan por la ciudad» como un capítulo muy grato de fotografiar.",
          en: "He highlights the city's surviving old farmhouses ('masías').",
          fr: "Il mentionne les anciennes fermes catalanes (« masías ») qui subsistent en ville.",
        },
      },
      {
        type: "mcq",
        question: "¿Por qué se nota más la aglomeración turística en el centro de Barcelona que en París o Berlín, según Albert?",
        options: [
          "Porque Barcelona prohíbe los hoteles fuera del centro",
          "Porque los museos son gratuitos todo el año",
          "Porque es más pequeña, tiene calles estrechas y todos se concentran en el centro",
          "Porque solo hay una línea de metro",
        ],
        correctIndex: 2,
        explanation: {
          ar: "لأن برشلونة مدينة صغيرة نسبياً وشوارع وسطها ضيقة، فيتركز جميع السياح في الوسط عكس باريس وبرلين الممتدتين.",
          es: "Dice que es una ciudad pequeña con calles estrechas y todos se concentran en el centro, a diferencia de París o Berlín.",
          en: "Unlike spacious Paris or Berlin, Barcelona has narrow central streets where everyone gathers.",
          fr: "Contrairement à Paris ou Berlin, Barcelone est petite avec des rues étroites où tout le monde se concentre.",
        },
      },
      {
        type: "fill",
        question: "Según el presentador, el artículo de Quico Alsedo lamentaba que los bares de toda la vida se habían llenado de turistas y grandes _______.",
        answer: "almacenes",
        acceptedAnswers: ["almacenes", "tiendas"],
        maxWords: 3,
        explanation: {
          ar: "يذكر المقدم أن شوارع مثل لا رامبلا امتلأت بالسياح والمتاجر والمحلات الكبرى (grandes almacenes).",
          es: "Cita «tiendas y grandes almacenes que los hay lo mismo en Barcelona, en Madrid, en Pekín o en Londres».",
          en: "He mentions big department stores ('grandes almacenes') identical across global capitals.",
          fr: "Il cite les boutiques et grands magasins (« grandes almacenes ») identiques partout.",
        },
      },
    ],
  },
  {
    id: "list-b2-paco-roca",
    level: "B2",
    title: "Entrevista al historietista Paco Roca",
    context: {
      ar: "حوار مع رسام القصص المصورة الإسباني باكو روكا حول جوائزه وبداياته وشغفه بالسرد عبر الرسوم.",
      es: "Entrevista de Lucía a Paco Roca sobre sus premios, sus lecturas infantiles y su vocación por el cómic.",
      en: "Interview with Spanish comic artist Paco Roca about his awards, childhood comics, and storytelling style.",
      fr: "Interview du bédéiste Paco Roca sur ses prix, ses lectures d'enfance et sa passion pour la bande dessinée.",
    },
    durationLabel: "3:01",
    audioUrl: "/assets/aistudio/B2_audio_3_cea4c25f.mp3",
    transcript: `Resumen de escucha (B2): La periodista Lucía entrevista a Paco Roca, galardonado con el Premio Nacional del Cómic en 2008 por «Arrugas» y premiado también en el Salón del Cómic de Barcelona por «Arrugas» y «El invierno del dibujante». Paco reconoce que a sus padres les costó entender que pudiera ganarse la vida dibujando, algo habitual en su generación, aunque hoy ven que es feliz con su profesión. Explica que desde niño le ha gustado contar historias y que el cómic es el formato donde se siente más cómodo comunicándose. Recuerda haber empezado leyendo tebeos de la editorial Bruguera como Mortadelo y Filemón, Zipi y Zape o Carpanta. Además, confirma la anécdota de que incluso proponía entregar trabajos escolares en formato cómic y llegó a explicarle una ruptura sentimental a una novia mediante viñetas.`,
    questions: [
      {
        type: "mcq",
        question: "¿Por qué obra ganó Paco Roca el Premio Nacional del Cómic en 2008?",
        options: [
          "El invierno del dibujante",
          "Arrugas",
          "Carpanta",
          "La isla misteriosa",
        ],
        correctIndex: 1,
        explanation: {
          ar: "حصل باكو روكا على الجائزة الوطنية للقصص المصورة عام 2008 عن عمله «Arrugas».",
          es: "Lucía recuerda que recibió el «Premio Nacional del Cómic en 2008 por la multipremiada Arrugas».",
          en: "He won the 2008 National Comic Award for 'Arrugas'.",
          fr: "Il a remporté le Prix national de la bande dessinée en 2008 pour « Arrugas ».",
        },
      },
      {
        type: "fill",
        question: "También ganó premios en el Salón del Cómic de Barcelona por Arrugas y por El _______ del dibujante.",
        answer: "invierno",
        acceptedAnswers: ["invierno"],
        maxWords: 3,
        explanation: {
          ar: "فاز أيضاً في صالون برشلونة عن عمله «شتاء الرسام» (El invierno del dibujante).",
          es: "Se citan sus dos obras premiadas en Barcelona: «Arrugas» y «El invierno del dibujante».",
          en: "His other award-winning graphic novel mentioned is 'El invierno del dibujante'.",
          fr: "Son autre œuvre récompensée à Barcelone est « El invierno del dibujante ».",
        },
      },
      {
        type: "true_false",
        question: "Los padres de Paco Roca apoyaron desde el primer día su idea de vivir del dibujo porque lo veían muy rentable.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يقول إن إقناع والديه بأن الرسم مهنة محترمة استغرق وقتاً طويلاً، لكنهما أدركا ذلك مع الوقت.",
          es: "Falso. Confiesa que «ha costado que llegasen a entender un poco» que era una profesión decente.",
          en: "False. It took time for his parents to accept drawing as a viable profession.",
          fr: "Faux. Ses parents ont mis du temps à comprendre qu'on pouvait en vivre.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué es lo que realmente le gusta hacer a Paco Roca desde pequeño?",
        options: [
          "Pintar paisajes al óleo",
          "Contar historias",
          "Escribir novelas de terror",
          "Coleccionar revistas antiguas",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يؤكد أن ما يحبه منذ صغره هو سرد القصص (contar historias)، وقد وجد في الكوميكس وسيلته الطبيعية لذلك.",
          es: "Afirma: «lo que me gusta desde pequeño es contar historias», y la forma natural para él son los dibujos.",
          en: "He explains that what he has loved since childhood is telling stories ('contar historias').",
          fr: "Il explique que ce qu'il aime depuis petit, c'est raconter des histoires.",
        },
      },
      {
        type: "fill",
        question: "Empezó leyendo cómics de la editorial _______, como Mortadelo y Filemón o Zipi y Zape.",
        answer: "Bruguera",
        acceptedAnswers: ["bruguera"],
        maxWords: 3,
        explanation: {
          ar: "بدأ قراءة قصص دار النشر الشهيرة بروغيرا (editorial Bruguera).",
          es: "Cuenta que comenzó «leyendo los cómics de editorial Bruguera».",
          en: "He grew up reading comics from publisher Bruguera.",
          fr: "Il a commencé par les bandes dessinées des éditions Bruguera.",
        },
      },
      {
        type: "true_false",
        question: "El trabajo de Paco Roca es reconocido únicamente dentro de España.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تذكر الصحفية أن عمله معروف في إسبانيا وخارج حدودها أيضاً.",
          es: "Falso. Lucía destaca que se le reconoce «no solo aquí en España, sino fuera de nuestras fronteras».",
          en: "False. His work is recognized both in Spain and abroad.",
          fr: "Faux. Son travail est reconnu en Espagne et hors de ses frontières.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué anécdota confirma Paco sobre sus años de colegio?",
        options: [
          "Que suspendió todas las asignaturas de arte",
          "Que hizo un cómic para un trabajo escolar de Lengua",
          "Que vendía sus dibujos en el recreo",
          "Que nunca hablaba con sus profesores",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يؤكد أنه عندما عاد إلى مدرسته مؤخراً تذكر معلمه أنه قدّم عملاً لمادة اللغة على شكل قصة مصورة.",
          es: "Recuerda que un profesor rememoró que Paco «había hecho un cómic con un trabajo de Lengua».",
          en: "He recalls a teacher remembering a school Language assignment he submitted as a comic.",
          fr: "Il confirme avoir rendu un devoir d'espagnol sous forme de bande dessinée.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué situación personal llegó a comunicar en formato de viñetas?",
        options: [
          "Una petición de aumento de sueldo",
          "El fin de una relación con una novia",
          "Su matrícula en la universidad",
          "La mudanza a otra ciudad",
        ],
        correctIndex: 1,
        explanation: {
          ar: "وصل به الأمر إلى إنهاء علاقة مع صديقته بشرح الأمر لها عبر مربعات الكوميكس (en formato de viñetas).",
          es: "Lucía menciona —y Paco asiente— que «llegaste a dejar a una novia explicándoselo en formato de viñetas».",
          en: "He once explained breaking up with a girlfriend in comic-strip panels.",
          fr: "Il a même annoncé une rupture à une petite amie sous forme de vignettes.",
        },
      },
      {
        type: "fill",
        question: "Paco opina que el cómic sirve tanto para hablar del _______ como para hacer cosas didácticas.",
        answer: "alzhéimer",
        acceptedAnswers: ["alzheimer", "alzhéimer", "alzeimer"],
        maxWords: 3,
        explanation: {
          ar: "يوضح أن الكوميكس يصلح للحديث عن أي موضوع، مثل مرض ألزهايمر أو الأعمال التعليمية أو المشاعر.",
          es: "Señala que sirve «tanto para hablar del alzhéimer como para hacer cosas didácticas».",
          en: "He mentions it works both for topics like Alzheimer's and educational projects.",
          fr: "Il souligne que la BD permet autant d'aborder l'Alzheimer que des sujets didactiques.",
        },
      },
      {
        type: "true_false",
        question: "Según Paco, todos empezamos a leer con cómics, aunque muchas personas los dejan al crecer.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ يقول إن الجميع يبدأ القراءة بالكوميكس، لكن البعض يتركها مع العمر بينما يواصل هو قراءتها.",
          es: "Verdadero. Comenta que todos empezamos a leer cómics, «hay algunos que los vamos dejando con la edad» y otros que siguen.",
          en: "True. He believes everyone starts reading with comics, though some stop as they grow older.",
          fr: "Vrai. Il pense que tous commencent avec la BD, même si certains arrêtent en grandissant.",
        },
      },
    ],
  },
  {
    id: "list-b2-sonia-boda",
    level: "B2",
    title: "Reencuentro en el parque y boda aplazada",
    context: {
      ar: "حوار عفوي بين خافيير وصديقته حول لقاء قديمة من الثانوية، وتأجيل زفاف أخيه، وعمله المؤقت، وفحص الدم.",
      es: "Charla entre una mujer y Javier sobre un reencuentro tras diez años, el aplazamiento de una boda y sus trabajos.",
      en: "Lively conversation with Javier about running into a former classmate, a postponed wedding, contracts, and fasting.",
      fr: "Conversation avec Javier sur des retrouvailles inattendues, un mariage reporté, son contrat et une prise de sang.",
    },
    durationLabel: "1:42",
    audioUrl: "/assets/aistudio/B2_audio_4_77be085a.mp3",
    transcript: `Resumen de escucha (B2): Una mujer le cuenta a Javier que en el parque, estando con su hijo, se encontró con Sonia Paredes, una compañera de secundaria que tuvo un accidente de moto y a la que no veía desde hacía más de diez años. Javier ni siquiera recordaba que compartía apellido con ella, lo que hace reír a su amiga por la mala memoria que comparten él y su hermano. Javier le cuenta entonces que su hermano ya no se casa en agosto porque el restaurante anuló las bodas de ese mes por un problema con los vecinos, así que la aplazan hasta diciembre. Al comentar él que espera seguir trabajando entonces, ella se sorprende al saber que Javier renueva su contrato cada año y no es fijo como ella desde el año pasado. Además, bromean porque Javier devora la comida al haber estado en ayunas por un análisis de sangre.`,
    questions: [
      {
        type: "mcq",
        question: "¿Dónde y con quién estaba la mujer cuando se encontró con Sonia Paredes?",
        options: [
          "En un restaurante con su marido",
          "En un parque con su niño",
          "En el centro de salud antes de un análisis",
          "En la puerta del antiguo instituto",
        ],
        correctIndex: 1,
        explanation: {
          ar: "كانت المرأة في الحديقة مع طفلها الصغير عندما صادفت سونيا باريديس.",
          es: "Cuenta: «El otro día fui a un parque con mi niño y allí me encontré con Sonia Paredes».",
          en: "She was at a park with her young son when she bumped into Sonia.",
          fr: "Elle était au parc avec son petit garçon lorsqu'elle a croisé Sonia.",
        },
      },
      {
        type: "fill",
        question: "Hacía más de _______ años que no veía a Sonia Paredes.",
        answer: "diez",
        acceptedAnswers: ["diez", "10"],
        maxWords: 3,
        explanation: {
          ar: "لم تكن قد رأتها منذ أكثر من عشر سنوات (más de diez años).",
          es: "Explica que «llevaba más de diez años sin verla».",
          en: "She hadn't seen Sonia in over ten ('diez') years.",
          fr: "Cela faisait plus de dix (« diez ») ans qu'elle ne l'avait pas vue.",
        },
      },
      {
        type: "true_false",
        question: "Javier recordaba perfectamente que Sonia tenía el mismo apellido que él.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يتفاجأ خافيير عندما يعلم أن اسم عائلتها «باريديس» مثله ويقول إنه لم يكن يعلم ذلك.",
          es: "Falso. Se sorprende: «¿En serio que se llamaba Paredes como yo? De verdad que no lo sabía».",
          en: "False. Javier didn't even remember she shared his surname Paredes.",
          fr: "Faux. Javier ignorait même qu'elle portait le même nom de famille que lui.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué le ocurrió a Sonia en la época de la secundaria?",
        options: [
          "Se mudó con su familia a otro país",
          "Tuvo un accidente de moto",
          "Ganó una beca para estudiar arte",
          "Dejó los estudios antes de graduarse",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تذكرها بأنها الفتاة التي تعرضت لحادث دراجة نارية في المرحلة الثانوية.",
          es: "La identifica como «aquella chica de la secundaria que tuvo un accidente de moto».",
          en: "She identifies Sonia as the classmate who had a motorbike accident.",
          fr: "Elle la décrit comme la camarade de lycée qui a eu un accident de moto.",
        },
      },
      {
        type: "mcq",
        question: "¿Por qué se anuló la boda de agosto del hermano de Javier?",
        options: [
          "Porque el hermano olvidó la fecha exacta",
          "Porque la pareja decidió separarse",
          "Porque el restaurante canceló las bodas de agosto por un problema con los vecinos",
          "Porque el restaurante cerró definitivamente por reformas",
        ],
        correctIndex: 2,
        explanation: {
          ar: "المطعم ألغى جميع حفلات الزفاف المقررة في أغسطس بسبب مشكلة مع الجيران.",
          es: "En el restaurante «han anulado todas las bodas que iban a celebrar en agosto por un problema con los vecinos».",
          en: "The restaurant cancelled all August weddings due to an issue with neighbors.",
          fr: "Le restaurant a annulé les mariages d'août à cause d'un problème avec les voisins.",
        },
      },
      {
        type: "fill",
        question: "Finalmente, el hermano de Javier y su novia dejan la boda para el mes de _______.",
        answer: "diciembre",
        acceptedAnswers: ["diciembre"],
        maxWords: 3,
        explanation: {
          ar: "أجّلا الزفاف ليُقام في شهر ديسمبر (para diciembre).",
          es: "Javier aclara que sí se casan, «pero lo dejan para diciembre».",
          en: "They postponed the wedding to December ('diciembre').",
          fr: "Ils reportent finalement le mariage au mois de décembre (« diciembre »).",
        },
      },
      {
        type: "true_false",
        question: "La amiga de Javier consiguió un puesto fijo en el trabajo el año pasado.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ تقول له إنها أصبحت موظفة دائمة في العام الماضي (me hicieron fija el año pasado).",
          es: "Verdadero. Dice: «A mí me hicieron fija el año pasado».",
          en: "True. She became a permanent employee last year.",
          fr: "Vrai. Elle a été titularisée l'année dernière.",
        },
      },
      {
        type: "mcq",
        question: "¿Cuál es la situación laboral actual de Javier?",
        options: [
          "Está en paro desde enero",
          "Tiene contrato indefinido desde hace cinco años",
          "Renueva su contrato cada año, aunque no le quita el sueño",
          "Acaba de abrir su propia empresa",
        ],
        correctIndex: 2,
        explanation: {
          ar: "يجدد عقده كل عام لكنه لا يقلق كثيراً بشأن ذلك (eso no me quita el sueño).",
          es: "Explica: «Yo sigo renovando cada año mi contrato, pero eso no me quita el sueño».",
          en: "He renews his contract annually, though he doesn't lose sleep over it.",
          fr: "Il renouvelle son contrat chaque année, sans que cela l'empêche de dormir.",
        },
      },
      {
        type: "fill",
        question: "Javier tenía tanta hambre y devoraba la comida porque estuvo en _______ por un análisis de sangre.",
        answer: "ayunas",
        acceptedAnswers: ["ayunas"],
        maxWords: 3,
        explanation: {
          ar: "كان جائعاً للغاية لأنه ذهب صائماً (en ayunas) لإجراء تحليل دم في الصباح.",
          es: "Se justifica diciendo: «estaba en ayunas» por un análisis de sangre.",
          en: "He had been fasting ('en ayunas') for a morning blood test.",
          fr: "Il était à jeun (« en ayunas ») pour une prise de sang le matin.",
        },
      },
      {
        type: "true_false",
        question: "La mujer está a dieta, pero Javier piensa que en realidad está muy delgada.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ تقول إنها تتبع حمية، فيرد خافيير بأنها نحيفة جداً حتى إن عظامها تظهر.",
          es: "Verdadero. Ella afirma estar a dieta y él replica: «¡Pero si estás delgadísima, se te ven los huesos!».",
          en: "True. She says she's on a diet, while Javier insists she is already super thin.",
          fr: "Vrai. Elle suit un régime, mais Javier lui dit qu'elle est déjà très mince.",
        },
      },
    ],
  },
  {
    id: "list-b2-lima-bicicleta",
    level: "B2",
    title: "Lima sobre dos ruedas: tráfico y cultura ciclista",
    context: {
      ar: "تقرير صوتي عن حركة المرور الصعبة في ليما عاصمة بيرو والمبادرات البلدية والخاصة لتشجيع ركوب الدراجات.",
      es: "Reportaje sobre el caótico tráfico de Lima y las iniciativas municipales y privadas para fomentar el uso de la bicicleta.",
      en: "Report on Lima's chaotic traffic and municipal, rental, and activist cycling initiatives.",
      fr: "Reportage sur le trafic chaotique à Lima et les initiatives municipales et citoyennes en faveur du vélo.",
    },
    durationLabel: "3:00",
    audioUrl: "/assets/aistudio/B2_audio_5_d9f5bf23.mp3",
    transcript: `Resumen de escucha (B2): El reportaje explica que los limeños suelen definir su ciudad por tres rasgos: el ceviche, la nube gris de nueve meses al año y el tráfico caótico. De los 90.000 accidentes de tráfico anuales de Perú, 40.000 ocurren en Lima. Frente a ello, el Ayuntamiento cuenta con un equipo dedicado al transporte no motorizado que ofrece en su web mapas de los 120 km de ciclovías y puntos de aparcamiento seguro junto a estaciones de tren y autobús. Además, distritos como San Borja disponen de alquiler temporal, y los domingos por la mañana se prohíbe el tráfico motorizado en ciertas zonas. En Miraflores funciona Mirabici (de 6 a 20 h) y la empresa Una vuelta en bicicleta (paseos guiados de dos horas por 20 soles). También existen el club Antiguas bicicletas de colección (calle Las Heras 542, Lince) y colectivos activos como Cicloacción y Activicismo.`,
    questions: [
      {
        type: "mcq",
        question: "¿Cuántos meses al año suele cubrir una nube gris la ciudad de Lima según el audio?",
        options: ["Tres meses", "Seis meses", "Nueve meses", "Once meses"],
        correctIndex: 2,
        explanation: {
          ar: "تغطي سحابة رمادية العاصمة لمدة تسعة أشهر في السنة (nueve meses al año).",
          es: "Uno de los tres rasgos que nombra un limeño es «la nube gris instalada sobre la capital nueve meses al año».",
          en: "Lima has a grey cloud hanging over it nine months a year.",
          fr: "Un nuage gris couvre la capitale neuf mois par an.",
        },
      },
      {
        type: "mcq",
        question: "De los 90.000 accidentes de tráfico anuales en todo Perú, ¿cuántos suceden en Lima?",
        options: ["12.000", "20.000", "40.000", "60.000"],
        correctIndex: 2,
        explanation: {
          ar: "يقع 40,000 حادث من أصل 90,000 حادث سنوي في بيرو داخل العاصمة ليما.",
          es: "El texto precisa que «de los 90.000 registrados cada año en todo el Perú, 40.000 tuvieron lugar en la capital».",
          en: "Out of 90,000 annual accidents nationwide, 40,000 happen in Lima.",
          fr: "Sur 90 000 accidents annuels au Pérou, 40 000 surviennent à Lima.",
        },
      },
      {
        type: "fill",
        question: "La página web del Ayuntamiento muestra mapas con los 120 kilómetros de _______ o carriles bici.",
        answer: "ciclovías",
        acceptedAnswers: ["ciclovías", "ciclovias"],
        maxWords: 3,
        explanation: {
          ar: "يوجد 120 كيلومتراً من مسارات الدراجات المسماة محلياً «ciclovías».",
          es: "Se mencionan «los 120 kilómetros de ciclovías o carriles bici existentes hoy en día».",
          en: "The city website maps 120 km of bike lanes ('ciclovías').",
          fr: "Le site municipal recense 120 km de pistes cyclables (« ciclovías »).",
        },
      },
      {
        type: "true_false",
        question: "Lima es la única ciudad de todo el continente americano con una oficina municipal de transporte no motorizado.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ بل هي واحدة من عاصمتين فقط في أمريكا اللاتينية وإيبيريا (una de las dos únicas capitales iberoamericanas).",
          es: "Falso. El reportaje dice que es «una de las dos únicas capitales iberoamericanas» con ese equipo.",
          en: "False. It is one of only two Ibero-American capitals with such a municipal team.",
          fr: "Faux. C'est l'une des deux seules capitales ibéro-américaines à disposer d'une telle équipe.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué ocurre todos los domingos por la mañana en determinadas zonas de Lima?",
        options: [
          "Los autobuses urbanos son gratuitos",
          "Se prohíbe el tráfico motorizado",
          "Se cierran todas las estaciones de tren",
          "Se celebran carreras profesionales de ciclismo",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يُمنع مرور المركبات ذات المحركات في مناطق محددة صباح كل يوم أحد.",
          es: "Está «prohibido el tráfico motorizado en determinadas zonas de la ciudad todos los domingos por la mañana».",
          en: "Motorized traffic is banned in certain city areas every Sunday morning.",
          fr: "La circulation motorisée est interdite dans certaines zones chaque dimanche matin.",
        },
      },
      {
        type: "fill",
        question: "El servicio Mirabici, en Miraflores, abre todos los días desde las seis de la mañana hasta las _______ de la tarde.",
        answer: "ocho",
        acceptedAnswers: ["ocho", "8", "20", "veinte"],
        maxWords: 3,
        explanation: {
          ar: "يعمل «ميرابيسي» يومياً من السادسة صباحاً حتى الثامنة مساءً (ocho de la tarde).",
          es: "Está abierto «desde las seis de la mañana hasta las ocho de la tarde».",
          en: "Mirabici operates daily from 6 a.m. until 8 ('ocho') p.m.",
          fr: "Mirabici est ouvert tous les jours de 6 h à 20 h (« ocho de la tarde »).",
        },
      },
      {
        type: "mcq",
        question: "¿Cuánto cuesta un paseo guiado de dos horas en la empresa «Una vuelta en bicicleta»?",
        options: ["10 soles", "20 soles", "40 soles", "Es gratuito con abono de transporte"],
        correctIndex: 1,
        explanation: {
          ar: "تبلغ تكلفة استعارة الدراجة مع جولة إرشادية لمدة ساعتين 20 سولاً (20 soles).",
          es: "Indica que «el precio por dos horas de préstamo es de 20 soles».",
          en: "The price for two hours with a specialized guide is 20 soles.",
          fr: "Le tarif pour deux heures est de 20 soles.",
        },
      },
      {
        type: "true_false",
        question: "En los alrededores de muchas estaciones importantes de tren y autobús hay aparcamientos comunitarios exclusivos para bicicletas.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ أُنشئت مساحات خاصة للدراجات قرب معظم محطات القطار والحافلات المهمة.",
          es: "Verdadero. Se ha creado un espacio que «solo pueden ocupar las bicicletas» cerca de estaciones y paradas.",
          en: "True. Dedicated bike-only parking areas exist near major train and bus stops.",
          fr: "Vrai. Des espaces réservés aux vélos ont été aménagés près des gares et arrêts.",
        },
      },
      {
        type: "fill",
        question: "El club Antiguas bicicletas de colección está situado en el distrito de _______.",
        answer: "Lince",
        acceptedAnswers: ["lince"],
        maxWords: 3,
        explanation: {
          ar: "يقع نادي الدراجات الكلاسيكية في شارع لاس هيراس 542 في حي لينسي (Lince).",
          es: "Se ubica en «la calle Las Heras 542, en el distrito de Lince».",
          en: "The vintage bike club is located in the district of Lince.",
          fr: "Le club de vélos de collection se trouve dans le district de Lince.",
        },
      },
      {
        type: "true_false",
        question: "Los colectivos Cicloacción y Activicismo organizan actividades abiertas casi todas las semanas.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ ينظمان فعاليات مفتوحة كل أسبوع تقريباً ويعلنان عنها عبر شبكات التواصل الاجتماعي.",
          es: "Verdadero. «Organizan eventos abiertos prácticamente cada semana» por redes sociales.",
          en: "True. Both pro-bike collectives organize open events nearly every week.",
          fr: "Vrai. Les deux collectifs organisent des événements ouverts presque chaque semaine.",
        },
      },
    ],
  },
  {
    id: "list-b2-estacionamiento",
    level: "B2",
    title: "Nuevo modelo de estacionamiento regulado y parquímetros",
    context: {
      ar: "تقرير إخباري حول التعديلات الجديدة على نظام ركن السيارات وعدادات الوقوف والقيود البيئية.",
      es: "Noticia sobre la reforma de los parquímetros, las tarifas según contaminación y las posibles restricciones urbanas.",
      en: "News report on new regulated parking rules, emission-based fees, extended hours, and vehicle restrictions.",
      fr: "Actualité sur le nouveau modèle de stationnement réglementé, les tarifs selon la pollution et les restrictions urbaines.",
    },
    durationLabel: "2:01",
    audioUrl: "/assets/aistudio/B2_audio_6_82396df1.mp3",
    transcript: `Resumen de escucha (B2): El alcalde de la ciudad y el coordinador general de tráfico anunciaron en rueda de prensa que este verano entrará en vigor el nuevo servicio de estacionamiento regulado. Los parquímetros subirán sus tarifas una media del 10 % —incluyendo una subida específica para coches matriculados hace más de diez años— y se ampliará el horario de ocho de la mañana a nueve de la noche, medida criticada por las asociaciones de vecinos. Los nuevos aparatos penalizarán a los vehículos más contaminantes y subirán un 10 % el tique en horas de mayor demanda, afectando la primera medida también a los residentes. Además, la recaudación extra se destinará exclusivamente a sostenibilidad medioambiental y se estudia restringir el acceso a ciertas zonas urbanas con pegatinas identificativas según emisiones, como ya ocurre en otros países.`,
    questions: [
      {
        type: "mcq",
        question: "¿Cuándo se pondrá en marcha el nuevo modelo de estacionamiento regulado?",
        options: [
          "A partir del próximo invierno",
          "Este verano",
          "En un plazo de diez años",
          "El próximo lunes",
        ],
        correctIndex: 1,
        explanation: {
          ar: "أعلن رئيس البلدية ومنسق المرور أن النظام الجديد سيبدأ العمل به هذا الصيف (este verano).",
          es: "Explicaron en rueda de prensa que «se pondrá en marcha este verano».",
          en: "They announced the new model will launch this summer.",
          fr: "Ils ont annoncé que le nouveau modèle entrera en vigueur cet été.",
        },
      },
      {
        type: "fill",
        question: "Los parquímetros incrementarán sus tarifas una media del _______ por ciento.",
        answer: "10",
        acceptedAnswers: ["10", "diez"],
        maxWords: 3,
        explanation: {
          ar: "ستشهد عدادات الوقوف زيادة متوسطة في الأسعار بنسبة 10 في المئة (del 10%).",
          es: "Según la información, «los parquímetros verán incrementadas sus tarifas una media del 10 %».",
          en: "Parking meter rates will increase by an average of 10 percent.",
          fr: "Les parcmètres augmenteront leurs tarifs de 10 % en moyenne.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué vehículos sufrirán una subida específica de las tasas según el anuncio inicial?",
        options: [
          "Los coches eléctricos y motocicletas",
          "Los vehículos matriculados hace más de una década",
          "Todos los coches de alquiler turístico",
          "Únicamente las furgonetas de reparto",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تشمل الزيادة المركبات المسجلة منذ أكثر من عقد (hace más de una década)، أي منذ أكثر من 10 سنوات.",
          es: "Incluirá «una subida de las tasas para los vehículos matriculados hace más de una década».",
          en: "Vehicles registered over a decade ago face higher fees.",
          fr: "Les véhicules immatriculés il y a plus de dix ans subiront une hausse des taxes.",
        },
      },
      {
        type: "true_false",
        question: "Las asociaciones de vecinos han aplaudido la ampliación del horario hasta las nueve de la noche.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ فقد انتقدت جمعيات الجيران تمديد الساعات لأنه يضر بالسكان العائدين إلى منازلهم قبل تلك الساعة.",
          es: "Falso. Fue «una medida criticada por las asociaciones de vecinos porque perjudica a los vecinos que regresen a casa antes de esa hora».",
          en: "False. Neighborhood associations criticized the extended evening hours.",
          fr: "Faux. Les associations de quartier ont critiqué l'extension horaire jusqu'à 21 h.",
        },
      },
      {
        type: "fill",
        question: "El horario regulado se extenderá desde las ocho de la mañana hasta las _______ de la noche.",
        answer: "nueve",
        acceptedAnswers: ["nueve", "9", "21"],
        maxWords: 3,
        explanation: {
          ar: "سيتمدد توقيت العدادات من الثامنة صباحاً حتى التاسعة مساءً (nueve de la noche).",
          es: "Se extenderá «desde las ocho hasta las nueve de la noche».",
          en: "Regulated parking hours will run from 8 a.m. until 9 ('nueve') p.m.",
          fr: "Les horaires s'étendront de huit heures à neuf heures du soir (« nueve »).",
        },
      },
      {
        type: "mcq",
        question: "¿En qué se empleará exclusivamente el incremento de recaudación de los parquímetros?",
        options: [
          "En ampliar las carreteras periféricas",
          "En medidas de sostenibilidad medioambiental",
          "En subvencionar la compra de coches nuevos",
          "En contratar más agentes nocturnos",
        ],
        correctIndex: 1,
        explanation: {
          ar: "سيُخصص العائد الإضافي حصرياً لتدابير الاستدامة البيئية (medidas de sostenibilidad medioambiental).",
          es: "Se dedicará «exclusivamente a medidas de sostenibilidad medioambiental».",
          en: "The extra revenue will go exclusively toward environmental sustainability measures.",
          fr: "Les recettes supplémentaires seront dédiées exclusivement au développement durable.",
        },
      },
      {
        type: "true_false",
        question: "Los residentes quedarán totalmente exentos de la penalización por coche contaminante.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يؤكد التقرير أن الإجراء الأول المتعلق بتغريم السيارات الملوثة سيشمل السكان المقيمين أيضاً.",
          es: "Falso. El locutor afirma que «la primera medida afectará también a los residentes».",
          en: "False. The first measure (pollution penalty) will also affect residents.",
          fr: "Faux. La première mesure touchera également les résidents.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué otro mecanismo permitirá modular el precio del aparcamiento según los nuevos aparatos?",
        options: [
          "El color de la carrocería del automóvil",
          "La congestión del tráfico y la demanda horaria",
          "El número de pasajeros dentro del coche",
          "La distancia desde el domicilio del conductor",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يتيح النظام زيادة التعرفة عند الازدحام المروري وفي ساعات الذروة بنسبة 10%، وتعديلها حسب نسبة التلوث.",
          es: "Permitirá incrementar las tarifas «en casos de congestión del tráfico» y en las horas de mayor demanda.",
          en: "Tariffs can also rise during traffic congestion and peak parking demand.",
          fr: "Les tarifs pourront augmenter en cas d'embouteillages et aux heures de forte demande.",
        },
      },
      {
        type: "fill",
        question: "En otros países cada coche lleva una _______ para determinar en qué zonas urbanas puede entrar.",
        answer: "pegatina",
        acceptedAnswers: ["pegatina", "una pegatina"],
        maxWords: 3,
        explanation: {
          ar: "في بلدان أخرى تحمل كل سيارة ملصقاً (una pegatina) يحدد المناطق التي يُمنع دخولها.",
          es: "Explica que en otros países «cada coche lleva una pegatina» que regula el acceso urbano.",
          en: "In other countries, each car displays a sticker ('pegatina') regulating zone access.",
          fr: "Dans d'autres pays, chaque voiture porte une vignette (« pegatina ») d'accès.",
        },
      },
      {
        type: "true_false",
        question: "Se baraja restringir la circulación en ciertas zonas urbanas a los vehículos fabricados hace más de 10 años.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ من بين التدابير المطروحة تقييد سير السيارات الأكثر تلويثاً والمصنوعة قبل أكثر من عشر سنوات.",
          es: "Verdadero. Se estudia «restringir la circulación de los vehículos que más contaminan, principalmente los fabricados hace más de 10 años».",
          en: "True. Restricting older, high-polluting vehicles made over 10 years ago is under consideration.",
          fr: "Vrai. Il est envisagé de restreindre la circulation des véhicules fabriqués il y a plus de 10 ans.",
        },
      },
    ],
  },
  {
    id: "list-b2-tecnologia-naturaleza",
    level: "B2",
    title: "Ciudad, tecnología y sed de adrenalina",
    context: {
      ar: "تأمل أدبي وفلسفي حول النمو الحضري في المكسيك، واعتمادنا على التكنولوجيا، والعلاقة المتناقضة مع الطبيعة والمخاطر.",
      es: "Reflexión de un escritor mexicano sobre la transformación urbana, la dependencia tecnológica, la ecología y la adrenalina.",
      en: "Mexican author's essay on rapid urban growth, technological dependence, ecological tension, and extreme thrills.",
      fr: "Réflexion d'un écrivain mexicain sur l'urbanisation, la dépendance technologique, la nature et l'adrénaline.",
    },
    durationLabel: "3:10",
    audioUrl: "/assets/aistudio/B2_audio_7_c09feb0e.mp3",
    transcript: `Resumen de escucha (B2): El autor recuerda que al nacer la Ciudad de México tenía cuatro millones de habitantes y hoy ronda entre 16 y 20 millones, mientras sitios como Cancún pasaron de ser una playa desierta a una ciudad impulsada por el presidente Luis Echeverría en los años setenta, destruyendo su biodiversidad. Señala que el planeta ha alcanzado un límite y que nuestra dependencia eléctrica nos vuelve vulnerables —citando a Paul Virilio: «cada tecnología crea su propio accidente»—, tema central de su última novela, descrita por Carlos Puig como «futurista sin ciencia ficción». Aunque defiende proteger la naturaleza, admite la tensión económica del turismo y usa el arrecife de coral (hermoso pero hogar de tiburones) como metáfora. Concluye analizando la búsqueda humana de adrenalina extrema y cómo la abundancia de recursos genera nuevos vicios y placeres.`,
    questions: [
      {
        type: "mcq",
        question: "¿Cuántos habitantes tenía la Ciudad de México cuando nació el hablante?",
        options: [
          "Dos millones",
          "Cuatro millones",
          "Dieciséis millones",
          "Veinte millones",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يذكر أن مدينة مكسيكو كان يسكنها 4 ملايين نسمة عند ولادته، واليوم بين 16 و20 مليوناً.",
          es: "Comienza diciendo: «Cuando nací, la Ciudad de México tenía cuatro millones de habitantes».",
          en: "When he was born, Mexico City had four million inhabitants.",
          fr: "À sa naissance, Mexico comptait quatre millions d'habitants.",
        },
      },
      {
        type: "fill",
        question: "Cancún era una playa desierta que se convirtió en ciudad por decisión del presidente Luis _______ en los años 70.",
        answer: "Echeverría",
        acceptedAnswers: ["echeverría", "echeverria", "luis echeverría", "luis echeverria"],
        maxWords: 3,
        explanation: {
          ar: "تحولت كانكون من شاطئ مهجور إلى مدينة بقرار من الرئيس لويس إتشيفيريا في السبعينيات.",
          es: "Cita que ocurrió «por decisión del presidente Luis Echeverría en los años setenta del siglo pasado».",
          en: "It became a city under President Luis Echeverría in the 1970s.",
          fr: "C'est sous l'impulsion du président Luis Echeverría dans les années 70.",
        },
      },
      {
        type: "true_false",
        question: "El hablante considera que la idea de mantener un paraíso natural completamente intacto es realista y fácil de lograr.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يصف فكرة الفردوس البكر بأنها وهم رومانسي مبالغ فيه لأن الناس يحتاجون للعمل والأكل أيضاً.",
          es: "Falso. Dice que «la idea de un paraíso intacto es quizá una ilusión demasiado romántica».",
          en: "False. He calls the idea of a completely untouched paradise an overly romantic illusion.",
          fr: "Faux. Il juge l'idée d'un paradis intact comme une illusion trop romantique.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué cita del pensador Paul Virilio menciona el autor sobre la tecnología?",
        options: [
          "La tecnología siempre supera los límites del planeta",
          "Cada tecnología crea su propio accidente",
          "Sin electricidad desaparece la civilización moderna",
          "El progreso destruye toda biodiversidad marina",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يستشهد بمقولة بول فيريليو: «كل تقنية تخلق حادثها الخاص» (مثل الكهرباء التي تولّد الانقطاع).",
          es: "Cita literalmente a Paul Virilio: «cada tecnología crea su propio accidente. La luz eléctrica, por ejemplo, genera el apagón».",
          en: "He quotes Paul Virilio: 'Every technology creates its own accident.'",
          fr: "Il cite Paul Virilio : « chaque technologie crée son propre accident ».",
        },
      },
      {
        type: "mcq",
        question: "¿Cómo definió el periodista mexicano Carlos Puig la última novela del hablante?",
        options: [
          "Como un tratado histórico sobre México",
          "Como una novela futurista sin ciencia ficción",
          "Como una guía turística de Cancún",
          "Como una biografía ecológica",
        ],
        correctIndex: 1,
        explanation: {
          ar: "وصفها الصحفي كارلوس بويغ بأنها «رواية مستقبلية بلا خيال علمي».",
          es: "Recuerda la definición de Carlos Puig: «Es una novela futurista sin ciencia ficción».",
          en: "Carlos Puig called it 'a futuristic novel without science fiction.'",
          fr: "Carlos Puig l'a décrite comme « un roman futuriste sans science-fiction ».",
        },
      },
      {
        type: "fill",
        question: "El autor utiliza el _______ como metáfora de las atracciones y los límites de la naturaleza.",
        answer: "arrecife",
        acceptedAnswers: ["arrecife", "el arrecife"],
        maxWords: 3,
        explanation: {
          ar: "يستخدم الشعاب المرجانية (el arrecife) كاستعارة لجمال الطبيعة وحدودها بسبب وجود أسماك القرش.",
          es: "Explica: «Me gusta el arrecife como metáfora de las atracciones y los límites que brinda la naturaleza».",
          en: "He uses the coral reef ('arrecife') as a metaphor for nature's beauty and danger.",
          fr: "Il utilise le récif corallien (« arrecife ») comme métaphore des attraits et limites naturels.",
        },
      },
      {
        type: "true_false",
        question: "Según el texto, el ser humano siente atracción por peligros como la Fórmula 1 o los deportes extremos.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ يؤكد أن الإنسان يحتاج إلى الأدرينالين وأن السرعة والرياضات الخطرة تشكل تهديدات جذابة.",
          es: "Verdadero. Señala que «el ser humano necesita adrenalina» y cita la Fórmula 1 como amenaza atractiva.",
          en: "True. Humans crave adrenaline and see extreme risks like Formula 1 as attractive threats.",
          fr: "Vrai. L'être humain a besoin d'adrénaline et trouve les sports extrêmes fascinants.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué ejemplo extremo de búsqueda de adrenalina menciona al final del audio?",
        options: [
          "Cruzar el océano en una balsa de madera",
          "Lanzarse en paracaídas llevando esquís para aterrizar en una colina nevada",
          "Bucear sin oxígeno entre tiburones blancos",
          "Conducir de noche por el desierto sin luces",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يذكر أن بعض الناس يقفزون بالمظلات وهم يرتدون الزلاجات للهبوط على تل ثلجي.",
          es: "Cuenta que «hay gente que se lanza en paracaídas llevando esquís para aterrizar en una colina nevada».",
          en: "He describes people skydiving with skis on to land on snowy slopes.",
          fr: "Il cite ceux qui sautent en parachute avec des skis pour atterrir sur une colline enneigée.",
        },
      },
      {
        type: "fill",
        question: "Al final reflexiona que, cuando hay recursos y dinero, se inventan placeres y aparecen nuevos _______.",
        answer: "vicios",
        acceptedAnswers: ["vicios"],
        maxWords: 3,
        explanation: {
          ar: "يختتم بالقول إن توفر الموارد يؤدي إلى ابتكار متع جديدة وظهور رذائل أو عادات خطرة جديدة (nuevos vicios).",
          es: "Concluye: «Cuando hay recursos, aparecen nuevos vicios».",
          en: "He concludes that when wealth is abundant, new vices ('vicios') emerge.",
          fr: "Il conclut que l'abondance de ressources fait apparaître de nouveaux vices (« vicios »).",
        },
      },
      {
        type: "true_false",
        question: "El autor afirma que poner un hotel en la selva solo tiene consecuencias positivas y ningún perjuicio.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يقول إن بناء فندق في الغابة قد يضر بالطبيعة، لكنه في الوقت نفسه يوفر لقمة العيش لكثير من الناس.",
          es: "Falso. Reconoce el dilema: «puede perjudicar a la naturaleza, pero le da de comer a muchas personas».",
          en: "False. He notes it can harm nature while also feeding many families.",
          fr: "Faux. Il souligne le dilemme : cela nuit à la nature mais nourrit de nombreuses personnes.",
        },
      },
    ],
  },
  {
    id: "list-b2-infancia-lectura",
    level: "B2",
    title: "Memorias de infancia, escuela y vocación literaria",
    context: {
      ar: "سيرة ذاتية مسموعة يستعيد فيها كاتب طفولته، ومعلميه، والأفلام، وقراءاته الأولى ومسرحيته الممنوعة.",
      es: "Relato autobiográfico sobre la infancia de un escritor, su educación escolar, la música familiar y sus primeras lecturas.",
      en: "Autobiographical memoir on an author's childhood, key teachers, family songs, early reading, and banned teenage play.",
      fr: "Récit autobiographique d'un écrivain sur son enfance, ses professeurs, ses lectures fondatrices et sa première pièce.",
    },
    durationLabel: "2:40",
    audioUrl: "/assets/aistudio/B2_audio_8_1d9708f1.mp3",
    transcript: `Resumen de escucha (B2): El narrador evoca su infancia privilegiada como hijo, nieto y sobrino único hasta el nacimiento de su hermana a los seis años. A esa edad entró en la escuela de los jesuitas, donde Luis Molina —hoy amigo suyo— despertó su deseo de seguir estudiando y convenció a su padre cuando lo habitual en familias trabajadoras era dejar el colegio a los 12 años. Recuerda el cine de verano —evitando los melodramas mexicanos— y los villancicos navideños de su abuela Leonor, su madre y su tía Juani. Cursó el bachillerato elemental en los Salesianos de Úbeda (11-14 años) y el superior en el instituto San Juan de la Cruz. A los 11 o 12 años descubrió a Julio Verne («La isla misteriosa») y Mark Twain, y a los 16 escribió «La academia», prohibida un día antes de su estreno durante la dictadura.`,
    questions: [
      {
        type: "mcq",
        question: "¿Qué edad tenía el narrador cuando nació su hermana?",
        options: ["Cuatro años", "Seis años", "Once años", "Doce años"],
        correctIndex: 1,
        explanation: {
          ar: "كان يبلغ من العمر ست سنوات عندما وُلدت أخته، وقبل ذلك كان الطفل الوحيد المدلل في العائلة.",
          es: "Recuerda: «Cuando mi hermana nació, yo ya tenía seis años».",
          en: "He was already six years old when his sister was born.",
          fr: "Il avait déjà six ans à la naissance de sa sœur.",
        },
      },
      {
        type: "mcq",
        question: "¿De quién recibió el impulso decisivo para seguir estudiando en lugar de ponerse a trabajar a los 12 años?",
        options: [
          "De su abuela Leonor",
          "De su maestro Luis Molina",
          "De un director de teatro local",
          "De su tío mayor",
        ],
        correctIndex: 1,
        explanation: {
          ar: "أستاذه لويس مولينا هو من غرس فيه الرغبة في مواصلة الدراسة وأقنع والده بالسماح له بذلك.",
          es: "Menciona a su maestro Luis Molina, quien «sembró en mí el deseo consciente de seguir estudiando y convenció a mi padre».",
          en: "His teacher Luis Molina inspired him and convinced his father to let him keep studying.",
          fr: "Son instituteur Luis Molina a éveillé son désir d'étudier et a convaincu son père.",
        },
      },
      {
        type: "true_false",
        question: "Al narrador le encantaban todas las películas del cine de verano, incluidos los melodramas mexicanos de llorar.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ يقول إن جميع الأفلام كانت تعجبه باستثناء أفلام البكاء والميلودراما المكسيكية بالأبيض والأسود.",
          es: "Falso. Le gustaban todas «salvo las de llorar, que eran melodramas mexicanos en blanco y negro».",
          en: "False. He liked all movies except the tearjerker black-and-white Mexican melodramas.",
          fr: "Faux. Il aimait tous les films sauf les mélodrames mexicains tristes.",
        },
      },
      {
        type: "fill",
        question: "Cuando se acercaba la Navidad, las mujeres de su familia cantaban _______ mientras arreglaban la casa.",
        answer: "villancicos",
        acceptedAnswers: ["villancicos"],
        maxWords: 3,
        explanation: {
          ar: "مع اقتراب عيد الميلاد، كانت جدته وأمه وخالته خواني يغنين ترانيم الميلاد (villancicos).",
          es: "Recuerda que «pasaban la mañana cantando villancicos mientras hacían la cama y arreglaban la casa».",
          en: "The women of his family spent Christmas mornings singing carols ('villancicos').",
          fr: "Les femmes de la famille chantaient des chants de Noël (« villancicos »).",
        },
      },
      {
        type: "mcq",
        question: "¿Qué descubrió durante su bachillerato elemental en el colegio Salesiano de Úbeda?",
        options: [
          "Que las aulas eran demasiado pequeñas",
          "Que los alumnos podían recibir un trato distinto según la posición social de su familia",
          "Que solo se estudiaban matemáticas y latín",
          "Que ningún profesor leía novelas",
        ],
        correctIndex: 1,
        explanation: {
          ar: "اكتشف هناك أنه يمكن معاملة الطالب بشكل مختلف تبعاً للمكانة الاجتماعية لعائلته.",
          es: "Cuenta que allí «descubrí que a uno lo podían tratar de manera distinta según la posición social que tuviera su familia».",
          en: "He realized students could be treated differently based on their family's social class.",
          fr: "Il y a découvert qu'on pouvait traiter différemment les élèves selon leur rang social.",
        },
      },
      {
        type: "fill",
        question: "La novela que quizás ha leído más veces en su vida es La isla _______ de Julio Verne.",
        answer: "misteriosa",
        acceptedAnswers: ["misteriosa"],
        maxWords: 3,
        explanation: {
          ar: "الرواية التي قرأها أكثر من غيرها في حياته هي «الجزيرة الغامضة» (La isla misteriosa) لجول فيرن.",
          es: "Afirma que quizás es «La isla misteriosa de Verne».",
          en: "The novel he reread most is Jules Verne's 'La isla misteriosa'.",
          fr: "Le roman qu'il a le plus relu est « La isla misteriosa » de Jules Verne.",
        },
      },
      {
        type: "true_false",
        question: "Su deseo de convertirse en escritor nació en parte por imitación de Julio Verne.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ يقول إنه استلهم من تقليد جول فيرن فكرة أن يصبح هو أيضاً كاتباً.",
          es: "Verdadero. Dice: «Por imitación de Verne concebí la posibilidad fantástica de hacerme yo también escritor».",
          en: "True. Imitating Verne sparked his dream of becoming a writer himself.",
          fr: "Vrai. C'est en voulant imiter Verne qu'il a imaginé devenir écrivain.",
        },
      },
      {
        type: "mcq",
        question: "¿Cómo atribuye sus carencias de aprendizaje en el instituto San Juan de la Cruz?",
        options: [
          "A la falta de libros en la biblioteca",
          "A su propia desidia o confusa rebeldía adolescente",
          "A que tuvo que trabajar por las tardes",
          "A la dureza excesiva de los profesores",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يعترف أنه إذا لم يتعلم أكثر في المعهد فقد كان ذلك بسبب تكاسله أو تمرده المراهق المرتبك.",
          es: "Reconoce: «Si no aprendí más fue por desidia o por confusa rebeldía adolescente».",
          en: "He blames any lack of learning on his own laziness or confused teenage rebellion.",
          fr: "Il attribue cela à sa propre paresse ou à une rébellion adolescente confuse.",
        },
      },
      {
        type: "fill",
        question: "A los dieciséis años escribió una obra de teatro titulada La _______.",
        answer: "academia",
        acceptedAnswers: ["academia", "la academia"],
        maxWords: 3,
        explanation: {
          ar: "في سن السادسة عشرة ألف مسرحية بعنوان «الأكاديمية» (La academia).",
          es: "Relata que escribió una obra de protesta «que se titulaba La academia».",
          en: "At sixteen he wrote a play titled 'La academia'.",
          fr: "À seize ans, il a écrit une pièce intitulée « La academia ».",
        },
      },
      {
        type: "true_false",
        question: "Su obra de teatro se estrenó con gran éxito ante todo el público del colegio.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ تم حظر المسرحية ومنع عرضها قبل الافتتاح بيوم واحد في ظل الدكتاتورية.",
          es: "Falso. Fue prohibida «el día antes del estreno», lo que lo hizo sentirse represaliado por la dictadura.",
          en: "False. It was banned the day before opening night under the dictatorship.",
          fr: "Faux. La pièce a été interdite la veille de la première.",
        },
      },
    ],
  },
  {
    id: "list-b2-ecologia-aprendizaje",
    level: "B2",
    title: "La nueva ecología del aprendizaje según César Coll",
    context: {
      ar: "عرض تربوي يعلّق فيه المتحدث على أفكار سيزار كول حول التعلم الشامل، دور الأسرة، الكفاءة الشخصية والعدالة التعليمية.",
      es: "Ponencia educativa sobre las ideas de César Coll: ecología del aprendizaje, familia, aprendices competentes y equidad.",
      en: "Educational talk discussing César Coll's 'new ecology of learning', family roles, competence, diversity, and equity.",
      fr: "Exposé pédagogique commentant César Coll : écologie de l'apprentissage, rôle de la famille et équité éducative.",
    },
    durationLabel: "12:25",
    audioUrl: "/assets/aistudio/B2_audio_9_a9a630c3.mp3",
    transcript: `Resumen de escucha (B2 — grabación repetida dos veces): La ponente analiza la propuesta de César Coll sobre la «nueva ecología del aprendizaje». Subraya que la educación no puede centrarse solo en la escuela, pues el aprendizaje es ubicuo y ocurre en múltiples nichos. La familia constituye el primer nicho de aprendizaje —ejemplificado en saberes permanentes como el acto de saludar— y abre la puerta a otros escenarios. Coll plantea el reto de formar no solo «buenos estudiantes», sino «aprendices competentes» capaces de afrontar creativamente los retos laborales y vitales. Asimismo, defiende personalizar la enseñanza atendiendo a la diversidad (puesto que los alumnos no son robots), garantizar la equidad educativa e impulsar redes entre familia y escuela con programas de conocimiento mutuo y planes educativos integrales territorializados.`,
    questions: [
      {
        type: "mcq",
        question: "¿Qué crítica principal hace César Coll a las políticas educativas tradicionales?",
        options: [
          "Que dedican demasiado presupuesto a la educación infantil",
          "Que suelen centrarse casi exclusivamente en la escuela",
          "Que prohíben el uso de tecnología en las aulas",
          "Que dan demasiada importancia a las familias",
        ],
        correctIndex: 1,
        explanation: {
          ar: "يشير سيزار كول إلى أن السياسات التعليمية تركز غالباً على المدرسة فقط، رغم أن الطالب يتعلم في بيئات متعددة.",
          es: "Explica que «las políticas educativas están centradas casi siempre en lo que es la escuela».",
          en: "He critiques educational policies for focusing almost exclusively on schooling.",
          fr: "Il critique les politiques éducatives centrées presque uniquement sur l'école.",
        },
      },
      {
        type: "fill",
        question: "César Coll afirma que el aprendizaje actual es _______ porque se da en todos los lugares y no en un solo ámbito.",
        answer: "ubicuo",
        acceptedAnswers: ["ubicuo"],
        maxWords: 3,
        explanation: {
          ar: "يصف التعلم في البيئة الجديدة بأنه شامل وموجود في كل مكان (ubicuo).",
          es: "Comenta que «el aprendizaje ahora es ubicuo», es decir, sucede en muchos nichos distintos.",
          en: "He states learning today is ubiquitous ('ubicuo'), taking place across many settings.",
          fr: "Il explique que l'apprentissage est désormais ubiquitaire (« ubicuo »).",
        },
      },
      {
        type: "mcq",
        question: "¿Qué sencillo hábito cotidiano pone la ponente como ejemplo de saber aprendido en la familia para siempre?",
        options: [
          "Ordenar la habitación",
          "Saludar",
          "Ahorrar dinero",
          "Leer novelas",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تضرب مثال «إلقاء التحية» (saludar) بوصفه قيمة أساسية تعلمها الأمهات والجدات وتبقى مدى الحياة.",
          es: "Pone como ejemplo «saludar», algo que enseñan las madres y las abuelitas y revela mucho de una familia.",
          en: "She cites greeting others ('saludar') as an enduring lesson learned from mothers and grandmothers.",
          fr: "Elle cite le fait de saluer (« saludar ») comme un savoir familial durable.",
        },
      },
      {
        type: "true_false",
        question: "Según la charla, basta con formar buenos estudiantes que aprueben el currículo escolar tradicional.",
        options: ["Verdadero", "Falso"],
        correctIndex: 1,
        explanation: {
          ar: "خطأ؛ لا يكفي تكوين «طلاب جيدين»، بل يجب تكوين «متعلمين أكفاء» قادرين على تجاوز تحديات الحياة والعمل.",
          es: "Falso. Dice que «no solo hay que formar buenos estudiantes, sino también aprendices competentes».",
          en: "False. Beyond good students, education must develop competent, adaptable learners.",
          fr: "Faux. Il ne suffit pas de former de bons élèves, il faut des apprenants compétents.",
        },
      },
      {
        type: "fill",
        question: "Cuando un joven termina bien sus estudios pero no halla empleo o lo aprendido no basta, necesita _______ para resolver problemas.",
        answer: "creatividad",
        acceptedAnswers: ["creatividad", "la creatividad"],
        maxWords: 3,
        explanation: {
          ar: "تؤكد المتحدثة أن الإبداع (la creatividad) هو ما يمكّن الفرد من مواجهة المشاكل وحلها عملياً.",
          es: "Destaca el papel de «la creatividad» para tener un problema y poder sacarlo adelante.",
          en: "She highlights creativity ('creatividad') as vital for solving real-life problems.",
          fr: "Elle souligne le rôle de la créativité (« creatividad ») pour surmonter les difficultés.",
        },
      },
      {
        type: "mcq",
        question: "¿Por qué defiende la hablante personalizar el aprendizaje atendiendo a la diversidad?",
        options: [
          "Para reducir el número de escuelas públicas",
          "Porque no todos aprenden lo mismo ni de la misma manera, ya que no somos robots",
          "Para eliminar el papel educativo de los padres",
          "Porque los currículos oficiales prohíben evaluar igual",
        ],
        correctIndex: 1,
        explanation: {
          ar: "لأنه لا يمكننا إجبار الجميع على تعلم الشيء نفسه بالطريقة نفسها فنحن لسنا روبوتات.",
          es: "Argumenta que «no podemos hacer que todos aprendan lo mismo de la misma manera» porque «no somos robots».",
          en: "Everyone learns differently; students are not robots.",
          fr: "On ne peut pas tout apprendre de la même façon : nous ne sommes pas des robots.",
        },
      },
      {
        type: "true_false",
        question: "La familia funciona potencialmente como una puerta de acceso hacia otros nichos de aprendizaje.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ الأسرة تمثل بيئة التعلم الأولى وبوابة العبور نحو بقية بيئات التعلم.",
          es: "Verdadero. Señala que ese nicho «será la puerta de acceso que permita la entrada a otros nichos de aprendizaje».",
          en: "True. The family niche opens the doorway to other learning environments.",
          fr: "Vrai. Le foyer ouvre la porte d'accès vers d'autres niches d'apprentissage.",
        },
      },
      {
        type: "fill",
        question: "Otra cuestión clave mencionada al final de la reflexión es garantizar la _______ educativa y las oportunidades.",
        answer: "equidad",
        acceptedAnswers: ["equidad", "la equidad"],
        maxWords: 3,
        explanation: {
          ar: "تؤكد على أهمية العدالة التعليمية (la equidad educativa) وتكافؤ الفرص لكي يتغير المسار للأفضل.",
          es: "Subraya «esta última de la equidad educativa», señalando que sin oportunidades seguiremos igual.",
          en: "She stresses educational equity ('equidad') and equal opportunities.",
          fr: "Elle insiste sur l'équité (« equidad ») éducative et l'égalité des chances.",
        },
      },
      {
        type: "mcq",
        question: "¿Qué tipo de planes propone al final en lugar de aplicar únicamente políticas generales idénticas?",
        options: [
          "Planes militares de disciplina escolar",
          "Planes educativos integrales territorializados",
          "Exámenes internacionales únicos cada semestre",
          "Sustitución completa de los libros por vídeos",
        ],
        correctIndex: 1,
        explanation: {
          ar: "تقترح وضع خطط تعليمية شاملة ومكيّفة مع كل منطقة جغرافية (planes educativos integrales territorializados).",
          es: "Propone «planes educativos integrales territorializados», ya que en cada lugar los espacios son distintos.",
          en: "She proposes territorialized comprehensive educational plans tailored to local realities.",
          fr: "Elle propose des plans éducatifs intégraux territorialisés adaptés à chaque lieu.",
        },
      },
      {
        type: "true_false",
        question: "Entre las propuestas finales se incluyen programas orientados al conocimiento mutuo entre familia y escuela.",
        options: ["Verdadero", "Falso"],
        correctIndex: 0,
        explanation: {
          ar: "صحيح؛ تقترح برامج مشتركة للتعارف والتعاون المتبادل بين الأسرة والمدرسة.",
          es: "Verdadero. Cita explícitamente «programas orientados al conocimiento mutuo entre la familia y escuela».",
          en: "True. She explicitly recommends programs fostering mutual understanding between families and schools.",
          fr: "Vrai. Elle recommande des programmes axés sur la connaissance mutuelle famille-école.",
        },
      },
    ],
  },
];

export const PRODUCTION_TASKS: ProductionTask[] = [
  // ==================== NIVEL A1 (8 tareas) ====================
  {
    id: "prod-a1-olimpicos",
    level: "A1",
    type: "production",
    title: "Correo para entrar en el club deportivo «Olímpicos»",
    scenario: {
      ar: "ترغب في الانضمام إلى نادي «Olímpicos» الرياضي، وعليك إرسال بريد إلكتروني قصير للتعريف بنفسك.",
      es: "Quieres formar parte del equipo deportivo «Olímpicos» y escribes un correo de presentación.",
      en: "You want to join the «Olímpicos» sports club and send a short introductory email.",
      fr: "Vous souhaitez intégrer le club sportif «Olímpicos» et envoyez un court e-mail de présentation.",
    },
    instructions: {
      ar: "اكتب بريداً إلكترونياً (30-45 كلمة) إلى dirección@olimpicos.es تذكر فيه: اسمك ولقبك، عمرك وجنسيتك، والرياضة التي تفضلها أو تمارسها.",
      es: "Escribe un correo (30-45 palabras) a dirección@olimpicos.es indicando tu nombre y apellido, edad, nacionalidad y qué deporte practicas o te gusta.",
      en: "Write a 30–45 word email to dirección@olimpicos.es stating your full name, age, nationality, and the sport you play or prefer.",
      fr: "Rédigez un courriel (30-45 mots) à dirección@olimpicos.es indiquant votre nom, âge, nationalité et le sport que vous pratiquez.",
    },
    minWords: 25,
    maxWords: 55,
    connectors: ["Hola,", "Me llamo", "Tengo ... años", "Soy de", "Me gusta mucho"],
    rubric: [
      { ar: "ذكر الاسم والعمر والجنسية بوضوح", es: "Incluye nombre, edad y nacionalidad", en: "Includes name, age, and nationality", fr: "Indique nom, âge et nationalité" },
      { ar: "تحديد الرياضة المفضلة واستخدام تحية مناسبة", es: "Indica el deporte y usa saludo y despedida", en: "Mentions sport with greeting & closing", fr: "Mentionne le sport avec formule de politesse" },
    ],
  },
  {
    id: "prod-a1-cocinitas",
    level: "A1",
    type: "production",
    title: "Solicitud para participar en el programa «Cocinitas»",
    scenario: {
      ar: "تريد المشاركة في برنامج تلفزيوني للطبخ «Cocinitas» وتكتب رسالة تعريفية قصيرة للمنظمين.",
      es: "Deseas participar en el concurso televisivo de cocina «Cocinitas» y envías tus datos.",
      en: "You want to participate in the «Cocinitas» cooking TV show and write to the organizers.",
      fr: "Vous souhaitez participer à l'émission culinaire «Cocinitas» et écrivez aux organisateurs.",
    },
    instructions: {
      ar: "اكتب بريداً إلكترونياً (30-45 كلمة) إلى organización@cocinitas.es تذكر فيه: اسمك ومهنتك، مدينتك، ولماذا تحب الطبخ وما طبقك المفضل.",
      es: "Redacta un correo (30-45 palabras) a organización@cocinitas.es con tu nombre, profesión, ciudad de residencia y por qué te gusta cocinar.",
      en: "Write a 30–45 word email to organización@cocinitas.es with your name, profession, city, and why you enjoy cooking.",
      fr: "Écrivez un courriel (30-45 mots) à organización@cocinitas.es avec votre nom, profession, ville et votre goût pour la cuisine.",
    },
    minWords: 25,
    maxWords: 55,
    connectors: ["Buenos días,", "Trabajo como", "Vivo en", "También", "Un saludo,"],
    rubric: [
      { ar: "تقديم البيانات الشخصية والمهنة", es: "Datos personales y profesión claros", en: "Clear personal details & occupation", fr: "Données personnelles et métier clairs" },
      { ar: "التعبير البسيط عن الإعجاب بالطبخ", es: "Expresión básica de gustos culinarios", en: "Basic expression of culinary interest", fr: "Expression simple des goûts culinaires" },
    ],
  },
  {
    id: "prod-a1-olitrans",
    level: "A1",
    type: "production",
    title: "Solicitud de material para el trabajo (Olitrans)",
    scenario: {
      ar: "تحتاج إلى أدوات مكتبية جديدة لعملك في شركة «Olitrans» وتطلبها عبر البريد الإلكتروني.",
      es: "Necesitas material de oficina nuevo para tu puesto de trabajo en «Olitrans».",
      en: "You need new office supplies for your workstation at «Olitrans» and send a request.",
      fr: "Vous avez besoin de fournitures de bureau pour votre poste chez «Olitrans».",
    },
    instructions: {
      ar: "اكتب بريداً إلكترونياً (30-45 كلمة) إلى dirección@olitrans.es تذكر فيه: اسمك، رقم هاتفك، قسم عملك، والأدوات التي تحتاجها (مثل حاسوب أو طابعة أو أقلام).",
      es: "Escribe un correo (30-45 palabras) a dirección@olitrans.es indicando tu nombre, teléfono, departamento y qué objetos necesitas para trabajar.",
      en: "Write a 30–45 word email to dirección@olitrans.es giving your name, phone number, department, and the items you need.",
      fr: "Écrivez un courriel (30-45 mots) à dirección@olitrans.es avec votre nom, téléphone, service et le matériel nécessaire.",
    },
    minWords: 25,
    maxWords: 55,
    connectors: ["Estimado/a,", "Mi nombre es", "Necesito", "Por favor,", "Gracias,"],
    rubric: [
      { ar: "تسمية الأدوات المطلوبة بشكل صحيح", es: "Vocabulario correcto de material de oficina", en: "Correct office supplies vocabulary", fr: "Vocabulaire correct du matériel" },
      { ar: "إدراج الاسم ورقم الهاتف والقسم", es: "Incluye nombre, teléfono y departamento", en: "Includes name, phone, and department", fr: "Inclut nom, téléphone et service" },
    ],
  },
  {
    id: "prod-a1-vivaocio",
    level: "A1",
    type: "production",
    title: "Sorteo de entradas de ocio «Vivaocio»",
    scenario: {
      ar: "تنظم بوابة «Vivaocio» سحباً على تذاكر مجانية للسينما أو المسرح أو الحفلات.",
      es: "El portal «Vivaocio» organiza un sorteo de entradas gratuitas para espectáculos.",
      en: "The «Vivaocio» portal is running a raffle for free cinema, theater, or concert tickets.",
      fr: "Le portail «Vivaocio» organise un tirage au sort de billets gratuits de spectacles.",
    },
    instructions: {
      ar: "اكتب رسالة (30-45 كلمة) إلى organización@vivaocio.es تذكر فيها: اسمك، بريدك، نوع الفعالية التي تريد الفوز بها (سينما/حفل/مسرح)، ومع من تذهب في وقت الفراغ.",
      es: "Escribe un correo (30-45 palabras) a organización@vivaocio.es indicando tu nombre, tu correo, el espectáculo que prefieres y con quién sueles ir.",
      en: "Write a 30–45 word email to organización@vivaocio.es with your name, email, preferred show type, and who you go with.",
      fr: "Rédigez un courriel (30-45 mots) à organización@vivaocio.es indiquant votre nom, e-mail, spectacle souhaité et accompagnant.",
    },
    minWords: 25,
    maxWords: 55,
    connectors: ["Hola,", "Quiero participar", "Prefiero", "Normalmente voy con", "Saludos,"],
    rubric: [
      { ar: "ذكر بيانات التواصل ونوع الترفيه المفضل", es: "Datos de contacto y preferencia de ocio", en: "Contact details and leisure preference", fr: "Coordonnées et préférence de loisir" },
      { ar: "جمل قصيرة صحيحة في المضارع", es: "Frases sencillas correctas en presente", en: "Accurate simple present sentences", fr: "Phrases simples correctes au présent" },
    ],
  },
  {
    id: "prod-a1-modaonline",
    level: "A1",
    type: "production",
    title: "Pedido de ropa por catálogo en «Modaonline»",
    scenario: {
      ar: "أعجبتك بعض الملابس في كتالوج متجر «Modaonline» وتريد إرسال طلب شراء.",
      es: "Has visto varias prendas en el catálogo de «Modaonline» y quieres hacer un pedido por correo.",
      en: "You liked some clothes in the «Modaonline» catalog and want to place an order by email.",
      fr: "Vous avez repéré des vêtements sur le catalogue «Modaonline» et passez commande par courriel.",
    },
    instructions: {
      ar: "اكتب بريداً إلكترونياً (30-45 كلمة) إلى pedidos@modaonline.es تذكر فيه: اسمك، عنوان التوصيل، القطع المطلوبة مع المقاس واللون.",
      es: "Escribe un mensaje (30-45 palabras) a pedidos@modaonline.es con tu nombre, dirección de entrega y la ropa que pides (talla y color).",
      en: "Write a 30–45 word email to pedidos@modaonline.es with your name, delivery address, and the clothes ordered (size and color).",
      fr: "Écrivez un message (30-45 mots) à pedidos@modaonline.es avec votre nom, adresse et les articles (taille et couleur).",
    },
    minWords: 25,
    maxWords: 55,
    connectors: ["Hola,", "Quiero pedir", "Mi dirección es", "De color", "Muchas gracias,"],
    rubric: [
      { ar: "ذكر الملابس مع المقاس واللون", es: "Prendas con talla y color correctos", en: "Clothes with accurate size and color", fr: "Vêtements avec taille et couleur" },
      { ar: "إضافة الاسم وعنوان التسليم", es: "Incluye nombre y dirección completa", en: "Includes name and delivery address", fr: "Inclut nom et adresse de livraison" },
    ],
  },
  {
    id: "prod-a1-buenosaires",
    level: "A1",
    type: "production",
    title: "Solicitud de información turística de Buenos Aires",
    scenario: {
      ar: "تخطط لزيارة بوينس آيرس وتراسل مكتب السياحة للحصول على معلومات عملية.",
      es: "Planeas viajar a Buenos Aires y escribes a la oficina de turismo para pedir información.",
      en: "You are planning a trip to Buenos Aires and email the tourist office for practical info.",
      fr: "Vous préparez un séjour à Buenos Aires et écrivez à l'office de tourisme.",
    },
    instructions: {
      ar: "اكتب بريداً إلكترونياً (30-45 كلمة) إلى oficinaturismo@buenosaires.com تذكر فيه: اسمك، موعد الزيارة، وما المعلومات التي تحتاجها (فنادق رخيصة، نقل، متاحف).",
      es: "Redacta un correo (30-45 palabras) a oficinaturismo@buenosaires.com indicando tu nombre, cuándo viajas y qué información necesitas (hoteles, transporte, museos).",
      en: "Write a 30–45 word email to oficinaturismo@buenosaires.com mentioning your name, travel dates, and what info you need (hotels, transport, museums).",
      fr: "Écrivez un courriel (30-45 mots) à oficinaturismo@buenosaires.com indiquant votre nom, dates de voyage et informations souhaitées.",
    },
    minWords: 25,
    maxWords: 55,
    connectors: ["Buenos días,", "Voy a viajar en", "Necesito información sobre", "Por favor,", "Gracias,"],
    rubric: [
      { ar: "تحديد موعد الرحلة والأسئلة السياحية", es: "Indica fechas y preguntas turísticas", en: "States travel timing and tourist queries", fr: "Précise dates et questions touristiques" },
      { ar: "أسلوب لبق وبسيط", es: "Registro educado y sencillo", en: "Polite and simple register", fr: "Registre poli et simple" },
    ],
  },
  {
    id: "med-a1-noticias",
    level: "A1",
    type: "mediation",
    title: "Mediación: Ayudar a un amigo con su suscripción al diario",
    scenario: {
      ar: "صديقك غير متمكن من الإسبانية ويريد الاشتراك في جريدة «Noticias»؛ ساعده في صياغة بيانات استمارته برسالة واضحة.",
      es: "Un amigo no habla bien español y necesita enviar sus datos para suscribirse al periódico «Noticias». Redacta su ficha.",
      en: "A friend needs help completing their subscription for the newspaper «Noticias»; relay their profile cleanly in Spanish.",
      fr: "Un ami ne parle pas bien espagnol et doit envoyer ses données pour s'abonner au journal «Noticias».",
    },
    instructions: {
      ar: "اعتمد على بطاقة معلومات صديقك أدناه لكتابة رسالة تسجيل مختصرة (30-50 كلمة) تضم كل البيانات المطلوبة.",
      es: "Usa los datos de la ficha de tu amigo para redactar un breve mensaje de inscripción (30-50 palabras) con todos sus datos.",
      en: "Use your friend's data card below to write a short 30–50 word registration message including all details.",
      fr: "Utilisez la fiche ci-dessous pour rédiger un court message d'inscription (30-50 mots) complet.",
    },
    sourceText: `FORMULARIO DE SUSCRIPCIÓN — DIARIO «NOTICIAS»
Nombre y apellidos: Tariq Al-Mansur
Fecha de nacimiento: 14/05/1998
Profesión: Diseñador gráfico
Dirección: Calle Mayor, 18, 2º B, Madrid
Teléfono: 612 345 678 · Correo: tariq.m@correo.es
Modalidad elegida: Edición digital + fin de semana`,
    minWords: 25,
    maxWords: 55,
    connectors: ["Estimados señores:", "Les envío los datos de", "Nació el", "Trabaja como", "Quiere recibir"],
    rubric: [
      { ar: "نقل كل بيانات الاستمارة بدقة", es: "Transfiere todos los datos de la ficha", en: "Transfers all form fields accurately", fr: "Transfère toutes les données exactement" },
      { ar: "استخدام الضمير الثالث الغائب (él) بشكل صحيح", es: "Uso correcto de la tercera persona", en: "Accurate third-person verbs", fr: "Emploi correct de la 3e personne" },
    ],
  },
  {
    id: "med-a1-aulaene",
    level: "A1",
    type: "mediation",
    title: "Mediación: Inscripción de un familiar en «Aula Eñe»",
    scenario: {
      ar: "أختك تريد التسجيل في مدرسة «Aula Eñe» لتعلم الإسبانية، وأنت تكتب للمدرسة نيابةً عنها انطلاقاً من ملاحظاتها.",
      es: "Tu hermana quiere matricularse en la escuela «Aula Eñe» y tú escribes el correo de solicitud a partir de sus notas.",
      en: "Your sister wants to enroll at «Aula Eñe» Spanish school; write the inquiry email based on her notes.",
      fr: "Votre sœur souhaite s'inscrire à l'école «Aula Eñe» et vous écrivez la demande à partir de ses notes.",
    },
    instructions: {
      ar: "حوّل الملاحظات التالية إلى بريد إلكتروني قصير وواضح (30-50 كلمة) موجّه إلى المدرسة.",
      es: "Transforma estas notas en un correo breve y claro (30-50 palabras) dirigido a la escuela.",
      en: "Turn these notes into a short, clear 30–50 word email addressed to the school.",
      fr: "Transformez ces notes en un courriel bref et clair (30-50 mots) adressé à l'école.",
    },
    sourceText: `NOTAS PARA MATRÍCULA «AULA EÑE»
Alumna: Salma Haddad · Edad: 22 años · Nacionalidad: Marroquí
Idiomas que habla: Árabe, francés y un poco de inglés
Curso deseado: Español intensivo de mañana (20 horas/semana)
Inicio: Primer lunes de octubre`,
    minWords: 25,
    maxWords: 55,
    connectors: ["Hola,", "Mi hermana se llama", "Habla", "Quiere hacer", "Muchas gracias,"],
    rubric: [
      { ar: "تضمين الاسم واللغات ونوع الدورة والتاريخ", es: "Incluye nombre, idiomas, curso y fecha", en: "Includes name, languages, course & date", fr: "Inclut nom, langues, cours et date" },
      { ar: "صياغة واضحة ومباشرة", es: "Redacción clara y directa", en: "Clear and direct phrasing", fr: "Rédaction claire et directe" },
    ],
  },

  // ==================== NIVEL A2 (8 tareas) ====================
  {
    id: "prod-a2-series",
    level: "A2",
    type: "production",
    title: "Foro cultural: «Las series televisivas»",
    scenario: {
      ar: "تشارك في منتدى إلكتروني يتحدث فيه القرّاء عن مسلسلاتهم التلفزيونية المفضلة.",
      es: "Participas en un foro digital llamado «Las series televisivas» compartiendo tu opinión.",
      en: "You are posting on an online forum titled «Las series televisivas» about your favorite TV shows.",
      fr: "Vous participez à un forum en ligne intitulé «Las series televisivas».",
    },
    instructions: {
      ar: "اكتب مشاركة في المنتدى (40-60 كلمة) تذكر فيها: أي نوع من المسلسلات تفضل، متى تشاهد التلفاز، وما مسلسلك المفضل ولماذا.",
      es: "Escribe un comentario en el foro (40-60 palabras) explicando qué tipo de series prefieres, cuándo ves la tele y cuál es tu serie favorita.",
      en: "Write a 40–60 word forum post explaining what kind of series you prefer, when you watch TV, and your favorite series.",
      fr: "Rédigez un commentaire (40-60 mots) indiquant le genre de séries préféré, quand vous regardez et votre série favorite.",
    },
    minWords: 35,
    maxWords: 70,
    connectors: ["En mi opinión,", "Por las noches,", "Mi serie favorita es", "Porque", "Además,"],
    rubric: [
      { ar: "الإجابة عن جميع عناصر السؤال", es: "Responde a todos los puntos", en: "Addresses all prompt points", fr: "Répond à tous les points" },
      { ar: "ربط الأسباب باستخدام porque", es: "Justifica sus gustos con porque", en: "Justifies preferences with porque", fr: "Justifie ses goûts avec porque" },
    ],
  },
  {
    id: "prod-a2-diario",
    level: "A2",
    type: "production",
    title: "Página de diario personal sobre tus vacaciones",
    scenario: {
      ar: "تكتب صفحة في مفكرتك الشخصية تتذكر فيها عطلة نهاية الأسبوع أو إجازة حديثة ومشاريعك القادمة.",
      es: "Escribes una página en tu diario personal recordando unas vacaciones recientes y tus planes.",
      en: "You are writing a personal diary entry recalling a recent holiday and upcoming plans.",
      fr: "Vous rédigez une page de journal intime sur de récentes vacances et vos projets.",
    },
    instructions: {
      ar: "اكتب صفحة يوميات (70-85 كلمة) تصف فيها: أين ذهبت ومع من، ماذا فعلت وما أعجبك أكثر، وما خططك للأسبوع القادم.",
      es: "Redacta una página de diario (70-85 palabras) contando adónde fuiste, con quién, qué hiciste, qué te gustó más y qué harás la próxima semana.",
      en: "Write a 70–85 word diary entry telling where you went, with whom, what you did, what you liked best, and next week's plans.",
      fr: "Rédigez une page de journal (70-85 mots) racontant où vous êtes allé, avec qui, ce que vous avez fait et vos projets.",
    },
    minWords: 60,
    maxWords: 95,
    connectors: ["Querido diario:", "El mes pasado", "Después,", "Lo mejor fue", "La semana que viene"],
    rubric: [
      { ar: "استعمال صحيح للماضي البسيط (Pretérito indefinido)", es: "Uso adecuado del pretérito indefinido", en: "Accurate use of preterite tense", fr: "Emploi correct du passé simple" },
      { ar: "استعمال المستقبل القريب (ir a + infinitivo)", es: "Planes con ir a + infinitivo", en: "Future plans using ir a + infinitive", fr: "Projets avec ir a + infinitif" },
    ],
  },
  {
    id: "prod-a2-compra",
    level: "A2",
    type: "production",
    title: "Nota familiar para hacer la compra semanal",
    scenario: {
      ar: "تترك ملاحظة مكتوبة لزميلك في السكن أو لأحد أفراد عائلتك تطلب منه شراء بعض المستلزمات.",
      es: "Dejas una nota en la cocina a un familiar o compañero de piso para que haga la compra.",
      en: "You leave a note for a family member or flatmate asking them to do the grocery shopping.",
      fr: "Vous laissez un mot à un proche ou colocataire pour faire les courses.",
    },
    instructions: {
      ar: "اكتب ملاحظة واضحة (70-85 كلمة) تشرح فيها: لماذا لم تستطع الذهاب بنفسك، ماذا يجب شراؤه وكم الكمية، وأين توجد القائمة أو المال، ووجبة العشاء المقترحة.",
      es: "Escribe una nota (70-85 palabras) explicando por qué no puedes ir tú, qué productos y cantidades comprar, dónde está el dinero y qué cenaréis.",
      en: "Write a 70–85 word note explaining why you can't go, what items/quantities to buy, where the money is, and tonight's dinner plan.",
      fr: "Écrivez un mot (70-85 mots) expliquant pourquoi vous ne pouvez pas y aller, la liste des courses, l'argent et le dîner.",
    },
    minWords: 60,
    maxWords: 95,
    connectors: ["Hola:", "Hoy no puedo", "Por favor, compra", "Además,", "Nos vemos luego,"],
    rubric: [
      { ar: "تحديد الكميات والمواد الغذائية بوضوح", es: "Cantidades y alimentos bien expresados", en: "Clear food items and quantities", fr: "Quantités et aliments bien précisés" },
      { ar: "صيغة طلب مهذبة وودودة", es: "Tono cercano y peticiones claras", en: "Friendly tone and clear requests", fr: "Ton familier et demandes claires" },
    ],
  },
  {
    id: "prod-a2-alquiler",
    level: "A2",
    type: "production",
    title: "Anuncio de alquiler de piso en el periódico",
    scenario: {
      ar: "تريد تأجير شقتك أو غرفة في منزلك وتنشر إعلاناً مفصلاً في الصحيفة المحلية.",
      es: "Quieres alquilar tu piso y redactas un anuncio atractivo para el periódico local.",
      en: "You want to rent out your apartment and write a detailed ad for the local newspaper.",
      fr: "Vous souhaitez louer votre appartement et rédigez une annonce pour le journal local.",
    },
    instructions: {
      ar: "اكتب إعلاناً (70-85 كلمة) يوضح: الموقع والمواصلات القريبة، عدد الغرف والمميزات، السعر الشهري وما يشمله، وشروط التواصل والزيارة.",
      es: "Redacta un anuncio (70-85 palabras) detallando ubicación, transporte cercano, habitaciones y mobiliario, precio mensual y horario para contactar.",
      en: "Write a 70–85 word rental ad detailing location, nearby transit, rooms/furniture, monthly price, and contact hours.",
      fr: "Rédigez une annonce (70-85 mots) précisant quartier, transports, pièces, loyer mensuel et horaires de contact.",
    },
    minWords: 60,
    maxWords: 95,
    connectors: ["Se alquila", "Está situado en", "Tiene", "El precio incluye", "Para más información,"],
    rubric: [
      { ar: "وصف واضح للمكان والأثاث والسعر", es: "Descripción clara de piso, zona y precio", en: "Clear flat, area & price description", fr: "Description claire du logement et prix" },
      { ar: "توظيف صفات المكان وحروف الجر", es: "Uso correcto de adjetivos y ubicación", en: "Accurate adjectives & prepositions", fr: "Adjectifs et prépositions corrects" },
    ],
  },
  {
    id: "prod-a2-reformas",
    level: "A2",
    type: "production",
    title: "Carta a «Obras y Reformas S.L.» para reformar tu casa",
    scenario: {
      ar: "قررت تجديد مطبخك وحمامك وتراسل شركة مقاولات لطلب عرض سعر ومعاينة.",
      es: "Has decidido reformar partes de tu vivienda y escribes a la empresa «Obras y Reformas S.L.».",
      en: "You decided to renovate your home and write to «Obras y Reformas S.L.» for a quote.",
      fr: "Vous souhaitez rénover votre logement et écrivez à l'entreprise «Obras y Reformas S.L.».",
    },
    instructions: {
      ar: "اكتب رسالة (70-85 كلمة) توضح فيها: ما الغرف التي تريد إصلاحها، التغييرات المطلوبة، متى تفضل بدء الأشغال، وطلب تحديد موعد للمعاينة.",
      es: "Escribe una carta (70-85 palabras) explicando qué estancias quieres reformar, qué cambios deseas, cuándo te viene bien empezar y pidiendo presupuesto.",
      en: "Write a 70–85 word letter stating which rooms you want renovated, desired changes, preferred start date, and requesting an estimate.",
      fr: "Écrivez une lettre (70-85 mots) indiquant les pièces à rénover, les travaux souhaités, les dates et demandant un devis.",
    },
    minWords: 60,
    maxWords: 95,
    connectors: ["Estimados señores:", "Me gustaría", "También necesito", "Si es posible,", "Quedo a la espera,"],
    rubric: [
      { ar: "استخدام صيغة الاحترام usted بانتظام", es: "Tratamiento formal coherente (usted)", en: "Consistent formal register (usted)", fr: "Vouvoiement formel cohérent" },
      { ar: "تحديد الأعمال والمواعيد بدقة", es: "Obras y fechas bien especificadas", en: "Clear renovation scope & timing", fr: "Travaux et délais bien précisés" },
    ],
  },
  {
    id: "med-a2-sonia",
    level: "A2",
    type: "mediation",
    title: "Mediación: Redactar la biografía de Sonia García Paredes",
    scenario: {
      ar: "لديك بطاقة سيرة ذاتية مختصرة للمعلمة سونيا غارسيا، وعليك تحويل نقاطها إلى نص سردي متماسك لمجلة المدرسة.",
      es: "Dispones de una ficha con los datos biográficos de Sonia García Paredes y debes redactar un texto narrativo para la revista escolar.",
      en: "You have a biographical fact sheet for Sonia García Paredes and must turn it into a cohesive short profile.",
      fr: "Vous disposez d'une fiche biographique sur Sonia García Paredes et devez rédiger son portrait.",
    },
    instructions: {
      ar: "اعتمد على المعطيات التالية لكتابة نبذة مترابطة (70-85 كلمة) بالماضي والحاضر دون نسيان أي معلومة.",
      es: "Redacta un perfil biográfico conectado (70-85 palabras) a partir de los datos de la ficha, combinando pasado y presente.",
      en: "Write a connected 70–85 word biographical profile from the fact sheet below, combining past and present tenses.",
      fr: "Rédigez un portrait biographique fluide (70-85 mots) à partir de la fiche ci-dessous.",
    },
    sourceText: `FICHA BIOGRÁFICA
Nombre: Sonia García Paredes
Nacimiento: 28 de diciembre de 1983, Ciudad de México
Estado civil: Soltera
Estudios y profesión: Licenciada en Matemáticas; trabaja como profesora en un instituto público desde 2008.
Aficiones: Actuar en un grupo de teatro aficionado y pintar acuarelas los fines de semana.`,
    minWords: 60,
    maxWords: 95,
    connectors: ["Nació en", "Estudió", "Actualmente", "Desde el año", "En su tiempo libre,"],
    rubric: [
      { ar: "دمج كل البيانات الزمنية والمهنية والهوايات", es: "Integra todos los datos sin omisiones", en: "Integrates all dates, career & hobbies", fr: "Intègre toutes les informations" },
      { ar: "الانتقال السلس بين الماضي والحاضر", es: "Alternancia correcta de pasado y presente", en: "Smooth past-to-present tense shift", fr: "Alternance correcte passé/présent" },
    ],
  },
  {
    id: "med-a2-santander",
    level: "A2",
    type: "mediation",
    title: "Mediación: Presentar la ciudad de Santander desde su ficha",
    scenario: {
      ar: "صديقك يبحث عن وجهة سياحية في شمال إسبانيا؛ حوّل بطاقة بيانات مدينة سانتاندير إلى وصف مشوّق.",
      es: "Un amigo busca destino en el norte de España; convierte la ficha técnica de Santander en una descripción atractiva.",
      en: "A friend is looking for a northern Spain trip; turn Santander's fact sheet into an inviting overview.",
      fr: "Un ami cherche une destination au nord de l'Espagne ; transformez la fiche de Santander en présentation attrayante.",
    },
    instructions: {
      ar: "استخدم بيانات البطاقة أدناه لكتابة رسالة وصفية من 70 إلى 85 كلمة تساعد صديقك على تخيّل المدينة.",
      es: "Usa los datos de la ficha para redactar una descripción de 70 a 85 palabras que invite a visitar la ciudad.",
      en: "Use the fact sheet below to write a 70–85 word description inviting your friend to visit Santander.",
      fr: "Utilisez la fiche ci-dessous pour rédiger une description de 70 à 85 mots donnant envie de visiter.",
    },
    sourceText: `DATOS DE SANTANDER (CANTABRIA)
Ubicación: Costa norte de España (Mar Cantábrico)
Población: Unos 175.000 habitantes (área metropolitana ~265.000)
Comunicaciones: Puerto marítimo, aeropuerto internacional, tren y autopistas
Clima: Oceánico suave y húmedo, veranos agradables
Lugares destacados: Palacio de la Magdalena, Playa de El Sardinero, Centro Botín`,
    minWords: 60,
    maxWords: 95,
    connectors: ["Está situada en", "Cuenta con", "Además, tiene", "En cuanto al clima,", "No te puedes perder"],
    rubric: [
      { ar: "نقل الموقع والسكان والمواصلات والمعالم", es: "Incluye ubicación, población, acceso y lugares", en: "Covers location, population, access & sights", fr: "Couvre situation, population, accès et sites" },
      { ar: "استخدام أسلوب وصفي مترابط", es: "Descripción fluida y atractiva", en: "Cohesive and engaging description", fr: "Description fluide et attrayante" },
    ],
  },
  {
    id: "med-a2-averia",
    level: "A2",
    type: "mediation",
    title: "Mediación: Nota para un compañero sobre la llamada de un cliente",
    scenario: {
      ar: "تلقّيت مكالمة من عميل في متجر الصيانة قبل مغادرتك، وعليك ترك ملخص دقيق لزميلك الذي سيستلم النوبة.",
      es: "Recibiste una llamada de un cliente antes de salir del taller y dejas una nota resumida para tu compañero.",
      en: "You took a customer call at the repair shop before leaving and leave a clear summary note for your colleague.",
      fr: "Vous avez reçu l'appel d'un client avant de partir et laissez un résumé clair à votre collègue.",
    },
    instructions: {
      ar: "اقرأ سجل المكالمة وبوليصة الإصلاح أدناه واكتب ملاحظة واضحة (70-85 كلمة) لزميلك تذكر فيها المشكلة وما يطلبه العميل ورقم تواصله.",
      es: "Lee el registro de llamada y escribe una nota clara (70-85 palabras) para tu compañero con el problema, la petición y los datos de contacto.",
      en: "Read the call log below and write a 70–85 word note to your colleague explaining the issue, request, and contact details.",
      fr: "Lisez le relevé d'appel et rédigez un mot (70-85 mots) expliquant la panne, la demande et le contact.",
    },
    sourceText: `PARTE TELEFÓNICO DE AVERÍA #408
Cliente: Sr. Roberto Méndez · Teléfono: 655 890 123
Aparato: Lavadora modelo EcoWash 7kg (garantía vigente)
Incidencia: Dejó de centrifugar ayer y muestra el código E4 en pantalla.
Disponibilidad del cliente: Mañana entre las 16:00 y las 19:00 h en C/ Alcalá, 45, 3º A.`,
    minWords: 60,
    maxWords: 95,
    connectors: ["Hola,", "Esta tarde llamó", "El problema es que", "Pide que", "Su teléfono es"],
    rubric: [
      { ar: "نقل رقم العطل والموعد والعنوان والهاتف", es: "Transmite avería, horario, dirección y teléfono", en: "Relays fault, schedule, address & phone", fr: "Transmet panne, horaire, adresse et téléphone" },
      { ar: "اختصار عملي ومنظم للعمل", es: "Mensaje práctico y bien organizado", en: "Practical and well-organized note", fr: "Message pratique et bien structuré" },
    ],
  },
  // ==================== NIVEL B1 (8 tareas) ====================
  {
    id: "med-b1-quique",
    level: "B1",
    type: "mediation",
    title: "Mediación: Responder al correo de Quique sobre un viaje a tu país",
    scenario: {
      ar: "صديقك كيكي يخطط للسفر إلى بلدك لمدة 20 يوماً ويرسل لك استفسارات حول الطقس والملابس والأماكن الموصى بها.",
      es: "Tu amigo Quique quiere visitar tu país durante 20 días y te escribe pidiendo consejos prácticos.",
      en: "Your friend Quique is planning a 20-day trip to your country and emails asking for practical travel advice.",
      fr: "Votre ami Quique veut visiter votre pays pendant 20 jours et vous demande des conseils pratiques.",
    },
    instructions: {
      ar: "اقرأ بريد كيكي ثم اكتب رداً وافياً (100-120 كلمة) تشرح فيه أفضل الأوقات للزيارة، نوع الملابس المناسبة، الأماكن التي لا ينبغي أن يفوتها، وما يمكنك فعله لمساعدته.",
      es: "Lee el correo de Quique y escribe una respuesta (100-120 palabras) aconsejando sobre fechas, ropa adecuada, lugares imprescindibles y cómo ayudarle.",
      en: "Read Quique's email and write a 100–120 word reply advising on best timing, clothes, must-see places, and how you can help.",
      fr: "Lisez le courriel de Quique et répondez (100-120 mots) avec des conseils sur la période, les vêtements, les visites et votre aide.",
    },
    sourceText: `De: quique_viajes@correo.es
Asunto: ¡Voy a visitar tu país!
¡Hola! Por fin tengo 20 días libres para conocer tu país. Estoy pensando en viajar en otoño o primavera, pero no sé qué tiempo hace ni qué ropa meter en la maleta. ¿Qué ciudades o paisajes me recomiendas? También agradecería consejos sobre transporte interno. ¡Un abrazo, Quique!`,
    minWords: 90,
    maxWords: 135,
    connectors: ["¡Qué alegría!", "En primer lugar,", "Te recomiendo que", "Además, no te pierdas", "Si quieres,"],
    rubric: [
      { ar: "الرد على جميع أسئلة كيكي بوضوح", es: "Responde a todas las dudas de Quique", en: "Answers all of Quique's questions", fr: "Répond à toutes les questions de Quique" },
      { ar: "تقديم نصائح بصيغ التوصية المناسبة", es: "Uso adecuado de expresiones de consejo", en: "Appropriate recommendation structures", fr: "Structures de conseil adaptées" },
    ],
  },
  {
    id: "med-b1-trabajo",
    level: "B1",
    type: "mediation",
    title: "Mediación: Carta de motivación para una empresa internacional",
    scenario: {
      ar: "قرأت إعلان توظيف في شركة دولية تبحث عن موظفين يجيدون اللغات، وتكتب رسالة ترشيح بناءً على متطلبات الإعلان.",
      es: "Una empresa internacional busca personal con idiomas y redactas tu candidatura respondiendo a la oferta.",
      en: "An international firm posted a job opening requiring languages; write a motivation letter addressing the ad.",
      fr: "Une entreprise internationale recrute des profils polyglottes ; rédigez votre lettre de motivation.",
    },
    instructions: {
      ar: "ادرس إعلان الوظيفة أدناه واكتب رسالة تقديم رسمية (130-150 كلمة) تذكر فيها مؤهلاتك، اللغات التي تتقنها، خبرتك، ولماذا يناسبك هذا المنصب.",
      es: "Lee la oferta de empleo y escribe una carta formal de presentación (130-150 palabras) detallando formación, idiomas, experiencia y motivación.",
      en: "Read the job ad below and write a 130–150 word formal cover letter highlighting education, languages, experience, and fit.",
      fr: "Lisez l'offre d'emploi et rédigez une lettre formelle (130-150 mots) détaillant formation, langues, expérience et motivation.",
    },
    sourceText: `OFERTA DE EMPLEO — GRUPO ATLÁNTICO EXPORT S.A.
Puesto: Asistente de Atención al Cliente Internacional (Valencia)
Requisitos: Estudios universitarios o formación profesional en Comercio, nivel B1+ de español y otro idioma, habilidades comunicativas y disponibilidad para viajar ocasionalmente.
Ofrecemos: Contrato indefinido, formación continua y ambiente multicultural.`,
    minWords: 115,
    maxWords: 165,
    connectors: ["Estimados señores:", "Me dirijo a ustedes", "Cuento con experiencia en", "Por otro lado,", "Agradezco de antemano"],
    rubric: [
      { ar: "مطابقة المؤهلات مع متطلبات الإعلان بدقة", es: "Responde punto por punto a la oferta", en: "Addresses each job requirement clearly", fr: "Répond point par point à l'offre" },
      { ar: "لغة رسمية مهنية وخاتمة لائقة", es: "Registro formal profesional completo", en: "Complete formal professional register", fr: "Registre formel professionnel complet" },
    ],
  },
  {
    id: "med-b1-piso",
    level: "B1",
    type: "mediation",
    title: "Mediación: Correo para alquilar un piso céntrico",
    scenario: {
      ar: "وجدت إعلان شقة للإيجار في وسط المدينة وتراسل المالك للاستفسار وتأكيد رغبتك في زيارتها.",
      es: "Has visto el anuncio de un piso en alquiler en el centro y escribes al propietario para interesarte.",
      en: "You spotted a central apartment rental ad and email the landlord to inquire and arrange a viewing.",
      fr: "Vous avez trouvé une annonce d'appartement au centre-ville et écrivez au propriétaire.",
    },
    instructions: {
      ar: "اقرأ الإعلان أدناه واكتب رسالة رسمية (130-150 كلمة) تعرّف فيها بنفسك ومن سيسكن معك، وتسأل عن الشروط والنفقات وموعد المعاينة.",
      es: "Lee el anuncio y redacta un correo (130-150 palabras) presentándote, explicando quién vivirá contigo y preguntando por gastos, fianza y visita.",
      en: "Read the ad below and write a 130–150 word email introducing yourself, who will live there, and asking about utilities, deposit, and viewing.",
      fr: "Lisez l'annonce et écrivez un courriel (130-150 mots) vous présentant et posant vos questions sur charges, caution et visite.",
    },
    sourceText: `SE ALQUILA PISO CÉNTRICO LUMINOSO
Zona: Casco Histórico · 3 habitaciones, salón amplio, cocina equipada y balcón.
Precio: 590 €/mes (gastos de comunidad incluidos, luz y agua aparte).
Disponible a partir del día 1 del próximo mes. Imprescindible contrato de trabajo o aval. No se admiten mascotas. Contacto: alquileres.centro@correo.es`,
    minWords: 115,
    maxWords: 165,
    connectors: ["Estimado propietario:", "He visto su anuncio", "Somos dos personas", "Me gustaría saber si", "Quedo a su disposición,"],
    rubric: [
      { ar: "تغطية الوضع الشخصي والاستفسار عن الشروط", es: "Explica perfil de inquilinos y consulta dudas", en: "States tenant profile and asks key questions", fr: "Présente les locataires et pose les questions clés" },
      { ar: "الالتزام بتفاصيل الإعلان (الميزانية/المدة)", es: "Coherencia con los datos del anuncio", en: "Consistent with listing details", fr: "Cohérent avec les détails de l'annonce" },
    ],
  },
  {
    id: "med-b1-fax",
    level: "B1",
    type: "mediation",
    title: "Mediación: Informe interno sobre oferta de ocio para empleados",
    scenario: {
      ar: "استلمت شركتكم فاكساً من «Promociones y Servicios» حول أنشطة ترفيهية للموظفين؛ أرسل تقريراً مختصراً للمديرة سونيا هورنوس.",
      es: "Tu empresa recibió un fax de «Promociones y Servicios» sobre actividades de ocio; redacta un informe para la directora Sonia Hornos.",
      en: "Your firm received a fax from «Promociones y Servicios» on staff leisure events; write a summary memo for Director Sonia Hornos.",
      fr: "Votre entreprise a reçu un fax de «Promociones y Servicios» ; rédigez un mémo pour la directrice Sonia Hornos.",
    },
    instructions: {
      ar: "لخّص مضمون الفاكس أدناه لمديرتك (100-120 كلمة) مبيناً الفكرة والأنشطة والتكلفة المقترحة، وقدّم رأيك حول مدى مناسبتها للفريق.",
      es: "Resume el fax adjunto para tu directora (100-120 palabras) detallando las propuestas, precios y tu valoración sobre la asistencia.",
      en: "Summarize the fax below for your director (100–120 words), noting the proposals, costs, and your recommendation on staff attendance.",
      fr: "Résumez le fax ci-dessous à votre directrice (100-120 mots) avec propositions, tarifs et votre avis.",
    },
    sourceText: `FAX — PROMOCIONES Y SERVICIOS S.L.
Para: Departamento de Recursos Humanos
Asunto: Jornadas de convivencia y ocio para empresas
Les proponemos tres paquetes para el próximo sábado:
1. Ruta cultural guiada + comida tradicional (35 €/persona).
2. Taller de cocina en equipo y cata (42 €/persona).
3. Jornada multiaventura en la sierra con transporte incluido (48 €/persona).
Confirmación necesaria antes del miércoles. Descuento del 10 % para grupos de más de 15 personas.`,
    minWords: 90,
    maxWords: 135,
    connectors: ["Estimada Sonia:", "Le resumo la propuesta de", "En cuanto al precio,", "Personalmente creo que", "Quedo atento a"],
    rubric: [
      { ar: "تلخيص الخيارات والأسعار والخصم بدقة", es: "Sintetiza opciones, precios y descuento", en: "Summarizes options, prices & discount", fr: "Synthétise options, tarifs et remise" },
      { ar: "تقديم توصية واضحة للمديرة", es: "Incluye valoración y recomendación clara", en: "Provides clear assessment & recommendation", fr: "Fournit une recommandation claire" },
    ],
  },
  {
    id: "prod-b1-fiesta",
    level: "B1",
    type: "production",
    title: "Correo a Javier contando una fiesta y novedades recientes",
    scenario: {
      ar: "لم يتمكن صديقك خابيير من حضور حفلة نهاية الأسبوع الماضي، فتكتب له رسالة تروي له ما جرى وآخر أخبارك.",
      es: "Tu amigo Javier no pudo asistir a la fiesta del sábado y le escribes contándole cómo fue y tus novedades.",
      en: "Your friend Javier missed Saturday's party; write him an email describing what happened and your latest news.",
      fr: "Votre ami Javier n'a pas pu venir à la fête de samedi ; racontez-lui la soirée et vos nouvelles.",
    },
    instructions: {
      ar: "اكتب بريداً غير رسمي (100-120 كلمة) تصف فيه أجواء الحفلة ومن حضر، شيئاً طريفاً حدث فيها، وأحدث أخبارك الدراسية أو العملية.",
      es: "Redacta un correo informal (100-120 palabras) narrando el ambiente de la fiesta, alguna anécdota divertida y tus últimas noticias.",
      en: "Write an informal 100–120 word email recounting the party atmosphere, a funny anecdote, and your recent news.",
      fr: "Rédigez un courriel amical (100-120 mots) relatant l'ambiance de la fête, une anecdote et vos nouvelles récentes.",
    },
    minWords: 90,
    maxWords: 135,
    connectors: ["¡Hola, Javier!", "Te cuento que", "Lo más divertido fue", "Por cierto,", "A ver si nos vemos"],
    rubric: [
      { ar: "السرد الصحيح بالأزمنة الماضية (Indefinido / Imperfecto)", es: "Uso combinado de indefinido e imperfecto", en: "Combined preterite & imperfect tenses", fr: "Combinaison passé simple et imparfait" },
      { ar: "أسلوب ودي طبيعي ومشوق", es: "Tono cercano y expresivo", en: "Natural friendly tone", fr: "Ton amical et expressif" },
    ],
  },
  {
    id: "prod-b1-viaje",
    level: "B1",
    type: "production",
    title: "Artículo para revista: «El mejor viaje de mi vida»",
    scenario: {
      ar: "تنشر مجلة القرّاء زاوية شهرية بعنوان «أفضل رحلة في حياتي» وتقرر إرسال تجربتك للمشاركة.",
      es: "Una revista de lectores invita a compartir relatos sobre «El mejor viaje de mi vida».",
      en: "A reader magazine is featuring stories on «The best trip of my life» and you submit yours.",
      fr: "Un magazine publie des récits sur «Le plus beau voyage de ma vie» et vous envoyez le vôtre.",
    },
    instructions: {
      ar: "اكتب مقالاً سردياً (130-150 كلمة) تذكر فيه: إلى أين سافرت ومتى، مع من، تجربة لا تُنسى حدثت معك، ولماذا تنصح الآخرين بهذه الوجهة.",
      es: "Escribe un artículo (130-150 palabras) contando adónde fuiste, cuándo, con quién, una experiencia inolvidable y por qué recomiendas ese destino.",
      en: "Write a 130–150 word article telling where/when you traveled, with whom, a memorable moment, and why you recommend it.",
      fr: "Rédigez un article (130-150 mots) relatant destination, période, compagnons, souvenir marquant et recommandation.",
    },
    minWords: 115,
    maxWords: 165,
    connectors: ["Sin duda,", "Recuerdo especialmente", "Mientras estábamos allí,", "Lo que más me impresionó", "Recomiendo este viaje porque"],
    rubric: [
      { ar: "بنية نص متماسكة بمقدمة وعرض وخاتمة", es: "Estructura clara: inicio, desarrollo y cierre", en: "Clear intro, body & conclusion", fr: "Structure claire : début, corps et fin" },
      { ar: "توظيف مفردات السفر والوصف", es: "Léxico variado de viajes y emociones", en: "Varied travel & descriptive vocabulary", fr: "Lexique varié du voyage et des émotions" },
    ],
  },
  {
    id: "prod-b1-mercadillo",
    level: "B1",
    type: "production",
    title: "Inscripción al «Mercadillo Navideño» artesanal",
    scenario: {
      ar: "ينظم الحي سوقاً شتوياً للأشغال اليدوية والمنتجات المستعملة وتريد حجز طاولة لعرض أغراضك.",
      es: "El barrio organiza un «Mercadillo Navideño» y escribes para solicitar un puesto.",
      en: "Your neighborhood is hosting a «Christmas Market» and you write to apply for a stall.",
      fr: "Votre quartier organise un «Marché de Noël» et vous écrivez pour demander un stand.",
    },
    instructions: {
      ar: "اكتب رسالة للمنظمين (130-150 كلمة) توضح فيها: ما المنتجات التي تنوي بيعها، أسعارها التقريبية، لماذا تود المشاركة، وما المساحة أو التجهيزات التي تحتاجها.",
      es: "Redacta una solicitud (130-150 palabras) explicando qué objetos venderás, sus precios aproximados, tu motivación y qué espacio necesitas.",
      en: "Write a 130–150 word application detailing what items you will sell, approximate prices, your motivation, and stall needs.",
      fr: "Rédigez une demande (130-150 mots) précisant les articles, prix approximatifs, motivation et besoin d'espace.",
    },
    minWords: 115,
    maxWords: 165,
    connectors: ["Estimados organizadores:", "Me gustaría participar porque", "Tengo pensado vender", "Además, necesitaría", "Gracias por su atención,"],
    rubric: [
      { ar: "وصف واضح للمعروضات والأسعار والاحتياجات", es: "Detalla productos, precios y logística", en: "Details items, prices & logistics", fr: "Détaille articles, prix et logistique" },
      { ar: "ربط الأفكار بأدوات B1 المناسبة", es: "Cohesión adecuada al nivel B1", en: "B1-appropriate discourse cohesion", fr: "Cohésion adaptée au niveau B1" },
    ],
  },
  {
    id: "prod-b1-receta",
    level: "B1",
    type: "production",
    title: "Participación en «Concurso de Recetas Tradicionales»",
    scenario: {
      ar: "تشارك في مسابقة للوصفات التقليدية من مختلف الثقافات وتقدّم طبقاً تحبه من بلدك.",
      es: "Participas en un «Concurso de Recetas Tradicionales del Mundo» presentando un plato típico.",
      en: "You enter a «Traditional World Recipes Contest» by presenting a classic dish from your culture.",
      fr: "Vous participez à un «Concours de Recettes Traditionnelles» en présentant un plat typique.",
    },
    instructions: {
      ar: "اكتب وصفة ومقدمة (130-150 كلمة) تشرح فيها: اسم الطبق وأصله، المقادير الأساسية، خطوات التحضير بالترتيب، ومتى يُقدَّم في بلدك.",
      es: "Escribe tu propuesta (130-150 palabras) indicando el nombre del plato, ingredientes principales, pasos de elaboración y en qué ocasiones se sirve.",
      en: "Write a 130–150 word entry naming the dish, main ingredients, step-by-step preparation, and cultural occasions.",
      fr: "Rédigez votre présentation (130-150 mots) avec le nom du plat, ingrédients, étapes de préparation et occasions.",
    },
    minWords: 115,
    maxWords: 165,
    connectors: ["En primer lugar,", "A continuación,", "Mientras tanto,", "Por último,", "Se suele servir"],
    rubric: [
      { ar: "تسلسل منطقي لخطوات الطهي والزمن المناسب", es: "Secuencia clara de preparación", en: "Logical cooking sequence & markers", fr: "Séquence logique de préparation" },
      { ar: "توظيف مفردات المطبخ والمكونات بدقة", es: "Vocabulario gastronómico preciso", en: "Accurate culinary vocabulary", fr: "Vocabulaire culinaire précis" },
    ],
  },

  // ==================== NIVEL B2 (8 tareas) ====================
  {
    id: "med-b2-aparcamiento",
    level: "B2",
    type: "mediation",
    title: "Mediación: Carta al Ayuntamiento contra la subida de aparcamiento",
    scenario: {
      ar: "أعلنت البلدية رفع رسوم ركن السيارات القديمة (+10 سنوات) في وسط المدينة؛ تكتب رسالة اعتراض رسمية بصفتك ممثلاً عن السكان.",
      es: "El Ayuntamiento ha aprobado subir las tarifas de aparcamiento a coches de más de 10 años; escribes una carta formal oponiéndote.",
      en: "City Hall raised parking fees for cars over 10 years old; write a formal letter opposing the measure based on the news brief.",
      fr: "La mairie augmente le tarif de stationnement des véhicules de plus de 10 ans ; rédigez une lettre d'opposition.",
    },
    instructions: {
      ar: "اقرأ الخبر الصحفي الموجز أدناه واكتب رسالة رسمية (150-180 كلمة) تعبّر فيها عن اعتراضك، تذكر الضرر الاجتماعي للقرار، وتقترح بدائل عادلة.",
      es: "Lee el resumen informativo y redacta una carta formal (150-180 palabras) exponiendo tu rechazo, los perjuicios vecinales y medidas alternativas.",
      en: "Read the news summary below and write a 150–180 word formal letter stating your opposition, social impact, and fairer alternatives.",
      fr: "Lisez le résumé et rédigez une lettre formelle (150-180 mots) exprimant votre désaccord, l'impact social et des alternatives.",
    },
    sourceText: `RESUMEN INFORMATIVO — MOVILIDAD URBANA
El consistorio municipal aplicará desde el próximo trimestre un recargo del 40 % en la zona azul para turismos matriculados hace más de diez años, argumentando criterios medioambientales. Varias asociaciones vecinales señalan que muchas familias trabajadoras no pueden renovar su vehículo a corto plazo y piden incentivos reales al transporte público.`,
    minWords: 135,
    maxWords: 195,
    connectors: ["Estimado/a Concejal/a:", "No me parece justo que", "Cabe señalar que", "En lugar de penalizar,", "Atentamente,"],
    rubric: [
      { ar: "توظيف معلومات الخبر لدعم الحجج", es: "Integra datos de la noticia en la argumentación", en: "Integrates news facts into arguments", fr: "Intègre les faits dans l'argumentation" },
      { ar: "استخدام Subjuntivo وحجج متزنة مع بدائل", es: "Uso de subjuntivo y propuestas alternativas", en: "Subjunctive structures & fair alternatives", fr: "Emploi du subjonctif et alternatives" },
    ],
  },
  {
    id: "med-b2-ruido",
    level: "B2",
    type: "mediation",
    title: "Mediación: Informe sobre las fuentes del ruido urbano (gráfico)",
    scenario: {
      ar: "كلّفتك جمعية الحي بتحليل بيانات الضوضاء في المدينة وتحويل الأرقام إلى مقال توعوي في نشرة البلدية.",
      es: "La asociación vecinal te pide analizar los datos sobre niveles de ruido urbano para un artículo en el boletín municipal.",
      en: "Your neighborhood association asked you to interpret urban noise statistics for a municipal newsletter article.",
      fr: "L'association de quartier vous demande d'analyser les statistiques sur le bruit urbain pour un article municipal.",
    },
    instructions: {
      ar: "حلّل الجدول الإحصائي أدناه واكتب مقالاً منظماً (150-180 كلمة) تبرز فيه الأسباب الرئيسية للضجيج، وتقارن النسب، وتقترح حلولاً عملية.",
      es: "Analiza la tabla estadística y redacta un artículo (150-180 palabras) destacando las causas principales, comparando porcentajes y proponiendo mejoras.",
      en: "Analyze the statistical table below and write a 150–180 word article highlighting top noise sources, comparing figures, and suggesting solutions.",
      fr: "Analysez le tableau statistique et rédigez un article (150-180 mots) commentant les causes majeures et proposant des solutions.",
    },
    sourceText: `ESTUDIO MUNICIPAL: FUENTES PRINCIPALES DEL RUIDO URBANO
- Turismos particulares: 44 %
- Motocicletas y ciclomotores: 14 %
- Vehículos pesados (camiones/autobuses): 12 %
- Otras causas urbanas: 11 %
- Peatones y ocio nocturno: 6 %
- Sirenas y cláxones: 5 %
- Obras en vía pública: 3 % · Climatización/ventilación: 3 % · Recogida de basuras: 2 %`,
    minWords: 135,
    maxWords: 195,
    connectors: ["Según los datos,", "Llama la atención que", "En contraste con", "Por consiguiente,", "Sería recomendable que"],
    rubric: [
      { ar: "تحليل دقيق للنسب الأكبر والأصغر والمقارنة بينها", es: "Interpreta y compara los porcentajes clave", en: "Accurately interprets & compares key percentages", fr: "Interprète et compare les pourcentages clés" },
      { ar: "ربط التشخيص بتوصيات عملية", es: "Conecta los datos con soluciones viables", en: "Links data to viable solutions", fr: "Relie les données à des solutions concrètes" },
    ],
  },
  {
    id: "med-b2-internet",
    level: "B2",
    type: "mediation",
    title: "Mediación: Artículo de blog sobre hábitos de uso de Internet",
    scenario: {
      ar: "تكتب مقالاً لمدونة تقنية حول كيفية استخدام البالغين للإنترنت أسبوعياً استناداً إلى نتائج استطلاع حديث.",
      es: "Redactas una entrada para un blog de telecomunicaciones analizando una encuesta sobre el uso semanal de Internet en adultos.",
      en: "You write a tech blog post analyzing a recent survey on adults' weekly Internet habits.",
      fr: "Vous rédigez un billet de blog sur les usages hebdomadaires d'Internet chez les adultes d'après une enquête.",
    },
    instructions: {
      ar: "اعتمد على نتائج الاستطلاع أدناه لكتابة تدوينة تحليلية (150-180 كلمة) تعلّق فيها على العادات الأكثر شيوعاً وتطوّر التجارة والترفيه الرقمي.",
      es: "Comenta los datos de la encuesta en una entrada de blog (150-180 palabras), destacando tendencias dominantes y hábitos emergentes.",
      en: "Comment on the survey data below in a 150–180 word blog post, highlighting dominant trends and digital habits.",
      fr: "Commentez les résultats de l'enquête dans un billet (150-180 mots) soulignant les tendances majeures.",
    },
    sourceText: `ENCUESTA SEMANAL DE HÁBITOS DIGITALES (ADULTOS)
- Buscar información sobre productos: 73 %
- Leer prensa o revistas digitales: 65 %
- Consultar servicios y trámites: 64 %
- Ver vídeos o escuchar música: 52 %
- Banca electrónica: 42 %
- Comprar productos o reservar viajes: 31 %
- Formación o cursos en línea: 24 %`,
    minWords: 135,
    maxWords: 195,
    connectors: ["Los resultados reflejan que", "Mientras que un 73 %", "A pesar de que", "Resulta significativo que", "En definitiva,"],
    rubric: [
      { ar: "تحليل الأرقام دون سرد جاف وبأسلوب صحفي", es: "Síntesis analítica fluida, no mera enumeración", en: "Analytical synthesis rather than bare listing", fr: "Synthèse analytique fluide" },
      { ar: "توظيف تراكيب المقارنة والسببية المتقدمة", es: "Estructuras comparativas y causales de B2", en: "B2 comparative & causal structures", fr: "Structures comparatives et causales B2" },
    ],
  },
  {
    id: "med-b2-alojamiento",
    level: "B2",
    type: "mediation",
    title: "Mediación: Informe para agencia de viajes sobre preferencias de alojamiento",
    scenario: {
      ar: "تعمل في وكالة سياحية وتُعدّ ملخصاً للمدير حول أنواع الإقامة التي يختارها المسافرون بناءً على إحصائية القطاع.",
      es: "Trabajas en una agencia de viajes y redactas un artículo analizando qué tipo de alojamiento prefieren los turistas.",
      en: "You work at a travel agency and write a report analyzing tourists' accommodation choices from sector stats.",
      fr: "Vous travaillez en agence de voyages et analysez les choix d'hébergement des touristes d'après les statistiques.",
    },
    instructions: {
      ar: "استخرج الاستنتاجات الرئيسية من البيانات التالية (150-180 كلمة) مفسراً سبب هيمنة الفنادق وتنامي الشقق، وما ينبغي للوكالة التركيز عليه.",
      es: "Analiza el gráfico estadístico (150-180 palabras) explicando el liderazgo hotelero, el peso de los apartamentos y recomendaciones comerciales.",
      en: "Analyze the statistical breakdown (150–180 words), explaining hotel dominance, apartment share, and commercial advice.",
      fr: "Analysez la répartition (150-180 mots), expliquant la part des hôtels, des appartements et vos recommandations.",
    },
    sourceText: `PREFERENCIAS DE ALOJAMIENTO TURÍSTICO
- Hotel / Hostal: 61 %
- Apartamento turístico o de alquiler: 21 %
- Cámping: 5 %
- Casa rural / de campo: 5 %
- No sabe / No contesta: 5 %
- Otros alojamientos: 3 %`,
    minWords: 135,
    maxWords: 195,
    connectors: ["A la vista del estudio,", "Es evidente que", "Por su parte,", "Sin embargo, conviene", "De cara a la próxima temporada,"],
    rubric: [
      { ar: "تغطية الفئات الرئيسية والهامشية بدقة", es: "Cubre las categorías principales y secundarias", en: "Covers major and minor categories accurately", fr: "Couvre catégories majeures et mineures" },
      { ar: "تقديم استنتاجات تسويقية منطقية", es: "Aporta conclusiones útiles para la agencia", en: "Offers logical business takeaways", fr: "Apporte des conclusions utiles à l'agence" },
    ],
  },
  {
    id: "med-b2-teatro",
    level: "B2",
    type: "mediation",
    title: "Mediación: Solicitud para colaborar en el grupo municipal de teatro",
    scenario: {
      ar: "أعلنت فرقة المسرح البلدية في «Yerba Buena» عن فتح باب الانضمام لممثلين وفنيين جدد؛ تكتب رسالة ترشيح بناءً على الإعلان.",
      es: "El grupo municipal de teatro ha abierto una convocatoria y escribes para postularte como colaborador.",
      en: "The municipal theater troupe opened a call for collaborators; write an application letter responding to the notice.",
      fr: "La troupe municipale de théâtre lance un recrutement ; écrivez pour proposer votre collaboration.",
    },
    instructions: {
      ar: "اقرأ الإعلان الثقافي أدناه واكتب رسالة رسمية (150-180 كلمة) تبرز فيها شغفك بالمسرح، خبرتك أو مهاراتك، والدور الذي ترغب في تقديمه للفرقة.",
      es: "Lee la convocatoria y redacta una carta formal (150-180 palabras) destacando tu interés teatral, experiencia y en qué área puedes aportar.",
      en: "Read the cultural notice below and write a 150–180 word formal letter outlining your passion, background, and contribution.",
      fr: "Lisez l'avis culturel et rédigez une lettre formelle (150-180 mots) exposant votre parcours, motivation et apport.",
    },
    sourceText: `CONVOCATORIA CULTURAL — TEATRO MUNICIPAL DE YERBA BUENA
El director Ricardo Podazza invita a jóvenes y adultos interesados en la actuación, escenografía, iluminación o vestuario a sumarse al nuevo montaje de otoño.
No es imprescindible titulación oficial, aunque se valorará experiencia previa en talleres o grupos locales. Ensayos: martes y jueves por la tarde.`,
    minWords: 135,
    maxWords: 195,
    connectors: ["Estimado Sr. Podazza:", "Con motivo de", "A lo largo de", "Estoy convencido de que", "Le agradezco su tiempo,"],
    rubric: [
      { ar: "الإشارة إلى تفاصيل الإعلان والمواعيد والدور المطلوب", es: "Responde a los detalles de la convocatoria", en: "Addresses notice details & schedule", fr: "Répond aux détails de l'annonce" },
      { ar: "أسلوب رسمي مقنع وغني لغوياً", es: "Registro formal persuasivo y rico", en: "Persuasive & rich formal register", fr: "Registre formel persuasif et riche" },
    ],
  },
  {
    id: "med-b2-reciclaje",
    level: "B2",
    type: "mediation",
    title: "Mediación: Petición vecinal de contenedores de reciclaje electrónico",
    scenario: {
      ar: "اطلعت على مبادرة النقاط البيئية في أحياء أخرى وتكتب رسالة إلى بلدية منطقتك لطلب حاويات للأجهزة الإلكترونية والبطاريات.",
      es: "Conoces los puntos ecológicos de otros barrios y escribes al Ayuntamiento solicitando contenedores de reciclaje electrónico.",
      en: "Inspired by eco-points elsewhere, write to your local council requesting e-waste and battery recycling bins.",
      fr: "Inspiré par d'autres quartiers, vous écrivez à la mairie pour demander des conteneurs de recyclage électronique.",
    },
    instructions: {
      ar: "استفد من المذكرة البلدية أدناه واكتب رسالة رسمية مقنعة (150-180 كلمة) تشرح فيها غياب هذه الحاويات في حيك وفوائدها البيئية وموقعاً مقترحاً لها.",
      es: "Apóyate en la nota informativa para redactar una petición formal (150-180 palabras) explicando la carencia actual, beneficios y ubicación idónea.",
      en: "Use the municipal brief below to write a persuasive 150–180 word formal request citing local need, benefits, and a proposed spot.",
      fr: "Appuyez-vous sur la note pour rédiger une demande formelle (150-180 mots) expliquant le manque local, les bénéfices et le lieu.",
    },
    sourceText: `PROGRAMA «PUNTOS LIMPIOS DE BARRIO»
El área de Medio Ambiente ha instalado con éxito módulos para pequeños electrodomésticos, móviles en desuso, pilas y bombillas en la plaza Almirante Bolívar, logrando recoger 3,2 toneladas de residuos electrónicos en seis meses. El Ayuntamiento estudia ampliar la red según la demanda vecinal.`,
    minWords: 135,
    maxWords: 195,
    connectors: ["A la atención del Área de Medio Ambiente:", "Dada la eficacia de", "En nuestro barrio carecemos de", "Además, evitaría que", "Solicitamos atentamente"],
    rubric: [
      { ar: "دمج نجاح التجربة السابقة في تبرير الطلب", es: "Utiliza el precedente municipal como argumento", en: "Uses municipal precedent to justify request", fr: "Utilise le précédent municipal comme argument" },
      { ar: "تنظيم رسمي واضح للرسالة مع مقترح محدد", es: "Estructura formal con propuesta concreta", en: "Formal structure with concrete proposal", fr: "Structure formelle avec proposition précise" },
    ],
  },
  {
    id: "prod-b2-solidaridad",
    level: "B2",
    type: "production",
    title: "Carta al director sobre iniciativas solidarias ante la crisis",
    scenario: {
      ar: "قرأت عن بلدة صغيرة فتحت أبوابها لاستقبال عائلات متضررة من البطالة، وتكتب رسالة إلى رئيس تحرير الجريدة للتعليق على هذه المبادرة.",
      es: "Escribes una carta al director del periódico comentando iniciativas solidarias locales frente a dificultades económicas.",
      en: "You write a letter to the newspaper editor reflecting on grassroots solidarity initiatives during tough economic times.",
      fr: "Vous écrivez au directeur du journal pour commenter des initiatives de solidarité locale.",
    },
    instructions: {
      ar: "اكتب رسالة للرأي العام (150-180 كلمة) تثمّن فيها دور التضامن الاجتماعي، وتناقش دور البلديات والمواطنين، وتدعو لتعميم التجربة.",
      es: "Redacta una carta al director (150-180 palabras) valorando el papel de la solidaridad ciudadana, la implicación institucional y cómo fomentar estos proyectos.",
      en: "Write a 150–180 word letter to the editor evaluating civic solidarity, institutional support, and ways to replicate such efforts.",
      fr: "Rédigez une lettre au directeur (150-180 mots) analysant la solidarité citoyenne, le rôle des institutions et leur diffusion.",
    },
    minWords: 135,
    maxWords: 195,
    connectors: ["Sr. Director:", "Es admirable que", "No basta con", "Por ello, considero imprescindible", "Ojalá este ejemplo"],
    rubric: [
      { ar: "توظيف تراكيب التقييم والتمني بالـ Subjuntivo", es: "Valoraciones con subjuntivo (ojalá / es admirable que)", en: "Evaluative subjunctive structures", fr: "Structures évaluatives au subjonctif" },
      { ar: "توازن الحجج وأسلوب صحفي رصين", es: "Tono periodístico equilibrado y coherente", en: "Balanced & coherent journalistic tone", fr: "Ton journalistique équilibré et cohérent" },
    ],
  },
  {
    id: "prod-b2-beca",
    level: "B2",
    type: "production",
    title: "Carta de candidatura para una beca de creación artística",
    scenario: {
      ar: "أطلق الصندوق الثقافي منحة سنوية لدعم المشاريع الإبداعية للشباب دون 35 عاماً، وتقدّم ملف مشروعك الثقافي.",
      es: "El «Fondo de estímulo a la creación artística» convoca becas para jóvenes creadores y presentas tu proyecto.",
      en: "The «Artistic Creation Fund» offers grants for creators under 35; pitch your cultural project in a formal letter.",
      fr: "Le «Fonds d'aide à la création artistique» lance une bourse pour les moins de 35 ans ; présentez votre projet.",
    },
    instructions: {
      ar: "اكتب رسالة ترشيح مقنعة (150-180 كلمة) تشرح فيها فكرة مشروعك الفني (تصوير/أدب/موسيقى/مسرح)، أثره المجتمعي، ولماذا تستحق الدعم المالي.",
      es: "Redacta una carta de solicitud (150-180 palabras) describiendo tu proyecto creativo, su impacto cultural y por qué merece la financiación.",
      en: "Write a persuasive 150–180 word application describing your creative project, cultural impact, and why it deserves funding.",
      fr: "Rédigez une lettre convaincante (150-180 mots) décrivant votre projet créatif, son impact et la pertinence du soutien.",
    },
    minWords: 135,
    maxWords: 195,
    connectors: ["Estimados miembros del jurado:", "El objetivo principal de", "A través de esta iniciativa", "En caso de obtener", "Agradeciendo su valoración,"],
    rubric: [
      { ar: "عرض متكامل لفكرة المشروع وأهدافه وأثره", es: "Presenta proyecto, objetivos e impacto cultural", en: "Presents project, goals & cultural impact", fr: "Présente projet, objectifs et impact culturel" },
      { ar: "دقة المفردات الثقافية وتنوع الروابط", es: "Léxico cultural preciso y conectores avanzados", en: "Accurate cultural lexis & advanced connectors", fr: "Lexique culturel précis et connecteurs avancés" },
    ],
  },
];

export const SAMPLE_VIDEOS: CuratedVideoSample[] = [
  {
    id: "vid-sample-madrid",
    level: "B1",
    title: "Un día caminando por Madrid: café, mercado y cultura",
    videoUrl: "https://www.youtube.com/watch?v=8Y6yZ8V3n9U",
    videoId: "8Y6yZ8V3n9U",
    channel: "Español Cotidiano",
    transcript: `[00:00] ¡Hola a todos! Hoy vamos a dar un paseo por el centro de Madrid para escuchar cómo suena el español de la calle.
[00:14] Son las diez de la mañana y la ciudad ya está muy animada. Muchas personas aprovechan este momento para tomar un café con leche en la barra antes de seguir con su jornada.
[00:32] Aquí en el mercado tradicional, los vecinos no solo vienen a hacer la compra; también charlan con los vendedores sobre el tiempo, la familia o la receta del día.
[00:50] Si visitas España, te recomiendo que prestes atención a expresiones muy naturales como «¿qué tal todo?», «vale, perfecto» o «¡qué buena pinta tiene!».
[01:12] Aprender desde situaciones reales te ayuda a acostumbrar el oído al ritmo rápido de los hablantes nativos y a recordar vocabulario útil sin memorizar listas aburridas.`,
  },
  {
    id: "vid-sample-clima",
    level: "B2",
    title: "Cómo hablar de hábitos sostenibles en español",
    videoUrl: "https://www.youtube.com/watch?v=rR4X8v1kP9Q",
    videoId: "rR4X8v1kP9Q",
    channel: "Cultura y Lengua",
    transcript: `[00:00] En los últimos años, el debate sobre la sostenibilidad ha transformado tanto nuestras costumbres diarias como el vocabulario que usamos en español.
[00:18] Por ejemplo, cada vez se habla más de «economía circular», «huella de carbono» y «movilidad urbana». No basta con reciclar el vidrio o el papel; los expertos insisten en que es fundamental reducir el consumo innecesario.
[00:40] Además, muchas ciudades están apostando por carriles bici seguros y transporte público eléctrico para disminuir el ruido y mejorar la calidad del aire.
[01:02] Como ves, si dominas conectores como «por lo tanto», «sin embargo» y «a pesar de que», podrás expresar tu opinión sobre temas actuales con mucha mayor fluidez y precisión.`,
  },
];
