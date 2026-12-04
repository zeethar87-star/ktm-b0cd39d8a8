// بنك أسلم — Tree Tops (إنجليزي الأزهر) 5 ابتدائي ت1. المصادر (رقم الصفحة = رقم صفحة الـ PDF، وهو نفس المطبوع):
//   sb  = «1 كتاب المدرسة - Tree Tops 5ب.pdf»
//   ass = «2 كتاب التمارين - Tree Tops 5ب.pdf»
// الكتابين مش مقسومين ترمين. الترم الأول = Units 1-4 (sb ص 10-110 لحد Review 2، وass ص 6-55 لحد Model Test 4)،
// لأن الفهرس فيه 8 وحدات و4 مراجعات، والنص الأول بيخلص بـ Review 2 في نص الكتاب بالظبط.
// مفيش كتاب حل، فكل الإجابات محسوبة من نص كتاب المدرسة وشرحه، وعليها answerNote: «إجابة محسوبة».
window.BANKS = window.BANKS || {};
(function () {
  const TF = ["True", "False"];
  const U1 = "Unit 1: Now and Then";
  const U2 = "Unit 2: Future Jobs";
  const U3 = "Unit 3: Famous Characters";
  const U4 = "Unit 4: Global Festivals and Events";

  const skills = [
    // ── Unit 1: Now and Then ──
    { id: "tt5-u1-l1", unit: U1, name: "السفر زمان ودلوقتي وحروف الجر by / on", nameEn: "Far Away is Minutes Away + by / on",
      lesson: { title: "Lesson 1: Far Away is Minutes Away", page: 13, pageBook: "sb", points: [
        "In the past, people travelled by ship, on camels, and on donkeys. Today, many people travel by plane.",
        "A plane journey from Cairo to Jeddah takes only a few hours.",
        "Use by with means of transport: by car, by bus, by taxi, by ferry, by train, by plane.",
        "Use on with: on a bus, on a ship, on a plane, on foot, on a camel, on a donkey.",
        "Silent (u): in words that start with gu, the u is silent: guard, guest. Also build, laugh.",
      ], example: "We prefer to go to Alexandria by train. I go to school on foot." } },
    { id: "tt5-u1-l2", unit: U1, name: "المدرسة زمان ودلوقتي والمضارع التام", nameEn: "Time Travelling Through School + present perfect",
      lesson: { title: "Lesson 2: Time Travelling Through School", page: 21, pageBook: "sb", points: [
        "Grandpa walked for an hour to school and wrote all his homework by hand.",
        "Malak studies ICT, social studies, foreign languages, and PE. She finds information on the internet.",
        "Abbreviations: ICT = information and communication technology, PE = physical education, KG = kindergarten, Lab = laboratory.",
        "Present perfect = has / have + past participle (the third form of the verb).",
        "I / We / They / You have played. He / She / It has drunk.",
        "Some third forms: go-went-gone, eat-ate-eaten, do-did-done, drink-drank-drunk, cut-cut-cut.",
      ], example: "Mom has cooked a delicious meal. They have done their homework." } },
    { id: "tt5-u1-l3", unit: U1, name: "تليفون جدتي ونفي المضارع التام", nameEn: "Grandma's Phone + present perfect negative",
      lesson: { title: "Lesson 3: Grandma's Phone", page: 25, pageBook: "sb", points: [
        "Grandma likes her old phone. She has memories of talking to Grandpa on it.",
        "Malak thinks a mobile phone is better because you can take it anywhere and it can store memories.",
        "Making suggestions: Let's ..., Why don't you / we ...?, Could ...?",
        "Negative present perfect: has not (hasn't) / have not (haven't) + past participle.",
        "Silent (w): in words that start with wr, the w is silent: write, wrestler. Also two, who.",
      ], example: "I haven't done my homework. She hasn't cooked lunch." } },
    { id: "tt5-u1-l4", unit: U1, name: "التسوق بضغطة زر وضمائر الانعكاس و's", nameEn: "Shopping with a Click + reflexive pronouns + 's",
      lesson: { title: "Lesson 4: Shopping with a Click!", page: 31, pageBook: "sb", points: [
        "In the past, people used to barter. Then they bought and sold at markets and small shops.",
        "In the 19th century, big department stores like Omar Effendi became popular. Today, many people shop online.",
        "Reflexive pronouns: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.",
        "by + reflexive pronoun means alone: He goes on vacations by himself.",
        "'s can mean is (He's at school), has (He's bought a T-shirt), or possession (Mona's bag).",
      ], example: "I looked at myself in the mirror. She did the homework herself." } },

    // ── Unit 2: Future Jobs ──
    { id: "tt5-u2-l1", unit: U2, name: "رسالة للمستقبل والمستقبل البسيط", nameEn: "A Message to the Future + future simple",
      lesson: { title: "Lesson 1: A Message to the Future", page: 39, pageBook: "sb", points: [
        "Mr. Adel's class writes messages to themselves about their future jobs and the skills they need.",
        "He will bury the messages in the playground. They can check them after fifteen years.",
        "Future simple: will + infinitive. Negative: won't. Question: Will you ...?",
        "Use it with tomorrow, next, in the future, in 2030.",
        "Word endings er, ar, or, ir, ur are unstressed: doctor, influencer, caterpillar, souvenir.",
      ], example: "I'll be an astronaut when I grow up. I won't come to school tomorrow." } },
    { id: "tt5-u2-l2", unit: U2, name: "مغامرة في الفضاء وجمع الأسماء", nameEn: "A Cosmic Adventure! + plural s",
      lesson: { title: "Lesson 2: A Cosmic Adventure!", page: 46, pageBook: "sb", points: [
        "Stars are huge burning balls of gas. They look small because they are far away.",
        "Gravity holds us on the Earth. The bigger an object is, the stronger its gravity is.",
        "Astronomy is a science. Astrology is not a science.",
        "Plural: add s (cats), es after sh, ch, s, ss, x, z, o (dishes, boxes), ies after consonant + y (flies), ves for f / fe (knives).",
        "Silent (c): c is silent after s: scissors, muscle, scene.",
      ], example: "one box → two boxes, one baby → two babies, one wife → two wives" } },
    { id: "tt5-u2-l3", unit: U2, name: "وظيفة في ناسا وتوافق الفاعل والفعل", nameEn: "A Job at NASA + subject-verb agreement",
      lesson: { title: "Lesson 3: A Job at NASA", page: 51, pageBook: "sb", points: [
        "NASA = the National Aeronautics and Space Administration. It is in Washington, DC. It was founded in 1958.",
        "Not only scientists and astronauts work at NASA. It also has engineers, mathematicians, writers, and IT specialists.",
        "To work there you need a U.S. citizenship, a STEM degree, and at least three years of work experience.",
        "Subject-verb agreement: She reads (singular → verb + s). They go (plural → no s).",
        "Some letter strings sound the same (eight / weight) and some sound different (although / enough).",
      ], example: "He always works hard. Aly and Omar are clever pupils." } },
    { id: "tt5-u2-l4", unit: U2, name: "الذكاء الاصطناعي والفاصلة العليا", nameEn: "AI is the Future + apostrophe",
      lesson: { title: "Lesson 4: AI is the Future", page: 56, pageBook: "sb", points: [
        "AI = artificial intelligence. Tools like Chat-GPT can create writing and pictures in seconds.",
        "AI is used in all fields: business, economics, education, and health.",
        "Don't depend on AI. Use it as a guide. Some jobs will disappear and new jobs will appear.",
        "Apostrophe for possession: Mona's book, the boys' school, men's clothes.",
        "Apostrophe for contraction (short form): I'm, it's, I'll, isn't, won't.",
        "A myth is a story that many people believe, but it is not a fact.",
      ], example: "She'll travel next month. (contraction) My sister's dream is big. (possession)" } },

    // ── Unit 3: Famous Characters ──
    { id: "tt5-u3-l1", unit: U3, name: "علماء مصريون مشهورون", nameEn: "Famous Egyptian Scientists",
      lesson: { title: "Lesson 1: Famous Egyptian Scientists", page: 66, pageBook: "sb", points: [
        "Dr. Magdy Yacoub was born in 1935. He is a heart surgeon and a pioneer in heart transplantation.",
        "He established the Magdi Yacoub Heart Foundation in Aswan to help children with heart problems.",
        "Dr. Ahmed Zewail was born in 1946. He won the Nobel Prize for Chemistry in 1999.",
        "He discovered the femtosecond, a very, very short time.",
        "Words: prominent = well-known, pioneer = leading the way, particles = tiny bits, foundation = an organization.",
      ] } },
    { id: "tt5-u3-l2", unit: U3, name: "أبطال الرياضة والمقارنة والتفضيل", nameEn: "Sports Champions + comparative and superlative",
      lesson: { title: "Lesson 2: Sports Champions", page: 72, pageBook: "sb", points: [
        "Nour El Sherbini: squash. Hana Goda: table tennis. Feryal Abdelaziz: karate. Farida Osman: swimming.",
        "Comparative compares two things: tall → taller than, happy → happier than, hot → hotter than.",
        "Long adjectives: more mysterious than / the most mysterious.",
        "Superlative compares one with a group: the tallest, the happiest, the largest, the hottest.",
        "Irregular: good → better → the best, bad → worse → the worst, far → farther → the farthest.",
      ], example: "The red apple is bigger than the yellow apple. It is the biggest apple." } },
    { id: "tt5-u3-l3", unit: U3, name: "ذوو القدرات الخاصة وthere / their / they're وصيغة -ing", nameEn: "Differently Abled + homophones + gerunds",
      lesson: { title: "Lesson 3: Differently Abled", page: 78, pageBook: "sb", points: [
        "President Al-Sisi attended the celebration of the Differently-Abled. Athletes showed their success in swimming, basketball, and karate.",
        "The law and the constitution protect their future. They are offered jobs.",
        "Homophones sound the same but mean different things: there (a place), their (belongs to them), they're (they are).",
        "Gerund = verb + ing: read → reading.",
        "Drop the e: write → writing. Double the last letter: run → running. ie → y: die → dying.",
      ] } },
    { id: "tt5-u3-l4", unit: U3, name: "قدوتي والأخلاق الحسنة وحرف d الصامت", nameEn: "My Role Model + silent (d)",
      lesson: { title: "Lesson 4: My Role Model", page: 81, pageBook: "sb", points: [
        "A character is like a tree, and our reputation is like its shadow.",
        "People with good characters are honest, loyal, kind, caring, and dependable.",
        "They are brave and creative. They are not afraid to try new things.",
        "We learn good character from our parents, teachers, and other people's experiences.",
        "Silent (d): often after n: handsome, sandwich, Wednesday. But the d in hand is not silent.",
      ] } },

    // ── Unit 4: Global Festivals and Events ──
    { id: "tt5-u4-l1", unit: U4, name: "المهرجانات حول العالم والكلمات المتشابهة صوتيًا", nameEn: "Don't Miss the Chance + homophones",
      lesson: { title: "Lesson 1: Don't Miss the Chance", page: 86, pageBook: "sb", points: [
        "The Harbin Festival in China is the largest ice and snow festival. It is very cold there.",
        "In the Sky Lantern Festival in Thailand, people fly lanterns in the sky.",
        "Words: annual = once a year, lunar = connected to the moon, decorate = make something look nicer, evil = something very bad.",
        "Homophones have the same sound but different meanings: write / right, eye / I, eight / ate, piece / peace, sea / see.",
      ] } },
    { id: "tt5-u4-l2", unit: U4, name: "كأس العالم وصفات وضمائر الملكية وحرف g", nameEn: "The Amazing World Cup + possessives + soft / hard g",
      lesson: { title: "Lesson 2: The Amazing World Cup", page: 93, pageBook: "sb", points: [
        "The first World Cup was in 1930 in Uruguay. The 2022 World Cup was in Qatar with 32 countries.",
        "Each half of a game is 45 minutes. If it is a tie, they play extra time or penalty kicks.",
        "Possessive adjective + noun: my, your, his, her, its, our, their (This is my book).",
        "Possessive pronoun alone: mine, yours, his, hers, ours, theirs (This book is mine).",
        "Soft g says /j/ before e, i, y: age, giant, gym. Hard g says /g/: gate, gold, goose.",
      ], example: "This book is my book, not your book. → This book is mine, not yours." } },
    { id: "tt5-u4-l3", unit: U4, name: "منتدى شباب العالم والكلام المباشر وغير المباشر", nameEn: "The World Youth Forum 2017 + reported speech",
      lesson: { title: "Lesson 3: The World Youth Forum 2017", page: 98, pageBook: "sb", points: [
        "Egypt held the World Youth Forum in Sharm El Sheikh in 2017. More than 3,000 young people from 113 countries came.",
        "The Forum was about peace, development, and creativity.",
        "Youth met decision makers in sessions and workshops.",
        "Direct speech uses the exact words: Mom said, \"Dad is late.\"",
        "Indirect speech: Mom said that Dad was late. (I → he / she, am / is → was, are → were)",
      ], example: "Aly said, \"I am happy.\" → Aly said that he was happy." } },
    { id: "tt5-u4-l4", unit: U4, name: "مؤتمر COP 27 والتغير المناخي", nameEn: "COP 27, Way to Go",
      lesson: { title: "Lesson 4: COP 27, Way to Go", page: 101, pageBook: "sb", points: [
        "In 2022, Egypt held COP 27 in Sharm El-Sheikh to find solutions to climate change.",
        "Human activities cause climate change: burning fossil fuels, driving cars, cutting down forests.",
        "These activities release greenhouse gases. They make the Earth warmer.",
        "Global warming = the rise in the Earth's temperature. It causes droughts, wildfires, and rising seas.",
        "Protecting the environment is everyone's responsibility.",
      ] } },
  ];

  const questions = [
    // ── U1 L1 Far Away is Minutes Away ──
    { id: "tt5-u1l1-01", skill: "tt5-u1-l1", form: "mcq", prompt: "I prefer travelling ____ car.", choices: ["on", "by", "in", "for"], answer: "by", explain: "We say by car, by bus, by taxi.", page: 7, pageBook: "ass" },
    { id: "tt5-u1l1-02", skill: "tt5-u1-l1", form: "mcq", prompt: "I feel seasick when I am ____ a ship at sea.", choices: ["at", "in", "by", "on"], answer: "on", explain: "We say on a ship.", page: 7, pageBook: "ass" },
    { id: "tt5-u1l1-03", skill: "tt5-u1-l1", form: "mcq", prompt: "Farmers go to their fields ____ donkeys.", choices: ["in", "at", "on", "by"], answer: "on", explain: "We say on a donkey, on a camel.", page: 7, pageBook: "ass" },
    { id: "tt5-u1l1-04", skill: "tt5-u1-l1", form: "mcq", prompt: "Travelling ____ planes is very comfortable.", choices: ["on", "by", "with", "in"], answer: "on", explain: "The book says on a plane. by is used without a / the / -s: by plane.", page: 7, pageBook: "ass" },
    { id: "tt5-u1l1-05", skill: "tt5-u1-l1", form: "fill", prompt: "Mona: How did he travel to France? Dina: He travelled by ____.", tiles: ["plane", "sea", "trip"], answer: "plane", explain: "by + a means of transport: by plane.", page: 7, pageBook: "ass" },
    { id: "tt5-u1l1-06", skill: "tt5-u1-l1", form: "fill", prompt: "He sometimes travels by ship to enjoy the ____.", tiles: ["sea", "plane", "trip"], answer: "sea", explain: "A ship sails on the sea.", page: 7, pageBook: "ass" },
    { id: "tt5-u1l1-07", skill: "tt5-u1-l1", form: "mcq", prompt: "How did Ehab's parents travel on their pilgrimage trip?", choices: ["by plane", "by bus", "by ship", "by car"], answer: "by ship", explain: "Father says Mother was seasick for most of the voyage. A voyage is a trip by ship.", page: 13, pageBook: "sb" },
    { id: "tt5-u1l1-08", skill: "tt5-u1-l1", form: "mcq", prompt: "How is Ehab going to travel to Jeddah?", choices: ["by plane", "by bus", "by ship", "by car"], answer: "by plane", explain: "Ehab says: \"The plane journey from Cairo to Jeddah is only a few hours.\"", page: 13, pageBook: "sb" },
    { id: "tt5-u1l1-09", skill: "tt5-u1-l1", form: "fill", prompt: "My school is on the other side of the river, so I go ____ ferry.", tiles: ["by", "on"], answer: "by", explain: "The book table says: by car / bus / taxi / ferry.", page: 13, pageBook: "sb" },
    { id: "tt5-u1l1-10", skill: "tt5-u1-l1", form: "mcq", prompt: "Today, millions of people travel by plane. This saves ____.", choices: ["time", "money", "food", "water"], answer: "time", explain: "\"This saves time because they reach their destinations quickly.\"", page: 14, pageBook: "sb" },
    { id: "tt5-u1l1-11", skill: "tt5-u1-l1", form: "mcq", prompt: "In which word is the letter (u) silent?", choices: ["guard", "sun", "bus", "cup"], answer: "guard", explain: "In words that start with gu, the u is silent: guard, guest.", page: 16, pageBook: "sb" },

    // ── U1 L2 Time Travelling Through School ──
    { id: "tt5-u1l2-01", skill: "tt5-u1-l2", form: "mcq", prompt: "There have been ____ changes in the educational system.", choices: ["less", "many", "few", "no"], answer: "many", explain: "The text says: \"There have been many changes in the educational system.\"", page: 9, pageBook: "ass" },
    { id: "tt5-u1l2-02", skill: "tt5-u1-l2", form: "mcq", prompt: "Some parents believe that the pupils today have ____.", choices: ["more homework and more free time", "less homework and less free time", "more homework and less free time", "no homework and no free time"], answer: "more homework and less free time", explain: "The text: pupils today have more homework and less free time than before.", page: 9, pageBook: "ass" },
    { id: "tt5-u1l2-03", skill: "tt5-u1-l2", form: "mcq", prompt: "Parents spend many hours helping their ____ with their homework.", choices: ["children", "neighbor", "students", "teachers"], answer: "children", explain: "Parents help their children with homework.", page: 9, pageBook: "ass" },
    { id: "tt5-u1l2-04", skill: "tt5-u1-l2", form: "mcq", prompt: "PE stands for ____.", choices: ["physical education", "primary", "kindergarten", "laboratory"], answer: "physical education", explain: "Malak: \"PE, which stands for physical education.\"", page: 20, pageBook: "sb" },
    { id: "tt5-u1l2-05", skill: "tt5-u1-l2", form: "mcq", prompt: "KG stands for ____.", choices: ["laboratory", "kindergarten", "primary", "information technology"], answer: "kindergarten", explain: "KG = kindergarten.", page: 20, pageBook: "sb" },
    { id: "tt5-u1l2-06", skill: "tt5-u1-l2", form: "fill", prompt: "ICT is Information and Communication ____.", tiles: ["Technology", "Teacher", "Test"], answer: "Technology", explain: "Malak: \"It is Information and Communication Technology.\"", page: 18, pageBook: "sb" },
    { id: "tt5-u1l2-07", skill: "tt5-u1-l2", form: "fill", prompt: "go – went – ____", tiles: ["gone", "goed", "going"], answer: "gone", explain: "The past participle of go is gone.", page: 21, pageBook: "sb" },
    { id: "tt5-u1l2-08", skill: "tt5-u1-l2", form: "fill", prompt: "drink – drank – ____", tiles: ["drunk", "drinked", "drink"], answer: "drunk", explain: "The past participle of drink is drunk.", page: 21, pageBook: "sb" },
    { id: "tt5-u1l2-09", skill: "tt5-u1-l2", form: "mcq", prompt: "The player has ____ many wonderful goals.", choices: ["score", "scored", "scoring", "scores"], answer: "scored", explain: "Present perfect = has + past participle (scored).", page: 10, pageBook: "ass" },
    { id: "tt5-u1l2-10", skill: "tt5-u1-l2", form: "mcq", prompt: "Mom ____ cooked lunch already.", choices: ["have", "has", "is", "are"], answer: "has", explain: "He / She / It + has + past participle.", page: 10, pageBook: "ass" },
    { id: "tt5-u1l2-11", skill: "tt5-u1-l2", form: "fill", prompt: "You ____ your homework correctly. (do)", tiles: ["have done", "has done", "have do"], answer: "have done", explain: "You + have + past participle (done).", page: 22, pageBook: "sb" },
    { id: "tt5-u1l2-12", skill: "tt5-u1-l2", form: "mcq", prompt: "How did Grandpa get to school?", choices: ["He walked for an hour.", "His dad drove him.", "He took a bus.", "He rode a bike."], answer: "He walked for an hour.", explain: "Grandpa: \"I used to walk for an hour to get to school.\"", page: 19, pageBook: "sb" },

    // ── U1 L3 Grandma's Phone ──
    { id: "tt5-u1l3-01", skill: "tt5-u1-l3", form: "mcq", prompt: "Grandma would rather use ____.", choices: ["the old phone", "the mobile phone", "a laptop", "an email"], answer: "the old phone", explain: "Grandma: \"I'd rather use the old phone.\"", page: 25, pageBook: "sb" },
    { id: "tt5-u1l3-02", skill: "tt5-u1-l3", form: "mcq", prompt: "Grandma wants to call Malak's ____.", choices: ["aunt", "uncle", "grandpa", "teacher"], answer: "aunt", explain: "Grandma: \"I need to call your aunt.\"", page: 25, pageBook: "sb" },
    { id: "tt5-u1l3-03", skill: "tt5-u1-l3", form: "fill", prompt: "Eman: But, the mobile phone can store ____.", tiles: ["memories", "dial", "grandpa"], answer: "memories", explain: "A mobile phone can store memories (photos and videos).", page: 11, pageBook: "ass" },
    { id: "tt5-u1l3-04", skill: "tt5-u1-l3", form: "fill", prompt: "Eman: Why ____ you use my mobile phone?", tiles: ["don't", "memories", "dial"], answer: "don't", explain: "\"Why don't you ...?\" is a way to make a suggestion.", page: 11, pageBook: "ass" },
    { id: "tt5-u1l3-05", skill: "tt5-u1-l3", form: "mcq", prompt: "Make it negative: I have visited London before.", choices: ["I haven't visited London before.", "I hasn't visited London before.", "I don't visited London before.", "I haven't visit London before."], answer: "I haven't visited London before.", explain: "I + have not (haven't) + past participle.", page: 11, pageBook: "ass" },
    { id: "tt5-u1l3-06", skill: "tt5-u1-l3", form: "mcq", prompt: "Make it negative: This player has scored many goals.", choices: ["This player haven't scored many goals.", "This player hasn't scored many goals.", "This player didn't scored many goals.", "This player hasn't score many goals."], answer: "This player hasn't scored many goals.", explain: "He / She + has not (hasn't) + past participle.", page: 11, pageBook: "ass" },
    { id: "tt5-u1l3-07", skill: "tt5-u1-l3", form: "fill", prompt: "Negative: She ____ cooked lunch.", tiles: ["hasn't", "haven't", "isn't"], answer: "hasn't", explain: "She + hasn't + past participle.", page: 27, pageBook: "sb" },
    { id: "tt5-u1l3-08", skill: "tt5-u1-l3", form: "mcq", prompt: "In which word is the letter (w) silent?", choices: ["write", "window", "water", "wall"], answer: "write", explain: "When a word starts with wr, the w is silent: write, wrestler.", page: 28, pageBook: "sb" },
    { id: "tt5-u1l3-09", skill: "tt5-u1-l3", form: "mcq", prompt: "Day after day, mobile phones became ____.", choices: ["smaller", "larger", "heavier", "bigger"], answer: "smaller", explain: "\"They became smaller and slimmer with longer battery life.\"", page: 12, pageBook: "ass" },
    { id: "tt5-u1l3-10", skill: "tt5-u1-l3", form: "mcq", prompt: "In the past, mobile phones were used mainly to ____.", choices: ["make and receive calls", "print images", "make video calls", "listen to music"], answer: "make and receive calls", explain: "\"In the past, mobile phones were used mainly to make and receive calls.\"", page: 12, pageBook: "ass" },
    { id: "tt5-u1l3-11", skill: "tt5-u1-l3", form: "mcq", prompt: "Which sentence makes a suggestion?", choices: ["Why don't we send her an email?", "I am travelling to France by ship.", "She has cooked lunch.", "Grandma has an old phone."], answer: "Why don't we send her an email?", explain: "We make suggestions with Let's ..., Why don't you / we ...?", page: 26, pageBook: "sb" },

    // ── U1 L4 Shopping with a Click ──
    { id: "tt5-u1l4-01", skill: "tt5-u1-l4", form: "mcq", prompt: "In the past, people used to ____.", choices: ["barter", "shop online", "shop in malls", "shop with a click"], answer: "barter", explain: "\"In the past, people used to barter.\"", page: 30, pageBook: "sb" },
    { id: "tt5-u1l4-02", skill: "tt5-u1-l4", form: "mcq", prompt: "Big department stores like Omar Effendi became popular in the ____ century.", choices: ["18th", "19th", "20th", "21st"], answer: "19th", explain: "\"In the 19th century, big department stores, like Omar Effendi, became popular.\"", page: 30, pageBook: "sb" },
    { id: "tt5-u1l4-03", skill: "tt5-u1-l4", form: "mcq", prompt: "Many young people prefer online shopping because they can shop ____.", choices: ["with just a click", "at markets", "by bartering", "in small shops"], answer: "with just a click", explain: "\"They can shop with just a click.\"", page: 30, pageBook: "sb" },
    { id: "tt5-u1l4-04", skill: "tt5-u1-l4", form: "fill", prompt: "I've cleaned my room ____.", tiles: ["myself", "himself", "themselves"], answer: "myself", explain: "I → myself.", page: 13, pageBook: "ass" },
    { id: "tt5-u1l4-05", skill: "tt5-u1-l4", form: "fill", prompt: "The boys have gone to school by ____.", tiles: ["themselves", "himself", "herself"], answer: "themselves", explain: "The boys = they → themselves.", page: 13, pageBook: "ass" },
    { id: "tt5-u1l4-06", skill: "tt5-u1-l4", form: "mcq", prompt: "The girl cleaned the house by ____.", choices: ["himself", "herself", "itself", "myself"], answer: "herself", explain: "The girl = she → herself.", page: 13, pageBook: "ass" },
    { id: "tt5-u1l4-07", skill: "tt5-u1-l4", form: "mcq", prompt: "Nader sometimes does the laundry by ____.", choices: ["herself", "himself", "themselves", "ourselves"], answer: "himself", explain: "Nader = he → himself.", page: 13, pageBook: "ass" },
    { id: "tt5-u1l4-08", skill: "tt5-u1-l4", form: "mcq", prompt: "The cat always cleans ____.", choices: ["itself", "myself", "ourselves", "themselves"], answer: "itself", explain: "The cat = it → itself.", page: 32, pageBook: "sb" },
    { id: "tt5-u1l4-09", skill: "tt5-u1-l4", form: "mcq", prompt: "He's been to many foreign countries. Here 's means ____.", choices: ["is", "has", "possession"], answer: "has", explain: "He's been = He has been (present perfect).", page: 14, pageBook: "ass" },
    { id: "tt5-u1l4-10", skill: "tt5-u1-l4", form: "mcq", prompt: "Mona's dress is very beautiful. Here 's means ____.", choices: ["is", "has", "possession"], answer: "possession", explain: "The dress belongs to Mona.", page: 14, pageBook: "ass" },
    { id: "tt5-u1l4-11", skill: "tt5-u1-l4", form: "mcq", prompt: "It's not my fault, so Mom is not angry. Here 's means ____.", choices: ["is", "has", "possession"], answer: "is", explain: "It's not = It is not.", page: 14, pageBook: "ass" },

    // ── U2 L1 A Message to the Future ──
    { id: "tt5-u2l1-01", skill: "tt5-u2-l1", form: "mcq", prompt: "The class will write the messages to ____.", choices: ["their parents", "their neighbors", "themselves", "strangers"], answer: "themselves", explain: "Mr. Adel: \"You will write to yourselves.\"", page: 38, pageBook: "sb" },
    { id: "tt5-u2l1-02", skill: "tt5-u2-l1", form: "mcq", prompt: "The teacher will bury the messages in the ____.", choices: ["closet", "cupboard", "corridor", "playground"], answer: "playground", explain: "\"I'll put your messages in this special box and bury it in the playground.\"", page: 37, pageBook: "sb" },
    { id: "tt5-u2l1-03", skill: "tt5-u2-l1", form: "mcq", prompt: "To get the job you wish in the future, you need ____.", choices: ["some work", "to be photogenic", "many skills", "a lot of time"], answer: "many skills", explain: "Mr. Adel: \"You need many skills besides being photogenic.\"", page: 38, pageBook: "sb" },
    { id: "tt5-u2l1-04", skill: "tt5-u2-l1", form: "mcq", prompt: "The students can check their messages after ____ years.", choices: ["five", "ten", "fifteen", "fifty"], answer: "fifteen", explain: "\"You can check them after fifteen years.\"", page: 37, pageBook: "sb" },
    { id: "tt5-u2l1-05", skill: "tt5-u2-l1", form: "mcq", prompt: "The apps that Nadia's company makes are ____.", choices: ["mobile apps", "video games", "websites", "desktop tools"], answer: "mobile apps", explain: "\"She works for a company that makes mobile apps.\"", page: 16, pageBook: "ass" },
    { id: "tt5-u2l1-06", skill: "tt5-u2-l1", form: "mcq", prompt: "Nadia believes that programming is ____.", choices: ["boring and repetitive", "hard to learn", "helpful", "not useful"], answer: "helpful", explain: "\"It helps people and makes life easier.\"", page: 16, pageBook: "ass" },
    { id: "tt5-u2l1-07", skill: "tt5-u2-l1", form: "fill", prompt: "Nadia has been working as a programmer for ____ years.", tiles: ["five", "fifteen", "two"], answer: "five", explain: "\"has been working in this field for five years.\"", page: 16, pageBook: "ass" },
    { id: "tt5-u2l1-08", skill: "tt5-u2-l1", form: "mcq", prompt: "I ____ be an astronaut when I grow up.", choices: ["will", "was", "did", "has"], answer: "will", explain: "Future simple: will + infinitive.", page: 39, pageBook: "sb" },
    { id: "tt5-u2l1-09", skill: "tt5-u2-l1", form: "mcq", prompt: "I ____ come to school tomorrow because I'm ill.", choices: ["won't", "didn't", "haven't", "wasn't"], answer: "won't", explain: "tomorrow → future. Negative: won't + infinitive.", page: 39, pageBook: "sb" },
    { id: "tt5-u2l1-10", skill: "tt5-u2-l1", form: "fill", prompt: "The dinosa__ is an extinct animal.", tiles: ["ur", "ar", "ir"], answer: "ur", explain: "dinosaur ends with ur.", page: 17, pageBook: "ass" },
    { id: "tt5-u2l1-11", skill: "tt5-u2-l1", form: "fill", prompt: "There is a caterpill__ on the flower.", tiles: ["ar", "er", "or"], answer: "ar", explain: "caterpillar ends with ar.", page: 17, pageBook: "ass" },
    { id: "tt5-u2l1-12", skill: "tt5-u2-l1", form: "mcq", prompt: "Odd one out: computer – mobile – laptop – playground", choices: ["computer", "mobile", "laptop", "playground"], answer: "playground", explain: "The others are devices. A playground is a place.", page: 17, pageBook: "ass" },

    // ── U2 L2 A Cosmic Adventure ──
    { id: "tt5-u2l2-01", skill: "tt5-u2-l2", form: "mcq", prompt: "Stars appear small because they are far away.", choices: TF, answer: "True", explain: "\"They look small because they're far away.\"", page: 44, pageBook: "sb" },
    { id: "tt5-u2l2-02", skill: "tt5-u2-l2", form: "mcq", prompt: "Stars are giant balls of electricity.", choices: TF, answer: "False", explain: "Stars are huge burning balls of gas.", page: 44, pageBook: "sb" },
    { id: "tt5-u2l2-03", skill: "tt5-u2-l2", form: "mcq", prompt: "The bigger an object is, the weaker its gravity is.", choices: TF, answer: "False", explain: "The bigger an object is, the stronger its gravity is.", page: 44, pageBook: "sb" },
    { id: "tt5-u2l2-04", skill: "tt5-u2-l2", form: "mcq", prompt: "Astrology is not a science, but ____ is.", choices: ["astronomy", "gravity", "the galaxy", "a telescope"], answer: "astronomy", explain: "\"Astrology is not a science, but astronomy is.\"", page: 44, pageBook: "sb" },
    { id: "tt5-u2l2-05", skill: "tt5-u2-l2", form: "mcq", prompt: "The first astronaut to go into space was ____.", choices: ["Yuri Gagarin", "Neil Armstrong", "Ahmed Zewail", "Farouk El-Baz"], answer: "Yuri Gagarin", explain: "Yuri Gagarin went first. Neil Armstrong was the first to walk on the moon.", page: 45, pageBook: "sb" },
    { id: "tt5-u2l2-06", skill: "tt5-u2-l2", form: "fill", prompt: "I read three ____ every month. (book)", tiles: ["books", "bookes", "bookies"], answer: "books", explain: "Most nouns just add s.", page: 19, pageBook: "ass" },
    { id: "tt5-u2l2-07", skill: "tt5-u2-l2", form: "fill", prompt: "My little sister broke all the ____ on the table. (dish)", tiles: ["dishes", "dishs", "dishies"], answer: "dishes", explain: "Nouns ending in sh add es.", page: 19, pageBook: "ass" },
    { id: "tt5-u2l2-08", skill: "tt5-u2-l2", form: "mcq", prompt: "At the port I saw lots of ____. (lorry)", choices: ["lorrys", "lorries", "lorryes", "lorrives"], answer: "lorries", explain: "Consonant + y → ies: lorry → lorries.", page: 19, pageBook: "ass" },
    { id: "tt5-u2l2-09", skill: "tt5-u2-l2", form: "fill", prompt: "Be careful when you use ____. (knife)", tiles: ["knives", "knifes", "knifies"], answer: "knives", explain: "f / fe → ves: knife → knives.", page: 47, pageBook: "sb" },
    { id: "tt5-u2l2-10", skill: "tt5-u2-l2", form: "mcq", prompt: "I love ____.", choices: ["strawberrys", "strawberries"], answer: "strawberries", explain: "Consonant + y → ies.", page: 18, pageBook: "ass" },
    { id: "tt5-u2l2-11", skill: "tt5-u2-l2", form: "mcq", prompt: "In which word is the letter (c) silent?", choices: ["scissors", "cat", "cake", "clock"], answer: "scissors", explain: "c is silent after s: scissors, muscle, scene.", page: 47, pageBook: "sb" },

    // ── U2 L3 A Job at NASA ──
    { id: "tt5-u2l3-01", skill: "tt5-u2-l3", form: "mcq", prompt: "NASA was founded in ____.", choices: ["1958", "1985", "1969", "2000"], answer: "1958", explain: "\"It was founded in 1958.\"", page: 49, pageBook: "sb" },
    { id: "tt5-u2l3-02", skill: "tt5-u2-l3", form: "mcq", prompt: "NASA is located in ____.", choices: ["Washington, DC", "New York", "Cairo", "London"], answer: "Washington, DC", explain: "\"It is located at NASA Headquarters in Washington, DC.\"", page: 49, pageBook: "sb" },
    { id: "tt5-u2l3-03", skill: "tt5-u2-l3", form: "mcq", prompt: "Only scientists and astronauts can work at NASA.", choices: TF, answer: "False", explain: "NASA also has engineers, mathematicians, accountants, writers, and more.", page: 50, pageBook: "sb" },
    { id: "tt5-u2l3-04", skill: "tt5-u2-l3", form: "mcq", prompt: "To work at NASA, you need at least ____ years of work experience.", choices: ["one", "three", "five", "ten"], answer: "three", explain: "\"at least three years of work experience.\"", page: 50, pageBook: "sb" },
    { id: "tt5-u2l3-05", skill: "tt5-u2-l3", form: "mcq", prompt: "My family ____ one big car for all of us.", choices: ["has", "have"], answer: "has", explain: "My family is one group (singular) → has.", page: 21, pageBook: "ass" },
    { id: "tt5-u2l3-06", skill: "tt5-u2-l3", form: "mcq", prompt: "Ahmed and his sister ____ going on a school trip.", choices: ["is", "are"], answer: "are", explain: "Ahmed and his sister = they (plural) → are.", page: 21, pageBook: "ass" },
    { id: "tt5-u2l3-07", skill: "tt5-u2-l3", form: "mcq", prompt: "There ____ some milk in the bottle.", choices: ["is", "are"], answer: "is", explain: "Milk is uncountable → is.", page: 21, pageBook: "ass" },
    { id: "tt5-u2l3-08", skill: "tt5-u2-l3", form: "fill", prompt: "She always ____ the house.", tiles: ["cleans", "clean", "cleaning"], answer: "cleans", explain: "She + verb + s.", page: 21, pageBook: "ass" },
    { id: "tt5-u2l3-09", skill: "tt5-u2-l3", form: "fill", prompt: "Ahmed and his sisters ____ a problem with maths.", tiles: ["have", "has", "is"], answer: "have", explain: "Ahmed and his sisters = they → have.", page: 52, pageBook: "sb" },
    { id: "tt5-u2l3-10", skill: "tt5-u2-l3", form: "mcq", prompt: "\"Eight men are overweight.\" Do eigh in eight and weight sound the same?", choices: ["Yes, the same", "No, different"], answer: "Yes, the same", explain: "eight and weight have the same letters and the same sound.", page: 51, pageBook: "sb" },
    { id: "tt5-u2l3-11", skill: "tt5-u2-l3", form: "mcq", prompt: "\"Although there was enough space ...\" Do ough in although and enough sound the same?", choices: ["Yes, the same", "No, different"], answer: "No, different", explain: "Same letters, different sounds: although /oʊ/, enough /ʌf/.", page: 51, pageBook: "sb" },

    // ── U2 L4 AI is the Future ──
    { id: "tt5-u2l4-01", skill: "tt5-u2-l4", form: "mcq", prompt: "AI stands for ____.", choices: ["Artificial Intelligence", "Advanced Internet", "Automated Information", "Artificial Interaction"], answer: "Artificial Intelligence", explain: "Dad is reading a book about artificial intelligence (AI).", page: 22, pageBook: "ass" },
    { id: "tt5-u2l4-02", skill: "tt5-u2-l4", form: "mcq", prompt: "AI is used in ____.", choices: ["education", "economy", "business", "all of the above"], answer: "all of the above", explain: "Dad: \"It is used in all fields, business, economics, education, health and more.\"", page: 22, pageBook: "ass" },
    { id: "tt5-u2l4-03", skill: "tt5-u2-l4", form: "mcq", prompt: "A tool of AI in education is ____.", choices: ["a regular notebook", "a Chat-GPT", "a chalkboard", "a library book"], answer: "a Chat-GPT", explain: "\"AI provides tools like Chat-GPT.\"", page: 22, pageBook: "ass" },
    { id: "tt5-u2l4-04", skill: "tt5-u2-l4", form: "mcq", prompt: "All today's jobs will be the same in the future.", choices: TF, answer: "False", explain: "Dad: \"Some jobs will disappear, but other future jobs will appear.\"", page: 55, pageBook: "sb" },
    { id: "tt5-u2l4-05", skill: "tt5-u2-l4", form: "mcq", prompt: "Ayman's dad can't explain the topic to Ayman.", choices: TF, answer: "False", explain: "Dad says \"of course, dear\" and explains AI to him.", page: 55, pageBook: "sb" },
    { id: "tt5-u2l4-06", skill: "tt5-u2-l4", form: "mcq", prompt: "\"This is a women's clothes store.\" The apostrophe shows ____.", choices: ["contraction", "possession"], answer: "possession", explain: "women's clothes = clothes for women (possession).", page: 57, pageBook: "sb" },
    { id: "tt5-u2l4-07", skill: "tt5-u2-l4", form: "mcq", prompt: "\"Let's have lunch at the club today.\" The apostrophe shows ____.", choices: ["contraction", "possession"], answer: "contraction", explain: "Let's = Let us (short form).", page: 57, pageBook: "sb" },
    { id: "tt5-u2l4-08", skill: "tt5-u2-l4", form: "fill", prompt: "Short form of \"does not\": Mona ____ like green tea.", tiles: ["doesn't", "don't", "isn't"], answer: "doesn't", explain: "does not → doesn't.", page: 23, pageBook: "ass" },
    { id: "tt5-u2l4-09", skill: "tt5-u2-l4", form: "fill", prompt: "Short form of \"will not\": I ____ go to Alex this summer.", tiles: ["won't", "willn't", "don't"], answer: "won't", explain: "will not → won't.", page: 23, pageBook: "ass" },
    { id: "tt5-u2l4-10", skill: "tt5-u2-l4", form: "mcq", prompt: "In the myth, where did the giant robot live?", choices: ["in a fort on the top of a mountain", "in a river full of crocodiles", "in the dwarfs' houses", "under the sea"], answer: "in a fort on the top of a mountain", explain: "\"Roby built himself a strong fort on the top of a mountain.\"", page: 57, pageBook: "sb" },
    { id: "tt5-u2l4-11", skill: "tt5-u2-l4", form: "mcq", prompt: "Tut used ____ to stop the giant robot.", choices: ["the magical screwdriver", "a big sword", "fire", "a crocodile"], answer: "the magical screwdriver", explain: "\"Tut quickly used the screwdriver to open Roby's head.\"", page: 58, pageBook: "sb" },

    // ── U3 L1 Famous Egyptian Scientists ──
    { id: "tt5-u3l1-01", skill: "tt5-u3-l1", form: "mcq", prompt: "Dr. Magdy Yacoub is a pioneer in ____.", choices: ["heart transplantation", "chemistry", "space science", "football"], answer: "heart transplantation", explain: "\"He is a pioneer in heart transplantation.\"", page: 66, pageBook: "sb" },
    { id: "tt5-u3l1-02", skill: "tt5-u3-l1", form: "mcq", prompt: "Dr. Magdi Yacoub established his heart foundation in ____.", choices: ["Aswan", "Cairo", "Alexandria", "London"], answer: "Aswan", explain: "\"He established the Magdi Yacoub Heart Foundation in Aswan.\"", page: 66, pageBook: "sb" },
    { id: "tt5-u3l1-03", skill: "tt5-u3-l1", form: "mcq", prompt: "Dr. Ahmed Zewail won the Nobel Prize for Chemistry in ____.", choices: ["1935", "1946", "1999", "2009"], answer: "1999", explain: "\"In 1999, he won the Nobel Prize for Chemistry.\"", page: 66, pageBook: "sb" },
    { id: "tt5-u3l1-04", skill: "tt5-u3-l1", form: "mcq", prompt: "Dr. Ahmed Zewail discovered the ____.", choices: ["femtosecond", "telescope", "heart foundation", "moon"], answer: "femtosecond", explain: "\"He discovered the femtosecond.\"", page: 66, pageBook: "sb" },
    { id: "tt5-u3l1-05", skill: "tt5-u3-l1", form: "mcq", prompt: "\"Particles\" means ____.", choices: ["tiny bits or pieces of something", "an organization for a specific reason", "well-known and easily noticed", "doing something new"], answer: "tiny bits or pieces of something", explain: "particles = tiny bits, like dust or grains of sand.", page: 67, pageBook: "sb" },
    { id: "tt5-u3l1-06", skill: "tt5-u3-l1", form: "mcq", prompt: "\"Pioneer\" means ____.", choices: ["doing something new or leading the way", "tiny bits of something", "an organization", "moving an organ to another person"], answer: "doing something new or leading the way", explain: "A pioneer leads the way in a field.", page: 67, pageBook: "sb" },
    { id: "tt5-u3l1-07", skill: "tt5-u3-l1", form: "fill", prompt: "Dr. Magdy Yacoub was born ____ Egypt in 1935.", tiles: ["in", "at", "on"], answer: "in", explain: "in + a country: in Egypt.", page: 25, pageBook: "ass" },
    { id: "tt5-u3l1-08", skill: "tt5-u3-l1", form: "fill", prompt: "To achieve success, dedicate yourself ____ your studies.", tiles: ["to", "for", "in"], answer: "to", explain: "dedicate yourself to something.", page: 25, pageBook: "ass" },
    { id: "tt5-u3l1-09", skill: "tt5-u3-l1", form: "fill", prompt: "His efforts have improved healthcare access ____ those in need.", tiles: ["for", "to", "at"], answer: "for", explain: "The book says: \"improved healthcare access for those children\".", page: 25, pageBook: "ass" },

    // ── U3 L2 Sports Champions ──
    { id: "tt5-u3l2-01", skill: "tt5-u3-l2", form: "mcq", prompt: "Who has won the World Squash Championship the most times?", choices: ["Hana Goda", "Nour El Sherbini", "Farida Osman", "Feryal Abdelaziz"], answer: "Nour El Sherbini", explain: "Nour El Sherbini won it eight times.", page: 70, pageBook: "sb" },
    { id: "tt5-u3l2-02", skill: "tt5-u3-l2", form: "mcq", prompt: "What sport does Hana Goda play?", choices: ["table tennis", "squash", "karate", "swimming"], answer: "table tennis", explain: "\"Hana Goda is a table tennis player.\"", page: 70, pageBook: "sb" },
    { id: "tt5-u3l2-03", skill: "tt5-u3-l2", form: "mcq", prompt: "Who was the first Egyptian woman to win a gold medal at the Olympics?", choices: ["Nour El Sherbini", "Hana Goda", "Feryal Abdelaziz", "Farida Osman"], answer: "Feryal Abdelaziz", explain: "Feryal Abdelaziz, the karate queen.", page: 71, pageBook: "sb" },
    { id: "tt5-u3l2-04", skill: "tt5-u3-l2", form: "mcq", prompt: "Farida Osman is a ____ superstar.", choices: ["swimming", "karate", "squash", "table tennis"], answer: "swimming", explain: "She is the fastest female swimmer in Egypt and Africa.", page: 70, pageBook: "sb" },
    { id: "tt5-u3l2-05", skill: "tt5-u3-l2", form: "fill", prompt: "Mo Salah even broke a ____ for scoring goals in a single season.", tiles: ["world record", "champion", "competition"], answer: "world record", explain: "You break a world record.", page: 71, pageBook: "sb" },
    { id: "tt5-u3l2-06", skill: "tt5-u3-l2", form: "fill", prompt: "He has been ____ as one of the best players in the world.", tiles: ["ranked", "champion", "world record"], answer: "ranked", explain: "ranked = given a place in a list of the best.", page: 71, pageBook: "sb" },
    { id: "tt5-u3l2-07", skill: "tt5-u3-l2", form: "mcq", prompt: "The weather this summer is ____ last year. (bad)", choices: ["worse than", "badder than", "the worst", "more bad than"], answer: "worse than", explain: "bad → worse than → the worst (irregular).", page: 28, pageBook: "ass" },
    { id: "tt5-u3l2-08", skill: "tt5-u3-l2", form: "fill", prompt: "Elephants are ____ tigers. (heavy)", tiles: ["heavier than", "heavyer than", "the heaviest"], answer: "heavier than", explain: "Ends in y → change y to i and add er.", page: 28, pageBook: "ass" },
    { id: "tt5-u3l2-09", skill: "tt5-u3-l2", form: "mcq", prompt: "Football is ____ handball. (popular)", choices: ["more popular than", "popularer than", "the most popular", "most popular than"], answer: "more popular than", explain: "Long adjective → more ... than.", page: 28, pageBook: "ass" },
    { id: "tt5-u3l2-10", skill: "tt5-u3-l2", form: "mcq", prompt: "Ahmed is ____ boy in the class. (smart)", choices: ["the smartest", "smarter", "the most smart", "smartest than"], answer: "the smartest", explain: "One boy compared with the whole class → the + adjective + est.", page: 29, pageBook: "ass" },
    { id: "tt5-u3l2-11", skill: "tt5-u3-l2", form: "mcq", prompt: "Malak is ____ Rodyna at basketball. (good)", choices: ["better than", "gooder than", "the best", "more good than"], answer: "better than", explain: "good → better than (two people).", page: 74, pageBook: "sb" },
    { id: "tt5-u3l2-12", skill: "tt5-u3-l2", form: "fill", prompt: "hot → hotter → the ____", tiles: ["hottest", "hotest", "most hot"], answer: "hottest", explain: "Consonant + vowel + consonant → double the last letter: hottest.", page: 72, pageBook: "sb" },

    // ── U3 L3 Differently Abled ──
    { id: "tt5-u3l3-01", skill: "tt5-u3-l3", form: "mcq", prompt: "The families never support their differently-abled children.", choices: TF, answer: "False", explain: "The documentary shows the efforts of their families, and the president praised the parents' care.", page: 76, pageBook: "sb" },
    { id: "tt5-u3l3-02", skill: "tt5-u3-l3", form: "mcq", prompt: "The future of the differently-abled is protected by law.", choices: TF, answer: "True", explain: "\"The law and the constitution protect the future of the differently-abled.\"", page: 76, pageBook: "sb" },
    { id: "tt5-u3l3-03", skill: "tt5-u3-l3", form: "mcq", prompt: "Only female differently-abled champions were honored by the president.", choices: TF, answer: "False", explain: "He honored outstanding male and female youth.", page: 76, pageBook: "sb" },
    { id: "tt5-u3l3-04", skill: "tt5-u3-l3", form: "mcq", prompt: "Egypt implemented ____ projects and programs for youth with special abilities.", choices: ["50", "250", "7", "4"], answer: "50", explain: "\"Egypt implemented 50 projects and programs.\"", page: 76, pageBook: "sb" },
    { id: "tt5-u3l3-05", skill: "tt5-u3-l3", form: "mcq", prompt: "A \"documentary\" is ____.", choices: ["a film that gives facts or real-life events", "a set of rules that govern a country", "someone who is excellent", "progress in a task"], answer: "a film that gives facts or real-life events", explain: "documentary = a film or video that gives facts.", page: 77, pageBook: "sb" },
    { id: "tt5-u3l3-06", skill: "tt5-u3-l3", form: "fill", prompt: "____ coming to the party today.", tiles: ["They're", "Their", "There"], answer: "They're", explain: "They're = They are.", page: 30, pageBook: "ass" },
    { id: "tt5-u3l3-07", skill: "tt5-u3-l3", form: "fill", prompt: "Mona and Ahmed brought ____ cat to the park.", tiles: ["their", "there", "they're"], answer: "their", explain: "their = belongs to them.", page: 30, pageBook: "ass" },
    { id: "tt5-u3l3-08", skill: "tt5-u3-l3", form: "mcq", prompt: "____ are a lot of athletes in the competition.", choices: ["There", "Their", "They're"], answer: "There", explain: "There are = something exists.", page: 78, pageBook: "sb" },
    { id: "tt5-u3l3-09", skill: "tt5-u3-l3", form: "mcq", prompt: "The gerund of swim is ____.", choices: ["swimming", "swiming", "swimeing"], answer: "swimming", explain: "Vowel + consonant at the end → double it: swimming.", page: 30, pageBook: "ass" },
    { id: "tt5-u3l3-10", skill: "tt5-u3-l3", form: "mcq", prompt: "The gerund of write is ____.", choices: ["writeing", "writing", "writting"], answer: "writing", explain: "Ends in e → drop the e and add ing.", page: 30, pageBook: "ass" },
    { id: "tt5-u3l3-11", skill: "tt5-u3-l3", form: "fill", prompt: "We even had a ____ last week to learn how we can help them.", tiles: ["session", "abilities", "athletes"], answer: "session", explain: "A session is a meeting for learning or discussion.", page: 30, pageBook: "ass" },

    // ── U3 L4 My Role Model ──
    { id: "tt5-u3l4-01", skill: "tt5-u3-l4", form: "mcq", prompt: "A good character tells lies.", choices: TF, answer: "False", explain: "People with good characters always tell the truth.", page: 81, pageBook: "sb" },
    { id: "tt5-u3l4-02", skill: "tt5-u3-l4", form: "mcq", prompt: "A good character likes to try new things.", choices: TF, answer: "True", explain: "\"They are not afraid to try new things.\"", page: 81, pageBook: "sb" },
    { id: "tt5-u3l4-03", skill: "tt5-u3-l4", form: "mcq", prompt: "A good character never learns from others.", choices: TF, answer: "False", explain: "We learn from parents, teachers, and others' experiences.", page: 81, pageBook: "sb" },
    { id: "tt5-u3l4-04", skill: "tt5-u3-l4", form: "mcq", prompt: "A character is like a tree, and our reputation is like its ____.", choices: ["shadow", "leaves", "roots", "fruit"], answer: "shadow", explain: "\"Our reputation is like its shadow.\"", page: 81, pageBook: "sb" },
    { id: "tt5-u3l4-05", skill: "tt5-u3-l4", form: "fill", prompt: "He is an ____ person. He never lies.", tiles: ["honest", "loyal", "creative"], answer: "honest", explain: "An honest person never lies.", page: 82, pageBook: "sb" },
    { id: "tt5-u3l4-06", skill: "tt5-u3-l4", form: "fill", prompt: "Soldiers are ____ to their country.", tiles: ["loyal", "honest", "creative"], answer: "loyal", explain: "loyal to = always supporting.", page: 82, pageBook: "sb" },
    { id: "tt5-u3l4-07", skill: "tt5-u3-l4", form: "fill", prompt: "I like his ____ ideas. All of them are new.", tiles: ["creative", "loyal", "honest"], answer: "creative", explain: "Creative ideas are new ideas.", page: 82, pageBook: "sb" },
    { id: "tt5-u3l4-08", skill: "tt5-u3-l4", form: "mcq", prompt: "The opposite of famous is ____.", choices: ["unknown", "ugly", "similar", "bad"], answer: "unknown", explain: "famous ≠ unknown.", page: 32, pageBook: "ass" },
    { id: "tt5-u3l4-09", skill: "tt5-u3-l4", form: "mcq", prompt: "The opposite of different is ____.", choices: ["similar", "dishonest", "unkind", "ugly"], answer: "similar", explain: "different ≠ similar.", page: 32, pageBook: "ass" },
    { id: "tt5-u3l4-10", skill: "tt5-u3-l4", form: "mcq", prompt: "In which word is the letter (d) silent?", choices: ["handsome", "hand", "dog", "bed"], answer: "handsome", explain: "The d in handsome is silent. The d in hand is not silent.", page: 82, pageBook: "sb" },
    { id: "tt5-u3l4-11", skill: "tt5-u3-l4", form: "mcq", prompt: "\"My role model is my mother. She likes helping the patients at the hospital.\" She is a ____.", choices: ["nurse", "carpenter", "driver", "architect"], answer: "nurse", explain: "The text says: \"She is a nurse.\"", page: 31, pageBook: "ass" },

    // ── U4 L1 Don't Miss the Chance ──
    { id: "tt5-u4l1-01", skill: "tt5-u4-l1", form: "mcq", prompt: "The Harbin Festival is celebrated in ____ weather.", choices: ["hot", "mild", "warm", "very cold"], answer: "very cold", explain: "It is the largest ice and snow festival.", page: 87, pageBook: "sb" },
    { id: "tt5-u4l1-02", skill: "tt5-u4-l1", form: "mcq", prompt: "In the Sky Lantern Festival, people ____.", choices: ["build sandcastles", "put lanterns in the water", "go hiking", "fly lanterns in the sky"], answer: "fly lanterns in the sky", explain: "They release lanterns as floating lights in the sky.", page: 87, pageBook: "sb" },
    { id: "tt5-u4l1-03", skill: "tt5-u4-l1", form: "mcq", prompt: "The Harbin Festival happens in ____.", choices: ["China", "Thailand", "Egypt", "Qatar"], answer: "China", explain: "\"The festival happens in Harbin, China.\"", page: 86, pageBook: "sb" },
    { id: "tt5-u4l1-04", skill: "tt5-u4-l1", form: "mcq", prompt: "\"Lunar\" means ____.", choices: ["connected to the moon", "happening once a year", "something very bad", "to make something look nicer"], answer: "connected to the moon", explain: "lunar = connected to the moon.", page: 88, pageBook: "sb" },
    { id: "tt5-u4l1-05", skill: "tt5-u4-l1", form: "mcq", prompt: "\"Decorate\" means ____.", choices: ["to make something look nicer", "connected to the moon", "extremely amazing", "happening once a year"], answer: "to make something look nicer", explain: "decorate = make something look nicer.", page: 88, pageBook: "sb" },
    { id: "tt5-u4l1-06", skill: "tt5-u4-l1", form: "fill", prompt: "I want to ____ an email this evening.", tiles: ["write", "right"], answer: "write", explain: "write = put words on paper or a screen.", page: 89, pageBook: "sb" },
    { id: "tt5-u4l1-07", skill: "tt5-u4-l1", form: "fill", prompt: "Close one ____ and look at the board.", tiles: ["eye", "I"], answer: "eye", explain: "eye = the part of the body we see with.", page: 89, pageBook: "sb" },
    { id: "tt5-u4l1-08", skill: "tt5-u4-l1", form: "mcq", prompt: "I had a big ____ of cheese.", choices: ["piece", "peace"], answer: "piece", explain: "piece = a part of something. peace = no war.", page: 89, pageBook: "sb" },
    { id: "tt5-u4l1-09", skill: "tt5-u4-l1", form: "mcq", prompt: "James said, \"I ate ____ much ice cream.\"", choices: ["too", "to", "two"], answer: "too", explain: "too much = more than enough.", page: 34, pageBook: "ass" },
    { id: "tt5-u4l1-10", skill: "tt5-u4-l1", form: "fill", prompt: "The ____ at night are stunning, and they really bring everyone together.", tiles: ["fireworks", "festivals", "decorate"], answer: "fireworks", explain: "Fireworks light up the sky at night.", page: 34, pageBook: "ass" },
    { id: "tt5-u4l1-11", skill: "tt5-u4-l1", form: "mcq", prompt: "Odd one out: fireworks – masks – balloons – textbooks", choices: ["fireworks", "masks", "balloons", "textbooks"], answer: "textbooks", explain: "The others are things we see at festivals. Textbooks are for school.", page: 35, pageBook: "ass" },

    // ── U4 L2 The Amazing World Cup ──
    { id: "tt5-u4l2-01", skill: "tt5-u4-l2", form: "mcq", prompt: "The first World Cup was in 1930 in ____.", choices: ["Uruguay", "Brazil", "Qatar", "Egypt"], answer: "Uruguay", explain: "Hala: \"The first World Cup was in 1930 in Uruguay.\"", page: 91, pageBook: "sb" },
    { id: "tt5-u4l2-02", skill: "tt5-u4-l2", form: "mcq", prompt: "There were 32 countries playing in the 2022 World Cup.", choices: TF, answer: "True", explain: "Haneen: \"It was in 2022 in Qatar. There were 32 countries playing.\"", page: 92, pageBook: "sb" },
    { id: "tt5-u4l2-03", skill: "tt5-u4-l2", form: "mcq", prompt: "In Qatar, all people wore traditional clothing during the World Cup.", choices: TF, answer: "False", explain: "Some wore traditional clothes, but others wore what they liked.", page: 92, pageBook: "sb" },
    { id: "tt5-u4l2-04", skill: "tt5-u4-l2", form: "mcq", prompt: "The most exciting part of the World Cup is the ____.", choices: ["group matches", "final match", "team training", "opening ceremony"], answer: "final match", explain: "\"The final match is the most exciting part of the World Cup.\"", page: 36, pageBook: "ass" },
    { id: "tt5-u4l2-05", skill: "tt5-u4-l2", form: "fill", prompt: "The game cannot end in a ____. One team must win.", tiles: ["tie", "penalty", "dress"], answer: "tie", explain: "A tie = both teams have the same score.", page: 92, pageBook: "sb" },
    { id: "tt5-u4l2-06", skill: "tt5-u4-l2", form: "fill", prompt: "Next month, I will ____ my American friend Susan in Egypt.", tiles: ["host", "apply", "tie"], answer: "host", explain: "host = receive a guest.", page: 92, pageBook: "sb" },
    { id: "tt5-u4l2-07", skill: "tt5-u4-l2", form: "mcq", prompt: "Is this cup ____?", choices: ["your", "yours"], answer: "yours", explain: "No noun after it → possessive pronoun (yours).", page: 94, pageBook: "sb" },
    { id: "tt5-u4l2-08", skill: "tt5-u4-l2", form: "mcq", prompt: "She cooked ____ food.", choices: ["ours", "our"], answer: "our", explain: "A noun (food) comes after it → possessive adjective (our).", page: 94, pageBook: "sb" },
    { id: "tt5-u4l2-09", skill: "tt5-u4-l2", form: "fill", prompt: "This is my camera. It is ____.", tiles: ["mine", "my", "hers"], answer: "mine", explain: "No noun after it → mine.", page: 37, pageBook: "ass" },
    { id: "tt5-u4l2-10", skill: "tt5-u4-l2", form: "fill", prompt: "It is Salma's notebook. I am sure it is ____.", tiles: ["hers", "her", "mine"], answer: "hers", explain: "Salma = she → hers (no noun after it).", page: 37, pageBook: "ass" },
    { id: "tt5-u4l2-11", skill: "tt5-u4-l2", form: "mcq", prompt: "Which word has a soft g that says /j/?", choices: ["giant", "gate", "goose", "gold"], answer: "giant", explain: "g before i says /j/: giant.", page: 94, pageBook: "sb" },

    // ── U4 L3 The World Youth Forum 2017 ──
    { id: "tt5-u4l3-01", skill: "tt5-u4-l3", form: "mcq", prompt: "Egypt held the World Youth Forum 2017 in ____.", choices: ["Sharm El Sheikh", "Cairo", "Aswan", "Alexandria"], answer: "Sharm El Sheikh", explain: "\"Egypt held the World Youth Forum ... in Sharm El Sheikh.\"", page: 96, pageBook: "sb" },
    { id: "tt5-u4l3-02", skill: "tt5-u4-l3", form: "mcq", prompt: "Young people came from ____ countries.", choices: ["70", "113", "3,000", "10"], answer: "113", explain: "\"More than 3,000 young people from 113 countries.\"", page: 96, pageBook: "sb" },
    { id: "tt5-u4l3-03", skill: "tt5-u4-l3", form: "mcq", prompt: "The Forum was about peace, development, and ____.", choices: ["creativity", "sports", "shopping", "festivals"], answer: "creativity", explain: "\"three main ideas: peace, development and creativity.\"", page: 96, pageBook: "sb" },
    { id: "tt5-u4l3-04", skill: "tt5-u4-l3", form: "mcq", prompt: "The Forum only discusses topics about businesses.", choices: TF, answer: "False", explain: "It discussed peace, migration, new cultures, and future leaders.", page: 97, pageBook: "sb" },
    { id: "tt5-u4l3-05", skill: "tt5-u4-l3", form: "mcq", prompt: "The youth have no chance to meet with leaders.", choices: TF, answer: "False", explain: "Sessions and workshops close the gap between youth and decision makers.", page: 97, pageBook: "sb" },
    { id: "tt5-u4l3-06", skill: "tt5-u4-l3", form: "fill", prompt: "Some countries are losing doctors and engineers because of ____ to other countries.", tiles: ["migration", "creativity", "sessions"], answer: "migration", explain: "migration = moving to live in another country.", page: 97, pageBook: "sb" },
    { id: "tt5-u4l3-07", skill: "tt5-u4-l3", form: "fill", prompt: "We had ____ on poetry and history last week.", tiles: ["sessions", "migration", "youth"], answer: "sessions", explain: "sessions = meetings for learning.", page: 97, pageBook: "sb" },
    { id: "tt5-u4l3-08", skill: "tt5-u4-l3", form: "mcq", prompt: "\"Mom said that dad was late for work.\" This is ____ speech.", choices: ["direct", "indirect"], answer: "indirect", explain: "No quotation marks + that → indirect speech.", page: 98, pageBook: "sb" },
    { id: "tt5-u4l3-09", skill: "tt5-u4-l3", form: "mcq", prompt: "Mona said, \"I like the blue dress.\" This is ____ speech.", choices: ["direct", "indirect"], answer: "direct", explain: "Her exact words are in quotation marks → direct speech.", page: 98, pageBook: "sb" },
    { id: "tt5-u4l3-10", skill: "tt5-u4-l3", form: "mcq", prompt: "They said, \"We are very tired.\" In indirect speech:", choices: ["They said that they were very tired.", "They said that we are very tired.", "They said that they are very tired.", "They said that we were very tired."], answer: "They said that they were very tired.", explain: "we → they, are → were.", page: 98, pageBook: "sb" },
    { id: "tt5-u4l3-11", skill: "tt5-u4-l3", form: "mcq", prompt: "\"Decision makers\" are ____.", choices: ["people who have the power to make important choices", "young people", "the movement of people", "the process of growth"], answer: "people who have the power to make important choices", explain: "decision makers = people who make important choices.", page: 38, pageBook: "ass" },

    // ── U4 L4 COP 27, Way to Go ──
    { id: "tt5-u4l4-01", skill: "tt5-u4-l4", form: "mcq", prompt: "Climate change results from the activities of animals.", choices: TF, answer: "False", explain: "Climate change is mostly caused by human activities.", page: 100, pageBook: "sb" },
    { id: "tt5-u4l4-02", skill: "tt5-u4-l4", form: "mcq", prompt: "Global warming means that the earth's temperature becomes higher.", choices: TF, answer: "True", explain: "Global warming is the rise in temperatures.", page: 101, pageBook: "sb" },
    { id: "tt5-u4l4-03", skill: "tt5-u4-l4", form: "mcq", prompt: "Solving the climate change problem is the responsibility of countries' leaders only.", choices: TF, answer: "False", explain: "Everyone should have a positive role. It is everyone's responsibility.", page: 101, pageBook: "sb" },
    { id: "tt5-u4l4-04", skill: "tt5-u4-l4", form: "mcq", prompt: "COP 27 took place in ____.", choices: ["Sharm El-Sheikh", "Cairo", "Qatar", "China"], answer: "Sharm El-Sheikh", explain: "\"It took place in Sharm El-Sheikh.\"", page: 100, pageBook: "sb" },
    { id: "tt5-u4l4-05", skill: "tt5-u4-l4", form: "mcq", prompt: "____ contributes most to greenhouse gases.", choices: ["Solar energy", "Fossil fuels", "Wind turbines", "Electric vehicles"], answer: "Fossil fuels", explain: "Burning fossil fuels releases greenhouse gases.", page: 41, pageBook: "ass" },
    { id: "tt5-u4l4-06", skill: "tt5-u4-l4", form: "mcq", prompt: "Greenhouse gases ____ in climate change.", choices: ["cool the Earth", "block sunlight", "trap heat in the atmosphere", "make the air fresher"], answer: "trap heat in the atmosphere", explain: "Greenhouse gases trap heat and make the Earth warmer.", page: 41, pageBook: "ass" },
    { id: "tt5-u4l4-07", skill: "tt5-u4-l4", form: "mcq", prompt: "Throwing rubbish in the sea ____ the marine ecosystem.", choices: ["protects", "damages", "cleans", "saves"], answer: "damages", explain: "Rubbish hurts sea animals and plants.", page: 41, pageBook: "ass" },
    { id: "tt5-u4l4-08", skill: "tt5-u4-l4", form: "mcq", prompt: "The main cause of climate change is ____.", choices: ["the Earth", "the moon", "sunlight", "human activities"], answer: "human activities", explain: "\"Climate change is mostly caused by human activities.\"", page: 41, pageBook: "ass" },
    { id: "tt5-u4l4-09", skill: "tt5-u4-l4", form: "fill", prompt: "____ leads to the earth's high temperature.", tiles: ["Global warming", "Ecosystem", "Droughts"], answer: "Global warming", explain: "Global warming = the rise in the Earth's temperature.", page: 102, pageBook: "sb" },
    { id: "tt5-u4l4-10", skill: "tt5-u4-l4", form: "fill", prompt: "Factories release ____ into the air.", tiles: ["greenhouse gases", "droughts", "ecosystem"], answer: "greenhouse gases", explain: "Factories release greenhouse gases.", page: 102, pageBook: "sb" },
    { id: "tt5-u4l4-11", skill: "tt5-u4-l4", form: "fill", prompt: "Burning fossil fuels releases a lot of ____, which trap heat in the atmosphere.", tiles: ["greenhouse gases", "fossil fuels", "protect"], answer: "greenhouse gases", explain: "Greenhouse gases trap heat.", page: 40, pageBook: "ass" },
  ];

  // مفيش كتاب حل، فكل إجابة محسوبة من كتاب المدرسة.
  for (const q of questions) q.answerNote = q.answerNote || "إجابة محسوبة";
  // أسئلة كتاب الباهر الخارجي (data/aslam-treetops-baher.js، بيتحمّل قبل الملف ده). صفحاتها pageBook "bh"
  questions.push(...((window.BANK_EXTRAS || {})["aslam-treetops"] || []));

  window.BANKS["aslam-treetops"] = {
    id: "aslam-treetops",
    autoApproved: true,
    kid: "aslam",
    subject: "Tree Tops",
    icon: "🌳",
    lang: "en",
    sourceFile: "1 كتاب المدرسة - Tree Tops 5ب.pdf",
    skills,
    questions,
    excluded: [
      { reason: "مفيش كتاب حل ولا ملحق إجابات، فكل الإجابات محسوبة من كتاب المدرسة." },
      { page: 16, pageBook: "sb", reason: "أسئلة «Listen and complete / Listen and tick / Listen and match» (sb ص 32 و39-40 و45 و68 و102، ass ص 19 و25 و31 و37): نص الاستماع مش موجود." },
      { page: 7, pageBook: "ass", reason: "«My mother goes to work ___ a taxi»: in a taxi صح في الإنجليزي والكتاب بيعلّم by taxi، فالسؤال محيّر." },
      { page: 18, pageBook: "ass", reason: "«scarfs / scarves»: الاتنين مقبولين في الإنجليزي." },
      { page: 25, pageBook: "ass", reason: "«won the Nobel Prize (of / in / for) chemistry»: الكتاب بيقول for والاسم الرسمي in، فأكتر من إجابة." },
      { page: 39, pageBook: "ass", reason: "«The whale is a large fish»: الحوت مش سمكة، فالجملة غلط علميًا." },
      { page: 55, pageBook: "sb", reason: "«Robots can do some jobs of humans» و ass ص 22 «AI becomes popular in education because ...»: النص مش حاسم." },
      { page: 20, pageBook: "ass", reason: "«tick the jobs that can be at NASA» والتوصيل بالصور: محتاجة الصور." },
      { reason: "أسئلة الأمثلة المحلولة في الكتاب (باللون الأحمر)، والكتابة الحرة والفقرات والترقيم والـ word search: اتشالت. ونماذج الامتحانات (ass ص 43-55) ماتاخدش منها، لأن أسئلة الدروس كفاية." },
    ],
  };
})();
