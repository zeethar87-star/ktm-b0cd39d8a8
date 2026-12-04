// Yaqeen English 2 word scenes (js/wordshow.js). skill = lesson id in data/yaqeen-english.js. Same shape as aslam-treetops-b.js.
// Motions a: swapL swapR drop rise pulse walk big flip pop spin phase vanish wilt drift wag shake grow shrink fly bounce blink slide
// x/y = % from left/top, r/b = % from right/bottom, s = emoji size px, d = seconds, dl = delay, o = opacity.
(window.WORDLIB = window.WORDLIB || {}, Object.assign(window.WORDLIB, (() => {
  const pick = (skill, list) => Object.fromEntries(list.map((w) => [w.id, Object.assign({ kid: "yaqeen", bank: "yaqeen-english", skill }, w)]));
  return Object.assign({},
    pick("e2-objects", [
      { id: "ye-chair", word: "chair", emoji: "🪑", icon: "🪑", scene: "room", sentence: "I sit on a chair at my desk." },
      { id: "ye-bag", word: "bag", emoji: "🎒", icon: "🎒", scene: "road", sentence: "I put my books in my bag." },
      { id: "ye-door", word: "door", emoji: "🚪", icon: "🚪", scene: "room", sentence: "Please open the door for me." },
      { id: "ye-window", word: "window", emoji: "🪟", icon: "🪟", scene: "room", sentence: "I look out of the window." },
      { id: "ye-pen", word: "pen", emoji: "🖊️", icon: "🖊️", scene: "room", sentence: "I write my name with a pen." },
      { id: "ye-ruler", word: "ruler", emoji: "📏", icon: "📏", scene: "room", sentence: "I make a straight line with a ruler." }]),
    pick("e2-colors", [
      { id: "ye-red", word: "red", icon: "🔴", scene: "grass", sentence: "The apple is red.",
        art: [{ e: "🍎", x: 12, y: 26, s: 100, a: "pulse", d: 1.6 }, { e: "🔴", x: 56, y: 30, s: 90, a: "pulse", d: 1.6, dl: 0.4 }] },
      { id: "ye-blue", word: "blue", icon: "🔵", scene: "sea", sentence: "The sea is blue.",
        art: [{ e: "🌊", x: 12, y: 26, s: 100, a: "drift", d: 3 }, { e: "🔵", x: 56, y: 30, s: 90, a: "pulse", d: 1.6 }] },
      { id: "ye-green", word: "green", icon: "🟢", scene: "grass", sentence: "The frog is green.",
        art: [{ e: "🐸", x: 12, y: 28, s: 100, a: "bounce", d: 1.2 }, { e: "🟢", x: 56, y: 30, s: 90, a: "pulse", d: 1.6 }] }]),
    pick("e2-u2-shapes", [
      { id: "ye-circle", word: "circle", emoji: "⚪", icon: "⚪", scene: "sky", sentence: "The moon is a big circle." },
      { id: "ye-square", word: "square", emoji: "⬜", icon: "⬜", scene: "room", sentence: "My window is a square." },
      { id: "ye-triangle", word: "triangle", emoji: "🔺", icon: "🔺", scene: "room", sentence: "A triangle has three sides." }]),
    pick("e2-u1-sounds", [
      { id: "ye-cat", word: "cat", emoji: "🐱", icon: "🐱", scene: "room", sentence: "The cat drinks milk." },
      { id: "ye-hat", word: "hat", emoji: "🎩", icon: "🎩", scene: "room", sentence: "He wears a black hat." },
      { id: "ye-map", word: "map", emoji: "🗺️", icon: "🗺️", scene: "sand", sentence: "We look at the map." },
      { id: "ye-cap", word: "cap", emoji: "🧢", icon: "🧢", scene: "sand", sentence: "I wear a cap in the sun." },
      { id: "ye-hen", word: "hen", emoji: "🐔", icon: "🐔", scene: "grass", sentence: "The hen lays an egg." }]),
    pick("e2-u2-sounds", [
      { id: "ye-dog", word: "dog", emoji: "🐶", icon: "🐶", scene: "grass", sentence: "My dog plays with a ball." },
      { id: "ye-box", word: "box", emoji: "📦", icon: "📦", scene: "room", sentence: "The toy is in the box." },
      { id: "ye-fox", word: "fox", emoji: "🦊", icon: "🦊", scene: "grass", sentence: "The fox runs in the grass." },
      { id: "ye-sun", word: "sun", emoji: "☀️", icon: "☀️", scene: "sky", sentence: "The sun is hot and bright." },
      { id: "ye-cup", word: "cup", emoji: "☕", icon: "☕", scene: "room", sentence: "I drink milk from a cup." }]),
    pick("e2-u2-longa", [
      { id: "ye-cake", word: "cake", emoji: "🎂", icon: "🎂", scene: "room", sentence: "We eat a cake on my birthday." },
      { id: "ye-grapes", word: "grapes", emoji: "🍇", icon: "🍇", scene: "grass", sentence: "I like to eat sweet grapes." }]),
    pick("e2-u4-longou", [
      { id: "ye-nose", word: "nose", emoji: "👃", icon: "👃", scene: "grass", sentence: "I smell the flower with my nose." },
      { id: "ye-rose", word: "rose", emoji: "🌹", icon: "🌹", scene: "grass", sentence: "A red rose smells so nice." }]),
    pick("e2-u4-th", [
      { id: "ye-teeth", word: "teeth", emoji: "🦷", icon: "🦷", scene: "room", sentence: "I brush my teeth every day." }]),
    pick("e2-u5-sh", [
      { id: "ye-sheep", word: "sheep", emoji: "🐑", icon: "🐑", scene: "grass", sentence: "The sheep eats green grass." },
      { id: "ye-ship", word: "ship", emoji: "🚢", icon: "🚢", scene: "sea", sentence: "A big ship sails on the sea." },
      { id: "ye-shop", word: "shop", emoji: "🏪", icon: "🏪", scene: "road", sentence: "I buy bread at the shop." },
      { id: "ye-fish", word: "fish", emoji: "🐟", icon: "🐟", scene: "sea", sentence: "The fish swims in the water." },
      { id: "ye-brush", word: "brush", emoji: "🪥", icon: "🪥", scene: "room", sentence: "I use a brush to clean my teeth." }]),
    pick("e2-u6-ch", [
      { id: "ye-cheese", word: "cheese", emoji: "🧀", icon: "🧀", scene: "room", sentence: "I like cheese on my bread." },
      { id: "ye-chicken", word: "chicken", emoji: "🍗", icon: "🍗", scene: "room", sentence: "We eat chicken for dinner." },
      { id: "ye-beach", word: "beach", emoji: "🏖️", icon: "🏖️", scene: "sea", sentence: "We play in the sand at the beach." }]),
    pick("e2-words", [
      { id: "ye-book", word: "book", emoji: "📖", icon: "📖", scene: "room", sentence: "I read a story in my book." },
      { id: "ye-pencil", word: "pencil", emoji: "✏️", icon: "✏️", scene: "room", sentence: "I draw a house with a pencil." },
      { id: "ye-ball", word: "ball", emoji: "⚽", icon: "⚽", scene: "grass", sentence: "The boy kicks the ball." },
      { id: "ye-balloon", word: "balloon", emoji: "🎈", icon: "🎈", scene: "sky", sentence: "The red balloon goes up in the sky." },
      { id: "ye-sandwich", word: "sandwich", emoji: "🥪", icon: "🥪", scene: "room", sentence: "I eat a cheese sandwich for lunch." },
      { id: "ye-bed", word: "bed", emoji: "🛏️", icon: "🛏️", scene: "night", sentence: "I sleep in my bed." },
      { id: "ye-tree", word: "tree", emoji: "🌳", icon: "🌳", scene: "grass", sentence: "A bird sits in the tree." },
      { id: "ye-bird", word: "bird", emoji: "🐦", icon: "🐦", scene: "sky", sentence: "The bird sings in the tree." }]),
    pick("e2-u3-actions", [
      { id: "ye-draw", word: "draw", icon: "🖍️", scene: "room", sentence: "I draw a picture of a house.",
        art: [{ e: "🖍️", x: 10, y: 30, s: 90, a: "wag", d: 1.2 }, { e: "🖼️", x: 50, y: 26, s: 100, a: "pulse", d: 2 }] },
      { id: "ye-sing", word: "sing", icon: "🎤", scene: "night", sentence: "I sing a happy song.",
        art: [{ e: "🎤", x: 10, y: 30, s: 90, a: "wag", d: 1.2 }, { e: "🎵", x: 46, y: 8, s: 60, a: "rise", d: 2 }, { e: "🎶", r: 10, y: 22, s: 60, a: "rise", d: 2.4, dl: 0.8 }] },
      { id: "ye-clean", word: "clean", icon: "🧹", scene: "room", sentence: "I clean my desk every day.",
        art: [{ e: "🧹", x: 14, y: 30, s: 90, a: "wag", d: 1 }, { e: "✨", x: 55, y: 22, s: 70, a: "blink", d: 1.2 }] }]),
    pick("e2-u3-commands", [
      { id: "ye-clap", word: "clap", icon: "👏", scene: "room", sentence: "We clap for the song.",
        art: [{ e: "👏", x: 30, y: 26, s: 110, a: "pop", d: 0.8 }, { e: "✨", x: 12, y: 12, s: 50, a: "blink", d: 1 }, { e: "✨", r: 12, y: 18, s: 44, a: "blink", d: 1.2, dl: 0.4 }] },
      { id: "ye-raise", word: "raise", icon: "✋", scene: "room", sentence: "I raise my hand to answer.",
        art: [{ e: "🧒", x: 30, b: 8, s: 90 }, { e: "✋", x: 44, y: 14, s: 70, a: "rise", d: 1.6 }] }]),
    pick("e2-u4-routines", [
      { id: "ye-sleep", word: "sleep", icon: "😴", scene: "night", sentence: "I sleep at night.",
        art: [{ e: "😴", x: 34, y: 28, s: 90, a: "pulse", d: 2.4 }, { e: "🌙", r: 8, y: 4, s: 60, a: "pulse", d: 3 }, { e: "💤", x: 58, y: 10, s: 60, a: "rise", d: 2 }] },
      { id: "ye-eat", word: "eat", icon: "🍽️", scene: "room", sentence: "I eat an apple for lunch.",
        art: [{ e: "🍎", x: 14, y: 30, s: 80, a: "shrink", d: 2.5 }, { e: "😋", x: 52, y: 30, s: 90, a: "pulse", d: 1.2 }] },
      { id: "ye-walk", word: "walk", icon: "🚶", scene: "road", sentence: "I walk to school with my friend.",
        art: [{ e: "🚶", x: 0, b: 12, s: 80, a: "walk", d: 5 }, { e: "🏫", r: 6, b: 18, s: 70 }] }]),
    pick("e2-u5-home", [
      { id: "ye-wash", word: "wash", icon: "🧼", scene: "room", sentence: "I wash the dishes after lunch.",
        art: [{ e: "🧼", x: 10, y: 28, s: 70, a: "bounce", d: 1.2 }, { e: "🍽️", x: 46, y: 32, s: 80, a: "pulse", d: 1.6 }, { e: "💧", x: 30, y: 4, s: 50, a: "drop", d: 1.4 }] },
      { id: "ye-cook", word: "cook", icon: "🍲", scene: "room", sentence: "My mom likes to cook dinner.",
        art: [{ e: "🍲", x: 30, y: 34, s: 100, a: "shake", d: 1.5 }, { e: "♨️", x: 36, y: 6, s: 60, a: "rise", d: 1.6 }] },
      { id: "ye-watch", word: "watch", icon: "📺", scene: "room", sentence: "We watch a funny show on TV.",
        art: [{ e: "📺", x: 30, y: 22, s: 110, a: "blink", d: 1.4 }, { e: "👀", x: 38, b: 6, s: 56, a: "pulse", d: 1.2 }] }]));
})()));
