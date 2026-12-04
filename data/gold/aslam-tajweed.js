// البوابة الذهبية — تجويد أسلم. المصدر: بنك aslam-tajweed، مهارة tj5-u1-l4 «المد المنفصل» وصفحة النشاط ص 30 (صنّف الكلمات حسب نوع المد: ﴿قَالَ﴾ ﴿سُوٓءٍ﴾ ﴿فِىٓ أَنفُسِكُمْ﴾ ﴿ءَامَنَ﴾).
// المهارة بتتمرّن على التفريق بين المد الطبيعي والمتصل والمنفصل والبدل (الخلط بين المتصل والمنفصل هو أشهر غلط).
// قائمة الكلمات مكتوبة بإيدينا حرفيًا من البنك وصفحات الكتاب (أمثلة الدروس، وأسئلة البنك، وشرح البنك)؛ مفيش آية ولا كلمة من برّه البنك. اتراجعت بفحص آلي إن كل كلمة موجودة حرفيًا في data/aslam-tajweed.js.
// مفيش توليد من الذاكرة: التدريب بيرتّب الأمثلة دي بس بأسئلة وطرق شرح مختلفة.
window.GOLD = window.GOLD || {};
(function () {
  "use strict";
  const ERR_PAIR = "خلط المتصل بالمنفصل";
  const ERR_POS = "مكان الهمزة";
  const ERR_NONE = "تجاهل الهمز";
  const ERR_EXTRA = "سبب مش موجود";
  const ERR_ASK = "فهم المطلوب";
  const NAMES = { tabii: "مد طبيعي", muttasil: "مد متصل", munfasil: "مد منفصل", badal: "مد بدل" };
  const TYPES = ["tabii", "muttasil", "munfasil", "badal"];
  // t = الكلمة، type = نوعها، letter = حرف المد (اللي جنب الهمزة، أو الوحيد لو مفيش همزة)
  const WORDS = [
    { t: "﴿قَالَ﴾", type: "tabii", letter: "الألف" }, { t: "﴿وَفِى﴾", type: "tabii", letter: "الياء" }, { t: "﴿ٱلَّذِينَ﴾", type: "tabii", letter: "الياء" },
    { t: "﴿سُوٓءٍ﴾", type: "muttasil", letter: "الواو" }, { t: "﴿جَآءَ﴾", type: "muttasil", letter: "الألف" }, { t: "﴿ٱلسَّمَآءِ﴾", type: "muttasil", letter: "الألف" },
    { t: "﴿رُحَمَآءُ﴾", type: "muttasil", letter: "الألف" }, { t: "﴿سِيٓـَٔتْ﴾", type: "muttasil", letter: "الياء" }, { t: "﴿وَرَآءِى﴾", type: "muttasil", letter: "الألف" },
    { t: "﴿إِنَّآ أَرْسَلْنَا﴾", type: "munfasil", letter: "الألف" }, { t: "﴿إِنِّىٓ أَعْلَنتُ﴾", type: "munfasil", letter: "الياء" },
    { t: "﴿جَعَلُوٓا۟ أَصَـٰبِعَهُمْ﴾", type: "munfasil", letter: "الواو" }, { t: "﴿فِىٓ أَنفُسِكُمْ﴾", type: "munfasil", letter: "الياء" },
    { t: "﴿ءَامَنَ﴾", type: "badal", letter: "الألف" }, { t: "﴿ءَامَنُوا۟﴾", type: "badal", letter: "الألف" }, { t: "﴿ءَامَنَّا﴾", type: "badal", letter: "الألف" },
    { t: "﴿إِيمَـٰنًا﴾", type: "badal", letter: "الياء" }, { t: "﴿أُوتُوا۟﴾", type: "badal", letter: "الواو" },
  ];
  // مكان الهمز بالنسبة لحرف المد، والقاعدة، والحكم، وسبب الاسم (كله من البنك)
  const POS = { tabii: "مفيش همزة جنب حرف المد", muttasil: "الهمزة بعد حرف المد في نفس الكلمة", munfasil: "الهمزة بعد حرف المد في الكلمة اللي بعدها", badal: "الهمزة قبل حرف المد في نفس الكلمة" };
  const POS_SHORT = { tabii: "مفيش همزة", muttasil: "بعد حرف المد في نفس الكلمة", munfasil: "بعد حرف المد في كلمة تانية", badal: "قبل حرف المد" };
  const RULE = { tabii: "حرف المد من غير سبب زي همز أو سكون", muttasil: "أن يقع الهمز بعد حرف المد في كلمة واحدة",
    munfasil: "أن يقع بعد حرف المد همز منفصل عنه في كلمة أخرى", badal: "أن يقع الهمز قبل حرف المد" };
  const RULING = { tabii: "حركتين", muttasil: "وجوب مده أربع أو خمس حركات", munfasil: "جواز مده وقصره (حركتان أو أربع أو خمس)", badal: "حركتان عند حفص" };
  const REASON = {
    tabii: (l) => `عشان ${l} حرف مد ومفيش جنبه همز ولا سكون`,
    muttasil: (l) => `عشان بعد حرف المد (${l}) همزة في نفس الكلمة`,
    munfasil: (l) => `عشان حرف المد (${l}) في آخر كلمة والهمزة في أول الكلمة اللي بعدها`,
    badal: (l) => `عشان الهمزة جت قبل حرف المد (${l}) في نفس الكلمة`,
  };
  const partner = (t) => (t === "muttasil" ? "munfasil" : t === "munfasil" ? "muttasil" : "muttasil");
  // سبب الغلط من نوع الصح ونوع المختار
  function errFor(right, chosen) {
    if (right === chosen) return null;
    if ((right === "muttasil" && chosen === "munfasil") || (right === "munfasil" && chosen === "muttasil")) return ERR_PAIR;
    if (chosen === "tabii") return ERR_NONE;
    if (right === "tabii") return ERR_EXTRA;
    return ERR_POS;
  }
  const typeChoices = (right) => TYPES.map((t) => ({ text: NAMES[t], err: errFor(right, t) }));
  const posChoices = (right) => TYPES.map((t) => ({ text: POS[t], err: t === right ? null : ERR_POS }));
  const chainOf = (w) => [`حرف المد: ${w.letter}`, `الهمزة: ${POS_SHORT[w.type]}`, `النوع: ${NAMES[w.type]}`];
  const wordsOf = (type) => WORDS.filter((x) => x.type === type);

  window.GOLD["tj5-u1-l4"] = {
    bank: "aslam-tajweed", skill: "tj5-u1-l4", version: 1, lang: "ar", icon: "📿",
    title: "نوع المد: طبيعي ولا متصل ولا منفصل ولا بدل", source: { book: "sb", page: 30 },
    idea: ["شوف حرف المد (ا / ي / و) وفين الهمزة منه.",
      "الهمزة بعد حرف المد في نفس الكلمة ← مد متصل، زي ﴿سُوٓءٍ﴾. وفي الكلمة اللي بعدها ← مد منفصل، زي ﴿فِىٓ أَنفُسِكُمْ﴾.",
      "الهمزة قبل حرف المد ← مد بدل، زي ﴿ءَامَنَ﴾. ومفيش همزة ← مد طبيعي، زي ﴿قَالَ﴾."],
    recipes: {
      main: { title: "نفكّها خطوة خطوة" },
      concrete: { title: "نفحص العلامة بالتفصيل", idea: ["نسأل: فيه همزة جنب حرف المد؟ لو أيوه فين؟ وبعدين نسمّي المد.",
        "مثال: ﴿قَالَ﴾ فيها ألف قبلها فتحة ومفيش همزة جنبها ← مد طبيعي."] },
      contrast: { title: "نقارنها بمثال قريب", idea: ["المتصل والمنفصل شبه بعض، والفرق في مكان الهمزة: نفس الكلمة ولا كلمة تانية.",
        "مثال: ﴿سُوٓءٍ﴾ الهمزة في نفس الكلمة (متصل)، و﴿فِىٓ أَنفُسِكُمْ﴾ الهمزة في الكلمة اللي بعدها (منفصل)."] },
    },
    recipeFor: { [ERR_PAIR]: "contrast", [ERR_POS]: "contrast", [ERR_NONE]: "concrete", [ERR_EXTRA]: "concrete", [ERR_ASK]: "concrete" },
    make(r, role) {
      const w = r.pick(WORDS);
      const hints = ["دوّر على حرف المد (ا / ي / و)، وشوف فين الهمزة منه.", `${w.type === "tabii" ? "مفيش همزة جنب حرف المد" : `حرف المد هنا ${w.letter}`}. بص على الهمزة: قبله ولا بعده؟ ونفس الكلمة ولا كلمة تانية؟`];
      const solution = `${w.t}: حرف المد ${w.letter}، ${POS[w.type]} ← ${NAMES[w.type]}.`;
      const reason = { form: "mcq", q: `ليه المد في ${w.t} هو ${NAMES[w.type]}؟`, answer: REASON[w.type](w.letter),
        choices: [{ text: REASON[w.type](w.letter) }].concat([partner(w.type), TYPES.find((t) => t !== w.type && t !== partner(w.type) && t !== "tabii") || "badal"]
          .filter((t, i, a) => t !== w.type && a.indexOf(t) === i).map((t) => ({ text: REASON[t](w.letter), err: errFor(w.type, t) }))).slice(0, 3),
        why: `${POS[w.type]}، فده ${NAMES[w.type]}.` };
      const buildAsk = () => { const c = chainOf(w); const dec = `النوع: ${NAMES[partner(w.type)]}`;
        return { form: "build", answer: c, tiles: r.shuffle(c.concat([dec])), dir: "rtl", errOf: () => "ترتيب التفسير" }; };

      if (role === "transfer") {
        if (r.next() < 0.5) {
          return { prompt: `الكلمة ${w.t}: بتتمد قد إيه؟`, dir: "rtl", say: "عرفنا النوع، دلوقتي الحكم.",
            ask: { form: "mcq", answer: RULING[w.type], choices: r.shuffle(TYPES.map((t) => ({ text: RULING[t], err: errFor(w.type, t) }))) },
            hints: ["الأول حدد نوع المد: طبيعي ولا متصل ولا منفصل ولا بدل؟", `النوع هنا ${NAMES[w.type]}.`],
            solution: `${w.t} ${NAMES[w.type]} ← ${RULING[w.type]}.` };
        }
        const same = r.pick(wordsOf(w.type).filter((x) => x !== w));
        const others = r.shuffle(TYPES.filter((t) => t !== w.type)).slice(0, 2).map((t) => r.pick(wordsOf(t)));
        const cs = [{ text: same.t }].concat(others.map((x) => ({ text: x.t, err: errFor(w.type, x.type) })));
        return { prompt: `أنهي كلمة فيها نفس نوع المد في ${w.t}؟`, dir: "rtl", say: "مثال تاني من نفس النوع.",
          ask: { form: "mcq", answer: same.t, choices: r.shuffle(cs) },
          hints: [`حدد نوع المد في ${w.t} الأول.`, `النوع ${NAMES[w.type]}: ${RULE[w.type]}.`],
          solution: `${w.t} و${same.t} الاتنين ${NAMES[w.type]}.` };
      }

      if (role === "solo" || role === "review") {
        if (r.next() < 0.5) {
          return { prompt: `ركّب تفسير المد في ${w.t}: العلامة، وبعدين مكان الهمزة، وبعدين النوع.`, dir: "rtl", say: "فيه بطاقة زيادة.",
            ask: buildAsk(), hints, solution, reason };
        }
        const others = r.shuffle(TYPES.filter((t) => t !== w.type)).slice(0, 2).map((t) => r.pick(wordsOf(t)));
        const cs = [{ text: w.t }].concat(others.map((x) => ({ text: x.t, err: errFor(w.type, x.type) })));
        return { prompt: `أنهي كلمة فيها ${NAMES[w.type]}؟`, dir: "rtl", say: "اختار الكلمة الصح.",
          ask: { form: "mcq", answer: w.t, choices: r.shuffle(cs) },
          hints: [`${NAMES[w.type]}: ${RULE[w.type]}.`, "فحص كل كلمة: فين الهمزة من حرف المد؟"], solution, reason };
      }

      // diag: نوع المد في كلمة من البنك
      const Y = r.pick(wordsOf(partner(w.type)));
      return {
        prompt: `الكلمة ${w.t}: إيه نوع المد فيها؟`, dir: "rtl",
        ask: { form: "mcq", answer: NAMES[w.type], keepOrder: true, choices: typeChoices(w.type) }, hints, solution, reason,
        steps: [
          { step: "decompose", icon: "🔍", title: "لاحظ العلامة", form: "mcq", dir: "rtl", keepOrder: true,
            q: w.type === "tabii" ? `إيه حرف المد في ${w.t}؟` : `إيه حرف المد اللي جنب الهمزة في ${w.t}؟`, answer: w.letter,
            choices: ["الألف", "الياء", "الواو"].map((l) => ({ text: l, err: l === w.letter ? null : ERR_ASK })),
            hints: ["حروف المد التلاتة: الألف والياء والواو.", w.type === "tabii" ? "دوّر على حرف المد (وقبله حركة تناسبه)." : "دوّر على الهمزة، وشوف حرف المد اللي جنبها."], why: `حرف المد هنا ${w.letter}.` },
          { step: "tool", icon: "🧠", title: "اختار القاعدة", form: "mcq", dir: "rtl", keepOrder: true,
            q: "أنهي جملة بتوصف الكلمة دي؟", answer: RULE[w.type],
            choices: TYPES.map((t) => ({ text: RULE[t], err: errFor(w.type, t) })),
            hints: ["القاعدة بتتغيّر حسب مكان الهمزة.", POS[w.type] + "."], why: `${NAMES[w.type]}: ${RULE[w.type]}.` },
          Object.assign({ step: "build", icon: "🧱", title: "ركّب التفسير", q: "ركّب التفسير بالترتيب: العلامة، وبعدين مكان الهمزة، وبعدين النوع. فيه بطاقة زيادة.",
            hints: ["ابدأ بحرف المد، وبعده مكان الهمزة، وآخر حاجة النوع.", "بطاقة النوع الزيادة مش بتاعة الكلمة دي."], why: solution }, buildAsk()),
          Object.assign({ step: "reason", icon: "💬", title: "اشرح قرارك" }, reason),
        ],
        paths: {
          concrete: [
            { step: "hamza", icon: "🔍", title: "فيه همزة؟", form: "mcq", dir: "rtl", keepOrder: true,
              q: `فيه همزة جنب حرف المد في ${w.t}؟`, answer: w.type === "tabii" ? "لأ، مفيش همزة جنب حرف المد" : "أيوه، فيه همزة جنب حرف المد",
              choices: [{ text: "أيوه، فيه همزة جنب حرف المد", err: w.type === "tabii" ? ERR_EXTRA : null }, { text: "لأ، مفيش همزة جنب حرف المد", err: w.type === "tabii" ? null : ERR_NONE }],
              hints: ["الهمزة بتتكتب ء أو أ أو إ أو ـٔ.", `حرف المد هنا ${w.letter}.`], why: w.type === "tabii" ? "مفيش همزة، فمفيش سبب للمد الزيادة." : "فيه همزة جنب حرف المد." },
            { step: "where", icon: "📍", title: "فين الهمزة؟", form: "mcq", dir: "rtl", keepOrder: true,
              q: "فين الهمزة من حرف المد؟", answer: POS[w.type], choices: posChoices(w.type),
              hints: ["قبل حرف المد ولا بعده؟", "ونفس الكلمة ولا كلمة تانية؟"], why: `${POS[w.type]}.` },
            { step: "name", icon: "🏷️", title: "سمّي المد", form: "mcq", dir: "rtl", keepOrder: true,
              q: `${POS[w.type]}. يبقى اسم المد؟`, answer: NAMES[w.type], choices: typeChoices(w.type),
              hints: ["كل مكان للهمزة ليه اسم.", RULE[w.type] + "."], why: `${NAMES[w.type]}: ${RULE[w.type]}.` },
          ],
          contrast: [
            { step: "example", icon: "📖", title: "مثال قريب", form: "mcq", dir: "rtl", keepOrder: true,
              q: `في ${Y.t} (${NAMES[Y.type]}): فين الهمزة؟`, answer: POS[Y.type], choices: posChoices(Y.type),
              hints: [`${NAMES[Y.type]}: ${RULE[Y.type]}.`, "شوف قبل حرف المد ولا بعده، ونفس الكلمة ولا لأ."], why: `${POS[Y.type]}.` },
            { step: "ours", icon: "🔎", title: "وفي كلمتنا؟", form: "mcq", dir: "rtl", keepOrder: true,
              q: `وفي ${w.t}: فين الهمزة؟`, answer: POS[w.type], choices: posChoices(w.type),
              hints: ["قارن بمكان الهمزة في المثال.", `حرف المد هنا ${w.letter}.`], why: `${POS[w.type]}.` },
            { step: "compare", icon: "⚖️", title: "نفس النوع؟", form: "mcq", dir: "rtl", keepOrder: true,
              q: `المد في ${w.t} نفس نوع المد في ${Y.t}؟`, answer: "لأ، مختلف لأن مكان الهمزة (أو وجودها) مختلف",
              choices: [{ text: "لأ، مختلف لأن مكان الهمزة (أو وجودها) مختلف" }, { text: "أيوه، لأن الاتنين فيهم حرف مد", err: ERR_POS }, { text: "أيوه، لأن الاتنين فيهم همزة", err: ERR_PAIR }],
              hints: ["قارن مكان الهمزة في الكلمتين.", "مكانها مختلف."], why: `${NAMES[w.type]} غير ${NAMES[Y.type]}: مكان الهمزة هو اللي بيفرّق.` },
          ],
        },
      };
    },
  };
})();
