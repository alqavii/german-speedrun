# German Speedrun

Learn German from A1 to C1 by spotting patterns, then by using whole sentences. The aim is to read German literature, write, speak and follow everyday talk. Guess first, and the rule appears once you crack it. Right answers print a German landscape, colour by colour.

- **Live URL**: https://despeedrun.online

## What's in it

- **130 grammar patterns** across 10 worlds (Decoder, Gender, Plurals, Present, Cases, Past, Word order, Word building, Numbers & time, Advanced), A1 to C1 — every pattern includes a visual **Formula**, **Memory Hook**, and **Watch Out trap**.
- **10,456 words and phrases** (A1–C1), the useful ones first. Every single word comes with a sentence of its own, and about 3,150 are met in two or more.
- **Casual German** (`#casual`): 2,055 of those are texting, sweet talk, slang and everyday lines, with notes on literal meaning and tone, plus 12 text threads and 11 spoken chats. Text abbreviations (`hdl`, `vllt`) are read aloud in full, taken from a note that starts "Short for".
- **129 strong & irregular verbs** grouped by vowel family.
- **One short chat a day (A1–B1)**: 110 chats across three tracks you can jump straight into — **A1** (50 chats, first 300 words & core grammar), **A2** (30 chats, everyday spoken & standard German), and **B1** (30 chats, work, debates, nuanced spoken & formal German). Each introduces new words and a rule or register tip, ends with you saying your side, and finishes for the day. Nothing in it asks you to make up a text from nothing.
- **89 conversations** (A1–C1) in **Speak**: say each of your lines after the other person, then answer from memory with their line as the cue.
- **15 real books** in **Read**, open from day one: eleven pieces by Kafka, with all of *Die Verwandlung*, and four Grimm tales, in the original German. Every word explains itself, every sentence has its English. Ten of them have a real human voice (LibriVox).
- **69 graded interactive stories** (A1–C1, up to 300 words) in **Read** with live **Grammar Lens** toggles (Genders, Verbs, Cases, Connectors, English, Listen First), clickable words, audio, linked patterns, and comprehension checks.
- **11 landscapes** (*Die Alpen*, *Altstadt*, *Schwarzwald*, *Nordsee*, *Der Viadukt*, *Berliner Nacht*, *Weihnachtsmarkt*, *Neuschwanstein*, *Hamburg*, *Die Heide*, *Rügen*) in three editions each, 20 colours each. Some editions bring their own weather: snow, rain, stars, falling leaves. The Christmas market opens at 8 cracked patterns, Neuschwanstein at 14, Rügen at 20. Finished ones hang under Progress and can be downloaded.
- **Interactive Grammar Labs** in **Tables**: live **Declension Builder** and **Verb Lab + Sentence Slot Diagram**, plus click-to-highlight reference tables.
- **Texting simulator** (`#texting`): a phone with six people who answer whatever you type, with feedback on your German beside it. Replies come from an AI model through `api/texting.mjs`; chats stay in the browser.
- **14 Blitz decks** (60-second runs racing your ghost best score). On a wide screen Play and a Blitz run fit the window: the page does not scroll, and the verdict covers the foot of the column so nothing moves. The clock only runs while a question is open: every answer waits for you, and a miss costs three seconds.
- **You set the pace**: every answer stays until you press Continue, `Space` or `Enter`. "Next card: by itself" in the settings moves on after a right answer, once there was time to read it and the voice has finished.
- **Fixed colours**: blue = der, pink = die, yellow = das, green = right, red = wrong.
- **Volume slider** (0–100%) in the header and Settings controlling both chimes and German speech.
- **Automatic Cloud Save**: Automatically saves your personal progress privately to **Vercel Blob** via `/api/progress` (no accounts: each device asks once for the passphrase in `SAVE_PASS`, then your progress is there, and concurrent devices merge cleanly).

## How it decides what you learn (`js/learn.js`)

