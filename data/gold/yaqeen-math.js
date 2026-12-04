// البوابة الذهبية — رياضيات يقين (تانية ابتدائي أزهر). المصدر: بنك yaqeen-math، كتاب المدرسة:
//   m2-2-3 الشيل ص 26، m2-3-3 الاستلاف ص 42، m2-6-8 جدول المنازل ص 96، m2-6-9 المقارنة ص 98 (أرقام الصفحات في ملف الصور).
// أسئلة قصيرة، و3 اختيارات بالكتير، وبطاقات أرقام بدل الكتابة. كل سؤال «تدريب مولّد على مهارة المصدر».
// الحساب كله بأعداد صحيحة صغيرة، ومفيش نتيجة سالبة، وكل سؤال شيل/استلاف محتاج الشيل أو الاستلاف فعلًا (إلا بند «من غير شيل» في النقل).
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const uniq = (list) => { const seen = new Set(); return list.filter((c) => !seen.has(c.text) && seen.add(c.text)); };
  const joinGiven = (g) => (Array.isArray(g) ? g.join("") : String(g));
  // بطاقات أرقام: أرقام الإجابة + بطاقة زيادة (مفضّلة لو اتحددت)
  function tilesOf(r, ans, pref) {
    const ds = String(ans).split("");
    let extra = pref;
    if (extra === undefined) extra = r.pick("0123456789".split("").filter((d) => !ds.includes(d)));
    return r.shuffle(ds.concat([String(extra)]));
  }
  const buildAsk = (r, ans, pref, errOf) => ({ form: "build", tiles: tilesOf(r, ans, pref), answer: String(ans).split(""), joiner: "", dir: "ltr", errOf });
  const EMO = ["🍎", "🍬", "🎈", "🍪", "🌟", "🍓"];
  const NAMES = ["سلمى", "منى", "ليلى", "نور", "هنا"];
  // أسماء الخانات زي كتاب يقين الإنجليزي ومعاها العربي، بترتيب الكتاب (مئات، عشرات، آحاد)
  const HUN = "Hundreds (المئات)"; const TEN = "Tens (العشرات)"; const ONE = "Ones (الآحاد)";
  const placeChoices = (right, err = "فهم المطلوب") => [HUN, TEN, ONE].map((t) => (t === right ? { text: t, dir: "ltr" } : { text: t, dir: "ltr", err }));
  // أنواع غلط الطرح الرأسي (18 نوفمبر): ترتيب المنازل = خلط خانات القيمة، الاستلاف = نسيان تنقيص العشرات أو قلب الطرح، حقيقة الطرح = سهوة في طرح صغير
  const PLACE_ERR = "ترتيب المنازل"; const BORROW_ERR = "الاستلاف"; const FACT_ERR = "حقيقة الطرح";
  // بطاقات كلمات (علامات وأرقام) للبناء بالدوس: الإجابة مرتبة، وبطاقة زيادة
  const tokAsk = (r, answer, extra, errOf) => ({ form: "build", tiles: r.shuffle(answer.concat(extra)), answer, joiner: " ", dir: "ltr", errOf });

  // ═════════ الجمع بالشيل ═════════
  function pickAdd(r, carry) {
    for (;;) {
      const tn = r.int(1, 6);
      const tm = r.int(1, 7 - tn);
      const oa = r.int(carry ? 1 : 0, 9);
      const ob = carry ? r.int(10 - oa, 9) : r.int(0, 9 - oa);
      const a = tn * 10 + oa; const b = tm * 10 + ob;
      if (!carry && (oa === 0 || ob === 0)) continue;
      if (`${a} + ${b}`.includes(String(a + b))) continue;
      return { a, b };
    }
  }

  window.GOLD["m2-2-3"] = {
    bank: "yaqeen-math", skill: "m2-2-3", version: 1, lang: "en", icon: "➕",
    title: "الجمع الرأسي: الشيل", source: { book: "sb", page: 26 },
    idea: ["نجمع الآحاد الأول.",
      "الآحاد 10 أو أكتر؟ نشيل 1 للعشرات.",
      "نجمع العشرات ومعاهم الـ 1 اللي شلناه.",
      "26 + 17: 6 + 7 = 13 ← نكتب 3 ونشيل 1. العشرات 2 + 1 + 1 = 4 ← 43."],
    make(r, role) {
      let { a, b } = pickAdd(r, true);
      const kind = role === "transfer" ? r.pick(["words", "check", "nocarry"]) : "main";
      if (kind === "nocarry") ({ a, b } = pickAdd(r, false));
      const c = a + b; const ans = String(c);
      const oa = a % 10; const ob = b % 10; const tn = (a - oa) / 10; const tm = (b - ob) / 10;
      const s = oa + ob; const need = s >= 10; const os = s % 10; const tt = tn + tm + (need ? 1 : 0);
      const forgot = String((tn + tm) * 10 + os); const dbl = String((tt + 1) * 10 + os);
      const errOf = (g) => (joinGiven(g) === forgot ? "اختيار القاعدة" : "التنفيذ");
      const hints = [`اجمعي الآحاد الأول: ${oa} + ${ob}.`, need ? `طلعت ${s}: اكتبي ${os} وشيلي 1 للعشرات.` : `طلعت ${s}: أقل من 10، مفيش شيل.`];
      const solution = need ? `الآحاد ${oa} + ${ob} = ${s} ← نكتب ${os} ونشيل 1. العشرات ${tn} + ${tm} + 1 = ${tt} ← ${c}`
        : `الآحاد ${oa} + ${ob} = ${s} (مفيش شيل). العشرات ${tn} + ${tm} = ${tt} ← ${c}`;

      if (kind === "words") {
        const e = r.pick(EMO); const n = r.pick(NAMES);
        return { prompt: `${n} عندها ${a} ${e}. جابت ${b} كمان. بقى معاها كام؟`, pic: e, dir: "rtl", say: "اجمعي الرقمين.",
          ask: buildAsk(r, ans, String(tn + tm), errOf), hints, solution };
      }
      if (kind === "check") {
        const n = r.pick(NAMES);
        return { prompt: `${n} كتبت: ${a} + ${b} = ${forgot}. الصح كام؟`, pic: "🔎", dir: "rtl", say: "المرة دي في إجابة فيها غلطة.",
          ask: { form: "mcq", answer: ans, choices: r.shuffle([{ text: ans }, { text: forgot, err: "اختيار القاعدة" }, { text: dbl, err: "التنفيذ" }]) },
          hints: [`الآحاد ${oa} + ${ob} = ${s}. فيها شيل؟`, "العشرات لازم تاخد الـ 1 اللي اتشال."], solution };
      }
      if (kind === "nocarry") {
        return { prompt: `${a} + ${b}`, pic: "🧮", dir: "ltr", say: "افتكري: نشيل بس لو الآحاد 10 أو أكتر.",
          ask: buildAsk(r, ans, String(tt + 1 > 9 ? tt - 1 : tt + 1), (g) => "التنفيذ"), hints, solution };
      }

      const prompt = `${a} + ${b}`;
      const reason = { form: "mcq", q: "ليه شِلنا 1؟", answer: "عشان الآحاد (Ones) طلعت 10 أو أكتر",
        choices: [{ text: "عشان الآحاد (Ones) طلعت 10 أو أكتر" }, { text: "عشان العشرات (Tens) طلعت 10 أو أكتر", err: "اختيار القاعدة" }, { text: "عشان في الجمع بنشيل 1 دايمًا", err: "اختيار القاعدة" }],
        why: "10 آحاد = 1 عشرة، فبننقلها للعشرات. ولو الآحاد أقل من 10 مفيش شيل." };
      if (role === "solo" || role === "review") {
        return { prompt, pic: "🧮", dir: "ltr", say: "ركّبي الناتج بالأرقام. فيه بطاقة زيادة.", ask: buildAsk(r, ans, String(tn + tm), errOf), hints, solution, reason };
      }
      return {
        prompt, pic: "🧮", dir: "ltr",
        ask: { form: "mcq", answer: ans, choices: uniq([{ text: ans }, { text: forgot, err: "اختيار القاعدة" }, { text: dbl, err: "التنفيذ" }]) },
        hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّي السؤال", form: "mcq", q: "بنبدأ نجمع أنهي خانة الأول؟", answer: ONE, keepOrder: true,
            choices: placeChoices(ONE),
            hints: ["الآحاد هي الرقم اللي على اليمين.", "بنبدأ من اليمين."], why: "بنبدأ من الآحاد (Ones)." },
          { step: "tool", icon: "🧠", title: "اختاري القاعدة", form: "mcq", q: `الآحاد ${oa} + ${ob} = ${s}. نعمل إيه؟`, answer: `نكتب ${os} ونشيل 1 للعشرات (Tens)`,
            choices: [{ text: `نكتب ${os} ونشيل 1 للعشرات (Tens)` }, { text: `نكتب ${s} كله في الآحاد (Ones)`, err: "اختيار القاعدة" }, { text: `نكتب ${os} ونشيل 1 للمئات (Hundreds)`, err: "التنفيذ" }],
            hints: [`${s} أكبر من 9؟`, "لو 10 أو أكتر نكتب الآحاد الزيادة ونشيل 1 للعشرات."], why: `${s} فيها عشرة كاملة: نكتب ${os} ونشيل 1 للعشرات.` },
          Object.assign({ step: "build", icon: "🧱", title: "ركّبي الناتج", q: "دوسي على الأرقام: العشرات وبعدها الآحاد. فيه بطاقة زيادة.",
            hints: [`العشرات: ${tn} + ${tm} + 1.`, `والآحاد ${os}.`], why: solution }, buildAsk(r, ans, String(tn + tm), errOf)),
          Object.assign({ step: "reason", icon: "💬", title: "ليه؟" }, reason),
        ],
      };
    },
  };

  // ═════════ الطرح بالاستلاف ═════════
  function pickSub(r, borrow) {
    for (;;) {
      const tn = r.int(borrow ? 3 : 2, 9);
      const tm = r.int(1, borrow ? tn - 2 : tn - 1);
      const oa = r.int(borrow ? 0 : 1, borrow ? 8 : 9);
      const ob = borrow ? r.int(oa + 1, 9) : r.int(0, oa);
      if (!borrow && ob === 0) continue;
      const a = tn * 10 + oa; const b = tm * 10 + ob;
      if (`${a} − ${b}`.includes(String(a - b))) continue;
      return { a, b };
    }
  }

  window.GOLD["m2-3-3"] = {
    bank: "yaqeen-math", skill: "m2-3-3", version: 1, lang: "en", icon: "➖",
    title: "الطرح الرأسي: الاستلاف", source: { book: "sb", page: 42 },
    idea: ["مش قادرين نطرح الآحاد؟ نستلف 1 عشرة.",
      "1 عشرة = 10 آحاد.",
      "العشرات تقل 1.",
      "32 − 15: 12 − 5 = 7، والعشرات 2 − 1 = 1 ← 17."],
    // وصفات الشرح (18 نوفمبر): الكروت لمن يقلب الطرح أو يخلط المنازل، وتصحيح الخطوة لمن ينسى ينقّص العشرات
    recipes: {
      main: { title: "يلا نفكّها خطوة خطوة" },
      concrete: { title: "بالكروت: نبدّل عشرة بـ 10 آحاد", idea: ["كارت Tens (العشرات) واحد = 10 كروت Ones (الآحاد).",
        "مش قادرين نشيل الآحاد؟ نبدّل كارت عشرات بـ 10 آحاد.",
        "32 − 15: كارت عشرات يبقى 2 Tens و12 Ones، وبعدين نكتبها فوق الأرقام."] },
      fix: { title: "صلّحي غلطة صاحبتك", idea: ["صاحبتك استلفت عشرة بس نسيت تنقّص العشرات.",
        "بعد الاستلاف، العشرات (Tens) تقل 1 دايمًا.",
        "32 − 15: العشرات بقت 2 − 1، مش 3 − 1."] },
    },
    recipeFor: { "اختيار القاعدة": "concrete", "التنفيذ": "fix", [PLACE_ERR]: "concrete" },
    prereq: { skill: "m2-6-8", when: [PLACE_ERR] },
    make(r, role) {
      let { a, b } = pickSub(r, true);
      const kind = role === "transfer" ? r.pick(["words", "check", "noborrow"]) : "main";
      if (kind === "noborrow") ({ a, b } = pickSub(r, false));
      const c = a - b; const ans = String(c);
      const oa = a % 10; const ob = b % 10; const tn = (a - oa) / 10; const tm = (b - ob) / 10;
      const need = oa < ob;
      const wrongA = String((tn - tm) * 10 + Math.abs(ob - oa)); // طرح الأصغر من الأكبر
      const wrongB = String((tn - tm) * 10 + 10 + oa - ob); // نسينا ننقّص العشرات
      // خلط الخانات: كتابة الناتج بالعكس (آحاد قبل عشرات)؛ بيتبدّل مع «اختيار القاعدة» في الأسئلة الزوجية بالتحدّي
      const cT = Math.floor(c / 10); const cO = c % 10;
      const swap = c >= 10 && cO >= 1 && cO !== cT ? String(cO * 10 + cT) : null;
      const useSwap = swap !== null && swap !== wrongA && swap !== wrongB && (a + b) % 2 === 0;
      const errOf = (g) => { const v = joinGiven(g); return v === wrongA ? "اختيار القاعدة" : v === swap ? PLACE_ERR : "التنفيذ"; };
      const hints = need ? [`الآحاد: ${oa} أصغر من ${ob}. استلفي 1 عشرة.`, `بقت ${10 + oa} − ${ob}. والعشرات نقصت 1.`]
        : [`اطرحي الآحاد الأول: ${oa} − ${ob}.`, `وبعدين العشرات: ${tn} − ${tm}. مفيش استلاف.`];
      const solution = need ? `الآحاد ${oa} − ${ob} مينفعش ← نستلف 1 عشرة: ${10 + oa} − ${ob} = ${10 + oa - ob}. العشرات ${tn - 1} − ${tm} = ${tn - 1 - tm} ← ${c}`
        : `الآحاد ${oa} − ${ob} = ${oa - ob} (مفيش استلاف). العشرات ${tn} − ${tm} = ${tn - tm} ← ${c}`;
      const wrongs = uniq([{ text: wrongA, err: "اختيار القاعدة" }, { text: wrongB, err: "التنفيذ" }]).filter((x) => x.text !== ans);

      if (kind === "words") {
        const e = r.pick(EMO);
        return { prompt: `فيه ${a} ${e} في السلة. اتاكل ${b}. فضل كام؟`, pic: e, dir: "rtl", say: "اطرحي الرقمين.",
          ask: buildAsk(r, ans, String(tn - tm), errOf), hints, solution };
      }
      if (kind === "check") {
        const n = r.pick(NAMES);
        const said = r.pick(wrongs);
        return { prompt: `${n} كتبت: ${a} − ${b} = ${said.text}. الصح كام؟`, pic: "🔎", dir: "rtl", say: "المرة دي في إجابة فيها غلطة.",
          ask: { form: "mcq", answer: ans, choices: r.shuffle(uniq([{ text: ans }].concat(wrongs))) },
          hints: [`الآحاد ${oa} − ${ob}: ينفع نطرح؟`, "لو مينفعش، نستلف 1 عشرة والعشرات تقل 1."], solution };
      }
      if (kind === "noborrow") {
        return { prompt: `${a} − ${b}`, pic: "🧮", dir: "ltr", say: "افتكري: نستلف بس لو مش قادرين نطرح الآحاد.",
          ask: buildAsk(r, ans, String(tn - tm - 1), () => "التنفيذ"), hints, solution };
      }

      const prompt = `${a} − ${b}`;
      const reason = { form: "mcq", q: "ليه العشرات (Tens) قلّت 1؟", answer: "عشان استلفنا عشرة بقت 10 آحاد",
        choices: [{ text: "عشان استلفنا عشرة بقت 10 آحاد" }, { text: "عشان استلفنا 1 من الآحاد وزوّدناه على العشرات", err: "اختيار القاعدة" }, { text: "عشان في الطرح بنقلّل العشرات دايمًا", err: "اختيار القاعدة" }],
        why: "خدنا 1 عشرة من العشرات وحوّلناها 10 آحاد." };
      if (role === "solo" || role === "review") {
        return { prompt, pic: "🧮", dir: "ltr", say: "ركّبي الناتج بالأرقام. فيه بطاقة زيادة.", ask: buildAsk(r, ans, String(tn - tm), errOf), hints, solution, reason };
      }
      const diagWrongs = useSwap ? [{ text: swap, err: PLACE_ERR }, { text: wrongB, err: "التنفيذ" }] : wrongs;
      const out = {
        prompt, pic: "🧮", dir: "ltr",
        ask: { form: "mcq", answer: ans, choices: uniq([{ text: ans }].concat(diagWrongs)) },
        hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّي السؤال", form: "mcq", q: "بنبدأ نطرح أنهي خانة الأول؟", answer: ONE, keepOrder: true,
            choices: placeChoices(ONE),
            hints: ["الآحاد هي الرقم اللي على اليمين.", "بنبدأ من اليمين."], why: "بنبدأ من الآحاد (Ones)." },
          { step: "tool", icon: "🧠", title: "اختاري القاعدة", form: "mcq", q: `الآحاد ${oa} − ${ob}. نعمل إيه؟`, answer: `نستلف 1 عشرة: الآحاد ${10 + oa} − ${ob} والعشرات تقل 1`,
            choices: [{ text: `نستلف 1 عشرة: الآحاد ${10 + oa} − ${ob} والعشرات تقل 1` }, { text: `نقلب الطرح: ${ob} − ${oa}`, err: "اختيار القاعدة" },
              { text: `نستلف 1 عشرة: الآحاد ${10 + oa} − ${ob} والعشرات تفضل زي ما هي`, err: "التنفيذ" }],
            hints: [`${oa} أكبر من ${ob}؟`, "لو أصغر، نستلف 1 عشرة من العشرات."], why: `${oa} أصغر من ${ob}: ناخد 1 عشرة ونبقى ${10 + oa}، والعشرات تقل 1.` },
          Object.assign({ step: "build", icon: "🧱", title: "ركّبي الناتج", q: "دوسي على الأرقام: العشرات وبعدها الآحاد. فيه بطاقة زيادة.",
            hints: [`الآحاد: ${10 + oa} − ${ob}.`, `العشرات: ${tn - 1} − ${tm}.`], why: solution }, buildAsk(r, ans, String(tn - tm), errOf)),
          Object.assign({ step: "reason", icon: "💬", title: "ليه؟" }, reason),
        ],
      };
      // طرق الشرح البديلة (بعد الخطوات الأصلية عشان بذور الأسئلة القديمة ماتتغيّرش)
      const friend = r.pick(NAMES);
      const o10 = 10 + oa; const oRes = o10 - ob;
      out.paths = {
        concrete: [
          { step: "concrete", icon: "🧱", title: "كروت العشرات والآحاد", form: "mcq",
            q: `معانا ${tn} كروت Tens (العشرات) و${oa} كروت Ones (الآحاد). عايزين نشيل ${ob} Ones. نعمل إيه؟`,
            answer: "نبدّل كارت Tens (العشرات) بـ 10 كروت Ones (الآحاد)",
            choices: [{ text: "نبدّل كارت Tens (العشرات) بـ 10 كروت Ones (الآحاد)" }, { text: `نقلب الطرح: نشيل ${oa} Ones من ${ob}`, err: "اختيار القاعدة" },
              { text: "نبدّل كارت Tens (العشرات) بكارت Ones (الآحاد) واحد", err: PLACE_ERR }],
            hints: [`${oa} Ones مش كفاية نشيل منها ${ob}.`, "كارت العشرات الواحد بيساوي 10 كروت آحاد."],
            why: "كارت Tens (العشرات) = 10 كروت Ones (الآحاد)، فبنبدّل ونكمّل الطرح." },
          { step: "link", icon: "✍️", title: "نكتبها رأسي", form: "mcq",
            q: `بعد التبديل: ${tn - 1} Tens (العشرات) و${o10} Ones (الآحاد). إيه الأرقام الصغيرة اللي بنكتبها فوق في الطرح الرأسي؟`,
            answer: `${tn - 1} فوق Tens (العشرات) و${o10} فوق Ones (الآحاد)`,
            choices: [{ text: `${tn - 1} فوق Tens (العشرات) و${o10} فوق Ones (الآحاد)` }, { text: `${tn} فوق Tens (العشرات) و${o10} فوق Ones (الآحاد)`, err: "التنفيذ" },
              { text: `${tn - 1} فوق Tens (العشرات) و${oa + 1} فوق Ones (الآحاد)`, err: PLACE_ERR }],
            hints: ["كارت واحد راح من العشرات.", "وطلع مكانه 10 آحاد زيادة."],
            why: `العشرات بقت ${tn - 1} (راح منها 1)، والآحاد بقت ${o10} (${oa} + 10).` },
          Object.assign({ step: "build", icon: "🧱", title: "نطرح ونركّب", q: "اطرحي: العشرات وبعدها الآحاد. فيه بطاقة زيادة.",
            hints: [`الآحاد: ${o10} − ${ob} = ${oRes}.`, `العشرات: ${tn - 1} − ${tm} = ${tn - 1 - tm}.`], why: solution }, buildAsk(r, ans, String(tn - tm), errOf)),
        ],
        fix: [
          { step: "spot", icon: "🔎", title: "فين الغلطة؟", form: "mcq",
            q: `${friend} حلّت ${a} − ${b}: الآحاد ${o10} − ${ob} = ${oRes}، والعشرات ${tn} − ${tm} = ${tn - tm}. جابت ${wrongB}. الغلطة في أنهي خطوة؟`,
            answer: "Tens (العشرات): نسيت تنقّص 1",
            choices: [{ text: "Tens (العشرات): نسيت تنقّص 1" }, { text: `Ones (الآحاد): ${o10} − ${ob}`, err: "اختيار القاعدة" }, { text: "الخطوتين صح", err: "التنفيذ" }],
            hints: ["استلفت عشرة من العشرات.", "يبقى العشرات لازم تتغيّر."],
            why: "الاستلاف بياخد عشرة من العشرات، فالعشرات لازم تقل 1." },
          { step: "repair", icon: "🛠️", title: "صلّحي خطوة العشرات", form: "mcq", q: "العشرات الصح بعد الاستلاف بتتكتب إزاي؟",
            answer: `${tn - 1} − ${tm}`,
            choices: [{ text: `${tn - 1} − ${tm}`, dir: "ltr" }, { text: `${tn} − ${tm}`, dir: "ltr", err: "التنفيذ" }, { text: `${tn + 1} − ${tm}`, dir: "ltr", err: PLACE_ERR }],
            hints: ["العشرات بتقل 1 مش بتزيد.", `بدل ${tn} نكتب ${tn - 1}.`], why: `العشرات ${tn} بقت ${tn - 1} بعد الاستلاف.` },
          Object.assign({ step: "build", icon: "🧱", title: "ركّبي الناتج الصح", q: "ركّبي الناتج الصح. فيه بطاقة زيادة.",
            hints: [`الآحاد ${oRes}.`, `العشرات ${tn - 1 - tm}.`], why: solution }, buildAsk(r, ans, String(tn - tm), errOf)),
        ],
      };
      return out;
    },
  };

  // ═════════ الطرح الرأسي (4): رقمين − رقم واحد ═════════
  // المصدر: كتاب المدرسة ص 46 (3-4). الرقم الواحد بيتكتب تحت الآحاد، واستلاف لو الآحاد أصغر. التحدّي بيفصل 3 أسباب: المنازل، الاستلاف، حقيقة الطرح.
  function pickOne(r, borrow) {
    for (;;) {
      const d = borrow ? r.int(2, 8) : r.int(1, 8);
      const tn = r.int(d + 1, 9);
      const oa = borrow ? r.int(0, d - 1) : r.int(d, 9);
      const a = tn * 10 + oa; const c = a - d;
      if (`${a} − ${d}`.includes(String(c))) continue;
      const placeV = (tn - d) * 10 + oa; // الرقم الواحد اتكتب تحت العشرات
      const borrowW = borrow ? tn * 10 + (10 + oa - d) : oa - d; // استلفنا ونسينا ننقّص العشرات (أو من غير استلاف: نسينا ننزّل العشرات)
      const factW = c % 10 < 9 ? c + 1 : c - 1; // سهوة في الطرح الصغير
      if (new Set([c, placeV, borrowW, factW]).size < 4) continue;
      return { a, d, tn, oa, c, placeV, borrowW, factW };
    }
  }

  window.GOLD["m2-3-4"] = {
    bank: "yaqeen-math", skill: "m2-3-4", version: 1, lang: "en", icon: "➖",
    title: "الطرح الرأسي (4): رقمين − رقم", source: { book: "sb", page: 46 },
    idea: ["الرقم الواحد بيتكتب تحت الآحاد (Ones).",
      "الآحاد أصغر؟ نستلف 1 عشرة والعشرات تقل 1.",
      "54 − 6: 14 − 6 = 8، والعشرات 5 ← 4. الناتج 48."],
    recipes: {
      main: { title: "يلا نفكّها خطوة خطوة" },
      concrete: { title: "بالكروت: كل رقم في خانته", idea: ["54 = 5 كروت Tens (العشرات) و4 كروت Ones (الآحاد).",
        "الرقم 6 ده 6 كروت Ones (الآحاد) بس، مش عشرات.",
        "مش كفاية 4؟ نبدّل كارت عشرات بـ 10 آحاد."] },
      fix: { title: "صلّحي غلطة صاحبتك", idea: ["استلفنا عشرة؟ العشرات لازم تقل 1.",
        "54 − 6: الآحاد 14 − 6 = 8، والعشرات 5 ← 4."] },
      fact: { title: "حقيقة الطرح بالعشرة", idea: ["14 − 6: نطرح من 10 الأول ونزوّد الباقي.",
        "10 − 6 = 4، و4 + 4 = 8.",
        "كده من غير ما نعدّ على صوابعنا."] },
    },
    recipeFor: { [PLACE_ERR]: "concrete", [BORROW_ERR]: "fix", [FACT_ERR]: "fact", "التنفيذ": "fix" },
    prereq: { skill: "m2-6-8", when: [PLACE_ERR] },
    make(r, role) {
      const kind = role === "transfer" ? r.pick(["zero", "words", "noborrow"]) : "main";

      if (kind === "zero") {
        // «لو العشرات طلعت 0 ماتكتبيهاش» (ص 46): 54 − 46 = 8
        let tn; let oa; let ob; let a; let b; let c;
        for (;;) {
          tn = r.int(2, 9); oa = r.int(0, 8); ob = r.int(oa + 1, 9);
          a = tn * 10 + oa; b = (tn - 1) * 10 + ob; c = 10 + oa - ob;
          if (ob - oa !== 5 && !`${a} − ${b}`.includes(String(c))) break;
        }
        const flip = String(10 + ob - oa); const forgot = String(10 + c);
        return { prompt: `${a} − ${b}`, pic: "🧮", dir: "ltr", say: "افتكري: لو العشرات طلعت صفر ماتكتبيهاش.",
          ask: { form: "mcq", answer: String(c), choices: r.shuffle([{ text: String(c) }, { text: flip, err: BORROW_ERR }, { text: forgot, err: BORROW_ERR }]) },
          hints: [`الآحاد: ${oa} − ${ob} مينفعش. استلفي: ${10 + oa} − ${ob} = ${c}.`, `العشرات: ${tn - 1} − ${tn - 1} = 0، ومانكتبش صفر.`],
          solution: `الآحاد ${10 + oa} − ${ob} = ${c}. العشرات ${tn - 1} − ${tn - 1} = 0 ← مانكتبهاش ← ${c}` };
      }
      if (kind === "noborrow") {
        const { a, d, tn, oa, c, placeV } = pickOne(r, false);
        const errOf = (g) => { const v = joinGiven(g); return v === String(placeV) ? PLACE_ERR : "التنفيذ"; };
        return { prompt: `${a} − ${d}`, pic: "🧮", dir: "ltr", say: "افتكري: لو مفيش استلاف، العشرات بتنزل زي ما هي.",
          ask: buildAsk(r, String(c), String(tn - 1), errOf),
          hints: [`الآحاد: ${oa} − ${d} = ${oa - d}. مفيش استلاف.`, `العشرات ${tn} بتنزل زي ما هي.`],
          solution: `الآحاد ${oa} − ${d} = ${oa - d} (مفيش استلاف). العشرات ${tn} ← ${c}` };
      }

      const { a, d, tn, oa, c, placeV, borrowW, factW } = pickOne(r, true);
      const ans = String(c); const o10 = 10 + oa; const oRes = o10 - d;
      const errOf = (g) => { const v = joinGiven(g); return v === String(placeV) ? PLACE_ERR : v === String(borrowW) ? BORROW_ERR : v === String(factW) ? FACT_ERR : "التنفيذ"; };
      const hints = [`الآحاد: ${oa} − ${d}. ينفع نطرح؟`, `استلفي 1 عشرة: ${o10} − ${d} = ${oRes}. والعشرات ${tn - 1}.`];
      const solution = `الآحاد ${oa} − ${d} مينفعش ← نستلف 1 عشرة: ${o10} − ${d} = ${oRes}. العشرات ${tn} ← ${tn - 1} ← ${c}`;

      if (kind === "words") {
        const e = r.pick(EMO); const n = r.pick(NAMES);
        return { prompt: `${n} عندها ${a} ${e}. أكلت ${d}. فضل كام؟`, pic: e, dir: "rtl", say: "اطرحي الرقمين.",
          ask: buildAsk(r, ans, String(tn), errOf), hints, solution };
      }

      const prompt = `${a} − ${d}`;
      const reason = { form: "mcq", q: "ليه استلفنا 1 عشرة؟", answer: `عشان ${oa} أصغر من ${d}`,
        choices: [{ text: `عشان ${oa} أصغر من ${d}` }, { text: `عشان ${d} بيتكتب تحت العشرات`, err: PLACE_ERR }, { text: "عشان الطرح دايمًا فيه استلاف", err: BORROW_ERR }],
        why: `${oa} − ${d} مينفعش، فناخد 1 عشرة ونبقى ${o10}.` };
      if (role === "solo" || role === "review") {
        return { prompt, pic: "🧮", dir: "ltr", say: "ركّبي الناتج بالأرقام. فيه بطاقة زيادة.", ask: buildAsk(r, ans, String(tn), errOf), hints, solution, reason };
      }
      // التحدّي: الغلطتين الغلط من 3 أسباب بتتبدّل حسب السؤال، فكل سبب بيظهر مع الوقت
      const pool = [{ text: String(placeV), err: PLACE_ERR }, { text: String(borrowW), err: BORROW_ERR }, { text: String(factW), err: FACT_ERR }];
      const wrongsM = pool.filter((_, i) => i !== (a + d) % 3);
      const out = {
        prompt, pic: "🧮", dir: "ltr",
        ask: { form: "mcq", answer: ans, choices: r.shuffle([{ text: ans }].concat(wrongsM)) },
        hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّي السؤال", form: "mcq", q: `الرقم ${d} بيتكتب تحت أنهي خانة؟`, answer: ONE, keepOrder: true,
            choices: placeChoices(ONE, PLACE_ERR),
            hints: ["الرقم الواحد بيتكتب تحت رقم واحد.", "تحت الرقم اللي على اليمين."], why: `${d} رقم واحد: بنكتبه تحت الآحاد (Ones).` },
          { step: "tool", icon: "🧠", title: "اختاري القاعدة", form: "mcq", q: `الآحاد ${oa} − ${d}. نعمل إيه؟`, answer: `نستلف 1 عشرة: الآحاد ${o10} − ${d}`,
            choices: [{ text: `نستلف 1 عشرة: الآحاد ${o10} − ${d}` }, { text: `نقلب الطرح: ${d} − ${oa}`, err: BORROW_ERR }, { text: `نطرح ${d} من العشرات (Tens)`, err: PLACE_ERR }],
            hints: [`${oa} أكبر من ${d}؟`, "لو أصغر، نستلف 1 عشرة من العشرات."], why: `${oa} أصغر من ${d}: ناخد 1 عشرة ونبقى ${o10}.` },
          Object.assign({ step: "build", icon: "🧱", title: "ركّبي الناتج", q: "دوسي على الأرقام: العشرات وبعدها الآحاد. فيه بطاقة زيادة.",
            hints: [`الآحاد: ${o10} − ${d} = ${oRes}.`, `العشرات: ${tn} ← ${tn - 1}.`], why: solution }, buildAsk(r, ans, String(tn), errOf)),
          Object.assign({ step: "reason", icon: "💬", title: "ليه؟" }, reason),
        ],
      };
      const friend = r.pick(NAMES);
      const small = (tag) => (v) => ({ text: String(v), dir: "ltr", err: tag });
      const ten = 10 - d;
      const factChoices = (right) => r.shuffle([{ text: String(right), dir: "ltr" }, small(FACT_ERR)(right + 1), small(FACT_ERR)(right - 1)]);
      out.paths = {
        concrete: [
          { step: "cards", icon: "🧱", title: "كروت العشرات والآحاد", form: "mcq",
            q: `${a} = ${tn} كروت Tens (العشرات) و${oa} كروت Ones (الآحاد). الرقم ${d} ده كام كارت وإيه نوعها؟`,
            answer: `${d} كروت Ones (الآحاد)`,
            choices: [{ text: `${d} كروت Ones (الآحاد)` }, { text: `${d} كروت Tens (العشرات)`, err: PLACE_ERR }],
            hints: ["الرقم الواحد معناه آحاد.", "العشرات بتبقى رقمين زي 60."], why: `${d} رقم واحد يعني ${d} Ones (الآحاد)، مش عشرات.` },
          { step: "exchange", icon: "🔁", title: "نبدّل كارت", form: "mcq", q: `مش هينفع نشيل ${d} Ones من ${oa} Ones. نبدّل إيه؟`,
            answer: "كارت Tens (العشرات) بـ 10 كروت Ones (الآحاد)",
            choices: [{ text: "كارت Tens (العشرات) بـ 10 كروت Ones (الآحاد)" }, { text: "كارت Ones (الآحاد) بـ 10 كروت Tens (العشرات)", err: PLACE_ERR },
              { text: "كارت Tens (العشرات) بكارت Ones (الآحاد) واحد", err: PLACE_ERR }],
            hints: [`${oa} Ones مش كفاية.`, "كارت العشرات الواحد = 10 آحاد."], why: "كارت Tens (العشرات) = 10 كروت Ones (الآحاد)." },
          Object.assign({ step: "build", icon: "🧱", title: "نطرح ونركّب", q: "اطرحي: العشرات وبعدها الآحاد. فيه بطاقة زيادة.",
            hints: [`الآحاد: ${o10} − ${d} = ${oRes}.`, `العشرات بقت ${tn - 1}.`], why: solution }, buildAsk(r, ans, String(tn), errOf)),
        ],
        fix: [
          { step: "spot", icon: "🔎", title: "فين الغلطة؟", form: "mcq",
            q: `${friend} حلّت ${a} − ${d}: الآحاد ${o10} − ${d} = ${oRes}، والعشرات فضلت ${tn}. جابت ${borrowW}. الغلطة فين؟`,
            answer: "Tens (العشرات): لازم تقل 1",
            choices: [{ text: "Tens (العشرات): لازم تقل 1" }, { text: `Ones (الآحاد): ${o10} − ${d}`, err: FACT_ERR }, { text: `الرقم ${d} اتكتب تحت Tens (العشرات)`, err: PLACE_ERR }],
            hints: ["استلفت عشرة.", "العشرات اللي استلفنا منها بتتغيّر."], why: "بعد الاستلاف العشرات بتقل 1." },
          Object.assign({ step: "build", icon: "🧱", title: "ركّبي الناتج الصح", q: "ركّبي الناتج الصح. فيه بطاقة زيادة.",
            hints: [`الآحاد ${oRes}.`, `العشرات ${tn - 1}.`], why: solution }, buildAsk(r, ans, String(tn), errOf)),
        ],
        fact: (oa > 0 ? [
          { step: "ten", icon: "🔟", title: "الأول من العشرة", form: "mcq", q: `10 − ${d} = ؟`, answer: String(ten), choices: factChoices(ten),
            hints: [`فكّري: ${d} + كام = 10؟`, `${d} + ${ten} = 10.`], why: `10 − ${d} = ${ten}.` },
          { step: "ones", icon: "➕", title: "نزوّد الباقي", form: "mcq", q: `${o10} − ${d} = (10 − ${d}) + ${oa}. يساوي كام؟`, answer: String(oRes), choices: factChoices(oRes),
            hints: [`${ten} + ${oa}.`, `${ten} + ${oa} = ${oRes}.`], why: `${o10} − ${d} = ${oRes}.` },
        ] : [
          { step: "ten", icon: "🔟", title: "حقيقة العشرة", form: "mcq", q: `10 − ${d} = ؟`, answer: String(ten), choices: factChoices(ten),
            hints: [`فكّري: ${d} + كام = 10؟`, `${d} + ${ten} = 10.`], why: `10 − ${d} = ${ten}.` },
        ]).concat([Object.assign({ step: "build", icon: "🧱", title: "ركّبي الناتج", q: "دوسي على الأرقام: العشرات وبعدها الآحاد. فيه بطاقة زيادة.",
          hints: [`الآحاد ${oRes}.`, `العشرات ${tn - 1}.`], why: solution }, buildAsk(r, ans, String(tn), errOf))]),
      };
      return out;
    },
  };

  // ═════════ العلاقة بين الطرح والجمع ═════════
  // المصدر: كتاب المدرسة ص 48 (3-5): Difference + Subtrahend = Minuend. أسرة الأرقام التلاتة، وراجعي الطرح بالجمع.
  window.GOLD["m2-3-5"] = {
    bank: "yaqeen-math", skill: "m2-3-5", version: 1, lang: "en", icon: "🔗",
    title: "العلاقة بين الطرح والجمع", source: { book: "sb", page: 48 },
    idea: ["التلات أرقام أسرة واحدة: Minuend (الرقم الكبير)، Subtrahend (اللي اتشال)، Difference (اللي فضل).",
      "نراجع الطرح بالجمع: Difference + Subtrahend = Minuend.",
      "54 − 26 = 28 ← 28 + 26 = 54 ✓"],
    recipes: {
      main: { title: "يلا نفكّها خطوة خطوة" },
      concrete: { title: "بالصورة: اللي اتشال يرجع", idea: ["54 حاجة، شلنا 26 ففضل 28.",
        "لو رجّعنا الـ 26 للـ 28 نرجع للـ 54.",
        "يبقى 28 + 26 = 54."] },
      fix: { title: "صلّحي المراجعة", idea: ["المراجعة بتجمع Difference + Subtrahend بس.",
        "مش بنجمع الرقمين اللي في السؤال.",
        "54 − 26: نجمع 28 + 26، مش 54 + 26."] },
    },
    recipeFor: { "اختيار القاعدة": "fix", "أسماء الأعداد": "concrete" },
    make(r, role) {
      let a; let b; let c;
      for (;;) { a = r.int(30, 99); b = r.int(11, a - 11); c = a - b; if (new Set([a, b, c]).size === 3) break; }
      const kind = role === "transfer" ? r.pick(["fill", "words", "family"]) : "main";
      const eq = (x, op, y, z) => `${x} ${op} ${y} = ${z}`;
      const NAMES_ERR = "أسماء الأعداد"; const RULE_ERR = "اختيار القاعدة";
      const sum = [String(c), "+", String(b), "=", String(a)];
      const errTok = (g) => (Array.isArray(g) && g.includes("−") ? RULE_ERR : NAMES_ERR);
      const hints = [`راجعي: Difference + Subtrahend. الـ Difference ${c} والـ Subtrahend ${b}.`, `${c} + ${b} = ${a}.`];
      const solution = `${eq(a, "−", b, c)} ← نراجع: ${eq(c, "+", b, a)} ✓`;

      if (kind === "fill") {
        const wrongSum = String(a + b); const wrongTen = String(c + 10);
        return { prompt: `${a} − ${b} = ?   Check:  ___ + ${b} = ${a}`, pic: "🔗", dir: "ltr", say: "الرقم الناقص هو ناتج الطرح.",
          ask: { form: "mcq", answer: String(c), choices: r.shuffle([{ text: String(c) }, { text: wrongSum, err: RULE_ERR }, { text: wrongTen, err: "التنفيذ" }]) },
          hints: [`لو ___ + ${b} = ${a}، فنطرح ${b} من ${a}.`, `${a} − ${b}.`], solution };
      }
      if (kind === "words") {
        const T = r.pick([[`${a} pupils. ${b} are girls. How many boys?`, "👧"], [`${a} fish. ${b} are black. How many are gold?`, "🐟"], [`${a} people on the bus. ${b} got off. How many are left?`, "🚌"]]);
        return { prompt: T[0], pic: T[1], dir: "ltr", say: "اطرحي، وبعدين راجعي بالجمع.", ask: buildAsk(r, String(c), undefined, () => "التنفيذ"),
          hints: ["الكل ناقص اللي اتشال.", `${a} − ${b}.`], solution };
      }
      if (kind === "family") {
        return { prompt: `${b} + ${c} = ___   (Minuend)`, pic: "🔗", dir: "ltr", say: "الناتج هو الرقم الكبير في الأسرة.",
          ask: buildAsk(r, String(a), undefined, () => "التنفيذ"), hints: ["اجمعي الرقمين.", `${b} + ${c}.`], solution: `${eq(b, "+", c, a)}: ${a} هو الـ Minuend` };
      }

      const n = r.pick(NAMES);
      const reason = { form: "mcq", q: "ليه بنجمع الـ Difference والـ Subtrahend؟", answer: "عشان لو رجّعنا اللي اتشال نرجع للرقم الأول",
        choices: [{ text: "عشان لو رجّعنا اللي اتشال نرجع للرقم الأول" }, { text: "عشان بنجمع أي رقمين في السؤال", err: RULE_ERR }, { text: "عشان الـ Difference هو الرقم الأكبر", err: NAMES_ERR }],
        why: `${eq(c, "+", b, a)}: رجّعنا الـ ${b} اللي اتشال فرجعنا للـ ${a}.` };
      if (role === "solo" || role === "review") {
        return { prompt: eq(a, "−", b, c), pic: "🔗", dir: "ltr", say: "ركّبي الجمع اللي بيراجع الطرح. ابدئي بالـ Difference. فيه بطاقة زيادة.",
          ask: tokAsk(r, sum, ["−"], errTok), hints, solution, reason };
      }
      const out = {
        prompt: `${n} wrote:  ${eq(a, "−", b, c)}`, pic: "🔗", dir: "ltr", say: "أنهي جمع بيراجع الطرح ده؟",
        ask: { form: "mcq", answer: `${c} + ${b}`, choices: r.shuffle([{ text: `${c} + ${b}`, dir: "ltr" }, { text: `${a} + ${b}`, dir: "ltr", err: RULE_ERR }, { text: `${c} + ${a}`, dir: "ltr", err: NAMES_ERR }]) },
        hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّي السؤال", form: "mcq", q: `الأرقام ${a} و${b} و${c}. أنهي رقم فيهم هو الـ Minuend (اللي بنطرح منه)؟`, answer: String(a),
            choices: r.shuffle([{ text: String(a), dir: "ltr" }, { text: String(b), dir: "ltr", err: NAMES_ERR }, { text: String(c), dir: "ltr", err: NAMES_ERR }]),
            hints: ["الـ Minuend هو الرقم اللي بنبدأ بيه.", "هو أكبر رقم في التلاتة."], why: `${a} هو الأكبر، وبنطرح منه.` },
          { step: "tool", icon: "🧠", title: "اختاري القاعدة", form: "mcq", q: "نراجع بالجمع. نجمع أنهي رقمين؟", answer: `Difference (${c}) + Subtrahend (${b})`,
            choices: r.shuffle([{ text: `Difference (${c}) + Subtrahend (${b})`, dir: "ltr" }, { text: `Minuend (${a}) + Subtrahend (${b})`, dir: "ltr", err: RULE_ERR },
              { text: `Difference (${c}) + Minuend (${a})`, dir: "ltr", err: NAMES_ERR }]),
            hints: ["الـ Difference هو اللي فضل.", "بنرجّع اللي اتشال (Subtrahend)."], why: "Difference + Subtrahend = Minuend." },
          Object.assign({ step: "build", icon: "🧱", title: "ركّبي الجمع", q: "دوسي على البطاقات: ابدئي بالـ Difference. فيه بطاقة زيادة.",
            hints: [`الأول ${c}.`, `وبعده + ${b} = ${a}.`], why: eq(c, "+", b, a) }, tokAsk(r, sum, ["−"], errTok)),
          Object.assign({ step: "reason", icon: "💬", title: "ليه؟" }, reason),
        ],
      };
      out.paths = {
        concrete: [
          { step: "picture", icon: "🖼️", title: "الصورة", form: "mcq", q: `Total ${a}. Taken ${b}. Left ${c}. أنهي جملة بتوصف الصورة؟`, answer: eq(a, "−", b, c),
            choices: r.shuffle([{ text: eq(a, "−", b, c), dir: "ltr" }, { text: eq(c, "−", b, a), dir: "ltr", err: NAMES_ERR }, { text: eq(a, "+", b, c), dir: "ltr", err: RULE_ERR }]),
            hints: ["بدأنا بالكل وشلنا منه.", "الكل بيتكتب الأول."], why: `${a} هو الكل، شلنا ${b} ففضل ${c}.` },
          Object.assign({ step: "build", icon: "🧱", title: "رجّعي اللي اتشال", q: "رجّعي الـ Subtrahend للـ Difference. ابدئي بالـ Difference. فيه بطاقة زيادة.",
            hints: [`اللي فضل ${c}، واللي اتشال ${b}.`, `${c} + ${b}.`], why: eq(c, "+", b, a) }, tokAsk(r, sum, ["−"], errTok)),
        ],
        fix: [
          { step: "spot", icon: "🔎", title: "فين الغلطة؟", form: "mcq", q: `${n} راجعت ${eq(a, "−", b, c)} بالجمع. أنهي جمع صح؟`, answer: `${c} + ${b}`,
            choices: r.shuffle([{ text: `${c} + ${b}`, dir: "ltr" }, { text: `${a} + ${b}`, dir: "ltr", err: RULE_ERR }, { text: `${c} + ${a}`, dir: "ltr", err: NAMES_ERR }]),
            hints: ["نرجّع اللي اتشال للي فضل.", "الـ Difference والـ Subtrahend."], why: "Difference + Subtrahend." },
          { step: "target", icon: "🎯", title: "بيرجّعنا لأنهي رقم؟", form: "mcq", q: `${c} + ${b} = ___. الجمع الصح لازم يرجّعنا لأنهي رقم؟`, answer: String(a),
            choices: r.shuffle([{ text: String(a), dir: "ltr" }, { text: String(b), dir: "ltr", err: NAMES_ERR }, { text: String(c), dir: "ltr", err: NAMES_ERR }]),
            hints: ["بنرجع للي بدأنا منه.", "هو الـ Minuend."], why: `الجمع بيرجّعنا للـ Minuend: ${a}.` },
          Object.assign({ step: "build", icon: "🧱", title: "ركّبي المراجعة الصح", q: "ركّبي الجمع الصح. ابدئي بالـ Difference. فيه بطاقة زيادة.",
            hints: [`الأول ${c}.`, `وبعده + ${b} = ${a}.`], why: eq(c, "+", b, a) }, tokAsk(r, sum, ["−"], errTok)),
        ],
      };
      return out;
    },
  };

  // ═════════ جدول المنازل: مئات وعشرات وآحاد ═════════
  function pickPv(r) {
    const kind = r.pick(["a10", "s10", "a1", "s1"]);
    const H = r.int(1, 9); const D = r.int(1, 9);
    const add = kind[0] === "a"; const P = kind.endsWith("10") ? 10 : 1;
    const Y = D * P; const X = add ? H * 100 : H * 100 + Y;
    return { H, D, P, Y, X, add, ans: add ? X + Y : H * 100 };
  }

  window.GOLD["m2-6-8"] = {
    bank: "yaqeen-math", skill: "m2-6-8", version: 1, lang: "en", icon: "🏛️",
    title: "جدول المنازل: مئات وعشرات وآحاد", source: { book: "sb", page: 96 },
    idea: ["حطّي الرقم في جدول المنازل: مئات، عشرات، آحاد.",
      "بنجمع أو نطرح في نفس الخانة بس.",
      "300 + 20 = 320: 3 مئات و2 عشرات.",
      "430 − 30 = 400: شلنا 3 عشرات."],
    make(r, role) {
      const { H, D, P, Y, X, add, ans: c } = pickPv(r);
      const ans = String(c); const op = add ? "+" : "−";
      const place = P === 10 ? "العشرات" : "الآحاد";
      const t = Math.floor((c % 100) / 10); const o = c % 10;
      const d1 = String(add ? (P === 10 ? H * 100 + D : H * 100 + D * 10) : (P === 10 ? X - D : X - 10 * D));
      const d2 = String(add ? (H + D <= 9 ? (H + D) * 100 : H * 100) : X + Y);
      const e1 = "التنفيذ"; const e2 = add ? "اختيار القاعدة" : "فهم المطلوب";
      const errOf = (g) => { const v = joinGiven(g); return v === d1 ? e1 : v === d2 ? e2 : "التنفيذ"; };
      const hints = [`${Y} ده في خانة ${place}. غيّري الخانة دي بس.`, `الخانات التانية بتفضل زي ما هي.`];
      const solution = add ? `${X} + ${Y}: ${H} مئات${P === 10 ? ` و${D} عشرات` : ` و${D} آحاد`} ← ${c}` : `${X} − ${Y}: شلنا ${D} ${P === 10 ? "عشرات" : "آحاد"} ← ${c}`;

      if (role === "transfer") {
        if (r.next() < 0.5) {
          const th = Math.floor(c / 100); const tt = Math.floor((c % 100) / 10); const oo = c % 10;
          return { prompt: `مئات: ${th}  |  عشرات: ${tt}  |  آحاد: ${oo}`, pic: "🏛️", dir: "rtl", say: "الرقم ده كام؟ ركّبيه من الجدول.",
            ask: buildAsk(r, c, undefined, () => "التنفيذ"),
            hints: ["المئات الأول، وبعدها العشرات، وبعدها الآحاد.", "كل رقم في خانته."], solution: `${th} مئات و${tt} عشرات و${oo} آحاد = ${c}` };
        }
        const rest = String(c - H * 100 > 0 ? c - H * 100 : Y);
        const tgt = c - H * 100 > 0 ? c : X;
        return { prompt: `${tgt} = ${H * 100} + ___`, pic: "🏛️", dir: "ltr", say: "المرة دي بالعكس: الرقم الناقص كام؟",
          ask: buildAsk(r, rest, undefined, () => "التنفيذ"), hints: [`${tgt} فيه ${H} مئات.`, "اللي فاضل بعد المئات هو الرقم الناقص."],
          solution: `${tgt} = ${H * 100} + ${rest}` };
      }

      const prompt = `${X} ${op} ${Y}`;
      const myPl = P === 10 ? TEN : ONE; const otherPl = P === 10 ? ONE : TEN;
      const reason = { form: "mcq", q: `ليه الإجابة ${ans}؟`, answer: `عشان اشتغلنا في خانة ${myPl} بس`,
        choices: [{ text: `عشان اشتغلنا في خانة ${myPl} بس` }, { text: `عشان اشتغلنا في خانة ${otherPl} بس`, err: "فهم المطلوب" }, { text: `عشان اشتغلنا في خانة ${HUN} بس`, err: "اختيار القاعدة" }],
        why: "بنغيّر الخانة الصح، والباقي بيفضل زي ما هو." };
      if (role === "solo" || role === "review") {
        return { prompt, pic: "🏛️", dir: "ltr", say: "ركّبي الناتج. فيه بطاقة زيادة.", ask: buildAsk(r, ans, undefined, errOf), hints, solution, reason };
      }
      return {
        prompt, pic: "🏛️", dir: "ltr",
        ask: { form: "mcq", answer: ans, choices: uniq([{ text: ans }, { text: d1, err: e1 }, { text: d2, err: e2 }]) },
        hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّي السؤال", form: "mcq", q: `الرقم ${Y} ده في خانة إيه؟`, answer: myPl, keepOrder: true,
            choices: placeChoices(myPl),
            hints: ["لو فيه صفر على اليمين فهو عشرات.", `${Y}: ${P === 10 ? "في صفر في الآخر" : "رقم واحد بس"}.`], why: `${Y} في خانة ${myPl}.` },
          // طلب بابا 17 نوفمبر: الاختيارات قريبة ومن نفس النوع، فالسؤال عن رقم الخانة نفسها بعد ما نغيّرها
          (() => {
            const newD = P === 10 ? t : o;
            const oldD = P === 10 ? Math.floor((X % 100) / 10) : X % 10;
            const opts = [newD, oldD, D, (newD + 1) % 10, (newD + 9) % 10].filter((v, i, l) => l.indexOf(v) === i).slice(0, 3);
            return { step: "tool", icon: "🧠", title: "اختاري القاعدة", form: "mcq", q: `${X} ${op} ${Y}: خانة ${myPl} في الناتج هتبقى كام؟`, answer: String(newD),
              choices: opts.map((v) => (v === newD ? { text: String(v) } : { text: String(v), err: v === oldD ? "اختيار القاعدة" : "التنفيذ" })),
              hints: [`خانة ${myPl} في ${X} فيها ${oldD}.`, `${oldD} ${op} ${D} = ${newD}. والخانات التانية بتفضل زي ما هي.`], why: `${oldD} ${op} ${D} = ${newD} في خانة ${myPl}، والباقي زي ما هو.` };
          })(),
          Object.assign({ step: "build", icon: "🧱", title: "ركّبي الناتج", q: "دوسي على الأرقام: مئات، عشرات، آحاد. فيه بطاقة زيادة.",
            hints: [`المئات ${Math.floor(c / 100)}.`, `العشرات ${t}، والآحاد ${o}.`], why: solution }, buildAsk(r, ans, undefined, errOf)),
          Object.assign({ step: "reason", icon: "💬", title: "ليه؟" }, reason),
        ],
      };
    },
  };

  // ═════════ المقارنة > < = ═════════
  const PLACES = ["المئات", "العشرات", "الآحاد"];
  function pickCmp(r, eq) {
    if (eq) { const n = r.int(100, 999); return [n, n]; }
    const k = r.pick(["h", "h", "t", "t", "o", "short"]);
    let a; let b;
    if (k === "h") { const h1 = r.int(1, 9); let h2 = r.int(1, 9); if (h2 === h1) h2 = h1 === 9 ? 8 : h1 + 1; a = h1 * 100 + r.int(0, 99); b = h2 * 100 + r.int(0, 99); }
    else if (k === "t") { const h = r.int(1, 9); const t1 = r.int(0, 9); let t2 = r.int(0, 9); if (t2 === t1) t2 = t1 === 9 ? 8 : t1 + 1; a = h * 100 + t1 * 10 + r.int(0, 9); b = h * 100 + t2 * 10 + r.int(0, 9); }
    else if (k === "o") { const h = r.int(1, 9); const t = r.int(0, 9); const o1 = r.int(0, 9); let o2 = r.int(0, 9); if (o2 === o1) o2 = o1 === 9 ? 8 : o1 + 1; a = h * 100 + t * 10 + o1; b = h * 100 + t * 10 + o2; }
    else { a = r.int(10, 99); b = r.int(100, 999); }
    return r.next() < 0.5 ? [a, b] : [b, a];
  }
  const firstDiff = (a, b) => { const x = String(a).padStart(3, "0"); const y = String(b).padStart(3, "0"); for (let i = 0; i < 3; i += 1) if (x[i] !== y[i]) return i; return 2; };
  const symOf = (a, b) => (a > b ? ">" : a < b ? "<" : "=");
  function symChoices(sym) {
    return [">", "<", "="].map((x) => (x === sym ? { text: x, dir: "ltr" } : { text: x, dir: "ltr", err: sym === "=" ? "اختيار القاعدة" : x === "=" ? "اختيار القاعدة" : "التنفيذ" }));
  }

  window.GOLD["m2-6-9"] = {
    bank: "yaqeen-math", skill: "m2-6-9", version: 1, lang: "en", icon: "⚖️",
    title: "المقارنة: أكبر وأصغر", source: { book: "sb", page: 98 },
    idea: ["نقارن من أكبر خانة: المئات.",
      "المئات زي بعض؟ نقارن العشرات، وبعدها الآحاد.",
      "> يعني أكبر من، و< يعني أصغر من.",
      "359 > 298 لأن 3 مئات أكبر من 2 مئات."],
    make(r, role) {
      const kind = role === "transfer" ? r.pick(["biggest", "word", "equal"]) : "main";
      if (kind === "biggest") {
        const ds = r.shuffle("123456789".split("")).slice(0, 3);
        const big = r.next() < 0.6;
        const sorted = ds.slice().sort();
        const ansArr = big ? sorted.slice().reverse() : sorted;
        return { prompt: `${ds.join("  ")}  ← ركّبي ${big ? "أكبر" : "أصغر"} رقم`, pic: "🔢", dir: "rtl", say: big ? "أكبر رقم في المئات." : "أصغر رقم في المئات.",
          ask: { form: "build", tiles: r.shuffle(ds), answer: ansArr, joiner: "", dir: "ltr", errOf: (g) => (Array.isArray(g) && g.join("") === ansArr.slice().reverse().join("") ? "فهم المطلوب" : "التنفيذ") },
          hints: [`${big ? "الأكبر" : "الأصغر"} يقعد في خانة المئات.`, "وبعدها العشرات وبعدها الآحاد."],
          solution: `${ansArr.join("")} هو ${big ? "أكبر" : "أصغر"} رقم` };
      }
      const eq = kind === "equal" || (role !== "diag" && r.next() < 0.1);
      const [a, b] = pickCmp(r, eq);
      const sym = symOf(a, b);
      const fd = firstDiff(a, b);
      const sx = String(a).padStart(3, "0"); const sy = String(b).padStart(3, "0");
      const hints = ["قارني المئات الأول.", eq ? "كل الخانات زي بعض." : `أول خانة بتفرق: ${PLACES[fd]}.`];
      const solution = eq ? `${a} و ${b} زي بعض ← ${a} = ${b}`
        : `${PLACES[fd]}: ${Number(sx[fd])} ${Number(sx[fd]) > Number(sy[fd]) ? ">" : "<"} ${Number(sy[fd])} ← ${a} ${sym} ${b}`;

      if (kind === "word") {
        const n1 = r.pick(NAMES); let n2 = r.pick(NAMES); while (n2 === n1) n2 = r.pick(NAMES);
        const [p, q] = pickCmp(r, false); const e = r.pick(EMO); const most = r.next() < 0.7;
        const win = (most ? p > q : p < q) ? n1 : n2;
        return { prompt: `${n1} عندها ${p} ${e}. ${n2} عندها ${q} ${e}. مين عندها ${most ? "أكتر" : "أقل"}؟`, pic: e, dir: "rtl",
          ask: { form: "mcq", answer: win, keepOrder: true, choices: [n1, n2].map((x) => (x === win ? { text: x } : { text: x, err: "التنفيذ" })) },
          hints: ["قارني المئات الأول.", "لو زي بعض، قارني العشرات."], solution: `${p} ${symOf(p, q)} ${q} ← ${win}` };
      }

      const prompt = `${a} ___ ${b}`;
      const reason = { form: "mcq", q: `ليه ${a} ${sym} ${b}؟`, answer: eq ? "عشان كل الخانات زي بعض" : "عشان قارنّا من أكبر خانة بتفرق",
        choices: [{ text: eq ? "عشان كل الخانات زي بعض" : "عشان قارنّا من أكبر خانة بتفرق" },
          { text: eq ? "عشان الآحاد (Ones) بس زي بعض" : "عشان بدأنا من الآحاد (Ones)", err: "اختيار القاعدة" },
          { text: eq ? "عشان المئات (Hundreds) بس زي بعض" : "عشان جمعنا أرقام كل عدد وقارنّا المجاميع", err: "فهم المطلوب" }],
        why: eq ? "كل خانة زي أختها يبقى الرقمين زي بعض." : "بنبدأ من المئات، وأول خانة بتفرق هي اللي بتحدّد." };
      const ask = { form: "mcq", answer: sym, keepOrder: true, choices: symChoices(sym) };
      if (role === "transfer") return { prompt, pic: "⚖️", dir: "ltr", say: "دوسي على العلامة الصح.", ask, hints, solution };
      const other = sym === ">" ? "<" : ">";
      if (role === "solo" || role === "review") {
        return { prompt, pic: "⚖️", dir: "ltr", say: "ركّبي الجملة بنفس ترتيب السؤال. فيه علامة زيادة.",
          ask: { form: "build", tiles: r.shuffle([String(a), String(b), sym, other]), answer: [String(a), sym, String(b)], joiner: " ", dir: "ltr", errOf: () => "التنفيذ" },
          hints, solution, reason };
      }
      return {
        prompt, pic: "⚖️", dir: "ltr", say: "دوسي على العلامة الصح.", ask, hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّي السؤال", form: "mcq", q: "بنبدأ نقارن من أنهي خانة؟", answer: HUN, keepOrder: true,
            choices: placeChoices(HUN, "اختيار القاعدة"),
            hints: ["نبدأ من أكبر خانة.", "هي الرقم اللي على الشمال."], why: "بنبدأ من المئات (Hundreds): أكبر خانة." },
          { step: "tool", icon: "🧠", title: "اختاري القاعدة", form: "mcq", q: `أول خانة فيها رقمين مختلفين، هي إيه؟ (${a} و ${b})`, answer: [HUN, TEN, ONE][fd], keepOrder: true,
            choices: placeChoices([HUN, TEN, ONE][fd]),
            hints: ["قارني المئات الأول: زي بعض؟", "لو زي بعض، روحي للعشرات."], why: `${PLACES[fd]} هي أول خانة بتفرق: ${Number(sx[fd])} و ${Number(sy[fd])}.` },
          { step: "build", icon: "🧱", title: "ركّبي الجملة", form: "build", q: "دوسي على البطاقات بنفس ترتيب السؤال. فيه علامة زيادة.", tiles: r.shuffle([String(a), String(b), sym, other]),
            answer: [String(a), sym, String(b)], joiner: " ", dir: "ltr", errOf: () => "التنفيذ", hints: [`الأول ${a}.`, `بعده العلامة وبعدها ${b}.`], why: `${a} ${sym} ${b}` },
          Object.assign({ step: "reason", icon: "💬", title: "ليه؟" }, reason),
        ],
      };
    },
  };
})();
