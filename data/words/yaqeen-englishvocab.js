// مشاهد كلمات كونكت بلس ليقين (كلمة + صورة + جملة). مولّدة من data/yaqeen-english-vocab.js، والصوت والتوقيت بيتعملوا بـ tools/make_words_audio.js.
// الكلمة اللي ليها مشهد قديم في data/words/yaqeen-english.js بتتسيب زي ما هي.
(window.WORDLIB = window.WORDLIB || {}, (() => {
  const have = new Set(Object.values(window.WORDLIB).filter((w) => w.kid === "yaqeen").map((w) => w.word));
  for (const w of ((window.YQ_VOCAB || {}).words || [])) {
    if (have.has(w.word)) continue;
    window.WORDLIB[w.id] = Object.assign({ kid: "yaqeen", bank: "yaqeen-english" }, w);
  }
})());
