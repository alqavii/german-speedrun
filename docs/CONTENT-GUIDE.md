# Content Writing & Audit Guide

For anyone (human or AI) adding or editing words, sentences, conversations, stories, literal breakdowns, or grammar patterns in **German Speedrun**. Every rule below comes directly from real mistakes caught in a 2,356-line editorial pass over the city content.

---

## 0. Core Rule

1. **Calibrate before writing.** Read ~30 lines of the existing target file (`js/words.js`, `js/dialogs.js`, `js/stories.js`, `js/literal.js`, `js/patterns-*.js`) first so your tone, spelling, and formatting match the rest of the app.
2. **Never treat green tests as proof of quality.** `test/city.js`, `test/check.js`, `test/sim.js`, and `test/save.mjs` only prove structure and wiring — they cannot catch American English, stiff textbook prose, lazy `,-` plurals on countable nouns, English calques, factual slips, or wrong grammar explanations.

---

## 1. House Style: British English & Plain Voice

This app is written in **natural, plain British English**. Never mix in American English or textbook jargon.

### Spellings
- `-our`: `colour`, `behaviour`, `neighbour`, `flavour` (not `color`, `behavior`, `neighbor`, `flavor`).
- `-re`: `centre`, `metre`, `theatre` (not `center`, `meter`, `theater`).
- `-ise`: `organise`, `caramelise`, `realise`, `summarise`, `criticise` (not `-ize`).
- Other UK forms: `per cent` (not `percent`), `enquire` (not `inquire`), `speciality` (not `specialty`), `spelt` / `spoilt` / `learnt` (not `spelled` / `spoiled` / `learned`), `towards` (not `toward`), `grey` (not `gray`), `cosy` (not `cozy`).

### Everyday vocabulary
| Use | Avoid |
|---|---|
| `flat` | `apartment` |
| `holiday` / `holidays` | `vacation` |
| `post` / `registered post` | `mail` / `registered mail` |
| `cornflour` | `cornstarch` |
| `cloth bag` / `tote bag` | (prefer plain `cloth bag` where natural) |
| `rubbish` | `trash` / `garbage` |
| `marks` | `grades` (for school marks) |
| `building fee` / `service charge` | `HOA fee` / `condo fee` |
| `officialese` | `legalese` (for `s Amtsdeutsch`) |
| `(woman)` / `(man)` | `(female)` / `(male)` / `(f.)` |

### Natural English voice
- **Use contractions in speech and everyday sentences:** `I'm`, `don't`, `didn't`, `doesn't`, `let's`, `that's`, `we're`, `you're`, `won't`, `I've`, `here's`. Avoid stiff textbook phrasing like *"I do not want to keep you"* or *"Let us move on"*.
- **Use natural English word order** — never mirror German clause order:
  - Avoid: *"Because of the strike no train is running."* → Write: *"No trains are running because of the strike."*
  - Avoid: *"Despite his tiredness he smiled."* → Write: *"He smiled despite being tired."*
  - Avoid: *"Instead of a car she is buying a bicycle."* → Write: *"She is buying a bicycle instead of a car."*
  - Avoid: *"The soup was unfortunately clearly oversalted."* → Write: *"Unfortunately the soup was far too salty."*
- **Plain-spoken explanations, zero grammar-book jargon or shorthand:**
  - Avoid: *"Extended participial attribute in front of the noun"* → Write: *"A whole phrase packed in front of the noun"*.
  - Avoid: `std überprüfen` → Write: `(standard: überprüfen)`.
  - Avoid meta-labels in glosses like `(standalone)` → Write natural English (`to get used to something`).
  - Avoid dry textbook phrasing in `PATTERN_WHY` (`js/literal.js`). Show the concrete image or origin:
    - Bad: *"In written German, trotz, wegen, während and statt expect the genitive because they behave like old noun phrases."*
    - Good: *"Three of these words used to be nouns: der Trotz (defiance), die Wege (ways), die Statt (place). So statt des Kuchens is 'in the place of the cake', and the 'of the' is the genitive. In speech many people use the dative instead (wegen dem Regen)."*
    - Bad: *"B2 prefixes shift meaning systematically: ent- marks emergence or removal..."*
    - Good: *"The little word in front tells you what happens: ent- = out of or away (entziehen, pull away), zer- = to pieces (zerfallen, fall to pieces), miss- = wrongly, the same as English mis- (missverstehen, misunderstand)..."*

