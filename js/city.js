/* The city: a map to pick what to practise. This file is the plan of all places and the rules. It has no page code.
   js/city-draw.js draws the places, js/city-view.js shows them.

   The plan of the city: every place, what it teaches, what opens it. No words or exercises in here.
   node test/city.js checks this file against the app.
   = area id | name | what it is
   # id | area | German name | word by word (- if there is nothing to take apart) | topic in English | who is there
   look: one picture for each level, plain to grand. You see picture 1 once the first level is started, picture 2 once it is done, and so on.
   Before that the plot is empty. When the last level is done the finishing touch is added (for C1 topics: a golden weather vane)
   need: topic:level or g:pattern, comma separated. No need line = open from the first day
   lock: what you see while it is locked, one step for each need, in the order they are met (whichever comes first)
   A1..C1: what belongs in that level. A level that is missing does not exist for this topic, on purpose
   ends: why a topic stops before C1, and the finishing touch its building gets
   note: for whoever fills it */
const CITY_TEXT = `
= old | Altstadt | The old town in the middle: talking, eating, belonging
= live | Wohnviertel | Where people live: home, family, health, school
= station | Bahnhofsviertel | The busy side: travel, shops, work, money
= green | Stadtrand | The green edge: nature, sport, fairground, airfield
= culture | Kulturufer | The river bank with film, music, art, books and news
= lanes | Werkstattgassen | The workshop lanes across the river: grammar and the words that belong to no place
= forest | Märchental | Zone 1. A valley behind a hedge of thorns: tales, sayings, dialects, old Germany
= island | Werftinsel | Zone 2. The shipyard island: engineering and science
= gov | Regierungsviertel | Zone 3. Behind the old city gate: politics, law, economy, recent history

// ---------------------------------------------------------------- Altstadt
# meet | old | Der Marktplatz | Markt·platz = market·square | Meeting people | Anna
look: Bare square with one bench > market stones, lamps and a flower ring > musicians and a carved fountain figure
A1: Hello and goodbye, names, where you are from, please, thank you, sorry, "I don't understand". The first twenty things you ever say.
A2: Small talk that keeps going: the weather, the weekend, how you know someone. Introducing two people to each other. du or Sie.
B1: Getting from small talk to a real conversation: asking back, showing interest, changing the subject, leaving politely.
ends: Everything later is about a subject, and subjects have their own places. Finishing touch: the fountain runs and the square lights up.
themes: Phrases: first day; Saying hi and bye; Small talk; Phrases: out and about; Going beyond small talk
talks: kennen
reads: nachbar
note: The first place a beginner sees. It must never look locked or empty for long.

# cafe | old | Das Café | - | Eating and drinking out | Lena
look: Coffee stand > small café > half-timbered café with awnings > ivy, string lights, hanging cup > grand coffee house with a tower (drawn already, see the sketch)
A1: Drinks, cake, bread, ordering with "ich hätte gern", paying, together or separately.
A2: Menus, tastes, being full or hungry, booking a table, allergies, tipping. Baking and sweets.
B1: Saying what is wrong with a dish, recommending a place, regional dishes, eating habits, vegetarian and vegan.
B2: Restaurant reviews, describing flavour and texture, kitchen and service jobs, eating culture, food trends.
C1: Fine dining and wine language, food writing, irony in a bad review, the coffee house as an institution.
themes: Food and drink; Eating and drinking out; Baking and sweets; Dishes, diets, and recommendations; Café reviews, flavours, and service; Fine dining, wine, and coffee houses
talks: baecker, cafe2, einladung, cafe3, cafe4
reads: cafe, baeckerei, kritik
note: Reading a menu and a review are the two natural reading exercises.

# market | old | Die Markthalle | Markt·halle = market·hall | Groceries and cooking | the baker
look: One crate of apples > a stall with an awning > an open hall with four stalls > an iron and glass hall full of hanging lamps
A1: Fruit, vegetables, basics, how much and how many, prices.
A2: Kitchen tools, cooking steps, recipes, amounts and packaging, supermarket and deposit bottles.
B1: Following and giving a recipe in full sentences, freshness, diets, shopping habits, food waste.
B2: Where food comes from, labels and additives, organic farming, techniques, substitutions.
ends: C1 food language lives in the café. Finishing touch: a glass dome with a clock.
themes: Fruit and vegetables; More food; Kitchen and cooking; Cooking and cravings; Recipes, freshness, and food waste; Provenance, labels, and cooking techniques
talks: market2, market3
reads: rezept, pfand
note: Recipes are the best home for the imperative and for "man nimmt".

# inn | old | Das Wirtshaus | Wirts·haus = host's·house | Opinions and arguing | Herr Krause
look: One long table under a tree > a timbered inn with benches > a beer garden under chestnuts > a famous old inn with painted walls
A2: I think, I like, I agree, I don't. Giving one reason with weil.
B1: Softening, doubting, agreeing in part, comparing two sides, everyday debates such as town or country.
B2: Building an argument, conceding a point, examples and evidence, interrupting politely, exaggeration.
C1: Nuance, irony, understatement, rhetorical questions, taking a claim apart without being rude.
themes: Saying what you think; Ideas and abstract nouns; Opinions and arguments; Language for nuance; Opinions and discussion
talks: meinung, diskussion, rat
note: The regulars' table (Stammtisch) is the scene. This place opens many locks, so fill it early.

# kiosk | old | Der Kiosk | - | Everyday talk and slang | whoever is around
look: A window in a wall > a small hut > a corner kiosk with stools > a late-night kiosk with neon and a bench full of people
A1: What people really say: nee, genau, na, okay, short forms in speech.
A2: Reactions, filler words, plans with friends, going out, everyday one-liners.
B1: Good and bad in slang, teasing, complaining, swearing and how strong each word is, casual verbs and nouns.
B2: Register: the same thing said to a friend, a colleague and a judge. Regional and generational differences.
ends: Slang has no C1. Finishing touch: a neon sign that flickers on at night.
themes: Spoken shortcuts; Reactions; Filler words; Good, bad, weird; Teasing; Complaining and swearing; Everyday one-liners; Casual verbs; Casual nouns; Making it stronger; More slang; Making plans; Going out; Register, regional, and generational talk
talks: wochenende
reads: sonntag
note: Always say who can say it to whom, and what the standard German would be.

# club | old | Der Kellerclub | Keller·club = cellar·club | Nightlife and youth culture | Ben
look: coloured light on the steps > a queue, a neon sign and bass you can see
need: kiosk:A2, music:A2
lock: A closed cellar door in the hillside > light under the door > the door stands open with music notes drifting out
B1: Getting in, the queue, dancing, drinks, getting home, youth words and how fast they age.
B2: Subcultures and scenes, music genres as identity, festivals, internet culture and memes, who uses which word and why.
ends: Belongs to spoken German only. Finishing touch: a crowd on the steps every night.
themes: Youth slang; Scenes, festivals, and internet culture
talks: club1
note: An early, small lock inside the old town, so the idea of locks is learned here.

# townhall | old | Das Rathaus | Rat·haus = council·house | Paperwork and town life | the clerk
look: A plain office door > a stone building with steps > a stepped gable and clock > a grand hall with a tower and carillon
A2: Forms: name, address, date of birth, signature. Appointments, opening hours, taking a number.
B1: Registering a flat, visas and permits, deadlines, what is missing, asking an official politely.
B2: Letters from authorities, applications and objections, local politics, public services, citizens' meetings.
C1: Administrative German (noun style, passive), reading a notice, writing a formal objection.
themes: Public offices and paperwork; Forms, Personal Details and Appointments; Official Letters, Permits and Local Politics; Administrative Style, Notices and Formal Objections
talks: termin, townhall1
reads: schalter, bescheinigung, buergermeister, einspruch
also: unverzüglich; diesbezüglich; hiermit; zwecks
note: Shares the theme "Money, bank and bureaucracy" with the bank: move the paperwork half here. One of the keys to the government quarter.

# church | old | Die Kirche | - | Belief, traditions, saying goodbye | the pastor
look: A small chapel > a church with coloured windows > a twin-towered cathedral
B1: Religions and their words, christenings, weddings and funerals, condolences, customs through the year.
B2: Faith and doubt, religious history in everyday words, community, charity, tolerance.
C1: Ethics and belief in public debate, biblical turns of phrase that everyone uses.
themes: World Religions, Life Rituals and Condolences; Belief, Doubt, Charity and Religious Tolerance; Ethics Debates and Biblical Idioms
talks: church1
reads: abschied
note: Neutral and for all religions. Condolences need care: teach the fixed phrases and say why they are fixed.

# hair | old | Der Friseur | - | Looks and gossip | Mia's mother
look: One chair and a mirror > a salon with a striped pole and plants > a grand salon with chandeliers
A2: Hair, face, height, what someone looks like, asking for a haircut.
B1: Describing people in detail, beauty and care, gossip and how to pass it on.
B2: Style and image, ideals of beauty, compliments and criticism between the lines, reported gossip.
ends: Finishing touch: a golden scissors sign.
themes: Looks and the body; Gossip; Haircuts, Grooming and Detailed Looks; Style, Beauty Ideals and Reported Gossip
talks: hair1, hair2
reads: friseur
note: Gossip is reported speech in disguise: link pattern x6 at B2.

# love | green | Das Riesenrad | Riesen·rad = giant·wheel | Love and relationships | Nora and Tom
look: A bench and a lantern > a swing carousel > a small wheel > a giant wheel with glowing cabins
A1: Sweet talk, pet names, good morning and good night.
A2: Flirting, compliments, dates, missing someone, texts between couples.
B1: Being a couple: plans, jealousy, arguing and making up, breaking up, long messages.
B2: Expectations, trust, marriage and its alternatives, giving advice, love in songs and novels.
ends: C1 love is literature and lives in the library. Finishing touch: heart-shaped lights on the wheel.
themes: Sweet talk; Pet names; Good morning, good night; Affection; Flirting and dating; Compliments; Missing you; Arguing and making up; Relationship talk; Being there for someone; Flirty texts; Couple texts; Sweet longer messages; Expectations, commitment and love in songs
talks: date, trost
also: e Trauung
note: Biggest casual topic. Always say how strong and how early each phrase is.

# party | green | Der Festplatz | Fest·platz = festival·ground | Celebrations and holidays | Lukas
look: A pole with bunting > a tent and a grill > stalls and a stage > a full fair, changing with the season
A1: Birthdays, congratulations, presents, the big holidays by name.
A2: Invitations, what you do at Christmas, Easter, New Year, toasts, party food.
B1: Regional festivals, carnival, Oktoberfest, customs and where they come from, organising a party.
B2: Traditions and commerce, speeches and toasts, public holidays and their history.
ends: Finishing touch: the fair stays all year.
themes: Holidays and celebrations; Birthday and congratulation texts; Birthdays, presents and calendar holidays; Regional festivals, customs and party planning; Speeches, public holidays and tradition versus commerce
talks: party1
reads: geburtstag
also: e Gästeliste
note: The picture should follow the real calendar: Christmas market, carnival, maypole.

// ---------------------------------------------------------------- Wohnviertel
# home | live | Das Wohnhaus | Wohn·haus = living·house | Home and housing | Frau Berg, the landlady
look: A garden shed > a small house > a house with a balcony and window boxes > a proud old town house with stucco
A1: Rooms, furniture, where things are.
A2: Chores, appliances, living together, sleeping, small problems in the flat.
B1: Looking for a flat, the viewing, contract, deposit, neighbours and house rules, moving.
B2: Rent and ownership, renovation, disputes with a landlord, city living and its costs.
ends: Finishing touch: every window has its own curtains and life behind it.
themes: Home; Rooms, furniture, chores; More around the house; Night and sleep; Living together; Renting and contracts; Flat hunting, contracts and house rules; Renting, ownership and city housing
talks: wohnung2, hilfe, streit, nachbarn
reads: wohnung, berlin-wg, umzug
also: e Meldebescheinigung; s Wohngeld
note: German flats: Kaltmiete, Nebenkosten, Hausordnung, Treppenhaus rules. Explain the idea with the word.

# family | live | Der Spielplatz | Spiel·platz = play·place | Family and growing up | Mia
look: A sandpit > a swing and slide > a climbing ship > a whole adventure playground with a tree house
A1: Family members, children, ages, pets by name.
A2: Relatives and in-laws, stages of life, childhood memories, meeting the family.
B1: Raising children, rules, games, generations, kinds of family.
B2: Education at home, family and career, ageing parents, family conflict.
ends: Finishing touch: a tree house with a flag.

themes: People and family; Family and stages of life; Meeting the family; Games and children; Raising children, ageing parents and family tension
talks: familie
reads: abendessen
# school | live | Die Schule | - | School and learning | Mia's teacher
look: A single classroom hut > a brick school > a school with a bell tower and yard > a large school with a science wing
A1: The classroom, asking what something means, numbers of a school day, subjects.
A2: Timetables, homework, marks, courses, studying, learning a language.
B1: The German school system, training and apprenticeships, exams, motivation, basic science at school.
B2: Education debates, learning methods, applications to study, fairness.
ends: C1 is the university next door. Finishing touch: a greenhouse and an observatory dome.
themes: School and studying; Work and school; School and basic science; Classroom, subjects, and asking in class; German school system, exams, and motivation; Education debates, study methods, and applications
talks: school2, school3
reads: warum-deutsch
also: e Ganztagsschule
note: The theme "Science, space and nature" is a taster. Move special words on to the island when its places are filled.

# uni | live | Die Universität | - | Academic German | a professor
look: A lecture hall with columns > a full campus with a library wing and students on the steps
need: school:B2, inn:B1, books:B1
lock: A lawn with a foundation stone > the walls go up > the columns stand > a roof and an open door
B2: Seminars, presentations, summarising a text, describing charts, abstract nouns.
C1: Writing a paper, hedging, citing, defining, comparing theories, the noun style of academic texts.
themes: Abstract nouns; Academic and argumentation; Big ideas
talks: uni2
note: Pairs with patterns b7, b8, w15 and x15.

# health | live | Die Arztpraxis | Arzt·praxis = doctor's·practice | Body and health | Dr. Richter
look: A first-aid tent > a small practice > a practice with a waiting room and garden > a modern health centre
A1: Parts of the body, "it hurts", tired, ill, well.
A2: Symptoms, making an appointment, the pharmacy, medicines, calling in sick.
B1: Describing an illness over time, advice, prevention, fitness and sleep, health insurance.
B2: Treatment choices, side effects, chronic illness, the health system, talking about risk.
ends: C1 is the hospital. Finishing touch: a herb garden.
themes: Body and health; At the doctor; Sick day; Body parts, aches, and feeling unwell; Illness, prevention, sleep, and health insurance; Treatment choices, chronic illness, and health system
talks: krank, arzt2
reads: arzt
also: ausgewogen; e Unverträglichkeit
note: "Mir tut … weh" and "mir ist schlecht" (patterns c19) belong at A2.

# hospital | live | Das Krankenhaus | Kranken·haus = sick people's·house | Medicine | Dr. Richter's colleague
look: A white building with an ambulance > a clinic with wings, a helipad and a park
need: health:B2, police:A2
lock: An ambulance bay with a tent > scaffolding with a green cross > lights on, ambulance ready
B2: Departments, examinations, operations, diagnoses, what patients and nurses say to each other.
C1: Doctor's language against patient's language, research and studies, medical ethics, end of life.
themes: Departments, exams, procedures, and patient language; Medical register, clinical research, and ethics
talks: hospital2
reads: visite
also: e Palliativmedizin; e Patientenverfügung; e Vorsorgevollmacht
note: The two registers (Bauchschmerzen, Abdominalschmerzen) are the point of this topic.

# mind | live | Die Praxis am Park | - | Mind and psychology | a therapist
look: A quiet room with a couch > a villa with a winter garden and many books
need: feelings:B1, health:B1
lock: A garden gate with a dark lantern > the lantern is lit > the gate is open
B2: Habits, memory, stress, motivation, conflict, personality tests.
C1: Therapy, the unconscious, schools of thought, bias and perception, Freud's words in everyday German.
themes: Mind and psychology; Therapy, perception, bias, and Freudian terms
talks: mind2
reads: auszeit
also: e Verlustangst
note: Talk about mental health plainly and kindly. No diagnosing exercises.

# hobby | live | Das Vereinsheim | Vereins·heim = club·home | Hobbies, games and clubs | Ben
look: A notice board > a clubhouse > a clubhouse with a workshop and trophies > a lively centre with a stage
A1: What do you like doing? Simple hobbies, how often.
A2: Making things, playing games, collecting, music and sport as pastimes.
B1: Joining a club, rules of a game, gaming, organising and volunteering.
B2: Community work, passion and expertise, explaining your hobby to a stranger.
ends: Finishing touch: a trophy cabinet that glows.
themes: Gaming; Hobbies and free time; Simple hobbies and how often; Crafts, games, collecting and music; Joining clubs, rules and gaming; Community work, craft and passion
talks: hobby2
reads: flohmarkt
also: r Spaziergang; s Picknick; e Satzung; r Stammtisch; gemeinnützig; e Bürgerinitiative; sich einbringen; e Hingabe; r Ehrgeiz
note: The Verein is a German world of its own: members, fees, minutes, festivals.

# diy | live | Der Baumarkt | Bau·markt = building·market | Tools, repairs, materials | Herr Krause
look: A toolbox on a trestle > a proper hardware store > a huge store with a garden centre and crane
A2: Everyday objects, what things are made of, broken and whole.
B1: Tools, fixing things step by step, asking a shop assistant, faults and causes.
B2: Craftsmen and quotes, building materials, safety, warranty and complaints.
ends: C1 building language is at the architects and in the shipyard. Finishing touch: a giant hammer sign.
themes: Things you use; Tools and repairs; Quotes, materials, safety and warranty claims
talks: diy1
note: One of the keys to the shipyard island.

# build | live | Das Architekturbüro | - | Buildings and city planning | an architect
look: A drawing board in a container > a glass studio with models of this very city in the window
need: home:B2, diy:B1
lock: A plot with a surveyor > a wooden frame > glass goes in
B2: Parts of a building, styles, public space, describing a place precisely.
C1: Bauhaus and its ideas, sustainability, preservation against renewal, reading and defending a design.
themes: Building parts, styles and public space; Bauhaus, sustainability and defending a design
talks: build2
reads: bauhaus
also: r Bebauungsplan; e Baugenehmigung
note: Let the models in the window be small versions of the player's own buildings.

// ---------------------------------------------------------------- Bahnhofsviertel
# train | station | Der Bahnhof | Bahn·hof = track·yard | Trains and travel | the conductor
look: One platform and a sign > a country station > a brick station with a clock > a great iron hall with fast trains
A1: Tickets, times, platforms, where the train goes.
A2: Changing, delays, announcements, luggage, lost property, reserving.
B1: Missed connections and refunds, planning a journey, night trains, comparing ways to travel.
B2: Railway policy and commuting, understanding fast and garbled announcements, telling a travel story well.
ends: Finishing touch: a steam engine on the old platform.

themes: Town and travel; Travel, trains and emergencies; Missed connections, refunds and night trains; Railway policy, commuting and announcements
talks: zug, train1
reads: bahnhof, koffer, verspaetung, nachtzug, stimme
also: sich erkundigen
# town | station | Die Touristeninformation | - | Town and directions | the lady at the desk
look: A map on a post > a small kiosk with flags > a pavilion with a model of the city
A1: Left, right, straight on, near and far, buildings in a town.
A2: Getting around by bus, tram and bike, sights, asking for and giving the way.
B1: Recommending a city, history of a place in short, neighbourhoods and their character.
ends: Finishing touch: a little tourist train that drives round the map.
themes: Getting around town; Directions, distances and town buildings; Neighbourhoods, city history and tips
talks: weg
reads: muenchen
also: e Hausnummer; r Friedhof; e Turnhalle; r Wochenmarkt
note: Exercises could use the city map itself: "Wie komme ich vom Bahnhof zum Café?"

# hotel | station | Das Hotel | - | Holidays and staying away | reception
look: A tent > a hotel with balconies > a grand hotel with a doorman
A2: Booking, checking in, what is missing in the room, beach and pool.
B1: Complaints, kinds of holiday, planning together, postcards and travel stories.
B2: Tourism and its effects, contracts and cancellation, describing landscapes, travel writing.
ends: Finishing touch: a roof terrace with a pool.

themes: At the beach and pool; A trip together; Stays, complaints and holiday planning; Tourism impacts, cancellations and travel writing
talks: hotel, urlaub2
reads: see
also: hellhörig; e Reklamation
# airport | green | Der Flughafen | Flug·hafen = flight·harbour | Countries and cultures | a traveller
look: A grass strip with a windsock > a small terminal > a terminal with a control tower > a busy airport > a world hub with planes of every colour
A1: Countries, nationalities, languages, where from.
A2: Flying, passport and customs, climate and food elsewhere.
B1: Living abroad, culture shock, habits compared, homesickness.
B2: Migration and integration, stereotypes, identity, German-speaking countries compared.
C1: Interculturality, language and identity, translation, belonging.
themes: Countries and languages; Flying, borders, climate and DACH words; Living abroad, culture shock and DACH habits; Migration, stereotypes, identity and DACH comparison; Interculturality, translation and belonging
talks: airport1, airport2
reads: dolmetscherin, gemuetlichkeit
also: r Reisepass; e Spezialität; e Esskultur; e Gastfreundschaft; e Chancengleichheit; e Ausgrenzung; e Weltanschauung; e Übertragung
note: Austria and Switzerland belong here from A2 on. Stereotypes only ever as a subject, never as a fact.

# car | station | Die Autowerkstatt | Auto·werk·statt = car·work·place | Cars, bikes and roads | Ben
look: A bike stand > a garage with a lift and petrol pump > a showroom with an old-timer
A2: Bike and car parts, parking, petrol, simple traffic words.
B1: Breakdowns, the driving licence, traffic rules, accidents, buying second-hand.
B2: Insurance, electric cars, the motorway without a limit as a debate, cars as identity.
ends: Finishing touch: a polished old-timer turns on a stand.

themes: Cars and roads; Bike and car parts, parking and petrol; Insurance, electric cars and motorway debates
talks: car1
reads: fahrrad
# shop | station | Das Kaufhaus | Kauf·haus = buying·house | Clothes and shopping | the sales assistant
look: A market rail of clothes > a small shop > a store with display windows > an art nouveau department store
A1: Clothes, colours, sizes, prices.
A2: Trying on, exchanging, sales, matching and style words.
B1: Complaints and returns, online shopping, quality, second-hand.
B2: Fashion and fast fashion, advertising, consumer rights, spending habits.
ends: Finishing touch: moving figures in the windows.

themes: Clothes; Clothes and looks; Shopping and money; Online shopping and returns; Sizes, prices, and fitting rooms; Returns, online orders, and quality; Fast fashion, ads, and consumer rights
talks: umtausch, reklamation
also: e Reklamation; e Rückerstattung; e Gewährleistung; reklamieren; stornieren; e Lieferkette; s Gütesiegel; überteuert
# phone | station | Der Handyladen | Handy·laden = mobile·shop | Messages, calls, online life | customer service
look: A yellow phone box > a small shop > a shop with a big screen > a glowing tech store
A1: Starting and ending a chat, short reactions, simple calls.
A2: Texting: abbreviations, replies, excuses, meeting up, voice notes, letters and e-mails.
B1: Group chats, polite messages, devices and settings, online shopping, being left on read.
B2: Data protection, social media habits, formal e-mail against chat, scams, tech support.
ends: C1 technology is on the island. Finishing touch: a screen that shows your last good sentence.
themes: Texting; Text abbreviations; Texting sounds and reactions; Starting a chat; Keeping the chat going; Late replies and excuses; Left on read; Meeting up by text; Inviting and cancelling; Group chats; Voice notes, photos, calls; Online life; Emojis in words; Ending a chat; Polite texts; Writing and messages; Technology and digital life; Phone and media basics; Privacy, scams, formal mail, and support
talks: phone1
reads: handy
also: e Filterblase
note: Has its own simulator already (Texting). A tap should offer it. One of the keys to the island.

# work | station | Das Büro | - | Work and jobs | Frau Weber
look: A desk in a shared room > an office floor > an office house with a roof garden > a glass headquarters > a tower with a sky lobby
A1: What do you do? Common jobs.
A2: Workplaces, a normal working day, colleagues, shifts and breaks.
B1: Applying, the interview, contracts, meetings, e-mails at work, sick notes.
B2: Salary talks, leadership, conflict at work, home office, projects and deadlines.
C1: Negotiating, strategy, feedback between the lines, office politics, formal minutes.

themes: Jobs and workplaces; In the office; Work life, next level; Common jobs and work basics; Negotiation, strategy, and office nuance
talks: interview, gehalt
reads: arbeitstag, vorstellung, homeoffice, gehalt
also: zur Kenntnis nehmen
# startup | station | Das Gründerzentrum | Gründer·zentrum = founders'·centre | Start-ups and marketing | two founders
look: A garage with a light on > a loft full of plants, screens and prototypes
need: work:B1, bank:B1
lock: An empty warehouse > painted walls and boxes > the shutters go up
B2: An idea and a pitch, customers, competition, advertising, trade.
C1: Business plans, investors, branding, failure and how Germans talk about it.
themes: Business and trade; Start-up plans, investors, and Denglisch
talks: startup2
reads: pitch
also: e Wertschöpfung
note: German business language is full of English. Teach which words sound natural and which sound silly.

# bank | station | Die Bank | - | Money and insurance | the adviser
look: A cash machine > a stone bank with columns > a marble hall
A2: Paying, change, cash or card, cheap and expensive, saving.
B1: Opening an account, bills, transfers, rent and budgets, insurance.
B2: Loans, tax return, pension, investing in plain words, debt.
ends: C1 is the skyscraper in the government quarter. Finishing touch: a golden revolving door.
themes: Banking and finances; Paying, cards, change, and saving; Loans, taxes, pensions, and debt
talks: bank
reads: bankgespraech
also: r Wechselkurs; s Guthaben; e Mahnung; e Selbstbeteiligung
note: "Bank" is also a bench: a good joke for the picture.

# police | station | Die Polizeiwache | Polizei·wache = police·guard | Emergencies, crime, safety | an officer
look: An emergency phone > a station with cars and a fire engine > a headquarters
A2: Help! Calling 110 and 112, accident, fire, theft, saying where you are.
B1: Reporting something, describing a person, witnesses, lost and stolen, rules.
B2: Crimes and penalties, investigation, crime stories, safety against freedom.
ends: C1 is the court. Finishing touch: the old police horse has a stable.
themes: Crime and safety; Calling 110 and 112 in emergencies; Witnesses, reports, and lost property
talks: police1, police2
reads: krimi
also: r Verbandskasten; s Warndreieck; e Warnweste; e Hausnummer; s Kennzeichen; e Vorladung
note: 110 and 112 are the most useful A2 words in the whole city.

// ---------------------------------------------------------------- Stadtrand
# nature | green | Der Stadtpark | Stadt·park = city·park | Nature and gardens | Anna and Bruno
look: A lawn with one tree > paths and flower beds > a pond, a bridge, allotments > a landscaped park with a palm house
A1: Tree, flower, sun, river, outside and inside.
A2: Landscapes, plants, a walk in the wood, simple gardening.
B1: Hiking, garden work through the year, mushrooms and berries, describing a view.
B2: Species and habitats, protection, nature in art and feeling (Waldeinsamkeit).
ends: Finishing touch: the palm house glows in winter.
themes: Nature and animals; Nature and landscapes; Park and allotment garden basics; Hiking, seasonal gardening and forest finds; Ecology, conservation and romantic nature
talks: nature1
reads: nebel
also: r Park; r Garten; r Rasen; e Wiese; r Teich; r Bach; draußen; drinnen; gießen; pflanzen; r Stadtpark; e Parkbank; r Wegweiser; r Pilz; r Pfad; r Gipfel; e Aussicht; e Wanderung; wandern; s Moos; s Unkraut; r Rasenmäher; r Gartenschlauch; e Erdbeere; r Artenverlust; s Ökosystem; r Umweltschutz; e Landschaft; e Stille; e Sehnsucht; unberührt
note: The allotment garden (Kleingarten) with its rules is the comic scene here.

# zoo | green | Der Zoo | - | Animals | the keeper
look: A duck pond > a petting zoo > enclosures and an aviary > an old zoo with an elephant gate
A1: Pets, farm animals, common animals.
A2: Wild animals, body parts of animals, keeping a pet, sounds they make.
B1: Behaviour, caring for animals, animal idioms with a clear picture.
B2: Zoos as a debate, extinction, research, people and animals.
ends: Finishing touch: the famous elephant gate.

themes: More animals; Pets; Zoo animals, pets and animal parts; Animal behaviour, care and idioms; Zoo ethics, extinction and wildlife research
talks: zoo1
reads: momo
also: r Hund; e Katze; s Pferd; e Kuh; s Schwein; s Schaf; r Bär; e Schlange; r Schwarm; streicheln; r Tierarzt; aussterben; bedroht; r Artenschutz; beobachten; s Ökosystem; r Lebensraum
# weather | green | Die Wetterwarte | Wetter·warte = weather·lookout | Weather and seasons | a meteorologist
look: A thermometer on a post > a hut with a weather vane > a station with balloons > a tower with a radar dome
A1: Hot, cold, sun, rain, snow, the four seasons.
A2: Forecasts, clothes for the weather, moods and weather.
B1: Storms and warnings, comparing climates, weather idioms.
B2: Climate change, extreme weather, data and forecasts.
ends: Finishing touch: it shows the city's weather for tomorrow.
themes: Weather and seasons; Everyday weather, clothes and seasons; Storms, climate comparison and weather idioms; Climate data, forecasts and extreme weather
talks: weather1
reads: schirm
also: e Sonne; r Regen; r Schnee; r Wind; r Nebel; r Frühling; r Sommer; r Herbst; r Winter; s Wetter; e Wolke; r Himmel; s Gewitter; r Blitz; trocken; e Regenzeit; r Klimawandel; e Erderwärmung; s Treibhausgas; r Meeresspiegel; r Waldbrand; s Klima; e Dürre; e Überschwemmung; e Flut; e Statistik
note: Fun link: this building could explain today's weather on the map in German.

# farm | green | Der Bauernhof | Bauern·hof = farmer's·yard | Countryside and farming | a farmer
look: A field and a fence > a farm with animals and a tractor > a large farm with a mill
A2: Farm animals and fields, village and town, what grows when.
B1: Life in the country, harvest, machines, outdoors, farm shops.
B2: Farming policy, organic or conventional, villages that empty, wolves.
ends: Finishing touch: a windmill that turns.

themes: Countryside and outdoors; Farm life, crops and village versus town; Farm policy, rural change and wolves
talks: farm1
reads: wolf, hecke
also: r Bauer; r Hof; s Feld; r Stall; e Kuh; s Schwein; s Schaf; r Wochenmarkt; e Subvention; r Betrieb; e Rückkehr; r Wolf; r Biolandbau; e Massentierhaltung; e Freilandhaltung; e Auflage
# recycle | green | Der Recyclinghof | Recycling·hof = recycling·yard | Environment and climate | a volunteer
look: Four coloured bins > a small yard > a repair café > a green plant with solar roofs
A2: Which rubbish goes into which bin, saving water and light.
B1: Protecting the environment day to day, transport, energy at home, second life for things.
B2: Climate policy, renewable energy, guilt and responsibility, protest.
C1: Studies and scepticism, growth against limits, environmental law.
themes: Environment and energy; Sorting rubbish and saving at home; Sustainable daily life and reuse; Climate policy, law and scepticism
talks: recycle1
reads: muelltrennung
also: r Kompost; e Fahrgemeinschaft; s Carsharing; r Nahverkehr; r Radweg; s Elektroauto; r Secondhandladen; r CO2-Fußabdruck; e Artenvielfalt; r Kipppunkt; r Bestandsschutz
note: Sorting rubbish is a natural drag-and-sort exercise, and a very German one. One of the keys to the island.

# sport | green | Das Stadion | - | Sport and fitness | Lukas
look: A kick-about pitch > a clubhouse and running track > a stand with floodlights > a full stadium with flags
A1: Sports by name, playing and watching.
A2: Training, winning and losing, equipment, the swimming pool.
B1: Rules, injuries, fitness plans, football talk, being a fan.
B2: Live commentary, money and sport, fairness, doping, sports idioms.
ends: Finishing touch: floodlights and a cheering crowd at night.

themes: Sport and fitness; Sport basics; Sports by name and watching games; Training, gear and the swimming pool; Commentary, fairness and sports idioms
talks: sport1, sport2
reads: anpfiff
also: e Umkleidekabine; e Kommerzialisierung; e Chancengleichheit
// ---------------------------------------------------------------- Kulturufer
# film | culture | Das Kino | - | Film and television | Clara
look: A sheet between two trees > a neon picture palace > an art deco cinema > a premiere with a red carpet
A2: Kinds of film, tickets, liking and not liking, what is it about.
B1: Retelling a plot, characters, series, dubbing and subtitles.
B2: Reviews, acting and directing, suspense, documentaries.
C1: Film language, German film history, criticism with style.
themes: Film and series; Film genres and cinema visits; Plots, series and dubbing; Film criticism, suspense and directing; Film language and German cinema
talks: film
note: Shares the theme "Books, films and music": move the film words here.

# music | culture | Das Konzerthaus | Konzert·haus = concert·house | Music and performance | a violinist
look: A busker > a small music hall > a philharmonic hall > a concert hall that glows by the river
A2: Instruments, kinds of music, singing, going to a concert.
B1: Bands, practising, lyrics, how music makes you feel.
B2: Classical and modern, opera and stage, the music business.
C1: Describing sound, music history, Wagner to techno.
themes: Music basics; Music and performance; Instruments, genres and concert trips; Bands, rehearsal and musical feeling; Opera, concert stage and music industry; Sound, composition and German music history
talks: music1, music2
reads: geige
note: Song lyrics are under copyright: write new ones or use old folk songs.

# art | culture | Das Kunstmuseum | Kunst·museum = art·museum | Art, design, photography | a curator
look: An easel by the river > a museum with a sculpture garden > a museum with columns and banners > a landmark building
A2: Colours and shapes, painting, drawing, photos, what do you see?
B1: Describing a picture, styles in plain words, creative work, museums.
B2: Interpreting, design in daily life, art and money, photography.
C1: Movements (Expressionismus, Bauhaus), art criticism, provocation.
themes: Art and theatre; Colours, shapes, and describing pictures; Picture composition, styles, and museums; Interpreting art, design, and photography; Art movements, criticism, and provocation
talks: art1
reads: gemaelde
also: e Nahaufnahme; e Bildsprache; e Froschperspektive; e Vogelperspektive; s Gegenlicht; e Tiefenschärfe; e Verfremdung
note: The app's own landscapes are perfect for "describe the picture".

# books | culture | Die Bücherei | Bücher·ei = books·place | Books and literature | the librarian
look: A book box on a post > a reading room with ladders > a grand library > a baroque library hall
A2: Kinds of books, reading habits, short simple texts, once upon a time.
B1: Telling what a book is about, characters, borrowing, newspapers and comics.
B2: Style and narrator, short stories, author and time, recommending with reasons.
C1: Literary German, irony and ambiguity, reading Kafka, writing about a text.
themes: Books and literature; Kinds of books and reading habits; Plots, characters, borrowing, and comics; Narrators, style, authors, and recommendations; Literary German, irony, and text analysis
talks: books1, books2
reads: schreibtisch, zeitkapsel
also: r Höhepunkt; vorbestellen; e Rückblende; tiefgründig; fesselnd; lakonisch; spröde; s Leitmotiv
note: Tapping should also offer the Read shelf. Split the theme with cinema and concert hall. One of the keys to the valley.

# news | culture | Der Fernsehturm | Fern·seh·turm = far·see·tower | News and media | a presenter
look: An aerial on a hut > a small radio mast > a studio with dishes > a television tower with a turning restaurant
A2: What happened? Headlines in plain words, radio and television.
B1: Following the news, reports, sources, opinions on media, advertising.
B2: Headline language, bias, fake news, interviews, commentary.
C1: The language of newspapers, satire, media ethics.
themes: Media and society; Newsroom and journalism; Plain headlines, radio, and television; Headline language, bias, and commentary; Newspaper language, satire, and media ethics
talks: news1
reads: radio, nachrichten
also: r Vorspann
note: One of the keys to the government quarter.

# feelings | culture | Das Theater | - | Feelings and character | Lena's sister, an actor
look: A puppet stage > a small theatre > a theatre with red curtains > a playhouse with masks in stone > a national theatre
A1: Happy, sad, tired, angry, afraid.
A2: Moods and reasons, character traits, cheering someone up.
B1: Feelings in detail, personality, reacting to news, mixed feelings.
B2: Describing people with nuance, tension and relief, what someone hides.
C1: Shades of emotion, untranslatable words, drama and pathos.
themes: Feelings and character; Mood and body; Personality; Feelings, in detail; Basic feelings and how you are; Nuanced character, tension, and hidden feelings; Shades of emotion, untranslatable words, and pathos
talks: feelings1, feelings2
also: s Lampenfieber
note: The stage makes feelings visible: mask up, mask down.

// ---------------------------------------------------------------- Werkstattgassen: grammar. The patterns exist already.
# gender | lanes | Die Häuserreihe | Häuser·reihe = houses·row | der, die, das | three neighbours
look: Three bare huts in blue, pink and yellow > three small houses with doors in their colour > three town houses with flower boxes > three gabled houses with little towers
A1: patterns
A2: patterns
B1: patterns
B2: patterns
ends: Gender is finished at B2. Finishing touch: smoke from all three chimneys and a cat on the wall between them.
world: gender
note: Colours are fixed in the app: blue der, pink die, yellow das.

# plural | lanes | Der Wochenmarkt | Wochen·markt = week·market | Plurals | a market woman
look: One apple on a table > two stalls > a row of stalls full of everything in heaps
A1: patterns
A2: patterns
B1: patterns
ends: Plurals are finished at B1. Finishing touch: a maypole of fruit garlands.
world: plural

# verbs | lanes | Die Straßenbahn | Straßen·bahn = street·track | Present tense and modal verbs | the tram driver
look: A horse tram > an old tram and a shelter > a tram stop with a clock > a depot with a shining fleet
A1: patterns
A2: patterns
B1: patterns
B2: patterns
ends: The endings are finished at B2, the verbs themselves go on in the gym. Finishing touch: one golden tram.
world: verbs
note: Six stops on the line: ich, du, er, wir, ihr, sie.

# cases | lanes | Die Post | - | Cases | the postman
look: A post box > a counter in a window > a yellow post office > a post office with a parcel hall > a grand post office with a golden horn over the door
A1: patterns
A2: patterns
B1: patterns
B2: patterns (trotz, wegen and während in writing, and for adjectives that want a case)
C1: patterns
world: cases
themes: Post office and parcels
talks: cases1
reads: paket
note: Sender, parcel, receiver: nominative, accusative, dative. The picture is the explanation. Real post words (stamp, parcel, sender, letterbox) belong here too, at A2.

# past | lanes | Das Archiv | - | Past tenses | the archivist
look: One box of photos on a table > a room of shelves > a reading room with a stove > a vaulted archive with a thousand drawers
A1: patterns
A2: patterns
B1: patterns
B2: patterns
ends: Finished at B2. Finishing touch: old photos of the player's own city, from when it was still empty plots.
world: past
note: Was the museum in the first sketch. The museum is art now.

# order | lanes | Der Güterbahnhof | Güter·bahn·hof = goods·track·yard | Word order | a shunter
look: One wagon on a siding > a short train > a signal box and points > a yard full of long trains > a turntable with a roundhouse
A1: patterns
A2: patterns
B1: patterns
B2: patterns
C1: patterns
world: order
note: The verb is the gold wagon. In a main clause it is always second.

# build2 | lanes | Die Baustelle | Bau·stelle = building·place | Word building | a crane driver
look: Two loose blocks > a small crane > a scaffold with a crane > a tall crane stacking long words > a finished tower of blocks with a flag
A1: patterns
A2: patterns
B1: patterns
B2: patterns (noun endings such as -ung, -heit, -schaft and for the prefixes ent-, zer-, miss-)
C1: patterns
world: build

reads: komposita
# clock | lanes | Der Uhrturm | Uhr·turm = clock·tower | Numbers, time, amounts | the clockmaker
look: A sundial > a station clock > a brick tower with a clock on every side
A1: Numbers, clock times, days and months. Patterns and words together.
A2: Dates, how often, how long, amounts and shapes.
B1: Fractions, years, statistics in everyday talk, rough and exact.
ends: Numbers are finished at B1. Finishing touch: a carillon with moving figures on the hour.
world: num

themes: Time; When and how often; Numbers, amounts, shapes; Fractions, years, and everyday statistics
# bridge | lanes | Die alte Brücke | die alte Brücke = the old bridge | Sound shifts and false friends | a bridge keeper
look: A wooden footbridge with lanterns > a stone bridge with a gate house
A1: patterns
A2: patterns
ends: Done early, by design. Finishing touch: statues along the bridge.
world: decode
note: Joins the city to the lanes, as the sound shifts join English to German.

# star | lanes | Die Sternwarte | Stern·warte = star·lookout | Would, passive, fine points | an astronomer
look: A telescope on a tripod > a small dome > a dome on a hill > a great observatory
A2: patterns
B1: patterns
B2: patterns
C1: patterns
world: adv

# doing | lanes | Die Turnhalle | Turn·halle = gymnastics·hall | Verbs for everything | a trainer
look: A mat and a rope > a small gym > a hall with rings and ladders > a full sports hall > a circus school
A1: The verbs every day needs: be, have, go, make, want, can.
A2: Separable verbs, everyday routines.
B1: Verbs with a fixed preposition, reflexive verbs, movement and sound.
B2: Prefix families, word partners.
C1: Precise and literary verbs, idiomatic ones.
themes: Core verbs; More everyday actions; Everyday verbs; Separable verbs; Useful verbs, next level; Verbs with a preposition; Reflexive verbs; Stronger everyday verbs; Movements and gestures; Sounds and voices; Prefix verbs, next level; Word partners; Refined verbs; Nuanced everyday and idiomatic verbs
note: Verbs are shown by a moving figure. Verbs that clearly belong to a place should also be offered there.

# paint | lanes | Das Atelier | - | Describing words | a painter
look: Three pots of paint > a small studio > a studio with a skylight > a colourful house > a house painted all over
A1: Big, small, good, bad, colours, opposites.
A2: Comparing, everyday qualities.
B1: How, how much, where: adverbs and richer adjectives.
B2: Precise adjectives, shades between two words.
C1: Refined adjectives, words with a judgement inside.

themes: Describing things; Describing, next level; How to describe things; Degree, place and manner; Precise adjectives; Refined adjectives; Comparisons and everyday qualities
also: ungeduldig
# sew | lanes | Die Schneiderei | Schneid·er·ei = cut·-er·-place | Small words that join sentences | a tailor
look: A needle and thread > a workbench > a tailor's shop > a shop with rolls of cloth > a fine fashion house
A1: and, but, not, also, very, here, now.
A2: because, although, so, first and then.
B1: Two-part connectors, therefore, nevertheless, until, as soon as.
B2: Connectors for argument, particles that change the tone.
C1: Formal connectors, text structure.
themes: Core words; Small words that do a lot; Connecting words; More connectors; Two-part connectors and adverbs; Joining clauses and sequence words; Formal connectors and text structure
note: "Everyday words" (A1 to C1) and "Grown-up German" are mixed bags parked here. Sort them word by word into the right places.

// ---------------------------------------------------------------- Zone 1: Märchental
= forest needs | books:A2, nature:A2, g:t6, g:t9
= forest lock | At the edge of the park a hedge of thorns closes a path > the first roses open > a gap lets light through > you can see a roof and smoke > the thorns part and the path is free. The view slides up the valley.

# tales | forest | Das Haus im Wald | das Haus im Wald = the house in the wood | Folk tales | Oma
look: A cottage with one lit window > a cottage with a garden, a well and a wolf at the fence
B1: Once upon a time: kings, woods, wishes, telling a story in the simple past.
B2: Symbols and morals, different versions of a tale, tales retold today.
ends: Finishing touch: gingerbread on the roof.
themes: Once upon a time in the woods; Symbols morals and retellings
talks: tales1
reads: waldmaerchen
also: s Sinnbild; e Erstausgabe; zeitlos
note: Oma already lives here in the daily chats (chat 29). The four Grimm tales in Read belong to this place.

# sayings | forest | Das Gasthaus zum Sprichwort | Sprich·wort = say·word | Sayings and idioms | the innkeeper
look: A signpost > a small inn with a carved sign > an inn with sayings painted on every beam
B1: Idioms with a picture you can see, everyday proverbs.
B2: Sayings people really use, what is behind them, using them at the right moment.
C1: Playing with sayings, half-quoted proverbs, idioms in the press.
themes: Sayings people really use; More sayings; Very German words; Visual idioms and everyday proverbs; Wordplay and idioms in the press
talks: sayings1
note: Every idiom needs its literal picture first (see js/literal.js).

# dialect | forest | Das Dorf | - | Dialects and regions | a different villager for each region
look: Three houses, each from another region > a village green > a village with a maypole and a house for every region
B1: Different words for the same thing: roll, Saturday, hello.
B2: Hearing Bavarian, Austrian, Swiss, northern and Berlin German; standard against dialect.
C1: Attitudes to dialect, history of the language, what dialects kept.
themes: Around the country; Regional voices and standard contrasts; Language history and dialect attitudes
talks: dialect1
reads: sprachverfall
note: For understanding, not for speaking. Sound matters more here than anywhere else.

# castle | forest | Die Burg | - | Old history and legends | a guide
look: a rebuilt gate tower > a castle with flags on the rock
need: tales:B1, g:x2
lock: A ruin on the rock above the valley > scaffolding and torches > the drawbridge comes down
B2: Knights, towns and trades, Reformation and printing, dates and rulers, legends such as the Nibelungen.
C1: Sources and myths, how the past is used, old words that survived.
themes: Knights, trades, Reformation, and legends; Historical sources, myths, and surviving words
talks: castle1
reads: ritterburg
also: e Überlieferung; r Zeitzeuge; r Mythos; e Deutungshoheit
note: Passive (wurde gebaut, wurde zerstört) is the grammar of history. Recent history is in the government quarter.

# poet | forest | Die Dichterhütte | Dichter·hütte = poet's·hut | Poetry and old-fashioned German | a poet
look: A hut by a stream > a hut with a writing desk in a rose garden
need: tales:B2, books:B2
lock: A dark hut across the stream > a plank over the water > a candle in the window
B2: Short poems, rhythm and rhyme, old spellings and forms, letters.
C1: Goethe, Heine, Rilke and Kafka in small doses, tone and image, writing four lines yourself.
themes: Short poems, rhythm, old forms, and letters; Classical voices, imagery, and writing verse
talks: poet1
reads: abendlied
also: obgleich; e Metapher; e Bildsprache; e Verfremdung; r Tonfall; e Wehmut; s Leitmotiv; r Klassiker; e Romantik; kafkaesk; e Parabel; e Ohnmacht
note: Only texts out of copyright. This is where the app's books become reachable.

# philosophy | forest | Der Philosophenweg | Philosophen·weg = philosophers'·path | Philosophy and big questions | a walker who asks questions
look: a path with benches, each with a question, up to a view over the whole city
need: poet:B2, inn:B2, uni:B2
lock: The path is lost in mist > the first bench comes out of the mist > the second bench > the view is clear
C1: Freedom, duty, happiness, truth; Kant, Nietzsche, Arendt in plain words; thought experiments; defining a term.
themes: Freedom, duty, truth, and big questions
talks: philosophy1
reads: gedankenexperiment
note: The last place in the valley. The view from the top should show everything the player has built.

// ---------------------------------------------------------------- Zone 2: Werftinsel
= island needs | school:B1, diy:B1, phone:B1, recycle:B1, g:x2
= island lock | A rowing boat at the river steps > a sailing boat > a fishing boat with a motor > a small ferry > a tug with a funnel > a steamship with smoke and a gangway. The view slides down the river to the island.

# dock | island | Die Werft | - | Engineering and machines | an engineer
look: A keel on the slipway > a finished ship ready to launch
B2: Machine parts, how something works, processes in the passive, measuring, planning.
C1: Design and faults, standards and precision, German engineering as an image.
themes: Machine parts, measurement and passive workflow; Precision, fault analysis and engineering standards
talks: dock1
reads: werft
also: r Maßstab; beanstanden
note: The passive chain (wird geschweißt, wird geprüft) is the natural exercise.

# data | island | Das Rechenzentrum | Rechen·zentrum = calculating·centre | Computing and AI | a programmer
look: One rack in a container > a hall of blue lights
B2: Software, data, networks, errors, explaining tech to someone who does not know it.
C1: Algorithms, artificial intelligence, security, ethics and regulation.
themes: Software, networks, bugs and plain explanations; AI systems, security, ethics and regulation
talks: data1
reads: algorithmus
also: e Schnittstelle
note: Continues the phone shop. Say when the English word is the normal German one.

# energy | island | Der Windpark | Wind·park = wind·park | Energy | a technician
look: One turbine > turbines out at sea
B2: Sources of energy, power stations, grids, saving, costs.
C1: The energy transition (Energiewende), storage, conflict of interests, reading statistics.
themes: Power generation, grids, efficiency and bills; Energy transition, storage and grid statistics
talks: energy1
also: e Solaranlage; s Kraftwerk; e Windkraft; ausgleichen; e Statistik
note: Continues the recycling yard. Policy goes there or to parliament, technology goes here.

# lab | island | Das Labor | - | Chemistry, materials, experiments | a chemist
look: A bench with coloured flasks > a glass laboratory that glows at night
B2: Substances and their properties, an experiment step by step, safety, cause and effect.
C1: Hypotheses, results and doubt, industry and its history, writing a report.

themes: Substances and material properties; Conducting an experiment step by step; Lab safety and cause and effect; Chemical synthesis and industrial history; Hypotheses, error analysis, and doubt; Writing and defending a lab report
talks: lab1
also: r Ausreißer; fehleranfällig
# physics | island | Das Institut | - | Physics and mathematics | a researcher
look: A blackboard in the open air > an institute with a pendulum in a glass tower
B2: Force, speed, light, calculating aloud, shapes and graphs, if and then.
C1: Relativity and quantum ideas in plain words, proof and model, famous thought experiments.
themes: Reading formulas and arithmetic aloud; Force, motion, and optics; Shapes, graphs, and conditionals; Calculus and reading complex formulas; Relativity and quantum ideas; Proof, models, and thought experiments
talks: physics1
reads: pendel
also: r Durchmesser; s Gedankenexperiment
note: Reading formulas and numbers aloud is rarely taught and very useful.

# ocean | island | Die Meeresstation | Meeres·station = sea's·station | Biology and the sea | a marine biologist
look: A jetty with a diving bell > an aquarium dome under water
need: zoo:B2
lock: A buoy off the coast > a jetty, and the diving bell comes up
B2: Cells and bodies, evolution, food chains, coast and tides.
C1: Genetics, research at sea, biodiversity, ethics of biology.

themes: Cells, organs, and marine organisms; Evolution and marine food webs; Coast, tides, and ocean currents; Genetics and molecular biology; Research expeditions and ocean change; Biodiversity and bioethics
talks: ocean1
also: entschlüsseln
# space | island | Der Startplatz | Start·platz = launch·place | Space | an astronaut
look: A rocket on its pad, ready for launch
need: dock:B2, physics:B2
lock: A fenced circle at the end of the island > a launch tower > a rocket stands on the pad
C1: Planets and orbits, missions, life in space, research and its price, science fiction.
themes: Orbits, celestial bodies, and missions; Life in space and the cost of research; Science fiction and cosmic horizons
talks: space1
reads: startplatz
note: The place that depends on two of its own neighbours. When it is done the rocket flies once.

// ---------------------------------------------------------------- Zone 3: Regierungsviertel
= gov needs | townhall:B1, news:B1, inn:B1, bank:B1, police:B1, g:x1
= gov lock | The old city gate with its iron grille down > the grille is ankle high > knee high, and you see paving stones > waist high, and you see a fountain > head high, and you see flags > nearly up, and you see the foot of the skyscraper > the gate is open and a guard waves you in. The view slides through the gate.

# parliament | gov | Der Bundestag | Bundes·tag = federal·assembly | Politics | a member of parliament
look: A speaker's desk > a glass dome with people walking in it
B2: Elections, parties, how a law is made, rights and duties, a short speech.
C1: Coalition language, slogans and spin, speeches, federalism, protest and democracy.
themes: Parliament and democracy; Coalitions, federalism, speeches, and democracy
talks: parliament1
also: e Deutungshoheit
note: Teach the system and the words, stay neutral about parties. The theme also holds law and press words: move them to the court and the tower.

# court | gov | Das Gericht | Ge·richt = (put)·right | Law and justice | a judge
look: a courthouse with steps > a high court with Justitia on the roof
need: police:B2
lock: Locked bronze doors > both wings open
B2: A trial and its people, rights, contracts in plain words, guilt and proof.
C1: Legal German, constitutional rights (Grundgesetz), reading a ruling, justice as an idea.
themes: Law and administration; Trial and justice; Trials, rights, contracts, and proof
talks: court1
reads: gerichtsverhandlung
also: e Unschuldsvermutung
note: Gericht also means a dish: a natural joke with the café.

# economy | gov | Das Hochhaus | Hoch·haus = high·house | Economy and finance | an analyst
look: a glass tower of twenty floors > a skyscraper with a lit crown, the tallest thing on the whole map
need: bank:B2, work:B2
lock: A fenced pit behind the gate > steel goes up > the glass is in and the lift works
B2: Supply and demand, companies, inflation, growth, trade, reading a simple chart.
C1: Central bank and markets, crises, the social market economy, globalisation, business news.
themes: Supply, companies, inflation, trade, and charts; Central banks, crises, markets, and globalisation
talks: economy1
also: rückläufig
note: Visible over the roofs from the main city, so it is the landmark that makes you want to get there. It grows floor by floor, not only level by level.

# society | gov | Das Ministerium | - | Society and social questions | a civil servant
look: A plain block > a modern house with an open forum
B2: Equality, poverty and wealth, generations, health and care, volunteering, change.
C1: The welfare state, identity and language debates, reading a study critically.
themes: Society and change; Welfare state, identity debates, and reading studies
talks: society1
also: e Stigmatisierung; vereinnahmen; e Stichprobe; e Kausalität; e Aussagekraft
note: Sensitive subjects: give words for several positions, never only one.

# history | gov | Das Haus der Geschichte | das Haus der Geschichte = the house of history | Recent German history | a historian
look: A piece of the Wall > a museum with a memorial garden
B2: 1871 to today in outline, war and dictatorship, division and the Wall, reunification, eyewitnesses.
C1: Remembering and responsibility (Vergangenheitsbewältigung), sources, how the words themselves carry history.
themes: Modern German history, division, and reunification; Memory culture, sources, and historical language
talks: history1
reads: mauerfall
also: r Zeitzeuge; e Primärquelle; e Quellenkritik; e Überlieferung; e Kontinuität; e Geschichtsschreibung
note: Serious in tone: no jokes, no points shown on the picture, no party effects. Old history is in the castle.

# embassy | gov | Die Botschaft | Bot·schaft = message·-ship | Europe and the world | a diplomat
look: an embassy with a row of flags and a garden party
need: airport:B2, parliament:B2
lock: A villa with closed shutters > the shutters open > a flag goes up
C1: The European Union, treaties and crises, diplomacy and its careful wording, development, war and peace.
themes: EU institutions, diplomacy, treaties, and peace
talks: embassy1
reads: diplomatie
note: Botschaft means both embassy and message. The careful, vague style of diplomats is the exercise.
`;

