// Shows Hannah's answers. What she says, and why, is in answers.js.
const log = document.getElementById("log");
const form = document.getElementById("form");
const input = document.getElementById("question");
let choices = null; // the buttons under the newest answer
let area = null; // where the person lives, if they have said. Never saved.
let last = null; // the newest answer

// ---------- Main menu ----------
// There are two views: the main menu, and the chat. The browser's Back button
// also goes from the chat to the main menu, instead of leaving the site.
const page = document.body.classList;
history.scrollRestoration = "manual";
if (history.state) history.replaceState(null, ""); // after a reload the chat is empty

function openChat() {
  if (page.contains("chatting")) return;
  page.add("chatting");
  history.pushState({ chat: true }, "");
}

function mainMenu() {
  if (history.state) history.back(); // then popstate, below
  else page.remove("chatting");
}

addEventListener("popstate", () => {
  if (!log.lastElementChild) history.replaceState(null, ""); // the chat was cleared, so there is nothing to show
  page.toggle("chatting", Boolean(history.state));
  if (history.state) return log.lastElementChild.scrollIntoView();
  scrollTo(0, 0);
  document.getElementById("hello").focus({ preventScroll: true });
});

document.getElementById("main-menu").addEventListener("click", mainMenu);

// Asks first, so that pressing the button by accident doesn't lose any advice.
function askClear() {
  document.getElementById("clear").showModal();
}

document.getElementById("clear-open").addEventListener("click", askClear);
document.getElementById("clear-yes").addEventListener("click", () => {
  log.replaceChildren();
  choices = area = last = null;
  input.value = "";
  mainMenu();
});

document.getElementById("about-open").addEventListener("click", () => document.getElementById("about").showModal());

// textContent is used for all words, so typed text is never treated as HTML.
function add(parent, tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  parent.append(el);
  return el;
}

function addLink(parent, text, href, className) {
  const link = add(parent, "a", text, className);
  link.href = href;
  if (href.startsWith("http")) {
    link.target = "_blank";
    link.rel = "noopener";
  }
  return link;
}

function you(text) {
  if (choices) choices.remove();
  choices = null;
  const mine = add(log, "div", "", "bubble mine");
  add(mine, "p", "You", "who");
  add(mine, "p", text);
  return mine;
}

function hannah(text) {
  const reply = add(log, "div", "", "bubble");
  reply.tabIndex = -1;
  add(reply, "p", "Hannah", "who");
  add(reply, "p", text);
  return reply;
}

// Shows the newest question at the top. The button that was pressed has gone, so
// move the keyboard and screen reader to the reply, unless the person is typing.
function present(mine) {
  openChat();
  if (document.activeElement !== input) mine.nextElementSibling.focus({ preventScroll: true });
  mine.scrollIntoView({ block: "start" });
}

// items: [label, what to do], or a line of text
function addChoices(question, items) {
  choices = add(log, "div", "", "choices");
  choices.setAttribute("role", "group");
  if (question) {
    add(choices, "p", question);
    choices.setAttribute("aria-label", question);
  }
  for (const item of items) {
    if (typeof item === "string") {
      add(choices, "p", item);
      continue;
    }
    const [label, action] = item;
    const button = add(choices, "button", label, "choice");
    button.type = "button";
    button.addEventListener("click", action);
  }
}

function addSteps(reply, steps, kind) {
  const list = add(reply, kind, "", "steps");
  for (const step of steps) {
    const [text, picture] = Array.isArray(step) ? step : [step];
    const item = add(list, "li");
    add(item, "span", text);
    if (!picture) continue;
    const [description, drawing] = PICTURES[picture];
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 160 120");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", description);
    svg.innerHTML = drawing; // our own fixed drawings from pictures.js
    item.append(svg);
  }
}

function addContact(reply, subject) {
  const box = add(reply, "div", "", "contact");
  add(box, "p", SERVICE.name, "who");
  addLink(box, "Call " + SERVICE.phone, "tel:" + SERVICE.phone.replace(/ /g, ""), "action");
  addLink(box, "Text " + SERVICE.text, "sms:" + SERVICE.text.replace(/ /g, ""), "action");
  addLink(box, "Email audiology", `mailto:${SERVICE.email}?subject=${encodeURIComponent(subject)}`, "action");
  add(box, "p", SERVICE.email, "small");
}

function addSources(reply, keys) {
  const line = add(reply, "p", keys.length > 1 ? "Sources: " : "Source: ", "small");
  keys.forEach((key, i) => {
    if (i) line.append("; ");
    const { label, url } = SOURCES[key];
    if (url) addLink(line, label, url);
    else line.append(label);
  });
}

// A misspelt word may be an urgent symptom, so check before mentioning 999 or 111.
function checkSpelling(question, meant, id, otherwise) {
  const mine = you(question);
  hannah(`I want to be sure I understand. Did you mean “${meant}”?`);
  addChoices("", [
    ["Yes", () => showAnswer("Yes", id)],
    ["No", () => showAnswer("No", otherwise)],
    ["I’m not sure", () => showAnswer("I’m not sure", id)],
  ]);
  present(mine);
}

