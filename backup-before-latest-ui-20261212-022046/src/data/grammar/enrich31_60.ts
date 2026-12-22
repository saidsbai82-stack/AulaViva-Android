import type { UnitEnrichment } from "./builder";

export const ENRICH_31_60: Record<number, UnitEnrichment> = {
  31: {
    arUsage:
      "• القاعدة الذهبية للتمييز: نستخدم qué + اسم (¿Qué libro lees?، ¿Qué color te gusta?) أو qué + فعل للتعريف/الشيء العام (¿Qué es esto?).\n• نستخدم cuál / cuáles + فعل (خاصة ser) للاختيار من مجموعة محددة (¿Cuál es tu número?، ¿Cuáles prefieres?)، ولا يُستعمل cuál قبل الاسم في الإسبانية القياسية (*¿Cuál libro? خطأ؛ الصحيح ¿Qué libro? أو ¿Cuál de los libros?).\n• للسؤال عن الاسم أو العنوان أو التاريخ نستخدم cuál (¿Cuál es tu apellido?).",
    esUsage:
      "• Regla clave:\n  - ¿Qué + sustantivo? (¿Qué idioma hablas?, ¿Qué camisa te pones?).\n  - ¿Qué + verbo? para pedir definición o identificar algo desconocido (¿Qué significa esto?).\n  - ¿Cuál / cuáles + verbo? para seleccionar dentro de un grupo conocido o pedir datos (¿Cuál es tu dirección?, ¿Cuáles son tus metas?).\n• Evita *cuál + sustantivo en español estándar; usa 'qué + nombre' o 'cuál de + los/las + nombre'.",
    enUsage:
      "• Use qué directly before nouns (¿Qué coche prefieres?) or with verbs to ask for definitions (¿Qué es eso?).\n• Use cuál / cuáles + verb (especially ser) to select from options or ask for specific details like names, dates, or phone numbers (¿Cuál es tu teléfono?).\n• Avoid *cuál + noun; use 'qué + noun' or 'cuál de los/las + noun'.",
    frUsage:
      "• 'Qué' s'emploie directement devant un nom (¿Qué libro quieres?) ou pour demander une définition.\n• 'Cuál/cuáles' s'emploie avec un verbe (surtout ser) pour choisir parmi des options ou demander une donnée précise (¿Cuál es tu número?).\n• Ne dites pas *cuál + nom en espagnol standard.",
    extraExamples: [
      ["¿Qué asignatura te parece más interesante este curso?", "أي مادة تبدو لك أكثر تشويقاً هذا العام؟", "qué directamente delante del sustantivo 'asignatura'.", "Which subject seems most interesting to you this term?", "Quelle matière te semble la plus intéressante ce semestre ?"],
      ["De estas dos rutas, ¿cuál es la más corta?", "من بين هذين الطريقين، أيهما الأقصر؟", "cuál + verbo para elegir entre opciones ya dadas.", "Of these two routes, which one is the shortest?", "De ces deux itinéraires, lequel est le plus court ?"],
      ["¿Cuál es la capital de Uruguay?", "ما هي عاصمة الأوروغواي؟", "Con 'ser' para identificar un dato se usa cuál.", "What is the capital of Uruguay?", "Quelle est la capitale de l'Uruguay ?"],
    ],
  },
  32: {
    arUsage:
      "• أدوات المكان والزمان والسبب والطريقة: dónde (المكان)، adónde (الاتجاه مع أفعال الحركة)، de dónde (المصدر)، cuándo (الزمان)، cómo (الطريقة/الحال)، por qué (السبب — كلمتان وبنبرة؛ أما الإجابة فهي porque في كلمة واحدة بدون نبرة).\n• الأداة cuánto/cuánta/cuántos/cuántas تتغير حسب الاسم الذي يليها في الجنس والعدد، وتبقى cuánto ثابتة عندما تسأل عن الفعل أو السعر (¿Cuánto cuesta?).",
    esUsage:
      "• Matices de lugar: ¿Dónde estás? (ubicación), ¿Adónde vas? (destino/movimiento), ¿De dónde vienes? (origen).\n• Distingue: '¿Por qué?' (pregunta, separado y con tilde) vs. 'porque' (respuesta, junto y sin tilde).\n• 'Cuánto' es invariable con verbos (¿Cuánto dura la película?), pero concuerda en género y número delante de nombres (¿Cuánta agua?, ¿Cuántos días?).",
    enUsage:
      "• Place distinction: dónde (where at), adónde (where to), de dónde (where from).\n• Question '¿por qué?' (two words, accented) vs answer 'porque' (one word, no accent).\n• 'Cuánto' is invariable with verbs (¿Cuánto cuesta?) but agrees in gender/number before nouns (¿Cuántos libros?).",
    frUsage:
      "• Lieu : dónde (position), adónde (destination), de dónde (origine).\n• Distinguez '¿por qué?' (question) et 'porque' (réponse).\n• 'Cuánto' est invariable avec un verbe mais s'accorde devant un nom (¿Cuántas horas?).",
    extraExamples: [
      ["¿Adónde vais este fin de semana y cuándo volvéis?", "إلى أين تذهبون نهاية هذا الأسبوع ومتى تعودون؟", "adónde con verbo de movimiento (ir).", "Where are you going this weekend and when are you coming back?", "Où allez-vous ce week-end et quand revenez-vous ?"],
      ["¿Por qué llegaste tarde? — Porque había mucho tráfico.", "لماذا وصلت متأخراً؟ — لأن الزحام كان شديداً.", "Contraste entre ¿por qué? (pregunta) y porque (causa).", "Why did you arrive late? — Because there was a lot of traffic.", "Pourquoi es-tu arrivé en retard ? — Parce qu'il y avait beaucoup de circulation."],
      ["¿Cuántas horas al día practicas español?", "كم ساعة في اليوم تتدرب على الإسبانية؟", "cuántas concuerda con horas (femenino plural).", "How many hours a day do you practice Spanish?", "Combien d'heures par jour pratiques-tu l'espagnol ?"],
    ],
  },
  33: {
    arUsage:
      "• للتعجب نستخدم دائماً علامتي التعجب (¡ !) ونضع النبرة المكتوبة على أداة التعجب.\n• صيغة ¡Qué + اسم/صفة/ظرف! ثابتة تماماً (¡Qué frío!، ¡Qué casa tan grande!). وعند إضافة صفة بعد اسم مفرد نربطها غالباً بـ tan أو más: ¡Qué día tan bonito!.\n• أما ¡Cuánto/a/os/as! فتتبعها أفعال بشكل ثابت (¡Cuánto llueve!) أو أسماء بمطابقة كاملة (¡Cuánta gente!).",
    esUsage:
      "• Exclamativas siempre entre signos ¡ ! y con tilde en el exclamativo.\n• '¡Qué!' es invariable y acompaña a sustantivos, adjetivos o adverbios (¡Qué fácil!, ¡Qué calor!). Si un nombre lleva adjetivo, se intercala 'tan' o 'más' (¡Qué historia tan interesante!).\n• '¡Cuánto/a/os/as!' concuerda con nombres (¡Cuántos libros!) y queda en '¡Cuánto!' ante verbos (¡Cuánto sabes!).",
    enUsage:
      "• Exclamations use ¡ ... ! and accent marks on qué/cuánto/cómo.\n• Use '¡Qué + noun/adj/adv!' (never *cómo bueno); add 'tan' or 'más' when modifying a noun with an adjective (¡Qué día tan hermoso!).\n• Use '¡Cuánto!' with verbs and agree cuánto/a/os/as before nouns.",
    frUsage:
      "• Les exclamatives portent les signes ¡ ! et l'accent écrit.\n• '¡Qué!' est invariable devant nom, adjectif ou adverbe ; on intercale tan/más entre nom et adjectif (¡Qué ciudad tan bonita!).\n• '¡Cuánto/a/os/as!' s'accorde devant un nom et reste invariable devant un verbe.",
    extraExamples: [
      ["¡Qué ciudad tan luminosa y tranquila!", "يا لها من مدينة مشرقة وهادئة!", "Estructura ¡Qué + nombre + tan + adjetivo!", "What a bright and peaceful city!", "Quelle ville si lumineuse et tranquille !"],
      ["¡Cuánta paciencia tiene nuestra profesora!", "ما أكثر صبر أستاذتنا!", "cuánta concuerda en femenino singular con paciencia.", "How much patience our teacher has!", "Quelle patience a notre professeure !"],
    ],
  },
  34: {
    arUsage:
      "• في الإسبانية يُحذف ضمير الفاعل عادةً لأن نهاية الفعل تحدد الفاعل بوضوح (Hablamos español بدلاً من Nosotros hablamos español).\n• نذكر ضمير الفاعل في حالتين رئيسيتين: 1) للتأكيد أو المقارنة (Yo estudio medicina, pero tú estudias derecho)، 2) لتفادي اللبس بين صيغ تتشابه نهايتها (مثل كان/أراد مع él/ella/usted أو yo/él في الماضي الناقص).\n• ضمير الاحترام usted (للمفرد) و ustedes (للجمع) يأخذان تصريف الشخص الثالث (تأخذ usted تصريف él، و ustedes تصريف ellos).",
    esUsage:
      "• El sujeto pronominal suele omitirse porque la desinencia verbal ya indica persona y número (Vivimos en Quito).\n• Se usa explícitamente para contrastar (Él cocina y yo recojo), enfatizar o aclarar ambigüedades (usted / él / ella).\n• 'Usted' (formal singular) concuerda en 3.ª persona singular; 'ustedes' en 3.ª persona plural. En América Latina 'ustedes' sustituye también a 'vosotros'.",
    enUsage:
      "• Subject pronouns (yo, tú, él...) are usually dropped because verb endings show who is acting.\n• Keep them for emphasis, contrast (Yo voy, tú te quedas), or clarity.\n• Formal usted/ustedes take 3rd-person verb endings; in Latin America ustedes is used for all plural 'you'.",
    frUsage:
      "• On omet habituellement le pronom sujet car la terminaison verbale suffit.\n• On l'exprime pour insister, contraster ou lever une ambiguïté.\n• Usted (vouvoiement sing.) se conjugue à la 3e personne du singulier ; ustedes à la 3e du pluriel.",
    extraExamples: [
      ["Nosotros preferimos viajar en tren, pero ellos van en coche.", "نحن نفضل السفر بالقطار، أما هم فيذهبون بالسيارة.", "Pronombres explícitos para marcar contraste.", "We prefer traveling by train, whereas they go by car.", "Nous préférons voyager en train, mais eux partent en voiture."],
      ["¿Usted trabaja en esta empresa desde hace mucho?", "هل تعمل حضرتك في هذه الشركة منذ زمن طويل؟", "usted exige verbo en 3.ª persona singular.", "Have you (formal) worked at this company for long?", "Travaillez-vous dans cette entreprise depuis longtemps ?"],
      ["En verano siempre madrugamos para ir a la playa.", "في الصيف نستيقظ باكراً دائماً للذهاب إلى الشاطئ.", "Sujeto 'nosotros' omitido de forma natural.", "In summer we always get up early to go to the beach.", "En été, nous nous levons toujours tôt pour aller à la plage."],
    ],
  },
  35: {
    arUsage:
      "• ضمائر المفعول به المباشر (me, te, lo/la, nos, os, los/las) تأتي مباشرة قبل الفعل المصرّف (Lo veo، La compré ayer).\n• يطابق الضمير الاسم المحذوف في الجنس والعدد: el libro → lo، la carta → la، los zapatos → los، las llaves → las.\n• إذا كان المفعول المباشر عبارة أو فكرة محايدة نستخدم الضمير المحايد lo دائماً (No lo sé، ¿Lo entiendes?).",
    esUsage:
      "• Formas de objeto directo: me, te, lo/la, nos, os, los/las. Van delante del verbo conjugado (Las llaves las tengo yo).\n• Concuerdan en género y número con el objeto sustituido: el café → lo tomo; la sopa → la como.\n• El neutro 'lo' sustituye a ideas, frases enteras o atributos con ser/estar (¿Están cansados? — Sí, lo están).",
    enUsage:
      "• Direct object pronouns (me, te, lo, la, nos, os, los, las) go directly before conjugated verbs and match the replaced noun's gender and number.\n• Neuter 'lo' replaces whole ideas or clauses (Ya lo sé = I already know it).",
    frUsage:
      "• Les pronoms COD (me, te, lo, la, nos, os, los, las) se placent devant le verbe conjugué et s'accordent avec le nom remplacé.\n• Le neutre 'lo' reprend une idée ou une phrase entière (No lo creo).",
    extraExamples: [
      ["Compré las entradas ayer y ya las tengo en mi móvil.", "اشتريت التذاكر أمس وأصبحت لديّ على هاتفي.", "las sustituye a 'las entradas' (femenino plural).", "I bought the tickets yesterday and I already have them on my phone.", "J'ai acheté les billets hier et je les ai déjà sur mon téléphone."],
      ["¿Sabes dónde vive Pablo? — No, no lo sé.", "هل تعرف أين يسكن بابلو؟ — لا، لا أعرف ذلك.", "lo neutro sustituye a toda la pregunta.", "Do you know where Pablo lives? — No, I don't know.", "Sais-tu où habite Pablo ? — Non, je ne le sais pas."],
      ["A mis padres los visito todos los fines de semana.", "أزور والديّ في كل عطلة نهاية أسبوع.", "Objeto directo al inicio exige repetir el pronombre (los).", "I visit my parents every weekend.", "Je rends visite à mes parents tous les week-ends."],
    ],
  },
  36: {
    arUsage:
      "• ضمائر المفعول غير المباشر (me, te, le, nos, os, les) تشير إلى المستفيد أو المتلقي (إلى من / لمن)، ولا تختلف للمذكر والمؤنث (le لـ él و ella و usted، و les لـ ellos و ellas و ustedes).\n• في الإسبانية نضع الضمير le/les في الجملة غالباً حتى مع ذكر الاسم الصريح بعدها: Le di el regalo a María، Les escribí a mis abuelos.",
    esUsage:
      "• Formas de objeto indirecto: me, te, le, nos, os, les (invariables en género).\n• Se duplican de forma natural junto al destinatario expreso: Le pedí un favor a mi jefe; Les enviamos fotos a nuestros tíos.\n• Con el verbo 'dar', 'regalar', 'decir', 'preguntar', 'explicar' indican siempre quién recibe la acción.",
    enUsage:
      "• Indirect object pronouns (me, te, le, nos, os, les) mark the recipient and do not change for gender.\n• In Spanish, 'le' or 'les' is usually included even when the recipient noun is explicitly stated (Le di el libro a Ana).",
    frUsage:
      "• Pronoms COI (me, te, le, nos, os, les) pour le destinataire, sans distinction de genre.\n• En espagnol, on annonce très souvent le COI même quand le nom suit (Le escribí a Juan).",
    extraExamples: [
      ["Le envié un mensaje a Sofía para confirmar la hora.", "أرسلت رسالة إلى صوفيا لتأكيد الموعد.", "Duplicación normal de 'le' con 'a Sofía'.", "I sent a message to Sofía to confirm the time.", "J'ai envoyé un message à Sofía pour confirmer l'heure."],
      ["¿Nos puedes explicar esta regla otra vez?", "هل يمكنك أن تشرح لنا هذه القاعدة مرة أخرى؟", "nos = a nosotros.", "Can you explain this rule to us again?", "Peux-tu nous expliquer cette règle encore une fois ?"],
    ],
  },
  37: {
    arUsage:
      "• عند اجتماع ضميرين في الجملة يأتي غير المباشر (OI) أولاً ثم المباشر (OD) دائماً (Me lo dio، Te las envío).\n• القاعدة الأساسية الحاسمة: إذا اجتمع le أو les مع lo / la / los / las، يتحول الضمير le/les إلى se وجوباً لمنع الثقل الصوتي (Se lo di بدلاً من *Le lo di خطأ!).\n• وبما أن se قد تعني له/لها/لهم/لحضرتك، نضيف أحياناً a él / a ella / a ellos / a usted للتوضيح.",
    esUsage:
      "• Orden obligatorio: primero el indirecto (OI) y después el directo (OD): Te lo cuento, Nos las prestaron.\n• Regla de oro: cuando le o les precede a lo, la, los o las, cambia obligatoriamente a 'se': *Le lo compré → Se lo compré; *Les las di → Se las di.\n• Para deshacer la ambigüedad de 'se' se añade al final: a él, a ella, a usted, a ellos...",
    enUsage:
      "• Mandatory order: Indirect Object first, Direct Object second (Me lo diste).\n• Crucial rule: le/les ALWAYS changes to 'se' before lo, la, los, or las (Se lo regalé = I gave it to him/her/them — never *le lo).\n• Clarify 'se' with 'a él/ella/ellos/usted' when needed.",
    frUsage:
      "• Ordre fixe : COI d'abord, COD ensuite (Me lo dijo).\n• Règle d'or : le/les devant lo/la/los/las devient obligatoirement 'se' (Se lo doy, jamais *le lo).\n• On peut préciser 'a él/ella/ellos' pour éviter l'ambiguïté.",
    extraExamples: [
      ["¿El informe? Ya se lo envié al director esta mañana.", "التقرير؟ لقد أرسلته بالفعل للمدير هذا الصباح.", "se (= le, al director) + lo (= el informe).", "The report? I already sent it to the director this morning.", "Le rapport ? Je l'ai déjà envoyé au directeur ce matin."],
      ["Si necesitas mis apuntes, te los presto hoy mismo.", "إذا احتجت إلى ملاحظاتي، سأعيرك إياها اليوم نفسه.", "te (OI) + los (apuntes, OD).", "If you need my notes, I'll lend them to you today.", "Si tu as besoin de mes notes, je te les prête aujourd'hui même."],
      ["Les compré flores a mis tías y se las llevé a casa.", "اشتريت زهورا لعماتي وأخذتها لهن إلى المنزل.", "les + las pasa a 'se las'.", "I bought flowers for my aunts and brought them to their house.", "J'ai acheté des fleurs à mes tantes et je les leur ai apportées."],
    ],
  },
  38: {
    arUsage:
      "• في الإسبانية الفصحى نستخدم lo/la/los/las للمفعول المباشر (بدون حرف الجر، مثل ver, llamar, ayudar, esperar, conocer) و le/les للمفعول غير المباشر (مثل dar, decir, preguntar, regalar).\n• بعض الأفعال تأخذ le أحياناً عندما يكون الفاعل غير عاقل أو في أسلوب الأدب (La película le aburrió)، لكن لا تخلط بينهما مع الأشياء: *Le compré (الكتاب) خطأ — الصحيح Lo compré.",
    esUsage:
      "• Diferencia estándar: Objeto Directo (ver, buscar, comprar, conocer, invitar) usa lo/la/los/las; Objeto Indirecto (dar, decir, escribir, gustar, interesar) usa le/les.\n• Aunque en partes de España se admite el leísmo de persona masculina singular (le vi), nunca debe usarse *le/les para objetos ni para mujeres (*la vi, *lo compré son los correctos).\n• En pasiva o con objeto de cosa, usa siempre lo/la/los/las.",
    enUsage:
      "• Standard distinction: lo/la/los/las for Direct Objects (verbs like ver, comprar, conocer), le/les for Indirect Objects (dar, decir, gustar).\n• Never use le/les for inanimate things (*le compré el libro is wrong; use lo compré).",
    frUsage:
      "• Distinction standard : lo/la/los/las pour le COD, le/les pour le COI.\n• Ne jamais employer le/les pour des choses inanimées (*le vi el coche est faux → lo vi).",
    extraExamples: [
      ["A Laura la saludé en la entrada de la biblioteca.", "سلمتُ على لورا عند مدخل المكتبة.", "Saludar rige objeto directo femenino → la.", "I greeted Laura at the library entrance.", "J'ai salué Laura à l'entrée de la bibliothèque."],
      ["¿Ese diccionario? Lo dejé ayer sobre el escritorio.", "ذلك القاموس؟ تركته أمس على المكتب.", "Objeto directo masculino de cosa → siempre 'lo'.", "That dictionary? I left it on the desk yesterday.", "Ce dictionnaire ? Je l'ai laissé hier sur le bureau."],
      ["A mis padres les regalé un viaje a Granada.", "أهديت والديّ رحلة إلى غرناطة.", "Destinatario (OI) → les.", "I gave my parents a trip to Granada.", "J'ai offert à mes parents un voyage à Grenade."],
    ],
  },
  39: {
    arUsage:
      "• مع صيغة الأمر المثبت تتصل الضمائر وجوباً في نهاية الفعل وتشكّل كلمة واحدة (Dime، Cómpralo، Dámelo)، ومع الأمر المنفي تأتي قبل الفعل منفصلة (No me lo digas).\n• مع المصدر (infinitivo) وصيغة الاستمرار (gerundio) لدينا حرية كاملة: يمكن وصل الضمير في نهايتهما (Quiero verlo / Estoy leyéndolo) أو وضعه قبل الفعل المساعد المصرّف (Lo quiero ver / Lo estoy leyendo).\n• عند اتصال ضميرين بنهاية المصدر أو الاستمرار أو الأمر نكتب النبرة على المقطع المنبور الصحيح (dámelo، comprárselo، explicándotelo).",
    esUsage:
      "• Imperativo afirmativo: pronombres siempre pospuestos y unidos al verbo (Escúchame, Díselo). Imperativo negativo: siempre delante y separados (No me escuches, No se lo digas).\n• Con infinitivo y gerundio en perífrasis hay dos opciones equivalentes: Voy a comprarlo = Lo voy a comprar; Está estudiándolo = Lo está estudiando.\n• Al añadir pronombres al final suele aparecer tilde para conservar el acento original (decírselo, leyéndomelo).",
    enUsage:
      "• Positive imperatives: attach pronouns to the end (Dámelo). Negative imperatives: place pronouns before the verb (No me lo des).\n• With infinitive or gerund verb phrases, pronouns can attach to the end (Voy a leerlo) OR go before the conjugated verb (Lo voy a leer).\n• Watch accent marks when attaching pronouns (dámelo, leyéndolo).",
    frUsage:
      "• Impératif affirmatif : pronoms soudés à la fin (Dímelo). Impératif négatif : séparés devant le verbe (No me lo digas).\n• Avec infinitif ou gérondif : soudés après (Quiero verlo) ou devant le verbe conjugué (Lo quiero ver).",
    extraExamples: [
      ["Estoy preparando la cena y voy a servirla pronto.", "أنا أحضر العشاء وسأقدمه قريباً.", "la unido al infinitivo ('voy a servirla' = 'la voy a servir').", "I'm preparing dinner and I'm going to serve it soon.", "Je prépare le dîner et je vais le servir bientôt."],
      ["Explícamelo despacio, por favor; no me lo repitas rápido.", "اشرحه لي ببطء من فضلك؛ لا تكرره لي بسرعة.", "Positivo unido (explícamelo) vs. negativo delante (no me lo repitas).", "Explain it to me slowly, please; don't repeat it fast.", "Explique-le-moi lentement s'il te plaît ; ne me le répète pas vite."],
    ],
  },
  40: {
    arUsage:
      "• الضمائر الانعكاسية (me, te, se, nos, os, se) تعود على نفس الفاعل الذي يقوم بالفعل لنفسه (Me lavo las manos، Se peina).\n• في الجمع (nos, os, se) قد تفيد الصيغة معنى التبادل (recíproco) أي «بعضهما البعض» أو «بعضنا البعض»، ويمكن توضيح ذلك بإضافة el uno al otro أو mutuamente (Se escriben cada semana، Nos ayudamos mutuamente).\n• مع الفاعل غير الشخصي أو المبني للمجهول بضمير se لا يوجد شخص يقوم به على نفسه، بل تشير إلى تعميم الحدث.",
    esUsage:
      "• Valor reflexivo: el sujeto realiza y recibe la acción (Me miro al espejo; Se puso la chaqueta). Recuerda usar el artículo (no posesivo) con partes del cuerpo.\n• Valor recíproco (solo en plural: nos, os, se): dos o más personas intercambian la acción (Se abrazaron al llegar; Nos ayudamos siempre). Puede reforzarse con 'mutuamente' o 'el uno al otro'.",
    enUsage:
      "• Reflexive pronouns (me, te, se, nos, os, se) show the subject acts upon itself (Me ducho).\n• Plural pronouns (nos, os, se) also express reciprocal actions ('each other'): Nos entendemos bien, Se miraron.\n• Add 'mutuamente' or 'el uno al otro' to clarify reciprocity.",
    frUsage:
      "• Pronoms réfléchis (me, te, se, nos, os, se) : le sujet fait l'action sur lui-même.\n• Au pluriel (nos, os, se), valeur réciproque (« l'un l'autre ») : Se ayudan, Nos escribimos a menudo.",
    extraExamples: [
      ["Elena y Marcos se conocieron en la universidad y se escriben a diario.", "تعرفت إيلينا وماركوس في الجامعة ويتراسلان يومياً.", "Valor recíproco en plural: el uno al otro.", "Elena and Marcos met at university and write to each other daily.", "Elena et Marcos se sont rencontrés à l'université et s'écrivent chaque jour."],
      ["Antes de salir, me pongo el abrigo porque hace viento.", "قبل الخروج، أرتدي المعطف لأن الجو عاصف.", "Acción reflexiva sobre uno mismo (ponerse).", "Before going out, I put on my coat because it's windy.", "Avant de sortir, je mets mon manteau parce qu'il y a du vent."],
    ],
  },
  41: {
    arUsage:
      "• بعد معظم حروف الجر (para, por, de, a, en, sin, sobre, hacia) تتغيّر ضمائر الفاعل إلى mí (بنبرة!) و ti (بدون نبرة!) في المفرد الأول والثاني، بينما تبقى باقي الضمائر كما هي: él, ella, usted, nosotros, vosotros, ellos, ustedes.\n• مع حرف الجر con تتحد الصيغ لتصبح: conmigo (معي)، contigo (معك)، و consigo (مع نفسه/نفسها عند العودة على الفاعل).\n• استثناءات مهمة: بعد entre, según, menos, excepto, hasta نستخدم yo و tú وليس mí/ti (entre tú y yo، según yo، todos menos tú).",
    esUsage:
      "• Tras casi todas las preposiciones cambian solo 'yo' → mí (con tilde) y 'tú' → ti (sin tilde): para mí, sin ti, de usted, con ellos.\n• Con 'con' existen tres formas fusionadas obligatorias: conmigo, contigo, consigo (reflexivo).\n• Excepción clave: tras entre, según, menos, excepto, salvo y hasta se mantienen yo y tú: Entre tú y yo; Según tú.",
    enUsage:
      "• After prepositions, only yo → mí (with accent) and tú → ti (no accent) change; other pronouns stay the same.\n• Combine con + mí/ti/sí into conmigo, contigo, consigo.\n• Exception: after entre, según, menos, excepto, hasta, keep yo and tú (entre tú y yo).",
    frUsage:
      "• Après une préposition, seuls yo → mí (avec accent) et tú → ti (sans accent) changent.\n• Avec 'con', formes soudées : conmigo, contigo, consigo.\n• Exception : après entre, según, menos, excepto, hasta, on garde yo et tú.",
    extraExamples: [
      ["Entre tú y yo podemos terminar el proyecto hoy.", "بيني وبينك يمكننا إنهاء المشروع اليوم.", "Tras 'entre' se usan tú y yo (nunca *ti ni *mí).", "Between you and me we can finish the project today.", "Entre toi et moi, nous pouvons terminer le projet aujourd'hui."],
      ["¿Vienes conmigo al centro o prefieres ir con ellos?", "هل تأتي معي إلى وسط المدينة أم تفضل الذهاب معهم؟", "conmigo frente a con + ellos.", "Are you coming downtown with me or do you prefer going with them?", "Viens-tu avec moi au centre-ville ou préfères-tu y aller avec eux ?"],
    ],
  },
  42: {
    arUsage:
      "• يُستخدم الفعل ser للتعبير عن السمات الجوهرية والدائمة أو التعريفية:\n  1) الهوية والمهنة والجنسية والانتماء (Soy médico، Es de Chile).\n  2) الصفات الجوهرية والمادة والشكل واللون (La mesa es de madera، El coche es rojo).\n  3) الوقت والتاريخ والفصول والأسعار (Son las tres، Hoy es lunes، Es primavera).\n  4) مكان إقامة الفعاليات والأحداث (La fiesta es en mi casa — انتبه: للأحداث نستخدم ser وليس estar!).",
    esUsage:
      "• Usos fundamentales de 'ser':\n  1) Identidad, profesión, nacionalidad y origen (Soy estudiante, Somos de Colombia).\n  2) Características esenciales, materia y posesión (El anillo es de oro, Es muy paciente).\n  3) Hora, días, fechas y estaciones (Son las diez, Hoy es sábado).\n  4) Lugar de acontecimientos o eventos (La reunión es en el aula 4, El concierto será en el teatro).",
    enUsage:
      "• Use 'ser' for identity, profession, nationality, material, possession, telling time/dates, and the location of EVENTS (La boda es en Toledo).\n• Remember: people and physical objects are located with 'estar', but events happen with 'ser'.",
    frUsage:
      "• On emploie 'ser' pour l'identité, la profession, la nationalité, la matière, l'heure/date et le lieu d'un ÉVÉNEMENT (La reunión es en la sala 2).",
    extraExamples: [
      ["La conferencia de historia es en el auditorio principal.", "محاضرة التاريخ ستُقام في القاعة الرئيسية.", "Para el lugar de eventos se usa 'ser'.", "The history lecture is in the main auditorium.", "La conférence d'histoire a lieu dans l'auditorium principal."],
      ["Estas sillas son de madera y son muy resistentes.", "هذه الكراسي مصنوعة من الخشب ومتينة جداً.", "Material (de madera) y cualidad esencial.", "These chairs are made of wood and are very sturdy.", "Ces chaises sont en bois et sont très solides."],
      ["¿De dónde sois vosotros? — Somos de Valencia.", "من أين أنتم؟ — نحن من فالنسيا.", "Origen con 'ser de'.", "Where are you (plural) from? — We are from Valencia.", "D'où êtes-vous ? — Nous sommes de Valence."],
    ],
  },
  43: {
    arUsage:
      "• يُستخدم الفعل estar للحالات غير الدائمة، والمواقع، والنتائج:\n  1) تحديد الموقع الجغرافي أو المكاني للأشخاص والأشياء والأماكن الثابتة (حتى لو كانت دائمة! Madrid está en España، El banco está aquí).\n  2) الحالة الجسدية والنفسية والمزاجية المؤقتة (Estoy cansado، Estamos contentos).\n  3) الحالة الناتجة عن فعل أو تغيير (La puerta está abierta، El café está frío).\n  4) تكوين المضارع المستمر (estar + gerundio: Estoy estudiando) والتعبيرات الجاهزة (estar de acuerdo، estar de vacaciones).",
    esUsage:
      "• Usos fundamentales de 'estar':\n  1) Ubicación espacial de personas, cosas y lugares geográficos, aunque sea permanente (Lima está en Perú; Las llaves están en la mesa).\n  2) Estados físicos, anímicos o de salud (Está enferma, Estamos tranquilos).\n  3) Resultado de una acción o cambio (La tienda está cerrada, El vaso está roto).\n  4) Con gerundio para acciones en curso (Está lloviendo).",
    enUsage:
      "• Use 'estar' for location of people, objects, and places (even permanent geography: París está en Francia), temporary physical/emotional states, results of actions (está cerrado), and continuous tenses (estar + gerundio).",
    frUsage:
      "• On emploie 'estar' pour la localisation de personnes, objets et lieux géographiques (même permanents), les états physiques/émotionnels, le résultat d'une action (está abierto) et les temps continus.",
    extraExamples: [
      ["Sevilla está en el sur de España.", "تقع إشبيلية في جنوب إسبانيا.", "Ubicación geográfica fija siempre con 'estar'.", "Seville is in southern Spain.", "Séville est située dans le sud de l'Espagne."],
      ["La ventana está abierta porque hace calor.", "النافذة مفتوحة لأن الجو حار.", "Resultado/estado físico con 'estar'.", "The window is open because it is warm.", "La fenêtre est ouverte parce qu'il fait chaud."],
      ["¿Cómo estás hoy? — Estoy un poco cansado, pero contento.", "كيف حالك اليوم؟ — أنا متعب قليلاً، لكنني سعيد.", "Estado físico y anímico con 'estar'.", "How are you today? — I'm a bit tired, but happy.", "Comment vas-tu aujourd'hui ? — Je suis un peu fatigué, mais content."],
    ],
  },
  44: {
    arUsage:
      "• تتغيّر معنى عدة صفات جذرياً حسب استعمال ser أو estar:\n  - ser listo (ذكي) / estar listo (جاهز).\n  - ser bueno (طيب الخلق أو مفيد) / estar bueno (لذيذ الطعم أو بصحة جيدة).\n  - ser malo (شرير أو سيئ النوعية) / estar malo (مريض أو فاسد).\n  - ser aburrido (ممل) / estar aburrido (يشعر بالملل).\n  - ser rico (غني) / estar rico (شهي الطعم).\n  - ser verde (لونه أخضر) / estar verde (غير ناضج).",
    esUsage:
      "• Adjetivos que cambian de significado según el verbo:\n  - ser listo (inteligente) / estar listo (preparado).\n  - ser aburrido (que aburre) / estar aburrido (sentir aburrimiento).\n  - ser bueno (bondadoso o sano) / estar bueno (sano de salud o sabroso).\n  - ser malo (malvado) / estar malo (enfermo o estropeado).\n  - ser rico (tener dinero) / estar rico (delicioso).\n  - ser vivo (astuto) / estar vivo (con vida).",
    enUsage:
      "• Key meaning shifts between ser and estar:\n  - ser listo (clever) vs estar listo (ready)\n  - ser aburrido (boring) vs estar aburrido (bored)\n  - ser rico (wealthy) vs estar rico (delicious)\n  - ser malo (wicked/bad quality) vs estar malo (sick/spoiled).",
    frUsage:
      "• Adjectifs changeant de sens :\n  - ser listo (intelligent) / estar listo (prêt)\n  - ser aburrido (ennuyeux) / estar aburrido (s'ennuyer)\n  - ser rico (riche) / estar rico (délicieux)\n  - ser malo (méchant) / estar malo (malade/gâté).",
    extraExamples: [
      ["La paella que preparaste está muy rica.", "الباييلا التي أعددتها لذيذة جداً.", "estar rico = sabroso.", "The paella you made is very delicious.", "La paella que tu as préparée est très délicieuse."],
      ["La película es un poco aburrida y ya estoy aburrido.", "الفيلم ممل قليلاً وقد شعرتُ بالملل بالفعل.", "ser aburrido (cualidad) vs. estar aburrido (estado).", "The movie is a bit boring and I'm already bored.", "Le film est un peu ennuyeux et je m'ennuie déjà."],
      ["¿Ya están listos para salir? El taxi espera abajo.", "هل أنتم جاهزون للخروج؟ التاكسي ينتظر في الأسفل.", "estar listo = preparado.", "Are you ready to leave? The taxi is waiting downstairs.", "Êtes-vous prêts à partir ? Le taxi attend en bas."],
    ],
  },
  45: {
    arUsage:
      "• الفعل tener شاذ في الشخص الأول المفرد (tengo) ويتحول الجذر e → ie في (tienes, tiene, tienen)، بينما يبقى منتظماً مع nosotros و vosotros (tenemos, tenéis).\n• يُستخدم للتعبير عن العمر (Tengo veinte años — لا نستخدم ser للعمر!) وعن الأحاسيس والحاجات الجسدية في تعبيرات ثابتة: tener hambre، tener sed، tener frío، tener calor، tener sueño، tener miedo، tener razón، tener prisa، tener suerte.",
    esUsage:
      "• Conjugación en presente: tengo, tienes, tiene, tenemos, tenéis, tienen.\n• Expresa posesión (Tengo dos hermanos), edad (¿Cuántos años tienes?) y estados físicos o sensaciones mediante sustantivos: tener hambre, sed, frío, calor, sueño, miedo, prisa, cuidado, razón.\n• También forma la obligación personal: tener que + infinitivo (Tengo que estudiar).",
    enUsage:
      "• Irregular stem: tengo, tienes, tiene, tenemos, tenéis, tienen.\n• Used for possession, age (Tengo 25 años — never use ser!), and physical/mental states with nouns (tener hambre, sed, frío, calor, sueño, miedo, prisa, razón).\n• Also expresses obligation: tener que + infinitive.",
    frUsage:
      "• Conjugaison : tengo, tienes, tiene, tenemos, tenéis, tienen.\n• Exprime la possession, l'âge (Tengo 30 años) et les sensations (tener hambre, sed, frío, calor, sueño, miedo, prisa, razón).\n• Sert à l'obligation : tener que + infinitif.",
    extraExamples: [
      ["¿Cuántos años tiene tu hermano? — Tiene dieciocho años.", "كم عمر أخيك؟ — عمره ثمانية عشر عاماً.", "La edad siempre se expresa con tener.", "How old is your brother? — He is eighteen years old.", "Quel âge a ton frère ? — Il a dix-huit ans."],
      ["Tenemos mucha prisa porque el tren sale en cinco minutos.", "نحن مستعجلون جداً لأن القطار ينطلق خلال خمس دقائق.", "tener prisa (con adjetivo mucha, no *muy).", "We are in a big hurry because the train leaves in five minutes.", "Nous sommes très pressés parce que le train part dans cinq minutes."],
      ["Si tienes frío, cierra la puerta del balcón.", "إذا كنت تشعر بالبرد، أغلق باب الشرفة.", "Sensación física con tener frío.", "If you are cold, close the balcony door.", "Si tu as froid, ferme la porte du balcon."],
    ],
  },
  46: {
    arUsage:
      "• الصيغة hay لا تتغير أبداً للمفرد أو الجمع (Hay un libro / Hay muchos libros).\n• نستخدم hay فقط مع النكرات (un, una, unos, unas)، الأرقام (dos, cien)، كلمات الكمية (mucho, bastante)، أو الأسماء بدون أداة.\n• تحذير هام: لا يُستعمل hay أبداً مع أداة التعريف el/la/los/las أو أسماء العلم أو صفات الملكية! (لا تقل *Hay el libro بل Está el libro).",
    esUsage:
      "• 'Hay' es invariable tanto para singular como para plural (Hay una silla; Hay veinte sillas).\n• Solo se combina con indefinidos (un, unos, algún, ningún), numerales, cuantificadores (mucho, poco, bastante) o sustantivos sin artículo (Hay agua).\n• Nunca se usa con el/la/los/las, posesivos ni nombres propios (*Hay el museo es incorrecto).",
    enUsage:
      "• 'Hay' (there is / there are) is completely invariable for singular and plural.\n• Use it only with indefinite articles, numbers, quantifiers, or bare nouns (Hay un café, Hay mucha gente).\n• NEVER use hay with definite articles (el/la), possessives, or proper names.",
    frUsage:
      "• 'Hay' (« il y a ») est invariable au singulier comme au pluriel.\n• S'emploie uniquement avec indéfinis, nombres, quantifieurs ou noms sans article.\n• Jamais avec el/la, possessifs ou noms propres.",
    extraExamples: [
      ["¿Hay alguna farmacia abierta cerca de la plaza?", "هل توجد أي صيدلية مفتوحة قرب الساحة؟", "hay + indefinido (alguna).", "Is there any open pharmacy near the square?", "Y a-t-il une pharmacie ouverte près de la place ?"],
      ["En este edificio hay tres ascensores muy rápidos.", "في هذا المبنى توجد ثلاثة مصاعد سريعة جداً.", "Invariable aunque el nombre sea plural (tres ascensores).", "In this building there are three very fast elevators.", "Dans ce bâtiment il y a trois ascenseurs très rapides."],
      ["Hoy no hay nada en la nevera; tenemos que ir al supermercado.", "اليوم لا يوجد شيء في الثلاجة؛ علينا الذهاب للسوبرماركت.", "hay + pronombre indefinido negativo nada.", "Today there is nothing in the fridge; we have to go to the supermarket.", "Aujourd'hui il n'y a rien dans le frigo ; nous devons aller au supermarché."],
    ],
  },
  47: {
    arUsage:
      "• خلاصة المقارنة بين hay و está/están:\n  - نستخدم hay للسؤال عن وجود شيء غير معروف للمستمع أو تقديمه لأول مرة (¿Hay un banco por aquí? / Hay dos hoteles en esta calle).\n  - نستخدم está / están للسؤال عن مكان شيء معروف ومحدد (بأداة التعريف، صفة الملكية، الإشارة، أو اسم علم): ¿Dónde está el banco? / Mis llaves están en el bolso / ¿Está Ana en casa?",
    esUsage:
      "• Contraste esencial de existencia frente a ubicación:\n  - 'Hay' presenta la existencia de algo nuevo o indeterminado (un, dos, muchos, nadie, algo): ¿Hay un cajero cerca?\n  - 'Está / están' sitúa algo ya determinado o conocido (el/la, mi/tu, este/ese, nombres propios): El cajero está en aquella esquina; Mis libros están en la mochila.",
    enUsage:
      "• Existence vs. Specific Location:\n  - Use 'hay' for non-specific items (un, muchos, algo): ¿Hay un hospital aquí?\n  - Use 'está/están' for specific, known items (el/la, mi, este, proper names): El hospital está en la avenida Norte.",
    frUsage:
      "• Existence vs localisation précise :\n  - 'Hay' avec indéfinis ou noms non identifiés (¿Hay un café?).\n  - 'Está/están' avec définis, possessifs, démonstratifs ou noms propres (El café está allí).",
    extraExamples: [
      ["¿Dónde está la estación de tren? — Está al final de esta avenida.", "أين محطة القطار؟ — تقع في نهاية هذا الشارع.", "Objeto determinado (la estación) → está.", "Where is the train station? — It's at the end of this avenue.", "Où est la gare ? — Elle est au bout de cette avenue."],
      ["En mi barrio hay una librería pequeña; la librería está frente al parque.", "في حيي توجد مكتبة صغيرة؛ المكتبة تقع مقابل الحديقة.", "1.ª mención indeterminada (hay) → 2.ª mención conocida (está).", "In my neighborhood there is a small bookstore; the bookstore is across from the park.", "Dans mon quartier il y a une petite librairie ; la librairie est en face du parc."],
      ["¿Están tus hermanos en Madrid todavía?", "هل إخوتك في مدريد ما زالوا هناك؟", "Personas conocidas (tus hermanos) en plural → están.", "Are your siblings still in Madrid?", "Tes frères et sœurs sont-ils encore à Madrid ?"],
    ],
  },
  48: {
    arUsage:
      "• الأفعال القياسية في المضارع تنتمي إلى ثلاث مجموعات حسب نهاية المصدر: -ar، -er، -ir.\n• لاحظ التطابق في المخاطب والمفرد الغائب: نهايتا -er و -ir متشابهتان تماماً باستثناء صيغتي nosotros (-emos / -imos) و vosotros (-éis / -ís).\n• ضمير الفاعل يُحذف غالباً لأن النهايات واضحة (Trabajo، Comemos، Viven).",
    esUsage:
      "• Las tres conjugaciones regulares en presente:\n  - -ar: -o, -as, -a, -amos, -áis, -an.\n  - -er: -o, -es, -e, -emos, -éis, -en.\n  - -ir: -o, -es, -e, -imos, -ís, -en.\n• Fíjate en que -er e -ir solo se diferencian en nosotros (-emos/-imos) y vosotros (-éis/-ís).",
    enUsage:
      "• Regular present tense endings depend on -ar, -er, or -ir.\n• Notice -er and -ir verbs share identical endings except in nosotros (-emos vs -imos) and vosotros (-éis vs -ís).\n• Use present tense for habits, current facts, and general truths.",
    frUsage:
      "• Les trois groupes réguliers au présent (-ar, -er, -ir).\n• Les terminaisons de -er et -ir sont identiques sauf à nosotros (-emos/-imos) et vosotros (-éis/-ís).",
    extraExamples: [
      ["Los domingos desayunamos juntos y leemos el periódico.", "أيام الأحد نفطر معاً ونقرأ الصحيفة.", "1.ª persona plural: -amos (-ar) y -emos (-er).", "On Sundays we have breakfast together and read the newspaper.", "Le dimanche nous prenons le petit déjeuner ensemble et lisons le journal."],
      ["¿A qué hora abren las tiendas y cierras tú la oficina?", "في أي ساعة تفتح المتاجر ومتى تغلق المكتب؟", "abrir (-ir → abren) y cerrar (-ar).", "What time do the shops open and when do you close the office?", "À quelle heure ouvrent les magasins et fermes-tu le bureau ?"],
      ["Mi hermana vive en Bilbao y estudia arquitectura.", "أختي تسكن في بلباو وتدرس الهندسة المعمارية.", "3.ª persona singular de vivir (-ir) y estudiar (-ar).", "My sister lives in Bilbao and studies architecture.", "Ma sœur habite à Bilbao et étudie l'architecture."],
    ],
  },
  49: {
    arUsage:
      "• في أفعال تغيّر حرف العلّة في الجذر، يحدث التغيير فقط في الضمائر الأربعة داخل «شكل الحذاء» (yo, tú, él, ellos) بينما يظل الجذر أصلياً في nosotros و vosotros (quiero / queremos، puedo / podemos، pido / pedimos).\n• هناك أربعة أنماط رئيسية:\n  1) e → ie (querer, pensar, empezar, cerrar).\n  2) o → ue (poder, volver, dormir, costar) و u → ue (jugar).\n  3) e → i (pedir, servir, repetir, seguir).\n  4) الأفعال المنتهية بـ -uir تضيف y (construir → construyo, construyes).",
    esUsage:
      "• Verbos con cambio vocálico en la raíz ('verbo bota'): cambian yo, tú, él/ella/usted y ellos/ellas/ustedes; nunca cambian nosotros ni vosotros (duermo / dormimos).\n• Cuatro grupos:\n  - e → ie: cerrar, empezar, entender, preferir, sentir.\n  - o → ue (y u → ue): contar, recordar, encontrar, dormir, jugar.\n  - e → i: pedir, servir, vestir, repetir.\n  - -uir añaden 'y': construir → construyo, incluir → incluye.",
    enUsage:
      "• Stem-changing verbs ('boot verbs') change in yo, tú, él/ella/ud., and ellos/as/uds., while nosotros and vosotros stay regular (prefiero / preferimos).\n• Four patterns: e→ie (querer), o→ue / u→ue (poder, jugar), e→i (pedir), and -uir → -uy- (construyo).",
    frUsage:
      "• Verbes à diphtongue ou affaiblissement : le radical change à yo, tú, él, ellos mais reste intact à nosotros et vosotros.\n• Modèles : e→ie (querer), o→ue (poder), u→ue (jugar), e→i (pedir), -uir→-uy- (construyo).",
    extraExamples: [
      ["Nosotros preferimos salir ahora, pero ellos prefieren esperar.", "نحن نفضل الخروج الآن، أما هم فيفضلون الانتظار.", "nosotros conserva la e (preferimos); ellos diptonga (prefieren).", "We prefer to leave now, while they prefer to wait.", "Nous préférons sortir maintenant, mais eux préfèrent attendre."],
      ["¿Cuánto cuestan estas entradas y a qué hora empieza la obra?", "كم تكلف هذه التذاكر وفي أي ساعة تبدأ المسرحية؟", "costar (o→ue) y empezar (e→ie).", "How much do these tickets cost and what time does the play start?", "Combien coûtent ces billets et à quelle heure commence la pièce ?"],
      ["El camarero siempre sirve el café caliente y pide permiso.", "النادل يقدم القهوة ساخنة دائماً ويستأذن.", "servir y pedir (e→i).", "The waiter always serves the coffee hot and asks politely.", "Le serveur sert toujours le café chaud et demande poliment."],
    ],
  },
  50: {
    arUsage:
      "• يشمل هذا الدرس نوعين من الشواذ:\n  1) أفعال تشذ في ضمير yo فقط وتبقى منتظمة في الباقي: hacer → hago، poner → pongo، salir → salgo، traer → traigo، saber → sé، ver → veo، dar → doy؛ والأفعال المنتهية بـ -cer/-cir مسبوقة بحرف علّة تأخذ -zco (conocer → conozco، traducir → traduzco).\n  2) أفعال تجمع بين شذوذ yo وتغيّر الجذر: decir → digo / dices؛ venir → vengo / vienes؛ oír → oigo / oyes؛ وفعل ir الشاذ كلياً: voy, vas, va, vamos, vais, van.",
    esUsage:
      "• Grupo 1 (solo irregulares en 'yo'): pongo, salgo, hago, valgo, caigo, traigo, doy, sé, veo; los acabados en vocal + -cer/-cir toman -zco (conozco, parezco, conduzco).\n• Grupo 2 (yo irregular + raíz): digo/dices, vengo/vienes, oigo/oyes.\n• Verbo 'ir' totalmente irregular: voy, vas, va, vamos, vais, van (suele llevar preposición 'a').",
    enUsage:
      "• Verbs irregular ONLY in yo: hago, pongo, salgo, traigo, sé, veo, doy, conozco, traduzco.\n• Verbs irregular in yo plus stem changes: decir (digo, dices), venir (vengo, vienes), oír (oigo, oyes).\n• Completely irregular: ir (voy, vas, va, vamos, vais, van).",
    frUsage:
      "• Irréguliers uniquement à yo : hago, pongo, salgo, traigo, sé, veo, doy, conozco, traduzco.\n• Irréguliers à yo + radical : decir (digo/dices), venir (vengo/vienes), oír (oigo/oyes).\n• Irrégulier complet : ir (voy, vas, va, vamos, vais, van).",
    extraExamples: [
      ["Conozco muy bien el barrio, pero no sé dónde está la farmacia.", "أعرف الحي جيداً، لكنني لا أعرف أين تقع الصيدلية.", "conocer → conozco; saber → sé (solo irregulares en yo).", "I know the neighborhood very well, but I don't know where the pharmacy is.", "Je connais très bien le quartier, mais je ne sais pas où est la pharmacie."],
      ["¿Qué haces? — Pongo la mesa y luego salgo a comprar pan.", "ماذا تفعل؟ — أرتب الطاولة ثم أخرج لشراء الخبز.", "hacer → hago; poner → pongo; salir → salgo.", "What are you doing? — I'm setting the table and then going out to buy bread.", "Que fais-tu ? — Je mets la table puis je sors acheter du pain."],
      ["Mis primos vienen hoy en tren y traen dulces de Toledo.", "أبناء عمي سيأتون اليوم بالقطار ويجلبون حلويات من طليطلة.", "venir (vienen) y traer (traen).", "My cousins are coming today by train and bringing sweets from Toledo.", "Mes cousins viennent aujourd'hui en train et apportent des douceurs de Tolède."],
    ],
  },
  51: {
    arUsage:
      "• لا يقتصر المضارع الإخباري على الحاضر فقط، بل يُستعمل في أربع وظائف عملية شائعة:\n  1) المستقبل المخطط والقريب مع مؤشر زمني: Mañana salgo de viaje، El lunes tenemos examen.\n  2) الحقائق العلمية والعامة والوصفات: El agua hierve a 100 grados.\n  3) الطلبات والتعليمات والأوامر اللطيفة: ¿Me pasas el agua, por favor?\n  4) المضارع التاريخي لسرد أحداث ماضية بحيوية: En 1492 llega a América...",
    esUsage:
      "• Usos especiales del presente:\n  1) Presente con valor de futuro (planes confirmados + marcador temporal): El mes que viene empiezo un curso.\n  2) Verdades universales o descripciones permanentes: La Tierra gira alrededor del Sol.\n  3) Peticiones corteses o instrucciones cotidianas: ¿Me abres la puerta? / Sigues recto y giras a la derecha.\n  4) Presente histórico para acercar hechos pasados.",
    enUsage:
      "• Beyond present habits, the present tense expresses:\n  1) Scheduled near-future plans (Mañana ceno con Ana).\n  2) Universal truths (El sol sale por el este).\n  3) Polite requests and directions (¿Me ayudas? / Doblas a la izquierda).\n  4) Historical present in biographies/stories.",
    frUsage:
      "• Emplois spéciaux du présent :\n  1) Futur proche programmé (Mañana salimos temprano).\n  2) Vérités générales (Dos y dos son cuatro).\n  3) Demandes polies ou itinéraires.\n  4) Présent historique.",
    extraExamples: [
      ["El próximo viernes volamos a Buenos Aires por la noche.", "الجمعة القادمة نسافر جواً إلى بوينس آيرس ليلاً.", "Presente con marcador futuro (el próximo viernes).", "Next Friday we fly to Buenos Aires at night.", "Vendredi prochain, nous prenons l'avion pour Buenos Aires le soir."],
      ["¿Me dejas tu bolígrafo un segundo, por favor?", "هل تعيرني قلمك لثانية من فضلك؟", "Presente usado para pedir un favor con cortesía.", "Can you lend me your pen for a second, please?", "Tu me prêtes ton stylo une seconde, s'il te plaît ?"],
      ["El agua se congela a cero grados centígrados.", "يتجمد الماء عند درجة الصفر المئوية.", "Verdad científica universal en presente.", "Water freezes at zero degrees Celsius.", "L'eau gèle à zéro degré Celsius."],
    ],
  },
  52: {
    arUsage:
      "• للتعبير عن حدث بدأ في الماضي وما زال مستمراً حتى لحظة الكلام، نستخدم المضارع مع ثلاث صيغ رئيسية:\n  1) desde + نقطة بداية محددة (تاريخ، سنة، شهر، حدث): Estudio español desde octubre / desde que llegué.\n  2) desde hace + مدة زمنية: Trabaja aquí desde hace cinco años.\n  3) llevo / lleva... + مدة + gerundio أو sin + infinitivo: Llevo dos horas esperando / Llevo tres meses sin fumar.\n• للسؤال نستخدم: ¿Desde cuándo...? أو ¿Cuánto tiempo hace que...?",
    esUsage:
      "• Estructuras para acciones iniciadas en el pasado que continúan en el presente:\n  - Verbo en presente + desde + momento preciso (desde 2018, desde el lunes, desde que era niño).\n  - Verbo en presente + desde hace + cantidad de tiempo (desde hace tres semanas).\n  - Hace + cantidad de tiempo + que + verbo en presente (Hace dos años que vivo aquí).\n  - Llevar + cantidad de tiempo + gerundio / sin + infinitivo (Llevamos horas estudiando).",
    enUsage:
      "• Actions that started in the past and continue now use the PRESENT tense (unlike English 'have been doing'):\n  - desde + starting point (desde 2020)\n  - desde hace + duration (desde hace un año)\n  - hace + duration + que + present\n  - llevar + duration + gerundio (Llevo una hora esperando).",
    frUsage:
      "• Pour une action commencée dans le passé qui dure encore, on utilise le PRÉSENT :\n  - desde + point de départ (desde enero)\n  - desde hace + durée (desde hace dos años)\n  - llevar + durée + gérondif.",
    extraExamples: [
      ["Llevo veinte minutos esperando el autobús en esta parada.", "أنتظر الحافلة في هذه المحطة منذ عشرين دقيقة.", "llevar + duración + gerundio.", "I have been waiting for the bus at this stop for twenty minutes.", "J'attends le bus à cet arrêt depuis vingt minutes."],
      ["¿Desde cuándo estudias español? — Desde hace dos años.", "منذ متى وأنت تدرس الإسبانية؟ — منذ سنتين.", "desde cuándo (punto inicial) / desde hace (duración).", "Since when have you been studying Spanish? — For two years.", "Depuis quand étudies-tu l'espagnol ? — Depuis deux ans."],
    ],
  },
  53: {
    arUsage:
      "• الأفعال الضميرية (مثل levantarse, ducharse, acostarse, llamarse) تتطلب دائماً ضمير المطابقة (me, te, se, nos, os, se) موافقاً للفاعل.\n• لا تتغير تصاريف الفعل نفسه (فعل levantar يتصرف كأي فعل -ar)، ويأتي الضمير قبل الفعل المصرّف (Me acuesto temprano).\n• عندما يأتي المصدر بعد فعل آخر يتطابق الضمير مع الفاعل أيضاً: Quiero ducharme / Me quiero duchar.",
    esUsage:
      "• Los verbos pronominales llevan siempre un pronombre átono concordado con el sujeto (yo me, tú te, él/usted se, nosotros nos, vosotros os, ellos/ustedes se).\n• Muchos describen rutinas diarias (despertarse, levantarse, vestirse, acostarse) o cambios de estado (enfadarse, alegrarse, dormirse).\n• Con otro verbo delante: Debes acostarte pronto = Te debes acostar pronto.",
    enUsage:
      "• Pronominal verbs always pair with me, te, se, nos, os, se matching the subject.\n• Very common for daily routines (despertarse, ducharse, acostarse) and emotional changes (enfadarse, alegrarse).\n• With infinitives, the pronoun can attach to the end or precede the first verb.",
    frUsage:
      "• Les verbes pronominaux s'emploient avec me, te, se, nos, os, se accordés au sujet.\n• Fréquents pour la routine (levantarse, acostarse) et les changements d'état (enfadarse).\n• Devant un infinitif : Me voy a duchar / Voy a ducharme.",
    extraExamples: [
      ["Los fines de semana nos levantamos más tarde y desayunamos tranquilos.", "في عطلة نهاية الأسبوع نستيقظ متأخرين قليلاً ونفطر بهدوء.", "nos levantamos (1.ª persona plural).", "On weekends we get up later and have breakfast calmly.", "Le week-end nous nous levons plus tard et déjeunons tranquillement."],
      ["¿A qué hora te acuestas normalmente entre semana?", "في أي ساعة تنام عادةً خلال أيام الأسبوع؟", "acostarse (o→ue) con pronombre te.", "What time do you usually go to bed on weekdays?", "À quelle heure te couches-tu d'habitude en semaine ?"],
      ["Voy a ducharme antes de salir para el trabajo.", "سأستحم قبل الخروج إلى العمل.", "Pronombre me unido al infinitivo tras ir a.", "I'm going to take a shower before leaving for work.", "Je vais prendre une douche avant de partir au travail."],
    ],
  },
  54: {
    arUsage:
      "• كثير من الأفعال يتغيّر معناها تماماً مع se أو بدونها:\n  - lavar (يغسل شيئاً آخر: Lavo el coche) / lavarse (يغسل نفسه: Me lavo la cara).\n  - dormir (ينام: Duermo 8 horas) / dormirse (يغفو / يبدأ النوم: Me dormí en el sofá).\n  - ir (يذهب إلى مكان: Voy al centro) / irse (يغادر المكان: Me voy ya).\n  - poner (يضع شيئاً) / ponerse (يرتدي أو يتحوّل حاله: Se puso nervioso).\n  - acordar (يتفق) / acordarse de (يتذكر).",
    esUsage:
      "• Contraste de significado con o sin pronombre:\n  - lavar (algo/a alguien) vs. lavarse (a uno mismo); acostar (al niño) vs. acostarse.\n  - dormir (estar durmiendo) vs. dormirse (quedarse dormido).\n  - ir (dirigirse a un destino) vs. irse (marcharse de un lugar).\n  - quedar (acordar cita o permanecer) vs. quedarse (permanecer voluntariamente en un sitio).\n  - probar (catar) vs. probarse (una prenda).",
    enUsage:
      "• Adding me/te/se often changes action direction or nuance:\n  - lavar (wash something) vs lavarse (wash oneself)\n  - dormir (sleep) vs dormirse (fall asleep)\n  - ir (go to a place) vs irse (leave)\n  - probar (taste/try) vs probarse (try on clothes).",
    frUsage:
      "• Le pronom modifie le sens du verbe :\n  - lavar (laver quelque chose) vs lavarse (se laver)\n  - dormir (dormir) vs dormirse (s'endormir)\n  - ir (aller quelque part) vs irse (partir, s'en aller).",
    extraExamples: [
      ["Ya es tarde; me voy a casa porque mañana madrugo.", "لقد تأخر الوقت؛ سأغادر إلى البيت لأنني سأستيقظ باكراً غداً.", "irse = marcharse del lugar actual.", "It's late already; I'm leaving for home because I get up early tomorrow.", "Il est déjà tard ; je rentre chez moi car demain je me lève tôt."],
      ["Mi hijo siempre duerme bien, pero anoche se durmió muy tarde.", "ابني ينام جيداً دائماً، لكنه غفا متأخراً الليلة الماضية.", "dormir (acción general) vs. dormirse (inicio del sueño).", "My son always sleeps well, but last night he fell asleep very late.", "Mon fils dort toujours bien, mais hier soir il s'est endormi très tard."],
      ["¿Te importa probar la sopa mientras me pruebo esta chaqueta?", "هل تمانع في تذوق الحساء بينما أجرب هذه السترة؟", "probar (comida) vs. probarse (ropa).", "Do you mind tasting the soup while I try on this jacket?", "Veux-tu goûter la soupe pendant que j'essaie cette veste ?"],
    ],
  },
  55: {
    arUsage:
      "• أفعال مثل gustar, encantar, interesar, parecer, doler, faltar, quedar تعمل بطريقة معكوسة: «الشيء» هو الفاعل فيتبع الفعلُ هذا الشيءَ (مفرد أو جمع)، والشخص المتأثر يُعبَّر عنه بالضمير غير المباشر (me, te, le, nos, os, les).\n• لذلك نستخدم gusta مع الاسم المفرد أو مع الفعل في المصدر (Me gusta leer y viajar — حتى لو تعددت الأفعال بالمصدر!)، ونستخدم gustan مع الاسم الجمع فقط (Me gustan las frutas).\n• للتأكيد أو المقارنة نبدأ بـ A mí / A ti / A él / A nosotros: A mí me gusta, pero a ella no le gusta.",
    esUsage:
      "• En verbos tipo 'gustar' (encantar, interesar, doler, importar, faltar, apetecer), el verbo concuerda con la cosa o actividad:\n  - 3.ª persona singular (gusta, duele) con sustantivo singular O con infinitivos (Me gusta nadar y correr).\n  - 3.ª persona plural (gustan, duelen) con sustantivos en plural (Me duelen los pies).\n• La persona lleva pronombre indirecto (me, te, le...) y refuerzo opcional con 'a': A nosotros nos encanta el cine.",
    enUsage:
      "• With gustar-type verbs (encantar, doler, interesar, faltar), the verb agrees with what is liked/hurting:\n  - Singular verb (gusta) with singular nouns OR infinitives (even multiple infinitives!).\n  - Plural verb (gustan) only with plural nouns.\n• Use a mí / a ti / a Carlos for emphasis or clarity with le/les.",
    frUsage:
      "• Avec gustar, encantar, doler, interesar, le verbe s'accorde avec la chose aimée :\n  - Singulier (gusta) devant un nom singulier OU des infinitifs.\n  - Pluriel (gustan) devant un nom pluriel.\n• Renforcement facultatif : A mí me gusta / A Ana le encanta.",
    extraExamples: [
      ["A mis hijos les encantan los animales y les gusta mucho dibujar.", "أطفالي يحبون الحيوانات كثيراً ويحبون الرسم كثيراً.", "les encantan (plural: los animales) / les gusta (infinitivo: dibujar).", "My children love animals and really like drawing.", "Mes enfants adorent les animaux et aiment beaucoup dessiner."],
      ["¿Te duelen las piernas después de correr tanto?", "هل تؤلمك ساقاك بعد الجري كل هذه المسافة؟", "duelen concuerda con 'las piernas' (plural).", "Do your legs hurt after running so much?", "Est-ce que tes jambes te font mal après avoir tant couru ?"],
      ["Nos falta tiempo para visitar todos los museos.", "ينقصنا الوقت لزيارة جميع المتاحف.", "faltar funciona igual que gustar.", "We lack time to visit all the museums.", "Il nous manque du temps pour visiter tous les musées."],
    ],
  },
  56: {
    arUsage:
      "• يتكون المضارع المستمر من تصريف estar في المضارع + صيغة الاستمرار (gerundio): أفعال -ar تأخذ -ando (hablando)، وأفعال -er/-ir تأخذ -iendo (comiendo, viviendo).\n• أفعال شاذة شائعة في gerundio:\n  - تغيّر e→i: diciendo, pidiendo, sirviendo, viniendo.\n  - تغيّر o→u: durmiendo, muriendo, pudiendo.\n  - عند التقاء الصوائت تتحوّل i إلى y: leyendo, oyendo, construyendo, yendo.\n• يُستخدم حصراً للأحداث الجارية الآن في لحظة الكلام أو خلال فترة مؤقتة راهنة (ولا يُستخدم للمستقبل في الإسبانية مثل الإنجليزية!).",
    esUsage:
      "• Formación: presente de estar + gerundio (-ando para -ar; -iendo para -er/-ir).\n• Gerundios irregulares importantes:\n  - e → i: pidiendo, diciendo, sintiendo, viniendo.\n  - o → u: durmiendo, muriendo.\n  - Vocal + -er/-ir → -yendo: leyendo, oyendo, trayendo, yendo (de ir).\n• Indica acción en pleno desarrollo en el momento presente o etapa actual (no se usa para planes futuros: nunca *Mañana estoy viajando).",
    enUsage:
      "• Form with present of estar + gerundio (-ando / -iendo).\n• Irregular gerunds: e→i (pidiendo, diciendo), o→u (durmiendo), and -yendo after vowels (leyendo, oyendo, yendo).\n• Unlike English, Spanish NEVER uses estar + gerundio for future plans — only for actions happening right now or temporarily in progress.",
    frUsage:
      "• Formation : estar au présent + gérondif (-ando / -iendo).\n• Irréguliers : pidiendo, diciendo, durmiendo, leyendo, oyendo, yendo.\n• Exprime une action en cours d'accomplissement maintenant (jamais pour le futur).",
    extraExamples: [
      ["¡Silencio! El bebé está durmiendo ahora mismo.", "هدوء! الطفل ينام الآن في هذه اللحظة.", "Gerundio irregular de dormir → durmiendo.", "Quiet! The baby is sleeping right now.", "Silence ! Le bébé dort en ce moment même."],
      ["¿Qué estás leyendo últimamente? — Estoy leyendo una novela histórica.", "ماذا تقرأ مؤخراً؟ — أقرأ رواية تاريخية.", "leer → leyendo (con y).", "What have you been reading lately? — I'm reading a historical novel.", "Que lis-tu ces derniers temps ? — Je lis un roman historique."],
      ["Los vecinos están construyendo un jardín en la terraza.", "الجيران يبنون حديقة على السطح.", "construir → construyendo.", "The neighbors are building a garden on the terrace.", "Les voisins sont en train de construire un jardin sur la terrasse."],
    ],
  },
  57: {
    arUsage:
      "• المضارع البسيط (hago) يعبّر عن العادات المتكررة (siempre, todos los días)، الحقائق العامة، أو خطط المستقبل المؤكدة (Mañana viajo)، وكذلك مع أفعال الحالات والمشاعر التي نادراً ما تأتي مستمرة (ser, tener, saber, querer, gustar).\n• المضارع المستمر (estoy haciendo) يصف الحدث الذي يقع تحديداً في لحظة الكلام أو كاستثناء مؤقت هذه الأيام (Normalmente voy en metro, pero hoy estoy yendo a pie).",
    esUsage:
      "• Contraste claro:\n  - Presente simple: hábitos, rutinas (todos los días, normalmente), verdades permanentes y estados (sé, tengo, prefiero) o futuro cercano.\n  - Estar + gerundio: acción en curso ahora mismo (ahora, en este momento) o situación temporal pasajera (esta semana estoy trabajando desde casa).\n• Verbos de estado como ser, saber, conocer, amar o gustar casi nunca van en gerundio.",
    enUsage:
      "• Simple present: habits, general truths, scheduled future, and stative verbs (saber, tener, gustar, querer).\n• Estar + gerundio: action visibly in progress right now or a temporary current phase (Esta semana estoy viviendo con mi tía).",
    frUsage:
      "• Présent simple : habitudes, vérités générales, futur proche, verbes d'état (saber, tener, gustar).\n• Estar + gérondif : action en train de se dérouler maintenant ou situation temporaire.",
    extraExamples: [
      ["Normalmente ceno a las ocho, pero hoy estoy cenando más tarde.", "عادةً أتعشى في الثامنة، لكنني اليوم أتعشى متأخراً.", "Hábito (presente) frente a excepción en curso (estar + gerundio).", "Normally I have dinner at eight, but today I am having dinner later.", "D'habitude je dîne à huit heures, mais aujourd'hui je dîne plus tard."],
      ["Ahora mismo no puedo hablar porque estoy conduciendo.", "في هذه اللحظة لا أستطيع التحدث لأنني أقود السيارة.", "poder (estado) en simple; conducir (acción en curso) en gerundio.", "Right now I can't talk because I'm driving.", "En ce moment je ne peux pas parler parce que je suis en train de conduire."],
      ["¿Por qué llevas paraguas si no está lloviendo?", "لماذا تحمل مظلة إذا كانت لا تمطر الآن؟", "llevar (estado/prenda) frente a llover (acción puntual en curso).", "Why are you carrying an umbrella if it's not raining?", "Pourquoi portes-tu un parapluie s'il ne pleut pas ?"],
    ],
  },
  58: {
    arUsage:
      "• الماضي البسيط (Pretérito indefinido) يعبّر عن أحداث مكتملة ومنتهية في زمن ماضٍ منغلق مثل: ayer, anoche, la semana pasada, el año pasado, en 2020.\n• لاحظ تطابق صيغة nosotros في أفعال -ar و -ir مع المضارع (trabajamos، vivimos)، ويُفهم الزمن من السياق أو الظرف الزمني.\n• تنبيه إملائي في ضمير yo لأفعال -ar: c → qu (buscar → busqué)، g → gu (llegar → llegué)، z → c (empezar → empecé) للحفاظ على النطق.",
    esUsage:
      "• Terminaciones regulares:\n  - -ar: -é, -aste, -ó, -amos, -asteis, -aron.\n  - -er / -ir: -í, -iste, -ió, -imos, -isteis, -ieron.\n• Marcadores típicos: ayer, anteayer, anoche, el lunes pasado, hace dos días, en 2015.\n• Cambios ortográficos en 'yo' (-ar): -car → -qué (toqué), -gar → -gué (jugué), -zar → -cé (comencé). ¡Atención a la tilde obligatoria en 1.ª y 3.ª singular (hablé / habló)!",
    enUsage:
      "• Used for completed past actions in finished time frames (ayer, el año pasado, en 2019).\n• Accent marks are vital on 1st and 3rd person singular (hablé vs hable; habló vs hablo).\n• Spelling shifts only in 'yo' for -car (busqué), -gar (llegué), and -zar (empecé).",
    frUsage:
      "• Exprime des actions achevées dans un passé révolu (ayer, en 2020, el mes pasado).\n• L'accent écrit est indispensable à la 1re et 3e pers. du sing. (trabajé / trabajó).\n• Changements orthographiques à 'yo' : -car→-qué, -gar→-gué, -zar→-cé.",
    extraExamples: [
      ["Ayer llegué temprano a la oficina y empecé el informe.", "أمس وصلتُ مبكراً إلى المكتب وبدأتُ التقرير.", "Cambios ortográficos en yo: llegar → llegué; empezar → empecé.", "Yesterday I arrived early at the office and started the report.", "Hier je suis arrivé tôt au bureau et j'ai commencé le rapport."],
      ["La semana pasada comimos en un restaurante nuevo y nos encantó.", "الأسبوع الماضي أكلنا في مطعم جديد وأعجبنا كثيراً.", "comimos (nosotros) y encantó (3.ª singular con tilde).", "Last week we ate at a new restaurant and loved it.", "La semaine dernière nous avons mangé dans un nouveau restaurant et cela nous a ravis."],
      ["¿Cuánto tiempo viviste en Valencia antes de mudarte?", "كم من الوقت عشتَ في فالنسيا قبل الانتقال؟", "Acción acabada en el pasado (viviste).", "How long did you live in Valencia before moving?", "Combien de temps as-tu vécu à Valence avant de déménager ?"],
    ],
  },
  59: {
    arUsage:
      "• ينقسم شذوذ الماضي البسيط إلى مجموعات واضحة:\n  1) مجموعة الجذر القوي بدون نبرات مكتوبة (-e, -iste, -o, -imos, -isteis, -ieron/-eron): tener (tuv-), estar (estuv-), poder (pud-), poner (pus-), saber (sup-), hacer (hic-/hizo), querer (quis-), venir (vin-), decir (dij- → dijeron), traer (traj- → trajeron).\n  2) فعل ser وفعل ir لهما نفس التصريف تماماً: fui, fuiste, fue, fuimos, fuisteis, fueron.\n  3) في الشخص الثالث (-ó / -ieron) لأفعال -ir التي يتغير جذرها: e→i (pidió, pidieron) و o→u (durmió, durmieron)؛ وبعد حرف علّة تصبح -ió → -yó (leyó, leyeron، oyó, oyeron).",
    esUsage:
      "• Pretéritos graves sin tilde (-e, -iste, -o, -imos, -isteis, -ieron): tuve, estuve, pude, puse, supe, hice (3.ª hizo), quise, vine; los de raíz en -j (dije, traje, conduje) pierden la 'i' en 3.ª plural: dijeron, trajeron.\n• 'Ser' e 'ir' son idénticos: fui, fuiste, fue, fuimos, fuisteis, fueron.\n• En 3.ª persona de verbos en -ir con cambio vocálico: e→i (sintió/sintieron) y o→u (murió/murieron). Con vocal previa: leyó/leyeron, construyó/construyeron.",
    enUsage:
      "• Strong-stem irregulars take NO accent marks (tuve, pude, puse, hice/hizo, quise, vine, dije/dijeron, traje/trajeron).\n• Ser and ir share identical forms: fui, fuiste, fue, fuimos, fuisteis, fueron.\n• Stem-changing -ir verbs change only in 3rd person (pidió/pidieron, durmió/durmieron); vowel+er/ir verbs change i→y in 3rd person (leyó/leyeron).",
    frUsage:
      "• Radicaux irréguliers forts SANS accent écrit (tuve, pude, hice/hizo, vine, dije/dijeron).\n• Ser et ir sont identiques : fui, fuiste, fue, fuimos, fuisteis, fueron.\n• Verbes en -ir à changement : 3e pers. uniquement (pidió, durmió) ; après voyelle : leyó/leyeron.",
    extraExamples: [
      ["Anoche no pude salir porque tuve mucho trabajo.", "الليلة الماضية لم أستطع الخروج لأنني كنت منشغلاً جداً بالعمل.", "poder → pude; tener → tuve (sin tilde).", "Last night I couldn't go out because I had a lot of work.", "Hier soir je n'ai pas pu sortir parce que j'avais beaucoup de travail."],
      ["El año pasado fuimos a Granada y el viaje fue inolvidable.", "في العام الماضي ذهبنا إلى غرناطة وكانت الرحلة لا تُنسى.", "fuimos (ir) y fue (ser) comparten exactamente las mismas formas.", "Last year we went to Granada and the trip was unforgettable.", "L'année dernière nous sommes allés à Grenade et le voyage a été inoubliable."],
      ["Los invitados trajeron flores y dijeron que la cena estuvo genial.", "جلب الضيوف زهوراً وقالوا إن العشاء كان رائعاً.", "Raíces en -j pierden la i: trajeron, dijeron.", "The guests brought flowers and said dinner was great.", "Les invités ont apporté des fleurs et ont dit que le dîner était génial."],
    ],
  },
  60: {
    arUsage:
      "• يتكوّن الماضي القريب من تصريف الفعل المساعد haber في المضارع (he, has, ha, hemos, habéis, han) + اسم المفعول (participio) وهو ثابت الشكل دائماً (-ado لأفعال -ar، و-ido لأفعال -er/-ir).\n• من أشهر أسماء المفعول الشاذة التي يجب حفظها: abrir → abierto، decir → dicho، escribir → escrito، hacer → hecho، morir → muerto، poner → puesto، romper → roto، ver → visto، volver → vuelto.\n• الضمائر المنعكسة وضمير المفعول تأتي دائماً قبل فعل haber ولا تنفصل بين haber واسم المفعول (*he lo visto خطأ → الصحيح lo he visto).",
    esUsage:
      "• Estructura: presente de haber (he, has, ha, hemos, habéis, han) + participio invariable (-ado / -ido).\n• Participios irregulares imprescindibles: abierto, cubierto, dicho, escrito, hecho, muerto, puesto, resuelto, roto, visto, vuelto.\n• Nunca se separan haber y participio: los pronombres y el 'no' van siempre delante de haber (No te lo he dicho todavía).",
    enUsage:
      "• Form with present of haber (he, has, ha, hemos, habéis, han) + invariable past participle (-ado / -ido).\n• Essential irregular participles: abierto, dicho, escrito, hecho, muerto, puesto, roto, visto, vuelto.\n• Never split haber and the participle — place 'no' and object pronouns before haber (Ya lo he hecho).",
    frUsage:
      "• Formation : présent de haber + participe passé invariable (-ado / -ido).\n• Participes irréguliers clés : abierto, dicho, escrito, hecho, muerto, puesto, roto, visto, vuelto.\n• Ne jamais séparer haber du participe (No lo he visto aún).",
    extraExamples: [
      ["¿Has escrito ya el correo o todavía no lo has hecho?", "هل كتبت الرسالة بالفعل أم لم تفعل ذلك بعد؟", "Participios irregulares: escrito, hecho; pronombre delante de haber.", "Have you already written the email or haven't you done it yet?", "As-tu déjà écrit le courriel ou ne l'as-tu pas encore fait ?"],
      ["Esta mañana hemos abierto todas las ventanas para ventilar la casa.", "هذا الصباح فتحنا جميع النوافذ لتهوية المنزل.", "Participio irregular de abrir → abierto (invariable).", "This morning we opened all the windows to air out the house.", "Ce matin nous avons ouvert toutes les fenêtres pour aérer la maison."],
      ["¿No has visto mis gafas? Las he puesto aquí hace un minuto.", "ألم ترَ نظارتي؟ لقد وضعتها هنا قبل دقيقة.", "ver → visto; poner → puesto.", "Haven't you seen my glasses? I put them here a minute ago.", "N'as-tu pas vu mes lunettes ? Je les ai posées ici il y a une minute."],
    ],
  },
};
