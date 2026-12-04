// البوابة الذهبية — عربي يقين (الجزء التاني): أسماء الإشارة، أسماء الإشارة للبعيد، اللام الشمسية والقمرية.
// المصدر: كتاب المدرسة ص 30 (هذا، هذه، هذان، هاتان، هؤلاء)، ص 53 (ذلك، تلك)، ص 55 (اللام الشمسية والقمرية).
// تانية ابتدائي: جمل قصيرة، و3 اختيارات بالكتير، وبطاقات بدل الكتابة. الكلمات والجمل مكتوبة بإيدينا ومتراجعة، مش متولّدة.
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const TAN = "ٌ"; // تنوين الضم: بنزوّده على مفرد مكتوب بإيدينا بدون تنوين
  const OTHER = (g) => (g === "m" ? "f" : "m");

  // ═════════ 1) أسماء الإشارة (ص 30) ═════════
  // [مفرد مذكر، مفرد مؤنث، مثنى مذكر، مثنى مؤنث، جمع مذكر، جمع مؤنث، صورة الولد، صورة البنت]
  const DW = [
    ["طَبِيبٌ", "طَبِيبَةٌ", "طَبِيبَانِ", "طَبِيبَتَانِ", "أَطِبَّاءُ", "طَبِيبَاتٌ", "👨‍⚕️", "👩‍⚕️"],
    ["تِلْمِيذٌ", "تِلْمِيذَةٌ", "تِلْمِيذَانِ", "تِلْمِيذَتَانِ", "تَلَامِيذُ", "تِلْمِيذَاتٌ", "👦", "👧"],
    ["مُعَلِّمٌ", "مُعَلِّمَةٌ", "مُعَلِّمَانِ", "مُعَلِّمَتَانِ", "مُعَلِّمُونَ", "مُعَلِّمَاتٌ", "👨‍🏫", "👩‍🏫"],
    ["رَسَّامٌ", "رَسَّامَةٌ", "رَسَّامَانِ", "رَسَّامَتَانِ", "رَسَّامُونَ", "رَسَّامَاتٌ", "👨‍🎨", "👩‍🎨"],
    ["عَامِلٌ", "عَامِلَةٌ", "عَامِلَانِ", "عَامِلَتَانِ", "عُمَّالٌ", "عَامِلَاتٌ", "👷‍♂️", "👷‍♀️"],
    ["مُزَارِعٌ", "مُزَارِعَةٌ", "مُزَارِعَانِ", "مُزَارِعَتَانِ", "مُزَارِعُونَ", "مُزَارِعَاتٌ", "👨‍🌾", "👩‍🌾"],
  ];
  const DEM = { m: ["هَذَا", "هَذَانِ", "هَؤُلَاءِ"], f: ["هَذِهِ", "هَاتَانِ", "هَؤُلَاءِ"] };
  const dem = (g, n) => DEM[g][n - 1];
  const wordOf = (e, g, n) => e[(n - 1) * 2 + (g === "f" ? 1 : 0)];
  const picOf = (e, g, n) => e[g === "f" ? 7 : 6].repeat(n);
  // اسم الإشارة ← [المفرد/المثنى/الجمع]
  const DEM_N = { "هَذَا": 1, "هَذِهِ": 1, "هَذَانِ": 2, "هَاتَانِ": 2, "هَؤُلَاءِ": 3 };
  const reasonText = (g, n) => (n === 3 ? "عشان دول كتير" : n === 1 ? (g === "m" ? "عشان ده ولد واحد" : "عشان دي بنت واحدة") : (g === "m" ? "عشان دول ولدين" : "عشان دول بنتين"));
  const whyText = (g, n) => (n === 3 ? "هَؤُلَاءِ للجمع (كتير)." : n === 1 ? (g === "m" ? "هَذَا لواحد مذكر (ولد)." : "هَذِهِ لواحدة مؤنثة (بنت).") : (g === "m" ? "هَذَانِ لاتنين مذكر (ولدين)." : "هَاتَانِ لاتنين مؤنث (بنتين)."));
  const RULE1 = "واحد: ولد ← هَذَا، بنت ← هَذِهِ";
  const RULE2 = "اتنين: ولدين ← هَذَانِ، بنتين ← هَاتَانِ";
  const RULE3 = "كتير: هَؤُلَاءِ";
  const ruleOf = (n) => (n === 1 ? RULE1 : n === 2 ? RULE2 : RULE3);

  function demChoices(g, n) {
    const a = dem(g, n);
    if (n === 3) return [{ text: a }, { text: dem(g, 2), err: "اتنين ولا كتير" }, { text: dem(g, 1), err: "واحد ولا كتير" }];
    return [{ text: a }, { text: dem(OTHER(g), n), err: "مذكر ومؤنث" }, { text: dem(g, n === 1 ? 2 : 1), err: "واحد ولا اتنين" }];
  }
  function demBuildErr(g, n) {
    const ans = dem(g, n);
    return (given) => {
      const d = (given || []).find((x) => DEM_N[x] !== undefined);
      if (!d || d === ans) return "التنفيذ";
      if (DEM_N[d] === n) return "مذكر ومؤنث";
      return n === 3 || DEM_N[d] === 3 ? "اتنين ولا كتير" : "واحد ولا اتنين";
    };
  }

  window.GOLD["a2-demonstr"] = {
    bank: "yaqeen-arabic", skill: "a2-demonstr", version: 1, lang: "ar", icon: "👉",
    title: "أسماء الإشارة", source: { book: "sb", page: 30 },
    idea: ["بنشاور على حاجة قريبة بأسماء الإشارة.",
      "واحد: هَذَا (ولد) وهَذِهِ (بنت).",
      "اتنين: هَذَانِ (ولدين) وهَاتَانِ (بنتين).",
      "كتير: هَؤُلَاءِ للولاد والبنات."],
    make(r, role) {
      const e = r.pick(DW);
      const g = r.pick(["m", "f"]);
      const n = r.pick([1, 2, 3]);
      const noun = wordOf(e, g, n);
      const d = dem(g, n);
      const pic = picOf(e, g, n);
      const hints = ["عدّي: في الصورة كام واحد؟", `${whyText(g, n)}`];
      const solution = `${d} ${noun}`;
      const distract = n === 3 ? dem(g, 2) : dem(OTHER(g), n);
      const buildAsk = () => ({ form: "build", tiles: r.shuffle([d, noun, distract]), answer: [d, noun], joiner: " ", dir: "rtl", errOf: demBuildErr(g, n) });
      const og = OTHER(g);
      const reason = { form: "mcq", q: `ليه قُلنا «${d}»؟`, answer: reasonText(g, n),
        choices: n === 3
          ? [{ text: reasonText(g, 3) }, { text: reasonText(g, 2), err: "اتنين ولا كتير" }, { text: reasonText(g, 1), err: "واحد ولا كتير" }]
          : [{ text: reasonText(g, n) }, { text: reasonText(og, n), err: "مذكر ومؤنث" }, { text: reasonText(g, n === 1 ? 2 : 1), err: "واحد ولا اتنين" }],
        why: whyText(g, n) };

      if (role === "transfer") {
        if (r.next() < 0.5) {
          // من الجملة للصورة
          const on = n === 1 ? 2 : (n === 2 ? 1 : 2);
          return { prompt: `«${d} ${noun}». أنهي صورة بتوصف الجملة؟`, dir: "rtl", say: "المرة دي بالعكس: من الجملة للصورة.",
            ask: { form: "mcq", answer: pic, keepOrder: false, choices: [{ text: pic }, { text: picOf(e, og, n), err: "مذكر ومؤنث" }, { text: picOf(e, g, on), err: "واحد ولا اتنين" }] },
            hints: ["عدّي: كام واحد في الجملة؟", whyText(g, n)], solution: `${d} ← ${pic}` };
        }
        // من الصورة للجملة
        const on = n === 1 ? 2 : (n === 2 ? 1 : 2);
        return { prompt: "أنهي جملة بتوصف الصورة؟", pic, dir: "rtl", say: "المرة دي بالعكس: من الصورة للجملة.",
          ask: { form: "mcq", answer: solution, choices: [{ text: solution },
            { text: `${dem(og, n)} ${wordOf(e, og, n)}`, err: "مذكر ومؤنث" }, { text: `${dem(g, on)} ${wordOf(e, g, on)}`, err: "واحد ولا اتنين" }] },
          hints: ["عدّي: في الصورة كام واحد؟", whyText(g, n)], solution };
      }
      if (role === "solo" || role === "review") {
        return { prompt: `قولي عن الصورة: «___ ${noun}»`, pic, dir: "rtl", say: "ركّبي الجملة. فيه بطاقة زيادة.",
          ask: buildAsk(), hints, solution, reason };
      }
      return {
        prompt: `___ ${noun}.`, pic, dir: "rtl",
        ask: { form: "mcq", answer: d, choices: demChoices(g, n) },
        hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّي السؤال", form: "mcq", q: "كام واحد في الصورة؟", keepOrder: true,
            answer: n === 1 ? "وَاحِد" : n === 2 ? "اتْنَيْن" : "كَتِير",
            choices: [{ text: "وَاحِد", err: "واحد ولا اتنين" }, { text: "اتْنَيْن", err: "واحد ولا اتنين" }, { text: "كَتِير", err: "اتنين ولا كتير" }].map((c) => (c.text === (n === 1 ? "وَاحِد" : n === 2 ? "اتْنَيْن" : "كَتِير") ? { text: c.text } : c)),
            hints: ["عدّي بصباعك.", "واحد، اتنين، تلاتة…"], why: n === 1 ? "واحد بس." : n === 2 ? "اتنين بالظبط." : "أكتر من اتنين: كتير." },
          { step: "tool", icon: "🧠", title: "اختاري القاعدة", form: "mcq", q: "أنهي قاعدة نستخدمها؟", keepOrder: true, answer: ruleOf(n),
            choices: [RULE1, RULE2, RULE3].map((t) => (t === ruleOf(n) ? { text: t } : { text: t, err: "اختيار القاعدة" })),
            hints: ["القاعدة بتتحدد بالعدد: واحد ولا اتنين ولا كتير.", n === 3 ? "كتير ← هَؤُلَاءِ." : "وبعدين بصّي: ولد ولا بنت؟"], why: ruleOf(n) },
          Object.assign({ step: "build", icon: "🧱", title: "ركّبي الجملة", q: "دوسي على البطاقات بالترتيب. فيه بطاقة زيادة.",
            hints: [`ابدئي باسم الإشارة «${d}».`, `وبعده «${noun}».`], why: `${d} ${noun}` }, buildAsk()),
          Object.assign({ step: "reason", icon: "💬", title: "ليه؟" }, reason),
        ],
      };
    },
  };

  // ═════════ 2) أسماء الإشارة للبعيد (ص 53) ═════════
  // [المفرد بدون تنوين، الصورة]
  const FM = [["بَيْت", "🏠"], ["صَارُوخ", "🚀"], ["قَمَر", "🌙"], ["عُصْفُور", "🐦"], ["جَبَل", "⛰️"]];
  const FF = [["سَيَّارَة", "🚗"], ["سَفِينَة", "🚢"], ["شَمْس", "☀️"], ["فَرَاشَة", "🦋"], ["طَائِرَة", "✈️"], ["شَجَرَة", "🌳"]];
  const FDEM = { m: { near: "هَذَا", far: "ذَلِكَ" }, f: { near: "هَذِهِ", far: "تِلْكَ" } };
  // اسم الإشارة ← [المذكر/المؤنث، قريب/بعيد]
  const FINFO = { "هَذَا": ["m", "near"], "هَذِهِ": ["f", "near"], "ذَلِكَ": ["m", "far"], "تِلْكَ": ["f", "far"] };
  const farErr = (ans) => (given) => {
    const d = (given || []).find((x) => FINFO[x]);
    if (!d || d === ans) return "التنفيذ";
    return FINFO[d][1] !== FINFO[ans][1] ? "قريب ولا بعيد" : "مذكر ومؤنث";
  };
  const nearTxt = (far) => (far ? "للبعيد" : "للقريب");
  const FR_M = "للبعيد المذكر: ذَلِكَ";
  const FR_F = "للبعيد المؤنث: تِلْكَ";
  const FR_N = "للقريب: هَذَا أو هَذِهِ";

  window.GOLD["a2-dem-far"] = {
    bank: "yaqeen-arabic", skill: "a2-dem-far", version: 1, lang: "ar", icon: "🔭",
    title: "أسماء الإشارة للبعيد", source: { book: "sb", page: 53 },
    idea: ["للحاجة القريبة: هَذَا (مذكر) وهَذِهِ (مؤنث).",
      "للحاجة البعيدة: ذَلِكَ (مذكر) وتِلْكَ (مؤنث).",
      "هَذَا بَيْتٌ ← ذَلِكَ بَيْتٌ. هَذِهِ سَيَّارَةٌ ← تِلْكَ سَيَّارَةٌ.",
      "قبل ما تختاري اسأّلي: الحاجة قريبة ولا بعيدة؟ ولد ولا بنت؟"],
    make(r, role) {
      const g = r.pick(["m", "f"]);
      const [bare, pic] = r.pick(g === "m" ? FM : FF);
      const noun = bare + TAN;
      const og = OTHER(g);
      const far = role === "diag" ? r.next() >= 0.25 : true;
      const dist = far ? "far" : "near";
      const odist = far ? "near" : "far";
      const d = FDEM[g][dist];
      const solution = `${d} ${noun}`;
      const hints = ["قريبة ولا بعيدة؟ وبعدين: ولد ولا بنت؟", `${d} ${nearTxt(far)} ${g === "m" ? "المذكر" : "المؤنث"}.`];
      const whyTxt = `${d} ${nearTxt(far)} ${g === "m" ? "المذكر" : "المؤنث"}.`;
      const buildAsk = (distractor) => ({ form: "build", tiles: r.shuffle([d, noun, distractor]), answer: [d, noun], joiner: " ", dir: "rtl", errOf: farErr(d) });
      const reasonTxt = (gg, dd) => `عشان ${bare} ${gg === "m" ? "مذكر" : "مؤنثة"} و${dd === "far" ? "بعيد" : "قريب"}${gg === "f" ? "ة" : ""}`;
      const reason = { form: "mcq", q: `ليه قُلنا «${d}»؟`, answer: reasonTxt(g, dist),
        choices: [{ text: reasonTxt(g, dist) }, { text: reasonTxt(og, dist), err: "مذكر ومؤنث" }, { text: reasonTxt(g, odist), err: "قريب ولا بعيد" }],
        why: whyTxt };

      if (role === "transfer") {
        if (r.next() < 0.5) {
          // من الجملة: قريب ولا بعيد؟
          const dd = r.pick(["near", "far"]);
          const dtxt = FDEM[g][dd];
          return { prompt: `«${dtxt} ${noun}». الحاجة دي:`, pic, dir: "rtl", say: "المرة دي بالعكس: من الجملة نعرف المسافة.",
            ask: { form: "mcq", answer: dd === "far" ? "بَعِيدَة" : "قَرِيبَة", keepOrder: true,
              choices: [{ text: "قَرِيبَة", err: "قريب ولا بعيد" }, { text: "بَعِيدَة", err: "قريب ولا بعيد" }].map((c) => (c.text === (dd === "far" ? "بَعِيدَة" : "قَرِيبَة") ? { text: c.text } : c)) },
            hints: ["هَذَا وهَذِهِ للقريب.", "ذَلِكَ وتِلْكَ للبعيد."], solution: `${dtxt} ${nearTxt(dd === "far")}` };
        }
        // من الصورة للجملة
        const dd = r.pick(["near", "far"]);
        const dtxt = FDEM[g][dd];
        const pool = (g === "m" ? FM : FF).filter((x) => x[0] !== bare);
        const other = r.pick(pool)[0] + TAN;
        const sol = `${dtxt} ${noun}`;
        return { prompt: `(${nearTxt(dd === "far")}) أنهي جملة بتناسب الصورة؟`, pic, dir: "rtl", say: "المرة دي بالعكس: من الصورة للجملة.",
          ask: { form: "mcq", answer: sol, choices: [{ text: sol },
            { text: `${FDEM[g][dd === "far" ? "near" : "far"]} ${noun}`, err: "قريب ولا بعيد" }, { text: `${dtxt} ${other}`, err: "فهم المطلوب" }] },
          hints: ["بصّي على الصورة: الحاجة دي إيه؟", "وبعدين اختاري القريب أو البعيد."], solution: sol };
      }
      if (role === "solo" || role === "review") {
        const distractor = r.next() < 0.5 ? FDEM[og].far : FDEM[g].near;
        return { prompt: `قولي عن الحاجة البعيدة: «___ ${noun}»`, pic, dir: "rtl", say: "ركّبي الجملة. فيه بطاقة زيادة.",
          ask: buildAsk(distractor), hints, solution, reason };
      }
      const ruleAns = far ? (g === "m" ? FR_M : FR_F) : FR_N;
      const ruleErr = (t) => {
        if (t === ruleAns) return { text: t };
        const isFar = t !== FR_N;
        return { text: t, err: far && isFar ? "مذكر ومؤنث" : "قريب ولا بعيد" };
      };
      return {
        prompt: `(${nearTxt(far)}) ___ ${noun}.`, pic, dir: "rtl",
        ask: { form: "mcq", answer: d, choices: [{ text: d }, { text: FDEM[og][dist], err: "مذكر ومؤنث" }, { text: FDEM[g][odist], err: "قريب ولا بعيد" }] },
        hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّي السؤال", form: "mcq", q: "الحاجة دي قريبة مننا ولا بعيدة؟", keepOrder: true,
            answer: far ? "بَعِيدَة" : "قَرِيبَة",
            choices: [far ? { text: "قَرِيبَة", err: "قريب ولا بعيد" } : { text: "قَرِيبَة" }, far ? { text: "بَعِيدَة" } : { text: "بَعِيدَة", err: "قريب ولا بعيد" }],
            hints: ["بصّي على الكلمة اللي بين القوسين.", "للبعيد = بَعِيدَة، وللقريب = قَرِيبَة."], why: far ? "بعيدة، فنستخدم ذَلِكَ أو تِلْكَ." : "قريبة، فنستخدم هَذَا أو هَذِهِ." },
          { step: "tool", icon: "🧠", title: "اختاري القاعدة", form: "mcq", q: "أنهي قاعدة نستخدمها؟", keepOrder: true, answer: ruleAns,
            choices: [FR_M, FR_F, FR_N].map(ruleErr),
            hints: [far ? "بعيدة ← ذَلِكَ أو تِلْكَ." : "قريبة ← هَذَا أو هَذِهِ.", far ? `${bare}: ولد ولا بنت؟` : "ولد ولا بنت؟"], why: ruleAns },
          Object.assign({ step: "build", icon: "🧱", title: "ركّبي الجملة", q: "دوسي على البطاقات بالترتيب. فيه بطاقة زيادة.",
            hints: [`ابدئي باسم الإشارة «${d}».`, `وبعده «${noun}».`], why: solution }, buildAsk(FDEM[og][dist])),
          Object.assign({ step: "reason", icon: "💬", title: "ليه؟" }, reason),
        ],
      };
    },
  };

  // ═════════ 3) اللام الشمسية واللام القمرية (ص 55) ═════════
  // [الكلمة بـ «ال» (بتشكيل الكتاب)، الكلمة من غير «ال» (منوّنة)، الصورة]
  const SUN = [
    ["الشَّمْسُ", "شَمْسٌ", "☀️"], ["الشَّمْعَةُ", "شَمْعَةٌ", "🕯️"], ["النَّافِذَةُ", "نَافِذَةٌ", "🪟"],
    ["الطَّرِيقُ", "طَرِيقٌ", "🛣️"], ["الصُّنْدُوقُ", "صُنْدُوقٌ", "📦"], ["السَّاعَةُ", "سَاعَةٌ", "⏰"],
    ["الذِّئْبُ", "ذِئْبٌ", "🐺"], ["التُّفَّاحَةُ", "تُفَّاحَةٌ", "🍎"], ["الدَّجَاجَةُ", "دَجَاجَةٌ", "🐔"],
    ["الزَّهْرَةُ", "زَهْرَةٌ", "🌸"], ["النَّجْمَةُ", "نَجْمَةٌ", "⭐"], ["الثَّلْجُ", "ثَلْجٌ", "❄️"],
    ["الضِّفْدَعُ", "ضِفْدَعٌ", "🐸"], ["الطُّيُورُ", "طُيُورٌ", "🐦"],
  ];
  const MOON = [
    ["الْقَمَرُ", "قَمَرٌ", "🌙"], ["الْفُرْشَاةُ", "فُرْشَاةٌ", "🪥"], ["الْأَسْنَانُ", "أَسْنَانٌ", "🦷"],
    ["الْحَشَرَةُ", "حَشَرَةٌ", "🐛"], ["الْمَلْعَبُ", "مَلْعَبٌ", "🏟️"], ["الْوَلَدُ", "وَلَدٌ", "👦"],
    ["الْكِتَابُ", "كِتَابٌ", "📘"], ["الْبَابُ", "بَابٌ", "🚪"], ["الْعَسَلُ", "عَسَلٌ", "🍯"],
    ["الْقَمْحُ", "قَمْحٌ", "🌾"], ["الْجَبَلُ", "جَبَلٌ", "⛰️"], ["الْيَدُ", "يَدٌ", "✋"],
    ["الْخُبْزُ", "خُبْزٌ", "🍞"], ["الْفِيلُ", "فِيلٌ", "🐘"], ["الْمَدْرَسَةُ", "مَدْرَسَةٌ", "🏫"],
  ];
  // الحروف من الكتاب (ص 55): 14 شمسية و14 قمرية
  const SUN_L = ["ت", "ث", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ل", "ن"];
  const MOON_L = ["أ", "ب", "ج", "ح", "خ", "ع", "غ", "ف", "ق", "ك", "م", "ه", "و", "ي"];
  const SUN_T = "شَمْسِيَّةٌ";
  const MOON_T = "قَمَرِيَّةٌ";
  const LR_SUN = "الحرف اللي بعد ال عليه شدّة ← شمسية";
  const LR_MOON = "اللام عليها سكون ← قمرية";
  const LR_BAD = "الحرف اللي بعد ال عليه سكون ← قمرية"; // خلط حقيقي: السكون على اللام مش على الحرف اللي بعدها

  window.GOLD["a2-lam"] = {
    bank: "yaqeen-arabic", skill: "a2-lam", version: 1, lang: "ar", icon: "☀️",
    title: "اللام الشمسية واللام القمرية", source: { book: "sb", page: 55 },
    idea: ["لما نكتب «ال» قبل كلمة، اللام ساعات بتتنطق وساعات لأ.",
      "قَمَرِيَّة: اللام بتتنطق وعليها سكون: الْقَمَرُ.",
      "شَمْسِيَّة: اللام مابتتنطقش، والحرف اللي بعدها عليه شدّة: الشَّمْسُ.",
      "الحروف الشمسية: ت ث د ذ ر ز س ش ص ض ط ظ ل ن."],
    make(r, role) {
      const sun = r.next() < 0.5;
      const [full, bare, pic] = r.pick(sun ? SUN : MOON);
      const answerT = sun ? SUN_T : MOON_T;
      const wrongT = sun ? MOON_T : SUN_T;
      const plen = sun ? 2 : 3; // «ال» أو «الْ»
      const pre = full.slice(0, plen);
      const rest = full.slice(plen);
      const wrongPre = sun ? "الْ" : "ال";
      const hints = ["انطقي الكلمة بصوت عالي: بتسمعي صوت اللام؟",
        sun ? "اللام مابتتنطقش، فمفيش سكون عليها، وعلى الحرف اللي بعدها شدّة." : "اللام بتتنطق، فعليها سكون: «الْ»."];
      const solution = sun ? `${full}: اللام مابتتنطقش والحرف بعدها عليه شدّة، فهي شمسية.` : `${full}: اللام بتتنطق وعليها سكون، فهي قمرية.`;
      // أول حرف بعد ال + حرفين تانيين (واحد من كل مجموعة، من غير الصح)
      const first = bare.charAt(0);
      const letters = [r.pick(SUN_L.filter((x) => x !== first)), r.pick(MOON_L.filter((x) => x !== first))];
      const buildAsk = () => ({ form: "build", tiles: r.shuffle([pre, rest, wrongPre]), answer: [pre, rest], joiner: "", dir: "rtl",
        errOf: (given) => ((given || []).includes(wrongPre) ? "شمسية ولا قمرية" : "التنفيذ") });
      const reason = { form: "mcq", q: `ليه قُلنا «${answerT}»؟`,
        answer: sun ? "عشان اللام مش بتتنطق وعلى الحرف شدّة" : "عشان اللام بتتنطق وعليها سكون",
        choices: [{ text: sun ? "عشان اللام مش بتتنطق وعلى الحرف شدّة" : "عشان اللام بتتنطق وعليها سكون" },
          { text: sun ? "عشان اللام بتتنطق وعليها سكون" : "عشان اللام مش بتتنطق وعلى الحرف شدّة", err: "شمسية ولا قمرية" },
          { text: sun ? "عشان اللام عليها شدّة" : "عشان الحرف اللي بعد ال عليه سكون", err: "اختيار القاعدة" }],
        why: sun ? "الشدّة معناها إن اللام اتخفت: شمسية." : "السكون معناه إن اللام بتتنطق: قمرية." };

      if (role === "transfer") {
        if (r.next() < 0.5) {
          // حرف بدل كلمة
          const L = r.pick(sun ? SUN_L : MOON_L);
          return { prompt: `بعد «ال» جه حرف «${L}». اللام هتبقى:`, dir: "rtl", say: "المرة دي من غير صورة: بنحكم من الحرف.",
            ask: { form: "mcq", answer: answerT, keepOrder: true, choices: [{ text: SUN_T, err: sun ? undefined : "شمسية ولا قمرية" }, { text: MOON_T, err: sun ? "شمسية ولا قمرية" : undefined }].map((c) => (c.err ? c : { text: c.text })) },
            hints: ["الحروف الشمسية: ت ث د ذ ر ز س ش ص ض ط ظ ل ن.", "أي حرف تاني قمري."], solution: `${L} حرف ${sun ? "شمسي" : "قمري"}، فاللام ${sun ? "شمسية" : "قمرية"}.` };
        }
        // أنهي كلمة؟
        const ask = r.next() < 0.5;
        const own = r.shuffle((ask ? SUN : MOON).slice()).slice(0, 1)[0];
        const others = r.shuffle((ask ? MOON : SUN).slice()).slice(0, 2);
        return { prompt: `أنهي كلمة لامها ${ask ? "شمسية" : "قمرية"}؟`, dir: "rtl", say: "المرة دي بنختار الكلمة.",
          ask: { form: "mcq", answer: own[0], choices: [{ text: own[0] }].concat(others.map((o) => ({ text: o[0], err: "شمسية ولا قمرية" }))) },
          hints: ["انطقي كل كلمة: اللام بتتنطق ولا لأ؟", ask ? "الشمسية: عليها شدّة بعد ال." : "القمرية: عليها سكون."],
          solution: `${own[0]}: ${ask ? "شمسية" : "قمرية"}.` };
      }
      if (role === "solo" || role === "review") {
        return { prompt: `ركّبي «${bare}» مع «ال»`, pic, dir: "rtl", say: "دوسي على البطاقات. فيه بطاقة زيادة.",
          ask: buildAsk(), hints, solution, reason };
      }
      return {
        prompt: `«${full}»: اللام فيها`, pic, dir: "rtl",
        ask: { form: "mcq", answer: answerT, choices: [{ text: answerT }, { text: wrongT, err: "شمسية ولا قمرية" }] },
        hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّي السؤال", form: "mcq", q: `إيه أول حرف في «${bare}» بعد ال؟`, answer: first,
            choices: [first].concat(letters).map((x) => (x === first ? { text: x } : { text: x, err: "فهم المطلوب" })),
            hints: ["بصّي على الكلمة من غير ال: أول حرف فيها هو اللي بييجي بعد ال.", "انطقي الكلمة بصوت عالي: بتسمعي صوت اللام ولا لأ؟"], why: `أول حرف هو «${first}»، وهو اللي بيحدد: ${sun ? "حرف شمسي" : "حرف قمري"}.` },
          { step: "tool", icon: "🧠", title: "اختاري القاعدة", form: "mcq", q: "نعرف النوع إزاي؟", keepOrder: true, answer: sun ? LR_SUN : LR_MOON,
            choices: [{ text: LR_SUN, err: sun ? undefined : "شمسية ولا قمرية" }, { text: LR_MOON, err: sun ? "شمسية ولا قمرية" : undefined }, { text: LR_BAD, err: "اختيار القاعدة" }].map((c) => (c.err ? c : { text: c.text })),
            hints: ["بنبص على الشدّة والسكون.", sun ? "هنا اللام مش بتتنطق." : "هنا اللام بتتنطق."], why: sun ? LR_SUN : LR_MOON },
          Object.assign({ step: "build", icon: "🧱", title: "ركّبي الكلمة", q: `ركّبي «${bare}» مع «ال». دوسي على البطاقات. فيه بطاقة زيادة.`,
            hints: [`ابدئي بـ «${pre}».`, `وبعدها «${rest}».`], why: `${pre} + ${rest} = ${full}` }, buildAsk()),
          Object.assign({ step: "reason", icon: "💬", title: "ليه؟" }, reason),
        ],
      };
    },
  };
})();
