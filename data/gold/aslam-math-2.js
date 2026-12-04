// البوابة الذهبية — رياضيات أسلم (الجزء 2). المصدر: بنك aslam-math (كتاب المدرسة، الوحدة 1، الدروس 2 و3 و4 و5).
// المهارات: قيمة الرقم والضرب/القسمة على 10 و100، التحليل والتركيب، مقارنة الكسور العشرية، تقريب الكسور العشرية.
// كل سؤال هنا «تدريب مولّد على مهارة المصدر»، مش منقول حرفيًا من الكتاب. الحساب بأعداد صحيحة ونصوص عشان مفيش أخطاء فاصلة عائمة.
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const uniq = (list) => { const seen = new Set(); return list.filter((c) => !seen.has(c.text) && seen.add(c.text)); };
  const pow10 = (k) => Math.pow(10, k);
  // رقم عشري (نص) ← عدد صحيح مضروب في 10^k (حتى 4 خانات عشرية)
  const scaled = (s, k) => { const [i, f = ""] = String(s).split("."); return Number(i) * pow10(k) + Number((f + "0".repeat(k)).slice(0, k) || 0); };
  const cmp = (a, b) => { const x = scaled(a, 4); const y = scaled(b, 4); return x < y ? -1 : x > y ? 1 : 0; };
  const fromScaled = (n, k) => { const s = String(n).padStart(k + 1, "0"); return k ? `${s.slice(0, -k)}.${s.slice(-k)}` : s; };
  const trimZ = (s) => (s.includes(".") ? s.replace(/0+$/, "").replace(/\.$/, "") : s);
  // قيمة رقم d في الخانة e: (e=0 آحاد، 1 عشرات، -1 أعشار ...)
  const valStr = (d, e) => (e >= 0 ? String(d) + "0".repeat(e) : "0." + "0".repeat(-e - 1) + d);
  // صورة موحّدة للرقم المكتوب (عشان نقارن إجابة الولد بالأخطاء المتوقعة)
  const canon = (g) => {
    let s = String(g).trim().replace(/[٠-٩]/g, (c) => "٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/[٫]/g, ".").replace(/[,،\s]/g, "");
    if (!/^\d*\.?\d*$/.test(s) || s === "" || s === ".") return s;
    if (s.startsWith(".")) s = "0" + s;
    let [i, f = ""] = s.split(".");
    i = i.replace(/^0+(?=\d)/, ""); f = f.replace(/0+$/, "");
    return f ? `${i}.${f}` : i;
  };
  // تحريك العلامة العشرية k خانة (k موجبة = لليمين = ضرب)
  function shiftStr(s, k) {
    const [i, f = ""] = String(s).split(".");
    const D = i + f; const p = i.length + k;
    let out;
    if (p <= 0) out = "0." + "0".repeat(-p) + D;
    else if (p >= D.length) out = D + "0".repeat(p - D.length);
    else out = D.slice(0, p) + "." + D.slice(p);
    return canon(out);
  }
  // لو إجابة تحدّي/لوحدك طلعت جوه نص السؤال نعيد التوليد (من نفس البذرة، فالنتيجة ثابتة)
  function guard(role, fn) {
    let it;
    for (let i = 0; i < 80; i += 1) {
      it = fn();
      if (role !== "diag" && role !== "solo") return it;
      const a = it.ask.form === "build" ? it.ask.answer.join(it.ask.joiner ?? " ") : it.ask.answer;
      if (!it.prompt.includes(a)) return it;
    }
    return it;
  }

  // ═════════════════════════ 1) قيمة الرقم والضرب والقسمة على 10 و100 ═════════════════════════
  const PV_EN = { 2: "hundreds", 1: "tens", 0: "ones", "-1": "tenths", "-2": "hundredths", "-3": "thousandths" };
  const PV_AR = { 2: "المئات", 1: "العشرات", 0: "الآحاد", "-1": "الأعشار", "-2": "الأجزاء من المية", "-3": "الأجزاء من الألف" };
  // اسم الخانة زي ما هو في كتاب أسلم (إنجليزي) ومعاه العربي: Tenths (الأعشار)
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const PL = (e) => `${cap(PV_EN[e])} (${PV_AR[e]})`;

  function pvCase(r) {
    for (;;) {
      const two = r.next() < 0.4;
      const ds = r.shuffle(ALL);
      const exps = two ? [1, 0, -1, -2] : [0, -1, -2];
      const dd = ds.slice(0, exps.length);
      const str = two ? `${dd[0]}${dd[1]}.${dd[2]}${dd[3]}` : `${dd[0]}.${dd[1]}${dd[2]}`;
      const idx = r.int(0, exps.length - 1);
      const mul = r.next() < 0.5;
      const m = r.int(1, 2);
      const sg = mul ? 1 : -1;
      const s = sg * m;
      const e = exps[idx]; const d = dd[idx];
      const e2 = e + s; const eDir = e - s; const eMag = e + sg * (3 - m);
      if ([e, e2, eDir, eMag].every((x) => x >= -3 && x <= 2)) {
        return { str, exps, dd, d, e, e2, eDir, eMag, mul, m, s, sg, M: m === 1 ? "10" : "100", op: mul ? "×" : "÷",
          cnt: m === 1 ? "خانة" : "خانتين", dirW: mul ? "لليسار" : "لليمين", oppW: mul ? "لليمين" : "لليسار" };
      }
    }
  }

  window.GOLD["m5-place-value"] = {
    bank: "aslam-math", skill: "m5-place-value", version: 1, lang: "en", icon: "🔀",
    title: "قيمة الرقم والضرب على 10 و100", source: { book: "sb", page: 15 },
    idea: ["كل خانة أكبر من اللي على يمينها 10 مرات، وقيمة الرقم بتتحدد بخانته.",
      "× 10 بتحرّك كل رقم خانة لليسار، و× 100 خانتين. ÷ 10 و÷ 100 بيحرّكوه لليمين.",
      "الرقم نفسه مابيتغيّرش، لكن قيمته بتتغيّر لأنه بيتنقل لخانة تانية.",
      "3.29 × 100 = 329: الـ 9 كانت 0.09 (أجزاء من المية) وبقت 9 (آحاد)."],
    make(r, role) {
      return guard(role, () => {
        const c = pvCase(r);
        const { str, d, e, e2, eDir, eMag, mul, m, s, M, op, cnt, dirW, oppW } = c;
        const res = shiftStr(str, s);
        const sentence = `The number ${str} is ${mul ? "multiplied" : "divided"} by ${M}. What is the new value of the digit ${d}?`;
        const solution = `${str} ${op} ${M} = ${res}. الـ ${d} كانت ${PV_EN[e]} (${valStr(d, e)}) وبقت ${PV_EN[e2]} (${valStr(d, e2)}).`;
        const reason = { form: "mcq", q: `ليه الـ ${d} بقت في خانة ${PL(e2)}؟`,
          answer: `عشان ${op} ${M} بتحرّك الرقم ${cnt} ${dirW}، وقيمته بتتحدد بخانته الجديدة`,
          choices: [{ text: `عشان ${op} ${M} بتحرّك الرقم ${cnt} ${dirW}، وقيمته بتتحدد بخانته الجديدة` },
            { text: `عشان ${op} ${M} بتحرّك الرقم ${cnt} ${oppW}`, err: "اختيار القاعدة" },
            { text: `عشان الرقم ${d} قيمته ثابتة مهما حرّكنا الأرقام`, err: "فهم المطلوب" }],
          why: `${op} ${M} بتحرّك كل رقم ${cnt} ${dirW}، فالـ ${d} بتقعد في خانة ${PV_AR[e2]}.` };
        const errMove = (g) => { const x = canon(g);
          if (x === canon(shiftStr(str, -s))) return "اختيار القاعدة";
          if (x === canon(shiftStr(str, c.sg * (3 - m)))) return "التنفيذ";
          return x === canon(str) ? "فهم المطلوب" : "التنفيذ"; };
        const errVal = (g) => { const x = canon(g);
          if (x === canon(valStr(d, eDir))) return "اختيار القاعدة";
          if (x === canon(valStr(d, eMag))) return "التنفيذ";
          return x === canon(valStr(d, e)) || x === String(d) ? "فهم المطلوب" : "التنفيذ"; };

        if (role === "transfer") {
          const kind = r.pick(["value", "reverse", "factor", "addend"]);
          if (kind === "value") {
            return { prompt: sentence, dir: "ltr", say: "اكتب القيمة الجديدة للرقم بالأرقام.",
              ask: { form: "num", answer: valStr(d, e2), errOf: errVal },
              hints: [`الرقم ${d} واقف في ${PV_EN[e]} دلوقتي، وهيتحرّك ${cnt} ${dirW}.`, `بعد الحركة هيقف في خانة ${PV_AR[e2]}. قيمته = الرقم × قيمة الخانة.`], solution };
          }
          if (kind === "reverse") {
            const out = shiftStr(str, s);
            return { prompt: `____ ${op} ${M} = ${out}`, dir: "ltr", say: "المرة دي بالعكس: إيه الرقم الأصلي؟",
              ask: { form: "num", answer: canon(str), errOf: (g) => (canon(g) === canon(shiftStr(out, s)) ? "اختيار القاعدة" : "التنفيذ") },
              hints: [`النتيجة ${out} طلعت بعد ${op} ${M}، فلازم نرجّع الحركة بالعكس.`, `${op} ${M} حرّكت الأرقام ${cnt} ${dirW}، فارجّعها ${cnt} ${oppW}.`], solution };
          }
          if (kind === "factor") {
            const out = shiftStr(str, s);
            return { prompt: `${str} ${op} ____ = ${out}`, dir: "ltr", say: "اكتب 10 ولا 100؟ إنت اللي تحدّد.",
              ask: { form: "num", answer: M, errOf: () => "التنفيذ" },
              hints: [`قارن مكان العلامة العشرية في ${str} وفي ${out}: اتحرّكت كام خانة؟`, "خانة واحدة معناها 10، وخانتين معناها 100."], solution };
          }
          // addend: الرقم = ... + ____ + ...
          const ds = r.shuffle(ALL).slice(0, 4);
          const ex = [0, -1, -2, -3];
          const num = `${ds[0]}.${ds[1]}${ds[2]}${ds[3]}`;
          const hide = r.int(1, 3);
          const parts = ex.map((x, i) => (i === hide ? "____" : valStr(ds[i], x)));
          return { prompt: `${num} = ${parts.join(" + ")}`, dir: "ltr", say: "اكتب الجزء الناقص.",
            ask: { form: "num", answer: valStr(ds[hide], ex[hide]),
              errOf: (g) => { const x = canon(g); if (x === String(ds[hide])) return "فهم المطلوب";
                return ex.some((y, i) => i !== hide && x === canon(valStr(ds[hide], y))) ? "اختيار القاعدة" : "التنفيذ"; } },
            hints: [`الرقم ${ds[hide]} في ${num} واقف في خانة ${PV_AR[ex[hide]]}.`, `قيمة الرقم = الرقم × قيمة خانته. ${PV_AR[ex[hide]]} = ${valStr(1, ex[hide])}.`],
            solution: `${num}: الرقم ${ds[hide]} في ${PV_EN[ex[hide]]} فقيمته ${valStr(ds[hide], ex[hide])}.` };
        }

        if (role === "solo" || role === "review") {
          return { prompt: `${str} ${op} ${M} = ____`, dir: "ltr", say: "اكتب الناتج بالأرقام.",
            ask: { form: "num", answer: res, errOf: errMove },
            hints: [`${op} ${M}: بتكبّر الرقم ولا بتصغّره؟ ده بيحدّد ناحية حركة الأرقام.`, `حرّك كل رقم ${cnt} ${dirW}، وكمّل بأصفار لو فيه خانة فاضية.`], solution, reason };
        }

        // diag: اختيار بأخطاء مفهومية مقصودة
        const txt = (x) => `${d} ${PV_EN[x]} (${valStr(d, x)})`;
        const choices = [{ text: txt(e2) }, { text: txt(eDir), err: "اختيار القاعدة" }, { text: txt(eMag), err: "التنفيذ" }, { text: txt(e), err: "فهم المطلوب" }];
        const combos = [[1, "لليسار"], [1, "لليمين"], [2, "لليسار"], [2, "لليمين"]];
        const cTxt = (cn, dw) => `بتحرّك كل رقم ${cn === 1 ? "خانة" : "خانتين"} ${dw}`;
        // خانات الرقم نفسه بترتيب الكتاب (من الأكبر للأصغر): اختيارات إخوات من نفس الرقم
        const placeCh = c.exps.map((x) => ({ text: PL(x), dir: "ltr", err: x === e ? null : "فهم المطلوب" }));
        const extra = (e2 !== eDir ? PV_EN[eDir] : PV_EN[eMag]);
        return {
          prompt: sentence, dir: "ltr", ask: { form: "mcq", answer: txt(e2), choices: r.shuffle(choices) },
          hints: [`بص على الرقم ${d}: هو في خانة إيه دلوقتي؟ وبعدين شوف ${op} ${M} بتحرّكه لأنهي ناحية.`,
            `${op} ${M} = كل رقم يتحرّك ${cnt} ${dirW}. اعمل الحركة وشوف الـ ${d} وقف في خانة إيه.`],
          solution, reason,
          steps: [
            { step: "decompose", icon: "🔍", title: "فكّ السؤال", form: "mcq", q: `الرقم ${d} في ${str}: هو في خانة إيه دلوقتي (قبل الحركة)؟`, answer: PL(e), keepOrder: true,
              choices: placeCh, hints: ["عدّ الخانات من العلامة العشرية: أول خانة بعدها Tenths (الأعشار)، والتانية Hundredths (الأجزاء من المية).", "قبل العلامة: Ones (الآحاد)، وقبلها Tens (العشرات)."],
              why: `الرقم ${d} في خانة ${PL(e)}، يعني قيمته دلوقتي ${valStr(d, e)}.` },
            { step: "tool", icon: "🧠", title: "اختار القاعدة", form: "mcq", q: `${op} ${M} بتعمل إيه في الأرقام؟`, answer: cTxt(m, mul ? "لليسار" : "لليمين"),
              choices: combos.map(([cn, dw]) => ({ text: cTxt(cn, dw), err: dw === (mul ? "لليسار" : "لليمين") ? (cn === m ? null : "التنفيذ") : "اختيار القاعدة" })),
              hints: ["× بتكبّر الرقم فالأرقام بتروح ناحية اليسار، و÷ بتصغّره فبتروح ناحية اليمين.", "10 معناها خانة واحدة، و100 معناها خانتين (عدّ الأصفار)."],
              why: `${op} ${M} ← كل رقم بيتحرّك ${cnt} ${dirW}.` },
            { step: "build", icon: "🧱", title: "ركّب الحل", form: "build", q: "ركّب القيمة الجديدة للرقم: الرقم وبعده خانته الجديدة. فيه بطاقة زيادة.",
              tiles: r.shuffle([String(d), PV_EN[e2], extra]), answer: [String(d), PV_EN[e2]], joiner: " ", dir: "ltr", errOf: () => "التنفيذ",
              hints: [`الرقم نفسه (${d}) مابيتغيّرش. الخانة هي اللي بتتغيّر.`, `بعد حركة ${cnt} ${dirW} من ${PV_EN[e]}: الخانة الجديدة هي خانة ${PV_AR[e2]}.`], why: solution },
            Object.assign({ step: "reason", icon: "💬", title: "اشرح قرارك" }, reason),
          ],
        };
      });
    },
  };

  // ═════════════════════════ 2) التحليل والصورة القياسية ═════════════════════════
  function dcNum(r, o) {
    const ds = r.shuffle(ALL);
    let k = 0;
    const t = o.tens ? ds[k++] : 0;
    const one = o.zeroOnes ? 0 : ds[k++];
    let a = ds[k++]; let b = ds[k++]; const c = ds[k++];
    if (o.zeroAt === "a") a = 0;
    if (o.zeroAt === "b") b = 0;
    const list = [];
    if (o.tens) list.push({ d: t, e: 1 });
    list.push({ d: one, e: 0 }, { d: a, e: -1 }, { d: b, e: -2 }, { d: c, e: -3 });
    const parts = list.filter((x) => x.d > 0).map((x) => valStr(x.d, x.e));
    const std = `${o.tens ? t : ""}${one}.${a}${b}${c}`;
    return { t, one, a, b, c, list, parts, std };
  }
  const NAME_AR = { "-1": "الأعشار", "-2": "الأجزاء من المية", "-3": "الأجزاء من الألف" };
  const NAME_EN = { "-1": "Tenths", "-2": "Hundredths", "-3": "Thousandths" };

  window.GOLD["m5-decompose"] = {
    bank: "aslam-math", skill: "m5-decompose", version: 1, lang: "en", icon: "🧩",
    title: "التحليل والصورة القياسية", source: { book: "sb", page: 19 },
    idea: ["التحليل (decompose): نفصل الرقم حسب قيمة كل رقم فيه.",
      "6.923 = 6 + 0.9 + 0.02 + 0.003: الـ 9 أعشار، والـ 2 أجزاء من المية، والـ 3 أجزاء من الألف.",
      "التركيب (compose) بالعكس: نجمع الحدود ونرجّع الصورة القياسية.",
      "أي خانة ناقصة نكتب فيها صفر: 5 + 0.04 = 5.04."],
    make(r, role) {
      return guard(role, () => {
        if (role === "transfer") {
          const kind = r.pick(["mult", "missing", "chart", "whole"]);
          if (kind === "mult") {
            const n = dcNum(r, { tens: true });
            const ans = `${n.t}${n.one}.${n.a}${n.b}`;
            return { prompt: `(${n.t} × 10) + (${n.one} × 1) + (${n.a} × 1/10) + (${n.b} × 1/100) = ____`, dir: "ltr", say: "الحدود مكتوبة بالضرب. اكتب الصورة القياسية.",
              ask: { form: "num", answer: ans, errOf: () => "التنفيذ" },
              hints: ["كل حد: رقم × قيمة خانته. 10 عشرات، 1 آحاد، 1/10 أعشار، 1/100 أجزاء من المية.", "اكتب كل رقم في خانته بالترتيب، وبعدين حط العلامة العشرية بعد الآحاد."],
              solution: `${n.t} عشرات + ${n.one} آحاد + ${n.a} أعشار + ${n.b} أجزاء من المية = ${ans}` };
          }
          if (kind === "missing") {
            const n = dcNum(r, { tens: false });
            const idx = r.int(0, 3);
            const shown = n.parts.map((p, i) => (i === idx ? "____" : p));
            const hid = n.list[idx];
            return { prompt: `${n.std} = ${shown.join(" + ")}`, dir: "ltr", say: "اكتب الحد الناقص.",
              ask: { form: "num", answer: n.parts[idx],
                errOf: (g) => { const x = canon(g); if (x === String(hid.d)) return "فهم المطلوب";
                  return n.list.some((y) => y !== hid && x === canon(valStr(hid.d, y.e))) ? "اختيار القاعدة" : "التنفيذ"; } },
              hints: [`دوّر على الرقم ${hid.d} في ${n.std}: هو في خانة إيه؟`, `قيمته = الرقم × قيمة خانته. اكتبها كلها بعد العلامة لو هو بعدها.`],
              solution: `${n.std}: الرقم ${hid.d} في خانة ${hid.e === 0 ? "الآحاد" : NAME_AR[hid.e]} فقيمته ${n.parts[idx]}.` };
          }
          if (kind === "chart") {
            const n = dcNum(r, { tens: true, zeroAt: r.next() < 0.35 ? r.pick(["a", "b"]) : null });
            const dropped = canon(`${n.t}${n.one}.${`${n.a}${n.b}${n.c}`.replace(/0/g, "")}`);
            return { prompt: `Tens ${n.t}, Ones ${n.one}, Tenths ${n.a}, Hundredths ${n.b}, Thousandths ${n.c} → in standard form: ____`, dir: "ltr",
              say: "رتّب الأرقام في الصورة القياسية. لو فيه 0 اكتبه.",
              ask: { form: "num", answer: n.std, errOf: (g) => (canon(g) === dropped && dropped !== canon(n.std) ? "التنفيذ" : "التنفيذ") },
              hints: ["العشرات والآحاد قبل العلامة، والأعشار وبعدها بعد العلامة بالترتيب.", "اكتب رقم كل خانة بالترتيب من غير ما تنسى الصفر لو موجود."],
              solution: `${n.t} عشرات ${n.one} آحاد ${n.a} أعشار ${n.b} أجزاء من المية ${n.c} أجزاء من الألف = ${n.std}` };
          }
          const W = r.int(10, 99);
          const ds = r.shuffle(ALL);
          const x1 = r.next() < 0.3 ? 0 : ds[0];
          const frac = `${x1}${ds[1]}${ds[2]}`;
          return { prompt: `${W} + 0.${frac} = ____`, dir: "ltr", say: "عدد صحيح + كسر عشري. اكتب الناتج.",
            ask: { form: "num", answer: `${W}.${frac}`, errOf: (g) => (canon(g) === canon(`${W}.${frac.replace(/0/g, "")}`) ? "التنفيذ" : "التنفيذ") },
            hints: [`الـ ${W} هو الجزء الصحيح، والكسر العشري هو اللي بعد العلامة.`, "الأرقام اللي بعد العلامة تتكتب زي ما هي في 0.xyz بالظبط، بما فيها الصفر."],
            solution: `${W} + 0.${frac} = ${W}.${frac}` };
        }

        if (role === "solo" || role === "review") {
          const n = dcNum(r, { tens: r.next() < 0.3, zeroAt: r.next() < 0.35 ? r.pick(["a", "b"]) : null });
          const gaps = `${n.a}${n.b}${n.c}`.replace(/0/g, "");
          const dropped = canon(`${n.t || ""}${n.one}.${gaps}`.replace(/^\./, "0."));
          const swapped = canon(`${n.t || ""}${n.one}.${n.c}${n.b}${n.a}`);
          const ans = n.std;
          const reason = { form: "mcq", q: `ليه الإجابة ${ans}؟`,
            answer: "عشان كل حد بيتحط في خانته بعد العلامة، وأي خانة ناقصة بنكتب فيها صفر",
            choices: [{ text: "عشان كل حد بيتحط في خانته بعد العلامة، وأي خانة ناقصة بنكتب فيها صفر" },
              { text: "عشان بنكتب أرقام الحدود ورا بعض من غير ما نبص على الخانات", err: "فهم المطلوب" },
              { text: "عشان الحد الأصغر دايمًا بيتكتب الأول بعد العلامة", err: "اختيار القاعدة" }],
            why: "كل حد بيقولك رقم وخانته. حطّ كل رقم في خانته، والخانة اللي مالهاش حد تاخد صفر." };
          return { prompt: `${n.parts.join(" + ")} = ____`, dir: "ltr", say: "اجمع الحدود واكتب الصورة القياسية.",
            ask: { form: "num", answer: ans, errOf: (g) => { const x = canon(g); return x === swapped && swapped !== canon(ans) ? "اختيار القاعدة" : x === dropped ? "التنفيذ" : "التنفيذ"; } },
            hints: ["كل حد بيقولك رقم وخانته: الأول آحاد، وبعده أعشار، وبعده أجزاء من المية، وبعده من الألف.", "حطّ الرقم في خانته. لو خانة ناقصة اكتب فيها صفر عشان باقي الأرقام تفضل في أماكنها."],
            solution: `${n.parts.join(" + ")} = ${ans}`, reason };
        }

        // diag
        const n = dcNum(r, { tens: false, zeroOnes: r.next() < 0.3 });
        const nz = n.list.filter((x) => x.d > 0);
        const correct = n.parts.join(" + ");
        const shiftL = nz.map((x) => valStr(x.d, x.e + 1)).join(" + ");
        const rev = n.list.map((x) => (x.e === -1 ? { d: n.c, e: -1 } : x.e === -3 ? { d: n.a, e: -3 } : x)).filter((x) => x.d > 0).map((x) => valStr(x.d, x.e)).join(" + ");
        const allT = nz.map((x) => (x.e < 0 ? valStr(x.d, -1) : valStr(x.d, x.e))).join(" + ");
        const choices = uniq([{ text: correct }, { text: shiftL, err: "التنفيذ" }, { text: rev, err: "التنفيذ" }, { text: allT, err: "اختيار القاعدة" }]);
        const pos = r.pick([{ d: n.a, e: -1 }, { d: n.b, e: -2 }, { d: n.c, e: -3 }]);
        const solution = `${n.std} = ${correct}`;
        const tilesExtra = [valStr(n.a, 0), valStr(n.b, -1), valStr(n.c, -2), valStr(n.a, -2)].find((x) => !n.parts.includes(x));
        const reason = { form: "mcq", q: `ليه الـ ${pos.d} في ${n.std} بتتكتب ${valStr(pos.d, pos.e)} مش ${pos.d}؟`,
          answer: `عشان قيمة الرقم بتتحدد بخانته، وهو واقف في خانة ${PL(pos.e)}`,
          choices: [{ text: `عشان قيمة الرقم بتتحدد بخانته، وهو واقف في خانة ${PL(pos.e)}` },
            { text: "عشان أي رقم بعد العلامة بنكتب قبله 0. من غير ما نبص على خانته", err: "اختيار القاعدة" },
            { text: "عشان الرقم بيتكتب زي ما هو في أي مكان", err: "فهم المطلوب" }],
          why: `${valStr(pos.d, pos.e)} = ${pos.d} × ${valStr(1, pos.e)}: الخانة هي اللي بتحدّد القيمة.` };
        return {
          prompt: `Decompose ${n.std}.`, dir: "ltr", ask: { form: "mcq", answer: correct, choices: r.shuffle(choices) },
          hints: ["بص على كل رقم وخانته: آحاد، أعشار، أجزاء من المية، أجزاء من الألف.", "اكتب كل رقم بقيمة خانته (مش بس الرقم)، وبعدين اجمعهم بـ +."],
          solution, reason,
          steps: [
            { step: "decompose", icon: "🔍", title: "فكّ السؤال", form: "mcq", q: `الرقم ${pos.d} في ${n.std} واقف في خانة إيه؟`, answer: PL(pos.e), keepOrder: true,
              choices: [-1, -2, -3].map((x) => ({ text: PL(x), dir: "ltr", err: x === pos.e ? null : "فهم المطلوب" })),
              hints: ["عدّ من العلامة العشرية لليمين: أول رقم Tenths (الأعشار).", "التاني Hundredths (الأجزاء من المية)، والتالت Thousandths (الأجزاء من الألف)."], why: `الرقم ${pos.d} في خانة ${PL(pos.e)}.` },
            { step: "tool", icon: "🧠", title: "اختار القاعدة", form: "mcq", q: `قيمة الـ ${pos.d} في خانة ${PL(pos.e)} كام؟`, answer: valStr(pos.d, pos.e), dir: "ltr",
              choices: uniq([{ text: valStr(pos.d, pos.e) }, { text: String(pos.d), err: "فهم المطلوب" }].concat([-1, -2, -3].filter((x) => x !== pos.e).map((x) => ({ text: valStr(pos.d, x), err: "اختيار القاعدة" })))),
              hints: [`الأعشار = ${valStr(1, -1)}، والأجزاء من المية = ${valStr(1, -2)}، والأجزاء من الألف = ${valStr(1, -3)}.`, `قيمة الرقم = الرقم × قيمة خانته.`],
              why: `${pos.d} × ${valStr(1, pos.e)} = ${valStr(pos.d, pos.e)}.` },
            { step: "build", icon: "🧱", title: "ركّب الحل", form: "build", q: "ركّب الصورة المحلّلة: كل رقم بقيمة خانته، من الأكبر للأصغر. فيه بطاقة زيادة.",
              tiles: r.shuffle(n.parts.concat([tilesExtra])), answer: n.parts, joiner: " + ", dir: "ltr", errOf: () => "التنفيذ",
              hints: ["ابدأ بالجزء الصحيح (لو مش صفر) وبعدين الأعشار فالأجزاء من المية فالأجزاء من الألف.", "كل بطاقة هي قيمة رقم في خانته. البطاقة الزيادة قيمتها مش مطابقة لخانة أي رقم."], why: solution },
            Object.assign({ step: "reason", icon: "💬", title: "اشرح قرارك" }, reason),
          ],
        };
      });
    },
  };

  // ═════════════════════════ 3) مقارنة الكسور العشرية ═════════════════════════
  const PLN = ["الأعشار", "الأجزاء من المية", "الأجزاء من الألف"];
  const d19 = (r) => r.int(1, 9);
  // 4 أرقام لها نفس الجزء الصحيح، وأعشارها مختلفة، وفيها فخ «الأطول أكبر» أو «الأقصر أصغر»
  function mkSet(r, kind) {
    const w = r.int(0, 9);
    const tens = r.shuffle(ALL).slice(0, 4).sort((x, y) => x - y);
    const ti = kind === "max" ? 3 : 0;
    const trapI = r.pick([0, 1, 2, 3].filter((i) => i !== ti));
    const nums = tens.map((t, i) => {
      let len;
      if (i === trapI) len = kind === "max" ? 3 : 1;
      else len = kind === "max" ? r.int(1, 2) : r.int(2, 3);
      let s = `${w}.${t}`;
      for (let j = 1; j < len; j += 1) s += d19(r);
      return s;
    });
    return { w, tens, nums, ti, trapI };
  }
  const lenOf = (s) => (s.split(".")[1] || "").length;
  // أرقام للترتيب: (نفس الجزء الصحيح أو مختلف)، وترتيب الطول مختلف عن ترتيب القيمة
  function mkOrder(r, n, same) {
    let nums = []; let sorted = [];
    for (let t = 0; t < 80; t += 1) {
      const w0 = r.int(0, 8);
      const tens = r.shuffle(ALL).slice(0, n);
      nums = tens.map((d) => { let s = `${same ? w0 : w0 + r.int(0, 1)}.${d}`; const len = r.int(1, 3); for (let j = 1; j < len; j += 1) s += d19(r); return s; });
      sorted = nums.slice().sort((x, y) => cmp(x, y));
      const byLen = nums.slice().sort((x, y) => lenOf(x) - lenOf(y));
      if (JSON.stringify(byLen) !== JSON.stringify(sorted)) break;
    }
    return { nums, sorted };
  }
  function cmpWhy(a, b) {
    const [ia, fa = ""] = a.split("."); const [ib, fb = ""] = b.split(".");
    if (Number(ia) !== Number(ib)) return `الجزء الصحيح مختلف (${ia} و ${ib})، ومنه نعرف الأكبر.`;
    const n = Math.max(fa.length, fb.length);
    const pa = fa.padEnd(n, "0"); const pb = fb.padEnd(n, "0");
    for (let i = 0; i < n; i += 1) if (pa[i] !== pb[i]) return `الجزء الصحيح واحد (${ia}). بعد ما نساوي الخانات بأصفار (${ia}.${pa} و ${ib}.${pb}) أول اختلاف في ${PLN[i]}: ${pa[i]} و ${pb[i]}.`;
    return `بعد ما نساوي الخانات بأصفار (${ia}.${pa} و ${ib}.${pb}) هم متساويين.`;
  }
  const SIGN = { "-1": "<", 1: ">", 0: "=" };
  function mkPair(r) {
    const kind = r.pick(["len", "len", "tie", "tie", "zeros"]);
    const w = r.int(0, 9);
    let A; let B;
    if (kind === "len") {
      const ds = r.shuffle(ALL);
      const big = Math.max(ds[0], ds[1]); const small = Math.min(ds[0], ds[1]);
      A = `${w}.${big}${r.next() < 0.4 ? d19(r) : ""}`;
      B = `${w}.${small}${d19(r)}${d19(r)}`;
    } else if (kind === "tie") {
      const ds = r.shuffle(ALL);
      A = `${w}.${ds[0]}${ds[1]}`;
      B = `${w}.${ds[0]}${ds[2]}${d19(r)}`;
    } else {
      const ds = r.shuffle(ALL);
      A = `${w}.${ds[0]}${r.next() < 0.5 ? ds[1] : ""}`;
      B = A + (r.next() < 0.5 ? "0" : "00");
    }
    const [L, R] = r.next() < 0.5 ? [A, B] : [B, A];
    return { L, R, sign: SIGN[cmp(L, R)] };
  }
  const MIX = [[10, 1, 9], [100, 1, 99], [4, 1, 3], [2, 1, 1]];
  const LCTX = [
    { f: (n, v) => `${n} jumped ${v} m`, q: "Who jumped the longest distance?", kind: "max" },
    { f: (n, v) => `${n}'s ribbon is ${v} m long`, q: "Whose ribbon is the shortest?", kind: "min" },
    { f: (n, v) => `${n}'s bag weighs ${v} kg`, q: "Whose bag is the heaviest?", kind: "max" },
    { f: (n, v) => `${n}'s bottle holds ${v} L of water`, q: "Whose bottle holds the least water?", kind: "min" },
  ];
  const NAMES = ["Ahmed", "Khadiga", "Asmaa", "Ali", "Omar", "Mona", "Salma", "Youssef"];

  window.GOLD["m5-u1-l4"] = {
    bank: "aslam-math", skill: "m5-u1-l4", version: 1, lang: "en", icon: "⚖️",
    title: "مقارنة الكسور العشرية", source: { book: "sb", page: 23 },
    idea: ["قارن من الشمال لليمين: الجزء الصحيح الأول، ولو اتساوى قارن الأعشار، وبعدين الأجزاء من المية.",
      "عدد الأرقام مش هو اللي بيحدّد الأكبر: 0.8 أكبر من 0.75 لأن 8 أعشار أكبر من 7 أعشار.",
      "الأصفار في آخر الكسر العشري مابتغيّرش قيمته: 1.9 = 1.90 = 1.900.",
      "45.057 و 45.100: الصحيح واحد (45). الأعشار: 0 أقل من 1، يبقى 45.057 < 45.100."],
    make(r, role) {
      return guard(role, () => {
        const orderAsk = (nums, sorted) => ({ form: "build", tiles: r.shuffle(nums), answer: sorted, joiner: " < ", dir: "ltr",
          errOf: (g) => { const byLen = nums.slice().sort((x, y) => lenOf(x) - lenOf(y)); return JSON.stringify(g) === JSON.stringify(byLen) ? "اختيار القاعدة" : "التنفيذ"; } });

        if (role === "transfer") {
          const kind = r.pick(["cmp", "order2", "reverse", "mixed", "word"]);
          if (kind === "cmp") {
            const p = mkPair(r);
            return { prompt: `Compare: ${p.L} ___ ${p.R}`, dir: "ltr", say: "اختار العلامة الصح.",
              ask: { form: "build", tiles: r.shuffle([">", "<", "="]), answer: [p.sign], joiner: " ", dir: "ltr", errOf: (g) => (g[0] === "=" ? "فهم المطلوب" : "اختيار القاعدة") },
              hints: ["ابدأ بالجزء الصحيح، ولو اتساوى قارن الأعشار.", "ساوي عدد الخانات بأصفار في الآخر (مثلًا 0.8 = 0.80) وبعدين قارن خانة خانة."],
              solution: `${cmpWhy(p.L, p.R)} يبقى ${p.L} ${p.sign} ${p.R}.` };
          }
          if (kind === "order2") {
            const o = mkOrder(r, 3, false);
            return { prompt: "Order the numbers from least to greatest.", dir: "ltr", say: "رتّب من الأصغر للأكبر. الجزء الصحيح ممكن يختلف.",
              ask: orderAsk(o.nums, o.sorted),
              hints: ["قارن الجزء الصحيح الأول، ولو اتساوى قارن الأعشار.", "الأصغر ييجي الأول. ماتحكمش بطول الرقم."],
              solution: `${o.sorted.join(" < ")}` };
          }
          if (kind === "reverse") {
            const dirW = r.pick(["smaller", "greater"]);
            const w = r.int(2, 8);
            const X = `${w}.${d19(r)}${d19(r)}${d19(r)}`;
            let target = ""; let wrongs = [];
            for (let t = 0; t < 200; t += 1) {
              const pool = [];
              for (let i = 0; i < 14; i += 1) {
                const ww = w + r.pick([-1, 0, 0, 0, 1]);
                const len = r.int(1, 3);
                let s = `${ww}.${r.int(0, 9)}`;
                for (let j = 1; j < len; j += 1) s += r.int(0, 9);
                if (!/0$/.test(s)) pool.push(s);
              }
              pool.push(X.slice(0, -1));
              const good = uniq(pool.filter((s) => cmp(s, X) === (dirW === "smaller" ? -1 : 1)).map((text) => ({ text })));
              const bad = uniq(pool.filter((s) => cmp(s, X) === (dirW === "smaller" ? 1 : -1)).map((text) => ({ text })));
              if (good.length >= 1 && bad.length >= 3) { target = r.pick(good).text; wrongs = r.shuffle(bad).slice(0, 3).map((c) => c.text); break; }
            }
            if (!target) { target = dirW === "smaller" ? `${w - 1}.9` : `${w + 1}.1`; wrongs = dirW === "smaller" ? [`${w + 1}.1`, `${w}.9999`.slice(0, -2), `${w + 1}.25`] : [`${w - 1}.9`, `${w - 1}.5`, `${w - 1}.75`]; }
            return { prompt: `Which number is ${dirW} than ${X}?`, dir: "ltr", say: "المرة دي بنسأل بالعكس: هات رقم أصغر أو أكبر من رقم معطى.",
              ask: { form: "mcq", answer: target, choices: r.shuffle([{ text: target }].concat(wrongs.map((t) => ({ text: t, err: "اختيار القاعدة" })))) },
              hints: [`قارن كل اختيار مع ${X}: الجزء الصحيح الأول، وبعدين الأعشار.`, "ساوي عدد الخانات بأصفار (مثلًا 5.6 = 5.600) وقارن خانة خانة."],
              solution: `${cmpWhy(target, X)} يبقى ${target} ${dirW === "smaller" ? "<" : ">"} ${X}.` };
          }
          if (kind === "mixed") {
            const [den, lo, hi] = r.pick(MIX);
            let n;
            if (den === 4) n = r.pick([1, 3]);
            else if (den === 2) n = 1;
            else { do { n = r.int(lo, hi); } while (den === 100 && n % 10 === 0); }
            const w = r.int(1, 9);
            const val = trimZ(fromScaled(w * 1000 + (n * 1000) / den, 3));
            let D;
            if (r.next() < 0.2) D = val + "0";
            else { do { D = `${w}.${d19(r)}${r.next() < 0.5 ? d19(r) : ""}${r.next() < 0.4 ? d19(r) : ""}`; } while (cmp(val, D) === 0); }
            const sign = SIGN[cmp(val, D)];
            return { prompt: `Compare: ${w} ${n}/${den} ___ ${D}`, dir: "ltr", say: "غيّر الكسر لعشري الأول، وبعدين قارن.",
              ask: { form: "mcq", answer: sign, choices: [">", "<", "="].map((t) => ({ text: t, err: t === sign ? null : t === "=" ? "فهم المطلوب" : "اختيار القاعدة" })), keepOrder: true },
              hints: ["القاعدة: عشان نقارن عدد كسري بكسر عشري، نحوّل الكسر لعشري الأول.", `${n}/${den} = ${val.slice(val.indexOf("."))}، يعني العدد الكسري = ${val}.`],
              solution: `${w} ${n}/${den} = ${val}. ${cmpWhy(val, D)} يبقى ${val} ${sign} ${D}.` };
          }
          // word
          const cx = r.pick(LCTX);
          const s = mkSet(r, cx.kind);
          const names = r.shuffle(NAMES).slice(0, 4);
          const text = names.map((nm, i) => cx.f(nm, s.nums[i])).join("; ");
          return { prompt: `${text}. ${cx.q}`, dir: "ltr", say: "سؤال حكاية: قارن الأرقام الأول وبعدين اختار الاسم.",
            ask: { form: "mcq", answer: names[s.ti], choices: names.map((nm, i) => ({ text: nm, err: i === s.ti ? null : i === s.trapI ? "اختيار القاعدة" : "التنفيذ" })) },
            hints: ["كل الأرقام ليها نفس الجزء الصحيح، فبص على الأعشار.", `${cx.kind === "max" ? "الأكبر" : "الأصغر"} = ${cx.kind === "max" ? "أكبر" : "أصغر"} رقم أعشار، حتى لو الرقم أقصر أو أطول.`],
            solution: `الأعشار: ${s.nums.map((x, i) => `${names[i]} ${s.tens[i]}`).join("، ")} ← ${names[s.ti]} (${s.nums[s.ti]}).` };
        }

        if (role === "solo" || role === "review") {
          const o = mkOrder(r, 3, true);
          const w = o.nums[0].split(".")[0];
          const reason = { form: "mcq", q: "ليه رتّبتها كده؟",
            answer: "عشان بنقارن خانة خانة من الشمال، وعدد الأرقام مش هو اللي بيحدّد",
            choices: [{ text: "عشان بنقارن خانة خانة من الشمال، وعدد الأرقام مش هو اللي بيحدّد" },
              { text: "عشان الرقم اللي فيه أرقام أكتر بعد العلامة بيبقى أكبر", err: "اختيار القاعدة" },
              { text: "عشان بنقارن آخر رقم في كل رقم", err: "فهم المطلوب" }],
            why: "بنقارن الجزء الصحيح، وبعده الأعشار، وبعده الأجزاء من المية. الأصفار في الآخر مابتغيّرش القيمة." };
          return { prompt: "Order the numbers from least to greatest.", dir: "ltr", say: "رتّب من الأصغر للأكبر بالدوس على البطاقات.",
            ask: orderAsk(o.nums, o.sorted),
            hints: [`كلهم نفس الجزء الصحيح (${w})، فبص على الأعشار في كل رقم.`, "رتّب حسب الأعشار من الأصغر للأكبر، حتى لو الرقم أقصر أو أطول."],
            solution: `الأعشار: ${o.nums.map((x) => x.split(".")[1][0]).join("، ")} ← ${o.sorted.join(" < ")}`, reason };
        }

        // diag
        const kind = r.pick(["max", "min"]);
        const s = mkSet(r, kind);
        const T = s.nums[s.ti];
        const ask = { form: "mcq", answer: T, choices: r.shuffle(s.nums.map((x, i) => ({ text: x, err: i === s.ti ? null : i === s.trapI ? "اختيار القاعدة" : "التنفيذ" }))) };
        const extraT = ALL.filter((x) => !s.tens.includes(x));
        let extra = `${s.w}.${r.pick(extraT)}`;
        if (r.next() < 0.5) extra += d19(r);
        const wanted = kind === "max" ? "أكبر قيمة" : "أصغر قيمة";
        const reasonOk = `عشان الجزء الصحيح واحد، فالأعشار هي اللي بتحسم: ${s.tens[s.ti]} ${kind === "max" ? "أكبر" : "أصغر"} رقم أعشار`;
        const reason = { form: "mcq", q: `ليه ${T} هو ${kind === "max" ? "الأكبر" : "الأصغر"}؟`, answer: reasonOk,
          choices: [{ text: reasonOk },
            { text: kind === "max" ? `عشان ${T} فيه أرقام أكتر بعد العلامة` : `عشان ${T} أقصر رقم`, err: "اختيار القاعدة" },
            { text: "عشان بنقارن الأرقام اللي بعد العلامة كأنها عدد صحيح", err: "اختيار القاعدة" }],
          why: `الجزء الصحيح ${s.w} في الكل، فبنقارن الأعشار: ${s.tens.join("، ")}. ${T} له ${kind === "max" ? "أكبر" : "أصغر"} واحد (${s.tens[s.ti]}).` };
        return {
          prompt: `Choose the ${kind === "max" ? "greatest" : "smallest"} number.`, dir: "ltr", ask,
          hints: [`كلهم نفس الجزء الصحيح (${s.w})، فبص على أول رقم بعد العلامة (الأعشار) في كل رقم.`,
            `الأعشار هي اللي بتحسم، حتى لو الرقم أقصر أو أطول. ${kind === "max" ? "الأكبر" : "الأصغر"} = ${kind === "max" ? "أكبر" : "أصغر"} رقم أعشار.`],
          solution: `الصحيح ${s.w} في الكل. الأعشار: ${s.nums.map((x, i) => `${x} ← ${s.tens[i]}`).join("، ")}. يبقى ${T}.`, reason,
          steps: [
            { step: "decompose", icon: "🔍", title: "فكّ السؤال", form: "mcq", q: "السؤال بيطلب إيه بالظبط؟", answer: wanted,
              choices: [{ text: wanted }, { text: kind === "max" ? "أصغر قيمة" : "أكبر قيمة", err: "فهم المطلوب" }, { text: kind === "max" ? "أطول رقم" : "أقصر رقم", err: "فهم المطلوب" }],
              hints: ["اقرا الكلمة: greatest ولا smallest؟", "greatest = الأكبر في القيمة، smallest = الأصغر في القيمة (مش في عدد الأرقام)."],
              why: `المطلوب ${wanted}، مش أطول أو أقصر رقم.` },
            { step: "tool", icon: "🧠", title: "اختار القاعدة", form: "mcq", q: `كلهم فيهم ${s.w} صحيح. نقارن إيه بعد كده؟`, answer: "Tenths (الأعشار): أول رقم بعد العلامة",
              choices: [{ text: "Tenths (الأعشار): أول رقم بعد العلامة" }, { text: "عدد الأرقام بعد العلامة (الأطول أكبر)", err: "اختيار القاعدة" }, { text: "الأرقام اللي بعد العلامة كأنها عدد صحيح (285 مقابل 99)", err: "اختيار القاعدة" }],
              hints: ["لما الجزء الصحيح يتساوى، بنقارن الخانة اللي بعده على طول.", "Tenths (الأعشار) هي أول خانة بعد العلامة."], why: "بعد الصحيح بنقارن الأعشار، وبعدين الأجزاء من المية لو اتساوت." },
            { step: "build", icon: "🧱", title: "ركّب الحل", form: "build", q: "رتّب الأرقام من الأصغر للأكبر. فيه بطاقة زيادة.",
              tiles: r.shuffle(s.nums.concat([extra])), answer: s.nums, joiner: " < ", dir: "ltr", errOf: () => "التنفيذ",
              hints: ["رتّب حسب الأعشار: الأصغر الأول.", "البطاقة الزيادة مش من الأرقام الأربعة اللي في السؤال."], why: `${s.nums.join(" < ")}` },
            Object.assign({ step: "reason", icon: "💬", title: "اشرح قرارك" }, reason),
          ],
        };
      });
    },
  };

  // ═════════════════════════ 4) تقريب الكسور العشرية ═════════════════════════
  const RP = { 0: ["unit", "الآحاد"], 1: ["tenths", "الأعشار"], 2: ["hundredths", "الأجزاء من المية"], 3: ["thousandths", "الأجزاء من الألف"] };
  const RPL = (k) => `${cap(RP[k][0])} (${RP[k][1]})`; // Tenths (الأعشار)
  function roundTo(s, p) {
    const [i, f = ""] = String(s).split(".");
    const fr = f.padEnd(p + 1, "0");
    return fromScaled(Number(i + fr.slice(0, p)) + (Number(fr[p]) >= 5 ? 1 : 0), p);
  }
  function rdCase(r) {
    const p = r.pick([0, 0, 1, 1, 2, 2, 3]);
    const up = r.next() < 0.55;
    const carry = up && r.next() < 0.18;
    const dn = p === 3 ? 4 : p + r.int(1, 2);
    const f = [];
    for (let i = 0; i < dn; i += 1) f.push(r.int(0, 9));
    f[p] = up ? (r.next() < 0.3 ? 5 : r.int(5, 9)) : r.int(0, 4);
    if (f[dn - 1] === 0) { if (dn - 1 === p) f[p] = up ? 5 : r.int(1, 4); else f[dn - 1] = r.int(1, 9); }
    if (carry && p >= 1) f[p - 1] = 9;
    const whole = carry && p === 0 ? 10 * r.int(0, 9) + 9 : r.int(1, 99);
    const N = `${whole}.${f.join("")}`;
    const ans = roundTo(N, p);
    const keep = Number(String(whole) + f.slice(0, p).join(""));
    const opp = fromScaled(keep + (up ? 0 : 1), p);
    const cands = [{ t: opp, err: "اختيار القاعدة" }];
    [p + 1, p - 1, p + 2].forEach((q) => { if (q >= 0 && q <= 4) cands.push({ t: q >= dn ? N : roundTo(N, q), err: "فهم المطلوب" }); });
    const seen = [scaled(ans, 4)];
    const ds = [];
    for (const c of cands) { const v = scaled(c.t, 4); if (!seen.includes(v)) { seen.push(v); ds.push(c); } }
    return { N, p, up, whole, f, dn, nd: f[p], ans, opp, ds: ds.slice(0, 3), others: cands.slice(1).map((c) => c.t) };
  }
  const ruleTxt = (up) => (up ? "5 أو أكتر ← بنزوّد خانة التقريب 1" : "4 أو أقل ← بنسيب خانة التقريب زي ما هي");

  window.GOLD["m5-u1-l5"] = {
    bank: "aslam-math", skill: "m5-u1-l5", version: 1, lang: "en", icon: "🎯",
    title: "تقريب الكسور العشرية", source: { book: "sb", page: 25 },
    idea: ["حدّد الخانة اللي هتقرّب ليها (آحاد، أعشار، أجزاء من المية...).",
      "بص على الرقم اللي على يمينها على طول: 5 أو أكتر ← زوّد خانة التقريب 1. 4 أو أقل ← سيبها زي ما هي.",
      "وبعدين شيل كل الأرقام اللي بعدها.",
      "3.456 لأقرب أجزاء من المية: اللي على يمين الـ 5 هو 6 (5 أو أكتر)، يبقى 3.46."],
    make(r, role) {
      return guard(role, () => {
        const c = rdCase(r);
        const { N, p, up, whole, f, dn, nd, ans, opp } = c;
        const [en, ar] = RP[p];
        const solution = `${N}: خانة ${ar}، والرقم اللي على يمينها ${nd} (${ruleTxt(up)}) ← ${ans}`;
        const hints = [`خانة ${ar}: بص على الرقم اللي على يمينها على طول.`, "لو الرقم ده 5 أو أكتر زوّد خانة التقريب 1، ولو 4 أو أقل سيبها، وشيل اللي بعدها."];
        const errOf = (g) => { const x = canon(g);
          if (x === canon(opp)) return "اختيار القاعدة";
          return c.others.some((o) => x === canon(o)) ? "فهم المطلوب" : "التنفيذ"; };

        if (role === "transfer") {
          const kind = r.pick(["reverse", "word", "mid"]);
          if (kind === "reverse") {
            const q = r.pick([0, 1, 2]);
            const [qen, qar] = RP[q];
            const R = r.int(5, 99);
            const Rs = fromScaled(R, q);
            const mk = (d) => trimZ(fromScaled(R * 10 + d, q + 1));
            const good = mk(r.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4]));
            const A = mk(r.int(5, 9)); const B = mk(r.int(-9, -6)); const C = mk(r.int(10, 14));
            return { prompt: `A number is rounded to the nearest ${qen} and the result is ${Rs}. Which number could it be?`, dir: "ltr", say: "المرة دي بالعكس: عايزين الرقم الأصلي.",
              ask: { form: "mcq", answer: good, choices: r.shuffle([{ text: good }, { text: A, err: "اختيار القاعدة" }, { text: B, err: "التنفيذ" }, { text: C, err: "التنفيذ" }]) },
              hints: [`خد كل اختيار وقرّبه لأقرب ${qar}، وشوف أنهي واحد بيدّي ${Rs}.`, "بص على الرقم اللي على يمين خانة التقريب في كل اختيار (5 أو أكتر ← بنزوّد)."],
              solution: `${good} ← لأقرب ${qar} = ${roundTo(good, q)}.` };
          }
          if (kind === "word") {
            const cx = r.pick([["The length of the table is", "m"], ["The mass of the box is", "kg"], ["The race time was", "s"], ["The price of the book is", "EGP"], ["The amount of juice is", "L"]]);
            return { prompt: `${cx[0]} ${N} ${cx[1]}. Round it to the nearest ${en}.`, dir: "ltr", say: "سؤال حكاية: قرّب الرقم واكتب الناتج.",
              ask: { form: "num", answer: ans, errOf }, hints, solution };
          }
          const q = r.pick([0, 1, 2]);
          const lo = r.int(1, 98);
          const mid = fromScaled(lo * 10 + 5, q + 1);
          const L = fromScaled(lo, q); const H = fromScaled(lo + 1, q);
          return { prompt: `${mid} is exactly halfway between ${L} and ${H}. Which number does ${mid} round to?`, dir: "ltr", say: "الرقم في النص بالظبط. القاعدة بتقول إيه؟",
            ask: { form: "mcq", answer: H, choices: r.shuffle([{ text: H }, { text: L, err: "اختيار القاعدة" }]) },
            hints: [`الرقم اللي على يمين خانة التقريب في ${mid} هو 5.`, "5 أو أكتر يعني بنزوّد خانة التقريب 1."],
            solution: `${mid}: اللي على يمين خانة التقريب 5 (5 أو أكتر) ← بنزوّد ← ${H}.` };
        }

        const reasonOk = `عشان الرقم اللي على يمين خانة ${ar} هو ${nd}، و${ruleTxt(up)}`;
        const reason = { form: "mcq", q: `ليه ${ans}؟`, answer: reasonOk,
          choices: [{ text: reasonOk },
            { text: "عشان بنشيل الأرقام اللي بعد الخانة من غير ما نبص عليها", err: "اختيار القاعدة" },
            { text: "عشان بنزوّد خانة التقريب 1 في كل الحالات", err: "اختيار القاعدة" }],
          why: `بنبص على الرقم اللي على يمين خانة التقريب (${nd}): ${ruleTxt(up)}.` };
        const prompt = `Round this number to the nearest ${en}.`;
        if (role === "solo" || role === "review") {
          return { prompt, pic: N, dir: "ltr", say: "اكتب الناتج بعد التقريب.", ask: { form: "num", answer: ans, errOf }, hints, solution, reason };
        }

        // diag
        const choices = [{ text: ans }].concat(c.ds.map((d) => ({ text: d.t, err: d.err })));
        const own = p === 0 ? whole % 10 : f[p - 1];
        const third = [];
        if (p + 1 < dn) third.push({ text: `الرقم ${f[p + 1]} (اللي بعده بخطوة كمان)`, err: "التنفيذ" });
        else if (p >= 2) third.push({ text: `الرقم ${f[p - 2]} (اللي على شمال خانة التقريب)`, err: "التنفيذ" });
        else if (p === 1) third.push({ text: `الرقم ${whole % 10} (اللي على شمال خانة التقريب)`, err: "التنفيذ" });
        else if (whole >= 10) third.push({ text: `الرقم ${Math.floor(whole / 10) % 10} (اللي على شمال خانة التقريب)`, err: "التنفيذ" });
        const decideTxt = `الرقم ${nd} (اللي على يمين خانة التقريب على طول)`;
        let flip = ans.split("").findIndex((ch, i) => ch !== opp[i]);
        if (flip < 0) flip = 0;
        const extraTile = opp[flip] === undefined ? "7" : opp[flip];
        return {
          prompt, pic: N, dir: "ltr", ask: { form: "mcq", answer: ans, choices: r.shuffle(choices) }, hints, solution, reason,
          steps: [
            { step: "decompose", icon: "🔍", title: "فكّ السؤال", form: "mcq", q: "هنقرّب لأنهي خانة؟", answer: RPL(p), keepOrder: true,
              choices: [0, 1, 2, 3].map((k) => ({ text: RPL(k), dir: "ltr", err: k === p ? null : "فهم المطلوب" })),
              hints: ["اقرا آخر كلمة في السؤال: nearest إيه؟", "unit = الآحاد، tenths = الأعشار، hundredths = الأجزاء من المية."], why: `التقريب لـ ${RPL(p)}.` },
            { step: "tool", icon: "🧠", title: "اختار القاعدة", form: "mcq", q: `عشان نقرّب لخانة ${RPL(p)}، نبص على أنهي رقم عشان نقرر؟`, answer: decideTxt,
              choices: [{ text: decideTxt }, { text: `الرقم ${own} (في خانة التقريب نفسها)`, err: "اختيار القاعدة" }].concat(third),
              hints: ["القرار بيتاخد من الرقم اللي جنب خانة التقريب مش من الخانة نفسها.", "هو الرقم اللي على يمينها على طول."], why: `بنبص على الرقم اللي على يمين خانة ${ar}: هو ${nd}.` },
            { step: "build", icon: "🧱", title: "ركّب الحل", form: "build", q: `ركّب الرقم بعد التقريب لـ ${ar}. فيه بطاقة زيادة.`,
              tiles: r.shuffle(ans.split("").concat([extraTile])), answer: ans.split(""), joiner: "", dir: "ltr", errOf: () => "التنفيذ",
              hints: [`${ruleTxt(up)}.`, `بعد التقريب لـ ${ar} مابيفضلش بعد الخانة دي أي رقم.`], why: solution },
            Object.assign({ step: "reason", icon: "💬", title: "اشرح قرارك" }, reason),
          ],
        };
      });
    },
  };
})();
