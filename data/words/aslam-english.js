// كلمات اللغة الإنجليزية 5 لأسلم (Connect ت1) بالمشهد المتحرك: مفردات صعبة ومجرّدة. skill = مهارة الدرس في data/aslam-english.js.
// أنواع الحركة a: swapL swapR drop rise pulse walk big flip pop spin phase vanish wilt drift wag shake grow shrink fly bounce blink slide
// x/y = % من الشمال/فوق، r/b = % من اليمين/تحت، s = حجم الإيموجي px، d = مدة الثانية، dl = تأخير، o = شفافية.
(window.WORDLIB = window.WORDLIB || {}, Object.assign(window.WORDLIB, (() => {
  const pick = (skill, list) => Object.fromEntries(list.map((w) => [w.id, Object.assign({ kid: "aslam", bank: "aslam-english", skill }, w)]));
  return Object.assign({},
    pick("en5-u1-l1", [
      { id: "ae-crocodile", word: "crocodile", icon: "🐊🌊", scene: "sea", sentence: "The crocodile hides in the river and waits for a fish.",
        art: [{ e: "🌊", x: 4, b: 4, s: 90, a: "drift", d: 4 }, { e: "🐊", x: 30, b: 12, s: 100, a: "slide", d: 4 }, { e: "🐟", r: 8, y: 30, s: 56, a: "bounce", d: 1.4 }] },
      { id: "ae-dangerous", word: "dangerous", icon: "🔥⚠️", scene: "room", sentence: "Fire is dangerous. Do not touch it.",
        art: [{ e: "🔥", x: 40, y: 28, s: 90, a: "pulse", d: 1 }, { e: "✋", x: 6, y: 34, s: 70, a: "swapL", d: 2 }, { e: "⚠️", r: 8, y: 6, s: 60, a: "blink", d: 1 }] },
      { id: "ae-protect", word: "protect", icon: "☂️🧒", scene: "rainy", sentence: "An umbrella can protect you from the rain.",
        art: [{ e: "🌧️", x: 8, y: 0, s: 80, a: "drift", d: 3 }, { e: "☂️", x: 38, y: 14, s: 100, a: "pulse", d: 2 }, { e: "🧒", x: 42, b: 8, s: 76 }] }]),
    pick("en5-u1-l2", [
      { id: "ae-energy", word: "energy", icon: "🍌⚡", scene: "grass", sentence: "Food gives you energy to run and play.",
        art: [{ e: "🍌", x: 8, y: 24, s: 70, a: "pop", d: 2 }, { e: "⚡", x: 40, y: 10, s: 60, a: "blink", d: 1 }, { e: "🏃", x: 0, b: 10, s: 70, a: "walk", d: 3 }] }]),
    pick("en5-u1-l3", [
      { id: "ae-selfish", word: "selfish", icon: "🧒🧸🚫", scene: "room", sentence: "A selfish boy keeps all the toys and does not share.",
        art: [{ e: "🧒", x: 8, b: 10, s: 90 }, { e: "🧸", x: 38, b: 12, s: 60, a: "pulse", d: 1.6 }, { e: "🧸", x: 50, b: 12, s: 60, a: "pulse", d: 1.6, dl: 0.4 }, { e: "😢", r: 8, y: 30, s: 70, a: "shake", d: 1.2 }] },
      { id: "ae-appreciate", word: "appreciate", icon: "🙏💐", scene: "room", sentence: "I appreciate my mother. I say thank you for her help.",
        art: [{ e: "🧒", x: 10, b: 10, s: 80 }, { e: "💐", x: 44, y: 26, s: 70, a: "rise", d: 2 }, { e: "❤️", r: 10, y: 12, s: 50, a: "pulse", d: 1 }] }]),
    pick("en5-u1-l4", [
      { id: "ae-ingredients", word: "ingredients", icon: "🥚🥛🌾", scene: "room", sentence: "Eggs, flour and milk are the ingredients for a cake.",
        art: [{ e: "🥚", x: 6, y: 0, s: 56, a: "drop", d: 2 }, { e: "🥛", x: 36, y: 0, s: 56, a: "drop", d: 2, dl: 0.4 }, { e: "🌾", x: 60, y: 0, s: 56, a: "drop", d: 2, dl: 0.8 }, { e: "🎂", x: 34, b: 6, s: 90, a: "pop", d: 3 }] },
      { id: "ae-recipe", word: "recipe", icon: "📖🍳", scene: "room", sentence: "Follow the recipe step by step to cook the dish.",
        art: [{ e: "📖", x: 8, y: 28, s: 90, a: "pulse", d: 2 }, { e: "🍳", x: 46, y: 24, s: 90, a: "shake", d: 1.2 }, { e: "🥄", r: 8, y: 10, s: 56, a: "bounce", d: 1.4 }] },
      { id: "ae-traditional", word: "traditional", icon: "🍲🏺", scene: "room", sentence: "Koshari is a traditional dish that families have cooked for many years.",
        art: [{ e: "🏺", x: 8, b: 10, s: 80 }, { e: "🍲", x: 40, y: 26, s: 90, a: "pulse", d: 2 }, { e: "👵", r: 8, b: 10, s: 80, a: "wag", d: 2 }] }]),
    pick("en5-u2-l1", [
      { id: "ae-muscles", word: "muscles", icon: "💪🏋️", scene: "room", sentence: "Your muscles help you lift and move heavy things.",
        art: [{ e: "💪", x: 10, y: 24, s: 100, a: "big", d: 1.6 }, { e: "🏋️", x: 52, y: 24, s: 90, a: "bounce", d: 1.6 }] },
      { id: "ae-lungs", word: "lungs", icon: "🌬️🧒", scene: "sky", sentence: "Your lungs help you breathe in fresh air.",
        art: [{ e: "🌬️", x: 4, y: 20, s: 80, a: "drift", d: 3 }, { e: "🧒", x: 44, b: 12, s: 90, a: "grow", d: 2 }, { e: "💨", x: 24, y: 40, s: 60, a: "slide", d: 2 }] },
      { id: "ae-healthy", word: "healthy", icon: "🍎💚", scene: "grass", sentence: "Fruit and sports keep you healthy and strong.",
        art: [{ e: "🍎", x: 8, y: 26, s: 70, a: "pop", d: 2 }, { e: "🏃", x: 0, b: 10, s: 70, a: "walk", d: 4 }, { e: "💚", r: 8, y: 12, s: 56, a: "pulse", d: 1 }] },
      { id: "ae-stressed", word: "stressed", icon: "😰📝", scene: "room", sentence: "He feels stressed because the big test is tomorrow.",
        art: [{ e: "😰", x: 12, y: 26, s: 90, a: "shake", d: 0.8 }, { e: "📝", x: 50, y: 28, s: 80, a: "pulse", d: 1.6 }, { e: "⏰", r: 8, y: 6, s: 56, a: "blink", d: 1 }] },
      { id: "ae-exercise", word: "exercise", icon: "🤸🌅", scene: "grass", sentence: "I exercise every morning because it makes me strong.",
        art: [{ e: "🌅", x: 6, y: 4, s: 80, a: "rise", d: 4 }, { e: "🤸", x: 36, b: 8, s: 90, a: "bounce", d: 1.2 }, { e: "💪", r: 10, y: 34, s: 56, a: "pop", d: 1.6 }] }]),
    pick("en5-u2-l3", [
      { id: "ae-oxygen", word: "oxygen", icon: "❤️💨", scene: "room", sentence: "Blood carries oxygen to every part of the body.",
        art: [{ e: "❤️", x: 12, y: 26, s: 90, a: "pulse", d: 1 }, { e: "💨", x: 44, y: 30, s: 64, a: "slide", d: 2 }, { e: "🧒", r: 8, b: 8, s: 80 }] },
      { id: "ae-nutrients", word: "nutrients", icon: "🥕🥦", scene: "room", sentence: "Vegetables give your body nutrients to grow strong.",
        art: [{ e: "🥕", x: 8, y: 0, s: 56, a: "drop", d: 2 }, { e: "🥦", x: 30, y: 0, s: 56, a: "drop", d: 2, dl: 0.5 }, { e: "🧒", x: 54, b: 8, s: 70, a: "grow", d: 3 }] }]),
    pick("en5-u2-l4", [
      { id: "ae-pharmacist", word: "pharmacist", icon: "💊🏪", scene: "room", sentence: "The pharmacist gives you the right medicine and tells you how to use it.",
        art: [{ e: "🏪", x: 8, b: 8, s: 110 }, { e: "💊", x: 44, y: 26, s: 60, a: "slide", d: 2 }, { e: "🙂", r: 8, y: 30, s: 70, a: "pop", d: 2 }] },
      { id: "ae-paramedic", word: "paramedic", icon: "🚑🆘", scene: "road", sentence: "A paramedic comes fast in an ambulance to help people.",
        art: [{ e: "🚑", x: 0, b: 10, s: 90, a: "walk", d: 3 }, { e: "🆘", r: 8, y: 14, s: 64, a: "blink", d: 1 }] },
      { id: "ae-diagnose", word: "diagnose", icon: "🩺🔍", scene: "room", sentence: "The doctor will diagnose the illness and find its cause.",
        art: [{ e: "🤒", x: 8, y: 30, s: 80, a: "shake", d: 1.2 }, { e: "🩺", x: 42, y: 26, s: 80, a: "pulse", d: 1.6 }, { e: "🔍", r: 8, y: 24, s: 70, a: "slide", d: 2 }] }]),
    pick("en5-u3-l1", [
      { id: "ae-thunderstorm", word: "thunderstorm", icon: "⛈️⚡", scene: "rainy", sentence: "A thunderstorm has dark clouds, loud thunder and bright lightning.",
        art: [{ e: "⛈️", x: 22, y: 0, s: 110, a: "drift", d: 5 }, { e: "⚡", x: 12, y: 30, s: 64, a: "blink", d: 1.2 }, { e: "🌳", r: 10, b: 8, s: 80, a: "wag", d: 1.4 }] },
      { id: "ae-sandstorm", word: "sandstorm", icon: "🌪️🏜️", scene: "sand", sentence: "In a sandstorm the wind carries sand and dust, so it is hard.",
        art: [{ e: "🌪️", x: 0, y: 14, s: 100, a: "drift", d: 4 }, { e: "🏜️", x: 40, b: 4, s: 110 }, { e: "🐪", r: 8, b: 10, s: 70, a: "shake", d: 1 }] },
      { id: "ae-flood", word: "flood", icon: "🌊🏠", scene: "rainy", sentence: "After heavy rain, a flood covered the road with water.",
        art: [{ e: "🏠", x: 30, b: 14, s: 90 }, { e: "🌊", x: 0, b: -4, s: 130, a: "rise", d: 4 }, { e: "🌧️", r: 8, y: 0, s: 70, a: "drift", d: 3 }] },
      { id: "ae-lightning", word: "lightning", icon: "⚡🌩️", scene: "night", sentence: "Lightning flashed in the dark sky for one second.",
        art: [{ e: "🌩️", x: 20, y: 0, s: 120, a: "drift", d: 5 }, { e: "⚡", x: 40, y: 34, s: 90, a: "blink", d: 1.2 }] }]),
    pick("en5-u3-l3", [
      { id: "ae-leaped", word: "leaped", icon: "🐸⬆️", scene: "grass", sentence: "The frog leaped high over the stone.",
        art: [{ e: "⚫", x: 40, b: 8, s: 60 }, { e: "🐸", x: 10, b: 10, s: 80, a: "bounce", d: 1.2 }, { e: "⬆️", r: 10, y: 20, s: 50, a: "rise", d: 1.2 }] }]),
    pick("en5-u3-l4", [
      { id: "ae-imagination", word: "imagination", icon: "💭🏰", scene: "room", sentence: "Use your imagination to make up a story about a dragon.",
        art: [{ e: "🧒", x: 8, b: 8, s: 80 }, { e: "💭", x: 26, y: 4, s: 110, a: "pulse", d: 2 }, { e: "🐉", x: 40, y: 16, s: 56, a: "pop", d: 3 }, { e: "🏰", r: 10, y: 16, s: 56, a: "pop", d: 3, dl: 1 }] },
      { id: "ae-climax", word: "climax", icon: "📖🎢", scene: "room", sentence: "The climax is the most exciting part of the story.",
        art: [{ e: "📖", x: 8, y: 30, s: 80, a: "pulse", d: 2 }, { e: "🎢", x: 40, y: 18, s: 100, a: "big", d: 2 }, { e: "😮", r: 8, y: 30, s: 70, a: "pop", d: 2 }] }]),
    pick("en5-u3-l5", [
      { id: "ae-collage", word: "collage", icon: "🖼️📰", scene: "room", sentence: "We stick many pictures on paper to make a collage.",
        art: [{ e: "📰", x: 8, y: 0, s: 60, a: "drop", d: 2 }, { e: "🌈", x: 36, y: 0, s: 60, a: "drop", d: 2, dl: 0.5 }, { e: "📷", x: 62, y: 0, s: 60, a: "drop", d: 2, dl: 1 }, { e: "🖼️", x: 32, b: 6, s: 90, a: "pop", d: 3 }] },
      { id: "ae-overlap", word: "overlap", icon: "🔴🔵", scene: "room", sentence: "The two circles overlap in the middle.",
        art: [{ e: "🔴", x: 6, y: 26, s: 100, a: "swapR", d: 3 }, { e: "🔵", r: 6, y: 26, s: 100, a: "swapL", d: 3 }] }]),
    pick("en5-u4-l1", [
      { id: "ae-bakery", word: "bakery", icon: "🥖🥐", scene: "road", sentence: "The bakery smells good because of its fresh bread.",
        art: [{ e: "🏪", x: 6, b: 8, s: 110 }, { e: "🥖", x: 46, y: 24, s: 70, a: "bounce", d: 1.6 }, { e: "🥐", r: 8, y: 30, s: 70, a: "pulse", d: 1.6 }] }]),
    pick("en5-u4-l2", [
      { id: "ae-barn", word: "barn", icon: "🐄🌾", scene: "grass", sentence: "The cows sleep in the barn at night.",
        art: [{ e: "🏠", x: 8, b: 8, s: 110 }, { e: "🐄", x: 46, b: 10, s: 80, a: "walk", d: 4 }, { e: "🌙", r: 8, y: 6, s: 56, a: "pulse", d: 2 }] },
      { id: "ae-farmers", word: "farmers", icon: "🚜🌱", scene: "grass", sentence: "Farmers grow wheat and vegetables in the fields.",
        art: [{ e: "🚜", x: 0, b: 12, s: 90, a: "walk", d: 4 }, { e: "🌱", x: 40, b: 10, s: 50, a: "grow", d: 3 }, { e: "🌱", x: 60, b: 10, s: 50, a: "grow", d: 3, dl: 0.6 }] }]),
    pick("en5-u4-l4", [
      { id: "ae-technology", word: "technology", icon: "📱💻", scene: "room", sentence: "Modern technology helps run the smart city.",
        art: [{ e: "📱", x: 8, y: 30, s: 70, a: "pulse", d: 1.6 }, { e: "💻", x: 38, y: 24, s: 90, a: "pulse", d: 2 }, { e: "🤖", r: 8, y: 26, s: 70, a: "wag", d: 1.4 }] }]),
    pick("en5-u5-l1", [
      { id: "ae-fertile", word: "fertile", icon: "🌱🟤", scene: "grass", sentence: "Fertile land has rich soil, so plants grow well.",
        art: [{ e: "🟤", x: 30, b: 4, s: 90 }, { e: "🌱", x: 34, b: 24, s: 40, a: "grow", d: 3 }, { e: "🌾", x: 10, b: 10, s: 60, a: "grow", d: 3, dl: 0.5 }, { e: "☀️", r: 8, y: 4, s: 64, a: "spin", d: 12 }] },
      { id: "ae-cotton", word: "cotton", icon: "👕☁️", scene: "grass", sentence: "Cotton is a soft white plant used to make cloth.",
        art: [{ e: "🌱", x: 8, b: 10, s: 70, a: "grow", d: 3 }, { e: "☁️", x: 36, y: 24, s: 70, a: "drift", d: 4 }, { e: "👕", r: 8, y: 24, s: 80, a: "pop", d: 3, dl: 1 }] },
      { id: "ae-minerals", word: "minerals", icon: "⛏️💎", scene: "sand", sentence: "Minerals like gold and copper come from under the ground.",
        art: [{ e: "⛏️", x: 8, y: 20, s: 80, a: "shake", d: 1 }, { e: "💎", x: 46, b: 10, s: 70, a: "pulse", d: 1.6 }, { e: "🪙", r: 10, b: 12, s: 56, a: "spin", d: 3 }] },
      { id: "ae-electricity", word: "electricity", icon: "💡🔌", scene: "room", sentence: "Electricity makes the lights and fans work.",
        art: [{ e: "🔌", x: 8, y: 30, s: 80, a: "pulse", d: 1.2 }, { e: "💡", x: 42, y: 16, s: 90, a: "blink", d: 1.2 }, { e: "🌀", r: 8, y: 30, s: 70, a: "spin", d: 1.4 }] }]),
    pick("en5-u5-l2", [
      { id: "ae-valuable", word: "valuable", icon: "💍💰", scene: "room", sentence: "A gold ring is valuable. It costs a lot of money.",
        art: [{ e: "💍", x: 28, y: 24, s: 100, a: "pulse", d: 1.6 }, { e: "💰", x: 60, y: 0, s: 64, a: "drop", d: 2 }, { e: "✨", x: 10, y: 14, s: 50, a: "blink", d: 1 }] },
      { id: "ae-shiny", word: "shiny", icon: "✨🪙", scene: "room", sentence: "The new coin is shiny and bright.",
        art: [{ e: "🪙", x: 34, y: 24, s: 100, a: "spin", d: 3 }, { e: "✨", x: 14, y: 14, s: 56, a: "blink", d: 0.9 }, { e: "✨", r: 14, y: 34, s: 44, a: "blink", d: 0.9, dl: 0.4 }] },
      { id: "ae-rare", word: "rare", icon: "🌺❓", scene: "grass", sentence: "A rare flower is hard to find. Only one grows here.",
        art: [{ e: "🌿", x: 4, b: 8, s: 56 }, { e: "🌿", x: 22, b: 8, s: 56 }, { e: "🌺", x: 46, b: 10, s: 80, a: "pulse", d: 1.6 }, { e: "🌿", r: 18, b: 8, s: 56 }, { e: "❓", r: 6, y: 8, s: 56, a: "blink", d: 1.4 }] }]),
    pick("en5-u5-l3", [
      { id: "ae-digger", word: "digger", icon: "🏗️🏜️", scene: "sand", sentence: "The little digger scoops the sand and moves it away.",
        art: [{ e: "🏗️", x: 10, b: 12, s: 100, a: "shake", d: 1.4 }, { e: "🏜️", r: 6, b: 6, s: 90 }, { e: "💨", x: 50, y: 28, s: 50, a: "drift", d: 2 }] }]),
    pick("en5-u6-l2", [
      { id: "ae-swamp", word: "swamp", icon: "🌴💧", scene: "grass", sentence: "A swamp is wet land with mud, trees and plants.",
        art: [{ e: "🌴", x: 8, b: 20, s: 90, a: "wag", d: 3 }, { e: "💧", x: 44, y: 4, s: 50, a: "drop", d: 2 }, { e: "🌊", x: 24, b: 2, s: 80, a: "drift", d: 4 }, { e: "🐸", r: 10, b: 22, s: 56, a: "bounce", d: 1.6 }] },
      { id: "ae-survive", word: "survive", icon: "🌵💪", scene: "sand", sentence: "A cactus can survive in the desert with only a little water.",
        art: [{ e: "☀️", r: 8, y: 2, s: 80, a: "spin", d: 12 }, { e: "🌵", x: 30, b: 12, s: 110, a: "pulse", d: 2 }, { e: "💧", x: 62, y: 20, s: 40, a: "drop", d: 2.4 }] },
      { id: "ae-struggle", word: "struggle", icon: "🎒😓", scene: "room", sentence: "She had to struggle to carry the heavy bag up the stairs.",
        art: [{ e: "🎒", x: 10, b: 10, s: 100, a: "big", d: 2 }, { e: "😓", x: 48, y: 26, s: 80, a: "shake", d: 1 }, { e: "💦", r: 12, y: 18, s: 44, a: "drop", d: 1.4 }] },
      { id: "ae-shelter", word: "shelter", icon: "🏕️☔", scene: "rainy", sentence: "We stay in a shelter when it rains, and we are safe and dry.",
        art: [{ e: "🌧️", x: 8, y: 0, s: 80, a: "drift", d: 3 }, { e: "⛺", x: 32, b: 8, s: 110, a: "pulse", d: 2 }, { e: "🧒", r: 12, b: 10, s: 60, a: "walk", d: 3 }] },
      { id: "ae-elders", word: "elders", icon: "👴👵", scene: "grass", sentence: "The elders are old and wise. The children listen to them.",
        art: [{ e: "👴", x: 10, b: 10, s: 90, a: "wag", d: 2 }, { e: "👵", x: 34, b: 10, s: 90, a: "wag", d: 2, dl: 0.4 }, { e: "🧒", r: 8, b: 10, s: 60, a: "walk", d: 4 }] },
      { id: "ae-tribe", word: "tribe", icon: "👪🏕️", scene: "sand", sentence: "A tribe is a group of people who live together and share a language.",
        art: [{ e: "⛺", x: 8, b: 10, s: 80 }, { e: "👪", x: 40, b: 10, s: 80, a: "pulse", d: 2 }, { e: "⛺", r: 8, b: 10, s: 80 }, { e: "🤝", x: 44, y: 14, s: 50, a: "pulse", d: 1.2 }] },
      { id: "ae-disappointed", word: "disappointed", icon: "😞🍦", scene: "grass", sentence: "She was disappointed when her ice cream fell on the ground.",
        art: [{ e: "😞", x: 14, y: 26, s: 90, a: "wilt", d: 3 }, { e: "🍦", x: 50, y: 0, s: 70, a: "drop", d: 1.6 }] }]));
})()));
