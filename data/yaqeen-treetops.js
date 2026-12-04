// بنك يقين — Tree Tops 2 ابتدائي ت1. المصدر: «1 كتاب المدرسة - Tree Tops 2ب.pdf» (sb) و«2 كتاب التمارين - Tree Tops 2ب.pdf» (ass).
// رقم الصفحة = رقم صفحة الـ PDF (مش المطبوع).
// الكتاب مش مقسوم ترمين (8 وحدات في كتاب واحد)، فالترم الأول = الوحدات 1-4 (كتاب المدرسة ص 14-123 من 230، والتمارين ص 6-54 من 100).
// مفيش كتاب حل: كل الإجابات محسوبة من نص الكتاب، وعليها answerNote.
window.BANKS = window.BANKS || {};
(function () {
  const PIC = {
    present: "🎁", seeds: "🌱", book: "📖", fox: "🦊", box: "📦", axe: "🪓", six: "6️⃣", ox: "🐂",
    balloons: "🎈", candles: "🕯️", cupcake: "🧁", fork: "🍴", flowers: "💐",
    cake: "🎂", chocolate: "🍫", honey: "🍯", baby: "👶", candy: "🍬", money: "💵",
    butterfly: "🦋",
    bread: "🍞", eggs: "🥚", milk: "🥛", rice: "🍚",
    "police officer": "👮", mushrooms: "🍄", meat: "🥩", king: "👑",
    chess: "♟️", karate: "🥋", "table tennis": "🏓", football: "⚽", basketball: "🏀", swimming: "🏊",
    house: "🏠", mouse: "🐭", cloud: "☁️",
    queen: "👸", square: "🟦", "question mark": "❓",
    medal: "🏅", certificate: "📜",
    sunny: "☀️", rainy: "🌧️", snowy: "❄️", windy: "🌬️", cloudy: "☁️",
    juice: "🧃", bird: "🐦", burger: "🍔", girl: "👧",
    star: "⭐", heart: "❤️", shark: "🦈", car: "🚗",
  };
  const pic = (w) => ({ value: w, pic: PIC[w] });
  const LISTEN = "اسمعي الكلمة واختاري الصورة";
  const MISSING = "اسمعي الكلمة واختاري الحروف الناقصة";
  const CALC = "إجابة محسوبة";
  const SB = (page) => ({ page, pageBook: "sb", answerNote: CALC });
  const AS = (page) => ({ page, pageBook: "ass", answerNote: CALC });

  const mcq = (id, skill, prompt, choices, answer, explain, src, extra) =>
    Object.assign({ id: `tt2-${id}`, skill, form: "mcq", prompt, choices, answer, explain }, src, extra);
  const fill = (id, skill, prompt, tiles, answer, explain, src, extra) =>
    Object.assign({ id: `tt2-${id}`, skill, form: "fill", prompt, tiles, answer, explain }, src, extra);
  // «اسمعي واختاري الصورة»: الكلمة مش مكتوبة في السؤال
  const listen = (id, skill, word, wrong, src) =>
    mcq(id, skill, "🔊 ؟", [pic(word)].concat(wrong.map(pic)), word, `${PIC[word]} = ${word}`, src, { say: word, instruction: LISTEN });
  // «اسمعي واختاري الحروف الناقصة» ببطاقات
  const gap = (id, skill, word, prompt, tiles, answer, src) =>
    fill(id, skill, prompt, tiles, answer, `${PIC[word] || ""} ${word}`.trim(), src,
      Object.assign({ say: word, instruction: MISSING }, PIC[word] ? { picture: PIC[word] } : {}));
  const TF = ["True", "False"];

  const questions = [
    // ── Unit 1 Lesson 1: A Birthday Present ──
    listen("u1l1-01", "tt2-u1-l1", "present", ["seeds", "book"], SB(16)),
    listen("u1l1-02", "tt2-u1-l1", "seeds", ["present", "fox"], SB(16)),
    listen("u1l1-03", "tt2-u1-l1", "fox", ["box", "axe"], SB(21)),
    listen("u1l1-04", "tt2-u1-l1", "six", ["ox", "box"], SB(21)),
    gap("u1l1-05", "tt2-u1-l1", "box", "bo _", ["x", "s", "k"], "x", SB(21)),
    gap("u1l1-06", "tt2-u1-l1", "fox", "fo _", ["x", "s", "k"], "x", SB(21)),
    mcq("u1l1-07", "tt2-u1-l1", "___ we get him a book?", ["Shall", "How", "Good"], "Shall", "اقتراح: Shall we ...? = إيه رأيك ...؟", AS(7)),
    mcq("u1l1-08", "tt2-u1-l1", "How about ___ a book?", ["buying", "buy", "buys"], "buying", "بعد How about الفعل بياخد ing: How about buying ...?", SB(18)),
    fill("u1l1-09", "tt2-u1-l1", "How about playing football?  - That's a good ___.", ["idea", "money", "present"], "idea", "نرد على الاقتراح: That's a good idea.", SB(18)),
    fill("u1l1-10", "tt2-u1-l1", "I have some money in my money ___.", ["box", "shop", "seeds"], "box", "حصّالة الفلوس = money box", SB(18)),

    // ── Unit 1 Lesson 2: Getting Ready for the Party ──
    listen("u1l2-01", "tt2-u1-l2", "balloons", ["candles", "cupcake"], SB(23)),
    listen("u1l2-02", "tt2-u1-l2", "candles", ["balloons", "flowers"], SB(23)),
    listen("u1l2-03", "tt2-u1-l2", "cupcake", ["fork", "candles"], SB(23)),
    listen("u1l2-04", "tt2-u1-l2", "fork", ["flowers", "cupcake"], SB(23)),
    fill("u1l2-05", "tt2-u1-l2", "one bag ➜ two ___", ["bags", "bag"], "bags", "أكتر من واحد بنزوّد s: bags", SB(27)),
    fill("u1l2-06", "tt2-u1-l2", "one candle ➜ six ___", ["candles", "candle"], "candles", "أكتر من واحد بنزوّد s: candles", SB(27)),
    mcq("u1l2-07", "tt2-u1-l2", "🎈🎈🎈  I need ___ balloons.", ["three", "two", "five"], "three", "3 بلالين = three balloons", AS(9)),
    mcq("u1l2-08", "tt2-u1-l2", "Can I come with you?", ["Sure.", "Thirty.", "Goodbye."], "Sure.", "Can I ...? نرد: Sure. = أكيد", SB(24)),
    fill("u1l2-09", "tt2-u1-l2", "Mom is going to the ___ to buy candles.", ["store", "school", "park"], "store", "الحاجات بنشتريها من المحل: store", SB(24)),

    // ── Unit 1 Lesson 3: At the Pastry Shop ──
    listen("u1l3-01", "tt2-u1-l3", "cake", ["chocolate", "honey"], SB(30)),
    listen("u1l3-02", "tt2-u1-l3", "chocolate", ["cake", "candy"], SB(30)),
    listen("u1l3-03", "tt2-u1-l3", "honey", ["baby", "candy"], SB(34)),
    listen("u1l3-04", "tt2-u1-l3", "baby", ["honey", "money"], SB(34)),
    gap("u1l3-05", "tt2-u1-l3", "honey", "hon _", ["ey", "y"], "ey", SB(34)),
    gap("u1l3-06", "tt2-u1-l3", "candy", "cand _", ["y", "ey"], "y", SB(34)),
    gap("u1l3-07", "tt2-u1-l3", "money", "mon _", ["ey", "y"], "ey", SB(34)),
    mcq("u1l3-08", "tt2-u1-l3", "How ___ is the cake?  - It's one hundred pounds.", ["much", "many", "old"], "much", "بنسأل عن السعر بـ How much", SB(31)),
    mcq("u1l3-09", "tt2-u1-l3", "1 ➜ ?", ["first", "third", "second"], "first", "1st = first (الأول)", SB(32)),
    mcq("u1l3-10", "tt2-u1-l3", "3 ➜ ?", ["third", "first", "tenth"], "third", "3rd = third (التالت)", SB(32)),
    fill("u1l3-11", "tt2-u1-l3", "Chocolate is made from cocoa ___.", ["beans", "seeds", "cake"], "beans", "الشوكولاتة من حبوب الكاكاو: cocoa beans", SB(34)),
    mcq("u1l3-12", "tt2-u1-l3", "Eating too much chocolate is good for you.", TF, "False", "الكتاب بيقول: ماتكليش كتير (do not eat too much).", SB(35)),

    // ── Unit 1 Lesson 4: Happy Birthday, Grandpa! ──
    listen("u1l4-01", "tt2-u1-l4", "butterfly", ["balloons", "cake"], SB(38)),
    mcq("u1l4-02", "tt2-u1-l4", "10, 20, 30, ___", ["forty", "fourteen", "fifty"], "forty", "بنعدّ بالعشرات: ten, twenty, thirty, forty", SB(41)),
    mcq("u1l4-03", "tt2-u1-l4", "60 ➜ ?", ["sixty", "sixteen", "six"], "sixty", "60 = sixty • 16 = sixteen", SB(41)),
    fill("u1l4-04", "tt2-u1-l4", "100 = one ___", ["hundred", "ten", "twenty"], "hundred", "100 = one hundred", SB(41)),
    fill("u1l4-05", "tt2-u1-l4", "20 = ___", ["twenty", "twelve", "two"], "twenty", "20 = twenty • 12 = twelve", AS(16)),
    fill("u1l4-06", "tt2-u1-l4", "How ___ is grandpa?  - He is sixty.", ["old", "much", "many"], "old", "بنسأل عن السن بـ How old", SB(41)),
    mcq("u1l4-07", "tt2-u1-l4", "Yesterday, I ___ cake.", ["ate", "eat"], "ate", "Yesterday = امبارح، فبنقول ate (eat في الماضي)", SB(40)),
    fill("u1l4-08", "tt2-u1-l4", "Yesterday, I ___ juice.", ["drank", "drink"], "drank", "Yesterday = امبارح، فبنقول drank (drink في الماضي)", SB(40)),

    // ── Unit 2 Lesson 1: At the Grocery Shop ──
    listen("u2l1-01", "tt2-u2-l1", "bread", ["eggs", "milk"], SB(46)),
    listen("u2l1-02", "tt2-u2-l1", "eggs", ["bread", "milk"], SB(46)),
    mcq("u2l1-03", "tt2-u2-l1", "a ___ of eggs", ["carton", "loaf", "jar"], "carton", "a carton of eggs 🥚 = كرتونة بيض", SB(46)),
    mcq("u2l1-04", "tt2-u2-l1", "a ___ of bread", ["loaf", "bottle", "carton"], "loaf", "a loaf of bread 🍞 = رغيف عيش", SB(46)),
    fill("u2l1-05", "tt2-u2-l1", "a ___ of oil", ["bottle", "loaf", "carton"], "bottle", "a bottle of oil = إزازة زيت", SB(46)),
    fill("u2l1-06", "tt2-u2-l1", "a ___ of jam", ["jar", "loaf", "carton"], "jar", "a jar of jam = برطمان مربى", SB(46)),
    fill("u2l1-07", "tt2-u2-l1", "a ___ of sugar", ["kilo", "loaf", "carton"], "kilo", "a kilo of sugar = كيلو سكر", SB(46)),
    mcq("u2l1-08", "tt2-u2-l1", "one loaf ➜ two ___", ["loaves", "loafs"], "loaves", "a loaf of bread ➜ loaves of bread", SB(46)),

    // ── Unit 2 Lesson 2: Lost at the Supermarket ──
    listen("u2l2-01", "tt2-u2-l2", "police officer", ["balloons", "candy"], SB(52)),
    mcq("u2l2-02", "tt2-u2-l2", "go ➜ ?", ["went", "came", "goed"], "went", "go في الماضي = went", SB(54)),
    mcq("u2l2-03", "tt2-u2-l2", "buy ➜ ?", ["bought", "buyed", "came"], "bought", "buy في الماضي = bought", SB(54)),
    fill("u2l2-04", "tt2-u2-l2", "come ➜ ___", ["came", "comed", "went"], "came", "come في الماضي = came", SB(54)),
    fill("u2l2-05", "tt2-u2-l2", "bring ➜ ___", ["brought", "bringed", "went"], "brought", "bring في الماضي = brought", SB(54)),
    mcq("u2l2-06", "tt2-u2-l2", "How ___ boxes are there?", ["many", "much"], "many", "الحاجة اللي بتتعدّ: How many", SB(55)),
    fill("u2l2-07", "tt2-u2-l2", "How ___ does it cost?  - It costs 20 L.E.", ["much", "many"], "much", "السعر: How much", SB(55)),
    mcq("u2l2-08", "tt2-u2-l2", "The officer helped Kareem.", TF, "True", "الظابط نادى على باباه في الميكروفون وساعده.", SB(54)),
    fill("u2l2-09", "tt2-u2-l2", "Kareem's dad came and thanked the ___.", ["officer", "balloon", "candy"], "officer", "الأب شكر الظابط: thanked the officer", SB(54)),

    // ── Unit 2 Lesson 3: At the Supermarket ──
    listen("u2l3-01", "tt2-u2-l3", "mushrooms", ["meat", "bread"], SB(58)),
    listen("u2l3-02", "tt2-u2-l3", "meat", ["mushrooms", "eggs"], SB(58)),
    listen("u2l3-03", "tt2-u2-l3", "king", ["queen", "meat"], AS(27)),
    gap("u2l3-04", "tt2-u2-l3", "think", "thi _", ["nk", "ng"], "nk", SB(59)),
    gap("u2l3-05", "tt2-u2-l3", "thing", "thi _", ["ng", "nk"], "ng", SB(59)),
    gap("u2l3-06", "tt2-u2-l3", "pink", "pi _", ["nk", "ng"], "nk", SB(58)),
    gap("u2l3-07", "tt2-u2-l3", "king", "ki _", ["ng", "nk"], "ng", AS(27)),
    mcq("u2l3-08", "tt2-u2-l3", "She bought ___ flour.", ["some", "any"], "some", "الجملة المثبتة: some", SB(61)),
    mcq("u2l3-09", "tt2-u2-l3", "She didn't buy ___ milk.", ["any", "some"], "any", "مع النفي (didn't): any", SB(61)),
    fill("u2l3-10", "tt2-u2-l3", "Do you have ___ cheese?", ["any", "some"], "any", "في السؤال: any", SB(62)),

    // ── Unit 2 Lesson 4: Cheap or Expensive? ──
    listen("u2l4-01", "tt2-u2-l4", "rice", ["bread", "eggs"], AS(32)),
    mcq("u2l4-02", "tt2-u2-l4", "How ___ sugar do you want?", ["much", "many"], "much", "sugar مش بيتعدّ: How much", AS(32)),
    mcq("u2l4-03", "tt2-u2-l4", "How ___ jars of honey does he need?", ["many", "much"], "many", "jars بتتعدّ: How many", AS(32)),
    fill("u2l4-04", "tt2-u2-l4", "How ___ milk does she have?", ["much", "many"], "much", "milk مش بيتعدّ: How much", AS(32)),
    fill("u2l4-05", "tt2-u2-l4", "How ___ slices of cake do they want?", ["many", "much"], "many", "slices بتتعدّ: How many", AS(32)),
    mcq("u2l4-06", "tt2-u2-l4", "a ___ of water", ["bottle", "kilo", "stick"], "bottle", "a bottle of water 💧 = إزازة مية", SB(64)),
    fill("u2l4-07", "tt2-u2-l4", "a ___ of rice", ["bag", "bottle", "carton"], "bag", "a bag of rice 🍚 = كيس رز", AS(22)),
    fill("u2l4-08", "tt2-u2-l4", "Shop assistant: Can I ___ you?", ["help", "shop", "bag"], "help", "Can I help you? = أقدر أساعدك؟", AS(30)),
    mcq("u2l4-09", "tt2-u2-l4", "Here you are.  - ___ you.", ["Thank", "Help", "Bag"], "Thank", "Thank you = شكرًا", AS(30)),

    // ── Unit 3 Lesson 1: Sports for All ──
    listen("u3l1-01", "tt2-u3-l1", "chess", ["karate", "table tennis"], SB(71)),
    listen("u3l1-02", "tt2-u3-l1", "karate", ["chess", "football"], SB(71)),
    listen("u3l1-03", "tt2-u3-l1", "table tennis", ["basketball", "chess"], SB(71)),
    listen("u3l1-04", "tt2-u3-l1", "swimming", ["football", "karate"], AS(34)),
    mcq("u3l1-05", "tt2-u3-l1", "We are eleven players. We kick the ball. It is ___.", ["football", "tennis", "chess"], "football", "11 لاعب وبنشوط الكورة: football ⚽", SB(75)),
    mcq("u3l1-06", "tt2-u3-l1", "We throw the ball into the basket. It is ___.", ["basketball", "football", "karate"], "basketball", "الكورة في السلة: basketball 🏀", SB(75)),
    fill("u3l1-07", "tt2-u3-l1", "The boys ___ running.", ["are", "is", "am"], "are", "The boys أكتر من واحد: are running", SB(74)),
    fill("u3l1-08", "tt2-u3-l1", "She ___ jumping with a rope.", ["is", "are", "am"], "is", "She: is jumping", SB(74)),
    mcq("u3l1-09", "tt2-u3-l1", "I ___ practicing hard.", ["am", "is", "are"], "am", "I: am practicing", SB(74)),
    mcq("u3l1-10", "tt2-u3-l1", "I play sports to be ___.", ["fit", "fat", "fun"], "fit", "الرياضة بتخلينا fit (لياقة)", AS(36)),

    // ── Unit 3 Lesson 2: School Football Team ──
    listen("u3l2-01", "tt2-u3-l2", "house", ["mouse", "cloud"], SB(80)),
    listen("u3l2-02", "tt2-u3-l2", "mouse", ["house", "cloud"], SB(80)),
    listen("u3l2-03", "tt2-u3-l2", "cloud", ["mouse", "house"], SB(80)),
    gap("u3l2-04", "tt2-u3-l2", "house", "h _ se", ["ou", "oo", "a"], "ou", SB(80)),
    gap("u3l2-05", "tt2-u3-l2", "cloud", "cl _ d", ["ou", "oo", "a"], "ou", SB(80)),
    mcq("u3l2-06", "tt2-u3-l2", "/aʊ/ ?", ["loud", "you", "too"], "loud", "loud فيها ou زي house. you وtoo لأ.", AS(38), { instruction: "اختاري الكلمة اللي فيها صوت ou زي house" }),
    mcq("u3l2-07", "tt2-u3-l2", "/aʊ/ ?", ["sound", "four", "you"], "sound", "sound زي house. four صوتها تاني.", SB(79), { instruction: "اختاري الكلمة اللي فيها صوت ou زي house" }),
    mcq("u3l2-08", "tt2-u3-l2", "I stand in the goal and stop the ball. I am the ___.", ["goalkeeper", "referee", "coach"], "goalkeeper", "حارس المرمى = goalkeeper 🧤", SB(78)),
    mcq("u3l2-09", "tt2-u3-l2", "I give players a yellow or a red card. I am the ___.", ["referee", "striker", "goalkeeper"], "referee", "الحكم = referee 🟨🟥", SB(78)),

    // ── Unit 3 Lesson 3: Meet an Athlete ──
    listen("u3l3-01", "tt2-u3-l3", "queen", ["king", "square"], SB(86)),
    listen("u3l3-02", "tt2-u3-l3", "square", ["question mark", "queen"], SB(86)),
    listen("u3l3-03", "tt2-u3-l3", "question mark", ["square", "king"], SB(86)),
    gap("u3l3-04", "tt2-u3-l3", "queen", "_ een", ["qu", "sh", "ch"], "qu", SB(86)),
    gap("u3l3-05", "tt2-u3-l3", "quick", "_ ick", ["qu", "sh", "ch"], "qu", SB(86)),
    gap("u3l3-06", "tt2-u3-l3", "square", "s _ are", ["qu", "h", "c"], "qu", SB(86)),
    mcq("u3l3-07", "tt2-u3-l3", "To stay ___, eat vegetables and fruits.", ["healthy", "quick", "lazy"], "healthy", "الخضار والفاكهة بيخلونا healthy (صحتنا كويسة)", SB(84)),
    mcq("u3l3-08", "tt2-u3-l3", "A good athlete stays up late.", TF, "False", "الرياضي الشاطر مايسهرش (quit staying up late).", SB(85)),
    mcq("u3l3-09", "tt2-u3-l3", "A good athlete eats healthy food.", TF, "True", "الرياضي الشاطر بياكل أكل صحي (eat healthy food).", SB(85)),

    // ── Unit 3 Lesson 4: End of Year Celebration ──
    listen("u3l4-01", "tt2-u3-l4", "medal", ["chess", "football"], SB(90)),
    listen("u3l4-02", "tt2-u3-l4", "certificate", ["medal", "cake"], SB(90)),
    mcq("u3l4-03", "tt2-u3-l4", "___ play chess together.", ["Let's", "Let", "Lets"], "Let's", "الاقتراح: Let's + فعل", SB(92)),
    mcq("u3l4-04", "tt2-u3-l4", "Let's visit our ___.", ["grandparents", "lunch", "tennis"], "grandparents", "بنزور جدو وتيتة: visit our grandparents", AS(42)),
    fill("u3l4-05", "tt2-u3-l4", "Let's have ___.", ["lunch", "tennis", "zoo"], "lunch", "Let's have lunch. = يلا نتغدى", AS(42)),
    fill("u3l4-06", "tt2-u3-l4", "Let's play ___.", ["tennis", "lunch", "zoo"], "tennis", "Let's play tennis. = يلا نلعب تنس", AS(42)),
    mcq("u3l4-07", "tt2-u3-l4", "I got a shiny ___ for winning the race.", ["medal", "rope", "cake"], "medal", "اللي بيكسب السباق بياخد medal 🏅", SB(90)),
    fill("u3l4-08", "tt2-u3-l4", "We stood up and sang the National ___.", ["Anthem", "Medal", "Prize"], "Anthem", "النشيد الوطني = National Anthem 🇪🇬", SB(90)),

    // ── Unit 4 Lesson 1: How is the Weather? ──
    listen("u4l1-01", "tt2-u4-l1", "sunny", ["rainy", "snowy"], SB(99)),
    listen("u4l1-02", "tt2-u4-l1", "rainy", ["sunny", "windy"], SB(99)),
    listen("u4l1-03", "tt2-u4-l1", "snowy", ["sunny", "rainy"], SB(101)),
    listen("u4l1-04", "tt2-u4-l1", "windy", ["snowy", "sunny"], SB(101)),
    fill("u4l1-05", "tt2-u4-l1", "It is ___ in summer.", ["sunny", "snowy", "rainy"], "sunny", "الصيف فيه شمس: sunny ☀️", SB(99)),
    mcq("u4l1-06", "tt2-u4-l1", "It is rainy in ___.", ["winter", "summer"], "winter", "المطر في الشتا: winter 🌧️", SB(99)),
    mcq("u4l1-07", "tt2-u4-l1", "How is the weather today?", ["It's sunny.", "I'm fine.", "It's Friday."], "It's sunny.", "سؤال عن الجو، فالرد عن الجو: It's sunny.", SB(99)),
    fill("u4l1-08", "tt2-u4-l1", "Monday, ___, Wednesday", ["Tuesday", "Friday", "Sunday"], "Tuesday", "Monday ➜ Tuesday ➜ Wednesday", AS(47)),
    mcq("u4l1-09", "tt2-u4-l1", "Thursday, ___, Saturday", ["Friday", "Monday", "Sunday"], "Friday", "Thursday ➜ Friday ➜ Saturday", AS(47)),

    // ── Unit 4 Lesson 2: It's Hot Today! ──
    mcq("u4l2-01", "tt2-u4-l2", "He ___ cold.", ["feels", "feel"], "feels", "مع He وShe: feels", SB(107)),
    fill("u4l2-02", "tt2-u4-l2", "They ___ hot.", ["feel", "feels"], "feel", "مع They: feel من غير s", SB(107)),
    mcq("u4l2-03", "tt2-u4-l2", "Winter is so ___!", ["cold", "hot"], "cold", "الشتا برد: cold 🥶", SB(106)),
    fill("u4l2-04", "tt2-u4-l2", "It's so ___ in summer.", ["hot", "cold"], "hot", "الصيف حر: hot 🥵", SB(106)),
    mcq("u4l2-05", "tt2-u4-l2", "We play with leaves in ___.", ["fall", "summer", "spring"], "fall", "الخريف الورق بيقع: fall 🍂", SB(108)),
    fill("u4l2-06", "tt2-u4-l2", "We swim in the sea in ___.", ["summer", "winter", "fall"], "summer", "بنعوم في الصيف: summer 🏖️", SB(108)),
    mcq("u4l2-07", "tt2-u4-l2", "I am the color of water in a pool. I am ___.", ["blue", "glue", "true"], "blue", "لون المية في البيسين: blue 🔵", SB(111)),
    fill("u4l2-08", "tt2-u4-l2", "I stick two things together. I am ___.", ["glue", "juice", "blue"], "glue", "الحاجة اللي بتلزق: glue (صمغ)", SB(111)),
    mcq("u4l2-09", "tt2-u4-l2", "Long u ?", ["blue", "book"], "blue", "blue فيها u طويلة. book لأ.", SB(109), { instruction: "اختاري الكلمة اللي فيها u طويلة زي glue" }),
    listen("u4l2-10", "tt2-u4-l2", "juice", ["milk", "honey"], SB(111)),

    // ── Unit 4 Lesson 3: Seasons and Weather ──
    mcq("u4l3-01", "tt2-u4-l3", "January is the ___ month of the year.", ["first", "second", "fifth"], "first", "January أول شهر: first", SB(113)),
    mcq("u4l3-02", "tt2-u4-l3", "___ is the second month of the year.", ["February", "March", "May"], "February", "تاني شهر: February", SB(113)),
    fill("u4l3-03", "tt2-u4-l3", "March, ___, May", ["April", "June", "July"], "April", "March ➜ April ➜ May", SB(113)),
    fill("u4l3-04", "tt2-u4-l3", "The year ends in ___.", ["December", "January", "May"], "December", "آخر شهر: December", SB(117)),
    mcq("u4l3-05", "tt2-u4-l3", "Summer begins in ___.", ["June", "December", "March"], "June", "الصيف بيبدأ في June", SB(116)),
    mcq("u4l3-06", "tt2-u4-l3", "We harvest rice in ___.", ["August", "April"], "August", "بنزرع الرز في April ونحصده في August", SB(114)),
    listen("u4l3-07", "tt2-u4-l3", "bird", ["girl", "burger"], SB(118)),
    listen("u4l3-08", "tt2-u4-l3", "burger", ["bird", "girl"], SB(118)),
    gap("u4l3-09", "tt2-u4-l3", "bird", "b _ d", ["ir", "ar", "oo"], "ir", SB(118)),
    gap("u4l3-10", "tt2-u4-l3", "girl", "g _ l", ["ir", "ar", "oo"], "ir", SB(118)),

    // ── Unit 4 Lesson 4: Our Math Teacher ──
    listen("u4l4-01", "tt2-u4-l4", "star", ["heart", "shark"], SB(120)),
    listen("u4l4-02", "tt2-u4-l4", "heart", ["star", "car"], SB(120)),
    listen("u4l4-03", "tt2-u4-l4", "shark", ["car", "star"], SB(120)),
    listen("u4l4-04", "tt2-u4-l4", "car", ["shark", "heart"], SB(120)),
    gap("u4l4-05", "tt2-u4-l4", "star", "st _", ["ar", "ir", "oo"], "ar", SB(120)),
    gap("u4l4-06", "tt2-u4-l4", "shark", "sh _ k", ["ar", "ir", "oo"], "ar", SB(120)),
    mcq("u4l4-07", "tt2-u4-l4", "A ___ swims in the sea.", ["shark", "star", "car"], "shark", "القرش بيعوم: shark 🦈", SB(122)),
    mcq("u4l4-08", "tt2-u4-l4", "At night, there is a shining ___ in the sky.", ["star", "shark", "scarf"], "star", "بالليل في السما: star ⭐", SB(122)),
    fill("u4l4-09", "tt2-u4-l4", "It is cold. The girl wears a ___.", ["scarf", "car", "park"], "scarf", "في البرد بنلبس scarf (كوفية) 🧣", SB(122)),
    mcq("u4l4-10", "tt2-u4-l4", "Can you draw a star?  - Yes, I ___.", ["can", "am", "do"], "can", "Can you ...? ➜ Yes, I can.", SB(121)),
  ];
  // أسئلة كتاب الباهر الخارجي (data/yaqeen-treetops-baher.js، بيتحمّل قبل الملف ده). صفحاتها pageBook "bh"
  questions.push(...((window.BANK_EXTRAS || {})["yaqeen-treetops"] || []));

  const L = (title, page, points, example) => Object.assign({ title, page, pageBook: "sb", points }, example ? { example } : {});
  const U1 = "Unit 1: A Birthday Party", U2 = "Unit 2: Going Shopping", U3 = "Unit 3: Sports", U4 = "Unit 4: The Weather";

  window.BANKS["yaqeen-treetops"] = {
    id: "yaqeen-treetops",
    autoApproved: true,
    kid: "yaqeen",
    subject: "Tree Tops",
    icon: "🌳",
    lang: "en",
    sourceFile: "1 كتاب المدرسة - Tree Tops 2ب.pdf",
    skills: [
      { id: "tt2-u1-l1", unit: U1, name: "هدية عيد الميلاد (A Birthday Present)",
        lesson: L("A Birthday Present", 16, [
          "🎁 present • 🌱 seeds • 📖 bookshop • money box",
          "اقتراح: Shall we ...? • How about buying ...? • Let's ...",
          "الرد: That's a good idea.",
          "صوت ks بيتكتب x: 📦 box • 🦊 fox • 6️⃣ six",
        ]) },
      { id: "tt2-u1-l2", unit: U1, name: "تجهيز الحفلة (Getting Ready for the Party)",
        lesson: L("Getting Ready for the Party", 23, [
          "🎈 balloons • 🕯️ candles • 🧁 cupcake • 🍴 fork • 💐 flowers",
          "أكتر من واحد بنزوّد s: a bag ➜ bags",
          "Can I come with you? — Sure.",
        ]) },
      { id: "tt2-u1-l3", unit: U1, name: "محل الحلويات (At the Pastry Shop)",
        lesson: L("At the Pastry Shop", 30, [
          "🎂 cake • 🍫 chocolate • cocoa beans",
          "السعر: How much is the cake? — It's one hundred pounds.",
          "first 1st • second 2nd • third 3rd",
          "ey: 🍯 honey • 💵 money   |   y: 👶 baby • 🍬 candy",
        ]) },
      { id: "tt2-u1-l4", unit: U1, name: "عيد ميلاد جدو (Happy Birthday, Grandpa!)",
        lesson: L("Happy Birthday, Grandpa!", 41, [
          "ten • twenty • thirty • forty • fifty",
          "sixty • seventy • eighty • ninety • one hundred",
          "How old is grandpa? — He is sixty.",
          "الماضي: eat ➜ ate • drink ➜ drank",
        ]) },
      { id: "tt2-u2-l1", unit: U2, name: "عند البقال (At the Grocery Shop)",
        lesson: L("At the Grocery Shop", 46, [
          "a loaf of bread 🍞 • a carton of eggs 🥚",
          "a bottle of oil • a jar of jam • a kilo of sugar",
          "loaf ➜ loaves",
        ]) },
      { id: "tt2-u2-l2", unit: U2, name: "تايه في السوبرماركت (Lost at the Supermarket)",
        lesson: L("Lost at the Supermarket", 54, [
          "👮 police officer ساعد Kareem يلاقي باباه.",
          "go ➜ went • come ➜ came",
          "buy ➜ bought • bring ➜ brought",
          "بنعدّ: How many? • السعر: How much?",
        ]) },
      { id: "tt2-u2-l3", unit: U2, name: "في السوبرماركت (At the Supermarket)",
        lesson: L("At the Supermarket", 58, [
          "🍄 mushrooms • 🥩 meat • dairy products",
          "ng: thing • 👑 king   |   nk: think • pink",
          "المثبت: some • النفي والسؤال: any",
          "She bought some flour. She didn't buy any milk.",
        ]) },
      { id: "tt2-u2-l4", unit: U2, name: "رخيص ولا غالي؟ (Cheap or Expensive?)",
        lesson: L("Cheap or Expensive?", 64, [
          "a bag of • a bottle of • a stick of • a carton of • a kilo of",
          "مش بيتعدّ (sugar, milk): How much?",
          "بيتعدّ (jars, slices): How many?",
          "Can I help you? — Thank you.",
        ]) },
      { id: "tt2-u3-l1", unit: U3, name: "رياضة للكل (Sports for All)",
        lesson: L("Sports for All", 71, [
          "♟️ chess • 🥋 karate • 🏓 table tennis • rope",
          "⚽ football • 🏀 basketball • 🏊 swimming",
          "بيحصل دلوقتي: I am ... • She is ... • They are ... + ing",
          "The boys are running.",
        ]) },
      { id: "tt2-u3-l2", unit: U3, name: "فريق الكورة (School Football Team)",
        lesson: L("School Football Team", 78, [
          "goalkeeper حارس المرمى • referee الحكم • coach المدرب",
          "صوت ou: 🏠 house • 🐭 mouse • ☁️ cloud • loud • sound",
          "four وof course صوتهم تاني.",
        ]) },
      { id: "tt2-u3-l3", unit: U3, name: "قابل بطل (Meet an Athlete)",
        lesson: L("Meet an Athlete", 84, [
          "athlete • fit • quick • healthy",
          "الرياضي الشاطر بياكل صحي ومابيسهرش.",
          "qu صوتها kw: 👸 queen • quick • 🟦 square • ❓ question",
        ]) },
      { id: "tt2-u3-l4", unit: U3, name: "حفلة آخر السنة (End of Year Celebration)",
        lesson: L("End of Year Celebration", 90, [
          "🏅 medal • 📜 certificate • prize • National Anthem",
          "اقتراح: Let's play chess. • Let's have lunch.",
          "الرد: Good idea.",
        ]) },
      { id: "tt2-u4-l1", unit: U4, name: "الجو عامل إيه؟ (How is the Weather?)",
        lesson: L("How is the Weather?", 99, [
          "☀️ sunny • 🌧️ rainy • ❄️ snowy • 🌬️ windy • ☁️ cloudy",
          "How is the weather today? — It's sunny.",
          "Saturday • Sunday • Monday • Tuesday • Wednesday • Thursday • Friday",
        ]) },
      { id: "tt2-u4-l2", unit: U4, name: "النهارده حر! (It's Hot Today!)",
        lesson: L("It's Hot Today!", 105, [
          "hot • warm • cool • cold",
          "He feels hot. • They feel cold.",
          "summer الصيف • fall الخريف • winter الشتا • spring الربيع",
          "u طويلة: blue • glue • true • 🧃 juice",
        ]) },
      { id: "tt2-u4-l3", unit: U4, name: "الشهور والفصول (Seasons and Weather)",
        lesson: L("Seasons and Weather", 113, [
          "January • February • March • April • May • June",
          "July • August • September • October • November • December",
          "Winter: December • Summer: June",
          "ir • ur • er: 🐦 bird • 👧 girl • 🍔 burger",
        ]) },
      { id: "tt2-u4-l4", unit: U4, name: "مدرس الماث (Our Math Teacher)",
        lesson: L("Our Math Teacher", 120, [
          "ar: ⭐ star • 🦈 shark • 🚗 car • card • park",
          "❤️ heart فيها ar برضه.",
          "Can you draw a star? — Yes, I can.",
        ]) },
    ],
    questions,
    excluded: [
      { page: 12, reason: "كل «Listen and ...»: مفيش نص استماع ولا كتاب حل، والإجابة لازم من التسجيل." },
      { page: 101, reason: "stormy: الصورة في الكتاب عاصفة رمل، ومالهاش إيموجي واضح." },
      { page: 99, reason: "cloudy in fall / windy in spring (ص 99) عكس ص 108 (windy in fall / cool in spring)، فمفيش سؤال عن جو الربيع والخريف." },
      { page: 65, reason: "حساب الأسعار من الصور (Look, Read, and Complete): الأسعار في الصور بس، فاتشال." },
      { page: 17, reason: "تمرين التمارين ص 17 (y زي baby ولا زي fly): day وplay وstay مش داخلين في العمودين، فاتشال." },
      { page: 27, reason: "masks وglasses وsales assistant وcashier وmoney box: مالهمش إيموجي واضح من غير لبس." },
      { page: 21, reason: "أسئلة القراءة الطويلة (قصص Finn وTota وأسئلة Why/How) والكتابة الحرة والرسم والـ Word Search اتشالت." },
    ],
  };
})();
