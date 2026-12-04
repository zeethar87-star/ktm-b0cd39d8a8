// البوابة الذهبية — تكنولوجيا المعلومات أسلم. المصدر: بنك aslam-ict، مهارة ict5-u1-l4 «مشكلات الاتصال بالإنترنت وخطوات حلها» (كتاب المدرسة ص 17، وص 16 فيها الخطوة الأولى).
// الخطوات الخمس (تحديد المشكلة ← التخطيط للحلول ← تجربة الحلول ← المراجعة ← طلب المساعدة) والمشاكل الأربع وحلولها المقترحة منقولة من الصفحة (اتراجعت بالصورة 18 نوفمبر).
// الاختيارات الغلط من البنك نفسه (استبدال الجهاز، التوصل إلى الحل المناسب، دراسة الحلول المحتملة) أو خلط حلول مشكلة بمشكلة تانية.
// كل سؤال هنا «تدريب مولّد على مهارة المصدر»، مش منقول حرفيًا من الكتاب.
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const ERR_SKIP = "قفز لخطوة بعيدة";
  const ERR_BACK = "رجوع لورا";
  const ERR_ASK = "فهم المطلوب";
  const ERR_ORDER = "ترتيب الخطوات";
  const ERR_REASON = "وظيفة كل خطوة";
  const ERR_FIX = "خلط حلول المشاكل";
  const STEPS = ["تحديد المشكلة", "التخطيط للحلول", "تجربة الحلول", "المراجعة", "طلب المساعدة"];
  const DECOYS = ["استبدال الجهاز", "التوصل إلى الحل المناسب للمشكلة"];
  const PLAN = STEPS.join(" ← ");
  // المشاكل والحلول المقترحة (ص 17)، وwrong = حلول مش مقترحة للمشكلة دي في الكتاب (من مشاكل تانية)
  const PROBS = [
    { name: "بطء الحاسب الآلي عند فتح تطبيق", fixes: ["إعادة تشغيل الحاسب الآلي", "التحقق من وجود تحديثات", "حذف التطبيقات غير المرغوبة"], wrong: ["تجربة كابل إيثرنت جديد", "فحص إشارة الواي فاي"] },
    { name: "بطء المتصفح", fixes: ["فحص إشارة الواي فاي", "تحديث التطبيقات"], wrong: ["حذف التطبيقات غير المرغوبة", "تجربة كابل إيثرنت جديد"] },
    { name: "بطء سرعة التحميل", fixes: ["إعادة تشغيل الحاسب الآلي والراوتر", "التحقق من سرعة الإنترنت", "حذف التطبيقات غير المرغوبة"], wrong: ["تجربة كابل إيثرنت جديد", "التحقق من وجود تحديثات"] },
    { name: "عدم وجود اتصال بالإنترنت", fixes: ["استخدام أداة إصلاح Wi-Fi", "التحقق من اتصال الراوتر", "إعادة تشغيل الراوتر", "التواصل مع مزود خدمة الإنترنت", "تجربة كابل إيثرنت جديد"], wrong: ["حذف التطبيقات غير المرغوبة", "التحقق من وجود تحديثات"] },
  ];
  // وظيفة الانتقال من خطوة للي بعدها (index = الخطوة اللي خلصت)
  const WHY = ["عشان لازم نعرف المشكلة الأول، وبعدها نفكر إيه ممكن يصلحها",
    "عشان بعد ما نجهّز الحلول المحتملة نجرّبها واحد واحد",
    "عشان بعد التجربة نسأل: أنهي حل نجح وليه؟",
    "عشان لو مالقيناش حل نطلب المساعدة من المعلم أو حد من الأسرة"];
  const ACTIONS = [
    "سأل نفسه: هل المشكلة في الأجهزة (Hardware) أم في البرامج (Software) أم غلطة منه؟",
    "فكّر: ما الذي قد يصلح المشكلة؟ ربما إعادة التشغيل أو التحقق من وجود تحديثات",
    "طبّق الحلول واحدًا تلو الآخر حتى وجد ما يعمل",
    "سأل: أي حل نجح؟ ولماذا؟ وماذا تعلّمت من المحاولة؟",
    "لم يجد حلًا، فسأل معلمه أو أحد أفراد أسرته",
  ];
  const q = (s) => `«${s}»`;
  const pairText = (k) => `${q(STEPS[k])} و${q(STEPS[k + 1])}`;
  const swapped = (j) => { const a = STEPS.slice(); [a[j], a[j + 1]] = [a[j + 1], a[j]]; return a; };

  function reasonOrder() {
    const right = "عشان كل خطوة بتبني على اللي قبلها";
    return { form: "mcq", q: "ليه الترتيب ده؟", answer: right,
      choices: [{ text: right }, { text: "عشان الخطوات ممكن تتعمل بأي ترتيب", err: ERR_ORDER }, { text: "عشان نجرّب الحلول كلها مرة واحدة", err: ERR_REASON }],
      why: "الترتيب: تحديد المشكلة ← التخطيط ← تجربة الحلول ← المراجعة ← طلب المساعدة." };
  }
  function pairAsk(r, j) {
    const k = (j + 2) % 4;
    const right = pairText(j);
    return { form: "mcq", answer: right, choices: r.shuffle([{ text: right }, { text: pairText(k), err: ERR_ORDER },
      { text: `${q(STEPS[0])} و${q(STEPS[4])}`, err: ERR_ASK }]) };
  }

  window.GOLD["ict5-u1-l4"] = {
    bank: "aslam-ict", skill: "ict5-u1-l4", version: 1, lang: "ar", icon: "🛠️",
    title: "خطوات حل مشكلة في الحاسب", source: { book: "sb", page: 17 },
    idea: ["حل أي مشكلة في الحاسب بخمس خطوات بالترتيب: تحديد المشكلة ← التخطيط للحلول ← تجربة الحلول ← المراجعة ← طلب المساعدة.",
      "مثال: «بطء المتصفح»: نحدد المشكلة، ونخطط (فحص إشارة الواي فاي وتحديث التطبيقات)، ونجرّب الحلول واحد واحد، وبعدين نراجع أنهي حل نجح.",
      "لو ما لقيناش حل، نطلب المساعدة من المعلم أو حد من الأسرة."],
    recipes: {
      main: { title: "نفكّها خطوة خطوة" },
      concrete: { title: "نحلّها بمشكلة حقيقية", idea: ["ناخد مشكلة حقيقية ونمشي عليها: نحدد المشكلة، نخطط، نجرّب، نراجع.",
        "مثال: «عدم وجود اتصال بالإنترنت»: نخطط (إعادة تشغيل الراوتر مثلًا)، ونجرّب، ونشوف نجح ولا لأ."] },
      fix: { title: "نصلّح خطة غلط", idea: ["أحمد رتّب الخطوات وفيه خطوتين مكانهم غلط. هنلاقيهم ونرجّعهم مكانهم الصح.",
        "مثال: لو «تجربة الحلول» جت قبل «التخطيط للحلول» يبقى لازم نبدّلهم."] },
    },
    recipeFor: { [ERR_SKIP]: "concrete", [ERR_ASK]: "concrete", [ERR_FIX]: "concrete", [ERR_BACK]: "fix", [ERR_ORDER]: "fix", [ERR_REASON]: "fix" },
    make(r, role) {
      const P = r.pick(PROBS);
      if (role === "transfer") {
        if (r.next() < 0.6) {
          const k = r.int(0, 4);
          const near = STEPS[k === 0 ? 1 : k - 1];
          const far = STEPS[(k + 2) % 5];
          const cs = [{ text: STEPS[k] }, { text: near, err: ERR_REASON }, { text: far, err: ERR_REASON }];
          return { prompt: `في مشكلة ${q(P.name)}، أحمد ${ACTIONS[k]}. دي أنهي خطوة؟`, dir: "rtl", say: "موقف جديد، بس نفس الخمس خطوات.",
            ask: { form: "mcq", answer: STEPS[k], choices: r.shuffle(cs) },
            hints: ["افتكر وظيفة كل خطوة: بتعمل إيه؟", `اللي عمله أحمد هنا هو الخطوة رقم ${k + 1} من 5.`], solution: `${ACTIONS[k]} ← ${STEPS[k]}.` };
        }
        const j = r.int(1, 4);
        const cs = [{ text: STEPS[j - 1] }, { text: STEPS[j + 1] || STEPS[0], err: ERR_BACK }, { text: STEPS[(j + 2) % 5], err: ERR_SKIP }];
        return { prompt: `في مشكلة ${q(P.name)}: إيه الخطوة اللي بنعملها قبل ${q(STEPS[j])} على طول؟`, dir: "rtl", say: "المرة دي بالعكس: إيه اللي قبلها؟",
          ask: { form: "mcq", answer: STEPS[j - 1], choices: r.shuffle(cs) },
          hints: [`${q(STEPS[j])} هي الخطوة رقم ${j + 1} من 5.`, "اللي قبلها هي رقم " + j + "."], solution: `${PLAN}. قبل ${q(STEPS[j])} تيجي ${q(STEPS[j - 1])}.` };
      }

      if (role === "solo" || role === "review") {
        const kind = r.pick(["build", "fix", "swap"]);
        if (kind === "build") {
          const i0 = r.int(0, 2);
          const ans = STEPS.slice(i0, i0 + 3);
          return { prompt: `أحمد بيحل مشكلة ${q(P.name)}. ركّب الخطوات بالترتيب من ${q(ans[0])} لحد ${q(ans[2])}.`, dir: "rtl", say: "فيه بطاقة زيادة مش من الخطوات.",
            ask: { form: "build", answer: ans, tiles: r.shuffle(ans.concat([DECOYS[0]])), dir: "rtl", errOf: () => ERR_ORDER },
            hints: ["كل خطوة بتبني على اللي قبلها: افتكر الترتيب من الأول.", `الأولى ${q(ans[0])} والأخيرة ${q(ans[2])}، والخطوة اللي بينهم في النص.`],
            solution: `${PLAN}. من ${q(ans[0])} لحد ${q(ans[2])}: ${ans.join(" ← ")}.`, reason: reasonOrder() };
        }
        if (kind === "fix") {
          const right = r.pick(P.fixes);
          const rr = "عشان ده من الحلول اللي الكتاب بيقترحها للمشكلة دي";
          return { prompt: `أحمد في خطوة التخطيط للحلول لمشكلة ${q(P.name)}. أنهي حل من دول الكتاب بيقترحه؟`, dir: "rtl", say: "اختار حل بيناسب المشكلة دي.",
            ask: { form: "mcq", answer: right, choices: r.shuffle([{ text: right }].concat(P.wrong.map((w) => ({ text: w, err: ERR_FIX })))) },
            hints: ["كل مشكلة ليها حلولها: بص على المشكلة مش على أي حل.", `المشكلة ${q(P.name)}: دوّر على حل ليها هي.`],
            solution: `حلول ${q(P.name)} المقترحة: ${P.fixes.join("، ")}.`,
            reason: { form: "mcq", q: "ليه الحل ده؟", answer: rr, choices: [{ text: rr }, { text: "عشان أي حل بيصلّح أي مشكلة", err: ERR_FIX }, { text: "عشان نجرّب الحلول كلها مرة واحدة", err: ERR_REASON }],
              why: "التخطيط للحلول معناه نختار حلول تناسب المشكلة اللي حددناها." } };
        }
        const j = r.int(0, 3);
        return { prompt: `أحمد رتّب خطواته كده: ${swapped(j).join(" ← ")}. أي خطوتين مكانهم غلط؟`, dir: "rtl", say: "خطوتين جنب بعض اتبدّلوا.",
          ask: pairAsk(r, j),
          hints: ["قارن بالترتيب الصح: تحديد المشكلة، التخطيط، التجربة، المراجعة، طلب المساعدة.", "الغلط في خطوتين جنب بعض."],
          solution: `الترتيب الصح: ${PLAN}. اللي اتبدّلوا: ${pairText(j)}.`, reason: reasonOrder() };
      }

      // diag: بعد خطوة كذا، إيه اللي بعدها؟
      const i = r.int(0, 3);
      const right = STEPS[i + 1];
      const skip = i + 2 <= 4 ? STEPS[i + 2] : DECOYS[0];
      const back = STEPS[i === 0 ? 0 : i - 1];
      const choices = r.shuffle([{ text: right }, { text: skip, err: ERR_SKIP }, { text: back, err: ERR_BACK }, { text: DECOYS[1], err: ERR_SKIP }]);
      const bad1 = WHY[(i + 2) % 4];
      const reason = { form: "mcq", q: `ليه ${q(right)} بعد ${q(STEPS[i])}؟`, answer: WHY[i],
        choices: [{ text: WHY[i] }, { text: bad1, err: ERR_REASON }, { text: "عشان الخطوات ممكن تتعمل بأي ترتيب", err: ERR_ORDER }],
        why: `${q(STEPS[i])} بتجهّز لـ ${q(right)}: ${WHY[i]}.` };
      const start = Math.min(Math.max(i, 1), 3); // أرقام الاختيارات: من start لحد start+2
      return {
        prompt: `جهاز أحمد فيه مشكلة: ${q(P.name)}. هو خلّص خطوة ${q(STEPS[i])}. إيه الخطوة اللي بعدها؟`, dir: "rtl",
        ask: { form: "mcq", answer: right, choices },
        hints: ["الخطوات الخمس ليها ترتيب، وكل واحدة بتبني على اللي قبلها.", `${q(STEPS[i])} هي الخطوة رقم ${i + 1} من 5، واللي بعدها رقم ${i + 2}.`],
        solution: `${PLAN}. بعد ${q(STEPS[i])} تيجي ${q(right)}.`, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّ السؤال", form: "mcq", q: `أحمد خلّص خطوة ${q(STEPS[i])}. رقمها كام من الخمس خطوات؟`, keepOrder: true,
            answer: `رقم ${i + 1}`, choices: [start, start + 1, start + 2].map((n) => ({ text: `رقم ${n}`, err: n === i + 1 ? null : ERR_ASK })),
            hints: ["عدّ الخطوات من الأول: تحديد المشكلة هي رقم 1.", `${q(STEPS[i])} هي رقم ${i + 1}.`], why: `${q(STEPS[i])} هي الخطوة رقم ${i + 1}.` },
          { step: "tool", icon: "🧠", title: "اختار القاعدة", form: "mcq", q: "إيه الترتيب الصح للخطوات الخمس؟", answer: PLAN,
            choices: [{ text: PLAN },
              { text: [STEPS[0], STEPS[2], STEPS[1], STEPS[3], STEPS[4]].join(" ← "), err: ERR_ORDER },
              { text: [STEPS[4], STEPS[0], STEPS[1], STEPS[2], STEPS[3]].join(" ← "), err: ERR_ORDER }],
            hints: ["الأول نعرف المشكلة، وبعدين نخطط، وبعدين نجرّب.", "طلب المساعدة هو آخر خطوة."], why: PLAN },
          { step: "build", icon: "🧱", title: "ركّب الحل", form: "build", q: "رتّب الخطوات الخمس. فيه بطاقة زيادة مش من الخطوات.",
            tiles: r.shuffle(STEPS.concat([DECOYS[0]])), answer: STEPS.slice(), dir: "rtl", errOf: () => ERR_ORDER,
            hints: ["ابدأ بـ «تحديد المشكلة» وخلّي «طلب المساعدة» آخر واحدة.", "بطاقة «استبدال الجهاز» مش من الخطوات."], why: PLAN },
          Object.assign({ step: "reason", icon: "💬", title: "اشرح قرارك" }, reason),
        ],
        paths: {
          concrete: [
            { step: "define", icon: "🔍", title: "نحدد المشكلة", form: "mcq", q: `أول ما تحصل ${q(P.name)} نعمل إيه؟`, answer: "نحدد المشكلة: في الأجهزة ولا البرامج ولا غلطة من المستخدم؟",
              choices: [{ text: "نحدد المشكلة: في الأجهزة ولا البرامج ولا غلطة من المستخدم؟" }, { text: "نشتري جهاز جديد", err: ERR_SKIP }, { text: "نجرّب أي حل على طول", err: ERR_SKIP }],
              hints: ["الخطوة الأولى دايمًا بتعرّفنا المشكلة.", "الأول نفهم المشكلة وبعدين نحلها."], why: "الخطوة 1: تحديد المشكلة." },
            { step: "plan", icon: "🧠", title: "نخطط للحلول", form: "mcq", q: `أنهي واحد من دول حل مقترح لمشكلة ${q(P.name)}؟`, answer: P.fixes[0],
              choices: r.shuffle([{ text: P.fixes[0] }].concat(P.wrong.map((w) => ({ text: w, err: ERR_FIX })))),
              hints: ["كل مشكلة ليها حلولها هي.", `الحل المناسب ليها من حلول ${q(P.name)} في الكتاب.`], why: `من حلول ${q(P.name)}: ${P.fixes.join("، ")}.` },
            { step: "try", icon: "🔧", title: "نجرّب الحلول", form: "mcq", q: "بنجرّب الحلول إزاي؟", answer: "واحد تلو الآخر لحد ما نلاقي اللي يشتغل",
              choices: r.shuffle([{ text: "واحد تلو الآخر لحد ما نلاقي اللي يشتغل" }, { text: "كلها مرة واحدة", err: ERR_ORDER }, { text: "حل واحد وبعدين نقف حتى لو ماشتغلش", err: ERR_ORDER }]),
              hints: ["لو جرّبنا كلها مرة واحدة مش هنعرف أنهي واحد نجح.", "نجرّب واحد، ولو ماشتغلش نجرّب اللي بعده."], why: "نطبّق الحلول واحدًا تلو الآخر حتى نجد ما يعمل." },
            { step: "review", icon: "📋", title: "نراجع", form: "mcq", q: "بعد ما نجرّب الحلول نعمل إيه؟", answer: "نراجع: أي حل نجح؟ وليه؟",
              choices: r.shuffle([{ text: "نراجع: أي حل نجح؟ وليه؟" }, { text: "نطلب مساعدة المعلم على طول", err: ERR_SKIP }, { text: "نبدأ من الأول من غير ما نفكر", err: ERR_BACK }]),
              hints: ["بعد التجربة نسأل نفسنا حاجة.", "نسأل: أي حل نجح؟ وليه؟"], why: "الخطوة 4: المراجعة." },
          ],
          fix: [
            { step: "find", icon: "🔎", title: "فين الغلط؟", form: "mcq", q: `خطة أحمد: ${swapped(((i + 1) % 4)).join(" ← ")}. أي خطوتين مكانهم غلط؟`, answer: pairText((i + 1) % 4),
              choices: (() => { const j = (i + 1) % 4; return r.shuffle([{ text: pairText(j) }, { text: pairText((j + 2) % 4), err: ERR_ORDER }, { text: `${q(STEPS[0])} و${q(STEPS[4])}`, err: ERR_ASK }]); })(),
              hints: ["قارن بالترتيب الصح.", "الغلط في خطوتين جنب بعض."], why: `اللي اتبدّلوا: ${pairText((i + 1) % 4)}.` },
            { step: "rebuild", icon: "🧱", title: "رتّب الخطة الصح", form: "build", q: "رتّب الخطوات الخمس صح.", tiles: r.shuffle(STEPS.slice()), answer: STEPS.slice(), dir: "rtl", errOf: () => ERR_ORDER,
              hints: ["ابدأ بتحديد المشكلة.", "آخر خطوة هي طلب المساعدة."], why: PLAN },
            Object.assign({ step: "reason", icon: "💬", title: "ليه الترتيب مهم؟" }, reasonOrder()),
          ],
        },
      };
    },
  };
})();
