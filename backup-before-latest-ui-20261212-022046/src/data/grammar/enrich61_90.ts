import type { UnitEnrichment } from "./builder";

export const ENRICH_61_90: Record<number, UnitEnrichment> = {
  61: {
    arUsage:
      "• نستخدم ya (بالفعل) في الجمل المثبتة والأسئلة للدلالة على إتمام الفعل قبل المتوقع (Ya he visto esa película)، بينما نستخدم todavía no / aún no للدلالة على عدم وقوعه حتى الآن مع توقع حدوثه.\n• للتحدث عن التجارب الحياتية العامة نستخدم alguna vez في السؤال (¿Has probado alguna vez el gazpacho?) و nunca في الإجابة المنفية.\n• لاحظ أن الضمائر المتصلة (me, te, lo, la, nos...) تأتي دائماً قبل الفعل المساعد haber ولا تفصل بين haber واسم المفعول (Lo he comprado، وليس he lo comprado).",
    esUsage:
      "• Con 'ya' indicamos que la acción ya se ha realizado (Ya he terminado); con 'todavía no / aún no', que sigue pendiente hasta este momento.\n• En preguntas sobre experiencias vitales se usa 'alguna vez', y para negarlas 'nunca' o 'jamás' (Nunca he estado en Perú).\n• Los pronombres átonos (lo, la, me, te, se...) van siempre delante de haber, nunca en medio: '¿Lo has visto?' (incorrecto: *¿has lo visto?).",
    enUsage:
      "• Use 'ya' (already) when an action is completed and 'todavía no / aún no' (not yet) when it is still pending.\n• Use 'alguna vez' in questions about life experience and 'nunca' to say never.\n• Object and reflexive pronouns always go before 'haber', never between 'haber' and the participle (Se lo he dicho).",
    frUsage:
      "• On emploie 'ya' (déjà) pour une action accomplie et 'todavía no / aún no' (pas encore) pour une action attendue.\n• 'Alguna vez' interroge sur l'expérience vécue ; 'nunca' exprime la négation.\n• Les pronoms compléments se placent toujours devant 'haber' (Lo he visto).",
    extraExamples: [
      ["¿Has probado alguna vez la paella valenciana?", "هل جرّبت الباييا الفالنسية من قبل؟", "Experiencia vital con alguna vez.", "Have you ever tried Valencian paella?", "As-tu déjà goûté la paella valencienne ?"],
      ["Ya hemos reservado los billetes, pero todavía no hemos hecho las maletas.", "لقد حجزنا التذاكر بالفعل، لكننا لم نحضّر الحقائب بعد.", "Contraste entre ya y todavía no.", "We have already booked the tickets, but we haven't packed yet.", "Nous avons déjà réservé les billets, mais nous n'avons pas encore fait les valises."],
      ["Esta semana he hablado dos veces con mi profesora.", "هذا الأسبوع تحدثت مرتين مع معلمتي.", "Marcador temporal abierto (esta semana).", "This week I have spoken twice with my teacher.", "Cette semaine j'ai parlé deux fois avec ma professeure."],
    ],
  },
  62: {
    arUsage:
      "• المؤشرات الحاسمة للزمن: hoy, esta mañana, esta semana, este año, últimamente تستدعي Pretérito perfecto لأن الفترة الزمنية لم تغلق بعد؛ أما ayer, anoche, el lunes pasado, hace dos días, en 2018 فتستدعي Pretérito indefinido.\n• إذا سألت عن تجربة عامة (¿Has ido a Sevilla?) تستعمل Perfecto، لكن بمجرد أن تحدد متى وقعت أو تروي تفاصيلها تنتقل إلى Indefinido (Sí, fui en 2021 y me encantó).\n• في أمريكا اللاتينية وجزر الكناري يميل المتحدثون لاستعمال Indefinido حتى مع الأحداث القريبة اليومية، وكلاهما مقبول مع فهم التمييز المعياري.",
    esUsage:
      "• Marcadores abiertos (hoy, esta tarde, este mes, en mi vida) piden pretérito perfecto; marcadores cerrados (ayer, la semana pasada, hace un mes, en 2020) exigen indefinido.\n• Al preguntar por una experiencia se abre con perfecto (¿Has estado en Lisboa?), pero al detallar cuándo y cómo ocurrió se cambia a indefinido (Sí, estuve el verano pasado).\n• En buena parte de Hispanoamérica y Canarias predomina el indefinido incluso para acciones recientes del mismo día.",
    enUsage:
      "• Open timeframes (hoy, este mes) pair with pretérito perfecto; closed past markers (ayer, hace dos días, en 2020) require indefinido.\n• Start experience questions in perfecto (¿Has visitado Roma?) and switch to indefinido when giving specific details (Sí, fui en mayo).\n• In much of Latin America, indefinido is frequently used even for actions earlier the same day.",
    frUsage:
      "• Les repères ouverts (hoy, este mes) demandent le passé composé ; les repères clos (ayer, en 2020) exigent le passé simple.\n• On introduit une expérience avec perfecto puis on passe à l'indefinido pour la situer dans le temps.\n• En Amérique hispanique, l'indefinido est très courant même pour les faits du jour.",
    extraExamples: [
      ["Esta mañana he desayunado café, pero ayer desayuné té.", "هذا الصباح تناولت قهوة، لكن أمس تناولت شاياً.", "Esta mañana (abierto) vs. ayer (cerrado).", "This morning I had coffee for breakfast, whereas yesterday I had tea.", "Ce matin j'ai pris du café, mais hier j'ai pris du thé."],
      ["¿Has leído el correo? —Sí, lo leí hace una hora.", "هل قرأت البريد؟ —نعم، قرأته قبل ساعة.", "Pregunta general en perfecto; precisión temporal en indefinido.", "Have you read the email? —Yes, I read it an hour ago.", "As-tu lu l'e-mail ? —Oui, je l'ai lu il y a une heure."],
      ["Este año hemos viajado mucho y el año pasado nos quedamos en casa.", "هذا العام سافرنا كثيراً والعام الماضي بقينا في البيت.", "Este año vs. el año pasado.", "This year we have traveled a lot and last year we stayed home.", "Cette année nous avons beaucoup voyagé et l'an dernier nous sommes restés chez nous."],
    ],
  },
  63: {
    arUsage:
      "• أفعال مجموعة -ar تأخذ دائماً نبرة مكتوبة على حرف a في صيغة المتكلم الجمع (nosotros: trabajábamos, hablábamos)، بينما أفعال -er و -ir تأخذ نبرة في جميع الضمائر على حرف í (comía, comías, comía, comíamos, comíais, comían).\n• الشواذ الثلاثة فقط في اللغة الإسبانية كاملةً في هذا الزمن: ser (era, eras, era, éramos, erais, eran)، و ir (iba, ibas, iba, íbamos, ibais, iban)، و ver (veía, veías, veía, veíamos, veíais, veían).\n• يُستخدم هذا الزمن لوصف العادات المتكررة قديماً (Antes, de niño, cada verano) وللوصف غير المحدود ببداية أو نهاية في الماضي.",
    esUsage:
      "• En -ar solo lleva tilde 'nosotros' (cantábamos); en -er/-ir todas las personas llevan tilde en la í (comía, vivíamos).\n• Únicos tres verbos irregulares: ser (era, éramos), ir (iba, íbamos) y ver (veía, veíamos). Atención: no hay cambios vocálicos en la raíz (tenía, quería, dormía).\n• Expresa hábitos repetidos en el pasado, descripciones de personas, lugares, edades y circunstancias sin límites temporales cerrados.",
    enUsage:
      "• Only 'nosotros' takes a written accent in -ar verbs (trabajábamos), while all forms of -er/-ir take an accent on í (comía, vivíamos).\n• Only three verbs are irregular: ser (era), ir (iba), and ver (veía); stem-changing verbs are completely regular here (quería, dormía).\n• Expresses past habits, ongoing states, age, and descriptions without a defined endpoint.",
    frUsage:
      "• Pour -ar, seul 'nosotros' porte l'accent (hablábamos) ; pour -er/-ir, toutes les personnes portent l'accent sur í (comía).\n• Seuls trois verbes sont irréguliers : ser (era), ir (iba) et ver (veía).\n• Sert aux habitudes passées et aux descriptions de personnes, de lieux ou d'états.",
    extraExamples: [
      ["Antes los niños jugaban en la calle hasta el anochecer.", "في الماضي كان الأطفال يلعبون في الشارع حتى حلول الظلام.", "Hábito repetido en el pasado.", "Children used to play in the street until dusk.", "Autrefois les enfants jouaient dans la rue jusqu'à la tombée du jour."],
      ["Mi abuela tenía el pelo blanco y siempre llevaba un reloj antiguo.", "كان لدى جدتي شعر أبيض وكانت ترتدي دائماً ساعة قديمة.", "Descripción física y costumbre pasada.", "My grandmother had white hair and always wore an antique watch.", "Ma grand-mère avait les cheveux blancs et portait toujours une montre ancienne."],
      ["Nosotros estudiábamos en la biblioteca porque había mucho silencio.", "كنا ندرس في المكتبة لأن الهدوء كان تاماً allí.", "había = forma impersonal de haber en imperfecto.", "We used to study in the library because it was very quiet.", "Nous étudiions à la bibliothèque parce qu'il y avait beaucoup de silence."],
    ],
  },
  64: {
    arUsage:
      "• تخيّل مشهداً سينمائياً: Imperfecto هو الديكور والإضاءة والجو العام والساعة والعمر والمشاعر المستمرة (Era de noche, hacía viento, tenía miedo)، بينما Indefinido هو الأحداث التي تحرك القصة للأمام وتُذكر كوقائع منجزة (De repente sonó el teléfono y abrí la puerta).\n• مع الأفعال الدالة على المعرفة أو الرغبة أو القدرة يتغير المعنى الدقيق: sabía (كان يعرف سابقاً) مقابل supe (اكتشف/عرف لحظتها)؛ و conocía (كان يعرفه من قبل) مقابل conocí (تعرّف عليه أول مرة).\n• إذا قُدّرت المدة بزمن مغلق (Viví cinco años en Cádiz)، نستخدم Indefinido حتى لو استمر الفعل طويلاً.",
    esUsage:
      "• Metáfora narrativa: el imperfecto pinta el decorado (hora, edad, tiempo atmosférico, estado físico o anímico), mientras el indefinido narra los hechos concretos que avanzan la trama.\n• Cuando se indica la duración cerrada de un periodo (Estuve dos horas esperando; Viví allí diez años), se usa indefinido aunque la acción durase mucho.\n• Algunos verbos cambian de matiz: conocía (ya lo trataba) / conocí (primer encuentro); sabía (tenía el dato) / supe (me enteré en ese instante).",
    enUsage:
      "• Think of storytelling: imperfecto paints the backdrop (weather, age, feelings, ongoing habits), while indefinido delivers the main plot events.\n• Even long actions take indefinido when bounded by a closed duration (Viví tres años en Valencia).\n• Watch meaning shifts: sabía (knew) vs. supe (found out); conocía (was acquainted with) vs. conocí (met for the first time).",
    frUsage:
      "• L'imparfait plante le décor (météo, âge, état, habitude) et le passé simple relate les événements qui font avancer le récit.\n• Une durée délimitée et close exige le passé simple (Trabajé cuatro años en Madrid).\n• Nuance de sens : sabía (savait) / supe (apprit) ; conocía (connaissait) / conocí (fit connaissance).",
    extraExamples: [
      ["Conocí a Marta en 2019; en aquel momento ella estudiaba arquitectura.", "تعرفت على مارتا عام 2019؛ في ذلك الوقت كانت تدرس العمارة.", "Primer encuentro (indefinido) + situación de fondo (imperfecto).", "I met Marta in 2019; at that time she was studying architecture.", "J'ai rencontré Marta en 2019 ; à cette époque elle étudiait l'architecture."],
      ["Vivimos cinco años en Córdoba y nos encantó la ciudad.", "عشنا خمس سنوات في قرطبة وأحببنا المدينة كثيراً.", "Duración cerrada -> indefinido.", "We lived in Córdoba for five years and loved the city.", "Nous avons vécu cinq ans à Cordoue et nous avons adoré la ville."],
      ["Eran las diez de la noche cuando empezó a nevar.", "كانت الساعة العاشرة ليلاً عندما بدأ الثلج يتساقط.", "La hora en pasado va en imperfecto (eran las...).", "It was ten at night when it started to snow.", "Il était dix heures du soir quand il a commencé à neiger."],
    ],
  },
  65: {
    arUsage:
      "• تتكوّن الصيغة من estaba, estabas, estaba, estábamos, estabais, estaban + الجرونديو (-ando / -iendo)، ولا تستخدم للصفات أو الحالات الثابتة مثل ser أو saber، بل للأفعال الحركية أو الجارية في لحظة معينة.\n• عندما تتقاطع لحظتان بالماضي: بينما كنتُ مستغرقاً في الفعل (estaba + gerundio) قاطعه حدث سريع مفاجئ (indefinido)؛ أما إذا استمر فعلان متوازيان معاً (mientras yo estudiaba, él cocinaba) فيبقى كلاهما في الاستمرار.\n• إذا حددنا المدة الكاملة للفعل (Estuve trabajando toda la tarde) نستخدم estuve + gerundio بصيغة Indefinido للتأكيد على أن النشاط المستمر قد انتهى تماماً.",
    esUsage:
      "• 'Estaba + gerundio' enfoca el instante exacto en que la acción estaba en pleno desarrollo, normalmente interrumpida por un verbo en indefinido.\n• Si dos acciones largas transcurren a la vez sin interrumpirse, ambas van en imperfecto o en 'estaba + gerundio' (Mientras yo leía, mi hermana estaba dibujando).\n• Si se delimita la duración total cerrada del proceso, se emplea 'estuve + gerundio' (Estuve estudiando de cinco a ocho).",
    enUsage:
      "• 'Estaba + gerund' zooms in on an action in progress at a past moment, often interrupted by an indefinido event.\n• For two parallel ongoing actions with no interruption, use imperfect or estaba + gerund for both.\n• To emphasize an ongoing activity over a completed block of time, use 'estuve + gerundio' (Estuve trabajando todo el día).",
    frUsage:
      "• 'Estaba + gérondif' met l'action en cours de déroulement au premier plan, souvent interrompue par un passé simple.\n• Deux actions parallèles durables gardent toutes deux l'imparfait ou la périphrase progressive.\n• Avec une durée bornée et close, on emploie 'estuve + gérondif' (Estuve leyendo dos horas).",
    extraExamples: [
      ["Estábamos cenando en la terraza cuando empezó una tormenta.", "كنا نتناول العشاء على الشرفة عندما بدأت عاصفة.", "Acción en curso interrumpida.", "We were having dinner on the terrace when a storm started.", "Nous dînions sur la terrasse quand un orage a éclaté."],
      ["¿Qué estabas haciendo ayer a las cuatro cuando te llamé?", "ماذا كنت تفعل أمس في الرابعة عندما اتصلت بك؟", "Momento exacto en desarrollo.", "What were you doing yesterday at four when I called you?", "Que faisais-tu hier à quatre heures quand je t'ai appelé ?"],
      ["Ayer estuve estudiando tres horas seguidas para el examen.", "أمس ظللت أدرس ثلاث ساعات متواصلة للامتحان.", "estuve + gerundio para duración cerrada.", "Yesterday I spent three straight hours studying for the exam.", "Hier j'ai étudié trois heures d'affilée pour l'examen."],
    ],
  },
  66: {
    arUsage:
      "• يُسمى 'ماضي الماضي' لأنه يعبّر دائماً عن فعل اكتمل قبل نقطة زمنية أو فعل آخر في الماضي (Cuando llegué al aeropuerto, el vuelo ya había despegado).\n• يتطابق اسم المفعول مع غير القياسيات تماماً مثل Pretérito perfecto (había abierto, había escrito, había dicho, había hecho, había puesto, había roto, había vuelto, había visto).\n• يُستخدم أيضاً للتعبير عن تجربة تُجرب للمرة الأولى قبل وقت محدد في الماضي (Nunca había visto nieve antes de aquel viaje).",
    esUsage:
      "• Expresa anterioridad respecto a otro momento pasado, tanto explícito (Cuando llegué, ya habían cerrado) como sobreentendido.\n• Emplea los mismos participios irregulares que el pretérito perfecto: abierto, cubierto, dicho, escrito, hecho, muerto, puesto, roto, visto, vuelto.\n• Muy frecuente con 'ya', 'todavía no', 'antes' y 'nunca' para hablar de primeras experiencias en el pasado.",
    enUsage:
      "• Called the 'past before the past', pluperfect always precedes another past event or reference point.\n• Uses the exact same irregular participles as pretérito perfecto (abierto, dicho, escrito, hecho, puesto, roto, visto, vuelto).\n• Commonly paired with 'ya', 'todavía no', and 'nunca' for first-time experiences up to a past moment.",
    frUsage:
      "• Exprime l'antériorité par rapport à un autre fait passé (Quand je suis arrivé, il était déjà parti).\n• Utilise les mêmes participes irréguliers que le passé composé (hecho, dicho, visto, vuelto...).\n• Très fréquent avec 'ya', 'todavía no' et 'nunca'.",
    extraExamples: [
      ["Antes de mudarse a Madrid, Sofía nunca había vivido en una ciudad tan grande.", "قبل انتقالها إلى مدريد، لم تكن صوفيا قد عاشت أبداً في مدينة بهذا الحجم.", "Experiencia previa hasta un punto del pasado.", "Before moving to Madrid, Sofía had never lived in such a big city.", "Avant de s'installer à Madrid, Sofía n'avait jamais vécu dans une si grande ville."],
      ["Me devolvió el libro ayer porque ya lo había leído entero.", "أعاد لي الكتاب أمس لأنه كان قد قرأه كاملاً بالفعل.", "había leído es anterior a devolvió.", "He returned the book to me yesterday because he had already read all of it.", "Il m'a rendu le livre hier parce qu'il l'avait déjà lu en entier."],
      ["Al abrir la puerta notamos que alguien había dejado un paquete.", "عند فتح الباب لاحظنا أن شخصاً ما كان قد ترك طرداً.", "Acción previa descubierta después.", "Upon opening the door we noticed someone had left a package.", "En ouvrant la porte nous avons remarqué que quelqu'un avait laissé un colis."],
    ],
  },
  67: {
    arUsage:
      "• انتبه لقاعدة الهمزات/النبرات في المستقبل البسيط: جميع الضمائر تأخذ نبرة مكتوبة على النهاية باستثناء صيغة nosotros التي تنتهي بـ -emos بدون نبرة (trabajaré, trabajarás, trabajará, trabajaremos, trabajaréis, trabajarán).\n• لا تحذف علامة النهاية من المصدر أبداً في الأفعال القياسية: نُبقي r كاملة ثم نضيف النهاية (comer + é = comeré، vivir + án = vivirán).\n• إلى جانب التنبؤ والوعد في المستقبل، تُستخدم هذه الصيغة أيضاً للتعبير عن التخمين في الحاضر (¿Dónde estará Ana? = أين تُراها آنا الآن؟).",
    esUsage:
      "• Todas las personas del futuro simple llevan tilde en la terminación excepto 'nosotros' (-emos): -é, -ás, -á, -emos, -éis, -án.\n• No se quita la terminación del infinitivo: sobre trabajar, comer o vivir completos se añaden las desinencias.\n• Además de predicciones, planes lejanos y promesas, expresa probabilidad o suposición en el presente (Estará enfermo = probablemente está enfermo).",
    enUsage:
      "• Every future ending carries a written accent except 'nosotros' (-emos): -é, -ás, -á, -emos, -éis, -án.\n• Attach the endings to the entire intact infinitive without dropping -ar, -er, or -ir.\n• Beyond predictions and promises, the future tense also expresses present probability or wondering (¿Qué hora será? = I wonder what time it is).",
    frUsage:
      "• Toutes les terminaisons portent un accent écrit sauf 'nosotros' (-emos) : -é, -ás, -á, -emos, -éis, -án.\n• On garde l'infinitif complet pour les verbes réguliers.\n• Exprime aussi l'hypothèse dans le présent (Estará en casa = il doit être chez lui).",
    extraExamples: [
      ["El lunes empezaré el nuevo curso y aprenderemos mucho vocabulario.", "يوم الإثنين سأبدأ الدورة الجديدة وسنتعلم مفردات كثيرة.", "-é lleva tilde; -emos no.", "On Monday I will start the new course and we will learn lots of vocabulary.", "Lundi je commencerai le nouveau cours et nous apprendrons beaucoup de vocabulaire."],
      ["¿Qué hora será? Ya habrá empezado la película.", "كم تُرى الساعة الآن؟ لعل الفيلم قد بدأ بالفعل.", "Futuro de probabilidad en el presente.", "What time could it be? The movie has probably started.", "Quelle heure peut-il être ? Le film a sûrement commencé."],
      ["Este verano visitaremos el norte y recorreremos la costa en tren.", "هذا الصيف سنزور الشمال وسنجوب الساحل بالقطار.", "Plan futuro con nosotros (-emos).", "This summer we will visit the north and tour the coast by train.", "Cet été nous visiterons le nord et parcourrons la côte en train."],
    ],
  },
  68: {
    arUsage:
      "• الأفعال الاثنا عشر غير القياسية تنقسم إلى ثلاث مجموعات يسهل حفظها: (1) حذف حرف العلة e: caber→cabr-, haber→habr-, poder→podr-, querer→querr-, saber→sabr-؛ (2) استبدال e/i بـ d: poner→pondr-, salir→saldr-, tener→tendr-, valer→valdr-, venir→vendr-؛ (3) اختصار الجذر: decir→dir-, hacer→har-.\n• الأفعال المركبة من هذه الجذور تتبع نفس الشذوذ تماماً (mantener→mantendré، proponer→propondré، deshacer→desharé، suponer→supondrás).\n• فعل hay غير الشخصي يتحول في المستقبل إلى habrá (سيوجد / سيكون هناك) بصيغة المفرد دائماً.",
    esUsage:
      "• Tres grupos de irregularidad en la raíz: pérdida de vocal (cabr-, habr-, podr-, querr-, sabr-), epéntesis de -d- (pondr-, saldr-, tendr-, valdr-, vendr-) y raíces acortadas (dir-, har-).\n• Sus verbos derivados mantienen la misma irregularidad: detener → detendré, suponer → supondrás, rehacer → reharemos.\n• La forma impersonal 'hay' pasa a 'habrá' (tanto para singular como para plural: Habrá muchos cambios).",
    enUsage:
      "• The 12 irregular stems fall into 3 patterns: dropped vowel (habr-, podr-, sabr-, querr-, cabr-), -d- insertion (pondr-, tendr-, saldr-, vendr-, valdr-), and shortened stems (har-, dir-).\n• Compound verbs follow the base verb: mantener → mantendré, suponer → supondrás, deshacer → desharé.\n• Impersonal 'hay' becomes 'habrá' (there will be) for both singular and plural.",
    frUsage:
      "• Trois groupes d'irréguliers : chute de voyelle (habr-, podr-, sabr-, querr-), insertion d'un -d- (pondr-, tendr-, vendr-, saldr-) et formes courtes (har-, dir-).\n• Les dérivés suivent le verbe racine (mantener → mantendré, proponer → propondré).\n• L'impersonnel 'hay' devient 'habrá' (il y aura).",
    extraExamples: [
      ["Mañana habrá un concierto en la plaza y vendrán muchos músicos.", "غداً ستكون هناك حفلة موسيقية في الساحة وسيأتي الكثير من الموسيقيين.", "habrá (impersonal) y vendrán (venir).", "Tomorrow there will be a concert in the square and many musicians will come.", "Demain il y aura un concert sur la place et beaucoup de musiciens viendront."],
      ["Te prometo que diré la verdad y pondré todo mi esfuerzo.", "أعدك أنني سأقول الحقيقة وسأبذل قصارى جهدي.", "dir- (decir) y pondr- (poner).", "I promise I will tell the truth and put in all my effort.", "Je te promets que je dirai la vérité et mettrai tous mes efforts."],
      ["Con el nuevo horario tendréis más tiempo y podréis descansar.", "مع الجدول الجديد سيكون لديكم وقت أكثر وستتمكنون من الراحة.", "tendr- (tener) y podr- (poder).", "With the new schedule you will have more time and will be able to rest.", "Avec le nouvel emploi du temps vous aurez plus de temps et pourrez vous reposer."],
    ],
  },
  69: {
    arUsage:
      "• تصريف فعل ir كاملاً قبل a + المصدر: voy a, vas a, va a, vamos a, vais a, van a. لا ننسى حرف الجر 'a' أبداً بين الفعلين (Voy a estudiar وليس *Voy estudiar).\n• مع الأفعال الضميرية يمكن وضع الضمير قبل voy أو لصقه بنهاية المصدر (Me voy a duchar / Voy a ducharse ← خطأ في التطابق، الصحيح: Voy a ducharme).\n• عند وضع خطة بالماضي لم تتحقق أو كانت مرتقبة نستخدم نفس الصيغة في Imperfecto: iba a + infinitivo (Iba a llamarte, pero me quedé sin batería).",
    esUsage:
      "• Nunca se omite la preposición 'a' entre el presente de 'ir' y el infinitivo: Voy a salir, Vamos a cenar.\n• Si el infinitivo es pronominal o lleva pronombres de complemento, estos pueden ir delante de 'ir' o pegados al infinitivo: 'Me voy a levantar pronto' = 'Voy a levantarme pronto'.\n• En pasado se usa 'iba a + infinitivo' para expresar una intención pasada o algo que estuvo a punto de suceder (Iba a salir cuando empezó a llover).",
    enUsage:
      "• Always include the preposition 'a' between conjugated 'ir' and the infinitive (Vamos a empezar).\n• Reflexive or object pronouns can go either before 'ir' or attached to the infinitive (Te voy a llamar / Voy a llamarte).\n• Use 'iba a + infinitive' in the past to express 'was going to' (Iba a salir, pero llovió).",
    frUsage:
      "• On n'omet jamais la préposition 'a' entre 'ir' et l'infinitif (Vamos a trabajar).\n• Les pronoms compléments ou réfléchis se placent avant 'ir' ou soudés à l'infinitif (Me voy a acostar / Voy a acostarme).\n• Au passé, 'iba a + infinitif' signifie « j'allais faire quelque chose ».",
    extraExamples: [
      ["¿Qué vais a hacer este puente? —Vamos a viajar a Granada.", "ماذا ستفعلون في هذه العطلة الطويلة؟ —سنسافر إلى غرناطة.", "Planes cercanos en diálogo.", "What are you going to do this long weekend? —We are going to travel to Granada.", "Qu'allez-vous faire pendant ce pont ? —Nous allons voyager à Grenade."],
      ["Voy a ducharme ahora porque dentro de media hora salimos.", "سأستحم الآن لأننا سنخرج خلال نصف ساعة.", "Pronombre enclítico en el infinitivo (o: Me voy a duchar).", "I am going to take a shower now because we leave in half an hour.", "Je vais prendre une douche maintenant parce que nous partons dans une demi-heure."],
      ["Iba a llamarte ayer por la tarde, pero se me olvidó el móvil.", "كنت سأتصل بك مساء أمس، لكني نسيت الهاتف.", "Intención pasada con iba a + infinitivo.", "I was going to call you yesterday afternoon, but I forgot my phone.", "J'allais t'appeler hier après-midi, mais j'ai oublié mon portable."],
    ],
  },
  70: {
    arUsage:
      "• نستخدم المضارع الإخباري للحديث عن المستقبل حين يكون الحدث مبرمجاً في جدول رسمي أو مواعيد مؤكدة مع عبارة زمنية محددة (El vuelo sale mañana a las ocho; El lunes tengo cita con el dentista).\n• نستخدم voy a + infinitivo للقرار الشخصي والنية المخطط لها والحدث الوشيك جداً الذي نرى علاماته الآن.\n• نستخدم المستقبل البسيط للوعود، القرارات اللحظية غير المخططة مسبقاً، التوقعات البعيدة، والتخمين حول الحاضر (¿Quién llamará a esta hora?).",
    esUsage:
      "• Presente con valor futuro: indica fechas cerradas, horarios oficiales o citas confirmadas (Mañana empieza la primavera; El tren llega a las cinco).\n• 'Ir a + infinitivo': expresa intención previa, plan personal o hecho inminente con indicios visibles (¡Cuidado, te vas a caer!).\n• Futuro simple: sirve para decisiones espontáneas, promesas, predicciones generales y conjeturas en el presente (No está aquí; estará en la biblioteca).",
    enUsage:
      "• Present tense for future: timetables, calendars, and confirmed appointments (Mañana tengo examen).\n• 'Ir a + infinitive': prior personal plans, intentions, and immediate signs (Va a llover).\n• Simple future: spontaneous decisions, promises, long-term predictions, and present guesswork (Estará cansado).",
    frUsage:
      "• Présent : horaires fixes et rendez-vous confirmés (El avión despega mañana).\n• 'Ir a + infinitif' : intention décidée d'avance ou événement imminent visible.\n• Futur simple : promesses, décisions spontanées, prévisions et suppositions au présent.",
    extraExamples: [
      ["El tren sale mañana a las siete y cuarto desde la vía tres.", "القطار ينطلق غداً في السابعة والربع من الرصيف الثالث.", "Presente para horarios oficiales.", "The train leaves tomorrow at quarter past seven from platform three.", "Le train part demain à sept heures et quart voie trois."],
      ["Voy a preparar un café; ¿quieres una taza?", "سأعد قهوة الآن؛ هل تريد كوباً؟", "Intención inmediata con ir a + infinitivo.", "I'm going to make a coffee; do you want a cup?", "Je vais préparer un café ; tu veux une tasse ?"],
      ["—Suena el timbre. —Será el repartidor con el paquete.", "—يرن الجرس. —لعله عامل التوصيل مع الطرد.", "Futuro simple como suposición en el presente.", "—The doorbell is ringing. —It's probably the courier with the package.", "—On sonne. —Ce doit être le livreur avec le colis."],
    ],
  },
  71: {
    arUsage:
      "• يُبنى الشرط البسيط مثل المستقبل تماماً من المصدر الكامل + النهايات (-ía, -ías, -ía, -íamos, -íais, -ían)، وكل الضمائر الستة تأخذ نبرة مكتوبة على حرف í.\n• أهم استخداماته في المستوى B1: الطلب المهذب (¿Me ayudarías con esto?)، إسداء النصيحة بتركيبات مثل Yo que tú / Yo en tu lugar + شرط، والتعبير عن الرغبات المهذبة بـ Me gustaría / Me encantaría.\n• كما يُستخدم في الكلام المنقول لنقل مستقبل قيل في الماضي (Dijo que llegaría a las seis = قال إنه سيصل في السادسة)، وللتخمين في الماضي (Serían las diez cuando volvió).",
    esUsage:
      "• Todas las personas del condicional llevan tilde en la í (-ía, -ías, -ía, -íamos, -íais, -ían) sobre el infinitivo entero.\n• Usos clave: pedir favores con cortesía (¿Cerrarías la puerta?), aconsejar (Yo en tu lugar aceptaría el puesto) y expresar deseos (Nos gustaría viajar en otoño).\n• También indica futuro respecto a un verbo pasado en estilo indirecto (Prometió que estudiaría más) y probabilidad en el pasado (En aquella época tendría veinte años).",
    enUsage:
      "• All six conditional endings carry an accent on í (-ía, -ías, -ía, -íamos, -íais, -ían) attached to the full infinitive.\n• Core uses: polite requests (¿Me pasarías la sal?), advice (Yo en tu lugar estudiaría más), and polite wishes (Me gustaría conocer Toledo).\n• Also expresses future-in-the-past in reported speech and probability about the past (Serían las nueve cuando salió).",
    frUsage:
      "• Toutes les personnes prennent un accent sur í (-ía, -ías, -ía, -íamos, -íais, -ían).\n• Emplois clés : politesse, conseil (Yo en tu lugar...), souhaits (Me gustaría...).\n• Sert aussi au futur dans le passé (Dijo que vendría) et à la conjecture passée (Serían las tres).",
    extraExamples: [
      ["¿Me pasarías la sal, por favor?", "هل يمكنك تمرير الملح لي من فضلك؟", "Petición amable con condicional.", "Would you pass me the salt, please?", "Pourrais-tu me passer le sel, s'il te plaît ?"],
      ["Yo que tú no compraría ese coche sin revisarlo antes.", "لو كنت مكانك لما اشتريت هذه السيارة دون فحصها أولاً.", "Consejo con 'Yo que tú + condicional'.", "If I were you, I wouldn't buy that car without checking it first.", "À ta place, je n'achèterais pas cette voiture sans la faire vérifier."],
      ["Cuando empezó a llover serían las cinco de la tarde.", "عندما بدأ المطر لا بد أنها كانت الخامسة مساءً تقريباً.", "Condicional de probabilidad en el pasado.", "It must have been around five in the afternoon when it started raining.", "Il devait être cinq heures de l'après-midi quand il a commencé à pleuvoir."],
    ],
  },
  72: {
    arUsage:
      "• تأخذ الأفعال الاثنا عشر غير القياسية الجذر نفسه المستخدم في المستقبل البسيط: habría, podría, querría, sabría, pondría, tendría, saldría, vendría, valdría, cabría, haría, diría.\n• صيغة podría و querría تعدان من أكثر صيغ التأدب الرسمي رقيّاً في رسائل العمل والفنادق والمطاعم (¿Podría enviarme la factura? / Querría reservar una mesa).\n• نستخدم habría + اسم المفعول (الشرط المركب) للحديث عن ندم أو احتمال في الماضي لم يحدث (Habría ido, pero estaba enfermo).",
    esUsage:
      "• Comparte exactamente las 12 raíces del futuro irregular: cabría, diría, habría, haría, podría, pondría, querría, sabría, saldría, tendría, valdría, vendría.\n• 'Podría' y 'querría' aportan el mayor grado de cortesía en peticiones formales y atención al público (¿Podría indicarme la salida?).\n• Con 'habría + participio' (condicional compuesto) expresamos situaciones hipotéticas no cumplidas en el pasado (Yo habría actuado igual).",
    enUsage:
      "• Shares the exact 12 irregular stems of the future tense: habría, podría, querría, sabría, pondría, tendría, saldría, vendría, haría, diría, cabría, valdría.\n• 'Podría' and 'querría' provide polished formality in business emails, travel, and dining.\n• Pair 'habría + past participle' for counterfactual past outcomes (Yo no habría dicho nada).",
    frUsage:
      "• Reprend exactement les 12 radicaux irréguliers du futur : habría, podría, querría, sabría, pondría, tendría, saldría, vendría, haría, diría...\n• 'Podría' et 'querría' assurent une grande politesse formelle.\n• Avec 'habría + participe', on exprime un passé hypothétique non réalisé.",
    extraExamples: [
      ["Querría reservar una habitación doble para dos noches, por favor.", "أودّ حجز غرفة مزدوجة لليلتين من فضلك.", "Cortesía formal con querría.", "I would like to book a double room for two nights, please.", "Je voudrais réserver une chambre double pour deux nuits, s'il vous plaît."],
      ["Sin tu ayuda no habría podido terminar el informe a tiempo; nadie sabría qué hacer.", "لولا مساعدتك لما تمكنت من إنهاء التقرير في الوقت المحدد؛ ما كان أحد سيعرف ماذا يفعل.", "Condicional compuesto y raíz sabr-.", "Without your help I wouldn't have finished the report on time; nobody would know what to do.", "Sans ton aide je n'aurais pas pu finir le rapport à temps ; personne ne saurait quoi faire."],
      ["¿Saldrías tan tarde si supieras que hace tanto frío?", "هل كنت ستخرج في هذا الوقت المتأخر لو علمت أن الجو بارد هكذا؟", "saldr- + oración condicional.", "Would you go out so late if you knew it was this cold?", "Sortirais-tu si tard si tu savais qu'il fait si froid ?"],
    ],
  },
  73: {
    arUsage:
      "• يُستخدم الأمر المثبت لإعطاء التعليمات والوصفات والدعوات الودودة والنصائح (Entra y siéntate؛ Corta la cebolla؛ Visita ese museo).\n• صيغة tú تطابق الغائب المفرد في المضارع الإخباري: habla، come، escribe. أما vosotros فتُصاغ بتبديل حرف -r في نهاية المصدر إلى -d بدون نبرة: hablad، comed، escribid.\n• للصيغة الرسمية usted و ustedes نستخدم تصريف المضارع المنصوب (Subjuntivo): أفعال -ar تأخذ -e / -en (Hable más despacio)، وأفعال -er / -ir تأخذ -a / -an (Coman bien / Escriban su nombre).",
    esUsage:
      "• Sirve para dar órdenes, instrucciones (recetas, rutas), invitaciones y consejos: 'tú' = 3.ª sg. del presente (trabaja, come, abre); 'vosotros' = infinitivo cambiando -r por -d (trabajad, comed, abrid).\n• Para el trato formal ('usted / ustedes') y para 'nosotros' ('¡Hablemos!'), el imperativo coincide con el presente de subjuntivo: hable / hablen, abra / abran.\n• Atención ortográfica en 'usted/ustedes' con verbos en -car, -gar, -zar: busque, pague, empiece.",
    enUsage:
      "• Affirmative commands handle instructions, recipes, directions, invitations, and advice.\n• 'Tú' = 3rd-person singular present (habla, come, abre); 'vosotros' replaces final -r with -d (hablad, comed, abrid).\n• Formal 'usted/ustedes' and 'nosotros' ('let's') use present subjunctive forms (abra, abran, abramos), observing -car/-gar/-zar spelling changes (busque, pague).",
    frUsage:
      "• 'Tú' = 3e personne du présent (habla, abre) ; 'vosotros' remplace le -r final par -d (hablad, abrid).\n• Pour 'usted/ustedes' et 'nosotros', on utilise le subjonctif présent (abra, abran, abramos).\n• Attention aux modifications orthographiques en -car, -gar, -zar (busque, pague, empiece).",
    extraExamples: [
      ["Chicos, abrid los libros por la página veinte y leed el diálogo.", "يا شباب، افتحوا الكتب على الصفحة عشرين واقرؤوا الحوار.", "Imperativo de vosotros (-d).", "Kids, open your books to page twenty and read the dialogue.", "Les enfants, ouvrez les livres à la page vingt et lisez le dialogue."],
      ["Señora, firme aquí abajo y entregue el sobre en recepción.", "سيدتي، وقّعي هنا في الأسفل وسلّمي المظروف للاستقبال.", "Imperativo formal de usted con cambio ortográfico g→gu.", "Madam, sign down here and hand the envelope in at reception.", "Madame, signez ici en bas et remettez l'enveloppe à la réception."],
      ["Corta los tomates en dados y añade un poco de aceite de oliva.", "قطّع الطماطم مكعبات وأضف قليلاً من زيت الزيتون.", "Instrucciones de receta con tú.", "Chop the tomatoes into cubes and add a little olive oil.", "Coupe les tomates en dés et ajoute un peu d'huile d'olive."],
    ],
  },
  74: {
    arUsage:
      "• ميزة الأمر المنفي أن قاعدته واحدة وموحدة لجميع الضمائر: No + المضارع المنصوب (Subjuntivo). لذا يتغير الحرف المميز: أفعال -ar تأخذ -es / -e / -éis / -en (No hables, No hable, No habléis, No hablen)، وأفعال -er/-ir تأخذ -as / -a / -áis / -an.\n• انتبه للتغييرات الإملائية للحفاظ على النطق قبل حرف e في أفعال -ar: مثل -car تصبح qu (tocar → No toques)، و -gar تصبح gu (pagar → No pagues)، و -zar تصبح c (empezar → No empieces).\n• جمل نهي شائعة في اللافتات العامة: No fumen، No pisen el césped، No aparquen aquí.",
    esUsage:
      "• En el imperativo negativo TODAS las personas usan el presente de subjuntivo precedido de 'no' (No hables, No comáis, No escriban).\n• Muy importante recordar los cambios ortográficos de los verbos en -car/-gar/-zar ante la -e del subjuntivo: aparcar → no aparques, llegar → no lleguen, cruzar → no cruces.\n• Con otras palabras negativas se aplica la misma forma: 'Nunca digas eso', 'Jamás olvidéis este consejo'.",
    enUsage:
      "• ALL persons in the negative imperative use 'no' + present subjunctive (No hables, No comas, No abran).\n• Keep spelling adjustments in -car/-gar/-zar verbs before -e: aparcar → no aparques, pagar → no pagues, empezar → no empieces.\n• Other negative adverbs trigger the same form: Nunca hables tan alto.",
    frUsage:
      "• À l'impératif négatif, TOUTES les personnes utilisent no + subjonctif présent (No hables, No abran).\n• Attention aux verbes en -car/-gar/-zar devant -e : no aparques, no pagues, no cruces.\n• Même structure avec 'nunca' ou 'jamás'.",
    extraExamples: [
      ["No aparques delante del garaje; está prohibido.", "لا تركن السيارة أمام المرآب؛ فهذا ممنوع.", "Cambio c→qu en imperativo negativo de aparcar.", "Don't park in front of the garage; it is forbidden.", "Ne te gare pas devant le garage ; c'est interdit."],
      ["No crucéis la calle cuando el semáforo esté en rojo.", "لا تعبروا الشارع عندما تكون إشارة المرور حمراء.", "Imperativo negativo de vosotros (z→c).", "Don't cross the street when the traffic light is red.", "Ne traversez pas la rue quand le feu est rouge."],
      ["Señores pasajeros, no dejen sus maletas sin vigilancia.", "أعزائي المسافرين، لا تتركوا حقائبكم دون مراقبة.", "Imperativo negativo formal (ustedes).", "Dear passengers, do not leave your suitcases unattended.", "Chers passagers, ne laissez pas vos valises sans surveillance."],
    ],
  },
  75: {
    arUsage:
      "• التغييرات الصوتية في الجذر (e→ie, o→ue, u→ue, e→i) تظهر في صيغة الأمر المثبت لـ tú (مثل: cierra، empieza، vuelve، duerme، juega، pide، sigue) وفي صيغة usted/ustedes.\n• لكن تذكّر أن صيغة vosotros المثبتة تُبنى دائماً على المصدر بحذف -r وإضافة -d، لذا لا يتغير جذرها أبداً: cerrad (وليس *cierrad)، volved (وليس *vuelved)، pedid (وليس *pidid).\n• أما في الأمر المنفي فتسري قواعد المضارع المنصوب: يحتفظ الجذر بالتغيير مع tú و usted و ustedes (No cierres, No duermas, No pidan)، مع انتباه خاص لأفعال -ir في صيغة vosotros حيث تنكمش e→i و o→u (No durmáis, No pidáis).",
    esUsage:
      "• Las irregularidades vocálicas del presente se mantienen en 'tú', 'usted' y 'ustedes' del imperativo afirmativo (piensa, cuenta, mide, sigan).\n• Sin embargo, 'vosotros' afirmativo es SIEMPRE regular respecto al infinitivo: cerrad, volved, dormid, pedid (nunca *cierrad ni *duermid).\n• En el imperativo negativo se siguen las reglas del subjuntivo: 'No vuelvas tarde', pero 'No durmáis poco' y 'No pidáis tanto'.",
    enUsage:
      "• Stem vowel changes (e→ie, o→ue, e→i, u→ue) appear in affirmative 'tú', 'usted', and 'ustedes' commands (cierra, vuelve, pide).\n• Affirmative 'vosotros' NEVER stem-changes because it comes directly from the infinitive (cerrad, volved, dormid, pedid).\n• Negative commands use subjunctive rules, including -ir stem changes in vosotros (No durmáis, No pidáis).",
    frUsage:
      "• Les diphtongues et affaiblissements apparaissent à 'tú', 'usted' et 'ustedes' (cierra, vuelve, pide).\n• 'Vosotros' affirmatif est TOUJOURS régulier car formé sur l'infinitif (cerrad, volved, dormid).\n• À l'impératif négatif, les verbes en -ir changent aussi à vosotros (No pidáis).",
    extraExamples: [
      ["Chicos, cerrad las ventanas y dormid ocho horas antes del examen.", "يا أولاد، أغلقوا النوافذ وناموا ثماني ساعات قبل الامتحان.", "vosotros afirmativo sin diptongación.", "Kids, close the windows and sleep eight hours before the exam.", "Les enfants, fermez les fenêtres et dormez huit heures avant l'examen."],
      ["Sigue todo recto y tuerce a la izquierda en la segunda esquina.", "واصل السير للأمام مباشرة وانعطف يساراً عند الزاوية الثانية.", "Indicaciones con seguir (e→i) y torcer (o→ue).", "Go straight ahead and turn left at the second corner.", "Continue tout droit et tourne à gauche au deuxième coin."],
      ["No cuentes el secreto todavía y no duermas tan tarde hoy.", "لا تخبر أحداً بالسر بعد ولا تنم متأخراً هكذا اليوم.", "Imperativo negativo con diptongación.", "Don't tell the secret yet and don't go to sleep so late today.", "Ne raconte pas encore le secret et ne dors pas si tard aujourd'hui."],
    ],
  },
  76: {
    arUsage:
      "• الأفعال الثمانية القصيرة الشاذة خاصة بصيغة الأمر المثبت لـ tú فقط (di, haz, ve, pon, sal, sé, ten, ven)، ولا تتغير بها صيغة vosotros أبداً (decid, haced, id, poned, salid, sed, tened, venid).\n• انتبه للتمييز الإملائي والنطقي في النبر: sé (كن — أمر من ser، وأيضاً أعرف من saber) تأخذ نبرة للتمييز عن الضمير se، و ve (اذهب — أمر من ir) بدون نبرة.\n• في الأمر المنفي أو مع usted/ustedes تعود هذه الأفعال إلى صيغ Subjuntivo ذات الجذر الشاذ لـ yo: No digas / diga، No hagas / haga، No vayas / vaya، No pongas / ponga، No salgas / salga، No seas / sea، No tengas / tenga، No vengas / venga.",
    esUsage:
      "• Solo la forma afirmativa de 'tú' usa los 8 imperativos cortos (di, haz, ve, pon, sal, sé, ten, ven). 'Vosotros' sigue siendo regular: decid, haced, id, poned, salid, sed, tened, venid.\n• Sus verbos compuestos suelen heredar la misma forma corta: 'dispón', 'mantén', 'deshaz', 'supón' (con tilde al ser agudas terminadas en -n o -z/-s).\n• Tanto en negativo como en 'usted/ustedes' se emplea el subjuntivo: No vengas, No salga, Tengan paciencia.",
    enUsage:
      "• Only affirmative 'tú' uses the 8 short irregular forms (di, haz, ve, pon, sal, sé, ten, ven); 'vosotros' remains regular (haced, venid, id).\n• Derived verbs inherit the short stem and take an accent if needed: mantén, dispón, deshaz.\n• Both negative imperatives and formal 'usted/ustedes' use subjunctive stems: No salgas, Diga, Tengan cuidado.",
    frUsage:
      "• Seul l'impératif affirmatif de 'tú' emploie les 8 formes courtes (di, haz, ve, pon, sal, sé, ten, ven) ; 'vosotros' reste régulier (haced, venid).\n• Les dérivés suivent ce modèle avec accent si besoin (mantén, supón).\n• Au négatif et avec usted/ustedes, on passe au subjonctif (No salgas, Tenga).",
    extraExamples: [
      ["Sal de casa temprano y ven directo a la estación.", "اخرج من البيت مبكراً وتعال مباشرة إلى المحطة.", "sal (salir) y ven (venir) para tú.", "Leave home early and come straight to the station.", "Sors tôt de la maison et viens directement à la gare."],
      ["Sé paciente y haz los ejercicios paso a paso; no tengas prisa.", "كن صبوراً وأنجز التمارين خطوة بخطوة؛ لا تستعجل.", "sé (ser) y haz (hacer) afirmativos vs. no tengas negativo.", "Be patient and do the exercises step by step; don't rush.", "Sois patient et fais les exercices pas à pas ; ne sois pas pressé."],
      ["Por favor, señores, vengan por aquí y pongan sus abrigos en la silla.", "من فضلكم أيها السادة، تعالوا من هنا وضعوا معاطفكم على الكرسي.", "Imperativo formal de ustedes con venir y poner.", "Please, gentlemen, come this way and put your coats on the chair.", "S'il vous plaît, messieurs, venez par ici et posez vos manteaux sur la chaise."],
    ],
  },
  77: {
    arUsage:
      "• قاعدة الموضع ثابتة: في الأمر المثبت نُدمج الضمير في نهاية الفعل فتصبح كلمة واحدة (levántate, siéntese, quédense)؛ وفي الأمر المنفي ينفصل الضمير ويسبق الفعل (no te levantes, no se siente).\n• حالتا حذف مهمة في الأمر المثبت: تحذف حرف -d من نهاية vosotros قبل إضافة os (sentaos, vestíos, callaos، والاستثناء الوحيد هو فعل ir: idos)؛ وتحذف حرف -s من نهاية nosotros قبل nos (sentémonos, vámonos).\n• تذكّر وضع النبرة المكتوبة على الكلمات المثبتة التي تصبح ثلاثية المقاطع أو أكثر مشدودة قبل الأخيرين (esdrújulas) مثل: lávate, dúchate, siéntate, prepárate.",
    esUsage:
      "• Afirmativo: el pronombre se suelda al final del verbo y obliga a poner tilde si la palabra pasa a ser esdrújula o sobresdrújula (acuéstate, prepárese, cállense).\n• Reducciones obligatorias: 'vosotros' pierde la -d ante 'os' (levantaos, vestíos; excepción: idos de ir); 'nosotros' pierde la -s ante 'nos' (vámonos, sentémonos).\n• Negativo: el pronombre vuelve siempre delante del verbo en subjuntivo (No os levantéis, No nos vayamos).",
    enUsage:
      "• Affirmative: attach the reflexive pronoun to the end and add a written accent when stress falls three or more syllables from the end (siéntate, prepárense).\n• Mandatory drops: 'vosotros' drops -d before -os (sentaos, except idos); 'nosotros' drops -s before -nos (sentémonos, vámonos).\n• Negative: place the pronoun between 'no' and the subjunctive verb (No te sientes).",
    frUsage:
      "• Affirmatif : le pronom se soude à la fin et déclenche un accent écrit sur l'antépénultième (siéntate, lávense).\n• Chutes obligatoires : 'vosotros' perd le -d devant -os (sentaos, sauf idos) ; 'nosotros' perd le -s devant -nos (vámonos).\n• Négatif : le pronom revient devant le verbe (No te preocupes).",
    extraExamples: [
      ["¡Vámonos ya, que el tren sale dentro de diez minutos!", "هيا نغادر الآن، فالقطار ينطلق خلال عشر دقائق!", "nosotros pierde la -s antes de nos (vamos + nos → vámonos).", "Let's go now, the train leaves in ten minutes!", "Allons-y maintenant, le train part dans dix minutes !"],
      ["Señor Gómez, siéntese aquí y póngase cómodo.", "سيد غوميز، اجلس هنا واسترح في مكانك.", "Imperativo formal pronominal de usted con tilde en esdrújula.", "Mr. Gómez, sit down here and make yourself comfortable.", "Monsieur Gómez, asseyez-vous ici et mettez-vous à l'aise."],
      ["No os acostéis muy tarde porque mañana madrugamos.", "لا تناموا متأخرين جداً لأننا غداً نستيقظ مبكراً.", "Imperativo negativo pronominal de vosotros.", "Don't go to bed too late because we get up early tomorrow.", "Ne vous couchez pas trop tard parce que demain nous nous levons tôt."],
    ],
  },
  78: {
    arUsage:
      "• الترتيب لا يتغير أبداً: دائماً ضمير المفعول غير المباشر أولاً (OI: me, te, se, nos, os) ثم ضمير المفعول المباشر ثانياً (OD: lo, la, los, las). وتذكّر أن le / les تتحول إلى se قبل lo/la/los/las (dáselo وليس *dálelo).\n• في الأمر المثبت تلتصق الضمائر بالفعل في كلمة واحدة مع وضع نبرة مكتوبة غالباً: dá-me-lo → dámelo، dí-me-lo → dímelo، escríbe-se-la → escríbesela.\n• في الأمر المنفي ينفصل كل شيء ويقف بين no والفعل: No me lo des، No se lo digas، No nos la envíen.",
    esUsage:
      "• Orden obligatorio de los pronombres: primero OI (me, te, se, nos, os) y después OD (lo, la, los, las). Nunca olvides el cambio le/les → se ante lo/la/los/las (explícaselo, no se lo cuentes).\n• En afirmativo se unen detrás del verbo formando esdrújulas o sobresdrújulas que siempre llevan tilde: tráemelo, díselo, comprémoslo (en nosotros también cae la -s: demos+se+lo → démoselo).\n• En negativo van sueltos delante del verbo: No me lo traigas, No se lo digan.",
    enUsage:
      "• Strict pronoun order: indirect object (me, te, se, nos, os) before direct object (lo, la, los, las), turning le/les into se before l- pronouns.\n• Affirmative commands join verb + IO + DO into one word and normally require an accent mark (tráemelo, explícamelo).\n• Negative commands separate the pronouns before the subjunctive verb (No me lo digas, No se lo compres).",
    frUsage:
      "• Ordre impératif : COI (me, te, se, nos, os) puis COD (lo, la, los, las) ; le/les devient se devant lo/la/los/las.\n• Affirmatif : soudés à la fin avec accent écrit (dámelo, explícaselo).\n• Négatif : détachés avant le verbe (No me lo des, No se lo digas).",
    extraExamples: [
      ["Si ya terminaste la carta, léemela en voz alta.", "إذا أنهيت الرسالة بالفعل، فاقرأها لي بصوت عالٍ.", "lee + me + la → léemela (con tilde).", "If you already finished the letter, read it aloud to me.", "Si tu as déjà fini la lettre, lis-la-moi à voix haute."],
      ["¿Tienes los apuntes de Juan? Pídeselos antes del viernes, pero no se los devuelvas rotos.", "هل لديك ملاحظات خوان؟ اطلبها منه قبل الجمعة، ولا تعدها له ممزقة.", "le+los → se los tanto en afirmativo como en negativo.", "Do you have Juan's notes? Ask him for them before Friday, and don't return them torn.", "Tu as les notes de Juan ? Demande-les-lui avant vendredi, mais ne les lui rends pas abîmées."],
      ["El paquete es urgente; envíanoslo hoy mismo, por favor.", "الطرد عاجل؛ أرسله لنا اليوم نفسه من فضلك.", "envía + nos + lo → envíanoslo.", "The package is urgent; please send it to us today.", "Le colis est urgent ; envoie-le-nous aujourd'hui même, s'il te plaît."],
    ],
  },
  79: {
    arUsage:
      "• قاعدة 'عكس الحركة الصوتيّة' سهلة التطبيق: خذ الجذر الأصلي للمصدر وأعطِ أفعال -ar نهايات فيها حرف e (-e, -es, -e, -emos, -éis, -en)، وأعطِ أفعال -er و -ir نهايات فيها حرف a (-a, -as, -a, -amos, -áis, -an).\n• لاحظ أن صيغة المتكلم yo والغائب él/ella/usted متطابقتان تماماً في Subjuntivo (que yo trabaje / que él trabaje)، لذا عند وجود التباس نذكر الضمير الشخصي للتوضيح.\n• انتبه للتغييرات الإملائية المعتادة عند الانتقال من a إلى e (buscar → busque, pagar → pague, empezar → empiece) ومن o/a إلى a في أفعال -ger/-gir/-guir (coger → coja, dirigir → dirija, seguir → siga).",
    esUsage:
      "• Regla del cambio de vocal: los verbos en -ar toman terminaciones con -e (hable, hables, hable, hablemos, habléis, hablen) y los de -er/-ir toman terminaciones con -a (coma, comas, coma, comamos, comáis, coman).\n• Las formas de 'yo' y 'él/ella/usted' son idénticas; se añade el pronombre sujeto si el contexto no aclara quién realiza la acción.\n• Cambios ortográficos para conservar el sonido: -car → -qu- (saque), -gar → -gu- (llegue), -zar → -c- (comience), -ger/-gir → -j- (recoja, elija).",
    enUsage:
      "• Swap the theme vowel: -ar verbs take -e endings (-e, -es, -e, -emos, -éis, -en), while -er and -ir verbs take -a endings (-a, -as, -a, -amos, -áis, -an).\n• Because 'yo' and 'él/ella/usted' share the same form (trabaje, viva), add subject pronouns when needed for clarity.\n• Watch spelling shifts to preserve pronunciation: sacar → saque, pagar → pague, empezar → empiece, coger → coja.",
    frUsage:
      "• Inversion de voyelle : les verbes en -ar prennent -e (hable, hables...), ceux en -er/-ir prennent -a (coma, viva...).\n• Les formes 'yo' et 'él/ella/usted' sont identiques ; précisez le pronom si nécessaire.\n• Modifications orthographiques : -car → -qu-, -gar → -gu-, -zar → -c-, -ger/-gir → -j-.",
    extraExamples: [
      ["Es necesario que pagues la factura y saques las entradas hoy.", "من الضروري أن تدفع الفاتورة وتستخرج التذاكر اليوم.", "Cambios ortográficos g→gu y c→qu.", "It is necessary that you pay the bill and get the tickets today.", "Il est nécessaire que tu paies la facture et prennes les billets aujourd'hui."],
      ["Ojalá aprendamos muchas expresiones nuevas en este nivel.", "نتمنى أن نتعلم الكثير من التعبيرات الجديدة في هذا المستوى.", "Subjuntivo regular en -er (nosotros aprendamos).", "Hopefully we learn many new expressions at this level.", "Pourvu que nous apprenions beaucoup de nouvelles expressions à ce niveau."],
      ["Te aconsejo que elijas un tema claro y lo expliques con calma.", "أنصحك أن تختار موضوعاً واضحاً وتشرحه بهدوء.", "elegir (g→j) y explicar (c→qu).", "I advise you to choose a clear topic and explain it calmly.", "Je te conseille de choisir un sujet clair et de l'expliquer calmement."],
    ],
  },
  80: {
    arUsage:
      "• القاعدة الذهبية لتمييز مجموعتي التغيير الجذري في Subjuntivo: أفعال -ar و -er تتبع نموذج 'الحذاء' في المضارع، أي أن nosotros و vosotros تبقيان بدون تغيير في الجذر (pensemos, podamos, volvamos, juguemos).\n• أما أفعال -ir التي يتغير جذرها في المضارع فتُظهر في nosotros و vosotros اختزالاً خاصاً من حرف واحد: e→i (sintamos, mintamos, pidamos, sirvamos, sigamos) و o→u (durmamos, muramos).\n• أفعال -uir تضيف y أمام النهاية في جميع الضمائر الستة (construya, construyas, construyamos, construyan).",
    esUsage:
      "• Los verbos con diptongación de -ar y -er (pensar, cerrar, poder, volver, jugar) conservan la raíz del infinitivo en 'nosotros' y 'vosotros' (pensemos, volváis, juguemos).\n• En cambio, los verbos en -ir con cambio vocálico reducen la vocal en 'nosotros' y 'vosotros' a una sola letra: e→i (sintamos, pidamos, sigáis) y o→u (durmamos, muráis).\n• Los verbos terminados en -uir añaden 'y' en todas las personas (incluya, incluyamos, concluyan).",
    enUsage:
      "• Stem-changing -ar and -er verbs revert to the original infinitive vowel in 'nosotros' and 'vosotros' (cerremos, podamos, juguemos).\n• Stem-changing -ir verbs take a single-letter shift in 'nosotros' and 'vosotros': e→i (sintamos, pidamos) and o→u (durmamos, muramos).\n• Verbs ending in -uir insert 'y' across all six forms (construya, construyamos, incluyan).",
    frUsage:
      "• Les verbes à diphtongue en -ar et -er gardent le radical intact à 'nosotros' et 'vosotros' (pensemos, podamos).\n• Les verbes en -ir à alternance subissent une réduction à 'nosotros' et 'vosotros' : e→i (sintamos, pidamos) et o→u (durmamos).\n• Les verbes en -uir prennent un 'y' à toutes les personnes (construya, construyamos).",
    extraExamples: [
      ["Es mejor que volvamos pronto para que podamos descansar.", "من الأفضل أن نعود سريعاً لكي نتمكن من الراحة.", "volvamos y podamos (-er sin diptongo en nosotros).", "It is better that we come back soon so we can rest.", "Il vaut mieux que nous revenions tôt pour que nous puissions nous reposer."],
      ["Nos piden que construyamos un diálogo y sintamos seguridad al hablar.", "يطلبون منا أن نبني حواراً ونشعر بالثقة عند التحدث.", "-uir añade 'y' (construyamos) y sentir (-ir) hace sintamos.", "They ask us to build a dialogue and feel confident when speaking.", "On nous demande de construire un dialogue et de nous sentir à l'aise à l'oral."],
      ["Espero que vosotros no durmáis en clase y pidáis ayuda si hace falta.", "أتمنى ألا تناموا في الحصة وأن تطلبوا المساعدة إذا لزم الأمر.", "Cambio o→u y e→i en vosotros de -ir.", "I hope you don't fall asleep in class and ask for help if needed.", "J'espère que vous ne dormirez pas en classe et demanderez de l'aide si besoin."],
    ],
  },
  81: {
    arUsage:
      "• لإتقان هذه المجموعة تذكّر الخطوة العملية: ابدأ بصيغة المتكلم 'yo' في المضارع الإخباري (tengo, pongo, salgo, vengo, digo, hago, traigo, oigo, conozco, traduzco, conduzco)، احذف حرف -o الأخير، ثم أضف نهايات -a, -as, -a, -amos, -áis, -an في كل الضمائر.\n• احفظ الأفعال الستة الشاذة كلياً عن هذه القاعدة لأنها كثيرة التكرار: ser (sea, seas, sea, seamos, seáis, sean)، ir (vaya, vayas...), saber (sepa, sepas...), haber (haya), estar (esté, estés, esté, estemos, estéis, estén)، dar (dé, des, dé, demos, deis, den).\n• انتبه للنبرة في فعل dar (dé في المتكلم والغائب للتمييز عن حرف الجر de) وفي فعل estar (esté, estés, esté, estén).",
    esUsage:
      "• Regla práctica: parte del 'yo' del presente de indicativo (conozco, digo, hago, pongo, salgo, tengo, traigo, vengo, oigo), quita la -o y añade -a, -as, -a, -amos, -áis, -an en toda la conjugación.\n• Memoriza los seis irregulares absolutos (no terminan en -o en el 'yo'): ser (sea), ir (vaya), saber (sepa), haber (haya), estar (esté, estés, esté, estemos, estéis, estén) y dar (dé, des, dé, demos, deis, den).\n• La forma 'dé' lleva tilde diacrítica para diferenciarse de la preposición 'de'.",
    enUsage:
      "• Reliable shortcut: start from the present 'yo' form (tengo, digo, hago, conozco, pongo, salgo, traigo, vengo, oigo), drop -o, and apply -a endings across all six persons.\n• Memorize the 6 fully irregular verbs: ser (sea), ir (vaya), saber (sepa), haber (haya), estar (esté), and dar (dé).\n• Use a diacritic accent on 'dé' (1st/3rd sg. of dar) to distinguish it from the preposition 'de'.",
    frUsage:
      "• Astuce : partez du 'yo' au présent (tengo, digo, conozco, hago...), retirez -o et ajoutez -a, -as, -a, -amos, -áis, -an.\n• Mémorisez les 6 irréguliers complets : ser (sea), ir (vaya), saber (sepa), haber (haya), estar (esté), dar (dé).\n• 'Dé' prend un accent diacritique pour le distinguer de la préposition 'de'.",
    extraExamples: [
      ["Espero que estés contento y tengas un buen día.", "أتمنى أن تكون سعيداً وأن تحظى بيوم جميل.", "estar (estés) y tener (tengas).", "I hope you are happy and have a good day.", "J'espère que tu es content et que tu passes une bonne journée."],
      ["Ojalá me dé tiempo a terminar antes de que vengas.", "أتمنى أن يتسع لي الوقت للانتهاء قبل أن تأتي.", "dé (dar con tilde) y vengas (venir).", "Hopefully I have time to finish before you arrive.", "Pourvu que j'aie le temps de finir avant que tu viennes."],
      ["Quiero que conozcas a mis amigos y hagamos una excursión.", "أريد أن تتعرف على أصدقائي ونقوم برحلة.", "conocer (conozcas) y hacer (hagamos).", "I want you to meet my friends and let us go on a trip.", "Je veux que tu fasses la connaissance de mes amis et que nous fassions une excursion."],
    ],
  },
  82: {
    arUsage:
      "• تمتلك الإسبانية نهايتين مترادفتين تماماً للماضي المنصوب: الصيغة الأشيع بالـ -ra (-ra, -ras, -ra, -ramos, -rais, -ran) وصيغة -se (-se, -ses, -se, -semos, -seis, -sen)؛ وكلاهما صحيح تماماً ومشترك في الاستخدام.\n• ضع نبرة مكتوبة دائماً على صيغة nosotros في هذا الزمن لأن الشدّة تقع على المقطع الثالث من الآخر (esdrújula): trabajáramos، comiéramos، viviéramos.\n• يُستعمل هذا الزمن في: (1) الجمل الشرطية التخيلية مع Si (Si ganara la lotería...)، (2) الكلام المنقول أو المشاعر والأوامر الواقعة في الماضي (Me pidió que hablara)، (3) صيغ التمني المستحيل بـ Ojalá / Quién (¡Ojalá nevara hoy!).",
    esUsage:
      "• Existen dos juegos de terminaciones totalmente intercambiables: -ra (-ra, -ras, -ra, -ramos, -rais, -ran) y -se (-se, -ses, -se, -semos, -seis, -sen); la forma en -ra es más frecuente en la lengua hablada.\n• La primera persona del plural ('nosotros') lleva SIEMPRE tilde: cantáramos / cantásemos, bebiéramos / bebiésemos, saliéramos / saliésemos.\n• Usos principales: subordinadas de deseo/emoción/petición con verbo principal en pasado, oraciones condicionales con 'si' hipotético y deseos poco probables con 'ojalá'.",
    enUsage:
      "• Two completely interchangeable sets of endings exist: -ra (most common in speech) and -se (-ra/-ras/-ra/-ramos/-rais/-ran or -se/-ses...).\n• The 'nosotros' form ALWAYS carries a written accent (trabajáramos, comiéramos, viviéramos).\n• Main uses: past wishes/requests/emotions (Quería que vinieras), hypothetical 'si' clauses, and unlikely wishes with 'ojalá'.",
    frUsage:
      "• Deux séries interchangeables existent : -ra (plus courante à l'oral) et -se (-ra/-ras/-ra/-ramos/-rais/-ran).\n• La forme 'nosotros' porte TOUJOURS un accent écrit (trabajáramos, comiéramos).\n• Emplois principaux : subordonnées au passé, hypothèses avec 'si' et souhaits improbables avec 'ojalá'.",
    extraExamples: [
      ["¡Ojalá hablase tantos idiomas como tú!", "ليتني أتحدث لغات كثيرة مثلك!", "Variante equivalente en -se.", "I wish I spoke as many languages as you!", "Si seulement je parlais autant de langues que toi !"],
      ["Nos sorprendió que todos contestaran tan rápido a la encuesta.", "أدهشنا أن الجميع أجابوا بهذه السرعة على الاستطلاع.", "Emoción en pasado + imperfecto de subjuntivo.", "It surprised us that everyone answered the survey so quickly.", "Nous avons été surpris que tout le monde réponde si vite au sondage."],
      ["Si estudiáramos juntos, terminaríamos el proyecto antes.", "لو درسنا معاً، لأنهينا المشروع قبل الموعد.", "nosotros siempre lleva tilde (estudiáramos).", "If we studied together, we would finish the project sooner.", "Si nous étudiions ensemble, nous finirions le projet plus tôt."],
    ],
  },
  83: {
    arUsage:
      "• لا حاجة لحفظ قائمة منفصلة! كل شذوذ حدث في صيغة الغائبين ellos للماضي التام البسيط (Pretérito indefinido) ينتقل مباشرة إلى Imperfecto de subjuntivo: ser/ir (fueron → fuera)، estar (estuvieron → estuviera)، haber (hubieron → hubiera)، hacer (hicieron → hiciera)، poner (pusieron → pusiera)، saber (supieron → supiera)، venir (vinieron → viniera)، traer (trajeron → trajera).\n• انتبه جيداً للأفعال التي تنتهي بـ -jeron مثل decir (dijeron → dijera) و traer (trajeron → trajera) و producir (produjeron → produjera): فلا نضيف حرف i بعد j.\n• في الجمل التي تصف شيئاً يبدو غير واقعي نستخدم 'como si + imperfecto de subjuntivo' دائماً حتى لو كان الفعل الأول في الحاضر (Habla español como si fuera nativo = يتحدث الإسبانية وكأنه من أهلها).",
    esUsage:
      "• Toda irregularidad de la 3.ª persona plural del indefinido pasa intacta: estar → estuviera, haber → hubiera, saber → supiera, querer → quisiera, venir → viniera, poner → pusiera, tener → tuviera, ser/ir → fuera.\n• Verbos en -jeron (dijeron, trajeron, condujeron, tradujeron) pierden la 'i' antes de -ra/-se: dijera, trajera, condujera (no *dijiera).\n• La estructura 'como si + imperfecto de subjuntivo' exige siempre este tiempo, incluso cuando el verbo principal está en presente (Me mira como si no me conociera).",
    enUsage:
      "• No separate stem list needed: every 3rd-plural indefinido stem transfers directly (estuviera, hubiera, supiera, quisiera, viniera, pusiera, fuera).\n• Verbs with -j- stems (dijeron, trajeron, tradujeron) drop the 'i': dijera, trajera, tradujera.\n• 'Como si' (as if) ALWAYS requires the imperfect (or pluperfect) subjunctive even after a present-tense verb (Gasta como si fuera millonario).",
    frUsage:
      "• Tout irrégulier de la 3e pluriel du passé simple s'applique directement : estuviera, hubiera, supiera, quisiera, viniera, fuera.\n• Les verbes en -jeron perdent le 'i' : dijera, trajera, condujera.\n• 'Como si' exige toujours l'imparfait (ou plus-que-parfait) du subjonctif (Habla como si supiera todo).",
    extraExamples: [
      ["Habla como si supiera todos los detalles del caso.", "يتحدث وكأنه يعرف كل تفاصيل القضية.", "como si + imperfecto de subjuntivo.", "He speaks as if he knew all the details of the case.", "Il parle comme s'il connaissait tous les détails de l'affaire."],
      ["¿Qué harías si estuvieras en mi lugar y no tuvieras salida?", "ماذا كنت ستفعل لو كنت مكاني ولم يكن لديك مخرج؟", "estuvieras (estar) y tuvieras (tener).", "What would you do if you were in my shoes and had no way out?", "Que ferais-tu si tu étais à ma place et n'avais aucune issue ?"],
      ["El profesor nos pidió que tradujéramos el texto y se lo trajéramos hoy.", "طلب منا الأستاذ أن نترجم النص ونحضره له اليوم.", "Verbos en -j- sin 'i': tradujéramos, trajéramos.", "The teacher asked us to translate the text and bring it to him today.", "Le professeur nous a demandé de traduire le texte et de le lui apporter aujourd'hui."],
    ],
  },
  84: {
    arUsage:
      "• قاعدة الفاعل: مع أفعال الإرادة والتمني (querer, desear, esperar, preferir, necesitar, pedir, rogar) إذا كان الفاعل نفسه في الفعلين نستخدم المصدر دون que (Espero viajar)، وإذا اختلف الفاعل نستخدم que + Subjuntivo (Espero que viajes).\n• أداة التمني ¡Ojalá (que)! تأتي دائماً مع Subjuntivo: نستخدم المضارع (Presente de subjuntivo) للأمنيات الممكنة في الحاضر أو المستقبل (¡Ojalá venga mañana!)، والماضي الناقص (Imperfecto de subjuntivo) للأمنيات البعيدة أو المستحيلة حالياً (¡Ojalá tuviera alas!).\n• في المعايدات والأمنيات المختصرة نحذف الفعل الرئيسي أحياناً ونبدأ بـ ¡Que + Subjuntivo!: ¡Que tengas suerte! (حظاً سعيداً!)، ¡Que descanses! (نومة هنيئة!)، ¡Que aproveche! (صحة وعافية!).",
    esUsage:
      "• Mismo sujeto → infinitivo (Quiero descansar); distinto sujeto → que + subjuntivo (Quiero que descanses).\n• 'Ojalá' siempre rige subjuntivo: presente para deseos realizables (Ojalá apruebes) e imperfecto para deseos difíciles o irreales (Ojalá lloviera ahora).\n• Fórmula de cortesía muy común para buenos deseos: '¡Que + presente de subjuntivo!' (¡Que tengas un buen fin de semana!, ¡Que lo paséis muy bien!).",
    enUsage:
      "• Same subject takes infinitive (Deseo descansar); different subjects require que + subjunctive (Deseo que descanses).\n• 'Ojalá' always triggers subjunctive: present for achievable wishes (Ojalá ganes) and imperfect for unlikely/unreal wishes (Ojalá estuvieras aquí).\n• Everyday good wishes often drop the main verb and start with '¡Que + subjunctive!': ¡Que tengas suerte!, ¡Que descanses!",
    frUsage:
      "• Même sujet → infinitif (Quiero salir) ; sujets différents → que + subjonctif (Quiero que salgas).\n• 'Ojalá' exige le subjonctif : présent pour un souhait réalisable, imparfait pour un souhait irréel.\n• Formules courantes de vœux : ¡Que + subjonctif ! (¡Que tengas suerte!, ¡Que descanses!).",
    extraExamples: [
      ["¡Que tengas mucho éxito en tu entrevista de mañana!", "أتمنى لك كل التوفيق في مقابلتك غداً!", "Fórmula directa de buenos deseos: ¡Que + subjuntivo!", "Wishing you great success in your interview tomorrow!", "Je te souhaite plein de succès à ton entretien demain !"],
      ["Ojalá no llueva durante el concierto, pero ojalá hiciera menos calor.", "أتمنى ألا تمطر خلال الحفل، لكن يا ليت الجو كان أقل حرارة.", "Presente (posible) vs. imperfecto (irreal presente).", "Hopefully it doesn't rain during the concert, though I wish it were cooler.", "Pourvu qu'il ne pleuve pas pendant le concert, mais j'aimerais qu'il fasse moins chaud."],
      ["Necesito terminar el informe hoy y necesito que revises las cifras.", "أحتاج أن أنهي التقرير اليوم وأحتاج أن تراجع الأرقام.", "Mismo sujeto (infinitivo) vs. cambio de sujeto (subjuntivo).", "I need to finish the report today and I need you to review the figures.", "J'ai besoin de finir le rapport aujourd'hui et j'ai besoin que tu vérifies les chiffres."],
    ],
  },
  85: {
    arUsage:
      "• تعبّر كل من quizás, tal vez, probablemente, posiblemente عن الاحتمال والشك؛ وتأخذ عادةً Subjuntivo عندما تسبق الفعل لتأكيد عدم اليقين (Quizás llueva)، وقد تأخذ Indicativo إذا أراد المتكلم إظهار رجحان أكبر أو عندما تأتي بعد الفعل (Vendrá mañana, quizás).\n• عبارتا 'a lo mejor' و 'igual' شائعتان جداً في الحديث اليومي بمعنى «ربما/على الأرجح»، ولا تأخذان Subjuntivo أبداً بل Indicativo فقط (A lo mejor vamos al cine؛ Igual llega tarde).\n• لاحظ أن 'puede que' (من المحتمل أن) و 'es posible que' تأخذان Subjuntivo دائماً دون استثناء (Puede que ya haya salido).",
    esUsage:
      "• 'Quizás / quizá, tal vez, probablemente, posiblemente' delante del verbo admiten subjuntivo (mayor duda) o indicativo (mayor seguridad), pero si van detrás del verbo usan indicativo (Está en casa, probablemente).\n• 'A lo mejor' e 'igual' (muy coloquial) van SIEMPRE con indicativo: A lo mejor salimos el sábado.\n• Las expresiones 'puede que', 'es posible que' y 'es probable que' rigen SIEMPRE subjuntivo (Puede que tengas razón).",
    enUsage:
      "• 'Quizás, tal vez, probablemente, posiblemente' take subjunctive (or indicative when feeling more certain) before the verb, and indicative when placed after it.\n• 'A lo mejor' and 'igual' ALWAYS take indicative (A lo mejor llueve).\n• 'Puede que', 'es posible que', and 'es probable que' ALWAYS take subjunctive (Puede que venga tarde).",
    frUsage:
      "• 'Quizás, tal vez, probablemente' prennent le subjonctif (ou l'indicatif si certitude plus forte) avant le verbe, et l'indicatif après.\n• 'A lo mejor' et 'igual' prennent TOUJOURS l'indicatif.\n• 'Puede que' et 'es posible que' exigent TOUJOURS le subjonctif.",
    extraExamples: [
      ["Puede que hoy lleguen antes de las siete porque hay poco tráfico.", "من المحتمل أن يصلوا اليوم قبل السابعة لأن حركة المرور خفيفة.", "'Puede que' exige siempre subjuntivo.", "They might arrive before seven today because traffic is light.", "Il se peut qu'ils arrivent avant sept heures aujourd'hui car il y a peu de trafic."],
      ["Igual nos vemos mañana en la biblioteca después de comer.", "ربما نلتقي غداً في المكتبة بعد الغداء.", "'Igual' con valor de probabilidad lleva siempre indicativo.", "Maybe we'll see each other tomorrow at the library after lunch.", "On se verra peut-être demain à la bibliothèque après le déjeuner."],
      ["Es probable que haya olvidado las llaves encima de la mesa.", "من المحتمل أنه نسي المفاتيح فوق الطاولة.", "Probabilidad sobre el pasado reciente con perfecto de subjuntivo.", "It's likely he forgot the keys on the table.", "Il est probable qu'il ait oublié les clés sur la table."],
    ],
  },
  86: {
    arUsage:
      "• تضم هذه القاعدة ثلاث مجموعات متصلة: (1) أفعال المشاعر مثل gustar, encantar, molestar, dar pena, sorprender, alegrar, preocupar؛ (2) التعبيرات غير الشخصية للتقييم مثل es bueno / malo / lógico / normal / increíble / una pena que؛ (3) عبارات التعجب بـ ¡Qué bien / qué pena / qué raro que!\n• إذا كان التقييم عاماً موجهاً للجميع دون تحديد شخص نستخدم المصدر (Es importante dormir bien)؛ وإذا حددنا فاعلاً معيناً نضع que + Subjuntivo (Es importante que tú duermas bien).\n• عند الحديث عن شعور الآن تجاه حدث قد انتهى في الماضي القريب نستخدم Pretérito perfecto de subjuntivo: Me alegra que hayas aprobado (يسعدني أنك قد نجحت).",
    esUsage:
      "• Exigen subjuntivo cuando hay cambio de sujeto: verbos de sentimiento (me preocupa que, te molesta que, nos sorprende que) y valoraciones (es lógico que, está bien que, qué raro que).\n• Si la valoración es general sin sujeto concreto se usa infinitivo: Es sano caminar todos los días (vs. Es sano que tú camines).\n• Para valorar una acción ya terminada en relación con el presente se emplea el pretérito perfecto de subjuntivo (Qué bien que hayáis venido).",
    enUsage:
      "• Trigger subjunctive with different subjects: emotion verbs (me sorprende que, me da pena que) and value judgments (es normal que, qué bien que).\n• General statements without a specific subject use the infinitive (Es bueno hacer deporte vs. Es bueno que hagas deporte).\n• To react to a completed recent action, use present perfect subjunctive (Me alegro de que hayas llegado bien).",
    frUsage:
      "• Exigent le subjonctif quand les sujets diffèrent : sentiments (me alegra que) et jugements (es lógico que, qué pena que).\n• Sans sujet précis, on utilise l'infinitif (Es importante estudiar).\n• Pour réagir à un fait récent accompli : subjonctif passé (Me alegra que hayas venido).",
    extraExamples: [
      ["Me sorprende que todavía no haya llegado el paquete.", "يدهشني أن الطرد لم يصل بعد.", "Reacción presente a un hecho reciente (haya llegado).", "It surprises me that the package hasn't arrived yet.", "Je suis surpris que le colis ne soit pas encore arrivé."],
      ["Es importante leer todos los días, pero es esencial que tú practiques en voz alta.", "من المهم القراءة كل يوم، لكن من الضروري أن تتدرب أنت بصوت عالٍ.", "General (infinitivo) vs. sujeto concreto (subjuntivo).", "It's important to read every day, but it's essential that you practice aloud.", "Il est important de lire chaque jour, mais il est essentiel que tu pratiques à voix haute."],
      ["Nos molesta mucho que la gente hable por teléfono en el cine.", "يزعجنا كثيراً أن يتحدث الناس عبر الهاتف في السينما.", "Verbo de sentimiento + subjuntivo.", "It bothers us a lot when people talk on the phone in the cinema.", "Ça nous dérange beaucoup que les gens parlent au téléphone au cinéma."],
    ],
  },
  87: {
    arUsage:
      "• تنطبق القاعدة نفسها على أفعال الحواس والتأكيد والرأي: creer, pensar, opinar, suponer, parecer, ver, oír, decir, estar seguro de. في الإثبات تنقل ما يراه المتكلم حقيقةً فتأخذ Indicativo، وفي النفي تعبّر عن نفي اليقين فتأخذ Subjuntivo.\n• انتبه للاستثناء المهم: عندما يأتي النفي في صيغة أمر منفي لطلب ألا يتوهم المخاطب شيئاً (No creas que es fácil!) أو سؤال منفي يستنكر أمراً معروفاً (¿No crees que hace calor?)، نبقى غالباً مع Indicativo لأن الحقيقة نفسها ليست موضع شك!\n• كذلك الأفعال التي تفيد الشك بذاتها حتى في الإثبات مثل dudar que و negar que تأخذ دائماً Subjuntivo (Dudo que venga)، وعند نفيها (No dudo que) تقبل Indicativo.",
    esUsage:
      "• Afirmativo → indicativo (Creo que tienes razón, Está claro que funciona); Negativo → subjuntivo (No creo que tengas razón, No está claro que funcione).\n• Atención a las excepciones: en preguntas negativas que buscan confirmación (¿No te parece que hace frío?) o imperativos negativos (No creas que es tan sencillo) suele usarse indicativo.\n• Verbos de duda o negación directa ('dudar que', 'negar que') llevan subjuntivo en afirmativo (Dudo que llueva).",
    enUsage:
      "• Opinion, certainty, and perception verbs take indicative when affirmative (Creo que llueve) and subjunctive when negated (No creo que llueva).\n• Exceptions that stay in indicative: negative questions seeking agreement (¿No crees que es caro?) and negative imperatives (No pienses que es fácil).\n• Verbs inherently expressing doubt (dudar que, negar que) take subjunctive even when affirmative.",
    frUsage:
      "• Verbes d'opinion et de certitude : indicatif à l'affirmatif (Creo que es verdad), subjonctif au négatif (No creo que sea verdad).\n• Exceptions à l'indicatif : questions interro-négatives (¿No crees que hace frío ?) et impératifs négatifs (No creas que es fácil).\n• 'Dudar que' exige le subjonctif même à l'affirmatif.",
    extraExamples: [
      ["Es verdad que el examen es largo, pero no es verdad que sea imposible.", "صحيح أن الامتحان طويل، لكن ليس صحيحاً أنه مستحيل.", "Certeza afirmada (indicativo) vs. negada (subjuntivo).", "It is true that the exam is long, but it is not true that it is impossible.", "Il est vrai que l'examen est long, mais il n'est pas vrai qu'il soit impossible."],
      ["¿No crees que esta camisa azul te queda mejor?", "ألا تعتقد أن هذا القميص الأزرق يليق بك أكثر؟", "Pregunta negativa retórica → indicativo.", "Don't you think this blue shirt suits you better?", "Ne penses-tu pas que cette chemise bleue te va mieux ?"],
      ["Dudo que consigamos entradas hoy, aunque parece que aún quedan algunas.", "أشك في أن نحصل على تذاكر اليوم، رغم أنه يبدو أن بعضها ما زال متوفراً.", "dudar (subjuntivo) vs. parecer afirmativo (indicativo).", "I doubt we will get tickets today, although it seems some are still left.", "Je doute que nous obtenions des billets aujourd'hui, bien qu'il semble en rester quelques-uns."],
    ],
  },
  88: {
    arUsage:
      "• عند النقل بعد فعل ماضٍ (dijo que, contó que, explicó que) نُغيّر أيضاً الضمائر وظروف الزمان والمكان لتناسب الموقف الجديد: hoy → ese día / aquel día، mañana → al día siguiente، ayer → el día anterior، aquí → allí، este → ese/aquel، venir → ir و traer → llevar أحياناً حسب مكان المتكلم.\n• بعض الأزمنة لا تستطيع التراجع أكثر فتبقى ثابتة عند النقل: Imperfecto (Dijo: «Vivía en Roma» → Dijo que vivía en Roma)، والـ Pluscuamperfecto، والشرط Condicional (Me dijo: «Podría ir» → Me dijo que podría ir).\n• إذا كان ما قيل ما زال حقيقة علمية ثابتة أو حاضراً لحظة النقل فيُمكن إبقاء المضارع (El guía dijo que Madrid está en el centro de España).",
    esUsage:
      "• Además de retroceder los tiempos verbales (presente → imperfecto, indefinido/perfecto → pluscuamperfecto, futuro → condicional), cambian los deícticos: aquí → allí, hoy → aquel día, mañana → al día siguiente, ayer → el día anterior.\n• No cambian al pasar al estilo indirecto en pasado el imperfecto, el pluscuamperfecto ni el condicional.\n• Si el enunciado sigue vigente en el momento actual o es una verdad general, puede conservarse el tiempo original (Dijo que el curso empieza el lunes).",
    enUsage:
      "• Alongside verb backshifting after a past reporting verb, shift time/place markers: hoy → aquel día, mañana → al día siguiente, ayer → el día anterior, aquí → allí.\n• Imperfect, pluperfect, and conditional verbs remain unchanged in past reported speech.\n• Statements still valid right now or general truths may keep the present tense.",
    frUsage:
      "• Avec un verbe introducteur au passé, on adapte aussi les repères : hoy → aquel día, mañana → al día siguiente, ayer → el día anterior, aquí → allí.\n• L'imparfait, le plus-que-parfait et le conditionnel restent inchangés.\n• Une vérité générale ou un fait encore actuel peut rester au présent.",
    extraExamples: [
      ["«Hoy no puedo, pero mañana traeré los documentos». → Dijo que aquel día no podía, pero que al día siguiente traería los documentos.", "قال إنه في ذلك اليوم لا يستطيع، لكنه في اليوم التالي سيحضر المستندات.", "Cambio de tiempos y marcadores (hoy → aquel día, mañana → al día siguiente).", "He said he couldn't that day, but that the next day he would bring the documents.", "Il a dit qu'il ne pouvait pas ce jour-là, mais que le lendemain il apporterait les documents."],
      ["«Ya había visto esa película». → Nos contó que ya había visto esa película.", "أخبرنا أنه كان قد شاهد ذلك الفيلم بالفعل.", "El pluscuamperfecto permanece invariable.", "He told us he had already seen that movie.", "Il nous a raconté qu'il avait déjà vu ce film."],
      ["La profesora explicó que el español tiene más de quinientos millones de hablantes.", "شرحت المعلمة أن اللغة الإسبانية تضم أكثر من خمسمئة مليون متحدث.", "Verdad general vigente → se mantiene el presente.", "The teacher explained that Spanish has over five hundred million speakers.", "La professeure a expliqué que l'espagnol compte plus de cinq cents millions de locuteurs."],
    ],
  },
  89: {
    arUsage:
      "• عند نقل أسئلة تُجاب بـ «نعم» أو «لا»، نربط بـ si بعد أفعال مثل preguntar, querer saber, no saber؛ ولا نضع أبداً الحرف que قبل si إلا في تكرار جملة (وليس في الاستخدام الطبيعي المعتاد، إذ نقول Me preguntó si quería café).\n• في الأسئلة الجزئية تبقى جميع أدوات الاستفهام (qué, quién, cuál, dónde, cuándo, cómo, cuánto, por qué) حاملة لنبرتها المكتوبة (tilde) حتى مع اختفاء علامتي الاستفهام (¿ ?).\n• تتراجع الأزمنة والضمائر كالمعتاد إذا كان فعل السؤال في الماضي: «¿Qué haces?» → Me preguntó qué hacía؛ و «¿Cuánto costó?» → Quiso saber cuánto había costado.",
    esUsage:
      "• Preguntas totales (sí/no): se introducen con 'si' (sin tilde) tras preguntar, saber, averiguar o ignorar: Me preguntó si conocía Valencia.\n• Preguntas parciales: conservan el pronombre o adverbio interrogativo con su tilde obligatoria, pero sin signos ¿ ?: Me preguntó cómo me llamaba y dónde trabajaba.\n• Se aplican los mismos cambios de tiempo y persona: «¿Vendrás mañana?» → Me preguntó si iría al día siguiente.",
    enUsage:
      "• Yes/no questions become 'si' clauses (no accent on si) after preguntar, querer saber, or no saber.\n• Wh-questions drop the question marks ¿ ? but keep the written accent on the question word (qué, dónde, cuándo, cómo, quién, cuánto).\n• Apply standard tense and pronoun shifts when introduced in the past.",
    frUsage:
      "• Questions fermées (oui/non) : introduites par 'si' (sans accent).\n• Questions partielles : suppriment les points d'interrogation mais gardent l'accent sur le mot interrogatif (qué, dónde, cómo, cuándo...).\n• Appliquez les mêmes concordances de temps et de pronoms au passé.",
    extraExamples: [
      ["«¿Dónde compraste ese abrigo?» → Mi hermana me preguntó dónde había comprado aquel abrigo.", "سألتني أختي أين اشتريت ذلك المعطف.", "Interrogativo con tilde + indefinido pasa a pluscuamperfecto.", "My sister asked me where I had bought that coat.", "Ma sœur m'a demandé où j'avais acheté ce manteau."],
      ["«¿Vendréis a cenar?» → Nos preguntaron si iríamos a cenar.", "سألونا هل سنذهب لتناول العشاء.", "Pregunta total con si + futuro pasa a condicional.", "They asked us if we would come to dinner.", "Ils nous ont demandé si nous viendrions dîner."],
      ["El cliente quiso saber cuánto tardaba el envío y qué incluía el precio.", "أراد العميل أن يعرف كم يستغرق الشحن وماذا يشمل السعر.", "Doble interrogativa indirecta en pasado.", "The customer wanted to know how long shipping took and what the price included.", "Le client a voulu savoir combien de temps prenait la livraison et ce que le prix incluait."],
    ],
  },
  90: {
    arUsage:
      "• عندما نطلب أو نأمر أحداً في اللحظة الراهنة أو ينقل كلاماً بأفعال مثل decir, pedir, exigir, ordenar, recomendar, aconsejar, rogar، فإن فعل القول إذا كان في الحاضر أو المستقبل يتطلب Presente de subjuntivo (Te pido que me ayudes)، وإذا كان في الماضي يتطلب Imperfecto de subjuntivo (Me pidió que le ayudara).\n• لاحظ أن decir يتحول معناه حسب الصيغة التي بعده: Dijo que venía (أخبرَ / قال معلومةً → Indicativo)، مقابل Dijo que viniera (أمرَ / طلب أن يأتي → Subjuntivo).\n• في الأوامر المنفية المنقولة مثل «No salgas solo» نضع no داخل الجملة الفرعية: Me aconsejó que no saliera solo.",
    esUsage:
      "• Si el verbo introductor está en presente o pretérito perfecto, la petición va en presente de subjuntivo (Me pide que le llame); si está en pasado (pidió, dijo, aconsejó), va en imperfecto de subjuntivo (Me pidió que le llamara).\n• Atención al doble valor de 'decir': 'Dijo que llegaba tarde' (información → indicativo) frente a 'Me dijo que llegara pronto' (orden/petición → subjuntivo).\n• En imperativos negativos indirectos el 'no' va tras el 'que': Me ordenó que no abriera la puerta.",
    enUsage:
      "• Present/perfect reporting verbs trigger present subjunctive (Me pide que vaya), whereas past reporting verbs trigger imperfect subjunctive (Me pidió que fuera).\n• Notice how 'decir' shifts meaning: 'Dijo que venía' (statement → indicative) vs. 'Dijo que viniera' (command → subjunctive).\n• Place 'no' after 'que' when reporting negative commands (Me dijo que no saliera).",
    frUsage:
      "• Un verbe au présent demande le subjonctif présent (Me pide que venga) ; au passé, l'imparfait du subjonctif (Me pidió que viniera).\n• Double sens de 'decir' : information (indicatif : Dijo que venía) vs ordre (subjonctif : Dijo que viniera).\n• Pour un ordre négatif : 'que no + subjonctif' (Me dijo que no saliera).",
    extraExamples: [
      ["«No lleguéis tarde». → El director nos dijo que no llegáramos tarde.", "قال لنا المدير ألا نصل متأخرين.", "Imperativo negativo en pasado con 'que no + imperfecto de subjuntivo'.", "The director told us not to arrive late.", "Le directeur nous a dit de ne pas arriver en retard."],
      ["Mi padre siempre me pide que le envíe un mensaje al aterrizar.", "يطلب مني أبي دائماً أن أرسل له رسالة عند الهبوط.", "Verbo introductor en presente → presente de subjuntivo.", "My father always asks me to send him a message upon landing.", "Mon père me demande toujours de lui envoyer un message à l'atterrissage."],
      ["Dijo que la película era larga, pero también nos recomendó que la viéramos.", "قال إن الفيلم طويل، لكنه نصحنا أيضاً بأن نشاهده.", "Contraste decir información (indicativo) vs. recomendación (subjuntivo).", "He said the movie was long, yet he also recommended that we watch it.", "Il a dit que le film était long, mais il nous a aussi recommandé de le regarder."],
    ],
  },
};