/* ---------- Reading the plan ---------- */
const CITY_LV = ['A1', 'A2', 'B1', 'B2', 'C1'], CITY_BAD = [];
const CITY = (() => {
  const areas = {}, list = [], by = {}, split = (s, x = ',') => (s || '').split(x).map(v => v.trim()).filter(Boolean);
  let cur = null;
  CITY_TEXT.split('\n').forEach((raw, i) => {
    const l = raw.trim(), at = `line ${i + 1}: `; let m;
    if (!l || l.startsWith('//')) return;
    if (m = l.match(/^= (\w+) (needs|lock) \| (.+)$/)) { if (!areas[m[1]]) return CITY_BAD.push(at + 'no area ' + m[1]); areas[m[1]][m[2] === 'needs' ? 'need' : 'lock'] = split(m[3], m[2] === 'needs' ? ',' : '>'); return; }
    if (l.startsWith('= ')) { const [id, name, about] = l.slice(2).split(' | '); areas[id] = { id, name, about, need: [], lock: [] }; return; }
    if (l.startsWith('# ')) {
      const [id, area, de, lit, en, who] = l.slice(2).split(' | ');
      if (!who) CITY_BAD.push(at + 'six fields wanted'); if (!areas[area]) CITY_BAD.push(at + 'no area ' + area); if (by[id] || areas[id]) CITY_BAD.push(at + 'twice: ' + id);
      cur = by[id] = { id, area, de, lit: lit === '-' ? '' : lit, en, who, look: [], need: [], lock: [], plan: {}, ends: '', themes: [], talks: [], reads: [], also: [], world: '', note: '' };
      list.push(cur); return;
    }
    if (!cur || !(m = l.match(/^([A-C][12]|look|need|lock|ends|themes|talks|reads|world|also|note):\s*(.*)$/))) return CITY_BAD.push(at + 'cannot read: ' + l.slice(0, 60));
    const [, k, v] = m;
    if (CITY_LV.includes(k)) cur.plan[k] = v;
    else if (k === 'look' || k === 'lock') cur[k] = split(v, '>');
    else if (k === 'themes' || k === 'also') cur[k] = split(v, ';');
    else if (['need', 'talks', 'reads'].includes(k)) cur[k] = split(v);
    else cur[k] = v;
  });
  for (const t of list) {
    t.lv = CITY_LV.filter(l => t.plan[l]);
    t.has = Object.fromEntries(t.lv.map(l => [l, {
      words: THEMES.filter(x => x.level === l && t.themes.includes(x.name)).flatMap(x => x.words),
      pats: t.world ? PATTERNS.filter(p => p.world === t.world && p.level === l).sort((a, b) => ROUTE.indexOf(a.id) - ROUTE.indexOf(b.id)) : [],
    }]));
  }
  return { areas, list, by };
})();

