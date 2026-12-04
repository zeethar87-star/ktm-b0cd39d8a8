// البوابة الذهبية — إنجليزي أسلم (كونكت، الوزارة). المصدر: بنك aslam-english، درس «Food in the Hot Desert» ص 12 (ظروف التكرار).
// القاعدة من الكتاب: always 100%، usually 90%، often 70%، sometimes 50%، rarely 20%، never 0%.
// الظرف قبل الفعل الأساسي، وبعد am / is / are. الجمل من قوالب مدقّقة (الفاعل والفعل والمفعول متوافقين)، مش تبديل كلمات عشوائي.
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const ADV = [["always", 100, "دايمًا"], ["usually", 90, "عادةً"], ["often", 70, "كتير"], ["sometimes", 50, "أحيانًا"], ["rarely", 20, "نادرًا"], ["never", 0, "أبدًا"]];
  // الفاعل وشكل الفعل: I/We/They/You من غير s، وHe/She (أسماء) بـ s
  const SUBJ = [["I", 0], ["We", 0], ["They", 0], ["You", 0], ["Ali", 1], ["Mona", 1], ["My sister", 1], ["My brother", 1]];
  const ACT = [["eat", "eats", "vegetables"], ["drink", "drinks", "milk"], ["play", "plays", "football"], ["read", "reads", "stories"],
    ["watch", "watches", "cartoons"], ["visit", "visits", "the zoo"], ["clean", "cleans", "the room"], ["help", "helps", "at home"]];
  const BE = [["I", "am"], ["We", "are"], ["They", "are"], ["Ali", "is"], ["Mona", "is"], ["My brother", "is"]];
  const ADJ = ["happy", "late", "tired", "hungry", "busy"];
  // اختيارات بعيدة في النسبة (30% أو أكتر) عشان مايبقاش فيه إجابتين صح
  function far(r, a, n) { return r.shuffle(ADV.filter((x) => Math.abs(x[1] - a[1]) >= 30)).slice(0, n); }
  // نفس الشرط بس من الأقرب في النسبة: اختيارات قريبة ومعقولة (50% جنب rarely و usually مش جنب never)
  function near(r, a, n) { return r.shuffle(ADV.filter((x) => Math.abs(x[1] - a[1]) >= 30).sort((p, q) => Math.abs(p[1] - a[1]) - Math.abs(q[1] - a[1])).slice(0, 3)).slice(0, n); }
  // أقرب ظروف في المعنى (أي مسافة) لاختيارات «ليه» الغلط: كلها معاني حقيقية من الجدول
  function closest(r, a, n) { return r.shuffle(ADV.filter((x) => x[0] !== a[0]).sort((p, q) => Math.abs(p[1] - a[1]) - Math.abs(q[1] - a[1])).slice(0, 3)).slice(0, n); }
  const posErr = (ans) => (g) => { const w = String(g).split(" "); return ADV.some((a) => w.includes(a[0]) && !ans.includes(a[0])) ? "معنى الظرف" : "مكان الظرف"; };

  window.GOLD["en5-u1-l2"] = {
    bank: "aslam-english", skill: "en5-u1-l2", version: 1, lang: "en", icon: "🐪",
    title: "ظروف التكرار (always … never)", source: { book: "sb", page: 12 },
    idea: ["ظرف التكرار بيقول بنعمل الحاجة قد إيه: always 100% (دايمًا) … never 0% (أبدًا).",
      "مكانه: قبل الفعل الأساسي ← Camels always store water.",
      "ومع am / is / are بييجي بعدهم ← Lizards are sometimes dangerous."],
    // وصفات الشرح (18 نوفمبر): الترتيب بالنسبة لمن يغلط في معنى الظرف، وتصليح الجملة لمن يغلط في مكانه
    recipes: {
      main: { title: "يلا نفكّها خطوة خطوة" },
      sort: { title: "رتّب الأمثلة بالنسبة", idea: ["كل ظرف ليه نسبة: always 100% … never 0%.",
        "رتّب الجمل من الأكتر تكرارًا للأقل.",
        "Ali always eats … Ali sometimes eats … Ali never eats."] },
      fix: { title: "صلّح مكان الظرف", idea: ["الظرف قبل الفعل الأساسي: Ali always eats.",
        "ومع am / is / are بيجي بعدهم: Mona is sometimes tired.",
        "لو لقيته في مكان تاني، انقله."] },
    },
    recipeFor: { "معنى الظرف": "sort", "مكان الظرف": "fix" },
    make(r, role) {
      if (role === "transfer") {
        const [s, be] = r.pick(BE); const a = r.pick(ADV); const adj = r.pick(ADJ);
        const answer = [s, be, a[0], adj];
        const hints = [`مع ${be} الظرف بييجي بعدها مش قبلها.`, `${a[1]}% = ${a[0]}. يبقى: ${s} ${be} … ${adj}.`];
        const solution = `${answer.join(" ")}. (${a[1]}% = ${a[0]} = ${a[2]})`;
        if (r.next() < 0.5) {
          const extra = far(r, a, 1)[0][0];
          return { prompt: `Make a sentence (${a[1]}%):`, dir: "ltr", say: "رتّب الكلام في جملة. فيه بطاقة زيادة.",
            ask: { form: "build", tiles: r.shuffle(answer.concat(extra)), answer, dir: "ltr", errOf: posErr(answer) }, hints, solution };
        }
        const right = `${answer.join(" ")}.`;
        return { prompt: `Choose the correct sentence (${a[1]}%):`, dir: "ltr", say: "اختار الجملة اللي الظرف فيها في مكانه.",
          ask: { form: "mcq", answer: right, choices: [{ text: right, dir: "ltr" }, { text: `${s} ${a[0]} ${be} ${adj}.`, dir: "ltr", err: "مكان الظرف" },
            { text: `${s} ${be} ${adj} ${a[0]}.`, dir: "ltr", err: "مكان الظرف" }] }, hints, solution };
      }
      const [s, third] = r.pick(SUBJ); const act = r.pick(ACT); const a = r.pick(ADV);
      const verb = act[third];
      const answer = [s, a[0], verb, act[2]];
      const sentence = `${answer.join(" ")}.`;
      const hints = [`بص على النسبة ${a[1]}%: بنعملها قد إيه؟`, `${a[1]}% = ${a[0]} (${a[2]}). ومكانها قبل ${verb}.`];
      const solution = `${sentence} (${a[1]}% = ${a[0]} = ${a[2]})`;
      const reason = { form: "mcq", q: `ليه ${a[0]}؟`, answer: `عشان ${a[1]}% معناها ${a[2]}`,
        choices: [{ text: `عشان ${a[1]}% معناها ${a[2]}` }].concat(closest(r, a, 2).map((x) => ({ text: `عشان ${a[1]}% معناها ${x[2]}`, err: "معنى الظرف" }))),
        why: "النسبة هي اللي بتحدد الظرف: always 100%، usually 90%، often 70%، sometimes 50%، rarely 20%، never 0%." };
      if (role === "solo" || role === "review") {
        const extra = far(r, a, 1)[0][0];
        return { prompt: `Make a sentence (${a[1]}%):`, dir: "ltr", say: "رتّب الجملة. فيه بطاقة زيادة مش هتحتاجها.",
          ask: { form: "build", tiles: r.shuffle(answer.concat(extra)), answer, dir: "ltr", errOf: posErr(answer) }, hints, solution, reason };
      }
      const choices = [{ text: a[0] }].concat(near(r, a, 2).map((x) => ({ text: x[0], err: "معنى الظرف" })));
      const out = {
        prompt: `${s} ____ ${verb} ${act[2]}. (${a[1]}%)`, dir: "ltr", ask: { form: "mcq", answer: a[0], choices }, hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّ السؤال", form: "mcq", q: `الظرف الناقص في الجملة دي بيجاوب على سؤال إيه؟ (${a[1]}%)`, answer: "How often? (كل قد إيه؟)", dir: "ltr",
            choices: [{ text: "How often? (كل قد إيه؟)", dir: "ltr" }, { text: "When? (إمتى؟)", dir: "ltr", err: "فهم المطلوب" }, { text: "Where? (فين؟)", dir: "ltr", err: "فهم المطلوب" }],
            hints: ["النسبة المئوية بتقولك بنعمل الحاجة قد إيه.", "ظرف التكرار مش بيقول إمتى ولا فين، بيقول كل قد إيه."], why: "النسبة بتقول بنعمل الحاجة دي كل قد إيه، فده ظرف تكرار (How often?)." },
          { step: "tool", icon: "🧠", title: "اختار القاعدة", form: "mcq", q: `${a[1]}% يعني:`, answer: a[0],
            choices: [{ text: a[0], dir: "ltr" }].concat(near(r, a, 2).map((x) => ({ text: x[0], dir: "ltr", err: "معنى الظرف" }))),
            hints: ["100% يعني كل مرة، و0% يعني ولا مرة.", `${a[1]}% أقرب لـ ${a[1] >= 60 ? "كل مرة" : a[1] >= 40 ? "نص المرات" : "ولا مرة"}.`],
            why: `${a[0]} = ${a[1]}% = ${a[2]}.` },
          { step: "build", icon: "🧱", title: "ركّب الحل", form: "build", q: "رتّب الجملة: الظرف بييجي قبل الفعل الأساسي.", tiles: r.shuffle(answer.slice()), answer, dir: "ltr",
            errOf: () => "مكان الظرف", hints: [`ابدأ بالفاعل: ${s}.`, `بعده ${a[0]}، وبعده الفعل ${verb}.`], why: sentence },
          { step: "reason", icon: "💬", title: "اشرح قرارك", form: "mcq", q: `ليه ${a[0]} جت قبل ${verb}؟`, answer: "الظرف بييجي قبل الفعل الأساسي",
            choices: [{ text: "الظرف بييجي قبل الفعل الأساسي" }, { text: "الظرف بييجي بعد الفعل الأساسي", err: "مكان الظرف" },
              { text: "الظرف بييجي في آخر الجملة دايمًا", err: "مكان الظرف" }],
            why: "Snakes never eat plants: الظرف (never) قبل الفعل الأساسي (eat)." },
        ],
      };
      // طرق الشرح البديلة (بعد الأصلية عشان بذور الأسئلة القديمة ماتتغيّرش)
      // sort: 3 جمل بنفس الفاعل والفعل ظروفها مختلفة، ترتيبها من النسبة الأعلى للأقل
      const trio = [a].concat(r.shuffle(ADV.filter((x) => x[0] !== a[0])).slice(0, 2)).sort((p, q) => q[1] - p[1]);
      const sent = (x) => `${s} ${x[0]} ${verb} ${act[2]}.`;
      const tioSentences = trio.map(sent);
      // fix: جملة الظرف فيها بعد الفعل، أو قبل am/is/are
      const useBe = r.next() < 0.4;
      const [bs, be] = r.pick(BE); const adj = r.pick(ADJ);
      const fixWrong = useBe ? `${bs} ${a[0]} ${be} ${adj}.` : `${s} ${verb} ${a[0]} ${act[2]}.`;
      const fixRight = useBe ? [bs, be, a[0], adj] : answer;
      const fixAdv = useBe ? `${a[0]} لازم تيجي بعد ${be}` : `${a[0]} لازم تيجي قبل ${verb}`;
      const fixWho = useBe ? bs : s;
      out.paths = {
        sort: [
          { step: "order", icon: "📊", title: "رتّب بالنسبة", form: "build", q: "رتّب الجمل من الأكتر تكرارًا (النسبة الأعلى) للأقل.",
            tiles: r.shuffle(tioSentences.slice()), answer: tioSentences, dir: "ltr", errOf: () => "معنى الظرف",
            hints: ["ابدأ بـ always 100% لو موجودة، وخلّي never 0% في الآخر.", trio.map((x) => `${x[0]} ${x[1]}%`).join(" • ")],
            why: trio.map((x) => `${x[0]} ${x[1]}%`).join(" ← ") },
          { step: "pick", icon: "🎯", title: "لاقي نسبتك", form: "mcq", q: `أنهي جملة معناها ${a[1]}%؟`, answer: sent(a), dir: "ltr",
            choices: r.shuffle(trio.map((x) => (x[0] === a[0] ? { text: sent(x), dir: "ltr" } : { text: sent(x), dir: "ltr", err: "معنى الظرف" }))),
            hints: [`${a[1]}% بتقول بنعملها قد إيه.`, trio.map((x) => `${x[0]} ${x[1]}%`).join(" • ")], why: `${a[1]}% = ${a[0]} = ${a[2]}.` },
          { step: "build", icon: "🧱", title: "ركّب الجملة", form: "build", q: `ركّب الجملة اللي معناها ${a[1]}%.`, tiles: r.shuffle(answer.slice()), answer, dir: "ltr",
            errOf: () => "مكان الظرف", hints: [`ابدأ بالفاعل: ${s}.`, `بعده ${a[0]}، وبعده الفعل.`], why: sentence },
        ],
        fix: [
          { step: "spot", icon: "🔎", title: "فين الغلطة؟", form: "mcq", q: `${fixWrong} الجملة دي فيها غلطة في مكان الظرف. اختار التصليح:`, answer: fixAdv,
            choices: r.shuffle([{ text: fixAdv }, { text: `${a[0]} لازم تيجي قبل ${fixWho}`, err: "مكان الظرف" },
              { text: `${a[0]} لازم تيجي في آخر الجملة`, err: "مكان الظرف" }]),
            hints: useBe ? [`مع ${be} الظرف بييجي بعدها.`, `${bs} ${be} ...`] : ["الظرف بييجي قبل الفعل الأساسي.", `قبل ${verb}.`],
            why: useBe ? `الظرف بعد ${be}: ${fixRight.join(" ")}.` : `الظرف قبل الفعل الأساسي: ${fixRight.join(" ")}.` },
          { step: "repair", icon: "🛠️", title: "صلّح الجملة", form: "build", q: "رتّب الجملة بعد التصليح. فيه بطاقة زيادة.",
            tiles: r.shuffle(fixRight.concat(far(r, a, 1)[0][0])), answer: fixRight, dir: "ltr", errOf: posErr(fixRight),
            hints: useBe ? [`ابدأ بـ ${bs}.`, `بعدها ${be}، وبعدها الظرف.`] : [`ابدأ بـ ${s}.`, `الظرف قبل ${verb}.`], why: `${fixRight.join(" ")}.` },
        ],
      };
      return out;
    },
  };
})();