- **Memory**: every word has its own strength (days until it starts to fade) and difficulty, updated with FSRS-5. It comes back when the chance of remembering it drops to 85%. A saved word is `[box, due, last, misses, strength, difficulty]`; the box is only for show and for picking card types.
- **Grades** come from correctness, speed and help: missed, slow or helped, good, quick. Picking from a list proves less than recalling, so it moves a word less.
- **Your own memory** (`S.fit`, 1 = average) stretches or shrinks every gap as real reviews beat or miss the prediction.
- **New words per day** follow your daily goal (15, 30, 50 or 100 cards) and your hit rate: up to a third of the cards when you remember 9 of 10, fewer when reviews pile up. A fixed number can be set under Progress.
- **Patterns** crack at 5 of 5, at 7 of the last 8, or sooner with quick answers. The first cards of a pattern show solved examples to work the rule out from, one of them from a `RIVALS` pattern when you have met one.
- **Sentences** (`js/sentences.js`) are remembered like words, in `S.s`: `[box, due, last, misses, strength, difficulty, steps seen]`.
- **Weak spots**: the tag you miss most (gender, cases...) gets up to a quarter of the cards in Mix.
- **Ink**, counted in quarter colours (`INK_PER_COLOUR = 4`, so 20 colours finish a print): reviews of already-learned words, sentences or cracked patterns add no ink. Picking a new or learning card prints ¼ colour, recalling it prints ½ colour, and cracking a pattern prints 1 more. Pending quarters wait in `S.ink`.

## The course (`js/course.js`)

- **One order for all words** (`COURSE`): the most useful few hundred by hand, then the levels overlap and the themes are mixed. Every sixth new word is a casual line.
- **Grammar opens a little with every few words you know** (`PATTERN_AT` in `js/engine.js`), so it never waits for months.
- **A right sentence is also a review of the other words in it** (`creditSentence`): a lot when you typed or said it, a little when you only read it. That is what pays for more new words.
- **The day is planned in parts** (`runPlan`): review, new, sentences, speaking, reading. Whatever had less than a fifth of your week so far gets half as much again.
- **What you read** (`nextStory`) is the unread story you know the most words of. When all are read, the one read longest ago comes back after 12 days. Words you look up are due at once.
- `node test/sim.js` runs this very code for a year at each daily goal with a learner who forgets like FSRS says, and fails when a promise breaks: words known, share remembered, days without new grammar, size of the backlog.

## How Play picks cards

- After the first meeting, most word cards are **whole sentences** made from the word's example: build it from tiles, hear it and pick the meaning, hear it and type it, or fill the gap.
- The **Decoder** sound shifts (th = d, d = t...) crack after 3 right in a row. Once 3 are cracked, the route skips the rest (spelling rules and false friends stay), and they no longer come back as random revisits.
- Listening cards show nothing but the play button: no English, no hint.

## The daily run

**A day with a chat** (`js/daily.js`, the 110 chats in `js/path.js`–`js/path-4.js`: 50 A1, 30 A2, 30 B1) is the usual one: **again** (an earlier chat, your side of it from memory), **review** (due words, several to a sentence), **new** words, today's **chat** (hear it, read it, one question about it, find the rule, then use the rule in four new sentences), and **play** (up to five new sentences on your own, typed or said). A1 chats use only words taught so far; A2 and B1 chats blend natural spoken and formal German with tap-to-gloss dictionary lookups. A day has up to 40 reviews at the goal of 30 minutes (`REVIEWS_MAX`), so a pile is worked off beside the chat. Only with more than twice that waiting is there no new chat that day, and never two days in a row (`rested` in the record of the day), so that everybody gets on. A word missed three times that still doesn't hold (`sticky`) is taught again in its line instead of asked for once more, and sentences with it come as tiles.

What keeps a chat day from being too easy (each point is tested in `test/check.js`):
- **Help comes when you ask for it.** Clues, examples and the solved lines sit behind the hint button and show up after the answer. A word that looks like its English twin (`canGuess`) isn't shown at all: you guess it first.
- **You build sentences you haven't seen.** A new word comes back in another sentence than the one you met it in where there is one, and the sentences of `t` and `s` lines are kept out of the chat page. Tiles always hold one word too many.
- **The pace follows you.** With nine of ten right the day offers another chat, up to `CHATS_A_DAY` for the daily goal (30 cards: three chats). With eight of ten it's half as many. Below that, or with more than 25 words waiting, one chat is enough. A chat that went well comes back after a few days, one that didn't comes back tomorrow (`finishChat`).

 You can switch straight to A1, A2, or B1 from the daily start screen.

**Skipping ahead** (`leapCard`, `leapOver` in `js/daily.js`, `leapNext()` in `js/app.js`) is for whoever knows more than the course thinks. It asks one new sentence from each chat ahead, without help. Right, and the chat counts as done. After a mistake the same chat asks once more, and the second mistake ends the test. Ten chats at a time, then you can go straight on. Words you did not use are taken on trust and come back within ten days. The start page offers it, and after a chat with 95% right it is the main button.

**What a beginner sees**: until the short stories open (`storyReady`), the bar in Play shows only Today, Mix and **More**, which opens the other modes (`drawModeBar()` in `js/app.js`). Blitz puts the three easiest decks first, and Read and Check-up say where to start. A page never tells anyone to come back later.

