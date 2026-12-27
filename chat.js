// Hannah's built-in answers. The first entry whose pattern matches is used,
// so urgent symptoms come first and general "sound" questions come last.
const ANSWERS = [
  {
    match: /sudden.*(hear|deaf|loss)|(hear|deaf|loss).*sudden|\bpain|hurt|bleed|blood|dizz|discharge/,
    text: "Please get medical help for this today. Sudden hearing loss is an emergency, and quick treatment matters. Pain, bleeding, discharge or dizziness also need a doctor.",
  },
  {
    match: /whistl|squeal|feedback|screech/,
    text: "Whistling often means the hearing aid is not sitting snugly.",
    steps: [
      "Take it out and put it back in gently.",
      "Turn the volume down a little.",
      "If it still whistles, ask your hearing clinic to check the fit and look for earwax.",
    ],
  },
  {
    match: /batter|recharg|charger|charging/,
    text: "First check which type you have.",
    steps: [
      "Rechargeable: place it in its charger overnight and check that the light comes on.",
      "Replaceable battery: open the small door, take out the old battery, and peel the sticker off the new one.",
      "Wait one minute, put the new battery in, and close the door.",
    ],
    note: "Keep batteries away from children and pets. If one is swallowed, get emergency help right away.",
  },
  {
    match: /no sound|not work|stopped work|(isn't|doesn't|won't) (work|turn on)|broken|dead/,
    text: "Let’s check the simple things first.",
    steps: [
      "Make sure it is switched on and the battery door is closed.",
      "Charge it, or put in a new battery.",
      "Look for earwax blocking the sound opening, and wipe it away with a dry cloth.",
    ],
    note: "If there is still no sound, contact your hearing clinic.",
  },
  {
    match: /clean|\bwax|earwax|wash|dirty/,
    text: "Clean your hearing aid once a day.",
    steps: [
      "Wipe it with a soft, dry cloth.",
      "Brush away any earwax with the small brush that came with it.",
      "Keep it dry. Do not use water or cleaning sprays on it.",
    ],
  },
  {
    match: /volume|loud|quiet|sound|turn (it )?(up|down)|can't hear|cannot hear|hard to hear/,
    text: "You can change the volume in one of these ways. It depends on your model.",
    steps: [
      "Press the button on the hearing aid. Many have one end for louder and one for quieter.",
      "Or use its phone app or remote control, if you have one.",
      "Change it one step at a time until it feels comfortable.",
    ],
    note: "If you can’t find a volume control, or it is still not right, ask your hearing clinic to adjust it.",
  },
];

const UNKNOWN = {
  text: "I’m sorry, I don’t know that one yet. I can help with volume, whistling, batteries, cleaning, or a hearing aid with no sound. For anything else, please ask your hearing clinic.",
};

function findAnswer(question) {
  const q = question.toLowerCase().replace(/’/g, "'");
  return ANSWERS.find((a) => a.match.test(q)) || UNKNOWN;
}

const log = document.getElementById("log");
const form = document.getElementById("form");
const input = document.getElementById("question");

// textContent is used throughout, so typed text is never treated as HTML.
function add(parent, tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  parent.append(el);
  return el;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = input.value.trim();
  input.value = "";
  if (!question) {
    input.focus();
    return;
  }
  // On touch screens, close the keyboard so it doesn't cover the answer.
  if (matchMedia("(pointer: coarse)").matches) input.blur();
  else input.focus();

  document.body.classList.add("chatting");

  const mine = add(log, "div", "", "bubble mine");
  add(mine, "p", "You", "who");
  add(mine, "p", question);

  const answer = findAnswer(question);
  const reply = add(log, "div", "", "bubble");
  add(reply, "p", "Hannah", "who");
  add(reply, "p", answer.text);
  if (answer.steps) {
    const list = add(reply, "ol");
    answer.steps.forEach((step) => add(list, "li", step));
  }
  if (answer.note) add(reply, "p", answer.note);

  mine.scrollIntoView({ block: "start" });
});
