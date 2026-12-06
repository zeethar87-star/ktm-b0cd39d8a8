// بنك أسئلة يقين — لغة إنجليزية 2 ابتدائي ت1 — قرار مجلس الإنجليزي (ideas/yaqeen-english/final.md)
// مهارتين: أدوات الفصل (الوحدة 1) والألوان (الوحدة 2). لكل كلمة شكلين: «اسمعي واختاري الصورة» و«الحرف الناقص».
// الكلمات من صفحات كتاب التقييمات (رقم صفحة PDF). أسئلة «Listen and write» اتعدلت لـ «اسمعي واختاري»،
// لأن نص الاستماع مش موجود (قرار المجلس: مش هنألّف نص استماع).
// الصور إيموجي ودواير ألوان بالكود بس؛ مفيش صور من الكتاب جوه الأسئلة. ومفيش ترجمة عربي للكلمة.
// الألوان 3 بس (red وblue وgreen) لأن دول اللي في صفحات الكتاب اللي اتقرت؛ المجلس قال مانسألش في حاجة ماتدرستش.
window.BANKS = window.BANKS || {};
(function () {
  const COLORS = { red: "#d32f2f", blue: "#1e63d6", green: "#2e9d4a" };
  const PIC = { chair: "🪑", bag: "🎒", door: "🚪", window: "🪟", pen: "🖊️", ruler: "📏",
    // إضافة 28 أكتوبر: كلمات الـ Phonics (الوحدة 1 و2) اللي ليها إيموجي واضح
    cat: "🐱", hat: "🎩", map: "🗺️", cap: "🧢", hen: "🐔", ten: "🔟", bin: "🗑️",
    dog: "🐶", box: "📦", fox: "🦊", sun: "☀️", cup: "☕",
    cake: "🎂", snake: "🐍", grapes: "🍇",
    // إضافة تانية 28 أكتوبر: أصوات الوحدات 4-6، وكلمات كراسة التسميع
    nose: "👃", rose: "🌹", thumb: "👍", teeth: "🦷", thunder: "⚡",
    sheep: "🐑", ship: "🚢", shop: "🏪", fish: "🐟", brush: "🪥",
    cheese: "🧀", chicken: "🍗", beach: "🏖️",
    book: "📖", pencil: "✏️", ball: "⚽", balloon: "🎈", sandwich: "🥪", bed: "🛏️", tree: "🌳", bird: "🐦", TV: "📺" };
  const pic = (w) => ({ value: w, pic: PIC[w] });
  const color = (w) => ({ value: w, color: COLORS[w] });
  const LISTEN = "اسمعي الكلمة واختاري الصورة";
  const MISSING = "اسمعي الكلمة واختاري الحرف الناقص";
  const NOTE = "الإجابة واضحة من الصورة والكلمة؛ ملف الحل صور ومش مربوط بالأسئلة دي.";

  // (الكلمة، المهارة، صفحة المصدر، الاختيارات الغلط في «اسمعي واختاري»، الكلمة بحرف ناقص، الحرف، بطاقات الحروف)
  const WORDS = [
    ["chair", "e2-objects", 7, [color("red"), pic("door")], "ch _ ir", "a", ["a", "e", "o"]],
    ["bag", "e2-objects", 9, [color("blue"), pic("ruler")], "b _ g", "a", ["a", "i", "u"]],
    ["door", "e2-objects", 9, [color("green"), pic("pen")], "d _ or", "o", ["o", "a", "e"]],
    ["window", "e2-objects", 9, [color("red"), pic("chair")], "w _ ndow", "i", ["i", "a", "e"]],
    ["pen", "e2-objects", 9, [color("blue"), pic("bag")], "p _ n", "e", ["e", "a", "i"]],
    ["ruler", "e2-objects", 12, [color("green"), pic("window")], "r _ ler", "u", ["u", "o", "a"]],
    ["red", "e2-colors", 14, [color("blue"), pic("chair")], "r _ d", "e", ["e", "a", "i"]],
    ["blue", "e2-colors", 14, [color("green"), pic("door")], "bl _ e", "u", ["u", "a", "o"]],
    ["green", "e2-colors", 14, [color("red"), pic("pen")], "gr _ en", "e", ["e", "a", "o"]],
    // إضافة 28 أكتوبر — أصوات a وe وi القصيرة (الوحدة 1). الكلمات من نصوص الاستماع في كتاب التقييمات ص 70.
    ["cat", "e2-u1-sounds", 5, [pic("hat"), pic("map")], "c _ t", "a", ["a", "e", "i"]],
    ["hat", "e2-u1-sounds", 5, [pic("cat"), pic("cap")], "h _ t", "a", ["a", "i", "o"]],
    ["map", "e2-u1-sounds", 5, [pic("cap"), pic("hat")], "m _ p", "a", ["a", "e", "o"]],
    ["hen", "e2-u1-sounds", 9, [pic("pen"), pic("ten")], "h _ n", "e", ["e", "a", "i"]],
    ["ten", "e2-u1-sounds", 9, [pic("hen"), pic("pen")], "t _ n", "e", ["e", "i", "a"]],
    ["bin", "e2-u1-sounds", 9, [pic("pen"), pic("ten")], "b _ n", "i", ["i", "e", "u"]],
    // أصوات o وu القصيرة (الوحدة 2، الدرس 2)
    ["dog", "e2-u2-sounds", 16, [pic("fox"), pic("box")], "d _ g", "o", ["o", "a", "u"]],
    ["box", "e2-u2-sounds", 16, [pic("fox"), pic("sun")], "b _ x", "o", ["o", "i", "u"]],
    ["fox", "e2-u2-sounds", 16, [pic("dog"), pic("box")], "f _ x", "o", ["o", "a", "i"]],
    ["sun", "e2-u2-sounds", 16, [pic("cup"), pic("dog")], "s _ n", "u", ["u", "a", "i"]],
    ["cup", "e2-u2-sounds", 16, [pic("cap"), pic("sun")], "c _ p", "u", ["u", "a", "o"]],
    // صوت a الطويل (الوحدة 2، الدرس 4)
    ["cake", "e2-u2-longa", 21, [pic("cat"), pic("cap")], "c _ ke", "a", ["a", "o", "i"]],
    ["snake", "e2-u2-longa", 21, [pic("cake"), pic("grapes")], "sn _ ke", "a", ["a", "o", "u"]],
    ["grapes", "e2-u2-longa", 21, [pic("snake"), pic("cake")], "gr _ pes", "a", ["a", "i", "o"]],
    // إضافة تانية — o وu الطويلة (الوحدة 4). نص الاستماع ص 71: nose، glue، cube، rose.
    ["nose", "e2-u4-longou", 38, [pic("rose"), pic("thumb")], "n _ se", "o", ["o", "a", "u"]],
    ["rose", "e2-u4-longou", 38, [pic("nose"), pic("dog")], "r _ se", "o", ["o", "i", "u"]],
    // th في thumb (الوحدة 4، الدرس 4)
    ["thumb", "e2-u4-th", 43, [pic("teeth"), pic("thunder")], "_ umb", "th", ["th", "sh", "ch"]],
    ["teeth", "e2-u4-th", 43, [pic("thumb"), pic("nose")], "tee _", "th", ["th", "sh", "ch"]],
    ["thunder", "e2-u4-th", 43, [pic("thumb"), pic("sun")], "_ under", "th", ["th", "sh", "ch"]],
    // sh (الوحدة 5، الدرس 4)
    ["sheep", "e2-u5-sh", 53, [pic("ship"), pic("fish")], "_ eep", "sh", ["sh", "ch", "th"]],
    ["ship", "e2-u5-sh", 53, [pic("sheep"), pic("shop")], "_ ip", "sh", ["sh", "ch", "th"]],
    ["shop", "e2-u5-sh", 53, [pic("ship"), pic("fish")], "_ op", "sh", ["sh", "ch", "th"]],
    ["fish", "e2-u5-sh", 53, [pic("ship"), pic("brush")], "fi _", "sh", ["sh", "ch", "th"]],
    ["brush", "e2-u5-sh", 53, [pic("fish"), pic("sheep")], "bru _", "sh", ["sh", "ch", "th"]],
    // ch (الوحدة 6، الدرس 3)
    ["cheese", "e2-u6-ch", 60, [pic("chicken"), pic("beach")], "_ eese", "ch", ["ch", "sh", "th"]],
    ["beach", "e2-u6-ch", 60, [pic("cheese"), pic("ship")], "bea _", "ch", ["ch", "sh", "th"]],
  ];

  const questions = [];
  for (const [word, skill, page, wrong, gap, letter, tiles] of WORDS) {
    const target = COLORS[word] ? color(word) : pic(word);
    const visual = target.pic || "🎨";
    questions.push({
      id: `e2-${word}-listen`, skill, family: word, form: "mcq", say: word, instruction: LISTEN,
      prompt: "🔊 ؟", choices: [target].concat(wrong), answer: word,
      explain: `${visual} = ${word}`, page, sourceNote: "متعدل من «Listen and write» لـ «اسمعي واختاري»", answerNote: NOTE,
    });
    questions.push({
      id: `e2-${word}-letter`, skill, family: word, form: "fill", say: word, instruction: MISSING,
      picture: COLORS[word] ? null : PIC[word], swatch: COLORS[word] || null,
      prompt: gap, tiles, answer: letter, explain: `${visual} ${word}`, page, answerNote: NOTE,
    });
  }

  // ── إضافة 28 أكتوبر: أسئلة عادية لكل دروس الترم الأول ──
  // المصدر: A(صفحة التقييمات، صفحة الحل) — الحل = صفحة التقييمات ناقص 2. EX = نماذج الامتحانات (مفيهاش حل).
  // SB = كتاب المدرسة. اللي مالوش صفحة حل مكتوب عليه «إجابة محسوبة».
  const CALC = "إجابة محسوبة";
  const A = (page, sol) => (sol ? { page, pageBook: "ass", answerPage: sol, answerBook: "sol" } : { page, pageBook: "ass", answerNote: CALC });
  const EX = (page) => ({ page, pageBook: "exam", answerNote: CALC });
  const SB = (page) => ({ page, pageBook: "sb", answerNote: CALC });
  const ORDER = "رتّبي الكلمات واختاري الجملة الصح";
  const mcq = (id, skill, prompt, choices, answer, explain, src, extra) =>
    Object.assign({ id: `e2-${id}`, skill, form: "mcq", prompt, choices, answer, explain }, src, extra);
  const fill = (id, skill, prompt, tiles, answer, explain, src) =>
    Object.assign({ id: `e2-${id}`, skill, form: "fill", prompt, tiles, answer, explain }, src);
  const order = (id, skill, words, choices, answer, explain, src) =>
    mcq(id, skill, words, choices, answer, explain, src, { instruction: ORDER });
  const shape = (w) => ({ value: w, shape: w });
  const SHAPES = [shape("circle"), shape("square"), shape("triangle")];
  const LISTEN_SHAPE = "اسمعي الكلمة واختاري الشكل";

  questions.push(
    // أدوات الفصل
    fill("ob-01", "e2-objects", "I put my pens in my ___.", ["pencil case", "board", "door"], "pencil case", "الأقلام بتتحط في المقلمة: pencil case ✏️", A(9, 7)),
    mcq("ob-02", "e2-objects", "My teacher writes on the ___.", ["board", "bag", "window"], "board", "المدرّسة بتكتب على السبورة: board", A(9, 7)),
    fill("ob-03", "e2-objects", "I put my books in the ___.", ["bag", "board", "window"], "bag", "الكتب بتتحط في الشنطة: bag 🎒", A(9, 7)),
    mcq("ob-04", "e2-objects", "I have an ___.", ["song", "eraser", "ruler"], "eraser", "an قبل الكلمة اللي أولها a أو e أو i أو o أو u: an eraser", A(33, 31)),
    fill("ob-05", "e2-objects", "There is a ___ on the wall.", ["map", "chair", "sun"], "map", "الخريطة بتتعلق على الحيطة: map 🗺️", A(6, 4)),

    // التحية والتعارف
    mcq("gr-01", "e2-u1-greet", "___, I'm Mona.", ["Goodbye", "Hello", "Play"], "Hello", "أول ما نقابل حد نقول Hello 👋", EX(5)),
    fill("gr-02", "e2-u1-greet", "At the end of the day, I say ___.", ["goodbye", "chair", "map"], "goodbye", "آخر اليوم وإحنا ماشيين نقول goodbye 👋", A(6, 4)),
    mcq("gr-03", "e2-u1-greet", "A: ___ is your name?  B: I'm Ahmed.", ["What", "Why", "Where"], "What", "بنسأل عن الاسم بـ What: What is your name?", EX(3)),
    fill("gr-04", "e2-u1-greet", "My ___ is Ali.", ["name", "old", "what"], "name", "My name is Ali = اسمي علي", EX(9)),
    mcq("gr-05", "e2-u1-greet", "My name ___ Heba.", ["are", "is", "am"], "is", "My name is ...", EX(11)),
    fill("gr-06", "e2-u1-greet", "What ___ this?", ["is", "are", "am"], "is", "What is this? = إيه ده؟", EX(2)),
    fill("gr-07", "e2-u1-greet", "This is ___ door.", ["a", "an", "three"], "a", "door أولها حرف ساكن، فبنقول a door", EX(5)),
    order("gr-08", "e2-u1-greet", "is / This / cat / a", ["This is a cat.", "This a is cat.", "Cat is a this."], "This is a cat.", "This is a cat. الجملة بتبدأ بـ This", A(7, 5)),
    order("gr-09", "e2-u1-greet", "teacher / is / She / a", ["She a is teacher.", "She is a teacher.", "Teacher is a she."], "She is a teacher.", "She is a teacher. (She للبنت والست)", A(7, 5)),
    order("gr-10", "e2-u1-greet", "is / That / a / board", ["That is a board.", "That a board is.", "Board is a that."], "That is a board.", "That is a board. (That للحاجة البعيدة)", A(11, 9)),

    // الألوان
    mcq("co-01", "e2-colors", "This is a ___ square.", ["circle", "blue", "triangle"], "blue", "اللون بييجي قبل الشكل: a blue square", A(14, 12)),

    // الأشكال
    mcq("sh-01", "e2-u2-shapes", "🔊 ؟", SHAPES, "circle", "⚪ circle = دايرة", A(14, 12), { say: "circle", instruction: LISTEN_SHAPE }),
    mcq("sh-02", "e2-u2-shapes", "🔊 ؟", SHAPES, "square", "⬜ square = مربع", A(17, 15), { say: "square", instruction: LISTEN_SHAPE }),
    mcq("sh-03", "e2-u2-shapes", "🔊 ؟", SHAPES, "triangle", "🔺 triangle = مثلث", A(14, 12), { say: "triangle", instruction: LISTEN_SHAPE }),
    mcq("sh-04", "e2-u2-shapes", "The shape has 3 sides. It is a ___.", ["triangle", "square", "red"], "triangle", "المثلث triangle ليه 3 أضلاع 🔺", A(14, 12)),
    fill("sh-05", "e2-u2-shapes", "A triangle has ___ sides.", ["three", "four", "two"], "three", "triangle ليه three (3) أضلاع", A(14, 12)),
    mcq("sh-06", "e2-u2-shapes", "___ is this?  - A circle.", ["How", "Who", "What"], "What", "بنسأل عن الحاجة بـ What: What is this?", EX(4)),
    mcq("sh-07", "e2-u2-shapes", "This is a blue ___.", ["orange", "sun", "square"], "square", "بعد اللون بييجي الشكل: a blue square", EX(8)),
    fill("sh-08", "e2-u2-shapes", "This ___ a green triangle.", ["is", "are", "am"], "is", "This is ...", A(17, 15)),
    order("sh-09", "e2-u2-shapes", "is / a / triangle / blue / This", ["This is a blue triangle.", "This is a triangle blue.", "This blue is a triangle."], "This is a blue triangle.", "اللون قبل الشكل: a blue triangle", A(15, 13)),
    order("sh-10", "e2-u2-shapes", "is / What / this ?", ["What this is?", "What is this?", "This is what?"], "What is this?", "السؤال بيبدأ بـ What: What is this?", A(15, 13)),

    // الأرقام والعدّ
    fill("nu-01", "e2-u2-numbers", "🎒🎒  There are ___ bags.", ["two", "one", "three"], "two", "2 شنطة = two bags", A(20, 18)),
    fill("nu-02", "e2-u2-numbers", "🐱  There is ___ cat.", ["one", "two", "four"], "one", "قطة واحدة = one cat", A(20, 18)),
    mcq("nu-03", "e2-u2-numbers", "✏️✏️✏️✏️  How many pencils are there?", ["four pencils", "two pencils", "one pencil"], "four pencils", "4 أقلام = four pencils", A(20, 18)),
    fill("nu-04", "e2-u2-numbers", "📘📘📘  I have ___ books.", ["three", "five", "one"], "three", "3 كتب = three books", A(19, 17)),
    mcq("nu-05", "e2-u2-numbers", "I ___ two pencils.", ["have", "has", "is"], "have", "مع I بنقول have: I have two pencils.", EX(2)),
    mcq("nu-06", "e2-u2-numbers", "How many ___ are there?", ["a chair", "chairs", "chair"], "chairs", "بعد How many الاسم بياخد s: chairs", EX(3)),
    mcq("nu-07", "e2-u2-numbers", "How ___ bags do you have?", ["many", "much", "often"], "many", "بنعدّ بـ How many", EX(5)),
    mcq("nu-08", "e2-u2-numbers", "There are ___ squares on the board.", ["cats", "three", "pencils"], "three", "There are + رقم: three squares", A(33, 31)),
    fill("nu-09", "e2-u2-numbers", "I can see five ___.", ["trees", "tree", "a tree"], "trees", "five يعني أكتر من واحد، فبنزوّد s: trees", EX(4)),
    order("nu-10", "e2-u2-numbers", "pencils / How / are / many / there ?", ["How many pencils are there?", "How pencils many are there?", "How many are pencils there?"], "How many pencils are there?", "How many + الاسم + are there?", A(21, 19)),

    // صوت a الطويل: «Circle the long a» من كتاب المدرسة
    mcq("la-01", "e2-u2-longa", "Long a ?", ["gate", "get"], "gate", "gate فيها a طويلة (بتتنطق زي اسم الحرف). get مفيهاش a.", SB(28), { instruction: "اختاري الكلمة اللي فيها a طويلة" }),
    mcq("la-02", "e2-u2-longa", "Long a ?", ["cab", "cave"], "cave", "cave: a طويلة وفي آخرها e. cab: a قصيرة.", SB(28), { instruction: "اختاري الكلمة اللي فيها a طويلة" }),
    mcq("la-03", "e2-u2-longa", "Long a ?", ["nap", "name"], "name", "name: a طويلة وفي آخرها e. nap: a قصيرة.", SB(28), { instruction: "اختاري الكلمة اللي فيها a طويلة" }),

    // أفعال الفصل
    mcq("ac-01", "e2-u3-actions", "I ___ a picture.", ["read", "write", "draw"], "draw", "بنرسم صورة: draw a picture 🖍️", A(33, 31)),
    mcq("ac-02", "e2-u3-actions", "I ___ a song with my friends.", ["clap", "sing", "draw"], "sing", "بنغنّي أغنية: sing a song 🎤", A(33, 31)),
    mcq("ac-03", "e2-u3-actions", "The boy is ___ a book.", ["standing", "reading", "signing"], "reading", "الكتاب بنقراه: reading a book 📖", A(33, 31)),
    mcq("ac-04", "e2-u3-actions", "I ___ my desk.", ["sing", "clean", "draw"], "clean", "بننضّف الديسك: clean my desk 🧹", A(33, 31)),
    mcq("ac-05", "e2-u3-actions", "I ___ with my friends after school.", ["say", "raise", "play"], "play", "بنلعب مع صحابنا: play ⚽", A(33, 31)),
    fill("ac-06", "e2-u3-actions", "I ___ a circle.", ["draw", "open"], "draw", "الدايرة بنرسمها: draw a circle", A(30, 28)),
    fill("ac-07", "e2-u3-actions", "At the classroom, I ___ on the board.", ["write", "play", "raise"], "write", "على السبورة بنكتب: write ✏️", A(30, 28)),
    fill("ac-08", "e2-u3-actions", "I ___ in my notebook.", ["write", "clean", "sleep"], "write", "في الكشكول بنكتب: write", EX(9)),
    mcq("ac-09", "e2-u3-actions", "He is ___ a song.", ["singing", "stand", "drawing"], "singing", "الأغنية بنغنّيها: singing a song", EX(8)),
    order("ac-10", "e2-u3-actions", "play / I / friends / my / with", ["I play with my friends.", "I with play my friends.", "My friends play I with."], "I play with my friends.", "I + الفعل + الباقي: I play with my friends.", A(32, 30)),

    // أوامر الفصل
    mcq("cm-01", "e2-u3-commands", "___ your book.", ["Sit", "Clap", "Open"], "Open", "Open your book = افتحي كتابك 📖", A(27, 25)),
    mcq("cm-02", "e2-u3-commands", "___ your hand.", ["Draw", "Raise", "Write"], "Raise", "Raise your hand = ارفعي إيدك ✋", A(27, 25)),
    mcq("cm-03", "e2-u3-commands", "___ a circle.", ["Read", "Draw", "Clap"], "Draw", "Draw a circle = ارسمي دايرة", A(27, 25)),
    mcq("cm-04", "e2-u3-commands", "I ___ up.", ["singing", "stand", "drawing"], "stand", "stand up = قومي واقفة", EX(4)),
    fill("cm-05", "e2-u3-commands", "___ your name.", ["Write", "Clap", "Sit"], "Write", "Write your name = اكتبي اسمك", A(32, 30)),
    fill("cm-06", "e2-u3-commands", "I ___ on a chair.", ["sit", "read", "clap"], "sit", "على الكرسي بنقعد: sit 🪑", A(33, 31)),
    fill("cm-07", "e2-u3-commands", "I ___ my hand to speak.", ["raise", "play", "write"], "raise", "قبل ما نتكلم نرفع إيدنا: raise my hand ✋", A(30, 28)),
    order("cm-08", "e2-u3-commands", "Open / window / the", ["Open the window.", "The window open.", "Window the open."], "Open the window.", "الأمر بيبدأ بالفعل: Open the window.", A(32, 30)),
    order("cm-09", "e2-u3-commands", "hands / your / Clap", ["Your hands clap.", "Clap your hands.", "Clap hands your."], "Clap your hands.", "الأمر بيبدأ بالفعل: Clap your hands. 👏", A(32, 30)),

    // العيلة
    mcq("fa-01", "e2-u4-family", "Toka is my ___.", ["brother", "sister", "father"], "sister", "Toka بنت، فهي sister (أخت)", EX(2)),
    fill("fa-02", "e2-u4-family", "👵  This is my ___.", ["grandmother", "father", "brother"], "grandmother", "👵 grandmother = تيتة", A(39, 37)),
    fill("fa-03", "e2-u4-family", "He is my ___.", ["father", "mother", "sister"], "father", "He للراجل: father", A(37)),
    fill("fa-04", "e2-u4-family", "She is my ___.", ["mother", "father", "brother"], "mother", "She للست: mother", A(37)),
    order("fa-05", "e2-u4-family", "is / She / mother / your", ["She is your mother.", "She your is mother.", "Mother is your she."], "She is your mother.", "She is your mother.", A(38, 36)),
    order("fa-06", "e2-u4-family", "my / is / This / grandmother", ["This my is grandmother.", "This is my grandmother.", "My grandmother this is."], "This is my grandmother.", "This is my grandmother.", A(38, 36)),
    order("fa-07", "e2-u4-family", "your / is / This / brother", ["This is your brother.", "This your is brother.", "Your brother is this."], "This is your brother.", "This is your brother.", A(39, 37)),

    // يومي في البيت
    fill("ro-01", "e2-u4-routines", "I brush my ___.", ["hair", "after school", "wake up"], "hair", "brush my hair = بسرّح شعري", A(43, 41)),
    fill("ro-02", "e2-u4-routines", "I play ___.", ["after school", "hair", "wake up"], "after school", "I play after school = بلعب بعد المدرسة", A(43, 41)),
    fill("ro-03", "e2-u4-routines", "I ___ at six.", ["wake up", "hair", "after school"], "wake up", "I wake up at six = بصحى الساعة 6", A(43, 41)),
    mcq("ro-04", "e2-u4-routines", "I ___ my hair.", ["cook", "help", "brush"], "brush", "brush my hair", A(66, 64)),
    mcq("ro-05", "e2-u4-routines", "He ___ at night.", ["sleeps", "cooks", "draws"], "sleeps", "بالليل بننام: He sleeps at night. 😴", A(42, 40)),
    mcq("ro-06", "e2-u4-routines", "He ___ lunch.", ["eats", "sleeps", "brushes"], "eats", "الغدا بناكله: He eats lunch. 🍽️", A(42, 40)),
    order("ro-07", "e2-u4-routines", "brush / I / teeth / my", ["I brush my teeth.", "I my brush teeth.", "My teeth I brush."], "I brush my teeth.", "I brush my teeth. 🪥", A(42, 40)),
    order("ro-08", "e2-u4-routines", "at / seven / wake up / I", ["I wake up at seven.", "I at seven wake up.", "Seven I wake up at."], "I wake up at seven.", "I wake up at seven.", A(42, 40)),

    // فين الحاجة؟
    mcq("wh-01", "e2-u5-where", "The lamp is ___ the table. ⬆️", ["under", "on"], "on", "الأباجورة فوق الترابيزة: on", A(47, 45)),
    mcq("wh-02", "e2-u5-where", "The girl is ___ the bathroom.", ["on", "in"], "in", "البنت جوه الحمام: in", A(47, 45)),
    mcq("wh-03", "e2-u5-where", "The chairs ___ in the dining room.", ["is", "are"], "are", "chairs أكتر من واحد، فبنقول are", A(46, 44)),
    fill("wh-04", "e2-u5-where", "The ball ___ on the table.", ["is", "are", "am"], "is", "حاجة واحدة: The ball is ...", A(47, 45)),
    fill("wh-05", "e2-u5-where", "The bed is ___ the bedroom.", ["in", "under", "next to"], "in", "السرير جوه أوضة النوم: in", SB(66)),
    fill("wh-06", "e2-u5-where", "The flowers are ___ the garden.", ["in", "on", "under"], "in", "الورد جوه الجنينة: in the garden", A(60, 58)),
    order("wh-07", "e2-u5-where", "is / Where / table / the / ?", ["Where is the table?", "Where the table is?", "The table where is?"], "Where is the table?", "السؤال بيبدأ بـ Where: Where is the table?", A(47, 45)),
    order("wh-08", "e2-u5-where", "eat / I / the dining room / in", ["I eat in the dining room.", "I in eat the dining room.", "The dining room I eat in."], "I eat in the dining room.", "I eat in the dining room.", A(47, 45)),

    // شغل البيت
    mcq("hm-01", "e2-u5-home", "My mom ___ dinner.", ["washes", "watches", "cooks"], "cooks", "الأكل بنطبخه: cooks dinner 🍲", A(66, 64)),
    mcq("hm-02", "e2-u5-home", "We ___ TV in the living room.", ["draw", "raise", "watch"], "watch", "التليفزيون بنتفرج عليه: watch TV 📺", A(66, 64)),
    mcq("hm-03", "e2-u5-home", "I help my mom ___ the dinner.", ["wash", "cook", "watch"], "cook", "cook the dinner = نطبخ العشا", A(68, 66)),
    fill("hm-04", "e2-u5-home", "I ___ TV with my family in the living room.", ["watch", "cook", "wash"], "watch", "watch TV 📺", A(68, 66)),
    fill("hm-05", "e2-u5-home", "My sister ___ the dishes.", ["washes", "watches", "cooks"], "washes", "الأطباق بنغسلها: washes the dishes", A(68, 66)),
    mcq("hm-06", "e2-u5-home", "They ___ the house.", ["draws", "clean", "sun"], "clean", "They clean the house = بينضّفوا البيت 🧹", EX(6)),
    fill("hm-07", "e2-u5-home", "My sister reads a ___.", ["book", "chair", "desk"], "book", "بنقرا كتاب: reads a book 📖", EX(10)),

    // أوض البيت
    mcq("rm-01", "e2-u6-rooms", "I brush my teeth in the kitchen.", ["True", "False"], "False", "بنغسل سناننا في الحمام bathroom، مش المطبخ.", A(57, 55)),
    mcq("rm-02", "e2-u6-rooms", "I watch TV in the living room.", ["True", "False"], "True", "التليفزيون في أوضة المعيشة living room.", A(57, 55)),
    mcq("rm-03", "e2-u6-rooms", "I sleep in the balcony.", ["True", "False"], "False", "بننام في أوضة النوم bedroom.", A(57, 55)),
    mcq("rm-04", "e2-u6-rooms", "I eat lunch in the dining room.", ["True", "False"], "True", "بناكل في أوضة السفرة dining room.", A(57, 55)),
    mcq("rm-05", "e2-u6-rooms", "I brush my teeth in the ___.", ["dining room", "bedroom", "bathroom"], "bathroom", "بنغسل سناننا في الحمام: bathroom", A(68, 66)),
    fill("rm-06", "e2-u6-rooms", "I sleep in my ___.", ["bedroom", "kitchen", "garden"], "bedroom", "بننام في أوضة النوم: bedroom 🛏️", A(57, 55)),
    fill("rm-07", "e2-u6-rooms", "I eat in the ___.", ["dining room", "bathroom", "bedroom"], "dining room", "بناكل في أوضة السفرة: dining room", A(57, 55)),
    fill("rm-08", "e2-u6-rooms", "I wash my face in the ___.", ["bathroom", "living room", "garden"], "bathroom", "بنغسل وشنا في الحمام: bathroom", A(57, 55)),

    // There is / There are
    fill("th-01", "e2-u6-thereis", "There ___ a lamp on the table.", ["is", "are"], "is", "a lamp حاجة واحدة: There is", A(60, 58)),
    mcq("th-02", "e2-u6-thereis", "There ___ chairs in the dining room.", ["is", "are"], "are", "chairs أكتر من واحد: There are", A(60, 58)),
    mcq("th-03", "e2-u6-thereis", "There ___ a fridge in the kitchen.", ["is", "are"], "is", "a fridge حاجة واحدة: There is", A(60, 58)),
    fill("th-04", "e2-u6-thereis", "___ tables in the kitchen.", ["There is", "There are"], "There are", "tables أكتر من واحد: There are", A(60, 58)),
    fill("th-05", "e2-u6-thereis", "___ a TV in the living room.", ["There is", "There are"], "There is", "a TV حاجة واحدة: There is", A(60, 58)),
    mcq("th-06", "e2-u6-thereis", "___ three trees in the garden.", ["There is", "There are"], "There are", "three trees أكتر من واحد: There are", A(60, 58)),
    mcq("th-07", "e2-u6-thereis", "There ___ two students.", ["have", "is", "are"], "are", "two students أكتر من واحد: There are", EX(6)),
    mcq("th-08", "e2-u6-thereis", "There ___ dishes in the kitchen.", ["is", "are"], "are", "dishes أكتر من واحد: There are", SB(88)),
    fill("th-09", "e2-u6-thereis", "There is a ___ on the table.", ["lamp", "bedroom", "garden"], "lamp", "الأباجورة على الترابيزة: a lamp", A(60, 58)),
  );

  // ── إضافة تانية 28 أكتوبر: باقي أصوات الترم، وكلمات كراسة التسميع ──
  // كلمة مالهاش إيموجي واضح = «اسمعي واختاري الحروف الناقصة» من غير صورة، أو سؤال مكتوب.
  // EXT = «كراسة تسميع مستر محمد أحمد»: فيها معنى الكلمة بالعربي بس، فالإنجليزي محسوب.
  const EXT = (page) => ({ page, pageBook: "ext", answerNote: CALC });
  const sayFill = (id, skill, word, gap, tiles, answer, explain, src) =>
    Object.assign(fill(id, skill, gap, tiles, answer, explain, src), { say: word, instruction: MISSING });
  const sayPic = (id, skill, word, wrong, explain, src) =>
    mcq(id, skill, "🔊 ؟", [pic(word)].concat(wrong.map(pic)), word, explain, src, { say: word, instruction: LISTEN });
  const FIRST = "اختاري الكلمة اللي بتبدأ بنفس الصوت";
  const HAS = (s) => `اختاري الكلمة اللي فيها ${s}`;

  questions.push(
    // الحرف الساكن في أول الكلمة (الوحدة 3) — كتاب المدرسة ص 38 «Find and Circle»
    mcq("fs-01", "e2-u3-first", "sit ➜ ?", ["sun", "read", "clean"], "sun", "sit وsun الاتنين بيبدأوا بصوت s", SB(38), { instruction: FIRST }),
    mcq("fs-02", "e2-u3-first", "read ➜ ?", ["teacher", "window", "ruler"], "ruler", "read وruler الاتنين بيبدأوا بصوت r", SB(38), { instruction: FIRST }),
    mcq("fs-03", "e2-u3-first", "clap ➜ ?", ["window", "classmate", "sandwich"], "classmate", "clap وclassmate الاتنين بيبدأوا بـ cl", SB(38), { instruction: FIRST }),
    mcq("fs-04", "e2-u3-first", "clean ➜ ?", ["classroom", "rainbow", "scissors"], "classroom", "clean وclassroom الاتنين بيبدأوا بـ cl", SB(38), { instruction: FIRST }),
    mcq("fs-05", "e2-u3-first", "draw ➜ ?", ["door", "sun", "crayons"], "door", "draw وdoor الاتنين بيبدأوا بصوت d", SB(38), { instruction: FIRST }),
    Object.assign(fill("fs-06", "e2-u3-first", "_ un ☀️", ["s", "r", "d"], "s", "sun أولها s زي sit", SB(38)), { say: "sun", instruction: "اسمعي الكلمة واختاري أول حرف" }),
    Object.assign(fill("fs-07", "e2-u3-first", "_ oor 🚪", ["d", "s", "r"], "d", "door أولها d زي draw", SB(38)), { say: "door", instruction: "اسمعي الكلمة واختاري أول حرف" }),
    Object.assign(fill("fs-08", "e2-u3-first", "_ uler 📏", ["r", "d", "s"], "r", "ruler أولها r زي read", SB(38)), { say: "ruler", instruction: "اسمعي الكلمة واختاري أول حرف" }),

    // o وu الطويلة (الوحدة 4)
    sayFill("lo-01", "e2-u4-longou", "cube", "c _ be", ["u", "o", "a"], "u", "cube: u طويلة وفي آخرها e", A(40, 38)),
    sayFill("lo-02", "e2-u4-longou", "glue", "gl _ e", ["u", "o", "a"], "u", "glue: صوت u طويل", A(39, 37)),
    mcq("lo-03", "e2-u4-longou", "🌹", ["rose", "nose", "red"], "rose", "🌹 rose = وردة", SB(55)),
    mcq("lo-04", "e2-u4-longou", "👃", ["net", "nose", "rose"], "nose", "👃 nose = مناخير", SB(55)),

    // th في thumb (الوحدة 4)
    sayFill("tt-01", "e2-u4-th", "math", "ma _", ["th", "sh", "ch"], "th", "math آخرها th", A(43, 41)),
    sayFill("tt-02", "e2-u4-th", "thin", "_ in", ["th", "sh", "ch"], "th", "thin أولها th", A(43, 41)),
    sayFill("tt-03", "e2-u4-th", "thick", "_ ick", ["th", "sh", "ch"], "th", "thick أولها th", A(43, 41)),

    // th في mother (الوحدة 5)
    sayFill("td-01", "e2-u5-th2", "mother", "mo _ er", ["th", "sh", "ch"], "th", "mother فيها th", A(51, 49)),
    sayFill("td-02", "e2-u5-th2", "father", "fa _ er", ["th", "sh", "ch"], "th", "father فيها th", A(51, 49)),
    sayFill("td-03", "e2-u5-th2", "brother", "bro _ er", ["th", "sh", "ch"], "th", "brother فيها th", A(51, 49)),
    sayFill("td-04", "e2-u5-th2", "that", "_ at", ["th", "ch", "sh"], "th", "that أولها th", A(51)),
    mcq("td-05", "e2-u5-th2", "th ?", ["father", "fig"], "father", "father فيها th، وfig لأ", SB(73), { instruction: HAS("th") }),
    mcq("td-06", "e2-u5-th2", "th ?", ["chair", "this"], "this", "this أولها th، وchair أولها ch", SB(73), { instruction: HAS("th") }),
    mcq("td-07", "e2-u5-th2", "th ?", ["the", "man"], "the", "the أولها th", SB(73), { instruction: HAS("th") }),
    mcq("td-08", "e2-u5-th2", "___ is my pencil.", ["The", "That", "They"], "That", "That is my pencil. (That للحاجة البعيدة)", EX(3)),

    // sh (الوحدة 5)
    sayFill("sh2-01", "e2-u5-sh", "dish", "di _", ["sh", "ch", "th"], "sh", "dish آخرها sh", A(54, 52)),

    // ch (الوحدة 6)
    sayFill("ch-01", "e2-u6-ch", "chin", "_ in", ["ch", "sh", "th"], "ch", "chin أولها ch", A(60, 58)),
    sayFill("ch-02", "e2-u6-ch", "lunch", "lun _", ["ch", "sh", "th"], "ch", "lunch آخرها ch", A(60, 58)),
    sayPic("ch-03", "e2-u6-ch", "chicken", ["cheese", "beach"], "🍗 = chicken", SB(89)),
    mcq("ch-04", "e2-u6-ch", "🧀", ["cheese", "chin", "ship"], "cheese", "🧀 cheese = جبنة", SB(89)),

    // كلمات الترم من كراسة التسميع
    sayPic("wd-01", "e2-words", "book", ["pencil", "bag"], "📖 = book", EXT(2)),
    sayPic("wd-02", "e2-words", "pencil", ["book", "ruler"], "✏️ = pencil", EXT(3)),
    sayPic("wd-03", "e2-words", "ball", ["box", "sun"], "⚽ = ball", EXT(4)),
    sayPic("wd-04", "e2-words", "balloon", ["ball", "cake"], "🎈 = balloon", EXT(6)),
    sayPic("wd-05", "e2-words", "sandwich", ["cake", "cup"], "🥪 = sandwich", EXT(13)),
    sayPic("wd-06", "e2-words", "bed", ["chair", "door"], "🛏️ = bed", EXT(15)),
    sayPic("wd-07", "e2-words", "tree", ["bird", "rose"], "🌳 = tree", EXT(15)),
    sayPic("wd-08", "e2-words", "bird", ["cat", "dog"], "🐦 = bird", EXT(15)),
    sayPic("wd-09", "e2-words", "TV", ["window", "door"], "📺 = TV", EXT(17)),
    Object.assign(fill("wd-10", "e2-words", "b _ k", ["oo", "ee", "aa"], "oo", "📖 book", EXT(2)), { say: "book", instruction: MISSING, picture: "📖" }),
    Object.assign(fill("wd-11", "e2-words", "b _ d", ["e", "a", "i"], "e", "🛏️ bed", EXT(15)), { say: "bed", instruction: MISSING, picture: "🛏️" }),
    Object.assign(fill("wd-12", "e2-words", "b _ rd", ["i", "a", "o"], "i", "🐦 bird", EXT(15)), { say: "bird", instruction: MISSING, picture: "🐦" }),
  );

  window.BANKS["yaqeen-english"] = {
    id: "yaqeen-english",
    kid: "yaqeen",
    subject: "لغة إنجليزية",
    icon: "🔤",
    lang: "en",
    sourceFile: "2 كتاب التقييمات - لغة إنجليزية 2ب - ت1.pdf",
    answerFile: "3 حل التقييمات - لغة إنجليزية 2ب - ت1.pdf",
    // قاعدة الوقت (توصية المجلس رقم 1): وحوش العربي المستحقة الأول، والإنجليزي من الباقي بحد 4 دقايق
    autoApproved: true, // مراجعة امتحانات 20 ديسمبر: قاعدة «العربي الأول وبحد 4 دقايق» اتشالت بطلب بابا (28 أكتوبر)
    // الشرح: صفحة كتاب المدرسة (sb). الترتيب زي الكتاب.
    skills: [
      { id: "e2-u1-greet", unit: "Unit 1: Let's Get Started!", name: "التحية والتعارف (Hello / This is)",
        lesson: { title: "Classroom Greetings", page: 6, pageBook: "sb", points: [
          "👋 Hello: أول ما نقابل حد.",
          "👋 Goodbye: وإحنا ماشيين.",
          "What's your name? — My name is Ali.",
          "This is a chair. (حاجة قريبة) • That is a board. (حاجة بعيدة)",
          "He للولد، She للبنت: She is a teacher.",
        ], example: "is / This / cat / a ← This is a cat." } },
      { id: "e2-objects", unit: "Unit 1: Let's Get Started!", name: "أدوات الفصل (Classroom objects)",
        lesson: { title: "Our Classroom Objects", page: 11, pageBook: "sb", points: [
          "🪑 chair • 🎒 bag • 🚪 door • 🪟 window",
          "🖊️ pen • 📏 ruler • eraser • board • pencil case • desk",
          "I put my pens in my pencil case.",
          "My teacher writes on the board.",
          "an قبل eraser: I have an eraser.",
        ] } },
      { id: "e2-u1-sounds", unit: "Unit 1: Let's Get Started!", name: "أصوات a وe وi القصيرة",
        lesson: { title: "Phonics: Short a, e, i", page: 8, pageBook: "sb", points: [
          "a قصيرة: cat 🐱 • hat 🎩 • map 🗺️ • cap 🧢",
          "e قصيرة: pen 🖊️ • ten 🔟 • hen 🐔",
          "i قصيرة: bin 🗑️ • fig • zip",
          "اسمعي الحرف اللي في النص: h _ t ← a",
        ] } },
      { id: "e2-colors", unit: "Unit 2: Colors, Shapes, and Numbers", name: "الألوان (Colors)",
        lesson: { title: "Colors and Shapes", page: 18, pageBook: "sb", points: [
          "🔴 red • 🔵 blue • 🟢 green",
          "🟡 yellow • 🟠 orange",
          "اللون قبل الشكل: This is a red circle.",
          "What color is this? — It is blue.",
        ] } },
      { id: "e2-u2-shapes", unit: "Unit 2: Colors, Shapes, and Numbers", name: "الأشكال (Shapes)",
        lesson: { title: "Colors and Shapes", page: 18, pageBook: "sb", points: [
          "⚪ circle: دايرة",
          "⬜ square: مربع، ليه 4 أضلاع",
          "🔺 triangle: مثلث، ليه 3 أضلاع",
          "What is this? — It is a circle.",
        ] } },
      { id: "e2-u2-sounds", unit: "Unit 2: Colors, Shapes, and Numbers", name: "أصوات o وu القصيرة",
        lesson: { title: "Phonics: Short o, u", page: 21, pageBook: "sb", points: [
          "o قصيرة: dog 🐶 • box 📦 • fox 🦊",
          "u قصيرة: sun ☀️ • cup ☕ • bun",
          "cap 🧢 وcup ☕: حرف واحد بيغيّر الكلمة.",
        ] } },
      { id: "e2-u2-numbers", unit: "Unit 2: Colors, Shapes, and Numbers", name: "الأرقام والعدّ (How many?)",
        lesson: { title: "Numbers and Counting", page: 24, pageBook: "sb", points: [
          "one 1 • two 2 • three 3 • four 4 • five 5",
          "six 6 • seven 7 • eight 8 • nine 9 • ten 10",
          "How many pencils are there?",
          "حاجة واحدة: There is one cat.",
          "أكتر من واحد: There are two bags. (الاسم بياخد s)",
        ] } },
      { id: "e2-u2-longa", unit: "Unit 2: Colors, Shapes, and Numbers", name: "صوت a الطويل (Long a)",
        lesson: { title: "Phonics: Long a", page: 28, pageBook: "sb", points: [
          "a الطويلة بتتنطق زي اسم الحرف.",
          "🎂 cake • lake • gate • cave • 🐍 snake • 🍇 grapes",
          "غالبًا في آخر الكلمة e: cake • name",
          "cat وcap: a قصيرة.",
        ] } },
      { id: "e2-u3-actions", unit: "Unit 3: Classroom Actions & Routines", name: "أفعال الفصل (read, draw, write)",
        lesson: { title: "Classroom Actions", page: 32, pageBook: "sb", points: [
          "📖 read • ✏️ write • 🖍️ draw • 🎨 color",
          "🎤 sing • ⚽ play • 🧹 clean • 🪑 sit",
          "I draw a picture. • I read a book.",
          "بيعمل دلوقتي: The boy is reading.",
        ] } },
      { id: "e2-u3-commands", unit: "Unit 3: Classroom Actions & Routines", name: "أوامر الفصل (Open your book)",
        lesson: { title: "Let's Talk about Class Routines", page: 35, pageBook: "sb", points: [
          "الأمر بيبدأ بالفعل على طول.",
          "Open your book. • Close your book.",
          "Stand up. • Sit down.",
          "Raise your hand. ✋ • Clap your hands. 👏",
          "Write your name.",
        ] } },
      { id: "e2-u3-first", unit: "Unit 3: Classroom Actions & Routines", name: "أول صوت في الكلمة (Initial sounds)",
        lesson: { title: "Phonics: Initial Consonant Sounds", page: 38, pageBook: "sb", points: [
          "اسمعي أول صوت في الكلمة.",
          "sit ☀️ sun: الاتنين أولهم s",
          "draw 🚪 door: الاتنين أولهم d",
          "read 📏 ruler: الاتنين أولهم r",
          "clap • clean • classroom: أولهم cl",
        ] } },
      { id: "e2-u4-family", unit: "Unit 4: Everyday Life", name: "العيلة (My Family)",
        lesson: { title: "My Family", page: 50, pageBook: "sb", points: [
          "mother • father • sister • brother",
          "👵 grandmother • 👴 grandfather",
          "He للراجل والولد: He is my father.",
          "She للست والبنت: She is my mother.",
          "Who's this? — This is my sister.",
        ] } },
      { id: "e2-u4-longou", unit: "Unit 4: Everyday Life", name: "o وu الطويلة (Long o, u)",
        lesson: { title: "Phonics: Long o and u", page: 55, pageBook: "sb", points: [
          "o الطويلة بتتنطق زي اسم الحرف: 👃 nose • 🌹 rose",
          "u الطويلة: cube • glue",
          "غالبًا في آخر الكلمة e: nose • cube",
        ] } },
      { id: "e2-u4-routines", unit: "Unit 4: Everyday Life", name: "يومي في البيت (My Life at Home)",
        lesson: { title: "My Life at Home", page: 57, pageBook: "sb", points: [
          "wake up • eat • play • sleep",
          "brush • read • wash • walk",
          "I brush my teeth. • I wake up at seven.",
          "مع He وShe الفعل بياخد s: He sleeps.",
        ] } },
      { id: "e2-u4-th", unit: "Unit 4: Everyday Life", name: "صوت th (thumb)",
        lesson: { title: "Phonics: Digraph th", page: 61, pageBook: "sb", points: [
          "t + h = th: لسانك بين سنانك والهوا بيطلع.",
          "في الأول: 👍 thumb • ⚡ thunder • thin • thick",
          "في الآخر: 🦷 teeth • math",
        ] } },
      { id: "e2-u5-where", unit: "Unit 5: My Home", name: "فين الحاجة؟ (in / on / under / next to)",
        lesson: { title: "Prepositions of Place", page: 66, pageBook: "sb", points: [
          "Where is it?",
          "on فوق: The lamp is on the table.",
          "under تحت: The ball is under the table.",
          "in جوه: The bed is in the bedroom.",
          "next to جنب: The cup is next to the plate.",
        ] } },
      { id: "e2-u5-th2", unit: "Unit 5: My Home", name: "صوت th (mother / this)",
        lesson: { title: "Phonics: th sound", page: 72, pageBook: "sb", points: [
          "th هنا صوتها زي «ذ»: mother • father • brother",
          "this (قريب) • that (بعيد) • the",
          "mo _ er ← th",
        ] } },
      { id: "e2-u5-home", unit: "Unit 5: My Home", name: "شغل البيت (Actions at Home)",
        lesson: { title: "Actions at Home", page: 74, pageBook: "sb", points: [
          "cook 🍲 • clean 🧹 • help • watch 📺 • wash",
          "My mom cooks lunch.",
          "My father watches TV.",
          "I help my mom.",
        ] } },
      { id: "e2-u5-sh", unit: "Unit 5: My Home", name: "صوت sh (ship)",
        lesson: { title: "Phonics: Digraph sh", page: 79, pageBook: "sb", points: [
          "s + h = sh: صوتها زي «ش».",
          "في الأول: 🚢 ship • 🐑 sheep • 🏪 shop",
          "في الآخر: 🐟 fish • dish • 🪥 brush",
          "ship 🚢 وsheep 🐑: اسمعي كويس!",
        ] } },
      { id: "e2-u6-rooms", unit: "Unit 6: Rooms at Home", name: "أوض البيت (Rooms)",
        lesson: { title: "My Home", page: 83, pageBook: "sb", points: [
          "kitchen • living room • bedroom • bathroom",
          "dining room • garden • hall • balcony",
          "I sleep in the bedroom. 🛏️",
          "I cook in the kitchen.",
          "I brush my teeth in the bathroom.",
        ] } },
      { id: "e2-u6-thereis", unit: "Unit 6: Rooms at Home", name: "There is / There are",
        lesson: { title: "Where Things Are in My House!", page: 88, pageBook: "sb", points: [
          "حاجة واحدة: There is a kitchen.",
          "أكتر من واحد: There are three bedrooms.",
          "There is a lamp on the table.",
          "There are chairs in the dining room.",
        ] } },
      { id: "e2-u6-ch", unit: "Unit 6: Rooms at Home", name: "صوت ch (chin)",
        lesson: { title: "Phonics: Digraph ch", page: 89, pageBook: "sb", points: [
          "c + h = ch: صوتها زي «تش».",
          "في الأول: 🧀 cheese • 🍗 chicken • chin • chair",
          "في الآخر: lunch • 🏖️ beach",
        ] } },
      { id: "e2-words", unit: "مراجعة كلمات الترم", name: "كلمات الترم (كراسة التسميع)",
        lesson: { title: "Words to Remember", page: 15, pageBook: "ext", points: [
          "📖 book • ✏️ pencil • ⚽ ball • 🎈 balloon",
          "🥪 sandwich • 🛏️ bed • 🌳 tree • 🐦 bird • 📺 TV",
          "اسمعي الكلمة وفكّري في صورتها.",
        ] } },
    ].concat((window.YQ_VOCAB || {}).skills || []), // كلمات كونكت بلس: data/yaqeen-english-vocab.js
    questions: questions.concat((window.YQ_VOCAB || {}).questions || []),
    excluded: [
      { page: 14, reason: "«This is a ___» في نشاط 1: الصورة مش باينة في الصفحة، فالإجابة مش محددة." },
      { page: 12, reason: "eraser: مالهاش إيموجي، والمجلس قال الكلمة اللي مالهاش صورة من غير حقوق تطلع من النسخة الأولى." },
      { page: 4, reason: "desk وteacher وstudent: مالهمش إيموجي واضح من غير لبس، فاتأجلوا." },
      { page: 16, reason: "الأشكال والأرقام وكلمات الدرس التاني (box، fan، dog...) اتأجلت بقرار المجلس عشان حجم النسخة." },
      // إضافة 28 أكتوبر (الصفحات هنا صفحات كتاب التقييمات PDF)
      { page: 21, reason: "«Listen and circle» رقم 3: الحل معلّم snake ونص الاستماع (ص 70) بيقول lake، فاتشال." },
      { page: 30, reason: "«She is ___ the desk» مالهاش إجابة في الحل، و«I ___ in my notebook» الحل كاتب فيها cleaning وده غلط، فاتشالوا." },
      { page: 53, reason: "«Listen and complete»: الحل (love، makes) عكس نص الاستماع (help، cooks)، فاتشال." },
      { page: 60, reason: "«Listen and complete» رقم 3 و4: الحل كاتب on ونص الاستماع بيقول next to وunder، فاتشالوا." },
      { page: 51, reason: "«Listen and circle» رقم 1 و2: الحل معلّم father وmother ونص الاستماع (ص 71) بيقول fat وthin، فاتشالوا." },
      { page: 53, reason: "dish وglue وcube وmath وthin وthick وchin وlunch وmother: مالهمش إيموجي واضح، فبقوا «اسمعي واختاري الحروف الناقصة» من غير صورة." },
      { page: 64, reason: "مراجعة 2 سؤال E رقم 10 و12: الحروف الناقصة (--ick، tee--) مش زي نص الاستماع (thin، math)، فاتشالوا." },
      { page: 24, reason: "أسئلة «Look and write» و«Look and match» اللي إجابتها من الصورة بس (صور أشخاص بيعملوا حاجة) اتشالت." },
      { page: 5, reason: "fan وman وfig وzip وbun وlake وgate وcave: مالهمش إيموجي واضح، فاتشالوا من أسئلة السماع." },
    ],
  };
})();
