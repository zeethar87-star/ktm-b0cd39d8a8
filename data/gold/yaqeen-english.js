// البوابة الذهبية — إنجليزي يقين (تانية ابتدائي أزهر). المصدر: بنك yaqeen-english، مهارة «أصوات a وe وi القصيرة» (e2-u1-sounds)، كتاب المدرسة ص 8.
// الكلمات كلها من قوائم البنك ودرسه: a = cat • hat • map • cap، e = pen • ten • hen، i = bin • fig • zip. مفيش ترجمة بتكشف الكلمة.
// الفكرة: الكلمة بتتقال وماتتكتبش في السؤال (listen)، والبنت تميّز الصوت اللي في النص، وبعدين تختار أو تركّب. اختيارين أو 3 بالكتير، وبطاقات حروف بدل الكتابة.
// الصوت من speechSynthesis، وسجلّ الأصوات الجاهزة (data/word-voices.js) لو فيه الكلمة.
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const FAM = { a: ["cat", "hat", "map", "cap"], e: ["pen", "ten", "hen"], i: ["bin", "fig", "zip"] };
  const VOW = ["a", "e", "i"];
  const WORDS = [].concat(...VOW.map((v) => FAM[v].map((w) => ({ w, v }))));
  const PIC = { cat: "🐱", hat: "🎩", map: "🗺️", cap: "🧢", pen: "🖊️", ten: "🔟", hen: "🐔", bin: "🗑️" };
  // نوع الغلطة = أي صوتين اتلخبطوا (من اختيار الإجابة نفسه)
  const confuse = (x, y) => { const [p, q] = [x, y].sort(); return `خلط ${p} و${q}`; };
  const ORDER_ERR = "ترتيب الحروف"; const WHERE_ERR = "فهم المطلوب";
  // كلمة تانية من نفس أسرة الصوت (مش الكلمة المسموعة) عشان التلميحات والمقارنة ماتكشفش الكلمة
  const anchor = (v, w, k = 0) => FAM[v].filter((x) => x !== w)[k];

  window.GOLD["e2-u1-sounds"] = {
    bank: "yaqeen-english", skill: "e2-u1-sounds", version: 1, lang: "en", icon: "👂",
    title: "أصوات a وe وi القصيرة", source: { book: "sb", page: 8 },
    idea: ["اسمعي الكلمة: الصوت اللي في النص هو اللي بيفرق.",
      "a زي cat، وe زي pen، وi زي bin.",
      "hat: الصوت اللي في النص a. وhen: الصوت اللي في النص e."],
    recipes: {
      main: { title: "اسمعي وفكّي الكلمة" },
      contrast: { title: "قارني صوتين بس", idea: ["نقارن صوتين بس في كل مرة.",
        "اسمعي الكلمة، وقولي صوتها زي أنهي كلمة.",
        "a زي cat، وe زي pen، وi زي bin."] },
    },
    recipeFor: { [confuse("a", "e")]: "contrast", [confuse("a", "i")]: "contrast", [confuse("e", "i")]: "contrast" },
    make(r, role) {
      const t = r.pick(WORDS); const w = t.w; const v = t.v;
      const others = VOW.filter((x) => x !== v);
      const listen = { text: w, lang: "en" };
      const solution = `الكلمة ${w}: الصوت اللي في النص ${v}.`;
      const hints = ["اسمعي تاني وركّزي في الصوت اللي في النص.", `${VOW.map((x) => `${x} زي ${anchor(x, w)}`).join(" • ")}.`];
      const errBuild = (g) => { const m = Array.isArray(g) ? g[1] : null; return VOW.includes(m) && m !== v ? confuse(v, m) : ORDER_ERR; };
      const letters = () => r.shuffle(w.split("").concat(r.pick(others)));
      const buildAsk = () => ({ form: "build", tiles: letters(), answer: w.split(""), joiner: "", dir: "ltr", errOf: errBuild });

      if (role === "transfer") {
        // شكل تاني: اختاري الصورة، أو الكلمة اللي فيها نفس الصوت (الكلمة المكتوبة هنا اختيارات، والمسموعة لسه مش مكتوبة)
        if (PIC[w] && r.next() < 0.5) {
          const pics = others.map((x) => ({ text: PIC[r.pick(FAM[x].filter((k) => PIC[k]))], dir: "ltr", err: confuse(v, x) }));
          return { prompt: "اسمعي الكلمة واختاري الصورة.", pic: "👂", dir: "rtl", listen,
            ask: { form: "mcq", answer: PIC[w], choices: r.shuffle([{ text: PIC[w], dir: "ltr" }].concat(pics)) }, hints, solution };
        }
        const same = anchor(v, w, r.int(0, FAM[v].length - 2));
        const wrongs = others.map((x) => ({ text: r.pick(FAM[x]), dir: "ltr", err: confuse(v, x) }));
        return { prompt: "اسمعي الكلمة. أنهي كلمة فيها نفس الصوت اللي في النص؟", pic: "👂", dir: "rtl", listen,
          ask: { form: "mcq", answer: same, choices: r.shuffle([{ text: same, dir: "ltr" }].concat(wrongs)) },
          hints, solution: `${w} و${same} الصوت اللي في النص فيهم ${v}.` };
      }

      const reason = { form: "mcq", q: "عرفتي الصوت إزاي؟", answer: "سمعت الصوت اللي في النص",
        choices: [{ text: "سمعت الصوت اللي في النص" }, { text: "خمّنت من أول حرف", err: WHERE_ERR }, { text: "خمّنت من آخر حرف", err: WHERE_ERR }],
        why: "الصوت المتحرك (vowel) في نص الكلمة هو اللي بيفرق بين a وe وi." };
      if (role === "solo" || role === "review") {
        return { prompt: "اسمعي الكلمة وركّبيها بالحروف. فيه حرف زيادة.", pic: "👂", dir: "rtl", listen, ask: buildAsk(), hints, solution, reason };
      }
      // التحدّي: أي صوت اتلخبط مع أنهي؟ الاختيارات الـ 3 حروف الصوت نفسها (نفس العيلة)
      const choices = VOW.map((x) => (x === v ? { text: x, dir: "ltr" } : { text: x, dir: "ltr", err: confuse(v, x) }));
      const out = {
        prompt: "اسمعي الكلمة. الصوت اللي في النص حرف إيه؟", pic: "👂", dir: "rtl", listen,
        ask: { form: "mcq", answer: v, keepOrder: true, choices },
        hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّي الكلمة", form: "mcq", q: "الكلمة 3 أصوات. الصوت المتحرك بيبان فين؟", answer: "في النص", keepOrder: true,
            choices: [{ text: "في الأول", err: WHERE_ERR }, { text: "في النص" }, { text: "في الآخر", err: WHERE_ERR }],
            hints: ["اسمعي الكلمة تاني.", "الصوت المتحرك بين الصوتين التانيين."], why: "الصوت المتحرك في نص الكلمة." },
          { step: "tool", icon: "🧠", title: "اختاري الصوت", form: "mcq", q: "الصوت اللي في النص زي صوت أنهي كلمة؟", answer: anchor(v, w),
            choices: r.shuffle(VOW.map((x) => (x === v ? { text: anchor(x, w), dir: "ltr" } : { text: anchor(x, w), dir: "ltr", err: confuse(v, x) }))),
            hints: ["قارني الصوت اللي في النص بالكلمات دي.", `${VOW.map((x) => `${x} زي ${anchor(x, w)}`).join(" • ")}.`], why: `صوته زي ${anchor(v, w)}، يعني ${v}.` },
          Object.assign({ step: "build", icon: "🧱", title: "ركّبي الكلمة", q: "دوسي على الحروف بالترتيب. فيه حرف زيادة.",
            hints: ["الصوت اللي في النص بيتكتب في النص.", `الصوت ده ${v}.`], why: `${w.split("").join(" - ")}: ${w}` }, buildAsk()),
          Object.assign({ step: "reason", icon: "💬", title: "ليه؟" }, reason),
        ],
      };
      // طريقة المقارنة: صوتين بس في كل مرة (الصوت الصح قدّام كل صوت تاني)، وبعدين تركّب الكلمة
      const pair = (x, k) => ({ step: "contrast", icon: "👂", title: `قارني ${v} مع ${x}`, form: "mcq",
        q: "اسمعي الكلمة تاني. صوتها زي أنهي كلمة؟", answer: anchor(v, w, k),
        choices: r.shuffle([{ text: anchor(v, w, k), dir: "ltr" }, { text: anchor(x, w, 0), dir: "ltr", err: confuse(v, x) }]),
        hints: ["ركّزي في الصوت اللي في النص بس.", `${v} زي ${anchor(v, w, k)}، و${x} زي ${anchor(x, w, 0)}.`],
        why: `الصوت زي ${anchor(v, w, k)} مش ${anchor(x, w, 0)}.` });
      out.paths = {
        contrast: [pair(others[0], 0), pair(others[1], 1),
          Object.assign({ step: "build", icon: "🧱", title: "ركّبي الكلمة", q: "دوسي على الحروف بالترتيب. فيه حرف زيادة.",
            hints: ["الصوت اللي في النص بيتكتب في النص.", `الصوت ده ${v}.`], why: `${w.split("").join(" - ")}: ${w}` }, buildAsk())],
      };
      return out;
    },
  };
})();
