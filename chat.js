// Hannah's built-in answers. The first entry whose pattern matches is used,
// so urgent symptoms come first and general "sound" questions come last.
// "topic" links an answer to the button with the same data-topic in index.html.
const ANSWERS = [
  {
    match: /sudden.*(hear|deaf|loss)|(hear|deaf|loss).*sudden|\bpain|hurt|bleed|blood|dizz|discharge/,
    text: "Please get medical help for this today. Sudden hearing loss is an emergency, and quick treatment matters. Pain, bleeding, discharge or dizziness also need a doctor.",
  },
  {
    topic: "whistling",
    match: /whistl|squeal|feedback|screech/,
    text: "Whistling often means the hearing aid is not sitting snugly.",
    steps: [
      "Take it out and put it back in gently.",
      "Turn the volume down a little.",
      "If it still whistles, ask your hearing clinic to check the fit and look for earwax.",
    ],
  },
  {
    topic: "battery",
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
    topic: "bluetooth",
    match: /bluetooth|\bpairing|\bpair (it|my|them|with|to)\b|connect|stream/,
    text: "Pairing links your hearing aids to your phone. Not every hearing aid has Bluetooth, so check your user guide first.",
    steps: [
      "Turn on Bluetooth in your phone’s settings.",
      "Switch your hearing aids off and on again, and keep them close to the phone.",
      "Choose your hearing aids when their name appears on the phone.",
    ],
    note: "On some phones you do this in the Accessibility settings or the hearing aid’s own app. If they don’t appear, ask your hearing clinic for help.",
  },
  {
    topic: "fit",
    match: /\bfit(s|ting)?\b|comfort|\bsore|\bitch|\brub(s|bing)?\b|loose|(fall|fell|falls|falling|slip|slips|slipping) out/,
    text: "A hearing aid should feel snug, but it should not hurt.",
    steps: [
      "Take it out and check you have the correct side. Red is usually right and blue is usually left.",
      "Put it back in gently, without forcing it.",
      "If it is new, wear it for short periods and build up slowly.",
    ],
    note: "If it is painful, or your skin is sore, stop wearing it and contact your hearing clinic.",
  },
  {
    topic: "sound",
    match: /no sound|not work|stopped work|(isn't|doesn't|won't) (work|turn on|switch on)|broken|dead/,
    text: "Let’s check the simple things first.",
    steps: [
      "Make sure it is switched on and the battery door is closed.",
      "Charge it, or put in a new battery.",
      "Turn the volume up, one step at a time.",
      "Look for earwax blocking the sound opening, and wipe it away with a dry cloth.",
    ],
    note: "If there is still no sound, or it is still too quiet, contact your hearing clinic.",
  },
  {
    topic: "cleaning",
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
  text: "I’m sorry, I don’t know that one yet. I can help with sound and volume, whistling, batteries, Bluetooth, cleaning, and fit. For anything else, please ask your hearing clinic.",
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

const again = document.createElement("button");
again.type = "button";
again.className = "again";
again.textContent = "Choose another topic";
again.addEventListener("click", () => {
  const topics = document.getElementById("topics");
  topics.scrollIntoView({ block: "start" });
  topics.querySelector("button").focus({ preventScroll: true });
});

function showAnswer(question, answer) {
  document.body.classList.add("chatting");

  const mine = add(log, "div", "", "bubble mine");
  add(mine, "p", "You", "who");
  add(mine, "p", question);

  const reply = add(log, "div", "", "bubble");
  add(reply, "p", "Hannah", "who");
  add(reply, "p", answer.text);
  if (answer.steps) {
    const list = add(reply, "ol");
    answer.steps.forEach((step) => add(list, "li", step));
  }
  if (answer.note) add(reply, "p", answer.note);

  log.append(again); // always sits below the newest answer
  mine.scrollIntoView({ block: "start" });
}

document.querySelectorAll(".topic").forEach((button) => {
  const answer = ANSWERS.find((a) => a.topic === button.dataset.topic);
  button.addEventListener("click", () => showAnswer(button.textContent.trim(), answer));
});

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
  showAnswer(question, findAnswer(question));
});
