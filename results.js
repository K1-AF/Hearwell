// Keeps simple usage notes in this browser only, for user testing.
// Typed questions are never saved. Open index.html?results to see the notes.
const STORE = "hearwell-results";

function readResults() {
  try {
    return JSON.parse(localStorage.getItem(STORE)) || [];
  } catch {
    return [];
  }
}

function record(event, detail) {
  try {
    localStorage.setItem(STORE, JSON.stringify([...readResults(), { time: new Date().toISOString(), event, detail }]));
  } catch {
    // Private browsing or full storage: carry on without saving.
  }
}

if (new URLSearchParams(location.search).has("results")) {
  addEventListener("DOMContentLoaded", () => {
    const rows = readResults();
    const count = (event, detail) => rows.filter((r) => r.event === event && (!detail || r.detail === detail)).length;
    const main = document.querySelector("main");
    main.textContent = "";
    document.getElementById("form").remove();
    const page = add(main, "div", "", "content results");
    add(page, "h1", "Feedback on this device");
    const list = add(page, "ul");
    for (const line of [
      `👍 Useful: ${count("rating", "useful")}`,
      `👎 Not useful: ${count("rating", "not useful")}`,
      `Answers that helped: ${count("helped")}`,
      `Answers that didn’t help: ${count("not helped")}`,
      `Questions Hannah didn’t know: ${count("answer", "unknown")}`,
      `Questions outside what Hannah covers: ${rows.filter((r) => r.event === "answer" && r.detail.startsWith("out")).length}`,
    ]) add(list, "li", line);
    add(page, "h2", "Comments");
    const comments = rows.filter((r) => r.event === "comment");
    const said = add(page, "ul");
    comments.forEach((r) => add(said, "li", r.detail));
    if (!comments.length) add(page, "p", "No comments yet.");

    // A leading apostrophe stops a spreadsheet running a comment as a formula.
    const cell = (v) => `"${String(v).replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;
    const csv = ["time,event,detail", ...rows.map((r) => [r.time, r.event, r.detail].map(cell).join(","))].join("\r\n");
    const link = add(page, "a", "Download as a spreadsheet (CSV)", "action");
    link.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
    link.download = "hearwell-feedback.csv";
  });
}
