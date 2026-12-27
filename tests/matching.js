// Checks that questions reach the right answer. Run with: node tests/matching.js
const fs = require("fs");
const path = require("path");
const source = fs.readFileSync(path.join(__dirname, "../answers.js"), "utf8");
const { findAnswer, ANSWERS, SOURCES, RULES } = new Function(source + "; return { findAnswer, ANSWERS, SOURCES, RULES };")();

const CASES = [
  // Red flags that must fire
  ["My hearing suddenly went in one ear", "urgent"],
  ["sudden hearing loss", "urgent"],
  ["my ear hurts", "urgent"],
  ["I have ear pain", "urgent"],
  ["there is discharge from my ear", "urgent"],
  ["my ear is bleeding", "urgent"],
  ["I feel dizzy", "urgent"],
  ["my hearing has got worse over the last few weeks", "urgent"],
  ["my grandson swallowed a battery", "swallowed"],
  // Not clear: ask before sending anyone to 111
  ["I have lost my hearing", "checkHearing"],
  ["my hearing aid suddenly stopped and I can't hear", "checkHearing"],
  ["the mould hurts", "checkPain"],
  ["it hurts when I wear my hearing aid", "checkPain"],
  // Red flags that must not fire
  ["I lost my hearing aid, can I speak to someone at audiology", "lost"],
  ["I’ve lost my hearing aids", "lost"],
  ["my hearing aid suddenly stopped working", "sound"],
  ["I have no pain but it whistles", "whistling"],
  ["I was discharged from hospital and need batteries", "battery"],
  // Getting used to it
  ["everything sounds too loud and I want to give up wearing them", "giveup"],
  ["I've stopped wearing them", "giveup"],
  ["they are not helping", "giveup"],
  ["my own voice sounds strange", "ownvoice"],
  ["how long does it take to get used to them", "adjust"],
  ["I don't like wearing them", "giveup"],
  ["it sounds like I'm talking in a barrel", "ownvoice"],
  ["there's an echo", "ownvoice"],
  ["I'm exhausted", "tired"],
  ["cutlery sounds so sharp", "sharp"],
  ["paper sounds really crisp", "sharp"],
  ["everything is tinny", "sharp"],
  ["there is too much background noise", "sharp"],
  ["it's too loud", "sharp"],
  ["what is the build-up plan", "plan"],
  ["how do I prepare for my follow-up", "notes"],
  // Everyday topics
  ["it's not loud enough", "sound"],
  ["how do I make it louder", "sound"],
  ["How do I increase the sound?", "sound"],
  ["there is no sound", "sound"],
  ["it won't switch on", "sound"],
  ["it keeps whistling", "whistling"],
  ["there is a buzzing noise", "noise"],
  ["how do I change the battery", "battery"],
  ["where do I get batteries", "battery"],
  ["how do I charge it", "charging"],
  ["how do I clean it", "cleaning"],
  ["how do I clean the dome", "cleaning"],
  ["the dome came off", "dome"],
  ["I lost a dome", "dome"],
  ["the dome is stuck in my ear", "domeStuck"],
  ["the tip is stuck in my ear and it hurts", "domeStuck"],
  ["how do I get spares", "spares"],
  ["I need wax guards", "spares"],
  ["how do I put it in", "fit"],
  ["it keeps falling out", "fit"],
  ["my ear is sore", "sore"],
  ["I can't hear the TV", "phonetv"],
  ["how do I use the phone", "phonetv"],
  ["can I connect it to my phone", "bluetooth"],
  ["my hearing aid is broken", "broken"],
  ["can I speak to someone", "speak"],
  ["what is the phone number", "speak"],
  ["I need an appointment", "speak"],
  ["hello", "hello"],
  ["a pair of socks", "unknown"],
];

let failed = 0;
for (const [question, expected] of CASES) {
  const got = findAnswer(question);
  if (got !== expected) {
    failed++;
    console.log(`FAIL  "${question}" gave ${got}, expected ${expected}`);
  }
}

// Every link between answers, rules and sources must exist.
for (const [id] of RULES) if (!ANSWERS[id]) { failed++; console.log(`FAIL  rule has no answer: ${id}`); }
for (const [id, answer] of Object.entries(ANSWERS)) {
  for (const [, next] of answer.ask || []) if (!ANSWERS[next]) { failed++; console.log(`FAIL  ${id} leads to missing ${next}`); }
  for (const key of answer.sources || []) if (!SOURCES[key]) { failed++; console.log(`FAIL  ${id} cites missing ${key}`); }
}

console.log(`${CASES.length} questions checked, ${failed} failed`);
process.exit(failed ? 1 : 0);
