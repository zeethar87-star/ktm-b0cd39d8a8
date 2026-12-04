// البوابة الذهبية — إنجليزي يقين، Rays of Wisdom 2 (أزهري، منفصل عن كونكت). بنك yaqeen-rays بس.
// مهارة rw2-seasons «غنوة الفصول: القافية» (اسمعي وركّبي)، كتاب المدرسة ص 28 (اتراجعت بالصورة 18 نوفمبر): Chant 2 Seasons.
// الغنوة مبنية على كلمات بتتقفل بنفس الصوت: play/day، beach/reach، coat/float، shine/fine، وكمان kite/bright في نفس الصفحة.
// الأجزاء بتتاخد حرفية من سطور الغنوة (من غير علامات الترقيم): Come and play، Every day، Run to the beach، Fly a kite، Wear your coat،
// Stay warm and float، Flowers shine، They look so fine، Red and bright. الكلمة اللي صوتها شبه آخر كلمة هي البطاقة الزيادة (غلطة الأذن الحقيقية).
// معاني الكلمات بالعربي مكتوبة بإيدينا ومتراجعة. يقين (7 سنين): بطاقات، 3 اختيارات بالكتير، وجمل قصيرة، وتأنيث في الكلام.
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const words = (s) => s.split(" ");
  const L = (text, err) => (err ? { text, dir: "ltr", err } : { text, dir: "ltr" });
  const R = (text, err) => (err ? { text, err } : { text });

  const E_RHYME = "كلمة بصوت شبهها";
  const E_ORDER = "ترتيب الكلمات";
  const E_UNDER = "فهم المطلوب";
  const E_GUESS = "تخمين";

  // مجموعات القافية من الصفحة
  const GROUPS = [["play", "day"], ["beach", "reach"], ["coat", "float"], ["shine", "fine"], ["kite", "bright"]];
  const GLOSS = { play: "نلعب", day: "يوم", beach: "البحر", reach: "يوصل", coat: "بالطو", float: "يطفو", shine: "يلمع", fine: "حلو", kite: "طيارة ورق", bright: "منوّر" };
  // [الجزء من الغنوة، آخر كلمة (الصح)، البطاقة الزيادة اللي صوتها شبهها]
  const ITEMS = [
    ["Come and play", "play", "day"], ["Every day", "day", "play"], ["Run to the beach", "beach", "reach"], ["Fly a kite", "kite", "bright"],
    ["Wear your coat", "coat", "float"], ["Stay warm and float", "float", "coat"], ["Flowers shine", "shine", "fine"],
    ["They look so fine", "fine", "shine"], ["Red and bright", "bright", "kite"],
  ];
  const groupOf = (w) => GROUPS.find((g) => g.includes(w));
  // كلمات من مجموعات تانية (مش بتقفل بنفس الصوت) ومش جوه الجزء نفسه
  const far = (r, it, n) => r.shuffle([].concat(...GROUPS.filter((g) => !g.includes(it[1])))).filter((x) => !words(it[0].toLowerCase()).includes(x)).slice(0, n);

  const buildAsk = (r, it) => {
    const answer = words(it[0]);
    return { form: "build", tiles: r.shuffle(answer.concat(it[2])), answer, dir: "ltr", errOf: (g) => (Array.isArray(g) && g.includes(it[2]) ? E_RHYME : E_ORDER) };
  };
  const reasonOf = () => ({ form: "mcq", q: "ليه اخترتي الكلمة دي؟", answer: "عشان سمعتها في آخر الجملة",
    choices: [R("عشان سمعتها في آخر الجملة"), R("عشان صوتها شبه الكلمة التانية", E_RHYME), R("عشان هي أول كلمة سمعتها", E_GUESS)],
    why: "الجملة بتتقفل بالكلمة اللي سمعتيها في الآخر." });

  function mainSteps(r, it) {
    const [frag, target, partner] = it;
    const f = far(r, it, 2);
    return [
      { step: "decompose", icon: "🔍", title: "فكّي السؤال", form: "mcq", q: "إحنا بندوّر على إيه في الجملة؟", answer: "آخر كلمة",
        choices: [R("آخر كلمة"), R("أول كلمة", E_UNDER), R("كام كلمة", E_UNDER)], hints: ["اسمعي الجملة لحد آخرها.", "المطلوب الكلمة اللي في الآخر."], why: "المطلوب آخر كلمة في الجملة." },
      { step: "tool", icon: "🧠", title: "اختاري القاعدة", form: "mcq", q: "أنهي كلمتين صوتهم شبه بعض (قافية)؟", answer: `${target} و ${partner}`,
        choices: [R(`${target} و ${partner}`), R(`${target} و ${f[0]}`, E_RHYME), R(`${partner} و ${f[1]}`, E_RHYME)],
        hints: ["القافية: الكلمتين بيتقفلوا بنفس الصوت.", `${target} بتتقفل زي ${partner}.`], why: `${target} و ${partner} صوتهم شبه بعض.` },
      { step: "build", icon: "🧱", title: "ركّبي الجملة", form: "build", q: "دوسي على الكلمات بالترتيب. فيه كلمة زيادة.", tiles: r.shuffle(words(frag).concat(partner)), answer: words(frag), dir: "ltr",
        errOf: (g) => (Array.isArray(g) && g.includes(partner) ? E_RHYME : E_ORDER), hints: [`ابدئي بـ «${words(frag)[0]}».`, `وآخر كلمة «${target}».`], why: frag },
      Object.assign({ step: "reason", icon: "💬", title: "ليه؟" }, reasonOf(), { hints: ["افتكري الجملة اللي سمعتيها.", "الكلمة اللي في الآخر."] }),
    ];
  }

  // طريقة «قارني»: الكلمتين صوتهم شبه بعض، بس معناهم مختلف
  function contrastSteps(r, it) {
    const [frag, target, partner] = it;
    const ws = words(frag);
    const blank = `${ws.slice(0, -1).join(" ")} ___`;
    return [
      { step: "contrast1", icon: "⚖️", title: "المعنى", form: "mcq", q: `أنهي كلمة معناها «${GLOSS[target]}»؟`, answer: target,
        choices: [L(target), L(partner, E_RHYME)], hints: ["الكلمتين صوتهم شبه بعض.", "المعنى هو اللي يفرّق بينهم."], why: `${target} = ${GLOSS[target]}، و ${partner} = ${GLOSS[partner]}.` },
      { step: "contrast2", icon: "🧩", title: "كمّلي الجملة", form: "mcq", q: `كمّلي: ${blank}`, answer: target,
        choices: [L(target), L(partner, E_RHYME)], hints: ["أنهي كلمة معناها يركّب مع الجملة؟", `${target} = ${GLOSS[target]}.`], why: `${frag}` },
      { step: "contrast3", icon: "🧱", title: "ركّبي الجملة", form: "build", q: "دوسي على الكلمات بالترتيب. فيه كلمة زيادة.", tiles: r.shuffle(ws.concat(partner)), answer: ws, dir: "ltr",
        errOf: (g) => (Array.isArray(g) && g.includes(partner) ? E_RHYME : E_ORDER), hints: [`ابدئي بـ «${ws[0]}».`, `وآخر كلمة «${target}».`], why: frag },
    ];
  }

  // طريقة «اسمعي وعدّي»: كام كلمة، وأول كلمة إيه، وبعدين التركيب
  function listenFirstSteps(r, it) {
    const [frag, target, partner] = it;
    const ws = words(frag);
    const n = ws.length;
    return [
      { step: "listen1", icon: "🔢", title: "عدّي الكلمات", form: "mcq", q: "اسمعي الجملة وعدّي الكلمات: كام كلمة؟", answer: String(n), keepOrder: true,
        choices: [n - 1, n, n + 1].filter((x) => x >= 1).map((x) => R(String(x), x === n ? undefined : E_UNDER)),
        hints: ["عدّي بصباعك كل كلمة.", `فيه ${n} كلمات.`], why: `الجملة فيها ${n} كلمات.` },
      { step: "listen2", icon: "👂", title: "أول كلمة", form: "mcq", q: "أول كلمة في الجملة إيه؟", answer: ws[0],
        choices: [L(ws[0]), L(ws[n - 1], E_ORDER)], hints: ["اسمعي الجملة من أولها.", "أول كلمة مش آخر كلمة."], why: `أول كلمة «${ws[0]}»، وآخر كلمة «${ws[n - 1]}».` },
      { step: "listen3", icon: "🧱", title: "ركّبي الجملة", form: "build", q: "دوسي على الكلمات بالترتيب. فيه كلمة زيادة.", tiles: r.shuffle(ws.concat(partner)), answer: ws, dir: "ltr",
        errOf: (g) => (Array.isArray(g) && g.includes(partner) ? E_RHYME : E_ORDER), hints: [`ابدئي بـ «${ws[0]}».`, `وآخر كلمة «${target}».`], why: frag },
    ];
  }

  window.GOLD["rw2-seasons"] = {
    bank: "yaqeen-rays", skill: "rw2-seasons", version: 1, lang: "ar", icon: "🍂",
    title: "غنوة الفصول: القافية", source: { book: "sb", page: 28 },
    idea: ["الغنوة فيها كلمات بتتقفل بنفس الصوت (قافية): play و day، coat و float.",
      "اسمعي الجملة وركّبيها: Wear your coat 🧥.",
      "خلّي بالك: coat و float صوتهم شبه بعض، بس معناهم مختلف."],
    recipes: {
      main: { title: "فكّي، اختاري، ركّبي، ليه" },
      contrast: { title: "صوتهم شبه بعض والمعنى مختلف",
        idea: ["coat 🧥 = بالطو، و float = يطفو.", "الكلمتين بيتقفلوا بنفس الصوت، بس المعنى هو اللي بيحدد.", "Wear your coat: بنلبس بالطو."] },
      "listen-first": { title: "اسمعي وعدّي الكلمات",
        idea: ["اسمعي الجملة وعدّي كل كلمة: Fly a kite = 3 كلمات.", "أول كلمة Fly، وآخر كلمة kite.", "وبعدين رتّبي الكلمات."] },
    },
    recipeFor: { [E_RHYME]: "contrast", [E_ORDER]: "listen-first", [E_UNDER]: "listen-first", [E_GUESS]: "contrast" },
    make(r, role) {
      const it = r.pick(ITEMS);
      const [frag, target, partner] = it;
      const hints = ["اسمعي الجملة لحد آخرها.", `آخر كلمة «${target}»، مش «${partner}».`];
      const solution = `${frag} (${target})`;
      if (role === "transfer") {
        const f = far(r, it, 2);
        return { prompt: "اسمعي الكلمة. أنهي كلمة صوتها شبه اللي سمعتيها؟", dir: "rtl", listen: { text: target, lang: "en" },
          ask: { form: "mcq", answer: partner, choices: [L(partner)].concat(f.map((x) => L(x, E_UNDER))) },
          hints: ["القافية: الكلمتين بيتقفلوا بنفس الصوت.", `${target} بتتقفل زي ${partner}.`], solution: `${target} و ${partner} صوتهم شبه بعض.` };
      }
      const listen = { text: frag, lang: "en" };
      if (role === "solo" || role === "review") {
        return { prompt: "اسمعي الجملة وركّبيها من الكلمات. فيه كلمة زيادة.", dir: "rtl", listen, ask: buildAsk(r, it), hints, solution, reason: reasonOf() };
      }
      const f = far(r, it, 1);
      return { prompt: "اسمعي الجملة. آخر كلمة فيها إيه؟", dir: "rtl", listen,
        ask: { form: "mcq", answer: target, choices: [L(target), L(partner, E_RHYME), L(f[0], E_UNDER)] },
        hints, solution, reason: reasonOf(), steps: mainSteps(r, it), paths: { contrast: contrastSteps(r, it), "listen-first": listenFirstSteps(r, it) } };
    },
  };
})();
