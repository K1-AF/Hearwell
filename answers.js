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

const SPARES = "Tip from a hearing aid user: keep a spare set of domes and tubes, and wax guards if your aid uses them. If a part goes missing, you won’t be without hearing for days. Ask your audiology service how to get spares.";

// Interviews have no link.
const SOURCES = {
  audiologist: { label: "Interview with an audiologist for this project" },
  wearer: { label: "Interview with a hearing aid user for this project" },
  norfolk: { label: "Norfolk and Norwich University Hospitals, Audiology FAQs", url: "https://www.nnuh.nhs.uk/departments/audiology/faqs/" },
  berkshire: {
    label: "Berkshire Healthcare, Hearing aid open fit leaflet",
    url: "https://www.berkshirehealthcare.nhs.uk/media/0vlfkhtd/hearing-aid-open-fit-leaflet.pdf",
  },
  masks: {
    label: "Royal Berkshire, Wearing a face mask with hearing aids",
    url: "https://www.royalberkshire.nhs.uk/media/qwqnhxwd/wearing-a-face-mask_covering-with-hearing-aids_pa-26_sep26.pdf",
  },
  lincolnshire: {
    label: "United Lincolnshire Hospitals, Audiology frequently asked questions",
    url: "https://www.ulh.nhs.uk/services/audiology/childrens-audiology-services/frequently-asked-questions/",
  },
  imperial: {
    label: "Imperial College Healthcare, Hearing aid batteries",
    url: "https://www.imperial.nhs.uk/-/media/website/patient-information-leaflets/audiology/hearing-aid-batteries.pdf",
  },
  dementia: {
    label: "Norfolk and Norwich University Hospitals, Hearing loss and dementia",
    url: "https://www.nnuh.nhs.uk/departments/audiology/hearing-loss-and-dementia/",
  },
  royalfree: {
    label: "Royal Free London, Hearing aid fittings with a thin tube",
    url: "https://www.royalfree.nhs.uk/patients-and-visitors/patient-information-leaflets/hearing-aid-fittings-with-a-thin-tube",
  },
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
// escalate: where "That didn't help" leads, if not to a repair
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
  // Getting used to it: a menu, then answers in the words people use
  adjust: {
    text: "The first few days can feel like a shock. That’s normal. What’s bothering you most?",
    ask: [
      ["Everything sounds sharp or loud", "sharp"],
      ["I feel tired", "tired"],
      ["My own voice sounds odd", "ownvoice"],
      ["I want to give up", "giveup"],
      ["Daily life: showers, sleep, glasses", "daily"],
    ],
  },
  sharp: {
    text: "Everyday sounds like paper, cutlery and dishes can seem very sharp at first. Your brain hasn’t heard them clearly for a while. This usually settles as you get used to it.",
    ask: [["See the build-up plan", "plan"]],
    escalate: "escalateFollowup",
    sources: ["audiologist", "trust", "rnidUsed"],
  },
  tired: {
    text: "Feeling tired sooner is common. Your brain is processing much more sound than before. Take short breaks, and it should ease with time.",
    ask: [["See the build-up plan", "plan"]],
    escalate: "escalateFollowup",
    sources: ["audiologist"],
  },
  ownvoice: {
    text: "Many people say their voice sounds echoey, boomy or “like talking in a barrel”. The aid partly blocks the ear, so the sound of your voice stays in. It’s normal, and your audiologist can adjust the settings or earmould.",
    note: "Tip: read aloud for 5 to 10 minutes a day, or record short voice messages and play them back. If it still bothers you, tell your audiologist at your follow-up, or sooner if it stops you wearing them.",
    ask: [["Contact audiology", "followup"]],
    escalate: "escalateFollowup",
    sources: ["audiologist", "trust"],
  },
  giveup: {
    text: "Lots of people feel this in the first weeks, and it usually gets easier. Try the build-up plan. If it’s still hard, your audiologist can change the settings, so you don’t have to wait for your follow-up.",
    ask: [["Build-up plan", "plan"], ["Contact audiology", "followup"]],
    escalate: "escalateFollowup",
    sources: ["audiologist", "nhsAids"],
  },
  // The source gave no hours or days for each stage, so none are shown.
  plan: {
    text: "Start at home and build up.",
    steps: [
      "First: at home. Try one-to-one conversations somewhere quiet, TV and reading.",
      "Then: short trips out and small groups.",
      "Later: busy places, like restaurants and family meals.",
    ],
    note: "Don’t test them first at a big family dinner or a noisy café.",
    ask: [["Notes for your audiologist", "notes"]],
    escalate: "escalateFollowup",
    sources: ["audiologist", "rnidUsed"],
  },
  notes: {
    text: "Keep notes on what worked and what didn’t, and in which situations. Your audiologist can then adjust settings based on your real life.",
    steps: ["Where was it hard?", "What sounded wrong?", "How many hours did you wear them?"],
    note: "A notebook by your bed or chair works well. Take it to your follow-up.",
    ask: [["Contact audiology", "followup"]],
    escalate: "escalateFollowup",
    sources: ["audiologist"],
  },
  followup: {
    text: "You don’t have to wait for your planned appointment. Ask audiology for an earlier follow-up to adjust your hearing aids.",
    contact: "followup",
    ask: [["Preparing for your follow-up", "notes"]],
    sources: ["trust", "nhsAids"],
  },

  // Daily life
  daily: {
    text: "What would you like to know about?",
    ask: [
      ["Showers, baths and swimming", "water"],
      ["My hearing aid got wet", "wet"],
      ["Sleeping", "sleeping"],
      ["Glasses or a face mask", "glasses"],
      ["Exercise", "exercise"],
    ],
  },
  water: {
    text: "No, take your hearing aids out before a shower, bath or swim. Take them out before you wash your hair or use hairspray too. Water can damage them.",
    note: "Leave them somewhere dry, away from the bathroom. Put them back in when your ears and hair are dry.",
    ask: [["My hearing aid got wet", "wet"]],
    sources: ["trust", "berkshire"],
  },
  wet: {
    text: "Take it out and dry it as soon as you can.",
    steps: [
      ["Open the battery drawer and take out the battery.", "drawerOpen"],
      ["Dry the hearing aid with a soft, dry cloth.", "wipe"],
      ["Leave the drawer open overnight, somewhere warm and dry.", "overnight"],
      ["Put in a new battery and try it.", "batteryIn"],
    ],
    note: "Don’t use a hairdryer, radiator or microwave to dry it. If it still doesn’t work, ask audiology to look at it.",
    contact: "repair",
    sources: ["lincolnshire", "berkshire"],
  },
  sleeping: {
    text: "Take your hearing aids out when you go to bed. Open the battery drawer and leave them somewhere dry. This lets them air and saves the battery.",
    note: "Without them you may not hear a smoke alarm. Your local fire service can tell you about alarms for people with hearing loss.",
    ask: [["How to clean them at night", "cleaning"]],
    sources: ["trust", "berkshire"],
  },
  glasses: {
    text: "You can wear hearing aids with both.",
    steps: [
      "Glasses: put your hearing aids in first. Then slide your glasses on, with the arms closest to your head.",
      "If it feels crowded behind your ear, an optician can often adjust the arms.",
      "Masks: ones that tie behind your head are best. Ear loops can pull a hearing aid off.",
      "Take a mask off slowly, sitting or standing still. Then check your hearing aids are still in place.",
    ],
    sources: ["berkshire", "masks"],
  },
  // No published source was found for exercise, so Hannah passes this one on.
  exercise: {
    text: "I don’t have checked advice about exercise. Please ask audiology what is best for your hearing aids. For swimming, always take them out.",
    ask: [["Showers, baths and swimming", "water"]],
    contact: "general",
    sources: ["berkshire"],
  },

  // Family and carers
  carers: {
    text: "It’s kind of you to help. What do they need?",
    ask: [
      ["Help putting them in", "fit"],
      ["They don’t want to wear them", "carerWear"],
      ["How to talk so they can hear", "talk"],
      ["Changing the battery", "battery"],
      ["Cleaning them", "cleaning"],
    ],
  },
  carerWear: {
    text: "Many people find the first weeks hard, and you can help.",
    steps: [
      "Ask what bothers them most. Is it loud sounds, their own voice, or feeling tired?",
      "Start at home, somewhere quiet, and build up together.",
      "Check the hearing aids are clean and the batteries work.",
      "Write down what is hard, to show the audiologist.",
    ],
    note: "Someone with dementia may need more encouragement, and help to put them in and take them out.",
    contact: "followup",
    ask: [["See the build-up plan", "plan"]],
    escalate: "escalateFollowup",
    sources: ["audiologist", "dementia"],
  },
  talk: {
    text: "Small changes make it much easier for someone with hearing loss to follow you.",
    steps: [
      "Get their attention before you speak.",
      "Face them, in good light, away from noise.",
      "Speak clearly, but not too slowly. Don’t shout.",
      "If they miss something, say it in a different way.",
    ],
    note: "Hearing aids help, but they don’t make every word clear. Ask if they need to see your lips.",
    escalate: "escalateFollowup",
    sources: ["trust"],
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
    ask: [["My battery runs out quickly", "drain"]],
    sources: ["trust", "leicester"],
  },
  drain: {
    text: "NHS leaflets say a battery can last from about 5 days to 2 weeks. It depends on your hearing aid and how long you wear it each day.",
    steps: [
      ["Open the battery drawer every time you take the aid out. This switches it off.", "drawerOpen"],
      ["Leave the drawer open all night.", "overnight"],
      ["Try a battery from a different pack.", "batteryIn"],
    ],
    note: "If new batteries still run out within a few days, ask audiology to check your hearing aid.",
    contact: "repair",
    ask: [["Show me how to change a battery", "battery"]],
    sources: ["trust", "imperial", "royalfree"],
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
    ],
    note: "Never get the hearing aid itself wet. The tube needs changing about every 6 months. " + SERVICE.dropIn,
    ask: [["A dome came off", "dome"], ["Keep a spare parts kit", "spares"]],
    sources: ["trust"],
  },

  // A dome is the soft tip on a thin tube
  dome: {
    text: "The dome is the soft tip that goes in your ear. Did it stay in your ear?",
    ask: [
      ["Yes, it’s in my ear", "domeStuck"],
      ["No, I have it or it’s lost", "domeNew"],
      ["I’m not sure", "domeStuck"],
    ],
  },
  domeStuck: {
    text: "Don’t try to remove it yourself. Contact your GP or NHS 111, even if you are not sure it is there. Don’t put that hearing aid back in until your ear has been checked.",
    urgent: "111",
    note: "You can also call audiology on " + SERVICE.phone + ".",
    sources: ["norfolk", "royalfree"],
  },
  domeNew: {
    text: "Fit a new tube with a new dome already on it.",
    steps: [
      ["Don’t push the old dome back on. It could come off in your ear.", "domeOff"],
      ["Find the right spare. Red is for your right ear, and blue is for your left.", "newTube"],
      ["Take off the old tube. Some pull off and some unscrew, so check your leaflet.", "attachTube"],
      ["Fit the new tube the same way. Check it is firm before you wear it.", "tubeOn"],
    ],
    note: "No spare, or not sure? Audiology can do it for you. " + SERVICE.dropIn,
    ask: [["Book replacements", "parts"], ["Keep a spare parts kit", "spares"]],
    sources: ["trust", "royalfree", "leicester"],
  },
  parts: {
    text: "Ask audiology for new tubes and domes. Say which ear they are for, and ask for a spare set too.",
    contact: "parts",
    sources: ["trust"],
  },
  spares: {
    text: SPARES,
    ask: [["Ask for spares", "parts"]],
    sources: ["wearer"],
  },
  fit: {
    text: "Which type of hearing aid is it?",
    ask: [
      ["A solid mould", "fitMould"],
      ["A thin tube with a soft tip", "fitOpen"],
      ["It makes the ear sore", "checkPain"],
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
      ["A dome came off", "dome"],
      ["It just isn’t working", "sound"],
    ],
  },
  lost: {
    text: "Don’t worry, audiology can replace it. Have a good look first, in pockets, bedding and bags. Then contact audiology.",
    note: "There is usually a charge of £72 for each lost hearing aid. Some people don’t have to pay, so please ask.",
    contact: "lost",
    ask: [["Keep a spare parts kit", "spares"]],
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
    ask: [["Keep a spare parts kit", "spares"]],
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
    ask: [["Preparing for your follow-up", "notes"]],
    sources: ["trust"],
  },

  // What happens after "That didn't help"
  escalate: {
    text: "I’m sorry that didn’t help. A person can take it from here.",
    contact: "repair",
    sources: ["trust"],
  },
  escalateFollowup: {
    text: "I’m sorry that didn’t help. Please don’t struggle on alone. Ask audiology for an earlier follow-up, so they can change the settings.",
    contact: "followup",
    ask: [["Notes for your audiologist", "notes"]],
    sources: ["trust", "nhsAids"],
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

  // Something stuck in the ear comes before pain, because the advice is specific.
  if (/\b(stuck|stayed|left|still|lost)\b.*\bin (my|the|his|her|their) ear/.test(q) && /dome|\btip\b|\bbit\b|piece|part|rubber|stuck/.test(q)) return "domeStuck";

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

// Someone asking for another person, such as "my mum" with "her" or "help".
const FAMILY = "\\b(mums?|mam|mom|mother|dad|father|parents?|husband|wife|partner|nan|nana|gran|granny|grandma|grandad|grandpa|grandmother|grandfather|aunt|uncle|friend|neighbour|sister|brother|relative|resident)s?\\b";
const forFamily = (words) => new RegExp("^(?=.*" + FAMILY + ")(?=.*(" + words + "))");

// The first match wins, so the order matters.
const RULES = [
  ["carerWear", forFamily("\\b(won't|refus|hates?|(doesn't|don't|not|never|stopped|stop) (want to |like to |like )?(wear|use|using)|gave up|given up|giving up)")],
  ["talk", forFamily("\\b(talk|speak|communicat)\\w* (to|with) (my|a|an|the|him|her|them)\\b")],
  ["talk", /\b(communicat\w*|(talk|speak)(ing)? (to|with) (someone|people|a person) (with|who))\b/],
  ["carers", forFamily("\\b(put|putting|insert|inserting|get|getting)\\b(?!.*batter).*\\bin\\b")],
  ["wet", /\b(got|gets|getting|is|are|was) (all |very |really |soaking )?wet\b|\bsoaked\b|washing machine|\b(in|into) the (toilet|sink)\b/],
  ["water", /\bshower|\bbath|\bswim|\bpool\b|\brain(s|ed|ing)?\b|waterproof|hairspray|\bwash(ing)? (my )?hair\b/],
  ["sleeping", /\bsleep|\b(in|to) bed\b|\bout at night\b/],
  ["glasses", /\bglasses\b|spectacles|\bmasks?\b/],
  ["exercise", /\bexercis|\bgym\b|\bsports?\b|\bjogging\b|\bsweat/],
  ["daily", /\bdaily life\b/],
  ["drain", /batter.*\b(runs|running|run) (out|down|flat)\b.*\b(fast|quick|quickly|soon|early|always)\b|batter.*\b(runs out|running out|drain\w*|dies|dying|goes flat|going flat|(doesn't|don't|not|won't) last(ing)?)\b|\bhow long\b.*batter|\b(keep|keeps|always) (changing|running out|needing)\b.*batter|batter.*\bkeeps? (going|running)\b/],
  ["dome", /\b(domes?|soft tip)\b.*\b(off|lost|missing|gone|fell|broke|broken)\b|\b(lost|missing|broke|broken)\b.*\b(domes?|soft tip)\b/],
  ["spares", /\bspares?\b|wax guards?/],
  ["lost", /\b(lost|misplaced|mislaid|missing|stolen|can't find|cannot find)\b/],
  ["broken", /\b(broken?|cracked|snapped|smashed|damaged|chewed|repairs?|trod|stood on|dropped)\b/],
  // Not wearing them comes first, so "too loud and I want to give up" is not treated as a volume problem.
  [
    "giveup",
    /\b(giv(e|ing)|gave|given) (it |them )?up\b|\bstop(ped|ping)? (wearing|using)\b|\b(don't|not|never|hardly|rarely|can't) (want to |like to |like |bear to |stand )?(wear|wearing|worn|use|using)\b|\b(not|don't|doesn't|isn't|aren't|didn't) (really |actually )?help|\bno (help|point|use|better|different)\b|\bpointless\b|\bwaste of time\b|\bhate\b/,
  ],
  ["ownvoice", /\b(my|own|his|her) (own )?voice\b|\becho|\bbarrel\b|megaphone|\bboom(y|ing)?\b/],
  ["tired", /\btired\b|\btiring\b|exhaust|worn out/],
  ["plan", /build[\s-]?up|\bplan\b/],
  ["notes", /\bnotes?\b|\bdiary\b|\bprepar(e|ing)\b/],
  [
    "sharp",
    /\b(too|so|very|really) (loud|noisy)\b|\beverything\b.*\bloud|\bsharp\b|\bcrisp\b|\btinny\b|\bharsh\b|cutlery|\bdishes\b|\bpaper\b|\bbackground noise\b|\bsounds? (strange|odd|weird|robotic|funny)\b/,
  ],
  ["adjust", /\bget(ting)? used\b|\badjust|\bfirst (few )?(days?|weeks?)\b|\bnew to\b/],
  [
    "speak",
    /\b(speak|talk) (to|with) (someone|somebody|(my )?audiolog|a |an |the |staff|you\b)|\bcontact\b|\b(phone|telephone) number\b|\b(call|ring|phone|email|text) (audiolog|the |you\b|someone|somebody)|\bappointment\b|\breal person\b|\bhuman\b|\bfollow[\s-]?up\b|\bemail\b/,
  ],
  ["bluetooth", /bluetooth|\bpair(ing)?\b(?! of)|\bconnect|\bstream|\bapp\b/],
  ["whistling", /whistl|squeal|feedback|screech|squeak/],
  ["noise", /buzz|crackl|rushing|humming|hissing/],
  ["charging", /\bcharg(e|er|ing)\b|recharg/],
  ["battery", /batter/],
  ["cleaning", /\bclean|\bwax|earwax|\bwash|\bdirty\b|\btub(es?|ing)\b|\bdomes?\b/],
  ["sore", /\bsore\b|\bitch|\brub(s|bing)?\b/],
  ["fit", /\bfit(s|ting)?\b|comfort|\bloose\b|(fall|falls|fell|falling|slips?|slipping|comes|coming) out|\b(put|putting|get|insert)\b.*\bin\b/],
  ["phonetv", /\bphones?\b|telephone|\bmobile\b|\btv\b|telly|television|\bradio\b|\bloop\b|telecoil/],
  ["carers", /\bcarers?\b|\bcare home\b|\bcaring for\b|\bsomeone else\b/],
  ["sound", /\bsounds?\b|volume|\bloud|\bquiet|\blow\b|not work|stopped|(isn't|doesn't|won't|aren't) (work|turn|switch)|\bdead\b|(can't|cannot|hard to) hear|turn (it |them )?(up|down)|\bmuffled\b/],
  ["hello", /^(hi|hello|hey|good (morning|afternoon|evening))\b/],
  ["carers", forFamily("\\b(help|his|hers?|him|their|theirs)\\b")],
  ["thanks", /\bthank(s| you)\b/],
];

function findAnswer(question) {
  const q = tidy(question);
  const flag = redFlag(q);
  if (flag) return flag;
  const rule = RULES.find(([, pattern]) => pattern.test(q));
  return rule ? rule[0] : "unknown";
}
