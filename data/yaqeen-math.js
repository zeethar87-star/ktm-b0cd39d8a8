// بنك يقين — رياضيات 2 ابتدائي ت1 (كتاب المدرسة إنجليزي، 9 فصول، 41 درس). رقم الصفحة = رقم صفحة الـ PDF (مش المطبوع).
// المصادر: «1 كتاب المدرسة - رياضيات 2ب - ت1.pdf» (sb)، «2 كتاب التقييمات - رياضيات 2ب - ت1.pdf» (ass)،
// «3 حل التقييمات - رياضيات 2ب - ت1.pdf» (sol). صفحة الحل N = صفحة التقييمات N+2.
// الحساب: الإجابة والشرح والاختيارات الغلط بتتحسب بالكود من نفس الأرقام (calc)، واتراجعت على كتاب الحل لما يكون فيه.
// الأسئلة اللي مالهاش حل في كتاب الحل عليها answerNote: "إجابة محسوبة".
window.BANKS = window.BANKS || {};
(function () {
  const COMPUTED = "إجابة محسوبة";
  const PLACES = ["Ones", "Tens", "Hundreds", "Thousands"];
  const digits = (n) => String(n).split("").reverse().map(Number);
  const questions = [];
  const count = {};

  // الإجابة بتلف مكانها بين الاختيارات عشان ماتبقاش دايمًا الأولى
  function arrange(ans, wrong, k) {
    const arr = wrong.filter((w) => String(w) !== String(ans)).slice(0, 2).map(String);
    arr.splice(k % (arr.length + 1), 0, String(ans));
    return arr;
  }

  function push(skill, form, prompt, ans, wrong, explain, src, extra) {
    count[skill] = (count[skill] || 0) + 1;
    const k = count[skill];
    const q = { id: `${skill}-${String(k).padStart(2, "0")}`, skill, form, prompt };
    const opts = arrange(ans, wrong, k);
    if (form === "mcq") q.choices = opts;
    else q.tiles = opts;
    q.answer = String(ans);
    q.explain = explain;
    q.page = src[0];
    q.pageBook = src[1] || "ass";
    if (src[2]) { q.answerPage = src[2]; q.answerBook = "sol"; } else q.answerNote = COMPUTED;
    questions.push(Object.assign(q, extra || {}));
  }

  // سؤال يدوي
  const Q = (skill, form, prompt, ans, wrong, explain, src, extra) => push(skill, form, prompt, ans, wrong, explain, src, extra);

  // شرح الجمع خانة خانة
  function explainAdd(a, b) {
    const A = digits(a), B = digits(b), n = Math.max(A.length, B.length);
    const steps = [];
    let carry = 0;
    for (let i = 0; i < n; i++) {
      const parts = [A[i], B[i]].filter((d) => d !== undefined);
      if (carry) parts.push(1);
      const s = parts.reduce((x, y) => x + y, 0);
      let t = parts.length === 1 ? `${PLACES[i]}: bring down ${s}` : `${PLACES[i]}: ${parts.join(" + ")} = ${s}`;
      if (s >= 10 && i < n - 1) t += `, write ${s % 10}, carry 1`;
      steps.push(t);
      carry = s >= 10 ? 1 : 0;
    }
    return `${steps.join(". ")}. So ${a} + ${b} = ${a + b}.`;
  }

  // شرح الطرح خانة خانة (مع «الاستلاف»)
  function explainSub(a, b) {
    const A = digits(a), B = digits(b);
    const steps = [];
    for (let i = 0; i < A.length; i++) {
      const db = B[i] || 0;
      let t = "";
      if (A[i] < db) {
        let j = i + 1;
        while (A[j] === 0) j++;
        A[j] -= 1;
        for (let m = j - 1; m > i; m--) A[m] = 9;
        A[i] += 10;
        // الخانة اللي جنبها صفر: نفك من اللي بعدها الأول (مية = ١٠ عشرات)، وبعدين ناخد واحد
        t = j > i + 1
          ? ` (the ${PLACES[i + 1].toLowerCase()} are 0: take 1 from the ${PLACES[j].toLowerCase()} first = 10 ${PLACES[j - 1].toLowerCase()}, then take 1 ${PLACES[i + 1].toLowerCase().replace(/s$/, "")})`
          : ` (take 1 from the ${PLACES[i + 1].toLowerCase()})`;
      }
      if (B[i] === undefined && i > 0) {
        if (A[i] > 0 || i < A.length - 1) steps.push(`${PLACES[i]}: bring down ${A[i]}`);
        continue;
      }
      steps.push(`${PLACES[i]}: ${A[i]} − ${db} = ${A[i] - db}${t}`);
    }
    return `${steps.join(". ")}. So ${a} − ${b} = ${a - b}.`;
  }

  // أشهر غلطة: الجمع من غير «شيل»، والطرح الصغير من الكبير
  function noCarry(a, b) {
    const A = digits(a), B = digits(b), n = Math.max(A.length, B.length);
    let r = "";
    for (let i = 0; i < n; i++) r = String(((A[i] || 0) + (B[i] || 0)) % 10) + r;
    return Number(r);
  }
  function smallFromBig(a, b) {
    const A = digits(a), B = digits(b);
    let r = "";
    for (let i = 0; i < A.length; i++) r = String(Math.abs(A[i] - (B[i] || 0))) + r;
    return Number(r);
  }

  // سؤال حساب: الإجابة بتتحسب من الأرقام. src = [صفحة، كتاب، صفحة الحل]
  function calc(skill, a, op, b, src, o) {
    o = o || {};
    const r = op === "+" ? a + b : a - b;
    const k = (count[skill] || 0) + 1;
    const form = o.form || (k % 2 ? "mcq" : "fill");
    const mistake = op === "+" ? noCarry(a, b) : smallFromBig(a, b);
    const wrong = (o.wrong || [mistake, r + 10, r - 10, r + 1, r - 1]).filter((w) => w >= 0 && w !== r);
    const sign = op === "+" ? "+" : "−";
    const prompt = o.text || `${a} ${sign} ${b} = ${form === "mcq" ? "?" : "___"}`;
    const unit = o.unit ? ` ${o.unit}` : "";
    let explain = op === "+" ? explainAdd(a, b) : explainSub(a, b);
    if (o.text) explain = `${a} ${sign} ${b} = ${r}${unit}. ` + explain;
    push(skill, form, prompt, r, [...new Set(wrong)], explain, src, o.extra);
  }

  const skills = [];
  const S = (id, unit, name, title, points, example, page) =>
    skills.push({ id, unit, name, lesson: { title, points, example, page, pageBook: "sb" } });

  // ═══════════ Chapter 1: Graphs and Charts ═══════════
  const U1 = "Chapter 1: Graphs and Charts";
  S("m2-1-1", U1, "الرسم البياني والجدول", "1-1 Graphs and Charts", [
    "Put a mark on each thing you count.",
    "Draw one ○ for each thing.",
    "Start the ○ from the bottom.",
    "A graph shows more or less.",
    "A chart shows how many.",
  ], "Car: 9 pictures → 9 ○ in the graph → write 9 in the chart.", 8);
  Q("m2-1-1", "mcq", "In a graph, we draw the ○ from the …", "bottom", ["top", "middle"], "We start from the bottom and go up.", [8, "sb"]);
  Q("m2-1-1", "fill", "There are 9 cars. How many ○ do we draw for Car?", 9, [8, 10], "One ○ for each car: 9 cars → 9 ○.", [4, "ass", 2]);
  Q("m2-1-1", "mcq", "How many tomatoes?", 8, [7, 9], "Count them one by one: 8 tomatoes.", [4, "ass", 2], { picture: "🍅🍅🍅🍅🍅🍅🍅🍅" });
  Q("m2-1-1", "fill", "How many corn?", 9, [8, 7], "Count them one by one: 9 corn.", [4, "ass", 2], { picture: "🌽🌽🌽🌽🌽🌽🌽🌽🌽" });
  Q("m2-1-1", "mcq", "How many camels?", 4, [3, 5], "Count them: 4 camels.", [5, "ass", 3], { picture: "🐫🐫🐫🐫" });
  Q("m2-1-1", "fill", "How many trains?", 3, [2, 4], "Count them: 3 trains.", [4, "ass", 2], { picture: "🚆🚆🚆" });
  Q("m2-1-1", "mcq", "We put a mark on each picture. Why?", "So we don't count it twice", ["To color it", "To make it big"], "The mark tells us: this one is counted.", [8, "sb"]);
  calc("m2-1-1", 8, "+", 6, [9, "sb"], { text: "Car 8, Motorcycle 6, Train 4, Airplane 5, Boat 4. Car + Motorcycle = ___", form: "fill" });

  S("m2-1-2", U1, "قراءة الرسم البياني والجدول", "1-2 Let's Read Graphs and Charts", [
    "Graph: you see more or less fast.",
    "Chart: you see the exact number.",
    "Most = the tallest line of ○.",
    "Fewest = the shortest line of ○.",
    "How many more? Subtract.",
  ], "Dog 6, Cat 3 → 6 + 3 = 9 animals.", 12);
  const COLORS = "Red 5, Blue 10, Yellow 4, Green 5, Purple 1.";
  Q("m2-1-2", "mcq", `Favorite colors: ${COLORS} Which color is liked the most?`, "Blue", ["Red", "Yellow"], "Blue has 10. 10 is the biggest number.", [6, "ass", 4]);
  Q("m2-1-2", "fill", `Favorite colors: ${COLORS} Which color is liked the least?`, "Purple", ["Yellow", "Green"], "Purple has 1. 1 is the smallest number.", [6, "ass", 4]);
  Q("m2-1-2", "mcq", `Favorite colors: ${COLORS} How many more like Blue than Red?`, 5, [15, 4], "Blue 10 − Red 5 = 5.", [6, "ass", 4]);
  Q("m2-1-2", "fill", `Favorite colors: ${COLORS} Blue + Yellow = ___`, 14, [13, 15], "10 + 4 = 14 friends.", [6, "ass", 4]);
  const FRUITS = "Banana 4, Strawberry 5, Orange 7, Grape 6, Apple 5.";
  Q("m2-1-2", "mcq", `Favorite fruits: ${FRUITS} Which fruit is liked the most?`, "Orange", ["Grape", "Apple"], "Orange has 7. 7 is the biggest number.", [7, "ass", 5]);
  Q("m2-1-2", "fill", `Favorite fruits: ${FRUITS} Banana + Grape = ___`, 10, [11, 9], "4 + 6 = 10.", [7, "ass", 5]);
  Q("m2-1-2", "mcq", `Favorite fruits: ${FRUITS} Which two have the same number?`, "Strawberry and Apple", ["Banana and Grape", "Orange and Apple"], "Strawberry 5 and Apple 5. Both are 5.", [7, "ass", 5]);
  Q("m2-1-2", "mcq", "Trip: Zoo 2, Pyramid 5, Museum 3. How many friends in all?", 10, [9, 8], "2 + 5 + 3 = 10 friends.", [7, "ass", 5]);
  Q("m2-1-2", "fill", "Trip: Zoo 2, Pyramid 5, Museum 3. Pyramid − Museum = ___", 2, [3, 8], "5 − 3 = 2.", [7, "ass", 5]);

  S("m2-1-3", U1, "مقارنة رسمين بيانيين", "1-3 Let's Compare Graphs", [
    "Look at two graphs side by side.",
    "Find the most in each graph.",
    "Find what is the same in both.",
    "Find the difference: subtract.",
  ], "Boys: 5 in Class 1, 3 in Class 2 → 2 more in Class 1.", 16);
  const G1 = "Group 1: Strawberry 6, Orange 6, Apple 7, Banana 6.";
  const G2 = "Group 2: Strawberry 6, Orange 4, Apple 5, Banana 7.";
  Q("m2-1-3", "mcq", `${G1} Which fruit is the most?`, "Apple", ["Orange", "Banana"], "Apple has 7. The others have 6.", [8, "ass", 6]);
  Q("m2-1-3", "fill", `${G2} Which fruit is the most?`, "Banana", ["Apple", "Orange"], "Banana has 7. 7 is the biggest.", [8, "ass", 6]);
  Q("m2-1-3", "mcq", `${G1} ${G2} Which fruit is the same in both?`, "Strawberry", ["Orange", "Apple"], "Strawberry is 6 in both groups.", [8, "ass", 6]);
  Q("m2-1-3", "fill", "Orange: 6 in Group 1, 4 in Group 2. The difference is ___", 2, [10, 3], "6 − 4 = 2.", [8, "ass", 6]);
  const T1 = "Group 1: Pencil 7, Sharpener 3, Book 6, Eraser 4.";
  const T2 = "Group 2: Pencil 7, Sharpener 5, Book 4, Eraser 2.";
  Q("m2-1-3", "mcq", `${T1} Which tool is used the least?`, "Sharpener", ["Eraser", "Book"], "Sharpener has 3. 3 is the smallest.", [8, "ass", 7]);
  Q("m2-1-3", "fill", `${T2} Which tool is used the least?`, "Eraser", ["Sharpener", "Book"], "Eraser has 2. 2 is the smallest.", [8, "ass", 7]);
  Q("m2-1-3", "mcq", "Sharpeners: 3 in Group 1, 5 in Group 2. How many in all?", 8, [2, 7], "3 + 5 = 8 sharpeners.", [9, "ass", 7]);
  Q("m2-1-3", "fill", "Books: 6 in Group 1, 4 in Group 2. The difference is ___", 2, [10, 3], "6 − 4 = 2 books.", [9, "ass", 7]);

  // ═══════════ Chapter 2: Vertical Addition ═══════════
  const U2 = "Chapter 2: Vertical Addition";
  S("m2-2-1", U2, "الجمع الرأسي (1)", "2-1 Vertical Addition (Part 1)", [
    "Write ones under ones.",
    "Write tens under tens.",
    "Add the ones first.",
    "Then add the tens.",
  ], "42 + 15: ones 2 + 5 = 7, tens 4 + 1 = 5 → 57.", 20);
  calc("m2-2-1", 77, "+", 22, [12, "ass", 10], { wrong: [98, 89] });
  calc("m2-2-1", 81, "+", 11, [12, "ass", 10], { wrong: [82, 93] });
  calc("m2-2-1", 34, "+", 32, [12, "ass", 10], { wrong: [56, 76] });
  calc("m2-2-1", 23, "+", 46, [12, "ass", 10], { wrong: [59, 79] });
  calc("m2-2-1", 34, "+", 53, [12, "ass", 10], { wrong: [77, 97] });
  calc("m2-2-1", 67, "+", 31, [12, "ass", 10], { wrong: [88, 97] });
  calc("m2-2-1", 25, "+", 12, [12, "ass", 10], { text: "You have 25 pounds. Dad gives you 12 more. How many pounds now?", unit: "pounds", wrong: [27, 47] });
  calc("m2-2-1", 33, "+", 26, [12, "ass", 10], { text: "Ahmed has 33 stickers. Sara has 26. How many in all?", unit: "stickers", wrong: [49, 69] });

  S("m2-2-2", U2, "الجمع الرأسي (2): رقمين + رقم واحد", "2-2 Vertical Addition (Part 2)", [
    "A 1-digit number goes under the ones.",
    "Add the ones first.",
    "Bring down the tens.",
  ], "34 + 5: write 5 under 4 → ones 4 + 5 = 9, tens 3 → 39.", 24);
  Q("m2-2-2", "mcq", "34 + 5: we write the 5 under the …", "ones", ["tens", "hundreds"], "A 1-digit number goes under the ones place.", [13, "ass", 11]);
  Q("m2-2-2", "fill", "A friend wrote 34 + 5 = 84. That is wrong. The right answer is ___", 39, [84, 38], "5 goes under the ones: 4 + 5 = 9, tens 3 → 39.", [13, "ass", 11]);
  calc("m2-2-2", 7, "+", 21, [13, "ass", 11], { wrong: [91, 29] });
  calc("m2-2-2", 40, "+", 6, [13, "ass", 11], { wrong: [100, 47] });
  calc("m2-2-2", 5, "+", 34, [13, "ass", 11], { wrong: [84, 38] });
  calc("m2-2-2", 60, "+", 9, [13, "ass", 11], { wrong: [150, 70] });
  calc("m2-2-2", 6, "+", 42, [15, "ass", 13], { wrong: [102, 47] });
  calc("m2-2-2", 32, "+", 5, [24, "sb"], { wrong: [82, 36] });

  S("m2-2-3", U2, "الجمع الرأسي (3): الشيل", "2-3 Vertical Addition (Part 3)", [
    "Add the ones first.",
    "Ones 10 or more? Carry 1 to the tens.",
    "Add the tens, and the 1 you carried.",
  ], "26 + 17: ones 6 + 7 = 13 → write 3, carry 1. Tens 2 + 1 + 1 = 4 → 43.", 26);
  calc("m2-2-3", 34, "+", 38, [14, "ass", 12]);
  calc("m2-2-3", 25, "+", 46, [14, "ass", 12]);
  calc("m2-2-3", 29, "+", 38, [14, "ass", 12]);
  calc("m2-2-3", 26, "+", 17, [26, "sb"]);
  calc("m2-2-3", 22, "+", 29, [16, "ass", 14]);
  calc("m2-2-3", 22, "+", 19, [16, "ass", 14], { text: "22 boys and 19 girls. How many pupils?", unit: "pupils" });
  calc("m2-2-3", 25, "+", 37, [14, "ass", 12], { text: "Samer has 25 stickers. He gets 37 more. How many now?", unit: "stickers" });
  Q("m2-2-3", "mcq", "32 + 48: ones 2 + 8 = 10. Where do we write the 1?", "Above the tens", ["Under the ones", "We don't write it"], "We carry 1 to the tens. 32 + 48 = 80.", [14, "ass", 12]);

  S("m2-2-4", U2, "الجمع الرأسي (4): الآحاد صفر", "2-4 Vertical Addition (Part 4)", [
    "If the ones make 10, write 0 in the ones.",
    "Carry 1 to the tens.",
    "Don't write 10 in the ones!",
  ], "16 + 24: ones 6 + 4 = 10 → write 0, carry 1. Tens 1 + 2 + 1 = 4 → 40.", 28);
  Q("m2-2-4", "mcq", "Ibrahim wrote 16 + 34 = 410. The right answer is …", 50, [410, 40], "Ones 6 + 4 = 10: write 0, carry 1. Tens 1 + 3 + 1 = 5 → 50.", [16, "ass", 14]);
  calc("m2-2-4", 18, "+", 52, [16, "ass", 14], { wrong: [60, 610] });
  calc("m2-2-4", 55, "+", 25, [16, "ass", 14], { wrong: [70, 710] });
  calc("m2-2-4", 61, "+", 29, [16, "ass", 14], { wrong: [80, 810] });
  calc("m2-2-4", 8, "+", 12, [16, "ass", 14], { text: "Ahmed is 8. How old will he be after 12 years?", unit: "years", wrong: [10, 110] });
  calc("m2-2-4", 16, "+", 24, [28, "sb"], { wrong: [30, 310] });
  calc("m2-2-4", 45, "+", 35, [17, "ass", 15], { text: "Salma gives 45 pounds. Tarek gives 35. How much in all?", unit: "pounds", wrong: [70, 710] });

  S("m2-2-5", U2, "الجمع الرأسي (5): تبديل الأعداد", "2-5 Vertical Addition (Part 5)", [
    "Change the order: the answer is the same.",
    "13 + 18 = 18 + 13.",
    "Use it to check your answer.",
  ], "13 + 18 = 31 and 18 + 13 = 31.", 30);
  Q("m2-2-5", "mcq", "23 + 67 = ___ + 23", 67, [23, 90], "Change the order, the answer is the same: 23 + 67 = 67 + 23.", [17, "ass", 15]);
  Q("m2-2-5", "fill", "79 + ___ = 14 + 79", 14, [79, 93], "Same numbers, different order: 79 + 14 = 14 + 79.", [18, "ass", 16]);
  Q("m2-2-5", "mcq", "78 + ___ = 12 + 78", 12, [78, 90], "Same numbers, different order: 78 + 12 = 12 + 78.", [18, "ass", 16]);
  Q("m2-2-5", "fill", "29 + ___ = 64 + 29", 64, [29, 93], "Same numbers, different order: 29 + 64 = 64 + 29.", [19, "ass", 17]);
  Q("m2-2-5", "mcq", "43 + 7 = 50. Which one is also 50, without adding?", "7 + 43", ["7 + 34", "70 + 43"], "7 + 43 has the same numbers. So it is 50.", [17, "ass", 15]);
  Q("m2-2-5", "fill", "Pen + notebook = 30 pounds. Notebook + pen = ___ pounds", 30, [3, 60], "The order changes, the total stays 30.", [17, "ass", 15]);
  calc("m2-2-5", 33, "+", 39, [18, "ass", 16], { text: "33 Arabic books and 39 math books. How many books?", unit: "books" });
  calc("m2-2-5", 47, "+", 3, [18, "ass", 16], { text: "Osama picked 47 apples. Haitham picked 3. How many apples?", unit: "apples", wrong: [40, 77] });

  // ═══════════ Chapter 3: Vertical Subtraction ═══════════
  const U3 = "Chapter 3: Vertical Subtraction";
  S("m2-3-1", U3, "الطرح الرأسي (1)", "3-1 Vertical Subtraction (Part 1)", [
    "Write ones under ones, tens under tens.",
    "Subtract the ones first.",
    "Then subtract the tens.",
    "How many are left? Subtract.",
  ], "48 − 13: ones 8 − 3 = 5, tens 4 − 1 = 3 → 35.", 34);
  calc("m2-3-1", 77, "−", 22, [20, "ass", 18], { wrong: [99, 45] });
  calc("m2-3-1", 87, "−", 17, [20, "ass", 18], { wrong: [60, 104] });
  calc("m2-3-1", 57, "−", 32, [20, "ass", 18], { wrong: [35, 89] });
  calc("m2-3-1", 46, "−", 23, [20, "ass", 18], { wrong: [69, 13] });
  calc("m2-3-1", 84, "−", 53, [20, "ass", 18], { wrong: [137, 41] });
  calc("m2-3-1", 67, "−", 31, [20, "ass", 18], { wrong: [98, 46] });
  calc("m2-3-1", 25, "−", 12, [20, "ass", 18], { text: "You had 25 pounds. You spent 12. How many are left?", unit: "pounds", wrong: [37, 23] });
  calc("m2-3-1", 37, "−", 12, [20, "ass", 18], { text: "Notebook 37 pounds, pen 12 pounds. How much more is the notebook?", unit: "pounds", wrong: [49, 35] });

  S("m2-3-2", U3, "الطرح الرأسي (2)", "3-2 Vertical Subtraction (Part 2)", [
    "A 1-digit number goes under the ones.",
    "Ones answer is 0? Write 0.",
    "Tens answer is 0? Don't write it.",
  ], "38 − 36: ones 8 − 6 = 2, tens 3 − 3 = 0 → 2 (not 02).", 38);
  calc("m2-3-2", 35, "−", 3, [21, "ass", 19], { wrong: [5, 38] });
  calc("m2-3-2", 45, "−", 25, [21, "ass", 19], { wrong: [2, 30] });
  calc("m2-3-2", 49, "−", 45, [21, "ass", 19], { wrong: [40, 14] });
  calc("m2-3-2", 46, "−", 5, [21, "ass", 19], { wrong: [4, 51] });
  calc("m2-3-2", 56, "−", 6, [21, "ass", 19], { wrong: [5, 60] });
  calc("m2-3-2", 94, "−", 24, [21, "ass", 19], { wrong: [7, 80] });
  calc("m2-3-2", 95, "−", 92, [21, "ass", 19], { wrong: [30, 13] });
  Q("m2-3-2", "mcq", "38 − 36: tens 3 − 3 = 0. What do we write in the tens?", "Nothing", ["0", "3"], "If the tens answer is 0, we don't write it. 38 − 36 = 2.", [38, "sb"]);

  S("m2-3-3", U3, "الطرح الرأسي (3): الاستلاف", "3-3 Vertical Subtraction (Part 3)", [
    "Can't subtract the ones? Take 1 ten.",
    "1 ten = 10 ones.",
    "The tens digit gets 1 smaller.",
  ], "32 − 15: 2 − 5 can't. Take 1 ten: 12 − 5 = 7. Tens 2 − 1 = 1 → 17.", 42);
  calc("m2-3-3", 34, "−", 19, [22, "ass", 20], { wrong: [25, 5] });
  calc("m2-3-3", 90, "−", 49, [22, "ass", 20], { wrong: [59, 31] });
  calc("m2-3-3", 51, "−", 36, [22, "ass", 20], { wrong: [25, 5] });
  calc("m2-3-3", 84, "−", 57, [22, "ass", 20], { wrong: [33, 17] });
  calc("m2-3-3", 34, "−", 17, [22, "ass", 20], { wrong: [23, 7] });
  calc("m2-3-3", 53, "−", 29, [23, "ass", 21], { wrong: [36, 14] });
  calc("m2-3-3", 54, "−", 38, [22, "ass", 20], { text: "The bus has 54 seats. 38 people sit. How many seats are empty?", unit: "seats", wrong: [24, 6] });
  Q("m2-3-3", "mcq", "A friend wrote 67 − 49 = 28. The right answer is …", 18, [28, 22], "7 − 9 can't. Take 1 ten: 17 − 9 = 8. Tens 5 − 4 = 1 → 18.", [22, "ass", 20]);

  S("m2-3-4", U3, "الطرح الرأسي (4)", "3-4 Vertical Subtraction (Part 4)", [
    "Can't subtract the ones? Take 1 ten.",
    "A 1-digit number goes under the ones.",
    "Tens answer is 0? Don't write it.",
  ], "54 − 6: 4 − 6 can't. Take 1 ten: 14 − 6 = 8. Tens 4 → 48.", 46);
  calc("m2-3-4", 40, "−", 8, [24, "ass", 22], { wrong: [48, 42] });
  calc("m2-3-4", 47, "−", 19, [24, "ass", 22], { wrong: [32, 38] });
  calc("m2-3-4", 80, "−", 28, [24, "ass", 22], { wrong: [68, 62] });
  calc("m2-3-4", 83, "−", 65, [24, "ass", 22], { wrong: [22, 28] });
  calc("m2-3-4", 54, "−", 6, [46, "sb"], { wrong: [52, 58] });
  calc("m2-3-4", 54, "−", 46, [46, "sb"], { wrong: [12, 18] });
  calc("m2-3-4", 40, "−", 15, [24, "ass", 22], { text: "Ghada trained 40 minutes. Sahar trained 15. How many more minutes?", unit: "minutes", wrong: [35, 55] });

  S("m2-3-5", U3, "العلاقة بين الطرح والجمع", "3-5 Subtraction and Addition", [
    "Minuend − Subtrahend = Difference.",
    "Difference + Subtrahend = Minuend.",
    "Use addition to check subtraction.",
  ], "54 − 26 = 28. Check: 28 + 26 = 54. ✓", 48);
  Q("m2-3-5", "mcq", "To check 65 − 46 = 19, we do …", "19 + 46", ["65 + 46", "46 − 19"], "Difference + subtrahend = minuend: 19 + 46 = 65.", [25, "ass", 23]);
  calc("m2-3-5", 50, "−", 23, [25, "ass", 23], { text: "50 pupils. 23 are girls. How many boys?", unit: "boys", wrong: [33, 73] });
  Q("m2-3-5", "mcq", "Check 50 − 23 = 27. Which addition is right?", "27 + 23", ["27 + 50", "50 + 23"], "Difference + subtrahend: 27 + 23 = 50. Same as the first number. ✓", [25, "ass", 23]);
  calc("m2-3-5", 40, "−", 14, [26, "ass", 24], { text: "40 fish. 14 are black. How many are gold?", unit: "goldfish", wrong: [34, 36] });
  calc("m2-3-5", 50, "−", 24, [26, "ass", 24], { text: "50 fish. 24 are black. How many are gold?", unit: "goldfish", wrong: [34, 36] });
  calc("m2-3-5", 60, "−", 34, [27, "ass", 25], { text: "60 fish. 34 are black. How many are gold?", unit: "goldfish", wrong: [34, 36] });
  calc("m2-3-5", 41, "−", 13, [49, "sb"], { text: "41 people on the bus. 13 got off. How many are left?", unit: "people", form: "fill", wrong: [54, 32] });

  // ═══════════ Chapter 4: Time and Duration ═══════════
  const U4 = "Chapter 4: Time and Duration";
  S("m2-4-1", U4, "الوقت والمدة (1)", "4-1 Time and Duration (Part 1)", [
    "Duration = the time between two times.",
    "Long hand moves 1 small mark = 1 minute.",
    "Long hand goes all around = 1 hour.",
    "1 hour = 60 minutes.",
  ], "1 hour 20 minutes = 60 + 20 = 80 minutes.", 52);
  Q("m2-4-1", "mcq", "1 hour = ___ minutes", 60, [10, 100], "The long hand goes all around in 60 minutes.", [52, "sb"]);
  Q("m2-4-1", "fill", "1 hour and 15 minutes = ___ minutes", 75, [115, 65], "60 + 15 = 75 minutes.", [28, "ass", 26]);
  Q("m2-4-1", "mcq", "80 minutes = 1 hour and ___ minutes", 20, [80, 30], "80 − 60 = 20. So 1 hour and 20 minutes.", [28, "ass", 26]);
  Q("m2-4-1", "fill", "It is 6:00. What time is it after 30 minutes?", "6:30", ["6:15", "7:00"], "6:00 + 30 minutes = 6:30.", [28, "ass", 26]);
  Q("m2-4-1", "mcq", "It is 6:00. What time is it after 15 minutes?", "6:15", ["6:30", "7:15"], "6:00 + 15 minutes = 6:15.", [28, "ass", 26]);
  Q("m2-4-1", "fill", "1 hour and 45 minutes = ___ minutes", 105, [145, 95], "60 + 45 = 105 minutes.", [32, "ass", 30]);
  Q("m2-4-1", "mcq", "From 8:00 to 8:45. How long?", "45 minutes", ["8 minutes", "1 hour"], "The long hand moves from 12 to 9: 45 minutes.", [53, "sb"]);
  Q("m2-4-1", "fill", "100 minutes = 1 hour and ___ minutes", 40, [100, 10], "100 − 60 = 40. So 1 hour and 40 minutes.", [32, "ass", 30]);

  S("m2-4-2", U4, "الوقت والمدة (2): ص و م", "4-2 Time and Duration (Part 2)", [
    "Before 12 noon = AM.",
    "After 12 noon = PM.",
    "AM is 12 hours. PM is 12 hours.",
    "1 day = 24 hours.",
  ], "We go to school at 7:00 AM. We have dinner at 7:00 PM.", 56);
  Q("m2-4-2", "mcq", "1 day = ___ hours", 24, [12, 60], "12 hours AM + 12 hours PM = 24 hours.", [56, "sb"]);
  Q("m2-4-2", "fill", "We go to school at seven o'clock. That is 7:00 ___", "AM", ["PM"], "School is in the morning, before noon: AM.", [29, "ass", 27]);
  Q("m2-4-2", "mcq", "We have dinner at seven o'clock. That is 7:00 …", "PM", ["AM"], "Dinner is in the evening, after noon: PM.", [29, "ass", 27]);
  Q("m2-4-2", "fill", "Two hours before noon is ___", "10:00 AM", ["2:00 PM", "10:00 PM"], "Noon is 12:00. 2 hours before = 10:00 AM.", [29, "ass", 27]);
  Q("m2-4-2", "mcq", "The short hand goes all around one time in ___ hours.", 12, [24, 60], "The short hand goes around the clock in 12 hours.", [29, "ass", 27]);
  Q("m2-4-2", "fill", "You go to bed at nine o'clock. That is 9:00 ___", "PM", ["AM"], "Bed time is at night, after noon: PM.", [33, "ass", 31]);
  Q("m2-4-2", "mcq", "Three hours before noon is …", "9:00 AM", ["3:00 PM", "9:00 PM"], "Noon is 12:00. 3 hours before = 9:00 AM.", [32, "ass", 30]);
  Q("m2-4-2", "fill", "From 1:00 PM to 6:00 PM is ___ hours.", 5, [7, 6], "6 − 1 = 5 hours.", [57, "sb"]);

  // ═══════════ Chapter 5: Units of Length ═══════════
  const U5 = "Chapter 5: Units of Length";
  S("m2-5-1", U5, "وحدات الطول (1): السنتيمتر", "5-1 Units of Length (Part 1)", [
    "We measure length in centimeters.",
    "1 centimeter is written 1 cm.",
    "Start at 0 on the ruler.",
    "Not at 0? Count the cm marks.",
  ], "The tape goes from 0 to 5 → 5 cm.", 60);
  Q("m2-5-1", "mcq", "Centimeter is written …", "cm", ["mm", "L"], "Centimeter = cm.", [34, "ass", 32]);
  Q("m2-5-1", "fill", "A pencil starts at 1 and ends at 12 on the ruler. It is ___ cm.", 11, [12, 13], "12 − 1 = 11 cm.", [34, "ass", 32]);
  Q("m2-5-1", "mcq", "An 11 cm pen starts at 3 on the ruler. It ends at …", 14, [11, 8], "3 + 11 = 14.", [34, "ass", 32]);
  Q("m2-5-1", "fill", "A tape starts at 0 and ends at 7. It is ___ cm.", 7, [8, 6], "Start at 0, end at 7 → 7 cm.", [61, "sb"]);
  Q("m2-5-1", "mcq", "A line starts at 2 and ends at 9. How long is it?", "7 cm", ["9 cm", "11 cm"], "9 − 2 = 7 cm.", [60, "sb"]);
  Q("m2-5-1", "fill", "Which is longest? ___", "9 cm", ["5 cm", "8 cm"], "9 is the biggest number, so 9 cm is the longest.", [60, "sb"]);

  S("m2-5-2", U5, "وحدات الطول (2): المليمتر", "5-2 Units of Length (Part 2)", [
    "1 cm has 10 small parts.",
    "1 small part = 1 millimeter = 1 mm.",
    "1 cm = 10 mm.",
    "Long things: cm. Very thin things: mm.",
  ], "4 cm and 7 small parts = 4 cm 7 mm.", 62);
  Q("m2-5-2", "mcq", "1 cm = ___ mm", 10, [100, 1], "1 cm has 10 small parts. Each part is 1 mm.", [35, "ass", 33]);
  Q("m2-5-2", "fill", "We cut 1 cm into 10 parts. Each part is 1 ___", "mm", ["cm", "dL"], "One small part is 1 millimeter (mm).", [35, "ass", 33]);
  Q("m2-5-2", "mcq", "A book's length is measured in …", "cm", ["mm", "L"], "A book is long, so we use cm.", [35, "ass", 33]);
  Q("m2-5-2", "fill", "A book's thickness is measured in ___", "mm", ["cm", "L"], "The book is thin, so we use mm.", [35, "ass", 33]);
  Q("m2-5-2", "mcq", "A pencil is 13 …", "cm", ["mm", "L"], "13 mm is too short for a pencil. A pencil is 13 cm.", [62, "sb"]);
  Q("m2-5-2", "fill", "A notebook is 3 ___ thick.", "mm", ["cm", "dL"], "A notebook is thin: 3 mm.", [62, "sb"]);

  S("m2-5-3", U5, "وحدات الطول (3): تحويل cm وmm", "5-3 Units of Length (Part 3)", [
    "A straight line is called a line.",
    "1 cm = 10 mm.",
    "cm to mm: count 10 for each cm.",
    "mm to cm: make groups of 10.",
  ], "3 cm 2 mm = 30 mm + 2 mm = 32 mm.", 64);
  Q("m2-5-3", "mcq", "7 cm = ___ mm", 70, [7, 17], "Each cm is 10 mm: 7 cm = 70 mm.", [35, "ass", 33]);
  Q("m2-5-3", "fill", "60 mm = ___ cm", 6, [60, 16], "10 mm = 1 cm, so 60 mm = 6 cm.", [35, "ass", 33]);
  Q("m2-5-3", "mcq", "19 mm = 1 cm and ___ mm", 9, [19, 1], "19 mm = 10 mm + 9 mm = 1 cm 9 mm.", [35, "ass", 33]);
  Q("m2-5-3", "fill", "36 mm = 3 cm and ___ mm", 6, [36, 3], "36 mm = 30 mm + 6 mm = 3 cm 6 mm.", [35, "ass", 33]);
  Q("m2-5-3", "mcq", "5 cm and 4 mm = ___ mm", 54, [9, 45], "5 cm = 50 mm. 50 + 4 = 54 mm.", [36, "ass", 34]);
  Q("m2-5-3", "fill", "90 mm = ___ cm", 9, [90, 19], "90 mm = 9 groups of 10 = 9 cm.", [36, "ass", 34]);
  Q("m2-5-3", "mcq", "76 mm = 7 cm and ___ mm", 6, [76, 7], "76 mm = 70 mm + 6 mm = 7 cm 6 mm.", [36, "ass", 34]);
  Q("m2-5-3", "fill", "9 cm and 4 mm = ___ mm", 94, [13, 49], "9 cm = 90 mm. 90 + 4 = 94 mm.", [37, "ass", 35]);

  S("m2-5-4", U5, "رسم خط مستقيم", "5-4 How to Draw a Straight Line", [
    "1. Draw a starting point.",
    "2. Put the 0 of the ruler on it.",
    "3. Draw the ending point.",
    "4. Hold the ruler. Connect the two points.",
  ], "To draw 5 cm: start at 0, end at 5.", 66);
  Q("m2-5-4", "mcq", "To draw a line, first we draw the …", "starting point", ["ending point", "number 10"], "Step 1: draw a starting point.", [66, "sb"]);
  Q("m2-5-4", "fill", "Put the ___ of the ruler on the starting point.", 0, [1, 10], "Step 2: put the 0 mark on the starting point.", [66, "sb"]);
  Q("m2-5-4", "mcq", "To draw 6 cm, the ending point is at …", 6, [5, 7], "Start at 0, end at 6 → 6 cm.", [67, "sb"]);
  Q("m2-5-4", "fill", "Draw 80 mm. That is ___ cm.", 8, [80, 18], "80 mm = 8 cm. Start at 0, end at 8.", [37, "ass"]);
  Q("m2-5-4", "mcq", "Draw 56 mm. That is 5 cm and ___ mm.", 6, [56, 5], "56 mm = 50 mm + 6 mm = 5 cm 6 mm.", [37, "ass"]);
  Q("m2-5-4", "fill", "Draw 6 cm and 9 mm. That is ___ mm.", 69, [15, 96], "6 cm = 60 mm. 60 + 9 = 69 mm.", [37, "ass"]);
  Q("m2-5-4", "mcq", "Last step: hold the ruler and …", "connect the two points", ["draw a circle", "start again"], "Step 4: connect the two points with a line.", [66, "sb"]);

  S("m2-5-5", U5, "حساب الأطوال", "5-5 Calculating Lengths", [
    "Add or subtract the same units.",
    "cm with cm.",
    "mm with mm.",
  ], "4 cm + 3 cm 8 mm = 7 cm 8 mm.", 68);
  Q("m2-5-5", "mcq", "4 cm + 3 cm 8 mm = …", "7 cm 8 mm", ["7 cm 4 mm", "12 cm"], "cm: 4 + 3 = 7. mm: 8. → 7 cm 8 mm.", [68, "sb"]);
  Q("m2-5-5", "fill", "6 cm 5 mm − 2 mm = 6 cm ___ mm", 3, [7, 5], "mm with mm: 5 − 2 = 3. → 6 cm 3 mm.", [68, "sb"]);
  Q("m2-5-5", "mcq", "5 cm 6 mm + 2 cm 3 mm = …", "7 cm 9 mm", ["7 cm 3 mm", "8 cm 9 mm"], "cm: 5 + 2 = 7. mm: 6 + 3 = 9. → 7 cm 9 mm.", [38, "ass", 36]);
  Q("m2-5-5", "fill", "4 cm 6 mm + 3 cm 1 mm = 7 cm ___ mm", 7, [5, 9], "mm: 6 + 1 = 7. → 7 cm 7 mm.", [38, "ass", 36]);
  Q("m2-5-5", "mcq", "7 cm 9 mm and 7 cm 7 mm. The difference is …", "2 mm", ["2 cm", "16 mm"], "cm are the same. mm: 9 − 7 = 2 mm.", [38, "ass", 36]);
  Q("m2-5-5", "fill", "23 cm + 13 cm 3 mm = ___ cm 3 mm", 36, [10, 26], "cm: 23 + 13 = 36. → 36 cm 3 mm.", [38, "ass", 36]);
  Q("m2-5-5", "mcq", "18 cm 4 mm − 9 cm 3 mm = …", "9 cm 1 mm", ["9 cm 7 mm", "27 cm 7 mm"], "cm: 18 − 9 = 9. mm: 4 − 3 = 1. → 9 cm 1 mm.", [38, "ass", 36]);
  Q("m2-5-5", "fill", "22 cm 4 mm + 12 cm 3 mm = 34 cm ___ mm", 7, [1, 12], "mm: 4 + 3 = 7. → 34 cm 7 mm.", [38, "ass", 36]);

  // ═══════════ Chapter 6: Numbers Bigger than 100 ═══════════
  const U6 = "Chapter 6: Numbers Bigger than 100";
  S("m2-6-1", U6, "الأعداد الأكبر من 100 (1)", "6-1 Numbers Bigger than 100 (Part 1)", [
    "Two 100s make Two Hundred.",
    "Places: Hundreds, Tens, Ones.",
    "234 = 2 hundreds, 3 tens, 4 ones.",
    "We read it: two hundred thirty-four.",
  ], "Two Hundred Thirty-four = 234.", 72);
  Q("m2-6-1", "mcq", "Six hundred eighty-one = …", 681, [618, 186], "6 hundreds, 8 tens, 1 one → 681.", [40, "ass", 38]);
  Q("m2-6-1", "fill", "One hundred twenty-one = ___", 121, [112, 211], "1 hundred, 2 tens, 1 one → 121.", [40, "ass", 38]);
  Q("m2-6-1", "mcq", "In 234, the 2 is in the … place.", "Hundreds", ["Tens", "Ones"], "234: 2 hundreds, 3 tens, 4 ones.", [72, "sb"]);
  Q("m2-6-1", "fill", "1 hundred, 3 tens, 2 ones = ___", 132, [123, 321], "Hundreds 1, tens 3, ones 2 → 132.", [73, "sb"]);
  Q("m2-6-1", "mcq", "3 hundreds, 1 ten, 4 ones = …", 314, [341, 134], "Hundreds 3, tens 1, ones 4 → 314.", [73, "sb"]);
  Q("m2-6-1", "fill", "4 hundreds, 3 tens, 4 ones = ___", 434, [443, 344], "Hundreds 4, tens 3, ones 4 → 434.", [41, "ass", 39]);
  Q("m2-6-1", "mcq", "5 hundreds, 2 tens, 6 ones = …", 526, [625, 562], "Hundreds 5, tens 2, ones 6 → 526.", [41, "ass", 39]);
  Q("m2-6-1", "fill", "Five hundred twenty-four = ___", 524, [542, 425], "5 hundreds, 2 tens, 4 ones → 524.", [42, "ass", 40]);

  S("m2-6-2", U6, "الأعداد الأكبر من 100 (2): الصفر", "6-2 Numbers Bigger than 100 (Part 2)", [
    "No tens? Write 0 in the tens place.",
    "Two Hundred Four = 204.",
    "Zero keeps the places right.",
  ], "2 hundreds, 0 tens, 4 ones = 204.", 76);
  Q("m2-6-2", "mcq", "Two Hundred Four = …", 204, [24, 240], "2 hundreds, 0 tens, 4 ones → 204.", [76, "sb"]);
  Q("m2-6-2", "fill", "Four hundred six = ___", 406, [46, 460], "4 hundreds, 0 tens, 6 ones → 406.", [40, "ass", 38]);
  Q("m2-6-2", "mcq", "2 hundreds, 0 tens, 6 ones = …", 206, [26, 260], "Write 0 in the tens: 206.", [77, "sb"]);
  Q("m2-6-2", "fill", "5 hundreds, 0 tens, 3 ones = ___", 503, [53, 530], "Write 0 in the tens: 503.", [77, "sb"]);
  Q("m2-6-2", "mcq", "902 = 9 hundreds and ___ ones", 2, [20, 9], "902: 9 hundreds, 0 tens, 2 ones.", [41, "ass", 39]);
  Q("m2-6-2", "fill", "107 = 1 hundred and ___ ones", 7, [70, 10], "107: 1 hundred, 0 tens, 7 ones.", [42, "ass", 40]);
  Q("m2-6-2", "mcq", "Four Hundred Four = …", 404, [44, 440], "4 hundreds, 0 tens, 4 ones → 404.", [77, "sb"]);
  Q("m2-6-2", "fill", "302 = 3 hundreds and ___ ones", 2, [20, 3], "302: 3 hundreds, 0 tens, 2 ones.", [42, "ass", 40]);

  S("m2-6-3", U6, "الأعداد الأكبر من 100 (3): الصورة الممتدة", "6-3 Numbers Bigger than 100 (Part 3)", [
    "Each place holds 0 to 9 only.",
    "10 tens = 1 hundred.",
    "10 ones = 1 ten.",
    "402 = 400 + 2.",
  ], "3 hundreds, 10 tens, 2 ones → 10 tens = 1 hundred → 402.", 80);
  Q("m2-6-3", "mcq", "329 = 300 + 20 + …", 9, [29, 90], "329: 3 hundreds, 2 tens, 9 ones = 300 + 20 + 9.", [41, "ass", 39]);
  Q("m2-6-3", "fill", "900 + 30 + 1 = ___", 931, [913, 9301], "9 hundreds, 3 tens, 1 one → 931.", [41, "ass", 39]);
  Q("m2-6-3", "mcq", "10 tens = …", "1 hundred", ["10 ones", "1 ten"], "10 tens = 100 = 1 hundred.", [80, "sb"]);
  Q("m2-6-3", "fill", "4 hundreds, 10 tens, 9 ones = ___", 509, [4109, 419], "10 tens = 1 hundred. 4 + 1 = 5 hundreds → 509.", [40, "ass", 38]);
  Q("m2-6-3", "mcq", "4 hundreds, 10 tens, 7 ones = …", 507, [4107, 417], "10 tens = 1 hundred. 4 + 1 = 5 hundreds → 507.", [42, "ass", 40]);
  Q("m2-6-3", "fill", "2 hundreds, 10 tens, 5 ones = ___", 305, [2105, 215], "10 tens = 1 hundred. 2 + 1 = 3 hundreds → 305.", [42, "ass", 40]);
  Q("m2-6-3", "mcq", "493 = 400 + 90 + …", 3, [30, 93], "493: 4 hundreds, 9 tens, 3 ones = 400 + 90 + 3.", [81, "sb"]);
  Q("m2-6-3", "fill", "607 = 600 + ___", 7, [70, 67], "607: 6 hundreds, 0 tens, 7 ones = 600 + 7.", [81, "sb"]);

  S("m2-6-4", U6, "الأعداد الأكبر من 100 (4): العشرات", "6-4 Numbers Bigger than 100 (Part 4)", [
    "A number can be groups of 10.",
    "10 tens = 100.",
    "13 tens = 130.",
    "240 = 24 tens.",
  ], "13 tens: 10 tens = 100, 3 tens = 30 → 130.", 84);
  Q("m2-6-4", "mcq", "39 tens = …", 390, [39, 3900], "39 tens = 30 tens + 9 tens = 300 + 90 = 390.", [41, "ass", 39]);
  Q("m2-6-4", "fill", "600 = ___ tens", 60, [6, 600], "100 = 10 tens, so 600 = 60 tens.", [41, "ass", 39]);
  Q("m2-6-4", "mcq", "73 tens = …", 730, [73, 703], "73 tens = 700 + 30 = 730.", [41, "ass", 39]);
  Q("m2-6-4", "fill", "720 = ___ tens", 72, [7, 720], "700 = 70 tens, 20 = 2 tens → 72 tens.", [41, "ass", 39]);
  Q("m2-6-4", "mcq", "3 tens + 50 tens = …", 530, [80, 350], "3 tens = 30, 50 tens = 500. 500 + 30 = 530.", [41, "ass", 39]);
  Q("m2-6-4", "fill", "45 tens = ___", 450, [45, 405], "45 tens = 400 + 50 = 450.", [42, "ass", 40]);
  Q("m2-6-4", "mcq", "120 = ___ tens", 12, [120, 2], "100 = 10 tens, 20 = 2 tens → 12 tens.", [42, "ass", 40]);
  Q("m2-6-4", "fill", "170 = ___ tens", 17, [7, 170], "100 = 10 tens, 70 = 7 tens → 17 tens.", [42, "ass", 40]);

  S("m2-6-5", U6, "الأعداد الأكبر من 100 (5): خط الأعداد", "6-5 Numbers Bigger than 100 (Part 5)", [
    "First check one small step.",
    "10 steps from 450 to 460 → 1 step = 1.",
    "10 steps from 0 to 100 → 1 step = 10.",
    "Then count the steps.",
  ], "One step is 10: 700, 710, 720, 730.", 88);
  Q("m2-6-5", "mcq", "From 450 to 460 there are 10 small steps. One step = …", 1, [10, 5], "460 − 450 = 10. 10 steps → each step is 1.", [89, "sb"]);
  Q("m2-6-5", "fill", "From 0 to 100 there are 10 small steps. One step = ___", 10, [1, 100], "100 split into 10 steps → each step is 10.", [89, "sb"]);
  Q("m2-6-5", "mcq", "140, 150, 160, …", 170, [161, 180], "Count by 10s: 160 + 10 = 170.", [43, "ass"]);
  Q("m2-6-5", "fill", "500, 510, 520, ___", 530, [521, 600], "Count by 10s: 520 + 10 = 530.", [43, "ass"]);
  Q("m2-6-5", "mcq", "410, 411, 412, …", 413, [420, 422], "Count by 1s: 412 + 1 = 413.", [43, "ass"]);
  Q("m2-6-5", "fill", "100, 200, 300, ___", 400, [310, 301], "Count by 100s: 300 + 100 = 400.", [43, "ass"]);
  Q("m2-6-5", "mcq", "One step is 10. 30 more than 800 is …", 830, [803, 810], "800, 810, 820, 830 → 830.", [89, "sb"]);
  Q("m2-6-5", "fill", "203, 204, 205, ___", 206, [207, 215], "Count by 1s: 205 + 1 = 206.", [43, "ass"]);

  S("m2-6-6", U6, "الأعداد الأكبر من 100 (6): الألف", "6-6 Numbers Bigger than 100 (Part 6)", [
    "Ten 100s = One Thousand = 1,000.",
    "A number can be shown in different ways.",
    "640 = 600 + 40 = 700 − 60.",
    "640 = 64 tens.",
  ], "990 + 10 = 1,000.", 92);
  Q("m2-6-6", "mcq", "Ten 100s = …", "1,000", ["100", "110"], "10 hundreds = One Thousand = 1,000.", [92, "sb"]);
  Q("m2-6-6", "fill", "What is 30 more than 400? ___", 430, [370, 403], "400 + 30 = 430.", [44, "ass", 42]);
  Q("m2-6-6", "mcq", "What is 300 less than 1,000?", 700, [1300, 600], "1,000 − 300 = 700.", [44, "ass", 42]);
  Q("m2-6-6", "fill", "What is 2 more than 498? ___", 500, [496, 499], "498 + 2 = 500.", [44, "ass", 42]);
  Q("m2-6-6", "mcq", "What is 20 less than 1,000?", 980, [1020, 800], "1,000 − 20 = 980.", [44, "ass", 42]);
  Q("m2-6-6", "fill", "560 = 500 + ___", 60, [6, 600], "560 = 5 hundreds and 6 tens = 500 + 60.", [44, "ass", 42]);
  Q("m2-6-6", "mcq", "560 = ___ − 40", 600, [520, 500], "600 − 40 = 560.", [44, "ass", 42]);
  Q("m2-6-6", "fill", "320 = 400 − ___", 80, [20, 120], "400 − 80 = 320.", [45, "ass", 43]);
  Q("m2-6-6", "mcq", "What is 10 less than 1,000?", 990, [900, 1010], "1,000 − 10 = 990.", [92, "sb"]);

  S("m2-6-7", U6, "الأعداد الأكبر من 100 (7): مضاعفات 10 و100", "6-7 Numbers Bigger than 100 (Part 7)", [
    "Tens: think in groups of 10.",
    "60 + 50 = 6 tens + 5 tens = 11 tens = 110.",
    "Hundreds: think in groups of 100.",
    "500 − 200 = 3 hundreds = 300.",
  ], "60 + 50: 6 tens + 5 tens = 11 tens = 110.", 94);
  Q("m2-6-7", "mcq", "60 + 50 = …", 110, [11, 1010], "6 tens + 5 tens = 11 tens = 110.", [94, "sb"]);
  Q("m2-6-7", "fill", "500 − 200 = ___", 300, [3, 700], "5 hundreds − 2 hundreds = 3 hundreds = 300.", [94, "sb"]);
  Q("m2-6-7", "mcq", "300 + 700 = …", "1,000", ["900", "10"], "3 hundreds + 7 hundreds = 10 hundreds = 1,000.", [45, "ass", 43]);
  Q("m2-6-7", "fill", "400 − 120 = ___", 280, [320, 380], "400 − 100 = 300. 300 − 20 = 280.", [45, "ass", 43]);
  Q("m2-6-7", "mcq", "900 − 500 = …", 400, [1400, 4], "9 hundreds − 5 hundreds = 4 hundreds = 400.", [45, "ass", 43]);
  Q("m2-6-7", "fill", "1,000 − 400 = ___", 600, [700, 1400], "10 hundreds − 4 hundreds = 6 hundreds = 600.", [45, "ass", 43]);
  Q("m2-6-7", "mcq", "Salma has 500 pounds. Hazem has 400. The difference is …", "100 pounds", ["900 pounds", "1 pound"], "500 − 400 = 100 pounds.", [45, "ass", 43]);
  Q("m2-6-7", "fill", "70 + 60 = ___", 130, [13, 120], "7 tens + 6 tens = 13 tens = 130.", [95, "sb"]);

  S("m2-6-8", U6, "الأعداد الأكبر من 100 (8): جدول المنازل", "6-8 Numbers Bigger than 100 (Part 8)", [
    "Put the number in the place table.",
    "Add or take away in the same place.",
    "300 + 20 = 320.",
    "430 − 30 = 400.",
  ], "300 + 20: 3 hundreds and 2 tens → 320.", 96);
  Q("m2-6-8", "mcq", "300 + 20 = …", 320, [50, 500], "3 hundreds and 2 tens → 320.", [96, "sb"]);
  Q("m2-6-8", "fill", "430 − 30 = ___", 400, [130, 427], "Take away the 3 tens → 400.", [96, "sb"]);
  Q("m2-6-8", "mcq", "520 − 20 = …", 500, [320, 518], "Take away the 2 tens → 500.", [47, "ass", 45]);
  Q("m2-6-8", "fill", "500 + 30 = ___", 530, [800, 503], "5 hundreds and 3 tens → 530.", [47, "ass", 45]);
  Q("m2-6-8", "mcq", "508 − 8 = …", 500, [428, 580], "Take away the 8 ones → 500.", [47, "ass", 45]);
  Q("m2-6-8", "fill", "300 + 80 = ___", 380, [110, 308], "3 hundreds and 8 tens → 380.", [47, "ass", 45]);
  Q("m2-6-8", "mcq", "800 + 200 = …", "1,000", ["600", "820"], "8 hundreds + 2 hundreds = 10 hundreds = 1,000.", [47, "ass", 45]);
  Q("m2-6-8", "fill", "806 − 6 = ___", 800, [200, 746], "Take away the 6 ones → 800.", [47, "ass", 45]);

  S("m2-6-9", U6, "الأعداد الأكبر من 100 (9): المقارنة", "6-9 Numbers Bigger than 100 (Part 9)", [
    "Compare the biggest place first.",
    "Hundreds the same? Compare the tens.",
    "> means greater than.",
    "< means less than.",
  ], "359 and 298: 3 hundreds > 2 hundreds → 359 > 298.", 98);
  Q("m2-6-9", "mcq", "345 ___ 300", ">", ["<", "="], "Hundreds are the same. Tens: 4 > 0 → 345 > 300.", [48, "ass", 46]);
  Q("m2-6-9", "fill", "876 ___ 999", "<", [">", "="], "Hundreds: 8 < 9 → 876 < 999.", [48, "ass", 46]);
  Q("m2-6-9", "mcq", "91 ___ 110", "<", [">", "="], "91 has no hundreds. 110 has 1 hundred → 91 < 110.", [48, "ass", 46]);
  Q("m2-6-9", "fill", "154 ___ 145", ">", ["<", "="], "Hundreds are the same. Tens: 5 > 4 → 154 > 145.", [48, "ass", 46]);
  Q("m2-6-9", "mcq", "231 ___ 232", "<", [">", "="], "Hundreds and tens are the same. Ones: 1 < 2 → 231 < 232.", [48, "ass", 46]);
  Q("m2-6-9", "fill", "359 ___ 362", "<", [">", "="], "Hundreds are the same. Tens: 5 < 6 → 359 < 362.", [98, "sb"]);
  Q("m2-6-9", "mcq", "354 ___ 345", ">", ["<", "="], "Hundreds are the same. Tens: 5 > 4 → 354 > 345.", [49, "ass", 47]);
  Q("m2-6-9", "fill", "631 ___ 632", "<", [">", "="], "Ones: 1 < 2 → 631 < 632.", [49, "ass", 47]);

  S("m2-6-10", U6, "الأعداد الأكبر من 100 (10): مقارنة العمليات", "6-10 Numbers Bigger than 100 (Part 10)", [
    "First work out the sum or difference.",
    "Then compare with >, < or =.",
    "Have more money than the cost? You can buy it.",
  ], "120 ___ 50 + 60: 50 + 60 = 110 → 120 > 110.", 100);
  Q("m2-6-10", "mcq", "120 ___ 50 + 60", ">", ["<", "="], "50 + 60 = 110. 120 > 110.", [100, "sb"]);
  Q("m2-6-10", "fill", "120 ___ 50 + 70", "=", [">", "<"], "50 + 70 = 120. 120 = 120.", [100, "sb"]);
  Q("m2-6-10", "mcq", "260 ___ 20 + 60", ">", ["<", "="], "20 + 60 = 80. 260 > 80.", [48, "ass", 46]);
  Q("m2-6-10", "fill", "500 ___ 510 − 10", "=", [">", "<"], "510 − 10 = 500. 500 = 500.", [48, "ass", 46]);
  Q("m2-6-10", "mcq", "60 + 80 ___ 150", "<", [">", "="], "60 + 80 = 140. 140 < 150.", [48, "ass", 46]);
  Q("m2-6-10", "fill", "270 − 50 ___ 120", ">", ["<", "="], "270 − 50 = 220. 220 > 120.", [48, "ass", 46]);
  Q("m2-6-10", "mcq", "Sara has 130 EGP. Snack 70 + juice 50. Can she buy both?", "Yes", ["No"], "70 + 50 = 120. 130 > 120, so yes.", [100, "sb"]);
  Q("m2-6-10", "fill", "Omira has 520 pounds. Bag 200 + shoes 300. Left: ___ pounds", 20, [0, 500], "200 + 300 = 500. 520 − 500 = 20 pounds left.", [49, "ass", 47]);

  // ═══════════ Chapter 7: Units of Capacity ═══════════
  const U7 = "Chapter 7: Units of Capacity";
  S("m2-7-1", U7, "الديسيلتر والسعة", "7-1 Deciliter (dL) and Capacity", [
    "Capacity = how much water fits.",
    "We use a 1 dL cup to measure.",
    "Deciliter is written dL.",
    "5 cups of 1 dL = 5 dL.",
  ], "The bottle fills the 1 dL cup 5 times → 5 dL.", 102);
  Q("m2-7-1", "mcq", "Deciliter is written …", "dL", ["L", "mL"], "Deciliter = dL.", [102, "sb"]);
  Q("m2-7-1", "fill", "A bottle fills the 1 dL cup 8 times. It holds ___ dL.", 8, [1, 9], "8 cups of 1 dL = 8 dL.", [103, "sb"]);
  Q("m2-7-1", "mcq", "How much water? Each cup is 1 dL.", "5 dL", ["4 dL", "6 dL"], "Count the cups: 5 cups = 5 dL.", [54, "ass", 52], { picture: "🥛🥛🥛🥛🥛" });
  Q("m2-7-1", "fill", "How much water? Each cup is 1 dL. ___ dL", 6, [5, 7], "Count the cups: 6 cups = 6 dL.", [54, "ass", 52], { picture: "🥛🥛🥛🥛🥛🥛" });
  Q("m2-7-1", "mcq", "A holds 5 dL, B holds 6 dL, C holds 8 dL. Which holds the most?", "C", ["A", "B"], "8 dL is the biggest.", [54, "ass", 52]);
  Q("m2-7-1", "fill", "A holds 5 dL, B holds 6 dL, C holds 8 dL. Which holds the least? ___", "A", ["B", "C"], "5 dL is the smallest.", [54, "ass", 52]);
  Q("m2-7-1", "mcq", "8 dL ___ 6 dL", ">", ["<", "="], "8 > 6.", [103, "sb"]);

  S("m2-7-2", U7, "اللتر والسعة", "7-2 Liter (L) and Capacity", [
    "For big amounts, we use liters.",
    "Liter is written L.",
    "1 L = 10 dL.",
    "1 L 4 dL = 14 dL.",
  ], "3 L and 4 dL = 30 dL + 4 dL = 34 dL.", 104);
  Q("m2-7-2", "mcq", "1 L = ___ dL", 10, [100, 1], "The 1 L cup holds 10 dL.", [104, "sb"]);
  Q("m2-7-2", "fill", "5 L = ___ dL", 50, [5, 15], "Each L is 10 dL: 5 L = 50 dL.", [55, "ass", 53]);
  Q("m2-7-2", "mcq", "23 dL = 2 L and ___ dL", 3, [23, 2], "20 dL = 2 L. 3 dL left → 2 L 3 dL.", [55, "ass", 53]);
  Q("m2-7-2", "fill", "6 L and 4 dL = ___ dL", 64, [10, 46], "6 L = 60 dL. 60 + 4 = 64 dL.", [55, "ass", 53]);
  Q("m2-7-2", "mcq", "To get 7 L, we fill the 1 L cup ___ times.", 7, [70, 10], "7 L = 7 cups of 1 L.", [55, "ass", 53]);
  Q("m2-7-2", "fill", "2 L ___ 15 dL", ">", ["<", "="], "2 L = 20 dL. 20 dL > 15 dL.", [56, "ass", 54]);
  Q("m2-7-2", "mcq", "3 L ___ 50 dL", "<", [">", "="], "3 L = 30 dL. 30 dL < 50 dL.", [56, "ass", 54]);
  Q("m2-7-2", "fill", "40 dL = ___ L", 4, [40, 14], "10 dL = 1 L, so 40 dL = 4 L.", [105, "sb"]);

  S("m2-7-3", U7, "المليلتر والسعة", "7-3 Milliliter (mL) and Capacity", [
    "For small amounts, we use milliliters.",
    "Milliliter is written mL.",
    "1 L = 1,000 mL.",
    "1 dL = 100 mL.",
    "Add or subtract the same units.",
  ], "1 L 5 dL + 3 L = 4 L 5 dL.", 106);
  Q("m2-7-3", "mcq", "1 dL = ___ mL", 100, [10, 1000], "1 dL = 100 mL.", [106, "sb"]);
  Q("m2-7-3", "fill", "1 L = ___ mL", "1,000", ["100", "10"], "1 L = 1,000 mL.", [106, "sb"]);
  Q("m2-7-3", "mcq", "Medicine is measured in …", "mL", ["L", "cm"], "Medicine is a very small amount: mL.", [55, "ass", 53]);
  Q("m2-7-3", "fill", "A water kettle is measured in ___", "L", ["mL", "mm"], "A kettle holds a big amount: L.", [55, "ass", 53]);
  Q("m2-7-3", "mcq", "413 mL ___ 3 dL", ">", ["<", "="], "3 dL = 300 mL. 413 mL > 300 mL.", [56, "ass", 54]);
  Q("m2-7-3", "fill", "213 mL ___ 3 dL", "<", [">", "="], "3 dL = 300 mL. 213 mL < 300 mL.", [57, "ass", 55]);
  Q("m2-7-3", "mcq", "3 L 2 dL + 5 dL = …", "3 L 7 dL", ["8 L 2 dL", "3 L 5 dL"], "dL with dL: 2 + 5 = 7 → 3 L 7 dL.", [56, "ass", 54]);
  Q("m2-7-3", "fill", "8 L 4 dL − 4 L 3 dL = 4 L ___ dL", 1, [7, 4], "L: 8 − 4 = 4. dL: 4 − 3 = 1 → 4 L 1 dL.", [56, "ass", 54]);
  Q("m2-7-3", "mcq", "1 dL + 3 L 2 dL = …", "3 L 3 dL", ["4 L 2 dL", "3 L 1 dL"], "dL: 1 + 2 = 3. L: 3 → 3 L 3 dL.", [56, "ass", 54]);

  // ═══════════ Chapter 8: Vertical Addition and Subtraction ═══════════
  const U8 = "Chapter 8: Vertical Addition and Subtraction";
  S("m2-8-1", U8, "الجمع والطرح الرأسي (1)", "8-1 Vertical Addition and Subtraction (Part 1)", [
    "Add the ones, then the tens.",
    "Tens 10 or more? Carry 1 to the hundreds.",
  ], "74 + 63: ones 4 + 3 = 7, tens 7 + 6 = 13 → 137.", 108);
  calc("m2-8-1", 74, "+", 63, [108, "sb"]);
  calc("m2-8-1", 27, "+", 80, [58, "ass", 56]);
  calc("m2-8-1", 45, "+", 92, [58, "ass", 56]);
  calc("m2-8-1", 54, "+", 65, [58, "ass", 56]);
  calc("m2-8-1", 31, "+", 88, [60, "ass", 58]);
  calc("m2-8-1", 72, "+", 35, [60, "ass", 58]);
  calc("m2-8-1", 65, "+", 92, [58, "ass", 56], { text: "Hossam has 65 pounds. Dad gives him 92. How many now?", unit: "pounds" });
  calc("m2-8-1", 55, "+", 82, [60, "ass", 58], { text: "55 people get on. Then 82 more. How many in all?", unit: "people" });

  S("m2-8-2", U8, "الجمع والطرح الرأسي (2)", "8-2 Vertical Addition and Subtraction (Part 2)", [
    "Ones 10 or more? Carry 1 to the tens.",
    "Tens 10 or more? Carry 1 to the hundreds.",
  ], "74 + 68: ones 12 → write 2, carry 1. Tens 7 + 6 + 1 = 14 → 142.", 110);
  calc("m2-8-2", 74, "+", 68, [110, "sb"]);
  calc("m2-8-2", 43, "+", 98, [59, "ass", 57]);
  calc("m2-8-2", 54, "+", 88, [59, "ass", 57]);
  calc("m2-8-2", 27, "+", 84, [59, "ass", 57]);
  calc("m2-8-2", 45, "+", 88, [59, "ass", 57]);
  calc("m2-8-2", 28, "+", 93, [110, "sb"]);
  calc("m2-8-2", 69, "+", 92, [59, "ass", 57], { text: "Hazem read 69 pages. Then he read 92. How many pages?", unit: "pages" });
  calc("m2-8-2", 33, "+", 49, [58, "ass", 56]);

  S("m2-8-3", U8, "الجمع والطرح الرأسي (3)", "8-3 Vertical Addition and Subtraction (Part 3)", [
    "Subtract the ones first.",
    "Can't subtract the tens? Take 1 hundred.",
    "1 hundred = 10 tens.",
  ], "137 − 54: ones 7 − 4 = 3. Tens 3 − 5 can't → 13 − 5 = 8 → 83.", 112);
  calc("m2-8-3", 137, "−", 54, [112, "sb"]);
  calc("m2-8-3", 149, "−", 98, [59, "ass", 57]);
  calc("m2-8-3", 139, "−", 88, [59, "ass", 57]);
  calc("m2-8-3", 127, "−", 84, [59, "ass", 57]);
  calc("m2-8-3", 109, "−", 88, [59, "ass", 57]);
  calc("m2-8-3", 155, "−", 82, [60, "ass", 58]);
  calc("m2-8-3", 169, "−", 92, [59, "ass", 57], { text: "169 people on the train. 92 get off. How many are left?", unit: "people" });
  calc("m2-8-3", 158, "−", 66, [60, "ass", 58]);

  S("m2-8-4", U8, "الجمع والطرح الرأسي (4)", "8-4 Vertical Addition and Subtraction (Part 4)", [
    "Can't subtract the ones? Take 1 ten.",
    "Can't subtract the tens? Take 1 hundred.",
    "Hundreds answer is 0? Don't write it.",
  ], "137 − 59: 17 − 9 = 8. Then 12 − 5 = 7 → 78.", 114);
  calc("m2-8-4", 137, "−", 59, [114, "sb"]);
  calc("m2-8-4", 142, "−", 98, [61, "ass", 59]);
  calc("m2-8-4", 133, "−", 88, [61, "ass", 59]);
  calc("m2-8-4", 121, "−", 84, [61, "ass", 59]);
  calc("m2-8-4", 113, "−", 88, [61, "ass", 59]);
  calc("m2-8-4", 126, "−", 38, [114, "sb"]);
  calc("m2-8-4", 132, "−", 55, [61, "ass", 59], { text: "Hazem had 132 pounds. He spent 55. How many are left?", unit: "pounds" });

  S("m2-8-5", U8, "الجمع والطرح الرأسي (5)", "8-5 Vertical Addition and Subtraction (Part 5)", [
    "Tens is 0? Take 1 hundred first.",
    "1 hundred = 10 tens.",
    "Then take 1 ten for the ones.",
  ], "107 − 59: 1 hundred → 10 tens, 1 ten → ones: 17 − 9 = 8, 9 − 5 = 4 → 48.", 116);
  calc("m2-8-5", 107, "−", 59, [116, "sb"]);
  calc("m2-8-5", 102, "−", 98, [62, "ass", 60]);
  calc("m2-8-5", 103, "−", 8, [62, "ass", 60]);
  calc("m2-8-5", 100, "−", 84, [62, "ass", 60]);
  calc("m2-8-5", 106, "−", 9, [117, "sb"]);
  calc("m2-8-5", 100, "−", 5, [62, "ass", 60], { text: "Sarah had 100 pounds. She spent 5. How many are left?", unit: "pounds" });
  calc("m2-8-5", 104, "−", 29, [117, "sb"]);

  S("m2-8-6", U8, "الجمع والطرح الرأسي (6): أعداد أكبر", "8-6 Vertical Addition and Subtraction (Part 6)", [
    "Line up the places: hundreds, tens, ones.",
    "Start from the ones.",
    "Carry or take 1 when you need.",
  ], "658 + 24: 8 + 4 = 12 → 2, carry 1. 5 + 2 + 1 = 8. 6 → 682.", 118);
  calc("m2-8-6", 658, "+", 24, [118, "sb"]);
  calc("m2-8-6", 541, "−", 27, [118, "sb"]);
  calc("m2-8-6", 635, "+", 9, [62, "ass", 60]);
  calc("m2-8-6", 234, "+", 38, [62, "ass", 60]);
  calc("m2-8-6", 293, "−", 84, [62, "ass", 60]);
  calc("m2-8-6", 65, "+", 433, [62, "ass", 60]);
  calc("m2-8-6", 345, "−", 55, [62, "ass", 60], { text: "Salma had 345 pounds. She spent 55. How many are left?", unit: "pounds" });
  calc("m2-8-6", 566, "−", 9, [63, "ass", 61]);

  // ═══════════ Chapter 9: Mental Math Strategies ═══════════
  const U9 = "Chapter 9: Mental Math Strategies";
  S("m2-9-1", U9, "استراتيجيات الحساب الذهني (1)", "9-1 Mental Math Strategies (Part 1)", [
    "Change the order: the sum is the same.",
    "( ) means: do this first.",
    "Make 10 first. It is easy!",
  ], "12 + 7 + 3 = 12 + (7 + 3) = 12 + 10 = 22.", 122);
  Q("m2-9-1", "mcq", "12 + (7 + 3) = …", 22, [19, 15], "First (7 + 3) = 10. Then 12 + 10 = 22.", [122, "sb"]);
  Q("m2-9-1", "fill", "(8 + 34) + 16 = 42 + 16 = ___", 58, [48, 68], "8 + 34 = 42. 42 + 16 = 58.", [64, "ass", 62]);
  Q("m2-9-1", "mcq", "8 + (34 + 26) = …", 68, [60, 58], "First (34 + 26) = 60. Then 8 + 60 = 68.", [64, "ass", 62]);
  Q("m2-9-1", "fill", "7 + 15 + 19 = ___", 41, [31, 40], "7 + 15 = 22. 22 + 19 = 41.", [64, "ass", 62]);
  Q("m2-9-1", "mcq", "5 + 27 + 9 = …", 41, [31, 40], "5 + 27 = 32. 32 + 9 = 41.", [64, "ass", 62]);
  Q("m2-9-1", "fill", "(6 + 14) + 18 = ___", 38, [28, 32], "First (6 + 14) = 20. Then 20 + 18 = 38.", [65, "ass", 63]);
  Q("m2-9-1", "mcq", "In (24 + 9) + 15, what do we do first?", "24 + 9", ["9 + 15", "24 + 15"], "( ) means: do this first.", [65, "ass", 63]);
  Q("m2-9-1", "fill", "5 + (12 + 9) = ___", 26, [17, 36], "First (12 + 9) = 21. Then 5 + 21 = 26.", [64, "ass", 62]);

  S("m2-9-2", U9, "استراتيجيات الحساب الذهني (2): التفكيك", "9-2 Mental Math Strategies (Part 2)", [
    "Split a number to make it easy.",
    "Make a ten first.",
    "37 + 9: 37 + 3 = 40, 40 + 6 = 46.",
    "73 − 8: 73 − 3 = 70, 70 − 5 = 65.",
  ], "37 + 9 → split 9 into 3 and 6 → 40 + 6 = 46.", 124);
  Q("m2-9-2", "mcq", "37 + 9 = …", 46, [36, 47], "37 + 3 = 40. 40 + 6 = 46.", [124, "sb"]);
  Q("m2-9-2", "fill", "73 − 8 = ___", 65, [75, 66], "73 − 3 = 70. 70 − 5 = 65.", [124, "sb"]);
  Q("m2-9-2", "mcq", "28 + 6 = …", 34, [24, 35], "28 + 2 = 30. 30 + 4 = 34.", [125, "sb"]);
  Q("m2-9-2", "fill", "45 − 8 = ___", 37, [43, 47], "45 − 5 = 40. 40 − 3 = 37.", [64, "ass", 62]);
  Q("m2-9-2", "mcq", "19 + 7 = …", 26, [16, 25], "19 + 1 = 20. 20 + 6 = 26.", [64, "ass", 62]);
  Q("m2-9-2", "fill", "33 − 9 = ___", 24, [26, 34], "33 − 3 = 30. 30 − 6 = 24.", [64, "ass", 62]);
  Q("m2-9-2", "mcq", "25 disciples. 9 left. How many are still there?", 16, [14, 34], "25 − 5 = 20. 20 − 4 = 16.", [64, "ass", 62]);
  Q("m2-9-2", "fill", "75 − 9 = ___", 66, [64, 84], "75 − 5 = 70. 70 − 4 = 66.", [65, "ass", 63]);
  Q("m2-9-2", "mcq", "8 + 24 = …", 32, [22, 33], "24 + 6 = 30. 30 + 2 = 32.", [65, "ass", 63]);

  window.BANKS["yaqeen-math"] = {
    id: "yaqeen-math",
    autoApproved: true, // مراجعة امتحانات 20 ديسمبر 2026
    kid: "yaqeen",
    subject: "رياضيات",
    icon: "➕",
    lang: "en",
    sourceFile: "1 كتاب المدرسة - رياضيات 2ب - ت1.pdf",
    answerFile: "3 حل التقييمات - رياضيات 2ب - ت1.pdf",
    skills,
    questions,
    // اتشالت عن قصد (سؤال غلط أسوأ من سؤال ناقص)
    excluded: [
      { page: 56, pageBook: "ass", reason: "الأسبوعي A س2: 2 L 2 dL + 3 L 7 dL = 5 L 9 dL، بس الحل (ص 54) كاتب 8 L 9 dL. غلط في الحل." },
      { page: 56, pageBook: "ass", reason: "س6: السؤال 5 L 3 dL والحل (ص 54) بيحسب 4 L 3 dL. السؤال والحل مش متطابقين." },
      { page: 47, pageBook: "ass", reason: "نسرين 400 جنيه وبنتها 50: الحل (ص 45) كاتب 400 + 500 = 900. مش متطابق." },
      { page: 46, pageBook: "ass", reason: "مجموعة B: «What number is less 498 by 2» صياغتها ملخبطة، والحل (ص 44) فيه 7300 لسؤال 7000 + 300. اتشالوا." },
      { page: 46, pageBook: "ass", reason: "مجموعة C س6: السؤال 520 والحل (ص 44) بيعبر عن 420. مش متطابق." },
      { page: 42, pageBook: "ass", reason: "مجموعة C س1: 2 مئات و90 عشرة و10 آحاد، والحل (ص 40) كاتب 300. الصورة مش واضحة." },
      { page: 6, pageBook: "ass", reason: "«What color is equal to violet?» صياغته مش مفهومة." },
      { page: 43, pageBook: "ass", reason: "أسئلة خط الأعداد (a, b, c) محتاجة الرسمة نفسها. اتحطت بدالها أسئلة عدّ بالعشرات والآحاد محسوبة." },
      { page: 34, pageBook: "ass", reason: "أسئلة قياس الخطوط بالمسطرة من الرسمة (أطول خط وطوله) محتاجة الصورة. اتشالت." },
      { page: 64, pageBook: "ass", reason: "مراجعة عامة: عدّ الفاكهة، الحل نفسه بيقول إن أسماء الجدول مش مطابقة للصورة." },
      { page: 0, pageBook: "exam", reason: "نماذج الامتحانات (المعاصر) والكتاب الخارجي ماتستخدموش: كتاب التقييمات وحله غطّوا كل الدروس." },
    ],
  };
})();
