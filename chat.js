// Shows Hannah's answers. What she says, and why, is in answers.js.
const log = document.getElementById("log");
const form = document.getElementById("form");
const input = document.getElementById("question");
let choices = null; // the buttons under the newest answer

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
  add(reply, "p", "Hannah", "who");
  add(reply, "p", text);
  return reply;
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

function addContact(reply, kind) {
  const subject = {
    repair: "Hearing aid repair appointment",
    followup: "Earlier hearing aid follow-up",
    lost: "Lost hearing aid",
    parts: "Replacement tubes and domes",
    general: "Hearing aid question",
  }[kind];
  const box = add(reply, "div", "", "contact");
  add(box, "p", SERVICE.name, "who");
  addLink(box, "Call " + SERVICE.phone, "tel:" + SERVICE.phone.replace(/ /g, ""), "action");
  addLink(box, "Text " + SERVICE.text, "sms:" + SERVICE.text.replace(/ /g, ""), "action");
  addLink(box, "Email audiology", `mailto:${SERVICE.email}?subject=${encodeURIComponent(subject)}`, "action");
  add(box, "p", SERVICE.email, "small");
  if (kind === "repair") add(box, "p", SERVICE.repairs);
  if (kind === "repair" || kind === "parts") {
    add(box, "p", SERVICE.dropIn);
    add(box, "p", SERVICE.rnid);
  }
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
  mine.scrollIntoView({ block: "start" });
}

function showAnswer(question, id) {
  const answer = ANSWERS[id];
  const mine = you(question);
  const reply = hannah(answer.text);

  if (answer.urgent) {
    reply.classList.add("urgent");
    addLink(reply, "Call " + answer.urgent, "tel:" + answer.urgent, "action");
    if (answer.urgent === "111") addLink(reply, "Use NHS 111 online", "https://111.nhs.uk", "action");
  }
  for (const [label, href] of answer.links || []) addLink(reply, label, href, "action");
  if (answer.steps) addSteps(reply, answer.steps, "ol");
  if (answer.list) addSteps(reply, answer.list, "ul");
  if (answer.note) add(reply, "p", answer.note);
  if (answer.contact) addContact(reply, answer.contact);
  if (answer.sources) addSources(reply, answer.sources);

  const another = ["Choose another topic", chooseTopic];
  const finish = ["Finish", askFeedback];
  if (id !== "crisis") record("answer", id); // too private to keep, even on this device

  const next = (answer.ask || []).map(([label, to]) => [label, () => showAnswer(label, to)]);

  // Advice has sources. Without them this is a question, a greeting or an emergency.
  if (!answer.sources || answer.urgent) addChoices("", [...next, another]);
  else if (id.startsWith("escalate") || id.startsWith("out") || id === "unknown") addChoices("", [...next, another, finish]);
  else {
    const noHelp = answer.escalate || "escalate";
    addChoices("", [
      ...next,
      "Did this help?",
      ["That helped", () => { record("helped", id); helped(); }],
      ["That didn’t help", () => { record("not helped", id); showAnswer("That didn’t help", noHelp); }],
      another,
    ]);
  }

  mine.scrollIntoView({ block: "start" });
}

function helped() {
  const mine = you("That helped");
  hannah("I’m glad that helped. Is there anything else you need?");
  addChoices("", [["Choose another topic", chooseTopic], ["No, I’m finished", askFeedback]]);
  mine.scrollIntoView({ block: "start" });
}

function chooseTopic() {
  const topics = document.getElementById("topics");
  topics.scrollIntoView({ block: "start" });
  topics.querySelector("button").focus({ preventScroll: true });
}

// ---------- Feedback ----------
function askFeedback() {
  const mine = you("I’m finished");
  hannah("Thank you for talking with me. Was Hearwell useful today?");
  addChoices("", [["👍 Yes, useful", () => askComment("useful")], ["👎 No, not useful", () => askComment("not useful")]]);
  mine.scrollIntoView({ block: "start" });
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
    addChoices("", [["Choose another topic", chooseTopic]]);
    last.scrollIntoView({ block: "start" });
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
  mine.scrollIntoView({ block: "start" });
}

// ---------- Asking ----------
document.querySelectorAll("[data-topic]").forEach((button) => {
  button.addEventListener("click", () => showAnswer(button.textContent.trim(), button.dataset.topic));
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
  const { id, meant, otherwise } = understand(question);
  if (meant) checkSpelling(question, meant, id, otherwise);
  else showAnswer(question, id);
});
