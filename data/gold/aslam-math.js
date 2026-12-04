// البوابة الذهبية — رياضيات أسلم. المصدر: بنك aslam-math. الكسر العادي ← عشري من كتاب التقييمات ص 5 (المطبوع 4):
// 5/10 و52/100 و254/1,000 و1,125/1,000، والصيغة الكلامية «Five and forty-two thousandths» (اتراجعت بالصورة 17 نوفمبر).
// كل سؤال هنا «تدريب مولّد على مهارة المصدر»، مش منقول حرفيًا من الكتاب. الحساب بالنص عشان مفيش أخطاء فاصلة عائمة.
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen",
    "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  function words(n) { // لحد 999
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : "");
    return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + words(n % 100) : "");
  }
  const PLACE = { 1: ["tenth", "tenths"], 2: ["hundredth", "hundredths"], 3: ["thousandth", "thousandths"] };
  const DEN = { 1: "10", 2: "100", 3: "1,000" };
  const ZEROS = { 1: "صفر واحد", 2: "صفرين", 3: "3 أصفار" };
  const DIGITS = { 1: "رقم واحد", 2: "رقمين", 3: "3 أرقام" };
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  // n/10^k كسر عشري: 7/100 = 0.07، 1125/1000 = 1.125
  function dec(n, k) { const s = String(n).padStart(k + 1, "0"); return `${s.slice(0, -k)}.${s.slice(-k)}`; }
  // بسط مش من مضاعفات 10 (عشان مانخلطش مهارة الاختصار)، وأحيانًا قصير عشان فخ الصفر
  function num(r, k) {
    let n;
    do { n = r.next() < 0.4 && k > 1 ? r.int(1, Math.pow(10, k - 1) - 1) : r.int(1, Math.pow(10, k) - 1); } while (n % 10 === 0);
    return n;
  }
  const uniq = (list) => { const seen = new Set(); return list.filter((c) => !seen.has(c.text) && seen.add(c.text)); };

  window.GOLD["m5-frac-dec"] = {
    bank: "aslam-math", skill: "m5-frac-dec", version: 1, lang: "en", icon: "🔢",
    title: "الكسر العادي ← كسر عشري", source: { book: "ass", page: 5 },
    idea: ["الكسر اللي مقامه 10 أو 100 أو 1,000 بيتكتب كسر عشري.",
      "عدّ أصفار المقام: هي نفسها عدد الأرقام بعد العلامة العشرية.",
      "7/100: المقام فيه صفرين ← رقمين بعد العلامة ← 0.07. زوّدنا صفر عشان الـ 7 تقعد في خانة الأجزاء من المية."],
    make(r, role) {
      const k = r.int(1, 3);
      const n = num(r, k);
      const ans = dec(n, k);
      const hints = [`بص على المقام ${DEN[k]}: فيه ${ZEROS[k]}.`,
        `يبقى ${DIGITS[k]} بعد العلامة. لو البسط أقصر، كمّل بأصفار بعد العلامة على طول.`];
      const solution = `${fmt(n)}/${DEN[k]} = ${words(n)} ${PLACE[k][n === 1 ? 0 : 1]} = ${ans}`;
      const errOf = (g) => { const c = String(g).replace(/[٫,]/g, "."); if (c === `${n}.${DEN[k].replace(",", "")}`) return "فهم المطلوب";
        return [1, 2, 3].some((j) => j !== k && c === dec(n, j)) ? "اختيار القاعدة" : "التنفيذ"; };

      if (role === "transfer") {
        const kind = r.pick(["words", "reverse", "mixed"]);
        if (kind === "words") {
          return { prompt: `Write as a decimal: ${words(n)} ${PLACE[k][n === 1 ? 0 : 1]}`, dir: "ltr", say: "حوّل الكلام لكسر عشري.",
            ask: { form: "num", answer: ans, errOf }, hints: [`آخر كلمة «${PLACE[k][1]}» بتقول المقام ${DEN[k]}.`, hints[1]], solution };
        }
        if (kind === "reverse") {
          return { prompt: `${ans} = ___ / ${DEN[k]}`, dir: "ltr", say: "المرة دي بالعكس: اكتب البسط.",
            ask: { form: "num", answer: String(n), errOf: (g) => (String(g).includes(".") ? "فهم المطلوب" : "التنفيذ") },
            hints: [`المقام ${DEN[k]}، يعني بنعدّ ${PLACE[k][1]}.`, `الأرقام اللي بعد العلامة هي البسط (من غير الأصفار اللي على الشمال).`], solution };
        }
        const w = r.int(1, 9);
        const m = w * Math.pow(10, k) + n;
        const a2 = dec(m, k);
        return { prompt: `Write ${fmt(m)}/${DEN[k]} in decimal form.`, dir: "ltr", say: "البسط أكبر من المقام: فيه واحد صحيح أو أكتر.",
          ask: { form: "num", answer: a2, errOf },
          hints: [`${fmt(m)}/${DEN[k]}: كام ${DEN[k]} كاملة جوه ${fmt(m)}؟ ده الرقم قبل العلامة.`, hints[1]],
          solution: `${fmt(m)}/${DEN[k]} = ${w} and ${words(n)} ${PLACE[k][n === 1 ? 0 : 1]} = ${a2}` };
      }

      const prompt = `Write ${fmt(n)}/${DEN[k]} in decimal form.`;
      const reason = { form: "mcq", q: `ليه ${ans}؟`, answer: `عشان المقام ${DEN[k]} فيه ${ZEROS[k]}، فلازم ${DIGITS[k]} بعد العلامة`,
        choices: [{ text: `عشان المقام ${DEN[k]} فيه ${ZEROS[k]}، فلازم ${DIGITS[k]} بعد العلامة` },
          { text: "عشان بنكتب البسط وبعده العلامة وبعدها المقام", err: "فهم المطلوب" },
          { text: "عشان عدد أرقام البسط هو اللي بيحدد كام رقم بعد العلامة", err: "اختيار القاعدة" }],
        why: `عدد أصفار المقام = عدد الأرقام بعد العلامة.` };
      if (role === "solo" || role === "review") {
        return { prompt, dir: "ltr", say: "اكتب الإجابة بالأرقام.", ask: { form: "num", answer: ans, errOf }, hints, solution, reason };
      }
      const choices = uniq([{ text: ans }].concat([1, 2, 3].filter((j) => j !== k).map((j) => ({ text: dec(n, j), err: "اختيار القاعدة" })),
        [{ text: `${n}.${DEN[k].replace(",", "")}`, err: "فهم المطلوب" }])).slice(0, 4);
      const tiles = ans.split("").concat(["0"]);
      return {
        prompt, dir: "ltr", ask: { form: "mcq", answer: ans, choices: r.shuffle(choices) }, hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "فكّ السؤال", form: "mcq", q: "المقام (الرقم اللي تحت الخط) كام؟", answer: DEN[k], dir: "ltr", keepOrder: true,
            choices: [{ text: "10" }, { text: "100" }, { text: "1,000" }].map((c) => (c.text === DEN[k] ? c : Object.assign(c, { err: "فهم المطلوب" }))),
            hints: ["الكسر ليه رقم فوق (البسط) ورقم تحت (المقام).", `بص تحت الخط: ${DEN[k]}.`], why: `المقام ${DEN[k]}: الحاجة متقسمة ${DEN[k]} جزء.` },
          { step: "tool", icon: "🧠", title: "اختار القاعدة", form: "mcq", q: `المقام ${DEN[k]} يعني كام رقم بعد العلامة العشرية؟`, answer: DIGITS[k], keepOrder: true,
            choices: [1, 2, 3].map((j) => ({ text: DIGITS[j], err: j === k ? null : "اختيار القاعدة" })),
            hints: [`عدّ الأصفار في ${DEN[k]}.`, `${DEN[k]} فيها ${ZEROS[k]}.`], why: `${ZEROS[k]} = ${DIGITS[k]} بعد العلامة.` },
          { step: "build", icon: "🧱", title: "ركّب الحل", form: "build", q: `ركّب الكسر العشري: ${DIGITS[k]} بعد العلامة. فيه بطاقة زيادة.`,
            tiles: r.shuffle(tiles), answer: ans.split(""), joiner: "", dir: "ltr",
            errOf: () => "التنفيذ", hints: [`ابدأ باللي قبل العلامة، وبعدين «.»، وبعدين ${DIGITS[k]}.`, `لو البسط ${String(n).length < k ? "أقصر" : "على قد الخانات"}: ${String(n).length < k ? "صفر بعد العلامة الأول" : "حطه زي ما هو"}.`],
            why: solution },
          Object.assign({ step: "reason", icon: "💬", title: "اشرح قرارك" }, reason),
        ],
      };
    },
  };
})();
