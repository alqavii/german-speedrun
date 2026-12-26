# The city: a map to pick what to practise

Status: approved on 2026-12-25. Plan: [2026-12-25-city-map.md](../plans/2026-12-25-city-map.md).

The full list of places, levels, locks and notes is in `js/city.js`. `node test/city.js` checks it.
Notes for whoever writes the words and exercises are in [docs/city/CONTENT.md](../../city/CONTENT.md).
Lines marked **(my call)** were not decided by the user. Everything else was asked for or approved.

## What it is for

The app decides what comes next. That is good for progress, but there is no nice way to say "today I want food" or "I am weak at cases".
The city is that way: a drawn town you like looking at, where every building is a topic. You tap it, pick, and practise.

It is a menu. It has no rules, points, coins, tasks or lessons of its own. If the map were deleted, nothing about learning would change.

**It must not become**
- a second way of learning, or something you must look after
- a wall of tiny buildings with one label style stuck on all of them (three sketches failed on this)
- something that punishes: nothing built is ever torn down

## Decided

- Drawn at an angle, neither flat nor 3D, in the style of the detailed café study and the app's woodblock landscapes.
- The sky follows the time of day. Season and weather follow the date, stronger than in real life: winter has snow.
- **Not started is an empty plot. Neglected is dark windows, and the three most neglected places have a person waving.**
- Buildings grow **by level**: plain at A1, grand and cute later. Not by share of all words.
- Most topics are in the main city, some of them locked there. Only three separate zones.
- The government quarter has a skyscraper for the economy.
- Zones are reached over a visible, locked path that changes as you get closer. The view slides there. No fades.
- Locks open through the normal daily loop. You can also take a short test.
- A level counts as done at about 80 % of its words.
- Small changes come often: a chair, a flower box.
- Topics that end early get a finishing touch.
- Grammar is its own district and can count for locks.
- Shared building parts, plus one special feature each.
- On phones the map takes over swiping.
- No new words or exercises are written as part of this work.

## The map

76 places: 57 in the city, 19 in the three zones.

```
                        MÄRCHENTAL (up the valley)
              castle · dialects · sayings · tales · poetry · philosophy
                               |  hedge of thorns
        STADTRAND  park · zoo · weather · farm · recycling · sport · airport
                   giant wheel (love) · festival ground
                               |                                 city gate
   WOHNVIERTEL ─────────── ALTSTADT ─────────── BAHNHOFSVIERTEL ───#─── REGIERUNGSVIERTEL
   home · family · school      market square        station · town · hotel       parliament · court
   university* · health        café · market        cars · shop · phone          SKYSCRAPER (economy)
   hospital* · mind*           inn · kiosk · club*  office · start-up*           society · history
   hobby · tools               town hall · church   bank · police                embassy
   architects*                 hairdresser
                    KULTURUFER  cinema · concert · art · library · TV tower · theatre
  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~ the river ~~~~~~~~~ old bridge ~~~~~~~~~~~~~~~~~~~~~~~~~
  WERFTINSEL  (down the river, by ship)        WERKSTATTGASSEN  the grammar lanes
  shipyard · computing · energy · lab          der/die/das · plurals · verbs · cases · past
  physics · sea · space                        word order · word building · numbers · small words …

  * locked inside the city
```

**Why only these three zones.** Each has topics that ask for the same things and belong to one landscape:

| Zone | Opens after | What you see while it is locked |
|---|---|---|
| Märchental: tales, sayings, dialects, old Germany, poetry, philosophy | library and park A2, two past-tense patterns | A hedge of thorns that gets roses, then gaps, then parts |
| Werftinsel: engineering, computing, energy, chemistry, physics, sea, space | school, tools, phone shop and recycling B1, the passive | A rowing boat that becomes a sailing boat, a ferry, and at last a steamship |
| Regierungsviertel: politics, law, economy, society, recent history, Europe | town hall, news, opinions, bank and police B1, polite would-forms | The iron grille of the old city gate, which rises a bit for each thing done |

