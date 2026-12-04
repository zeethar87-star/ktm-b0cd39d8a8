// البوابة الذهبية — تجويد يقين. المصدر: بنك yaqeen-tajweed، مهارة tj2-l2-maratib «مراتب القراءة» (كتاب المدرسة ص 37، ونشاط الجمل ص 40).
// مفيش أي آية ولا كلمة قرآنية هنا: المهارة كلها مراتب (الحدر، التدوير، الترتيل، التحقيق) ومعانيها ومتى بنقرأ بكل مرتبة.
// القائمة مكتوبة بإيدينا من البنك والصفحة: المعاني من نص الدرس (ص 37)، وجمل «عند المراجعة» و«في التعليم» من أسئلة البنك، ووصف التدوير/الترتيل/التحقيق من أسئلة البنك كمان.
// جملة التدوير والترتيل مركّبة من عبارات الدرس نفسها («وَسَطٌ بَيْنَ السُّرْعَةِ وَالْبُطْءِ»، «فِي الْقِرَاءَةِ الْعَادِيَّةِ»، «تَأَنٍّ وَاطْمِئْنَانٌ»، «عِنْدَ التَّدَبُّرِ»). اتراجعت بالصور 18 نوفمبر.
// يقين: 3 اختيارات بالكتير، وبطاقات بدل الكتابة، وتوجيه بالمؤنث، وجمل قصيرة.
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const ERR_SPEED = "خلط الحدر بالتدوير";
  const ERR_CALM = "خلط الترتيل بالتحقيق";
  const ERR_FAR = "خلط السريع بالهادي";
  const ERR_SLOPPY = "سرعة من غير أحكام";
  const ERR_ASK = "فهم المطلوب";
  const KEYS = ["hadr", "tadwir", "tartil", "tahqiq"];
  const SPEED = ["hadr", "tadwir"];
  const CALM = ["tartil", "tahqiq"];
  const LV = {
    hadr: { name: "الْحَدْرُ", parts: ["سُرْعَةٌ", "مَعَ مُرَاعَاةِ الْأَحْكَامِ"], when: "عِنْدَ الْمُرَاجَعَةِ", manner: "سُرْعَةٌ",
      sentence: "أَقْرَأُ بِسُرْعَةٍ عِنْدَ الْمُرَاجَعَةِ.", desc: "الْقِرَاءَةُ بِسُرْعَةٍ مَعَ مُرَاعَاةِ أَحْكَامِ التَّجْوِيدِ", conf: "tadwir" },
    tadwir: { name: "التَّدْوِيرُ", parts: ["وَسَطٌ", "بَيْنَ السُّرْعَةِ وَالْبُطْءِ"], when: "فِي الْقِرَاءَةِ الْعَادِيَّةِ", manner: "وَسَطٌ",
      sentence: "أَقْرَأُ بِسُرْعَةٍ وَسَطٍ فِي الْقِرَاءَةِ الْعَادِيَّةِ.", desc: "الْمَرْتَبَةُ الَّتِي تَقَعُ بَيْنَ الْحَدْرِ وَالتَّرْتِيلِ", conf: "hadr" },
    tartil: { name: "التَّرْتِيلُ", parts: ["تَأَنٍّ وَاطْمِئْنَانٌ", "مَعَ تَدَبُّرِ الْمَعَانِي"], when: "عِنْدَ التَّدَبُّرِ", manner: "تَأَنٍّ وَاطْمِئْنَانٌ",
      sentence: "أَقْرَأُ بِتَأَنٍّ وَاطْمِئْنَانٍ عِنْدَ التَّدَبُّرِ.", desc: "الْقِرَاءَةُ بِبُطْءٍ، وَهُدُوءٍ، وَاطْمِئْنَانٍ", conf: "tahqiq" },
    tahqiq: { name: "التَّحْقِيقُ", parts: ["مِثْلُ التَّرْتِيلِ", "لَكِنَّهُ أَكْثَرُ اطْمِئْنَانًا"], when: "عِنْدَ التَّعْلِيمِ", manner: "تَأَنٍّ وَاطْمِئْنَانٌ",
      sentence: "أَقْرَأُ بِتُؤَدَةٍ وَتَمَهُّلٍ عِنْدَ التَّعْلِيمِ.", desc: "الْمَرْتَبَةُ الْمَأْخُوذُ بِهَا فِي مَقَامِ التَّعْلِيمِ", conf: "tartil" },
  };
  const def = (k) => LV[k].parts.join(" ");
  const SLOPPY = "الْقِرَاءَةُ السَّرِيعَةُ دُونَ مُرَاعَاةِ أَحْكَامِ التَّجْوِيدِ";
  function errFor(right, chosen) {
    if (right === chosen) return null;
    if (SPEED.includes(right) && SPEED.includes(chosen)) return ERR_SPEED;
    if (CALM.includes(right) && CALM.includes(chosen)) return ERR_CALM;
    return ERR_FAR;
  }
  // 3 اختيارات: الصح، والقريب منه (أكتر غلطة)، وواحدة من التانيين
  const trio = (r, k) => [k, LV[k].conf, r.pick(KEYS.filter((x) => x !== k && x !== LV[k].conf))];
  const names = (r, k) => r.shuffle(trio(r, k)).map((x) => ({ text: LV[x].name, err: errFor(k, x) }));
  const whens = (r, k) => r.shuffle(trio(r, k)).map((x) => ({ text: LV[x].when, err: x === k ? null : ERR_ASK }));

  window.GOLD["tj2-l2-maratib"] = {
    bank: "yaqeen-tajweed", skill: "tj2-l2-maratib", version: 1, lang: "ar", icon: "📿",
    title: "مراتب القراءة", source: { book: "sb", page: 37 },
    idea: ["مراتب القراءة أربعة: الْحَدْرُ، وَالتَّدْوِيرُ، وَالتَّرْتِيلُ، وَالتَّحْقِيقُ.",
      "الْحَدْرُ: سُرْعَةٌ مَعَ مُرَاعَاةِ الْأَحْكَامِ، بنقرأ بيه عند المراجعة.",
      "التَّدْوِيرُ: وَسَطٌ بَيْنَ السُّرْعَةِ وَالْبُطْءِ. التَّرْتِيلُ: تَأَنٍّ وَاطْمِئْنَانٌ. التَّحْقِيقُ: أكتر اطمئنان، وبنقرأ بيه في التعليم."],
    recipes: {
      main: { title: "نفكّها خطوة خطوة" },
      concrete: { title: "نبص على الجملة حتة حتة", idea: ["نبص على الجملة: بتقول القراءة إزاي؟ وبتقول إمتى؟ وبعدين نسمّي المرتبة.",
        "مثال: «أَقْرَأُ بِسُرْعَةٍ عِنْدَ الْمُرَاجَعَةِ»: سرعة، وعند المراجعة ← الْحَدْرُ."] },
      contrast: { title: "نقارن بين اتنين شبه بعض", idea: ["الْحَدْرُ والتَّدْوِيرُ الاتنين فيهم سرعة، والحدر أسرع. التَّرْتِيلُ والتَّحْقِيقُ الاتنين هادي، والتحقيق أكتر اطمئنان.",
        "نقارن الاتنين الأول، وبعدين نختار."] },
    },
    recipeFor: { [ERR_SPEED]: "contrast", [ERR_CALM]: "contrast", [ERR_FAR]: "concrete", [ERR_ASK]: "concrete", [ERR_SLOPPY]: "concrete" },
    make(r, role) {
      const k = r.pick(KEYS);
      const L = LV[k];
      const C = LV[L.conf];
      const hints = ["بُصِّي في الجملة: القراءة بسرعة ولا بهدوء؟ وبتتقال إمتى؟", `${SPEED.includes(k) ? "فيه سرعة في الجملة" : "فيه هدوء في الجملة"}. وبتتقال ${L.when}.`];
      const solution = `${L.sentence} ← ${L.name}: ${def(k)}.`;
      const reasonRight = `عَشَانْ ${def(k)}`;
      const reason = { form: "mcq", q: `لِيه ${L.name}؟`, answer: reasonRight,
        choices: r.shuffle([{ text: reasonRight }, { text: `عَشَانْ ${def(L.conf)}`, err: errFor(k, L.conf) }, { text: `عَشَانْ ${SLOPPY}`, err: ERR_SLOPPY }]),
        why: `${L.name}: ${def(k)}.` };
      const buildAsk = () => ({ form: "build", answer: L.parts.slice(), tiles: r.shuffle(L.parts.concat([C.parts[0]])), dir: "rtl", errOf: () => ERR_ASK });

      if (role === "transfer") {
        if (r.next() < 0.5) {
          const wrong = def(L.conf);
          return { prompt: `أَيُّ جُمْلَةٍ صَحِيحَةٌ عَنْ «${L.name}»؟`, dir: "rtl", say: "اختاري المعنى الصح.",
            ask: { form: "mcq", answer: def(k), choices: r.shuffle([{ text: def(k) }, { text: wrong, err: errFor(k, L.conf) }, { text: SLOPPY, err: ERR_SLOPPY }]) },
            hints: ["افتكري معنى المرتبة من الدرس.", `الاسم «${L.name}»، والمعنى فيه ${k === "hadr" ? "سرعة" : k === "tadwir" ? "وسط" : "هدوء"}.`], solution: `${L.name}: ${def(k)}.` };
        }
        return { prompt: `أَقْرَأُ ${L.when}. بِأَنْهِي مَرْتَبَةٍ؟`, dir: "rtl", say: "المرة دي من الموقف للمرتبة.",
          ask: { form: "mcq", answer: L.name, choices: names(r, k) },
          hints: ["كل مرتبة ليها وقتها.", `${L.when} بنقرأ بـ… افتكري الدرس.`], solution: `${L.when} ← ${L.name}.` };
      }

      if (role === "solo" || role === "review") {
        const kind = r.pick(["build", "when", "desc"]);
        if (kind === "build") {
          return { prompt: `رَكِّبِي مَعْنَى «${L.name}»:`, dir: "rtl", say: "فيه بطاقة زيادة.", ask: buildAsk(),
            hints: ["المعنى من حتتين، الأولى الأول.", `بتبدأ بـ «${L.parts[0]}».`], solution, reason };
        }
        if (kind === "when") {
          return { prompt: `إِمْتَى بِنِقْرَأ بِـ«${L.name}»؟`, dir: "rtl", say: "اختاري الوقت المناسب.",
            ask: { form: "mcq", answer: L.when, choices: whens(r, k) }, hints, solution, reason };
        }
        return { prompt: `${L.desc}: دِي مَرْتَبَةُ إِيه؟`, dir: "rtl", say: "اختاري اسم المرتبة.",
          ask: { form: "mcq", answer: L.name, choices: names(r, k) }, hints, solution, reason };
      }

      // diag: جملة ← اسم المرتبة
      return {
        prompt: `«${L.sentence}» دِي مَرْتَبَةُ إِيه؟`, dir: "rtl",
        ask: { form: "mcq", answer: L.name, choices: names(r, k) }, hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "بُصِّي على الجملة", form: "mcq", dir: "rtl", q: "الجملة بتقول بنقرأ إمتى؟", answer: L.when, choices: whens(r, k),
            hints: ["دوّري على الوقت في آخر الجملة.", "بيبدأ بـ «عِنْدَ» أو «فِي»."], why: `الجملة بتقول: ${L.when}.` },
          { step: "tool", icon: "🧠", title: "اخْتَارِي الْقَاعِدَةَ", form: "mcq", dir: "rtl", q: "أَيُّ قَاعِدَةٍ بتناسب الجملة؟", answer: `${L.when} ← ${L.name}`,
            choices: r.shuffle([{ text: `${L.when} ← ${L.name}` }, { text: `${L.when} ← ${C.name}`, err: errFor(k, L.conf) },
              { text: `${L.when} ← ${LV[KEYS.find((x) => x !== k && x !== L.conf)].name}`, err: ERR_FAR }]),
            hints: ["كل وقت ليه مرتبة.", `${L.name} بتبقى ${L.manner === "سُرْعَةٌ" ? "سريعة" : k === "tadwir" ? "في النص" : "هادية"}.`], why: `${L.when} ← ${L.name}.` },
          Object.assign({ step: "build", icon: "🧱", title: "رَكِّبِي الْمَعْنَى", q: `رَكِّبِي مَعْنَى «${L.name}». فيه بطاقة زيادة.`,
            hints: ["المعنى من حتتين.", `بتبدأ بـ «${L.parts[0]}».`], why: `${L.name}: ${def(k)}.` }, buildAsk()),
          Object.assign({ step: "reason", icon: "💬", title: "لِيه؟" }, reason),
        ],
        paths: {
          concrete: [
            { step: "manner", icon: "🔍", title: "القراءة إزاي؟", form: "mcq", dir: "rtl", q: "الجملة بتقول بنقرأ إزاي؟", answer: L.manner,
              choices: r.shuffle(["سُرْعَةٌ", "وَسَطٌ", "تَأَنٍّ وَاطْمِئْنَانٌ"].map((m) => ({ text: m, err: m === L.manner ? null : ERR_ASK }))),
              hints: ["بُصِّي على أول الجملة.", "سرعة، ولا وسط، ولا تأنٍّ؟"], why: `الجملة بتقول: ${L.manner}.` },
            { step: "when", icon: "⏰", title: "إمتى؟", form: "mcq", dir: "rtl", q: "وبتقول بنقرأ إمتى؟", answer: L.when, choices: whens(r, k),
              hints: ["دوّري على الوقت.", "في آخر الجملة."], why: `${L.when}.` },
            { step: "name", icon: "🏷️", title: "اسم المرتبة", form: "mcq", dir: "rtl", q: "يبقى اسم المرتبة؟", answer: L.name, choices: names(r, k),
              hints: [`${L.manner} و${L.when}.`, "افتكري معنى كل مرتبة."], why: `${L.name}: ${def(k)}.` },
          ],
          contrast: (() => {
            const faster = SPEED.includes(k) ? "hadr" : "tahqiq";
            const axis = SPEED.includes(k) ? "أَسْرَعُ" : "أَكْثَرُ اطْمِئْنَانًا";
            return [
              { step: "pair", icon: "⚖️", title: "قارني", form: "mcq", dir: "rtl", q: `${L.name} وَ${C.name}: أَيُّهُمَا ${axis}؟`, answer: LV[faster].name,
                choices: r.shuffle([{ text: LV[faster].name }, { text: LV[faster === k ? L.conf : k].name, err: errFor(faster, faster === k ? L.conf : k) }]),
                hints: [SPEED.includes(k) ? "الحدر سريع، والتدوير وسط." : "التحقيق أكتر اطمئنان من الترتيل.", "فكّري في معنى كل واحدة."], why: `${LV[faster].name} هي ${axis}.` },
              { step: "when", icon: "⏰", title: "الجملة بتقول إمتى؟", form: "mcq", dir: "rtl", q: `«${L.sentence}» بتقول بنقرأ إمتى؟`, answer: L.when, choices: whens(r, k),
                hints: ["دوّري على الوقت في الجملة.", "في آخرها."], why: `${L.when}.` },
              { step: "name", icon: "🏷️", title: "اسم المرتبة", form: "mcq", dir: "rtl", q: "يبقى الجملة دي مرتبة إيه؟", answer: L.name, choices: names(r, k),
                hints: ["قارني بالمعنى والوقت.", `${L.when}.`], why: `${L.name}: ${def(k)}.` },
            ];
          })(),
        },
      };
    },
  };
})();
