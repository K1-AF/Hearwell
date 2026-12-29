// Spelling help. Exact words are always tried first. Hannah only looks for a
// close spelling when a question makes no sense, or may hide an urgent symptom.

// Words Hannah knows. Short words such as "pain" are left out: too many real
// words are one letter away from them.
const SYMPTOMS = "bleeding blood discharge dizzy dizziness vertigo sudden suddenly painful hurts hurting earache swallowed battery batteries hearing suicidal suicide".split(" ");
const KNOWN_WORDS = (
  "whistling whistle whistles squealing squeals squeaking screeching feedback buzzing crackling humming hissing " +
  "battery batteries charger charging cleaning tubing volume sound sounds louder quiet muffled working " +
  "broken repair cracked damaged missing misplaced tired exhausted exhausting voice barrel megaphone cutlery " +
  "background noisy noise sharp tinny wearing helping telephone phone television bluetooth connect appointment " +
  "audiology audiologist speak someone contact shower swimming swim sleeping sleep glasses exercise " +
  "comfortable uncomfortable falling loose itchy spare spares tinnitus ringing implant cochlear private useless rubbish knackered beeping howling holiday repair weather earwax adjusting husband mother father hearing"
).split(" ");

// Real words that look like a misspelling of a known word, so must be left alone.
const REAL_WORDS = new Set("adjudging adjuring aetiology anointment appointments backgrounds bakeries barred barrels barren batter battered battering batters beading bedding beefing beeping bending bleating bleeping blending blessing blinding blond blooding bloods bloody bloom breading breeding breezing broke broker brood butterier butteries butteriest buttery cackling cadging caging caning carding caring carping carting carving ceasing chaffing chafing chagrin chagrins chaining chairing chalking champing chancing changing chanting chapping charge charged chargers charges charier charmer charming charring charter charting chasing chatting cheating chirping chuckling chugging churning clacked clacking clanging clanking clawing cleanings cleansing clearing clearings cleaving clerking clewing cloaking cloning clowning cochlea cochleae cochleas comfortably connects contacts contract cracker cracking crackled cradling craning cranked cranking crawling creaking creaming creasing creating cricked cricking crinkling crocked damage damages dinginess dirtiness discharged discharges dizzies dizziest earaches energise excise exercised exercises exhaust exhaustion exhaustive exhausts exorcise exorcised exorcises exorcism exorcist expertise failing farther fathers fatter feather feedbag feedbags felling filling fulling glassed glosses grasses hamming haring harts heading healing heaping hearings heating heaving helpings hemming herring holidays holing humping hunting hunts hurling hurls hurt hurtling husbands huts implants itch knacker loader loosed loosen looser looses lose louse massing megaphoned megaphones messing misplace misplaces misplayed misting misusing mothers muffed muffle muffler muffles mussing noised noises noose nose nosy nowise pailful phoned phones phoney pone primate privater privates prone quiets quilt quit quite ranging repaid repairs ridging rigging rinsing rubbishy sadden sallower scalloped scamming scare scares scratching screechier screening scrunching scumming sealing seeding seeing seeking seeming seep seeping shallower shamming shard share shares shark sharps sheep sheering sheeting shim shimming shimmying showed showers showery showier skim skimming skimping slamming slapping sledding sledging sleek sleeking sleepier sleepily sleeps sleepy sleet sleeting slewing slim slimming slipping sloping slopping slower slumming slumping slurping snare snares sneak sneaking sneering sneezing sodden someones sower space spaces spade spades spake spamming spar spared sparer sparest spark sparks spars sparse spate spates speaking speaks spear speck speeding spire spires spore spores squalling squaring squawking squeakier squeaks squeal squeezing stare stares steak stealing steeling steep steeping steering stemming stepping streaking stretching suicides sullenly summing swallow swallows swam swamping swarming sweep sweeping sweepings swig swigging swilling swims swinging swiping swirling swishing swum tared telephoned telephones telephonic telephony telephoto telethon telethons televising televisions tided tied tiled timed tiny tire tires tried tuning tunny uncomfortably vice voiced voices voile volumes waistline weaning wearying weathers weaving whiles whiling whirling whiskies whisking whistled whistler whistlers whites whiting whittle whittled whittler whittlers whittles whittling wording workings worming wrestles wrestling".split(" "));

// Phones often leave out the apostrophe.
const APOSTROPHES = { cant: "can't", wont: "won't", dont: "don't", doesnt: "doesn't", didnt: "didn't", isnt: "isn't", arent: "aren't", havent: "haven't" };

// How many letters are wrong, missing, extra or swapped.
function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

// Allow 1 wrong letter in words of 5 to 7 letters, and 2 in longer words.
// The first letter must be right.
function closest(word, known) {
  if (word.length < 4 || known.includes(word) || REAL_WORDS.has(word)) return word;
  let best = word;
  let fewest = 3;
  for (const target of known) {
    if (target[0] !== word[0]) continue;
    const wrong = distance(word, target);
    if (wrong <= (target.length < 8 ? 1 : 2) && wrong < fewest) [best, fewest] = [target, wrong];
  }
  return best;
}

function correct(question, known) {
  const changed = [];
  const text = question.toLowerCase().replace(/[’‘]/g, "'").replace(/[a-z']+/g, (word) => {
    if (APOSTROPHES[word]) return APOSTROPHES[word];
    const fixed = closest(word, known);
    if (fixed !== word) changed.push(fixed);
    return fixed;
  });
  return { text, changed };
}

// Returns the answer to show. If a misspelt word might be an urgent symptom,
// "meant" holds the word, so Hannah can check before she mentions 999 or 111.
function understand(question) {
  const plain = correct(question, []).text; // apostrophes only
  const flag = redFlag(tidy(plain));
  if (flag) return { id: flag };

  let id = findAnswer(plain);
  if (id === "unknown") id = findAnswer(correct(question, KNOWN_WORDS).text);

  const symptom = correct(question, SYMPTOMS);
  const hidden = symptom.changed.length ? redFlag(tidy(symptom.text)) : null;
  if (hidden === "crisis") return { id: hidden }; // never question someone in distress
  if (hidden && ANSWERS[hidden].urgent) return { id: hidden, meant: symptom.changed.join(" and "), otherwise: id };
  return { id: hidden || id };
}
