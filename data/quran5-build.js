// منهج القرآن الكريم لأسلم (خامسة ابتدائي الأزهري، ترم أول): كل آيات الفرقان والشعراء والنمل والقصص بعد الفواتح، متقسمة دروس من ١٠ آيات.
// النص بيتحمّل من data/quran5-25..28.js (منسوخ حرفيًا من مصدر القرآن الموثّق quran.ai، حفص). الأسئلة بتتولّد من النص نفسه، مفيش آية من الذاكرة.
// شكل الأسئلة بيحاكي امتحان المعاهد الأزهرية: «أكمل الآية»، و«الآية اللي بعدها»، و«من أي سورة؟».
(function () {
  const bank = (window.BANKS || {})["aslam-furqan"];
  const T = window.QURAN5;
  if (!bank || !T || !T[25] || !T[26] || !T[27] || !T[28]) return;

  const SURAHS = [
    { no: 25, name: "الفرقان", open: 10 },
    { no: 26, name: "الشعراء", open: 11 },
    { no: 27, name: "النمل", open: 12 },
    { no: 28, name: "القصص", open: 13 },
  ];
  const NAMES = SURAHS.map((s) => s.name);
  const SRC = "نص المصحف (حفص) من quran.ai، والأسئلة متولّدة من النص";
  const letters = /[ء-ي]/;
  const plain = (s) => s.replace(/[ً-ٰٟۖ-ۭـ]/g, "");
  const words = (t) => t.split(/\s+/).filter((w) => letters.test(w));
  const head = (t, n) => { const w = words(t); return w.slice(0, n).join(" ") + (w.length > n ? " …" : ""); };
  const AR = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  const byTile = (a, b) => (a < b ? 1 : -1);
  const uniqBy = (arr, key) => { const seen = new Set(); return arr.filter((x) => { const k = key(x); if (seen.has(k)) return false; seen.add(k); return true; }); };

  // كل نصوص الأربع سور للمقارنة (عشان نعرف الآية المكررة بين سورتين)
  const allPlain = [];
  SURAHS.forEach((s) => Object.keys(T[s.no]).forEach((k) => allPlain.push([s.no, +k, plain(T[s.no][k])])));
  const isUnique = (no, k) => allPlain.filter((x) => x[2] === plain(T[no][k])).length === 1;

  let n = 0;
  const Q = [];
  const push = (skill, form, prompt, pool, answer, explain) => {
    n += 1;
    const q = { id: `fq3-${String(n).padStart(4, "0")}`, skill, form, prompt, answer, explain, answerNote: SRC };
    if (form === "fill") q.tiles = pool; else q.choices = pool;
    Q.push(q);
  };
  const pickFrom = (arr, start, count) => {
    const out = [];
    for (let i = 0; i < arr.length && out.length < count; i++) out.push(arr[(start + i) % arr.length]);
    return out;
  };

  const skills = [];
  SURAHS.forEach((s) => {
    const total = Object.keys(T[s.no]).length;
    // قسّم الباقي بعد الفواتح لدروس من ١٠ آيات، وآخر درس يبلع الفضلة لو أقل من ٤ آيات
    const ranges = [];
    for (let from = s.open + 1; from <= total; from += 10) ranges.push([from, Math.min(total, from + 9)]);
    if (ranges.length > 1 && ranges[ranges.length - 1][1] - ranges[ranges.length - 1][0] + 1 < 4) {
      const last = ranges.pop(); ranges[ranges.length - 1][1] = last[1];
    }
    ranges.forEach(([from, to]) => {
      const id = `fq-f-${s.no}-${from}`;
      const keys = []; for (let k = from; k <= to; k++) keys.push(k);
      skills.push({
        id, unit: `تكملة سورة ${s.name}`, name: `${s.name} ${AR(from)}–${AR(to)}`,
        lesson: { title: `سورة ${s.name}: الآيات ${AR(from)}–${AR(to)}`, points: keys.map((k) => `﴿${T[s.no][k]}﴾ (${AR(k)})`) },
      });
      // أكمل الآية بكلمتها الأخيرة
      const pool = keys.concat([from - 1]).filter((k) => T[s.no][k]);
      const lastOf = (k) => words(T[s.no][k]).slice(-1)[0];
      keys.forEach((k, i) => {
        const w = words(T[s.no][k]);
        if (w.length < 4) return;
        const ans = w[w.length - 1];
        const cands = uniqBy(pool.filter((x) => x !== k).map(lastOf).filter((x) => plain(x) !== plain(ans)), plain);
        if (cands.length < 2) return;
        const dist = pickFrom(cands, i, 2);
        push(id, "fill", `سورة ${s.name} الآية ${AR(k)}: ${w.slice(0, -1).join(" ")} ___`, [ans].concat(dist).sort(byTile), ans,
          `الآية ${AR(k)} من سورة ${s.name}: ﴿${T[s.no][k]}﴾`);
      });
      // الآية اللي بعدها (برقمها، عشان الآيات المكررة ماتلخبطش)
      keys.forEach((k, i) => {
        const prev = k - 1;
        if (!T[s.no][prev]) return;
        const ans = head(T[s.no][k], 6);
        const cands = uniqBy(pool.filter((x) => x !== k && x !== prev).map((x) => head(T[s.no][x], 6)).filter((x) => plain(x) !== plain(ans)), plain);
        if (cands.length < 2) return;
        const dist = pickFrom(cands, i, 2);
        push(id, "mcq", `سورة ${s.name}: الآية ${AR(prev)} هي «${head(T[s.no][prev], 6)}». الآية رقم ${AR(k)} هي:`, [ans].concat(dist).sort(byTile), ans,
          `الآية ${AR(k)} من سورة ${s.name}: ﴿${T[s.no][k]}﴾`);
      });
    });
    // من أي سورة؟ (آية من كل 3 آيات، من غير الفواتح اللي اتغطت، ومن غير المكرر بين السور)
    Object.keys(T[s.no]).map(Number).filter((k) => k > s.open && words(T[s.no][k]).length >= 5 && isUnique(s.no, k) && k % 3 === 0).forEach((k) => {
      push("fq-s-which", "mcq", `«${head(T[s.no][k], 8)}» من سورة:`, NAMES.slice(), s.name, `الآية ${AR(k)} من سورة ${s.name}.`);
    });
  });

  // قصيدة الامتحان: «اكتب من أول سورة ... إلى قوله تعالى ...» كأسئلة اختيار على نهاية الآيات الأولى
  const ENDS = [
    [25, 3, "ولا يملكون موتًا ولا حياة ولا نشورًا"],
    [28, 5, "ونجعلهم أئمة ونجعلهم الوارثين"],
  ];
  ENDS.forEach(([no, k, label]) => {
    const s = SURAHS.find((x) => x.no === no);
    const wrong = NAMES.filter((x) => x !== s.name);
    push("fq-s-which", "mcq", `السورة اللي بتبدأ آياتها الأولى لحد «${label}» هي سورة:`, [s.name].concat(wrong.slice(0, 2)).sort(byTile), s.name,
      `الآية ${AR(k)} من سورة ${s.name}: ﴿${T[no][k]}﴾ — وده من الأسئلة اللي بتتكرر في نماذج الامتحان.`);
  });

  bank.skills = bank.skills.concat(skills);
  bank.questions = bank.questions.concat(Q);
  bank.sourceFile += " + كل آيات الفرقان والشعراء والنمل والقصص (quran.ai)";
})();
