// Yaqeen Rays of Wisdom 2 word scenes (js/wordshow.js). skill = lesson id in data/yaqeen-rays.js. Same shape as aslam-treetops-b.js.
// Motions a: swapL swapR drop rise pulse walk big flip pop spin phase vanish wilt drift wag shake grow shrink fly bounce blink slide
// x/y = % from left/top, r/b = % from right/bottom, s = emoji size px, d = seconds, dl = delay, o = opacity.
(window.WORDLIB = window.WORDLIB || {}, Object.assign(window.WORDLIB, (() => {
  const pick = (skill, list) => Object.fromEntries(list.map((w) => [w.id, Object.assign({ kid: "yaqeen", bank: "yaqeen-rays", skill }, w)]));
  return Object.assign({},
    pick("rw2-honey", [
      { id: "yr-honey", word: "honey", emoji: "🍯", icon: "🍯", scene: "room", sentence: "The honey is sweet and yummy." }]),
    pick("rw2-benny", [
      { id: "yr-rabbit", word: "rabbit", emoji: "🐰", icon: "🐰", scene: "grass", sentence: "The rabbit likes to look at the stars." },
      { id: "yr-turtle", word: "turtle", emoji: "🐢", icon: "🐢", scene: "grass", sentence: "The turtle walks very slowly." },
      { id: "yr-owl", word: "owl", emoji: "🦉", icon: "🦉", scene: "night", sentence: "The owl wakes up at night." },
      { id: "yr-rocket", word: "rocket", icon: "🚀", scene: "night", sentence: "The rocket flies up to the moon.",
        art: [{ e: "🚀", x: 30, b: 4, s: 100, a: "fly", d: 3 }, { e: "⭐", x: 8, y: 8, s: 36, a: "blink", d: 1.4 }, { e: "⭐", r: 8, y: 16, s: 30, a: "blink", d: 1.8, dl: 0.5 }] },
      { id: "yr-moon", word: "moon", emoji: "🌙", icon: "🌙", scene: "night", sentence: "The moon shines in the dark sky." }]),
    pick("rw2-sport", [
      { id: "yr-ball", word: "ball", emoji: "⚽", icon: "⚽", scene: "grass", sentence: "Kick the ball to your friend." },
      { id: "yr-swim", word: "swim", icon: "🏊", scene: "sea", sentence: "I swim in the sea.",
        art: [{ e: "🏊", x: 0, y: 34, s: 80, a: "walk", d: 5 }, { e: "🌊", x: 30, b: 2, s: 80, a: "drift", d: 3 }] },
      { id: "yr-run", word: "run", icon: "🏃", scene: "road", sentence: "I run fast in the park.",
        art: [{ e: "🏃", x: 0, b: 12, s: 80, a: "walk", d: 3 }, { e: "🌳", r: 6, b: 18, s: 70 }] },
      { id: "yr-jump", word: "jump", icon: "🦘", scene: "grass", sentence: "I jump up high.",
        art: [{ e: "🧒", x: 36, b: 12, s: 90, a: "bounce", d: 1 }, { e: "🌼", x: 10, b: 8, s: 50, a: "wag", d: 2 }] },
      { id: "yr-clap", word: "clap", icon: "👏", scene: "room", sentence: "We clap our hands.",
        art: [{ e: "👏", x: 30, y: 26, s: 110, a: "pop", d: 0.8 }, { e: "✨", x: 12, y: 12, s: 50, a: "blink", d: 1 }] }]),
    pick("rw2-seasons", [
      { id: "yr-beach", word: "beach", emoji: "🏖️", icon: "🏖️", scene: "sea", sentence: "We go to the beach in summer." },
      { id: "yr-kite", word: "kite", emoji: "🪁", icon: "🪁", scene: "sky", sentence: "I fly a kite in the wind." },
      { id: "yr-coat", word: "coat", emoji: "🧥", icon: "🧥", scene: "snow", sentence: "I wear a warm coat when it is cold." },
      { id: "yr-flowers", word: "flowers", emoji: "🌸", icon: "🌸", scene: "grass", sentence: "Pretty flowers grow in the garden." },
      { id: "yr-snow", word: "snow", emoji: "❄️", icon: "❄️", scene: "snow", sentence: "White snow falls from the sky." }]));
})()));
