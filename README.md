# Hearwell

Hearty Hannah is a web chatbot for older adults in their first weeks with new NHS hearing aids. It is a student project, not an official NHS service.

## How Hannah works

- Hannah uses keyword matching and short decision trees to choose from fixed, prewritten answers. She does not use an AI model or LLM, and typed questions never leave the browser.
- A safety check runs before anything else. It looks for sudden hearing loss, pain, bleeding, discharge, dizziness and swallowed batteries. If the words are unclear, she asks a question before suggesting NHS 111.
- Exact words are tried first. If nothing matches, she allows 1 wrong letter in words of 5 to 7 letters and 2 in longer words, and never "corrects" a real word. If a misspelt word may be an urgent symptom, she asks "Did you mean…?" first.
- Every advice answer shows its sources.
- The optional Speak button uses the browser's own speech recognition. Some browsers, including Chrome, may send the recording to their maker's servers to turn it into text.

## Files

| File | What it holds |
|---|---|
| `answers.js` | Audiology contact details, sources, answers and matching rules |
| `spelling.js` | Spelling help for typed questions |
| `pictures.js` | Drawings used in the steps |
| `chat.js` | The conversation and feedback questions |
| `results.js` | Feedback notes kept in this browser |
| `voice.js` | The Speak button |
| `tests/matching.js` | Checks that questions reach the right answer |

## Use it

Open `index.html` in a browser. There is nothing to install.

- **See feedback:** add `?results` to the end of the address. Notes are saved only in the browser that was used, and typed questions are not saved.
- **Check the matching:** `node tests/matching.js`

Contact details come from the University Hospitals Sussex booklet "Hearing aid users information" (published December 2024, review due December 2027). Check them again before any real use.
