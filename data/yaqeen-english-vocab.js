// كلمات كونكت بلس (المعاصر) ليقين: 24 درس من «كراسة تسميع كلمات المعاصر - ت1» (صفحة الكراسة = رقم الدرس بالترتيب).
// بتتحمّل قبل data/yaqeen-english.js، والبنك بياخد منها المهارات والأسئلة. مشاهد الكلمات في data/words/yaqeen-englishvocab.js.
// الصف: [الإنجليزي، المعنى بالعربي، إيموجي (ممكن فاضي)، جملة قصيرة (لمشهد الكلمة، ممكن فاضية)]
// كل كلمة: سؤال سماع (اسمعي واختاري المعنى)، وسؤال «إيه الكلمة بالإنجليزي؟»، وسؤال الحرف الناقص (للكلمة الواحدة).
(function () {
  const LESSONS = [
    { key: "u1l1", unit: "Unit 1: Let's Get Started!", page: 1, title: "Classroom Greetings", ar: "التحية في الفصل", rows: [
      ["good morning", "صباح الخير", "🌅"], ["hello", "مرحبا", "👋", "Hello, my friend."], ["goodbye", "إلى اللقاء", "🚶", "Goodbye! See you tomorrow."],
      ["chair", "كرسي", "🪑", "I sit on a chair."], ["desk", "مكتب", ""], ["teacher", "معلم", "🧑‍🏫", "My teacher is kind."],
      ["student", "طالب", "🧒", "The student reads a book."], ["school", "مدرسة", "🏫", "I go to school every day."],
      ["learn", "يتعلم", "🧠", "I learn new words."], ["teach", "يعلّم", "👩‍🏫", "My teacher can teach me."], ["sit", "يجلس", ""],
      ["say", "يقول", "🗣️", "I say hello."], ["friends", "أصدقاء", "🧑‍🤝‍🧑", "My friends are kind."], ["okay", "طيب", "🤝", "Okay, let us start."]] },
    { key: "u1l2", unit: "Unit 1: Let's Get Started!", page: 2, title: "Around the Classroom", ar: "حوالين الفصل", rows: [
      ["window", "نافذة / شباك", "🪟", "I look out of the window."], ["notebook", "كراسة", "📓", "I write in my notebook."], ["board", "سبورة", ""],
      ["book", "كتاب", "📖", "I read a book."], ["pen", "قلم جاف", "🖊️", "I write with a pen."], ["bag", "حقيبة", "🎒", "My bag is blue."]] },
    { key: "u1l3", unit: "Unit 1: Let's Get Started!", page: 3, title: "Our Classroom Objects", ar: "حاجات الفصل", rows: [
      ["window", "نافذة / شباك", "🪟"], ["bag", "حقيبة", "🎒"], ["pencil case", "مقلمة", "👝"], ["door", "باب", "🚪", "Please open the door."],
      ["board", "سبورة", ""], ["eraser", "أستيكة", "🧽", "I use an eraser."], ["ruler", "مسطرة", "📏", "I draw a line with a ruler."], ["pencil", "قلم رصاص", "✏️", "I draw with a pencil."]] },
    { key: "u1l4", unit: "Unit 1: Let's Get Started!", page: 4, title: "Phonics Focus", ar: "أصوات a وe وi", rows: [
      ["map", "خريطة", "🗺️", "We look at the map."], ["fan", "مروحة", ""], ["man", "رجل", "👨", "The man is tall."], ["cap", "قبعة", "🧢", "I wear a cap."],
      ["cat", "قطة", "🐱", "The cat drinks milk."], ["fig", "تين", ""], ["pen", "قلم جاف", "🖊️"], ["ten", "عشرة", "🔟", "I have ten pencils."],
      ["hen", "دجاجة", "🐔", "The hen lays an egg."], ["bin", "سلة مهملات", "🗑️", "I put paper in the bin."]] },
    { key: "u2l1", unit: "Unit 2: Colors, Shapes, and Numbers", page: 5, title: "Colors and Shapes", ar: "الألوان والأشكال", rows: [
      ["red", "أحمر", "🔴", "The apple is red."], ["green", "أخضر", "🟢", "The frog is green."], ["blue", "أزرق", "🔵", "The sea is blue."],
      ["orange", "برتقالي", "🟠", "The orange is orange."], ["yellow", "أصفر", "🟡", "The sun is yellow."], ["see", "يرى", "👀", "I see a red ball."],
      ["ball", "كرة", "⚽", "I play with a ball."], ["triangle", "مثلث", "🔺", "A triangle has three sides."], ["square", "مربع", "🟥", "A square has four sides."],
      ["circle", "دائرة", "⭕", "The moon is a circle."]] },
    { key: "u2l2", unit: "Unit 2: Colors, Shapes, and Numbers", page: 6, title: "Phonics Focus", ar: "أصوات o وu", rows: [
      ["fox", "ثعلب", "🦊", "The fox is fast."], ["dog", "كلب", "🐶", "My dog plays with a ball."], ["bun", "كعكة صغيرة", "🥯", "I eat a bun."],
      ["cup", "كوب", "☕", "I drink from a cup."], ["sun", "شمس", "☀️", "The sun is hot."], ["box", "صندوق", "📦", "The box is big."]] },
    { key: "u2l3", unit: "Unit 2: Colors, Shapes, and Numbers", page: 7, title: "Numbers and Counting", ar: "الأرقام من 1 لـ 10", rows: [
      ["one", "1 - واحد", "1️⃣", "I have one pencil."], ["two", "2 - اتنين", "2️⃣", "I have two hands."], ["three", "3 - تلاتة", "3️⃣", "I see three birds."],
      ["four", "4 - أربعة", "4️⃣", "A chair has four legs."], ["five", "5 - خمسة", "5️⃣", "I have five fingers."], ["six", "6 - ستة", "6️⃣", "I see six stars."],
      ["seven", "7 - سبعة", "7️⃣", "A week has seven days."], ["eight", "8 - تمانية", "8️⃣", "I have eight books."], ["nine", "9 - تسعة", "9️⃣", "I see nine balls."],
      ["ten", "10 - عشرة", "🔟", "I have ten pencils."]] },
    { key: "u2l4", unit: "Unit 2: Colors, Shapes, and Numbers", page: 8, title: "Let's Count Together", ar: "نعدّ مع بعض", rows: [
      ["cave", "كهف", ""], ["gate", "بوابة", "⛩️", "Open the gate, please."], ["lake", "بحيرة", "🏞️", "The lake is big."], ["cake", "كعكة", "🎂", "I eat a cake."],
      ["grapes", "عنب", "🍇", "I like grapes."], ["forty", "40 - أربعين", ""], ["thirty", "30 - تلاتين", ""], ["twenty", "20 - عشرين", ""],
      ["ten", "10 - عشرة", "🔟"], ["snake", "ثعبان", "🐍", "The snake is long."], ["ninety", "90 - تسعين", ""], ["eighty", "80 - تمانين", ""],
      ["seventy", "70 - سبعين", ""], ["sixty", "60 - ستين", ""], ["fifty", "50 - خمسين", ""], ["one hundred", "100 - مية", "💯"]] },
    { key: "u3l1", unit: "Unit 3: Classroom Actions & Routines", page: 9, title: "Classroom Actions", ar: "أفعال الفصل", rows: [
      ["sit", "يجلس", "🪑"], ["draw", "يرسم", "🎨", "I draw a cat."], ["clean", "ينظف", "🧹", "I clean my desk."], ["write", "يكتب", "✍️", "I write my name."],
      ["read", "يقرأ", "📖", "I read a story."], ["raise", "يرفع يده", "🙋", "I raise my hand."], ["color", "يلوّن", "🖍️", "I color the star."],
      ["play", "يلعب", "⚽", "I play with my friends."], ["sing", "يغني", "🎤", "I sing a song."], ["stand", "يقف", "🧍", "I stand up."],
      ["children", "أطفال", "🧒", "The children play."], ["close", "يغلق", "📕", "I close my book."], ["open", "يفتح", "📂", "I open my book."],
      ["picture", "صورة", "🖼️", "I draw a picture."]] },
    { key: "u3l2", unit: "Unit 3: Classroom Actions & Routines", page: 10, title: "Class Routines", ar: "روتين الفصل", rows: [
      ["raise your hand", "ارفع يدك", "🙋"], ["close your book", "اغلق كتابك", "📕"], ["open your book", "افتح كتابك", "📖"], ["sit down", "اجلس", "🪑"],
      ["stand up", "قف", "🧍"], ["clap", "يصفق", "👏", "I clap my hands."], ["draw a circle", "ارسم دائرة", "⭕"], ["write your name", "اكتب اسمك", "✍️"]] },
    { key: "u3l3", unit: "Unit 3: Classroom Actions & Routines", page: 11, title: "All About Our Classroom", ar: "كل حاجة عن فصلنا", rows: [
      ["name", "اسم", "🏷️", "My name is Mona."], ["hello", "مرحبا", "👋"], ["story", "قصة", "📚", "I like this story."], ["classroom", "فصل دراسي", "🏫", "Our classroom is clean."]] },
    { key: "u3l4", unit: "Unit 3: Classroom Actions & Routines", page: 12, title: "Phonics Focus", ar: "أصوات أول الكلمة", rows: [
      ["clap", "يصفق", "👏"], ["sun", "شمس", "☀️"], ["sit", "يجلس", "🪑"], ["ruler", "مسطرة", "📏"], ["read", "يقرأ", "📖"], ["door", "باب", "🚪"],
      ["draw", "يرسم", "🎨"], ["classroom", "فصل دراسي", "🏫"], ["clean", "ينظف", "🧹"]] },
    { key: "u4l1", unit: "Unit 4: Everyday Life", page: 13, title: "My Family", ar: "عيلتي", rows: [
      ["sister", "أخت", "👧", "My sister is kind."], ["father", "أب", "👨", "My father is tall."], ["mother", "أم", "👩", "My mother is kind."],
      ["grandfather", "جد", "👴", "My grandfather is old."], ["grandmother", "جدة", "👵", "My grandmother is kind."], ["toy", "لعبة", "🧸", "I play with my toy."],
      ["family", "أفراد العائلة", "👨‍👩‍👧", "I love my family."], ["tall", "طويل", "📏", "My father is tall."], ["brother", "أخ", "👦", "My brother is funny."]] },
    { key: "u4l2", unit: "Unit 4: Everyday Life", page: 14, title: "Phonics Focus", ar: "o وu الطويلة", rows: [
      ["glue", "صمغ", "🧴", "I use glue."], ["cube", "مكعب", "🧊", "I see a cube."], ["nose", "أنف", "👃", "I smell with my nose."], ["rose", "وردة", "🌹", "The rose is red."]] },
    { key: "u4l3", unit: "Unit 4: Everyday Life", page: 15, title: "My Life at Home", ar: "يومي في البيت", rows: [
      ["walk", "يمشي", "🚶", "I walk to school."], ["sleep", "ينام", "😴", "I sleep at night."], ["play", "يلعب", "⚽"], ["brush", "ينظف أسنانه بالفرشاة", "🪥", "I brush my teeth."],
      ["wake up", "يصحى", "🥱"], ["lunch", "وجبة الغداء", "🍱", "I eat lunch at school."], ["breakfast", "وجبة الفطار", "🥞", "I eat breakfast at home."],
      ["wash", "يغسل", "🧼", "I wash my hands."], ["read", "يقرأ", "📖"], ["eat", "يأكل", "🍽️", "I eat lunch."], ["sandwich", "ساندويتش", "🥪", "I eat a sandwich."],
      ["face", "وجه", "👤", "I wash my face."], ["teeth", "أسنان", "🦷", "I brush my teeth."]] },
    { key: "u4l4", unit: "Unit 4: Everyday Life", page: 16, title: "Phonics Focus", ar: "صوت th", rows: [
      ["math", "رياضيات", "➕", "I like math."], ["thunder", "رعد", "⛈️", "I hear the thunder."], ["thumb", "إبهام", "👍", "I have one thumb."],
      ["thick", "سميك", "📚", "This is a thick book."], ["thin", "رفيع", "📏", "This is a thin ruler."], ["teeth", "أسنان", "🦷"]] },
    { key: "u5l1", unit: "Unit 5: My Home", page: 17, title: "Inside My Home", ar: "جوه بيتي", rows: [
      ["garden", "حديقة", "🏡", "I play in the garden."], ["living room", "حجرة المعيشة", "🛋️"], ["bathroom", "حمّام", "🚽"], ["bedroom", "حجرة النوم", "🛏️"],
      ["dining room", "حجرة الطعام", "🍴"], ["kitchen", "مطبخ", "🍳", "My mother cooks in the kitchen."]] },
    { key: "u5l2", unit: "Unit 5: My Home", page: 18, title: "What's in My Home?", ar: "إيه اللي في بيتي؟", rows: [
      ["window", "نافذة / شباك", "🪟"], ["lamp", "لمبة / مصباح", "💡", "The lamp is on the table."], ["bed", "سرير", "🛏️", "I sleep in my bed."], ["chair", "كرسي", "🪑"],
      ["table", "منضدة", ""], ["flower", "زهرة", "🌻", "The flower is yellow."], ["bird", "طائر", "🐦", "The bird is in the tree."], ["plate", "طبق", "🍽️", "The plate is on the table."],
      ["cup", "كوب", "☕"], ["door", "باب", "🚪"]] },
    { key: "u5l3", unit: "Unit 5: My Home", page: 19, title: "My Favorite Room", ar: "أوضتي المفضلة", rows: [
      ["that", "ذلك (للبعيد)", "👉"], ["this", "هذا (للقريب)", "👈"], ["father", "أب", "👨"], ["mother", "أم", "👩"], ["brother", "أخ", "👦"]] },
    { key: "u5l4", unit: "Unit 5: My Home", page: 20, title: "Actions at Home", ar: "شغل البيت", rows: [
      ["sleep", "ينام", "😴"], ["eat", "يأكل", "🍽️"], ["clean", "ينظف", "🧹"], ["cook", "يطبخ", "🍲", "My mother can cook."], ["help", "يساعد", "🙌", "I help my mother."],
      ["sit", "يجلس", "🪑"], ["TV", "التلفاز", "📺"], ["wash", "يغسل", "🧼"], ["read", "يقرأ", "📖"], ["watch", "يشاهد", "🍿", "I watch a film."],
      ["sheep", "خروف", "🐑", "The sheep is white."], ["house", "منزل", "🏠", "My house is big."], ["snack", "وجبة خفيفة", "🍪", "I eat a snack."], ["dinner", "وجبة العشاء", "🍝", "We eat dinner at home."],
      ["dishes", "أطباق", "🥣", "I wash the dishes."], ["toothbrush", "فرشاة أسنان", "🪥", "I use a toothbrush."], ["shop", "محل", "🏪", "I go to the shop."],
      ["plate", "طبق", "🍽️"], ["fish", "سمكة", "🐟", "The fish is in the sea."], ["ship", "سفينة", "🚢", "The ship is on the sea."]] },
    { key: "u6l1", unit: "Unit 6: Rooms at Home", page: 21, title: "Rooms at Home", ar: "أوض البيت", rows: [
      ["dining room", "حجرة الطعام", "🍴"], ["bathroom", "حمّام", "🚽"], ["bedroom", "حجرة النوم", "🛏️"], ["living room", "حجرة المعيشة", "🛋️"],
      ["kitchen", "مطبخ", "🍳"], ["garden", "حديقة", "🏡"]] },
    { key: "u6l2", unit: "Unit 6: Rooms at Home", page: 22, title: "More Rooms", ar: "أوض كمان", rows: [
      ["food", "طعام", "🍔", "I like healthy food."], ["fridge", "ثلاجة", ""], ["shower", "دش", "🚿", "I take a shower."], ["balcony", "شرفة / بلكونة", ""], ["hall", "صالة", ""]] },
    { key: "u6l3", unit: "Unit 6: Rooms at Home", page: 23, title: "Where Things Are", ar: "الحاجة فين؟", rows: [
      ["lunch", "وجبة الغداء", "🍱"], ["chicken", "دجاج", "🍗", "I eat chicken."], ["chin", "ذقن", "🧔", "I touch my chin."], ["beach", "شاطئ", "🏖️", "I play on the beach."],
      ["cheese", "جبنة", "🧀", "I like cheese."]] },
    { key: "u6l4", unit: "Unit 6: Rooms at Home", page: 24, title: "I Can Read and Write", ar: "أقدر أقرأ وأكتب", rows: [
      ["big", "كبير", "🐘", "The elephant is big."], ["table", "منضدة", ""], ["eat", "يأكل", "🍽️"], ["face", "وجه", "👤"], ["wash", "يغسل", "🧼"], ["cup", "كوب", "☕"]] },
  ];

  const slug = (en) => en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const VOWELS = ["a", "e", "i", "o", "u"];
  const NOTE = "المعنى من كراسة تسميع كلمات المعاصر (كونكت بلس)";
  const LISTEN_AR = "اسمعي الكلمة واختاري معناها";
  const PICK_EN = "اختاري الكلمة الإنجليزي الصح";
  const MISSING = "اسمعي الكلمة واختاري الحرف الناقص";
  const skills = [];
  const questions = [];
  const words = [];
  const seenWord = new Set();

  // الحرف الناقص: أول حرف علّة (أو حرفين زي oo وee). الكلمة اللي فيها حرفين علّة مختلفين جنب بعض (زي ea) بنسيبها.
  function gapOf(en) {
    if (!/^[a-z]{3,10}$/.test(en)) return null;
    const m = /[aeiou]{1,2}/.exec(en.slice(1));
    if (!m) return null;
    const i = m.index + 1, v = m[0];
    if (v.length === 2 && v[0] !== v[1]) return null;
    const pool = v.length === 2 ? ["oo", "ee", "aa", "ii", "uu"] : VOWELS;
    const tiles = [v].concat(pool.filter((x) => x !== v).slice(0, 2));
    return { gap: `${en.slice(0, i)} _ ${en.slice(i + v.length)}`.replace(/\s+_\s+$/, " _"), letter: v, tiles };
  }

  for (const L of LESSONS) {
    const sid = `e2v-${L.key}`;
    const pool = L.rows;
    skills.push({
      id: sid, unit: L.unit, name: `كلمات: ${L.ar} (كونكت بلس)`,
      lesson: { title: L.title, page: L.page, pageBook: "cp", points: pool.map((r) => `${r[2] ? r[2] + " " : ""}${r[0]} = ${r[1]}`).concat(["اسمعي الكلمة وفكّري في معناها، وبعدين اكتبيها."]) },
    });
    pool.forEach((r, idx) => {
      const [en, ar, emoji, sentence] = r;
      const base = `e2v-${slug(en)}-${L.key}`;
      const src = { skill: sid, family: slug(en), page: L.page, pageBook: "cp", answerNote: NOTE };
      const others = pool.filter((o, k) => k !== idx && o[1] !== ar && o[0] !== en);
      const pick = (arr, f) => {
        const out = [], seen = new Set();
        for (let k = 0; k < arr.length && out.length < 2; k++) {
          const o = arr[(idx + 1 + k * 2) % arr.length], v = f(o);
          if (!seen.has(v)) { seen.add(v); out.push(v); }
        }
        return out;
      };
      const wrongAr = pick(others, (o) => o[1]), wrongEn = pick(others, (o) => o[0]);
      const explain = `${emoji ? emoji + " " : ""}${en} = ${ar}`;
      if (wrongAr.length === 2) {
        questions.push(Object.assign({ id: `${base}-ar`, form: "mcq", say: en, instruction: LISTEN_AR, prompt: "🔊 ؟", choices: [ar].concat(wrongAr), answer: ar, explain }, src));
      }
      if (wrongEn.length === 2) {
        questions.push(Object.assign({ id: `${base}-en`, form: "mcq", instruction: PICK_EN, prompt: `${emoji ? emoji + "  " : ""}${ar}`, choices: [en].concat(wrongEn), answer: en, explain }, src));
      }
      const g = gapOf(en);
      if (g) {
        questions.push(Object.assign({ id: `${base}-ltr`, form: "fill", say: en, instruction: MISSING, picture: emoji || ar, prompt: g.gap, tiles: g.tiles, answer: g.letter, explain }, src));
      }
      if (sentence && emoji && !/\s/.test(en) && !seenWord.has(en)) {
        seenWord.add(en);
        words.push({ id: `yv-${slug(en)}`, word: en, emoji, icon: emoji, sentence, skill: sid, scene: /^u(2|4l4)/.test(L.key) ? "sky" : "room" });
      }
    });
  }
  window.YQ_VOCAB = { lessons: LESSONS.map((L) => ({ key: L.key, page: L.page, n: L.rows.length })), skills, questions, words };
})();