/* ---------- How far a place is ---------- */
const PAT_WEIGHT = 5, CITY_DONE = .8; // a pattern counts as five words, and four fifths of a level are enough
const cityKnown = (state, w) => (state.w?.[w.id]?.[0] ?? 0) >= 3, cityCracked = (state, id) => !!state.p?.[id]?.c;
const cityEmpty = (t, lv) => !t.has[lv]?.words.length && !t.has[lv]?.pats.length;
function cityShare(state, t, lv) {
  const { words, pats } = t.has[lv] || { words: [], pats: [] }, all = words.length + PAT_WEIGHT * pats.length;
  return all ? (words.filter(w => cityKnown(state, w)).length + PAT_WEIGHT * pats.filter(p => cityCracked(state, p.id)).length) / all : 0;
}
const cityDone = (state, t, lv) => !cityEmpty(t, lv) && cityShare(state, t, lv) >= CITY_DONE - 1e-9;
const cityMet = (state, t) => t.lv.some(l => t.has[l].words.some(w => state.w?.[w.id]) || t.has[l].pats.some(p => state.p?.[p.id]?.n || state.p?.[p.id]?.c));
/* The level you are on: the lowest one with content that is not done yet, or the last one with content */
function cityLevel(state, t) { const full = t.lv.filter(l => !cityEmpty(t, l)); return full.find(l => !cityDone(state, t, l)) || full.at(-1) || ''; }
/* How the building looks: 0 is an empty plot, otherwise picture * 10 + small extras (0 to 3), and extras 9 mean finished */
function cityNow(state, t) {
  if (!cityMet(state, t)) return 0;
  const full = t.lv.filter(l => !cityEmpty(t, l)), lv = cityLevel(state, t), pic = 10 * (t.lv.indexOf(lv) + 1);
  if (!cityDone(state, t, lv)) return pic + Math.min(3, Math.floor(cityShare(state, t, lv) / .2 + 1e-9));
  return pic + (full.length === t.lv.length ? 9 : 3);
}
const cityUp = (state, t) => Math.max(state.city?.up?.[t.id] || 0, cityNow(state, t)); // forgetting never takes anything away