They open at different times: the valley first (end of A2), the other two during B1.
Inside a zone most places are open at once. A few wait for a neighbour: space needs engineering and physics, the skyscraper needs the bank and the office at B2.
The skyscraper can be seen over the roofs of the main city: at first only its crane, then the steel frame, then the glass tower.

**Locked inside the city:** nightclub, university, hospital, psychology, architects, start-ups. Each has its own small picture that changes, such as the light under the cellar door of the club.

**Changed while building:** the old town now lies at the upper edge, right below the hills, so that the sky with its time of day is in the first view. The Stadtrand is to its left and right instead of above it.

**Changed after the first look (the user's wish): no tiles, a custom city, a bridge.** The first version put every place on the same square plot in a regular grid, and it looked modular. Now:

- The whole ground is one drawing: a winding river with a stone quay, curved streets, a round market square, an old town with a natural outline and what is left of its wall.
- Every place has its own spot by hand, is turned to follow its street, and may be mirrored so that its front looks to the lower right. No place has a square slab under it.
- Ordinary houses, trees, lamps, benches, boats and sheep fill the gaps. They are quieter in colour, have no signs, cannot be tapped and never stand right in front of a place.
- The place "Die alte Brücke" is the real crossing from the old town to the workshop lanes. You can always walk over it: boards and ropes first, a wooden bridge at A1, a stone bridge with a gate house at A2, statues when it is finished. A plain stone bridge for cars stands further up the river.
- The plan is in `js/city-map.js` as [right, down] numbers. `test/city.js` checks that nothing overlaps, stands in the river or blocks a street.

**Changed after the second look (the user's polish round, approved on 2026-12-25).** The user liked the hand-laid city and asked for even rows, one floor, visible ways to the zones, and life.

- **Order on the ground.** Streets come first. Every building stands straight to its street, and all places on a street keep the same distance to it. Building sites are gaps in the row. The church, town hall, café, market and kiosk frame the square, and benches circle the fountain or follow their path. A district has one floor, not one per building.
- **The Werftinsel lies in the harbour in the middle of the city.** Further down the river it felt "in the middle of nowhere". It has quays, cranes, a lighthouse and two piers, and the Kulturufer and the workshop lanes look at it from both sides.
- **The three ways are lock, ride and button in one.** Each stands on the map and changes with every need that is met:
  - *Werftinsel*, a boat: paddle boat, sailing boat, fishing boat, ferry, tug, steamship.
  - *Märchental*, a coach on the forest road: pumpkin, giant pumpkin, pumpkin on wheels, coach, golden coach with horses. The hedge of thorns opens along with it.
  - *Regierungsviertel*, rails: hand trolley, horse tram, steam tram and on to a modern tram. The iron gate rises with each step.
  - While it is shut, a tap shakes it and then shows what is missing. When it is open, a tap starts the ride: about one second, the view goes along, and the same thing brings you back. Flat clouds lie over a shut zone and thin out with every step.
  - The same three ways are buttons on the page with their picture and progress.
- **Life** (`js/city-life.js`, `js/city-folk.js`, `js/city-talk.js`): every lived-in house smokes, and a place that needs care does not. People walk, sit, chat and go in and out of doors; cars, bikes and a tram drive; boats, ducks, dogs and sheep move. The more is built, the more people there are. A tap on somebody gives one of 12 small moves, each person in their own style, and tapping again gets "Du schon wieder!". Small talk comes in small bubbles, two at most, only about what stands in the learner's own city and up to their level. A tap on a bubble shows it word by word.
- **What grew since the last visit rises in front of you**, three places at most: scaffolding, a little dust, people cheer. It is shown once.
- **The day**: shutters open one after the other in the morning, windows light up one by one in the evening. Umbrellas in the rain, scarves in winter, and in December a Christmas market on the square.
- **The city has its own pause button** (`S.set.still`) and does not follow the reduced-motion setting of the computer. On the user's computer the Windows option "Show animations" is off, so the browser asks every page to hold still and the city stood frozen without anybody knowing why.

### It begins as a village (asked for on 2026-12-26)

**Why:** with only a few topics learned it felt "like a bustling town but with all the important buildings being hollowed out". The town should grow with the buildings that get unlocked: more houses, better roads, a nicer market square. And it should look less the same everywhere, but "don't go too crazy": no fantasy, no hard changes from district to district.

**Ways looked at:** 1. one number for the whole town, everything grows evenly (simple, but you do not see what you did). 2. The neighbourhood grows around what you learn (cause and effect, picked). 3. The learner builds houses by hand (a separate game, ruled out from the start).

**How it grows.** Everything follows from how far the places are built (`S.city.up`). Nothing new is saved, nothing has to be clicked, nothing ever shrinks.

| What | Village | Then | Town |
|---|---|---|---|
| Ordinary houses | a dozen cottages around the green, a few farms | every step of a place brings the next house beside it | full rows; cottages become houses with more floors |
| Free land | fields, orchards, meadows, hay | gives way house by house | gardens, parks |
| Streets | two ruts in the grass | gravel, then cobbles or a plain road | kerbs, markings, crossings, lamps, rows of trees |
| Market square | a village green with a lime tree | gravel, then cobbles | the floor with its pattern |
| River | grassy banks, a wooden bridge | | quay walls, the stone bridge |
| On the streets | a few people, a hay cart | more people | cars, bikes, crowds |

- A street gets better with the places on it, a floor with the places of its district.
- **A place nobody has started** is open country with a small wooden sign, and each one hints at what will come: hives where the health centre will be, children with a ball where the school will be. No fences, no diggers.
- **Every place has drawings of its own**, one for each level it has. `test/city.js` fails for a place without them.
- **Districts** differ in small things: a little more colour in the old town, taller houses in deeper colours at the station, brick in the workshop lanes, gardens and fruit trees where people live. They share most colours, so one runs into the next. No stepped gables on ordinary houses.
- **Landmarks:** two windmills, a water tower, washing on the line, vegetable beds.
- **The Werftinsel** is a green island with a gravel path at first. Its cranes, containers and stone quays come with the whole town, its paving with its own places.
- **The Kellerclub** is an old earth cellar in the hillside until it opens, with the light under its door. The brick house comes with the first level.
- New houses rise in front of you when you come back, together with the place that brought them. The ground changes softly. A cottage that becomes a house keeps its old picture until its turn comes and then stretches up, so a street does not change all at once.
- For looking around: `#city?p35` shows the town at 35 percent of the whole way from A1 to C1.

## Rules

One new script, `js/city.js`, holds the plan and these rules. It has no page code, so the tests can run it.

**Level of a place.** A place has some of the levels A1 to C1. A level holds words, grammar patterns or both.
- *Share*: known words plus cracked patterns, divided by all of them. A pattern counts as five words **(my call)**. "Known" and "cracked" are the app's own.
- *Done*: share of 80 % or more.
- *Empty*: planned, but nobody has written the words yet. An empty level can never be done and never blocks the levels above it.

**Which picture.**
- Nothing met yet: empty plot with a small sign.
- Otherwise the picture of the highest level that has content and where every level with content below it is done.
- Within a level, three small extras appear at 20, 40 and 60 % **(my call)**.
- All planned levels written and done: the finishing touch.
- The highest state ever reached is saved, so a building never shrinks, even when words are forgotten.

**Neglected.** Words more than three days overdue, plus words you keep missing, plus three for each weak pattern. From five on the windows go dark, for at most eight places. The three highest wave **(my call for the numbers)**.
The sheet says the reason in words: "14 words are overdue" or "you often miss these 5".

**Locks.** A lock has needs, each one a level of a place or a grammar pattern.
- Each need met moves the picture one step.
- All met: open, and it stays open for good.
- The short test: 12 cards from what is still missing, 10 right opens it, one try a day **(my call)**. The answers count like any other answers. The test opens the door only, it does not mark words as known.
- A need whose level is empty says "being written" and cannot be met yet. So the zones stay shut until the content is in. For looking at everything meanwhile there is `#city?all`, which opens every door on screen without saving **(my call)**.
- The daily loop may teach a word from a locked place. It counts, so a place can already be half built when its door opens.

**Placement.** The placement test already marks earlier words as known, so someone who starts at B1 finds a city that is partly built.

**What is saved.** `S.city = { up: { cafe: 23 }, seen: { cafe: 22 }, open: { club: 1 }, test: { club: '2026-12-25' } }`. `23` is picture 2 with 3 extras, and a second digit of 9 is the finishing touch. Two devices join by taking the higher number and the later date, in `js/merge.js`, and `test/save.mjs` gets a case for it.

## Using it

**Opening it.** The tab is called City and sits next to Play: Play, City, Blitz **(my call)**. The view starts where you were last, the first time on the market square.

**Moving.** Drag to move, pinch or wheel to zoom, arrow keys and plus and minus. Two natural distances: a district, and the whole town. A swipe inside the map moves the map. The tabs at the top and bottom change the page.

**Names.** The German name is part of the building: painted on the wall, on an awning, on glass, carved in stone. Never one label style for all. Seen from far away, the district names are written into the ground, in streets, grass or water. Pointing at a building shows its English topic.

**Tapping a place** opens the app's normal sheet:

```
  [ picture of the building ]
  Das Café                     Eating and drinking out
  9 words are overdue

  A1 ########  done      A2 ####----  45 of 70      B1 being written

  [ Food and drink ]  [ Eating and drinking out ]  [ Baking and sweets ]

  [            Practise A2             ]
  Talk: At the bakery      Read: Im Café
```

- The level you are on is already picked, so practising takes two taps. Tapping levels or topics changes the choice, and several can be on.
- Names made of parts show the parts: *Rat·haus = council·house*.
- Talk and Read start the conversations and stories the app already has.
- A place that starts above your level says "Best from B1" but can be opened anyway.

**Practising.** The app's normal cards, only from what you picked. Due words first, then new ones, by the picker that exists. Every twelfth card a small panel shows the building and anything new on it, with "12 more" and "Back to the city" **(my call)**.

**Coming back.** The view is on that building. If it grew, you see it happen once.

**Tapping a lock** shows what opens it, with a tick or a bar for each need, a Practise button for each, and one for the short test.
**Tapping an open way** starts the ride there, on the map or with its button on the page. The button then reads "Zurück".

**Three buttons on the map:** *Weak spots* (goes to the three waving people in turn), *Levels* (dims everything that has nothing for the chosen level), *List*.

**The list** has every place by district with the same sheet behind it. It is for quick finding, for keyboards and for screen readers, and shows the English names first.

## Drawing it

- The drawing kit is the one from the café study: every colour goes through one light setting for the time of day, with separate values for left wall, right wall and top.
- A building is made of shared parts (walls, roofs, windows, awnings, balconies, fences, plants) and one special feature that nobody else has. `look:` in the plan describes each picture.
- The kit paints on a canvas, so the names use the app's own type. Each building is painted once for its light, season and size and kept as a picture, and only what is on screen is drawn.
- The picture changes with morning, day, evening, night, and spring, summer, autumn, winter. The weather is picked from the date, so it is the same all day and needs no location. The festival ground follows the calendar.
- People from the daily chats stand where they belong: Dr. Richter at the practice, Mia at the playground, Bruno in the park.
- With the pause button on, nothing moves by itself and the view jumps instead of sliding.
- Light and dark theme only change the sheet and buttons, not the picture.

**Speed and memory:** always 60 frames a second, on a wide sharp screen and on a slow phone, and the first view in about a second. How:

- The graphics card draws everything (`js/city-gl.js`, WebGL 2). All pictures lie on a few sheets of 2048 by 2048, and a frame is one order: a list of rectangles with a piece of a sheet each.
- Pictures are painted by a thread of its own (`js/city-paint.js` in `js/city-worker.js`), so painting never holds up a frame. Until a picture is there, the nearest size of it is shown. A small overview of the whole city is always ready.
- A new sheet is wiped by the card itself. Otherwise the browser does that with a buffer of its own and every sheet costs twice its memory. What nobody has looked at for ten seconds gives its room back, half-empty sheets are merged, and 45 seconds after you leave the tab everything is given back.
- About a thousand trees that nobody can walk behind belong to the ground.
- Without such a thread the page paints for itself. Without WebGL 2 only the list is shown.
- There is exactly one drawing loop. `test/page.mjs` counts it.

Measured at 1440 by 900 on a screen with double sharpness, before and after: dragging 40 and 60 frames a second, movement painted 20 and 60 times a second, graphics process 1067 and 448 MB.

**Who is in front:** `P.weave` compares what overlaps on the screen by the ground it stands on, not by its middle. Cars keep to the right, further out in bends, so two of them never touch.

**Nobody comes from nowhere:** the whole city has its people and cars from the start, and they go about their day whether you look or not. New ones come only where you cannot see it. People go in and out through doors, and a picture that arrives late comes in softly.

**Which buildings are for practice:** the ordinary houses around them are a shade paler and have no lit windows in the evening. The one you point at gets a touch brighter and 1.4 % larger. No frame, no icon, no label.

## Ways to build it

1. **Drawn by code from shared parts, kept as images (picked).** One café drawing can be lit for four times of day and four seasons, everything stays sharp, and it is small to download. It costs the most drawing work.
2. **Finished pictures for each building.** Prettiest single buildings, but 249 pictures times light and season, heavy to load, hard to keep in one style, and impossible to change bit by bit.
3. **A decorated list or grid.** Quick, but it is not a city, and that was the point.

## Fitting into the app

- `S.focus` gets one new kind: `c:<place>:<levels>:<topics>`, such as `c:cafe:A1,A2:3,17`. `validFocus`, the card picker and the label in `js/app.js` each get one more line. The picker reuses `wcard` and `pcard`.
- `js/city.js` (plan and rules), `js/city-draw.js` (kit and buildings), `js/city-view.js` (map, sheet, list). The plan of the ground is `js/city-map.js`, the ground `js/city-ground.js`, buildings `js/city-old.js` and `js/city-lanes.js`, people `js/city-folk.js`, their lines `js/city-talk.js`, vehicles `js/city-rides.js`, all movement `js/city-life.js`, the painter `js/city-paint.js` with its thread `js/city-worker.js`, and the graphics card `js/city-gl.js`. All go in `index.html` (the thread loads itself) and `sw.js`, and those without page code also in `test/files.js`.
- `js/shell.js`: `city` in `GROUPS`, and no swiping between tabs when the touch starts on the map.
- The order of the daily course does not change.

**Order of work:** rules and tests, then list and sheets (from here on it is usable), then ground, sky and seasons, then the old town, then the other districts, then locks and zones. The user looks at the old town before the other districts are drawn, because three earlier looks were turned down.

## How we know it works

- `test/city.js`: the plan fits the app, no lock blocks itself, every level and lock step has a picture, and the rules above hold (never shrinks, empty levels, test, neglect).
- `test/page.mjs`: opens the city on a wide screen and a phone, taps every place, starts practice from one, opens a lock; taps people, sheep and bubbles, tries the shut ways, rides to the island and back, watches a place grow, and presses pause. It also follows everybody in view from frame to frame, at four sizes: nobody may appear or disappear.
- `test/city.js` lets cars meet on every street: they never touch, and the nearer one is on top.
- Every building in every picture, light and season is drawn once without an error.
- `check.js`, `sim.js` and `save.mjs` still pass, and `sim.js` gives the same result as before.

## Not part of this

Writing words, exercises, conversations or stories. New kinds of exercises. Changing the daily loop. Real weather. Sound. Putting it live.