// also: a second problem in the question. near: the closest topics, if Hannah is not sure.
function showAnswer(question, id, { also, near = [] } = {}) {
  if (id === "rate") return askFeedback(question);
  if (id === "clear") return askClear();
  // Ask where they live once, then remember it until the chat is cleared or the page is closed.
  if (id.startsWith("area") || id === "outArea") area = id;
  else if (area && id === "dropin") id = area;
  else if (area === "outArea" && ANSWERS[id].contact) id = area; // the contact details are for Sussex
  const isPlace = /^(area|batteries)/.test(id);
  const saved = isPlace ? "dropin" : id; // so that notes on this device don't say where they live
  last = id;

  const answer = ANSWERS[id];
  const mine = you(question);
  const reply = hannah(near.length ? "I’m sorry, I’m not sure what you need. Did you mean one of these?" : answer.text);
  if (id !== "crisis") record("answer", saved); // too private to keep, even on this device

  if (answer.urgent) {
    reply.classList.add("urgent");
    addLink(reply, "Call " + answer.urgent, "tel:" + answer.urgent, "action");
    if (answer.urgent === "111") addLink(reply, "Use NHS 111 online", "https://111.nhs.uk", "action");
  }
  // Said early, because the button for it can be off the screen below a long answer.
  if (also) add(reply, "p", `You also mentioned ${also[0]}. There is a button for that below.`);
  if (answer.steps) addSteps(reply, answer.steps, "ol");
  if (answer.list) addSteps(reply, answer.list, "ul");
  for (const [label, href] of answer.links || []) addLink(reply, label, href, "action");
  if (answer.note) add(reply, "p", answer.note);
  if (answer.contact) addContact(reply, answer.contact);
  if (answer.sources) addSources(reply, answer.sources);

  const goTo = ([label, to]) => [label, () => showAnswer(label, to)];
  const menu = ["Main menu", mainMenu];
  const finish = ["Finish", () => askFeedback()];

  const next = [...near, ...(answer.ask || [])].map(goTo);
  if (answer.dropin) next.push(goTo(["Drop-ins near me", "dropin"]));
  if (isPlace || id === "outArea") next.push(["Choose another area", () => { area = null; showAnswer("Choose another area", "dropin"); }]);
  if (also) next.unshift(goTo(["Help with " + also[0], also[1]]));

  // Advice has sources. Without them this is a question, a greeting or an emergency.
  if (id === "menu" || id === "hello" || id === "unknown") addChoices("", next);
  else if (!answer.sources || answer.urgent) addChoices("", [...next, menu]);
  else if (answer.contact || id.startsWith("out")) addChoices("", [...next, menu, finish]);
  else {
    // One way to reach a person is enough.
    const hasPerson = (answer.ask || []).some(([, to]) => ANSWERS[to].contact);
    addChoices("", [
      ...next,
      "Did this help?",
      ["That helped", () => { record("helped", saved); helped(); }],
      ["That didn’t help", () => { record("not helped", saved); showAnswer("That didn’t help", answer.escalate || "escalate"); }],
      ...(hasPerson ? [] : [goTo(["Need a person?", answer.person || "speak"])]),
      menu,
    ]);
  }

  present(mine);
}

function helped() {
  const mine = you("That helped");
  hannah("I’m glad that helped. Is there anything else you need?");
  addChoices("", [["Main menu", mainMenu], ["No, I’m finished", () => askFeedback()]]);
  present(mine);
}

// ---------- Feedback ----------
function askFeedback(said = "I’m finished") {
  const mine = you(said);
  hannah(ANSWERS.rate.text);
  addChoices("", [["👍 Yes, useful", () => askComment("useful")], ["👎 No, not useful", () => askComment("not useful")]]);
  present(mine);
}

function askComment(rating) {
  record("rating", rating);
  const mine = you(rating === "useful" ? "👍 Yes, useful" : "👎 No, not useful");
  hannah("Thank you. You can add a comment, or skip this.");
  choices = add(log, "form", "", "choices comment");
  const label = add(choices, "label", "Your comment (optional). Please don’t include your name or health details.");
  const box = add(choices, "textarea");
  label.htmlFor = box.id = "comment";
  box.rows = 3;
  box.maxLength = 500;
  const send = add(choices, "button", "Send comment", "choice");
  const skip = add(choices, "button", "Skip", "choice");
  skip.type = "button";
  const end = (said) => {
    const last = you(said);
    hannah("Thank you. Take care, and come back any time.");
    addChoices("", [["Main menu", mainMenu]]);
    present(last);
  };
  send.type = "submit";
  choices.addEventListener("submit", (event) => {
    event.preventDefault();
    const comment = box.value.trim();
    if (!comment) return end("Skip");
    record("comment", comment);
    end(comment);
  });
  skip.addEventListener("click", () => end("Skip"));
  present(mine);
}

// ---------- Asking ----------
document.querySelectorAll("[data-topic]").forEach((button) => {
  button.addEventListener("click", () => showAnswer(button.dataset.say || button.textContent.trim(), button.dataset.topic));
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
  const { id, meant, otherwise, also, near } = understand(question);
  if (meant) checkSpelling(question, meant, id, otherwise);
  else if (id === "unknown" && (last === "dropin" || last === "whereAgain")) showAnswer(question, "whereAgain");
  else showAnswer(question, id, { also, near });
});
