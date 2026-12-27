// Everything Hannah can say, and the rules that choose what she says.
// Fixed text, keyword matching and short decision trees. No AI, no network calls.

// ---------- The audiology service (change these details in this one place) ----------
const SERVICE = {
  name: "University Hospitals Sussex Audiology, Brighton",
  phone: "0300 303 9640",
  text: "07551 360721",
  email: "uhsussex.audiologybrighton@nhs.net",
  repairs: "Repair appointments at Sussex House, Brighton are offered within 2 working days.",
  dropIn: "Drop-in for new tubing and free batteries: every Tuesday, 10am to 12pm, Sussex House, Abbey Road, Brighton BN2 1ES. No appointment needed.",
  rnid: "RNID runs free drop-ins in West Sussex. For dates, call 0808 808 0123 or text 07360 268 988.",
};

const SOURCES = {
  trust: {
    label: "University Hospitals Sussex, Hearing aid users information (Dec 2024)",
    url: "https://www.uhsussex.nhs.uk/wp-content/uploads/2021/05/2036.5-Hearing-aid-users-information-2024.pdf",
  },
  nhsAids: { label: "NHS, Hearing aids and implants", url: "https://www.nhs.uk/tests-and-treatments/hearing-aids-and-implants/" },
  nhsLoss: { label: "NHS, Hearing loss", url: "https://www.nhs.uk/conditions/hearing-loss/" },
  rnidUsed: {
    label: "RNID, Getting used to hearing aids",
    url: "https://rnid.org.uk/information-and-support/hearing-loss/hearing-aids/getting-used-to-hearing-aids/",
  },
  rnidFix: { label: "RNID, Solving common hearing aid problems", url: "https://rnid.org.uk/information-and-support/hearing-aids/solving-common-problems/" },
  rnidLoop: { label: "RNID, Hearing loops", url: "https://rnid.org.uk/information-and-support/technology-and-products/assistive-listening/hearing-loops/" },
  uhnm: {
    label: "University Hospitals of North Midlands, Hearing aid battery safety",
    url: "https://www.uhnm.nhs.uk/hospitals-and-services/hearing-and-balance-services/hearing-aids-information-and-guidance/hearing-aids-maintenance/hearing-aid-battery-safety-information/",
  },
  leicester: {
    label: "Leicester’s Hospitals, Looking after your hearing aid",
    url: "https://yourhealth.leicestershospitals.nhs.uk/library/musculoskeletal-specialist-surgery-mss/hearing-services/381-looking-after-your-hearing-aid-and-slimline/file",
  },
};

