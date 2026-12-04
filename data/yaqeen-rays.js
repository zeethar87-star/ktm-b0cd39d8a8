// بنك يقين — Rays of Wisdom 2 ابتدائي (أزهري) ت1. المصدر: «1 كتاب المدرسة - Rays of Wisdom 2ب.pdf». رقم الصفحة = رقم صفحة الـ PDF.
// الكتاب مش مقسوم ترمين (60 صفحة)، فاتاخد أول نصه: ص 1-30 = قصتين (Honey and Vinegar، Benny) وأغنيتين (Sport، Seasons).
// مفيش كتاب حل: كل الإجابات محسوبة من نص القصة أو الأغنية، ومكتوب في الشرح الصفحة اللي فيها الدليل.
// مفيش آيات في الصفحات دي. الحديثين اتنقلوا بالإنجليزي زي ما هم مطبوعين (ص 11) وعليهم sourceNote.
window.BANKS = window.BANKS || {};
(function () {
  const CALC = "إجابة محسوبة من نص الكتاب";
  const HADITH = "حديث: يتراجع على dorar.net";
  const LISTEN = "اسمعي الكلمة واختاري الصورة";
  const SB = (page) => ({ page, pageBook: "sb", answerNote: CALC });
  const mcq = (id, skill, prompt, choices, answer, explain, page, extra) =>
    Object.assign({ id: `rw2-${id}`, skill, form: "mcq", prompt, choices, answer, explain }, SB(page), extra);
  const fill = (id, skill, prompt, tiles, answer, explain, page, extra) =>
    Object.assign({ id: `rw2-${id}`, skill, form: "fill", prompt, tiles, answer, explain }, SB(page), extra);
  const PIC = { rabbit: "🐰", turtle: "🐢", owl: "🦉", badger: "🦡", ball: "⚽", swim: "🏊", run: "🏃", clap: "👏",
    kite: "🪁", coat: "🧥", beach: "🏖️", snow: "❄️", flowers: "🌸" };
  const pic = (w) => ({ value: w, pic: PIC[w] });
  const listen = (id, skill, word, wrong, page) =>
    mcq(id, skill, "🔊 ؟", [pic(word)].concat(wrong.map(pic)), word, `${PIC[word]} = ${word}`, page, { say: word, instruction: LISTEN });

  const questions = [
    // ── القصة 1: Honey and Vinegar (ص 7-14) ──
    mcq("hv-01", "rw2-honey", "Where did Amir and Ziad live?", ["Cairo", "Mansoura", "Luxor"], "Mansoura", "عاشوا في قرية جنب المنصورة Mansoura (ص 7).", 13),
    mcq("hv-02", "rw2-honey", "What did Amir's father sell?", ["Honey", "Vinegar", "Bread"], "Vinegar", "أمير كان بيساعد أبوه في محل الخل vinegar (ص 8).", 13),
    mcq("hv-03", "rw2-honey", "How many jars of honey did Ziad sell?", ["50", "5", "10"], "5", "زياد باع 5 برطمانات عسل بس (ص 10).", 13),
    mcq("hv-04", "rw2-honey", "What did Amir always say to customers?", ["Go away", "You're welcome", "Come later"], "You're welcome", "أمير كان بيقول: Thank you وYou're welcome (ص 9).", 14),
    fill("hv-05", "rw2-honey", "Amir was ___ and polite.", ["calm", "rude", "loud"], "calm", "أمير كان هادي ومؤدب: calm and polite (ص 8).", 14),
    fill("hv-06", "rw2-honey", "Even a good ___ is a form of charity.", ["word", "jar", "shop"], "word", "الكلمة الطيبة صدقة: a good word (ص 11).", 14, { sourceNote: HADITH }),
    fill("hv-07", "rw2-honey", "Ziad helped his father in the ___ shop.", ["honey", "vinegar", "milk"], "honey", "زياد كان في محل العسل honey 🍯 (ص 8).", 8),
    fill("hv-08", "rw2-honey", "Amir sold ___ bottles of vinegar.", ["fifty", "five", "ten"], "fifty", "أمير باع 50 زجاجة: fifty (ص 10).", 10),
    mcq("hv-09", "rw2-honey", "Ziad was ___ to people.", ["kind", "rude"], "rude", "زياد كان صوته عالي وقليل الأدب: rude (ص 10).", 10),
    mcq("hv-10", "rw2-honey", "Why did people buy from Amir?", ["He was kind.", "He was loud.", "He was sad."], "He was kind.", "أمير كان بيرحّب بالناس بلطف، فاشتروا منه (ص 9).", 14),
    fill("hv-11", "rw2-honey", "Be kind when you sell, buy, or ___.", ["judge", "sleep", "run"], "judge", "الحديث في الكتاب: Be kind when you sell, buy, or judge. (ص 11)", 11, { sourceNote: HADITH }),
    mcq("hv-12", "rw2-honey", "Ziad sold honey with a ___ tongue.", ["vinegar", "honey"], "vinegar", "زياد باع العسل بلسان خل: كلامه كان وحش (ص 11).", 11),

    // ── القصة 2: Benny the Curious Rabbit (ص 15-23) ──
    mcq("bn-01", "rw2-benny", "What did Benny like to do?", ["Run in the forest", "Look at the sky", "Eat carrots"], "Look at the sky", "بيني كان بيحب ينام على النجيلة ويبص للسما (ص 15).", 22),
    mcq("bn-02", "rw2-benny", "Who helped Benny with maps of the stars?", ["Tufu the turtle", "Fern the badger", "Oliver the owl"], "Oliver the owl", "البومة Oliver 🦉 ورّته خرايط السما (ص 17).", 22),
    mcq("bn-03", "rw2-benny", "What was Benny's rocket called?", ["Moon Flyer", "The Carrot Flyer", "Star Rocket"], "The Carrot Flyer", "بيني سمّى الصاروخ The Carrot Flyer 🚀 (ص 18).", 22),
    mcq("bn-04", "rw2-benny", "What gift did the moon rabbits give Benny?", ["A silver coin", "A glowing stone", "A star map"], "A glowing stone", "إدّوله حجر بينوّر شكله رجل أرنب (ص 20).", 23),
    fill("bn-05", "rw2-benny", "Benny's best friend was ___ the turtle.", ["Tufu", "Oliver", "Fern"], "Tufu", "السلحفاة اسمها Tufu 🐢 (ص 16).", 23),
    fill("bn-06", "rw2-benny", "Benny collected sticks and lots of ___.", ["carrots", "stones", "books"], "carrots", "جمع عصيان وجزر كتير: carrots 🥕 (ص 17).", 17),
    fill("bn-07", "rw2-benny", "Fern the badger loved ___.", ["building", "swimming", "singing"], "building", "الغرير Fern كان بيحب البنا: building (ص 17).", 17),
    fill("bn-08", "rw2-benny", "Benny landed on the ___.", ["moon", "sun", "sea"], "moon", "بيني نزل على القمر: moon 🌙 (ص 19).", 19),
    mcq("bn-09", "rw2-benny", "How long did Benny stay with the moon rabbits?", ["three days", "one week", "one hour"], "three days", "قعد مع أرانب القمر 3 أيام: three days (ص 20).", 20),
    listen("bn-10", "rw2-benny", "rabbit", ["turtle", "owl"], 15),
    listen("bn-11", "rw2-benny", "turtle", ["rabbit", "badger"], 16),
    listen("bn-12", "rw2-benny", "owl", ["badger", "turtle"], 17),

    // ── أغنية 1: Sport (ص 25-27) ──
    mcq("sp-01", "rw2-sport", "What do we do in sports?", ["Sleep", "Play", "Fight"], "Play", "في الرياضة بنلعب: play (ص 25).", 27),
    mcq("sp-02", "rw2-sport", "What do we follow?", ["Games", "Rules", "Toys"], "Rules", "Follow the rules = امشي على القواعد (ص 25).", 27),
    mcq("sp-03", "rw2-sport", "What do we do with our hands?", ["Hide", "Clap", "Sleep"], "Clap", "clap your hands = سقّفي 👏 (ص 25).", 27),
    mcq("sp-04", "rw2-sport", "Who can play sports?", ["Only boys", "Boys and girls", "No one"], "Boys and girls", "Boys and girls, we all can stand! الكل يقدر يلعب (ص 25).", 27),
    fill("sp-05", "rw2-sport", "Kick the ___.", ["ball", "coat", "kite"], "ball", "Kick the ball = اشوطي الكورة ⚽ (ص 25).", 25),
    fill("sp-06", "rw2-sport", "Follow the ___.", ["rules", "waves", "coat"], "rules", "Follow the rules (ص 25).", 25),
    fill("sp-07", "rw2-sport", "Clap your ___.", ["hands", "ball", "coat"], "hands", "Clap your hands 👏 (ص 25).", 25),
    fill("sp-08", "rw2-sport", "Run and ___, have fun and sway!", ["jump", "sleep", "sit"], "jump", "Run and jump = اجري ونطّي (ص 25).", 25),
    listen("sp-09", "rw2-sport", "ball", ["kite", "coat"], 25),
    listen("sp-10", "rw2-sport", "swim", ["run", "ball"], 25),
    listen("sp-11", "rw2-sport", "run", ["swim", "clap"], 25),

    // ── أغنية 2: Seasons (ص 28-30) ──
    mcq("se-01", "rw2-seasons", "Where do we go in summer?", ["Desert", "Beach", "Market"], "Beach", "في الصيف بنروح البحر: beach 🏖️ (ص 28).", 30),
    mcq("se-02", "rw2-seasons", "What do we wear in winter?", ["Shorts", "Coat", "Nothing"], "Coat", "في الشتا بنلبس البالطو: coat 🧥 (ص 28).", 30),
    mcq("se-03", "rw2-seasons", "What do we fly in fall?", ["Balloon", "Kite", "Flag"], "Kite", "في الخريف بنطيّر طيارة ورق: kite 🪁 (ص 28).", 30),
    mcq("se-04", "rw2-seasons", "What shines in spring?", ["Flowers", "Cars", "Houses"], "Flowers", "في الربيع الورد بيلمع: flowers 🌸 (ص 28).", 30),
    mcq("se-05", "rw2-seasons", "How many seasons are there?", ["two", "four", "six"], "four", "الفصول أربعة: summer وfall وwinter وspring (ص 29).", 29),
    fill("se-06", "rw2-seasons", "Winter comes, wear your ___.", ["coat", "kite", "beach"], "coat", "Winter comes, wear your coat 🧥 (ص 28).", 28),
    fill("se-07", "rw2-seasons", "Fly a ___.", ["kite", "coat", "beach"], "kite", "Fly a kite 🪁 (ص 28).", 28),
    fill("se-08", "rw2-seasons", "It's ___, let's run to the beach.", ["summer", "winter"], "summer", "البحر في الصيف: summer ☀️ (ص 28).", 28),
    fill("se-09", "rw2-seasons", "Spring is here, ___ shine.", ["flowers", "coats", "kites"], "flowers", "Spring is here, flowers shine 🌸 (ص 28).", 28),
    listen("se-10", "rw2-seasons", "kite", ["coat", "beach"], 28),
    listen("se-11", "rw2-seasons", "coat", ["kite", "flowers"], 28),
    listen("se-12", "rw2-seasons", "snow", ["beach", "kite"], 28),
  ];

  window.BANKS["yaqeen-rays"] = {
    id: "yaqeen-rays",
    autoApproved: true,
    kid: "yaqeen",
    subject: "Rays of Wisdom",
    icon: "🌟",
    lang: "en",
    sourceFile: "1 كتاب المدرسة - Rays of Wisdom 2ب.pdf",
    skills: [
      { id: "rw2-honey", unit: "Stories", name: "قصة العسل والخل (Honey and Vinegar)",
        lesson: { title: "Honey and Vinegar", page: 7, pageBook: "sb", points: [
          "Amir 🙂 و Ziad 😠: صحاب من قرية جنب Mansoura.",
          "Amir: calm and polite. محل vinegar (خل).",
          "Ziad: rude. محل honey 🍯 (عسل).",
          "Amir باع fifty (50) زجاجة. Ziad باع five (5) بس.",
          "الدرس: الكلام الحلو بيخلّي الناس تحبك.",
        ] } },
      { id: "rw2-benny", unit: "Stories", name: "الأرنب بيني (Benny the Curious Rabbit)",
        lesson: { title: "Benny the Curious Rabbit", page: 15, pageBook: "sb", points: [
          "Benny 🐰: أرنب بيحب يبص للسما.",
          "Tufu 🐢 the turtle: صاحبه.",
          "Oliver 🦉 the owl: خرايط النجوم.",
          "Fern 🦡 the badger: بيحب البنا.",
          "الصاروخ: The Carrot Flyer 🚀",
          "الهدية: a glowing stone (حجر بينوّر).",
        ] } },
      { id: "rw2-sport", unit: "Jazz Chants", name: "أغنية الرياضة (Sport)",
        lesson: { title: "Chant 1: Sport", page: 25, pageBook: "sb", points: [
          "🏃 run • jump • 🏊 swim",
          "⚽ Kick the ball.",
          "👏 Clap your hands.",
          "Follow the rules. = امشي على القواعد",
          "Boys and girls: الكل يلعب.",
        ] } },
      { id: "rw2-seasons", unit: "Jazz Chants", name: "أغنية الفصول (Seasons)",
        lesson: { title: "Chant 2: Seasons", page: 28, pageBook: "sb", points: [
          "4 seasons: summer • fall • winter • spring",
          "☀️ summer: 🏖️ beach",
          "🍂 fall: 🪁 kite",
          "❄️ winter: 🧥 coat",
          "🌸 spring: flowers",
        ] } },
    ],
    questions,
    excluded: [
      { page: 31, reason: "ص 31-60 (Friendship وEgypt وAnimals وTransport وIslamic Figures) نص الكتاب التاني، والكتاب مش مقسوم ترمين." },
      { page: 14, reason: "«Answer the following questions» (C): إجابة حرة طويلة، اتشالت. السؤال 1 منها بقى اختيار (hv-10)." },
      { page: 23, reason: "«Answer the following questions» (C): رأي شخصي وإجابة حرة، اتشالت." },
      { page: 26, reason: "إيقاع الأغنية والحركات (clap–tap): نشاط عملي مش سؤال." },
      { page: 14, reason: "B1 في الكتاب «but Ziad was nervous»: اتختصرت لـ «Amir was ___ and polite.» عشان الجملة تبقى قصيرة." },
    ],
  };
})();
