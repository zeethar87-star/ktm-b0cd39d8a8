// مادة «كونكت بلس (المعاصر)» ليقين: مادة لوحدها في قايمة المواد، فيها كلمات كراسة التسميع (e2v-*) وكتاب الشرح الكامل (cp-*).
// الأسئلة بتيجي من data/yaqeen-english-vocab.js و data/yaqeen-english-cp.js (اتحمّلوا قبل الملف ده، ومتولّدين بـ tools/import_connectplus.js).
// صور الصفحات: assets/pages/yaqeen-connect-cp-p<N>.jpg (كراسة التسميع) و yaqeen-connect-cp2-p<N>.jpg (كتاب الشرح، رقم صفحة PDF).
(function () {
  const V = window.YQ_VOCAB || { skills: [], questions: [] };
  const C = window.YQ_CP || { skills: [], questions: [] };
  window.BANKS["yaqeen-connect"] = {
    id: "yaqeen-connect",
    kid: "yaqeen",
    subject: "كونكت بلس (المعاصر)",
    icon: "📘",
    lang: "en",
    sourceFile: "المعاصر Connect Plus تانية - كتاب الشرح - ترم أول 2027 - 290 صفحة.pdf",
    autoApproved: true,
    skills: V.skills.concat(C.skills),
    questions: V.questions.concat(C.questions),
    excluded: [
      { page: 0, reason: "تمارين الكتاب اللي إجابتها مش مطبوعة ومش مؤكدة 100% (القراءة اللي محتاجة نص، والرسم، والكتابة الحرة) اتشالت، ومفيش إجابة اتحطت بالتخمين." },
    ],
  };
})();
