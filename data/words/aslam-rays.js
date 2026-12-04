// Rays of Wisdom 5 picture words for aslam: abstract and harder vocabulary with animated scenes (js/wordshow.js).
// skill = chapter skill id in data/aslam-rays.js. Same shape as aslam-treetops-a.js.
// Motion types a: swapL swapR drop rise pulse walk big flip pop spin phase vanish wilt drift wag shake grow shrink fly bounce blink slide
// x/y = % from left/top, r/b = % from right/bottom, s = emoji size px, d = duration s, dl = delay, o = opacity.
(window.WORDLIB = window.WORDLIB || {}, Object.assign(window.WORDLIB, (() => {
  const pick = (skill, list) => Object.fromEntries(list.map((w) => [w.id, Object.assign({ kid: "aslam", bank: "aslam-rays", skill }, w)]));
  return Object.assign({},
    pick("rw5-lp-c1", [
      { id: "ar-strict", word: "strict", icon: "😠📏", scene: "room", sentence: "The strict teacher has many rules and does not smile.",
        art: [{ e: "😠", x: 10, y: 24, s: 90, a: "shake", d: 1.2 }, { e: "📏", x: 50, y: 30, s: 80, a: "pulse", d: 1.4 }, { e: "🚫", r: 8, y: 8, s: 50, a: "blink", d: 1.2 }] },
      { id: "ar-jealous", word: "jealous", icon: "😒🚲", scene: "room", sentence: "He felt jealous when his friend got a new bike.",
        art: [{ e: "😒", x: 8, y: 28, s: 84, a: "wag", d: 2 }, { e: "🚲", r: 8, y: 28, s: 84, a: "pulse", d: 1.4 }, { e: "💚", x: 46, y: 8, s: 44, a: "blink", d: 1.2 }] },
      { id: "ar-wealth", word: "wealth", icon: "💰👑", scene: "room", sentence: "A king with a lot of gold has great wealth.",
        art: [{ e: "💰", x: 12, y: 30, s: 90, a: "pulse", d: 1.6 }, { e: "👑", x: 50, y: 14, s: 76, a: "bounce", d: 1.8 }, { e: "🪙", r: 10, y: 0, s: 44, a: "drop", d: 2 }] }]),
    pick("rw5-lp-c1", [
      { id: "ar-polite", word: "polite", icon: "😊💬", scene: "room", sentence: "A polite boy says please and thank you.",
        art: [{ e: "🧒", x: 14, b: 8, s: 100, a: "pop", d: 2 }, { e: "💬", x: 50, y: 14, s: 70, a: "pulse", d: 1.6 }, { e: "😊", r: 10, y: 40, s: 60, a: "bounce", d: 1.4 }] }]),
    pick("rw5-lp-c2", [
      { id: "ar-gentle", word: "gentle", icon: "🐱✋", scene: "grass", sentence: "Be gentle with the baby kitten and pet it softly.",
        art: [{ e: "🐱", x: 40, b: 14, s: 90, a: "pulse", d: 2.4 }, { e: "✋", x: 8, y: 16, s: 70, a: "slide", d: 3 }, { e: "💕", r: 10, y: 10, s: 44, a: "pulse", d: 1.6 }] }]),
    pick("rw5-lp-c3", [
      { id: "ar-celebration", word: "celebration", icon: "🎉🎂", scene: "night", sentence: "We had a big celebration with music, cake and balloons.",
        art: [{ e: "🎉", x: 8, y: 20, s: 90, a: "pop", d: 1.6 }, { e: "🎂", x: 42, y: 34, s: 80, a: "pulse", d: 1.6 }, { e: "🎈", r: 8, b: 4, s: 70, a: "rise", d: 4 }] },
      { id: "ar-attic", word: "attic", icon: "🏠📦", scene: "room", sentence: "An attic is a small room under the roof.",
        art: [{ e: "🏠", x: 24, y: 6, s: 120 }, { e: "📦", x: 6, b: 6, s: 56, a: "pulse", d: 2 }, { e: "🕸️", r: 8, y: 6, s: 44, a: "wag", d: 3 }] },
      { id: "ar-chores", word: "chores", icon: "🧹🧺", scene: "room", sentence: "Washing dishes and sweeping the floor are daily chores.",
        art: [{ e: "🧹", x: 6, y: 24, s: 80, a: "wag", d: 1 }, { e: "🍽️", x: 40, y: 30, s: 70, a: "pulse", d: 1.2 }, { e: "🧺", r: 8, y: 28, s: 76, a: "bounce", d: 1.4 }] },
      { id: "ar-pale", word: "pale", icon: "🤒🤍", scene: "room", sentence: "Her face was pale and white because she was sick.",
        art: [{ e: "🤒", x: 28, y: 20, s: 110, a: "pulse", d: 2.4 }, { e: "🤍", x: 8, y: 10, s: 44, a: "drift", d: 4 }, { e: "🤍", r: 10, y: 50, s: 36, a: "drift", d: 5 }] }]),
    pick("rw5-lp-c4", [
      { id: "ar-imagination", word: "imagination", icon: "💭🌈", scene: "sky", sentence: "Use your imagination and draw a house on the moon.",
        art: [{ e: "💭", x: 8, y: 6, s: 90, a: "pulse", d: 2 }, { e: "🌈", x: 38, y: 24, s: 100, a: "grow", d: 3 }, { e: "🖍️", r: 8, b: 12, s: 56, a: "wag", d: 1.2 }] },
      { id: "ar-lonely", word: "lonely", icon: "🧒🌧️", scene: "rainy", sentence: "He felt lonely because no one was home to play.",
        art: [{ e: "🧒", x: 38, b: 10, s: 90, a: "pulse", d: 3 }, { e: "🥺", r: 10, y: 14, s: 56, a: "blink", d: 2 }, { e: "☁️", x: 6, y: 0, s: 64, a: "drift", d: 5 }] }]),
    pick("rw5-lp-c5", [
      { id: "ar-scold", word: "scold", icon: "🗣️😔", scene: "room", sentence: "Mom had to scold him for running in the house.",
        art: [{ e: "👩", x: 8, y: 20, s: 90 }, { e: "🗣️", x: 40, y: 30, s: 60, a: "shake", d: 0.8 }, { e: "😔", r: 8, y: 26, s: 80, a: "shrink", d: 2.4 }] },
      { id: "ar-treasure", word: "treasure", icon: "💎🗺️", scene: "sand", sentence: "The children dug in the sand and found a treasure.",
        art: [{ e: "🗺️", x: 6, y: 10, s: 70, a: "pulse", d: 2 }, { e: "💎", x: 42, b: 10, s: 90, a: "blink", d: 1.4 }, { e: "🪙", r: 8, y: 16, s: 50, a: "bounce", d: 1.2 }] }]),
    pick("rw5-lp-c6", [
      { id: "ar-comfortable", word: "comfortable", icon: "🛋️😌", scene: "room", sentence: "I sit on a soft, comfortable sofa and feel relaxed.",
        art: [{ e: "🛋️", x: 14, y: 24, s: 130 }, { e: "😌", x: 36, y: 10, s: 60, a: "pulse", d: 2.4 }, { e: "🧸", r: 8, y: 40, s: 56, a: "wag", d: 3 }] },
      { id: "ar-courage", word: "courage", icon: "🦁💪", scene: "grass", sentence: "It takes courage to try something new and not give up.",
        art: [{ e: "🦁", x: 32, b: 8, s: 110, a: "big", d: 2 }, { e: "💪", x: 6, y: 20, s: 70, a: "pulse", d: 1.2 }, { e: "⭐", r: 10, y: 8, s: 48, a: "blink", d: 1.4 }] },
      { id: "ar-reward", word: "reward", icon: "🏆🎁", scene: "sky", sentence: "He got a gold cup as a reward for his hard work.",
        art: [{ e: "🏆", x: 34, y: 14, s: 110, a: "pulse", d: 1.6 }, { e: "🎁", x: 6, b: 8, s: 70, a: "pop", d: 1.8 }, { e: "✨", r: 8, y: 10, s: 54, a: "blink", d: 1 }] }]),
    pick("rw5-ad-c1", [
      { id: "ar-engineer", word: "engineer", icon: "📐🌉", scene: "sky", sentence: "An engineer plans and builds bridges and machines.",
        art: [{ e: "🌉", x: 16, b: 4, s: 120 }, { e: "📐", x: 6, y: 8, s: 64, a: "flip", d: 3 }, { e: "⚙️", r: 8, y: 14, s: 64, a: "spin", d: 4 }] },
      { id: "ar-programmer", word: "programmer", icon: "⌨️🖥️", scene: "room", sentence: "A programmer writes code to make apps work.",
        art: [{ e: "🖥️", x: 30, y: 12, s: 110, a: "pulse", d: 1.6 }, { e: "⌨️", x: 8, b: 8, s: 70, a: "bounce", d: 0.8 }, { e: "🔢", r: 10, y: 20, s: 54, a: "blink", d: 1.2 }] },
      { id: "ar-impossible", word: "impossible", icon: "🐘❌", scene: "grass", sentence: "It seems impossible to lift an elephant with one hand.",
        art: [{ e: "🐘", x: 30, b: 8, s: 120 }, { e: "✋", x: 6, y: 24, s: 64, a: "shake", d: 0.8 }, { e: "❌", r: 10, y: 10, s: 60, a: "pulse", d: 1 }] }]),
    pick("rw5-ad-c2", [
      { id: "ar-mission", word: "mission", icon: "🎯🔑", scene: "sand", sentence: "My mission is to find the hidden key before sunset.",
        art: [{ e: "🎯", x: 8, y: 16, s: 80, a: "pulse", d: 1.6 }, { e: "🔑", x: 52, y: 26, s: 70, a: "bounce", d: 1.4 }, { e: "🚶", x: 0, b: 8, s: 56, a: "walk", d: 5 }] },
      { id: "ar-laptop", word: "laptop", icon: "💻🎒", scene: "room", sentence: "She opened her laptop and began to type.",
        art: [{ e: "💻", x: 28, y: 20, s: 120, a: "pop", d: 2.4 }, { e: "🎒", x: 6, b: 8, s: 64 }, { e: "💡", r: 10, y: 8, s: 50, a: "blink", d: 1.4 }] }]),
    pick("rw5-ad-c3", [
      { id: "ar-calculations", word: "calculations", icon: "🧮🔢", scene: "room", sentence: "The machine does millions of calculations in one second.",
        art: [{ e: "🖥️", x: 6, y: 24, s: 100, a: "pulse", d: 1.4 }, { e: "🧮", x: 42, y: 30, s: 80, a: "bounce", d: 1.2 }, { e: "🔢", r: 8, y: 8, s: 56, a: "blink", d: 1 }] }]),
    pick("rw5-ad-c4", [
      { id: "ar-floating", word: "floating", icon: "🎈☁️", scene: "sky", sentence: "The balloon was floating high above the trees.",
        art: [{ e: "🎈", x: 36, y: 10, s: 100, a: "drift", d: 4 }, { e: "🌳", x: 8, b: 4, s: 80 }, { e: "🌳", r: 10, b: 4, s: 90 }] },
      { id: "ar-universe", word: "universe", icon: "🌍🪐", scene: "night", sentence: "The universe has billions of stars and planets.",
        art: [{ e: "🪐", x: 10, y: 16, s: 90, a: "spin", d: 10 }, { e: "🌍", r: 12, y: 30, s: 80, a: "spin", d: 12 }, { e: "⭐", x: 44, y: 4, s: 40, a: "pulse", d: 1.2 }, { e: "⭐", x: 52, b: 6, s: 34, a: "blink", d: 1.6 }] }]),
    pick("rw5-ad-c5", [
      { id: "ar-alarm", word: "alarm", icon: "⏰🔔", scene: "room", sentence: "The alarm rang loudly and woke everyone up.",
        art: [{ e: "⏰", x: 34, y: 22, s: 110, a: "shake", d: 0.4 }, { e: "🔔", x: 8, y: 14, s: 56, a: "wag", d: 0.6 }, { e: "😴", r: 8, y: 40, s: 64, a: "pop", d: 2 }] },
      { id: "ar-alien", word: "alien", icon: "👽🛸", scene: "night", sentence: "The friendly alien waved from its spaceship.",
        art: [{ e: "🛸", x: 40, y: 6, s: 90, a: "drift", d: 4 }, { e: "👽", x: 10, b: 8, s: 96, a: "wag", d: 1.2 }, { e: "⭐", r: 8, b: 20, s: 36, a: "blink", d: 1.4 }] },
      { id: "ar-galaxy", word: "galaxy", icon: "🌌⭐", scene: "night", sentence: "A galaxy is a huge group of stars in space.",
        art: [{ e: "🌌", x: 22, y: 14, s: 140, a: "spin", d: 16 }, { e: "⭐", x: 6, y: 8, s: 36, a: "pulse", d: 1.2 }, { e: "⭐", r: 8, b: 10, s: 32, a: "blink", d: 1.6 }] }]),
    pick("rw5-ad-c6", [
      { id: "ar-mist", word: "mist", icon: "🌫️⛰️", scene: "grass", sentence: "Thick mist covered the hills early in the morning.",
        art: [{ e: "⛰️", x: 24, b: 6, s: 120 }, { e: "🌫️", x: 4, y: 30, s: 100, a: "drift", d: 5, o: 0.8 }, { e: "🌫️", r: 4, y: 44, s: 90, a: "drift", d: 6, dl: 1, o: 0.7 }] },
      { id: "ar-giant", word: "giant", icon: "🦒🌳", scene: "grass", sentence: "The giant giraffe ate leaves from the tallest tree.",
        art: [{ e: "🦒", x: 14, b: 6, s: 140, a: "big", d: 3 }, { e: "🌳", r: 8, b: 6, s: 100 }] },
      { id: "ar-blur", word: "blur", icon: "👓🌫️", scene: "room", sentence: "Without my glasses, everything looks like a blur.",
        art: [{ e: "👓", x: 32, y: 24, s: 100, a: "pulse", d: 2 }, { e: "🌫️", x: 6, y: 20, s: 90, a: "drift", d: 4, o: 0.5 }, { e: "🌫️", r: 6, y: 40, s: 80, a: "drift", d: 5, o: 0.5 }] }]));
})()));
