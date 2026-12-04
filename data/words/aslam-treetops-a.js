// كلمات Tree Tops 5 لأسلم بالمشهد المتحرك (js/wordshow.js). skill = مهارة الدرس في data/aslam-treetops.js.
// أنواع الحركة a: swapL swapR drop rise pulse walk big flip pop spin phase vanish wilt drift wag shake grow shrink fly bounce blink slide
// x/y = % من الشمال/فوق، r/b = % من اليمين/تحت، s = حجم الإيموجي px، d = مدة الثانية، dl = تأخير، o = شفافية.
(window.WORDLIB = window.WORDLIB || {}, Object.assign(window.WORDLIB, (() => {
  const A = (kid, bank, skill, list) => Object.fromEntries(list.map((w) => [w.id, Object.assign({ kid, bank, skill }, w)]));
  return A("aslam", "aslam-treetops", "tt5-u1-l1", [
    { id: "ship", word: "ship", emoji: "🚢", icon: "🚢", scene: "sea", prep: "on a ship", sentence: "A big ship sails on the sea." },
    { id: "camel", word: "camel", emoji: "🐪", icon: "🐪", scene: "sand", prep: "on a camel", sentence: "The camel walks in the hot desert." },
    { id: "plane", word: "plane", emoji: "✈️", icon: "✈️", scene: "sky", prep: "by plane", sentence: "The plane flies high in the sky." },
    { id: "train", word: "train", emoji: "🚆", icon: "🚆", scene: "rails", prep: "by train", sentence: "The train goes fast on the rails." },
    { id: "ferry", word: "ferry", emoji: "⛴️", icon: "⛴️", scene: "sea", prep: "by ferry", sentence: "The ferry takes cars across the river." },
    { id: "bus", word: "bus", emoji: "🚌", icon: "🚌", scene: "road", prep: "on a bus", sentence: "The bus takes children to school." },
  ]);
})(), (() => {
  const pick = (skill, list) => Object.fromEntries(list.map((w) => [w.id, Object.assign({ kid: "aslam", bank: "aslam-treetops", skill }, w)]));
  return Object.assign({},
    pick("tt5-u1-l4", [{ id: "barter", word: "barter", icon: "🐓🔁🍎", scene: "sand", sentence: "Long ago, people used to barter. They swapped a hen for apples, with no money!",
      art: [{ e: "🐓", x: 8, y: 30, s: 70, a: "swapL", d: 3 }, { e: "🍎", x: 62, y: 30, s: 70, a: "swapR", d: 3 }, { e: "🤝", x: 42, y: 38, s: 60, a: "pulse", d: 1 }] }]),
    pick("tt5-u2-l2", [{ id: "gravity", word: "gravity", icon: "🍎⬇️🌍", scene: "sky", sentence: "Gravity pulls everything down to the Earth, like a falling apple.",
      art: [{ e: "🍎", x: 44, y: 6, s: 70, a: "drop", d: 1.6 }, { e: "🌍", x: 30, b: -8, s: 120 }, { e: "⬇️", x: 76, y: 25, s: 70, a: "pulse", d: 1 }] }]),
    pick("tt5-u3-l1", [
      { id: "pioneer", word: "pioneer", icon: "🚶🚩", scene: "sand", sentence: "A pioneer goes first and shows the way for everyone behind.",
        art: [{ e: "🚶", x: 0, b: 12, s: 36, a: "walk", d: 4, dl: -0.9 }, { e: "🚶", x: 0, b: 12, s: 36, a: "walk", d: 4, dl: -0.6 }, { e: "🚶", x: 0, b: 12, s: 36, a: "walk", d: 4, dl: -0.3 }, { e: "🚶", x: 0, b: 12, s: 64, a: "walk", d: 4 }, { e: "🚩", r: 6, b: 30, s: 48, a: "pulse", d: 1 }] },
      { id: "prominent", word: "prominent", icon: "🕺✨", scene: "night", sentence: "A prominent person is well known. Everyone looks at the star on the stage.",
        art: [{ e: "✨", x: 25, y: 0, s: 150, a: "pulse", d: 1.4, o: 0.25 }, { e: "🕺", x: 38, y: 18, s: 100, a: "big", d: 1.4 }, { e: "👀👀👀👀👀👀", x: 8, b: 6, s: 34 }] }]),
    pick("tt5-u4-l1", [
      { id: "annual", word: "annual", icon: "📅🎂", scene: "sky", sentence: "An annual party comes once every year, like a birthday.",
        art: [{ e: "📅", x: 12, y: 20, s: 90, a: "flip", d: 3 }, { e: "🎂", x: 52, y: 20, s: 100, a: "pop", d: 3 }, { e: "🔁", x: 40, b: 6, s: 44, a: "spin", d: 3 }] },
      { id: "lunar", word: "lunar", icon: "🌔", scene: "night", sentence: "Lunar means about the moon. The moon changes shape every night.",
        art: [0, 1, 2, 3, 4].map((k) => ({ e: ["🌑", "🌒", "🌓", "🌔", "🌕"][k], x: 34, y: 15, s: 110, a: "phase", d: 5, dl: k })).concat([{ e: "⭐", x: 6, y: 6, s: 36 }, { e: "⭐", r: 6, y: 14, s: 30 }]) }]),
    pick("tt5-u4-l4", [{ id: "drought", word: "drought", icon: "🏜️☀️", scene: "sand", sentence: "In a drought there is no rain for a long time, and the land turns dry.",
      art: [{ e: "☀️", r: 8, y: 4, s: 80, a: "spin", d: 12 }, { e: "🏜️", x: 8, b: 4, s: 110 }, { e: "💧", x: 44, y: 18, s: 56, a: "vanish", d: 2.4 }, { e: "🥀", x: 62, b: 16, s: 56, a: "wilt", d: 3 }] }]),
    pick("tt5-u3-l4", [{ id: "loyal", word: "loyal", icon: "🐕❤️🧒", scene: "rainy", sentence: "A loyal dog stays with you, even in the storm.",
      art: [{ e: "⛈️", x: 6, y: 0, s: 64, a: "drift", d: 5 }, { e: "🐕", x: 22, b: 12, s: 104, a: "wag", d: 1 }, { e: "🧒", x: 58, b: 12, s: 84 }, { e: "❤️", x: 46, y: 40, s: 40, a: "pulse", d: 1 }] }]));
})()));
