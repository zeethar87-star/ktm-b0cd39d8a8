// البوابة الذهبية — إنجليزي أسلم، Rays of Wisdom 5 (أزهري، منفصل عن كونكت). بنك aslam-rays بس.
// مهارة rw5-lp-c2 «قراءة: مين / إيه + الدليل من النص» على الفصل التاني The Princess in the Classroom، كتاب المدرسة ص 12 (اتراجعت بالصورة 18 نوفمبر).
// الجمل بتتاخد بحروفها من نص الصفحة نفسها (مش من الملخص)، وكل سؤال ليه جملة دليل واحدة بس في الجزء المعروض (3 جمل بالترتيب الأصلي).
// الجزء المقروء بيتعرض في سطر say تحت السؤال (مش جوه prompt)، فالسؤال نفسه مفيهوش الإجابة.
// الاختيارات الغلط: شخصيات أو تفاصيل حقيقية من نفس الصفحة (Becky، Ermengarde، Miss Minchin...) مش حاجات بعيدة.
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const words = (s) => s.split(" ");
  const L = (text, err) => (err ? { text, dir: "ltr", err } : { text, dir: "ltr" });
  const R = (text, err) => (err ? { text, err } : { text });
  const mcqOf = (answer, wrongs) => ({ form: "mcq", answer, choices: [L(answer)].concat(wrongs.map((w) => L(w[0], w[1]))) });

  const E_DETAIL = "خلط التفاصيل";
  const E_EVID = "دليل غلط";
  const E_UNDER = "فهم المطلوب";
  const E_GUESS = "تخمين";
  const E_ORDER = "ترتيب الكلمات";

  // جمل من ص 12 بحروفها (الأبوستروف مستقيم)
  const S = {
    a: "Sara began her new life at Miss Minchin's school.",
    b: "When her classmate Ermengarde could not answer the questions, Sara helped her with patience.",
    c: "This made Ermengarde feel happy.",
    e: "Sara also showed kindness to Becky, the little maid who worked in the school.",
    f: "Becky was poor and often tired from cleaning.",
    g: "But Sara never treated her badly.",
    h: "She shared her food with her and spoke gently to her.",
    i: "Miss Minchin, however, did not like to see Sara's gentle ways.",
    j: "She wanted Sara to appear proud and important, so that the school would look more famous.",
    k: "But Sara refused to act proud.",
    l: "Some girls felt jealous of Sara because everyone liked her.",
    m: "But Sara never argued.",
    n: "She told her friends stories about kings and queens, deserts, and palaces.",
    o: "The girls listened with wonder.",
  };
  const TYPE = { who: "اسم شخص (Who)", what: "حاجة أو تفصيلة (What)", why: "سبب (Why)", how: "طريقة (How)" };
  const QW = { who: "Who", what: "What", why: "Why", how: "How" };

  // q: السؤال، type، ans، wrongs: اختيارات غلط من الصفحة، lines: الجمل المعروضة بالترتيب، ev: جملة الدليل،
  // clause: جزء حرفي من جملة الدليل فيه الإجابة (للتركيب)، extra: بطاقة زيادة، key: كلمة السؤال اللي بتدل على الجملة
  const FACTS = [
    { q: "Who could not answer the questions?", type: "who", ans: "Ermengarde", wrongs: ["Becky", "Miss Minchin"], lines: "abc", ev: "b", clause: "Ermengarde could not answer the questions", extra: "Becky", key: "answer" },
    { q: "Who was the little maid in the school?", type: "who", ans: "Becky", wrongs: ["Ermengarde", "Miss Minchin"], lines: "efg", ev: "e", clause: "Becky, the little maid", extra: "Ermengarde", key: "maid" },
    { q: "Who did not like to see Sara's gentle ways?", type: "who", ans: "Miss Minchin", wrongs: ["Becky", "Ermengarde"], lines: "gik", ev: "i", clause: "Miss Minchin, however, did not like", extra: "Becky", key: "gentle" },
    { q: "Who felt jealous of Sara?", type: "who", ans: "Some girls", wrongs: ["Becky", "Ermengarde"], lines: "klm", ev: "l", clause: "Some girls felt jealous of Sara", extra: "Becky", key: "jealous" },
    { q: "What did Sara tell her friends stories about?", type: "what", ans: "kings and queens, deserts, and palaces", wrongs: ["lessons, questions, and teachers", "clothes, food, and money"], lines: "lno", ev: "n",
      clause: "stories about kings and queens, deserts, and palaces", extra: "lessons", key: "stories" },
    { q: "What did Sara share with Becky?", type: "what", ans: "her food", wrongs: ["her lessons", "her clothes"], lines: "ghi", ev: "h", clause: "shared her food with her", extra: "lessons", key: "share", keyNote: " (shared)" },
    { q: "How did Sara help Ermengarde?", type: "how", ans: "with patience", wrongs: ["with her food", "with her money"], lines: "abc", ev: "b", clause: "Sara helped her with patience", extra: "food", key: "help", keyNote: " (helped)" },
    { q: "Why did Miss Minchin want Sara to appear proud and important?", type: "why", ans: "so that the school would look more famous",
      wrongs: ["so that the girls would feel jealous", "so that Becky would stop cleaning"], lines: "ijk", ev: "j", clause: "so that the school would look more famous", extra: "jealous", key: "want", keyNote: " (wanted)" },
    { q: "Who refused to act proud?", type: "who", ans: "Sara", wrongs: ["Becky", "Ermengarde"], lines: "jkl", ev: "k", clause: "Sara refused to act proud", extra: "Becky", key: "refused" },
  ];

  const excerpt = (f) => f.lines.split("").map((k) => S[k]);
  const reasonOf = (f) => ({ form: "mcq", q: "إيه اللي خلّاك تختار الإجابة دي؟", answer: "عشان الجملة دي في النص بتقول كده بنفسها",
    choices: [R("عشان الجملة دي في النص بتقول كده بنفسها"), R("عشان فاكر الإجابة دي من القصة من غير ما أرجع للجملة", E_GUESS), R("عشان الإجابة دي أول حاجة اتذكرت في الجزء", E_GUESS)],
    why: `الإجابة لازم يكون وراها دليل: «${S[f.ev]}»` });

  function mainSteps(r, f) {
    const own = TYPE[f.type];
    const others = r.shuffle(Object.keys(TYPE).filter((k) => k !== f.type)).slice(0, 2).map((k) => TYPE[k]);
    const evidence = S[f.ev];
    const others2 = f.lines.split("").filter((k) => k !== f.ev).map((k) => S[k]);
    return [
      { step: "decompose", icon: "🔍", title: "فكّ السؤال", form: "mcq", q: `السؤال بيبدأ بـ ${QW[f.type]}. هو بيسأل عن إيه؟`, answer: own,
        choices: [R(own)].concat(others.map((t) => R(t, E_UNDER))),
        hints: ["بص على أول كلمة في السؤال.", "Who = شخص، What = حاجة، Why = سبب، How = طريقة."], why: `${QW[f.type]} معناها إن الإجابة ${own}.` },
      { step: "tool", icon: "🧠", title: "فين الدليل؟", form: "mcq", q: "أنهي جملة في الجزء بتجاوب السؤال؟", answer: evidence,
        choices: [L(evidence)].concat(others2.map((t) => L(t, E_EVID))),
        hints: [`دوّر على كلمة «${f.key}»${f.keyNote || ""} من السؤال.`, "الجملة الصح هي اللي بتقول الفعل نفسه اللي في السؤال."], why: `الدليل: «${evidence}»` },
      { step: "build", icon: "🧱", title: "ركّب الإجابة من النص", form: "build", q: "رتّب الكلمات زي ما هي في الجملة.", tiles: r.shuffle(words(f.clause).concat(f.extra)), answer: words(f.clause), dir: "ltr",
        errOf: (g) => (Array.isArray(g) && g.includes(f.extra) ? E_DETAIL : E_ORDER),
        hints: ["ابدأ بأول كلمة في الجزء ده من الجملة.", `الجزء ده: «${f.clause}». فيه بطاقة زيادة.`], why: `${f.clause}` },
      Object.assign({ step: "reason", icon: "💬", title: "اشرح قرارك" }, reasonOf(f), { hints: ["افتكر: الدليل في النص مش في الذاكرة.", "رجع للجملة اللي اخترتها."] }),
    ];
  }

  // طريقة «كلمة السؤال»: نحدد الكلمة اللي بتدل، وبعدين الجملة اللي فيها الكلمة دي
  function keywordSteps(r, f) {
    const evidence = S[f.ev];
    const others2 = f.lines.split("").filter((k) => k !== f.ev).map((k) => S[k]);
    return [
      { step: "keyword1", icon: "🔑", title: "الكلمة الدالة", form: "mcq", q: `السؤال: «${f.q}»  أنهي كلمة فيه بتقولك تدوّر على إيه في النص؟`, answer: f.key,
        choices: [L(f.key), L(QW[f.type], E_UNDER), L("the", E_UNDER)],
        hints: ["كلمة السؤال (Who / What) مش هي الدالة.", "الدالة هي الفعل أو الاسم اللي هتلاقيه في النص."], why: `«${f.key}» هي الكلمة اللي هنلاقيها في الجملة الصح.` },
      { step: "keyword2", icon: "🔎", title: "الجملة اللي فيها الكلمة", form: "mcq", q: `أنهي جملة فيها «${f.key}»${f.keyNote || ""}؟`, answer: evidence,
        choices: [L(evidence)].concat(others2.map((t) => L(t, E_EVID))),
        hints: [`دوّر على «${f.key}» في كل جملة.`, "جملة واحدة بس فيها الكلمة."], why: `«${evidence}»` },
      { step: "keyword3", icon: "🧱", title: "الإجابة من الجملة", form: "mcq", q: `${f.q}  (الإجابة في الجملة اللي لقيتها)`, answer: f.ans,
        choices: [L(f.ans)].concat(f.wrongs.map((t) => L(t, E_DETAIL))),
        hints: ["الإجابة جزء من الجملة اللي لقيتها.", "الأسماء التانية مش هي اللي عملت الفعل."], why: `${f.ans} ← «${evidence}»` },
    ];
  }

  // طريقة «حل ناقص»: حل جاهز لقينا فيه الجملة، والخطوة الناقصة نطلّع منها الإجابة ونراجعها على جزء حرفي منها
  function fixSteps(r, f) {
    const evidence = S[f.ev];
    const frags = f.lines.split("").filter((k) => k !== f.ev).map((k) => words(S[k]).slice(0, 5).join(" "));
    return [
      { step: "fix1", icon: "🛠️", title: "الخطوة الناقصة", form: "mcq", q: `حل جاهز: السؤال «${f.q}» (${TYPE[f.type]}). الجملة اللي بتجاوب: «${evidence}»  الخطوة الناقصة: الإجابة إيه؟`, answer: f.ans,
        choices: [L(f.ans)].concat(f.wrongs.map((t) => L(t, E_DETAIL))),
        hints: ["الإجابة موجودة في الجملة اللي اتكتبت في الحل.", "اختار اللي بتعمل الفعل أو بتطابق السؤال."], why: `${f.ans} ← «${evidence}»` },
      { step: "fix2", icon: "✅", title: "راجع على النص", form: "mcq", q: "أنهي جزء من النص بيطابق إجابتك؟", answer: f.clause,
        choices: [L(f.clause)].concat(frags.map((t) => L(t, E_EVID))),
        hints: ["الجزء الصح فيه إجابتك بالحرف.", "الأجزاء التانية من جمل تانية."], why: `«${f.clause}»` },
    ];
  }

  window.GOLD["rw5-lp-c2"] = {
    bank: "aslam-rays", skill: "rw5-lp-c2", version: 1, lang: "en", icon: "👑",
    title: "قراءة: مين / إيه والدليل من النص", source: { book: "sb", page: 12 },
    idea: ["السؤال بيدور على إجابة، والنص فيه الدليل: دوّر على الجملة اللي فيها كلمة السؤال.",
      "مثال: Who could not answer the questions? ← الجملة: «Ermengarde could not answer the questions» ← Ermengarde.",
      "ماتجاوبش من الذاكرة: لازم الإجابة يكون وراها جملة في النص."],
    recipes: {
      main: { title: "فكّ، دليل، تركيب، سبب" },
      keyword: { title: "ابدأ بكلمة السؤال الدالة",
        idea: ["اختار كلمة من السؤال هي اللي هتلاقيها في النص (مش Who ولا What).", "مثال: Who felt jealous of Sara? ← الكلمة jealous ← الجملة: Some girls felt jealous of Sara."] },
      fix: { title: "حل جاهز وخطوة ناقصة",
        idea: ["هنديك الجملة الصح، وإنت تطلّع منها الإجابة وتراجعها على النص.", "مثال: «Some girls felt jealous of Sara» ← مين حس بالغيرة؟ Some girls."] },
    },
    recipeFor: { [E_EVID]: "keyword", [E_UNDER]: "keyword", [E_GUESS]: "keyword", [E_DETAIL]: "fix", [E_ORDER]: "fix" },
    make(r, role) {
      const f = r.pick(FACTS);
      const lines = excerpt(f);
      const evidence = S[f.ev];
      const hints = [`دوّر في الجمل على كلمة «${f.key}»${f.keyNote || ""}.`, `الجملة اللي فيها الكلمة دي هي: «${evidence}»`];
      const solution = `${f.ans} ← «${evidence}»`;
      if (role === "transfer") {
        const others = lines.filter((t) => t !== evidence);
        return { prompt: `Which sentence answers the question: "${f.q}"`, dir: "ltr", say: "اختار الجملة اللي فيها الإجابة (الدليل من النص).",
          ask: mcqOf(evidence, others.map((t) => [t, E_EVID])), hints, solution };
      }
      const say = `‎${lines.join(" ")}‎`;
      const ask = mcqOf(f.ans, f.wrongs.map((t) => [t, E_DETAIL]));
      if (role === "solo" || role === "review") {
        return { prompt: f.q, dir: "ltr", say, ask, hints, solution, reason: reasonOf(f) };
      }
      return { prompt: f.q, dir: "ltr", say, ask, hints, solution, reason: reasonOf(f), steps: mainSteps(r, f), paths: { keyword: keywordSteps(r, f), fix: fixSteps(r, f) } };
    },
  };
})();
