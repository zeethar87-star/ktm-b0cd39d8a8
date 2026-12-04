// Math words for Aslam (grade 5, term 1) as animated scenes: hard and abstract terms. skill = lesson skill id in data/aslam-math.js.
// Motion types a: swapL swapR drop rise pulse walk big flip pop spin phase vanish wilt drift wag shake grow shrink fly bounce blink slide
// x/y = % from left/top, r/b = % from right/bottom, s = emoji size px, d = seconds, dl = delay, o = opacity.
(window.WORDLIB = window.WORDLIB || {}, Object.assign(window.WORDLIB, (() => {
  const pick = (skill, list) => Object.fromEntries(list.map((w) => [w.id, Object.assign({ kid: "aslam", bank: "aslam-math", skill }, w)]));
  return Object.assign({},
    pick("m5-frac-dec", [
      { id: "am-decimal", word: "decimal", icon: "🔢🍕", scene: "room", sentence: "A decimal like 0.5 uses a point to show half of one pizza.",
        art: [{ e: "🍕", x: 8, y: 26, s: 90, a: "pulse", d: 2 }, { e: "➡️", x: 42, y: 34, s: 50, a: "slide", d: 2 }, { e: "0.5", r: 8, y: 30, s: 60, a: "pop", d: 2 }] },
      { id: "am-fractions", word: "fractions", icon: "🍰🔢", scene: "room", sentence: "Fractions show parts of a whole, like three slices of a pizza.",
        art: [{ e: "🍕", x: 6, y: 20, s: 96, a: "pop", d: 3 }, { e: "3/4", r: 8, y: 30, s: 64, a: "pulse", d: 1.6 }] }]),
    pick("m5-place-value", [
      { id: "am-multiplied", word: "multiplied", icon: "✖️🔟", scene: "room", sentence: "A number multiplied by 10 moves each digit one place to the left.",
        art: [{ e: "3", x: 6, y: 30, s: 70, a: "pulse", d: 2 }, { e: "✖️🔟", x: 30, y: 30, s: 50, a: "spin", d: 3 }, { e: "30", r: 8, y: 26, s: 80, a: "grow", d: 2 }] },
      { id: "am-divide", word: "divide", icon: "➗🍪", scene: "room", sentence: "To divide is to share equally: 8 cookies for 2 children is 4 each.",
        art: [{ e: "🍪🍪🍪🍪", x: 6, y: 0, s: 40, a: "drop", d: 2 }, { e: "🍪🍪🍪🍪", x: 6, y: 20, s: 40, a: "drop", d: 2, dl: 0.4 }, { e: "🧒", x: 10, b: 6, s: 80, a: "bounce", d: 1.6 }, { e: "🧒", r: 12, b: 6, s: 80, a: "bounce", d: 1.6, dl: 0.3 }, { e: "➗", x: 44, y: 44, s: 54, a: "pulse", d: 1.2 }] }]),
    pick("m5-decompose", [
      { id: "am-decompose", word: "decompose", icon: "🧩🔢", scene: "room", sentence: "To decompose 345 means to break it into 300, 40 and 5.",
        art: [{ e: "345", x: 32, y: 4, s: 64, a: "pulse", d: 2 }, { e: "300", x: 4, y: 52, s: 44, a: "drop", d: 2 }, { e: "40", x: 40, y: 52, s: 44, a: "drop", d: 2, dl: 0.3 }, { e: "5", r: 10, y: 52, s: 44, a: "drop", d: 2, dl: 0.6 }] },
      { id: "am-expanded", word: "expanded", icon: "🔢📖", scene: "room", sentence: "In expanded form, 24 is written as 20 plus 4.",
        art: [{ e: "24", x: 10, y: 24, s: 64, a: "grow", d: 2 }, { e: "➡️", x: 42, y: 30, s: 48, a: "pulse", d: 1.2 }, { e: "20➕4", r: 4, y: 28, s: 50, a: "pop", d: 2 }] }]),
    pick("m5-u1-l4", [
      { id: "am-compare", word: "compare", icon: "🔍🔢", scene: "room", sentence: "We compare 0.5 and 0.45 to see which number is bigger.",
        art: [{ e: "⚖️", x: 36, y: 6, s: 70, a: "pulse", d: 2 }, { e: "0.5", x: 6, y: 52, s: 54, a: "big", d: 2 }, { e: "0.45", r: 6, y: 52, s: 48, a: "shrink", d: 2 }] }]),
    pick("m5-u1-l5", [
      { id: "am-round", word: "round", icon: "🎯🔢", scene: "room", sentence: "Round 4.7 up to 5, because it is closer to 5 than to 4.",
        art: [{ e: "4.7", x: 8, y: 30, s: 56, a: "pulse", d: 1.6 }, { e: "➡️", x: 40, y: 34, s: 48, a: "slide", d: 1.6 }, { e: "5", r: 10, y: 24, s: 80, a: "pop", d: 1.6 }] },
      { id: "am-nearest", word: "nearest", icon: "📍🔟", scene: "room", sentence: "Find the nearest ten: 38 is closest to 40.",
        art: [{ e: "30", x: 4, y: 56, s: 48 }, { e: "40", r: 6, y: 56, s: 48, a: "pulse", d: 1.4 }, { e: "📍", x: 58, y: 12, s: 56, a: "bounce", d: 1.4 }, { e: "38", x: 46, y: 56, s: 36 }] }]),
    pick("m5-u1-l6", [
      { id: "am-estimate", word: "estimate", icon: "🤔🔢", scene: "room", sentence: "Estimate 3.9 plus 5.1 by rounding: about 4 plus 5 is 9.",
        art: [{ e: "3.9➕5.1", x: 8, y: 6, s: 44, a: "pulse", d: 2 }, { e: "⬇️", x: 44, y: 34, s: 44, a: "bounce", d: 1.4 }, { e: "≈ 9", x: 26, y: 58, s: 56, a: "pop", d: 2 }] },
      { id: "am-strategy", word: "strategy", icon: "🗺️🎯", scene: "grass", sentence: "A good strategy is a smart plan that helps you reach the answer.",
        art: [{ e: "🗺️", x: 6, y: 24, s: 80, a: "pulse", d: 2 }, { e: "➡️", x: 42, y: 32, s: 48, a: "slide", d: 1.6 }, { e: "🎯", r: 8, y: 24, s: 80, a: "pop", d: 2 }] }]),
    pick("m5-u1-l7", [
      { id: "am-carry", word: "carry", icon: "🎒➕", scene: "room", sentence: "When digits add up to ten or more, carry one to the next place.",
        art: [{ e: "9➕8", x: 6, y: 50, s: 52, a: "pulse", d: 2 }, { e: "1️⃣", x: 62, y: 2, s: 56, a: "drop", d: 2 }, { e: "7️⃣", r: 6, y: 50, s: 56 }] },
      { id: "am-column", word: "column", icon: "🔢⬇️", scene: "room", sentence: "Line up the digits in the same column, one under the other.",
        art: [{ e: "5️⃣", x: 40, y: 2, s: 50 }, { e: "➕", x: 40, y: 28, s: 44 }, { e: "3️⃣", x: 40, y: 52, s: 50 }, { e: "⬇️", x: 68, y: 26, s: 52, a: "pulse", d: 1.2 }] }]),
    pick("m5-u1-l8", [
      { id: "am-subtraction", word: "subtraction", icon: "➖🍪", scene: "room", sentence: "Subtraction takes away: 5 cookies minus 2 cookies leaves 3.",
        art: [{ e: "🍪🍪🍪", x: 6, y: 22, s: 48, a: "pulse", d: 2 }, { e: "🍪🍪", x: 6, y: 52, s: 48, a: "vanish", d: 2.4 }, { e: "➖", r: 10, y: 34, s: 60, a: "pulse", d: 1.2 }] },
      { id: "am-borrow", word: "borrow", icon: "🤝🔟", scene: "room", sentence: "If the top digit is too small, borrow ten from the next place.",
        art: [{ e: "🔟", x: 6, y: 16, s: 70, a: "swapR", d: 3 }, { e: "3️⃣", r: 14, y: 40, s: 70, a: "pulse", d: 1.5 }, { e: "🤝", x: 38, y: 58, s: 50, a: "pulse", d: 1.5 }] }]),
    pick("m5-u1-l9", [
      { id: "am-difference", word: "difference", icon: "↔️➖", scene: "room", sentence: "The difference between 5 and 2 is 3, the part that is extra.",
        art: [{ e: "🟦🟦🟦🟦🟦", x: 6, y: 14, s: 32 }, { e: "🟦🟦", x: 6, y: 44, s: 32 }, { e: "🟧🟧🟧", x: 32, y: 44, s: 32, a: "blink", d: 1.2 }] }]),
    pick("m5-u1-l10", [
      { id: "am-smaller", word: "smaller", icon: "🐜🐘", scene: "grass", sentence: "The ant is smaller than the elephant, just as 0.3 is less than 0.7.",
        art: [{ e: "🐘", x: 6, b: 8, s: 110, a: "big", d: 2.4 }, { e: "🐜", r: 12, b: 8, s: 40, a: "shrink", d: 2.4 }] }]),
    pick("m5-u1-l11", [
      { id: "am-total", word: "total", icon: "➕🧺", scene: "room", sentence: "The total is all the parts added together: 3 plus 2 is 5.",
        art: [{ e: "🍎🍎🍎", x: 4, y: 8, s: 44, a: "drop", d: 2 }, { e: "🍎🍎", x: 4, y: 40, s: 44, a: "drop", d: 2, dl: 0.5 }, { e: "🧺", r: 8, y: 26, s: 90, a: "pulse", d: 2 }] },
      { id: "am-mass", word: "mass", icon: "🍎⚖️", scene: "room", sentence: "Mass tells how heavy a thing is, and we weigh it on a scale.",
        art: [{ e: "⚖️", x: 30, b: 8, s: 100, a: "pulse", d: 2 }, { e: "🍎", x: 38, y: 0, s: 50, a: "drop", d: 1.8 }] }]),
    pick("m5-u2-l1", [
      { id: "am-variable", word: "variable", icon: "🔤❓", scene: "room", sentence: "A variable is a letter, like n, that stands for an unknown number.",
        art: [{ e: "3 ➕", x: 4, y: 30, s: 52 }, { e: "❓", x: 42, y: 24, s: 70, a: "pulse", d: 1.2 }, { e: "= 5", r: 4, y: 30, s: 52 }] },
      { id: "am-equation", word: "equation", icon: "⚖️➕", scene: "room", sentence: "An equation says both sides are equal, like 2 plus 3 equals 5.",
        art: [{ e: "⚖️", x: 34, y: 38, s: 80, a: "pulse", d: 2 }, { e: "2➕3", x: 4, y: 8, s: 44, a: "swapR", d: 3 }, { e: "5", r: 14, y: 8, s: 56, a: "pop", d: 2 }] }]),
    pick("m5-u2-l2", [
      { id: "am-calculate", word: "calculate", icon: "🧮🔢", scene: "room", sentence: "We calculate the unknown number by doing the opposite operation.",
        art: [{ e: "🧮", x: 6, y: 24, s: 90, a: "shake", d: 1.4 }, { e: "7➕5", x: 46, y: 10, s: 44, a: "pulse", d: 1.6 }, { e: "12", r: 8, y: 52, s: 56, a: "pop", d: 2 }] }]),
    pick("m5-u2-l4", [
      { id: "am-prime", word: "prime", icon: "7️⃣🚫", scene: "room", sentence: "A prime number like 7 cannot be split into smaller equal groups.",
        art: [{ e: "7", x: 36, y: 8, s: 110, a: "pulse", d: 2 }, { e: "✂️", x: 6, y: 40, s: 56, a: "swapR", d: 2 }, { e: "🚫", r: 8, y: 40, s: 60, a: "blink", d: 1.2 }] }]),
    pick("m5-u2-l5", [
      { id: "am-common", word: "common", icon: "🔴🔵⭐", scene: "room", sentence: "A common factor is shared by two numbers, like 2 for 4 and 6.",
        art: [{ e: "🔴", x: 14, y: 22, s: 90 }, { e: "🔵", x: 46, y: 22, s: 90 }, { e: "⭐", x: 39, y: 34, s: 50, a: "pulse", d: 1.2 }] }]),
    pick("m5-u2-l6", [
      { id: "am-multiples", word: "multiples", icon: "🐸🔢", scene: "grass", sentence: "Multiples of 3 are 3, 6, 9 and 12, like frog hops of three.",
        art: [{ e: "3  6  9  12", x: 8, y: 14, s: 46, a: "pulse", d: 2 }, { e: "🐸", x: 0, b: 12, s: 64, a: "walk", d: 4 }] }]),
    pick("m5-u3-l1", [
      { id: "am-area", word: "area", icon: "🟩🟩", scene: "room", sentence: "Area is the space inside a shape, counted in small squares.",
        art: [{ e: "🟩🟩🟩", x: 10, y: 14, s: 44, a: "pop", d: 2 }, { e: "🟩🟩🟩", x: 10, y: 44, s: 44, a: "pop", d: 2, dl: 0.5 }, { e: "= 6", r: 8, y: 30, s: 56, a: "pulse", d: 1.4 }] }]),
    pick("m5-u3-l2", [
      { id: "am-distributive", word: "distributive", icon: "📤🔢", scene: "room", sentence: "Distributive means: split 3 times 12 into 3 times 10 plus 3 times 2.",
        art: [{ e: "3×12", x: 30, y: 4, s: 50, a: "pulse", d: 2 }, { e: "3×10", x: 4, y: 50, s: 38, a: "pop", d: 2 }, { e: "➕", x: 44, y: 54, s: 36 }, { e: "3×2", r: 6, y: 50, s: 38, a: "pop", d: 2, dl: 0.4 }] }]),
    pick("m5-u3-l3", [
      { id: "am-algorithm", word: "algorithm", icon: "📋➡️", scene: "room", sentence: "An algorithm is a list of steps that you follow in order.",
        art: [{ e: "1️⃣", x: 6, y: 28, s: 64, a: "pop", d: 3 }, { e: "2️⃣", x: 38, y: 28, s: 64, a: "pop", d: 3, dl: 1 }, { e: "3️⃣", r: 8, y: 28, s: 64, a: "pop", d: 3, dl: 2 }, { e: "➡️", x: 24, y: 62, s: 40, a: "slide", d: 2 }] }]),
    pick("m5-u3-l4", [
      { id: "am-partial", word: "partial", icon: "🧩➕", scene: "room", sentence: "Add each partial product, like 60 and 12, to get the full answer 72.",
        art: [{ e: "60", x: 4, y: 20, s: 52, a: "pop", d: 2 }, { e: "➕", x: 36, y: 24, s: 40 }, { e: "12", x: 50, y: 20, s: 52, a: "pop", d: 2, dl: 0.4 }, { e: "72", r: 6, y: 56, s: 64, a: "pulse", d: 1.6 }] }]),
    pick("m5-u3-l5", [
      { id: "am-cost", word: "cost", icon: "🏷️💰", scene: "room", sentence: "One shirt has a price of 5 pounds, so three shirts cost 15 pounds.",
        art: [{ e: "👕👕👕", x: 6, y: 20, s: 54, a: "pop", d: 2 }, { e: "🏷️", x: 6, y: 56, s: 50, a: "pulse", d: 1.4 }, { e: "💰", r: 8, y: 30, s: 76, a: "bounce", d: 1.6 }] },
      { id: "am-daily", word: "daily", icon: "📆🌅", scene: "grass", sentence: "Daily means every day, so a morning walk happens each day.",
        art: [{ e: "🌅", x: 6, y: 4, s: 70, a: "rise", d: 4 }, { e: "📆", r: 8, y: 10, s: 60, a: "flip", d: 2.4 }, { e: "🚶", x: 0, b: 8, s: 64, a: "walk", d: 4 }] }]),
    pick("m5-u4-l1", [
      { id: "am-divisor", word: "divisor", icon: "➗3️⃣", scene: "room", sentence: "In 12 divided by 3, the divisor is 3, the number we divide by.",
        art: [{ e: "12", x: 4, y: 28, s: 56 }, { e: "➗", x: 36, y: 28, s: 50 }, { e: "3", r: 12, y: 14, s: 100, a: "pulse", d: 1.2 }] }]),
    pick("m5-u4-l3", [
      { id: "am-remainder", word: "remainder", icon: "🍬1️⃣", scene: "room", sentence: "When 7 candies are shared by 3 children, the remainder is 1 candy.",
        art: [{ e: "🧒🧒🧒", x: 6, b: 6, s: 50 }, { e: "🍬🍬🍬🍬🍬🍬", x: 6, y: 8, s: 34, a: "drop", d: 2 }, { e: "🍬", r: 8, y: 36, s: 66, a: "blink", d: 1.2 }] }]),
    pick("m5-u4-l4", [
      { id: "am-dividend", word: "dividend", icon: "🎁➗", scene: "room", sentence: "In 12 divided by 3, the dividend is 12, the number being divided.",
        art: [{ e: "12", x: 6, y: 14, s: 100, a: "pulse", d: 1.2 }, { e: "➗", x: 52, y: 30, s: 50 }, { e: "3", r: 8, y: 30, s: 50 }] },
      { id: "am-quotient", word: "quotient", icon: "✅➗", scene: "room", sentence: "The answer to a division is the quotient: 12 divided by 3 gives 4.",
        art: [{ e: "12 ➗ 3", x: 14, y: 6, s: 52 }, { e: "⬇️", x: 42, y: 36, s: 46, a: "bounce", d: 1.4 }, { e: "4️⃣", x: 40, y: 58, s: 70, a: "pop", d: 2 }] }]),
    pick("m5-u4-l5", [
      { id: "am-equally", word: "equally", icon: "🍰🧒🧒", scene: "room", sentence: "Share the cake equally, so every child gets the same size piece.",
        art: [{ e: "🍰", x: 8, y: 6, s: 66, a: "drop", d: 2 }, { e: "🍰", r: 12, y: 6, s: 66, a: "drop", d: 2 }, { e: "🧒", x: 10, b: 6, s: 74 }, { e: "🧒", r: 14, b: 6, s: 74 }] },
      { id: "am-among", word: "among", icon: "🍬🔄", scene: "grass", sentence: "Share 12 sweets among 4 children, and each child gets 3.",
        art: [{ e: "🍬", x: 40, y: 18, s: 60, a: "spin", d: 3 }, { e: "🧒", x: 4, b: 6, s: 60 }, { e: "🧒", x: 28, b: 6, s: 60 }, { e: "🧒", x: 52, b: 6, s: 60 }, { e: "🧒", r: 4, b: 6, s: 60 }] }]),
    pick("m5-u5-l1", [
      { id: "am-powers", word: "powers", icon: "🔟🔝", scene: "room", sentence: "Powers of ten are 10, 100 and 1,000, and each is ten times bigger.",
        art: [{ e: "10", x: 4, y: 40, s: 36, a: "grow", d: 3 }, { e: "100", x: 32, y: 36, s: 48, a: "grow", d: 3, dl: 0.8 }, { e: "1000", r: 4, y: 30, s: 60, a: "grow", d: 3, dl: 1.6 }] }]),
    pick("m5-u5-l3", [
      { id: "am-shaded", word: "shaded", icon: "🟩⬜", scene: "room", sentence: "In the grid, 3 of 10 squares are shaded, so we show 0.3.",
        art: [{ e: "🟩🟩🟩⬜⬜⬜⬜⬜⬜⬜", x: 4, y: 18, s: 22, a: "pulse", d: 2 }, { e: "0.3", x: 34, y: 52, s: 60, a: "pop", d: 2 }] }]),
    pick("m5-u5-l7", [
      { id: "am-metric", word: "metric", icon: "📏🌍", scene: "room", sentence: "The metric system uses meters, liters and grams, and it is based on ten.",
        art: [{ e: "📏", x: 6, y: 12, s: 70, a: "pulse", d: 2 }, { e: "1 m", x: 6, y: 56, s: 44 }, { e: "= 100 cm", r: 4, y: 56, s: 40, a: "pop", d: 2 }] }]),
    pick("m5-u5-l9", [
      { id: "am-meters", word: "meters", icon: "📏🚶", scene: "road", sentence: "A rope is 3 meters long, about the height of a door.",
        art: [{ e: "📏", x: 4, y: 12, s: 56, a: "slide", d: 3 }, { e: "🚶", x: 0, b: 12, s: 52, a: "walk", d: 4 }, { e: "3 m", r: 8, y: 14, s: 50, a: "pulse", d: 1.4 }] },
      { id: "am-grams", word: "grams", icon: "🧂⚖️", scene: "room", sentence: "A small candy has a weight of only a few grams.",
        art: [{ e: "⚖️", x: 30, b: 8, s: 90, a: "pulse", d: 2 }, { e: "🍬", x: 38, y: 2, s: 40, a: "drop", d: 1.6 }, { e: "5 g", r: 8, y: 8, s: 44, a: "pop", d: 2 }] }]),
    pick("m5-u6-l1", [
      { id: "am-operations", word: "operations", icon: "➕✖️➗", scene: "room", sentence: "Add, subtract, multiply and divide are the four operations in math.",
        art: [{ e: "➕", x: 6, y: 30, s: 56, a: "pulse", d: 1.6 }, { e: "➖", x: 28, y: 30, s: 56, a: "pulse", d: 1.6, dl: 0.4 }, { e: "✖️", x: 50, y: 30, s: 56, a: "pulse", d: 1.6, dl: 0.8 }, { e: "➗", r: 6, y: 30, s: 56, a: "pulse", d: 1.6, dl: 1.2 }] }]),
    pick("m5-u6-l2", [
      { id: "am-parentheses", word: "parentheses", icon: "🤲🔢", scene: "room", sentence: "Do the work inside parentheses first, so (2 + 3) times 4 is 20.",
        art: [{ e: "(2➕3)", x: 4, y: 8, s: 50, a: "pulse", d: 2 }, { e: "✖️4", r: 6, y: 8, s: 46 }, { e: "⬇️", x: 44, y: 36, s: 44, a: "bounce", d: 1.4 }, { e: "20", x: 38, y: 58, s: 56, a: "pop", d: 2 }] }]),
    pick("m5-u6-l4", [
      { id: "am-pattern", word: "pattern", icon: "🔴🔵🔴", scene: "room", sentence: "A number pattern follows a rule, like 2, 4, 6, 8 and then 10.",
        art: [{ e: "🔴", x: 6, y: 30, s: 56, a: "pulse", d: 2 }, { e: "🔵", x: 28, y: 30, s: 56, a: "pulse", d: 2, dl: 0.4 }, { e: "🔴", x: 50, y: 30, s: 56, a: "pulse", d: 2, dl: 0.8 }, { e: "❓", r: 6, y: 30, s: 56, a: "blink", d: 1.2 }] }]));
})()));