// ---------- Answers ----------
// steps: text, or [text, picture name from pictures.js]
// contact: "repair", "followup", "lost" or "general" shows ways to reach audiology
// ask: buttons that lead to another answer (a decision tree)
const ANSWERS = {
  // Safety
  urgent: {
    text: "Please get medical help today. Ask your GP for an urgent appointment, or call NHS 111. Sudden hearing loss, ear pain, bleeding, discharge or dizziness can need quick treatment.",
    urgent: "111",
    sources: ["nhsLoss"],
  },
  swallowed: {
    text: "This is an emergency. Call 999 or go to A&E now if anyone has swallowed a battery, or may have. Do not wait for symptoms.",
    urgent: "999",
    sources: ["uhnm"],
  },
  checkHearing: {
    text: "I want to be sure I understand. Has your hearing itself changed in the last few days or weeks?",
    ask: [
      ["Yes, my hearing changed", "urgent"],
      ["No, it’s my hearing aid", "sound"],
      ["I’m not sure", "urgent"],
    ],
  },
  checkPain: {
    text: "I’m sorry to hear that. Does your ear still hurt when the hearing aid is out?",
    ask: [
      ["Yes, it still hurts", "urgent"],
      ["No, only when I wear it", "sore"],
      ["I’m not sure", "urgent"],
    ],
  },

  // Topics
  adjust: {
    text: "Please don’t give up yet. Many people find new hearing aids hard at first. It can take a few weeks or months, because your brain is relearning sounds it had stopped hearing.",
    steps: [
      "Start somewhere quiet, for an hour or two a day.",
      "Talk with one person first. Try groups and busy places later.",
      "Wear them a little longer each day. The more you wear them, the more they help.",
      "If sounds are too loud, turn the volume down if your aid has a control.",
    ],
    note: "Still too loud, or not helping? You don’t have to wait for your next appointment. Ask audiology for an earlier follow-up, so they can adjust your hearing aids.",
    contact: "followup",
    sources: ["trust", "nhsAids", "rnidUsed"],
  },
  sound: {
    text: "Let’s check the simple things first.",
    steps: [
      ["Close the battery drawer fully. This switches the aid on.", "drawerClosed"],
      ["Check the battery is the right way up, or put in a new one.", "batteryIn"],
      ["Look for wax or water in the mould or tube, and clean it.", "checkTube"],
      "Switch the aid off, then on again. This resets the volume.",
    ],
    note: "If your hearing itself has suddenly changed, call NHS 111 today.",
    sources: ["trust", "nhsLoss"],
  },
  whistling: {
    text: "Whistling often means the hearing aid is not sitting snugly in your ear.",
    steps: [
      ["Take it out, then put it back in gently.", "aidOnEar"],
      "Make sure a hat, scarf or hand is not covering it.",
      ["Check the tube for splits. A split tube needs replacing.", "checkTube"],
    ],
    note: "Earwax can also cause whistling. Your GP can check for it. If your mould is old or loose, ask audiology for a new one.",
    sources: ["trust", "rnidFix"],
  },
  battery: {
    text: "NHS hearing aid batteries are free. Here is how to change one.",
    steps: [
      ["Open the battery drawer and take out the old battery.", "drawerOpen"],
      ["Peel the sticker off the new battery.", "peel"],
      ["Put it in the right way up. Match the + sign to the drawer.", "batteryIn"],
      ["Close the drawer. If it won’t close, turn the battery over.", "drawerClosed"],
    ],
    note: SERVICE.dropIn + " Keep batteries away from children and pets.",
    sources: ["trust", "leicester"],
  },
  charging: {
    text: "Most NHS hearing aids use small batteries that you replace, not a charger. If yours came with a charger, please ask audiology for help with it.",
    ask: [["Show me how to change a battery", "battery"]],
    contact: "general",
    sources: ["trust"],
  },
  cleaning: {
    text: "Clean your hearing aid every night when you take it out.",
    steps: [
      ["Wipe the mould or soft tip with a damp cloth.", "wipe"],
      ["Check the tube is not blocked with wax or water.", "checkTube"],
      ["Open the battery drawer and leave the aid somewhere dry overnight.", "overnight"],
      ["If the soft tip comes off, don’t push it back on. Use a new tube and tip.", "domeOff"],
    ],
    note: "Never get the hearing aid itself wet. The tube needs changing about every 6 months. " + SERVICE.dropIn,
    sources: ["trust"],
  },
  fit: {
    text: "Which type of hearing aid do you have?",
    ask: [
      ["A solid mould in my ear", "fitMould"],
      ["A thin tube with a soft tip", "fitOpen"],
      ["It makes my ear sore", "checkPain"],
    ],
  },
  fitMould: {
    text: "Here is how to put in a hearing aid with a mould. The red mark is for your right ear, and blue is for your left.",
    steps: [
      ["Hold the mould by its curved edge. Point the tip into your ear.", "mould"],
      "Twist it slightly, and tuck the top part under the fold of your ear.",
      "Pull your earlobe down with your other hand, and push the mould in firmly.",
      ["Place the hearing aid behind your ear.", "aidOnEar"],
    ],
    note: "If it still feels loose or uncomfortable, ask audiology to check the fit.",
    sources: ["trust", "rnidFix"],
  },
  fitOpen: {
    text: "Here is how to put in a hearing aid with a thin tube. The red mark is for your right ear, and blue is for your left.",
    steps: [
      ["Place the hearing aid behind your ear. Let the tube hang in front.", "aidOnEar"],
      "Push the soft tip in until the tube lies flat against your head.",
      "Pull your earlobe down with your other hand if that helps.",
      "Tuck the thin strip into the bowl of your ear, if yours has one.",
    ],
    note: "If it still feels loose or uncomfortable, ask audiology to check the fit.",
    sources: ["trust", "rnidFix"],
  },
  sore: {
    text: "A sore ear often means the mould or tip is not in quite right. Take it out and rest your ear. Then ask audiology to check the fit.",
    ask: [["Show me how to put it in", "fit"]],
    contact: "followup",
    sources: ["trust"],
  },
  phonetv: {
    text: "Small changes can make the phone and TV much clearer.",
    steps: [
      ["Phone: hold it near the top of your ear, by the hearing aid.", "phone"],
      "Or use speakerphone.",
      "TV: a TV amplifier or loop sends the sound straight to your hearing aids.",
      "Ask audiology if the loop or “T” setting is switched on in your aids.",
    ],
    note: "For equipment in Brighton and Hove, call the council’s Access Point on 01273 295555.",
    sources: ["trust", "nhsAids", "rnidLoop"],
  },
  bluetooth: {
    text: "Not all NHS hearing aids can connect to a phone. Ask audiology if yours can, and what extra equipment you may need.",
    ask: [["Other ways to use the phone and TV", "phonetv"]],
    contact: "general",
    sources: ["trust"],
  },
  lostbroken: {
    text: "I’m sorry to hear that. What has happened?",
    ask: [
      ["I’ve lost it", "lost"],
      ["It’s broken or damaged", "broken"],
      ["It just isn’t working", "sound"],
    ],
  },
  lost: {
    text: "Don’t worry, audiology can replace it. Have a good look first, in pockets, bedding and bags. Then contact audiology.",
    note: "There is usually a charge of £72 for each lost hearing aid. Some people don’t have to pay, so please ask.",
    contact: "lost",
    sources: ["trust", "nhsAids"],
  },
  broken: {
    text: "Audiology can repair it, and NHS repairs are free. Please don’t try to glue or mend it yourself.",
    steps: [
      "Contact audiology to book a repair appointment.",
      "Or post it to Audiology with your battery card and a note saying what is wrong.",
    ],
    note: SERVICE.repairs,
    contact: "repair",
    sources: ["trust", "nhsAids"],
  },
  noise: {
    text: "A few things can cause odd noises.",
    steps: [
      "Rushing or buzzing: it may be on the loop or “T” setting. Switch the aid off and on again.",
      "Crackling: hair may be brushing the microphone. If it carries on, it needs a repair.",
    ],
    note: "If your hearing aids are new, some of these may be everyday sounds you had stopped hearing.",
    contact: "repair",
    sources: ["trust", "rnidFix"],
  },
  speak: {
    text: "Of course. Here is how to reach a person in audiology.",
    contact: "general",
    sources: ["trust"],
  },

  // What happens after "That didn't help"
  escalate: {
    text: "I’m sorry that didn’t help. A person can take it from here.",
    contact: "repair",
    sources: ["trust"],
  },
  hello: { text: "Hello! Choose a topic above, or type your question below." },
  thanks: { text: "You’re welcome. I’m here if you need anything else." },
  unknown: {
    text: "I’m sorry, I don’t know that one. Try choosing a topic, or using different words. You can also speak to a person.",
    contact: "general",
    sources: ["trust"],
  },
};

