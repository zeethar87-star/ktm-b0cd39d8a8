// البوابة الذهبية — علوم أسلم (إنجليزي). المصدر: بنك aslam-science، مهارة s5-c3-l5 «ملخص الإنبات» (كتاب المدرسة ص 41).
// الحقائق من الصفحة 41 (الشروط التلاتة: Water, Air, Appropriate temperature؛ لو واحد ناقص مش هتنبت؛ الشمس والسماد للنمو بعد الإنبات)
// ومن صفحات التجارب ص 31 (الماية) وص 35 (الهوا: تحت الماية مفيش هوا) وص 37 (الدفا: التلاجة باردة والصندوق بيخلّي الضوء زي بعض). اتراجعت بالصور 18 نوفمبر.
// كل سؤال هنا «تدريب مولّد على مهارة المصدر»، مش منقول حرفيًا من الكتاب. الإعدادات (dry cotton, under water, refrigerator, vacuum bag…) كلها من أسئلة البنك.
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const ERR_ONE = "شرط واحد يكفي";
  const ERR_CAUSE = "تحديد السبب";
  const ERR_GROW = "خلط الإنبات بالنمو";
  const ERR_ASK = "فهم المطلوب";
  const KEYS = ["water", "air", "warmth"];
  const CAP = { water: "Water", air: "Air", warmth: "Warmth" };
  const LACK = { water: "the seeds get no water", air: "the seeds get no air", warmth: "the place is too cold" };
  const AR = { water: "الماية", air: "الهوا", warmth: "الدفا" };
  const FIX = { water: "Give the seeds water", air: "Let air reach the seeds", warmth: "Move the seeds to a warm place" };
  const SUN = { text: "They do not germinate, because there is no sunlight", err: ERR_GROW };

  // إعدادات من البنك: missing = الشرط الناقص (null = الشروط التلاتة موجودة)
  const MAIN = [
    { label: "dry cotton", short: "dry cotton, warm room", missing: "water", text: "Seeds are put on dry cotton in a warm room, with air around them." },
    { label: "under water", short: "seeds under water, warm room", missing: "air", text: "Seeds are covered completely with water in a beaker, in a warm room." },
    { label: "refrigerator", short: "moist cotton, inside the refrigerator", missing: "warmth", text: "Seeds are put on moist cotton inside the refrigerator, with air around them." },
    { label: "moist cotton", short: "moist cotton, warm room, air around it", missing: null, text: "Seeds are put on moist cotton in a warm room, with air around them." },
    { label: "dark box", short: "moist cotton in a dark box, warm room", missing: null, text: "Seeds are put on moist cotton in a completely dark box in a warm room, with air around them." },
  ];
  const TRANS = [
    { label: "vacuum bag", missing: "air", text: "Seeds on moist cotton are sealed in a bag with all the air taken out, and left in a warm room." },
    { label: "forgot to water", missing: "water", text: "Seeds are left in a warm place with air around them, but nobody gives them any water." },
    { label: "no fertilizer", missing: null, text: "Seeds are put on moist cotton in a warm room with air around them. Nobody adds fertilizer." },
  ];
  const hasOf = (sc) => KEYS.filter((k) => k !== sc.missing);
  const arHas = (sc) => hasOf(sc).map((k) => AR[k]).join(" و");

  // التوقع: هتنبت ولا لأ وليه (اختيارات من نفس العيلة: شرط واحد يكفي، سبب غلط، خلط بالنمو)
  function predict(r, sc) {
    if (sc.missing) {
      const right = `They do not germinate, because ${LACK[sc.missing]}`;
      return { answer: right, choices: r.shuffle([{ text: right },
        { text: `They still germinate, because they have ${hasOf(sc).join(" and ")}`, err: ERR_ONE },
        { text: `They do not germinate, because ${LACK[r.pick(hasOf(sc))]}`, err: ERR_CAUSE }, SUN]) };
    }
    const right = "They germinate, because they have water, air and warmth";
    return { answer: right, choices: r.shuffle([{ text: right }, SUN,
      { text: "They do not germinate, because there is no fertilizer", err: ERR_GROW },
      { text: "They do not germinate, because there is no soil", err: ERR_GROW }]) };
  }
  const solutionOf = (sc) => (sc.missing
    ? `${sc.label}: ${AR[sc.missing]} (${sc.missing}) ناقصة ← مش هتنبت. لازم الشروط التلاتة مع بعض.`
    : `${sc.label}: الماية والهوا والدفا موجودين كلهم ← هتنبت. الشمس والسماد للنمو بعد الإنبات.`);
  const hintsOf = (sc) => ["افحص الشروط التلاتة واحد واحد: ماية؟ هوا؟ دفا؟", `الإعداد ده فيه ${arHas(sc)}.`];
  const reasonOf = (sc) => {
    const wrongOne = { text: "عشان الماية لوحدها كفاية، والباقي مش مهم", err: ERR_ONE };
    const wrongGrow = { text: "عشان البذرة لازم تاخد شمس وسماد عشان تنبت", err: ERR_GROW };
    if (sc.missing) {
      const right = `عشان ${AR[sc.missing]} ناقصة، والبذرة محتاجة الماية والهوا والدفا كلهم مع بعض`;
      return { form: "mcq", q: "ليه كده؟", answer: right, choices: [{ text: right }, wrongOne, wrongGrow],
        why: "لو شرط واحد من التلاتة ناقص مش هتنبت. الشمس والسماد للنمو بعد الإنبات بس." };
    }
    const right = "عشان فيها الماية والهوا والدفا، والشمس والسماد للنمو بعد الإنبات بس";
    return { form: "mcq", q: "ليه كده؟", answer: right, choices: [{ text: right }, wrongOne, wrongGrow],
      why: "الشروط التلاتة موجودة، فهتنبت. وأول ما تنبت بتاكل من النشا اللي في الفلقتين." };
  };

  window.GOLD["s5-c3-l5"] = {
    bank: "aslam-science", skill: "s5-c3-l5", version: 1, lang: "en", icon: "🌱",
    title: "ملخص الإنبات: هتنبت ولا لأ وليه", source: { book: "sb", page: 41 },
    idea: ["البذرة بتنبت لما تاخد 3 حاجات مع بعض: ماية (Water)، وهوا (Air)، ودفا مناسب (Appropriate temperature).",
      "لو واحد بس ناقص مش هتنبت: بذور تحت الماية مفيش هوا بيوصلها، وبذور في التلاجة الجو بارد عليها.",
      "الشمس والسماد (Sunlight, Fertilizer) للنمو بعد الإنبات، مش للإنبات."],
    recipes: {
      main: { title: "نفكّها خطوة خطوة" },
      concrete: { title: "نفحص الشروط واحد واحد", idea: ["نعمل جدول: ماية؟ هوا؟ دفا؟ ونكتب Yes أو No قدام كل واحد.",
        "مثال: بذور على قطن مبلول جوه التلاجة: ماية Yes، هوا Yes، دفا No ← مش هتنبت."] },
      contrast: { title: "نقارنها بتجربة شغّالة", idea: ["نقارن بإعداد شغّال: قطن مبلول، مكان دافي، وهوا حواليه ← بينبت.",
        "إحنا بنغيّر شرط واحد وبنشوف: لو الشرط ده اتشال مش هتنبت، ولو اتشالت الشمس بس هتنبت عادي."] },
    },
    recipeFor: { [ERR_CAUSE]: "concrete", [ERR_ASK]: "concrete", [ERR_ONE]: "contrast", [ERR_GROW]: "contrast" },
    make(r, role) {
      if (role === "transfer") {
        if (r.next() < 0.5) {
          const sc = r.pick(TRANS);
          const p = predict(r, sc);
          return { prompt: `${sc.text} What happens after a few days?`, dir: "ltr", say: "الموقف ده جديد، بس نفس الفكرة: افحص الشروط التلاتة.",
            ask: { form: "mcq", answer: p.answer, choices: p.choices }, hints: hintsOf(sc), solution: solutionOf(sc) };
        }
        const bads = r.shuffle(MAIN.filter((s) => s.missing)).slice(0, 2);
        const cups = r.shuffle([MAIN[3]].concat(bads));
        const right = `Cup ${cups.indexOf(MAIN[3]) + 1}`;
        return { prompt: `${cups.map((c, i) => `Cup ${i + 1}: ${c.short}.`).join(" ")} Which cup has all the conditions for germination?`, dir: "ltr",
          say: "كل كوباية ناقصها شرط إلا واحدة.",
          ask: { form: "mcq", answer: right, keepOrder: true, choices: cups.map((c, i) => (c === MAIN[3] ? { text: `Cup ${i + 1}` } : { text: `Cup ${i + 1}`, err: ERR_CAUSE })) },
          hints: ["فتّش في كل كوباية: ماية؟ هوا؟ دفا؟", "الكوباية الصح هي اللي مفيهاش أي شرط ناقص."],
          solution: cups.map((c, i) => `Cup ${i + 1}: ${c.missing ? `${AR[c.missing]} ناقصة` : "الشروط التلاتة موجودة"}`).join("، ") + "." };
      }

      const sc = r.pick(MAIN);
      const reason = reasonOf(sc);
      const chain = [`Water: ${sc.missing === "water" ? "no" : "yes"}`, `Air: ${sc.missing === "air" ? "no" : "yes"}`,
        `Warmth: ${sc.missing === "warmth" ? "no" : "yes"}`, sc.missing ? "No germination" : "Germination"];
      const buildAsk = () => ({ form: "build", answer: chain, tiles: r.shuffle(chain.concat(["Sunlight: no"])), dir: "ltr", errOf: () => "ترتيب الفحص" });

      if (role === "solo" || role === "review") {
        const kind = sc.missing ? r.pick(["build", "fix", "cause"]) : "build";
        if (kind === "build") {
          return { prompt: `${sc.text} Put the cards in order: check each condition, then decide.`, dir: "ltr", say: "رتّب الفحص. فيه بطاقة زيادة.",
            ask: buildAsk(), hints: ["رتّب: ماية، وبعدين هوا، وبعدين دفا، وآخر بطاقة النتيجة.", "بطاقة «Sunlight: no» زيادة: الشمس مش شرط للإنبات."],
            solution: solutionOf(sc), reason };
        }
        if (kind === "fix") {
          const others = KEYS.filter((k) => k !== sc.missing);
          const right = FIX[sc.missing];
          const choices = r.shuffle([{ text: right }, { text: FIX[r.pick(others)], err: ERR_CAUSE },
            { text: "Add fertilizer", err: ERR_GROW }, { text: "Put them in bright sunlight", err: ERR_GROW }]);
          return { prompt: `${sc.text} The seeds do not germinate. What is the best change?`, dir: "ltr", say: "الحل بيجي من الشرط الناقص.",
            ask: { form: "mcq", answer: right, choices }, hints: hintsOf(sc), solution: solutionOf(sc), reason };
        }
        const right = CAP[sc.missing];
        return { prompt: `${sc.text} The seeds do not germinate. Which ONE condition is missing?`, dir: "ltr", say: "اختار الشرط الناقص.",
          ask: { form: "mcq", answer: right, keepOrder: true, choices: KEYS.map((k) => (k === sc.missing ? { text: CAP[k] } : { text: CAP[k], err: ERR_CAUSE })).concat([{ text: "Sunlight", err: ERR_GROW }]) },
          hints: hintsOf(sc), solution: solutionOf(sc), reason };
      }

      // diag: توقّع + سبب
      const p = predict(r, sc);
      return {
        prompt: `${sc.text} What happens after a few days?`, dir: "ltr",
        ask: { form: "mcq", answer: p.answer, choices: p.choices }, hints: hintsOf(sc), solution: solutionOf(sc), reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّ السؤال", form: "mcq", q: "اقرا الوصف كويس: أنهي شرط من التلاتة مش موجود للبذور؟", dir: "ltr", keepOrder: true,
            answer: sc.missing ? CAP[sc.missing] : "None of the three is missing",
            choices: KEYS.map((k) => ({ text: CAP[k], err: k === sc.missing ? null : ERR_CAUSE })).concat([{ text: "None of the three is missing", err: sc.missing ? ERR_ONE : null }]),
            hints: ["اقرا الوصف جملة جملة: بيقول فين البذور وفي أي جو؟", `الوصف فيه ${arHas(sc)}.`],
            why: sc.missing ? `${AR[sc.missing]} ناقصة في الإعداد ده.` : "الشروط التلاتة كلها موجودة." },
          { step: "tool", icon: "🧠", title: "اختار القاعدة", form: "mcq", q: "إيه قاعدة الإنبات؟",
            answer: "البذرة محتاجة الماية والهوا والدفا مع بعض، ولو واحد ناقص مش هتنبت",
            choices: [{ text: "البذرة محتاجة الماية والهوا والدفا مع بعض، ولو واحد ناقص مش هتنبت" },
              { text: "البذرة محتاجة ماية بس عشان تنبت", err: ERR_ONE },
              { text: "البذرة محتاجة شمس وسماد عشان تنبت", err: ERR_GROW }],
            hints: ["فيه 3 شروط، مش واحد.", "الشمس والسماد بيجوا بعد الإنبات."], why: "الشروط التلاتة: Water, Air, Appropriate temperature." },
          { step: "build", icon: "🧱", title: "ركّب الحل", form: "build", q: "رتّب الفحص: ماية، وبعدين هوا، وبعدين دفا، وآخر بطاقة النتيجة. فيه بطاقة زيادة.",
            tiles: r.shuffle(chain.concat(["Sunlight: no"])), answer: chain, dir: "ltr", errOf: () => "ترتيب الفحص",
            hints: ["ابدأ بـ Water وبعده Air وبعده Warmth.", "الشمس مش شرط للإنبات، فبطاقتها زيادة."], why: solutionOf(sc) },
          Object.assign({ step: "reason", icon: "💬", title: "اشرح قرارك" }, reason),
        ],
        paths: {
          concrete: KEYS.map((k, i) => ({
            step: `check-${k}`, icon: "✅", title: `الشرط ${i + 1}: ${AR[k]}`, form: "mcq", dir: "ltr", keepOrder: true,
            q: `الإعداد ده بيدّي البذور ${AR[k]}؟`, answer: sc.missing === k ? "No" : "Yes",
            choices: [{ text: "Yes", err: sc.missing === k ? ERR_ASK : null }, { text: "No", err: sc.missing === k ? null : ERR_CAUSE }],
            hints: [`دوّر في الوصف على ${AR[k]}.`, `الوصف: ${sc.text}`],
            why: sc.missing === k ? `${AR[k]} ناقصة هنا.` : `${AR[k]} موجودة.`,
          })).concat([{
            step: "result", icon: "🏁", title: "النتيجة", form: "mcq", dir: "ltr", keepOrder: true,
            q: "لو واحد من التلاتة ناقص مش هتنبت. يبقى النتيجة؟",
            answer: sc.missing ? "They do not germinate" : "They germinate",
            choices: [{ text: "They germinate", err: sc.missing ? ERR_ONE : null }, { text: "They do not germinate", err: sc.missing ? null : ERR_GROW }],
            hints: ["عدّ الشروط الموجودة من التلاتة.", "لازم التلاتة كلهم."], why: sc.missing ? "شرط ناقص ← مش هتنبت." : "التلاتة موجودين ← هتنبت.",
          }]),
          contrast: [
            { step: "working", icon: "✅", title: "إعداد شغّال", form: "mcq", dir: "ltr", keepOrder: true,
              q: "الإعداد W: قطن مبلول، مكان دافي، وهوا حواليه. هل البذور هتنبت؟", answer: "Yes",
              choices: [{ text: "Yes" }, { text: "No", err: ERR_GROW }],
              hints: ["فيه ماية وهوا ودفا؟", "التلاتة موجودين."], why: "الشروط التلاتة موجودة، فبتنبت." },
            { step: "difference", icon: "🔍", title: "إيه الفرق؟", form: "mcq", dir: "ltr", keepOrder: true,
              q: "قارن إعدادنا بالإعداد W. إيه الشرط اللي اختلف؟", answer: sc.missing ? CAP[sc.missing] : "No difference in the three conditions",
              choices: KEYS.map((k) => ({ text: CAP[k], err: k === sc.missing ? null : ERR_CAUSE })).concat([{ text: "No difference in the three conditions", err: sc.missing ? ERR_ONE : null }]),
              hints: ["قارن الماية، وبعدين الهوا، وبعدين الدفا.", sc.missing ? "فيه شرط واحد بس اتغيّر." : "اللي اتغيّر (لو فيه) مش من التلاتة."],
              why: sc.missing ? `${AR[sc.missing]} هي اللي اختلفت.` : "الشروط التلاتة زي W بالظبط." },
            { step: "result", icon: "🏁", title: "النتيجة", form: "mcq", dir: "ltr", keepOrder: true,
              q: "يبقى النتيجة في إعدادنا؟", answer: sc.missing ? "They do not germinate" : "They germinate, like setup W",
              choices: [{ text: "They germinate, like setup W", err: sc.missing ? ERR_ONE : null }, { text: "They do not germinate", err: sc.missing ? null : ERR_GROW }],
              hints: ["لو شرط اتشال مش هتنبت.", "لو الشروط زي W هتنبت."], why: sc.missing ? "الشرط اللي اختلف بيمنع الإنبات." : "زي W: هتنبت." },
          ],
        },
      };
    },
  };
})();
