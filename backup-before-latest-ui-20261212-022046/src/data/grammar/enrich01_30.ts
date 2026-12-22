import type { UnitEnrichment } from "./builder";

export const ENRICH_01_30: Record<number, UnitEnrichment> = {
  1: {
    arUsage:
      "• الأسماء المنتهية بحرف ساكن للمذكر تضيف -a في المؤنث (el doctor → la doctora / el señor → la señora).\n• الأسماء المنتهية بـ -e أو -ista غالباً تبقى كما هي مع تغيّر الأداة فقط (el/la cantante، el/la periodista).\n• بعض الكلمات لها صيغتان مختلفتان كلياً (el hombre / la mujer، el padre / la madre، el caballo / la yegua).",
    esUsage:
      "• Nombres acabados en consonante añaden -a para el femenino (el director → la directora).\n• Muchos nombres acabados en -e o -ista son comunes en cuanto al género y solo cambia el artículo (el/la estudiante, el/la pianista).\n• Existen pares irregulares o heterónimos (el padre / la madre, el actor / la actriz, el rey / la reina).",
    enUsage:
      "• Masculine nouns ending in a consonant usually add -a for the feminine (el director → la directora).\n• Nouns ending in -e or -ista often keep the same form and change only the article (el/la estudiante, el/la artista).\n• Some pairs use distinct words or endings (el actor / la actriz, el padre / la madre).",
    frUsage:
      "• Les noms masculins terminés par une consonne ajoutent souvent -a au féminin (el director → la directora).\n• Ceux en -e ou -ista ne changent que d'article (el/la estudiante, el/la periodista).\n• Certains couples ont des formes distinctes (el actor / la actriz, el rey / la reina).",
    extraExamples: [
      ["La periodista entrevista al actor famoso.", "الصحفية تجري مقابلة مع الممثل المشهور.", "-ista invariable; actor / actriz.", "The female journalist interviews the famous actor.", "La journaliste interviewe l'acteur célèbre."],
      ["Mi gata duerme cerca del perro de mi tío.", "قطتي تنام قرب كلب عمي.", "Género en animales: gato / gata, perro / perra.", "My female cat sleeps near my uncle's dog.", "Ma chatte dort près du chien de mon oncle."],
    ],
  },
  2: {
    arUsage:
      "• من العلامات الموثوقة للمؤنث النهايات: -ción / -sión (la estación, la televisión)، و-dad / -tad (la universidad, la libertad)، و-tud (la juventud).\n• كلمات شاذة مذكرة رغم انتهائها بـ -a (أغلبها من أصل يوناني): el problema, el tema, el sistema, el idioma, el programa, el mapa, el día.\n• كلمات شاذة مؤنثة رغم انتهائها بـ -o: la mano, la foto (اختصار fotografía), la moto (اختصار motocicleta), la radio.",
    esUsage:
      "• Son femeninos los nombres en -ción, -sión, -dad, -tad, -tud (la canción, la ciudad, la actitud).\n• Atención a los masculinos terminados en -a (sobre todo en -ma de origen griego): el problema, el tema, el clima, el mapa, el día, el sofá.\n• Son femeninos aunque acaben en -o: la mano, la foto, la moto, la radio.",
    enUsage:
      "• Reliable feminine endings include -ción, -sión, -dad, -tad, and -tud (la canción, la verdad).\n• Watch out for masculine words ending in -a / -ma: el problema, el idioma, el mapa, el día, el sofá.\n• Common feminine words ending in -o: la mano, la foto, la moto, la radio.",
    frUsage:
      "• Sont féminins les noms en -ción, -sión, -dad, -tad, -tud (la nación, la ciudad).\n• Attention aux masculins en -a / -ma : el problema, el tema, el mapa, el día.\n• Féminins en -o : la mano, la foto, la moto, la radio.",
    extraExamples: [
      ["El idioma español tiene mucha historia.", "اللغة الإسبانية لها تاريخ عريق.", "el idioma es masculino pese a terminar en -a.", "The Spanish language has a rich history.", "La langue espagnole a une riche histoire."],
      ["La universidad está cerca de la estación.", "الجامعة قريبة من المحطة.", "-dad y -ción son siempre femeninos.", "The university is near the station.", "L'université est près de la gare."],
    ],
  },
  3: {
    arUsage:
      "• الأسماء المنتهية بـ -s أو -x غير المشدود آخرها تبقى كما هي في الجمع وتتغير الأداة فقط (el lunes → los lunes، el paraguas → los paraguas).\n• عند تكوين الجمع قد يتغير موضع النبرة المكتوبة: el examen → los exámenes (تُضاف نبرة)، el autobús → los autobuses (تُحذف النبرة).\n• الكلمات المنتهية بـ -í أو -ú المشدودتين تقبل -es أو -s (el esquí → los esquís / esquíes).",
    esUsage:
      "• Los nombres acabados en -s o -x con sílaba átona final no cambian en plural (el lunes / los lunes, la crisis / las crisis).\n• A veces cambia la tilde al añadir -es: joven → jóvenes, examen → exámenes; canción → canciones, inglés → ingleses.\n• Los préstamos o palabras acabadas en -í/-ú tónicas admiten -es o -s (rubí → rubíes/rubís).",
    enUsage:
      "• Nouns ending in unstressed -s or -x stay unchanged in the plural (el lunes → los lunes, la crisis → las crisis).\n• Adding -es can shift accent marks: examen → exámenes, canción → canciones.\n• Compound nouns like el paraguas stay identical in plural (los paraguas).",
    frUsage:
      "• Les noms terminés par -s ou -x inaccentués sont invariables au pluriel (el lunes / los lunes).\n• L'ajout de -es modifie parfois l'accent écrit : examen → exámenes, canción → canciones.\n• Les noms en -í/-ú toniques prennent -es ou -s.",
    extraExamples: [
      ["Los lunes tenemos clase de español.", "أيام الإثنين لدينا حصة إسبانية.", "el lunes / los lunes es invariable.", "On Mondays we have Spanish class.", "Le lundi nous avons cours d'espagnol."],
      ["Los exámenes de junio fueron fáciles.", "امتحانات يونيو كانت سهلة.", "examen → exámenes (lleva tilde en plural).", "The June exams were easy.", "Les examens de juin ont été faciles."],
    ],
  },
  4: {
    arUsage:
      "• تُستخدم صيغة un أيضاً قبل الأسماء المؤنثة المفردة التي تبدأ بصوت /a/ مشدود لتجنب التقاء الصوائت: un agua fría، un aula grande (مع بقاء الصفة مؤنثة).\n• تفيد unos / unas معنى «بعض» أو «حوالي» مع الأرقام (unos veinte euros = حوالي عشرين يورو).\n• مع الأسماء التي تُستعمل غالباً في أزواج (unas gafas، unos pantalones، unas tijeras) تعبر عن قطعة واحدة.",
    esUsage:
      "• Ante femenino singular que empieza por a- o ha- tónica se usa 'un' (un águila blanca, un aula amplia), aunque el adjetivo sigue en femenino.\n• 'Unos / unas' equivale a 'algunos' o indica cantidad aproximada ante números (unos diez minutos).\n• También acompaña a objetos dobles en plural (unas gafas, unos pantalones).",
    enUsage:
      "• Before singular feminine nouns starting with stressed a-/ha-, use 'un' for pronunciation, while adjectives stay feminine (un agua fría).\n• 'Unos / unas' means 'some/a few' or 'about/approximately' with numbers (unos veinte años).\n• Used with plural-only items like unas gafas (a pair of glasses).",
    frUsage:
      "• Devant un féminin singulier commençant par a-/ha- tonique, on emploie 'un' (un aula limpia), l'adjectif restant féminin.\n• 'Unos / unas' signifie « quelques » ou « environ » devant un nombre.\n• S'emploie avec les objets doubles (unas gafas).",
    extraExamples: [
      ["En el aula hay unos quince estudiantes.", "في القاعة يوجد حوالي خمسة عشر طالباً.", "un aula (a- tónica) + unos con cifra aproximada.", "There are about fifteen students in the classroom.", "Dans la salle il y a environ quinze étudiants."],
      ["Compré unas gafas de sol nuevas.", "اشتريت نظارة شمسية جديدة.", "unas con objetos que van en plural.", "I bought new sunglasses.", "J'ai acheté de nouvelles lunettes de soleil."],
    ],
  },
  5: {
    arUsage:
      "• تحذف الأداة عند ذكر المهن، الجنسيات، الأديان، والانتماءات بعد ser (Es médica، Soy marroquí، Somos estudiantes).\n• لكن إذا وصفت المهنة بصفة أو إضافة محددة تعود الأداة: Es una médica excelente.\n• تُحذف الأداة أيضاً بعد tener، buscar، necesitar، comprar، llevar عند الحديث بشكل غير محدد عن النوع (No tengo coche، Lleva corbata، ¿Tienes tiempo?).",
    esUsage:
      "• No se pone artículo con profesiones, nacionalidades o creencias tras 'ser' (Es abogado, Es española), salvo si van calificadas (Es un abogado brillante).\n• Se omite igualmente en objetos incontables o plurales genéricos tras tener, querer, comprar, usar (Tomo café, Compramos libros, No llevo reloj).\n• Tampoco se usa tras 'sin' o 'con' en sentido genérico (salir sin abrigo).",
    enUsage:
      "• Drop the article with professions, nationalities, or roles after ser unless modified by an adjective (Es profesora / Es una profesora excelente).\n• Omit it with generic, unspecified nouns after tener, llevar, buscar, comprar (No tengo coche, Lleva gafas).\n• Also omitted after sin in general statements (sin dinero).",
    frUsage:
      "• On omet l'article devant les professions ou nationalités après ser, sauf avec un adjectif (Es médico / Es un médico brillante).\n• Même omission après tener, llevar, comprar en sens générique (No tengo coche).\n• Également omis après sin (sin paraguas).",
    extraExamples: [
      ["No llevo paraguas aunque está lloviendo.", "لا أحمل مظلة رغم أنها تمطر.", "Sin artículo tras 'llevar' en sentido genérico.", "I'm not carrying an umbrella even though it's raining.", "Je n'ai pas de parapluie bien qu'il pleuve."],
      ["Necesitamos tiempo y paciencia para aprender.", "نحتاج وقتاً وصبراً لنتعلم.", "Nombres incontables sin artículo.", "We need time and patience to learn.", "Il nous faut du temps et de la patience pour apprendre."],
    ],
  },
  6: {
    arUsage:
      "• يندمج حرفا الجر a و de مع أداة التعريف المذكرة المفردة el لتكوين: a + el = al، و de + el = del (Voy al cine، Vengo del trabajo). أما مع la/los/las فلا يحدث دمج.\n• مثل أداة التنكير، نستخدم el أمام الاسم المؤنث المفرد المبدوء بـ a-/ha- مشدودة: el agua، el hambre، el alma، بينما تبقى الصفة مؤنثة (el agua fría).\n• تُستخدم أداة التعريف للتعميم أيضاً مع الجمع أو المفرد العام: Me gusta el café، Los niños aprenden rápido.",
    esUsage:
      "• Contracciones obligatorias: a + el = al (Voy al parque) y de + el = del (Salgo del museo). Nunca se contraen ante nombres propios integrados como 'El Escorial'.\n• Ante femenino singular con a-/ha- tónica inicial se usa 'el' (el agua, el águila, el hambre), pero los adjetivos y el plural mantienen el femenino (el agua limpia / las aguas).\n• Sirve también para hablar de conceptos generales (Me encanta la música).",
    enUsage:
      "• Mandatory contractions: a + el → al, de + el → del (Voy al teatro, Vengo del centro).\n• Singular feminine nouns beginning with stressed a-/ha- take 'el' (el agua, el alma), while adjectives stay feminine (el agua clara) and plural is 'las' (las aguas).\n• Also used for general concepts (La paciencia es importante).",
    frUsage:
      "• Contractions obligatoires : a + el = al, de + el = del.\n• Devant un féminin singulier commençant par a-/ha- tonique, on emploie 'el' (el agua fría), mais 'las' au pluriel (las aguas).\n• S'emploie pour les notions générales (El deporte es sano).",
    extraExamples: [
      ["El agua de la sierra está muy fría.", "ماء الجبل بارد جداً.", "el agua (femenino con a- tónica) + adjetivo fría.", "The mountain water is very cold.", "L'eau de la montagne est très froide."],
      ["Después de clase vamos al museo del Prado.", "بعد الحصة نذهب إلى متحف البرادو.", "Contracciones obligatorias al (a+el) y del (de+el).", "After class we are going to the Prado Museum.", "Après le cours, nous allons au musée du Prado."],
    ],
  },
  7: {
    arUsage:
      "• يُستخدم un/una عند ذكر الشيء للمرة الأولى في الحديث، ثم نستخدم el/la عند الإشارة إليه مجدداً لأنه أصبح معروفاً للسامع (Compré un libro. El libro es fascinante).\n• كما يُستخدم el/la عندما يكون الشيء وحيداً أو واضحاً من السياق (el sol، la luna، el presidente، Cierra la puerta).",
    esUsage:
      "• En la narración, un elemento nuevo aparece con un/una y, al mencionarse de nuevo, pasa a el/la (Vi una película; la película duró dos horas).\n• Usamos el/la directamente cuando el objeto es único (el sol, la Tierra) o evidente en la situación comunicativa (Abre la ventana, por favor).\n• 'Un' identifica un ejemplar cualquiera; 'el' identifica uno específico.",
    enUsage:
      "• Introduce a new item with un/una, then refer back to it with el/la once known (Tengo un coche. El coche es azul).\n• Use el/la immediately when the item is unique (el sol) or obvious in the context (Pasa la sal).\n• Contrast: 'Busco un piso' (any apartment) vs 'Busco el piso de Ana' (specific).",
    frUsage:
      "• On introduit un élément avec un/una puis on le reprend avec el/la (J'ai vu un film ; le film était super).\n• On utilise el/la d'emblée pour ce qui est unique (el sol) ou évident dans le contexte (Cierra la puerta).",
    extraExamples: [
      ["Adopté un gato ayer; el gato duerme ahora en el sofá.", "تبنّيتُ قطاً أمس؛ القط ينام الآن على الأريكة.", "Primera mención (un) → segunda mención conocida (el).", "I adopted a cat yesterday; the cat is sleeping on the sofa now.", "J'ai adopté un chat hier ; le chat dort maintenant sur le canapé."],
      ["¿Puedes cerrar la ventana? Hace un viento frío.", "هل يمكنك إغلاق النافذة؟ هناك ريح باردة.", "la ventana (conocida en la sala) / un viento (indeterminado).", "Can you close the window? There is a cold wind.", "Peux-tu fermer la fenêtre ? Il y a un vent froid."],
    ],
  },
  8: {
    arUsage:
      "• نضع أداة التعريف قبل الألقاب عند الحديث عن الشخص (الغائب): el señor Gómez، la doctora Ruiz، el presidente، لكننا نحذفها تماماً عند مخاطبته مباشرة: Buenos días, señor Gómez.\n• تُستخدم الأداة قبل الشوارع والساحات والأنهار والجبال والبحار: la calle Mayor، la plaza del Sol، el río Ebro، los Pirineos.\n• تُحذف مع أسماء المدن والدول عادةً (Vivo en España)، لكنها تبقى إذا كانت جزءاً من الاسم أو مُخصصة بصفة/إضافة (La Habana، El Salvador، la España del siglo XXI، los Estados Unidos).",
    esUsage:
      "• Con títulos (señor, doctora, profesor, rey): llevan artículo en 3.ª persona (El doctor Silva llega hoy), pero nunca en trato directo (Hola, doctor Silva).\n• Llevan artículo calles, plazas, avenidas, ríos, mares y cordilleras (la avenida América, el Atlántico, los Andes).\n• Ciudades y países van sin artículo salvo que esté integrado (El Cairo, La Paz) o lleven complemento (la Francia medieval, los Países Bajos).",
    enUsage:
      "• Titles take the article when talking about someone (el señor Pérez), but omit it when speaking directly to them (Buenos días, señor Pérez).\n• Streets, squares, rivers, seas, and mountains take the article (la calle Mayor, el Amazonas, los Andes).\n• Countries/cities usually drop it unless specified or plural (los Estados Unidos, El Cairo).",
    frUsage:
      "• Les titres prennent l'article à la 3e personne (El profesor Ruiz) mais jamais en apostrophe directe (Buenos días, profesor Ruiz).\n• Rues, places, fleuves, mers et montagnes prennent l'article (la calle Mayor, los Pirineos).\n• Pays/villes sans article sauf exception intégrée ou complément (El Cairo, la España actual).",
    extraExamples: [
      ["La doctora Méndez trabaja en la avenida de la Paz.", "الدكتورة مينديث تعمل في شارع السلام.", "Artículo ante título (3.ª persona) y nombre de vía.", "Dr. Méndez works on Peace Avenue.", "Le docteur Méndez travaille avenue de la Paix."],
      ["El río Ebro atraviesa el norte de España.", "نهر إيبرو يعبر شمال إسبانيا.", "Ríos con artículo (el Ebro); país sin artículo (España).", "The Ebro river crosses northern Spain.", "Le fleuve Èbre traverse le nord de l'Espagne."],
    ],
  },
  9: {
    arUsage:
      "• تُستخدم أداة التعريف المؤنثة مع الساعة (Es la una / Son las cuatro y media) ولا تُذكر كلمة hora.\n• مع أيام الأسبوع تعني التحديد أو التكرار: el lunes (الإثنين القادم أو الماضي) / los lunes (كل يوم إثنين)، لكنها تُحذف بعد الفعل ser (Hoy es martes).\n• مع التواريخ والسنوات نستخدم el (El 12 de octubre، En el 2025 أو 2025) ومع النسب المئوية والأسعار للوحدة (el 30 %, dos euros el kilo).",
    esUsage:
      "• Horas: siempre con la/las (Es la una; A las ocho en punto).\n• Días de la semana: el martes (un día concreto) o los martes (habitualmente), pero sin artículo tras 'ser' (Mañana es miércoles).\n• Fechas, décadas, porcentajes y unidades de medida: el 5 de mayo, los años noventa, el 20 % de descuento, tres euros el kilo.",
    enUsage:
      "• Telling time always uses la/las (Es la una, Son las seis).\n• Days of the week use el (specific day) or los (every week), except after ser (Hoy es viernes).\n• Used with dates (el 10 de junio), percentages (el 15 %), and price per unit (dos euros el kilo).",
    frUsage:
      "• L'heure prend toujours la/las (Es la una, A las diez).\n• Jours : el lunes (précis) ou los lunes (habitude), mais sans article après ser (Hoy es jueves).\n• Dates, pourcentages et prix à l'unité prennent l'article (el 8 de marzo, el 50 %, tres euros el litro).",
    extraExamples: [
      ["Los sábados por la tarde voy al cine a las seis.", "أيام السبت مساءً أذهب إلى السينما في السادسة.", "los sábados = todos los sábados; a las seis = hora.", "On Saturday afternoons I go to the cinema at six.", "Le samedi après-midi je vais au cinéma à six heures."],
      ["Hoy es jueves, pero el viernes empezamos las vacaciones.", "اليوم هو الخميس، لكن يوم الجمعة نبدأ العطلة.", "Sin artículo tras ser (hoy es jueves); con el para el viernes concreto.", "Today is Thursday, but on Friday we start the holidays.", "Aujourd'hui c'est jeudi, mais vendredi nous commençons les vacances."],
    ],
  },
  10: {
    arUsage:
      "• تُستخدم أداة التعريف مع الألعاب والآلات الموسيقية واللغات (من غير hablar مباشرة): jugar al fútbol، tocar el piano، El español es útil (لكن: Hablo español).\n• تُستعمل مع أجزاء الجسم والملابس والمقتنيات الشخصية بدلاً من ضمير الملكية عندما يكون المالك مفهوماً من الفعل: Me duele la cabeza، Ponte el abrigo، Lávate las manos.",
    esUsage:
      "• Instrumentos y juegos: tocar el violín / la guitarra, jugar al ajedrez / al tenis.\n• Partes del cuerpo y prendas personales: se prefiere el artículo antes que el posesivo (Se rompió el brazo, Quítate los zapatos, Me lavo los dientes).\n• Idiomas y asignaturas: llevan artículo como sujeto o con preposición (El francés es bonito; Traducido del árabe), pero suele omitirse tras hablar/estudiar/saber (Estudio español).",
    enUsage:
      "• Used with musical instruments and sports (tocar la guitarra, jugar al baloncesto).\n• Replaces possessive adjectives for body parts and personal clothing (Me duele la cabeza, Ponte la chaqueta).\n• Languages take el as subjects (El español es claro) but usually drop it right after hablar/aprender (Hablo español).",
    frUsage:
      "• Avec les instruments et jeux : tocar el piano, jugar al fútbol.\n• Remplace le possessif pour les parties du corps et vêtements (Me lavo las manos, Quítate el abrigo).\n• Les langues prennent l'article comme sujet mais souvent pas après hablar.",
    extraExamples: [
      ["Lávate las manos antes de cenar.", "اغسل يديك قبل العشاء.", "Artículo en partes del cuerpo en lugar de 'tus'.", "Wash your hands before dinner.", "Lave-toi les mains avant de dîner."],
      ["Los domingos por la mañana juega al tenis con Ana.", "صباح كل أحد يلعب التنس مع آنا.", "jugar a + el = al + deporte.", "On Sunday mornings he plays tennis with Ana.", "Le dimanche matin, il joue au tennis avec Ana."],
    ],
  },
  11: {
    arUsage:
      "• يمكن حذف الاسم المذكور سابقاً أو المفهوم من السياق والاكتفاء بالأداة + الصفة أو حرف الجر أو que: el grande (الكبير)، la de rayas (ذات الخطوط)، los que llegaron ayer (الذين وصلوا أمس).\n• مع الألوان والأشكال بعد أداة التنكير نستخدم uno/una/unos/unas بدلاً من un: Quiero uno azul، Necesito unas nuevas (وليس un azul).\n• صيغة المحايد lo + صفة/ظرف تعبّر عن الفكرة المجردة: lo importante (المهم)، lo mejor (الأفضل)، lo de ayer (موضوع أمس).",
    esUsage:
      "• Se omite el sustantivo ya conocido conservando el artículo determinado ante adjetivo, 'de + nombre' o 'que + verbo': Prefiero la camisa azul → Prefiero la azul / la de algodón / la que compraste.\n• Con indefinidos se usa 'uno/una/unos/unas' (no 'un') ante adjetivos: Necesito un bolígrafo rojo → Dame uno rojo.\n• El neutro 'lo' + adjetivo masculino singular generaliza una cualidad (lo bueno, lo difícil, lo más urgente).",
    enUsage:
      "• Omit a repeated noun by keeping el/la/los/las before an adjective, 'de + noun', or 'que': Dame el grande, el de madera, el que está allí.\n• With indefinite pronouns/articles before adjectives, use uno/una (not un): Tengo uno pequeño.\n• Neuter 'lo' + adjective expresses abstract ideas: lo interesante (the interesting thing).",
    frUsage:
      "• On remplace un nom connu par l'article défini + adjectif, de + nom ou que : el azul, la de seda, los que hablan.\n• Avec l'indéfini devant un adjectif, on emploie uno/una : Dame uno negro.\n• Le neutre lo + adjectif exprime l'abstrait : lo importante (l'important).",
    extraExamples: [
      ["¿Qué chaqueta prefieres, la negra o la de cuero?", "أي سترة تفضل، السوداء أم الجلدية؟", "Omisión de 'chaqueta' tras la + adjetivo / de.", "Which jacket do you prefer, the black one or the leather one?", "Quelle veste préfères-tu, la noire ou celle en cuir ?"],
      ["Lo más difícil de la gramática ya pasó.", "أصعب ما في القواعد قد مضى.", "Neutro 'lo' + adjetivo para concepto abstracto.", "The hardest part of grammar is already behind us.", "Le plus difficile de la grammaire est déjà passé."],
    ],
  },
  12: {
    arUsage:
      "• هناك ثلاث درجات للمسافة: هذا (este/esta/estos/estas) للقريب من المتكلم، ذلك (ese/esa/esos/esas) للقريب من المخاطب أو المتوسط، وذلك البعيد (aquel/aquella/aquellos/aquellas) للبعيد عنهما زماناً أو مكاناً.\n• الصيغ المحايدة (esto, eso, aquello) لا تأخذ أبداً اسماً بعدها وتبقى دائماً مفردة مذكرة الشكل للإشارة إلى فكرة أو شيء غير مسمى (¿Qué es esto?، Eso es verdad).\n• عند الإشارة للزمن: esta semana (الحالية)، aquel verano (صيف بعيد في الماضي).",
    esUsage:
      "• Tres grados de distancia espacial y temporal:\n  1) este/a/os/as: cerca del hablante o tiempo presente (este mes).\n  2) ese/a/os/as: cerca del oyente o tiempo cercano (ese día que dijiste).\n  3) aquel/la/los/las: lejos de ambos o pasado remoto (aquellos años).\n• Los neutros esto, eso, aquello nunca acompañan a un sustantivo ni tienen plural; designan hechos, ideas o cosas sin nombrar.",
    enUsage:
      "• Three distances in space and time: este (near speaker / present), ese (near listener / recent), aquel (far from both / distant past).\n• Match gender and number with the noun.\n• Neuter forms (esto, eso, aquello) stand alone for unnamed objects, whole ideas, or situations (¿Qué es eso?).",
    frUsage:
      "• Trois degrés de distance : este (proche du locuteur / présent), ese (proche de l'interlocuteur), aquel (éloigné des deux / passé lointain).\n• Les neutres esto, eso, aquello s'emploient seuls pour des idées ou choses non nommées.",
    extraExamples: [
      ["¿Qué es esto que tienes en la mano?", "ما هذا الذي في يدك؟", "esto (neutro) para preguntar por algo sin nombrarlo.", "What is this that you have in your hand?", "Qu'est-ce que c'est que ça dans ta main ?"],
      ["En aquellos años no existían los teléfonos móviles.", "في تلك السنوات البعيدة لم تكن الهواتف المحمولة موجودة.", "aquellos años expresa lejanía temporal.", "In those distant years mobile phones did not exist.", "À cette époque lointaine, les téléphones portables n'existaient pas."],
    ],
  },
  13: {
    arUsage:
      "• تطابق الصفات الاسم في الجنس والعدد: المنتهية بـ -o تتغيّر لأربع صور (nuevo, nueva, nuevos, nuevas). المنتهية بـ -e أو بحرف ساكن تتغيّر للجمع فقط (grande/grandes، fácil/fáciles، azul/azules).\n• تقع الصفة الوصفية المميّزة بعد الاسم غالباً (un coche rápido)، أما بعض الصفات مثل bueno, malo, grande, pequeño فقد تأتي قبله لتخفيف أو تغيير المعنى (un gran profesor = أستاذ عظيم، un profesor grande = كبير الحجم).\n• الكلمات bueno/malo/grande تُرخّم قبل المفرد: un buen libro، un mal día، una gran idea.",
    esUsage:
      "• Concordancia en género y número: adjetivos en -o cambian a -a/-os/-as; los acabados en -e o consonante solo añaden -s/-es en plural (inteligente/s, joven/jóvenes).\n• Posición: suelen ir detrás del sustantivo para distinguir (una camisa blanca). Algunos cambian de matiz delante: un gran amigo (admirado) / una casa grande (tamaño); un hombre pobre (sin dinero) / un pobre hombre (desdichado).\n• Apócope ante singular: bueno → buen, malo → mal (masc.); grande → gran (masc. y fem.).",
    enUsage:
      "• Adjectives agree in gender and number (-o → -a/-os/-as; -e or consonant → only -s/-es for plural).\n• Usually placed after the noun; placing certain adjectives before changes nuance (un gran país = great country; un país grande = big country).\n• Shortened forms before singular nouns: buen, mal, gran.",
    frUsage:
      "• Accord en genre et nombre : -o varie (-a/-os/-as) ; -e ou consonne varie seulement en nombre.\n• Placés après le nom en règle générale ; certains changent de sens devant (un gran hombre vs un hombre grande).\n• Apocope : buen, mal (masc. sing.), gran (masc. et fém. sing.).",
    extraExamples: [
      ["Hoy hace un buen día para visitar el gran museo.", "اليوم يوم جميل لزيارة المتحف العظيم.", "Apócope: bueno → buen, grande → gran delante del nombre.", "Today is a good day to visit the great museum.", "Aujourd'hui est un beau jour pour visiter le grand musée."],
      ["Las lecciones fáciles y útiles ayudan mucho.", "الدروس السهلة والمفيدة تساعد كثيراً.", "Adjetivos en -e y en consonante: fáciles, útiles.", "Easy and useful lessons help a lot.", "Les leçons faciles et utiles aident beaucoup."],
    ],
  },
  14: {
    arUsage:
      "• صفات الجنسية تُكتب دائماً بحرف صغير (español, marroquí, francesa).\n• المنتهية بـ -o تصبح -a (italiano / italiana)، والمنتهية بحرف ساكن تضيف -a وتُسقط النبرة عند الحاجة (español / española، francés / francesa، alemán / alemana).\n• المنتهية بـ -e أو -a أو -í تبقى موحّدة للمذكر والمؤنث (estadounidense، belga، marroquí → marroquíes).",
    esUsage:
      "• Todos los gentilicios se escriben con minúscula inicial en español.\n• Tipos de terminación:\n  - En -o → -a/-os/-as (mexicano/a, argentino/a).\n  - En consonante → añaden -a (inglés/inglesa, portugués/portuguesa; pierden la tilde en femenino y plural).\n  - En -e, -a o -í → invariables en género (canadiense, belga, marroquí / marroquíes).",
    enUsage:
      "• Nationality adjectives are never capitalized in Spanish.\n• Consonant-ending nationalities add -a for feminine and drop the written accent (francés → francesa, franceses).\n• Endings in -e, -a, or -í share one form for masculine and feminine (marroquí, canadiense, belga).",
    frUsage:
      "• Les adjectifs de nationalité s'écrivent toujours en minuscule.\n• Ceux terminés par une consonne ajoutent -a au féminin (francés / francesa) et perdent l'accent écrit.\n• Ceux en -e, -a ou -í sont épicènes (marroquí, belge, canadiense).",
    extraExamples: [
      ["Mi vecina francesa estudia literatura marroquí.", "جارتي الفرنسية تدرس الأدب المغربي.", "francesa añade -a y pierde la tilde; marroquí es invariable en género.", "My French female neighbor studies Moroccan literature.", "Ma voisine française étudie la littérature marocaine."],
      ["Los turistas alemanes probaron la cocina peruana.", "السياح الألمان جربوا المطبخ البيروفي.", "alemán → alemanes; peruano → peruana.", "The German tourists tried Peruvian cuisine.", "Les touristes allemands ont goûté la cuisine péruvienne."],
    ],
  },
  15: {
    arUsage:
      "• للمقارنة بالزيادة أو النقصان: más + صفة + que، أو menos + صفة + que، مع مطابقة الصفة للموصوف (Estas sillas son más cómodas que aquellas).\n• أربع صفات لها صيغ مقارنة غير قياسية ولا نضع قبلها más: bueno → mejor، malo → peor، grande → mayor (للعمر أو الأهمية)، pequeño → menor (للعمر أو الأهمية).\n• أما للحجم المادي فيجوز قول más grande / más pequeño.",
    esUsage:
      "• Estructura de superioridad e inferioridad: más/menos + adjetivo (concordado) + que.\n• Comparativos irregulares obligatorios: mejor (que) en vez de *más bueno, peor (que) en vez de *más malo.\n• Con edad se usan mayor y menor (Mi hermano es mayor que yo). Para tamaño físico suele preferirse más grande / más pequeño.",
    enUsage:
      "• Superiority and inferiority: más/menos + agreed adjective + que.\n• Irregular comparatives: mejor (better), peor (worse), mayor (older/greater), menor (younger/lesser) — never say *más bueno or *más malo.\n• For physical size, más grande / más pequeño is standard.",
    frUsage:
      "• Comparatif : más/menos + adjectif accordé + que.\n• Comparatifs irréguliers : mejor, peor, mayor, menor (jamais *más bueno / *más malo).\n• Pour la taille physique, on utilise más grande / más pequeño.",
    extraExamples: [
      ["Este tren es más rápido que el autobús, pero más caro.", "هذا القطار أسرع من الحافلة، لكنه أغلى.", "Concordancia de los adjetivos con 'tren'.", "This train is faster than the bus, but more expensive.", "Ce train est plus rapide que le bus, mais plus cher."],
      ["Tu pronunciación ahora es mucho mejor que antes.", "نطقك الآن أفضل بكثير من قبل.", "mejor sustituye a más bueno; 'mucho' intensifica el comparativo.", "Your pronunciation now is much better than before.", "Ta prononciation est maintenant bien meilleure qu'avant."],
    ],
  },
  16: {
    arUsage:
      "• للمساواة في الصفة نستخدم الصيغتين: tan + صفة + como، أو igual de + صفة + que (والصفة تتبع الموصوف دائماً).\n• انتبه للفرق: عند الحذف في نهاية الجملة نكتفي بـ igual de (Esta casa es igual de luminosa) أو نستعمل tanto بعد الفعل (Este libro no es tan largo, pero cuesta tanto como el otro).",
    esUsage:
      "• Dos estructuras equivalentes para la igualdad:\n  1) tan + adjetivo + como (Luis es tan alto como su padre).\n  2) igual de + adjetivo + que (Esta maleta es igual de pesada que aquella).\n• Con 'igual de' puede cerrarse la frase sin el segundo término: Estas zapatillas son igual de cómodas.",
    enUsage:
      "• Two equivalent ways to compare equality with adjectives: tan + adj + como and igual de + adj + que.\n• Remember to use 'tan' (not 'tanto') before adjectives and adverbs.\n• 'Igual de + adj' can end a sentence without 'que' (Son igual de caras).",
    frUsage:
      "• Deux structures d'égalité : tan + adjectif + como et igual de + adjectif + que.\n• On emploie toujours 'tan' (jamais 'tanto') devant un adjectif.\n• 'Igual de + adj' fonctionne aussi sans second terme.",
    extraExamples: [
      ["La versión digital es igual de completa que el libro.", "النسخة الرقمية شاملة تماماً مثل الكتاب.", "igual de + adjetivo concordado + que.", "The digital version is just as complete as the book.", "La version numérique est tout aussi complète que le livre."],
      ["Las calles de Toledo son tan antiguas como las de Córdoba.", "شوارع طليطلة عريقة مثل شوارع قرطبة.", "Concordancia femenina plural en 'antiguas'.", "Toledo's streets are as old as Córdoba's.", "Les rues de Tolède sont aussi anciennes que celles de Cordoue."],
    ],
  },
  17: {
    arUsage:
      "• التفضيل النسبي (الأكثر/الأقل ضمن مجموعة): أداة التعريف + (الاسم) + más/menos + صفة + de + المجموعة (el edificio más alto de la ciudad، la mejor opción de todas).\n• التفضيل المطلق (جداً جداً) يُكوَّن بإضافة -ísimo/-ísima/-ísimos/-ísimas: altísimo، riquísimo، buenísimo (أو muy + صفة).\n• انتبه للتغييرات الإملائية مع -ísimo: rico → riquísimo، largo → larguísimo، feliz → felicísimo، joven → jovencísimo.",
    esUsage:
      "• Superlativo relativo: el/la/los/las + (nombre) + más/menos + adjetivo + de (nunca *en para el grupo: el mejor alumno de la clase).\n• Con comparativos irregulares: el mayor, el menor, el mejor, el peor de...\n• Superlativo absoluto con -ísimo/-a/-os/-as: caro → carísimo; cambios ortográficos: c→qu (rico→riquísimo), g→gu (largo→larguísimo), z→c (feliz→felicísimo).",
    enUsage:
      "• Relative superlative: el/la/los/las + (noun) + más/menos + adj + de (always use 'de', not 'en': the tallest in the city = el más alto de la ciudad).\n• Absolute superlative adds -ísimo/-a/-os/-as (fácil → facilísimo, rico → riquísimo) meaning 'extremely'.",
    frUsage:
      "• Superlatif relatif : el/la/los/las + (nom) + más/menos + adjectif + de (toujours 'de', pas 'en').\n• Superlatif absolu en -ísimo/-a/-os/-as (muy alto = altísimo) avec adaptations orthographiques (rico → riquísimo, feliz → felicísimo).",
    extraExamples: [
      ["El Amazonas es el río más caudaloso del mundo.", "الأمازون هو أغزر نهر في العالم.", "Superlativo relativo seguido de 'de' (del mundo).", "The Amazon is the most voluminous river in the world.", "L'Amazone est le fleuve le plus abondant du monde."],
      ["El examen final fue facilísimo gracias a la práctica.", "كان الامتحان النهائي سهلاً للغاية بفضل التدريب.", "Superlativo absoluto con -ísimo.", "The final exam was super easy thanks to practice.", "L'examen final a été très facile grâce à la pratique."],
    ],
  },
  18: {
    arUsage:
      "• صفات الملكية قبل الاسم (mi, tu, su, nuestro/a, vuestro/a, su) تطابق المملوك في العدد (mi libro / mis libros)، بينما nuestro و vuestro يطابقان المملوك في الجنس والعدد أيضاً (nuestra casa / nuestros amigos).\n• لأن su/sus تعني (له/لها/لهم/لحضرتك)، نوضحها عند اللبس بـ de él / de ella / de usted (su casa de usted، la casa de ellos).\n• لا تُستعمل أبداً أداة تعريف قبل صفة الملكية (*el mi libro خطأ).",
    esUsage:
      "• Los posesivos átonos preceden al nombre y concuerdan con lo poseído: mi/mis, tu/tus, su/sus (solo número); nuestro/a/os/as y vuestro/a/os/as (género y número).\n• Nunca llevan artículo delante (*la mi casa es incorrecto).\n• 'Su/sus' equivale a de él, de ella, de usted, de ellos, de ellas y de ustedes; si hay ambigüedad se aclara con 'de + pronombre'.",
    enUsage:
      "• Unstressed possessives go before the noun and agree with the thing possessed: mi/mis, tu/tus, su/sus agree in number; nuestro/vuestro agree in both gender and number.\n• Never combine with an article (*el mi coche is wrong).\n• Clarify ambiguous 'su' with 'el/la ... de él/ella/usted'.",
    frUsage:
      "• Les possessifs atones précèdent le nom et s'accordent avec l'objet possédé : mi/mis, tu/tus, su/sus (nombre) ; nuestro/vuestro (genre et nombre).\n• Jamais d'article devant.\n• On précise l'ambiguïté de 'su' par 'de él/ella/usted'.",
    extraExamples: [
      ["Nuestras amigas llegaron hoy con sus maletas.", "صديقاتنا وصلن اليوم مع حقائبهن.", "nuestras concuerda en género y número; sus solo en número.", "Our female friends arrived today with their suitcases.", "Nos amies sont arrivées aujourd'hui avec leurs valises."],
      ["¿Dónde trabaja tu hermano y qué estudia su novia?", "أين يعمل أخوك وماذا تدرس خطيبته؟", "tu (sin tilde) y su delante del sustantivo.", "Where does your brother work and what does his girlfriend study?", "Où travaille ton frère et qu'étudie sa petite amie ?"],
    ],
  },
  19: {
    arUsage:
      "• ضمائر/صفات الملكية القوية (mío/a/os/as، tuyo، suyo، nuestro، vuestro) تطابق دائماً المملوك في الجنس والعدد.\n• تأتي في موضعين رئيسيين: 1) بعد الفعل ser بدون أداة لتوضيح الملكية (Este bolso es mío)، 2) بعد الاسم (un amigo mío = صديق لي، هذه الصيغة شائعة مع un / este / algún).\n• عند حذف الاسم نضع أداة التعريف قبلها: Mi coche es gris; el tuyo es blanco.",
    esUsage:
      "• Las formas tónicas (mío/a/os/as, tuyo, suyo, nuestro, vuestro) concuerdan siempre en género y número con el objeto poseído.\n• Usos principales:\n  1) Tras un determinante + sustantivo: un vecino nuestro, esas llaves tuyas.\n  2) Como atributo tras 'ser' sin artículo: La culpa no es mía.\n  3) Con artículo determinado sustituyendo al sustantivo: Tu piso y el mío.",
    enUsage:
      "• Stressed possessives (mío, tuyo, suyo, nuestro, vuestro) agree in gender and number with what is owned.\n• Used after nouns (un amigo mío = a friend of mine), after ser without an article (El libro es mío), or with an article to replace a noun (el mío = mine).",
    frUsage:
      "• Les possessifs toniques (mío, tuyo, suyo, nuestro, vuestro) s'accordent en genre et en nombre avec l'objet possédé.\n• Emplois : après un nom (un amigo mío), après ser sans article (Es mío), ou avec l'article comme pronoms (el tuyo).",
    extraExamples: [
      ["Un compañero mío vive muy cerca de tu oficina.", "زميل لي يسكن قريباً جداً من مكتبك.", "un + sustantivo + posesivo tónico pospuesto.", "A colleague of mine lives very close to your office.", "Un de mes collègues habite très près de ton bureau."],
      ["Mis gafas están aquí, pero las tuyas están en la cocina.", "نظارتي هنا، أما نظارتك فهي في المطبخ.", "Artículo + posesivo tónico (las tuyas) sustituye al nombre.", "My glasses are here, but yours are in the kitchen.", "Mes lunettes sont ici, mais les tiennes sont dans la cuisine."],
    ],
  },
  20: {
    arUsage:
      "• todo/toda/todos/todas يتبعه غالباً أداة تعريف أو إشارة أو ملكية (todo el día، todas las mañanas، todos mis libros). ومع الأسماء المفردة بدون أداة يفيد العموم (Todo estudiante necesita practicar).\n• alguno و ninguno تُرخّمان إلى algún و ningún أمام الاسم المذكر المفرد فقط (algún problema، ningún amigo)، وninguno لا تُستعمل بالجمع عادة.\n• في النفي بعد الفعل، يجب وضع no قبل الفعل عند استخدام ninguno: No tengo ningún problema.",
    esUsage:
      "• 'Todo/a/os/as' suele preceder a otro determinante (todos los días, toda mi familia). En singular sin artículo equivale a 'cualquier' (Toda persona tiene derechos).\n• 'Alguno' y 'ninguno' pierden la -o ante sustantivo masculino singular: algún día, ningún libro.\n• 'Ninguno' detrás del verbo exige negación previa: No vino ningún invitado (o delante: Ningún invitado vino).",
    enUsage:
      "• Todo/a/os/as usually goes before el/la/los/las (todos los días = every day).\n• Alguno and ninguno shorten to algún and ningún before masculine singular nouns (algún libro, ningún problema).\n• Ninguno after the verb requires 'no' before the verb (No veo a ningún alumno).",
    frUsage:
      "• Todo/a/os/as précède généralement un déterminant (toda la tarde, todos los días).\n• Alguno et ninguno deviennent algún et ningún devant un nom masculin singulier.\n• Ninguno placé après le verbe exige 'no' devant le verbe.",
    extraExamples: [
      ["No queda ningún billete para el concierto de hoy.", "لم تبقَ أي تذكرة لحفل اليوم.", "Doble negación obligatoria + apócope ningún.", "There is no ticket left for today's concert.", "Il ne reste aucun billet pour le concert d'aujourd'hui."],
      ["Todas las mañanas estudio español durante media hora.", "كل صباح أدرس الإسبانية لمدة نصف ساعة.", "todas + las + sustantivo plural para hábito.", "Every morning I study Spanish for half an hour.", "Tous les matins j'étudie l'espagnol pendant une demi-heure."],
    ],
  },
  21: {
    arUsage:
      "• كلمة otro/otra/otros/otras لا تأخذ أبداً أداة التنكير un قبلها (*un otro خطأ): نقول Quiero otro café، Dame otra oportunidad.\n• لكن يمكن استعمال رقم أو أداة تعريف قبل otro (los otros dos، mi otro hermano).\n• cualquiera تُرخّم إلى cualquier قبل أي اسم مفرد (مذكر أو مؤنث): cualquier día، cualquier persona؛ أما بعد الاسم فتبقى كاملة: un libro cualquiera.",
    esUsage:
      "• 'Otro/a/os/as' nunca admite 'un/una' delante (*un otro libro es incorrecto): se dice otro libro, otras cosas, los otros alumnos.\n• 'Cualquiera' pierde la -a (cualquier) ante cualquier sustantivo singular masculino o femenino (cualquier momento, cualquier ciudad). Detrás del sustantivo conserva la -a (un día cualquiera) o como pronombre (Cualquiera puede hacerlo).",
    enUsage:
      "• Never put un/una before otro/a (*un otro is incorrect; just say otro café = another coffee).\n• Cualquiera shortens to cualquier before any singular noun (cualquier día, cualquier persona), but keeps the -a when standing alone or after the noun.",
    frUsage:
      "• On n'emploie jamais un/una devant otro/a (*un otro est fautif : otro café = un autre café).\n• Cualquiera devient cualquier devant tout nom singulier (masculin ou féminin), mais reste cualquiera seul ou après le nom.",
    extraExamples: [
      ["¿Puedo pedir otra taza de té, por favor?", "هل يمكنني طلب فنجان شاي آخر من فضلك؟", "otra sin 'una' delante.", "Can I order another cup of tea, please?", "Puis-je commander une autre tasse de thé, s'il vous plaît ?"],
      ["Cualquier persona puede aprender con constancia.", "أي شخص يمكنه التعلم بالمثابرة.", "cualquier + sustantivo femenino singular.", "Anyone can learn with consistency.", "N'importe qui peut apprendre avec persévérance."],
    ],
  },
  22: {
    arUsage:
      "• عندما تأتي هذه الكلمات أمام الاسم فهي صفات غير محددة تطابق الاسم: mucho/mucha/muchos/muchas، poco/poca/pocos/pocas، demasiado/a/os/as، bastante/bastantes، suficiente/suficientes.\n• عندما تأتي مع الفعل وحده أو قبل صفة/ظرف فهي ظروف غير متغيرة الشكل أبداً: Trabaja mucho، Es bastante alto، Habla demasiado rápido.\n• هناك فرق دلالي مهم بين un poco de + اسم (قليل ولكنه كافٍ) و poco + اسم (قليل غير كافٍ).",
    esUsage:
      "• Ante sustantivo concuerdan: mucho/a/os/as, poco/a/os/as, demasiado/a/os/as; bastante y suficiente solo cambian en plural (-s).\n• Con verbos o adjetivos son adverbios invariables: Come poco, Son bastante listos, Hacen demasiado ruido (aquí 'demasiado' concuerda con ruido).\n• Matiz: 'Tengo un poco de tiempo' (positivo) frente a 'Tengo poco tiempo' (escaso).",
    enUsage:
      "• Before nouns, mucho, poco, and demasiado agree in gender and number; bastante and suficiente only change for plural.\n• When modifying verbs or adjectives, they are invariable adverbs (Corre mucho, Son bastante rápidas).\n• Note: un poco de = a little (enough); poco = little (not enough).",
    frUsage:
      "• Devant un nom, mucho/poco/demasiado s'accordent en genre et nombre ; bastante/suficiente en nombre seulement.\n• Devant un verbe ou un adjectif, ils restent invariables (Son bastante claros).\n• Nuance : un poco de (un peu de) vs poco (peu).",
    extraExamples: [
      ["Hoy hace bastante frío, pero no hay mucha gente en la plaza.", "الجو بارد بما يكفي اليوم، لكن لا يوجد كثير من الناس في الساحة.", "bastante (invariable ante frío) / mucha (concuerda con gente).", "It's quite cold today, but there aren't many people in the square.", "Il fait assez froid aujourd'hui, mais il n'y a pas beaucoup de monde sur la place."],
      ["Tenemos suficientes sillas para todos los invitados.", "لدينا كراسٍ كافية لجميع الضيوف.", "suficientes concuerda en plural.", "We have enough chairs for all the guests.", "Nous avons assez de chaises pour tous les invités."],
    ],
  },
  23: {
    arUsage:
      "• ضمائر الأشخاص غير المحددة: alguien (شخص ما) و nadie (لا أحد)؛ وللأشياء: algo (شيء ما) و nada (لا شيء). هذه الضمائر الأربعة ثابتة الشكل لا تتغير للجمع أو التأنيث.\n• إذا جاء nadie أو nada بعد الفعل وجب النفي بـ no قبل الفعل: No veo a nadie، No quiero nada. وإذا جاءا قبل الفعل لا نضع no: Nadie llamó.\n• مع alguien و nadie كمفعول به عاقل نضع حرف الجر a: ¿Conoces a alguien aquí?",
    esUsage:
      "• Cuatro pronombres invariables (siempre masculinos singulares): alguien / nadie (personas) y algo / nada (cosas).\n• En preguntas afirmativas y dudas se suele usar alguien/algo: ¿Hay alguien en casa? ¿Quieres algo?\n• 'Nadie' y 'nada' detrás del verbo exigen 'no' delante (No escucho nada; No vi a nadie); delante del verbo lo prohíben (Nadie lo sabe).\n• Llevan 'a' personal como objeto directo: No conozco a nadie en esta ciudad.",
    enUsage:
      "• Four invariable pronouns: alguien/nadie (people) and algo/nada (things).\n• Use double negation when nadie/nada follows the verb (No veo a nadie), and omit 'no' when it precedes the verb (Nadie vino).\n• Don't forget personal 'a' before alguien/nadie as direct objects.",
    frUsage:
      "• Quatre pronoms invariables : alguien/nadie (personnes) et algo/nada (choses).\n• Double négation obligatoire si nadie/nada suit le verbe (No tengo nada), jamais si placé avant (Nadie habla).\n• Préposition 'a' devant alguien/nadie COD.",
    extraExamples: [
      ["¿Conoces a alguien que hable portugués?", "هل تعرف أحداً يتكلم البرتغالية؟", "Uso de 'a' personal ante alguien.", "Do you know anyone who speaks Portuguese?", "Connais-tu quelqu'un qui parle portugais ?"],
      ["Nadie respondió al teléfono y no dejé nada dicho.", "لم يرد أحد على الهاتف ولم أترك أي رسالة.", "Nadie antes del verbo (sin no) / no... nada después.", "Nobody answered the phone and I left no message.", "Personne n'a répondu au téléphone et je n'ai rien laissé comme message."],
    ],
  },
  24: {
    arUsage:
      "• مقارنة الكميات مع الأسماء المعدودة وغير المعدودة: más + اسم + que، أو menos + اسم + que.\n• للمساواة مع الأسماء نستخدم tanto/tanta/tantos/tantas + اسم + como بحيث تطابق tanto الاسم في الجنس والعدد (Tengo tanta paciencia como tú، Hay tantos libros como revistas).\n• انتبه: مع الفعل وحده بدون اسم نستخدم tanto como بشكل ثابت: Lee tanto como trabaja.",
    esUsage:
      "• Superioridad e inferioridad con sustantivos: más/menos + nombre + que (Tengo más trabajo que ayer).\n• Igualdad con sustantivos: tanto/tanta/tantos/tantas + nombre + como, concordando obligatoriamente en género y número (No hay tanta gente como el sábado).\n• Con verbos sin sustantivo: tanto como invariable (Viaja tanto como puede).",
    enUsage:
      "• Comparing quantities of nouns: más/menos + noun + que.\n• Equality with nouns requires tanto/tanta/tantos/tantas + noun + como, matching the noun's gender and number (Tengo tantos amigos como tú).\n• With verbs alone, tanto como stays invariable.",
    frUsage:
      "• Quantités avec noms : más/menos + nom + que.\n• Égalité avec un nom : tanto/tanta/tantos/tantas + nom + como (accord en genre et nombre).\n• Avec un verbe seul : tanto como reste invariable.",
    extraExamples: [
      ["En verano hay tantos turistas como residentes.", "في الصيف يوجد عدد من السياح بقدر السكان.", "tantos concuerda con turistas (masculino plural).", "In summer there are as many tourists as residents.", "En été il y a autant de touristes que de résidents."],
      ["Esta biblioteca tiene menos revistas que libros.", "هذه المكتبة فيها مجلات أقل من الكتب.", "menos + nombre + que.", "This library has fewer magazines than books.", "Cette bibliothèque a moins de revues que de livres."],
    ],
  },
  25: {
    arUsage:
      "• من 0 إلى 30 تُكتب الأرقام في كلمة واحدة (dieciséis, veintidós, veintiséis، مع نبرة على 16، 22، 23، 26).\n• من 31 إلى 99 تتكون من العشرات + y + الآحاد (treinta y uno، cuarenta y cinco).\n• العدد uno يصبح un أمام الأسماء المذكرة (un euro، veintiún años) و una أمام الأسماء المؤنثة (una silla، veintiuna páginas).",
    esUsage:
      "• Del 0 al 30 se escriben en una sola palabra (dieciséis, veintidós, veintitrés, veintiséis llevan tilde).\n• Del 31 al 99 van separados con 'y' (treinta y dos, ochenta y nueve).\n• Uno / veintiuno / treinta y uno cambian a un / veintiún / treinta y un ante masculino (un día, veintiún años) y a una / veintiuna / treinta y una ante femenino (treinta y una mesas).",
    enUsage:
      "• Numbers 0–30 are written as one word (accent marks on 16, 22, 23, 26).\n• Numbers 31–99 use three words with 'y' (cuarenta y tres).\n• Uno and compounds ending in -uno shorten to un before masculine nouns (veintiún días) and become una before feminine nouns (veintiuna casas).",
    frUsage:
      "• De 0 à 30 en un seul mot (avec accent sur 16, 22, 23, 26).\n• De 31 à 99 séparés par 'y' (cincuenta y cuatro).\n• Uno devient un devant un nom masculin (veintiún años) et una devant un féminin.",
    extraExamples: [
      ["Mi primo cumplió veintiún años en abril.", "أكمل ابن عمي واحد وعشرين عاماً في أبريل.", "Apócope veintiún delante de masculino plural.", "My cousin turned twenty-one in April.", "Mon cousin a eu vingt et un ans en avril."],
      ["La revista tiene treinta y una páginas ilustradas.", "تحتوي المجلة على إحدى وثلاثين صفحة مصورة.", "treinta y una concuerda con femenino plural (páginas).", "The magazine has thirty-one illustrated pages.", "La revue compte trente et une pages illustrées."],
      ["Salimos a las dieciséis horas desde la puerta veintidós.", "ننطلق في الساعة الرابعة عصراً من البوابة الثانية والعشرين.", "dieciséis y veintidós en una sola palabra con tilde.", "We leave at 16:00 from gate twenty-two.", "Nous partons à seize heures de la porte vingt-deux."],
    ],
  },
  26: {
    arUsage:
      "• كلمة cien تُستخدم للعدد 100 فقط أو قبل mil/millón (cien euros، cien mil)، أما من 101 إلى 199 فنقول ciento (ciento dos، ciento cuarenta).\n• المئات من 200 إلى 900 تطابق الاسم في الجنس (doscientos euros / doscientas pesetas، quinientos / quinientas).\n• كلمة mil لا تُجمع مع الأرقام (dos mil، cinco mil)، بينما مليون تأخذ من مع الاسم المعدود: un millón de habitantes / dos millones de euros.",
    esUsage:
      "• 'Cien' para el 100 exacto y ante mil/millones (cien personas, cien mil); 'ciento' del 101 al 199 (ciento quince).\n• De 200 a 900 concuerdan en género con el sustantivo: doscientos años / doscientas páginas, quinientos / quinientas, setecientos, novecientos.\n• 'Mil' es invariable tras número (cuatro mil); 'millón / millones' exige 'de' ante sustantivo (dos millones de visitantes).",
    enUsage:
      "• Use 'cien' for exactly 100 or before mil/millón; use 'ciento' for 101–199 (ciento veinte).\n• Hundreds (200–900) agree in gender with the noun (trescientas páginas).\n• 'Mil' never adds -s in numbers (tres mil); 'millón/millones' requires 'de' before a noun.",
    frUsage:
      "• 'Cien' pour 100 exact ou devant mil/millón ; 'ciento' de 101 à 199.\n• Les centaines 200–900 s'accordent en genre (doscientas casas).\n• 'Mil' est invariable ; 'millón/millones' prend 'de' devant un nom.",
    extraExamples: [
      ["La novela tiene quinientas veinte páginas.", "الرواية تحتوي على خمسمئة وعشرين صفحة.", "quinientas concuerda con el femenino páginas.", "The novel has five hundred twenty pages.", "Le roman compte cinq cent vingt pages."],
      ["Más de cuatro millones de personas visitaron el museo.", "زار أكثر من أربعة ملايين شخص المتحف.", "millones + de + sustantivo.", "More than four million people visited the museum.", "Plus de quatre millions de personnes ont visité le musée."],
    ],
  },
  27: {
    arUsage:
      "• الأعداد الترتيبية (primero إلى décimo) تتغيّر حسب الجنس والعدد (la primera calle، los primeros días).\n• العددان primero و tercero يُرخّمان إلى primer و tercer أمام الاسم المذكر المفرد فقط: el primer piso، el tercer capítulo (لكن la primera vez، los primeros).\n• في الحياة اليومية بعد العاشر (11 فما فوق) يُفضّل في المحادثة استخدام العدد الأصلي بعد الاسم (el siglo veintiuno، la lección doce).",
    esUsage:
      "• Los ordinales concuerdan siempre en género y número (segunda planta, últimos capítulos).\n• 'Primero' y 'tercero' se apocopan en 'primer' y 'tercer' ante sustantivo masculino singular (el primer premio, el tercer día), pero nunca ante femenino (la primera clase).\n• A partir del 11.º en adelante, en la lengua oral suelen sustituirse por cardinales pospuestos (el piso catorce, el siglo XXI).",
    enUsage:
      "• Ordinal numbers agree in gender and number with the noun.\n• Primero and tercero shorten to primer and tercer before masculine singular nouns (el primer día, el tercer piso), never before feminine nouns (la tercera puerta).\n• Above 10th, cardinal numbers are often used after the noun in everyday speech.",
    frUsage:
      "• Les ordinaux s'accordent en genre et en nombre.\n• Primero et tercero deviennent primer et tercer devant un masculin singulier (el primer piso), jamais au féminin (la primera calle).\n• Au-delà de 10e, on emploie souvent les cardinaux à l'oral.",
    extraExamples: [
      ["El tercer ejercicio de esta página es muy fácil.", "التمرين الثالث في هذه الصفحة سهل جداً.", "Apócope tercer ante masculino singular (ejercicio).", "The third exercise on this page is very easy.", "Le troisième exercice de cette page est très facile."],
      ["Es la primera vez que visito Sevilla en primavera.", "إنها المرة الأولى التي أزور فيها إشبيلية في الربيع.", "Sin apócope ante femenino: primera vez.", "It's the first time I visit Seville in spring.", "C'est la première fois que je visite Séville au printemps."],
      ["Subimos al quinto piso por las escaleras.", "صعدنا إلى الطابق الخامس عبر الدرج.", "Ordinal masculino singular quinto.", "We went up to the fifth floor by the stairs.", "Nous sommes montés au cinquième étage par les escaliers."],
    ],
  },
  28: {
    arUsage:
      "• الضمير que هو الأكثر استعمالاً ويربط العاقل وغير العاقل دون تغيير في الشكل (el libro que leo، la chica que habla).\n• بعد حروف الجر: نستخدم el que / la que / los que / las que لغير العاقل والعاقل معاً (la mesa en la que comemos)، بينما يُستخدم quien/quienes حصراً للعاقل بعد حرف الجر (la amiga con quien viajo) أو بدون سابقة محددة.\n• إذا سبقت فواصل توضيحية (جملة اعتراضية) يجوز استخدام el cual / la cual أو quien للعاقل.",
    esUsage:
      "• 'Que' sirve para personas y cosas cuando no va precedido de preposición (El tren que llega ahora).\n• Tras preposición (en, con, de, a, por...): se emplea artículo + que (el que, la que, los que, las que) para cosas y personas (la ciudad en la que nací); con personas también se usa 'quien/quienes' (el colega a quien escribí).\n• 'El que / la que' sin antecedente equivale a 'el que / la persona que'.",
    enUsage:
      "• 'Que' is the universal relative pronoun for people and things when there is no preposition.\n• After prepositions, use el que / la que / los que / las que for things and people, or quien/quienes specifically for people (el amigo con quien salí).\n• El/la/los/las que without a noun means 'the one(s) who/that'.",
    frUsage:
      "• 'Que' s'emploie pour personnes et choses sans préposition.\n• Après une préposition, on utilise el/la/los/las que pour choses et personnes, ou quien/quienes pour des personnes.\n• El/la que sans antécédent signifie « celui/celle qui ».",
    extraExamples: [
      ["La oficina en la que trabajo está cerca del puerto.", "المكتب الذي أعمل فيه قريب من الميناء.", "Preposición en + la que (referido a oficina).", "The office in which I work is near the port.", "Le bureau dans lequel je travaille est près du port."],
      ["Los compañeros con quienes viajé son muy puntuales.", "الزملاء الذين سافرت معهم دقيقون جداً في المواعيد.", "Preposición con + quienes para personas en plural.", "The colleagues with whom I traveled are very punctual.", "Les collègues avec qui j'ai voyagé sont très ponctuels."],
    ],
  },
  29: {
    arUsage:
      "• الظرف النسبي donde يدل على المكان (= en el que)، و cuando يدل على الزمن (= en el que)، و como يدل على الطريقة (= la manera en que).\n• المحدد النسبي cuyo / cuya / cuyos / cuyas يعبّر عن الملكية («الذي له...») ويطابق دائماً الاسم الذي يأتي بعده وليس المالك الذي قبله: el escritor cuya novela leí (الكاتب الذي قرأت روايته؛ الرواية مؤنثة فاستعملنا cuya).\n• الصيغة lo que تعود على جملة كاملة أو فكرة عامة (No entiendo lo que dices).",
    esUsage:
      "• Relativos adverbiales:\n  - donde = lugar (El barrio donde crecí).\n  - cuando = tiempo (El día cuando nos conocimos).\n  - como = modo (Me gusta la forma como explicas).\n• 'Cuyo/a/os/as' expresa posesión y concuerda con el sustantivo siguiente (no con el poseedor): la autora cuyas obras admiro.\n• 'Lo que / lo cual' remite a toda una oración o idea anterior.",
    enUsage:
      "• Relative adverbs: donde (where), cuando (when), como (how).\n• 'Cuyo/a/os/as' ('whose') agrees in gender and number with the noun that follows it, NOT the owner: el país cuya capital visité.\n• 'Lo que' refers to an abstract idea or whole clause.",
    frUsage:
      "• Adverbes relatifs : donde (où), cuando (quand), como (comme).\n• 'Cuyo/a/os/as' (« dont le/la ») s'accorde avec le nom qui le suit, pas avec le possesseur.\n• 'Lo que' renvoie à une phrase entière ou une idée.",
    extraExamples: [
      ["Visité un pueblo cuyas calles están llenas de flores.", "زرت قريةً شوارعُها مليئة بالزهور.", "cuyas concuerda en femenino plural con 'calles' (no con pueblo).", "I visited a village whose streets are full of flowers.", "J'ai visité un village dont les rues sont pleines de fleurs."],
      ["Llegó tarde, lo cual sorprendió a todo el equipo.", "وصل متأخراً، وهو الأمر الذي فاجأ الفريق كله.", "lo cual resume toda la idea anterior.", "He arrived late, which surprised the whole team.", "Il est arrivé en retard, ce qui a surpris toute l'équipe."],
    ],
  },
  30: {
    arUsage:
      "• جميع أدوات الاستفهام في الإسبانية تأخذ نبرة مكتوبة (tilde) سواء في السؤال المباشر أو غير المباشر (¿Quién llama? / Dime quién llama).\n• الأداة quién تطابق العدد فقط (¿Quién es? / ¿Quiénes son?) وتُسبق بحرف الجر المناسب عند الحاجة (¿Con quién vives?، ¿De quién es esto؟).\n• الأداة qué ثابتة ولا تتغير وتُستخدم للسؤال عن الأشياء والتعاريف (¿Qué es eso?، ¿Qué haces?).",
    esUsage:
      "• Todos los interrogativos llevan tilde (qué, quién, quiénes), tanto en preguntas directas (con ¿ ?) como en indirectas (No sé qué quieres).\n• Si la pregunta exige preposición, esta va siempre delante del interrogativo (¿A quién buscas?, ¿En qué trabajas?, ¿De qué hablas?).\n• 'Quién/quiénes' pregunta por personas; 'qué' es invariable y pregunta por cosas, acciones o definiciones.",
    enUsage:
      "• All question words take a written accent (qué, quién, quiénes), in both direct and indirect questions.\n• Prepositions always go before the question word (¿Con quién hablas? = Who are you talking with?).\n• Quién/quiénes is for people; qué is invariable.",
    frUsage:
      "• Tous les interrogatifs portent un accent écrit (qué, quién, quiénes), même dans les questions indirectes.\n• La préposition se place toujours devant le mot interrogatif (¿Para quién es?).\n• Quién/quiénes pour les personnes ; qué est invariable.",
    extraExamples: [
      ["¿Con quién vas al concierto este sábado?", "مع من ستذهب إلى الحفل هذا السبت؟", "La preposición 'con' precede siempre a quién.", "Who are you going to the concert with this Saturday?", "Avec qui vas-tu au concert ce samedi ?"],
      ["No sé quiénes vendrán a la reunión de mañana.", "لا أعرف من سيحضرون إلى اجتماع الغد.", "Pregunta indirecta con quiénes en plural y tilde.", "I don't know who will come to tomorrow's meeting.", "Je ne sais pas qui viendra à la réunion de demain."],
    ],
  },
};
