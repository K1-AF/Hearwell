// Checks that questions reach the right answer. Run with: node tests/matching.js
const fs = require("fs");
const path = require("path");
const source = ["answers.js", "spelling.js"].map((file) => fs.readFileSync(path.join(__dirname, "..", file), "utf8")).join("\n");
const { understand, ANSWERS, SOURCES, RULES, NEAREST, ALSO } = new Function(source + "; return { understand, ANSWERS, SOURCES, RULES, NEAREST, ALSO };")();

const CASES = [
  // Faults found by typing into the live site
  ["The kettle and taps sound horrible", "sharp"],
  ["Can't hear people in restaurants", "noisy"],
  ["Help", "menu"],
  ["hearing aid", "menu"],
  ["menu", "menu"],
  ["start", "menu"],
  ["Should I take ear drops for wax?", "earwax"],
  ["I feel low and lonely since my hearing went", "outMood"],
  ["weird noise", "noise"],
  ["My battery is flat and it's whistling", "whistling"],
  ["Earlier appointment", "followup"],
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
  ["there is too much background noise", "noisy"],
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
  ["there is a buzzing noise", "buzzing"],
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
  ["it keeps falling out", "slipping"],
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
  // Found by user testing
  ["it keeps squeeling", "whistling"],
  ["can i wear them in the shower", "water"],
  ["battery runs out really fast", "drain"],
  ["how do i help my mum put hers in", "carers"],
  ["im so tired wearing them", "tired"],
  // Spelling
  ["wisling", "whistling"],
  ["my batery is flat", "battery"],
  ["how do I conect it to blutooth", "bluetooth"],
  ["I need an apointment", "speak"],
  ["its too noisey", "sharp"],
  ["it wont turn on", "sound"],
  ["I cant hear the telly", "phonetv"],
  ["I dont wear them", "giveup"],
  // Misspelt symptoms are checked first
  ["my ear is bleding", "did you mean bleeding"],
  ["diziness", "did you mean dizziness"],
  ["suden hearing loss", "did you mean sudden"],
  ["he swalowed a battery", "did you mean swallowed"],
  ["there is no bleding but it is wisling", "whistling"],
  // Real words that look like symptoms or topics must not be changed
  ["I like reading in the evening", "unknown"],
  ["what is the plan again", "plan"],
  ["where can I put my hat", "unknown"],
  ["there is a cloud in the sky", "unknown"],
  ["feeding the cat", "unknown"],
  // Batteries
  ["how long should a battery last", "drain"],
  ["I keep changing the battery", "drain"],
  ["I have run out of batteries", "battery"],
  // Daily life
  ["can I sleep in them", "sleeping"],
  ["do they work with glasses", "glasses"],
  ["can I swim with them", "water"],
  ["can I wear a mask", "glasses"],
  ["can I wear them at the gym", "exercise"],
  ["my hearing aid got wet in the shower", "wet"],
  ["it went through the washing machine", "wet"],
  ["is there water in the tube", "cleaning"],
  // Family and carers
  ["my husband won't wear his", "carerWear"],
  ["my mum hates her hearing aids", "carerWear"],
  ["how do I talk to my dad so he can hear", "talk"],
  ["I am a carer", "carers"],
  ["how do i put my dads hearing aid in", "carers"],
  ["my partner put a battery in and it whistles", "whistling"],
  ["my husband says his voice sounds odd", "ownvoice"],
  ["how do I speak to my audiologist", "speak"],
  ["do I take them out at night", "sleeping"],
  ["can they get rained on", "water"],
  ["my ear hurst", "did you mean hurts"],
  ["my mum swallowed a battery", "swallowed"],
  ["how can I help my wife", "carers"],
  ["my mum's hearing aid is whistling", "whistling"],
  ["my dad lost his hearing aid", "lost"],
  ["my mum has ear pain", "urgent"],
  ["my wife says the TV is too loud", "phonetv"],
];

// More wordings, in a file that also opens in Excel. Add a line to test a new question.
const phrases = fs.readFileSync(path.join(__dirname, "phrases.csv"), "utf8").replace(/^\uFEFF/, "").trim().split(/\r?\n/).slice(1);
for (const line of phrases) {
  const comma = line.lastIndexOf(",");
  CASES.push([line.slice(0, comma).replace(/^"|"$/g, "").replace(/""/g, '"'), line.slice(comma + 1).trim()]);
}

let failed = 0;
for (const [question, expected] of CASES) {
  const { id, meant } = understand(question);
  const got = meant ? "did you mean " + meant : id;
  if (got !== expected) {
    failed++;
    console.log(`FAIL  "${question}" gave ${got}, expected ${expected}`);
  }
}

// Two problems in one question: the first is answered and the second is offered.
const TWO = [
  ["My battery is flat and it's whistling", "whistling", "battery"],
  ["everything sounds too loud and I want to give up wearing them", "giveup", "sharp"],
  ["my dome came off and it's whistling", "dome", "whistling"],
  ["The kettle and taps sound horrible", "sharp", null],
  ["my battery is flat and my ear is bleeding", "urgent", null],
];
for (const [question, first, second] of TWO) {
  const { id, also } = understand(question);
  if (id !== first || (also ? also[1] : null) !== second) { failed++; console.log(`FAIL  "${question}" gave ${id} and ${also}`); }
}

// Questions no rule matches: Hannah offers the closest topics, or none if nothing is close.
const NEAR = [["sound", "sound sharp"], ["the little wire has gone hard", "cleaning"], ["wistel", "whistling"], ["a pair of socks", ""]];
for (const [question, expected] of NEAR) {
  const { id, near = [] } = understand(question);
  const got = near.map(([, topic]) => topic).join(" ");
  if (id !== "unknown" || got !== expected) { failed++; console.log(`FAIL  "${question}" gave ${id}, closest: ${got}`); }
}
for (const id of [...Object.keys(NEAREST), ...Object.keys(ALSO)]) if (!ANSWERS[id]) { failed++; console.log(`FAIL  no answer: ${id}`); }

// Every link between answers, rules and sources must exist.
for (const [id] of RULES) if (!ANSWERS[id]) { failed++; console.log(`FAIL  rule has no answer: ${id}`); }
for (const [id, answer] of Object.entries(ANSWERS)) {
  for (const [, next] of answer.ask || []) if (!ANSWERS[next]) { failed++; console.log(`FAIL  ${id} leads to missing ${next}`); }
  if (answer.person && !ANSWERS[answer.person].contact) { failed++; console.log(`FAIL  ${id}: person must lead to a contact card`); }
  // Short replies: one block of advice, and no more than 3 extra buttons unless it is a menu.
  const said = [answer.text, answer.note, ...[...(answer.steps || []), ...(answer.list || [])].map((s) => (Array.isArray(s) ? s[0] : s))];
  const words = said.filter(Boolean).join(" ").split(/\s+/).length;
  if (words > (/^(area|batteries)/.test(id) ? 95 : 75)) { failed++; console.log(`FAIL  ${id} is ${words} words long`); }
  if (answer.sources && (answer.ask || []).length + (answer.dropin ? 1 : 0) > 3) { failed++; console.log(`FAIL  ${id} has too many buttons`); }
  for (const key of answer.sources || []) if (!SOURCES[key]) { failed++; console.log(`FAIL  ${id} cites missing ${key}`); }
}

console.log(`${CASES.length} questions checked, ${failed} failed`);
process.exit(failed ? 1 : 0);