---

## 2. Vocabulary, Plurals, Genders & Themes (`js/words.js`, `js/words-2.js`, `js/city.js`)

### Plurals — two traps to never fall into
1. **Never write abbreviated dictionary suffixes.** The engine renders `die ${w.pl}` and expects full plural words in typing cards.
   - Bad: `r Partyhut,¨-e`, `e Girlande,n`, `r Tierarzt,¨e`, `s Osterei,er`
   - Good: `r Partyhut,Partyhüte`, `e Girlande,Girlanden`, `r Tierarzt,Tierärzte`, `s Osterei,Ostereier`
2. **Never lazily write `,-` on countable nouns whose plural equals the singular.** Nouns ending in `-er`, `-el`, `-en`, `-chen`, `-lein` (and neuter `-e` collectives like `s Gewölbe`) usually take an unchanged plural, **not** no plural:
   - Bad: `r Busfahrer,-`, `r Makler,-`, `r Gastgeber,-`, `r Dachdecker,-`, `s Geländer,-`, `s Gewölbe,-`, `r Erker,-`, `s Bedenken,-`, `r Redner,-`
   - Good: `r Busfahrer,Busfahrer`, `r Makler,Makler`, `r Gastgeber,Gastgeber`, `r Dachdecker,Dachdecker`, `s Geländer,Geländer`, `s Gewölbe,Gewölbe`, `r Erker,Erker`, `s Bedenken,Bedenken`, `r Redner,Redner`
   - Reserve `,-` **strictly** for genuine uncountable mass or abstract nouns (`s Konfetti,-`, `r Datenschutz,-`, `e Gastfreundschaft,-`, `r Rauch,-`).

### Genders, spellings & headwords
- Double-check regional/Austrian/Swiss and tricky loanword genders (e.g. `s Schlagobers`, not `r Schlagobers`; `s Attest`, not `r Attest`; `s Abteil`, not `r Abteil`).
- Use the standard Duden headword spelling (e.g. `e Bulette`, not `e Boulette`).
- Use idiomatic citation forms for phrases (e.g. `seine Hände in Unschuld waschen`, not `die Hände in Unschuld waschen`).
- Ensure the `MEET` sentence article matches the noun's gender (never `Eine *Sachverständige*` for masculine `r Sachverständige`).

