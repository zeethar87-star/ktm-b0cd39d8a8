// Tree Tops 2 picture words for yaqeen with animated scenes (js/wordshow.js). skill = lesson skill id in data/yaqeen-treetops.js.
// Motion types a: swapL swapR drop rise pulse walk big flip pop spin phase vanish wilt drift wag shake grow shrink fly bounce blink slide
// x/y = % from left/top, r/b = % from right/bottom, s = emoji size px, d = duration s, dl = delay, o = opacity.
(window.WORDLIB = window.WORDLIB || {}, Object.assign(window.WORDLIB, (() => {
  const pick = (skill, list) => Object.fromEntries(list.map((w) => [w.id, Object.assign({ kid: "yaqeen", bank: "yaqeen-treetops", skill }, w)]));
  return Object.assign({},
    pick("tt2-u1-l1", [
      { id: "yt-present", word: "present", emoji: "🎁", icon: "🎁🎀", scene: "room", sentence: "I give my friend a present." },
      { id: "yt-seeds", word: "seeds", icon: "🌱🌰", scene: "grass", sentence: "I plant seeds in the soil and water them.",
        art: [{ e: "🌰", x: 12, y: 16, s: 56, a: "drop", d: 2 }, { e: "🌱", x: 40, b: 12, s: 70, a: "grow", d: 3 }, { e: "💧", r: 14, y: 20, s: 44, a: "drop", d: 1.6 }] },
      { id: "yt-handbag", word: "handbag", emoji: "👜", icon: "👜", scene: "room", sentence: "Mom puts her keys in the handbag." },
      { id: "yt-fox", word: "fox", icon: "🦊🌲", scene: "grass", sentence: "The red fox runs in the grass.",
        art: [{ e: "🌲", r: 8, b: 18, s: 80 }, { e: "🦊", x: 0, b: 12, s: 80, a: "walk", d: 4 }] }]),
    pick("tt2-u1-l2", [
      { id: "yt-balloons", word: "balloons", icon: "🎈🎈", scene: "sky", sentence: "The balloons fly up into the sky.",
        art: [{ e: "🎈", x: 10, b: 6, s: 70, a: "rise", d: 4 }, { e: "🎈", x: 40, b: 6, s: 80, a: "rise", d: 5, dl: 0.5 }, { e: "🎈", x: 68, b: 6, s: 64, a: "rise", d: 3.6, dl: 1 }] },
      { id: "yt-candles", word: "candles", icon: "🕯️🔥", scene: "night", sentence: "Five candles are on the birthday cake.",
        art: [{ e: "🕯️", x: 14, y: 26, s: 70, a: "blink", d: 1.4 }, { e: "🕯️", x: 40, y: 26, s: 70, a: "blink", d: 1.2 }, { e: "🕯️", x: 66, y: 26, s: 70, a: "blink", d: 1.6 }] },
      { id: "yt-cupcake", word: "cupcake", emoji: "🧁", icon: "🧁🍓", scene: "room", sentence: "I eat a cupcake with pink cream." },
      { id: "yt-flowers", word: "flowers", emoji: "💐", icon: "💐🌸", scene: "grass", sentence: "Flowers grow in the garden." },
      { id: "yt-fork", word: "fork", emoji: "🍴", icon: "🍴🍚", scene: "room", sentence: "I eat my rice with a fork." }]),
    pick("tt2-u1-l3", [
      { id: "yt-cake", word: "cake", emoji: "🎂", icon: "🎂🎉", scene: "room", sentence: "Mom bakes a big cake for my birthday." },
      { id: "yt-chocolate", word: "chocolate", emoji: "🍫", icon: "🍫", scene: "room", sentence: "I love sweet chocolate." },
      { id: "yt-honey", word: "honey", icon: "🍯🐝", scene: "grass", sentence: "Bees make sweet honey.",
        art: [{ e: "🍯", x: 36, b: 10, s: 100 }, { e: "🐝", x: 8, y: 14, s: 54, a: "fly", d: 4 }, { e: "🐝", r: 10, y: 24, s: 44, a: "fly", d: 5, dl: 1 }] },
      { id: "yt-baby", word: "baby", emoji: "👶", icon: "👶🍼", scene: "room", sentence: "The baby sleeps in a small bed." },
      { id: "yt-candy", word: "candy", emoji: "🍬", icon: "🍬🍭", scene: "room", sentence: "I got candy at the party." }]),
    pick("tt2-u2-l1", [
      { id: "yt-bread", word: "bread", emoji: "🍞", icon: "🍞🥖", scene: "room", sentence: "We eat bread for breakfast." },
      { id: "yt-eggs", word: "eggs", icon: "🥚🍳", scene: "grass", sentence: "The hen lays eggs every morning.",
        art: [{ e: "🐔", x: 18, b: 14, s: 100, a: "wag", d: 1.6 }, { e: "🥚", x: 56, y: 8, s: 56, a: "drop", d: 2 }, { e: "🥚", x: 68, b: 12, s: 50 }] }]),
    pick("tt2-u2-l3", [
      { id: "yt-mushrooms", word: "mushrooms", emoji: "🍄", icon: "🍄🌲", scene: "grass", sentence: "Mushrooms grow in the wet forest." },
      { id: "yt-meat", word: "meat", emoji: "🥩", icon: "🥩🍖", scene: "room", sentence: "We cook the meat with onions." },
      { id: "yt-king", word: "king", emoji: "👑", icon: "👑🏰", scene: "sky", sentence: "The king wears a gold crown." }]),
    pick("tt2-u3-l1", [
      { id: "yt-chess", word: "chess", emoji: "♟️", icon: "♟️🧠", scene: "room", sentence: "Dad and I play chess." },
      { id: "yt-football", word: "football", icon: "⚽🥅", scene: "grass", sentence: "The boys kick the football.",
        art: [{ e: "🥅", r: 6, b: 16, s: 90 }, { e: "⚽", x: 8, b: 10, s: 60, a: "bounce", d: 1.2 }] },
      { id: "yt-basketball", word: "basketball", icon: "🏀🏆", scene: "room", sentence: "He throws the basketball into the net.",
        art: [{ e: "🏀", x: 20, b: 8, s: 70, a: "bounce", d: 1.1 }, { e: "🥅", r: 10, y: 14, s: 80 }] },
      { id: "yt-swimming", word: "swimming", icon: "🏊🌊", scene: "sea", sentence: "She loves swimming in the sea.",
        art: [{ e: "🏊", x: 0, b: 22, s: 76, a: "walk", d: 5 }, { e: "🌊", x: 20, b: 2, s: 90, a: "drift", d: 4 }] }]),
    pick("tt2-u3-l2", [
      { id: "yt-goalkeeper", word: "goalkeeper", icon: "🧤🥅", scene: "grass", sentence: "The goalkeeper catches the ball with gloves.",
        art: [{ e: "🥅", x: 24, b: 14, s: 100 }, { e: "🧤", x: 40, b: 20, s: 64, a: "pop", d: 1.6 }, { e: "⚽", x: 0, b: 30, s: 48, a: "slide", d: 2 }] },
      { id: "yt-referee", word: "referee", icon: "🟨🟥", scene: "grass", sentence: "The referee shows a yellow card.",
        art: [{ e: "🟨", x: 38, y: 20, s: 80, a: "pop", d: 1.8 }, { e: "⚽", x: 10, b: 10, s: 54, a: "bounce", d: 1.4 }, { e: "👀", r: 10, y: 30, s: 50, a: "blink", d: 1.4 }] },
      { id: "yt-house", word: "house", emoji: "🏠", icon: "🏠🔑", scene: "grass", sentence: "We live in a small house." },
      { id: "yt-mouse", word: "mouse", icon: "🐭🧀", scene: "room", sentence: "The small mouse eats cheese.",
        art: [{ e: "🧀", r: 12, b: 14, s: 70 }, { e: "🐭", x: 0, b: 14, s: 64, a: "walk", d: 4 }] },
      { id: "yt-cloud", word: "cloud", icon: "☁️🌤️", scene: "sky", sentence: "A white cloud floats in the sky.",
        art: [{ e: "☁️", x: 0, y: 24, s: 110, a: "drift", d: 6 }, { e: "☁️", r: 6, y: 52, s: 70, a: "drift", d: 8 }] }]),
    pick("tt2-u3-l3", [
      { id: "yt-queen", word: "queen", emoji: "👸", icon: "👸💎", scene: "sky", sentence: "The queen lives in a big castle." },
      { id: "yt-athlete", word: "athlete", icon: "🏃💪", scene: "road", sentence: "The athlete runs very fast.",
        art: [{ e: "🏃", x: 0, b: 12, s: 90, a: "walk", d: 3 }, { e: "💨", x: 0, b: 16, s: 40, a: "walk", d: 3, dl: -0.4, o: 0.6 }] }]),
    pick("tt2-u3-l4", [
      { id: "yt-medal", word: "medal", emoji: "🏅", icon: "🏅🥇", scene: "sky", sentence: "She won a gold medal." },
      { id: "yt-prize", word: "prize", emoji: "🏆", icon: "🏆🥇", scene: "road", sentence: "He won first prize in the race." }]),
    pick("tt2-u4-l1", [
      { id: "yt-sunny", word: "sunny", icon: "☀️😎", scene: "sky", sentence: "It is sunny and hot today.",
        art: [{ e: "☀️", x: 34, y: 8, s: 120, a: "spin", d: 12 }, { e: "😎", x: 10, b: 8, s: 56, a: "pulse", d: 2 }] },
      { id: "yt-rainy", word: "rainy", icon: "🌧️☂️", scene: "rainy", sentence: "It is rainy, so take an umbrella.",
        art: [{ e: "🌧️", x: 30, y: 2, s: 100, a: "drift", d: 5 }, { e: "☂️", x: 40, b: 10, s: 80, a: "pulse", d: 2 }] },
      { id: "yt-snowy", word: "snowy", icon: "❄️⛄", scene: "snow", sentence: "It is snowy and very cold.",
        art: [{ e: "⛄", x: 38, b: 8, s: 100 }, { e: "❄️", x: 12, y: 6, s: 50, a: "drop", d: 3 }, { e: "❄️", r: 12, y: 2, s: 44, a: "drop", d: 4, dl: 1 }] },
      { id: "yt-windy", word: "windy", icon: "🌬️🍃", scene: "sky", sentence: "It is windy, so we fly a kite.",
        art: [{ e: "🪁", x: 30, y: 10, s: 80, a: "wag", d: 1.6 }, { e: "🍃", x: 0, y: 40, s: 48, a: "fly", d: 3 }, { e: "🌬️", r: 8, y: 48, s: 70, a: "drift", d: 3 }] }]),
    pick("tt2-u4-l4", [
      { id: "yt-star", word: "star", icon: "⭐🌙", scene: "night", sentence: "I see a bright star at night.",
        art: [{ e: "⭐", x: 38, y: 12, s: 100, a: "pulse", d: 1.6 }, { e: "🌙", r: 10, y: 6, s: 60 }] },
      { id: "yt-shark", word: "shark", emoji: "🦈", icon: "🦈🐟", scene: "sea", sentence: "A shark swims in the deep sea." },
      { id: "yt-car", word: "car", icon: "🚗🛣️", scene: "road", sentence: "Dad drives the car to work.",
        art: [{ e: "🌳", r: 8, b: 30, s: 60 }, { e: "🚗", x: 0, b: 14, s: 90, a: "walk", d: 4 }] }]));
})()));
