// عالم «رحلة منخفض الفيوم» — رياضيات أسلم، الوحدة 1 (Decimal Place Value)، الدروس 1-4.
// الفصل الذهبي الأول بقرار مجلس الدمج (ideas/quest-engine-merge). مقفول لحد ما بابا يفتحه (8 نوفمبر).
// العالم من الكتاب نفسه: الوحدة بتبدأ بطيور بحيرة قارون ودرجات حرارة منخفض الفيوم.
// كل رقم جاي من صفحة (sb = كتاب المدرسة، ass = كتاب التقييمات؛ رقم صفحة PDF).
// «teach» = لحظة التعليم اللي بتظهر لما الطفل يغلط. أصلها مكتوب في teachOrigin (البرومبت [10]).
window.BANKS = window.BANKS || {};
window.BANKS["aslam-quest-u1"] = {
  id: "aslam-quest-u1",
  autoApproved: true, // مراجعة امتحانات 20 ديسمبر (طلب بابا 28 أكتوبر)
  kid: "aslam",
  subject: "رحلة منخفض الفيوم (رياضيات)",
  icon: "🗺️",
  lang: "en",
  quest: true,
  sourceFile: "1 كتاب المدرسة - رياضيات 5ب - ت1.pdf",
  answerNote: "الإجابة محسوبة من الأرقام نفسها، والميكانيكية بتتأكد منها آليًا.",
  rules: { requireProduction: true, noReplayCoins: true, trackPassed: true },
  // KUs بسيطة (البرومبت [8] متبسّط بقرار المجلس): المهارة = وحدة معرفة
  skills: [
    { id: "q5-place", name: "قيمة الرقم حسب خانته", ku: "Each digit's value depends on its place, to the thousandths.", pages: { sb: [11, 18] } },
    { id: "q5-compose", name: "تحليل العدد العشري وتكوينه", ku: "A decimal can be decomposed into ones, tenths, hundredths and thousandths, and composed back.", pages: { sb: [19, 22] } },
    { id: "q5-compare", name: "مقارنة الأعداد العشرية وترتيبها", ku: "Compare decimals place by place from the left.", pages: { sb: [23, 24] } },
  ],
  missions: [
    { id: "m1", title: "ميزان الطيور", icon: "🪶", skill: "q5-place",
      story: "طيور البلشون رجعت بحيرة قارون. ابني وزن كل طائر على الميزان.", rounds: ["qm-1", "qb-1", "qb-2", "qb-3", "qb-4"] },
    { id: "m2", title: "شباك المراكب", icon: "⛵", skill: "q5-compose",
      story: "المراكب بتعدّي البحيرة. ادفع تمن التذكرة بالظبط، ولا قرش زيادة.", rounds: ["qm-2", "qp-1", "qp-2", "qp-3", "qp-4"] },
    { id: "m3", title: "ترمومتر المنخفض", icon: "🌡️", skill: "q5-compare",
      story: "الحرارة في المنخفض بتتغير. رتّب القراءات من الأصغر للأكبر.", rounds: ["qm-3", "qo-1", "qo-2", "qo-3", "qo-4"] },
  ],
  boss: { id: "boss", title: "عبور البحيرة", icon: "🌉",
    story: "الجسر محتاج 3 مفاتيح: تذكرة مظبوطة، ووزن مظبوط، وترتيب مظبوط.", stages: ["qx-1", "qx-2", "qx-3"] },
  questions: [
    // ── تسخين أول كل مهمة: اختيار من 4 (تعرّف). بيدّي الشكل التاني للمهارة، بس القفل لسه محتاج ضربة إنتاج ──
    { id: "qm-1", skill: "q5-place", form: "mcq", evidence: "recognition", page: 11, pageBook: "sb",
      prompt: "Bird Three weighs 0.875 kg. Which digit is in the Hundredths place?", choices: ["8", "7", "5", "0"], answer: "7",
      explain: "0 . 8 7 5 → tenths 8, hundredths 7, thousandths 5", teachOrigin: "SOURCE_PARAPHRASE: record the digit in the Hundredths place" },
    { id: "qm-2", skill: "q5-compose", form: "mcq", evidence: "recognition", page: 7, pageBook: "ass",
      prompt: "5.249 = 5 + 0.2 + ____ + 0.009", choices: ["0.04", "4", "0.4", "0.004"], answer: "0.04",
      explain: "The digit 4 is in the hundredths place → 0.04", teachOrigin: "SOURCE_PARAPHRASE: The Apple Box 5+0.2+0.04+0.009" },
    { id: "qm-3", skill: "q5-compare", form: "mcq", evidence: "recognition", page: 24, pageBook: "sb",
      prompt: "Select the largest number:", choices: ["1.401", "1.44", "1.49", "1.341"], answer: "1.49",
      explain: "All have 1 one and 4 tenths except 1.341; then hundredths: 9 > 4 > 0", teachOrigin: "SOURCE_PARAPHRASE: Select the largest number" },

    // ── ميزان الطيور (بناء) ──
    { id: "qb-1", skill: "q5-place", form: "build", evidence: "production", page: 11, pageBook: "sb",
      prompt: "Bird One: 0 ones, 6 tenths, 5 hundredths", slots: ["Ones", "Tenths", "Hundredths"], pointAfter: 1,
      tiles: ["0", "6", "5", "3", "8", "9"], answer: "0.65",
      explain: "6 tenths = 0.6, 5 hundredths = 0.05 → 0.65", teachOrigin: "SOURCE_PARAPHRASE: Bird One 0.65 kilogram" },
    { id: "qb-2", skill: "q5-place", form: "build", evidence: "production", page: 11, pageBook: "sb",
      prompt: "Bird Two: 1 one, 2 tenths, 7 hundredths", slots: ["Ones", "Tenths", "Hundredths"], pointAfter: 1,
      tiles: ["1", "2", "7", "4", "9", "0"], answer: "1.27",
      explain: "1 one, then 2 in the tenths place and 7 in the hundredths place → 1.27", teachOrigin: "SOURCE_PARAPHRASE: Bird Two 1.27 kilograms" },
    { id: "qb-3", skill: "q5-place", form: "build", evidence: "production", page: 11, pageBook: "sb",
      prompt: "Bird Three: 0 ones, 8 tenths, 7 hundredths, 5 thousandths", slots: ["Ones", "Tenths", "Hundredths", "Thousandths"], pointAfter: 1,
      tiles: ["0", "8", "7", "5", "2", "6"], answer: "0.875",
      explain: "Tenths, hundredths, thousandths go left to right after the point → 0.875", teachOrigin: "SOURCE_PARAPHRASE: Bird Three 0.875 kilogram" },
    { id: "qb-4", skill: "q5-place", form: "build", evidence: "production", page: 8, pageBook: "ass",
      prompt: "6 ones, 9 tenths, 2 hundredths, 3 thousandths", slots: ["Ones", "Tenths", "Hundredths", "Thousandths"], pointAfter: 1,
      tiles: ["6", "9", "2", "3", "1", "4"], answer: "6.923",
      explain: "6 . 9 2 3 → each digit sits in its own place", teachOrigin: "SOURCE_PARAPHRASE: decompose 6.923 (Weekly Assessment A)" },

    // ── شباك المراكب (دفع = تحليل وتكوين) ──
    { id: "qp-1", skill: "q5-compose", form: "pay", evidence: "production", page: 7, pageBook: "ass",
      prompt: "Boat ticket: 5.249 pounds", price: "5.249", coins: ["p1", "pt10", "pt1", "m1"], answer: "5.249",
      explain: "5.249 = 5 + 0.2 + 0.04 + 0.009 → 5 pounds, 2 ten-piasters, 4 piasters, 9 milliemes",
      teachOrigin: "SOURCE_PARAPHRASE: 5 + 0.2 + 0.04 + 0.009 (The Apple Box). DERIVED_SUPPORT: 1 pound = 100 piasters = 1000 milliemes" },
    { id: "qp-2", skill: "q5-compose", form: "pay", evidence: "production", page: 8, pageBook: "ass",
      prompt: "Boat ticket: 0.392 pounds", price: "0.392", coins: ["p1", "pt10", "pt1", "m1"], answer: "0.392",
      explain: "0.392 = 0.3 + 0.09 + 0.002 → 3 ten-piasters, 9 piasters, 2 milliemes", teachOrigin: "SOURCE_PARAPHRASE: decompose 0.392" },
    { id: "qp-3", skill: "q5-compose", form: "pay", evidence: "production", page: 8, pageBook: "ass",
      prompt: "Boat ticket: 7.543 pounds", price: "7.543", coins: ["p1", "pt10", "pt1", "m1"], answer: "7.543",
      explain: "7.543 = 7 + 0.5 + 0.04 + 0.003", teachOrigin: "SOURCE_PARAPHRASE: decompose 7.543 (Weekly Assessment B)" },
    { id: "qp-4", skill: "q5-compose", form: "pay", evidence: "production", page: 7, pageBook: "ass",
      prompt: "Family ticket: (2 × 10) + (3 × 1) + (7 × 1/10) + (5 × 1/100) pounds", price: "23.75", coins: ["p10", "p1", "pt10", "pt1", "m1"], answer: "23.75",
      explain: "2 tens + 3 ones + 7 tenths + 5 hundredths = 23.75", teachOrigin: "SOURCE_PARAPHRASE: standard form of (2×10)+(3×1)+(7×1/10)+(5×1/100)" },

    // ── ترمومتر المنخفض (ترتيب = مقارنة) ──
    { id: "qo-1", skill: "q5-compare", form: "order", evidence: "production", page: 23, pageBook: "sb",
      prompt: "Fayoum Basin temperatures (°C): smallest → largest", items: ["30.2", "29.9", "36.5", "35.6", "40.5"], answer: "29.9,30.2,35.6,36.5,40.5",
      explain: "Compare the ones first: 29 < 30 < 35 < 36 < 40", teachOrigin: "SOURCE_PARAPHRASE: Comparing Temperatures at the Basin" },
    { id: "qo-2", skill: "q5-compare", form: "order", evidence: "production", page: 23, pageBook: "sb",
      prompt: "smallest → largest", items: ["45.1", "45.057", "50.009", "10.011", "50.1"], answer: "10.011,45.057,45.1,50.009,50.1",
      explain: "Same whole number? Compare tenths: 45.057 has 0 tenths, 45.1 has 1 tenth", teachOrigin: "SOURCE_PARAPHRASE: BUILD 1, 3, 4" },
    { id: "qo-3", skill: "q5-compare", form: "order", evidence: "production", page: 24, pageBook: "sb",
      prompt: "smallest → largest", items: ["1.401", "1.341", "1.44", "1.055", "1.49"], answer: "1.055,1.341,1.401,1.44,1.49",
      explain: "All have 1 one. Tenths: 0 < 3 < 4; then hundredths: 1.401 < 1.44 < 1.49", teachOrigin: "SOURCE_PARAPHRASE: Select the largest number" },
    { id: "qo-4", skill: "q5-compare", form: "order", evidence: "production", page: 24, pageBook: "sb",
      prompt: "smallest → largest", items: ["20.09", "20.1", "20.001", "20.011", "20.9"], answer: "20.001,20.011,20.09,20.1,20.9",
      explain: "Tenths first: 0 < 1 < 9; when tenths are 0, look at hundredths, then thousandths", teachOrigin: "SOURCE_PARAPHRASE: Select the smallest number" },

    // ── الزعيم: عبور البحيرة (مراحل لازم تتكسب كلها) ──
    { id: "qx-1", skill: "q5-compose", form: "pay", evidence: "production", page: 9, pageBook: "ass", boss: true,
      prompt: "Key 1 — pay exactly 0.741 pounds", price: "0.741", coins: ["p1", "pt10", "pt1", "m1"], answer: "0.741",
      explain: "0.741 = 0.7 + 0.04 + 0.001", teachOrigin: "SOURCE_PARAPHRASE: decompose 0.741 (Weekly Assessment C)" },
    { id: "qx-2", skill: "q5-place", form: "build", evidence: "production", page: 9, pageBook: "ass", boss: true,
      prompt: "Key 2 — 2 tens, 5 ones, 4 tenths, 6 hundredths, 1 thousandth", slots: ["Tens", "Ones", "Tenths", "Hundredths", "Thousandths"], pointAfter: 2,
      tiles: ["2", "5", "4", "6", "1", "3", "8"], answer: "25.461",
      explain: "25 . 4 6 1", teachOrigin: "SOURCE_PARAPHRASE: decompose 25.461 (Weekly Assessment C)" },
    { id: "qx-3", skill: "q5-compare", form: "order", evidence: "production", page: 9, pageBook: "ass", boss: true,
      prompt: "Key 3 — jumps in P.E. (meters): smallest → largest", items: ["2.059", "1.75", "2", "1.9", "1.06"], answer: "1.06,1.75,1.9,2,2.059",
      explain: "1.06 < 1.75 < 1.9 < 2 < 2.059", teachOrigin: "SOURCE_PARAPHRASE: Friends' Jumps (2.059, 1.9, 1.75, 2). DERIVED_SUPPORT: 1.06 added so the order has 5 items" },
  ],
  excluded: [
    { page: 9, reason: "Friends' Jumps: Ali 1.900 و Khadiga 1.9 متساويين، فالترتيب مالوش إجابة واحدة؛ اتشال 1.900 من مهمة الترتيب." },
    { page: 23, reason: "34.5 و 34.500 متساويين (ده سؤال «=»، مش ترتيب)." },
  ],
};
