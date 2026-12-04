// البوابة الذهبية — إنجليزي يقين، Tree Tops 2 (أزهري، منفصل عن كونكت). بنك yaqeen-treetops بس.
// مهارة tt2-u2-l3 «آخر الكلمة: ng ولا nk» (اسمعي وركّبي)، كتاب المدرسة ص 59 (اتراجعت بالصورة 18 نوفمبر): جدول Thing (ng) / Think (nk)،
// وص 58: pink. الكلمات اللي من الكتاب والبنك: thing، think، king، pink (علامة book). والباقي تدريب مولّد على نفس القاعدة (علامة gen، وبيتكتب
// للبنت إنها مش من الكتاب): ring، sing، wing، song، long، bank، sink، drink، tank، trunk. كل كلمة وتقسيمها (بداية + ng أو nk) مكتوبين بإيدينا ومتراجعين.
// ng: صوت واحد في الآخر من غير ك (thing). nk: فيه صوت ك في الآخر (think). السؤال بيتسمع، والكلمة مابتتكتبش في السؤال.
// يقين (7 سنين): بطاقات بدل الكتابة، 3 بطاقات أو اختيارين، وجمل قصيرة، وتأنيث في الكلام.
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const L = (text, err) => (err ? { text, dir: "ltr", err } : { text, dir: "ltr" });
  const R = (text, err) => (err ? { text, err } : { text });

  const E_NGNK = "ng ولا nk";
  const E_ORDER = "ترتيب البطاقات";
  const E_UNDER = "فهم المطلوب";
  const E_GUESS = "تخمين";

  // [الكلمة، البداية، الآخر الصح، الآخر التاني، صورة (اختياري)، المصدر]
  const W = [
    ["thing", "thi", "ng", "nk", "", "book"], ["think", "thi", "nk", "ng", "", "book"], ["king", "ki", "ng", "nk", "👑", "book"], ["pink", "pi", "nk", "ng", "💗", "book"],
    ["ring", "ri", "ng", "nk", "💍", "gen"], ["sing", "si", "ng", "nk", "🎤", "gen"], ["wing", "wi", "ng", "nk", "", "gen"], ["song", "so", "ng", "nk", "🎵", "gen"],
    ["long", "lo", "ng", "nk", "", "gen"], ["bank", "ba", "nk", "ng", "🏦", "gen"], ["sink", "si", "nk", "ng", "", "gen"], ["drink", "dri", "nk", "ng", "🥤", "gen"],
    ["tank", "ta", "nk", "ng", "", "gen"], ["trunk", "tru", "nk", "ng", "", "gen"],
  ];
  const GEN = "الكلمة دي تدريب على نفس القاعدة (مش من الكتاب).";
  const sayOf = (w) => (w[5] === "gen" ? GEN : undefined);
  const ANCH = { ng: "thing / king  (ng: من غير صوت ك)", nk: "think / pink  (nk: فيه صوت ك)" };

  const buildAsk = (r, w) => ({ form: "build", tiles: r.shuffle([w[1], w[2], w[3]]), answer: [w[1], w[2]], joiner: "", dir: "ltr",
    errOf: (g) => (Array.isArray(g) && g.includes(w[3]) ? E_NGNK : E_ORDER) });
  const hintsOf = (w) => [w[2] === "nk" ? "اسمعي آخر الكلمة: فيه صوت ك؟" : "اسمعي آخر الكلمة: فيه صوت ك؟ لو مفيش يبقى ng.",
    w[2] === "nk" ? "فيه صوت ك في الآخر يبقى nk زي think و pink." : "مفيش صوت ك يبقى ng زي thing و king."];
  const reasonOf = (w) => {
    const yes = w[2] === "nk";
    const ans = yes ? "عشان سمعت صوت ك في الآخر" : "عشان ماسمعتش صوت ك في الآخر";
    const wrong = yes ? "عشان ماسمعتش صوت ك في الآخر" : "عشان سمعت صوت ك في الآخر";
    return { form: "mcq", q: `ليه اخترتي ${w[2]}؟`, answer: ans,
      choices: [R(ans), R(wrong, E_NGNK), R("عشان الكلمة قصيرة", E_GUESS)],
      why: yes ? "فيه صوت ك في الآخر يبقى nk: think، pink." : "من غير صوت ك يبقى ng: thing، king." };
  };

  function mainSteps(r, w) {
    const anch = ANCH[w[2]];
    return [
      { step: "decompose", icon: "🔍", title: "فكّي السؤال", form: "mcq", q: "هنسمع الكلمة. إيه اللي لازم نركّز فيه؟", answer: "آخر الكلمة: فيه صوت ك ولا لأ",
        choices: [R("آخر الكلمة: فيه صوت ك ولا لأ"), R("أول الكلمة بس", E_UNDER), R("عدد الحروف", E_UNDER)],
        hints: ["أول الكلمات دي شبه بعض.", "الفرق في آخر الكلمة."], why: "الفرق بين ng و nk في الآخر: فيه صوت ك ولا لأ." },
      { step: "tool", icon: "🧠", title: "اختاري القاعدة", form: "mcq", q: "آخر كلمتك زي أنهي مثال من الكتاب؟", answer: anch,
        choices: [R(ANCH.ng, w[2] === "ng" ? undefined : E_NGNK), R(ANCH.nk, w[2] === "nk" ? undefined : E_NGNK)],
        hints: ["قولي الكلمة بصوت واضح.", "thing / king من غير ك، و think / pink فيها ك."], why: anch },
      { step: "build", icon: "🧱", title: "ركّبي الكلمة", form: "build", q: "دوسي على البطاقات بالترتيب. فيه بطاقة زيادة.", tiles: r.shuffle([w[1], w[2], w[3]]), answer: [w[1], w[2]], joiner: "", dir: "ltr",
        errOf: (g) => (Array.isArray(g) && g.includes(w[3]) ? E_NGNK : E_ORDER), hints: [`ابدئي بـ «${w[1]}».`, `وبعدها «${w[2]}».`], why: `${w[1]} + ${w[2]} = ${w[0]}` },
      Object.assign({ step: "reason", icon: "💬", title: "ليه؟" }, reasonOf(w), { hints: ["افتكري صوت آخر الكلمة.", "ك في الآخر يعني nk."] }),
    ];
  }

  // طريقة «قارني»: thing و think جنب بعض، وبعدين كلمتك زي أنهي واحدة
  function contrastSteps(r, w) {
    const mine = w[2] === "ng" ? "thing" : "think";
    return [
      { step: "contrast1", icon: "⚖️", title: "كلمتين جنب بعض", form: "mcq", q: "قولي thing وبعدها think بصوت عالي. أنهي واحدة فيها صوت ك في الآخر؟", answer: "think",
        choices: [L("thing", E_NGNK), L("think")], hints: ["ركّزي على آخر الكلمتين.", "think بتخلص بصوت ك."], why: "think بتخلص بـ ك (nk)، و thing من غير ك (ng)." },
      { step: "contrast2", icon: "👂", title: "كلمتك زي أنهي واحدة؟", form: "mcq", q: "اسمعي كلمتك تاني. آخرها زي أنهي واحدة؟", answer: mine,
        choices: [L("thing", mine === "thing" ? undefined : E_NGNK), L("think", mine === "think" ? undefined : E_NGNK)],
        hints: ["لو سمعتي ك تبقى زي think.", "لو مسمعتيش ك تبقى زي thing."], why: `آخر كلمتك زي ${mine}.` },
      { step: "contrast3", icon: "🧱", title: "ركّبي الكلمة", form: "build", q: "دوسي على البطاقات بالترتيب. فيه بطاقة زيادة.", tiles: r.shuffle([w[1], w[2], w[3]]), answer: [w[1], w[2]], joiner: "", dir: "ltr",
        errOf: (g) => (Array.isArray(g) && g.includes(w[3]) ? E_NGNK : E_ORDER), hints: [`ابدئي بـ «${w[1]}».`, `وبعدها «${w[2]}».`], why: `${w[1]} + ${w[2]} = ${w[0]}` },
    ];
  }

  // طريقة «اسمعي الأول»: البداية، وبعدين الآخر، وبعدين التركيب
  function listenFirstSteps(r, w) {
    const stems = r.shuffle(W.filter((x) => x[1] !== w[1]).map((x) => x[1]).filter((s, i, a) => a.indexOf(s) === i)).slice(0, 2);
    return [
      { step: "listen1", icon: "👂", title: "أول الكلمة", form: "mcq", q: "اسمعي الكلمة. بتبدأ بإيه؟", answer: w[1],
        choices: [L(w[1])].concat(stems.map((s) => L(s, E_UNDER))), hints: ["اسمعي الكلمة من أولها.", `أول الكلمة: ${w[1]}…`], why: `الكلمة بتبدأ بـ «${w[1]}».` },
      { step: "listen2", icon: "👂", title: "آخر الكلمة", form: "mcq", q: "وآخرها بيتكتب إزاي؟", answer: w[2], keepOrder: true,
        choices: [L("ng", w[2] === "ng" ? undefined : E_NGNK), L("nk", w[2] === "nk" ? undefined : E_NGNK)],
        hints: ["فيه صوت ك في الآخر؟", "فيه ك يبقى nk، مفيش يبقى ng."], why: `الآخر: ${w[2]}.` },
      { step: "listen3", icon: "🧱", title: "ركّبي الكلمة", form: "build", q: "البداية الأول وبعدها الآخر. فيه بطاقة زيادة.", tiles: r.shuffle([w[1], w[2], w[3]]), answer: [w[1], w[2]], joiner: "", dir: "ltr",
        errOf: (g) => (Array.isArray(g) && g.includes(w[3]) ? E_NGNK : E_ORDER), hints: [`ابدئي بـ «${w[1]}».`, `وبعدها «${w[2]}».`], why: `${w[1]} + ${w[2]} = ${w[0]}` },
    ];
  }

  window.GOLD["tt2-u2-l3"] = {
    bank: "yaqeen-treetops", skill: "tt2-u2-l3", version: 1, lang: "ar", icon: "👂",
    title: "آخر الكلمة: ng ولا nk", source: { book: "sb", page: 59 },
    idea: ["بنسمع آخر الكلمة: لو سمعنا صوت ك يبقى nk زي think 🤔 و pink 💗.",
      "ولو مفيش صوت ك يبقى ng زي thing و king 👑.",
      "اسمعي وركّبي: thi + ng = thing، و thi + nk = think."],
    recipes: {
      main: { title: "فكّي، اختاري، ركّبي، ليه" },
      contrast: { title: "thing وthink جنب بعض",
        idea: ["thing: مفيهاش صوت ك في الآخر ← ng.", "think: فيها صوت ك في الآخر ← nk.", "قولي الكلمتين بصوت عالي وحسّي بالفرق."] },
      "listen-first": { title: "اسمعي الأول: البداية وبعدين الآخر",
        idea: ["الكلمة قسمين: البداية والآخر. thi + ng = thing.", "اسمعي البداية الأول، وبعدين اسمعي الآخر: فيه ك ولا لأ.", "وبعدين رتّبي البطاقات."] },
    },
    recipeFor: { [E_NGNK]: "contrast", [E_ORDER]: "listen-first", [E_UNDER]: "listen-first", [E_GUESS]: "contrast" },
    make(r, role) {
      const w = r.pick(W);
      const hints = hintsOf(w);
      const solution = `${w[0]} = ${w[1]} + ${w[2]}`;
      const listen = { text: w[0], lang: "en" };
      const base = { dir: "rtl", pic: w[4] || undefined, listen, hints, solution };
      const say = sayOf(w);
      const withSay = (o) => (say ? Object.assign(o, { say }) : o);
      if (role === "transfer") {
        if (r.next() < 0.5) {
          return withSay(Object.assign({}, base, { prompt: "اسمعي الكلمة. بتخلص بـ ng ولا nk؟",
            ask: { form: "mcq", answer: w[2], keepOrder: true, choices: [L("ng", w[2] === "ng" ? undefined : E_NGNK), L("nk", w[2] === "nk" ? undefined : E_NGNK)] } }));
        }
        return withSay(Object.assign({}, base, { prompt: `اسمعي الكلمة وكمّلي: ${w[1]} _`,
          ask: { form: "mcq", answer: w[2], keepOrder: true, choices: [L("ng", w[2] === "ng" ? undefined : E_NGNK), L("nk", w[2] === "nk" ? undefined : E_NGNK)] } }));
      }
      if (role === "solo" || role === "review") {
        return withSay(Object.assign({}, base, { prompt: "اسمعي الكلمة وركّبيها من البطاقات. فيه بطاقة زيادة.", ask: buildAsk(r, w), reason: reasonOf(w) }));
      }
      return withSay(Object.assign({}, base, {
        prompt: "اسمعي الكلمة، واختاري الكتابة الصح:",
        ask: { form: "mcq", answer: w[0], choices: [L(w[0]), L(w[1] + w[3], E_NGNK)] },
        reason: reasonOf(w), steps: mainSteps(r, w), paths: { contrast: contrastSteps(r, w), "listen-first": listenFirstSteps(r, w) },
      }));
    },
  };
})();
