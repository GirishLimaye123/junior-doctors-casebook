// Each case is one entry. To add next week's case, copy a block and edit it.
// Anything marked afterUnlock only appears once the teacher unlocks the answer.

export const cases = [
  {
    id: "001",
    name: "Maya",
    age: 11,
    title: "The Tired Patient",
    system: "Blood",
    defaultUnlocked: true,
    quote: null,
    summary: "Maya was tired and pale. Her blood was the place to look.",
    videos: [],
    quizzes: [
      {
        id: "q1",
        title: "Maya quiz",
        afterUnlock: true,
        questions: [
          { q: "What does haemoglobin carry?", options: ["Oxygen", "Food", "Water", "Germs"], answer: 0, explain: "Haemoglobin, inside red blood cells, carries oxygen from the lungs to the body." },
          { q: "Which metal does haemoglobin need?", options: ["Gold", "Iron", "Copper", "Calcium"], answer: 1, explain: "Iron. Without enough iron, the body can't make enough haemoglobin." },
          { q: "Why do red blood cells throw out their nucleus?", options: ["To swim faster", "To make room for more haemoglobin", "To hide from germs", "They never do"], answer: 1, explain: "Without a nucleus there's more room for haemoglobin, so each cell carries more oxygen." },
          { q: "What colour is blood with lots of oxygen?", options: ["Blue", "Dark purple", "Bright red", "Green"], answer: 2, explain: "Bright red. Blood is never really blue." },
        ],
      },
    ],
    answer: {
      diagnosis: "Iron-deficiency anaemia",
      explanation: "Maya had stopped eating her vegetables and other iron-rich foods. Without enough iron, her body couldn't make enough haemoglobin, so her blood couldn't carry enough oxygen. That's why she was tired and pale.",
      where: "In the blood: the air got in fine, but the blood couldn't carry enough oxygen.",
      treatment: "Iron-rich food, and iron medicine if a doctor says so.",
      verdict: "An ailment I will treat",
    },
    story: null,
    words: [
      ["Red blood cell", "The blood cell that carries oxygen around the body"],
      ["Haemoglobin", "The oxygen-grabbing stuff inside red blood cells"],
      ["Iron", "The metal haemoglobin needs to work"],
      ["Anaemia", "Not enough healthy red blood cells or haemoglobin"],
    ],
  },
  {
    id: "002",
    name: "Priya",
    age: 11,
    title: "The Breathless Patient",
    system: "Lungs",
    defaultUnlocked: true,
    quote: "I get out of breath in PE, and I keep coughing, especially at night.",
    summary: "Priya's blood was fine. Something was stopping the air.",
    videos: [
      { title: "How Do the Lungs & Respiratory System Work?", source: "KidsHealth, about 5 min", url: "https://kidshealth.org/en/kids/rsmovie.html", phase: "class" },
      { title: "How does asthma work?", source: "TED-Ed, about 5 min", url: "https://ed.ted.com/lessons/how-does-asthma-work-christopher-e-gaw", phase: "homework", afterUnlock: true },
      { title: "How exactly do inhalers work?", source: "TED-Ed, about 4 min", url: "https://www.ted.com/talks/anna_rothschild_how_exactly_do_inhalers_work", phase: "homework", afterUnlock: true },
    ],
    quizzes: [
      {
        id: "q1",
        title: "Priya quiz",
        afterUnlock: true,
        questions: [
          { q: "In asthma, which tubes get narrow?", options: ["The windpipe (trachea)", "The small tubes deep in the lungs (bronchioles)", "The blood vessels", "The food pipe"], answer: 1, explain: "The trachea is held open by stiff rings. Asthma squeezes the small branches deeper in the lungs." },
          { q: "When did Priya's chest whistle?", options: ["Breathing in", "Breathing out", "Only when talking", "Never"], answer: 1, explain: "A whistle on breathing out usually means the small tubes are narrow." },
          { q: "Which test jumped after the blue inhaler?", options: ["Blood test", "Chest X-ray", "Peak flow", "Temperature"], answer: 2, explain: "Peak flow went from 180 to 280: the big jump that proved it." },
          { q: "Whose blood test was normal?", options: ["Maya's", "Priya's", "Both", "Neither"], answer: 1, explain: "Priya's blood was fine. Her problem was air getting in." },
          { q: "What does the blue (rescue) inhaler do?", options: ["Kills germs", "Relaxes the muscles around the airways", "Adds iron to the blood", "Cools the lungs"], answer: 1, explain: "It relaxes the squeezed muscles so the tubes open up again." },
        ],
      },
    ],
    answer: {
      diagnosis: "Asthma",
      explanation: "The small airway tubes swell and their muscles squeeze, so air whistles through a narrow gap and less oxygen reaches the blood. Cats and cold air were her triggers.",
      where: "In the airway tubes: the blood was fine, but the air couldn't get in properly.",
      treatment: "A blue reliever inhaler, avoiding triggers, and a doctor's plan.",
      verdict: "An ailment I will contend with",
    },
    story: {
      title: "A 13-year-old's question",
      text: "In 1955, 13-year-old Susie Maison asked her father, a scientist, why her asthma medicine couldn't come in a spray can, like hairspray. Within two months his lab was testing the first metered-dose inhaler, and it went on sale in 1956.",
    },
    words: [
      ["Bronchioles", "The tiny airway branches deep in the lungs"],
      ["Wheeze", "A whistle when air squeezes through narrow tubes"],
      ["Asthma", "When the small airways swell and tighten"],
      ["Peak flow", "How fast you can blow air out"],
      ["Inhaler", "A puffer that sends medicine straight into the airways"],
      ["Trigger", "Something that sets off an asthma attack"],
    ],
  },
  {
    id: "003",
    name: "Noah",
    age: 11,
    title: "The Feverish Patient",
    system: "Lungs and germs",
    defaultUnlocked: false,
    quote: "I've had a fever for three days, I can't stop coughing, and it hurts when I take a big breath.",
    summary: "A high fever, a wet cough, and something under the microscope.",
    videos: [
      { title: "Bacteria", source: "Amoeba Sisters", url: "https://www.youtube.com/watch?v=ORB866QSGv8", note: "Watch from the start to 5:06.", phase: "class" },
      { title: "What happened in Noah's lungs", source: "Our own animation, 1 min 46 s", url: "https://www.youtube.com/watch?v=IU-AHKiANdU", note: "Pause at each caption and explain it.", phase: "class", afterUnlock: true },
      { title: "Why is pneumonia so dangerous?", source: "TED-Ed, about 4 min (bonus)", url: "https://www.ted.com/talks/eve_gaus_and_vanessa_ruiz_why_is_pneumonia_so_dangerous", phase: "bonus", afterUnlock: true },
      { title: "Video A · The accident that changed the world", source: "TED-Ed, about 5 min", url: "https://ed.ted.com/lessons/the-accident-that-changed-the-world-allison-ramsey-and-mary-staicu", note: "Teach us: what the scientist found, and how it became a medicine.", phase: "homework" },
      { title: "Video B · What causes antibiotic resistance?", source: "TED-Ed, about 5 min", url: "https://ed.ted.com/lessons/how-antibiotics-become-resistant-over-time-kevin-wu", note: "Teach us: how some bacteria survive antibiotics, and what we can do about it.", phase: "homework" },
    ],
    quizzes: [
      {
        id: "q1",
        title: "Quiz 1 · Warm-up: remember Priya?",
        afterUnlock: false,
        questions: [
          { q: "In asthma, which tubes get narrow?", options: ["The windpipe (trachea)", "The small tubes deep in the lungs", "The blood vessels", "The food pipe"], answer: 1, explain: "The small branches deep in the lungs (bronchioles)." },
          { q: "Why is breathing OUT harder in an asthma attack?", options: ["The lungs are full of water", "The narrow tubes squeeze even tighter as air leaves", "The heart stops", "It isn't harder"], answer: 1, explain: "As you breathe out the tubes get squeezed, so the air gets trapped." },
          { q: "What's the difference between the two kinds of inhaler?", options: ["One is blue, one is red, same medicine", "A preventer is used every day; a rescue inhaler opens the airways fast in an attack", "One is for adults only", "There's only one kind"], answer: 1, explain: "Preventers calm the airways day to day; rescue inhalers relax them quickly." },
          { q: "Why shouldn't you rely on a rescue inhaler every day?", options: ["It runs out of colour", "It hides that the asthma isn't under control", "It makes you taller", "No reason"], answer: 1, explain: "Needing it a lot means the asthma needs a better plan." },
          { q: "Maya or Priya: whose air got in fine, but her blood couldn't carry the oxygen?", options: ["Maya", "Priya"], answer: 0, explain: "Maya. Priya's blood was fine, but the air couldn't get in." },
        ],
      },
      {
        id: "q2",
        title: "Quiz 2 · Noah's case",
        afterUnlock: true,
        questions: [
          { q: "What turned up Noah's 'thermostat' and gave him a fever?", options: ["Eating too much", "Alarm signals from his white blood cells", "Cold weather", "The X-ray"], answer: 1, explain: "White blood cells send chemical messages that tell the brain to turn up the heat." },
          { q: "How do bacteria multiply?", options: ["They lay eggs", "They split in two", "They eat each other", "They don't multiply"], answer: 1, explain: "One becomes two, two become four... that's the doubling game." },
          { q: "What fills up Noah's tiny air sacs?", options: ["Air", "Blood", "Fluid and pus", "Food"], answer: 2, explain: "Fluid leaks out of the blood vessels, and pus is left after the battle." },
          { q: "Why is his phlegm yellow-green?", options: ["From the medicine", "It's full of dead white blood cells and their green germ-fighting chemical", "He ate spinach", "From the bacteria's colour"], answer: 1, explain: "Pus is fallen defenders plus the bacteria they beat." },
          { q: "Why does the X-ray show a white patch?", options: ["The lung is broken", "Fluid shows up white; air shows up dark", "The camera was dirty", "It's the heart"], answer: 1, explain: "Healthy lung is full of air, so it looks dark. Fluid looks white." },
          { q: "What does penicillin attack?", options: ["Our red blood cells", "The bacteria's cell wall", "The cough", "The fever only"], answer: 1, explain: "It jams the bacteria's wall-building, so they burst when they try to split." },
          { q: "Why doesn't penicillin hurt Noah's own cells?", options: ["His cells are too big", "Our cells don't have cell walls", "It only works at night", "It does hurt them"], answer: 1, explain: "Penicillin attacks something bacteria have and we don't." },
          { q: "In the doubling game, why couldn't the white blood cell win on its own?", options: ["It was too slow at running", "Doubling grows faster than removing 3 each round", "It ran out of paper", "It did win"], answer: 1, explain: "Doubling gets bigger every round. A fixed number can't keep up." },
        ],
      },
    ],
    answer: {
      diagnosis: "Bacterial pneumonia, lower right lung",
      explanation: "After his cold, bacteria got deep into his lungs and grew in the tiny air sacs. His white blood cells sounded the alarm: the fever, leaky blood vessels, and fluid and pus filling the sacs. Oxygen couldn't get across, so his oxygen dropped to 93%, his chest crackled, and the X-ray showed a white patch.",
      where: "In the tiny air sacs: the air gets in, but the sacs are flooded.",
      treatment: "An antibiotic from the penicillin family, taken for the whole course, plus rest, drinks and fever medicine.",
      verdict: "An ailment I will treat",
    },
    story: {
      title: "The forgotten dish",
      teaser: "London, 1928. A scientist comes back from holiday and finds mould growing on a dish of bacteria he forgot to put away. Around the mould, the bacteria are dead. What happens next is your homework.",
      text: "The scientist was Alexander Fleming. He was curious instead of tidy, and found the mould was making something that killed bacteria: penicillin. It took more than ten years, and a team in Oxford led by Howard Florey and Ernst Chain, to turn it into a medicine. In his Nobel Prize speech in 1945, Fleming warned that if people misused penicillin, bacteria would learn to survive it.",
    },
    words: [
      ["Bacteria", "Tiny living things made of one cell; some help us, some make us sick"],
      ["Air sac (alveolus)", "The tiny bubble at the end of the airways where oxygen enters the blood"],
      ["White blood cell", "The body's defender cells"],
      ["Fever", "When the brain turns up the body's thermostat to fight invaders"],
      ["Inflammation", "Blood vessels widening and leaking so defenders can reach the fight"],
      ["Pus", "Dead white blood cells, dead bacteria and fluid"],
      ["Pneumonia", "An infection that floods the air sacs"],
      ["Antibiotic", "A medicine that kills bacteria (not viruses)"],
      ["Cell wall", "The tough shell around a bacterium; penicillin attacks it"],
    ],
  },
];

export function getCase(id) {
  return cases.find((c) => c.id === id);
}