// ---------- Rules ----------
// "hearing aid" becomes "aid", so it is never mistaken for a person's hearing.
function tidy(question) {
  return question
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\bhearing[\s-]*aids?\b/g, "aid")
    .replace(/\baids\b/g, "aid")
    .replace(/\s+/g, " ");
}

// Safety check. Runs before anything else.
function redFlag(q) {
  if (/swallow|\bate\b|\beaten\b/.test(q) && /batter/.test(q)) return "swallowed";

  // Ignore symptoms the person says they do not have, such as "no pain".
  const s = q.replace(/\b(no|not|without|isn't|doesn't|don't have|never)( any| have| really)?( ear)? (pain|painful|hurt|hurts|hurting|bleeding|discharge|dizzy|dizziness)\b/g, "");
  const aboutAid = /\baid\b|mould|dome|\btip\b|batter|\bwear|\bthem\b|put (it|them) in/.test(s);

  if (/\b(bleed|bleeding|bleeds|blood|pus|dizzy|dizziness|vertigo)\b/.test(s)) return "urgent";
  if (/\bdischarge\b/.test(s) && !/batter/.test(s)) return "urgent";
  if (/\b(pain|pains|painful|hurt|hurts|hurting|earache|ear ache)\b/.test(s)) return aboutAid ? "checkPain" : "urgent";
  if (/\bsudden(ly)?\b/.test(s) && /\b(hear|hearing|deaf|deafness|ears?|loss)\b/.test(s)) return aboutAid ? "checkHearing" : "urgent";
  if (/\bhearing\b.*\bworse\b.*\b(days?|weeks?)\b/.test(s)) return aboutAid ? "checkHearing" : "urgent";
  if (/\b(lost|losing|lose)\b.{0,12}\bhearing\b/.test(s)) return "checkHearing"; // not "lost my hearing aid"
  if (/\b(can't|cannot|can not) hear\b.*\b(today|yesterday|this morning|overnight)\b/.test(s)) return "checkHearing";
  return null;
}

// The first match wins, so the order matters.
const RULES = [
  ["lost", /\b(lost|misplaced|mislaid|missing|stolen|can't find|cannot find)\b/],
  ["broken", /\b(broken?|cracked|snapped|smashed|damaged|chewed|repairs?|trod|stood on|got wet|washing machine)\b/],
  [
    "adjust",
    /\b(giv(e|ing)|gave|given) (it |them )?up\b|\bstop(ped|ping)? (wearing|using)\b|\b(don't|not|never|hardly|rarely|can't) (want to |like to |like |bear to |stand )?(wear|wearing|worn|use|using)\b|\b(not|don't|doesn't|isn't|aren't|didn't) (really |actually )?help|\bno (help|point|use|better|different)\b|\bget(ting)? used\b|\badjust|\btoo (loud|noisy)\b|\beverything\b.*\bloud|\bown voice\b|\bsounds? (strange|odd|weird|tinny|robotic|funny|harsh)\b|\bpointless\b|\bwaste of time\b|\bhate\b|\bbackground noise\b|\bfirst (few )?(days?|weeks?)\b/,
  ],
  [
    "speak",
    /\b(speak|talk) (to|with) (someone|somebody|audiolog|a |an |the |staff|you\b)|\bcontact\b|\b(phone|telephone) number\b|\b(call|ring|phone|email|text) (audiolog|the |you\b|someone|somebody)|\bappointment\b|\breal person\b|\bhuman\b|\bfollow[\s-]?up\b|\bemail\b/,
  ],
  ["bluetooth", /bluetooth|\bpair(ing)?\b(?! of)|\bconnect|\bstream|\bapp\b/],
  ["whistling", /whistl|squeal|feedback|screech|squeak/],
  ["noise", /buzz|crackl|rushing|humming|hissing/],
  ["charging", /\bcharg(e|er|ing)\b|recharg/],
  ["battery", /batter/],
  ["cleaning", /\bclean|\bwax|earwax|\bwash|\bdirty\b|\btub(e|ing)\b|\bdome\b/],
  ["sore", /\bsore\b|\bitch|\brub(s|bing)?\b/],
  ["fit", /\bfit(s|ting)?\b|comfort|\bloose\b|(fall|falls|fell|falling|slips?|slipping|comes|coming) out|\b(put|putting|get|insert)\b.*\bin\b/],
  ["phonetv", /\bphones?\b|telephone|\bmobile\b|\btv\b|telly|television|\bradio\b|\bloop\b|telecoil/],
  ["sound", /\bsounds?\b|volume|\bloud|\bquiet|\blow\b|not work|stopped|(isn't|doesn't|won't|aren't) (work|turn|switch)|\bdead\b|(can't|cannot|hard to) hear|turn (it |them )?(up|down)|\bmuffled\b/],
  ["hello", /^(hi|hello|hey|good (morning|afternoon|evening))\b/],
  ["thanks", /\bthank(s| you)\b/],
];

function findAnswer(question) {
  const q = tidy(question);
  const flag = redFlag(q);
  if (flag) return flag;
  const rule = RULES.find(([, pattern]) => pattern.test(q));
  return rule ? rule[0] : "unknown";
}
