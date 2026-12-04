// بنك أسلم — علوم 5 ابتدائي ت1 (إنجليزي). رقم الصفحة = رقم صفحة الـ PDF (مش المطبوع).
// المصادر: sb «1 كتاب المدرسة - علوم 5ب إنجليزي - ت1.pdf»، ass «2 كتاب التقييمات - علوم 5ب إنجليزي - ت1.pdf»،
// sol «3 حل التقييمات - علوم 5ب إنجليزي - ت1 - مجمّع.pdf» (صفحة الحل = صفحة التقييمات − 2 من الشابتر 2؛ الشابتر 1 نسخة المعلم)،
// ext «4 كتاب خارجي - علوم 5ب إنجليزي - المعاصر - ت1.pdf»، ans «5 ملحق وإجابات - علوم 5ب إنجليزي - المعاصر - ت1.pdf» (المراجعة النهائية المحلولة).
// أسئلة الكتاب المدرسي مالهاش حل منشور: إجابتها من شرح الدرس نفسه، ومتعلَّم عليها answerNote: "إجابة محسوبة".
window.BANKS = window.BANKS || {};
(function () {
  const CALC = "إجابة محسوبة";
  // سؤال من تمارين الكتاب المدرسي، وإجابته من صفحة الشرح
  const SB = (page, answerPage) => ({ page, pageBook: "sb", answerPage, answerBook: "sb", answerNote: CALC });
  // سؤال من كتاب التقييمات، وإجابته من كتاب الحل
  const ASS = (page, answerPage) => ({ page, pageBook: "ass", answerPage, answerBook: "sol" });
  // سؤال من كتاب التقييمات، وإجابته من شرح الكتاب المدرسي (الحل ناقص أو غلط)
  const ASB = (page, answerPage) => ({ page, pageBook: "ass", answerPage, answerBook: "sb", answerNote: CALC });
  const ANS = (page) => ({ page, pageBook: "ans", answerPage: page, answerBook: "ans" });
  const EXT = (page, answerPage) => ({ page, pageBook: "ext", answerPage, answerBook: "ext" });
  const TF = ["True", "False"];

  const questions = [];
  const count = {};
  const mcq = (skill, prompt, choices, answer, explain, src) => add(skill, { form: "mcq", prompt, choices, answer, explain }, src);
  const fill = (skill, prompt, tiles, answer, explain, src) => add(skill, { form: "fill", prompt, tiles, answer, explain }, src);
  function add(skill, q, src) {
    count[skill] = (count[skill] || 0) + 1;
    questions.push(Object.assign({ id: `${skill}-${String(count[skill]).padStart(2, "0")}`, skill }, q, src));
  }

  const skills = [
    // ── Chapter 1 ──
    { id: "s5-c1-l1", unit: "Chapter 1: Bones and Muscles", name: "العضلات والعظام", nameEn: "1-1 Bones and Muscles",
      lesson: { title: "1-1 Bones and Muscles", page: 7, pageBook: "sb", points: [
        "The body has hard, strong bones and soft muscles.",
        "Muscles pull bones to help us move.",
        "A muscle contracts (gets short, thick and hard) or relaxes (gets long and soft).",
        "Bending the arm: the inner muscle contracts and the outer muscle relaxes.",
        "Stretching the arm: the outer muscle contracts and the inner muscle relaxes.",
        "Muscles work in pairs: when one contracts, the other relaxes.",
      ], example: "Bend your arm: the biceps (inner muscle) contracts and becomes hard." } },
    { id: "s5-c1-l2", unit: "Chapter 1: Bones and Muscles", name: "تركيب العظام", nameEn: "1-2 Structure of Bones",
      lesson: { title: "1-2 Structure of Bones", page: 9, pageBook: "sb", points: [
        "Bones are very hard.",
        "Bones support the body and protect organs like the brain and heart.",
        "A joint is the part where bones connect. It lets the body bend.",
        "Joints have cartilage: a cushion so bones do not rub and wear out.",
        "The elbow bends in one direction only; the shoulder can rotate around.",
      ] } },
    { id: "s5-c1-l3", unit: "Chapter 1: Bones and Muscles", name: "الهيكل العظمي", nameEn: "1-3 Whole Body Skeleton",
      lesson: { title: "1-3 Whole Body Skeleton", page: 13, pageBook: "sb", points: [
        "The human body is made of about 206 connected bones.",
        "The skeleton: many bones together make the shape of the whole body.",
        "Skull: protects the soft brain like a helmet.",
        "Ribs: protect the heart and lungs in a cage-like shape.",
        "Backbone: the pillar of the body. It is many small bones, so we can bend.",
      ] } },
    { id: "s5-c1-l4", unit: "Chapter 1: Bones and Muscles", name: "أجسام الحيوانات", nameEn: "1-4 Animal Bodies",
      lesson: { title: "1-4 Animal Bodies", page: 15, pageBook: "sb", points: [
        "Dogs, cats and rabbits move with bones and muscles, like humans.",
        "Many animals have a backbone and joints in their front and back legs.",
        "Bone length and muscles differ depending on how the animal lives (running, jumping, flying).",
        "All of them move by muscles contracting and pulling the bones.",
        "A rabbit has very long back legs so it can jump easily.",
      ] } },
    // ── Chapter 2 ──
    { id: "s5-c2-l1", unit: "Chapter 2: Changes in the Seasons", name: "التغيرات على مدار السنة", nameEn: "2-1 Changes over a Year",
      lesson: { title: "2-1 Changes over a Year", page: 21, pageBook: "sb", points: [
        "Plants change during the year depending on the temperature.",
        "Summer (high temperature): seeds sprout, stems grow tall, leaves spread and flowers bloom.",
        "Winter (low temperature): plants wither, but they leave seeds for the next year.",
        "Order: seeds sprout → flowers bloom → fruit grows.",
        "These yearly stages are the plant's life cycle.",
      ] } },
    { id: "s5-c2-l2", unit: "Chapter 2: Changes in the Seasons", name: "الحيوانات ودرجة الحرارة", nameEn: "2-2 Animals and Temperature",
      lesson: { title: "2-2 Animals and Temperature", page: 23, pageBook: "sb", points: [
        "Lizards, snakes and frogs change their activity with temperature.",
        "High temperature: they are active and move quickly.",
        "Low temperature: they move slowly.",
        "In cold winter they stay still in soil or rock crevices to save energy. This is hibernation.",
        "Birds like flamingos and ducks come to warm Egypt for the winter (migration).",
      ] } },
    // ── Chapter 3 ──
    { id: "s5-c3-l1", unit: "Chapter 3: Conditions for Germination", name: "داخل البذرة", nameEn: "3-1 Inside the Seed",
      lesson: { title: "3-1 Inside the Seed", page: 29, pageBook: "sb", points: [
        "When a seed sprouts, it is called germination.",
        "The embryo is the part that becomes leaves, stems and roots.",
        "The cotyledons make up most of the seed and are full of starch (food for germination).",
        "Iodine solution turns starch blue-black.",
        "The seed coat covers the seed. Soaking it in water makes it soft.",
      ] } },
    { id: "s5-c3-l2", unit: "Chapter 3: Conditions for Germination", name: "الماء والإنبات", nameEn: "3-2 Water and Germination",
      lesson: { title: "3-2 Water and Germination", page: 31, pageBook: "sb", points: [
        "Fair test: change only one condition and keep all the others the same.",
        "Condition to change: water (cup A moist, cup B dry).",
        "Keep the same: temperature, air and brightness.",
        "Seeds with water germinate; dry seeds do not.",
        "If you change two conditions, you won't know which one is needed.",
      ] } },
    { id: "s5-c3-l3", unit: "Chapter 3: Conditions for Germination", name: "الهواء والإنبات", nameEn: "3-3 Air and Germination",
      lesson: { title: "3-3 Air and Germination", page: 35, pageBook: "sb", points: [
        "Seeds are alive and need air to germinate.",
        "Beaker A: seeds on moist cotton (exposed to air).",
        "Beaker B: seeds completely under water (not exposed to air).",
        "Only the seeds exposed to air germinate.",
        "Keep the same: temperature, brightness and water.",
      ] } },
    { id: "s5-c3-l4", unit: "Chapter 3: Conditions for Germination", name: "درجة الحرارة والإنبات", nameEn: "3-4 Temperature and Germination",
      lesson: { title: "3-4 Temperature and Germination", page: 37, pageBook: "sb", points: [
        "Seeds need an appropriate temperature (warmth) to germinate.",
        "Cup A in a warm place, cup B in the refrigerator.",
        "Cup A is covered with a box so it is dark like the refrigerator.",
        "Keep the same: water, air and brightness.",
        "Seeds in the refrigerator don't germinate because the temperature is too low.",
      ] } },
    { id: "s5-c3-l5", unit: "Chapter 3: Conditions for Germination", name: "ملخص الإنبات", nameEn: "3-5 Summary of Germination",
      lesson: { title: "3-5 Summary of Germination", page: 41, pageBook: "sb", points: [
        "Seeds need 3 conditions to germinate: water, air and appropriate temperature.",
        "If even one condition is missing, the seeds will not germinate.",
        "Sunlight and fertilizer are needed for growth after germination, not for germination.",
        "At the start, the seed uses the food stored in its cotyledons.",
      ] } },
    // ── Chapter 4 ──
    { id: "s5-c4-l1", unit: "Chapter 4: Conditions for Growth", name: "ضوء الشمس والنمو", nameEn: "4-1 Sunlight and Growth",
      lesson: { title: "4-1 Sunlight and Growth", page: 45, pageBook: "sb", points: [
        "After germination, plants need sunlight to grow healthy.",
        "With sunlight, plants make their own food.",
        "With sunlight: dark green leaves and thick, strong stems.",
        "Without sunlight: yellowish leaves and thin, long, weak stems.",
        "Condition to change: sunlight. Keep the same: water, air, temperature, fertilizer.",
      ] } },
    { id: "s5-c4-l2", unit: "Chapter 4: Conditions for Growth", name: "السماد والنمو", nameEn: "4-2 Fertilizer and Growth",
      lesson: { title: "4-2 Fertilizer and Growth", page: 47, pageBook: "sb", points: [
        "Fertilizer gives plants nutrients so they grow bigger and stronger.",
        "Pot A gets water only; pot B gets water with fertilizer. Both get sunlight.",
        "Condition to change: fertilizer. Keep the same: water, sunlight, air, temperature.",
        "Plants make food with light from the sun and absorb fertilizer to grow bigger.",
        "Too much fertilizer can harm the plant.",
      ] } },
    // ── Chapter 5 ──
    { id: "s5-c5-l1", unit: "Chapter 5: From Flower to Fruit", name: "تركيب زهرة اللوف", nameEn: "5-1 Structure of a Luffa Flower",
      lesson: { title: "5-1 Structure of a Luffa Flower", page: 53, pageBook: "sb", points: [
        "Luffa and pumpkin plants have two types of flowers on one plant.",
        "Male flower: a stamen in the center that makes yellow pollen.",
        "Female flower: a pistil in the center and a swelling at the base.",
        "The swelling at the base of the female flower becomes a fruit.",
        "From the outside: sepal → petal → stamen or pistil.",
      ] } },
    { id: "s5-c5-l2", unit: "Chapter 5: From Flower to Fruit", name: "استخدام الميكروسكوب", nameEn: "5-2 How to Use a Microscope",
      lesson: { title: "5-2 How to Use a Microscope", page: 57, pageBook: "sb", points: [
        "A microscope makes tiny things look bigger.",
        "Put it in a flat, bright place away from direct sunlight.",
        "Start with low magnification: the view is wide and bright, so it's easy to find things.",
        "Look from the side to bring the slide and objective lens close, then focus while moving the lens away.",
        "The image is upside down and reversed, so move the slide the opposite way.",
        "Magnification = eyepiece lens × objective lens.",
      ], example: "Eyepiece 10× and objective 40×: 10 × 40 = 400×." } },
    { id: "s5-c5-l3", unit: "Chapter 5: From Flower to Fruit", name: "التلقيح ونمو الثمار", nameEn: "5-3 Pollination and How Fruits Grow",
      lesson: { title: "5-3 Pollination and How Fruits Grow", page: 61, pageBook: "sb", points: [
        "Pollination: pollen from a male flower attaches to the tip of the pistil of a female flower.",
        "Pollination is needed to make a fruit.",
        "Bugs like bees carry pollen between luffa flowers.",
        "After pollination, the base of the pistil becomes a fruit with seeds inside.",
        "A female flower that is not pollinated withers and falls off.",
      ] } },
    // ── Chapter 6 ──
    { id: "s5-c6-l1", unit: "Chapter 6: Human Growth and Reproduction", name: "مراحل نمو الإنسان", nameEn: "6-1 Stages of Human Growth",
      lesson: { title: "6-1 Stages of Human Growth", page: 65, pageBook: "sb", points: [
        "Growth: the body becomes bigger, stronger and more complex over time.",
        "Stages: infancy → childhood → youth → adulthood → old age.",
        "Infancy starts at birth, after about 9 months inside the mother. Infants depend completely on their mothers.",
        "Childhood: walking, talking and going to school. Bones and muscles get stronger.",
        "Reproduction helps life continue and keeps the species.",
      ] } },
    { id: "s5-c6-l2", unit: "Chapter 6: Human Growth and Reproduction", name: "التشابه بين الآباء والأبناء", nameEn: "6-2 Similarities between Parents and Children",
      lesson: { title: "6-2 Similarities between Parents and Children", page: 67, pageBook: "sb", points: [
        "Every human life begins from a father and a mother.",
        "Children look like their parents because they inherit features from them.",
        "Inherited features: eye color, hair color, skin color and shape.",
        "Parents take care of and protect their children until they grow up.",
      ] } },
    { id: "s5-c6-l3", unit: "Chapter 6: Human Growth and Reproduction", name: "شروط النمو السليم", nameEn: "6-3 Conditions for Healthy Growth",
      lesson: { title: "6-3 Conditions for Healthy Growth", page: 69, pageBook: "sb", points: [
        "To grow strong and healthy we need 3 things: healthy diet, enough sleep and proper exercise.",
        "Healthy diet: milk, vegetables and fruits give the nutrients the body needs.",
        "Enough sleep: the brain rests and the body is built.",
        "Proper exercise: makes the heart and muscles stronger.",
      ] } },
    // ── Chapter 7 ──
    { id: "s5-c7-l1", unit: "Chapter 7: Animal Growth and Reproduction", name: "حيوانات تلد", nameEn: "7-1 Animals that Give Birth to Babies",
      lesson: { title: "7-1 Animals that Give Birth to Babies", page: 73, pageBook: "sb", points: [
        "Some animals give birth to babies; others hatch from eggs.",
        "Cats give birth to babies and feed them milk.",
        "The mother cat carries her babies inside her body until they are ready.",
        "After birth she cleans the kittens and feeds them warm milk until they are strong.",
        "Kittens are small at first but look like their parents.",
        "Reproduction: babies come from a father (male) and a mother (female).",
      ] } },
    { id: "s5-c7-l2", unit: "Chapter 7: Animal Growth and Reproduction", name: "حيوانات تبيض", nameEn: "7-2 Animals that Lay Eggs",
      lesson: { title: "7-2 Animals that Lay Eggs", page: 75, pageBook: "sb", points: [
        "Fish do not raise their babies inside their bodies.",
        "A mother fish releases many eggs into the water.",
        "Babies coming out of eggs is called hatching.",
        "Fish lay a huge number of eggs so that many small fish can survive.",
        "Reproduction makes new individuals of the same kind.",
      ] } },
    { id: "s5-c7-l3", unit: "Chapter 7: Animal Growth and Reproduction", name: "مقارنة الحيوانات والحفاظ على الأنواع", nameEn: "7-3 Comparing Animals and Preserving the Species",
      lesson: { title: "7-3 Comparing Animals and Preserving the Species", page: 77, pageBook: "sb", points: [
        "Give birth to babies: cat, dog, camel.",
        "Lay eggs: chicken, duck, fish, snake, frog.",
        "Reproduction preserves the species.",
        "Countries set up nature reserves to protect animals so their numbers increase.",
        "Nature reserves in Egypt: Ras Mohammed and the White Desert National Parks.",
      ] } },
    // ── Chapter 8 ──
    { id: "s5-c8-l1", unit: "Chapter 8: Changes in Weather", name: "السحب والطقس", nameEn: "8-1 Clouds and Weather",
      lesson: { title: "8-1 Clouds and Weather", page: 81, pageBook: "sb", points: [
        "Think of the whole sky as 8 parts.",
        "Cloud cover: how many parts are covered by clouds (from 0 to 8).",
        "Cloud cover 0 to 6: sunny.",
        "Cloud cover 7 to 8: cloudy.",
        "If it is raining or snowing, the weather is rain or snow, whatever the cloud cover.",
      ], example: "Cloud cover 5 → sunny. Cloud cover 8 → cloudy." } },
    { id: "s5-c8-l2", unit: "Chapter 8: Changes in Weather", name: "حركة السحب", nameEn: "8-2 Cloud Movement",
      lesson: { title: "8-2 Cloud Movement", page: 83, pageBook: "sb", points: [
        "Clouds move with the wind.",
        "In Egypt and Japan, clouds usually move from west to east.",
        "So the weather also changes from west to east.",
        "Use a fixed reference point (a building or a tree) to watch clouds.",
        "Use a compass to find west and east.",
      ] } },
    { id: "s5-c8-l3", unit: "Chapter 8: Changes in Weather", name: "التنبؤ بالطقس", nameEn: "8-3 Weather Forecast",
      lesson: { title: "8-3 Weather Forecast", page: 87, pageBook: "sb", points: [
        "Weather satellites take pictures of clouds from space.",
        "The white parts in satellite images are clouds.",
        "A weather forecast tells us the future weather using cloud movement and wind.",
        "Clouds in the west coming closer → the weather will get worse.",
        "No clouds in the west → sunny weather continues.",
        "A weather radar uses radio waves to see where it is raining.",
      ] } },
    // ── Chapter 9 ──
    { id: "s5-c9-l1", unit: "Chapter 9: Water Cycle", name: "تبخر الماء", nameEn: "9-1 Water Evaporation",
      lesson: { title: "9-1 Water Evaporation", page: 93, pageBook: "sb", points: [
        "Evaporation: water changes into invisible water vapor from its surface.",
        "Puddles and wet laundry dry because the water goes into the air as vapor.",
        "Evaporation is faster when it is hot, sunny and windy.",
        "In a covered beaker, the vapor is trapped, so the water level hardly drops.",
      ] } },
    { id: "s5-c9-l2", unit: "Chapter 9: Water Cycle", name: "الماء في الهواء", nameEn: "9-2 Water in the Air",
      lesson: { title: "9-2 Water in the Air", page: 95, pageBook: "sb", points: [
        "The air contains invisible water vapor.",
        "Condensation: water vapor cools and changes into liquid water.",
        "Drops on the outside of a cold glass come from vapor in the air, not from inside the glass.",
        "Examples: a foggy window on a cold morning, drops on leaves in the morning.",
      ] } },
    { id: "s5-c9-l3", unit: "Chapter 9: Water Cycle", name: "دورة الماء", nameEn: "9-3 Where Does Water Go?",
      lesson: { title: "9-3 Where Does Water Go?", page: 99, pageBook: "sb", points: [
        "The sun warms sea and river water, and it evaporates as invisible vapor.",
        "High in the sky the vapor cools and makes clouds.",
        "Clouds fall as rain; rain becomes rivers and returns to the sea.",
        "Sea → sky → land → sea is the water cycle.",
        "Water keeps moving and changing state, so it never runs out.",
      ] } },
  ];

  // ═══ 1-1 Bones and Muscles ═══
  let s = "s5-c1-l1";
  mcq(s, "When you bend your arm, what happens to the inner muscle (the biceps)?", ["It relaxes and becomes thin.", "It contracts and becomes thick and hard."], "It contracts and becomes thick and hard.", "Bending the arm: the inner muscle contracts and gets hard.", SB(10, 7));
  fill(s, "Muscles pull bones and move the body by ___.", ["relaxing", "contracting", "expanding"], "contracting", "A muscle pulls the bone when it contracts.", SB(10, 7));
  mcq(s, "Which is correct about the muscles when you stretch your arm?", ["The outer muscle contracts, and the inner muscle relaxes.", "The inner muscle contracts, and the outer muscle relaxes."], "The outer muscle contracts, and the inner muscle relaxes.", "Stretching is the opposite of bending: the outer muscle contracts.", SB(11, 7));
  mcq(s, "How do muscles move the body?", ["By pushing the bones", "By pulling the bones"], "By pulling the bones", "Muscles can only pull. They pull the bones to move the body.", SB(11, 7));
  fill(s, "When you stretch your arm, the inner muscle is ___ and its length becomes longer.", ["relaxed", "contracted"], "relaxed", "When the arm is straight, the inner muscle relaxes and gets longer.", ASS(3, 2));
  fill(s, "When a muscle connected to a bone contracts, it becomes ___, firmer and thicker.", ["shorter", "longer", "softer"], "shorter", "Contraction makes the muscle short, firm and thick.", ASS(9, 7));
  mcq(s, "True or False: Muscles work by pushing bones.", TF, "False", "Muscles work by pulling bones.", ASS(9, 7));
  mcq(s, "What do we call it when a muscle becomes short and firm to pull a bone?", ["Contraction", "Relaxation", "Germination"], "Contraction", "A short, firm muscle is contracted.", ASS(10, 8));
  mcq(s, "What happens when the muscle attached to the bone relaxes?", ["It becomes longer and softer.", "It becomes shorter and harder.", "It breaks the bone."], "It becomes longer and softer.", "A relaxed muscle goes back to its long, soft state.", ASS(10, 8));
  fill(s, "Muscles usually work in ___: one contracts while the other relaxes.", ["pairs", "one piece"], "pairs", "Two muscles work in turns to move a bone.", ASS(24, 22));

  // ═══ 1-2 Structure of Bones ═══
  s = "s5-c1-l2";
  mcq(s, "What do you call the place where two bones meet and allow movement?", ["Muscle", "Joint", "Skull"], "Joint", "A joint is where bones connect; it lets us bend.", SB(10, 9));
  mcq(s, "Which statement correctly explains the movement of joints?", ["All joints in the body can be rotated in any direction.", "The direction and range of bending are decided by the location of the joint."], "The direction and range of bending are decided by the location of the joint.", "The elbow bends one way, but the shoulder rotates. It depends on the joint.", SB(10, 9));
  fill(s, "Joints have ___, which acts as a cushion so that bones do not rub against each other.", ["cartilage", "muscle", "skin"], "cartilage", "Cartilage is the cushion inside joints.", SB(10, 9));
  mcq(s, "Which of the following is NOT a role of bones?", ["Supports the body firmly.", "Protects important organs like the brain and heart.", "Can contract and move by itself, just like muscles."], "Can contract and move by itself, just like muscles.", "Bones can't contract. Muscles contract and pull the bones.", SB(11, 9));
  mcq(s, "Which joint moves in one direction only?", ["Elbow joint", "Shoulder joint"], "Elbow joint", "The elbow bends in one direction only.", ASB(5, 9));
  mcq(s, "Which joint can move in a circle, in all directions?", ["Shoulder joint", "Elbow joint", "Knee joint"], "Shoulder joint", "The shoulder joint can rotate around.", ASB(5, 9));
  mcq(s, "Scientific term: the place where two or more bones meet.", ["Joint", "Cartilage", "Ribcage"], "Joint", "Bones meet at joints.", ASS(6, 4));
  fill(s, "A soft cushion at the ends of bones that reduces friction and protects them from wear is ___.", ["cartilage", "a joint", "the skull"], "cartilage", "Cartilage stops bones from rubbing and wearing out.", ASS(9, 7));
  mcq(s, "True or False: The shoulder joint can bend in one direction only.", TF, "False", "The elbow (or knee) bends in one direction only. The shoulder rotates.", ASS(9, 7));
  mcq(s, "What happens if the cartilage between the knee bones wears away?", ["The bones rub against each other, causing pain and stiff movement.", "The knee moves more easily.", "Nothing changes."], "The bones rub against each other, causing pain and stiff movement.", "Without the cushion, bones rub directly and walking hurts.", ASS(6, 4));

  // ═══ 1-3 Whole Body Skeleton ═══
  s = "s5-c1-l3";
  mcq(s, "What do you call the framework of bones that forms the shape of the body?", ["Skeleton", "Muscle", "Joint"], "Skeleton", "All the bones together make the skeleton.", SB(16, 13));
  mcq(s, "Which organs do the ribs protect in a cage-like shape?", ["Heart and lungs", "Brain and stomach", "Stomach and heart"], "Heart and lungs", "The ribs make a cage around the heart and lungs.", SB(16, 13));
  fill(s, "The main role of the skull is to protect the ___.", ["brain", "lungs", "stomach"], "brain", "The skull covers the brain like a helmet.", SB(17, 13));
  mcq(s, "Which sentence about the backbone is correct?", ["The backbone is made of one long, unbendable bone.", "The backbone is made of many small connected bones, so you can bend your body."], "The backbone is made of many small connected bones, so you can bend your body.", "Many small bones let the back bend in all directions.", SB(17, 13));
  fill(s, "The skeleton of an adult human has about ___ bones.", ["206", "26", "2,006"], "206", "The human body is made of about 206 connected bones.", ASS(24, 22));
  mcq(s, "Bones that form a cage to protect the heart and lungs are the ___.", ["ribs", "skull", "backbone"], "ribs", "The ribcage protects the heart and lungs.", ASS(9, 7));
  mcq(s, "Why is the backbone made of small connected bones instead of one long bone?", ["So we can bend our body in different directions", "So it becomes heavier", "So it can contract like a muscle"], "So we can bend our body in different directions", "One long bone could not bend.", ASS(10, 8));
  mcq(s, "A hard bony box around the brain that protects it is the ___.", ["skull", "ribcage", "cartilage"], "skull", "The skull is the bony box around the brain.", ASS(25, 23));
  mcq(s, "What happens if there were no bones around the brain?", ["The brain is not protected and is easily injured.", "The brain grows bigger.", "Nothing happens."], "The brain is not protected and is easily injured.", "The skull's job is to protect the soft brain.", ASS(25, 23));

  // ═══ 1-4 Animal Bodies ═══
  s = "s5-c1-l4";
  fill(s, "Animals like dogs and horses also move by ___ contracting and pulling bones, just like humans.", ["muscles", "skin", "hair"], "muscles", "Animals move with the same mechanism: muscles pull bones.", SB(16, 15));
  mcq(s, "What does the difference in bone length and shape among animals depend on?", ["Body color", "How they live (how they run, fly, etc.)"], "How they live (how they run, fly, etc.)", "Bones fit the way each animal moves.", SB(16, 15));
  mcq(s, "Which statement correctly explains a dog's front legs?", ["It has joints (bending parts) just like humans.", "It is made of one connected hard bone and does not bend anywhere."], "It has joints (bending parts) just like humans.", "Dogs have joints like our elbows.", SB(17, 15));
  mcq(s, "Which statement correctly explains the body structure of animals?", ["Bone shapes differ by animal because each is adapted to its kind of movement.", "Muscles move bones by completely different rules in humans and animals."], "Bone shapes differ by animal because each is adapted to its kind of movement.", "The shapes differ, but muscles move bones the same way in all of them.", SB(17, 15));
  mcq(s, "Why does a rabbit need long, strong back legs?", ["To jump high and fast and escape danger", "To swim", "To dig in the sand"], "To jump high and fast and escape danger", "Long back legs make jumping easy.", ASS(9, 7));
  mcq(s, "Humans and dogs have similar bones. Why do they move differently?", ["Their bones have different lengths and shapes, and their joints and muscles differ", "Dogs have no joints", "Dogs have no muscles"], "Their bones have different lengths and shapes, and their joints and muscles differ", "Dogs walk on four legs; humans stand on two.", ASS(8, 6));
  mcq(s, "True or False: Bones alone are enough for us to stand or run.", TF, "False", "We also need muscles to pull the bones.", ASS(8, 6));
  mcq(s, "Why do the shapes and lengths of bones differ from one animal to another?", ["Each animal moves in a different way to suit its life", "All animals live in the same way", "Because of their color"], "Each animal moves in a different way to suit its life", "Running, jumping and flying need different bones.", ASS(25, 23));

  // ═══ 2-1 Changes over a Year ═══
  s = "s5-c2-l1";
  mcq(s, "When does a plant sprout and start growing fast?", ["When the temperature gets lower", "When the temperature gets higher"], "When the temperature gets higher", "Seeds sprout and grow in the warm summer.", SB(24, 21));
  mcq(s, "What is left behind after the luffa withers in winter, to make the next generation?", ["Seeds", "Leaves", "Flowers"], "Seeds", "Plants wither in winter but leave seeds.", SB(24, 21));
  fill(s, "In summer, the temperature gets ___, so many plants spread their leaves wide and produce flowers.", ["higher", "lower"], "higher", "Summer is the warm season.", SB(25, 21));
  mcq(s, "Which is the correct order for a plant's yearly cycle?", ["Fruit grows → Flowers bloom → Seeds sprout", "Seeds sprout → Flowers bloom → Fruit grows", "Seeds sprout → Fruit grows → Flowers bloom"], "Seeds sprout → Flowers bloom → Fruit grows", "First the seed sprouts, then the flower, then the fruit.", SB(25, 21));
  mcq(s, "The stages a plant goes through in a full year, affected by the seasons, are its ___.", ["life cycle", "hibernation", "migration"], "life cycle", "The yearly stages make the plant's life cycle.", ASS(14, 12));
  fill(s, "The luffa plant does not die completely in winter; it leaves ___ inside the fruit for next year.", ["seeds", "leaves", "flowers"], "seeds", "Seeds keep the plant's life going next year.", ASS(15, 13));
  mcq(s, "The main factor that changes plants and animal activity during the year is ___.", ["temperature", "color", "sound"], "temperature", "Plants and animals change with the temperature of each season.", ASS(15, 13));
  mcq(s, "True or False: Plants die completely in winter and leave nothing for next year.", TF, "False", "They leave seeds that grow into new plants next year.", ASS(15, 13));
  mcq(s, "\"I am small and dark. I hide inside the dry luffa fruit and wait for warmth and water.\" Who am I?", ["Seed", "Flower", "Leaf"], "Seed", "Luffa seeds are inside the dry fruit.", ASS(11, 9));

  // ═══ 2-2 Animals and Temperature ═══
  s = "s5-c2-l2";
  mcq(s, "When do lizards become most active?", ["When the temperature is high", "When the temperature is low"], "When the temperature is high", "Warmth makes lizards move quickly.", SB(24, 23));
  mcq(s, "Where do lizards often spend the cold winter?", ["Moving around actively", "Staying still in the soil or in rock crevices"], "Staying still in the soil or in rock crevices", "They hide and stay still to save energy.", SB(24, 23));
  fill(s, "Lizards become slow when the temperature gets ___.", ["low", "high"], "low", "Cold makes lizards slow.", SB(25, 23));
  mcq(s, "What is it called when animals stay still to save energy during the cold winter?", ["Hibernation", "Migration", "Germination"], "Hibernation", "Staying still all winter to save energy is hibernation.", SB(25, 23));
  mcq(s, "Why do birds like flamingos and ducks come to Egypt in winter?", ["To escape the very cold weather and find warmth and food", "To find snow", "Because Egypt is colder"], "To escape the very cold weather and find warmth and food", "Egypt is warm in winter.", ASS(13, 11));
  fill(s, "Moving to warmer places where food and water are available, like some birds do, is called ___.", ["migration", "hibernation", "pollination"], "migration", "Birds that travel to warm places migrate.", ASS(25, 23));
  mcq(s, "In winter, the temperature suddenly rises. What does a lizard do?", ["It becomes active and comes out of its hiding place", "It sleeps more deeply", "It lays seeds"], "It becomes active and comes out of its hiding place", "Lizards are active when it is warm.", ASS(26, 24));
  mcq(s, "Why do lizards stay still in rock cracks or soil in winter?", ["To protect themselves from the cold and save energy", "To look for food there", "Because it is too hot"], "To protect themselves from the cold and save energy", "This is hibernation.", ASS(15, 13));

  // ═══ 3-1 Inside the Seed ═══
  s = "s5-c3-l1";
  mcq(s, "What is the part inside a kidney bean seed that contains the nutrients (starch)?", ["Cotyledon", "Embryo", "Seed coat"], "Cotyledon", "The cotyledons are packed with starch.", SB(32, 29));
  mcq(s, "Which chemical is used to check if there is starch?", ["Iodine solution", "Water", "Salt"], "Iodine solution", "Iodine solution shows starch.", SB(32, 29));
  fill(s, "When a plant seed sprouts, it is called ___.", ["germination", "pollination", "hibernation"], "germination", "Sprouting of a seed is germination.", SB(32, 29));
  mcq(s, "What color does the cotyledon turn when iodine solution is added?", ["Red", "Blue-black", "Green"], "Blue-black", "Starch + iodine = blue-black.", SB(33, 29));
  mcq(s, "The part inside the seed that later grows into roots and stem is the ___.", ["embryo", "cotyledon", "seed coat"], "embryo", "The embryo becomes the new plant.", ASS(20, 18));
  mcq(s, "True or False: Starch turns bright red when iodine solution is added.", TF, "False", "Starch turns blue-black with iodine.", ASS(20, 18));
  mcq(s, "Why do we soak the bean seed in water before opening it?", ["To soften the seed coat so it is easy to remove", "To give it starch", "To kill the embryo"], "To soften the seed coat so it is easy to remove", "Water makes the seed coat soft.", ASS(21, 19));
  fill(s, "\"I am a tough outer coat that protects the embryo. After soaking, I am easy to strip.\" I am the ___.", ["seed coat", "cotyledon", "embryo"], "seed coat", "The seed coat is the outer cover of the seed.", ASS(19, 17));
  mcq(s, "Iodine was put on a seed that had germinated for several days. It did not turn blue-black. Why?", ["The embryo used the stored starch to grow", "The seed was too cold", "Iodine stopped working"], "The embryo used the stored starch to grow", "Little starch is left after germination.", ASS(18, 16));

  // ═══ 3-2 Water and Germination ═══
  s = "s5-c3-l2";
  mcq(s, "In the water experiment, which is the condition to change between the two cups?", ["Presence or absence of water", "Presence or absence of air", "Temperature (high or low)"], "Presence or absence of water", "We test water, so only water changes.", SB(32, 31));
  mcq(s, "In the water experiment, which cup will sprout?", ["The cup that was not given water", "The cup that was given water", "Neither sprouts"], "The cup that was given water", "Seeds need water to germinate.", SB(32, 31));
  mcq(s, "Which must be kept the same in both cups in the water experiment?", ["Temperature of the place", "Amount of water", "Presence of water"], "Temperature of the place", "Only water changes. Temperature, air and brightness stay the same.", SB(33, 31));
  mcq(s, "Cup A has moist cotton and cup B has dry cotton, both in a warm room. What happens after a few days?", ["A germinates, B does not", "B germinates, A does not", "Both germinate"], "A germinates, B does not", "Only the seeds with water germinate.", ASS(19, 17));
  mcq(s, "What happens if we change two conditions at the same time in one experiment?", ["We can't know which condition caused the result", "The seeds grow faster", "Nothing"], "We can't know which condition caused the result", "A fair test changes one condition only.", ASS(19, 17));
  mcq(s, "True or False: Germination does not need water.", TF, "False", "Germination needs water.", ASS(21, 19));
  mcq(s, "You put seeds in a warm place but forgot to water them. What happens after 5 days?", ["They don't germinate, because water is needed", "They germinate quickly", "They turn into fruits"], "They don't germinate, because water is needed", "Water is one of the conditions for germination.", ASS(19, 17));
  fill(s, "Changing only one condition and keeping the others the same is called a fair ___.", ["test", "seed", "cycle"], "test", "This is the fair test rule.", ASS(43, 41));

  // ═══ 3-3 Air and Germination ═══
  s = "s5-c3-l3";
  mcq(s, "In the air experiment, what do you do with the seeds in cup B?", ["Submerge them in water", "Place them in a dry place", "Put them in the refrigerator"], "Submerge them in water", "Under water, the seeds can't get air.", SB(38, 35));
  mcq(s, "Why did the seeds submerged in water not germinate?", ["Because the water was cold", "Because they were not exposed to air", "Because there was no nutrition in the water"], "Because they were not exposed to air", "Seeds need air to germinate.", SB(39, 35));
  mcq(s, "In the air experiment, what is kept the same in both cups?", ["Water and temperature", "Air only", "Nothing"], "Water and temperature", "Only air changes; both get water and the same temperature.", SB(38, 35));
  mcq(s, "Beaker A has moist cotton. Beaker B is filled with water over the seeds. Which seeds germinate?", ["A only", "B only", "Both"], "A only", "Seeds in A have air; seeds in B don't.", ASS(21, 19));
  mcq(s, "Can seeds germinate where there is water and warmth but no air?", ["Yes", "No"], "No", "Seeds need air to germinate.", ASS(22, 20));
  mcq(s, "Seeds were put in a vacuum bag with no air. What happens?", ["They won't germinate", "They germinate faster", "They turn blue-black"], "They won't germinate", "No air means no germination.", ASS(26, 24));
  fill(s, "Seeds do not germinate if we submerge them in water, because no ___ reaches them.", ["air", "light", "soil"], "air", "Water covers the seeds and blocks the air.", ASS(25, 23));
  mcq(s, "True or False: If we submerge seeds completely in water, they grow faster.", TF, "False", "Submerged seeds don't germinate because they have no air.", ASS(27, 25));

  // ═══ 3-4 Temperature and Germination ═══
  s = "s5-c3-l4";
  mcq(s, "In the temperature experiment, which is the condition to change?", ["Presence or absence of water", "Presence or absence of air", "Temperature (high or low)"], "Temperature (high or low)", "One cup is warm, one is in the refrigerator.", SB(38, 37));
  fill(s, "Seeds put in the refrigerator did not germinate because the ___ was too low.", ["temperature", "water", "air"], "temperature", "The refrigerator is too cold for seeds.", SB(38, 37));
  mcq(s, "Why did we cover the seeds in the warm place with a box?", ["To make the temperature even higher", "To keep the light conditions the same as the refrigerator", "To prevent them from being exposed to air"], "To keep the light conditions the same as the refrigerator", "The refrigerator is dark, so the warm cup must be dark too.", SB(39, 37));
  mcq(s, "Which statement is correct?", ["Seeds germinate even in a place as cold as ice.", "An appropriate warmth is necessary for seeds to germinate.", "Germination and temperature have no relationship."], "An appropriate warmth is necessary for seeds to germinate.", "Seeds need warmth.", SB(39, 37));
  mcq(s, "Cup 1: moist cotton in the refrigerator. Cup 2: seeds under water in a warm place. Cup 3: wet cotton in a warm place with air. Which cup has all the conditions for germination?", ["Cup 1", "Cup 2", "Cup 3"], "Cup 3", "Cup 3 has water, air and warmth.", ASS(23, 21));
  mcq(s, "Cup 1 (moist cotton in the refrigerator) is missing which condition?", ["Warmth", "Water", "Air"], "Warmth", "It has water and air, but it is too cold.", ASS(23, 21));
  fill(s, "Seeds in the refrigerator don't germinate because the temperature is very ___.", ["low", "high"], "low", "The refrigerator is cold.", ASS(24, 22));
  mcq(s, "True or False: The refrigerator is the best place for seeds to grow faster.", TF, "False", "Seeds need a warm place.", ASS(27, 25));

  // ═══ 3-5 Summary of Germination ═══
  s = "s5-c3-l5";
  mcq(s, "Which statement correctly explains the conditions for germination?", ["If even one of the three conditions is missing, it will not germinate.", "As long as there is water, it will germinate regardless of air or temperature."], "If even one of the three conditions is missing, it will not germinate.", "Seeds need water, air and warmth together.", SB(42, 41));
  fill(s, "Sunlight and ___ are needed for growth after germination, but not for germination itself.", ["fertilizer", "water", "air"], "fertilizer", "Water and air are needed for germination; fertilizer is for growth later.", SB(42, 41));
  mcq(s, "Seeds were put on moist cotton in a completely dark box in a warm room. Will they germinate?", ["Yes", "No"], "Yes", "They have water, air and warmth. Light is not needed for germination.", SB(42, 41));
  mcq(s, "Seeds were put on moist cotton in the refrigerator. Will they germinate?", ["Yes", "No"], "No", "The temperature is too low.", SB(42, 41));
  mcq(s, "Which three conditions are necessary for germination?", ["Water, air and appropriate temperature", "Water, sunlight and fertilizer", "Soil, sunlight and air"], "Water, air and appropriate temperature", "These are the 3 conditions from the experiments.", SB(42, 41));
  mcq(s, "True or False: Seeds need only water to germinate.", TF, "False", "Seeds need water, air and suitable warmth.", ASS(27, 25));
  mcq(s, "Why don't seeds need fertilizer or sunlight at the germination stage?", ["The cotyledons give them the food they need", "They don't need any food", "They get food from the air"], "The cotyledons give them the food they need", "The stored starch feeds the embryo at first.", ASS(27, 25));
  mcq(s, "A seed is put in a warm place with water and air. What happens?", ["It germinates", "It doesn't germinate", "It turns blue-black"], "It germinates", "All three conditions are there.", ASS(26, 24));

  // ═══ 4-1 Sunlight and Growth ═══
  s = "s5-c4-l1";
  fill(s, "Plants grown with lots of sunlight get ___ leaves.", ["dark green", "whitish", "yellowish"], "dark green", "Sunlight gives dark green leaves.", SB(48, 45));
  mcq(s, "Plants grown with lots of sunlight grow ___ stems.", ["long and thin", "thin and weak", "thick and strong"], "thick and strong", "Sunlight gives thick, strong stems.", SB(48, 45));
  mcq(s, "In the sunlight experiment, what is the condition to change?", ["Presence or absence of sunlight", "Amount of fertilizer", "Temperature"], "Presence or absence of sunlight", "Pot B is covered with a box to block sunlight.", SB(48, 45));
  mcq(s, "Which describes a seedling grown without sunlight?", ["Leaves grow big and stems grow thick.", "Leaves become yellowish and stems grow thin and long.", "It does not grow at all."], "Leaves become yellowish and stems grow thin and long.", "Without sunlight the plant becomes pale and weak.", SB(49, 45));
  mcq(s, "Which explanation is correct?", ["Plants can grow healthy without sunlight if they have water.", "Plants need sunlight to grow strong."], "Plants need sunlight to grow strong.", "Sunlight lets plants make their own food.", SB(49, 45));
  mcq(s, "A small plant is put in a closed box where no light reaches it. What happens?", ["It turns pale, weak and long and may die", "It grows dark green and strong", "It makes more food"], "It turns pale, weak and long and may die", "Without light it can't make food.", ASS(30, 28));
  mcq(s, "The main factor that helps the plant make its food is ___.", ["water only", "sunlight", "sandy soil"], "sunlight", "Plants make food using sunlight.", ASS(30, 28));
  mcq(s, "Why do leaves turn yellow and stems weaken when light is hidden from a plant?", ["Without light the plant can't make its food", "Because of too much water", "Because of fertilizer"], "Without light the plant can't make its food", "Sunlight is needed to make food.", ASS(31, 29));

  // ═══ 4-2 Fertilizer and Growth ═══
  s = "s5-c4-l2";
  fill(s, "Seedlings grown with fertilizer ___ than seedlings grown without it.", ["grow bigger", "grow smaller", "die quickly"], "grow bigger", "Fertilizer gives extra nutrients.", SB(48, 47));
  mcq(s, "Which is NOT an effect of fertilizer on a plant?", ["Stems grow taller.", "The number of leaves decreases.", "The whole plant grows bigger."], "The number of leaves decreases.", "Fertilizer makes leaves and stems grow bigger, not fewer.", SB(49, 47));
  mcq(s, "In the fertilizer experiment, which TWO things are kept the same?", ["How sunlight hits and the amount of water", "Amount of fertilizer and amount of water", "Amount of fertilizer and how sunlight hits"], "How sunlight hits and the amount of water", "Only fertilizer changes.", SB(48, 47));
  fill(s, "Plants make nutrients by getting light from the ___.", ["sun", "soil", "fertilizer"], "sun", "Light comes from the sun; fertilizer is absorbed to grow bigger.", SB(49, 47));
  mcq(s, "One plant gets water only; another gets water and fertilizer. The fertilized plant will be ___.", ["shorter and weaker", "faster in growth and larger in size", "the same"], "faster in growth and larger in size", "Fertilizer helps the plant grow bigger.", ASS(30, 28));
  fill(s, "Useful materials added to the soil to help the plant grow larger and stronger are ___.", ["fertilizer", "starch", "pollen"], "fertilizer", "That is the meaning of fertilizer.", ASS(30, 28));
  mcq(s, "What happens if we add a very large amount of fertilizer to a plant all at once?", ["It harms (burns) the plant and it may die", "It grows forever", "Nothing happens"], "It harms (burns) the plant and it may die", "Too much fertilizer is harmful.", ASS(31, 29));
  mcq(s, "A plant gets fertilizer but no light at all. What happens?", ["It becomes pale and weak because it can't make food without light", "It grows dark green", "It flowers quickly"], "It becomes pale and weak because it can't make food without light", "Fertilizer can't replace sunlight.", ASS(30, 28));

  // ═══ 5-1 Structure of a Luffa Flower ═══
  s = "s5-c5-l1";
  mcq(s, "Which luffa flower has a swelling at the base that will become a fruit?", ["Male flower", "Female flower"], "Female flower", "The female flower has the swelling.", SB(54, 53));
  mcq(s, "What is the part in the male flower that makes the yellow powder?", ["Stamen", "Pistil", "Sepal"], "Stamen", "The stamen makes pollen.", SB(54, 53));
  fill(s, "The yellow powder made by the stamen is called ___.", ["pollen", "starch", "seed"], "pollen", "Pollen is the yellow powder.", SB(54, 53));
  mcq(s, "Choose the correct answer about luffa flowers.", ["Both a stamen and a pistil are in one flower.", "The male flower has a stamen, and the female flower has a pistil and a swelling.", "The male flower has a pistil, and the female flower has a stamen and a swelling."], "The male flower has a stamen, and the female flower has a pistil and a swelling.", "Luffa has separate male and female flowers.", SB(54, 53));
  mcq(s, "What will the swelling at the base of the female flower become?", ["A fruit", "A leaf", "A root"], "A fruit", "The swelling grows into the fruit.", SB(54, 53));
  mcq(s, "In a common flower, which is the correct order from the outside?", ["Pistil → Petal → Sepal", "Sepal → Petal → Pistil"], "Sepal → Petal → Pistil", "The sepal is outside; the pistil is in the center.", SB(63, 53));
  mcq(s, "A flower with sepals, petals and a swelling at its base like a small fruit is the ___.", ["female flower", "male flower"], "female flower", "Only the female flower has a swelling.", ASS(34, 32));
  mcq(s, "True or False: The female flower is the one that has no swelling at its base.", TF, "False", "The female flower has a swelling at its base.", ASS(35, 33));
  fill(s, "In the center of the male flower are the ___, which produce pollen grains.", ["stamens", "sepals", "pistils"], "stamens", "Stamens make pollen.", ASS(35, 33));

  // ═══ 5-2 How to Use a Microscope ═══
  s = "s5-c5-l2";
  fill(s, "Eyepiece lens 10× and objective lens 40×. The microscope magnification is ___.", ["400×", "50×", "30×"], "400×", "Magnification = eyepiece × objective = 10 × 40 = 400.", SB(59, 57));
  mcq(s, "When observing, do you start with low or high magnification?", ["Low magnification", "High magnification"], "Low magnification", "The view is wider, so it is easier to find the object.", SB(59, 57));
  fill(s, "Use a microscope in a flat, bright place where direct ___ does not hit.", ["sunlight", "water", "wind"], "sunlight", "Direct sunlight must not hit the microscope.", SB(59, 57));
  mcq(s, "While looking through the lens to focus, which way do you turn the adjustment knob?", ["To bring the objective lens closer to the slide", "To move the objective lens away from the slide"], "To move the objective lens away from the slide", "Moving away while looking keeps the lens from hitting the slide.", SB(63, 57));
  mcq(s, "Why do we look from the side when bringing the objective lens close to the slide?", ["So the lens doesn't hit and break the slide", "To make the view darker", "To change the magnification"], "So the lens doesn't hit and break the slide", "We watch the gap so the lens doesn't crash into the slide.", ASS(34, 32));
  mcq(s, "At high magnification, the view is ___.", ["narrow and dark", "wide and bright"], "narrow and dark", "High magnification: narrow, dark view. Low: wide, bright view.", ANS(63));
  mcq(s, "You move the slide to the right while looking into the microscope. The image moves ___.", ["to the left", "to the right", "up"], "to the left", "The image is reversed, so it moves the opposite way.", ASS(35, 33));
  mcq(s, "True or False: The eyepiece is the lens close to the specimen.", TF, "False", "The objective lens is close to the specimen; the eyepiece is near the eye.", ASS(34, 32));
  mcq(s, "Why do we start with the low-magnification objective lens?", ["The view is wider, so it's easier to find the sample", "The view is darker", "It magnifies more"], "The view is wider, so it's easier to find the sample", "Low magnification shows a larger area.", ASS(33, 31));

  // ═══ 5-3 Pollination and How Fruits Grow ═══
  s = "s5-c5-l3";
  mcq(s, "What is it called when pollen attaches to the tip of a pistil?", ["Pollination", "Germination", "Hibernation"], "Pollination", "Pollen reaching the pistil is pollination.", SB(62, 61));
  mcq(s, "Choose the correct order after pollination.", ["Pollination → The swelling at the base grows → Seeds are made inside the fruit", "Seeds are made inside the fruit → Pollination → The swelling at the base grows", "Pollination → Seeds are made inside the fruit → The swelling at the base grows"], "Pollination → The swelling at the base grows → Seeds are made inside the fruit", "First pollination, then the base becomes a fruit, then seeds form inside.", SB(62, 61));
  fill(s, "For luffa plants, bugs like ___ carry pollen.", ["bees", "fish", "worms"], "bees", "Bees carry pollen from flower to flower.", SB(62, 61));
  mcq(s, "What happens to a female flower that is not pollinated?", ["The fruit slowly grows bigger.", "It turns yellow, and the fruit falls off without growing.", "It just becomes a seed as it is."], "It turns yellow, and the fruit falls off without growing.", "No pollination, no fruit.", SB(62, 61));
  mcq(s, "Why do we cover the female flower buds with paper bags in the experiment?", ["To stop insects from carrying pollen to them", "To keep them warm", "To give them water"], "To stop insects from carrying pollen to them", "We want to control which flower gets pollen.", ASS(36, 34));
  mcq(s, "After successful pollination, the pistil turns into ___.", ["a new flower", "a fruit", "a leaf"], "a fruit", "The base of the pistil becomes the fruit.", ASS(36, 34));
  mcq(s, "If all insects like bees disappeared, what would happen to fruit production?", ["It would decrease greatly", "It would increase", "Nothing"], "It would decrease greatly", "Insects carry pollen; without them there is less pollination.", ASS(36, 34));
  mcq(s, "True or False: Insects such as bees are friends of the farmer.", TF, "True", "They carry pollen between flowers, helping fruits form.", ASS(44, 42));
  fill(s, "Pollen grains moving from the male flower to the female flower is called ___.", ["pollination", "germination", "evaporation"], "pollination", "That is the meaning of pollination.", ASS(34, 32));

  // ═══ 6-1 Stages of Human Growth ═══
  s = "s5-c6-l1";
  mcq(s, "Which is the correct order for the stages of human growth?", ["Childhood → Youth → Infancy → Adulthood → Old age", "Infancy → Childhood → Youth → Adulthood → Old age", "Infancy → Youth → Childhood → Adulthood → Old age"], "Infancy → Childhood → Youth → Adulthood → Old age", "We start as infants and end in old age.", SB(70, 65));
  mcq(s, "What is the stage right after birth, when babies depend completely on their mother?", ["Infancy", "Childhood", "Youth"], "Infancy", "Infants need their mother for food, care and protection.", SB(70, 65));
  mcq(s, "Which is a correct feature of the childhood stage?", ["They grow by only drinking mother's milk.", "They start walking and talking, and go to school.", "Their body is the smallest, and they cannot move by themselves."], "They start walking and talking, and go to school.", "Walking, talking and school belong to childhood.", SB(71, 65));
  fill(s, "As time passes, the body gets ___, stronger and more complex.", ["bigger", "smaller"], "bigger", "Growth makes the body bigger.", SB(71, 65));
  mcq(s, "True or False: The infancy stage begins after about 5 months inside the mother's body.", TF, "False", "It is about 9 months.", ASS(38, 36));
  mcq(s, "The stage when a human starts to walk, talk and go to school is ___.", ["childhood", "infancy", "old age"], "childhood", "This is childhood.", ASS(39, 37));
  fill(s, "Human growth passes through youth, then ___, then old age.", ["adulthood", "infancy", "childhood"], "adulthood", "Youth → adulthood → old age.", ASS(38, 36));
  mcq(s, "True or False: A human passes through old age before youth and adulthood.", TF, "False", "Youth and adulthood come before old age.", ASS(39, 37));
  mcq(s, "Why does a human's body change through different stages of growth?", ["Because body size increases and body parts become bigger, stronger and more complex", "Because people move to new houses", "Because the body gets smaller"], "Because body size increases and body parts become bigger, stronger and more complex", "That is what growth means.", ANS(66));

  // ═══ 6-2 Similarities between Parents and Children ═══
  s = "s5-c6-l2";
  mcq(s, "Who does a human life begin from?", ["Brothers and sisters", "A father and a mother", "Teachers and friends"], "A father and a mother", "Every human life begins from a father and a mother.", SB(70, 67));
  mcq(s, "Why do children look like their parents?", ["Because they always live together.", "Because they eat the same things.", "Because they inherit features from their parents."], "Because they inherit features from their parents.", "Features pass from parents to children.", SB(70, 67));
  mcq(s, "What important role do parents play for their children?", ["Take care of children until they grow up.", "Go far away before children grow up.", "Go to school and study instead of children."], "Take care of children until they grow up.", "Parents care for and protect their children.", SB(71, 67));
  mcq(s, "Which of these is NOT inherited from parents?", ["Eye color", "Hair color", "Learning a new language", "Skin color"], "Learning a new language", "A language is learned, not inherited.", EXT(145, 144));
  mcq(s, "Which of these is inherited from parents?", ["Reading a book", "Skin color", "Playing a musical instrument", "Learning a new language"], "Skin color", "Skin color is an inherited feature; the others are learned.", EXT(145, 144));
  fill(s, "Features that children get from their parents are called ___ features.", ["inherited", "learned"], "inherited", "They are inherited features.", ANS(66));
  mcq(s, "True or False: Children look like their parents because they learn their traits from them.", TF, "False", "They inherit the traits; they don't learn them.", ASS(41, 39));
  mcq(s, "Why do children usually look like their parents?", ["They inherit traits from their parents", "They eat the same food", "They wear the same clothes"], "They inherit traits from their parents", "Similar features are inherited.", ASS(41, 39));

  // ═══ 6-3 Conditions for Healthy Growth ═══
  s = "s5-c6-l3";
  mcq(s, "Which is a condition for growing strong and healthy?", ["Getting enough sleep", "Watching TV all day", "Staying up late at night"], "Getting enough sleep", "Diet, sleep and exercise are the 3 conditions.", SB(70, 69));
  mcq(s, "What is the important role of sleep?", ["It allows the brain to rest and helps build the body.", "It makes the heart and muscles stronger.", "It fills up the stomach."], "It allows the brain to rest and helps build the body.", "During sleep the brain rests and the body is built.", SB(70, 69));
  mcq(s, "\"Moving the body to make the heart and muscles stronger\" matches which condition?", ["Healthy diet", "Enough sleep", "Proper exercise"], "Proper exercise", "Exercise strengthens heart and muscles.", SB(71, 69));
  mcq(s, "\"Drinking milk and eating vegetables and fruits\" matches which condition?", ["Healthy diet", "Enough sleep", "Proper exercise"], "Healthy diet", "Food gives the body nutrients.", SB(71, 69));
  fill(s, "The basic factors for healthy growth are a healthy diet, enough sleep and ___.", ["exercise", "snacks", "TV"], "exercise", "The third condition is proper exercise.", ASS(41, 39));
  fill(s, "You get the ___ your body needs by drinking milk and eating vegetables and fruits.", ["nutrients", "pollen", "starch"], "nutrients", "Healthy food gives nutrients.", ASS(41, 39));
  mcq(s, "True or False: Moving your body makes your heart and muscles weaker.", TF, "False", "Exercise makes them stronger.", ASS(41, 39));
  mcq(s, "True or False: During sleep, the brain gets tired.", TF, "False", "During sleep, the brain rests.", ASS(41, 39));
  mcq(s, "What happens if someone eats only one type of food, like sugar?", ["His body becomes weak and he may get sick", "He grows stronger", "Nothing"], "His body becomes weak and he may get sick", "The body needs a healthy, varied diet.", ASS(41, 39));

  // ═══ 7-1 Animals that Give Birth to Babies ═══
  s = "s5-c7-l1";
  mcq(s, "How do cats have their babies?", ["They grow from seeds like plants.", "They lay eggs.", "They give birth to babies."], "They give birth to babies.", "Cats give birth and feed their babies milk.", SB(78, 73));
  mcq(s, "What do newborn kittens drink to grow?", ["Mother's milk", "Water only", "Juice"], "Mother's milk", "The mother cat feeds them warm milk.", SB(78, 73));
  mcq(s, "Where does a mother cat protect her babies until they are born?", ["In the water", "In the soil", "Inside her own body"], "Inside her own body", "She carries them inside her body until they are ready.", SB(79, 73));
  mcq(s, "What do you call it when a new life is born from a father and a mother?", ["Reproduction", "Hatching", "Germination"], "Reproduction", "Babies come from a male and a female by reproduction.", SB(79, 73));
  mcq(s, "True or False: Young animals are always the same size as their parents at birth.", TF, "False", "They are smaller than their parents at birth.", ASS(48, 46));
  fill(s, "The cat is among the animals that ___: the mother carries her young inside her body.", ["give birth", "lay eggs"], "give birth", "Cats give birth to babies.", ASS(48, 46));
  mcq(s, "Why does a mother cat clean her kittens and feed them milk after birth?", ["To help them grow until their bodies become strong", "To make them lay eggs", "To teach them to swim"], "To help them grow until their bodies become strong", "Kittens need milk and care until they are strong.", ANS(69));
  mcq(s, "Why do newborn kittens need special care from their mother?", ["They are small and weak and can't feed or protect themselves", "They are bigger than adults", "They can hunt alone"], "They are small and weak and can't feed or protect themselves", "Newborns are small and weak.", ASS(48, 46));

  // ═══ 7-2 Animals that Lay Eggs ═══
  s = "s5-c7-l2";
  mcq(s, "How do fish like tilapia reproduce?", ["They give birth to babies.", "They lay eggs.", "They multiply by dividing."], "They lay eggs.", "A mother fish releases eggs into the water.", SB(78, 75));
  mcq(s, "What do you call it when baby fish come out of eggs?", ["Hatching", "Pollination", "Hibernation"], "Hatching", "Coming out of eggs is hatching.", SB(78, 75));
  mcq(s, "Why do fish lay a huge number of eggs in the water?", ["Because water is safe, so it is easy to raise many.", "To make sure that as many small fish as possible can survive in the open water.", "To give them as a present to other fish."], "To make sure that as many small fish as possible can survive in the open water.", "Many eggs and young are lost, so many eggs help some survive.", SB(79, 75));
  fill(s, "Reproduction is the ability to create new individuals of the ___ kind as themselves.", ["same", "different"], "same", "Cats make cats; fish make fish.", SB(79, 75));
  fill(s, "Some animals give birth, like the cat, and some ___, like the chicken and the fish.", ["lay eggs", "give birth"], "lay eggs", "Chickens and fish lay eggs.", ASS(48, 46));
  mcq(s, "What happens if a mother fish releases very few eggs in open water?", ["Few young survive and their numbers decrease", "More fish survive", "The fish become bigger"], "Few young survive and their numbers decrease", "Many eggs are needed so that some survive.", ASS(61, 59));
  mcq(s, "Why do cats differ from fish in the way of producing new individuals?", ["Cats give birth to babies, while fish lay eggs", "Cats lay more eggs", "Fish give birth to babies"], "Cats give birth to babies, while fish lay eggs", "That is the difference between the two groups.", ANS(69));
  mcq(s, "True or False: Fish raise their babies inside their bodies, like cats.", TF, "False", "Fish release eggs into the water.", SB(78, 75));

  // ═══ 7-3 Comparing Animals and Preserving the Species ═══
  s = "s5-c7-l3";
  mcq(s, "Which animal gives birth to babies?", ["Camel", "Snake", "Frog"], "Camel", "Camels give birth; snakes and frogs lay eggs.", SB(78, 77));
  mcq(s, "Which animal lays eggs?", ["Cat", "Camel", "Frog"], "Frog", "Frogs lay eggs; cats and camels give birth.", SB(78, 77));
  mcq(s, "What are the places protected by countries so animals can safely pass on life?", ["Amusement parks", "Museums", "Nature reserves"], "Nature reserves", "Nature reserves protect animals.", SB(79, 77));
  mcq(s, "Which is a nature reserve in Egypt?", ["Ras Mohammed National Park", "Cairo Tower", "The Pyramids"], "Ras Mohammed National Park", "Ras Mohammed and the White Desert are nature reserves.", ASS(47, 45));
  fill(s, "Animals depend on ___ to produce new individuals of the same species.", ["reproduction", "hibernation", "evaporation"], "reproduction", "Reproduction keeps the species alive.", ASS(48, 46));
  mcq(s, "What happens if animals stopped reproducing completely?", ["Their species would disappear (become extinct)", "They would become bigger", "Nothing"], "Their species would disappear (become extinct)", "No new young means the species ends.", ASS(48, 46));
  mcq(s, "What happens if animals are hunted randomly outside nature reserves?", ["Their numbers decrease and they may become extinct", "Their numbers increase", "They change into other animals"], "Their numbers decrease and they may become extinct", "Reserves exist to stop this.", ASS(48, 46));
  fill(s, "Natural areas set up by countries to protect animals are called nature ___.", ["reserves", "museums", "zoos"], "reserves", "They are nature reserves.", ANS(69));

  // ═══ 8-1 Clouds and Weather ═══
  s = "s5-c8-l1";
  mcq(s, "If the whole sky is \"8\", what do we call the part covered by clouds?", ["Cloud cover", "Weather forecast", "Reference point"], "Cloud cover", "Cloud cover is the number of sky parts with clouds.", SB(84, 81));
  mcq(s, "The cloud cover is 5. What is the weather?", ["Sunny", "Cloudy", "Rain"], "Sunny", "0 to 6 is sunny.", SB(84, 81));
  mcq(s, "Clouds cover 7 parts or more of the sky. What is the weather?", ["Sunny", "Cloudy"], "Cloudy", "7 to 8 is cloudy.", ASS(50, 48));
  mcq(s, "It is raining and the cloud cover is 6. What is the weather?", ["Sunny", "Cloudy", "Rain"], "Rain", "When it rains, the weather is rain whatever the cloud cover.", SB(81, 81));
  fill(s, "The weather is sunny when the cloud cover is from 0 to ___.", ["6", "8", "2"], "6", "0 to 6 sunny; 7 to 8 cloudy.", SB(81, 81));
  mcq(s, "Cloud cover is shown by a number from ___.", ["0 to 8", "1 to 100", "0 to 3"], "0 to 8", "The whole sky is 8.", SB(81, 81));
  mcq(s, "True or False: When clouds cover 0 to 6 parts, the weather is cloudy.", TF, "False", "0 to 6 is sunny. Cloudy is 7 to 8.", ASB(52, 81));
  mcq(s, "The state of the air around us over a short period of time is called ___.", ["weather", "cloud cover", "the water cycle"], "weather", "That is the meaning of weather.", ANS(72));

  // ═══ 8-2 Cloud Movement ═══
  s = "s5-c8-l2";
  fill(s, "When checking cloud direction, choose a ___ like a tree or a building to observe.", ["reference point", "moving car", "cloud"], "reference point", "A fixed reference point shows how clouds move.", SB(84, 83));
  mcq(s, "In most cases, which direction do clouds move?", ["From east to west", "From west to east", "From north to south", "From south to north"], "From west to east", "In Egypt and Japan clouds move west to east.", SB(84, 83));
  mcq(s, "Which is correct about cloud movement and weather?", ["When rain clouds are in the west, they will soon come here.", "When rain clouds are in the east, they will come here right away."], "When rain clouds are in the west, they will soon come here.", "Clouds move from west to east.", SB(85, 83));
  mcq(s, "Which is an INCORRECT method for observing cloud movement?", ["Observing clouds from inside a moving car.", "Observing every 15 minutes from which side of a reference point the clouds appear and disappear.", "Using a compass and watching clouds pass over a building."], "Observing clouds from inside a moving car.", "A moving car is not a fixed point.", SB(85, 83));
  mcq(s, "Clouds move with the ___.", ["wind", "rain", "sunlight"], "wind", "The wind pushes the clouds.", ASS(51, 49));
  mcq(s, "Which tool helps us know the direction clouds move?", ["Compass", "Microscope", "Iodine solution"], "Compass", "A compass shows west and east.", ASS(52, 50));
  mcq(s, "True or False: In Egypt and Japan, clouds usually move from north to south.", TF, "False", "They usually move from west to east.", ASS(52, 50));
  mcq(s, "What happens if you use a moving car as a reference point?", ["You can't tell correctly how the clouds are moving", "You see the clouds better", "The clouds stop"], "You can't tell correctly how the clouds are moving", "The reference point must be fixed.", ASS(52, 50));
  mcq(s, "Why does the weather in Egypt change from west to east?", ["Because winds move from west to east", "Because the sun rises in the west", "Because of the Nile"], "Because winds move from west to east", "Clouds follow the wind.", ANS(72));

  // ═══ 8-3 Weather Forecast ═══
  s = "s5-c8-l3";
  mcq(s, "What is an important rule when predicting weather changes?", ["Clouds always move randomly, so we cannot predict.", "Use the rule that clouds move from west to east.", "Watch the movements of birds and animals."], "Use the rule that clouds move from west to east.", "Clouds in the west tell us tomorrow's weather.", SB(88, 87));
  mcq(s, "A satellite image shows no clouds at all over Egypt. What is the weather likely to be?", ["Sunny", "Cloudy", "Rain or snow"], "Sunny", "No clouds means sunny.", SB(88, 87));
  mcq(s, "What do the white areas in weather satellite pictures show?", ["Clouds", "Wind", "Sea"], "Clouds", "White parts are clouds.", SB(88, 87));
  mcq(s, "A big mass of clouds is coming from the west. What will tomorrow's weather be?", ["The weather will get worse (cloudy or rain).", "Clear, sunny weather will continue."], "The weather will get worse (cloudy or rain).", "Clouds from the west will reach us.", SB(88, 87));
  fill(s, "The weather ___ is a device that uses radio waves to watch rainfall.", ["radar", "satellite", "compass"], "radar", "Weather radar uses radio waves.", ASS(55, 53));
  mcq(s, "A device that takes pictures of clouds from space is a ___.", ["weather satellite", "microscope", "compass"], "weather satellite", "Satellites photograph clouds from space.", ASS(56, 54));
  mcq(s, "True or False: If clouds in the west are coming closer, the weather will become good and sunny.", TF, "False", "It will become cloudy or rainy.", ASS(56, 54));
  fill(s, "Knowing the weather in the future is called the weather ___.", ["forecast", "cover", "cycle"], "forecast", "A weather forecast tells future weather.", ANS(72));

  // ═══ 9-1 Water Evaporation ═══
  s = "s5-c9-l1";
  mcq(s, "What is the process of water changing from its surface into invisible water vapor?", ["Evaporation", "Condensation", "Germination"], "Evaporation", "Water → invisible vapor is evaporation.", SB(96, 93));
  mcq(s, "On what kind of day does laundry dry quickly?", ["A day when the temperature is high and it's sunny.", "A day when the temperature is low and it's very cloudy.", "A rainy day."], "A day when the temperature is high and it's sunny.", "Heat and sun make evaporation faster.", SB(96, 93));
  mcq(s, "Why did the water in the puddle disappear?", ["The water disappeared by magic.", "The water turned into water vapor and went into the air.", "It was all absorbed into the soil."], "The water turned into water vapor and went into the air.", "It evaporated.", SB(97, 93));
  fill(s, "Evaporation is water changing into ___ water vapor from its surface.", ["invisible", "visible"], "invisible", "We can't see water vapor.", SB(97, 93));
  mcq(s, "A beaker of water is tightly covered with plastic wrap. What happens?", ["Evaporation stops completely.", "Evaporation continues, but the vapor is trapped inside the beaker.", "The water turns into ice."], "Evaporation continues, but the vapor is trapped inside the beaker.", "The cover traps the vapor, so the level hardly drops.", ASS(55, 53));
  mcq(s, "Which helps water evaporate faster from hung clothes?", ["Cold weather", "A plastic cover", "Direct sunlight and wind", "A completely dark place"], "Direct sunlight and wind", "Heat, sun and wind speed up evaporation.", ASS(55, 53));
  mcq(s, "True or False: Water in an open cup disappears because it leaks through the glass.", TF, "False", "It evaporates into the air as water vapor.", ASS(54, 52));
  mcq(s, "Wet clothes dry faster on sunny and windy days because ___.", ["sun heat and wind speed up evaporation", "the water turns into ice", "the clothes get heavier"], "sun heat and wind speed up evaporation", "Evaporation is faster when hot and windy.", ASS(56, 54));

  // ═══ 9-2 Water in the Air ═══
  s = "s5-c9-l2";
  mcq(s, "What is the process of water vapor in the air cooling and changing into liquid water?", ["Condensation", "Evaporation", "Pollination"], "Condensation", "Vapor → liquid by cooling is condensation.", SB(96, 95));
  mcq(s, "Water drops formed on the outside of a glass of ice water. What was cooled?", ["The water inside the glass.", "The water vapor in the surrounding air."], "The water vapor in the surrounding air.", "The cold glass cools the vapor in the air.", SB(96, 95));
  mcq(s, "Which is an example of condensation?", ["Water turns into ice in a freezer.", "Hot water boils and steam comes out.", "On a cold morning, window glass becomes foggy and water drops form."], "On a cold morning, window glass becomes foggy and water drops form.", "Vapor in the air cools on the cold glass.", SB(97, 95));
  fill(s, "Invisible water vapor in the air appears as water drops when the temperature ___.", ["falls", "rises", "stays the same"], "falls", "Cooling makes vapor turn into drops.", SB(97, 95));
  mcq(s, "What causes water drops on the outside of a glass with ice?", ["Water leaking through the glass", "Water vapor in the air condensing on the cold glass", "Ice escaping through the glass"], "Water vapor in the air condensing on the cold glass", "Water can't pass through glass.", ASS(57, 55));
  mcq(s, "Where does water vapor condense to form clouds?", ["Right at Earth's surface", "In the upper layers of the air, when the vapor cools", "Inside dark caves"], "In the upper layers of the air, when the vapor cools", "High in the sky it is cold.", ASS(57, 55));
  mcq(s, "\"I am in the air around you, but you can't see me.\" Who am I?", ["Water vapor", "Ice", "Rain"], "Water vapor", "Water vapor is invisible.", ASS(57, 55));
  mcq(s, "Water drops form on plant leaves early in the morning even without rain. Why?", ["Water vapor in the cool morning air condenses on the leaves", "The leaves leak water", "Because of evaporation"], "Water vapor in the cool morning air condenses on the leaves", "This is condensation.", ASS(59, 57));
  fill(s, "Invisible water vapor cooling and turning into liquid water is called ___.", ["condensation", "evaporation"], "condensation", "Cooling vapor → water = condensation.", ASS(59, 57));

  // ═══ 9-3 Where Does Water Go? ═══
  s = "s5-c9-l3";
  fill(s, "Water going around sea → clouds → rain → river → sea is called the water ___.", ["cycle", "forecast", "cover"], "cycle", "This journey is the water cycle.", SB(100, 99));
  mcq(s, "When water from the sea and rivers goes up into the sky, what form does it take?", ["It stays as visible water.", "Hard ice.", "Invisible water vapor."], "Invisible water vapor.", "It evaporates into invisible vapor.", SB(100, 99));
  mcq(s, "Which is the correct order of the water cycle?", ["Evaporates from the sea → Flows into a river → Rains → Returns to clouds", "Evaporates from the sea → Becomes clouds → Rains → Returns to the sea", "Rains → Evaporates from the sea → Returns to the sea → Becomes clouds"], "Evaporates from the sea → Becomes clouds → Rains → Returns to the sea", "Sea → sky → land → sea.", SB(101, 99));
  mcq(s, "What is needed for water to evaporate and go up into the sky?", ["Heat from the sun (warmth)", "Coldness of a pitch-black night", "Light from the stars"], "Heat from the sun (warmth)", "The sun warms the water.", SB(101, 99));
  mcq(s, "What would happen to the water cycle if water could not change from liquid into gas?", ["No evaporation, no clouds, no rain: the cycle stops", "More rain falls", "Nothing"], "No evaporation, no clouds, no rain: the cycle stops", "Evaporation starts the cycle.", ASS(59, 57));
  mcq(s, "Why doesn't water run out on Earth, even though living things use it?", ["Water is recycled in the water cycle", "People make new water", "It is stored in caves"], "Water is recycled in the water cycle", "Water keeps going around.", ASS(59, 57));
  mcq(s, "True or False: The sun is the only factor affecting the water cycle.", TF, "False", "The sun and other factors like wind and temperature affect it.", ASS(60, 58));
  fill(s, "Water droplets collect in the sky and form ___.", ["clouds", "rivers", "ice"], "clouds", "Many tiny drops make a cloud.", ASS(60, 58));

  window.BANKS["aslam-science"] = {
    id: "aslam-science",
    autoApproved: true, // مراجعة امتحانات 20 ديسمبر 2026
    kid: "aslam",
    subject: "علوم",
    icon: "🔬",
    lang: "en",
    sourceFile: "1 كتاب المدرسة - علوم 5ب إنجليزي - ت1.pdf",
    answerFile: "3 حل التقييمات - علوم 5ب إنجليزي - ت1 - مجمّع.pdf",
    skills,
    questions,
    // اتشالت من البنك عن قصد
    excluded: [
      { file: "6 نماذج امتحانات - علوم 5ب إنجليزي - النخبة - ت1.pdf", reason: "النماذج كلها عن منهج تاني (المادة وحالاتها، السلاسل الغذائية، البلاستيك، انتشار البذور، الخشب واللحاء). مفيش ولا درس منها في كتاب المدرسة ت1 الحالي، فماتاخدش منها ولا سؤال." },
      { file: "7 تدريبات إضافية - علوم 5ب إنجليزي - شابتر 1 - ت1.pdf", reason: "دي صفحات كتاب التقييمات وتمارين الكتاب المدرسي لشابتر 1 محلولة بخط إيد طالب. نفس الأسئلة اللي في البنك من مصادرها الأصلية، فمادخلش منها حاجة جديدة." },
      { page: 52, pageBook: "ass", reason: "حل Test 1 س1 «0 to 4 → sunny» وحل Test 2 س5 «5 to 8 → cloudy» عكس كتاب المدرسة ص 81 (0-6 مشمس و7-8 غائم). السؤال اللي فضل إجابته من الكتاب المدرسي." },
      { page: 50, pageBook: "ass", reason: "حل «sunny if clouds cover up to 4 of 8» غلط حسب الكتاب المدرسي (لحد 6)." },
      { page: 85, pageBook: "sb", reason: "سؤال «minimum cloud cover for cloudy» اختياراته 1 و6 و9 ومفيهاش 7، وسؤال «0 or 8 both called ( )» مش واضح. اتشالوا." },
      { page: 11, pageBook: "ass", reason: "«Which number represents the stage where seeds form» محتاج الرسمة المرقمة. اتشال." },
      { page: 38, pageBook: "ass", reason: "«The part that produces seed as a result of pollination» إجابة الحل «Ovary (fruit)» مش محسومة. اتشال." },
      { reason: "أسئلة الرسم والترتيب بالأرقام وجداول المقارنة والأسئلة المفتوحة (اكتب يوميات، ارسم، صمم خطة) اتشالت لأنها مالهاش إجابة واحدة." },
    ],
  };
})();
