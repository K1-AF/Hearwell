# Hearwell

Hearty Hannah is a web chatbot for older adults in their first weeks with new NHS hearing aids. It is a student project, not an official NHS service.

## How Hannah works

- Hannah uses keyword matching and short decision trees to choose from fixed, prewritten answers. She does not use an AI model or LLM, and typed questions never leave the browser.
- A safety check runs before anything else. It looks for sudden hearing loss, pain, bleeding, discharge, dizziness, signs of infection, ear injuries, and batteries that have been swallowed or are stuck in an ear or nose. If the words are unclear, she asks a question before suggesting NHS 111.
- Signs of an emergency (such as a stroke, chest pain or thoughts of suicide) get 999, 111 or Samaritans, never a hearing aid answer.
- If hearing has got worse, she asks how quickly. A change over days or weeks leads to NHS 111, and a slow change leads to a hearing test.
- Exact words are tried first. If nothing matches, she allows 1 wrong letter in words of 5 to 7 letters and 2 in longer words, and never "corrects" a real word. If a misspelt word may be an urgent symptom, she asks "Did you mean…?" first.
- If she still can't match a question, she offers the two closest topics: "Did you mean one of these?"
- If a question has two problems, she answers the first and offers a button for the second: "You also mentioned the battery."
- "Help", "menu" and "start" show the topics.
- There are two views: the main menu and the chat. The Main menu button is always at the top of the chat, and the browser's Back button goes to the main menu too.
- Clear chat, also at the top of the chat, asks first, then removes the messages and goes to the main menu. Feedback notes are kept.
- "Drop-ins near me" asks where the person lives. They can press an area, or type a town or postcode. Hannah remembers it until the chat is cleared or the page is closed. It is not saved, and she does not use the device's location.
- Exact times are given only for Brighton, Hove, Lewes and Peacehaven. Published lists disagree about other parts of Sussex, so there she names the towns and says to call first. Check `AREAS` and the `area` answers in `answers.js` when the hospital's booklet changes.
- On a laptop, desktop or tablet, the whole main menu fits in the window without scrolling. Its sizes follow the height of the window.
- Replies are short: one block of advice, then buttons. Contact details are behind "Need a person?" and local places are behind "Drop-ins near me".
- Every advice answer shows its sources.
- The optional Speak button uses the browser's own speech recognition. Some browsers, including Chrome, may send the recording to their maker's servers to turn it into text.

## What Hannah does not cover

"About and privacy" on the main menu says who Hannah is for. If a question is outside that, she says so and points to someone who can help. These answers have ids that start with `out` in `answers.js`.

| Question about | Where she sends people |
|---|---|
| Tinnitus | GP, Tinnitus UK, and 999 or A&E for the warning signs the NHS lists. Noise that beats like a pulse gets an urgent GP appointment |
| Implants and bone anchored aids | The hospital team that looks after them |
| Children's hearing aids | Asks "a child or an adult?", then the child's audiology team and the National Deaf Children's Society |
| Private hearing aids and prices | The company that supplied them, or how to get NHS aids |
| Hearing tests | Audiology or a GP |
| Waiting times and choosing a hospital | Their GP surgery or audiology |
| Anywhere outside Sussex | Their own audiology service and RNID |
| Feeling low or lonely | Someone they trust, a GP, local groups and RNID. Samaritans if they are struggling to cope |
| Other health problems | Pharmacist, GP or NHS 111 |
| Everyday chat, such as jokes or weather | Back to hearing aid topics |

Safety checks run before these, and questions about using hearing aids still win. "My grandson swallowed a battery" gets 999, not the children's answer.

## Where advice is thin

Some questions have no clear published answer, so Hannah says so or sends people to audiology: exercise, flying, borrowing a hearing aid during a repair, and home insurance. A few sources could only be read through search results, because the sites block automated visits. Open every link in `SOURCES` before relying on it.

## Files

| File | What it holds |
|---|---|
| `answers.js` | Audiology contact details, sources, answers and matching rules |
| `spelling.js` | Spelling help for typed questions |
| `pictures.js` | Drawings used in the steps |
| `chat.js` | The conversation and feedback questions |
| `results.js` | Feedback notes kept in this browser |
| `voice.js` | The Speak button |
| `tests/matching.js` | Checks that questions reach the right answer, and that replies stay short |
| `tests/phrases.csv` | More test questions. Opens in Excel, and new rows are tested automatically |

## Use it

Open `index.html` in a browser. There is nothing to install.

- **See feedback:** add `?results` to the end of the address. Notes are saved only in the browser that was used, and typed questions are not saved. Answers about suicidal thoughts are never recorded.
- **Check the matching:** `node tests/matching.js`

Contact details come from the University Hospitals Sussex booklet "Hearing aid users information" (published December 2024, review due December 2027). Check them again before any real use.
