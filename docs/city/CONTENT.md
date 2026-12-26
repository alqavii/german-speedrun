# Filling the city

For whoever writes the words and exercises. The plan is at the top of [js/city.js](../../js/city.js), the design in [the spec](../superpowers/specs/2026-12-25-city-map-design.md).

Run `node test/city.js`. It names every level that is still empty, and which locks wait for one. On 2026-12-25 that is 131 of 249.

## What one level needs

| Part | How much | Where it goes |
|---|---|---|
| Words | 25 to 50, in one to three themes | `js/words.js` or `js/words-2.js`, then the theme name on the `themes:` line of the place |
| A first sentence for each word | 1 | `js/meet.js` or `js/meet-2.js` |
| Literal parts and the reason | for every phrase | `LIT_PHRASES` in `js/literal.js` |
| A conversation | one for each place at least, better one for each level up to B2 | `js/dialogs.js`, then the id on the `talks:` line |
| Something to read | where the note asks for it | `js/stories-2.js`, then the id on the `reads:` line |

Cards are made from the words by the app, so there are no single exercises to write. NOTES.md explains each format.
For a grammar place the content is patterns, in `js/patterns-*.js`.

## Order

1. Levels that a lock waits for (`test/city.js` lists them). Until they are filled, the zones cannot open.
2. The other A1 and A2 levels, because beginners see those plots first.
3. B1, then B2 and C1 in the city.
4. The zones: valley, island, government quarter.

## Rules

- **Read the level line and the note first.** The line says what belongs there, the note says what makes this place different.
- **Never repeat a word** the app already has. If a word belongs to two places, it lives in one and goes on the `also:` line of the other.
- **Meaning, not lists.** Every phrase gets its literal parts and the reason it is said like that.
- **Words before topics.** Choose what someone would really say or hear there. A B2 level is not harder names for things, it is what you need to say more.
- **Two mixed bags to sort:** "Everyday words" and "Grown-up German" sit at the tailor's. Move each word to where it belongs.
- **Shared themes to split:** "Money, bank and bureaucracy" (bank, town hall), "Books, films and music" (library, cinema, concert hall), "Hobbies, sport and music" (club, stadium, concert hall), "Politics, law and journalism" (parliament, court, TV tower), "Science, space and nature" (school, island).
- **Careful places:** recent history has no jokes. Politics stays neutral. Belief is for all religions. Mind and hospital never make the learner diagnose anyone. Stereotypes are a subject, never a fact.
- **Only free texts:** no song lyrics or poems that are still under copyright.

## After every place

`node test/city.js`, `node test/check.js` and `node test/sim.js`. Several thousand new words change the pace of the daily course, and `sim.js` says when a promise breaks: then adjust `COURSE_SPAN` in `js/course.js`.
