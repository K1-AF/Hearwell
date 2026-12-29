// Voice to text, using the speech recognition built into the browser.
// The words go into the question box so they can be checked before sending.
// Some browsers send the recording to their maker's servers to do this.
(() => {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) return; // e.g. Firefox: the Speak button stays hidden

  const form = document.getElementById("form");
  const input = document.getElementById("question");
  const button = document.getElementById("speak");
  const label = button.querySelector("span");
  const status = document.getElementById("voice-status");

  const ERRORS = {
    "not-allowed": "The microphone is blocked. Please allow it in your browser, or type instead.",
    "service-not-allowed": "Speaking is not available in this browser. Please type instead.",
    "audio-capture": "No microphone was found. Please type instead.",
    "no-speech": "I didn’t hear anything. Press Speak to try again.",
    network: "Speaking needs the internet. Please check your connection, or type instead.",
  };

  let current = null; // the recording in progress, if any

  function finish(message) {
    current = null;
    label.textContent = "Speak";
    button.classList.remove("listening");
    status.textContent = message;
  }

  function start() {
    const recognition = new Recognition();
    const before = input.value.trim(); // speaking again adds to what is there
    let heard = false;
    let error = "";

    recognition.lang = navigator.language.startsWith("en") ? navigator.language : "en-US";
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      if (recognition !== current) return;
      const words = Array.from(event.results, (r) => r[0].transcript).join(" ").trim();
      if (!words) return;
      heard = true;
      input.value = [before, words].filter(Boolean).join(" ").slice(0, input.maxLength);
    };
    recognition.onerror = (event) => {
      error = ERRORS[event.error] || "Sorry, that didn’t work. Please try again, or type instead.";
    };
    recognition.onend = () => {
      if (recognition !== current) return;
      finish(heard ? "Check your words, then press Send." : error || ERRORS["no-speech"]);
    };

    current = recognition;
    label.textContent = "Stop";
    button.classList.add("listening");
    status.textContent = "Listening. Please speak now.";
    try {
      recognition.start();
    } catch {
      finish("Sorry, that didn’t work. Please try again, or type instead.");
    }
  }

  button.addEventListener("click", () => {
    if (current) current.stop(); // onend then tidies up
    else start();
  });

  // Asking a question, by Send or a topic button, ends any recording. So does clearing the chat.
  function cancel() {
    const recognition = current;
    finish("");
    if (recognition) recognition.abort();
  }
  form.addEventListener("submit", cancel);
  document.querySelectorAll("[data-topic], #clear-yes").forEach((button) => button.addEventListener("click", cancel));

  button.hidden = false;
})();
