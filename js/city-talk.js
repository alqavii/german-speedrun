/* Small talk: what the people of the city say to each other, in tiny bubbles over their heads. It is scenery, not an exercise: nothing is counted or asked.
   No page code. Add lines freely, node test/city.js checks them.
   One line is one short conversation:   level | where | when | German = word by word (what it means) // answer = word by word (what it means)
   where: a place (cafe), a district (old) or any. when, all of it must be true: rain, snow, clear, spring, summer, autumn, winter, morning, day, evening, night, xmas, dark (some place is neglected),
   cafe>=30 (that place is built at least so far: 10 is its first picture, 20 its second), built>=12 (so many places are begun), forest>=1 (so many steps of the way to a zone are done), open:island, shut:island.
   Only lines up to the level you are on are said, so the talk grows with you and with the city. A dot joins English words that are one German word. */
const CITY_TALK_TEXT = `
A1 | any | - | Hallo! = hello! // Hallo, wie geht's? = hello, how goes·it? (Hi, how are you?)
A1 | any | morning | Guten Morgen! = good morning! // Morgen! = morning!
A1 | any | evening | Guten Abend! = good evening! // Schönen Abend! = nice evening! (Have a nice evening!)
A1 | any | night | Gute Nacht! = good night! // Schlaf gut! = sleep well!
A1 | any | - | Tschüss! = bye! // Bis morgen! = until tomorrow! (See you tomorrow!)
A1 | any | - | Wo ist mein Hund? = where is my dog? // Da! = there!
A1 | any | snow | Es schneit! = it snows! (It's snowing!) // Wie schön! = how beautiful!
A1 | any | rain | Es regnet. = it rains. (It's raining.) // Ja, leider. = yes, unfortunately.
A1 | any | winter | Mir ist kalt. = to·me is cold. (I'm cold.) // Mir auch. = to·me too. (Me too.)
A1 | any | summer clear | So warm heute! = so warm today! // Ein Eis? = an ice? (An ice cream?)
A1 | any | xmas | Frohe Weihnachten! = happy Christmas! // Danke, dir auch! = thanks, to·you too! (Thanks, you too!)
A1 | meet | xmas | Ein Glühwein? = a glow·wine? (Mulled wine?) // Oder zwei! = or two!
A1 | meet | - | Wie heißt du? = how are·called you? (What's your name?) // Ich heiße Anna. = I am·called Anna. (My name is Anna.)
A1 | meet | - | Wo wohnst du? = where live you? (Where do you live?) // Gleich hier! = right here!
A1 | meet | - | Bist du neu hier? = are you new here? // Ja! Du auch? = yes! you too?
A1 | cafe | - | Kaffee? = coffee? // Ja, bitte! = yes, please!
A1 | cafe | - | Einen Tee, bitte. = a tea, please. // Gern! = gladly! (Sure!)
A1 | cafe | - | Lecker! = tasty! // Noch ein Stück? = still a piece? (Another piece?)
A1 | cafe | - | Was möchtest du? = what would·like you? (What would you like?) // Kuchen! = cake!
A1 | market | - | Was kosten die Äpfel? = what cost the apples? (How much are the apples?) // Zwei Euro. = two euros.
A1 | market | - | Ich brauche Brot. = I need bread. // Und Milch! = and milk!
A1 | kiosk | - | Ein Eis, bitte. = an ice, please. (An ice cream, please.) // Welches? = which? (Which one?)
A1 | inn | - | Ich habe Hunger. = I have hunger. (I'm hungry.) // Ich auch! = I too! (Me too!)
A1 | inn | - | Prost! = cheers! // Zum Wohl! = to·the well·being! (Cheers!)
A1 | church | - | Wie spät ist es? = how late is it? (What time is it?) // Kurz vor zehn. = short before ten. (Just before ten.)
A1 | hair | - | Deine Haare sind toll! = your hairs are great! (Your hair looks great!) // Danke! = thanks!
A1 | townhall | - | Ist es offen? = is it open? // Ja, bis zwölf. = yes, until twelve.
A1 | club | - | Kommst du mit? = come you along? (Are you coming?) // Klar! = clear! (Sure!)
A1 | bridge | - | Schau, ein Boot! = look, a boat! // Oh, schön! = oh, beautiful!
A1 | any | shut:island | Was kommt hier hin? = what comes here to? (What's going here?) // Keine Ahnung! = no idea!
A2 | any | morning | Hast du gut geschlafen? = have you well slept? (Did you sleep well?) // Geht so. = goes so. (So-so.)
A2 | any | - | Ich muss noch einkaufen. = I must still shop. (I still have to go shopping.) // Ich komme mit! = I come along! (I'll come with you!)
A2 | any | - | Gestern war ich so müde. = yesterday was I so tired. (I was so tired yesterday.) // Und heute? = and today?
A2 | any | - | Hast du Zeit? = have you time? (Are you free?) // Für dich immer. = for you always.
A2 | any | - | Ich habe dich angerufen! = I have you on·called! (I called you!) // Oh, mein Handy war aus. = oh, my mobile was off.
A2 | any | dark | Warum ist dort alles dunkel? = why is there everything dark? (Why is it all dark over there?) // Da war lange keiner. = there was long nobody. (Nobody's been there for ages.)
A2 | cafe | cafe>=30 | Das Café ist jetzt größer. = the café is now bigger. // Endlich! = finally!
A2 | cafe | - | Die Rechnung, bitte! = the bill, please! // Zusammen oder getrennt? = together or separate?
A2 | meet | meet>=20 | Der Brunnen ist neu! = the fountain is new! // Er ist wunderschön. = he is wonder·beautiful. (It's gorgeous.)
A2 | meet | xmas | Der Baum ist riesig! = the tree is gigantic! // Und so viele Lichter! = and so many lights!
A2 | market | market>=30 | Die Markthalle ist fertig. = the market·hall is finished. // Dann kaufen wir dort ein! = then buy we there in! (Then let's shop there!)
A2 | bridge | bridge>=20 | Die Brücke ist jetzt aus Stein. = the bridge is now out·of stone. // Sie wackelt nicht mehr! = she wobbles not more! (It doesn't wobble any more!)
A2 | inn | - | Hat's geschmeckt? = has·it tasted? (Did you like it?) // Sehr gut, danke! = very good, thanks!
A2 | hair | - | Nur ein bisschen kürzer. = only a bit shorter. // Wie immer! = as always!
A2 | any | island>=1 shut:island | Hast du das Boot gesehen? = have you the boat seen? (Did you see the boat?) // Es wird immer größer! = it becomes always bigger! (It keeps getting bigger!)
A2 | any | forest>=1 shut:forest | Der Kürbis wächst! = the pumpkin grows! // Das ist doch Zauberei. = that is surely magic.
A2 | any | open:forest | Fährst du mit der Kutsche? = go you with the coach? (Are you taking the coach?) // Ja, ins Märchental! = yes, into·the fairy-tale·valley!
A2 | any | open:island | Das Schiff fährt jetzt! = the ship goes now! (The ship is running now!) // Zur Insel? Los! = to·the island? go! (To the island? Let's go!)
B1 | any | gov>=1 shut:gov | Das Tor geht langsam auf. = the gate goes slowly open. (The gate is slowly opening.) // Das wurde auch Zeit! = that became also time! (About time!)
B1 | any | open:gov | Nimmst du die Straßenbahn? = take you the street·track? (Are you taking the tram?) // Ja, ich muss ins Ministerium. = yes, I must into·the ministry. (Yes, I have to go to the ministry.)
B1 | cafe | cafe>=30 | Weißt du noch, wie klein das hier war? = know you still, how small that here was? (Remember how small this was?) // Ein Brett und zwei Tassen! = a board and two cups!
B1 | townhall | townhall>=30 | Hast du die neue Uhr gesehen? = have you the new clock seen? (Have you seen the new clock?) // Ja, und sie geht sogar richtig! = yes, and she goes even right! (Yes, and it's even on time!)
B1 | any | - | Ich freue mich aufs Wochenende. = I gladden myself on·the weekend. (I'm looking forward to the weekend.) // Ich mich auch! = I myself too! (Me too!)
B1 | any | rain | Ich habe meinen Schirm vergessen. = I have my umbrella forgotten. (I forgot my umbrella.) // Komm unter meinen! = come under mine!
B1 | any | - | Könntest du mir kurz helfen? = could you to·me briefly help? (Could you help me for a second?) // Klar, womit? = clear, with·what? (Sure, what with?)
B1 | any | built>=12 | Die Stadt wird jeden Tag schöner. = the city becomes every day more·beautiful. // Finde ich auch. = find I too. (I think so too.)
B1 | any | - | Ich habe meinen Schlüssel verloren! = I have my key lost! (I've lost my key!) // Schon wieder? = already again? (Again?)
B1 | any | dark | Da drüben müsste mal jemand lüften. = there over would·have·to once somebody air. (Somebody should let some air in over there.) // Und das Licht anmachen! = and the light on·make! (And turn on the light!)
B1 | inn | - | Meiner Meinung nach war's zu salzig. = my opinion after was·it too salty. (In my opinion it was too salty.) // Du hast alles aufgegessen! = you have everything up·eaten! (You ate it all!)
B2 | market | market>=30 | Früher stand hier nur ein Karren. = earlier stood here only a cart. (There used to be just a cart here.) // Und jetzt sogar eine Halle! = and now even a hall!
B2 | any | shut:gov | Angeblich wird hier bald gebaut. = allegedly gets here soon built. (Supposedly they'll build here soon.) // Das glaube ich erst, wenn ich es sehe. = that believe I only when I it see. (I'll believe it when I see it.)
B2 | any | - | Hätte ich das gewusst, wäre ich früher gekommen. = had I that known, would·be I earlier come. (If I'd known, I'd have come earlier.) // Jetzt bist du ja da. = now are you yes there. (Well, you're here now.)
B2 | any | built>=20 | Je größer die Stadt, desto länger die Schlange. = the bigger the city, the longer the snake. (The bigger the city, the longer the queue.) // Stimmt leider. = is·right unfortunately. (Sadly true.)
B2 | any | - | Das lässt sich bestimmt reparieren. = that lets itself surely repair. (That can surely be fixed.) // Dein Wort in Gottes Ohr! = your word in God's ear! (Let's hope so!)
B2 | club | - | Hier drin versteht man ja kein Wort! = here inside understands one yes no word! (You can't hear a word in here!) // Was? = what?
C1 | any | built>=25 | Kaum zu glauben, was hier alles entstanden ist. = hardly to believe, what here all come·into·being is. (Hard to believe how much has sprung up here.) // Und das ohne einen einzigen Stau! = and that without a single traffic·jam!
C1 | any | - | Man gewöhnt sich an alles, sogar ans Glück. = one accustoms oneself to everything, even to·the happiness. (You get used to anything, even happiness.) // Wie weise! = how wise!
C1 | inn | - | Darüber lässt sich streiten. = there·over lets itself argue. (That's debatable.) // Eben! Deshalb sind wir hier. = exactly! therefore are we here. (Exactly! That's why we're here.)
`;
/* What somebody says when you tap them. again: when you do not stop */
const CITY_HELLO = { hello: ['Hallo! = hello!', 'Huhu! = yoo-hoo!', 'Grüß dich! = greet you! (Hi there!)', 'Na? = well? (Hey, how are you?)', 'Moin! = hello, as they say in the north', 'Servus! = hello, as they say in the south'],
  again: ['Du schon wieder! = you already again! (You again!)', 'Das kitzelt! = that tickles!', 'Na, ist dir langweilig? = well, is to·you boring? (Well, are you bored?)', 'Ja, ja, ich sehe dich! = yes, yes, I see you!', 'Jetzt ist aber Schluss! = now is but end! (That’s enough now!)'],
  laugh: ['Hahaha! = ha·ha·ha!'], start: ['Huch! = oh! (what you say when you jump)'], cheer: ['Juhu! = yippee!', 'Super! = super!', 'Bravo! = bravo!'], dog: ['Wuff! = woof!'], sheep: ['Mäh! = baa!'], duck: ['Quak! = quack!'] };
