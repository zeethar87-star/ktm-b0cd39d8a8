// بنك أسلم — Rays of Wisdom 5 ابتدائي (أزهري) ت1. المصدر (رقم الصفحة = رقم صفحة الـ PDF، وهو نفس المطبوع):
//   sb = «1 كتاب المدرسة - Rays of Wisdom 5ب.pdf» (75 صفحة، مش مقسوم ترمين)
// الكتاب مش مقسوم، فاتاخد أول نصه: قسم Stories كله (ص 6-44): The Little Princess وAn Amazing Dream، 12 فصل.
// ده أقرب فاصل طبيعي لنص الكتاب. الباقي (Poetry ص 45-53، وIslamic Figures ص 54-75) اتساب للترم التاني.
// مفيش كتاب حل، فكل الإجابات محسوبة من نص القصة وجداول المعاني، وعليها answerNote: «إجابة محسوبة».
// الجزء المغطّى مفيهوش آيات ولا أحاديث (الآية والأحاديث في قسم الشخصيات الإسلامية بس).
window.BANKS = window.BANKS || {};
(function () {
  const TF = ["True", "False"];
  const LP = "Story 1: The Little Princess";
  const AD = "Story 2: An Amazing Dream";

  const skills = [
    // ── The Little Princess ──
    { id: "rw5-lp-c1", unit: LP, name: "سارة توصل المدرسة", nameEn: "Chapter 1: Sara Arrives at the School",
      lesson: { title: "Chapter 1: Sara Arrives at the School", page: 9, pageBook: "sb", points: [
        "Sara Crewe was a little girl from India. Her father was rich and loved her very much.",
        "Her mother passed away, so her father took her to a boarding school in London.",
        "Miss Minchin, the headmistress, was tall and strict. She only thought of Sara's wealth.",
        "Sara was polite and respectful. Some girls admired her clothes; others felt jealous.",
        "Her father's advice: \"Be patient and polite, my dear. True respect comes from good manners.\"",
        "Words: boarding school, strict = serious and firm, polite = well-mannered, brave = courageous.",
      ] } },
    { id: "rw5-lp-c2", unit: LP, name: "الأميرة في الفصل", nameEn: "Chapter 2: The Princess in the Classroom",
      lesson: { title: "Chapter 2: The Princess in the Classroom", page: 12, pageBook: "sb", points: [
        "Sara was clever and very kind. She helped Ermengarde with her lessons.",
        "Becky was the little maid. Sara shared her food with her and spoke gently to her.",
        "Sara said: \"Being kind is better than being rich.\"",
        "Miss Minchin wanted Sara to look proud and important, but Sara refused.",
        "Sara told stories about kings, queens, deserts, and palaces. The girls saw her as a little princess.",
        "Words: maid, gentle = kind and soft, palace = the home of a king or queen, calmness.",
      ] } },
    { id: "rw5-lp-c3", unit: LP, name: "عيد الميلاد اللي غيّر كل حاجة", nameEn: "Chapter 3: The Birthday That Changed Everything",
      lesson: { title: "Chapter 3: The Birthday That Changed Everything", page: 14, pageBook: "sb", points: [
        "Miss Minchin made a big party for Sara because she wanted rich people to admire the school.",
        "In the middle of the party, sad news came: Sara's father had died and lost all his money.",
        "Sara became poor. She had to live in the small attic and do chores.",
        "Sara's face was pale, but she did not cry. She tried to be strong.",
        "Words: celebration, attic = a small room under the roof, chores = daily housework tasks, pale, strength.",
      ] } },
    { id: "rw5-lp-c4", unit: LP, name: "الحياة في العلية", nameEn: "Chapter 4: Life in the Attic",
      lesson: { title: "Chapter 4: Life in the Attic", page: 17, pageBook: "sb", points: [
        "The attic was cold and dark: an old bed, a broken chair, and a thin blanket.",
        "Sara cleaned, carried heavy coal, polished shoes, and helped in the kitchen. She never complained.",
        "Becky was her only friend in the attic.",
        "Sara used her imagination: she pretended the attic was a palace.",
        "She gave a poor boy in the street a piece of bread.",
        "Lesson: kindness is more valuable than wealth, and hope makes dark days brighter.",
      ] } },
    { id: "rw5-lp-c5", unit: LP, name: "أفراح صغيرة وأصحاب في السر", nameEn: "Chapter 5: Small Joys and Secret Friends",
      lesson: { title: "Chapter 5: Small Joys and Secret Friends", page: 20, pageBook: "sb", points: [
        "Sara found small joys: a bird on the window sill or a warm ray of sunlight.",
        "Becky became her closest friend.",
        "Sara gave her scarf to a little boy sitting cold and wet outside the school.",
        "She wrote letters to her father, though she knew he could not read them.",
        "When Miss Minchin scolded her, Sara stayed calm: \"Patience is the greatest strength. Kindness is the greatest treasure.\"",
        "Words: scold, treasure = a valuable thing, sunshine, imagine.",
      ] } },
    { id: "rw5-lp-c6", unit: LP, name: "مكافأة الطيبة", nameEn: "Chapter 6: A Reward for Kindness",
      lesson: { title: "Chapter 6: A Reward for Kindness", page: 23, pageBook: "sb", points: [
        "A distinguished gentleman, a kind friend of Sara's father, came to the school.",
        "He said: \"This little girl deserves better than cold rooms and endless chores.\"",
        "He arranged for Sara to live in a comfortable home with proper care.",
        "Sara did not forget Becky or the little boy. She kept helping others.",
        "Lesson: true happiness comes from the heart, from courage, patience, and kindness, not from money.",
        "Words: distinguished = respected and admired, comfortable, courage, reward.",
      ] } },

    // ── An Amazing Dream ──
    { id: "rw5-ad-c1", unit: AD, name: "عالم ديما", nameEn: "Chapter 1: Dema's World",
      lesson: { title: "Chapter 1: Dema's World", page: 27, pageBook: "sb", points: [
        "Dema lived with her father, Engineer Basim, her mother, and her baby brother, Eyad.",
        "Her father was a computer engineer. Her mother was an office employee in the same company.",
        "Dema loved computers. She could use the keyboard very fast.",
        "Her greatest dream was to become a computer programmer. She loved to read about NASA.",
        "Her mother said: \"Nothing is impossible when you believe in yourself and work with patience.\"",
        "Words: engineer, programmer = a person who writes computer programs, NASA.",
      ] } },
    { id: "rw5-ad-c2", unit: AD, name: "مفاجأة كبيرة", nameEn: "Chapter 2: A Big Surprise",
      lesson: { title: "Chapter 2: A Big Surprise", page: 30, pageBook: "sb", points: [
        "Engineer Basim's company chose him for a special mission.",
        "They sent him to Japan to learn about their supercomputers. The whole family would travel.",
        "Dema jumped with joy. She had never been on a plane before.",
        "Her mother said they must pack clothes, medicines, and everything important.",
        "Dema packed her notebook, pencils, small laptop, and her book about space and computers.",
        "Words: mission = a special task, pack, laptop = a small computer you can carry.",
      ] } },
    { id: "rw5-ad-c3", unit: AD, name: "رحلة لليابان", nameEn: "Chapter 3: A Trip to Japan",
      lesson: { title: "Chapter 3: A Trip to Japan", page: 33, pageBook: "sb", points: [
        "The family went to the airport early in the morning.",
        "When the plane took off, Dema laughed: \"We're flying!\"",
        "Japan had bright lights, tall buildings, and signs written in Japanese.",
        "After two days Dema felt bored, because her parents were busy working.",
        "On TV she watched a program about a supercomputer called Fugaku. It does millions of calculations in one second.",
        "Words: airport, program = a show on TV or radio, supercomputer.",
      ] } },
    { id: "rw5-ad-c4", unit: AD, name: "رحلة الحلم", nameEn: "Chapter 4: The Dream Journey",
      lesson: { title: "Chapter 4: The Dream Journey", page: 36, pageBook: "sb", points: [
        "In her dream, Dema was floating inside a spaceship.",
        "She typed some numbers on a screen, and the locked door opened.",
        "Behind the door was a room full of machines: a supercomputer as big as a ship.",
        "It was like standing in front of the brain of the universe.",
        "She climbed a chair and said: \"One day, I'll be a programmer who works with machines like this.\"",
        "Words: spaceship, supercomputer, CPU = the \"brain\" part of a computer.",
      ] } },
    { id: "rw5-ad-c5", unit: AD, name: "مشكلة في الفضاء", nameEn: "Chapter 5: Trouble in Space",
      lesson: { title: "Chapter 5: Trouble in Space", page: 39, pageBook: "sb", points: [
        "Dema lost her balance and fell. Her fingers touched the keyboard.",
        "The alarms went off, red lights flashed, and sirens screamed.",
        "Aliens rushed in. Their eyes glowed green and their skin shone like silver metal.",
        "They said: \"This is the brain of our galaxy. No human should touch it.\"",
        "Dema was afraid. No words came out of her mouth.",
        "Words: alarm = a loud sound that warns of danger, alien, galaxy.",
      ] } },
    { id: "rw5-ad-c6", unit: AD, name: "الرجوع للواقع", nameEn: "Chapter 6: Back to Reality",
      lesson: { title: "Chapter 6: Back to Reality", page: 42, pageBook: "sb", points: [
        "Dema said: \"I didn't mean to! I only love computers.\"",
        "The room and the aliens started to blur, like mist in the morning.",
        "Dema woke up in her bed at the hotel in Japan. \"Alhamdulillah — it was only a dream!\"",
        "Her father said: \"Dreams are powerful. They remind us of what we love.\"",
        "Her mother said: if you study hard, your dream will come true.",
        "Words: mist = a light fog, dream, giant = very big.",
      ] } },
  ];

  const questions = [
    // ── LP Chapter 1 ──
    { id: "rw5-lp1-01", skill: "rw5-lp-c1", form: "mcq", prompt: "Sara Crewe was a little girl from ____.", choices: ["India", "Japan", "Egypt", "London"], answer: "India", explain: "\"Sara Crewe was a little girl from India.\"", page: 9, pageBook: "sb" },
    { id: "rw5-lp1-02", skill: "rw5-lp-c1", form: "mcq", prompt: "Why did Sara's father bring her to London?", choices: ["To learn and grow up to be a good, educated girl", "To work as a maid", "To visit her mother", "To buy a new carriage"], answer: "To learn and grow up to be a good, educated girl", explain: "He wanted her to learn well and grow up to be a good and educated girl.", page: 9, pageBook: "sb" },
    { id: "rw5-lp1-03", skill: "rw5-lp-c1", form: "mcq", prompt: "Miss Minchin was the ____ of the school.", choices: ["headmistress", "maid", "cook", "student"], answer: "headmistress", explain: "\"Miss Minchin, the headmistress, came to welcome them.\"", page: 9, pageBook: "sb" },
    { id: "rw5-lp1-04", skill: "rw5-lp-c1", form: "mcq", prompt: "In her heart, Miss Minchin only thought of Sara's ____.", choices: ["wealth", "kindness", "lessons", "eyes"], answer: "wealth", explain: "She smiled, but she only thought of Sara's wealth (money).", page: 9, pageBook: "sb" },
    { id: "rw5-lp1-05", skill: "rw5-lp-c1", form: "fill", prompt: "Miss Minchin was tall and ____, with sharp eyes.", tiles: ["strict", "polite", "jealous"], answer: "strict", explain: "\"She was tall and strict, with sharp eyes.\" Strict = serious and firm.", page: 9, pageBook: "sb" },
    { id: "rw5-lp1-06", skill: "rw5-lp-c1", form: "fill", prompt: "A ____ school is a school where children live and study.", tiles: ["boarding", "strict", "brave"], answer: "boarding", explain: "From the matching table: boarding school = a school where children live and study.", page: 11, pageBook: "sb" },
    { id: "rw5-lp1-07", skill: "rw5-lp-c1", form: "fill", prompt: "Her father's advice: \"Be patient and ____, my dear. True respect comes from good manners.\"", tiles: ["polite", "proud", "rich"], answer: "polite", explain: "Her father told her to be patient and polite.", page: 10, pageBook: "sb" },
    { id: "rw5-lp1-08", skill: "rw5-lp-c1", form: "mcq", prompt: "\"Jealousy\" means ____.", choices: ["wanting what others have", "serious and firm", "well-mannered", "courageous"], answer: "wanting what others have", explain: "From the matching table: jealousy = wanting what others have.", page: 11, pageBook: "sb" },
    { id: "rw5-lp1-09", skill: "rw5-lp-c1", form: "mcq", prompt: "Sara acted proud when she entered the classroom.", choices: TF, answer: "False", explain: "\"She did not act proud.\" She smiled kindly and greeted them.", page: 10, pageBook: "sb" },

    // ── LP Chapter 2 ──
    { id: "rw5-lp2-01", skill: "rw5-lp-c2", form: "mcq", prompt: "In class, Sara helped ____ with patience.", choices: ["Ermengarde", "Becky", "Miss Minchin", "Dema"], answer: "Ermengarde", explain: "When Ermengarde could not answer the questions, Sara helped her with patience.", page: 12, pageBook: "sb" },
    { id: "rw5-lp2-02", skill: "rw5-lp-c2", form: "mcq", prompt: "Becky was the little ____ who worked in the school.", choices: ["maid", "teacher", "headmistress", "student"], answer: "maid", explain: "\"Becky, the little maid who worked in the school.\"", page: 12, pageBook: "sb" },
    { id: "rw5-lp2-03", skill: "rw5-lp-c2", form: "mcq", prompt: "Sara said: \"We must all help each other. Being kind is better than being ____.\"", choices: ["rich", "polite", "clever", "brave"], answer: "rich", explain: "Sara believed kindness is better than money.", page: 12, pageBook: "sb" },
    { id: "rw5-lp2-04", skill: "rw5-lp-c2", form: "mcq", prompt: "Miss Minchin wanted Sara to appear ____.", choices: ["proud and important", "poor and quiet", "sad and tired", "shy and afraid"], answer: "proud and important", explain: "She wanted Sara to look proud and important so the school would look more famous.", page: 12, pageBook: "sb" },
    { id: "rw5-lp2-05", skill: "rw5-lp-c2", form: "fill", prompt: "\"Respect is not about clothes or money. Respect is in the ____.\"", tiles: ["heart", "palace", "school"], answer: "heart", explain: "Her father's advice: respect is in the heart.", page: 12, pageBook: "sb" },
    { id: "rw5-lp2-06", skill: "rw5-lp-c2", form: "fill", prompt: "A ____ is a worker who cleans or serves.", tiles: ["maid", "palace", "calmness"], answer: "maid", explain: "From the matching table: maid = a worker who cleans or serves.", page: 13, pageBook: "sb" },
    { id: "rw5-lp2-07", skill: "rw5-lp-c2", form: "fill", prompt: "\"Gentle\" means not rough, kind and ____.", tiles: ["soft", "proud", "rich"], answer: "soft", explain: "From the matching table: gentle = not rough, kind and soft.", page: 13, pageBook: "sb" },
    { id: "rw5-lp2-08", skill: "rw5-lp-c2", form: "mcq", prompt: "\"Palace\" means ____.", choices: ["the home of a king or queen", "a worker who cleans or serves", "being quiet and peaceful", "feeling upset because others have something"], answer: "the home of a king or queen", explain: "From the matching table: palace = the home of a king or queen.", page: 13, pageBook: "sb" },
    { id: "rw5-lp2-09", skill: "rw5-lp-c2", form: "mcq", prompt: "Some girls felt jealous of Sara because everyone liked her.", choices: TF, answer: "True", explain: "\"Some girls felt jealous of Sara because everyone liked her.\"", page: 12, pageBook: "sb" },

    // ── LP Chapter 3 ──
    { id: "rw5-lp3-01", skill: "rw5-lp-c3", form: "mcq", prompt: "Miss Minchin made a big party because she wanted ____ to admire the school.", choices: ["rich people", "the maids", "the poor children", "the teachers"], answer: "rich people", explain: "Not because she loved Sara, but because she wanted rich people to admire the school.", page: 14, pageBook: "sb" },
    { id: "rw5-lp3-02", skill: "rw5-lp-c3", form: "mcq", prompt: "Sara's beautiful dress was sent by her father from ____.", choices: ["India", "London", "Japan", "Egypt"], answer: "India", explain: "\"Sara wore a beautiful dress that her father had sent from India.\"", page: 14, pageBook: "sb" },
    { id: "rw5-lp3-03", skill: "rw5-lp-c3", form: "mcq", prompt: "What sad news came in the middle of the party?", choices: ["Sara's father had died and lost all his money.", "Becky was very ill.", "The school was closing.", "Miss Minchin was leaving."], answer: "Sara's father had died and lost all his money.", explain: "Miss Minchin said: \"Sara Crewe's father has died. His business lost all the money.\"", page: 14, pageBook: "sb" },
    { id: "rw5-lp3-04", skill: "rw5-lp-c3", form: "mcq", prompt: "After the bad news, Sara had to live in ____.", choices: ["the small attic room", "a big warm room", "a palace", "a hotel"], answer: "the small attic room", explain: "\"You will stay in the small attic room upstairs.\"", page: 14, pageBook: "sb" },
    { id: "rw5-lp3-05", skill: "rw5-lp-c3", form: "mcq", prompt: "Sara cried loudly when she heard the bad news.", choices: TF, answer: "False", explain: "\"Sara's face was pale, but she did not cry.\"", page: 15, pageBook: "sb" },
    { id: "rw5-lp3-06", skill: "rw5-lp-c3", form: "fill", prompt: "An ____ is a small room under the roof.", tiles: ["attic", "chore", "celebration"], answer: "attic", explain: "From the matching table: attic = a small room under the roof.", page: 16, pageBook: "sb" },
    { id: "rw5-lp3-07", skill: "rw5-lp-c3", form: "fill", prompt: "Chores are daily ____ tasks.", tiles: ["housework", "school", "party"], answer: "housework", explain: "From the matching table: chores = daily housework tasks.", page: 16, pageBook: "sb" },
    { id: "rw5-lp3-08", skill: "rw5-lp-c3", form: "fill", prompt: "Becky whispered: \"You are so kind, Miss Sara. May Allah ____ you.\"", tiles: ["reward", "scold", "forget"], answer: "reward", explain: "Becky thanked Sara for her kindness: \"May Allah reward you.\"", page: 14, pageBook: "sb" },
    { id: "rw5-lp3-09", skill: "rw5-lp-c3", form: "mcq", prompt: "\"Pale\" means ____.", choices: ["light skin color when afraid or sick", "power to face problems", "an event of joy with food or music", "daily housework tasks"], answer: "light skin color when afraid or sick", explain: "From the matching table: pale = light skin color when afraid/sick.", page: 16, pageBook: "sb" },

    // ── LP Chapter 4 ──
    { id: "rw5-lp4-01", skill: "rw5-lp-c4", form: "mcq", prompt: "In the attic there was only an old bed, a broken chair, and a thin ____.", choices: ["blanket", "carpet", "table", "doll"], answer: "blanket", explain: "\"There was only an old bed, a broken chair, and a thin blanket.\"", page: 17, pageBook: "sb" },
    { id: "rw5-lp4-02", skill: "rw5-lp-c4", form: "mcq", prompt: "Who was Sara's only friend in the attic?", choices: ["Becky", "Ermengarde", "Miss Minchin", "The gentleman"], answer: "Becky", explain: "\"Becky, the little maid, was Sara's only friend.\"", page: 17, pageBook: "sb" },
    { id: "rw5-lp4-03", skill: "rw5-lp-c4", form: "mcq", prompt: "Miss Minchin made Sara carry heavy ____.", choices: ["coal", "books", "stones", "boxes"], answer: "coal", explain: "She cleaned classrooms, carried heavy coal, polished shoes, and helped in the kitchen.", page: 17, pageBook: "sb" },
    { id: "rw5-lp4-04", skill: "rw5-lp-c4", form: "mcq", prompt: "Sara used her imagination. She pretended the attic was a ____.", choices: ["palace", "school", "ship", "garden"], answer: "palace", explain: "\"She pretended the attic was a palace and she was a princess.\"", page: 17, pageBook: "sb" },
    { id: "rw5-lp4-05", skill: "rw5-lp-c4", form: "mcq", prompt: "What did Sara give the poor boy in the street?", choices: ["A piece of bread", "A coat", "A doll", "A book"], answer: "A piece of bread", explain: "\"She gave him a piece of bread she had saved.\"", page: 17, pageBook: "sb" },
    { id: "rw5-lp4-06", skill: "rw5-lp-c4", form: "fill", prompt: "Sara learned that ____ is more valuable than wealth.", tiles: ["kindness", "money", "anger"], answer: "kindness", explain: "\"She learned ... that kindness is more valuable than wealth.\"", page: 18, pageBook: "sb" },
    { id: "rw5-lp4-07", skill: "rw5-lp-c4", form: "fill", prompt: "\"Lonely\" means being alone or without ____.", tiles: ["friends", "food", "money"], answer: "friends", explain: "From the matching table: lonely = being alone or without friends.", page: 19, pageBook: "sb" },
    { id: "rw5-lp4-08", skill: "rw5-lp-c4", form: "mcq", prompt: "\"Imagination\" is ____.", choices: ["the ability to create ideas or pictures in your mind", "the ability to wait calmly", "a small room under the roof", "being alone or without friends"], answer: "the ability to create ideas or pictures in your mind", explain: "From the matching table on page 19.", page: 19, pageBook: "sb" },
    { id: "rw5-lp4-09", skill: "rw5-lp-c4", form: "mcq", prompt: "Sara answered the other girls' teasing angrily.", choices: TF, answer: "False", explain: "\"She did not answer their teasing or act angry.\"", page: 17, pageBook: "sb" },

    // ── LP Chapter 5 ──
    { id: "rw5-lp5-01", skill: "rw5-lp-c5", form: "mcq", prompt: "Sometimes a ____ landed on the window sill of the attic.", choices: ["bird", "cat", "butterfly", "ball"], answer: "bird", explain: "\"Sometimes a bird landed on the window sill.\"", page: 20, pageBook: "sb" },
    { id: "rw5-lp5-02", skill: "rw5-lp-c5", form: "mcq", prompt: "Sara gave the little boy outside the school her ____ to keep warm.", choices: ["scarf", "coat", "blanket", "hat"], answer: "scarf", explain: "\"I will give him my scarf to keep warm.\"", page: 20, pageBook: "sb" },
    { id: "rw5-lp5-03", skill: "rw5-lp-c5", form: "mcq", prompt: "Sara began writing letters to ____.", choices: ["her father", "Becky", "Miss Minchin", "the little boy"], answer: "her father", explain: "Writing to her father helped her feel close to him.", page: 20, pageBook: "sb" },
    { id: "rw5-lp5-04", skill: "rw5-lp-c5", form: "mcq", prompt: "When Miss Minchin scolded her, Sara ____.", choices: ["remained calm", "cried loudly", "ran away", "shouted back"], answer: "remained calm", explain: "\"Even when Miss Minchin scolded her ... Sara remained calm.\"", page: 20, pageBook: "sb" },
    { id: "rw5-lp5-05", skill: "rw5-lp-c5", form: "mcq", prompt: "Sara's father could read her letters.", choices: TF, answer: "False", explain: "\"She began writing letters to him, though she knew he could not read them.\"", page: 20, pageBook: "sb" },
    { id: "rw5-lp5-06", skill: "rw5-lp-c5", form: "fill", prompt: "\"Patience is the greatest strength. Kindness is the greatest ____.\"", tiles: ["treasure", "sunshine", "attic"], answer: "treasure", explain: "Sara repeated these words to keep hope alive.", page: 20, pageBook: "sb" },
    { id: "rw5-lp5-07", skill: "rw5-lp-c5", form: "fill", prompt: "To ____ means to speak angrily to someone for doing wrong.", tiles: ["scold", "imagine", "share"], answer: "scold", explain: "From the matching table: scold = to speak angrily to someone for doing wrong.", page: 22, pageBook: "sb" },
    { id: "rw5-lp5-08", skill: "rw5-lp-c5", form: "mcq", prompt: "\"Sunshine\" is ____.", choices: ["the warm light from the sun", "a valuable thing", "the ability to wait calmly", "to form pictures in your mind"], answer: "the warm light from the sun", explain: "From the matching table on page 22.", page: 22, pageBook: "sb" },
    { id: "rw5-lp5-09", skill: "rw5-lp-c5", form: "mcq", prompt: "In this chapter, Becky became Sara's ____ friend.", choices: ["closest", "angriest", "richest", "oldest"], answer: "closest", explain: "\"Becky, the little maid, became her closest friend.\"", page: 20, pageBook: "sb" },

    // ── LP Chapter 6 ──
    { id: "rw5-lp6-01", skill: "rw5-lp-c6", form: "mcq", prompt: "Who came to the school one morning?", choices: ["A kind friend of Sara's father", "Sara's father", "A poor boy", "A new maid"], answer: "A kind friend of Sara's father", explain: "\"A distinguished gentleman came to the school. He was a kind friend of Sara's father.\"", page: 23, pageBook: "sb" },
    { id: "rw5-lp6-02", skill: "rw5-lp-c6", form: "mcq", prompt: "The gentleman said: \"This little girl deserves better than cold rooms and endless ____.\"", choices: ["chores", "parties", "lessons", "toys"], answer: "chores", explain: "He saw her working hard and doing chores all day.", page: 23, pageBook: "sb" },
    { id: "rw5-lp6-03", skill: "rw5-lp-c6", form: "mcq", prompt: "The gentleman arranged for Sara to live in ____.", choices: ["a comfortable home with proper care", "the attic", "India", "a hotel in Japan"], answer: "a comfortable home with proper care", explain: "\"The gentleman arranged for Sara to live in a comfortable home with proper care.\"", page: 23, pageBook: "sb" },
    { id: "rw5-lp6-04", skill: "rw5-lp-c6", form: "mcq", prompt: "Before leaving the attic, Sara thanked it for teaching her patience, courage, and ____.", choices: ["kindness", "anger", "pride", "fear"], answer: "kindness", explain: "\"Thank you for teaching me patience, courage, and kindness.\"", page: 23, pageBook: "sb" },
    { id: "rw5-lp6-05", skill: "rw5-lp-c6", form: "mcq", prompt: "Sara learned that true happiness comes from ____.", choices: ["courage, patience, and kindness", "money and luxuries", "toys and nice clothes", "big parties"], answer: "courage, patience, and kindness", explain: "\"True happiness comes from the heart, from courage, patience, and kindness—not from money or luxuries.\"", page: 24, pageBook: "sb" },
    { id: "rw5-lp6-06", skill: "rw5-lp-c6", form: "mcq", prompt: "Sara forgot Becky after she left the attic.", choices: TF, answer: "False", explain: "\"Sara never forgot Becky. She promised to help her.\"", page: 24, pageBook: "sb" },
    { id: "rw5-lp6-07", skill: "rw5-lp-c6", form: "fill", prompt: "A ____ is a prize for good behavior or patience.", tiles: ["reward", "courage", "gentleman"], answer: "reward", explain: "From the matching table: reward = a prize for good behavior or patience.", page: 25, pageBook: "sb" },
    { id: "rw5-lp6-08", skill: "rw5-lp-c6", form: "fill", prompt: "\"Distinguished\" means respected and ____.", tiles: ["admired", "poor", "lonely"], answer: "admired", explain: "From the matching table: distinguished = respected and admired.", page: 25, pageBook: "sb" },
    { id: "rw5-lp6-09", skill: "rw5-lp-c6", form: "mcq", prompt: "\"Comfortable\" means ____.", choices: ["feeling relaxed and at ease", "brave and strong heart", "showing good manners", "a prize for good behavior"], answer: "feeling relaxed and at ease", explain: "From the matching table on page 25.", page: 25, pageBook: "sb" },

    // ── AD Chapter 1 ──
    { id: "rw5-ad1-01", skill: "rw5-ad-c1", form: "mcq", prompt: "Dema's father, Engineer Basim, was a ____ engineer.", choices: ["computer", "car", "building", "space"], answer: "computer", explain: "\"Her father was a computer engineer.\"", page: 27, pageBook: "sb" },
    { id: "rw5-ad1-02", skill: "rw5-ad-c1", form: "mcq", prompt: "Dema's baby brother is called ____.", choices: ["Eyad", "Basim", "Ahmed", "Omar"], answer: "Eyad", explain: "\"... her mother, and her baby brother, Eyad.\"", page: 27, pageBook: "sb" },
    { id: "rw5-ad1-03", skill: "rw5-ad-c1", form: "mcq", prompt: "Dema's mother worked as ____.", choices: ["an office employee in the same company", "a teacher", "a doctor", "a nurse"], answer: "an office employee in the same company", explain: "\"Her mother also worked in the same company as an office employee.\"", page: 27, pageBook: "sb" },
    { id: "rw5-ad1-04", skill: "rw5-ad-c1", form: "mcq", prompt: "Dema's greatest dream was to become a computer ____.", choices: ["programmer", "seller", "teacher", "repairman"], answer: "programmer", explain: "\"Her greatest dream was to become a computer programmer one day.\"", page: 27, pageBook: "sb" },
    { id: "rw5-ad1-05", skill: "rw5-ad-c1", form: "fill", prompt: "Dema loved to read about ____, the space agency.", tiles: ["NASA", "Fugaku", "Japan"], answer: "NASA", explain: "\"She also loved to read about NASA, the space agency.\"", page: 27, pageBook: "sb" },
    { id: "rw5-ad1-06", skill: "rw5-ad-c1", form: "fill", prompt: "A ____ is a person who writes computer programs.", tiles: ["programmer", "engineer", "NASA"], answer: "programmer", explain: "From the matching table on page 29.", page: 29, pageBook: "sb" },
    { id: "rw5-ad1-07", skill: "rw5-ad-c1", form: "mcq", prompt: "An engineer is ____.", choices: ["a person who designs and builds things using computers", "a person who writes computer programs", "a place that studies space and planets"], answer: "a person who designs and builds things using computers", explain: "From the matching table on page 29.", page: 29, pageBook: "sb" },
    { id: "rw5-ad1-08", skill: "rw5-ad-c1", form: "mcq", prompt: "Her mother said: \"Nothing is impossible when you believe in yourself and work with ____.\"", choices: ["patience", "money", "fear", "luck"], answer: "patience", explain: "Her mother encouraged her to believe in herself and be patient.", page: 28, pageBook: "sb" },
    { id: "rw5-ad1-09", skill: "rw5-ad-c1", form: "mcq", prompt: "Dema could use the keyboard very fast.", choices: TF, answer: "True", explain: "\"She could use the keyboard very fast, as if her fingers were flying.\"", page: 27, pageBook: "sb" },

    // ── AD Chapter 2 ──
    { id: "rw5-ad2-01", skill: "rw5-ad-c2", form: "mcq", prompt: "The company was sending Dema's father to ____.", choices: ["Japan", "India", "London", "Egypt"], answer: "Japan", explain: "\"They are sending me to Japan.\"", page: 30, pageBook: "sb" },
    { id: "rw5-ad2-02", skill: "rw5-ad-c2", form: "mcq", prompt: "In Japan, he was going to learn about their ____.", choices: ["supercomputers", "planes", "rockets", "cars"], answer: "supercomputers", explain: "\"... to learn about their supercomputers!\"", page: 30, pageBook: "sb" },
    { id: "rw5-ad2-03", skill: "rw5-ad-c2", form: "mcq", prompt: "How did Dema feel when she heard the news?", choices: ["She jumped with joy.", "She cried.", "She was bored.", "She was angry."], answer: "She jumped with joy.", explain: "\"Dema jumped with joy.\"", page: 30, pageBook: "sb" },
    { id: "rw5-ad2-04", skill: "rw5-ad-c2", form: "mcq", prompt: "Dema had been on a plane many times before.", choices: TF, answer: "False", explain: "\"She had never been on a plane before.\"", page: 30, pageBook: "sb" },
    { id: "rw5-ad2-05", skill: "rw5-ad-c2", form: "mcq", prompt: "Her mother said: \"We need to pack clothes, ____, and everything important.\"", choices: ["medicines", "toys", "cakes", "computers"], answer: "medicines", explain: "Her mother reminded her that they must prepare: clothes, medicines, and everything important.", page: 30, pageBook: "sb" },
    { id: "rw5-ad2-06", skill: "rw5-ad-c2", form: "mcq", prompt: "Dema packed her notebook, some pencils, her small laptop, and her book about ____.", choices: ["space and computers", "cooking", "animals", "football"], answer: "space and computers", explain: "\"She also packed her book about space and computers.\"", page: 30, pageBook: "sb" },
    { id: "rw5-ad2-07", skill: "rw5-ad-c2", form: "fill", prompt: "A ____ is a special task or job given to someone.", tiles: ["mission", "laptop", "pack"], answer: "mission", explain: "From the matching table on page 32.", page: 32, pageBook: "sb" },
    { id: "rw5-ad2-08", skill: "rw5-ad-c2", form: "fill", prompt: "A ____ is a small computer you can carry anywhere.", tiles: ["laptop", "mission", "supercomputer"], answer: "laptop", explain: "From the matching table on page 32.", page: 32, pageBook: "sb" },

    // ── AD Chapter 3 ──
    { id: "rw5-ad3-01", skill: "rw5-ad-c3", form: "mcq", prompt: "Early in the morning, Dema and her family went to the ____.", choices: ["airport", "school", "hotel", "company"], answer: "airport", explain: "\"Dema and her family woke up very early and went to the airport.\"", page: 33, pageBook: "sb" },
    { id: "rw5-ad3-02", skill: "rw5-ad-c3", form: "mcq", prompt: "When the plane took off, Dema ____.", choices: ["laughed loudly", "cried", "fell asleep", "screamed with fear"], answer: "laughed loudly", explain: "\"Dema felt her stomach jump, but she laughed loudly.\"", page: 33, pageBook: "sb" },
    { id: "rw5-ad3-03", skill: "rw5-ad-c3", form: "mcq", prompt: "In Japan, the streets had bright lights, tall buildings, and signs written in ____.", choices: ["Japanese", "Arabic", "English", "French"], answer: "Japanese", explain: "\"Bright lights, tall buildings, and signs written in Japanese filled the streets.\"", page: 33, pageBook: "sb" },
    { id: "rw5-ad3-04", skill: "rw5-ad-c3", form: "mcq", prompt: "Why did Dema start to feel bored in the hotel?", choices: ["Her parents were busy working.", "She was ill.", "She had no books.", "The TV was broken."], answer: "Her parents were busy working.", explain: "Her father was busy with meetings, and her mother was also working.", page: 33, pageBook: "sb" },
    { id: "rw5-ad3-05", skill: "rw5-ad-c3", form: "mcq", prompt: "The supercomputer on the TV program was called ____.", choices: ["Fugaku", "NASA", "Basim", "Eyad"], answer: "Fugaku", explain: "\"They were talking about a supercomputer called Fugaku.\"", page: 34, pageBook: "sb" },
    { id: "rw5-ad3-06", skill: "rw5-ad-c3", form: "mcq", prompt: "The family stayed in a hotel near her father's company.", choices: TF, answer: "True", explain: "\"The family went to a hotel near her father's company.\"", page: 33, pageBook: "sb" },
    { id: "rw5-ad3-07", skill: "rw5-ad-c3", form: "fill", prompt: "Fugaku could do millions of calculations in one ____.", tiles: ["second", "day", "year"], answer: "second", explain: "The scientists said it does millions of calculations in one second.", page: 34, pageBook: "sb" },
    { id: "rw5-ad3-08", skill: "rw5-ad-c3", form: "fill", prompt: "A ____ is a show on TV or radio.", tiles: ["program", "airport", "supercomputer"], answer: "program", explain: "From the matching table on page 35.", page: 35, pageBook: "sb" },
    { id: "rw5-ad3-09", skill: "rw5-ad-c3", form: "mcq", prompt: "A supercomputer is ____.", choices: ["a very powerful computer that can do work quickly", "a show on TV or radio", "a small computer you can carry anywhere"], answer: "a very powerful computer that can do work quickly", explain: "From the matching table on page 35.", page: 35, pageBook: "sb" },

    // ── AD Chapter 4 ──
    { id: "rw5-ad4-01", skill: "rw5-ad-c4", form: "mcq", prompt: "In her dream, Dema found herself floating inside a ____.", choices: ["spaceship", "plane", "hotel", "school"], answer: "spaceship", explain: "\"She found herself floating inside a spaceship.\"", page: 36, pageBook: "sb" },
    { id: "rw5-ad4-02", skill: "rw5-ad-c4", form: "mcq", prompt: "How did Dema open the locked door?", choices: ["She typed some numbers on the screen.", "She used a key.", "She broke it.", "An alien opened it."], answer: "She typed some numbers on the screen.", explain: "\"She quickly typed some numbers on the screen. The door clicked open!\"", page: 36, pageBook: "sb" },
    { id: "rw5-ad4-03", skill: "rw5-ad-c4", form: "mcq", prompt: "Behind the door was a room filled with ____.", choices: ["machines", "books", "toys", "plants"], answer: "machines", explain: "\"Behind the door was a room filled with machines.\"", page: 36, pageBook: "sb" },
    { id: "rw5-ad4-04", skill: "rw5-ad-c4", form: "mcq", prompt: "Dema said the supercomputer was as big as a ____.", choices: ["ship", "house", "car", "plane"], answer: "ship", explain: "\"It's as big as a ship!\"", page: 36, pageBook: "sb" },
    { id: "rw5-ad4-05", skill: "rw5-ad-c4", form: "mcq", prompt: "Dema climbed onto a chair so she could reach higher.", choices: TF, answer: "True", explain: "\"She climbed onto it so she could reach higher.\"", page: 37, pageBook: "sb" },
    { id: "rw5-ad4-06", skill: "rw5-ad-c4", form: "fill", prompt: "It was like standing in front of the ____ of the universe.", tiles: ["brain", "heart", "door"], answer: "brain", explain: "Dema compared the supercomputer to the brain of the universe.", page: 37, pageBook: "sb" },
    { id: "rw5-ad4-07", skill: "rw5-ad-c4", form: "fill", prompt: "A ____ is a vehicle that can travel in space.", tiles: ["spaceship", "CPU", "supercomputer"], answer: "spaceship", explain: "From the matching table on page 38.", page: 38, pageBook: "sb" },
    { id: "rw5-ad4-08", skill: "rw5-ad-c4", form: "mcq", prompt: "A CPU is ____.", choices: ["the \"brain\" part of a computer that does the work", "a vehicle that can travel in space", "a show on TV or radio"], answer: "the \"brain\" part of a computer that does the work", explain: "From the matching table on page 38.", page: 38, pageBook: "sb" },

    // ── AD Chapter 5 ──
    { id: "rw5-ad5-01", skill: "rw5-ad-c5", form: "mcq", prompt: "What happened when Dema slipped from the chair?", choices: ["Her fingers touched the keyboard, and the alarms went off.", "She broke her leg.", "The computer turned off.", "She woke up at once."], answer: "Her fingers touched the keyboard, and the alarms went off.", explain: "As she fell, her fingers touched the keyboard. Beep! The alarms went off.", page: 39, pageBook: "sb" },
    { id: "rw5-ad5-02", skill: "rw5-ad-c5", form: "mcq", prompt: "Who rushed into the room after the alarms went off?", choices: ["Aliens", "Her parents", "Japanese scientists", "Becky"], answer: "Aliens", explain: "\"They weren't humans. They were aliens!\"", page: 39, pageBook: "sb" },
    { id: "rw5-ad5-03", skill: "rw5-ad-c5", form: "mcq", prompt: "The aliens' eyes glowed ____.", choices: ["green", "red", "blue", "yellow"], answer: "green", explain: "\"Their eyes glowed green.\" (The red was the flashing lights.)", page: 39, pageBook: "sb" },
    { id: "rw5-ad5-04", skill: "rw5-ad-c5", form: "mcq", prompt: "The aliens said: \"This is the brain of our ____. No human should touch it.\"", choices: ["galaxy", "ship", "school", "hotel"], answer: "galaxy", explain: "They called the supercomputer \"the brain of our galaxy\".", page: 40, pageBook: "sb" },
    { id: "rw5-ad5-05", skill: "rw5-ad-c5", form: "mcq", prompt: "Dema answered the aliens quickly and bravely.", choices: TF, answer: "False", explain: "\"She wanted to answer, but no words came out.\"", page: 40, pageBook: "sb" },
    { id: "rw5-ad5-06", skill: "rw5-ad-c5", form: "fill", prompt: "The aliens' skin shone like silver ____.", tiles: ["metal", "stars", "water"], answer: "metal", explain: "\"Their skin shone like silver metal.\"", page: 39, pageBook: "sb" },
    { id: "rw5-ad5-07", skill: "rw5-ad-c5", form: "fill", prompt: "An ____ is a loud sound that warns of danger.", tiles: ["alarm", "alien", "galaxy"], answer: "alarm", explain: "From the matching table on page 41.", page: 41, pageBook: "sb" },
    { id: "rw5-ad5-08", skill: "rw5-ad-c5", form: "mcq", prompt: "A galaxy is ____.", choices: ["a group of stars and planets in space", "a person from another planet", "a loud sound that warns of danger"], answer: "a group of stars and planets in space", explain: "From the matching table on page 41.", page: 41, pageBook: "sb" },

    // ── AD Chapter 6 ──
    { id: "rw5-ad6-01", skill: "rw5-ad-c6", form: "mcq", prompt: "When Dema opened her eyes, she was ____.", choices: ["back in her bed at the hotel in Japan", "still in the spaceship", "at the airport", "in the computer room"], answer: "back in her bed at the hotel in Japan", explain: "\"She was back in her bed at the hotel in Japan.\"", page: 42, pageBook: "sb" },
    { id: "rw5-ad6-02", skill: "rw5-ad-c6", form: "mcq", prompt: "What did Dema say when she realized it was a dream?", choices: ["\"Alhamdulillah—it was only a dream!\"", "\"Help me, please!\"", "\"I want to go home.\"", "\"Where are the aliens?\""], answer: "\"Alhamdulillah—it was only a dream!\"", explain: "Dema sighed with relief and thanked Allah.", page: 42, pageBook: "sb" },
    { id: "rw5-ad6-03", skill: "rw5-ad-c6", form: "mcq", prompt: "The room and the aliens started to blur, like ____ in the morning.", choices: ["mist", "rain", "snow", "sunlight"], answer: "mist", explain: "\"... started to blur, like mist in the morning.\"", page: 42, pageBook: "sb" },
    { id: "rw5-ad6-04", skill: "rw5-ad-c6", form: "mcq", prompt: "Her father said: \"Dreams are powerful, Dema. They remind us of what we ____.\"", choices: ["love", "fear", "forget", "eat"], answer: "love", explain: "Dreams remind us of what we love.", page: 43, pageBook: "sb" },
    { id: "rw5-ad6-05", skill: "rw5-ad-c6", form: "mcq", prompt: "Dema's baby brother was still asleep in his crib when she woke up.", choices: TF, answer: "True", explain: "\"Her baby brother was still asleep in his crib.\"", page: 42, pageBook: "sb" },
    { id: "rw5-ad6-06", skill: "rw5-ad-c6", form: "fill", prompt: "Her mother said: \"If you study hard, one day your ____ of working with computers will come true.\"", tiles: ["dream", "alarm", "mist"], answer: "dream", explain: "Her mother encouraged her to study hard to reach her dream.", page: 43, pageBook: "sb" },
    { id: "rw5-ad6-07", skill: "rw5-ad-c6", form: "fill", prompt: "\"____\" means very big.", tiles: ["Giant", "Mist", "Dream"], answer: "Giant", explain: "From the matching table on page 44: giant = very big.", page: 44, pageBook: "sb" },
    { id: "rw5-ad6-08", skill: "rw5-ad-c6", form: "mcq", prompt: "\"Mist\" is ____.", choices: ["a light fog that makes things unclear", "a story or picture in your mind while you sleep", "very big"], answer: "a light fog that makes things unclear", explain: "From the matching table on page 44.", page: 44, pageBook: "sb" },
  ];

  // مفيش كتاب حل، فكل إجابة محسوبة من نص القصة وجداول المعاني.
  for (const q of questions) q.answerNote = q.answerNote || "إجابة محسوبة";

  window.BANKS["aslam-rays"] = {
    id: "aslam-rays",
    autoApproved: true,
    kid: "aslam",
    subject: "Rays of Wisdom",
    icon: "🌟",
    lang: "en",
    sourceFile: "1 كتاب المدرسة - Rays of Wisdom 5ب.pdf",
    skills,
    questions,
    excluded: [
      { page: 45, pageBook: "sb", reason: "الكتاب مش مقسوم ترمين، فاتاخد أول نصه (قسم Stories ص 6-44). Poetry (Rain وBed in Summer، ص 45-53) وIslamic Figures (عمرو بن العاص ورقية، ص 54-75) اتسابوا للترم التاني." },
      { page: 35, pageBook: "sb", reason: "توصيل «Airport = a place with many tall houses and lights»: المعنى اللي في الكتاب مش مظبوط، فاتشال." },
      { reason: "أسئلة «Answer the following questions» المفتوحة وأسئلة الرأي (If you were Dema... / What lesson...): كتابة حرة، فاتحوّل منها بس اللي إجابته صريحة في النص لاختيار من متعدد." },
    ],
  };
})();