**The long run** is what you get after the B1 chats, or if you choose it in the settings or start at B2/C1:

1. **Review**: due words, patterns and sentences, as before.
2. **Meet**: new words arrive inside a sentence written for them (`js/meet.js`), never on their own.
3. **Sentences**: everyday German. **Bend** keeps one sentence and changes one thing at a time, so the pattern shows itself (`js/sentences.js`, and `js/forge.js` makes 333 more families of five); **Make** asks for a sentence in German; **Reply** asks for an answer to what someone says.
4. **Speak**: a conversation (`js/dialogs.js`). First you say your lines after hearing them, then again with only the other person's line and the English. Without a microphone you type them.
5. **Read**: the next story, heard before it is read, then as many as it takes to reach the day's words. Or a page of a book (`S.set.dailyBook`), or a story written by the AI from the words you are learning (`api/tutor.mjs`, job `story`).

## Real books (`js/books.js`, `books/`)

- `books/<id>.json` holds the text: `de` one line per sentence, `en` the same lines in English (translated for this app), `p` where paragraphs start, `ch` where chapters start. A file loads when its book is opened, and the service worker keeps them all for offline.
- `books/words.json` explains every word form the app's own dictionary does not know: `form: [base, gender, English]`. `node test/check.js` fails if one word anywhere has no meaning.
- `voice` in `BOOKS` names the LibriVox recording (public domain) that `bookTape` plays straight from archive.org, one file for each chapter. It keeps playing while you turn pages, stops when you leave and remembers the place. Nothing is stored here, so it needs the internet.
- Kafka and the Grimm tales are out of copyright. Kafka is as printed (daß, Türe); the Grimm spelling is modern.
- To add a book: write the two files' worth of lines, add it to `BOOKS` and to `ASSETS` in `sw.js`, and run the tests.
- `lookupIn(word, line, n, story)` in `js/engine.js` says what a word means **in its sentence**: "macht … auf" is aufmachen, "Sie" in mid-sentence is the polite you. `SEP_EN` lists the prefixed verbs whose meaning you cannot guess from the parts.

## The city (`#city`)

- A drawn town that is a **menu**: tap a building to practise its topic. 76 places in nine districts, with everyday topics in the town and grammar in the workshop lanes (Werkstattgassen). It has no learning rules of its own; everything it shows comes from what you already know.
- **It grows by level.** Before you start a topic there is open country with a wooden sign. Each level you learn gives the place a bigger picture, from a coffee cart to a proper café. Houses, streets and squares follow, so a village becomes a town. Nothing ever shrinks.
- **Neglected places** have dark windows and somebody who waves at you.
- **Three districts are out of town**: Werftinsel, Märchental, Regierungsviertel. The boat, the coach and the tram on the map are the lock, the progress and the way there in one.
- The light follows your clock and the season follows the date. The pause button in the city stops everything that moves. The city does not follow the system setting for less motion, because that is often off by accident.
- Arrow keys move the map, plus and minus zoom, and **List** shows all places as a plain list for screen readers and old browsers.
- **To look around** without learning anything first: `#city?all` opens everything, `#city?winter,night,39` sets the season, the light and the height of the buildings (first digit: which picture), `#city?p60` shows a town at 60 percent, `xmas` the Christmas market.
- **A new place** needs its lines in `js/city.js`, a spot in `js/city-map.js`, open country in `js/city-wild.js` and a drawing (`K.place(id, { who, draw(n, s) })`). `node test/city.js` names whatever is missing, and paints every picture in every light and season.

## Shortcuts

`1–4` answer / tile · `Space` / `Enter` next · `H` progressive hint (twice for full rule) · `E` pattern dossier · `R` hear audio · `S` slow audio · `Backspace` undo tile · `←` `→` turn the page in a book · `?` shortcuts guide

## Phone app