/* ---------- What needs care ---------- */
const CARE = { late: 3 * 864e5, from: 5, dark: 8, wave: 3 };
function cityCare(state, t, now = Date.now()) {
  const words = t.lv.flatMap(l => t.has[l].words), pats = t.lv.flatMap(l => t.has[l].pats);
  const due = words.filter(w => state.w?.[w.id] && state.w[w.id][1] < now - CARE.late), hard = words.filter(w => { const s = state.w?.[w.id]; return s && (s[3] || 0) >= 2 && s[0] < 3; });
  const weak = pats.filter(p => { const s = state.p?.[p.id], h = s?.h || ''; return s && s.n >= 4 && [...h].filter(x => x === '1').length / Math.max(1, h.length) < .82; });
  return { score: new Set([...due, ...hard]).size + 3 * weak.length, due, hard, weak };
}
function cityNeglect(state, now = Date.now()) {
  const l = CITY.list.filter(t => !cityShut(state, t)).map(t => [t.id, cityCare(state, t, now).score]).filter(x => x[1] >= CARE.from).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  return { dark: new Set(l.slice(0, CARE.dark)), wave: l.slice(0, CARE.wave) };
}

/* ---------- Locks. x is a place or an area ---------- */
function cityNeed(state, need) {
  const [id, level] = need.split(':');
  if (id === 'g') { const p = PAT[level]; return { need, id: 'g', level: p.level, pat: p, name: p.title, met: cityCracked(state, level), share: cityCracked(state, level) ? 1 : 0, empty: false }; }
  const t = CITY.by[id], empty = cityEmpty(t, level), up = state.city?.up?.[id] || 0, past = up >= 10 * (t.lv.indexOf(level) + 2) || up % 10 === 9; // a building that has risen past a level keeps counting
  const met = !empty && (past || cityDone(state, t, level));
  return { need, id, level, place: t, name: `${t.en} ${level}`, met, share: met ? 1 : Math.min(1, cityShare(state, t, level) / CITY_DONE), empty };
}
function cityLock(state, x) {
  if (!x.need.length) return null;
  const need = x.need.map(n => cityNeed(state, n)), met = need.filter(n => n.met).length, open = !!state.city?.open?.[x.id] || met === need.length;
  return { open, need, step: open ? need.length : met };
}
const cityShut = (state, t) => { for (const x of [CITY.areas[t.area], t]) if (cityLock(state, x)?.open === false) return x.id; return ''; }; // what is in the way
/* What the short test may ask: everything that is still missing. There is no test while a need has not been written yet */
function cityTest(state, x) {
  const all = cityLock(state, x)?.need || [], need = all.some(n => n.empty) ? [] : all.filter(n => !n.met), lv = need.filter(n => n.place).map(n => n.place.has[n.level]);
  return { words: lv.flatMap(h => h.words), pats: [...lv.flatMap(h => h.pats), ...need.filter(n => n.pat).map(n => n.pat)] };
}