/* One spoken line: [German, word by word, what it means] */
const citySay = s => { const [de, en = ''] = s.split(' = '), m = /^(.*?)\s*(?:\((.+)\))?$/.exec(en.trim()); return [de.trim(), m[1], m[2] || '']; };
const CITY_TALK = CITY_TALK_TEXT.trim().split('\n').map(l => { const [lv, at, when, ...rest] = l.split(' | '); return { lv, at, when: when === '-' ? [] : when.split(' '), lines: rest.join(' | ').split(' // ').map(citySay) }; });
/* The conversations that fit: s has level, place (id or ''), area, light, season, weather, event, dark (how many places), built, up(id), step(zone), open(zone) */
function cityChats(s) {
  const top = CITY_LV.indexOf(s.level), ok = w => { const n = /^(\w+)>=(\d+)$/.exec(w); if (n) return (n[1] === 'built' ? s.built : CITY.areas[n[1]] ? s.step(n[1]) : s.up(n[1])) >= +n[2]; const [a, z] = w.split(':'); return z ? s.open(z) === (a === 'open') : w === 'dark' ? s.dark > 0 : [s.light, s.season, s.weather, s.event].includes(w); };
  return CITY_TALK.filter(t => CITY_LV.indexOf(t.lv) <= top && (t.at === 'any' || t.at === s.place || t.at === s.area) && t.when.every(ok));
}