- Up to 820px wide (and phones on their side) the site is an app shell: `css/site.css` after "Phone app shell", and `js/shell.js`. **Nothing scrolls**, except the thread in Texting. The city map is dragged.
- **Pages** (`js/pager.js`): whatever is too long for its `.box` is cut into pages, never through a line, a picture or a button. A strip below the box turns them, and so does a swipe up or left. `bring(el)` opens the page something is on (on a wide screen it scrolls there). `Pager.first(box)` goes back to the start. A box with `data-own` brings its own buttons, like a book. The box sends a `page` event when its page changes.
- **Tiles** (`js/phone.js`): Patterns, Read, Words, Casual and Tables open with one screen of landscapes. Behind each is a short list, and behind that the thing itself. `HUB` remembers how deep you are, every step is an entry in the browser's history, so the phone's Back button takes one step back. Tapping the place in the bar again leads to its first screen. The line on a tile shows how much of it you know.
- **Little text**: a phone shows the task and one reason. The rest waits behind **More** (after an answer, on the start page, on the last page of the day) or behind the three dots (a story, a book). Nothing is gone, it is one tap away. `.only-phone` and `.only-wide` are for texts that differ. Before you add a line of help on a phone, take one away.
- The picture gets all the room the card leaves before and after a run, and is a strip during one. If a card would need a second page, the picture steps aside for that card (`.tight`).
- Swipe left or right to change tab when there is no page left to turn. Leaving Play keeps the card you were on. Swiping is off during a Blitz run.
- Long views are split with `.segs` sub-tabs: a host has `data-at`, buttons `data-go`, parts `data-seg`. On a wide screen every part shows at once.
- The menu has five places, some with two pages: `GROUPS` in `js/shell.js`. `TABS` (the swipe order) is made from it.
- A new view needs: a `.box` around its long part, a place in `GROUPS`, and `setSeg()` after a redraw if it has sub-tabs. Then add it to `pages` in `test/page.mjs`, which looks for anything that scrolls or is cut in two.

## Look

- **Which way a card goes**: `dir` on a card (`de-en`, `en-de`, `de-no`, `no-de`) draws the German/English tag. German is always the filled block and always in Vollkorn; English is in Fira Sans.
- The page takes its ink from the landscape on the press: `drawPrint()` in `js/app.js` sets `--night` and `--sun`, and every neutral in `css/site.css` is mixed from them.
- Two typefaces: Vollkorn for German and titles, Fira Sans for everything else. One corner shape, `--cut`. Solid blocks, no outlines.
- A colour you have not earned is drawn in the print's own dark ink, so a picture always looks finished.
- `test/prints.html` shows every print at 20, 9 and 0 colours, as wide strips, and in its other editions. `test/phone.html?v=play,read` shows phone sizes.

## Teaching the meaning, not just the translation (`js/literal.js`)

- Every phrase has a meaning **for each German word**, in the same order ("es tut mir leid": it, does, to me, sorrow), and an idea when that is not enough. Compounds and prefixed verbs are split the same way (Hand, schuh: hand, shoe).
- A new phrase or word shows its parts **with the question**, so the meaning is worked out before it is told. After that they come with the answer, and in the word's details.
- Every pattern has a `why`: shown when it is cracked and on its page.
- Under an answer, the words of a German sentence can be tapped (`meaningIn`).
- A new phrase in `js/words.js` needs a line in `LIT_PHRASES`: `node test/check.js` fails without it.

## Files

- `api/progress.mjs`: Vercel serverless function for private Blob cloud sync (`GET` / `PUT` / `POST`)
- `js/learn.js`: memory, pace, rival patterns, ink, unlocks, cold-probe calibration and checkup nudges (DOM-free)
- `js/checkups.js`, `js/assess.js`: offline Checkup suite — 15 C-Tests (20 gaps each, A1–C1), 36 Pienemann-staged Audio EIT sentences (S1–S6, Forms A & B), `BEND_STAGE` mapping, offline Cold Transfer Audit, Adaptive Placement & CEFR Boss Exams (DOM-free)
- `js/fluency.js`: 4/3/2 (`90s → 60s → 45s`) and Quick Retell (`60s → 40s`) sprints with speak/type modes + Nation's 4-Strand weekly balance tracker
- `js/prints.js`: a drawing kit (mountains, trees, clouds, water, houses, people, weather), the landscapes, their inks and editions, and the SVG renderer. Each landscape has exactly 20 layers. Use only the print's own inks, or `blend()` of them: a fixed colour would show before it is printed. Inks like `frost`, `flakes`, `rain`, `leaves` or `stars` are effects that only some editions have: ask `has()` first.
  - **Print numbers never change their meaning**, so saves need no upgrade. To add landscapes, put them at the end of `PRINTS` and add a line to `COUNTS` with a higher first number (`printNo`, `printPlace`).
  - Many separate elements are slow, long paths are not: draw a wood or a row of windows as one path (`firwood`, `dots`, `strokes`). `seen()` leaves out what a card does not show.
