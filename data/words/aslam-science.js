// Aslam Science 5 (term 1) animated words. skill = lesson skill id in data/aslam-science.js (bank aslam-science).
// a motions: swapL swapR drop rise pulse walk big flip pop spin phase vanish wilt drift wag shake grow shrink fly bounce blink slide
// x/y = % from left/top, r/b = % from right/bottom, s = emoji size px, d = seconds, dl = delay, o = opacity.
(window.WORDLIB = window.WORDLIB || {}, Object.assign(window.WORDLIB, (() => {
  const pick = (skill, list) => Object.fromEntries(list.map((w) => [w.id, Object.assign({ kid: "aslam", bank: "aslam-science", skill }, w)]));
  return Object.assign({},
    pick("s5-c1-l1", [
      { id: "as-contract", word: "contract", icon: "💪🤏", scene: "room", sentence: "A muscle can contract. It gets short and thick when it pulls a bone.",
        art: [{ e: "💪", x: 14, y: 22, s: 110, a: "shrink", d: 1.8 }, { e: "🦴", r: 12, y: 34, s: 70, a: "swapL", d: 1.8 }] },
      { id: "as-relax", word: "relax", icon: "💪😌", scene: "room", sentence: "When a muscle can relax, it becomes long and soft again.",
        art: [{ e: "💪", x: 14, y: 22, s: 90, a: "grow", d: 2.4 }, { e: "😌", r: 12, y: 28, s: 80, a: "pulse", d: 2.4 }] },
      { id: "as-biceps", word: "biceps", icon: "💪🏋️", scene: "room", sentence: "The biceps is the big muscle on the front of your upper arm.",
        art: [{ e: "💪", x: 12, y: 18, s: 130, a: "big", d: 1.6 }, { e: "🏋️", r: 10, y: 30, s: 90, a: "bounce", d: 1.6 }] }]),
    pick("s5-c1-l2", [
      { id: "as-cartilage", word: "cartilage", icon: "🦴🧽", scene: "room", sentence: "Cartilage is soft and smooth. It cushions the ends of your bones.",
        art: [{ e: "🦴", x: 8, y: 26, s: 80, a: "swapR", d: 2 }, { e: "🧽", x: 42, y: 32, s: 70, a: "pulse", d: 1.4 }, { e: "🦴", r: 8, y: 26, s: 80, a: "swapL", d: 2 }] },
      { id: "as-joint", word: "joint", icon: "🦵🔄", scene: "room", sentence: "A joint, like the knee, is where two bones meet and bend.",
        art: [{ e: "🦴", x: 12, y: 40, s: 80 }, { e: "🦵", x: 44, y: 22, s: 100, a: "wag", d: 1.3 }, { e: "🔄", r: 10, y: 8, s: 50, a: "spin", d: 3 }] },
      { id: "as-elbow", word: "elbow", icon: "💪📐", scene: "room", sentence: "You bend your arm at the elbow, in the middle of your arm.",
        art: [{ e: "💪", x: 16, y: 20, s: 120, a: "wag", d: 1.4 }, { e: "📍", x: 52, y: 40, s: 50, a: "pulse", d: 1 }] }]),
    pick("s5-c1-l3", [
      { id: "as-skeleton", word: "skeleton", icon: "🦴🧍", scene: "room", sentence: "Your skeleton is all the bones in your body. It gives you your shape.",
        art: [{ e: "🦴", x: 8, y: 20, s: 80, a: "pop", d: 2.4 }, { e: "🧍", x: 38, y: 12, s: 130, a: "pulse", d: 2.4 }, { e: "🦴", r: 8, y: 50, s: 80, a: "pop", d: 2.4, dl: 0.8 }] },
      { id: "as-ribs", word: "ribs", icon: "🦴❤️", scene: "room", sentence: "Your ribs form a cage that protects your heart and lungs.",
        art: [{ e: "❤️", x: 40, y: 28, s: 80, a: "pulse", d: 1 }, { e: "🦴", x: 14, y: 26, s: 80 }, { e: "🦴", r: 14, y: 26, s: 80 }, { e: "🦴", x: 32, y: 56, s: 80 }] },
      { id: "as-skull", word: "skull", icon: "🦴🧠", scene: "room", sentence: "The skull is a hard bone that protects your soft brain.",
        art: [{ e: "🧠", x: 36, y: 40, s: 90, a: "pulse", d: 1.6 }, { e: "⛑️", x: 36, y: 6, s: 110, a: "drop", d: 2.2 }] }]),
    pick("s5-c1-l4", [
      { id: "as-backbone", word: "backbone", icon: "🐕🦴", scene: "grass", sentence: "Cats, dogs and rabbits all have a backbone down the middle of their back.",
        art: [{ e: "🐕", x: 14, b: 12, s: 110, a: "wag", d: 1 }, { e: "🦴", x: 54, y: 30, s: 70, a: "pulse", d: 1.4 }] },
      { id: "as-adapted", word: "adapted", icon: "🐇💨", scene: "grass", sentence: "A rabbit is adapted to jump. Its long back legs help it escape danger.",
        art: [{ e: "🦊", x: 0, b: 10, s: 70, a: "walk", d: 4 }, { e: "🐇", x: 52, b: 12, s: 90, a: "bounce", d: 1 }] }]),
    pick("s5-c2-l1", [
      { id: "as-seasons", word: "seasons", icon: "🌸🍂❄️", scene: "sky", sentence: "A year has four seasons: spring, summer, autumn and winter.",
        art: [0, 1, 2, 3].map((k) => ({ e: ["🌸", "☀️", "🍂", "❄️"][k], x: 34, y: 15, s: 110, a: "phase", d: 6, dl: k * 1.5 })) },
      { id: "as-wither", word: "wither", icon: "🌻🥀", scene: "snow", sentence: "In winter a plant begins to wither. Its leaves dry up and fall.",
        art: [{ e: "🌻", x: 36, b: 8, s: 110, a: "wilt", d: 3 }, { e: "❄️", x: 8, y: 0, s: 50, a: "drift", d: 4 }, { e: "❄️", r: 10, y: 4, s: 40, a: "drift", d: 5 }] }]),
    pick("s5-c2-l2", [
      { id: "as-hibernation", word: "hibernation", icon: "🐸💤", scene: "snow", sentence: "In hibernation, a frog sleeps deeply all winter to save energy.",
        art: [{ e: "🐸", x: 36, b: 10, s: 90 }, { e: "💤", x: 56, y: 24, s: 60, a: "rise", d: 2.4 }, { e: "❄️", x: 8, y: 2, s: 44, a: "drift", d: 4 }] },
      { id: "as-lizards", word: "lizards", icon: "🦎☀️", scene: "sand", sentence: "Warm sun makes lizards move fast, but cold makes them stay still.",
        art: [{ e: "🦎", x: 4, b: 12, s: 80, a: "slide", d: 2.4 }, { e: "☀️", r: 8, y: 4, s: 80, a: "spin", d: 12 }] }]),
    pick("s5-c3-l1", [
      { id: "as-germination", word: "germination", icon: "🌰🌱", scene: "grass", sentence: "When a seed starts to grow, this is called germination.",
        art: [{ e: "🌰", x: 22, b: 8, s: 70, a: "pulse", d: 2 }, { e: "🌱", x: 52, b: 12, s: 90, a: "grow", d: 3 }] },
      { id: "as-embryo", word: "embryo", icon: "🥜🌿", scene: "room", sentence: "Inside every seed is a small embryo that will grow into a plant.",
        art: [{ e: "🥜", x: 28, y: 18, s: 130, a: "pulse", d: 2 }, { e: "🌿", x: 44, y: 34, s: 40, a: "pop", d: 2 }] },
      { id: "as-starch", word: "starch", icon: "🥔🍞", scene: "room", sentence: "Potatoes and bread are full of starch, which gives you energy.",
        art: [{ e: "🥔", x: 10, y: 28, s: 80, a: "pop", d: 2 }, { e: "🍞", x: 44, y: 28, s: 80, a: "pop", d: 2, dl: 0.5 }, { e: "⚡", r: 8, y: 10, s: 50, a: "blink", d: 1 }] },
      { id: "as-iodine", word: "iodine", icon: "🧪💙", scene: "room", sentence: "Iodine turns blue-black when it touches starch.",
        art: [{ e: "🧪", x: 12, y: 30, s: 90, a: "shake", d: 1.2 }, { e: "💧", x: 44, y: 0, s: 44, a: "drop", d: 1.6 }, { e: "🔵", r: 12, b: 14, s: 70, a: "pulse", d: 1.6 }] }]),
    pick("s5-c3-l2", [
      { id: "as-moist", word: "moist", icon: "🧻💧", scene: "room", sentence: "Keep the cotton moist, not dry, and the seed will grow.",
        art: [{ e: "🧻", x: 28, b: 10, s: 100 }, { e: "💧", x: 36, y: 0, s: 40, a: "drop", d: 1.6 }, { e: "💧", x: 56, y: 0, s: 40, a: "drop", d: 1.6, dl: 0.7 }] },
      { id: "as-experiment", word: "experiment", icon: "🧪📝", scene: "room", sentence: "In an experiment, we change one thing and watch what happens.",
        art: [{ e: "🧪", x: 10, y: 28, s: 90, a: "shake", d: 1.2 }, { e: "📝", x: 44, y: 28, s: 80, a: "pulse", d: 1.6 }, { e: "👀", r: 8, y: 8, s: 56, a: "blink", d: 2 }] }]),
    pick("s5-c3-l3", [
      { id: "as-beaker", word: "beaker", icon: "🥛💧", scene: "room", sentence: "A beaker is a glass cup that scientists use for water.",
        art: [{ e: "🥛", x: 34, b: 10, s: 110, a: "pulse", d: 2 }, { e: "💧", x: 42, y: 0, s: 44, a: "drop", d: 1.4 }] },
      { id: "as-submerge", word: "submerge", icon: "🌰🌊", scene: "room", sentence: "If you submerge a seed under water, it cannot get air.",
        art: [{ e: "🌊", x: 10, b: 0, s: 150, a: "drift", d: 4 }, { e: "🌰", x: 44, y: 4, s: 56, a: "drop", d: 2 }] }]),
    pick("s5-c3-l4", [
      { id: "as-warmth", word: "warmth", icon: "☀️🌰", scene: "grass", sentence: "Seeds need warmth, like a warm room, to start growing.",
        art: [{ e: "☀️", r: 8, y: 4, s: 90, a: "spin", d: 12 }, { e: "🌰", x: 20, b: 12, s: 60, a: "pulse", d: 1.6 }, { e: "🌡️", x: 50, y: 30, s: 70, a: "rise", d: 2.4 }] },
      { id: "as-refrigerator", word: "refrigerator", icon: "🧊🥶", scene: "room", sentence: "Seeds in a refrigerator stay cold, so they do not germinate.",
        art: [{ e: "🧊", x: 12, y: 24, s: 110, a: "pulse", d: 2 }, { e: "🥶", x: 52, y: 28, s: 80, a: "shake", d: 0.8 }, { e: "🌰", r: 10, b: 10, s: 50 }] }]),
    pick("s5-c3-l5", [
      { id: "as-cotyledon", word: "cotyledon", icon: "🌰🍽️", scene: "room", sentence: "The cotyledon is the seed's food store. It feeds the baby plant.",
        art: [{ e: "🌰", x: 10, y: 28, s: 80, a: "pulse", d: 2 }, { e: "🍽️", x: 40, y: 30, s: 70, a: "pop", d: 2 }, { e: "🌱", r: 10, b: 12, s: 80, a: "grow", d: 3 }] },
      { id: "as-soil", word: "soil", icon: "🌱🟫", scene: "grass", sentence: "Roots grow down into the soil and hold the plant.",
        art: [{ e: "🟫", x: 20, b: 0, s: 170 }, { e: "🌱", x: 44, b: 22, s: 90, a: "grow", d: 3 }] }]),
    pick("s5-c4-l1", [
      { id: "as-sunlight", word: "sunlight", icon: "☀️🌿", scene: "grass", sentence: "Plants need sunlight to make their food.",
        art: [{ e: "☀️", r: 8, y: 4, s: 90, a: "spin", d: 12 }, { e: "🌿", x: 30, b: 10, s: 100, a: "grow", d: 3 }] },
      { id: "as-seedling", word: "seedling", icon: "🌱🍃", scene: "grass", sentence: "A seedling is a very young plant with small leaves.",
        art: [{ e: "🌱", x: 38, b: 10, s: 100, a: "grow", d: 3 }, { e: "🌰", x: 14, b: 8, s: 40 }] }]),
    pick("s5-c4-l2", [
      { id: "as-fertilizer", word: "fertilizer", icon: "🧴🌱", scene: "grass", sentence: "A farmer adds fertilizer to the soil to give plants more nutrients.",
        art: [{ e: "🧴", x: 10, y: 8, s: 70, a: "shake", d: 1.2 }, { e: "💧", x: 30, y: 30, s: 36, a: "drop", d: 1.6 }, { e: "🌱", x: 56, b: 12, s: 90, a: "grow", d: 3 }] },
      { id: "as-absorb", word: "absorb", icon: "🧽💧", scene: "room", sentence: "Roots absorb water from the soil, like a sponge.",
        art: [{ e: "💧", x: 42, y: 0, s: 44, a: "drop", d: 1.6 }, { e: "🧽", x: 32, b: 10, s: 100, a: "big", d: 1.6 }] }]),
    pick("s5-c5-l1", [
      { id: "as-stamen", word: "stamen", icon: "🌼🟡", scene: "grass", sentence: "The stamen makes yellow powder in the middle of a flower.",
        art: [{ e: "🌼", x: 28, y: 22, s: 130, a: "pulse", d: 2 }, { e: "🟡", x: 16, y: 8, s: 28, a: "drift", d: 3 }, { e: "🟡", r: 18, y: 14, s: 24, a: "drift", d: 4, dl: 1 }] },
      { id: "as-pistil", word: "pistil", icon: "🌺🥒", scene: "grass", sentence: "The pistil is the female part of a flower, and it becomes the fruit.",
        art: [{ e: "🌺", x: 8, y: 22, s: 110, a: "pulse", d: 2 }, { e: "🥒", r: 12, y: 34, s: 70, a: "grow", d: 3 }] },
      { id: "as-petal", word: "petal", icon: "🌸💮", scene: "grass", sentence: "A petal is the colorful part of a flower. It can fall off.",
        art: [{ e: "🌸", x: 28, y: 14, s: 120, a: "pulse", d: 2 }, { e: "💮", x: 24, y: 40, s: 36, a: "drop", d: 3 }, { e: "💮", r: 22, y: 40, s: 30, a: "drop", d: 3, dl: 1 }] }]),
    pick("s5-c5-l2", [
      { id: "as-microscope", word: "microscope", icon: "🔬🐜", scene: "room", sentence: "A microscope makes tiny things look much bigger.",
        art: [{ e: "🔬", x: 10, y: 14, s: 120 }, { e: "🐜", x: 58, y: 36, s: 30, a: "big", d: 2 }] },
      { id: "as-lens", word: "lens", icon: "🔎🐞", scene: "room", sentence: "A lens bends light and makes small things look big.",
        art: [{ e: "🔎", x: 14, y: 14, s: 100, a: "pulse", d: 2 }, { e: "🐞", x: 54, y: 36, s: 36, a: "big", d: 2 }] }]),
    pick("s5-c5-l3", [
      { id: "as-pollination", word: "pollination", icon: "🐝🌸", scene: "grass", sentence: "Bees help pollination when they carry powder from flower to flower.",
        art: [{ e: "🌼", x: 6, y: 34, s: 70 }, { e: "🌸", r: 6, y: 34, s: 70 }, { e: "🐝", x: 20, y: 22, s: 50, a: "slide", d: 3 }] },
      { id: "as-pollen", word: "pollen", icon: "🐝🟡", scene: "grass", sentence: "A bee carries yellow pollen on its legs from one flower to another.",
        art: [{ e: "🌼", x: 10, b: 12, s: 90, a: "pulse", d: 2 }, { e: "🐝", x: 44, y: 20, s: 60, a: "drift", d: 3 }, { e: "🟡", r: 14, y: 40, s: 28, a: "pop", d: 1.6 }] }]),
    pick("s5-c6-l1", [
      { id: "as-infancy", word: "infancy", icon: "👶🍼", scene: "room", sentence: "A baby needs milk and care in infancy, the first stage of life.",
        art: [{ e: "👶", x: 14, y: 22, s: 110, a: "pulse", d: 2 }, { e: "🍼", r: 14, y: 30, s: 70, a: "bounce", d: 1.6 }] },
      { id: "as-adulthood", word: "adulthood", icon: "🧑💼", scene: "room", sentence: "In adulthood, people are fully grown and many go to work.",
        art: [0, 1, 2].map((k) => ({ e: ["👶", "🧒", "🧑"][k], x: 20, y: 18, s: 110, a: "phase", d: 6, dl: k * 2 })).concat([{ e: "💼", r: 12, y: 34, s: 60, a: "bounce", d: 1.6 }]) }]),
    pick("s5-c6-l2", [
      { id: "as-inherit", word: "inherit", icon: "🧬👦", scene: "room", sentence: "Children inherit features, like hair color, from their parents.",
        art: [{ e: "🧔", x: 8, b: 10, s: 90 }, { e: "🧬", x: 40, y: 22, s: 56, a: "pulse", d: 1.6 }, { e: "👦", r: 8, b: 10, s: 70 }] },
      { id: "as-traits", word: "traits", icon: "👀🧬", scene: "room", sentence: "Eye color and hair shape are traits that pass from parents to children.",
        art: [{ e: "👀", x: 10, y: 24, s: 90, a: "blink", d: 2 }, { e: "🧬", r: 12, y: 24, s: 80, a: "spin", d: 4 }] }]),
    pick("s5-c6-l3", [
      { id: "as-diet", word: "diet", icon: "🥗🥛", scene: "room", sentence: "A healthy diet has fruit, vegetables and milk.",
        art: [{ e: "🥗", x: 34, b: 8, s: 90, a: "pop", d: 2 }, { e: "🍎", x: 12, y: 0, s: 50, a: "drop", d: 2 }, { e: "🥛", r: 12, y: 0, s: 50, a: "drop", d: 2, dl: 0.6 }] },
      { id: "as-vegetables", word: "vegetables", icon: "🥕🥦", scene: "room", sentence: "Carrots and broccoli are vegetables that keep your body strong.",
        art: [{ e: "🥕", x: 10, y: 0, s: 60, a: "drop", d: 2 }, { e: "🥦", x: 40, y: 0, s: 60, a: "drop", d: 2, dl: 0.4 }, { e: "🍅", r: 12, y: 0, s: 60, a: "drop", d: 2, dl: 0.8 }] }]),
    pick("s5-c7-l1", [
      { id: "as-newborn", word: "newborn", icon: "🐈🍼", scene: "room", sentence: "A newborn kitten is small and drinks milk from its mother.",
        art: [{ e: "🐈", x: 40, b: 10, s: 100 }, { e: "🐱", x: 12, b: 10, s: 56, a: "pulse", d: 1.4 }, { e: "🍼", r: 8, y: 20, s: 50, a: "bounce", d: 1.6 }] },
      { id: "as-hatch", word: "hatch", icon: "🥚🐣", scene: "grass", sentence: "A chick can hatch from an egg after many days.",
        art: [{ e: "🥚", x: 20, b: 12, s: 90, a: "shake", d: 0.8 }, { e: "🐣", r: 20, b: 12, s: 80, a: "pop", d: 3 }] }]),
    pick("s5-c7-l2", [
      { id: "as-reproduce", word: "reproduce", icon: "🐟🥚", scene: "sea", sentence: "Fish reproduce by laying many eggs in the water.",
        art: [{ e: "🐟", x: 8, y: 30, s: 80, a: "slide", d: 3 }, { e: "🥚", x: 44, y: 14, s: 34, a: "drop", d: 2 }, { e: "🥚", x: 58, y: 14, s: 34, a: "drop", d: 2, dl: 0.6 }] },
      { id: "as-multiply", word: "multiply", icon: "🐟➕", scene: "sea", sentence: "Fish multiply fast because one mother lays a huge number of eggs.",
        art: [{ e: "🐟", x: 8, y: 30, s: 70, a: "big", d: 2 }, { e: "🐠", x: 40, y: 22, s: 56, a: "pop", d: 2, dl: 0.5 }, { e: "🐠", r: 10, y: 40, s: 56, a: "pop", d: 2, dl: 1 }] }]),
    pick("s5-c7-l3", [
      { id: "as-species", word: "species", icon: "🐪🐸🐢", scene: "grass", sentence: "Each kind of animal, like a camel or frog, is one species.",
        art: [{ e: "🐪", x: 4, b: 12, s: 80, a: "pulse", d: 2 }, { e: "🐸", x: 40, b: 12, s: 60, a: "bounce", d: 1.4 }, { e: "🐢", r: 6, b: 12, s: 60, a: "pulse", d: 2, dl: 0.6 }] },
      { id: "as-reserve", word: "reserve", icon: "🏞️🦌", scene: "grass", sentence: "A nature reserve is a safe place where animals live and are protected.",
        art: [{ e: "🏞️", x: 18, y: 4, s: 150, a: "drift", d: 6 }, { e: "🦌", x: 0, b: 8, s: 80, a: "walk", d: 5 }, { e: "🌳", r: 6, b: 8, s: 70 }] }]),
    pick("s5-c8-l1", [
      { id: "as-weather", word: "weather", icon: "⛅🌧️", scene: "sky", sentence: "Today the weather is sunny, but tomorrow it may be rainy.",
        art: [0, 1, 2].map((k) => ({ e: ["☀️", "☁️", "🌧️"][k], x: 34, y: 15, s: 120, a: "phase", d: 6, dl: k * 2 })) },
      { id: "as-forecast", word: "forecast", icon: "📺🌦️", scene: "room", sentence: "The weather forecast on TV says tomorrow will be rainy.",
        art: [{ e: "📺", x: 14, y: 22, s: 110, a: "pulse", d: 2 }, { e: "🌦️", r: 12, y: 18, s: 80, a: "pop", d: 2.4 }] }]),
    pick("s5-c8-l2", [
      { id: "as-compass", word: "compass", icon: "🧭⬆️", scene: "sand", sentence: "A compass shows which way is north, south, east or west.",
        art: [{ e: "🧭", x: 28, y: 14, s: 130, a: "wag", d: 2 }, { e: "⬆️", r: 14, y: 8, s: 56, a: "pulse", d: 1 }] },
      { id: "as-wind", word: "wind", icon: "🌬️🍃", scene: "sky", sentence: "The wind pushes the clouds across the sky.",
        art: [{ e: "🌬️", x: 4, y: 26, s: 90, a: "drift", d: 3 }, { e: "☁️", x: 40, y: 14, s: 80, a: "drift", d: 6 }, { e: "🍃", r: 10, y: 44, s: 50, a: "fly", d: 3 }] }]),
    pick("s5-c8-l3", [
      { id: "as-satellite", word: "satellite", icon: "🛰️🌍", scene: "night", sentence: "A satellite in space takes pictures of the clouds over Earth.",
        art: [{ e: "🌍", x: 22, b: -6, s: 150 }, { e: "🛰️", x: 8, y: 10, s: 70, a: "drift", d: 5 }, { e: "📷", r: 10, y: 14, s: 44, a: "blink", d: 1.4 }] },
      { id: "as-radar", word: "radar", icon: "📡🌧️", scene: "rainy", sentence: "A radar uses radio waves to find where it is raining.",
        art: [{ e: "📡", x: 14, y: 26, s: 100, a: "spin", d: 4 }, { e: "🌧️", r: 10, y: 6, s: 80, a: "drift", d: 4 }] }]),
    pick("s5-c9-l1", [
      { id: "as-evaporation", word: "evaporation", icon: "☀️💧⬆️", scene: "sea", sentence: "In evaporation, the sun heats water and it rises into the air.",
        art: [{ e: "☀️", r: 8, y: 2, s: 80, a: "spin", d: 12 }, { e: "🌊", x: 8, b: 2, s: 110, a: "drift", d: 4 }, { e: "💧", x: 24, y: 44, s: 44, a: "rise", d: 2.4 }, { e: "💧", x: 52, y: 44, s: 44, a: "rise", d: 2.4, dl: 1 }] },
      { id: "as-vapor", word: "vapor", icon: "💨💧", scene: "sky", sentence: "Water vapor is a gas in the air, and you cannot see it.",
        art: [{ e: "💧", x: 20, y: 40, s: 60, a: "vanish", d: 2.4 }, { e: "💨", x: 48, y: 36, s: 70, a: "rise", d: 2.4 }, { e: "👀", r: 10, y: 8, s: 50, a: "blink", d: 1.6 }] }]),
    pick("s5-c9-l2", [
      { id: "as-condensation", word: "condensation", icon: "🥤💧", scene: "room", sentence: "Drops on a cold glass come from condensation, not from inside.",
        art: [{ e: "🥛", x: 34, b: 8, s: 110 }, { e: "💧", x: 38, y: 30, s: 28, a: "drop", d: 2.5 }, { e: "💧", x: 56, y: 28, s: 28, a: "drop", d: 2.5, dl: 1 }, { e: "❄️", r: 8, y: 6, s: 44, a: "pulse", d: 1.6 }] },
      { id: "as-steam", word: "steam", icon: "♨️☕", scene: "room", sentence: "Hot water gives off steam, which rises into the air.",
        art: [{ e: "☕", x: 34, b: 10, s: 100 }, { e: "💨", x: 34, y: 22, s: 56, a: "rise", d: 2.4 }, { e: "💨", x: 52, y: 22, s: 56, a: "rise", d: 2.4, dl: 1 }] }]),
    pick("s5-c9-l3", [
      { id: "as-droplets", word: "droplets", icon: "☁️💧", scene: "sky", sentence: "Many tiny droplets together make a cloud.",
        art: [{ e: "☁️", x: 26, y: 16, s: 120, a: "big", d: 3 }, { e: "💧", x: 16, y: 40, s: 30, a: "drift", d: 2 }, { e: "💧", x: 40, y: 48, s: 30, a: "drift", d: 2.4 }, { e: "💧", r: 14, y: 42, s: 30, a: "drift", d: 2.8 }] },
      { id: "as-cycle", word: "cycle", icon: "🌊☁️🌧️", scene: "sky", sentence: "The water cycle goes round and round: sea, cloud, rain, river.",
        art: [{ e: "🌊", x: 6, b: 2, s: 90, a: "drift", d: 4 }, { e: "💧", x: 14, y: 40, s: 40, a: "rise", d: 2.4 }, { e: "☁️", x: 32, y: 8, s: 90, a: "drift", d: 5 }, { e: "🌧️", r: 8, y: 30, s: 70, a: "pulse", d: 1.6 }] }]));
})()));