/* ---------- Saving: what was built stays built, what was opened stays open ---------- */
const freshCity = () => ({ up: {}, seen: {}, open: {}, test: {} });
function cleanCity(o) {
  const c = freshCity(), rows = k => o && typeof o === 'object' && o[k] && typeof o[k] === 'object' && !Array.isArray(o[k]) ? Object.entries(o[k]) : [];
  for (const k of ['up', 'seen']) for (const [id, v] of rows(k)) if (CITY.by[id] && Number.isInteger(v) && v >= 10 && v <= 10 * CITY.by[id].lv.length + 9 && (v % 10 < 4 || v % 10 === 9)) c[k][id] = v;
  for (const [id, v] of rows('open')) if (v && (CITY.by[id]?.need.length || CITY.areas[id]?.need.length)) c.open[id] = 1;
  for (const [id, v] of rows('test')) if ((CITY.by[id] || CITY.areas[id]) && /^\d{4}-\d\d-\d\d$/.test(v)) c.test[id] = v;
  return c;
}
/* Writes down new heights and opened doors, and says what is new */
function cityKeep(state) {
  const c = state.city = state.city?.up ? state.city : freshCity(), news = [];
  for (const t of CITY.list) { const n = cityNow(state, t); if (n > (c.up[t.id] || 0)) { c.up[t.id] = n; news.push(t.id); } }
  for (const x of [...Object.values(CITY.areas), ...CITY.list]) if (!c.open[x.id] && cityLock(state, x)?.open) { c.open[x.id] = 1; news.push(x.id); }
  return news;
}

/* ---------- Practising one place: c:cafe:A1,A2:3,17 is the café, two levels, two themes (their number in THEMES, g is the grammar) ---------- */
const cityFocusText = (id, levels = [], themes = []) => `c:${id}:${levels.join(',')}:${themes.join(',')}`;
function cityFocus(text) {
  const [c, id, lv = '', th = '', more] = String(text).split(':'), place = CITY.by[id];
  if (c !== 'c' || !place || more !== undefined) return null;
  const levels = lv ? lv.split(',') : place.lv.filter(l => !cityEmpty(place, l)), themes = th ? th.split(',') : [];
  if (levels.some(l => !place.has[l]) || themes.some(x => x !== 'g' && !(place.themes.includes(THEMES[x]?.name)))) return null;
  const names = themes.filter(x => x !== 'g').map(x => THEMES[x]), all = !themes.length;
  const words = levels.flatMap(l => place.has[l].words).filter(w => all || names.some(t => t.words.includes(w)));
  if (all) for (const w of place.also) if (levels.includes(WORD[w]?.level)) words.push(WORD[w]);
  const pats = all || themes.includes('g') ? levels.flatMap(l => place.has[l].pats) : [];
  return words.length || pats.length ? { place, levels, themes, words, pats } : null;
}
