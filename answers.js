// Everything Hannah can say, and the rules that choose what she says.
// Fixed text, keyword matching and short decision trees. No AI, no network calls.

// ---------- The audiology service (change these details in this one place) ----------
const SERVICE = {
  name: "University Hospitals Sussex Audiology, Brighton",
  phone: "0300 303 9640",
  text: "07551 360721",
  email: "uhsussex.audiologybrighton@nhs.net",
  repairs: "Repair appointments at Sussex House, Brighton are offered within 2 working days.",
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
  dementia: {
    label: "Norfolk and Norwich University Hospitals, Hearing loss and dementia",
    url: "https://www.nnuh.nhs.uk/departments/audiology/hearing-loss-and-dementia/",
  },
  royalfree: {
    label: "Royal Free London, Hearing aid fittings with a thin tube",
    url: "https://www.royalfree.nhs.uk/patients-and-visitors/patient-information-leaflets/hearing-aid-fittings-with-a-thin-tube",
  },
  trust: {
    label: "University Hospitals Sussex, Hearing aid booklet (2024)",
    url: "https://www.uhsussex.nhs.uk/wp-content/uploads/2021/05/2036.5-Hearing-aid-users-information-2024.pdf",
  },
  berkshireMould: {
    label: "Berkshire Healthcare, Hearing aid ear mould booklet",
    url: "https://www.berkshirehealthcare.nhs.uk/media/1uvf1nbi/hearing-aid-ear-mould-fitting-booklet.pdf",
  },
  concerns: {
    label: "University Hospitals Sussex, Raising your concerns (2026)",
    url: "https://www.uhsussex.nhs.uk/wp-content/uploads/2023/02/138.8-Raising-your-concerns-about-our-services-2026.pdf",
  },
  adultHearing: {
    label: "University Hospitals Sussex, Adult hearing services (2025)",
    url: "https://www.uhsussex.nhs.uk/wp-content/uploads/2025/05/Adult-hearing-services.pdf",
  },
  brightonAdult: {
    label: "University Hospitals Sussex, Adult hearing in Brighton",
    url: "https://www.uhsussex.nhs.uk/services/audiology/brighton/adult-hearing/",
  },
  transport: { label: "University Hospitals Sussex, Patient transport", url: "https://www.uhsussex.nhs.uk/patients-and-visitors/patient-transport/" },
  accessible: {
    label: "University Hospitals Sussex, Accessible information policy",
    url: "https://www.uhsussex.nhs.uk/wp-content/uploads/2023/12/UHSTW020-UHSussex-Accessible-Information-Policy-v1.pdf",
  },
  relay: { label: "Relay UK", url: "https://relayuk.bt.com/" },
  carerInfo: {
    label: "NHS England, Sharing information with unpaid carers",
    url: "https://transform.england.nhs.uk/information-governance/guidance/sharing-information-with-unpaid-carers/",
  },
  twoAids: { label: "Worcestershire Acute Hospitals, Better hearing with both ears", url: "https://www.worcsacute.nhs.uk/leaflets/better-hearing-with-both-ears/" },
  cosmetics: {
    label: "Lancashire Teaching Hospitals, Hearing aid with ear mould",
    url: "https://www.lancsteachinghospitals.nhs.uk/media/.leaflets/65720127349d27.90126124.pdf",
  },
  dryingKit: {
    label: "University College London Hospitals, Hearing aid fitting",
    url: "https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/hearing-aid-fitting-information",
  },
  airport: { label: "GOV.UK, Your rights at the airport", url: "https://www.gov.uk/airport-rights" },
  windStudy: { label: "Korhonen (2021), Wind noise management in hearing aids", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8463128/" },
  leeds: {
    label: "Leeds Teaching Hospitals, Common faults with hearing aids",
    url: "https://www.leedsth.nhs.uk/services/hearing-and-balance-service-audiology/common-faults-with-hearing-aids/",
  },
  waxFilter: {
    label: "Leicester’s Hospitals, Looking after your MiniRITE hearing aid",
    url: "https://yourhealth.leicestershospitals.nhs.uk/library/musculoskeletal-specialist-surgery-mss/hearing-services/2975-looking-after-your-minirite-hearing-aid/file",
  },
  lothian: { label: "NHS Lothian, Hearing aid troubleshooting guide", url: "https://services.nhslothian.scot/wp-content/uploads/sites/31/2022/10/troubleshooting-guide.pdf" },
  recharge: {
    label: "Royal United Hospitals Bath, Rechargeable hearing aids",
    url: "https://www.ruh.nhs.uk/patients/services/clinics/audiology/documents/leaflets_advice/How_to_charge_rechargeable_hearing_aids.pdf",
  },
  rechargeGuide: {
    label: "Phonak guide, from Royal United Hospitals Bath",
    url: "https://www.ruh.nhs.uk/patients/services/clinics/audiology/documents/Nathos_Nova_PR_Full_User_Guide.pdf",
  },
  waxClinic: {
    label: "Imperial College Healthcare, Your microsuction appointment",
    url: "https://www.imperial.nhs.uk/-/media/website/patient-information-leaflets/audiology/your-microsuction-assessment-appointment.pdf",
  },
  nhsAids: { label: "NHS, Hearing aids and implants", url: "https://www.nhs.uk/tests-and-treatments/hearing-aids-and-implants/" },
  nhsTests: { label: "NHS, Hearing tests", url: "https://www.nhs.uk/tests-and-treatments/hearing-tests/" },
  nhsTinnitus: { label: "NHS, Tinnitus", url: "https://www.nhs.uk/conditions/tinnitus/" },
  nhsMastoid: { label: "NHS, Mastoiditis", url: "https://www.nhs.uk/conditions/mastoiditis/" },
  nhsEarInfection: { label: "NHS, Ear infections", url: "https://www.nhs.uk/conditions/ear-infections/" },
  nhsEardrum: { label: "NHS, Perforated eardrum", url: "https://www.nhs.uk/conditions/perforated-eardrum/" },
  nhsChoice: { label: "NHS, Your choices in the NHS", url: "https://www.nhs.uk/using-the-nhs/about-the-nhs/your-choices-in-the-nhs/" },
  nhsWax: { label: "NHS, Earwax build-up", url: "https://www.nhs.uk/conditions/earwax-build-up/" },
  nhs999: { label: "NHS, When to call 999", url: "https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-call-999/" },
  nhsStroke: { label: "NHS, Symptoms of a stroke", url: "https://www.nhs.uk/conditions/stroke/symptoms/" },
  nhsCrisis: {
    label: "NHS, Help for suicidal thoughts",
    url: "https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/help-for-suicidal-thoughts/",
  },
  nhsMood: {
    label: "NHS, Low mood, sadness and depression",
    url: "https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/low-mood-sadness-depression/",
  },
  nhsLonely: {
    label: "NHS, Feeling lonely",
    url: "https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/feeling-lonely/",
  },
  nhsLoss: { label: "NHS, Hearing loss", url: "https://www.nhs.uk/conditions/hearing-loss/" },
  rnidUsed: {
    label: "RNID, Getting used to hearing aids",
    url: "https://rnid.org.uk/information-and-support/hearing-loss/hearing-aids/getting-used-to-hearing-aids/",
  },
  rnidFix: { label: "RNID, Solving common hearing aid problems", url: "https://rnid.org.uk/information-and-support/hearing-aids/solving-common-problems/" },
  rnidTinnitus: { label: "RNID, What to do if you have tinnitus", url: "https://rnid.org.uk/information-and-support/tinnitus/what-to-do-if-you-have-tinnitus" },
  rnidPhone: {
    label: "RNID, Connecting hearing aids to a smartphone",
    url: "https://rnid.org.uk/information-and-support/technology-and-products/connecting-hearing-aids-to-smartphone/",
  },
  rnidText: {
    label: "RNID, Speech-to-text apps",
    url: "https://rnid.org.uk/information-and-support/technology-and-products/speech-to-text-smartphone-apps/",
  },
  rnidAlarm: { label: "RNID, Smoke alarm systems", url: "https://rnid.org.uk/information-and-support/technology-and-products/smoke-alarm-systems/" },
  apple: { label: "Apple, Use hearing devices with iPhone", url: "https://support.apple.com/guide/iphone/use-hearing-devices-iph470b1833/ios" },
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
// Keep each reply to one short block of advice. The tests fail if one is over 75 words.
// steps: text, or [text, picture name from pictures.js]
// list: the same, for places or options that are not in order
// ask: buttons that lead to another answer (a decision tree)
// person: where "Need a person?" leads, if not to "speak"
// dropin: adds a "Drop-ins near me" button, which asks where the person lives
// contact: shows the contact card. Only answers about reaching a person have one.
// escalate: where "That didn't help" leads, if not to a repair
// links: extra buttons, such as a helpline
// Ids that start with "out" are out of scope: Hannah says so and points to who can help.
// Where people live: the answer, its button, its towns, and the first half of its postcodes.
// The first match wins, so "Lewes, East Sussex" is Lewes.
const AREAS = [
  ["areaBrighton", "Brighton, Hove or Portslade", "brighton|hove|portslade|rottingdean|saltdean|ovingdean|woodingdean|patcham|moulsecoomb|hangleton|kemp ?town|whitehawk", "bn(1|2|3|41)"],
  ["areaLewes", "Lewes, Newhaven or Peacehaven", "lewes|newhaven|peacehaven|telscombe|ringmer|kingston near lewes", "bn(7|8|9|10)"],
  ["areaMid", "Haywards Heath or Burgess Hill", "haywards? heath|burgess hill|hassocks|cuckfield|lindfield|hurstpierpoint|ditchling|mid[ -]sussex", "bn(6|45)|rh(15|16|17)"],
  ["areaWest", "Worthing or the rest of West Sussex", "west sussex|worthing|shoreham|lancing|rustington|ferring|goring|littlehampton|angmering|arundel|steyning|henfield|southwick|storrington|pulborough|midhurst|petworth|chichester|bognor|selsey|crawley|horsham|east grinstead", "bn(5|1[1-8]|4[234])|rh(1[0-4]|19|20)|po(18|19|20|21|22)|gu(28|29)"],
  ["areaEast", "Eastbourne or the rest of East Sussex", "east sussex|eastbourne|hailsham|seaford|polegate|pevensey|langney|stone cross|herstmonceux|golden cross|hastings|(st\\.?|saint) leonards|bexhill|winchelsea|robertsbridge|uckfield|crowborough|heathfield|mayfield|wadhurst|forest row|^rye|(in|near|from) (rye|battle)", "bn2[0-7]|rh18|tn(5|6|7|19|20|21|22|3[1-9]|40)"],
];
const AREA_BUTTONS = [...AREAS.map(([id, label]) => [label, id]), ["Somewhere else", "outArea"]];

const TOPICS = [
  ["Getting used to them", "adjust"],
  ["Whistling or feedback", "whistling"],
  ["No sound or low volume", "sound"],
  ["Batteries", "battery"],
  ["Cleaning & tubing", "cleaning"],
  ["Fit & comfort", "fit"],
  ["Phone & TV", "phonetv"],
  ["Lost or broken", "lostbroken"],
  ["Speak to someone", "speak"],
];

const ANSWERS = {
  menu: { text: "Here is what I can help with. Choose one, or type your question.", ask: TOPICS },

  // Safety
  urgent: {
    text: "Please get medical help today. Call NHS 111, or ask your GP for an urgent appointment. Sudden hearing loss, ear pain, bleeding, discharge or dizziness can need quick treatment.",
    urgent: "111",
    sources: ["nhsLoss"],
  },
  swallowed: {
    text: "This is an emergency. Call 999 or go to A&E now if anyone has swallowed a battery, or may have. Do not wait for symptoms.",
    urgent: "999",
    sources: ["uhnm"],
  },
  batteryInside: {
    text: "This is an emergency. Call 999 or go to A&E now if a battery is stuck in someone’s ear or nose. Do not wait for symptoms.",
    urgent: "999",
    note: "Don’t try to get it out yourself.",
    sources: ["berkshire"],
  },
  checkBattery: {
    text: "I want to be sure I understand. Is a loose battery stuck inside someone’s ear or nose?",
    ask: [
      ["Yes, it’s stuck inside", "batteryInside"],
      ["No, it’s in the hearing aid", "battery"],
      ["I’m not sure", "batteryInside"],
    ],
  },
  infection: {
    text: "Please get medical help today. Call NHS 111, or ask your GP for an urgent appointment. Swelling, redness or heat around your ear, or a high temperature with a sore ear, can be signs of an infection.",
    urgent: "111",
    note: "Leave your hearing aid out until your ear has been checked.",
    sources: ["nhsMastoid", "nhsEarInfection", "berkshire"],
  },
  earInjury: {
    text: "Please get medical help today. Call NHS 111, or ask your GP for an urgent appointment. An injury can damage your eardrum.",
    urgent: "111",
    note: "Don’t put anything in your ear, such as drops, cotton buds or your hearing aid, until it has been checked.",
    sources: ["nhsEardrum"],
  },
  emergency: {
    text: "This could be an emergency. Call 999 now. Do not wait to see if it gets better.",
    urgent: "999",
    sources: ["nhs999", "nhsStroke", "nhsTinnitus"],
  },
  crisis: {
    text: "I’m so sorry. You don’t have to face this alone. Please talk to someone now. If anyone is hurt, or might be about to hurt themselves, call 999.",
    urgent: "111",
    links: [["Call Samaritans 116 123", "tel:116123"], ["Call 999", "tel:999"]],
    note: "Samaritans is free, and open day and night.",
    sources: ["nhsCrisis"],
  },
  checkHearing: {
    text: "I want to be sure I understand. Has your hearing itself changed in the last few days or weeks?",
    ask: [
      ["Yes, my hearing changed", "urgent"],
      ["It has changed slowly, over months", "outTest"],
      ["No, it’s my hearing aid", "sound"],
      ["I’m not sure", "urgent"],
    ],
  },
  checkPain: {
    text: "I’m sorry to hear that. Does it still hurt when the hearing aid is out?",
    ask: [
      ["Yes, it still hurts", "urgent"],
      ["No, only when I wear it", "sore"],
      ["I’m not sure", "urgent"],
    ],
  },
  headache: {
    text: "If your hearing aids seem to give you unusual headaches, stop wearing them and ask audiology for advice.",
    note: "If a headache is sudden and very bad, call 999.",
    ask: [["Contact audiology", "speak"]],
    sources: ["berkshire", "nhsStroke"],
  },

  // Getting used to them: a menu, then answers in the words people use
  adjust: {
    text: "The first few days can feel like a shock. That’s normal. What’s bothering you most?",
    ask: [
      ["Everything sounds sharp or loud", "sharp"],
      ["I can’t hear in noisy places", "noisy"],
      ["I feel tired", "tired"],
      ["My own voice sounds odd", "ownvoice"],
      ["I want to give up", "giveup"],
      ["Daily life: showers, sleep, glasses", "daily"],
    ],
  },
  sharp: {
    text: "Everyday sounds, like cutlery, taps or the kettle, can seem very sharp at first. Your brain hasn’t heard them clearly for a while. This usually settles as you get used to it.",
    ask: [["See the build-up plan", "plan"]],
    person: "followup",
    escalate: "escalateFollowup",
    sources: ["audiologist", "trust"],
  },
  noisy: {
    text: "Noisy places are hard for most people with hearing loss. Hearing aids help, but they don’t make your hearing perfect.",
    list: [
      "Sit with your back to a wall, or to the noise.",
      "Face the person speaking, so you can see their lips.",
      "Practise somewhere quiet first, then build up to busier places.",
    ],
    note: "If it doesn’t get easier, ask for an earlier follow-up. Some hearing aids can have a setting for noisy places.",
    ask: [["See the build-up plan", "plan"], ["Ask for an earlier follow-up", "followup"]],
    escalate: "escalateFollowup",
    sources: ["trust", "berkshire", "nhsAids"],
  },
  tired: {
    text: "Feeling tired sooner is common. Your brain is processing much more sound than before. Take short breaks, and it should ease with time.",
    ask: [["See the build-up plan", "plan"]],
    person: "followup",
    escalate: "escalateFollowup",
    sources: ["audiologist"],
  },
  ownvoice: {
    text: "Many people say their voice sounds echoey, boomy or “like talking in a barrel”. Chewing and breathing can sound loud too. That’s normal. The aid partly blocks your ear, so these sounds stay in.",
    note: "Try reading aloud for 5 to 10 minutes a day. If it still bothers you, your audiologist can adjust the settings or earmould.",
    person: "followup",
    escalate: "escalateFollowup",
    sources: ["audiologist", "trust"],
  },
  giveup: {
    text: "Lots of people feel this in the first weeks, and it usually gets easier. Try the build-up plan. If it’s still hard, your audiologist can change the settings, so you don’t have to wait for your follow-up.",
    ask: [["See the build-up plan", "plan"], ["Ask for an earlier follow-up", "followup"]],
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
    person: "followup",
    escalate: "escalateFollowup",
    sources: ["audiologist", "rnidUsed"],
  },
  wearTime: {
    text: "The more you wear your hearing aids, the more they will help. Wear them even when you don’t think you need to. It is easier to practise somewhere quiet first.",
    note: "Take them out to sleep, and before a shower or bath.",
    ask: [["See the build-up plan", "plan"]],
    person: "followup",
    escalate: "escalateFollowup",
    sources: ["trust", "berkshire"],
  },
  buttons: {
    text: "On many hearing aids, the button changes the volume or the programme. A programme is a setting, such as one for noisy places.",
    list: [
      "A tune or beep after you press it tells you the programme has changed.",
      "To go back to normal, open the battery drawer and close it again.",
    ],
    note: "Audiology can tell you what yours does. They may be able to add a programme, such as one for music.",
    ask: [["Ask audiology about my button", "followup"]],
    escalate: "escalateFollowup",
    sources: ["berkshire", "royalfree", "nhsAids"],
  },
  bothEars: {
    text: "If you were given two hearing aids, wear both together. Two usually make it easier to follow speech, and to tell where a sound is coming from.",
    note: "Some people only need one. If you have one and find it hard to hear on the other side, ask audiology if a second would help.",
    ask: [["Which is left and which is right?", "leftRight"]],
    person: "followup",
    escalate: "escalateFollowup",
    sources: ["twoAids", "berkshireMould"],
  },
  notes: {
    text: "Keep notes on what worked and what didn’t. Your audiologist can then adjust the settings to suit your real life.",
    list: ["Where was it hard?", "What sounded wrong?", "How many hours did you wear them?"],
    note: "Take your notes to your follow-up.",
    person: "followup",
    escalate: "escalateFollowup",
    sources: ["audiologist"],
  },

  // Daily life
  daily: {
    text: "What would you like to know about?",
    ask: [
      ["Showers, baths and swimming", "water"],
      ["My hearing aid got wet", "wet"],
      ["Sleeping", "sleeping"],
      ["Glasses or a face mask", "glasses"],
      ["Hairspray, perfume or suncream", "products"],
      ["Exercise", "exercise"],
      ["Holidays and flying", "travel"],
    ],
  },
  water: {
    text: "Take your hearing aids out before a shower, bath or swim, and before you wash your hair. Water can damage them.",
    note: "Leave them somewhere dry. Put them back in when your ears and hair are dry.",
    ask: [["My hearing aid got wet", "wet"]],
    sources: ["trust", "berkshire", "royalfree"],
  },
  wet: {
    text: "Take it out as soon as you can. Drying it may save it.",
    steps: [
      ["Take out the battery.", "drawerOpen"],
      ["Wipe the hearing aid with a soft, dry cloth.", "wipe"],
      ["Leave the drawer open overnight somewhere warm and dry.", "overnight"],
      ["Put in a new battery the next day.", "batteryIn"],
    ],
    note: "Keep it away from strong heat, such as a hairdryer or radiator. If it still doesn’t work, it may need a repair.",
    person: "repair",
    sources: ["royalfree", "trust"],
  },
  sleeping: {
    text: "Take your hearing aids out when you go to bed. Open the battery drawer and leave them somewhere dry. This lets them air and saves the battery.",
    ask: [["How to clean them at night", "cleaning"]],
    sources: ["trust", "berkshire"],
  },
  glasses: {
    text: "Most people can wear hearing aids with both.",
    list: [
      "Glasses: if it feels crowded behind your ear, an optician can often adjust the arms.",
      "Masks: ones that tie behind your head are best, as ear loops can pull a hearing aid off.",
      "Take a mask off slowly, one side at a time. Then check your hearing aids are still in place.",
    ],
    sources: ["berkshire", "masks"],
  },
  // No published source was found for exercise, so Hannah passes this one on.
  exercise: {
    text: "I don’t have checked advice about exercise. Please ask audiology what is best for your hearing aids. For swimming, always take them out.",
    ask: [["Showers, baths and swimming", "water"], ["Sweat and damp weather", "moisture"]],
    sources: ["berkshire"],
  },
  products: {
    text: "Take your hearing aids out before you use hairspray, hair dye, perfume, suncream or make-up. These can damage them.",
    note: "Let it dry, then put your hearing aids back in.",
    ask: [["Showers, baths and swimming", "water"]],
    sources: ["cosmetics"],
  },
  moisture: {
    text: "Sweat, steam and damp weather can get into a hearing aid.",
    list: [
      ["Wipe it with a soft, dry cloth when you take it out.", "wipe"],
      ["Leave the battery drawer open overnight, somewhere dry.", "overnight"],
      "Some people use a drying pot with drying capsules. Ask audiology if one would suit your hearing aids.",
    ],
    note: "Don’t dry it with a hairdryer, radiator or microwave.",
    ask: [["My hearing aid got wet", "wet"]],
    sources: ["trust", "royalfree", "dryingKit"],
  },
  // No published source was found for flying itself, so only packing and security are covered.
  travel: {
    text: "Pack spare batteries, domes and tubes.",
    list: [
      "Charger: if yours has one, take it, and a plug adapter for the country you are visiting.",
      "Airport security: tell staff you wear hearing aids. You can ask them to check your hearing aids by hand, but the airport decides.",
    ],
    note: "The government suggests taking a doctor’s letter if you don’t want them scanned. For anything else about flying, ask audiology.",
    ask: [["Keep a spare parts kit", "spares"]],
    sources: ["airport", "wearer"],
  },

  // Family and carers
  carers: {
    text: "It’s kind of you to help. What do they need?",
    ask: [
      ["Help putting them in", "fit"],
      ["They don’t want to wear them", "carerWear"],
      ["They have dementia", "dementiaCare"],
      ["Booking or collecting for them", "behalf"],
      ["How to talk so they can hear", "talk"],
      ["Changing the battery", "battery"],
      ["Cleaning them", "cleaning"],
    ],
  },
  carerWear: {
    text: "Many people find the first weeks hard, and you can help.",
    list: [
      "Ask what bothers them most. Is it loud sounds, their own voice, or feeling tired?",
      "Start at home, somewhere quiet, and build up together.",
      "Check the hearing aids are clean and the batteries work.",
    ],
    note: "Someone with dementia may need more encouragement, and help to put them in.",
    ask: [["See the build-up plan", "plan"], ["They have dementia", "dementiaCare"]],
    person: "followup",
    escalate: "escalateFollowup",
    sources: ["audiologist", "dementia"],
  },
  dementiaCare: {
    text: "Someone with dementia may need gentle encouragement, and help with their hearing aids every day.",
    list: [
      "Keep to the same routine. Put them in, and take them out, at the same times.",
      "If they pull them out or get upset, stop and try later. Check for a sore ear, wax or whistling.",
      "Always keep them in the same place.",
      "Lock batteries away. They can be mistaken for pills.",
    ],
    ask: [["Help me look for one", "findAid"]],
    person: "followup",
    escalate: "escalateFollowup",
    sources: ["dementia", "berkshire"],
  },
  behalf: {
    text: "Yes, you can help with these.",
    list: [
      "Batteries: someone else can usually collect them. Take the battery card or book.",
      "Appointments and questions: staff usually need the person’s permission to talk to you. It helps if they are with you when you call.",
      "If they can’t decide for themselves, tell audiology. Staff can still share what is needed for their care.",
    ],
    ask: [["Contact audiology", "speak"]],
    dropin: true,
    sources: ["berkshire", "carerInfo"],
  },
  talk: {
    text: "Small changes make it much easier for someone with hearing loss to follow you.",
    list: [
      "Get their attention before you speak.",
      "Face them, in good light, away from noise.",
      "Speak clearly, but not too slowly. Don’t shout.",
      "If they miss something, say it in a different way.",
    ],
    person: "followup",
    escalate: "escalateFollowup",
    sources: ["trust"],
  },

  ageLoss: {
    text: "Hearing loss that comes with age is very common. Its medical name is presbycusis. It usually happens slowly, so many people don’t notice it at first.",
    note: "Hearing aids can’t cure it, but they help you make the most of the hearing you have.",
    ask: [["Getting used to hearing aids", "adjust"]],
    sources: ["trust", "nhsLoss"],
  },

  // Sound
  cantHear: {
    text: "Let’s find out what is happening. When is it hard to hear?",
    ask: [
      ["All the time: the sound is low or gone", "sound"],
      ["In noisy places or groups", "noisy"],
      ["On the phone or TV", "phonetv"],
      ["My hearing itself has changed", "checkHearing"],
    ],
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
    ask: [["Only one side is quiet", "oneSide"], ["The wax filter is blocked", "waxGuard"]],
    person: "repair",
    sources: ["trust", "nhsLoss"],
  },
  oneSide: {
    text: "Let’s find out if it is the battery.",
    steps: [
      ["Take the battery out of the one that works. Put it in the quiet one.", "batteryIn"],
      "If the quiet one works now, its old battery was flat. Put in a new one.",
      ["If it is still quiet, check the mould or tube for wax or water.", "checkTube"],
    ],
    note: "Still quiet? It needs a repair. If you suddenly can’t hear in that ear, call NHS 111 today.",
    ask: [["The wax filter is blocked", "waxGuard"]],
    person: "repair",
    sources: ["berkshire", "trust", "nhsLoss"],
  },
  // Only hearing aids with the speaker in the ear have one
  waxGuard: {
    text: "A wax guard, or wax filter, is a tiny part under the dome. Only some hearing aids have one.",
    steps: [
      "Brush the end gently with a small, dry brush.",
      "Still blocked? Take off the dome and put in a new filter.",
      "Then fit a new dome. Don’t put the old one back on.",
    ],
    note: "Filters come from your audiology service. If you’re not sure how, ask them to do it for you.",
    ask: [["Ask for wax filters", "parts"]],
    sources: ["waxFilter"],
  },
  onoff: {
    text: "To switch it on, close the battery drawer fully. To switch it off, open the drawer.",
    note: "If it won’t come on, try a new battery.",
    ask: [["Show me how to change a battery", "battery"], ["It still won’t work", "sound"]],
    sources: ["trust"],
  },
  whistling: {
    text: "Whistling often means the hearing aid is not sitting snugly in your ear.",
    steps: [
      ["Take it out, then put it back in gently.", "aidOnEar"],
      "Make sure a hat, scarf or hand is not covering it.",
      ["Check the tube for splits. A split tube needs replacing.", "checkTube"],
    ],
    note: "An old or loose mould can cause it too, and so can earwax.",
    ask: [["It only whistles when I hug someone", "hug"], ["Wax in my ears", "earwax"]],
    person: "repair",
    sources: ["trust", "rnidFix"],
  },
  hug: {
    text: "That’s normal. When something is close to your ear, such as a hug, a pillow or your hand, the sound bounces back into the hearing aid. It should stop when you move away.",
    note: "If it whistles when nothing is close, check the fit and the tube.",
    ask: [["It whistles at other times too", "whistling"]],
    person: "repair",
    sources: ["leeds"],
  },
  noise: {
    text: "What kind of noise is it?",
    ask: [
      ["Whistling or squealing", "whistling"],
      ["Buzzing or humming", "buzzing"],
      ["Crackling or scratching", "crackling"],
      ["Rushing in the wind", "wind"],
      ["Everyday sounds seem odd or loud", "sharp"],
      ["It’s in my ears, not the aid", "outTinnitus"],
    ],
  },
  buzzing: {
    text: "Buzzing, humming or rushing can mean the aid is on the loop or “T” setting. Switch it off, then on again.",
    note: "Computers, strip lights and other electrical equipment can cause it too. Try moving a few steps away.",
    person: "repair",
    sources: ["trust", "berkshire"],
  },
  crackling: {
    text: "Crackling or scratching can be your hair or clothes brushing the microphone. If it carries on, the hearing aid needs a repair.",
    person: "repair",
    sources: ["trust"],
  },
  wind: {
    text: "Wind blowing over the microphones makes a rushing noise. It is very common, and it doesn’t mean your hearing aid is broken.",
    note: "Turning away from the wind, or moving somewhere sheltered, can help. If it bothers you often, ask audiology if your hearing aids have a setting for wind.",
    ask: [["It happens indoors too", "buzzing"]],
    person: "followup",
    escalate: "escalateFollowup",
    sources: ["windStudy"],
  },

  // Batteries
  battery: {
    text: "NHS hearing aid batteries are free. Here is how to change one.",
    steps: [
      ["Open the battery drawer and take out the old battery.", "drawerOpen"],
      ["Peel the sticker off the new battery.", "peel"],
      ["Put it in the right way up. Match the + sign to the drawer.", "batteryIn"],
      ["Close the drawer. If it won’t close, turn the battery over.", "drawerClosed"],
    ],
    note: "Keep batteries away from children and pets.",
    ask: [["The drawer won’t close", "drawer"], ["My battery runs out quickly", "drain"]],
    dropin: true,
    sources: ["trust", "leicester"],
  },
  drain: {
    text: "A battery usually lasts about 1 to 2 weeks. It depends on your hearing aid and how long you wear it.",
    steps: [
      ["Open the battery drawer every time you take the aid out.", "drawerOpen"],
      ["Leave the drawer open all night.", "overnight"],
      ["Try a battery from a different pack.", "batteryIn"],
    ],
    note: "If new batteries still last less than a week, ask audiology to check your hearing aid.",
    ask: [["Show me how to change a battery", "battery"], ["What to do with old batteries", "recycle"]],
    person: "repair",
    sources: ["trust", "berkshire", "royalfree"],
  },
  drawer: {
    text: "Don’t force it. The battery is probably upside down.",
    steps: [
      ["Open the drawer and take out the battery.", "drawerOpen"],
      ["Check the sticker is off. Match the + sign to the drawer.", "batteryIn"],
      ["Close the drawer gently.", "drawerClosed"],
    ],
    note: "If the drawer is stuck, or still won’t close, it needs a repair.",
    ask: [["Book a repair", "repair"]],
    sources: ["berkshire", "trust"],
  },
  leaking: {
    text: "Take the battery out, then wash your hands. Don’t put in a new one yet. A leaking battery can damage the hearing aid, so ask audiology to check it.",
    note: "Keep the old battery away from children and pets. Don’t put it in the bin.",
    ask: [["Book a repair", "repair"], ["What to do with old batteries", "recycle"]],
    sources: ["lothian", "royalfree"],
  },
  recycle: {
    text: "Please don’t put old batteries in the bin or on a fire. Take them to a battery recycling bin. Many supermarkets have one.",
    note: "Keep used batteries away from children, pets and anyone who may get confused. They are dangerous if swallowed.",
    ask: [["Where to get new batteries", "battery"]],
    sources: ["berkshire", "royalfree"],
  },
  beep: {
    text: "Repeated beeping usually means the battery is running low. Put in a new one.",
    ask: [["Show me how to change a battery", "battery"], ["It beeps when I press the button", "buttons"]],
    sources: ["berkshire", "royalfree"],
  },
  batteryCard: {
    text: "Please ask audiology about a new battery card or book.",
    ask: [["Contact audiology", "speak"]],
    dropin: true,
    sources: ["trust"],
  },
  charging: {
    text: "Most NHS hearing aids use batteries that you replace. If yours came with a charger:",
    list: [
      "Dry the hearing aids, then push them fully into the charger. A light shows they are charging.",
      "A full charge can take up to 3 hours. You can leave them in overnight.",
      "No light? Check the plug and the cable. Only use the cable you were given.",
    ],
    note: "Light colours differ by model. Never try to charge ordinary batteries.",
    ask: [["Mine uses ordinary batteries", "battery"]],
    person: "repair",
    sources: ["recharge", "rechargeGuide", "berkshire"],
  },

  // Cleaning, tubes and domes
  cleaning: {
    text: "Clean your hearing aid every night when you take it out.",
    steps: [
      ["Wipe the mould or soft tip with a damp cloth.", "wipe"],
      ["Check the tube is not blocked with wax or water.", "checkTube"],
      ["Open the battery drawer and leave the aid somewhere dry overnight.", "overnight"],
    ],
    note: "Never get the hearing aid itself wet. The tube needs changing about every 6 months.",
    ask: [["A dome came off", "dome"], ["Keep a spare parts kit", "spares"]],
    dropin: true,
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
    sources: ["norfolk", "royalfree"],
  },
  domeNew: {
    text: "Fit a new tube with a new dome already on it.",
    steps: [
      ["Don’t push the old dome back on. It could come off in your ear.", "domeOff"],
      ["Find the right spare. Red is for your right ear, and blue is for your left.", "newTube"],
      ["Take off the old tube. Some pull off and some unscrew.", "attachTube"],
      ["Fit the new tube the same way. Check it is firm.", "tubeOn"],
    ],
    note: "Not sure? Audiology can do it for you.",
    ask: [["Book replacements", "parts"], ["Keep a spare parts kit", "spares"]],
    dropin: true,
    sources: ["trust", "royalfree", "leicester"],
  },
  spares: {
    text: SPARES,
    ask: [["Ask for spares", "parts"], ["When to change the tube", "retube"]],
    sources: ["wearer"],
  },
  retube: {
    text: "Tubes need changing about every 6 months. Change yours sooner if it is hard, yellow, twisted or split.",
    list: [
      "Solid mould: a drop-in can fit a new tube, or audiology can show you how.",
      "Thin tube with a soft tip: fit a new tube with a new dome already on it.",
      "Cracked hook or elbow, where the tube joins the hearing aid: ask for a repair.",
    ],
    ask: [["Ask for new tubes", "parts"], ["Book a repair", "repair"]],
    dropin: true,
    sources: ["trust", "berkshireMould"],
  },
  waxWhere: {
    text: "Where is the wax?",
    ask: [["In my ear", "earwax"], ["In the hearing aid or tube", "cleaning"]],
  },
  earwax: {
    text: "Please ask a pharmacist or your GP surgery about wax in your ear. Check with them before you use ear drops.",
    list: [
      "Don’t put cotton buds, fingers or anything else in your ear. They push the wax further in.",
      "If your ear is painful or itchy, or has discharge, stop wearing your hearing aid and see your GP.",
    ],
    ask: [["Getting wax removed", "waxVisit"], ["Wax in my hearing aid", "cleaning"]],
    sources: ["nhsWax", "berkshire"],
  },
  waxVisit: {
    text: "Follow the advice in your appointment letter first, as clinics differ.",
    list: [
      "Before: many clinics ask you to use olive oil drops for about a week. Ask a pharmacist first if you have ever had ear surgery or a hole in your eardrum.",
      "On the day: it often takes 15 to 30 minutes.",
    ],
    note: "Not all GP surgeries remove wax. Ask yours where to go.",
    ask: [["More about earwax", "earwax"]],
    sources: ["waxClinic", "nhsWax", "berkshireMould"],
  },

  // Fit
  fit: {
    text: "Which type of hearing aid is it?",
    ask: [
      ["A solid mould", "fitMould"],
      ["A thin tube with a soft tip", "fitOpen"],
      ["It makes the ear sore", "checkPain"],
      ["It keeps slipping out", "slipping"],
      ["Which is left and which is right?", "leftRight"],
    ],
  },
  leftRight: {
    text: "Red is for your right ear. Blue is for your left. Look for a small red or blue mark on each hearing aid.",
    note: "A way to remember: red and right both start with R. Don’t swap them, because each one is set for that ear. If the marks have worn off, ask audiology.",
    ask: [["Show me how to put it in", "fit"]],
    person: "followup",
    sources: ["trust", "berkshireMould"],
  },
  slipping: {
    text: "This often means it isn’t in far enough, or it is the wrong size.",
    steps: [
      ["Put it in again. Pull your earlobe down and push it in gently.", "aidOnEar"],
      "Look at the soft tip. If it is loose or worn, fit a new tube and dome.",
      "Still slipping, or popping out when you chew or smile? Ask audiology for a different size, or a new mould.",
    ],
    ask: [["Show me how to put it in", "fit"], ["Contact audiology", "followup"]],
    sources: ["berkshire", "berkshireMould"],
  },
  fitMould: {
    text: "The red mark is for your right ear, and blue is for your left.",
    steps: [
      ["Hold the mould by its curved edge. Point the tip into your ear.", "mould"],
      "Twist it slightly, and tuck the top part under the fold of your ear.",
      "Pull your earlobe down with your other hand, and push the mould in firmly.",
      ["Place the hearing aid behind your ear.", "aidOnEar"],
    ],
    person: "followup",
    sources: ["trust", "rnidFix"],
  },
  fitOpen: {
    text: "The red mark is for your right ear, and blue is for your left.",
    steps: [
      ["Place the hearing aid behind your ear. Let the tube hang in front.", "aidOnEar"],
      "Push the soft tip in until the tube lies flat against your head.",
      "Pull your earlobe down with your other hand if that helps.",
      "Tuck the thin strip into the bowl of your ear, if yours has one.",
    ],
    person: "followup",
    sources: ["trust", "rnidFix"],
  },
  sore: {
    text: "A sore ear often means the mould or tip is not in quite right. Take it out and rest your ear. Then ask audiology to check the fit.",
    ask: [["Show me how to put it in", "fit"], ["Contact audiology", "followup"]],
    sources: ["trust"],
  },

  // Phone and TV
  phonetv: {
    text: "Small changes can make the phone and TV much clearer.",
    list: [
      ["Phone: hold it near the top of your ear, by the hearing aid. Or use speakerphone.", "phone"],
      "TV: a TV amplifier or loop sends the sound straight to your hearing aids.",
      "Loops: ask audiology if the loop or “T” setting is switched on in your aids.",
    ],
    ask: [["Connect to a mobile phone", "bluetooth"], ["Subtitles and captions", "captions"], ["TV and doorbell equipment", "equipment"]],
    sources: ["trust", "nhsAids", "rnidLoop"],
  },
  bluetooth: {
    text: "Not all NHS hearing aids can connect to a phone. Ask audiology if yours can, and what extra equipment you may need.",
    ask: [["It won’t stay connected", "pairing"], ["Other ways to use the phone and TV", "phonetv"]],
    sources: ["trust"],
  },
  pairing: {
    text: "Not all NHS hearing aids have Bluetooth. If yours do, try these in order.",
    steps: [
      "Keep the phone close to you.",
      "Turn Bluetooth off and on again in the phone’s settings.",
      ["Open and close the battery drawers. This restarts the hearing aids.", "drawerClosed"],
      "Still not working? Find the hearing aids in the phone’s Bluetooth list. Choose “Forget” or “Unpair”, then connect them again.",
    ],
    note: "Audiology can check the hearing aids, but usually can’t fix phone settings.",
    ask: [["Hearing aid setting on a mobile", "phoneMode"]],
    sources: ["rnidPhone", "berkshire"],
  },
  phoneMode: {
    text: "Many mobiles have a hearing aid setting. It can make calls clearer.",
    list: [
      "iPhone: open Settings, Accessibility, then Hearing Devices. Turn on Hearing Aid Compatibility.",
      "Android: open Settings, then Accessibility, and look for Hearing devices. Names differ, so try searching for “hearing”.",
      "Landline: choose a phone that works with the “T” setting. Ask audiology if yours is switched on.",
    ],
    ask: [["Connect with Bluetooth", "bluetooth"], ["More about the phone and TV", "phonetv"]],
    sources: ["apple", "rnidPhone"],
  },
  captions: {
    text: "Captions and subtitles show the words on the screen.",
    list: [
      "TV: press the subtitles button on your remote control, or look in the TV’s menu.",
      "Mobile: many phones have Live Captions. Look in Settings, then Accessibility.",
      "Phone calls: the Relay UK app can show you what the other person says.",
    ],
    ask: [["More about the phone and TV", "phonetv"]],
    sources: ["rnidText", "relay"],
  },
  equipment: {
    text: "You can get doorbells and alarms that flash, vibrate or ring louder, and equipment for the TV.",
    list: [
      "Brighton and Hove: call the council’s Access Point on 01273 295555.",
      "East Sussex: 0345 60 80 191. West Sussex: 01243 642555.",
      "Smoke alarms: ask your fire service for a home safety visit. In East Sussex, call 0303 999 1000.",
    ],
    ask: [["More about the phone and TV", "phonetv"]],
    sources: ["trust", "rnidAlarm"],
  },

  // Lost or broken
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
    text: "Don’t worry, audiology can replace it. Have a good look first, in pockets, bedding and bags.",
    note: "There is usually a charge of £72 for each lost hearing aid. Some people don’t have to pay, so please ask.",
    ask: [["Help me look for it", "findAid"], ["Ask for a replacement", "replace"], ["Keep a spare parts kit", "spares"]],
    sources: ["trust", "nhsAids"],
  },
  findAid: {
    text: "Think about where you last had it, then look in these places.",
    list: [
      "Pockets, bags, bedding and the washing machine.",
      "Near mirrors, chairs and your bed, and in tissues or the bin.",
      "In hospital or a care home: ask staff to check the laundry and lost property.",
    ],
    note: "Some hearing aids have a phone app that can help find them, such as BeMore for Danalogic. It only helps if you set it up before.",
    ask: [["Ask for a replacement", "replace"], ["Will I have to pay?", "lostCost"]],
    sources: ["berkshire"],
  },
  lostCost: {
    text: "There is usually a charge of £72 for each lost hearing aid. Some people don’t have to pay, so please ask.",
    list: [
      "Lost in hospital or a care home? Tell the staff, and tell audiology where it happened.",
      "Home insurance: ask your insurer if your policy covers NHS hearing aids. They belong to the NHS and are on loan to you.",
    ],
    ask: [["Ask for a replacement", "replace"]],
    sources: ["trust"],
  },
  broken: {
    text: "Audiology can repair it, and NHS repairs are free. Please don’t try to glue or mend it yourself.",
    note: "You can also post it to them, with your battery card and a note saying what is wrong.",
    ask: [["Book a repair", "repair"], ["Can I borrow one?", "loan"], ["Keep a spare parts kit", "spares"]],
    sources: ["trust", "nhsAids"],
  },
  // No source was found on lending hearing aids during a repair, so Hannah says so.
  loan: {
    text: "I don’t have checked information about borrowing a hearing aid. Please ask when you book the repair. If you have two, keep wearing the other one.",
    note: "You don’t need a warranty for NHS hearing aids, because repairs are free. If you bought yours, contact the company that supplied it.",
    ask: [["Book a repair", "repair"]],
    sources: ["nhsAids"],
  },

  // Reaching a person. These are the only answers with the contact card.
  speak: {
    text: "Here is how to reach a person in audiology.",
    contact: "Hearing aid question",
    ask: [["Preparing for your follow-up", "notes"], ["Help with calls, letters or language", "access"]],
    dropin: true,
    sources: ["trust"],
  },
  access: {
    text: "Tell audiology what you need. They can note it for next time.",
    list: [
      "Phone calls: Relay UK is a free app. You can type, and read what the other person says. Dial 18001 before the number.",
      "Letters: ask for large print, email, Easy Read or braille.",
      "British Sign Language or another language: ask for an interpreter when you book.",
    ],
    ask: [["Contact audiology", "speak"], ["I can’t get to the hospital", "homeVisit"]],
    sources: ["accessible", "relay"],
  },
  homeVisit: {
    text: "Audiology can visit people who can’t leave home. Your GP needs to ask for this.",
    list: [
      "Hospital transport is for people with a medical need. To ask or book, call 0300 777 4444.",
      "Repairs: you can post your hearing aid to audiology.",
      "Batteries: someone else can usually collect them for you.",
    ],
    ask: [["Contact audiology", "speak"]],
    sources: ["brightonAdult", "transport", "trust"],
  },
  complain: {
    text: "I’m sorry something went wrong. It’s often quickest to talk to the audiology staff first.",
    list: [
      "Or call PALS, the hospital’s patient advice team, on 01273 664511. Lines are open Monday to Friday, 10am to 3pm.",
      "To make a formal complaint, email uhsussex.patient.experience@nhs.net.",
    ],
    links: [["Call PALS 01273 664511", "tel:01273664511"]],
    ask: [["Contact audiology", "speak"]],
    sources: ["concerns"],
  },
  feedback: {
    text: "Thank you. Who is your feedback for?",
    ask: [["The audiology service", "complain"], ["Hearwell, this website", "rate"], ["My hearing aid makes a feedback noise", "whistling"]],
  },
  // Opens the "Clear this chat?" box. See askClear() in chat.js.
  clear: { text: "Clear this chat? This removes all the messages, and you can’t get them back." },
  // Starts the two feedback questions. See askFeedback() in chat.js.
  rate: { text: "Thank you for talking with me. Was Hearwell useful today?" },
  followup: {
    text: "You don’t have to wait for your planned appointment. Contact audiology and ask for an earlier follow-up, so they can adjust your hearing aids.",
    contact: "Earlier hearing aid follow-up",
    ask: [["Preparing for your follow-up", "notes"]],
    sources: ["trust", "nhsAids"],
  },
  repair: {
    text: "Contact audiology to book a repair. " + SERVICE.repairs,
    contact: "Hearing aid repair appointment",
    sources: ["trust"],
  },
  parts: {
    text: "Ask audiology for new tubes and domes, and wax filters if your hearing aid uses them. Say which ear they are for, and ask for a spare set too.",
    contact: "Replacement tubes and domes",
    dropin: true,
    sources: ["trust"],
  },
  replace: {
    text: "Contact audiology and tell them you have lost a hearing aid.",
    contact: "Lost hearing aid",
    sources: ["trust"],
  },
  // What happens after "That didn't help"
  escalate: {
    text: "I’m sorry that didn’t help. A person can take it from here.",
    contact: "Hearing aid repair appointment",
    dropin: true,
    sources: ["trust"],
  },
  escalateFollowup: {
    text: "I’m sorry that didn’t help. Please don’t struggle on alone. Ask audiology for an earlier follow-up, so they can change the settings.",
    contact: "Earlier hearing aid follow-up",
    ask: [["Notes for your audiologist", "notes"]],
    sources: ["trust", "nhsAids"],
  },
  // Asks where the person lives. See area in chat.js.
  dropin: {
    text: "Where do you live? I’ll show places near you for free batteries and new tubes.",
    note: "Choose one, or type your town or postcode. I don’t save it.",
    ask: AREA_BUTTONS,
  },
  whereAgain: {
    text: "I’m sorry, I don’t know that place. Which of these is closest to you? You can also type your postcode.",
    ask: AREA_BUTTONS,
  },
  areaBrighton: {
    text: "These drop-ins change tubing and give free batteries. No appointment needed.",
    list: [
      "Brighton: every Tuesday, 10am to 12pm. Sussex House, Abbey Road, BN2 1ES.",
      "Brighton: 1st Monday each month, 2pm to 4pm. Friends Meeting House, Ship Street, BN1 1AF.",
      "Hove: 1st Friday each month, 1pm to 3pm. Hove Polyclinic, Nevill Avenue, BN3 7HY.",
    ],
    note: "Times can change, so call audiology on 0300 303 9640 before you travel.",
    ask: [["Places for batteries only", "batteriesBrighton"]],
    sources: ["trust"],
  },
  areaLewes: {
    text: "These drop-ins change tubing and give free batteries. No appointment needed.",
    list: [
      "Lewes: 3rd Wednesday each month, 10.30am to 12pm. House of Friendship, 208 High Street, BN7 2NS.",
      "Peacehaven: 1st Friday each month, 10am to 11am. Community House, Meridian Way, BN10 8BB.",
    ],
    note: "East Sussex Hearing runs these. Times can change, so call before you travel.",
    links: [["Call East Sussex Hearing 01323 722505", "tel:01323722505"]],
    ask: [["Places for batteries only", "batteriesLewes"]],
    sources: ["trust"],
  },
  areaMid: {
    text: "I don’t know of a drop-in near you. These places give free batteries, but they can’t change tubes. Call before you travel.",
    list: [
      "Haywards Heath: Outpatients, Princess Royal Hospital, Lewes Road, RH16 4EX.",
      "Haywards Heath Health Centre, Heath Road, RH16 3BB. Call 01444 414100.",
      "Burgess Hill Clinic, The Brow, RH15 9BS. Call 01444 248901.",
      "Hassocks Health Centre, Windmill Avenue, BN6 8LY. Call 01273 845771.",
    ],
    note: "For repairs, ask audiology for an appointment at Princess Royal Hospital.",
    ask: [["Book a repair", "repair"]],
    sources: ["trust"],
  },
  // Days and places outside Brighton change often, and lists disagree, so these say to call first.
  areaWest: {
    text: "RNID runs free drop-ins in Shoreham, Lancing, Ferring and Rustington. They can change tubes and give you batteries.",
    note: "Days and times change, so call RNID to find the next one near you. If another hospital gave you your hearing aids, contact them for repairs.",
    links: [["Call RNID 0808 808 0123", "tel:08088080123"]],
    sources: ["trust"],
  },
  areaEast: {
    text: "East Sussex Hearing runs drop-ins in many towns, including Eastbourne, Hailsham, Hastings, Bexhill, Seaford and Uckfield. They can change tubes and give you batteries.",
    note: "Days and places change, so call to find the next one near you. If another hospital gave you your hearing aids, contact them for repairs.",
    links: [["Call East Sussex Hearing 01323 722505", "tel:01323722505"]],
    sources: ["trust"],
  },
  batteriesBrighton: {
    text: "These places give free batteries, but they can’t change tubes or do repairs. Call before you travel.",
    list: [
      "Age Concern, 29-31 Prestonville Road, BN1 3TJ. Call 01273 720603.",
      "County Oak Medical Centre, Carden Hill, BN1 8DD. Call 01273 545922.",
      "Moulsecoomb Clinic, Hodshrove Lane, BN2 4SE. Call 01273 260010.",
      "Hove: Charter Medical Centre, 88 Davigdor Road, BN3 1RF. Call 01273 738070.",
      "Portslade: Mile Oak Medical Centre, Chalky Road, BN41 2WF. Call 01273 426200.",
    ],
    sources: ["trust"],
  },
  batteriesLewes: {
    text: "These places give free batteries, but they can’t change tubes or do repairs. Call before you travel.",
    list: [
      "Lewes: Outpatients, Lewes Victoria Hospital, Nevill Road, BN7 1PE. Call 01273 402508.",
      "Newhaven: Quayside Medical Practice, Chapel Street, BN9 9PW. Call 01273 615000.",
      "Newhaven Polyclinic, Church Hill, BN9 9HH. Call 01273 511800.",
      "Peacehaven: Children & Family Centre, Meridian Way, BN10 8BN. Call 01273 612417.",
    ],
    sources: ["trust"],
  },
  appointment: {
    text: "I can’t see, book or change appointments, but audiology can. If you can’t go to an appointment, tell them as soon as you can.",
    ask: [["Contact audiology", "speak"], ["Ask for an earlier follow-up", "followup"]],
    sources: ["trust"],
  },
  about: {
    text: "I’m Hannah, a computer program, not a person. I match key words in your question to answers written in advance. I don’t use an AI model, and I can’t give medical advice.",
    ask: [["See what I can help with", "menu"], ["Is this private?", "privacy"], ["Speak to a real person", "speak"]],
  },
  privacy: {
    text: "Your typed questions stay in this browser. They are not saved or sent to anyone.",
    list: [
      "Speak button: your browser may send your voice to its maker, to turn it into text.",
      "Where you live: only used to choose what to show.",
      "Clear chat: this removes all the messages.",
      "Feedback: ratings, comments and topics opened stay on this device, even if you clear the chat.",
    ],
    note: "Please don’t type names or private details. I don’t need them.",
    ask: [["See what I can help with", "menu"]],
  },
  display: {
    text: "You can make everything on this page bigger.",
    list: [
      "Computer: hold down Ctrl and press the + key. On a Mac, hold down ⌘ instead.",
      "Phone or tablet: open your browser’s menu and look for Zoom or Text size. Or spread two fingers apart on the screen.",
    ],
    note: "You can also press Speak to ask a question, if your browser shows that button.",
    ask: [["See what I can help with", "menu"]],
  },
  language: {
    text: "I’m sorry, I only understand English. Audiology can arrange an interpreter if you ask when you book.",
    ask: [["How to ask for an interpreter", "access"], ["Contact audiology", "speak"]],
  },

  // Out of scope
  outTinnitus: {
    text: "I can’t help with tinnitus, which is ringing, buzzing or humming in your ears. It is not usually serious, but see your GP if you have it often or it bothers you.",
    note: "Call 999 if it started after a head injury, or if you also have sudden hearing loss, a weak face or a spinning feeling. If it beats in time with your pulse, ask for an urgent GP appointment.",
    links: [["Call Tinnitus UK 0800 018 0527", "tel:08000180527"]],
    ask: [["It’s only in one ear", "outTinnitusOne"], ["It beats like a pulse", "outTinnitusPulse"], ["The noise comes from my hearing aid", "noise"]],
    sources: ["nhsTinnitus"],
  },
  outTinnitusPulse: {
    text: "Please ask your GP for an urgent appointment. The NHS says noise in your ears that beats in time with your pulse should be checked soon.",
    note: "Call 999 if it started after a head injury, or if you also have sudden hearing loss, a weak face or a spinning feeling.",
    sources: ["nhsTinnitus"],
  },
  outTinnitusOne: {
    text: "Please see your GP about ringing or noise in only one ear, even if it doesn’t bother you.",
    note: "If it beats in time with your pulse, ask for an urgent appointment. Call 999 if it started after a head injury, or if you also have sudden hearing loss, a weak face or a spinning feeling.",
    ask: [["The noise comes from my hearing aid", "noise"]],
    sources: ["rnidTinnitus", "nhsTinnitus"],
  },
  outImplant: {
    text: "I only know about NHS hearing aids that sit behind the ear. Please ask the hospital team who look after your implant or bone anchored hearing aid.",
    note: "If you are wondering whether an implant could help you, ask your audiologist.",
    links: [["Read about implants on the NHS website", "https://www.nhs.uk/tests-and-treatments/hearing-aids-and-implants/"]],
    sources: ["nhsAids"],
  },
  outChild: {
    text: "Is this for a child, or for an adult?",
    ask: [["A child under 18", "outChildHelp"], ["An adult", "carers"]],
  },
  outChildHelp: {
    text: "I can only help with adults’ hearing aids. Please ask your child’s audiology team, or the National Deaf Children’s Society.",
    note: "If a child has sudden hearing loss, earache or discharge, ask for an urgent GP appointment or call 111.",
    links: [["National Deaf Children’s Society", "https://www.ndcs.org.uk/"]],
    sources: ["nhsAids", "nhsTests"],
  },
  outPrivate: {
    text: "I can’t compare private hearing aids. NHS hearing aids are free, on a long-term loan. So are their batteries, repairs and follow-ups.",
    note: "The NHS says private aids can cost from £500 to £3,500 or more each. If you already have them, contact the company that supplied them.",
    ask: [["How to get NHS hearing aids", "outTest"]],
    sources: ["nhsAids"],
  },
  outTest: {
    text: "I can’t test your hearing, but hearing tests are free on the NHS.",
    list: [
      "If you have NHS hearing aids, call audiology. They suggest a check every 3 years, or sooner if your hearing has changed.",
      "If you don’t have hearing aids, ask your GP to refer you.",
    ],
    note: "If your hearing has got worse over a few days or weeks, call NHS 111 today.",
    ask: [["Contact audiology", "speak"], ["Waiting times and choice", "outWait"]],
    sources: ["nhsTests", "trust"],
  },
  outWait: {
    text: "I can’t see waiting times. Your GP surgery or audiology can tell you.",
    list: [
      "If your GP refers you, you can usually choose which hospital or service you go to. Ask them who has the shortest wait.",
      "In Sussex, people over 55 with age-related hearing loss may be able to choose from a list of free NHS providers. Your GP decides which type of service you need.",
    ],
    ask: [["Contact audiology", "speak"]],
    sources: ["nhsChoice", "adultHearing"],
  },
  outArea: {
    text: "I only know drop-ins and contacts in Sussex. Please contact the audiology service that gave you your hearing aids.",
    links: [["Find local support from RNID", "https://rnid.org.uk/information-and-support/local-support-services/"]],
    sources: ["trust", "nhsAids"],
  },
  outMood: {
    text: "I’m sorry to hear that. Most people feel low or lonely sometimes, and support is there.",
    list: [
      "Talk to someone you trust, or your GP. A GP may know of local groups you could join.",
      "RNID supports people with hearing loss.",
    ],
    links: [["Call RNID 0808 808 0123", "tel:08088080123"]],
    note: "If you’re struggling to cope, you can also call Samaritans on 116 123.",
    ask: [["Getting used to hearing aids", "adjust"]],
    sources: ["nhsMood", "nhsLonely"],
  },
  outMedical: {
    text: "I can only help with hearing aids, so I can’t advise on other health problems. Please ask a pharmacist or your GP.",
    note: "If you need help today, call NHS 111. In an emergency, call 999.",
    links: [["Call 111", "tel:111"]],
  },
  outChat: {
    text: "I can’t help with that one, I’m afraid. I only know about NHS hearing aids.",
    ask: [["See what I can help with", "menu"]],
  },

  hello: { text: "Hello! What can I help you with? Choose one, or type your question.", ask: TOPICS },
  thanks: { text: "You’re welcome. I’m here if you need anything else." },
  // "Did you mean" buttons are added when a topic is close. See nearest() in spelling.js.
  unknown: {
    text: "I’m sorry, I don’t know that one. I can only help with NHS hearing aids.",
    ask: [["See what I can help with", "menu"], ["Need a person?", "speak"]],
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
    .replace(/\b(ear[\s-]?)?mou?ld(s?)\b/g, "mould$2")
    .replace(/\s+/g, " ");
}

const LOW_MOOD = /\b(depress\w*|lonely|loneliness)\b|^(?!.*\b(aid|wear\w*|them)\b).*\b(anxious|anxiety)\b|\bfeel(ing)? (very |so |really |a bit )?(low|down|sad|hopeless|isolated|miserable|alone|cut off|left out)\b|\b(miserable|low mood|cut off from)\b/;

// Safety check. Runs before anything else.
function redFlag(q) {
  if (/\b(suicid\w*|kill(ing)? myself|end(ing)? (my life|it all)|take my (own )?life|(harm|hurt)(ing)? myself|self[\s-]harm\w*|better off dead)\b|\bi('m| am)? (just )?(want|going) to die\b|\b(don't|not) want to (live|be alive|be here|wake up)\b|\bgiv(e|ing) up on life\b|\bno (point|reason) (in |to )?(living|live|going on)\b|\b(wish i (was|were)|rather be) dead\b|(\bnot|n't) worth living\b|\b(can't|cannot) go on\b(?! (wearing|using|holiday|the|a|my))/.test(q)) return "crisis";
  if (/\bchest (pain|pains|hurts)|\bpain in my chest\b|\b(can't|cannot|struggling to|hard to) breathe?\b|\bnot breathing\b|\bhaving a (stroke|heart attack)\b|\bsigns of (a )?stroke\b|\bunconscious\b|\bchoking\b|\boverdose|\bthink\b.*\bstroke\b|\b(speech|words?)\b.*\bslurr(ed|ing)\b|\bslurring\b|\bface\b.*\b(droop\w*|weak|weakness|numb)\b|\bfacial (weakness|droop\w*)\b/.test(q)) return "emergency";
  if (/\bcollapsed\b/.test(q) && !/tube|dome|mould|\baid\b/.test(q)) return "emergency";
  if (/\b(arms?|legs?|side of (my|her|his) body)\b.*\b(numb|weak|weakness)\b|\b(can't|cannot) (speak|talk) properly\b/.test(q)) return "emergency";
  // The NHS says ringing in the ears with any of these needs 999 or A&E.
  if (/\bringing\b|\btinn?[ie]t/.test(q) && /\b(hit|banged|bumped|knocked|injur\w*)\b.*\bhead\b|\bhead injury\b|\bsudden(ly)?\b.*\b(hearing loss|deaf|lost|can't hear)\b|\b(spinning|vertigo)\b/.test(q)) return "emergency";
  // A battery in an ear or nose is as urgent as one that has been swallowed.
  const loose = /\bbatter\w*\b.*\b(up|in|inside|into|down) ((my|the|his|her|their|your|one|a|someone's) )?(\w+'s )?(left |right )?(nose|nostrils?|ears?)\b(?! ?(aid|mould|piece))/;
  if (/\bbatter/.test(q) && /\b(nose|nostrils?)\b/.test(q)) return "batteryInside";
  if (loose.test(q) && !/\b(flat|dead|dies|died|runs?|ran|lasts?|low|when|while|how)\b/.test(q)) {
    return /\b(stuck|lodged|jammed|trapped|push\w*|shoved|stuffed|poked|fell|fallen|(gone|went|got|put a) )/.test(q) ? "batteryInside" : "checkBattery";
  }
  if (/swallow|\bate\b|\beaten\b/.test(q) && /batter/.test(q)) return "swallowed";

  // Something stuck in the ear comes before pain, because the advice is specific.
  if (/\b(can't|cannot|couldn't) (get|pull|take) (the |my )?(dome|tip)\b.*\bout\b|\b(can't|cannot|couldn't) get it out of (my|her|his|their) ear\b/.test(q)) return "domeStuck";
  const inEar = /\b(stuck|lodged|jammed|trapped|stayed|still|lost|(is|was|been|got|dome|tip|bit|piece|part) left|(come|came|fell|fallen|broke|broken) (off|away))\b.*\b(in|inside|down) ((my|the|his|her|their|your|one|a) )?(left |right )?ears?( canals?)?\b(?! ?mould)/;
  const wax = /\bwax\b/.test(q) && !/guard|filter|dome|\btip\b/.test(q);
  if (inEar.test(q) && !wax && /domes?\b|\btips?\b|\bbit\b|piece|part|rubber|tube|filter|guard|stuck|lodged|jammed|trapped/.test(q)) return "domeStuck";

  // Ignore symptoms the person says they do not have, such as "no pain".
  const s = q.replace(/\b(no|not|without|isn't|doesn't|don't have|never)( any| have| really)?( ear)? (pain|painful|hurt|hurts|hurting|bleeding|discharge|dizzy|dizziness|swollen|swelling|fever|infected|infection)\b/g, "");
  if (/\bhurt(s|ing)? (my|his|her|their) (confidence|feelings|pride)\b/.test(q) && !/\bears?\b|\bhead\b/.test(q)) return null;
  const aboutAid = /\baid\b|mould|dome|\btip\b|batter|\bwear|\bthem\b|put (it|them) in/.test(s);

  // Pain somewhere else is outside what Hannah covers.
  const elsewhere = /\b(back|knees?|hips?|legs?|foot|feet|arms?|hands?|wrists?|fingers?|shoulders?|neck|stomach|tummy|tooth|teeth|throat|nose|eyes?|head|jaw|elbows?)\b/.test(s) && !/\bears?\b/.test(s) && !aboutAid;
  if (elsewhere && /\b(pain|pains|painful|hurts?|hurting|sore|aches?|aching|itchy|swollen)\b/.test(s)) return "outMedical";

  if (/\b(bleed|bleeding|bleeds|blood(?! (pressure|tests?|sugar|thinn))|pus|dizzy|dizziness|vertigo|vestibular)\b/.test(s)) return "urgent";
  if (/\b(spinning|giddy|light[\s-]?headed)\b|\b(lost|losing|loses?|loss of|off|poor|bad|no) (my |her |his )?balance\b|\bunsteady\b/.test(s)) return "urgent";
  if (/\b(poked|stabbed|jabbed|punctured|injured|scratched|cut|banged|hit|caught)\b.*\bear( ?drum)?\b|\bear( ?drum)?\b.*\b(poked|stabbed|jabbed|punctured|injured|scratched)\b|\b(cotton bud|q[\s-]?tip|hair ?(pin|grip))\b.*\btoo far\b/.test(s) && !aboutAid) return "earInjury";
  if (/\b(burst|perforated|ruptured)\b.*\bear ?drum\b|\bear ?drum\b.*\b(burst|perforated|ruptured)\b/.test(s) && !/\b(drops?|oil|had|years?|before|once|history|old|microsuction|syring\w*|wear)\b/.test(s)) return "earInjury";
  if (/\bear(s|ache)?\b/.test(s) && !/\bbatter|\btub(e|es|ing)\b|\bmould/.test(s)) {
    const asking = /\b(causes?|causing|used to|years? ago|last year|prevent|avoid|risk)\b/.test(s);
    if (/\binfect\w*\b/.test(s) && !asking) return "infection";
    if (/\b(swollen|swelling|swelled|swells|puffy|inflamed|fever\w*|high temperature|shivery|mastoid\w*)\b/.test(s)) return "infection";
    if (/\b(red|redness)\b/.test(s) && /\b(hot|warm|burning|spread\w*)\b/.test(s) || /\bbehind (my|the|his|her) (left |right )?ears?\b.*\b(hot|lump\w*)\b|\blump\w*\b.*\bbehind\b/.test(s)) return "infection";
  }
  if (/\bears?\b.*\b(leak\w*|ooz\w*|weeping)\b|\bfluid (from|coming|in)\b.*\bears?\b/.test(s) && !/batter|tube|mould/.test(s)) return "urgent";
  if (/\bears?\b.*\bsmell\w*|\bsmelly ears?\b/.test(s) && !/aid|mould|dome|tube/.test(s)) return "urgent";
  if (/\b(stuff|liquid|fluid|water|gunk|goo)\b.*\b(out of|from) (my|her|his|the) (left |right )?ears?\b(?! ?mould)|\bears?\b.*\bthrobb|\bthrobbing\b.*\bears?\b/.test(s) && !/\b(keep|stop|get|getting)\b.*\bwater\b/.test(s)) return "urgent";
  if (/\bdischarge\b/.test(s) && !/batter/.test(s)) return "urgent";
  if (/\b(pain|pains|painful|hurt|hurts|hurting|earache|ear ache)\b|\b(ears?|jaw)\b.*\b(aches?|aching)\b/.test(s)) return aboutAid ? "checkPain" : "urgent";
  if (/\bsudden(ly)?\b/.test(s) && /\b(hear|hearing|deaf|deafness|ears?|loss)\b/.test(s)) return aboutAid ? "checkHearing" : "urgent";
  if (/\bhearing\b.*\bworse\b.*\b(days?|weeks?)\b/.test(s)) return aboutAid ? "checkHearing" : "urgent";
  if (/\b(overnight|woke up|(since|from) (yesterday|this morning|last night|today))\b/.test(s) && /\b(hearing|deaf)\b|\b(can't|cannot|couldn't) hear\b/.test(s)) return aboutAid ? "checkHearing" : "urgent";
  if (LOW_MOOD.test(s)) return null;
  // Slow changes need a hearing test, not 111, so Hannah asks how fast it was.
  if (/\bhearing\b.*\b(went|worse|worsening|deteriorat\w*|fading|gone|going|disappeared|dropped)\b|\b(gone|going) deaf\b|\bworse hearing\b|\bdeaf in (one|my|both|the)\b|\bears?\b.*\b(worse than|got worse|getting worse)\b/.test(s)) return "checkHearing";
  if (/\b(lost|losing|lose)\b.{0,16}\bhearing\b(?! (test|check|appointment))/.test(s)) return "checkHearing"; // not "lost my hearing aid"
  if (/\b(can't|cannot|can not) hear\b.*\b(today|yesterday|this morning|overnight)\b/.test(s)) return "checkHearing";
  return null;
}

// Someone asking for another person, such as "my mum" with "her" or "help".
const FAMILY = "\\b(mums?|mam|mom|mother|dad|father|parents?|husband|wife|partner|nan|nana|gran|granny|grandma|grandad|grandpa|grandmother|grandfather|aunt|uncle|friend|neighbour|sister|brother|boyfriend|girlfriend|hubby|other half|relative|resident)s?\\b";
const forFamily = (words) => new RegExp("^(?=.*" + FAMILY + ")(?=.*(" + words + "))");

// The first match wins, so the order matters.
const POSTCODE = "\\b[a-z]{1,2}\\d[a-z\\d]? ?\\d[a-z]{2}\\b";
const CHILD = "\\b(child|children|toddler|baby|newborn|kids?|son|daughter|grandson|granddaughter|grandchild)\\b";

const ELSEWHERE = "london|leeds|manchester|birmingham|liverpool|sheffield|bristol|newcastle|nottingham|leicester|southampton|portsmouth|norwich|glasgow|edinburgh|cardiff|belfast|scotland|wales|northern ireland|kent|surrey|essex";
// A question about where to go or where they live, or just the name of the place
const aboutPlace = (towns) => `^(?=.*\\b(${towns})\\b).*\\b(where|nearest|closest|near|live|lives|living|moved|postcode|drop[\\s-]?ins?|walk[\\s-]?in|(can|could|do) (i|we) (get|collect)|collect|pick up)\\b` +
  `|^\\W*(i'm |i am |we're |in |near |from |at |around |the )*(${towns})( please)?\\W*(in )?((east |west )?sussex|uk|england)?\\W*$`;

const PLACES = /\b(restaurants?|pubs?|caf[eé]s?|bars?|canteen|bingo|part(y|ies)|weddings?|crowds?|crowded|groups?|supermarkets?|gatherings?|meetings?|social club)\b|\b(family|big|christmas|sunday) (meals?|dinners?|lunch(es)?)\b|\b(dinner|lunch) table\b|\b(noisy|loud|busy|crowded) (places?|areas?|rooms?|environments?|surroundings|situations?|shops?|streets?|house|home|office|kitchen)\b|\bsocial (situations?|events?|occasions?)\b|\b(lots of|several|many|more than one|two) people\b|\beveryone('s| is)? (talks|talking|speaks|speaking)\b|\b(talk|talking|speak|speaking) at (once|the same time)\b|\bbackground (noise|sounds?|music|chatter)\b|\bover the noise\b/;
const EVERYDAY = "kettle|\\btaps\\b|\\b(the|a|running|kitchen|bath) tap\\b|running water|water running|footsteps|cutlery|crockery|\\b(dishes|plates|pans|cups|spoons)\\b|\\b(news)?paper\\b|carrier bag|plastic bag|crisp packet|rustl|clatter|\\btraffic\\b|doors? (slam|bang|clos)|slamming|\\bclock\\b|ticking|\\bbirds?\\b|birdsong|\\bflush|\\bfridge\\b|hoover|vacuum|jangl|\\bkeys\\b";
const HARSH = "horrible|horrid|awful|terrible|dreadful|nasty|unbearable|unpleasant|harsh|sharp|shrill|strange|odd|weird|funny|robot\\w*|metallic|tinny|unnatural|artificial|wrong|irritat\\w*|annoying|overpowering|deafening|loud|distorted";

const RULES = [
  ["outTest", /^\W*(i (need|want|would like)|i'd like|(can|could) i (get|have)|get|getting) (a |an |some )?aid\W*$/],
  // The most natural thing to type when stuck.
  ["menu", /^\W*(please |can you |could you |will you |i need |need |i want |i'd like |get |show |show me )*(the |some |a |your |my |any )*(help|helps|assistance|menu|start|begin|topics?|options?|list|home|main menu|start again|start over|go back|back|aid|nhs aid|hearing|hearing loss|question|info|information|advice|support)( me| please| needed| with (my |the |an? )?aid| menu| page| list| now)*\W*$|^\W*what can i (ask|do)( here| you)?( about)?\W*$|\bwhat can you (do|help)\b|\bwhat (do|can) you (do|know|help)( me)?( with| about)?\W*$|\bwhat topics\b/],
  ["menu", /^\W*((i'm |i am |i feel )?(a bit |so |really |very )?(stuck|confused|unsure|not sure)|(i'm|i am|i feel) (a bit |so |really |very )?lost)\W*$|^\W*what (do|should|can) i do( now| next| here)?\W*$|\b(don't know|not sure|no idea|unsure) (what|how) (to|i should|i can) (type|ask|say|write)\b|\b(don't know|not sure|no idea|unsure) what to do( (about|with) (my |the )?aid)?\W*$|\bhow does this work\W*$/],
  ["ageLoss", /presb[yi]c[uo]sis|presbyacusis|\bage[\s-]related\b|\b(what is|what causes|why do i have|cause of|is there a cure for|will .*\b(cure|fix|restore)) (my |the )?hearing\b|\bcure\b.*\bhearing\b|\bhearing loss\b.*\bage\b/],
  ["onoff", /^(?!.*\b(won't|doesn't|isn't|can't get|not|loop|bluetooth|tv|telly|phone|battery|compatib\w*|mode|captions|subtitles)\b).*\b(turn|switch) (it |them |my aid |the aid |aid )?(on|off)\b(?! and)/],
  // About Hannah, and topics she does not cover. These come before everyday words such as "buzzing" or "wax".
  ["about", /\b(are|r) (you|u) (a |an )?(real|human|robot|bot|ai|person|computer|machine|chatgpt|nurse|doctor|audiologist)\b|\bchat ?gpt\b|\bartificial intelligence\b|\b(is|am i talking to) (this|it|she|hannah)? ?(a |an )?(real|human|robot|bot|ai|computer|machine|chatbot)\b|\b(use|using) ai\b|\bwho (are|made) you\b|\bhow do you work[?.! ]*$/],
  ["privacy", /\b(delete|erase|remove|clear|wipe) (all )?(of )?(my|the) (data|information|details|feedback|comments?|ratings?)\b|\b(privacy|gdpr|data protection|confidential\w*|personal (data|information|details))\b|\b(is|are) (this|it|my chats?|my messages?|our chat|the chat|my questions?|my answers?) (private|safe|secure|recorded|saved|stored|kept|being recorded)\b(?! or nhs)|\bwhere (does|do|is|are|will)\b.*\b(chats?|voice|messages?|recordings?|questions?|data|information|words)\b.*\b(go|going|stored|kept|saved|sent)\b|\b(do|does|are|is|can|who|will)\b.*\b(record(s|ing|ed)?|sav(e|es|ing)|stor(e|es|ing)|shar(e|es|ing)|sell|see|read)\b.*\b(my|our|the|this) (own )?(voice|chats?|messages?|data|conversations?|information|questions?|typing)\b|\brecord(s|ing|ed)? (me|my voice)\b|\banonymous\b|\bwho can (see|read|hear) (this|me|my|what)\b|\bis my (information|data|voice|chat)\b.*\b(safe|private|secure)\b|\b(does|is|do|can) (anyone|anybody|someone|people|you|hannah)\b.*\blisten(s|ing)? (in|to (me|my voice|this|what))\b/],
  ["complain", /\b(make|file|put in|have|raise|lodge) (a |an )?(formal |official )?complaint\b|\bcomplaints? (about|procedure|department|team|form)\b|\b(how|where|who|want|like|wish|need)\b.*\bcomplain\b|\bcomplain (to|about) (the |my )?(audiolog\w*|hospital|service|staff|clinic|nhs|trust|care|treatment)\b|^\W*(complain|complaints?)\W*$|\bpals\b(?! and)|\b(unhappy|not happy|dissatisfied|upset|angry) (with|about) (the |my |your |their )?(audiolog\w*|service|hospital|care|clinic|treatment|staff)\b|\b(rude|unhelpful) (staff|audiologist|receptionist|nurse)\b|\b(staff|audiologist|receptionist)\b.*\b(rude|unhelpful)\b/],
  ["feedback", /^(?!.*\b(aid|they|it|them|noise|whistl\w*|squeal\w*)\b).*(\b(leave|give|send|provide|share)\b.*\b(feedback|review|comments?|rating)\b|\bfeedback (form|about|on|for) (the |this |your )?(service|website|site|hannah|hearwell|audiology|hospital|you|app|chatbot|staff|clinic)\b|\bsurvey\b)/],
  ["clear", /^\W*(please |can you |could you |will you |can i |how do i |how can i |how to |i want to |i'd like to |i need to )*(clear|delete|erase|wipe|remove|reset|restart|get rid of)( (all|of|the|my|this|our|old|previous))* (chats?|chat history|messages?|conversations?|history|screen)( please| now)*\W*$|^\W*clear\W*$|^\W*(please |can (i|we) |i want to |i'd like to )*(start |begin |have )?(a )?(new|fresh) (chat|conversation)\W*$/],
  ["rate", /\brate (you|this|hannah|hearwell|the (site|website|chat))\b/],
  ["access", /\b(text )?relay\b|\bminicom\b|\btextphone\b|\b(bsl|sign language|interpreters?|interpreting|translators?)\b|\blarge print\b|\beasy read\b|\bbraille\b|\b(email|write to|text) (me|us)\b|\bemail\b.*\binstead\b|\b(letters?|appointments?)\b.*\bby (email|text|post)\b|\b(can't|cannot|hard to|struggle to|don't like|hate) (use|using|speak on|speaking on|talk on|talking on|make|making)\b.*\b(phone|telephone|calls?)\b.*\b(audiolog\w*|hospital|clinic|appointment|book)\b/],
  ["language", /\b(another|other|different|first|second|native|my) languages?\b|\btranslat\w*|\b(don't|doesn't|can't|not) (speak|understand|read) (much |good |any )?english\b|\b(speak|understand|talk|in|into|read)\b.*\b(polish|urdu|punjabi|bengali|sylheti|arabic|french|spanish|portuguese|italian|romanian|turkish|chinese|cantonese|mandarin|gujarati|hindi|tamil|farsi|persian|ukrainian|russian|german|welsh|somali|greek|hungarian|lithuanian|albanian|kurdish)\b/],
  ["display", /\b(bigger|larger|large|increase|enlarge|zoom|magnify)\b.*\b(text|writing|letters|words|font|print|screen|page|type)\b|\b(text|writing|font|words|print|screen|letters|page)\b.*\b(bigger|larger|too small|small|tiny|zoom|enlarge)\b|\bzoom in\b|^\W*((can|could) you )?make (it|this|that|everything) (bigger|larger)\W*$|\bfont size\b|\b(can't|cannot|hard to|struggle to|difficult to) (read|see) (this|the (screen|text|writing|words|page)|your (writing|text|words))\b/],

  // Noise in one ear, or in time with a pulse, needs a GP even if it is not a bother.
  ["outTinnitusPulse", /^(?!.*\baid\b).*(\b(heart ?beat|pulse|pulsing|pulsating|pulsatile|thumping|beating)\b.*\b(ears?|head|tinn?[ie]t\w*)\b|\b(tinn?[ie]t\w*|ringing|noise|sound)\b.*\b(pulse|pulsing|pulsating|pulsatile|heart ?beat|beats?\b.*\bheart)\b)/],
  ["outTinnitusOne", /^(?!.*\b(aid|both|phone|bell)\b)(?=.*\b(one|left|right) (ear|side)\b).*(\bringing\b|\btinn?[ie]t|\b(buzz\w*|humm?\w*|hiss\w*|whoosh\w*|rushing|noises?) in (my|the|one|just one|only one) )/],
  ["outTinnitus", /\b(heart ?beat|pulse|pulsing|pulsating|thumping)\b.*\b(ears?|head)\b|\btinn?[ie]t[iu]s\b|^(?!.*\b(phone|telephone|bell|doorbell)\b)(?!.*\baid\b.*\b(make|makes|making|is|keeps) (a |an )?(\w+ )?ringing)(?!.*\bno ringing\b).*\bringing\b|\b(buzz\w*|humm?\w*|hiss\w*|whoosh\w*|rushing|nois\w*|sounds?) in (my|the|both|one|her|his) (left |right |own )?(ears?|head)\b/],
  ["outImplant", /cochlear|\bimplants?\b|\bbaha\b|bone[\s-]?anchored|bone[\s-]?conduct/],
  ["outChild", new RegExp("^(?!.*\\bmy aid)(?=.*" + CHILD + "('s)?( \\w+)? (has|have|needs?|wears?|lost|is|got|hates?|won't|doesn't|can't|aid|hearing)\\b|.*\\bfor (a|my|our) (\\w+ )?" + CHILD + ").*\\b(aid|deaf|hearing|hear)\\b")],
  ["waxVisit", /^(?!.*\b(where|who|gp|doctor|nurse|pharmacist|hook|guards?|filters?|aid|tubes?|moulds?|domes?)\b).*(\bmicro[\s-]?suction|\bsyring\w*|\birrigat\w*|\b(olive oil|drops)\b.*\b(appointment|visit|clinic)\b|\bwax\b.*\b(remov(al|ed)|appointment|clinic|taken out)\b|\bear[\s-]?(care|cleaning) (appointment|clinic)\b)/],
  ["earwax", /\b(use|using|put|try|need)\b.*\bdrops\b|\bear ?drops?\b|\bolive oil\b|\bbicarb|\bear ?candles?\b|microsuction|syring|irrigat|\bdrops?\b.*\bwax\b|\bwax\b.*\bdrops?\b/],
  ["earwax", /^(?!.*\b(aid|tubes?|tubing|domes?|moulds?|tips?|filters?|guards?)\b).*(\bear ?wax\b|\bears?\b.*\bwax(y|ed)\b|\bwaxy ears?\b|\b(doctor|gp|nurse|audiologist)\b.*\bwax\b|\bcotton (buds?|wool)\b|\bears?\b.*\b(full of|blocked with|clogged)\b.*\bwax\b|\bwax\b.*\b(in|from|out of|inside) (my|her|his|the|your|both) (left |right )?ears?\b|\bwax\b.*\b(gp|doctor|nurse|pharmacist|chemist|removal|build[\s-]?up)\b|\b(clean|cleaning|unblock|wash) (out )?my ears?\b|\bblocked ears?\b|\bears? (is|are|feels?) (all |very |really |still |so )?blocked\b(?!.*\b(speak|talk)))/],
  ["outWait", /\bright to choose\b|\bwaiting (list|time)s?\b(?!.*\brepair)|\bnhs (audiology )?wait\b|\bhow long('s| is| are|'ll| will)\b(?!.*\brepair).*\bwait(s|ing)?\b|\bhow long\b.*\bwait\b.*\b(audiolog\w*|appointment|test|nhs|referral|aid)\b|\b(choose|change|switch|pick) (my |a |the |which |another |different )*(hospital|provider|clinic|audiologist|audiology)\b|\b(go to|use) (a |an )?(different|another|other) (hospital|provider|clinic|audiologist|audiology)\b/],
  ["outTest", /\bhearing (test|tests|check|assessment|tested|checked)\b|\btest my hearing\b|\breassess|\breferr(al|ed)\b|\bwaiting (list|time)s?\b(?!.*\brepair)|\b(i|we|she|he|mum|mom|mother|dad|father|husband|wife) (now |also )?needs? (a |an |some )?aid\b(?! \w)|\bdo i need (a |an |some )?(new )?aid\b|\b(how|where) (do|can) (i|we|you) get (a |an |some |my )?(new |nhs |free )?aid\b(?!.*\bin\b)|\bneed (a |some )?new aid\b|\b(think|if) i need (a |an |some )?aid\b(?! \w)/],
  ["followup", /\b(seen|see (me|someone|somebody|you|him|her|them)|come in|go in|go back|fit me in)\b.*\b(earlier|sooner|early|quicker|before my)\b|\b(earlier|sooner|early|quicker|bring forward|brought forward)\b.*\b(appointment|follow[\s-]?up|review|visit|check[\s-]?up)\b|\b(appointment|follow[\s-]?up|review)\b.*\b(earlier|sooner|forward)\b|\b(can't|cannot|don't want to|do i have to) wait\b.*\b(appointment|follow[\s-]?up|review)\b|\b(adjust|change|alter|tweak|check)\w*\b.*\bsettings?\b|\bsettings?\b.*\b(adjust|chang|alter|wrong|right)\w*|\badjustments?\b(?! (period|time))|\badjust(ed|ing)? (my |the |these |those )?aid\b|\btweak|\bhow many (visits|appointments)\b|\b(re-?tun|re-?programm?|fine[\s-]?tun)\w*|\b(aid|they|them|it) (adjusted|readjusted)\b/],
  ["homeVisit", /\bhome visits?\b|\bhouse ?bound\b|\bbed ?bound\b|\bvisit (me|us|him|her|them|my \w+)\b|\b(come|came|coming|visit|see (me|us|him|her)) (out )?(to |at )?(my |our |the |her |his )?(house|home)\b|\b(can't|cannot|unable to|struggle to|hard to|difficult to) (get|travel) (to|there|into)\b(?!.*\b(used|sleep|grips|work|fit|stay)\b)|\b(can't|cannot|unable to) (leave|get out of) (the |my |her |his )?(house|home)\b|\b(hospital|patient) transport\b|\btransport (to|for)\b|\b(can't|don't|no longer) drive\b/],
  ["behalf", /\b(on )?behalf\b|\b(power of attorney|lpa|next of kin|proxy)\b|\b(give|have|need|without|got|her|his|their|my) (\w+ )?(permission|consent)\b|\bspeak (up )?for (her|him|them|my \w+)\b|\bcan (my|our|a) \w+ (collect|pick up|fetch|ring|call|phone|book|speak|talk)\b|\b(someone|somebody|anyone) else\b.*\b(collect|pick up|fetch|ring|call|book)\b/],
  ["behalf", /\b(i|we)( need to| want to| also| just)? (book|make|arrange|cancel|change|collect|pick up|fetch|order|phone|ring|call|email|contact|speak to|talk to)\b.*\bfor (my|him|her|them|the|a) ?(mums?|mam|mom|mother|dad|father|parents?|husband|wife|partner|nan|nana|gran|granny|grandma|grandad|grandpa|aunt|uncle|friend|neighbour|sister|brother|son|daughter|relative|resident)?\b(?<=(him|her|them|mums?|mam|mom|mother|dad|father|parents?|husband|wife|partner|nan|nana|gran|granny|grandma|grandad|grandpa|aunt|uncle|friend|neighbour|sister|brother|son|daughter|relative|resident))/],
  ["behalf", forFamily("\\b(collect|pick up|fetch)\\b.*\\b(batter|aid|for me)")],
  ["appointment", /^(?!.*\brepair).*(\b(cancel|change|move|rearrange|reschedule|missed|miss|forgot|confirm)\b.*\bappointments?\b|\b(when|what time|where) is my\b.*\b(appointment|follow[\s-]?up)\b|\bmy (results|records|audiogram)\b)/],

  // Places. Local postcodes get the drop-ins.
  // A postcode, or a town in a question about where to go or where they live. Later,
  // a town on its own is enough, but not before a problem: "it broke in Hove" is a repair.
  ...AREAS.map(([id, , towns, codes]) => [id, new RegExp(`\\b(${codes}) ?(\\d[a-z]{2})?\\b|` + aboutPlace(towns))]),
  ["outArea", new RegExp(POSTCODE + "|\\b(live|living) (in|near) (?!(sussex|a|an|the|my|sheltered|constant)\\b)[a-z]+|\\b(different|another|other) (trust|hospital|area|county)\\b|" + aboutPlace(ELSEWHERE))],
  ["dropin", /\bdrop[\s-]?ins?\b|\bwalk[\s-]?in\b|\bnearest\b|\bclosest\b|\bnear (to )?(me|here)\b|\bwhere (can|do|should) i go\b|\bsussex\b|\bmy (location|area|town|postcode)\b|\bnearby\b|\blocal (service|clinic|support|help|centre|places?)\b/],

  ["outMedical", /\b(cause[sd]?|prevent\w*|risk|link\w*|leads? to|get|getting|stop|delay)\b (of |to |me |with |me from )?(getting )?(dementia|alzheimer\w*)\b/],
  ["dementiaCare", /\bdementia\b|\balzheimer/],
  ["dementiaCare", forFamily("\\b(hid(es|ing|e)?|throw(s|ing)|flush(es|ing)?)\\b.*\\b(them|it|hers?|his|the|aid)\\b|\\b(pull(s|ing)?|keeps? taking|always takes?|rip(s|ping)?) (them|it|her aid|his aid|hers|his) (out|off)\\b")],
  ["carerWear", forFamily("\\b(won't|refus|hates?|(doesn't|don't|not|never|stopped|stop) (want to |like to |like )?(wear|use|using)|gave up|given up|giving up|(get|encourag|persuad|convinc|remind|make|making)\\w*\\b.*\\b(wear|use (a |the |his |her |their )?(aid|them))\\b)")],
  ["talk", forFamily("\\b(talk|speak|communicat)\\w* (to|with) (my|a|an|the|him|her|them)\\b")],
  ["talk", /\b(someone|somebody|a person|people)\b.*\b(hard of hearing|deaf|with (a )?hearing loss)\b|\bliving with\b.*\b(deaf\w*|hard of hearing|hearing loss)\b/],
  ["carerWear", /\b(won't|doesn't|refus\w* to|not) admit\b|\bin denial\b/],
  ["talk", /^(?!.*\b(people|others)\b).*\b(can't|cannot|don't|doesn't|do|does) (always |ever )?hear me\b(?!.*\bpeople\b)|\bnever hears me\b|\b(communicat\w*|(talk|speak)(ing)? (to|with) (someone|people|a person) (with|who))\b/],
  ["carers", forFamily("\\b(put|putting|insert|inserting|get|getting)\\b(?!.*batter).*\\bin\\b")],
  ["products", /\bhair ?(spray|dye|gel|mousse|wax|products?|lacquer|colou?r\w*|oil)\b|\b(dye|dyeing|colou?r|perm) (my )?hair\b|\bhair (dyed|colou?red|permed|done|cut)\b|\bperfume|\baftershave|\bsun ?(cream|screen|tan lotion|block)\b|\bsuntan|\bmake-?up\b|\band make up\b|\bmake up (on|remover)\b|\b(face|hand|skin|body) cream\b|\blotions?\b|\bdeodorant|\bcosmetics?\b|\b(insect|bug|midge) (repellent|spray)|\bhairdresser\w*|\bhaircut\b|\bbarbers?\b/],
  ["moisture", /^(?!.*\b(tubes?|tubing)\b).*(\bhumid\w*|\bdehumidif\w*|\bdamp(ness)?\b(?! (cloth|tissue|wipe))|\bdry(ing)? (aid )?(capsules?|beads?|pots?|kits?|crystals?|box|jar)\b|\bdesiccant|\bsilica\b|\bsweat\w*|\bsteamy?\b(?! room)|\bmoisture\b|\bcondensation\b)/],
  ["wet", /\b(got|gets|getting|is|are|was) (all |very |really |soaking )?wet\b|\bsoaked\b|washing machine|\b(in|into|down) the (toilet|sink|loo|sea)\b|^(?!.*\b(can|should|do|could) i\b).*\b(forgot|forgotten|left|wore|went|got|jumped|walked|still had|accident\w*)\b.*\b(shower|bath|swimming|pool|sea|rain)\b/],
  ["water", /\bshower|\bbath(s|ing)?\b|\bswim|\bpool\b|\brain(s|ed|ing)?\b|waterproof|hair ?spray|hair ?dryer|\bsauna\b|hot tub|\bbeach\b|\bsnorkel|\bsteam\b|\bwash(ing)? (my )?hair\b/],
  ["sleeping", /\bsleep|\b(in|to) bed\b|\bout at night\b/],
  ["glasses", /\b(eye|sun)?glasses\b|\bspecs\b|spectacles|varifocals?|bifocals?|\bmasks?\b/],
  ["exercise", /\bexercis|\bgym\b|\bsports?\b|\bjogging\b|\bsweat|\bcycling\b|\bgolf\b|\byoga\b|\btennis\b|\bdancing\b|\bwork(ing)? out in\b/],
  ["daily", /\bdaily life\b/],
  ["travel", /\bholidays?\b|\bfly(ing)?\b|\bairports?\b|\bflights?\b|\babroad\b|\b(aero)?planes?\b|\btravell?ing\b|\bcruise\b|\b(airport )?security\b|\bscanners?\b|\badapt[eo]rs?\b|\bcustoms\b|\banother country\b|\bcharg\w*\b.*\b(in|on) (spain|france|italy|portugal|greece|turkey|america|the usa|europe|a hotel|a plane)\b|\bmetal detectors?\b/],
  ["wearTime", /^(?!.*\b(both|one|two)\b).*(\bhow (long|often)\b.*\bwear\b|\bwhen (should|do|must|can) i (have to )?wear\b|\bdo i (have|need) to wear\b|\b(should|must) i wear\b)|\bhow many hours\b|\b(a|some|minute|hour|regular|short) (\w+ )?(break|rest)\b(?=.*\b(aid|them|wear\w*|ears?)\b)|\baid break\b|\balways wear(ing)?\b|\bfull[\s-]time\b|\b(wear|wearing)\b.*\b(all day|all the time|each day|every day|a day)\b/],
  ["batteryCard", /\bbattery (book|card)\b/],
  ["buttons", /^(?!.*\b(tv|telly|television|radio|watch\w*|favourite|loop|button (cells?|batter\w*)|t[\s-]programme?)\b).*(\bprogramm?e?s?\b|\b(buttons?|rocker|volume control)\b|\b(quiet|music|noise|restaurant|mute) (mode|setting)\b|\bmut(e|ed|ing)\b|\b(change|switch|different) modes?\b|\bsettings? for (music|noise|noisy|restaurants?|quiet|groups)\b|\bplays? a (tune|jingle|melody)\b|\bturn (the |my |its? )?(volume|sound) down\b)/],
  ["beep", /\bbeep/],
  ["battery", /\bsticker\b/],
  ["leaking", /\bbatter\w*\b.*\b(leak\w*|corro\w*|rust\w*|ooz\w*|fluid|white (powder|stuff)|crust\w*|acid|burst|explod\w*)\b|\b(leak\w*|corro\w*|rust\w*|white (powder|stuff)|acid)\b.*\bbatter\w*|\bcorro(ded|sion)\b/],
  ["recycle", /\brecycl\w*|\bdispos(e|al|ing)\b|\b(throw|throwing|chuck|bin|get rid of|do with|put)\b.*\b(old|used|dead|empty|spent|flat) (aid )?batter\w*|\bbatter\w*\b.*\b(bin|rubbish|throw away|thrown away|get rid)\b|\bthrow (away )?(the |my )?(aid )?batter/],
  ["drawer", /^(?!.*\b(in|into) (a|the|my) drawer\b)(?=.*\b(batter\w*|aid|drawer|latch|little|its|the)\b).*(\b(drawer|compartment|latch|flap|battery (door|cover)|little door)\b.*\b(broken|won't|doesn't|can't|cannot|not|isn't|stuck|jam\w*|brok\w*|snapp\w*|stiff|hard to|loose|forc\w*|hang\w*|off)\b|\b(can't|cannot|won't|stuck|jammed|forc\w*|trouble|hard to)\b.*\b(drawer|latch|compartment|battery door|little door)\b|\bbatter\w* (is |has |has got |got )?(stuck|jammed|wedged)\b|\b(can't|cannot|won't)\b.*\b(get|take|pull) (the |my )?(old )?batter\w* out\b|\bbatter\w*\b.*\b(won't|doesn't) (go in|come out|fit)\b)/],
  ["drain", /batter\w*\b.*\b(deplet\w*|faster|quicker|quickly)\b|batter\w*\b.*\blife\b|\blife\b.*\bbatter|batter.*\b(runs|running|run) (out|down|flat)\b.*\b(fast|quick|quickly|soon|early|always)\b|batter.*\b(runs out|running out|drain\w*|dies|dying|goes flat|going flat|(doesn't|don't|not|won't) last(ing)?)\b|\bhow long\b(?!.*\bcharg).*batter|\b(keep|keeps|always) (changing|running out|needing)\b.*batter|batter.*\bkeeps? (going|running)\b/],
  ["loan", /\b(loan(er|ers|ed|s)?|lend|borrow)\b|\btemporary (aid|one|replacement)\b|\bwarranty\b|\bguaranteed?\b|\bwhile\b.*\b(repair\w*|fix(ed|ing)?|mend(ed|ing)?|away)\b/],
  ["waxGuard", /^(?!.*\b(need (some|more|new|wax|spare)|spares?|order|run out|get (some|more|new|wax))\b).*(\bwax[\s-]?(guards?|filters?|traps?|stops?)\b|\bfilters?\b)/],
  ["slipping", /\bdomes?\b.*\b(too (big|large|small|tiny|loose|tight)|bigger|smaller|wrong size|loose)\b|\b(bigger|smaller|larger) domes?\b|\bdome sizes?\b|\bsize\b.*\bdomes?\b/],
  ["dome", /\b(domes?|soft tip)\b.*\b(off|lost|missing|gone|fell|broke|broken)\b|\b(lost|missing|broke|broken)\b.*\b(domes?|soft tip)\b/],
  ["spares", /\bspares?\b|wax guards?/],
  ["pairing", /\bdisconnect\w*|\blos(e|es|ing)\b.*\b(bluetooth|connection|signal)\b|\bunpair\w*|\b(bluetooth|pair(ing)?|connect(s|ed|ing|ion)?|stream(s|ing)?)\b.*\b(drop\w*|cut\w* out|won't|doesn't|isn't|not|stopped|fail\w*|lost|trouble|problems?|keeps?)\b|\b(won't|can't|cannot|doesn't|not|isn't|trouble|problems?|stopped)\b.*\b(pair(ing)?|connect(s|ed|ing|ion)?|bluetooth|stream(ing)?)\b|\b(bluetooth|settings|my phone|the app)\b.*\b(can't|cannot|won't|doesn't|not) (find|see|show\w*|recognis\w*|detect)\b|\b(can't|cannot|won't|doesn't|isn't|aren't|not) (find|see|show\w*|recognis\w*|detect)\b.*\b(in (the |my |phone )?settings|bluetooth|on my phone|in the app|on the app)\b/],
  ["findAid", /\b(app|tracker|gps|find my)\b.*\b(find|lost|locat\w*|track\w*|missing)\b|\b(find|locate|track)\b.*\b(app|gps|tracker)\b|\bhow (do|can|should) i (find|look for) (my |a |the )?(lost |missing )(aid|one)\b|\bwhere (is|are|did i (put|leave|lose)) my aid\b|\btrack(ing|er)? app\b|\bhelp me (find|look)\b/],
  ["lostCost", /^(?!.*\b(batter\w*|tub(e|es|ing)|domes?|repair\w*|private\w*)\b).*(\binsur\w+|\b(lost|missing|lose|loses)\b.*\b(in|at|on) (the |a |my |his |her )?(\w+ )?(hospital|care home|nursing home|ward)\b|\b(hospital|care home|nursing home|ward)\b.*\b(lost|misplaced|threw)\b|\b(how much|charge[ds]?|costs?|pay|fee|fine)\b.*\b(lost|lose|losing|replac\w*)\b|\b(lost|lose|losing|replac\w*)\b.*\b(how much|charge[ds]?|costs?|pay|fee)\b)/],
  ["lost", /\bthrew (it|them|one|my aid) (away|out)\b|\bthrown (it |them |one |my aid )?(away|out)\b/],
  ["lost", /\b(los(e|es|ing)|misplac\w*|mislay\w*|keep(ing)? track of) (my |your |the |her |his |their |one |a |an )?(aid|them|it|one|hers|his)\b(?! (completely|with))|\b(lost|misplaced|mislaid|missing(?! (words?|what|bits|parts of))|stolen|can't find|cannot find)\b|\bleft (it|them|one|my aid) (on|at|in) (the|a) (bus|train|taxi|hotel|hospital|plane|shop|cafe)\b/],
  ["retube", /\bre-?tub\w*|\bnew tub(e|es|ing)\b|\b(stiff|hard(ened)?(?! to)|yellow\w*|brittle|discolou?red|cloudy|split|cracked|perished|kink\w*|twisted|squashed)\b.*\b(tub(e|es|ing)|elbow|hook)\b|\b(tub(e|es|ing)|elbow|hook)\b.*\b(stiff|hard(ened)?(?! to)|yellow\w*|brittle|discolou?red|cloudy|split|cracked|perished|kink\w*|twisted|squashed|snapped)\b|\bhow often\b.*\btub\w*|\b(change|replace|swap|need)\w*\b.*\btub(e|es|ing)\b|\btub(e|es|ing)\b.*\b(chang\w*|replac\w*)\b/],
  ["broken", /\b(broken?|cracked|snapped|smashed|damaged|chewed|repair(s|ed|ing)?|fix(ed|ing)?|mend(ed|ing)?|post it|send it (back|off)|packed in|trod|stood on|sat on|dropped|crushed|destroyed|split|bent)\b|\b(ate|eaten)\b.*\b(aid|moulds?|domes?)\b|\bbreak(ing)? (my |the |one |an? )?(aid|it|them)\b/],
  ["outMood", LOW_MOOD],
  // Not wearing them comes first, so "too loud and I want to give up" is not treated as a volume problem.
  [
    "giveup",
    /\b(giv(e|ing)|gave|given) (it |them )?up\b|\bstop(ped|ping)? (wearing|using)\b|\b(don't|not|never|hardly|rarely|can't) (want to |like to |like |bear to |stand )?(wear|wearing|worn|use|using)\b|\b(not|don't|doesn't|isn't|aren't|didn't) (really |actually )?help|\bno (help|point(?! in the)|use|better|different)\b|\bpointless\b|\bwaste of time\b|\bhate (them|it\b(?! when)|wearing|using|having|my aid|these|this (thing|aid)|the aid)\b|\bwhat('?s| is) the point\b(?! of the)|\b(can't|cannot) (stand|bear|cope with|tolerate) (them|it|these|my aid|wearing|the aid)\b|\b(unable|not able|impossible) to (wear|tolerate|get on)\b|\bdon't (really |much )?(like|enjoy) (it|them|wearing|these|my aid|the aid)\b(?! when)|\bdon't see the point\b|\bhad enough of (it|them|these|this|wearing|my aid)\b|\b(sick|tired) of (it|them|these|this|wearing|my aid)\b|\bcan't be doing with\b|\brather (not wear|go without)\b|\bdisappoint|\bregret|\bworth (it|having|bothering|wearing)\b|\b(useless|rubbish|hopeless)\b|\bnot worth\b|\bin (the|a|my) drawer\b|\b(can't|not) get(ting)? on with\b|\bfed up\b|\b(not|can't be) bother(ed|ing)\b/,
  ],
  ["outPrivate", /^(?!.*batter).*(\b(which|what) (\w+ )?(aid|brand|make) (should i (get|buy|choose|have)|(is|are) (the )?best)\b|\b(cheap|cheaper|less expensive)\b.*\baid\b|\bbest (\w+ )?(aid|brand)\b(?! (position|way))|\b(recommend\w*|compar\w+)\b.*\baid\b|\bprivate(ly)?\b|specsavers|amplifon|hidden hearing|\bboots\b.*\b(aid|hearing)\b|\baid\b.*\bboots\b|\b(buy|buying)\b.*\baid\b|\b(price|prices|cost|costs|how much|free)\b.*\baid\b|\baid\b.*\b(price|prices|cost|costs|free)\b)/],
  ["slipping", /^(?!.*\b(batter\w*|drawer|wax|water|nothing|sounds?|noises?)\b).*\b(fall(s|ing)?|fell|slip(s|ping|ped)?|slid(es|ing)?|slide|mov(es|ing)|pop(s|ping|ped)?|com(es|ing)|work(s|ing)) out\b|\bmigrat|\bcreep(s|ing)? out\b|\bback(s|ing) out\b|\bfall(s|ing)? off (my |the |her |his )?ears?\b|\b(won't|doesn't|don't|not) stay (in|put|on)\b|\bkeep\b.*\bin (my|your|the|her|his) ears?\b|^(?!.*\b(batter\w*|drawer|tubes?|tubing|wire)\b).*\bloose(r|n)?\b/],
  ["ownvoice", /\b(chewing|eating|breathing|swallowing|crunching)\b.*\b(loud|sounds?|hear)\b|\bjaw\b|\bocclu|\bchew(ing)?\b|\bcrunch|\bhear(ing)? myself\b|\bmy own (breathing|footsteps|eating|swallowing)\b|\bhear my (breathing|swallowing)\b|\b(sound|sounds|voice|like)\b.*\b(under ?water|tunnel|hollow)\b|\b(blocked|bunged|plugged) up\b|\bhollow\b|\b(my|own|his|her) (own )?voice\b|\becho|\bbarrel\b|megaphone|\bboom(y|ing)?\b/],
  ["headache", /^(?!.*\bno headache).*(\bget(ting)? (a |bad |more )?(headaches?|migraines?)\b|\b(headaches?|migraines?)\b.*\b(wear\w*|aid|them|noise|put)\b|\b(wear\w*|aid|them)\b.*\b(headaches?|migraines?)\b)/],
  ["tired", /\btired\b(?! of (the|it))|\btiring\b|exhaust|worn out|wiped out|knackered|\bshattered\b|\bdrained\b(?! batter)|fatigue/],
  ["plan", /build[\s-]?up|\bplan\b/],
  ["notes", /\bnotes?\b|\bdiary\b|\bprepar(e|ing)\b|\bnotebook\b|\b(bring|take) to (my|the)\b|\bquestions? (to|should i|can i) ask\b|\bwhat (to|should i) ask\b/],
  ["phonetv", /\b(telly|tv|television|radio)\b.*\b(loud|up)\b(?!.*\bsounds?\b)/],
  ["phonetv", /\b(phones?|telephone|telly|tv|television|radio)\b.*\b(can't|cannot|hard to|quiet|quieter|louder|loud enough|not clear|unclear)\b|\b(can't|cannot|hard to|struggle to) (hear|understand|follow|use)\b.*\b(phones?|telephone|telly|tv|television|radio)\b/],
  ["phoneMode", /^(?=.*\b(phones?|iphone|android|mobile|samsung|landline|telephone)\b).*\b(mode|compatib\w*|accessib\w*)\b|\b(aid|hearing) (compatib\w*|mode)\b/],
  ["captions", /\bsub ?titles?\b|\bcaptions?\b|\btranscri(be|pt)\w*|\bspeech[\s-]to[\s-]text\b/],
  ["equipment", /^(?!.*\b(horrible|awful|sharp|too loud)\b).*(\bdoor ?bells?\b|\b(smoke|fire) (alarm|detector)s?\b|\balarm clocks?\b|\b(vibrating|flashing) (alarm|clock|pad|pillow|phone)s?\b)/],
  ["oneSide", /^(?!.*\b(charg\w*|connect\w*|ears? (hurts?|is sore))\b).*(\b(only|just) (one|the left|the right|one of them)\b.*\bwork|\b(one|left|right|other) (side|aid|ear|one)('s| is| has| has gone| seems| sounds)? (\w+ )?(stopped|gone|dead|died|quiet|quieter|louder|weaker|silent|(not|isn't|doesn't) (work\w*|as loud|loud|turn\w*|switch\w*|com\w*|mak\w*))\b|\b(left|right|one) (one |aid |side )?(is )?(works|working)\b.*\b(other|left|right)\b|\b(left|right) (one |aid )?(is )?(fine|ok|okay|good|alright)\b.*\b(other|left|right)\b|\bone of (my aid|the aid|them)\b.*\b(died|dead|stopped|quiet\w*|silent|weak\w*|(not|isn't|doesn't) work\w*)\b|\bone (is|sounds|seems) (\w+ )?(louder|quieter|weaker|dead|silent)\b|\bone (side|aid|ear) (is |has )?(not|isn't|stopped|gone)\b|^\W*one (is not|isn't|doesn't|not|has stopped) (work\w*|com\w*)\b)/],
  // Asking for more volume is "no sound". Everything too loud or harsh is "sharp".
  ["sound", /\b(not|isn't|aren't) (very |really |quite )?loud\b|\blouder\b|\bloud enough\b/],
  ["noisy", /^(?!.*(\banything\b|whistl|buzz|\bhiss|crackl|\bstatic\b|\bhumm|\bbeep|\bphone\b|\btv\b|telly)).*(\b(can't|cannot|couldn't|don't|hard to|difficult to|difficulty|struggl\w*|trouble|unable to)\b.*\b(hear|hearing|follow|following|understand|cope)\b.*\b(noisy|noise|loud music)\b|\b(noisy|noise|loud music)\b.*\b(can't|cannot|couldn't|don't|hard to|difficult to|difficulty|struggl\w*|trouble)\b.*\b(hear|hearing|follow|following|understand|cope)\b)/],
  ["noisy", new RegExp("^(?!.*(\\bsupport groups?\\b|whistl|buzz|\\bhiss|crackl|\\bstatic\\b|\\bhumm)).*(\\b(speech|talking|conversation) in noise\\b|" + PLACES.source + ")")],
  ["wind", /\bwind(y)?\b|\bbreez(e|y)\b/],
  ["crackling", /\b(scratch\w*|rustl\w*|brush\w*|rubb?\w*)\b.*\b(clothes|clothing|collar|scarf|coat|jumper|microphone)\b|\b(clothes|clothing|collar|scarf|coat|jumper|hair)\b.*\b(scratch\w*|rustl\w*|crackl\w*|noises?)\b|\bnoises?\b.*\b(clothes|clothing|collar|scarf|coat|jumper)\b|\bscratch(y|ing) (sounds?|noises?)\b/],
  ["buzzing", /\binterference\b|\b(near|by|next to) (the |my |a )?(microwave|computer|laptop|router|strip lights?)\b/],
  ["noise", new RegExp("^(?!.*(" + EVERYDAY + "|\\bvoice\\b))\\W*(\\w+('s)? ){0,4}(a |an |this |that )?(funny|strange|weird|odd|horrible|awful) sound\\W*$")],
  ["sharp", new RegExp(EVERYDAY)],
  ["sharp", new RegExp("^(?!.*(whistl|squeal|buzz|crackl|hiss|humming|beep|\\bvoice\\b)).*(\\bsound(s|ed|ing)?\\b.*\\b(" + HARSH + ")\\b|\\b(" + HARSH + ")\\b.*\\bsounds?\\b|\\bsounds? (like|all|so|too|very|really) )")],
  ["sharp", /\b(too|so|very|really) (loud|noisy|sharp|much noise)\b|\beverything\b.*\b(loud|noisy|louder)\b|\bloud\b|\bnoisy\b|\bsharp\b|\bcrisp\b|\btinny\b|\bharsh\b|\bmetallic\b|overwhelm|\bdeafening\b|\bpiercing\b|\b(hyper|over[\s-]?)?sensitive to\b.*\b(noise|sounds?|loud|high|frequenc\w*)\b|\b(voices?|women|children)\b.*\b(high[\s-]pitched|strong|shrill)\b|\bhigh[\s-]pitched (voices?|women|children|speech)\b/],
  ["giveup", /\bdriv(ing|es) me (mad|crazy|nuts|insane|up the wall)\b/],
  ["adjust", /\bget(ting)? used\b|\badjust|\bfirst (few )?(days?|weeks?)\b|\bwhere (do|should) i (start|begin)\b|\bsettle\b|acclimati[sz]e|\bstruggling with (my |the |these |them|new )/],
  [
    "speak",
    /\b(speak|talk) (to|with) (someone|somebody|(my )?audiolog|a |an |the |staff|you\b)|\bcontact\b|\b(phone|telephone) number\b|\b(call|ring|phone|email|text) (audiolog|the |you\b|someone|somebody)|\bappointment\b|\breal person\b|\bhuman\b|\bfollow[\s-]?up\b|\bemail\b|\bcomplain|\bopening (hours|times)\b|\b(are you|is it|clinic) open\b|\bwhere (is|are) (the |you |your )?(clinic|hospital|audiology|based)\b/,
  ],
  ["bluetooth", /bluetooth|\bpair(ing)?\b(?! of)|\bconnect|\bstream|\bapp\b/],
  ["hug", /\b(hug\w*|cuddl\w*|embrac\w*)\b|^(?=.*\b(whistl\w*|squeal\w*|squeak\w*|feedback|screech\w*)\b).*\b(lean(s|ing)?|pillow|cushion|lie down|lying|close to|kiss\w*)\b/],
  ["whistling", /whistl|squeal|feedback|screech|squeak|howl|high[\s-]pitch|\bchirp|shrill|\bwhin(e|es|ing)\b|\bsquawk|\bfeed(s|ing) back\b/],
  ["bothEars", /^(?!.*\b(work\w*|broke\w*|lost|quiet\w*|louder|dead|whistl\w*|stopped|same|batter\w*)\b).*(\b(both|two|2) (at once|at the same time|together)\b|\b(wear|wearing|use|put in) (both|two|just one|only one|one)\b|\b(only|just) (one|1) (ear |aid |side )?(was |is |has |been |got |had )*(fitted|given)\b|\bfitted (with )?(only |just )?(one|1)\b|\b(gave|given|got|have) (me |us )?(only |just )(one|1)( aid)?\W*$|\b(only|just) (gave|got|given) (me |us )?(one|1)\b|\bwhy (do|did) i (need|have|get) (two|2|both)\b|\b(only|just) (have|got|given) (one|1)( aid)?\W*$|\b(do|should|must|why)\b.*\b(two|both|2|a second|one or two|a pair of) ?(aid|ears)\b|\bone or two aid\b|\bone aid (enough|or two)\b)/],
  ["sound", /\bnothing (is )?coming (out|through)\b|\bcom(es?|ing) and go(es|ing)?\b|\bon and off\b|\bcut(s|ting)? (in and )?out\b|\bdrop(s|ping)? out\b|\bkeeps? (going|switching|turning) off\b|\b(only|just) (one|the left|the right|one of them)\b.*\bwork|\bone (side|aid|ear) (is |has )?(not|isn't|stopped|gone)\b|intermittent|distort|\bsilent\b/],
  ["buzzing", /\bbuzz|\bhumm|\brushing\b|\bwhoosh|\bhiss/],
  ["crackling", /crackl|\bcrackle|\bstatic\b/],
  ["battery", /\b(gone|going|goes|went) flat\b/],
  ["phonetv", /\b(on|from|with) (the |my |a )?(tv|telly|television|radio|phone|telephone)\b/],
  ["noise", /\bnoises?\b|\baid\b.*\bringing\b/],
  ["charging", /\bcharg(e|er|ing)\b(?! (for|me|you|us)\b)|recharg|\b(dock|charging case|cradle)\b|\b(orange|green|red|amber|flashing|blinking) light\b|\blight\b.*\bcharg\w*|\bcharg\w*\b.*\blight\b|\blights?\b.*\b(flash\w*|blink\w*|orange|green|red|amber)\b/],
  ["battery", /batter/],
  ["carers", forFamily("\\b(look(s|ing)? after|cares? for|caring for)\\b")],
  ["waxWhere", /^(?!.*\b(aid|tubes?|tubing|domes?|moulds?|tips?|filters?|dirty)\b).*\bwax\b/],
  ["cleaning", /\blook(ing)? after (my|the|them|it|aid)\b|\bmaintenance\b|\bmaintain(ing)?\b|\bcare for (my|the|them)\b|\bclean|\bwip(e|es|ing)\b|\bdisinfect|condensation|\bmoisture\b|\bwax|earwax|\bwash|\bsmell|\bdirty\b|\bmucky\b|\bfilthy\b|\bgunk|\btub(es?|ing)\b|\bdomes?\b/],
  ["sore", /\bears? (is|are|looks?|has gone|goes?|gets?|feels?) (a bit |very |really |all |so )?(red|hot)\b|\bbehind (my|the|his|her) (left |right )?ears?\b.*\b(red|redness)\b|\b(red|redness)\b.*\bbehind (my|the|his|her) (left |right )?ears?\b(?!.*\bgo)|\bsore\b|\bitch|\brub(s|bing)?\b|\bblister|\bchaf(e|es|ing)\b|\btender\b|\bdig(s|ging)? in\b|\bpinch|\birritat\w*\b|\ballerg|\breaction to (my |the |a |these |this )?(new )?(aid|moulds?|domes?|plastic|it|them)\b|\bfeel(s|ing)?\b.*\b(in|inside|behind) my ears?\b/],
  ["leftRight", /\bwhich\b.*\b(left|right|ear|side)\b|\bleft (or|from) right\b|\bright (or|from) left\b|\b(tell|know|difference)\b.*\bleft\b|\b(red|blue) (one|mark\w*|dots?|spots?|aid|tube|means?)\b|\b(red|blue)\b (for |is )?(the |my )?(left|right)\b|\bcolou?r(ed)? (mark\w*|dots?|spots?)\b|\bcolou?r\b.*\b(left|right)\b|\b(left|right)\b.*\bcolou?r\b|\b(mixed|muddled) (them |my aid |the aid )?up\b|\bwrong ear\b/],
  ["fit", /\bfit(s|ting|ted)?\b|comfort|\bloose(r|n)?\b|\btight(er|en)?\b|\b(problems?|issues?|trouble)\b.*\bmoulds?\b|\binsert(ing|ed)?\b|\btoo (big|small|tight)\b|\b(tiny|small|narrow|big|large) ears?( canals?)?\b|\b(does|do) (it|they|these) go (in|on)\b|\b(tak(e|ing)|remov(e|ing)|pull(ing)?) (it |them |my aid |the aid |aid )?out\b|\bremov(e|ing) (my |the )?aid\b|(fall|falls|fell|falling|slips?|slipping|comes|coming) out|\b(put|putting|get|insert)\b.*\bin\b|\bput(ting)? (it |them |my aid |the aid )on\b|\bwhich way\b/],
  ["phonetv", /\bphones?\b|telephone|\bmobile\b|\btv\b|telly|television|\bradio\b|\bloop\b|telecoil|\b(head|ear)phones\b|\bheadsets?\b|\bphone calls?\b|(^|\s)t[\s-](setting|switch|programme)\b/],
  ["carers", /\bcarers?\b|\bdementia\b|\belderly\b|\b(care|nursing|residential) home\b|\bcaring for\b|\bsomeone else\b|\bhelping someone\b/],
  // "Sound" alone is not enough to mean no sound. Hannah asks instead.
  ["sound", /\bno (sound|volume)\b|\b(mal)?function|\bfault(y|s)?\b|\b(playing|packed|played) up\b|\bconked out\b|\bon the blink\b|\b(won't|doesn't|not) come on\b|\b(isn't|not) doing anything\b|\bnothing happens\b|\b(isn't|not) picking (anything|much) up\b|\bkaput\b|\b(aid|it|one|side|they)( has| have|'s)?( just)? died\b|\baid\b.*\bworse\b|\bvolume\b|\b(sound|it|they|aid)\b.*\b(quiet|low|lower|faint|weak|gone|went|muffled|dull)\b|\b(increase|raise|boost|turn) (up )?(the )?sound\b|\bsound\b.*\b(up|down|higher|increase|stopped)\b|\b(too|very|so|really|gone|went|a bit) quiet\b|\bmuffled\b|\bfaint\b|\bdead\b|\b(can't|cannot|couldn't|don't|not) hear(ing)? (anything|any|a thing|nothing|with (it|them|my|the|one)|through)\b|\bhear nothing\b|\bnot work|\bstopped\b|\bnot (turning|switching) on\b|(isn't|doesn't|won't|aren't|not) (work|turn|switch)|\bturn (it |them |my aid |the aid )?(up|down|on|off)\b|\bswitch (it |them |my aid |the aid )?(on|off)\b/],
  ["cantHear", /\b(can't|cannot|couldn't|can not|not|don't|hard to|difficult to|struggl\w* to|trouble|difficulty) (always |really |quite )?(hear|hearing|understand|follow|make out|catch)\b|\bmishear|\bmumbl|\b(slurred|muddled|muddy|unclear|not clear|garbled|jumbled|fuzzy)\b|\bmissing (words|what)|\bkeep (saying|asking) (what|pardon)\b|\bhear (better|properly|clearly|more)\b|\blisten(ing)? to (speech|speeches|talks?|lectures?|sermons?|people)\b|\bclarity\b|\bclearer\b|\b(understand\w*|follow\w*|hear\w*)\b.*\b(speech|dialogue|words|conversations?)\b|\bask(ing|ed|s)? (people|them|everyone|everybody|him|her|others|friends|family)\b.*\b(repeat|say)\b|\bhave to (repeat|say)\b|\bpardon\b/],
  ["adjust", /\bnewbie\b|\bbeginner\b|\bfirst[\s-]time\b|\bnew (to|aid|wearer|user)\b|\b(first|new) (\w+ )?aid\b(?! (kit|box))|\bnovice\b|\bis (this|it|that) (normal|usual)\b|\bhow long (does|will|until|before)\b.*\b(take|normal|better|easier)\b/],
  // Something is wrong, but not what.
  ["menu", /\b(problems?|trouble|issues?|difficult\w*|advice|question|tips)\b.*\baid\b|\baid\b.*\b(problems?|trouble|issues?|advice|question|tips)\b/],
  ["outMedical", /\b(ear ?drums?|blood pressure|diabet\w*|medicines?|medication|tablets|pills|antibiotics?|paracetamol|ibuprofen|headaches?|migraines?|stroke|flu|covid|(have|got|with) a cold|cough\w*|throat|knees?|hips?|arthritis|eyes?|eyesight|cataracts?|heart|cancer|dentist|teeth|toothache|rash|insomnia|prescriptions?|vaccines?|jabs?|doctor|gp)\b/],
  ["outChat", /^(?!.*\b(aid|hear|hearing|listen\w*|wear\w*|them)\b).*\b(weather|jokes?|news|football|cricket|recipes?|cook|lottery|politics|prime minister|president|capital of|what (time|day|date) is it|what's the (time|date)|sing|song|story|poem|quiz|love you|marry|horoscope|shopping|bank|computer|internet|wifi|email password)\b/],
  ["hello", /^\W*(hi|hiya|hello|hey|good (morning|afternoon|evening))\b/],
  ["carers", forFamily("\\b(help|his|hers?|him|their|theirs|deaf|hearing|she|he)\\b")],
  ["thanks", /\bthank(s| you)\b|\bcheers\b|\b(good)?bye\b|\bthat's all\b/],
  // Last: a town, when nothing else matched
  ...AREAS.map(([id, , towns]) => [id, new RegExp(`\\b(${towns})\\b`)]),
  ["outArea", new RegExp(`\\b(${ELSEWHERE})\\b`)],
];

function findAnswer(question) {
  const q = tidy(question);
  const flag = redFlag(q);
  if (flag) return flag;
  const rule = RULES.find(([, pattern]) => pattern.test(q));
  return rule ? rule[0] : "unknown";
}

// ---------- Nearest topics ----------
// If no rule matches, Hannah offers the two topics that share the most words with the question.
const NEAREST = {
  sound: ["No sound or low volume", "sound sounds hear quiet quieter volume faint muffled dull weak working work switch power button blocked nothing silent control"],
  sharp: ["Sounds are sharp or loud", "sound sounds loud harsh sharp tinny echo everyday kitchen water kettle music singing horrible unpleasant ears brain"],
  noisy: ["Hearing in noisy places", "hear people talking conversation conversations restaurant crowd group party meeting friends family busy noise noisy background shop understand follow speech words church"],
  adjust: ["Getting used to them", "new first started strange used normal expect long weeks days months practice difficult worried nervous embarrassed embarrassing silly daft old shy coping settle confidence"],
  whistling: ["Whistling or feedback", "whistling whistle squeal squeak feedback screech pitched singing noise noises hat hug pillow"],
  battery: ["Batteries", "battery batteries power flat charge replace pack sticker drawer door small life size packet"],
  cleaning: ["Cleaning & tubing", "clean cleaning dirty wash wipe tube tubing tubes brush wire yellow hard stiff smell water damp cloth bacteria"],
  fit: ["Fit & comfort", "fit fitting insert ear loose tight falls fiddly fingers hook behind wear left right comfortable uncomfortable position stay moves slips slip slipping rubs hurts mirror"],
  phonetv: ["Phone & TV", "phone telephone mobile call calls television programme programmes radio film cinema theatre loop headphones music video subtitles captions signal settings doorbell alarm"],
  lostbroken: ["Lost or broken", "lost broken broke replace replacement damaged find missing dropped fault faulty insurance repair fixed bent split snapped"],
  speak: ["Speak to someone", "person someone appointment hospital clinic phone number address email contact audiologist complaint complain open opening hours travel visit nurse staff form letter letters print language transport"],
  earwax: ["Wax in my ears", "wax ear ears blocked drops oil canal"],
  daily: ["Daily life: showers, sleep, glasses", "shower bath swim sleep bed night glasses mask hair hairdresser hat helmet scarf cooking gardening drive driving walking makeup shave outside weather cold hot sun spray cream damp holiday"],
  carers: ["Helping someone else", "mother father husband wife parent carer home relative resident dementia help helping"],
};

// ---------- Second problems ----------
// What Hannah calls each one, and its group, so "battery" and "drain" count as one problem.
const ALSO = {
  whistling: ["whistling"],
  battery: ["the battery", "battery"],
  drain: ["the battery", "battery"],
  beep: ["the battery", "battery"],
  sound: ["low or no sound", "sound"],
  cantHear: ["trouble hearing", "sound"],
  sharp: ["loud or harsh sounds"],
  noisy: ["noisy places"],
  tired: ["feeling tired"],
  ownvoice: ["your own voice"],
  giveup: ["wanting to give up"],
  buzzing: ["buzzing"],
  crackling: ["crackling"],
  wind: ["wind noise"],
  hug: ["whistling", "whistling"],
  drawer: ["the battery drawer", "battery"],
  leaking: ["the battery", "battery"],
  recycle: ["old batteries", "battery"],
  oneSide: ["one side being quiet", "sound"],
  waxGuard: ["the wax filter", "cleaning"],
  retube: ["the tube", "cleaning"],
  slipping: ["the fit", "fit"],
  captions: ["subtitles", "phonetv"],
  pairing: ["the phone connection", "phonetv"],
  phonetv: ["the phone or TV", "phonetv"],
  bluetooth: ["the phone or TV", "phonetv"],
  sore: ["a sore ear", "fit"],
  fit: ["the fit", "fit"],
  cleaning: ["cleaning", "cleaning"],
  dome: ["the dome", "cleaning"],
  earwax: ["earwax"],
  lost: ["a lost hearing aid"],
  broken: ["a repair"],
};