### Themes & City wiring
- **Zero duplicate word IDs** across `js/words.js` and `js/words-2.js` (`if (WORD[w.id]) continue` silently drops duplicates).
- **Zero duplicate theme names**, **zero empty themes**, **zero `(sorted)` labels**, and keep themes concise (**1–3 themes per level** where possible, folding tiny 1–6 word stubs into real themes).
- **Never mix non-casual words into a `| casual` theme** (or vice versa) — `test/check.js` ties `casual` themes strictly to `CASUAL_GROUPS`.
- **Differentiate identical English glosses** inside the same theme using natural English (e.g. `allotment garden` vs `allotment garden (Schreber plot)`, `small garden gate` vs `large garden gate`, `till receipt` vs `receipt`) — never ugly tags like `(standalone)`.
- **Keep `js/city.js` `also:` lists clean:** zero self-duplicates (words already in the place's own `themes:`) and zero out-of-level entries (ignored by `cityFocus`).
- **Keep theme names in `js/city.js` matching `js/words*.js` exactly** — including British spellings (`Colours`, `behaviour`).

---

## 3. Natural German Sentences, Dialogs & Stories

### Watch for English calques and stiff phrasing
| Bad (calque / awkward) | Good (natural German) |
|---|---|
| `Fair genug!` | `Na gut!` |
| `Ihre Hypertonie meint einen zu hohen Blutdruck.` | `Ihre Hypertonie bedeutet einfach einen etwas zu hohen Blutdruck.` (`meinen` is for people, `bedeuten` for words/terms) |
| `damit mein Kopf nicht mehr kreisen musste` | `damit meine Gedanken nicht mehr kreisen mussten` |
| `wie gut Ruhe tut` | `dass Ruhe so guttut` |
| `wenngleich die Scheiben dreifach verglast sind` | `wenngleich die Fenster dreifach verglast sind` |
| `Apfelschorle trocken und herb` | `Der Weißwein ist trocken und ziemlich herb.` |
| `Sauerteig führen` | `Sauerteig pflegen` |
| `Das nehme ich mit` / `Kopf hoch` misuse | Check collocation with how native speakers actually talk |
| `die Pizzaschachtel` as `Pizza-Schachtel` → `Papier` | `Pizzaschachtel` → `Altpapier` |

### Watch for redundancies and unnatural number
- Redundancies: `Geschmack besser schmecken` → `Geschmack besser wahrnehmen`; `unter den Teig unterheben` → `unter den Teig heben` / `vorsichtig unterheben`.
- Unnatural singulars where German speaks in the plural: `Maultaschen` (not `eine Maultasche`), `Essgewohnheiten` (not `unsere Essgewohnheit`), `Konservierungsstoffe` (not `ohne Konservierungsstoff`).

### Factual & internal consistency
- Check every story and dialog line for basic logic and facts:
  - A castle guide cannot say the castle was destroyed in a war and two lines later ask *"Stimmt die Sage, dass die Burg damals nie erobert wurde?"*
  - In a rocket launch dialog, every gram counts *at launch*, not *"sobald die Rakete die Atmosphäre verlässt"*.
  - Keep character ages, pronouns, du/Sie register, and previous lines consistent within each dialog and story.

### Grammar accuracy in examples & notes
- **Verify the rule you claim.** Example bug caught: `wie man hört` claimed to trigger Konjunktiv I, when in reality the clause after `wie man hört` stays indicative (`hat`, not `habe`), unlike after `es heißt`.
- **`ohne / um / anstatt ... zu` requires the same subject in both clauses.** Never write *"Ohne auf den Bildschirm zu schauen, wurde es still."* → *"wurde ich ruhig."*
- **Watch Präteritum vs. Konjunktiv II:** don't put `konnte` where the meaning is hypothetical `könnte`.
- **Match Grammar Lens tags** (`dat`, `acc`, `gen`, `v2`, `vend`, `conn`, `r`, `e`, `s`) accurately to the marked phrase (e.g. an accusative participle adjective is `acc`, not `conn`).
- **Keep careful-place rules strict** (see `docs/city/CONTENT.md` and `note:` lines in `js/city.js`): serious tone for recent history, neutral politics, interfaith belief with fixed condolences explained, no diagnosing for mind/hospital, stereotypes only as a subject, register/who-to-whom for slang, strength/timing for love, standard DACH terms where noted, no copyrighted lyrics or poems.

---

## 4. Literal Parts & Reasons (`js/literal.js`, `js/words-2.js`)

- **Always split transparent compounds and prefixed verbs** — don't leave them blank:
  - `auf·schnappen=up·snap~You snap it up like a dog catching a biscuit.`
  - `lieb·los=love·-less`
  - `Jahr·gang=year·going`
  - `voll·mundig=full·mouthed`
  - `halb·trocken=half·dry`
  - `Reb·sorte=vine·kind`
- **Keep parts genuinely literal, not paraphrased:**
  - Bad: `Festival·bändchen=festival·wristband` → Good: `Festival·bändchen=festival·little band`
  - Bad: `von Amts wegen` → `@of office way` → Good: `@on office's account` (with a note explaining the old postposed `wegen`).
  - Bad: `wie dem auch sei` → `@as that-dat also be` → Good: `@how to-that also be`
  - Bad: `zur Kenntnis nehmen` → `@to-the notice take` → Good: `@to-the knowledge take`
  - Bad: `in Erwägung ziehen` → `@into consideration draw` → Good: `@into weighing-up draw`
- **One-to-one token alignment** on `@phrase` entries, **including `...`** (e.g. `zwar ... aber` → `@admittedly ... but~...`).
- **Every `@phrase` gets a plain-English `~why` reason.**
- **Never put a stray `=` inside `~why`** (write `for the equals sign` or `means`, not `=`; `test/check.js` flags it).
- **Keep `LIT_EXTRA` glosses crisp** (under ~60 chars; no mini-essays).

---

## 5. Grammar Patterns (`js/patterns-*.js`)

- **Test the exact target structure.** If a pattern teaches adjectives taking prepositions (`abhängig von`), test `Wir sind [von/mit/auf] dem Wetter abhängig.` — do not test the verb `abhängen von`.
- **Never use real German words or valid variants as wrong decoys.** For `-ung`/`-heit`/`-keit`/`-schaft`/`-tum`/`-nis` drills, replace accidental real words (`Eigenheit`, `Ergebung`, `Sicherung`, `Zeugung`) with unmistakable non-words (`Eigennis`, `Ergebheit`, `Sicherschaft`, `Zeugheit`).
- **Keep `PATTERN_WHY` concrete and jargon-free** (see Section 1).

---

### Sentences for the rule of a chat (`t` lines in `js/path.js` to `js/path-4.js`)
Every chat has four, right after its `r` line: `t German / also right = English | tip`. The learner sees the English and has to write the German with the rule they've just found.
- Use the rule with **other words** than the chat and its `s` lines, and in A1 only words taught by then. `test/check.js` proves both. From A2 on a new word shows its meaning on the card. Check that it's the right one: `Bergen` came out as “to recover” until the chat got `+ Bergen = mountains`.
- Where the rule is about building long words, the card shows no meanings, because they'd give the word away. Put the parts in the tip instead: `cup: die Tasse`.
- Whatever the English leaves open goes in the tip: `to a friend`, `to a stranger`, `use denn`, `tell it as a story`. A tip that begins with `start with` also makes the word order strict.
- If a second German sentence is just as right, put it after the ` / `.
- Animals `fressen`, they don't `essen`. Until that word is taught, let a person do the eating.

### Stories of the A1 chats
Every chat needs its own little turn at the end. “The dog did it” was the joke in 29 of 50 chats, and it made them all feel the same. Bruno now has the ones he carries (5, 7, 11, 14, 21, 34 to 36, 38, 49). Leave it at about that.

---

## 6. Workflow for Future Batches & Audits

### When generating content (including via subagents)
- **Paste Sections 1–5 (or point directly to `docs/CONTENT-GUIDE.md`) into every subagent/batch prompt** — never assume a subagent knows the app uses British English, full plurals, unchanged plurals instead of `,-`, or plain-spoken notes.
- Prefer **smaller reviewed batches** over generating thousands of entries blind.

### Stage 1 — Automated checks (catch mechanical errors)
Run all repo tests:
- `node test/city.js`
- `node test/check.js`
- `node test/sim.js`
- `node test/save.mjs`
- `node test/page.mjs` (when changing UI or large content batches)

Plus custom sweeps for what the repo tests miss:
1. **Abbreviated plurals** (starts lowercase, contains `¨`, `,`, whitespace, or leading `-`, or shorter than `de.length - 2`).
2. **Countable nouns marked `,-`** — flag every noun with `pl === '-'` ending in `er`, `el`, `en`, `chen`, `lein` (plus `-e` neuters like `Gewölbe`, `Gebäude`, `Gemälde`) and inspect each one.
3. **Duplicate word IDs** across **both** `js/words.js` and `js/words-2.js`, plus duplicate/empty/`(sorted)` themes and duplicate identical English glosses within a theme.
4. **American English spellings & terms** (`\b(color|colors|behavior|neighbor|neighbors|flavor|center|meter|percent|inquire|specialty|vacation|apartment|cornstarch|legalese|registered mail|HOA)\b`, `-ize\b`, `\b(spelled|spoiled|learned)\b`, `\btoward\b`).
5. **Textbook shorthand & jargon** (`\bstd\b`, `\(standalone\)`, `\(female\)`, `\(male\)`, `\(f\.\)`, `Extended participial`, `Funktionsverbgefüge` without plain explanation).
6. **Missing compound/prefix splits** in `LIT_WORDS_2` (transparent compounds, `-los`, `-lich`, `-bar`, `-ig`, `auf-`/`ein-`/`ab-`/`ver-`/`be-`/`ent-`/`zer-`).
7. **`LIT_PHRASES_2`** token-count mismatches (including `...`), missing `~why`, and stray `=`.
8. **`city.js` `also:`** self-duplicates and out-of-level entries.
9. **`MEET` sentence article-gender mismatches** on singular nouns.

### Stage 2 — Mandatory editorial read-through (catch what scripts never will)
Before calling any content batch "done", **actually read** the output — at minimum every new dialog, every new story, every new pattern item & `PATTERN_WHY`, and a thorough sample (ideally all) of new word lines — asking three questions:
1. *Would a native German speaker actually say this word, plural, gender, and sentence?*
2. *Does every English sentence, gloss, and note sound like natural, plain British English matching the rest of the app?*
3. *Are all facts, story logic, and grammar explanations strictly true?*

If you used a script to validate your work, assume there are still language bugs until Stage 2 is done.
