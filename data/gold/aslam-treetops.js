// البوابة الذهبية — إنجليزي أسلم، Tree Tops 5 (أزهري، منفصل عن كونكت). بنك aslam-treetops بس.
// مهارة tt5-u1-l2 «المضارع التام»، كتاب المدرسة ص 21 (اتراجعت بالصورة 18 نوفمبر): جدول الأفعال والـ Top Tip.
// القاعدة من الكتاب: has (‘s) / have (‘ve) + Past Participle. I / We / They / You have played. He / She / It has drunk the milk.
// جدول الأشكال من الصفحة: play-played-played، study-studied-studied، go-went-gone، eat-ate-eaten، do-did-done، drink-drank-drunk،
// cut-cut-cut، have-had-had، get-got-got، am/is/are-was/were-been. وباقي الأفعال (lose، catch، write، buy، win، score، cook، clean، visit،
// paint، finish) جاية من جمل البنك والباهر نفسها (lost، caught، written، bought، won، scored، cooked...) وأشكالها مكتوبة بإيدينا ومتراجعة.
// الجمل من قوالب (فاعل + has/have + فعل + مفعول مناسب)، مش تبديل كلمات عشوائي. كل سؤال ليه إجابة واحدة صح.
// الأسئلة المولّدة هنا تدريب مولّد على مهارة المصدر (مش نص الكتاب بحروفه).
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const words = (s) => s.split(" ");
  const L = (text, err) => (err ? { text, dir: "ltr", err } : { text, dir: "ltr" });
  const R = (text, err) => (err ? { text, err } : { text });
  const mcqOf = (answer, wrongs) => ({ form: "mcq", answer, choices: [L(answer)].concat(wrongs.map((w) => L(w[0], w[1]))) });
  const buildOf = (r, answer, extra, errOf) => ({ form: "build", tiles: r.shuffle(answer.concat(extra)), answer, dir: "ltr", errOf });

  const E_PAST = "الماضي البسيط بدل الـ 3rd form";
  const E_REG = "ed على الشاذ";
  const E_SPELL = "تهجئة ied";
  const E_BASE = "المصدر بعد has / have";
  const E_ING = "ing بعد has / have";
  const E_AUX = "has ولا have";
  const E_EXEC = "التنفيذ";
  const E_UNDER = "فهم المطلوب";
  const E_3RD = "الـ 3rd form مع yesterday";

  // الفاعل: [النص، النص في بداية السؤال (null لو مايتحطش بعد Have)]
  const PLU = [["I", null], ["We", "we"], ["They", "they"], ["You", "you"], ["The boys", "the boys"], ["My friends", "my friends"]];
  const SIN = [["He", "he"], ["She", "she"], ["Mona", "Mona"], ["Mum", "Mum"], ["My brother", "my brother"], ["Our teacher", "our teacher"]];

  // الفعل: الأصل، الماضي، الفورم التالت، المفعول، الغلطات المعقولة [النص، نوع الغلطة]
  // dist = الماضي غير الفورم التالت (go-went-gone). be فيها was للمفرد و were للجمع.
  const mk = (base, past, pp, obj, wrongs) => ({ base, past, pp, obj, dist: past !== pp, wrongs });
  const V = [
    mk("go", "went", "gone", "to the market", [["went", E_PAST], ["go", E_BASE]]),
    mk("eat", "ate", "eaten", "three sandwiches", [["ate", E_PAST], ["eat", E_BASE]]),
    mk("do", "did", "done", "the homework", [["did", E_PAST], ["do", E_BASE]]),
    mk("drink", "drank", "drunk", "the milk", [["drank", E_PAST], ["drink", E_BASE]]),
    mk("write", "wrote", "written", "a letter", [["wrote", E_PAST], ["write", E_BASE]]),
    mk("be", "was", "been", "to London", (pl) => [[pl ? "were" : "was", E_PAST], ["be", E_BASE]]),
    mk("cut", "cut", "cut", "the cake", [["cutted", E_REG], ["cutting", E_ING]]),
    mk("lose", "lost", "lost", "the key", [["losed", E_REG], ["lose", E_BASE]]),
    mk("catch", "caught", "caught", "a big fish", [["catched", E_REG], ["catch", E_BASE]]),
    mk("buy", "bought", "bought", "a new bag", [["buyed", E_REG], ["buy", E_BASE]]),
    mk("win", "won", "won", "the match", [["winned", E_REG], ["win", E_BASE]]),
    mk("get", "got", "got", "a new phone", [["getted", E_REG], ["get", E_BASE]]),
    mk("play", "played", "played", "football", [["play", E_BASE], ["playing", E_ING]]),
    mk("study", "studied", "studied", "English", [["studyed", E_SPELL], ["study", E_BASE]]),
    mk("cook", "cooked", "cooked", "lunch", [["cook", E_BASE], ["cooking", E_ING]]),
    mk("score", "scored", "scored", "two goals", [["score", E_BASE], ["scoring", E_ING]]),
    mk("clean", "cleaned", "cleaned", "the room", [["clean", E_BASE], ["cleaning", E_ING]]),
    mk("visit", "visited", "visited", "London", [["visit", E_BASE], ["visiting", E_ING]]),
    mk("paint", "painted", "painted", "a picture", [["paint", E_BASE], ["painting", E_ING]]),
    mk("finish", "finished", "finished", "the work", [["finish", E_BASE], ["finishing", E_ING]]),
  ];
  const DIST = V.filter((v) => v.dist && v.base !== "be"); // أفعال للمقارنة: الماضي غير الفورم التالت وجملة yesterday بتركب عليها

  function pcase(r) {
    const pl = r.next() < 0.5;
    const [S, qS] = r.pick(pl ? PLU : SIN);
    const v = r.pick(V);
    const wrongs = typeof v.wrongs === "function" ? v.wrongs(pl) : v.wrongs;
    const aux = pl ? "have" : "has";
    const c = { pl, S, qS, v, wrongs, aux, bad: pl ? "has" : "have", neg: pl ? "haven't" : "hasn't", extra: wrongs[0][0], extraErr: wrongs[0][1] };
    c.tokens = words(S).concat([aux, v.pp], words(v.obj));
    c.sentence = `${c.tokens.join(" ")}.`;
    c.rule = `${v.base} – ${v.past} – ${v.pp}`;
    c.hints = [`بص على ${aux}: بعد has / have بييجي الفورم التالت (past participle).`, `الصف في جدول الأفعال: ${c.rule}. يبقى: ${v.pp}.`];
    c.sol = `${c.sentence} (${aux} + ${v.pp}؛ ${c.rule})`;
    c.buildErr = (g) => (Array.isArray(g) && g.includes(c.extra) ? c.extraErr : E_EXEC);
    return c;
  }

  const reasonOf = (c) => ({ form: "mcq", q: `ليه ${c.v.pp} بعد ${c.aux}؟`, answer: "عشان بعد has / have بنستخدم الفورم التالت (past participle)",
    choices: [R("عشان بعد has / have بنستخدم الفورم التالت (past participle)"), R("عشان بنكتب الفعل بالماضي البسيط زي yesterday", E_PAST), R("عشان الفعل بيفضل زي ما هو بعد has / have", E_BASE)],
    why: "بعد has / have بييجي الفورم التالت: go – went – gone، drink – drank – drunk." });

  function mainSteps(r, c) {
    const v = c.v;
    const auxWhy = c.pl ? "عشان مع I / we / they / you بنستخدم have" : "عشان مع he / she / it بنستخدم has";
    const auxWrong = c.pl ? "عشان مع he / she / it بنستخدم has" : "عشان مع I / we / they / you بنستخدم have";
    return [
      { step: "decompose", icon: "🔍", title: "فكّ السؤال", form: "mcq", q: "إيه اللي في الجملة بيقولك إنها مضارع تام؟", answer: "has / have قبل الفراغ",
        choices: [R("has / have قبل الفراغ"), R("كلمة زمن زي yesterday", E_UNDER), R("ing في آخر الفعل", E_UNDER)],
        hints: ["بص على الكلمة اللي قبل الفراغ.", "المضارع التام شكله: has / have + فعل."], why: "المضارع التام = has / have + past participle (الفورم التالت)." },
      { step: "tool", icon: "🧠", title: "اختار القاعدة", form: "mcq", q: `${v.base} – ${v.past} – ____  (الشكل التالت، Past Participle)`, answer: v.pp,
        choices: [L(v.pp)].concat(c.wrongs.map((w) => L(w[0], w[1]))),
        hints: ["الشكل التالت هو اللي بييجي بعد has / have.", `الصف في جدول الأفعال: ${c.rule}.`], why: `${c.rule}: الشكل التالت هو ${v.pp}.` },
      { step: "build", icon: "🧱", title: "ركّب الحل", form: "build", q: "رتّب الجملة: الفاعل، وبعده has / have، وبعده الفعل (الفورم التالت).", tiles: r.shuffle(c.tokens.concat(c.extra)), answer: c.tokens, dir: "ltr",
        errOf: c.buildErr, hints: [`ابدأ بالفاعل: ${c.S}.`, `بعده ${c.aux}، وبعدها ${v.pp}.`], why: c.sentence },
      { step: "reason", icon: "💬", title: "اشرح قرارك", form: "mcq", q: `ليه ${c.aux} مع ${c.S}؟`, answer: auxWhy,
        choices: [R(auxWhy), R(auxWrong, E_AUX), R("عشان has و have بيتغيروا حسب الزمن مش حسب الفاعل", E_AUX)],
        hints: ["افتكر: I / We / They / You ← have. He / She / It ← has.", `${c.S} معاها ${c.aux}.`], why: c.pl ? "I / We / They / You have played football." : "He / She / It has drunk the milk." },
    ];
  }

  // طريقة «قارن»: الماضي البسيط (yesterday) في مقابل الفورم التالت (has / have). لو فعل السؤال ماضيه هو هو التالت بناخد فعل تاني للمقارنة.
  function contrastSteps(r, c) {
    const cv = c.v.dist && c.v.base !== "be" ? c.v : r.pick(DIST);
    const note = cv === c.v ? "" : `  (فعل تاني للمقارنة: ${cv.base})`;
    return [
      { step: "contrast1", icon: "📅", title: "جملة فيها yesterday", form: "mcq", q: `كمّل: Yesterday, Mona ____ ${cv.obj}.${note}`, answer: cv.past,
        choices: [L(cv.past), L(cv.pp, E_3RD), L(cv.base, E_BASE)],
        hints: ["yesterday = حاجة حصلت وخلصت.", `الفورم التاني (past simple) من ${cv.base} هو ${cv.past}.`], why: `Yesterday ← الفورم التاني: ${cv.base} – ${cv.past}.` },
      { step: "contrast2", icon: "🧩", title: "جملة فيها has / have", form: "mcq", q: `كمّل: ${c.S} ${c.aux} ____ ${cv.obj}.${note}`, answer: cv.pp,
        choices: [L(cv.pp), L(cv.past, E_PAST), L(cv.base, E_BASE)],
        hints: [`${c.aux} بييجي بعدها الفورم التالت.`, `الصف: ${cv.base} – ${cv.past} – ${cv.pp}.`], why: `${c.aux} ← الفورم التالت: ${cv.pp}.` },
      { step: "contrast3", icon: "⚖️", title: "القاعدة", form: "mcq", q: "بعد has / have بنستخدم أنهي شكل؟", answer: "الفورم التالت (past participle)",
        choices: [R("الفورم التالت (past participle)"), R("الفورم التاني (past simple)", E_PAST), R("الفعل زي ما هو", E_BASE)],
        hints: ["yesterday مع التاني، و has / have مع التالت.", "الجدول: go – went – gone."], why: "yesterday ← التاني (went). has / have ← التالت (gone)." },
    ];
  }

  // طريقة «صحّح»: جملة جاهزة فيها has / have غلط، ندوّر على الغلطة ونصلّحها
  function fixSteps(r, c) {
    const ws = `${c.S} ${c.bad} ${c.v.pp} ${c.v.obj}.`;
    const right = `${c.bad} مش مظبوطة مع ${c.S}`;
    return [
      { step: "fix1", icon: "🛠️", title: "دوّر على الغلطة", form: "mcq", q: `حل جاهز فيه غلطة: «${ws}»  الغلطة فين؟`, answer: right,
        choices: [R(right), R(`${c.v.pp} مش مظبوطة`, E_UNDER), R("الجملة مظبوطة", E_UNDER)],
        hints: ["اسأل: الفاعل ده معاه has ولا have؟", `${c.S} ← ${c.aux}.`], why: `${c.S} معاها ${c.aux} مش ${c.bad}.` },
      { step: "fix2", icon: "✅", title: "صحّح الجملة", form: "mcq", q: "اختار الجملة بعد التصحيح:", answer: c.sentence,
        choices: [L(c.sentence), L(ws, E_AUX), L(`${c.S} ${c.aux} ${c.extra} ${c.v.obj}.`, c.extraErr)],
        hints: [`بدّل ${c.bad} بـ ${c.aux}.`, `وبعدها الفورم التالت: ${c.v.pp}.`], why: c.sentence },
    ];
  }

  window.GOLD["tt5-u1-l2"] = {
    bank: "aslam-treetops", skill: "tt5-u1-l2", version: 1, lang: "en", icon: "🕰️",
    title: "المضارع التام (has / have + الفورم التالت)", source: { book: "sb", page: 21 },
    idea: ["المضارع التام = has / have + الفورم التالت (past participle): He has drunk the milk.",
      "I / We / They / You ← have. He / She / It ← has.",
      "الأفعال الشاذة ليها فورم تالت بيتحفظ من الجدول: go – went – gone، eat – ate – eaten، do – did – done."],
    recipes: {
      main: { title: "فكّ، قاعدة، تركيب، سبب" },
      contrast: { title: "الماضي البسيط في مقابل الفورم التالت",
        idea: ["Yesterday ← الفورم التاني: Yesterday Mona went to the market.", "has / have ← الفورم التالت: Mona has gone to the market.", "go – went – gone: التاني والتالت شكلين مختلفين، فماتخلطش بينهم."] },
      fix: { title: "صحّح الغلطة في حل جاهز",
        idea: ["لما تلاقي جملة غلط: اسأل الأول has ولا have مع الفاعل، وبعدين الفورم التالت.", "مثال: Mona have gone ← الغلطة have، والصح: Mona has gone."] },
    },
    recipeFor: { [E_PAST]: "contrast", [E_REG]: "contrast", [E_3RD]: "contrast", [E_BASE]: "fix", [E_ING]: "fix", [E_SPELL]: "fix", [E_AUX]: "fix" },
    make(r, role) {
      const c = pcase(r);
      const v = c.v;
      if (role === "transfer") {
        const t = r.next();
        if (t < 0.34) {
          const answer = words(c.S).concat([c.neg, v.pp], words(v.obj));
          return { prompt: `Make it negative: ${c.S} + ${v.base} + ${v.obj}`, dir: "ltr", say: "رتّب جملة منفية بالمضارع التام. فيه بطاقة زيادة.",
            ask: buildOf(r, answer, [c.aux], () => E_EXEC),
            hints: ["النفي: has not (hasn't) / have not (haven't) + الفورم التالت.", `${c.S} معاها ${c.neg}، وبعدها ${v.pp}.`], solution: `${answer.join(" ")}. (${c.neg} + ${v.pp})` };
        }
        if (t < 0.67 || !c.qS) {
          return { prompt: "Choose the correct sentence:", dir: "ltr", say: "اختار الجملة الصح.",
            ask: mcqOf(c.sentence, [[`${c.S} ${c.bad} ${v.pp} ${v.obj}.`, E_AUX], [`${c.S} ${c.aux} ${c.extra} ${v.obj}.`, c.extraErr]]), hints: c.hints, solution: c.sol };
        }
        const answer = [c.pl ? "Have" : "Has"].concat(words(c.qS), [v.pp], words(v.obj));
        answer[answer.length - 1] += "?";
        return { prompt: `Make a question: ${c.qS} + ${v.base} + ${v.obj}`, dir: "ltr", say: "رتّب سؤال بالمضارع التام. فيه بطاقة زيادة.",
          ask: buildOf(r, answer, ["Did"], () => E_EXEC),
          hints: ["السؤال بيبدأ بـ Have أو Has، وبعده الفاعل.", `بعد الفاعل الفورم التالت: ${v.pp}.`], solution: `${answer.join(" ")} (${c.pl ? "Have" : "Has"} + الفاعل + ${v.pp})` };
      }
      if (role === "solo" || role === "review") {
        return { prompt: `Make a present perfect sentence: ${c.S} + ${v.base} + ${v.obj}`, dir: "ltr", say: "رتّب الجملة بالمضارع التام. فيه بطاقة زيادة مش هتحتاجها.",
          ask: buildOf(r, c.tokens, [c.extra], c.buildErr), hints: c.hints, solution: c.sol, reason: reasonOf(c) };
      }
      return {
        prompt: `${c.S} ${c.aux} ____ ${v.obj}.`, dir: "ltr", say: "اختار الفعل الصح.",
        ask: mcqOf(v.pp, c.wrongs), hints: c.hints, solution: c.sol, reason: reasonOf(c),
        steps: mainSteps(r, c), paths: { contrast: contrastSteps(r, c), fix: fixSteps(r, c) },
      };
    },
  };
})();