- `js/patterns-1.js`, `js/patterns-2.js`, `js/patterns-3.js`: pattern content, `ROUTE`, and `STRONG` verbs
- `js/words.js`: all vocabulary. `| casual` on a theme puts it on the Casual page; `~ note` adds a note to a word
- `js/casual.js`: the Casual page and its chats
- `js/texting.js`, `css/texting.css`: the phone in the texting simulator
- `api/texting.mjs`: plays the contacts and marks the user's German. `node test/texting.mjs` checks it without calling anyone
- `api/tutor.mjs`: corrects your sentences (`check`), judges an answer that differs from the model answer (`same`) and takes a sentence apart (`explain`)
- `api/_ai.mjs`: what both share: the free Gemini API with `GEMINI_API_KEY` (set in Vercel, Production only). Google may read what is sent on the free tier, and the app says so where you type. `node test/ai.mjs` checks it with a pretend Google
- `js/literal.js`: literal meanings and the reasons behind the patterns
- `js/words-2.js`: common words that `js/words.js` did not have, each on one line with its sentence and its parts
- `js/meet.js`, `js/meet-2.js`: a sentence for each new word. `js/sentences.js`, `js/forge.js`: the bends, everyday lines and replies. `js/dialogs.js`: the conversations. `js/drills.js`: the cards made from them
- `js/course.js`: what comes next and how a long run is shared out (DOM-free)
- `js/daily.js`: the day with a chat (DOM-free); `js/path.js`, `js/path-2.js` (A1), `js/path-3.js` (A2), `js/path-4.js` (B1 + reader): the chats themselves. On a `w` line, a lone `~` as the clue means “looks like English”: use it only when that is true. A meaning given on a `+` line in an A2 or B1 chat counts only in that chat if the word has its own entry (`chatMeaning()`)
- `js/merge.js`: joins the saves of two devices (`node test/save.mjs` checks it). With `SAVE_PASS` set in Vercel, the cloud save only opens with that passphrase
- `js/stories-2.js`: 41 more stories as plain text (the format is explained at the top). A word the dictionary does not know goes on the `#` line, and `node test/check.js` names any that are missing
- `js/stories.js`: the first 28 graded stories with Grammar Lens annotations & quizzes. `cast` names each speaker, and `by` on a line says who speaks it; `castVoice()` in `js/engine.js` finds them a man's or woman's voice
- `js/city.js`: the places, their levels, topics, needs and what each picture shows. The city's rules are in there too (DOM-free)
- `js/city-draw.js`: the drawing kit (light, walls, roofs, people, trees). `js/city-parts.js`: things several buildings share
- The buildings: `js/city-old.js` (old town), `city-live.js`, `city-station.js`, `city-green.js`, `city-culture.js`, `city-lanes.js` and `city-craft.js` (workshop lanes and the bridge), `city-far.js` (the three districts out of town), `city-wild.js` (open country)
- `js/city-map.js`: where everything stands and what is in front of what. `js/city-ground.js`: streets, river, squares, ordinary houses. `js/city-rides.js`: boat, coach, tram and gates. `js/city-folk.js`: people and cars. `js/city-talk.js`: small talk
- `js/city-paint.js`, `js/city-worker.js`: paint the pictures in a thread of their own. `js/city-gl.js`: shows them with WebGL 2. `js/city-life.js`: what moves. `js/city-view.js`, `css/city.css`: the page
- `js/shell.js`: the phone app shell (panes, swiping, sub-tabs, keyboard, bottom sheets). `js/pager.js`: pages instead of scrolling. `js/phone.js`: the picture tiles and what is behind them
- `js/engine.js`: card factory, generators, diagnostics, hints, labs, and placement (DOM-free)
- `js/fixes.js`: says what is wrong with **this very answer**. `diagnose(card, said)` lines the answer up with the closest right one and gives the reason: gender, case, person, verb position, a missing word. It may only state a reason it can derive. When it can't, it sets `sure: false`, the pattern's own rule is shown and the button offers the tutor ("Explain my mistake"). `isFormSlip` keeps *kein* for *keine* from passing as a typo, and `turned` accepts "Heute hab ich …" next to "Ich hab heute …".
- `js/app.js`: UI, volume control, Read Studio, Labs, and cloud sync
- `test/check.js`: run `node test/check.js` after any content or engine change. It also compares the numbers in the link preview (`index.html`) with the real counts
- `og-image.png`: the picture in the link preview, 1200 × 630. It has no numbers in it, so it can't go out of date
- `test/sim.js`: run `node test/sim.js` after any change to the pace, the order or the memory
- `test/page.mjs`: run `node test/page.mjs` after any change to the page. It plays whole daily runs in a hidden Chrome (`test/bot.js`) opens every view, story and book, and checks that nothing scrolls on a phone. One part of it: `node test/page.mjs swiping`
- `test/city.js`: run `node test/city.js` after any change to the city
- `test/files.js`: the scripts Node can run, in the order of `index.html`. A new script goes there, into `index.html` and into `ASSETS` in `sw.js`; `check.js` compares the three
