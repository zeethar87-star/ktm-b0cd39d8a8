// البوابة الذهبية — إنجليزي أسلم (كونكت، الوزارة). بنك aslam-english بس. ثلاث مهارات:
//  en5-u2-l2 a / an / some / any (ص 30)، en5-u3-l2 الماضي البسيط (ص 47)، en5-u5-l2 صفات المقارنة (ص 83).
// كل الجمل من قوالب بقوايم مكتوبة باليد (فاعل وفعل ومفعول متوافقين)، وكل سؤال ليه إجابة واحدة صح.
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const words = (s) => s.split(" ");
  const art = (n) => (/^[aeiou]/.test(n) ? "an" : "a");
  const L = (text, err) => (err ? { text, dir: "ltr", err } : { text, dir: "ltr" });
  const R = (text, err) => (err ? { text, err } : { text });
  const mcqOf = (answer, wrongs) => ({ form: "mcq", answer, choices: [{ text: answer, dir: "ltr" }].concat(wrongs.map((w) => ({ text: w[0], dir: "ltr", err: w[1] }))) });
  const buildOf = (r, answer, extra, err) => ({ form: "build", tiles: r.shuffle(answer.concat(extra)), answer, dir: "ltr", errOf: () => err });

  // ═════════════ a / an / some / any ═════════════
  const P2 = [["I", 0], ["We", 0], ["They", 0], ["Ali", 1], ["Mona", 1], ["Sara", 1], ["My brother", 1]];
  const VF = { eat: ["eat", "eats"], have: ["have", "has"], want: ["want", "wants"], drink: ["drink", "drinks"] };
  const SG_A = ["banana", "sandwich", "carrot", "cake", "tomato"]; // أول صوت ساكن
  const SG_AN = ["egg", "apple", "orange", "onion"]; // أول صوت متحرك
  const PL = ["apples", "eggs", "bananas", "carrots", "oranges", "cookies"];
  const UN_EAT = ["rice", "bread"];
  const UN_DRINK = ["milk", "water"];

  function u2case(r, kind) {
    const [S, third] = r.pick(P2);
    const c = { kind, S, third, neg: false };
    let verbs = ["eat", "have", "want"];
    if (kind === "a") c.N = r.pick(SG_A);
    else if (kind === "an") c.N = r.pick(SG_AN);
    else if (kind === "some") {
      const g = r.pick(["pl", "ue", "ud"]);
      c.N = r.pick(g === "pl" ? PL : g === "ue" ? UN_EAT : UN_DRINK);
      c.plural = g === "pl";
      verbs = g === "ud" ? ["drink", "have"] : ["eat", "have"];
    } else {
      c.N = r.pick(PL.concat(UN_EAT, UN_DRINK));
      c.plural = PL.includes(c.N);
      c.neg = true;
    }
    if (c.neg) {
      c.aux = third ? "doesn't" : "don't";
      c.base = "have";
      c.phrase = `any ${c.N}`;
      c.frame = `${S} ${c.aux} have ____.`;
      c.tokens = words(S).concat([c.aux, "have", "any", c.N]);
      c.wrongs = [[`some ${c.N}`, "some ولا any"], [`${art(c.N)} ${c.N}`, c.plural ? "مفرد ولا جمع" : "معدود ولا لأ"]];
      c.extra = "some";
    } else {
      const v = r.pick(verbs);
      c.base = v;
      c.verb = VF[v][third];
      c.phrase = kind === "some" ? `some ${c.N}` : `${kind} ${c.N}`;
      c.frame = `${S} ${c.verb} ____.`;
      c.tokens = words(S).concat([c.verb], words(c.phrase));
      if (kind === "a") { c.wrongs = [[`an ${c.N}`, "a ولا an"], [c.N, "نسيت a / an"]]; c.extra = "an"; }
      else if (kind === "an") { c.wrongs = [[`a ${c.N}`, "a ولا an"], [c.N, "نسيت a / an"]]; c.extra = "a"; }
      else { c.wrongs = [[`any ${c.N}`, "some ولا any"], [`${art(c.N)} ${c.N}`, c.plural ? "مفرد ولا جمع" : "معدود ولا لأ"]]; c.extra = "any"; }
    }
    c.sentence = `${c.tokens.join(" ")}.`;
    const sound = kind === "a" ? "ساكن" : "متحرك";
    c.rule = kind === "a" ? `${c.N} بتبدأ بصوت ساكن ← a` : kind === "an" ? `${c.N} بتبدأ بصوت متحرك ← an`
      : kind === "some" ? "جملة مثبتة + جمع أو مش معدود ← some" : "جملة منفية + جمع أو مش معدود ← any";
    c.hints = kind === "a" || kind === "an"
      ? [`بص على أول صوت في كلمة ${c.N}: ساكن ولا متحرك؟`, `${c.N} بتبدأ بصوت ${sound}، يبقى ${kind}.`]
      : kind === "some" ? ["الجملة مثبتة (مفيهاش not)، والكلمة بعدها جمع أو مش معدودة.", "مثبتة + جمع أو مش معدودة = some."]
        : [`الجملة فيها ${c.aux} (منفية).`, "منفية + جمع أو مش معدودة = any."];
    return c;
  }

  function u2steps(r, c) {
    const k = c.kind;
    const an = k === "a" || k === "an";
    // الاختيارات التلاتة هي المعايير الحقيقية اللي الولد بيتلخبط بينها: الصوت، نوع الجملة، مفرد/جمع
    const F_SOUND = `أول صوت في كلمة ${c.N}`; const F_NEG = "الجملة مثبتة ولا منفية (أو سؤال)"; const F_NUM = `${c.N} مفرد ولا جمع / معدودة ولا لأ`;
    const dec = an ? { q: `إيه اللي لازم تبص عليه عشان تختار a ولا an؟`, ans: F_SOUND, wr: [F_NUM, F_NEG],
      h: ["الفرق بين a و an في الصوت اللي بعده.", `بص على بداية كلمة ${c.N}.`], why: "a و an بيتحددوا بأول صوت في الكلمة اللي بعدهم." }
      : { q: "إيه اللي هيحدد some ولا any؟", ans: F_NEG, wr: [F_SOUND, F_NUM],
        h: ["some و any الفرق بينهم في نوع الجملة.", "بص: فيها not ولا لأ؟"], why: "some في المثبتة، و any في المنفية والأسئلة." };
    const tool = k === "a" ? { ans: "صوت ساكن ← a", wr: [["صوت متحرك (a e i o u) ← an", "a ولا an"], ["جمع أو مش معدود ← some", "معدود ولا لأ"]] }
      : k === "an" ? { ans: "صوت متحرك (a e i o u) ← an", wr: [["صوت ساكن ← a", "a ولا an"], ["منفية أو سؤال ← any", "some ولا any"]] }
        : k === "some" ? { ans: "مثبتة + جمع أو مش معدود ← some", wr: [["منفية أو سؤال ← any", "some ولا any"], ["مفرد ← a / an", "معدود ولا لأ"]] }
          : { ans: "منفية أو سؤال + جمع أو مش معدود ← any", wr: [["مثبتة ← some", "some ولا any"], ["مفرد ← a / an", "معدود ولا لأ"]] };
    const why = k === "a" ? `${c.N}: أول صوت ساكن، يبقى a.` : k === "an" ? `${c.N}: أول صوت متحرك، يبقى an.`
      : k === "some" ? `${c.N}: جملة مثبتة، يبقى some.` : `${c.N}: جملة منفية، يبقى any.`;
    const lastLetter = `عشان بنبص على آخر حرف في ${c.N} مش على أول صوت`;
    const rs = k === "a" ? { ans: `عشان ${c.N} بتبدأ بصوت ساكن`, wr: [[`عشان ${c.N} بتبدأ بصوت متحرك`, "a ولا an"], [lastLetter, "اختيار القاعدة"]] }
      : k === "an" ? { ans: `عشان ${c.N} بتبدأ بصوت متحرك`, wr: [[`عشان ${c.N} بتبدأ بصوت ساكن`, "a ولا an"], [lastLetter, "اختيار القاعدة"]] }
        : k === "some" ? { ans: "عشان الجملة مثبتة (من غير not)", wr: [["عشان الجملة منفية", "some ولا any"], ["عشان some بتيجي مع المفرد المعدود زي a / an", "معدود ولا لأ"]] }
          : { ans: `عشان الجملة منفية (فيها ${c.aux})`, wr: [["عشان الجملة مثبتة", "some ولا any"], ["عشان any بتيجي مع المفرد المعدود زي a / an", "معدود ولا لأ"]] };
    return {
      steps: [
        { step: "decompose", icon: "🔍", title: "فكّ السؤال", form: "mcq", q: dec.q, answer: dec.ans, choices: [R(dec.ans)].concat(dec.wr.map((t) => R(t, "فهم المطلوب"))), hints: dec.h, why: dec.why },
        { step: "tool", icon: "🧠", title: "اختار القاعدة", form: "mcq", q: "القاعدة المناسبة هنا إيه؟", answer: tool.ans, choices: [R(tool.ans)].concat(tool.wr.map((w) => R(w[0], w[1]))),
          hints: an ? ["a قبل الصوت الساكن، و an قبل الصوت المتحرك.", `الحرف الأول في ${c.N} هو ${c.N[0]}.`] : ["some للمثبتة، و any للمنفية والأسئلة.", "بص على الجملة: فيها not ولا لأ؟"], why },
        { step: "build", icon: "🧱", title: "ركّب الحل", form: "build", q: "رتّب الجملة. فيه بطاقة زيادة.", tiles: r.shuffle(c.tokens.concat(c.extra)), answer: c.tokens, dir: "ltr",
          errOf: () => "التنفيذ", hints: [`ابدأ بالفاعل: ${c.S}.`, `الأداة (${k}) قبل ${c.N} على طول.`], why: c.sentence },
        { step: "reason", icon: "💬", title: "اشرح قرارك", form: "mcq", q: `ليه ${c.phrase.split(" ")[0]}؟`, answer: rs.ans, choices: [R(rs.ans)].concat(rs.wr.map((w) => R(w[0], w[1]))),
          hints: ["افتكر القاعدة اللي اخترتها.", "السبب بيتعلق بالصوت أو بنوع الجملة."], why: c.rule },
      ],
      reason: { form: "mcq", q: `ليه ${c.phrase.split(" ")[0]}؟`, answer: rs.ans, choices: [R(rs.ans)].concat(rs.wr.map((w) => R(w[0], w[1]))),
        why: an ? "a قبل الصوت الساكن، و an قبل الصوت المتحرك (مش الحرف بس)." : "some في الجملة المثبتة، و any في المنفية والأسئلة." },
    };
  }

  window.GOLD["en5-u2-l2"] = {
    bank: "aslam-english", skill: "en5-u2-l2", version: 1, lang: "en", icon: "🍎",
    title: "a / an / some / any", source: { book: "sb", page: 30 },
    idea: ["a قبل الاسم المفرد المعدود اللي بيبدأ بصوت ساكن: a banana. و an قبل صوت متحرك: an egg.",
      "some مع الجمع أو غير المعدود في الجملة المثبتة: I have some apples. She drank some water.",
      "any مع الجمع أو غير المعدود في المنفية والأسئلة: There aren't any apples. Do you have any water؟"],
    make(r, role) {
      if (role === "transfer") {
        if (r.next() < 0.4) {
          const third = r.next() < 0.5;
          const S = third ? r.pick(["Ali", "Mona", "your sister"]) : r.pick(["you", "they", "we"]);
          const N = r.pick(PL.concat(UN_EAT, UN_DRINK));
          const aux = third ? "Does" : "Do";
          const answer = [aux].concat(words(S), ["have", "any", N]);
          return { prompt: `Make a question: ${S} + have + ${N}`, dir: "ltr", say: "رتّب سؤال. فيه بطاقة زيادة.",
            ask: buildOf(r, answer, ["some"], "some ولا any"),
            hints: ["السؤال بيبدأ بـ Do أو Does، وبعدها الفاعل.", `السؤال بيستخدم any: ${aux} ${S} have any ${N}؟`], solution: `${answer.join(" ")}? (سؤال ← any)` };
        }
        const c = u2case(r, r.pick(["a", "an", "some", "any"]));
        const right = c.sentence;
        const wr = c.wrongs.map((w) => [`${c.frame.replace("____", w[0])}`, w[1]]);
        return { prompt: "Choose the correct sentence:", dir: "ltr", say: "اختار الجملة الصح.", ask: mcqOf(right, wr), hints: c.hints, solution: `${right} (${c.rule})` };
      }
      const c = u2case(r, r.pick(["a", "an", "some", "any"]));
      const sol = `${c.sentence} (${c.rule})`;
      if (role === "solo" || role === "review") {
        const base = c.neg ? "" : ` + ${c.base}`;
        return { prompt: c.neg ? `Make a negative sentence: ${c.S} + have + ${c.N}` : `Make a sentence: ${c.S}${base} + ${c.N}`, dir: "ltr",
          say: "رتّب الجملة. فيه بطاقة زيادة مش هتحتاجها.", ask: buildOf(r, c.tokens, [c.extra], "التنفيذ"), hints: c.hints, solution: sol, reason: u2steps(r, c).reason };
      }
      const st = u2steps(r, c);
      return { prompt: c.frame, dir: "ltr", say: "اختار الصح.", ask: mcqOf(c.phrase, c.wrongs), hints: c.hints, solution: sol, reason: st.reason, steps: st.steps };
    },
  };

  // ═════════════ الماضي البسيط ═════════════
  // [الفعل، الماضي، النوع (reg/regy/irr)، باقي الجملة]
  const VERBS = [
    ["visit", "visited", "reg", "Grandma"], ["play", "played", "reg", "football"], ["watch", "watched", "reg", "a film"],
    ["clean", "cleaned", "reg", "the room"], ["help", "helped", "reg", "Grandma"], ["walk", "walked", "reg", "to school"],
    ["study", "studied", "regy", "English"],
    ["go", "went", "irr", "to the market"], ["drink", "drank", "irr", "fresh juice"], ["have", "had", "irr", "lunch at home"],
    ["eat", "ate", "irr", "rice"], ["give", "gave", "irr", "a gift to Grandma"], ["write", "wrote", "irr", "a letter"],
    ["buy", "bought", "irr", "some bread"], ["make", "made", "irr", "a cake"],
  ];
  const TIMES = ["yesterday", "last week", "two days ago", "last Monday", "a week ago", "last weekend"];
  const PS = ["I", "We", "They", "Ali", "Mona", "My sister", "My brother"];
  const QS = ["Ali", "Mona", "your sister", "they", "you"];
  const BE = [["I", "was"], ["Ali", "was"], ["Mona", "was"], ["My sister", "was"], ["We", "were"], ["They", "were"], ["You", "were"], ["Ali and Mona", "were"]];
  const PLACES = ["at home", "at school", "at the park", "in the garden"];

  function pcase(r) {
    const S = r.pick(PS); const v = r.pick(VERBS); const time = r.pick(TIMES);
    const [base, past, type, obj] = v;
    const tail = words(obj).concat(words(time));
    const c = { S, base, past, type, obj, time, tail };
    c.tokens = words(S).concat([past], tail);
    c.sentence = `${c.tokens.join(" ")}.`;
    c.frame = `${S} ____ ${obj} ${time}.`;
    c.wrongs = type === "irr" ? [[base, "معرفة الزمن"], [`${base}ed`, "شكل الماضي"]]
      : type === "regy" ? [["studyed", "شكل الماضي"], [base, "معرفة الزمن"]] : [[base, "معرفة الزمن"], [`${base}ing`, "معرفة الزمن"]];
    c.rule = type === "irr" ? `${base} ← ${past} (شكل خاص بيتحفظ)` : type === "regy" ? `${base} ← ${past} (y بتبقى ied)` : `${base} ← ${past} (نزوّد ed)`;
    c.hints = [`بص على كلمة الزمن (${time}): الحاجة دي حصلت وخلصت.`, `الماضي من ${base} هو ${type === "irr" ? "شكل خاص" : "ed"}، وفي الآخر: ${c.rule}.`];
    return c;
  }
  function psteps(r, c) {
    const tools = { reg: ["نزوّد ed على الفعل", [["نسيب الفعل زي ما هو", "معرفة الزمن"], ["نزوّد ing", "شكل الماضي"]]],
      regy: ["نشيل y ونحط ied", [["نزوّد ed بس", "شكل الماضي"], ["نسيب الفعل زي ما هو", "معرفة الزمن"]]],
      irr: ["ماضيه شكل خاص لازم يتحفظ", [["نزوّد ed", "شكل الماضي"], ["نسيب الفعل زي ما هو", "معرفة الزمن"]]] }[c.type];
    const rs = { ans: `عشان ${c.time} معناها إن الحاجة خلصت في الماضي`, wr: [["عشان الفعل لازم يخلص بـ s زي المضارع", "شكل الماضي"], [`عشان ${c.S} هو اللي بيحدد شكل الفعل`, "اختيار القاعدة"]] };
    return {
      steps: [
        { step: "decompose", icon: "🔍", title: "فكّ السؤال", form: "mcq", q: `كلمة الزمن «${c.time}» بتقولك إن الحاجة دي حصلت إمتى؟`, answer: "في الماضي (حصلت وخلصت)",
          choices: [R("في الماضي (حصلت وخلصت)"), R("دلوقتي (بتحصل كل يوم)", "فهم المطلوب"), R("في المستقبل (لسه هتحصل)", "فهم المطلوب")],
          hints: ["دوّر على كلمة بتقول إمتى.", "yesterday و last week و ago كلمات ماضي."], why: `«${c.time}» كلمة زمن بتقولك إن الحاجة حصلت وخلصت في الماضي.` },
        { step: "tool", icon: "🧠", title: "اختار القاعدة", form: "mcq", q: `الفعل ${c.base} في الماضي بيتعمل إزاي؟`, answer: tools[0],
          choices: [R(tools[0])].concat(tools[1].map((w) => R(w[0], w[1]))),
          hints: ["بعض الأفعال بنزوّد عليها ed، وبعضها ليها شكل خاص.", c.type === "irr" ? `${c.base} من الأفعال الشاذة.` : c.type === "regy" ? `${c.base} بتنتهي بـ y.` : `${c.base} فعل عادي.`],
          why: c.rule },
        { step: "build", icon: "🧱", title: "ركّب الحل", form: "build", q: "رتّب الجملة بالفعل في الماضي. فيه بطاقة زيادة.", tiles: r.shuffle(c.tokens.concat(c.base)),
          answer: c.tokens, dir: "ltr", errOf: () => "التنفيذ", hints: [`ابدأ بالفاعل: ${c.S}.`, `بعده الفعل في الماضي: ${c.past}.`], why: c.sentence },
        { step: "reason", icon: "💬", title: "اشرح قرارك", form: "mcq", q: `ليه ${c.past}؟`, answer: rs.ans, choices: [R(rs.ans)].concat(rs.wr.map((w) => R(w[0], w[1]))),
          hints: ["افتكر كلمة الزمن.", "الزمن هو اللي بيحدد شكل الفعل."], why: c.rule },
      ],
      reason: { form: "mcq", q: `ليه ${c.past}؟`, answer: rs.ans, choices: [R(rs.ans)].concat(rs.wr.map((w) => R(w[0], w[1]))),
        why: "كلمة الزمن (yesterday, last week, ago) بتقول إن الحاجة خلصت، فنستخدم الماضي." },
    };
  }

  window.GOLD["en5-u3-l2"] = {
    bank: "aslam-english", skill: "en5-u3-l2", version: 1, lang: "en", icon: "🏺",
    title: "الماضي البسيط (visited, went, drank)", source: { book: "sb", page: 47 },
    idea: ["الماضي البسيط للحاجة اللي حصلت وخلصت: visited, went, drank, studied. وبتتعرف من yesterday أو last week أو ago.",
      "الأفعال العادية بنزوّد ed (visit ← visited)، والشاذة ليها شكل خاص (go ← went).",
      "في النفي والسؤال: didn't أو Did + الفعل زي ما هو ← Ali didn't go. Did you go؟"],
    make(r, role) {
      if (role === "transfer") {
        const t = r.next();
        if (t < 0.2) {
          const [S, be] = r.pick(BE); const place = r.pick(PLACES); const time = r.pick(TIMES);
          return { prompt: `${S} ____ ${place} ${time}.`, dir: "ltr", say: "اختار الصح.",
            ask: mcqOf(be, [[be === "was" ? "were" : "was", "was ولا were"], [be === "was" ? "is" : "are", "معرفة الزمن"]]),
            hints: ["was مع I وفاعل مفرد، و were مع we / they / you وفاعلين.", `${S} مع ${be}.`], solution: `${S} ${be} ${place} ${time}. (${be} مع ${S})` };
        }
        const c = pcase(r);
        if (t < 0.4) {
          const answer = words(c.S).concat(["didn't", c.base], c.tail);
          return { prompt: `Make a negative sentence (didn't): ${c.S} + ${c.base} + ${c.obj} + ${c.time}`, dir: "ltr", say: "رتّب جملة منفية. فيه بطاقة زيادة.",
            ask: buildOf(r, answer, [c.past], "didn't + المصدر"), hints: ["النفي في الماضي: didn't + الفعل زي ما هو.", `didn't بعدها ${c.base} مش ${c.past}.`], solution: `${answer.join(" ")}. (didn't + المصدر)` };
        }
        if (t < 0.6) {
          const S = r.pick(QS);
          const answer = ["Did"].concat(words(S), [c.base], c.tail);
          return { prompt: `Make a question: ${S} + ${c.base} + ${c.obj} + ${c.time}`, dir: "ltr", say: "رتّب سؤال. فيه بطاقة زيادة.",
            ask: buildOf(r, answer, [c.past], "didn't + المصدر"), hints: ["سؤال الماضي: Did + الفاعل + الفعل زي ما هو.", `بعد Did ييجي ${c.base} مش ${c.past}.`], solution: `${answer.join(" ")}? (Did + المصدر)` };
        }
        if (t < 0.8) {
          const right = `${c.S} didn't ${c.base} ${c.obj} ${c.time}.`;
          return { prompt: "Choose the correct sentence:", dir: "ltr", say: "اختار الجملة الصح.",
            ask: mcqOf(right, [[`${c.S} didn't ${c.past} ${c.obj} ${c.time}.`, "didn't + المصدر"], [`${c.S} not ${c.base} ${c.obj} ${c.time}.`, "didn't + المصدر"]]),
            hints: ["النفي في الماضي: didn't + الفعل زي ما هو.", `بعد didn't ييجي ${c.base}.`], solution: `${right} (didn't + المصدر)` };
        }
        const right = c.sentence;
        return { prompt: "Choose the correct sentence:", dir: "ltr", say: "اختار الجملة الصح.",
          ask: mcqOf(right, c.wrongs.map((w) => [c.frame.replace("____", w[0]), w[1]])), hints: c.hints, solution: `${right} (${c.rule})` };
      }
      const c = pcase(r);
      const sol = `${c.sentence} (${c.rule})`;
      if (role === "solo" || role === "review") {
        return { prompt: `Make a past sentence: ${c.S} + ${c.base} + ${c.obj} + ${c.time}`, dir: "ltr", say: "رتّب الجملة في الماضي. فيه بطاقة زيادة.",
          ask: buildOf(r, c.tokens, [c.base], "شكل الماضي"), hints: c.hints, solution: sol, reason: psteps(r, c).reason };
      }
      const st = psteps(r, c);
      return { prompt: c.frame, dir: "ltr", say: "اختار الفعل الصح.", ask: mcqOf(c.past, c.wrongs), hints: c.hints, solution: sol, reason: st.reason, steps: st.steps };
    },
  };

  // ═════════════ صفات المقارنة ═════════════
  // [A، B، الصفة، المقارنة، النوع (short/regy/long/irr)، سياق اختياري]. كل مقارنة صحيحة فعلًا في الواقع أو من السياق.
  const MARKS = "Ali got 90 in the test. Omar got 60.";
  const COMP = [
    ["The giraffe", "the horse", "tall", "taller", "short"], ["A pencil", "a phone", "cheap", "cheaper", "short"],
    ["The lion", "the cat", "strong", "stronger", "short"], ["A car", "a bicycle", "fast", "faster", "short"],
    ["A mouse", "a cat", "small", "smaller", "short"], ["The Nile", "the Suez Canal", "long", "longer", "short"],
    ["A mountain", "a hill", "high", "higher", "short"], ["The pyramids", "my school", "old", "older", "short"],
    ["Winter", "summer", "cold", "colder", "short"], ["A turtle", "a rabbit", "slow", "slower", "short"],
    ["A feather", "a book", "light", "lighter", "short"], ["My brother", "my father", "young", "younger", "short"],
    ["A truck", "a bicycle", "heavy", "heavier", "regy"], ["The city", "the village", "busy", "busier", "regy"],
    ["The street", "the library", "noisy", "noisier", "regy"], ["Counting to ten", "counting to a million", "easy", "easier", "regy"],
    ["Amira", "Mohamed", "happy", "happier", "regy", "Amira won a prize. Mohamed did not."],
    ["Gold", "copper", "valuable", "more valuable", "long"], ["A car", "a bicycle", "expensive", "more expensive", "long"],
    ["A lion", "a rabbit", "dangerous", "more dangerous", "long"],
    ["Ali's mark", "Omar's", "good", "better", "irr", MARKS], ["Omar's mark", "Ali's", "bad", "worse", "irr", MARKS],
  ];
  const RULE = {
    short: "صفة قصيرة: نزوّد er", regy: "صفة بتنتهي بـ y: نغيّر y لـ i ونزوّد er",
    long: "صفة طويلة: نحط more قبلها", irr: "صفة شاذة: ليها شكل خاص بيتحفظ",
  };
  function ccase(r) {
    const [A, B, adj, comp, type, ctx] = r.pick(COMP);
    const c = { A, B, adj, comp, type, ctx: ctx || "" };
    c.tokens = words(A).concat(["is"], words(comp), ["than"], words(B));
    c.sentence = `${c.tokens.join(" ")}.`;
    c.pre = ctx ? `${ctx} ` : "";
    c.wrongs = type === "short" ? [[`more ${adj}`, "اختيار القاعدة"], [adj, "صفة المقارنة"]]
      : type === "regy" ? [[`more ${adj}`, "اختيار القاعدة"], [`${adj}er`, "صفة المقارنة"]]
        : type === "long" ? [[`${adj}er`, "اختيار القاعدة"], [adj, "صفة المقارنة"]]
          : [[adj === "good" ? "gooder" : "badder", "صفة المقارنة"], [`more ${adj}`, "اختيار القاعدة"]];
    c.extra = type === "short" || type === "regy" ? "more" : type === "long" ? `${adj}er` : c.wrongs[0][0];
    c.rule = `${adj} ← ${comp} (${RULE[type]})`;
    c.hints = [`فيه than: يعني مقارنة. الصفة (${adj}) قصيرة ولا طويلة ولا شاذة؟`, `${RULE[type]}. يبقى: ${comp}.`];
    return c;
  }
  function cSteps(r, c) {
    const rules = Object.keys(RULE);
    const others = r.shuffle(rules.filter((k) => k !== c.type)).slice(0, 2);
    const rs = { ans: `عشان ${c.adj} ${RULE[c.type]}` };
    const rsw = others.map((k) => [`عشان ${c.adj} ${RULE[k]}`, "اختيار القاعدة"]);
    return {
      steps: [
        { step: "decompose", icon: "🔍", title: "فكّ السؤال", form: "mcq", q: "الكلمة than في الجملة بتقولك إن المطلوب إيه؟", answer: "المقارنة بين اتنين (taller than)",
          choices: [R("المقارنة بين اتنين (taller than)"), R("الأعلى بين كتير (the tallest)", "فهم المطلوب"), R("الصفة العادية من غير مقارنة (tall)", "فهم المطلوب")],
          hints: ["than معناها «من»: بنقارن بين اتنين.", "الأعلى بين كتير بتيجي مع the مش مع than."], why: "than معناها «من» وبتقولنا إننا بنقارن بين اتنين، فنحتاج صفة المقارنة." },
        { step: "tool", icon: "🧠", title: "اختار القاعدة", form: "mcq", q: `الصفة ${c.adj} بتتحوّل إزاي؟`, answer: RULE[c.type],
          choices: [R(RULE[c.type])].concat(others.map((k) => R(RULE[k], "اختيار القاعدة"))),
          hints: ["بص على الصفة: قصيرة (مقطع واحد)، بتنتهي بـ y، طويلة، ولا شاذة؟", `${c.adj} ${c.type === "short" ? "مقطع واحد" : c.type === "regy" ? "بتنتهي بـ y" : c.type === "long" ? "فيها مقطعين أو أكتر" : "من الشاذة (good / bad)"}.`],
          why: c.rule },
        { step: "build", icon: "🧱", title: "ركّب الحل", form: "build", q: "رتّب الجملة. فيه بطاقة زيادة.", tiles: r.shuffle(c.tokens.concat(c.extra)), answer: c.tokens, dir: "ltr",
          errOf: () => "التنفيذ", hints: [`ابدأ بـ ${c.A}.`, `بعد is ييجي ${c.comp}، وبعدها than.`], why: c.sentence },
        { step: "reason", icon: "💬", title: "اشرح قرارك", form: "mcq", q: `ليه ${c.comp}؟`, answer: rs.ans, choices: [R(rs.ans)].concat(rsw.map((w) => R(w[0], w[1]))),
          hints: ["افتكر شكل الصفة.", "القاعدة بتتحدد بطول الصفة."], why: c.rule },
      ],
      reason: { form: "mcq", q: `ليه ${c.comp}؟`, answer: rs.ans, choices: [R(rs.ans)].concat(rsw.map((w) => R(w[0], w[1]))),
        why: "القصيرة بـ er، وبتنتهي بـ y بـ ier، والطويلة بـ more، والشاذة ليها شكل خاص." },
    };
  }

  window.GOLD["en5-u5-l2"] = {
    bank: "aslam-english", skill: "en5-u5-l2", version: 1, lang: "en", icon: "⛏️",
    title: "صفات المقارنة (taller, happier, more valuable)", source: { book: "sb", page: 83 },
    idea: ["بنقارن اتنين بـ than. الصفة القصيرة: نزوّد er ← Gold is cheaper than diamond.",
      "اللي بتنتهي بـ y: y بتبقى i + er ← Amira is happier than Mohamed.",
      "الصفة الطويلة: more قبلها ← Diamond is more valuable than gold. والشاذة: good ← better, bad ← worse."],
    make(r, role) {
      const c = ccase(r);
      const sol = `${c.sentence} (${c.rule})`;
      if (role === "transfer") {
        if (r.next() < 0.5) {
          return { prompt: `${c.pre}Choose the correct sentence:`, dir: "ltr", say: "اختار الجملة الصح.",
            ask: mcqOf(c.sentence, c.wrongs.map((w) => [`${c.A} is ${w[0]} than ${c.B}.`, w[1]])), hints: c.hints, solution: sol };
        }
        return { prompt: `${c.pre}${c.A} is ${c.comp} ____ ${c.B}.`, dir: "ltr", say: "الكلمة الناقصة إيه؟",
          ask: mcqOf("than", [["then", "كلمة than"], ["as", "كلمة than"]]), hints: ["المقارنة بتستخدم كلمة معناها «من».", "الكلمة دي مكتوبة than."], solution: `${c.sentence} (than بعد صفة المقارنة)` };
      }
      if (role === "solo" || role === "review") {
        return { prompt: `${c.pre}Make a sentence with than: ${c.A} - ${c.B} (${c.adj})`, dir: "ltr", say: "رتّب جملة مقارنة. فيه بطاقة زيادة.",
          ask: buildOf(r, c.tokens, [c.extra], "التنفيذ"), hints: c.hints, solution: sol, reason: cSteps(r, c).reason };
      }
      const st = cSteps(r, c);
      return { prompt: `${c.pre}${c.A} is ____ than ${c.B}. (${c.adj})`, dir: "ltr", say: "اختار صفة المقارنة الصح.", ask: mcqOf(c.comp, c.wrongs),
        hints: c.hints, solution: sol, reason: st.reason, steps: st.steps };
    },
  };
})();
