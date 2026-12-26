// Very common words that js/words.js did not have, each with the sentence you meet it in.
// id,plural = English | German with the word between *stars* | English | its parts, as in LIT_WORDS of js/literal.js (optional)
// An id starts with r, e, s or p (der, die, das, plural) when it is a noun. Loaded after meet.js, before literal.js.
const WORDS_2_TEXT = `
// PLACE: phone
# Phone and media basics | A1
s Radio,Radios = radio | Morgens höre ich immer *Radio*. | I always listen to the radio in the morning.
s Internet,- = internet | Das *Internet* ist heute so langsam. | The internet is so slow today.
e Telefonnummer,Telefonnummern = phone number | Gibst du mir deine *Telefonnummer*? | Will you give me your phone number? | Telefon·nummer=telephone·number
// PLACE: inn
# Opinions and discussion | A2
s Gespräch,Gespräche = conversation | Das war ein gutes *Gespräch*. | That was a good conversation. | Ge·spräch=together·speech~Ge- gathers things up: talking back and forth is ein Gespräch.
s Thema,Themen = topic | Können wir das *Thema* wechseln? | Can we change the subject?
e Reaktion,Reaktionen = reaction | Mit dieser *Reaktion* habe ich nicht gerechnet. | I didn't expect that reaction.
r Rat,- = advice | Darf ich dir einen *Rat* geben? | May I give you some advice?
diskutieren = to discuss | Wir haben lange darüber *diskutiert*. | We discussed it for a long time.
r Tipp,Tipps = tip, hint | Danke für den *Tipp*! | Thanks for the tip!
e Ahnung,Ahnungen = idea, clue, hunch | Ich habe keine *Ahnung*, wo er ist. | I have no idea where he is. | Ahn·ung=sense·-ing
r Unsinn,- = nonsense | Das ist doch *Unsinn*! | That's nonsense! | Un·sinn=un-·sense
// PLACE: sew
# Two-part connectors and adverbs | B1
dauernd = constantly | Er schaut *dauernd* auf sein Handy. | He's constantly looking at his phone. | dauer·nd=last·-ing
bereits = already | Wir haben *bereits* gegessen. | We have already eaten.
zunächst = at first, first of all | *Zunächst* war alles ruhig. | At first everything was quiet. | zu·nächst=to·nearest
sowie = as well as | Es gibt Kaffee *sowie* Kuchen. | There's coffee as well as cake. | so·wie=so·as
vermutlich = presumably | Er steht *vermutlich* im Stau. | He's presumably stuck in traffic. | ver·mut·lich=for·mind·-ly
offenbar = apparently, evidently | Sie hat *offenbar* keine Lust. | Apparently she doesn't feel like it. | offen·bar=open·-able
grundsätzlich = in principle, always | Ich esse *grundsätzlich* kein Fleisch. | As a rule I don't eat meat. | grund·sätz·lich=ground·sentence·-ly~A Grundsatz is a sentence you stand on, a principle.
jeweils = each, in each case | Die Kurse dauern *jeweils* zwei Stunden. | The courses last two hours each.
jedoch = however | Das Zimmer ist klein, *jedoch* sehr hell. | The room is small, however very bright. | je·doch=ever·though
wobei = although, in which | Ich nehme den Fisch. *Wobei*, der ist teuer. | I'll have the fish. Although, it's expensive. | wo·bei=where·by
entweder ... oder = either ... or | *Entweder* du kommst mit, *oder* ich gehe allein. | Either you come along or I'll go alone.
umso = all the more | Je früher, *umso* besser. | The sooner the better. | um·so=by·so
jemals = ever | Warst du *jemals* in Wien? | Have you ever been to Vienna? | je·mals=ever·times
`;
/* Hand the words, sentences and literal parts to the places the rest of the app reads them from */
let WORDLIST_2 = '', LIT_WORDS_2 = '', LIT_PHRASES_2 = '';
function addWordPack(text, metaOnly = false) {
  const wl = [], lw = [], lp = [];
  for (const raw of text.split('\n')) {
    const l = raw.trim();
    if (!l || l.startsWith('//')) continue;
    if (l[0] === '#') { if (!metaOnly) wl.push(l); continue; }
    const [entry, de = '', en = '', lit = ''] = l.split(' | ').map(s => s.trim());
    const id = entry.split(' = ')[0].split(',')[0].trim();
    if (!metaOnly) wl.push(entry.replace(' = ', '='));
    if (id && de) MEET[id] ||= [de, en];
    if (lit.startsWith('@')) {
      const [enLit, why = ''] = lit.slice(1).split('~').map(s => s.trim());
      lp.push(why ? `${id}|${enLit}|${why}` : `${id}|${enLit}`);
    } else if (lit) lw.push(lit);
  }
  if (!metaOnly && wl.length) WORDLIST_2 = WORDLIST_2 ? WORDLIST_2 + '\n' + wl.join('\n') : wl.join('\n');
  if (lw.length) LIT_WORDS_2 = LIT_WORDS_2 ? LIT_WORDS_2 + '\n' + lw.join('\n') : lw.join('\n');
  if (lp.length) LIT_PHRASES_2 = LIT_PHRASES_2 ? LIT_PHRASES_2 + '\n' + lp.join('\n') : lp.join('\n');
}
function addWordMeta(text) { addWordPack(text, true); }
addWordPack(WORDS_2_TEXT);
addWordMeta(`
in = in, into | Ich bin *in* der Küche. | I'm in the kitchen.
an = at, on (a wall, a day) | Das Bild hängt *an* der Wand. | The picture is hanging on the wall.
ein paar = a few | Ich komme in *ein paar* Minuten. | I'm coming in a few minutes.
selbst = myself, yourself, oneself | Das hab ich *selbst* gemacht. | I made that myself.
es gibt = there is, there are | *Es gibt* heute Pizza. | There's pizza today.
eins = one | Es ist schon *eins*. | It's already one o'clock.
zwei = two | Wir haben *zwei* Kinder. | We have two children.
drei = three | Ich warte seit *drei* Stunden. | I've been waiting for three hours.
hundert = hundred | Das kostet *hundert* Euro. | That costs a hundred euros.
tausend = thousand | Hier wohnen *tausend* Leute. | A thousand people live here.
fertig = finished, ready | Bist du *fertig*? | Are you ready?
s Essen,- = food, meal | Das *Essen* schmeckt super. | The food tastes great.
e Person,Personen = person | Ein Tisch für vier *Personen*, bitte. | A table for four people, please.
r Besuch,Besuche = visit, visitors | Wir haben heute *Besuch*. | We have visitors today.
e Information,Informationen = information | Ich brauche mehr *Informationen*. | I need more information.
e Freundin,Freundinnen = girlfriend, (female) friend | Meine *Freundin* kommt aus Köln. | My girlfriend is from Cologne. | Freund·in=friend·-ess~The ending -in turns any man into a woman: Lehrer, Lehrerin.
geboren = born | Ich bin im Mai *geboren*. | I was born in May. | ge·boren=(done)·borne~The same word as English "borne": your mother carried you.
reden = to talk | Können wir kurz *reden*? | Can we talk for a moment?
nennen = to call, to name | Alle *nennen* mich Alex. | Everyone calls me Alex.
r Hauptbahnhof,Hauptbahnhöfe = main station | Der Zug hält am *Hauptbahnhof*. | The train stops at the main station. | Haupt·bahn·hof=head·track·yard~Haupt is an old word for head, so Haupt- means the main one. A Hof is a yard.
r Plan,Pläne = plan | Was ist der *Plan* für morgen? | What's the plan for tomorrow?
r Wunsch,Wünsche = wish | Hast du einen *Wunsch* zum Geburtstag? | Is there anything you'd like for your birthday?
willkommen = welcome | Herzlich *willkommen* bei uns! | A warm welcome to our place! | will·kommen=wished-for·come~Someone whose coming is what you wished for.
e Dame,Damen = lady | Die alte *Dame* wohnt allein. | The old lady lives alone.
e Chance,Chancen = chance, opportunity | Gib mir noch eine *Chance*! | Give me one more chance!
r Umzug,Umzüge = move (to a new home) | Nach dem *Umzug* waren alle müde. | After the move everyone was tired. | Um·zug=around·pull~You pull your things over to a new place. Zug, the train, is the thing that pulls.
r Stock,- = floor (of a building) | Wir wohnen im dritten *Stock*. | We live on the third floor.
e Ordnung,- = order, tidiness | Hier herrscht *Ordnung*! | Everything is tidy here! | Ordn·ung=arrange·-ing
decken = to cover, to lay (the table) | *Deckst* du schon mal den Tisch? | Will you lay the table?
r Rauch,- = smoke | Die Küche war voller *Rauch*. | The kitchen was full of smoke.
e Vorsicht,- = caution, watch out! | *Vorsicht*, der Teller ist heiß! | Careful, the plate is hot! | Vor·sicht=fore·sight~You look ahead before something happens.
e Nachbarin,Nachbarinnen = neighbour (woman) | Meine *Nachbarin* gießt die Blumen. | My neighbour waters the flowers. | Nach·bar·in=near·dweller·-ess~The same word as English "neighbour": the farmer who lives near.
e Fahrt,Fahrten = journey, drive | Die *Fahrt* dauert drei Stunden. | The journey takes three hours.
e Abfahrt,Abfahrten = departure | Wir treffen uns zehn Minuten vor der *Abfahrt*. | We're meeting ten minutes before departure. | Ab·fahrt=off·drive
e Bahn,Bahnen = railway, train | Ich fahre lieber mit der *Bahn*. | I prefer going by train.
e Liste,Listen = list | Schreib Milch auf die *Liste*. | Put milk on the list.
e Medizin,- = medicine | Meine Schwester studiert *Medizin*. | My sister is studying medicine.
e Ärztin,Ärztinnen = doctor (woman) | Die *Ärztin* kommt gleich. | The doctor will be here in a moment. | Ärzt·in=doctor·-ess
e Natur,- = nature | Am Wochenende sind wir gern in der *Natur*. | At the weekend we like being out in nature.
r Raum,Räume = room, space | Der *Raum* ist zu klein für uns alle. | The room is too small for all of us.
s Schild,Schilder = sign (board) | Auf dem *Schild* steht "Betreten verboten". | The sign says "No entry".
dorthin = (to) there | Wie komme ich am besten *dorthin*? | What's the best way to get there? | dort·hin=there·away~Hin points away from the speaker, her points towards you.
r Busfahrer,- = bus driver | Der *Busfahrer* hat auf mich gewartet. | The bus driver waited for me. | Bus·fahr·er=bus·drive·-er
behalten = to keep | Du kannst das Buch *behalten*. | You can keep the book. | be·halten=firmly·hold
drehen = to turn | *Dreh* den Schlüssel nach links. | Turn the key to the left.
besorgen = to get, to buy | Kannst du noch Brot *besorgen*? | Can you get some bread too? | be·sorgen=over·care~Sorge is care: you take care that it gets here.
begleiten = to accompany | Soll ich dich nach Hause *begleiten*? | Shall I walk you home?
akzeptieren = to accept | Das kann ich nicht *akzeptieren*. | I can't accept that.
notieren = to note down | Ich *notiere* mir deine Adresse. | I'm noting down your address.
sich ansehen = to look at, to watch | Wollen wir *uns* den Film *ansehen*? | Shall we watch the film? | an·sehen=at·see
einfallen = to occur to someone | Mir *fällt* gerade nichts *ein*. | I can't think of anything right now. | ein·fallen=in·fall~An idea falls into your head: es fällt mir ein, "it falls in to me".
bedienen = to serve, to operate | Werden Sie schon *bedient*? | Are you being served? | be·dienen=upon·serve
trocknen = to dry | Die Wäsche muss noch *trocknen*. | The washing still has to dry.
sich interessieren = to be interested | *Interessierst* du dich für Kunst? | Are you interested in art?
ausprobieren = to try out | Das muss ich gleich *ausprobieren*. | I have to try that out right away. | aus·probieren=out·try
beantworten = to answer (a question, a letter) | Kannst du meine Frage *beantworten*? | Can you answer my question? | be·antworten=be-·answer~be- aims the verb straight at a thing: you answer the question itself, with no preposition.
insgesamt = in total, altogether | Das macht *insgesamt* zwölf Euro. | That's twelve euros altogether. | ins·gesamt=into the·gathered
mehrere = several | Es gibt *mehrere* Möglichkeiten. | There are several possibilities.
manche = some, quite a few | *Manche* Leute lernen es nie. | Some people never learn.
s Mal,Male = time, occasion | Das nächste *Mal* zahle ich. | Next time I'm paying.
zweihundert = two hundred | Das Buch hat *zweihundert* Seiten. | The book has two hundred pages. | zwei·hundert=two·hundred
diesmal = this time | *Diesmal* bezahle ich. | This time I'm paying. | dies·mal=this·time
deswegen = that's why | Es regnet, *deswegen* bleibe ich hier. | It's raining, that's why I'm staying here. | des·wegen=of that·ways~Because of that. Wegen comes from Weg: on the ways of it.
dafür = for it, in favour | Ich habe keine Zeit *dafür*. | I have no time for it. | da·für=there·for
darum = that's why, about it | *Darum* rufe ich dich an. | That's why I'm calling you. | dar·um=there·around
darüber = about it, above it | Wir reden morgen *darüber*. | We'll talk about it tomorrow. | dar·über=there·over
daneben = next to it | Das Café ist gleich *daneben*. | The café is right next to it. | da·neben=there·beside
davor = before that, in front of it | Kurz *davor* hat er noch gelacht. | Shortly before that he was still laughing. | da·vor=there·before
danach = after that | Erst essen wir, *danach* gehen wir raus. | First we'll eat, after that we'll go out. | da·nach=there·after
bisher = until now, so far | *Bisher* hat alles geklappt. | So far everything has worked out. | bis·her=until·here
seitdem = since then | *Seitdem* haben wir uns nicht mehr gesehen. | We haven't seen each other since then. | seit·dem=since·that
eher = rather, sooner | Ich bin *eher* müde als krank. | I'm tired rather than ill.
wohl = probably, well | Das wird *wohl* stimmen. | That's probably right.
nun = now, well then | Was machen wir *nun*? | What do we do now?
r Kassenbon,Kassenbons = till receipt, shop slip | Ohne *Kassenbon* geht das leider nicht. | Unfortunately that's not possible without a receipt. | Kassen·bon=till·slip
r Glückwunsch,Glückwünsche = congratulations, good wish | Herzlichen *Glückwunsch* zur neuen Wohnung! | Congratulations on the new flat! | Glück·wunsch=luck·wish
r Appetit,- = appetite | Heute habe ich keinen *Appetit*. | I have no appetite today.
sich leisten = to afford | Das kann ich *mir* nicht *leisten*. | I can't afford that.
finanziell = financial | *Finanziell* geht es uns gut. | We're doing well financially.
e Zahlung,Zahlungen = payment | Die *Zahlung* ist noch nicht da. | The payment hasn't arrived yet. | Zahl·ung=pay·-ing
bestimmen = to decide, to determine | Wer *bestimmt* hier eigentlich? | Who's in charge here, actually? | be·stimmen=upon·voice~Stimme is voice: the one whose voice counts.
betreffen = to concern | Das *betrifft* uns alle. | That concerns us all. | be·treffen=upon·hit
betreten = to enter | Man darf den Rasen nicht *betreten*. | You're not allowed to walk on the grass. | be·treten=upon·step
betrachten = to look at, to regard | Sie *betrachtet* das Bild ganz genau. | She's looking at the picture very closely.
brennen = to burn | Das Licht *brennt* noch. | The light is still on.
enthalten = to contain | Der Saft *enthält* keinen Zucker. | The juice contains no sugar. | ent·halten=within·hold
erscheinen = to appear | Er ist nicht zum Termin *erschienen*. | He didn't show up for the appointment. | er·scheinen=forth·shine~Something that starts to shine can be seen.
fassen = to grasp, to hold | Ich kann es kaum *fassen*! | I can hardly believe it!
fließen = to flow | Der Rhein *fließt* durch Köln. | The Rhine flows through Cologne.
gelten = to be valid, to apply | Die Regel *gilt* für alle. | The rule applies to everyone.
klären = to clear up, to sort out | Das müssen wir noch *klären*. | We still have to sort that out.
klingen = to sound | Das *klingt* nach einer guten Idee. | That sounds like a good idea.
lehren = to teach | Das Leben hat mich viel *gelehrt*. | Life has taught me a lot.
loben = to praise | Der Lehrer hat sie *gelobt*. | The teacher praised her.
senden = to send | Bitte *senden* Sie uns Ihre Unterlagen. | Please send us your documents.
unternehmen = to do (an activity) | Wollen wir am Sonntag etwas *unternehmen*? | Shall we do something on Sunday? | unter·nehmen=under·take
vergehen = to pass (time) | Die Zeit *vergeht* so schnell. | Time passes so quickly. | ver·gehen=away·go
sich verhalten = to behave | Er hat *sich* komisch *verhalten*. | He behaved strangely. | ver·halten=(in place)·hold~How you hold yourself.
sich wehren = to defend oneself | *Wehr* dich doch! | Stand up for yourself!
sich wenden an = to turn to, to contact | Bei Fragen *wenden* Sie *sich an* meine Kollegin. | If you have questions, contact my colleague.
sich gewöhnen = to get used to (standalone) | Ich muss *mich* erst daran *gewöhnen*. | I have to get used to it first. | ge·wöhnen=(fully)·accustom
sich kümmern = to take care of | *Kümmerst* du *dich* um die Musik? | Will you take care of the music? | kümmern=worry~Kummer is grief: you make it your worry.
empfangen = to receive, to welcome | Sie hat uns herzlich *empfangen*. | She gave us a warm welcome. | emp·fangen=towards·catch
beraten = to advise | Können Sie mich *beraten*? | Can you advise me? | be·raten=upon·counsel
bezweifeln = to doubt | Das *bezweifle* ich. | I doubt that. | be·zweifeln=upon·doubt
sich beschäftigen = to keep busy, to deal with | Ich *beschäftige* mich viel mit Musik. | I spend a lot of time on music. | be·schäftigen=be-·business~From schaffen, to get done. What you work on follows with mit.
einreichen = to hand in, to submit | Bis wann muss ich den Antrag *einreichen*? | By when do I have to hand in the application? | ein·reichen=in·reach
e Politik,- = politics, policy | Über *Politik* streiten wir uns immer. | We always argue about politics.
e Gemeinde,Gemeinden = municipality, parish | Die *Gemeinde* baut einen neuen Spielplatz. | The council is building a new playground. | Ge·meinde=together·shared~From gemein, shared: the people who share a place.
e Einheit,Einheiten = unit, unity | Im Oktober feiern wir den Tag der Deutschen *Einheit*. | In October we celebrate the Day of German Unity. | Ein·heit=one·-ness
e Pflicht,Pflichten = duty | Es ist unsere *Pflicht* zu helfen. | It's our duty to help.
s Volk,Völker = people, nation | Das *Volk* wählt das Parlament. | The people elect the parliament.
r Präsident,Präsidenten = president | Der *Präsident* hält heute eine Rede. | The president is giving a speech today.
r Bürgermeister,Bürgermeister = mayor | Der *Bürgermeister* eröffnet das Fest. | The mayor is opening the festival. | Bürger·meister=citizens'·master
r Kandidat,Kandidaten = candidate | Es gibt nur einen *Kandidaten*. | There is only one candidate.
e Reparatur,Reparaturen = repair | Die *Reparatur* kostet mehr als ein neues Handy. | The repair costs more than a new phone.
klemmen = to jam, to be stuck | Die Tür *klemmt* schon wieder. | The door is stuck again.
e Disziplin,- = discipline | Dafür fehlt mir die *Disziplin*. | I don't have the discipline for that.
r Fall,Fälle = case | In diesem *Fall* mache ich eine Ausnahme. | In this case I'll make an exception.
e Rede,Reden = speech | Ihr Vater hat eine lange *Rede* gehalten. | Her father gave a long speech.
r Schlag,Schläge = blow, stroke | Das war ein harter *Schlag* für die Familie. | That was a hard blow for the family.
e Schwierigkeit,Schwierigkeiten = difficulty | Wir hatten *Schwierigkeiten*, das Haus zu finden. | We had difficulty finding the house. | Schwierig·keit=difficult·-ness
e Tatsache,Tatsachen = fact | Das ist keine Meinung, das ist eine *Tatsache*. | That's not an opinion, that's a fact. | Tat·sache=deed·thing~A thing that has been done, so nobody can argue it away.
e Weise,Weisen = way, manner | Auf diese *Weise* sparen wir viel Zeit. | This way we save a lot of time.
r Kampf,Kämpfe = fight, struggle | Der *Kampf* gegen die Krankheit war lang. | The fight against the illness was long.
e Veränderung,Veränderungen = change | Ich mag keine *Veränderungen*. | I don't like changes. | Ver·änder·ung=away·other·-ing~Making a thing other than it was.
r Vergleich,Vergleiche = comparison | Dieser *Vergleich* ist unfair. | That comparison is unfair. | Ver·gleich=(put)·equal
e Vorbereitung,Vorbereitungen = preparation | Die *Vorbereitungen* für die Hochzeit laufen. | The preparations for the wedding are under way. | Vor·bereit·ung=before·ready·-ing
e Diskussion,Diskussionen = discussion | Nach dem Film gab es eine lange *Diskussion*. | There was a long discussion after the film.
r Irrtum,Irrtümer = mistake, misunderstanding | Das muss ein *Irrtum* sein. | That must be a mistake. | Irr·tum=err·-dom
e Mühe,Mühen = effort, trouble | Danke für deine *Mühe*. | Thanks for your trouble.
r Respekt,- = respect | Ich habe großen *Respekt* vor ihr. | I have great respect for her.
e Wirklichkeit,- = reality | In *Wirklichkeit* ist er sehr nett. | In reality he's very nice. | Wirk·lich·keit=work·-ly·-ness~Real is what works, what has an effect.
e Katastrophe,Katastrophen = catastrophe, disaster | Das Essen war eine *Katastrophe*. | The meal was a disaster.
unverschämt = outrageous, cheeky | Das ist ja *unverschämt*! | That's outrageous! | un·verschämt=not·ashamed~Without any shame.
gering = low, slight | Das Risiko ist *gering*. | The risk is low.
gesamt = whole, entire | Die *gesamte* Familie war da. | The whole family was there.
heutig = today's, present-day | In der *heutigen* Zeit ist das normal. | It's normal these days. | heut·ig=today·-y
jugendlich = youthful, young | Sie wirkt noch sehr *jugendlich*. | She still seems very youthful. | jugend·lich=youth·-ly
konkret = concrete, specific | Kannst du das *konkreter* sagen? | Can you be more specific?
logisch = logical | Das ist doch *logisch*! | That's only logical!
menschlich = human, humane | Fehler sind *menschlich*. | To err is human. | mensch·lich=human·-ly
mittlere = middle, medium | Sie ist die *mittlere* von drei Schwestern. | She's the middle one of three sisters.
weltweit = worldwide | Die Firma verkauft *weltweit*. | The company sells worldwide. | welt·weit=world·wide
ausgezeichnet = excellent | Das Essen war *ausgezeichnet*. | The food was excellent. | aus·gezeichnet=out·marked~Marked out from the rest.
verantwortlich = responsible | Wer ist dafür *verantwortlich*? | Who is responsible for this? | ver·antwort·lich=(fully)·answer·-ly~You have to give the answers, like "responsible" and "respond".
einverstanden = agreed, in agreement | Bist du mit dem Plan *einverstanden*? | Do you agree with the plan? | ein·verstanden=in·understood~You are in on the same understanding.
sinnlos = pointless | Es ist *sinnlos*, mit ihm zu streiten. | It's pointless to argue with him. | sinn·los=sense·-less
s System,Systeme = system | Das *System* ist abgestürzt. | The system has crashed.
e Funktion,Funktionen = function | Welche *Funktion* hat dieser Knopf? | What does this button do?
e Technik,Techniken = technology, technique | Die *Technik* funktioniert heute nicht. | The technology isn't working today.
e Industrie,Industrien = industry | Die *Industrie* braucht mehr Strom. | Industry needs more electricity.
r Betrieb,Betriebe = business, operation | Der *Betrieb* hat fünfzig Mitarbeiter. | The business has fifty employees. | Be·trieb=(all the)·driving~From treiben, to drive: whatever is being kept going.
r Dienst,Dienste = service, duty | Ich habe heute bis acht *Dienst*. | I'm on duty until eight today.
betreuen = to look after | Sie *betreut* die neuen Kunden. | She looks after the new clients. | be·treuen=be-·true~You stay true to someone: you take care of them.
e Karriere,Karrieren = career | Sie hat schnell *Karriere* gemacht. | She built a career quickly.
e Presse,- = press | Die *Presse* wartet schon vor der Tür. | The press is already waiting outside the door.
schalten = to switch, to change gear | Du musst in den dritten Gang *schalten*. | You have to change into third gear.
mähen = to mow | Er *mäht* jeden Samstag den Rasen. | He mows the lawn every Saturday.
r Vortrag,Vorträge = talk, lecture | Sie hält morgen einen *Vortrag*. | She's giving a talk tomorrow. | Vor·trag=before·carry~You carry your words before the people.
e Vermutung,Vermutungen = guess, assumption | Das ist nur eine *Vermutung*. | That's only a guess. | Ver·mut·ung=for-·mind·-ing
e Anwesenheit,- = presence | Ihre *Anwesenheit* ist nicht nötig. | Your presence is not necessary. | An·wesen·heit=at·being·-hood
infolge = as a result of | *Infolge* des Sturms fallen Züge aus. | As a result of the storm, trains are cancelled. | in·folge=in·following
insofern = in that respect | Du bist da, *insofern* ist alles gut. | You're here, so in that respect all is well. | in·so·fern=in·so·far
sowohl = both (with als auch) | Sie spricht *sowohl* Deutsch als auch Polnisch. | She speaks both German and Polish. | so·wohl=as·well
stets = always (formal) | Er ist *stets* pünktlich. | He is always punctual.
e Stellung,Stellungen = position | Er hat eine hohe *Stellung* in der Firma. | He has a high position in the company. | Stell·ung=place·-ing
befürchten = to fear | Ich *befürchte*, dass es regnet. | I'm afraid it's going to rain. | be·fürchten=be-·fear
stammen = to come from | Das Wort *stammt* aus dem Lateinischen. | The word comes from Latin. | stammen=stem~From Stamm, the trunk of a tree: it grew from there.
lauten = to be, to read (of words) | Wie *lautet* das Passwort? | What is the password? | lauten=sound~From laut, sound: how does it sound when you say it?
herrschen = to rule, to prevail | Im Raum *herrschte* Stille. | Silence reigned in the room. | herrschen=lord it~From Herr, the lord: whatever rules the room.
scheinbar = seemingly | Das ist nur *scheinbar* einfach. | That's only seemingly simple. | schein·bar=shine·-able~Schein is the shine on the surface, the look of a thing.
r Umfang,Umfänge = extent, size | Der *Umfang* der Arbeit ist enorm. | The extent of the work is enormous. | Um·fang=around·catch~What your arms can catch around.
s Bedenken,- = doubt, concern | Ich habe *Bedenken* bei diesem Plan. | I have concerns about this plan. | Be·denken=be-·thinking
r Redner,- = speaker | Der *Redner* kam zu spät. | The speaker was late.
e Bemühung,Bemühungen = effort | Trotz aller *Bemühungen* blieb die Tür zu. | Despite all efforts the door stayed shut. | Be·müh·ung=be-·trouble·-ing
misstrauen = to distrust | Er *misstraut* jedem Fremden. | He distrusts every stranger. | miss·trauen=mis-·trust
beklagen = to lament, to complain about | Viele *beklagen* die hohen Preise. | Many complain about the high prices. | be·klagen=be-·lament
sich äußern = to comment, to express oneself | Sie wollte sich nicht dazu *äußern*. | She didn't want to comment on it. | äußern=to outer~From außen, outside: you bring it out.
unterwerfen = to subject, to subdue | Rom hat viele Völker *unterworfen*. | Rome subdued many peoples. | unter·werfen=under·throw
eingehend = thorough, in depth | Wir haben den Plan *eingehend* geprüft. | We examined the plan thoroughly. | ein·gehend=in·going~You go into it.
`);

// === CITY VOCAB PACKS ===
addWordPack(`
// === Batch B01 ===
// PLACE: meet
# Going beyond small talk | B1
sich erkundigen = to inquire ~ polite way to ask how someone is doing | Sie möchte sich nach seiner neuen Arbeit *erkundigen*. | She would like to inquire about his new job.
r Gesprächseinstieg,Gesprächseinstiege = conversation starter | Das Wetter ist oft ein leichter *Gesprächseinstieg*. | The weather is often an easy conversation starter. | Gesprächs·einstieg=conversation·entry
r Themenwechsel,Themenwechsel = change of subject | Nach der Pause kam ein schneller *Themenwechsel*. | After the pause came a quick change of subject. | Themen·wechsel=topic·change
e Rückfrage,Rückfragen = follow-up question | Danke für deine aufmerksame *Rückfrage* zu meinem Plan. | Thanks for your attentive follow-up question about my plan. | Rück·frage=back·question
r Gesprächspartner,Gesprächspartner = conversation partner | Mein *Gesprächspartner* hörte mir wirklich aufmerksam zu. | My conversation partner really listened closely to me. | Gesprächs·partner=conversation·partner
r Gesprächsstoff,- = topic of conversation | Zum Glück hatten wir sofort genug *Gesprächsstoff*. | Luckily we immediately had plenty to talk about. | Gesprächs·stoff=conversation·material
e Gemeinsamkeit,Gemeinsamkeiten = thing in common | Wir haben beim Kaffee viele *Gemeinsamkeiten* entdeckt. | We discovered many things in common over coffee.
e Wellenlänge,Wellenlängen = wavelength ~ figurative for clicking with someone | Wir waren von Anfang an auf einer *Wellenlänge*. | We were on the same wavelength from the start. | Wellen·länge=wave·length
e Überleitung,Überleitungen = transition ~ linking one topic to the next | Das war eine elegante *Überleitung* zum nächsten Punkt. | That was a smooth transition to the next point.
e Verabschiedung,Verabschiedungen = goodbye ~ polite ending of a meeting | Die *Verabschiedung* am Marktplatz dauerte fast fünf Minuten. | Saying goodbye at the market square took almost five minutes.
aufschnappen = to pick up ~ hear something in passing | Ich habe deinen Tipp im Café nur kurz *aufgeschnappt*. | I only briefly overheard your tip at the café.
abschweifen = to digress | Entschuldige, ich will nicht vom Thema *abschweifen*. | Sorry, I do not want to wander off topic.
einflechten = to weave in ~ casually add a remark | Kann ich kurz eine eigene Erfahrung *einflechten*? | Can I briefly weave in an experience of my own?
anmerken = to remark | Ich möchte dazu nur kurz etwas *anmerken*. | I would just like to add a quick remark on that.
überleiten = to transition | Lass uns zu einem schöneren Thema *überleiten*. | Let us move on to a nicer topic.
einhaken = to chime in ~ jump in politely on a point | Darf ich bei diesem Punkt kurz *einhaken*? | May I briefly jump in on this point?
sich einbringen = to contribute | Jeder sollte sich im Gespräch offen *einbringen*. | Everyone should contribute openly to the conversation.
darauf eingehen = to respond to that | Er wollte leider nicht weiter *darauf eingehen*. | Unfortunately he did not want to go into that further. | @on-that go-into~Follow up directly on what was just said.
aufgeschlossen = open-minded | Anna wirkt neuen Leuten gegenüber sehr *aufgeschlossen*. | Anna comes across as very open-minded toward new people.
gesprächig = talkative | Nach dem zweiten Espresso war unser Nachbar sehr *gesprächig*. | After the second espresso our neighbor was very talkative.
wortkarg = taciturn ~ speaking very little | Heute Morgen war der Bäcker ungewöhnlich *wortkarg*. | This morning the baker was unusually quiet.
zugewandt = warm and attentive | Sie spricht immer freundlich und *zugewandt* mit Gästen. | She always speaks warmly and attentively with guests.
apropos = speaking of ~ handy transition word | *Apropos* Urlaub, wohin fahrt ihr im Sommer? | Speaking of vacation, where are you going in summer?
wie dem auch sei = be that as it may | *Wie dem auch sei*, wir sollten bald starten. | Be that as it may, we should get going soon. | @as that-dat also be~Polite way to wrap up a digression and move on.
wo wir gerade dabei sind = while we are on the topic | *Wo wir gerade dabei sind*, kennst du Lena? | While we are on the topic, do you know Lena? | @where we right-now at-it are~Casual bridge to a related question.
um aufs Thema zurückzukommen = to get back to the topic | *Um aufs Thema zurückzukommen*, wie war die Reise? | To get back to the topic, how was the trip? | @in-order onto-the topic to-come-back~Polite reset after a tangent.
das erinnert mich an = that reminds me of | *Das erinnert mich an* meinen ersten Tag hier. | That reminds me of my first day here. | @that reminds me of~Natural hook to share a related memory.
da sagst du was = you can say that again | *Da sagst du was*, die Mieten steigen ständig. | You said it, rents keep going up. | @there say you something~Warm agreement showing you relate to the point.
das klingt spannend = that sounds interesting | *Das klingt spannend*, wie ging es weiter? | That sounds interesting, what happened next? | @that sounds exciting~Easy way to invite a longer answer.
erzähl mal mehr = tell me more | *Erzähl mal mehr* über deinen neuen Job! | Tell me more about your new job! | @tell once more~Friendly prompt with casual softening particle mal.
ich will dich nicht aufhalten = I do not want to keep you | *Ich will dich nicht aufhalten*, bis bald! | I do not want to keep you, see you soon! | @I want you not to-delay~Polite signal that you are ready to leave.
bleiben wir in Kontakt = let us stay in touch | Es war schön, *bleiben wir in Kontakt*! | It was lovely, let us stay in touch! | @stay we in contact~Warm closing phrase after a good conversation.
// PLACE: cafe
# Dishes, diets, and recommendations | B1
versalzen = oversalted | Die Suppe war leider deutlich *versalzen*. | The soup was unfortunately clearly oversalted.
angebrannt = burnt | Der Boden vom Kuchen schmeckt leicht *angebrannt*. | The bottom of the cake tastes slightly burnt.
fad = bland ~ also fade | Ohne Kräuter finde ich die Soße etwas *fad*. | Without herbs I find the sauce a bit bland.
unreif = unripe | Die Tomaten auf dem Brot sind noch *unreif*. | The tomatoes on the bread are still unripe.
matschig = mushy | Die Nudeln wurden viel zu lange gekocht und sind *matschig*. | The pasta was cooked way too long and is mushy.
ölig = oily | Die Bratkartoffeln waren mir heute viel zu *ölig*. | The fried potatoes were far too oily for me today.
durchgebraten = well done | Möchten Sie das Steak rosa oder *durchgebraten*? | Would you like the steak medium or well done?
halb roh = rare ~ literally half raw | In der Mitte war das Fleisch noch *halb roh*. | In the middle the meat was still rare. | @half raw~Used for undercooked food or deliberately rare steak.
reklamieren = to complain about ~ return a faulty dish politely | Wir mussten das kalte Gericht leider *reklamieren*. | Unfortunately we had to complain about the cold dish.
zurückgehen lassen = to send back ~ a dish to the kitchen | Wenn es kalt ist, können wir es *zurückgehen lassen*. | If it is cold, we can send it back. | @go-back let~Standard polite phrase for returning a dish in a restaurant.
nachwürzen = to season further | Darf ich die Suppe mit Pfeffer *nachwürzen*? | May I season the soup a bit more with pepper?
umbestellen = to change an order | Kann ich bitte noch auf Hafermilch *umbestellen*? | Could I please still switch my order to oat milk?
e Tageskarte,Tageskarten = daily specials menu | Die besten Suppen stehen auf der *Tageskarte*. | The best soups are listed on the daily specials menu. | Tages·karte=day·menu
e Wochenkarte,Wochenkarten = weekly menu | Auf der *Wochenkarte* gibt es zwei vegane Gerichte. | On the weekly menu there are two vegan dishes. | Wochen·karte=week·menu
r Mittagstisch,Mittagstische = lunch special | Viele Büros kommen hierher für den *Mittagstisch*. | Many offices come here for the lunch special. | Mittags·tisch=lunch·table
r Stammtisch,Stammtische = regulars table ~ traditional reserved table | Jeden Freitag trifft sich die Gruppe am *Stammtisch*. | Every Friday the group meets at the regulars table. | Stamm·tisch=regulars·table
e Hausmannskost,- = home-style cooking | In diesem Gasthaus gibt es ehrliche *Hausmannskost*. | This tavern serves honest home-style cooking. | Hausmanns·kost=home-style·fare
s Stammcafé,Stammcafés = regular café | Das kleine Ecklokal ist längst mein *Stammcafé*. | The little corner spot has long been my regular café. | Stamm·café=regular·café
e Empfehlung,Empfehlungen = recommendation | Auf deine *Empfehlung* hin habe ich den Kuchen bestellt. | On your recommendation I ordered the cake.
e Spezialität,Spezialitäten = specialty | Zwiebelkuchen ist im Herbst eine regionale *Spezialität*. | Onion cake is a regional specialty in autumn.
e Maultasche,Maultaschen = Swabian filled pasta | In Stuttgart probieren alle gern eine *Maultasche*. | In Stuttgart everyone likes to try a Maultasche.
r Flammkuchen,Flammkuchen = thin crispy flatbread ~ regional classic from Alsace and southwest Germany | Zum Wein teilen wir uns einen *Flammkuchen*. | With the wine we are sharing a Flammkuchen. | Flamm·kuchen=flame·cake~Thin dough baked right beside the wood-fire flames.
p Spätzle,- = Swabian egg noodles | Zu den Linsen gibt es hausgemachte *Spätzle*. | The lentils come with homemade Spätzle noodles.
r Apfelstrudel,Apfelstrudel = apple strudel | Der warme *Apfelstrudel* kommt direkt aus dem Ofen. | The warm apple strudel comes straight from the oven. | Apfel·strudel=apple·swirl
r Milchschaum,- = milk foam | Auf dem Cappuccino ist ganz feiner *Milchschaum*. | There is very fine milk foam on the cappuccino. | Milch·schaum=milk·foam
e Hafermilch,- = oat milk | Trinkst du deinen Latte lieber mit *Hafermilch*? | Do you prefer your latte with oat milk? | Hafer·milch=oat·milk
laktosefrei = lactose-free | Ist dieser Kuchen auch *laktosefrei*? | Is this cake also lactose-free?
glutenfrei = gluten-free | Alle Brötchen auf diesem Tablett sind *glutenfrei*. | All the rolls on this tray are gluten-free.
pflanzlich = plant-based | Immer mehr Gäste essen im Café rein *pflanzlich*. | More and more guests eat purely plant-based at the café.
fleischlos = meat-free | Zweimal die Woche esse ich komplett *fleischlos*. | Twice a week I eat completely meat-free.
e Unverträglichkeit,Unverträglichkeiten = intolerance ~ milder than an allergy | Wegen einer *Unverträglichkeit* meide ich Kuhmilch. | Because of an intolerance I avoid cow milk.
e Essgewohnheit,Essgewohnheiten = eating habit | Unsere *Essgewohnheit* hat sich seit letztem Jahr geändert. | Our eating habit has changed since last year. | Ess·gewohnheit=eating·habit
// PLACE: cafe
# Café reviews, flavours, and service | B2
s Blech,Bleche = sheet metal, tin, baking tray | Der Kuchen kommt vom *Blech*. | The cake comes from a baking tray.
samtig = velvety | Die Crema auf dem Espresso ist wunderbar *samtig*. | The crema on the espresso is wonderfully velvety.
säuerlich = tangy ~ pleasantly sourish | Die Beeren schmecken angenehm frisch und *säuerlich*. | The berries taste pleasantly fresh and tangy.
herb = tart ~ dry and slightly bitter rather than sweet | Ich trinke Apfelschorle lieber trocken und *herb*. | I prefer apple spritzer dry and tart.
aromatisch = aromatic | Die frisch gemahlenen Bohnen riechen intensiv *aromatisch*. | The freshly ground beans smell intensely aromatic.
nussig = nutty | Der helle Filterkaffee schmeckt leicht schokoladig und *nussig*. | The light filter coffee tastes slightly chocolatey and nutty.
rauchig = smoky | Die Soße schmeckt angenehm kräftig und *rauchig*. | The sauce tastes pleasantly rich and smoky.
kross = crisp ~ crackling crust | Das Sauerteigbrot kam wunderbar *kross* aus dem Ofen. | The sourdough bread came wonderfully crisp from the oven.
luftig = airy ~ light and fluffy | Der Hefeteig ist heute besonders *luftig* geworden. | The yeast dough turned out especially airy today.
sämig = thick and creamy ~ used for soups and sauces | Nach dem Pürieren ist die Kürbissuppe richtig *sämig*. | After blending, the pumpkin soup is really thick and creamy.
e Textur,Texturen = texture | Die *Textur* der Creme ist leicht und trotzdem dicht. | The texture of the cream is light yet still dense.
r Nachgeschmack,- = aftertaste | Leider bleibt ein leicht bitterer *Nachgeschmack* zurück. | Unfortunately a slightly bitter aftertaste remains. | Nach·geschmack=after·taste
r Abgang,Abgänge = finish ~ lingering taste of wine or coffee | Der Espresso zeigt einen langen, schokoladigen *Abgang*. | The espresso shows a long, chocolatey finish.
r Beigeschmack,- = undertone ~ often unwelcome hint | Ein seltsamer *Beigeschmack* hat uns das Dessert verdorben. | A strange undertone spoiled the dessert for us. | Bei·geschmack=side·taste
r Kritiker,Kritiker = critic | Der *Kritiker* lobte vor allem die ruhige Küche. | The critic praised above all the calm kitchen.
e Rezension,Rezensionen = review | Vor dem Besuch habe ich eine *Rezension* gelesen. | Before visiting I read a review.
e Bewertung,Bewertungen = rating ~ e.g. online stars | Die neue *Bewertung* hebt den schnellen Service hervor. | The new rating highlights the fast service.
s Preis-Leistungs-Verhältnis,Preis-Leistungs-Verhältnisse = value for money | Bei diesem Bistro stimmt das *Preis-Leistungs-Verhältnis* einfach. | At this bistro the value for money is simply right.
e Einrichtung,Einrichtungen = interior decor | Die schlichte *Einrichtung* macht den Raum sehr ruhig. | The simple decor makes the room very calm.
r Oberkellner,Oberkellner = head waiter | Der *Oberkellner* brachte uns persönlich die Weinkarte. | The head waiter personally brought us the wine list. | Ober·kellner=head·waiter
r Küchenchef,Küchenchefs = head chef | Unser *Küchenchef* kauft das Gemüse morgens direkt ein. | Our head chef buys the vegetables directly in the morning. | Küchen·chef=kitchen·chief
r Patissier,Patissiers = pastry chef | Der *Patissier* bereitet die Törtchen erst kurz vorher zu. | The pastry chef prepares the tartlets only shortly beforehand.
r Barista,Baristas = barista | Der *Barista* stellt die Mühle jeden Morgen neu ein. | The barista recalibrates the grinder every morning.
r Spüler,Spüler = dishwasher ~ kitchen staff role | Ohne einen zuverlässigen *Spüler* steht die ganze Küche. | Without a reliable dishwasher the whole kitchen stalls.
e Esskultur,Esskulturen = food culture | Lange Sonntagsfrühstücke gehören hier zur *Esskultur*. | Long Sunday breakfasts are part of the food culture here. | Ess·kultur=eating·culture
e Gastfreundschaft,- = hospitality | Die herzliche *Gastfreundschaft* macht den Abend unvergesslich. | The warm hospitality makes the evening unforgettable. | Gast·freundschaft=guest·friendship
e Stammkundschaft,- = regular clientele | Morgens trifft sich hier die treue *Stammkundschaft*. | In the morning the loyal regular clientele gathers here. | Stamm·kundschaft=regular·clientele
e Röstung,Röstungen = roast | Eine helle *Röstung* betont eher fruchtige Noten. | A light roast brings out fruitier notes.
e Rösterei,Röstereien = roastery | Die Bohnen stammen aus einer kleinen *Rösterei*. | The beans come from a small roastery.
überteuert = overpriced | Für eine kleine Suppe wirkt das deutlich *überteuert*. | For a small soup that seems clearly overpriced.
lieblos = uninspired ~ lacking care | Der Salat war leider völlig *lieblos* angerichtet. | The salad was unfortunately plated completely carelessly.
stimmig = cohesive ~ well-balanced as a whole | Karte, Musik und Licht sind hier absolut *stimmig*. | Menu, music, and lighting are completely cohesive here.
// PLACE: cafe
# Fine dining, wine, and coffee houses | C1
e Spitzengastronomie,- = fine dining | Die deutsche *Spitzengastronomie* setzt heute stärker auf Regionalität. | German fine dining focuses more on local produce today. | Spitzen·gastronomie=top·gastronomy
e Sterneküche,- = Michelin-starred cuisine | In der *Sterneküche* zählt jedes noch so kleine Detail. | In starred cuisine even the tiniest detail counts. | Sterne·küche=star·kitchen
s Degustationsmenü,Degustationsmenüs = tasting menu | Das *Degustationsmenü* umfasst sieben fein abgestimmte Gänge. | The tasting menu comprises seven finely tuned courses.
r Sommelier,Sommeliers = sommelier | Der *Sommelier* empfahl dazu einen kühlen Riesling. | The sommelier recommended a chilled Riesling with it.
e Weinbegleitung,Weinbegleitungen = wine pairing | Zu jedem Gang servierte man eine passende *Weinbegleitung*. | Each course was served with a matching wine pairing. | Wein·begleitung=wine·accompaniment
r Jahrgang,Jahrgänge = vintage | Dieser kühle *Jahrgang* brachte eine besonders feine Säure. | This cool vintage brought an especially crisp acidity.
e Rebsorte,Rebsorten = grape variety | Welche *Rebsorte* steckt in diesem kräftigen Rotwein? | Which grape variety is in this bold red wine?
halbtrocken = off-dry | Ein Wein gilt als *halbtrocken*, wenn leichte Restsüße bleibt. | A wine counts as off-dry when slight sweetness remains.
lieblich = medium-sweet | Im Sommer trinkt sie keinen Wein, der zu *lieblich* schmeckt. | In summer she does not drink wine that tastes too sweet.
vollmundig = full-bodied | Der gereifte Spätburgunder wirkt rund und *vollmundig*. | The aged Pinot Noir comes across round and full-bodied.
mineralisch = minerally | Auf Schiefer gewachsene Weine schmecken oft kühl und *mineralisch*. | Wines grown on slate often taste cool and minerally.
s Tannin,Tannine = tannin | Das straffe *Tannin* gibt dem Wein lange Lagerfähigkeit. | The firm tannin gives the wine long aging potential.
s Bouquet,Bouquets = bouquet ~ aroma of wine | Das *Bouquet* erinnert an Birne, Heu und Zitrone. | The bouquet recalls pear, hay, and lemon.
r Korkgeschmack,- = cork taint | Wegen deutlichem *Korkgeschmack* ließ er die Flasche ersetzen. | Because of clear cork taint he had the bottle replaced. | Kork·geschmack=cork·taste
dekantieren = to decant | Ältere Rotweine sollte man vor dem Servieren *dekantieren*. | Older red wines should be decanted before serving.
verkosten = to taste professionally | Im Keller durften wir vier seltene Fässer *verkosten*. | In the cellar we got to taste four rare barrels.
e Kulinarik,- = culinary arts | Die neue *Kulinarik* verbindet Handwerk mit Leichtigkeit. | Modern culinary art combines craft with lightness.
anrichten = to plate up | Der Koch lässt die Teller direkt unter der Lampe *anrichten*. | The chef has the plates arranged right under the heat lamp.
e Reduktion,Reduktionen = reduction ~ simmered-down sauce | Eine dunkle *Reduktion* rundet das gebratene Gemüse ab. | A dark reduction rounds off the roasted vegetables.
erlesen = exquisite ~ carefully chosen | Die Bar führt eine kleine, aber *erlesen* kuratierte Auswahl. | The bar carries a small yet exquisitely curated selection.
raffiniert = refined ~ clever and subtle | Eine *raffiniert* eingesetzte Zitronenschale hebt den Geschmack. | Cleverly used lemon zest lifts the whole flavour.
prätentiös = pretentious | Die Speisekarte klang leider etwas zu *prätentiös*. | The menu unfortunately sounded a bit too pretentious.
süffisant = smug ~ slyly ironic tone in reviews | Mit einem *süffisant* klingenden Satz entlarvte er das Konzept. | With a slyly smug sentence he exposed the concept.
vernichtend = scathing | Seine Kritik fiel nach dem zweiten Gang *vernichtend* aus. | His review turned out scathing after the second course.
r Verriss,Verrisse = scathing review | Ein einziger *Verriss* kann ein neues Lokal hart treffen. | A single scathing review can hit a new restaurant hard.
e Lobeshymne,Lobeshymnen = glowing tribute ~ often used ironically | Nach all den *Lobeshymnen* war die Enttäuschung groß. | After all the glowing praise the disappointment was huge. | Lobes·hymne=praise·hymn
r Sarkasmus,- = sarcasm | Der *Sarkasmus* in dem Artikel war kaum zu überlesen. | The sarcasm in the article was hard to miss.
s Kaffeehaus,Kaffeehäuser = coffee house ~ traditional cultural institution | Im alten *Kaffeehaus* darf man stundenlang Zeitung lesen. | In the old coffee house you may read newspapers for hours. | Kaffee·haus=coffee·house
e Kaffeehauskultur,- = coffee house culture | Die Wiener *Kaffeehauskultur* gilt als immaterielles Kulturerbe. | Viennese coffee house culture counts as intangible heritage. | Kaffeehaus·kultur=coffeehouse·culture
r Stammgast,Stammgäste = regular patron | Jeder *Stammgast* hatte früher seinen festen Tisch. | Every regular patron used to have their set table. | Stamm·gast=regular·guest
verweilen = to linger | Viele kommen nicht nur zum Trinken, sondern um zu *verweilen*. | Many come not just to drink, but to linger.
e Muße,- = unhurried leisure | Für ein echtes Kaffeehaus braucht man Zeit und *Muße*. | For a real coffee house you need time and unhurried leisure.
// PLACE: market
# Recipes, freshness, and food waste | B1
e Ernährung,- = diet, nutrition | Eine gesunde *Ernährung* ist wichtig. | A healthy diet is important. | Er·nähr·ung=er-·nourish·-ing
anbraten = to sear ~ fry briefly on high heat | Die Zwiebeln in etwas Öl kurz glasig *anbraten*. | Briefly sear the onions in a little oil until translucent.
umrühren = to stir | Die Soße immer wieder langsam *umrühren*. | Stir the sauce slowly again and again.
unterheben = to fold in ~ gently combine | Den Eischnee vorsichtig unter den Teig *unterheben*. | Gently fold the beaten egg whites into the batter.
abschmecken = to season to taste | Zum Schluss die Suppe mit Zitrone *abschmecken*. | At the end season the soup to taste with lemon.
aufkochen = to bring to a boil | Die Milch einmal kurz *aufkochen* lassen. | Let the milk briefly come to a boil once.
köcheln = to simmer | Lass den Eintopf dreißig Minuten sanft *köcheln*. | Let the stew simmer gently for thirty minutes.
ablöschen = to deglaze | Das Gemüse mit etwas Brühe *ablöschen*. | Deglaze the vegetables with a little broth.
hacken = to chop | Den Knoblauch erst fein *hacken*, dann dazugeben. | First chop the garlic finely, then add it.
ausrollen = to roll out | Den Teig dünn auf Mehl *ausrollen*. | Roll the dough out thinly on flour.
bestreichen = to brush, to coat ~ a baking tin or pastry | Vor dem Backen die Form mit Butter *bestreichen*. | Before baking coat the tin with butter. | be·streichen=over·stroke
vorheizen = to preheat | Zuerst den Backofen auf zweihundert Grad *vorheizen*. | First preheat the oven to two hundred degrees.
abgießen = to drain ~ pasta or boiled vegetables | Die Nudeln nach acht Minuten sofort *abgießen*. | Drain the pasta immediately after eight minutes.
einweichen = to soak | Die Linsen über Nacht in kaltem Wasser *einweichen*. | Soak the lentils overnight in cold water.
e Prise,Prisen = pinch | Gib noch eine kleine *Prise* Salz hinein. | Add another small pinch of salt.
r Esslöffel,Esslöffel = tablespoon | Du brauchst zwei *Esslöffel* gutes Olivenöl. | You need two tablespoons of good olive oil. | Ess·löffel=eating·spoon
r Teelöffel,Teelöffel = teaspoon | Rühr einen *Teelöffel* Honig in den Tee. | Stir a teaspoon of honey into the tea. | Tee·löffel=tea·spoon
e Zubereitung,Zubereitungen = preparation | Die gesamte *Zubereitung* dauert höchstens zwanzig Minuten. | The entire preparation takes at most twenty minutes.
e Garzeit,Garzeiten = cooking time | Je nach Größe variiert die *Garzeit* der Kartoffeln. | Depending on size the cooking time of the potatoes varies. | Gar·zeit=cooking·time
s Mindesthaltbarkeitsdatum,Mindesthaltbarkeitsdaten = best-before date ~ food is often still fine after it | Das *Mindesthaltbarkeitsdatum* bedeutet nicht automatisch verdorben. | The best-before date does not automatically mean spoiled. | Mindest·haltbarkeits·datum=minimum·shelf-life·date
verdorben = spoiled | Wenn der Joghurt sauer riecht, ist er *verdorben*. | If the yogurt smells sour, it is spoiled.
welk = wilted | Die äußeren Blätter vom Salat sind schon *welk*. | The outer leaves of the lettuce are already wilted.
knackig = crisp and fresh | Der frische Fenchel ist heute wunderbar *knackig*. | The fresh fennel is wonderfully crisp today.
saisonal = seasonal | Auf dem Markt kaufe ich am liebsten *saisonal* ein. | At the market I prefer to shop seasonally.
e Lebensmittelverschwendung,- = food waste | Besser zu planen reduziert die *Lebensmittelverschwendung* spürbar. | Planning better noticeably reduces food waste. | Lebensmittel·verschwendung=food·wasting
e Resteverwertung,- = using up leftovers | Eine gute Pfanne ist perfekte *Resteverwertung*. | A good skillet dish is the perfect way to use leftovers. | Reste·verwertung=leftover·reusing
r Wochenmarkt,Wochenmärkte = weekly market | Samstags holen wir frisches Brot vom *Wochenmarkt*. | On Saturdays we get fresh bread from the weekly market. | Wochen·markt=week·market
e Vorratshaltung,- = pantry keeping | Einfache *Vorratshaltung* spart Zeit an langen Arbeitstagen. | Simple pantry keeping saves time on long workdays. | Vorrats·haltung=stock·keeping
ausgewogen = balanced | Wir achten beim Kochen darauf, möglichst *ausgewogen* zu essen. | When cooking we try to eat as balanced as possible.
ballaststoffreich = high-fibre | Vollkornbrot und Hafer sind besonders *ballaststoffreich*. | Wholegrain bread and oats are especially high in fibre.
man nimmt = one takes ~ classic German recipe phrasing | Für den Teig: *man nimmt* Mehl, Wasser und Salz. | For the dough: you take flour, water, and salt. | @one takes~Classic impersonal voice in German recipes.
je nach Geschmack = to taste ~ according to preference | *Je nach Geschmack* gibst du etwas Chili dazu. | Depending on taste you add a little chili. | @each after taste~Common phrase for optional seasoning in recipes.
// PLACE: market
# Provenance, labels, and cooking techniques | B2
e Herkunftsangabe,Herkunftsangaben = origin label | Auf Obstkisten muss eine klare *Herkunftsangabe* stehen. | Fruit crates must show a clear origin label. | Herkunfts·angabe=origin·indication
e Rückverfolgbarkeit,- = traceability | Verbraucher fordern heute lückenlose *Rückverfolgbarkeit* beim Fleisch. | Consumers today demand seamless traceability for meat.
e Lieferkette,Lieferketten = supply chain | Kurze Wege machen die *Lieferkette* leichter prüfbar. | Short distances make the supply chain easier to check. | Liefer·kette=delivery·chain
r Direktvermarkter,Direktvermarkter = direct farm seller | Beim *Direktvermarkter* kaufst du ohne Zwischenhandel ein. | At a direct farm seller you buy without middlemen.
r Biolandbau,- = organic farming | Der *Biolandbau* verzichtet weitgehend auf synthetische Spritzmittel. | Organic farming largely avoids synthetic pesticides. | Bio·landbau=organic·farming
e Freilandhaltung,- = free-range farming | Bei Eiern achte ich immer auf *Freilandhaltung*. | For eggs I always look for free-range farming. | Freiland·haltung=open-land·keeping
e Bodenhaltung,- = barn farming ~ indoor without outdoor access | Eier aus *Bodenhaltung* stammen aus geschlossenen Ställen. | Barn-laid eggs come from enclosed sheds. | Boden·haltung=floor·keeping
e Massentierhaltung,- = factory farming | Viele Kunden lehnen billige *Massentierhaltung* heute ab. | Many customers reject cheap factory farming today. | Massen·tier·haltung=mass·animal·keeping
unbehandelt = untreated ~ e.g. unwaxed citrus peel | Die Zitronenschale sollte für den Kuchen *unbehandelt* sein. | The lemon peel should be untreated for the cake.
s Gütesiegel,Gütesiegel = quality seal | Nicht jedes bunte *Gütesiegel* ist staatlich geprüft. | Not every colorful quality seal is state-verified. | Güte·siegel=quality·seal
s Biosiegel,Biosiegel = organic seal | Das europäische *Biosiegel* zeigt ein Blatt aus Sternen. | The European organic seal shows a leaf made of stars. | Bio·siegel=organic·seal
e Zutatenliste,Zutatenlisten = ingredients list | Ein kurzer Blick auf die *Zutatenliste* reicht oft. | A quick glance at the ingredients list is often enough. | Zutaten·liste=ingredient·list
r Zusatzstoff,Zusatzstoffe = additive | Gutes Brot braucht weder Zucker noch unnötige *Zusatzstoffe*. | Good bread needs neither sugar nor unnecessary additives. | Zusatz·stoff=addition·substance
r Konservierungsstoff,Konservierungsstoffe = preservative | Diese Marmelade kommt komplett ohne *Konservierungsstoff* aus. | This jam gets by completely without preservative. | Konservierungs·stoff=preservation·substance
r Geschmacksverstärker,Geschmacksverstärker = flavour enhancer | Viele Fertigbrühen enthalten künstliche *Geschmacksverstärker*. | Many instant broths contain artificial flavour enhancers. | Geschmacks·verstärker=flavour·amplifier
e Nährwerttabelle,Nährwerttabellen = nutrition table | In der *Nährwerttabelle* steht der Zucker pro hundert Gramm. | The nutrition table lists sugar per hundred grams. | Nährwert·tabelle=nutrition·table
r Emulgator,Emulgatoren = emulsifier | Ein *Emulgator* verbindet Öl und Wasser stabil miteinander. | An emulsifier binds oil and water stably together.
gentechnikfrei = GMO-free | Diese Sojabohnen sind garantiert *gentechnikfrei* angebaut worden. | These soybeans are guaranteed to have been grown GMO-free.
naturbelassen = unprocessed | Ich kaufe die Nüsse am liebsten ganz *naturbelassen*. | I prefer buying the nuts completely unprocessed.
blanchieren = to blanch | Den Spinat eine Minute in Salzwasser *blanchieren*. | Blanch the spinach in salted water for one minute.
dünsten = to sweat ~ cook gently in little liquid | Die Schalotten ohne Farbe sanft *dünsten*. | Gently sweat the shallots without browning them.
schmoren = to braise | Das Gemüse bei schwacher Hitze eine Stunde *schmoren*. | Braise the vegetables on low heat for one hour.
pochieren = to poach | Man kann Eier auch vorsichtig in Essigwasser *pochieren*. | You can also poach eggs gently in vinegar water.
marinieren = to marinate | Den Tofu vor dem Braten zwei Stunden *marinieren*. | Marinate the tofu for two hours before frying.
fermentieren = to ferment | Weißkohl lässt sich zu Hause einfach *fermentieren*. | White cabbage is easy to ferment at home.
einkochen = to preserve ~ boil down jars or sauces | Im Sommer kann man reife Tomaten perfekt *einkochen*. | In summer you can preserve ripe tomatoes perfectly.
karamellisieren = to caramelize | Die Zwiebeln langsam *karamellisieren*, bis sie goldbraun sind. | Caramelize the onions slowly until they are golden brown.
ersatzweise = as a substitute | Du kannst *ersatzweise* auch gemahlene Mandeln verwenden. | You can also use ground almonds as a substitute.
s Ersatzprodukt,Ersatzprodukte = substitute product | Manches pflanzliche *Ersatzprodukt* enthält überraschend viel Salz. | Many a plant-based substitute contains surprisingly much salt. | Ersatz·produkt=replacement·product
e Speisestärke,- = cornstarch | Die Soße mit einem Löffel *Speisestärke* binden. | Thicken the sauce with a spoonful of cornstarch. | Speise·stärke=food·starch
s Bindemittel,Bindemittel = binding agent | Leinmehl dient beim Backen oft als *Bindemittel*. | Flaxseed meal often serves as a binding agent in baking. | Binde·mittel=binding·agent
r Sauerteig,Sauerteige = sourdough | Unser Bäcker führt denselben *Sauerteig* seit zwanzig Jahren. | Our baker has kept the same sourdough for twenty years. | Sauer·teig=sour·dough
// PLACE: kiosk
# Register, regional, and generational talk | B2 | casual
abchecken = to check out ~ friends and peers, std überprüfen | Kannst du kurz *abchecken*, ob der Späti aufhat? | Can you quickly check out if the late-night shop is open?
rüberkommen = to come over ~ friends and family, std vorbeikommen | Willst du heute Abend noch kurz *rüberkommen*? | Do you want to swing by briefly tonight?
rauskriegen = to find out ~ friends and casual colleagues, std herausfinden | Wir müssen bis morgen *rauskriegen*, wer kommt. | We have to find out by tomorrow who is coming.
verbocken = to mess up ~ friends and peers, std einen Fehler machen | Mist, ich habe die Bestellung gestern *verbockt*. | Darn, I messed up the order yesterday.
rummosern = to grumble ~ informal peers and family, std sich beschweren | Hör auf zu *rummosern* und trink deinen Tee! | Stop grumbling and drink your tea!
r Zaster,- = cash ~ older casual slang among friends, std das Geld | Am Monatsende fehlt leider oft der *Zaster*. | At the end of the month the cash is often missing.
s Weckerl,Weckerl = bread roll ~ Austria everyday speech, std das Brötchen | Ich hol mir beim Bäcker noch ein *Weckerl*. | I am grabbing a bread roll at the bakery.
r Krapfen,Krapfen = jam doughnut ~ South Germany and Austria, std der Berliner | Zu Fasching gibt es überall frische *Krapfen*. | At carnival there are fresh jam doughnuts everywhere.
r Spezl,Spezl = close buddy ~ Bavaria among friends, std ein guter Freund | Das ist mein *Spezl* aus der Schulzeit. | That is my close buddy from school days.
r Schmarren,- = nonsense ~ Bavaria and Austria informally, std der Unsinn | Erzähl doch keinen solchen *Schmarren*, bitte! | Do not talk such nonsense, please!
e Schnapsidee,Schnapsideen = daft idea ~ friends and family, std eine unüberlegte Idee | Nachts noch umzuziehen war eine echte *Schnapsidee*. | Moving house at night was a really daft idea. | Schnaps·idee=schnapps·idea~A wild idea you would only have after drinking schnapps.
gell = right? ~ South Germany, Austria, Switzerland with peers, std nicht wahr | Das Wetter ist heute wirklich schön, *gell*? | The weather is really nice today, right?
bissl = a bit ~ South Germany and Austria casually, std ein bisschen | Hast du noch ein *bissl* Zeit für Kaffee? | Do you still have a bit of time for coffee?
ur = really ~ Austrian youth and everyday speech, std sehr | Der neue Kiosk an der Ecke ist *ur* praktisch. | The new kiosk on the corner is really handy.
wat = what ~ North and Ruhr casual speech, std was | Na, *wat* gibt es denn heute Neues? | Well, what is new today then?
töfte = great ~ older Ruhr slang, std gut or toll | Dein altes Fahrrad sieht noch richtig *töfte* aus. | Your old bike still looks really great.
ratschen = to chat ~ Bavaria and Austria among acquaintances, std sich unterhalten | Die Nachbarn stehen draußen und *ratschen* wieder. | The neighbors are outside chatting again.
duzen = to address as du ~ neutral word for using informal you, opposite siezen | In diesem Team darf man alle sofort *duzen*. | In this team you can address everyone with du right away.
per Du = on first-name terms ~ neutral description of informal address, opposite per Sie | Nach dem Projekt waren wir schnell *per Du*. | After the project we were quickly on first-name terms. | @by you-informal~Used with sein for informal address with du.
per Sie = on formal-address terms ~ colleagues, strangers, courts, opposite per Du | Mit dem Richter sind alle streng *per Sie*. | Everyone strictly uses formal Sie with the judge. | @by you-formal~Used with sein for formal address with Sie.
s Amtsdeutsch,- = legalese ~ describes stiff official or court German, casual Alltagssprache | Kaum jemand versteht dieses trockene *Amtsdeutsch* beim ersten Lesen. | Hardly anyone understands this dry legalese on first reading. | Amts·deutsch=office·German
s Hochdeutsch,- = standard German ~ shared register across regions, opposite Dialekt | In der Tagesschau sprechen alle klares *Hochdeutsch*. | On the evening news everyone speaks clear standard German. | Hoch·deutsch=high·German
salopp = casual ~ describing relaxed tone with friends, opposite förmlich | In einer E-Mail an Kunden klingt das zu *salopp*. | In an email to clients that sounds too casual.
kumpelhaft = chummy ~ friendly peer tone, risky toward a boss or judge | Sein Ton war im Gespräch etwas zu *kumpelhaft*. | His tone was a bit too chummy in the meeting.
gestelzt = stilted ~ overly stiff phrasing, std natural equivalent locker or natürlich | Der Brief an seinen Freund wirkte seltsam *gestelzt*. | The letter to his friend sounded oddly stilted.
schnoddrig = cheeky or blunt ~ informal remark, inappropriate to elders or judges | Antworte dem Lehrer bitte nicht so *schnoddrig*! | Please do not answer the teacher so cheekily!
hiermit = hereby ~ formal letter, judge, authority, casual damit | *Hiermit* bestätigen wir den Eingang Ihres Schreibens. | We hereby confirm receipt of your letter.
zwecks = for the purpose of ~ bureaucratic or court German, casual für | *Zwecks* Rückfragen erreichen Sie uns vormittags telefonisch. | For inquiries you can reach us by phone in the morning.
unverzüglich = without delay ~ authority, colleague formally, judge, casual sofort | Bitte reichen Sie die Unterlagen *unverzüglich* nach. | Please submit the missing documents without delay.
zur Kenntnis nehmen = to take note of ~ formal office or judge, casual merken | Das Gericht wird Ihre Aussage *zur Kenntnis nehmen*. | The court will take note of your statement. | @to-the notice take~Standard official phrasing in letters and hearings.
in Erwägung ziehen = to take into consideration ~ formal colleague or authority, casual überlegen | Wir sollten diesen Vorschlag ernsthaft *in Erwägung ziehen*. | We should seriously take this proposal into consideration. | @into consideration draw~Formal alternative to simply saying überlegen.
diesbezüglich = in this regard ~ formal office or court register, casual dazu | Ich werde mich *diesbezüglich* noch einmal melden. | I will get back in touch in this regard.
// PLACE: club
# Scenes, festivals, and internet culture | B2 | casual
e Subkultur,Subkulturen = subculture ~ neutral sociology and scene word | Viele neue Trends starten in einer kleinen *Subkultur*. | Many new trends start in a small subculture. | Sub·kultur=sub·culture
e Gegenkultur,Gegenkulturen = counterculture ~ deliberate pushback against norms | Punk entstand in den Siebzigern als laute *Gegenkultur*. | Punk emerged in the seventies as a loud counterculture. | Gegen·kultur=counter·culture
e Clubkultur,- = club culture ~ used by fans, DJs, and city press | Die lokale *Clubkultur* braucht bezahlbare Kellerräume. | Local club culture needs affordable basement spaces. | Club·kultur=club·culture
r Mainstream,- = mainstream ~ often slightly critical among scene fans | Seit dem Hit gilt die Band leider als *Mainstream*. | Since the hit the band counts as mainstream, unfortunately.
r Underground,- = underground ~ indie and techno scenes, proud badge | Der Kellerclub gilt immer noch als echter *Underground*. | The basement club still counts as true underground.
r Szenegänger,Szenegänger = scene regular ~ neutral or teasing from outsiders | Jeder *Szenegänger* kannte den kleinen Laden schon früher. | Every scene regular already knew the little venue earlier. | Szene·gänger=scene·goer
r Punker,Punker = punk ~ slightly older outsider label, insiders say Punk | Vor dem Konzert trafen sich die *Punker* am Brunnen. | Before the concert the punks met at the fountain.
r Raver,Raver = raver ~ techno and electronic festival crowd | Morgens um sieben tanzten die letzten *Raver* weiter. | At seven in the morning the last ravers kept dancing.
r Metaller,Metaller = metalhead ~ self-used inside the heavy metal scene | Im Zug zum Festival saßen fast nur *Metaller*. | On the train to the festival sat almost only metalheads.
r Grufti,Gruftis = goth ~ older colloquial label, can sound teasing | Die *Gruftis* in schwarzen Mänteln prägten den Abend. | The goths in black coats shaped the evening.
r Türsteher,Türsteher = bouncer ~ everyday nightlife word | Heute entscheidet der *Türsteher* streng über den Einlass. | Today the bouncer is deciding strictly about entry. | Tür·steher=door·stander
e Gästeliste,Gästelisten = guest list ~ club and gig insiders | Ben hat uns netterweise auf die *Gästeliste* gesetzt. | Ben kindly put us on the guest list. | Gäste·liste=guest·list
e Abendkasse,Abendkassen = door tickets ~ buying entry on the night | Gibt es noch Restkarten an der *Abendkasse*? | Are there still remaining tickets at the door? | Abend·kasse=evening·box-office
r Headliner,Headliner = headliner ~ festival and club schedules | Der *Headliner* spielt erst kurz vor Mitternacht. | The headliner does not play until just before midnight.
s Line-up,Line-ups = line-up ~ festival and club schedules | Das *Line-up* für Freitag sieht richtig stark aus. | The line-up for Friday looks really strong.
e Vorband,Vorbands = support act ~ casual concert talk | Die *Vorband* war fast besser als der Hauptact. | The support act was almost better than the main act. | Vor·band=before·band
r Moshpit,Moshpits = mosh pit ~ punk, metal, and rap gigs | Mitten im *Moshpit* habe ich meinen Schuh verloren. | Right in the middle of the mosh pit I lost my shoe.
e Zugabe,Zugaben = encore ~ live music crowd | Nach dem letzten Song rief der ganze Club *Zugabe*! | After the last song the whole club shouted encore!
s Festivalbändchen,Festivalbändchen = festival wristband ~ worn all summer as a badge | Manche tragen ihr *Festivalbändchen* bis in den Winter. | Some wear their festival wristband into winter. | Festival·bändchen=festival·wristband
r Pfandbecher,Pfandbecher = deposit cup ~ standard at German clubs and festivals | Bring deinen *Pfandbecher* bitte wieder zur Bar zurück. | Please bring your deposit cup back to the bar. | Pfand·becher=deposit·cup
abfeiern = to rave over ~ youth and club slang for loving something | Die Menge wird diesen neuen Track komplett *abfeiern*. | The crowd is going to go wild for this new track.
durchmachen = to pull an all-nighter ~ casual nightlife word | Am Samstag wollten wir einfach mal wieder *durchmachen*. | On Saturday we just wanted to stay up all night again.
versumpfen = to stay out way too late ~ joking between friends | Wir wollten nur eins trinken und sind *versumpft*. | We only meant to have one drink and ended up staying out late.
r Absturz,Abstürze = wild crash ~ joking slang for overdoing a night out | Nach so einem Abend droht ein klassischer *Absturz*. | After a night like that a classic crash threatens.
e Mucke,- = tunes ~ colloquial for music, older and regional | Die *Mucke* im Keller ist mir heute zu laut. | The music in the basement is too loud for me today.
viral gehen = to go viral ~ internet and creator talk | Ein kurzes Video kann über Nacht *viral gehen*. | A short video can go viral overnight. | @viral go~Borrowed internet phrase used across generations online.
e Filterblase,Filterblasen = filter bubble ~ media critique and online debates | Jeder merkt erst spät, wie eng die eigene *Filterblase* ist. | You only notice late how narrow your own filter bubble is. | Filter·blase=filter·bubble
r Shitstorm,Shitstorms = online backlash ~ mainstream German media and web talk | Nach dem Clip brach sofort ein *Shitstorm* los. | After the clip an online backlash broke out immediately.
canceln = to cancel ~ internet slang, also means call off | Online wollen manche den Sänger nach dem Fehler *canceln*. | Online some want to cancel the singer after the mistake.
realtalk = honestly ~ youth slang, ironic or sincere opener | *Realtalk*, das Konzert war den Preis wirklich wert. | Honestly, the concert was really worth the price.
r Boomer,Boomer = boomer ~ youth slang teasing older habits | Mein Onkel macht manchmal klassische *Boomer*-Witze im Chat. | My uncle sometimes cracks classic boomer jokes in the chat.
r Insiderwitz,Insiderwitze = in-joke ~ shared within a friend group or fandom | Den *Insiderwitz* versteht niemand außerhalb unserer Gruppe. | Nobody outside our group understands that in-joke. | Insider·witz=insider·joke
`);

addWordPack(`
// === Batch B02 ===
// PLACE: townhall
# Forms, Personal Details and Appointments | A2
r Vorname,Vornamen = first name | Schreiben Sie bitte Ihren *Vornamen* hier hin. | Please write your first name here. | Vor·name=before·name
r Nachname,Nachnamen = last name | Mein *Nachname* hat acht Buchstaben. | My last name has eight letters. | Nach·name=after·name
r Familienname,Familiennamen = surname ~ formal form label | Der *Familienname* steht oben im Formular. | The surname is at the top of the form. | Familien·name=family·name
r Wohnort,Wohnorte = place of residence | Bitte tragen Sie Ihren *Wohnort* ein. | Please enter your place of residence. | Wohn·ort=living·place
r Straßenname,Straßennamen = street name | Der *Straßenname* fehlt in Ihrer Zeile. | The street name is missing in your line. | Straßen·name=street·name
e Hausnummer,Hausnummern = house number | Vergessen Sie nicht die *Hausnummer*! | Don't forget the house number! | Haus·nummer=house·number
r Landkreis,Landkreise = rural district | Mein Dorf liegt im *Landkreis* München. | My village is in the Munich district. | Land·kreis=country·district
s Geburtsdatum,Geburtsdaten = date of birth | Das *Geburtsdatum* steht auf dem Pass. | The date of birth is on the passport. | Geburts·datum=birth·date
r Geburtsort,Geburtsorte = place of birth | Mein *Geburtsort* ist eine kleine Stadt. | My place of birth is a small town. | Geburts·ort=birth·place
r Familienstand,Familienstände = marital status | Auf dem Bogen kreuzt man den *Familienstand* an. | On the sheet you tick your marital status. | Familien·stand=family·status
divers = non-binary ~ third legal gender option on German forms | Im Formular kann man auch *divers* ankreuzen. | On the form you can also tick non-binary.
e E-Mail-Adresse,E-Mail-Adressen = email address | Haben Sie eine aktuelle *E-Mail-Adresse*? | Do you have a current email address?
s Fax,Faxe = fax ~ still used in some German offices | Schicken Sie das Dokument bitte per *Fax*. | Please send the document by fax.
r Personalausweis,Personalausweise = ID card | Bringen Sie Ihren *Personalausweis* zum Termin mit. | Bring your ID card to the appointment. | Personal·ausweis=personal·card
r Reisepass,Reisepässe = passport | Mein neuer *Reisepass* kommt in drei Wochen. | My new passport arrives in three weeks. | Reise·pass=travel·pass
s Passbild,Passbilder = passport photo | Das *Passbild* muss ganz aktuell sein. | The passport photo must be very recent. | Pass·bild=passport·picture
e Meldebescheinigung,Meldebescheinigungen = registration certificate | Die Bank braucht eine *Meldebescheinigung* von mir. | The bank needs a registration certificate from me. | Melde·bescheinigung=registration·certificate
s Bürgerbüro,Bürgerbüros = citizens' office ~ local office for IDs and registration | Das *Bürgerbüro* ist heute bis sechs offen. | The citizens' office is open until six today. | Bürger·büro=citizen·office
e Stadtverwaltung,Stadtverwaltungen = city administration | Die *Stadtverwaltung* hilft bei vielen Fragen. | The city administration helps with many questions. | Stadt·verwaltung=city·administration
e Sprechzeit,Sprechzeiten = consultation hours ~ hours when the desk is open | Die *Sprechzeiten* hängen an der Glastür. | The consultation hours hang on the glass door. | Sprech·zeit=speaking·time
e Wartemarke,Wartemarken = queue ticket | Ziehen Sie am Eingang eine *Wartemarke*. | Take a queue ticket at the entrance. | Warte·marke=waiting·ticket
r Sachbearbeiter,Sachbearbeiter = caseworker | Der *Sachbearbeiter* prüft meine Papiere kurz. | The caseworker briefly checks my papers. | Sach·bearbeiter=matter·handler
ummelden = to re-register an address | Nach dem Umzug müssen Sie sich *ummelden*. | After moving you must re-register your address. | um·melden=around·register
abmelden = to deregister | Vor der Auswanderung muss ich mich *abmelden*. | Before emigrating I have to deregister. | ab·melden=off·register
aufrufen = to call up | Gleich wird Ihre Nummer *aufgerufen*. | Your number will be called up shortly. | auf·rufen=up·call
ablaufen = to expire | Mein alter Ausweis wird bald *ablaufen*. | My old ID card will expire soon. | ab·laufen=off·run
dran sein = to be one's turn | Warten Sie kurz, gleich sind Sie *dran*! | Wait a moment, it'll be your turn soon! | @on-it be~spoken way to say it is your turn
eine Nummer ziehen = to take a number | Bitte *eine Nummer ziehen* und warten. | Please take a number and wait. | @a number pull~you take a paper ticket from a machine
das Formular unterschreiben = to sign the form | Bitte *das Formular unterschreiben* und abgeben. | Please sign the form and hand it in. | @the form sign~German puts the object before the infinitive at the end.
einen Termin buchen = to book an appointment | Sie können online *einen Termin buchen*. | You can book an appointment online. | @an appointment book~Masculine Termin takes accusative einen before the verb.
r Wohnsitz,Wohnsitze = residence ~ primary or secondary registered address | Mein erster *Wohnsitz* liegt in Hamburg. | My primary residence is in Hamburg. | Wohn·sitz=living·seat
e Angabe,Angaben = detail ~ information entered on a form | Sind alle Ihre *Angaben* wirklich richtig? | Are all your details really correct?
# Official Letters, Permits and Local Politics | B2
e Anschrift,Anschriften = address (formal) | Bitte schreiben Sie Ihre *Anschrift* auf. | Please write down your address. | An·schrift=to·writing~What you write on the letter to send it to someone.
r Bescheid,Bescheide = official notice ~ binding decision letter from an authority | Der *Bescheid* traf gestern per Post ein. | The official notice arrived in the mail yesterday.
s Einschreiben,Einschreiben = registered mail ~ used so delivery can be proved | Schicken Sie den Brief unbedingt per *Einschreiben*. | Be sure to send the letter by registered mail. | Ein·schreiben=in·writing
e Anhörung,Anhörungen = official hearing | Vor der Entscheidung findet eine *Anhörung* statt. | A hearing takes place before the decision.
fristgerecht = on time ~ before a legal deadline | Der Antrag ging *fristgerecht* bei uns ein. | The application reached us on time. | frist·gerecht=deadline·compliant
e Satzung,Satzungen = municipal bylaw | Die neue *Satzung* gilt ab Januar. | The new bylaw applies from January.
e Baugenehmigung,Baugenehmigungen = building permit | Ohne *Baugenehmigung* darf hier niemand bauen. | Nobody may build here without a building permit. | Bau·genehmigung=building·permit
e Auflage,Auflagen = official condition | Die Erlaubnis gilt nur unter strengen *Auflagen*. | The permit applies only under strict conditions.
e Vorladung,Vorladungen = summons | Er erhielt eine schriftliche *Vorladung* vom Amt. | He received a written summons from the office. | Vor·ladung=before·summoning
e Akteneinsicht,- = inspection of files | Anwälte können jederzeit *Akteneinsicht* beantragen. | Lawyers can request access to the files anytime. | Akten·einsicht=file·insight
e Beglaubigung,Beglaubigungen = certification ~ notarized or officially stamped copy | Für das Zeugnis brauche ich eine *Beglaubigung*. | I need a certified copy of the certificate.
r Stadtrat,Stadträte = city council | Der *Stadtrat* stimmt heute über den Park ab. | The city council votes on the park today. | Stadt·rat=city·council
r Gemeinderat,Gemeinderäte = local council ~ in smaller towns and villages | Der *Gemeinderat* tagt einmal im Monat. | The local council meets once a month. | Gemeinde·rat=municipality·council
e Bürgermeisterin,Bürgermeisterinnen = mayor (female) | Unsere *Bürgermeisterin* eröffnet das neue Schwimmbad. | Our mayor opens the new swimming pool. | Bürger·meisterin=citizen·master
e Kommunalpolitik,- = local politics | In der *Kommunalpolitik* zählen oft konkrete Lösungen. | In local politics concrete solutions often count. | Kommunal·politik=municipal·politics
e Kommunalwahl,Kommunalwahlen = local election | Die Wahlbeteiligung bei der *Kommunalwahl* war hoch. | Turnout in the local election was high. | Kommunal·wahl=municipal·election
e Bürgerversammlung,Bürgerversammlungen = citizens' meeting | Auf der *Bürgerversammlung* fragten alle nach Parkplätzen. | At the citizens' meeting everyone asked about parking. | Bürger·versammlung=citizen·assembly
e Bürgerinitiative,Bürgerinitiativen = citizens' initiative | Eine *Bürgerinitiative* sammelt Stimmen für Radwege. | A citizens' initiative collects signatures for bike lanes. | Bürger·initiative=citizen·initiative
r Bürgerentscheid,Bürgerentscheide = local referendum | Über das Bauprojekt soll ein *Bürgerentscheid* urteilen. | A local referendum is to decide the building project. | Bürger·entscheid=citizen·decision
e Petition,Petitionen = petition | Tausende unterschrieben die *Petition* gegen die Schließung. | Thousands signed the petition against the closure.
der öffentliche Dienst = civil service | Im *öffentlichen Dienst* gibt es klare Tarifverträge. | There are clear wage agreements in the civil service. | @the public service~Fixed term for public-sector jobs; weak adjective -e after der.
e Grundsteuer,Grundsteuern = property tax | Die Gemeinde erhöht nächstes Jahr die *Grundsteuer*. | The municipality raises property tax next year. | Grund·steuer=land·tax
e Gewerbesteuer,Gewerbesteuern = trade tax ~ municipal tax paid by businesses | Die Stadt lebt stark von der *Gewerbesteuer*. | The city depends heavily on trade tax. | Gewerbe·steuer=trade·tax
s Wohngeld,- = housing benefit | Mit niedrigem Einkommen können Sie *Wohngeld* beantragen. | With a low income you can apply for housing benefit. | Wohn·geld=housing·money
s Ordnungsamt,Ordnungsämter = public order office ~ handles parking tickets, noise and permits | Das *Ordnungsamt* kontrolliert den Wochenmarkt genau. | The public order office closely monitors the market. | Ordnungs·amt=order·office
s Standesamt,Standesämter = registry office ~ births, marriages and deaths | Heiraten muss man zuerst auf dem *Standesamt*. | You must first marry at the registry office. | Standes·amt=status·office
e Meldepflicht,- = mandatory registration ~ legal duty to register your address in Germany | In Deutschland besteht eine gesetzliche *Meldepflicht*. | In Germany there is a legal duty to register. | Melde·pflicht=reporting·duty
r Gebührenbescheid,Gebührenbescheide = fee assessment notice | Der *Gebührenbescheid* für die Müllabfuhr kam heute. | The fee notice for waste collection arrived today. | Gebühren·bescheid=fee·notice
e Mahnung,Mahnungen = payment reminder | Wegen der Verspätung erhielten wir eine *Mahnung*. | Because of the delay we received a reminder.
e Zustellung,Zustellungen = delivery ~ formal service of official mail | Die Frist läuft erst ab der *Zustellung*. | The deadline only runs from delivery.
bewilligen = to approve ~ formally grant money or a permit | Das Amt hat unseren Antrag endlich *bewilligt*. | The office finally approved our application.
nachreichen = to submit later | Fehlende Unterlagen können Sie einfach *nachreichen*. | You can simply submit missing documents later. | nach·reichen=after·hand
# Administrative Style, Notices and Formal Objections | C1
bescheinigen = to certify | Der Arzt *bescheinigt*, dass ich krank bin. | The doctor certifies that I'm ill. | be·schein·igen=be-·slip·make~A Schein is a paper slip. You make it official with one.
e Berichtigung,Berichtigungen = correction | Ich bitte um *Berichtigung* des Datums. | Please correct the date. | Be·richtig·ung=be-·right·-ing
e Unstimmigkeit,Unstimmigkeiten = discrepancy | In der Rechnung gibt es eine *Unstimmigkeit*. | There is a discrepancy in the bill. | Un·stimm·ig·keit=un-·be right·-y·-ness
s Aktenzeichen,Aktenzeichen = file reference number | Nennen Sie bitte stets unser *Aktenzeichen*. | Please always quote our file reference number. | Akten·zeichen=file·sign
e Rechtsbehelfsbelehrung,Rechtsbehelfsbelehrungen = notice of appeal rights ~ closing clause telling you how to object | Unten im Bescheid steht die *Rechtsbehelfsbelehrung*. | At the bottom of the notice are the appeal rights. | Rechts·behelfs·belehrung=legal·remedy·instruction
s Rechtsmittel,Rechtsmittel = legal remedy | Gegen diesen Beschluss ist kein *Rechtsmittel* zulässig. | No legal remedy is permitted against this decision. | Rechts·mittel=legal·means
gemäß = pursuant to ~ followed by dative in official letters | *Gemäß* Paragraph drei gilt eine Vierwochenfrist. | Pursuant to section three a four-week deadline applies.
zufolge = according to ~ usually follows a dative noun | Dem Gutachten *zufolge* ist die Brücke sicher. | According to the report the bridge is safe. | zu·folge=to·consequence
vorbehaltlich = subject to | Die Zusage gilt *vorbehaltlich* der Finanzierung. | The approval holds subject to financing. | vor·behaltlich=before·holding
zurückweisen = to reject ~ dismiss an objection formally | Die Behörde musste die Eingabe *zurückweisen*. | The authority had to reject the submission. | zurück·weisen=back·direct
stattgeben = to uphold ~ accept a formal objection with dative | Das Gericht will unserem Widerspruch *stattgeben*. | The court intends to uphold our objection. | statt·geben=stead·give
erteilen = to grant ~ formal alternative to geben for permits | Die Genehmigung wird nur schriftlich *erteilt*. | The permit is granted only in writing.
geltend machen = to assert ~ claim a right or cost formally | Sie müssen Ihren Anspruch schriftlich *geltend machen*. | You must assert your claim in writing. | @valid make~formal way to claim a right
außer Kraft setzen = to repeal ~ suspend or nullify a rule | Der Rat will die Verordnung *außer Kraft setzen*. | The council wants to repeal the regulation. | @out-of force put~to cancel a law or rule
verwirken = to forfeit | Wer die Frist versäumt, kann Rechte *verwirken*. | Anyone who misses the deadline may forfeit rights.
säumig = in arrears ~ late with payment | Bei *säumigen* Zahlern fallen Mahngebühren an. | Late payers incur reminder fees.
r Säumniszuschlag,Säumniszuschläge = late-payment surcharge | Ab sofort wird ein *Säumniszuschlag* berechnet. | From now on a late surcharge is charged. | Säumnis·zuschlag=default·surcharge
s Zwangsgeld,Zwangsgelder = coercive fine | Sonst droht Ihnen ein empfindliches *Zwangsgeld*. | Otherwise you face a steep coercive fine. | Zwangs·geld=compulsion·money
s Ermessen,- = administrative discretion | Die Entscheidung liegt im *Ermessen* der Behörde. | The decision lies within the authority's discretion.
e Verhältnismäßigkeit,- = proportionality ~ key principle of German public law | Jede Maßnahme muss die *Verhältnismäßigkeit* wahren. | Every measure must maintain proportionality. | Verhältnis·mäßigkeit=proportion·ness
aktenkundig = on record | Dieser Vorfall ist bereits *aktenkundig*. | This incident is already on official record. | akten·kundig=file·known
r Formfehler,Formfehler = procedural error | Der Bescheid kippte wegen eines *Formfehlers*. | The notice was overturned due to a procedural error. | Form·fehler=form·error
r Bebauungsplan,Bebauungspläne = zoning plan | Der neue *Bebauungsplan* liegt öffentlich aus. | The new zoning plan is open for public viewing. | Bebauungs·plan=development·plan
s Gemeinwohl,- = common good | Die Planung dient ausdrücklich dem *Gemeinwohl*. | The plan expressly serves the common good. | Gemein·wohl=common·wellbeing
e Daseinsvorsorge,- = essential public services | Wasserversorgung zählt zur kommunalen *Daseinsvorsorge*. | Water supply counts as an essential public service. | Daseins·vorsorge=existence·provision
s Amtsblatt,Amtsblätter = official gazette | Alle Satzungen stehen im *Amtsblatt*. | All bylaws appear in the official gazette. | Amts·blatt=office·sheet
e Dienstaufsichtsbeschwerde,Dienstaufsichtsbeschwerden = supervisory complaint ~ formal complaint about official conduct | Gegen das Vorgehen reichte er eine *Dienstaufsichtsbeschwerde* ein. | He filed a supervisory complaint about the conduct. | Dienst·aufsichts·beschwerde=service·supervision·complaint
von Amts wegen = ex officio ~ by the authority on its own initiative | Der Fehler wird *von Amts wegen* korrigiert. | The error is corrected ex officio. | @of office way~action taken automatically by an authority
// PLACE: church
# World Religions, Life Rituals and Condolences | B1
r Gott,Götter = god | Die Griechen hatten viele *Götter*. | The Greeks had many gods.
e Glocke,Glocken = bell (of a church) | Um zwölf läuten die *Glocken*. | At twelve the bells ring.
s Gebet,Gebete = prayer | Vor dem Essen sprechen viele ein *Gebet*. | Many people say a prayer before eating.
r Gottesdienst,Gottesdienste = religious service | Der *Gottesdienst* beginnt am Sonntag um zehn. | The service starts on Sunday at ten. | Gottes·dienst=God's·service
e Predigt,Predigten = sermon | Die *Predigt* heute handelte von Geduld. | Today's sermon was about patience.
e Moschee,Moscheen = mosque | Die neue *Moschee* lädt alle Nachbarn ein. | The new mosque invites all neighbours in.
e Synagoge,Synagogen = synagogue | Vor der *Synagoge* stehen viele Besucher. | Many visitors are standing outside the synagogue.
r Tempel,Tempel = temple | In dem ruhigen *Tempel* brennen Räucherstäbchen. | Incense sticks burn inside the quiet temple.
e Pfarrerin,Pfarrerinnen = pastor (female) | Unsere *Pfarrerin* besucht kranke Menschen daheim. | Our pastor visits sick people at home.
r Imam,Imame = imam | Der *Imam* erklärt den Gästen das Freitagsgebet. | The imam explains Friday prayers to the guests.
r Rabbiner,Rabbiner = rabbi | Der *Rabbiner* begrüßt die Familien herzlich. | The rabbi warmly welcomes the families.
e Taufe,Taufen = baptism | Zur *Taufe* kommt die ganze Familie zusammen. | The whole family gathers for the baptism.
e Konfirmation,Konfirmationen = confirmation ~ Protestant coming-of-age ceremony | Nach der *Konfirmation* feiern alle im Garten. | After confirmation everyone celebrates in the garden.
Bar Mizwa = Bar Mitzvah ~ Jewish coming-of-age ceremony | Mein Cousin feiert nächste Woche *Bar Mizwa*. | My cousin celebrates his Bar Mitzvah next week. | @son commandment~Jewish coming-of-age ceremony at thirteen
e Trauung,Trauungen = religious wedding ceremony | Die kirchliche *Trauung* war sehr bewegend. | The religious wedding ceremony was very moving.
e Bestattung,Bestattungen = burial ~ neutral term covering grave or cremation | Die *Bestattung* findet am Freitag statt. | The burial takes place on Friday.
r Friedhof,Friedhöfe = cemetery | Der alte *Friedhof* liegt unter hohen Bäumen. | The old cemetery lies under tall trees.
s Grab,Gräber = grave | Sie legen Blumen auf das *Grab*. | They place flowers on the grave.
e Trauerfeier,Trauerfeiern = memorial service | Viele Freunde kamen zur *Trauerfeier*. | Many friends came to the memorial service. | Trauer·feier=mourning·celebration
r Sarg,Särge = coffin | Der schlichte *Sarg* war mit Rosen geschmückt. | The plain coffin was decorated with roses.
e Urne,Urnen = urn | Die *Urne* wird im kleinen Kreis beigesetzt. | The urn is laid to rest privately.
r Ramadan,- = Ramadan ~ Islamic month of fasting | Im *Ramadan* essen viele erst nach Sonnenuntergang. | During Ramadan many eat only after sunset.
s Zuckerfest,Zuckerfeste = Eid al-Fitr ~ festival ending Ramadan | Zum *Zuckerfest* teilen wir Süßigkeiten mit Nachbarn. | At Eid al-Fitr we share sweets with neighbours. | Zucker·fest=sugar·festival
Chanukka = Hanukkah ~ Jewish eight-day festival of lights | An *Chanukka* zünden wir jeden Abend Kerzen an. | On Hanukkah we light candles every evening.
Jom Kippur = Yom Kippur ~ Jewish Day of Atonement | An *Jom Kippur* fasten viele gläubige Menschen. | On Yom Kippur many observant people fast. | @day atonement~Jewish Day of Atonement
Vesak = Vesak ~ Buddhist festival honouring the Buddha | An *Vesak* schmücken Menschen Häuser mit Laternen. | At Vesak people decorate homes with lanterns.
Diwali = Diwali ~ Hindu festival of lights | Zu *Diwali* leuchten überall kleine Öllampen. | At Diwali small oil lamps shine everywhere.
e Bibel,Bibeln = Bible | In der *Bibel* stehen viele alte Geschichten. | The Bible contains many ancient stories.
r Koran,- = Quran | Der *Koran* wird oft laut rezitiert. | The Quran is often recited aloud.
e Tora,- = Torah | Die *Tora* wird feierlich aus dem Schrein geholt. | The Torah is solemnly brought from the ark.
mein herzliches Beileid = my deepest condolences ~ fixed formula because understated wording avoids burdening the grieving | Ich spreche Ihnen *mein herzliches Beileid* aus. | I extend my deepest condolences to you. | @my heartfelt condolence~fixed formula so you never improvise awkward words
Ruhe in Frieden = rest in peace ~ fixed farewell phrase for cards and gravestones | *Ruhe in Frieden*, wir vergessen dich nicht. | Rest in peace, we will not forget you. | @rest in peace~fixed respectful farewell formula for cards
# Belief, Doubt, Charity and Religious Tolerance | B2
s Beileid,- = condolences | Mein herzliches *Beileid*. | My sincere condolences. | Bei·leid=by·sorrow~You stand by someone in their sorrow.
r Unglaube,- = disbelief | Mancher *Unglaube* wächst nach bitteren Erfahrungen. | Some disbelief grows after bitter experiences. | Un·glaube=un·belief
r Atheist,Atheisten = atheist | Als *Atheist* respektiert er dennoch alle Rituale. | As an atheist he still respects all rituals.
r Agnostiker,Agnostiker = agnostic | Ein *Agnostiker* lässt die Gottesfrage bewusst offen. | An agnostic deliberately leaves the question of God open.
e Spiritualität,- = spirituality | Viele suchen *Spiritualität* außerhalb fester Institutionen. | Many seek spirituality outside fixed institutions.
s Jenseits,- = afterlife | Nicht alle Religionen malen das *Jenseits* gleich aus. | Not all religions picture the afterlife the same way.
e Seele,Seelen = soul | In der Stille kommt die *Seele* zur Ruhe. | In silence the soul finds peace.
e Ewigkeit,Ewigkeiten = eternity | Manche Hymnen erzählen von Hoffnung und *Ewigkeit*. | Some hymns tell of hope and eternity.
s Wunder,Wunder = miracle | Für Gläubige war die Rettung ein *Wunder*. | For believers the rescue was a miracle.
e Schöpfung,Schöpfungen = creation | Der Schutz der *Schöpfung* verbindet viele Gemeinden. | Protecting creation unites many communities.
e Gnade,- = grace ~ mercy or unmerited kindness | Das Lied spricht von Trost und *Gnade*. | The song speaks of comfort and grace.
e Barmherzigkeit,- = compassion ~ traditional word for active mercy | *Barmherzigkeit* gilt in vielen Lehren als Grundwert. | Compassion counts as a core value in many teachings.
e Nächstenliebe,- = love of one's neighbour | *Nächstenliebe* zeigt sich oft in kleinen Gesten. | Love of one's neighbour shows in small gestures. | Nächsten·liebe=nearest·love
e Wohltätigkeit,- = charity | Im Winter wächst die Bereitschaft zur *Wohltätigkeit*. | In winter the willingness for charity grows. | Wohl·tätigkeit=well·doing
gemeinnützig = non-profit ~ officially serving the public good | Der *gemeinnützige* Verein finanziert eine Suppenküche. | The non-profit club funds a soup kitchen. | gemein·nützig=common·useful
e Seelsorge,- = pastoral care ~ listening support in hospitals, prisons or grief | Die *Seelsorge* im Krankenhaus steht allen offen. | Hospital pastoral care is open to everyone. | Seel·sorge=soul·care
e Ökumene,- = ecumenism ~ cooperation between Christian churches | Die *Ökumene* fördert gemeinsame Feste und Projekte. | Ecumenism promotes shared festivals and projects.
interreligiös = interfaith | Der *interreligiöse* Dialog baut alte Vorurteile ab. | Interfaith dialogue breaks down old prejudices. | inter·religiös=between·religious
e Toleranz,- = tolerance | Gelebte *Toleranz* beginnt beim genauen Zuhören. | Lived tolerance starts with listening carefully.
e Religionsfreiheit,- = freedom of religion | Die Verfassung garantiert allen Menschen *Religionsfreiheit*. | The constitution guarantees freedom of religion to all. | Religions·freiheit=religion·freedom
e Säkularisierung,- = secularization | Die *Säkularisierung* verändert den Alltag vieler Städte. | Secularization changes everyday life in many cities.
e Reformation,- = Reformation ~ sixteenth-century church split | Die *Reformation* prägte Sprache und Schulen stark. | The Reformation strongly shaped language and schools.
s Kloster,Klöster = monastery | Das alte *Kloster* beherbergt heute ein Gästehaus. | The old monastery now houses a guesthouse.
e Kapelle,Kapellen = chapel | In der kleinen *Kapelle* brennt immer Licht. | A light always burns in the small chapel.
e Kathedrale,Kathedralen = cathedral | Die *Kathedrale* ist ein Wahrzeichen der Stadt. | The cathedral is a landmark of the city.
s Gotteshaus,Gotteshäuser = house of worship ~ neutral term for church, mosque or synagogue | Ein *Gotteshaus* soll ein geschützter Ort sein. | A house of worship should be a sheltered place. | Gottes·haus=God's·house
e Glaubensgemeinschaft,Glaubensgemeinschaften = faith community | Jede *Glaubensgemeinschaft* gestaltet eigene Feiertage. | Every faith community shapes its own holidays. | Glaubens·gemeinschaft=faith·community
e Konfession,Konfessionen = denomination | Auf dem Meldebogen fragt man nach der *Konfession*. | On the registration form they ask your denomination.
e Stiftung,Stiftungen = foundation | Eine *Stiftung* unterstützt Kinder aus ärmeren Familien. | A foundation supports children from poorer families.
e Obdachlosenhilfe,- = aid for the homeless | Die *Obdachlosenhilfe* verteilt im Winter warme Decken. | Homeless aid hands out warm blankets in winter. | Obdachlosen·hilfe=homeless·help
in stiller Trauer = in quiet mourning ~ fixed phrase opening obituaries and sympathy cards | *In stiller Trauer* nehmen wir heute Abschied. | In quiet mourning we say goodbye today. | @in quiet mourning~fixed restrained opening for obituaries and cards
aufrichtige Anteilnahme = sincere sympathy ~ fixed formal phrase when you do not know the family closely | In *aufrichtiger Anteilnahme* denken wir an Sie. | With sincere sympathy we are thinking of you. | @sincere sympathy~fixed formal condolence that stays respectful and neutral
# Ethics Debates and Biblical Idioms | C1
verstorben = deceased | Sein Vater ist früh *verstorben*. | His father passed away early. | ver·storben=away·died
e Ethik,- = ethics | Medizinische *Ethik* stellt oft sehr schwierige Fragen. | Medical ethics often raises very difficult questions.
e Moral,- = morality | Gesetz und *Moral* decken sich nicht immer. | Law and morality do not always overlap.
e Gewissensfreiheit,- = freedom of conscience | Die *Gewissensfreiheit* schützt auch stille Abweichler. | Freedom of conscience also protects quiet dissenters. | Gewissens·freiheit=conscience·freedom
e Menschenwürde,- = human dignity | Die *Menschenwürde* steht ganz oben im Grundgesetz. | Human dignity stands at the top of the constitution. | Menschen·würde=human·dignity
r Lebensschutz,- = protection of life | Über den *Lebensschutz* debattiert das Parlament leidenschaftlich. | Parliament debates the protection of life passionately. | Lebens·schutz=life·protection
e Sterbehilfe,- = assisted dying | Bei der *Sterbehilfe* prallen ernste Werte aufeinander. | On assisted dying serious values collide. | Sterbe·hilfe=dying·help
e Palliativmedizin,- = palliative medicine | Die *Palliativmedizin* lindert Schmerzen am Lebensende. | Palliative medicine eases pain at the end of life.
e Tugend,Tugenden = virtue | Gelassenheit galt schon früh als stille *Tugend*. | Composure was already seen early as a quiet virtue.
e Demut,- = humility | Wahre *Demut* hat nichts mit Schwäche zu tun. | True humility has nothing to do with weakness.
e Hybris,- = hubris | Grenzenlose *Hybris* führt in Dramen oft zum Fall. | Boundless hubris often leads to downfall in dramas.
s Dogma,Dogmen = dogma | Ein starres *Dogma* lässt wenig Raum für Fragen. | A rigid dogma leaves little room for questions.
r Fundamentalismus,- = fundamentalism | *Fundamentalismus* lehnt oft jede andere Deutung ab. | Fundamentalism often rejects every other interpretation.
r Kirchenaustritt,Kirchenaustritte = leaving the church ~ formal step done at a German registry office or court | Für den *Kirchenaustritt* braucht man einen Termin. | You need an appointment to leave the church. | Kirchen·austritt=church·exit
e Kirchensteuer,Kirchensteuern = church tax ~ collected via state payroll for registered members | Die *Kirchensteuer* wird direkt vom Gehalt abgezogen. | Church tax is deducted straight from your salary. | Kirchen·steuer=church·tax
e Weltanschauung,Weltanschauungen = worldview | Jeder darf seine *Weltanschauung* frei äußern. | Everyone may express their worldview freely. | Welt·anschauung=world·view
r Säkularismus,- = secularism | *Säkularismus* trennt Staat und Religion konsequent. | Secularism consistently separates state and religion.
e Religionskritik,- = critique of religion | Die *Religionskritik* prägte die europäische Aufklärung. | The critique of religion shaped the European Enlightenment. | Religions·kritik=religion·critique
e Wertedebatte,Wertedebatten = debate over values | In der *Wertedebatte* hören wir sehr verschiedene Stimmen. | In the values debate we hear very different voices. | Werte·debatte=values·debate
e Heuchelei,- = hypocrisy | Bürger durchschauen doppelte Moral und *Heuchelei* schnell. | Citizens quickly see through double standards and hypocrisy.
e Sinnfrage,Sinnfragen = question of meaning | In Krisen stellen sich viele die *Sinnfrage*. | In crises many ask the question of meaning. | Sinn·frage=meaning·question
r Sündenbock,Sündenböcke = scapegoat ~ from the biblical ritual | Man darf Minderheiten nie zum *Sündenbock* machen. | You must never turn minorities into a scapegoat. | Sünden·bock=sin·goat
e Hiobsbotschaft,Hiobsbotschaften = devastating news ~ named after Job in the Bible | Die Werksschließung war für alle eine *Hiobsbotschaft*. | The plant closure was devastating news for everyone. | Hiobs·botschaft=Job's·message
ein barmherziger Samariter = a good Samaritan ~ everyday phrase for a selfless helper | Ein Fremder half sofort wie *ein barmherziger Samariter*. | A stranger helped right away like a good Samaritan. | @a merciful Samaritan~biblical parable used for any selfless helper
der Turmbau zu Babel = Tower of Babel ~ metaphor for chaotic overambitious projects | Das riesige IT-Projekt endete wie *der Turmbau zu Babel*. | The huge IT project ended like the Tower of Babel. | @the tower-building at Babel~biblical image for confusion and hubris
den ersten Stein werfen = to cast the first stone ~ warning against self-righteous judgment | Wer selbst Fehler macht, soll nicht *den ersten Stein werfen*. | Those who err shouldn't cast the first stone. | @the first stone throw~biblical quote warning against hypocritically judging others
sein Licht unter den Scheffel stellen = to hide one's light under a bushel | Er sollte *sein Licht nicht unter den Scheffel stellen*. | He shouldn't hide his light under a bushel. | @his light under the bushel put~meaning hiding your own talents out of shyness
Auge um Auge = an eye for an eye | Das Prinzip *Auge um Auge* bringt keinen Frieden. | The eye-for-an-eye principle brings no peace. | @eye for eye~ancient saying about tit-for-tat revenge
David gegen Goliath = David versus Goliath | Das kleine Café spielt *David gegen Goliath*. | The tiny café is playing David versus Goliath. | @David against Goliath~biblical clash between a weak and huge opponent
verbotene Frucht = forbidden fruit | Alles Verbotene reizt wie *verbotene Frucht*. | Anything banned tempts like forbidden fruit. | @forbidden fruit~Eden image for something tempting because barred
die Hände in Unschuld waschen = to wash one's hands of something | Der Chef will sich *die Hände in Unschuld waschen*. | The boss wants to wash his hands of it. | @the hands in innocence wash~biblical image for denying responsibility
Perlen vor die Säue werfen = to cast pearls before swine | Das hieße nur, *Perlen vor die Säue zu werfen*. | That would only be casting pearls before swine. | @pearls before the sows throw~biblical saying for wasting good things on ungrateful people
// PLACE: hair
# Haircuts, Grooming and Detailed Looks | B1
e Frisur,Frisuren = hairstyle | Deine neue *Frisur* passt super zum Sommer. | Your new hairstyle suits the summer great.
r Haarschnitt,Haarschnitte = haircut | Ein guter *Haarschnitt* spart morgens viel Zeit. | A good haircut saves lots of time each morning. | Haar·schnitt=hair·cut
r Pony,Ponys = bangs ~ fringe across the forehead | Sie trägt jetzt wieder einen geraden *Pony*. | She is wearing straight bangs again now.
s Strähnchen,Strähnchen = highlight ~ small dyed strand of hair | Ich lasse mir nur helle *Strähnchen* machen. | I'm only having light highlights put in.
r Zopf,Zöpfe = braid ~ also ponytail in everyday speech | Vor dem Sport flechtet sie einen *Zopf*. | Before sports she braids her hair.
r Vollbart,Vollbärte = full beard | Sein gepflegter *Vollbart* lässt ihn älter wirken. | His neat full beard makes him look older. | Voll·bart=full·beard
kämmen = to comb | Nach dem Duschen muss ich die Haare *kämmen*. | After showering I have to comb my hair.
färben = to dye | Viele lassen ihre Ansätze regelmäßig *färben*. | Many have their roots dyed regularly.
e Spülung,Spülungen = conditioner | Mit *Spülung* lassen sich Locken leichter entwirren. | Conditioner makes curls easier to detangle.
s Muttermal,Muttermale = birthmark ~ mole or beauty mark on the skin | Auf der Schulter hat sie ein kleines *Muttermal*. | On her shoulder she has a small birthmark. | Mutter·mal=mother·mark
r Teint,Teints = complexion | Viel Wasser sorgt für einen frischen *Teint*. | Plenty of water gives a fresh complexion.
weitersagen = to pass on ~ tell others a piece of news | Das darfst du wirklich niemandem *weitersagen*! | You really mustn't pass that on to anyone! | weiter·sagen=further·say
# Style, Beauty Ideals and Reported Gossip | B2
s Erscheinungsbild,- = outward appearance | Ein ruhiges *Erscheinungsbild* wirkt im Vorstellungsgespräch sicher. | A calm appearance looks confident in an interview. | Erscheinungs·bild=appearance·picture
e Ausstrahlung,- = aura ~ personal presence and warmth | Sie hat einfach eine unglaublich warme *Ausstrahlung*. | She simply has an incredibly warm presence. | Aus·strahlung=out·radiance
stilsicher = stylish ~ having a sure sense of style | Er kleidet sich immer mühelos *stilsicher*. | He always dresses effortlessly stylish. | stil·sicher=style·sure
geschmackvoll = tasteful | Die Einrichtung und ihr Outfit sind sehr *geschmackvoll*. | The interior and her outfit are very tasteful. | geschmack·voll=taste·full
extravagant = extravagant | Der Schnitt ist mutig, aber gar nicht *extravagant*. | The cut is bold, though not extravagant at all.
gepflegt = well-groomed | Ein *gepflegter* Eindruck zählt mehr als teure Marken. | A well-groomed impression counts more than pricey brands.
ungepflegt = unkempt | Nach der Nachtfahrt sah ich völlig *ungepflegt* aus. | After the overnight trip I looked totally unkempt. | un·gepflegt=un·groomed
edel = classy ~ understatedly elegant | Das dunkle Grün sieht richtig *edel* aus. | The dark green looks genuinely classy.
bieder = frumpy ~ overly conventional and dull | Dieses Muster wirkt mir ehrlich gesagt zu *bieder*. | That pattern looks too frumpy to me honestly.
altbacken = old-fashioned ~ slightly dated in style | Die alte Dauerwelle wirkt inzwischen etwas *altbacken*. | The old perm looks somewhat dated by now. | alt·backen=old·baked
aufgetakelt = overly dressed up ~ mildly sarcastic | Sie kam völlig *aufgetakelt* zum Bäcker. | She came completely dolled up to the bakery.
ungeschminkt = without makeup | Heute bin ich ganz entspannt *ungeschminkt* rausgegangen. | Today I went out completely relaxed without makeup. | un·geschminkt=un·madeup
wandelbar = versatile ~ able to pull off many looks | Mit schulterlangen Haaren bist du sehr *wandelbar*. | With shoulder-length hair you're very versatile. | wandel·bar=change·able
e Typveränderung,Typveränderungen = makeover | Nach der Trennung wünscht er sich eine *Typveränderung*. | After the breakup he wants a complete makeover. | Typ·veränderung=type·change
typgerecht = flattering ~ suited to one's features | Die Beratung soll vor allem *typgerecht* sein. | The consultation should above all suit your type. | typ·gerecht=type·fitting
schlicht = understated ~ simple and elegant | Zum Fest trägt sie ein *schlichtes* Kleid. | To the party she wears an understated dress.
aufdringlich = loud ~ overpowering in scent or look | Das Parfüm war im Aufzug ziemlich *aufdringlich*. | The perfume was quite overpowering in the elevator.
s Schönheitsideal,Schönheitsideale = beauty ideal | Jedes Jahrzehnt erfindet ein neues *Schönheitsideal*. | Every decade invents a new beauty ideal. | Schönheits·ideal=beauty·ideal
r Makel,Makel = flaw | Kleine *Makel* machen ein Gesicht oft lebendig. | Small flaws often make a face come alive.
r Jugendwahn,- = obsession with youth | Der *Jugendwahn* in der Werbung nervt viele. | The obsession with youth in ads annoys many. | Jugend·wahn=youth·mania
eitel = vain | Ein bisschen *eitel* sind wir doch fast alle. | Almost all of us are a bit vain.
e Eitelkeit,- = vanity | Seine *Eitelkeit* merkt man an den ewigen Fotos. | You notice his vanity from the endless photos.
e Selbstinszenierung,Selbstinszenierungen = self-staging ~ carefully curated image online | In Fotos steckt heute oft viel *Selbstinszenierung*. | Photos today often involve a lot of self-staging. | Selbst·inszenierung=self·staging
s Körpergefühl,- = body awareness | Sport stärkt das eigene *Körpergefühl* spürbar. | Sport noticeably strengthens your body awareness. | Körper·gefühl=body·feeling
kaschieren = to conceal ~ soften a feature visually | Ein Pony kann eine hohe Stirn *kaschieren*. | Bangs can soften a high forehead.
s Kompliment,Komplimente = compliment | Danke, das *Kompliment* gebe ich gern zurück! | Thanks, I'm happy to return the compliment!
schmeicheln = to flatter ~ takes dative | Diese Farbe wird Ihnen wirklich sehr *schmeicheln*. | This colour will really flatter you a lot.
sticheln = to make sly digs | Kaum sitzt sie da, fängt sie an zu *sticheln*. | Hardly seated, she starts making sly digs.
r Seitenhieb,Seitenhiebe = side swipe ~ polite-sounding dig between the lines | Das Lob klang fast wie ein *Seitenhieb*. | The praise sounded almost like a side swipe. | Seiten·hieb=side·blow
e Gerüchteküche,- = rumour mill | In der *Gerüchteküche* brodelt es schon wieder. | The rumour mill is bubbling over again. | Gerüchte·küche=rumour·kitchen
es heißt = word has it ~ classic trigger for Konjunktiv I reported speech | *Es heißt*, sie sei heimlich nach Wien gezogen. | Word has it she secretly moved to Vienna. | @it is-called~signals hearsay and triggers Konjunktiv I
wie man hört = from what one hears ~ polite hedge for passing on gossip | *Wie man hört*, habe der Salon neue Besitzer. | From what one hears the salon has new owners. | @as one hears~hedged way to report rumour with Konjunktiv I
`);

addWordPack(`
// === Batch B03 ===
// PLACE: home
# Flat hunting, contracts and house rules | B1
renovieren = to renovate, to redecorate | Wir *renovieren* gerade das Bad. | We're redecorating the bathroom right now.
r Einwohner,Einwohner = inhabitant | Die Stadt hat zwei Millionen *Einwohner*. | The city has two million inhabitants. | Ein·wohn·er=in·live·-er
r Besitzer,Besitzer = owner | Der *Besitzer* des Hundes war nicht da. | The dog's owner wasn't there. | Be·sitz·er=upon·sit·-er~What you sit on is yours.
einrichten = to furnish, to set up | Wir müssen die Wohnung noch *einrichten*. | We still have to furnish the flat. | ein·richten=in·make right
e Mauer,Mauern = wall (outside, of stone) | Die Katze sitzt auf der *Mauer*. | The cat is sitting on the wall.
e Kaltmiete,- = base rent (cold rent) ~ rent excluding heating and most utilities | Im Inserat steht nur die monatliche *Kaltmiete*. | The listing only shows the monthly base rent. | Kalt·miete=cold·rent~base rent before heating and utilities
e Warmmiete,- = total monthly rent (warm rent) ~ Kaltmiete plus Nebenkosten and heating | Die *Warmmiete* liegt bei neunhundert Euro monatlich. | The total rent is nine hundred euros monthly. | Warm·miete=warm·rent~total rent including heating and shared utilities
e Hausordnung,Hausordnungen = house rules ~ binding tenant rules on quiet hours and shared spaces | Laut *Hausordnung* beginnt die Nachtruhe um zehn. | According to the house rules, quiet hours begin at ten. | Haus·ordnung=house·order~rules shared by all residents in a building
s Treppenhaus,Treppenhäuser = stairwell ~ shared stairs kept clear of prams and shoes for fire safety | Im *Treppenhaus* dürfen keine Fahrräder stehen. | No bicycles may stand in the stairwell. | Treppen·haus=stairs·house~shared stairwell often cleaned on a tenant rota
e Ruhezeit,Ruhezeiten = quiet hours ~ German flats usually enforce quiet from 22:00 to 6:00 and Sundays | Während der *Ruhezeit* stellen wir die Musik leiser. | During quiet hours we turn the music down. | Ruhe·zeit=quiet·time~protected quiet period in residential buildings
e Kündigungsfrist,Kündigungsfristen = notice period ~ usually three months for tenants under German law | Unsere *Kündigungsfrist* beträgt genau drei Monate. | Our notice period is exactly three months. | Kündigungs·frist=notice·deadline~minimum time before a lease ends
e Wohnungsbesichtigung,Wohnungsbesichtigungen = flat viewing ~ often a group visit where applicants bring a document folder | Zur *Wohnungsbesichtigung* bringen wir alle Unterlagen mit. | We are bringing all our documents to the flat viewing. | Wohnungs·besichtigung=flat·viewing~scheduled visit to inspect a rental flat
e Wohnungsanzeige,Wohnungsanzeigen = flat listing ~ ad stating size, rooms, Kaltmiete and Nebenkosten | Ich habe eine günstige *Wohnungsanzeige* gefunden. | I found an affordable flat listing. | Wohnungs·anzeige=flat·ad~rental ad online or in a newspaper
r Nachsendeauftrag,Nachsendeaufträge = mail forwarding order ~ Deutsche Post service redirecting letters after moving | Nach dem Umzug richte ich einen *Nachsendeauftrag* ein. | After moving I set up a mail forwarding order. | Nachsende·auftrag=after-send·order~post office request to forward mail
e Kehrwoche,Kehrwochen = stairwell cleaning week ~ rotating tenant duty, especially common in southwest Germany | Diese Woche habe ich wieder *Kehrwoche*. | This week it is my turn for stairwell cleaning. | Kehr·woche=sweep·week~rotating duty to sweep and mop shared stairs
e Wohngemeinschaft,Wohngemeinschaften = flatshare (WG) ~ very common shared flat for students and young adults | Er wohnt seit Oktober in einer *Wohngemeinschaft*. | He has lived in a flatshare since October. | Wohn·gemeinschaft=living·community~shared flat usually shortened to WG
r Untermieter,- = subtenant ~ person renting from the main tenant with landlord permission | Der neue *Untermieter* zieht am Freitag ein. | The new subtenant is moving in on Friday. | Unter·mieter=under·tenant~tenant renting from the main leaseholder
e Nebenkostenabrechnung,Nebenkostenabrechnungen = utility settlement statement ~ annual bill comparing prepayments to real costs | Die *Nebenkostenabrechnung* kommt immer erst im Herbst. | The utility settlement always arrives in autumn. | Nebenkosten·abrechnung=utilities·settlement~yearly calculation of heating, water and waste
s Übergabeprotokoll,Übergabeprotokolle = handover protocol ~ signed list of flat defects and meter readings | Wir prüfen das *Übergabeprotokoll* ganz genau. | We check the handover protocol very carefully. | Übergabe·protokoll=handover·record~checklist signed when keys change hands
r Zählerstand,Zählerstände = meter reading ~ electricity, gas or water figures noted at move-in | Bitte fotografieren Sie heute den *Zählerstand*. | Please take a photo of the meter reading today. | Zähler·stand=meter·reading~number shown on utility meters for billing
e Hausverwaltung,Hausverwaltungen = property management ~ firm handling repairs, billing and rules for owners | Bei kaputter Heizung rufst du die *Hausverwaltung* an. | If the heating breaks, you call property management. | Haus·verwaltung=house·administration~agency managing a building for owners
e Wohnfläche,Wohnflächen = living area ~ measured in square metres and used to calculate rent | Die *Wohnfläche* beträgt fünfundsechzig Quadratmeter. | The living area is sixty-five square metres. | Wohn·fläche=living·area~usable floor space in square metres
e Einbauküche,Einbauküchen = fitted kitchen ~ German flats often lack one, so EBK in ads matters | Zum Glück hat die Wohnung eine *Einbauküche*. | Luckily the flat has a fitted kitchen. | Einbau·küche=built-in·kitchen~installed kitchen often abbreviated EBK in ads
r Müllraum,Müllräume = bin room ~ shared enclosure holding sorted waste bins | Den Schlüssel für den *Müllraum* hast du hier. | Here is the key for the bin room. | Müll·raum=waste·room~shared enclosure with separated recycling bins
e Sprechanlage,Sprechanlagen = intercom system ~ buzzer beside the flat door to let visitors in | Über die *Sprechanlage* lasse ich dich rein. | I will buzz you in on the intercom. | Sprech·anlage=speak·system~doorbell intercom and front-door buzzer
r Umzugskarton,Umzugskartons = moving box ~ sturdy cardboard box labelled by room | Jeder *Umzugskarton* ist nach Zimmer beschriftet. | Every moving box is labelled by room. | Umzugs·karton=moving·box~cardboard box packed for moving day
unmöbliert = unfurnished ~ standard for long-term German flats, often even without lamps | Fast alle Altbauwohnungen werden *unmöbliert* vermietet. | Almost all pre-war flats are rented unfurnished. | un·möbliert=un·furnished
hellhörig = having thin walls ~ used when footsteps or voices carry clearly between flats | Leider ist das Haus abends ziemlich *hellhörig*. | Unfortunately the building has quite thin walls at night. | hell·hörig=bright·hearing~describes flats where sounds travel easily
# Renting, ownership and city housing | B2
r Mietspiegel,- = rent index ~ official city overview of local rents used to check increases | Der *Mietspiegel* zeigt die ortsübliche Vergleichsmiete. | The rent index shows the typical local rent. | Miet·spiegel=rent·mirror~municipal table comparing local rent levels
e Mietpreisbremse,Mietpreisbremsen = rent brake ~ law capping new-lease rents in tight housing markets | In vielen Vierteln gilt die *Mietpreisbremse*. | The rent brake applies in many neighbourhoods. | Mietpreis·bremse=rent-price·brake~statutory cap limiting rent rises on re-letting
e Mieterhöhung,Mieterhöhungen = rent increase ~ formal written request needing legal grounds like Mietspiegel | Die schriftliche *Mieterhöhung* muss gut begründet sein. | The written rent increase must be well justified. | Miet·erhöhung=rent·increase
e Mietminderung,Mietminderungen = rent reduction ~ tenant right when serious defects go unfixed after notice | Wegen der defekten Heizung droht eine *Mietminderung*. | Because of the broken heating, a rent reduction looms. | Miet·minderung=rent·reduction
r Eigenbedarf,- = personal-use claim ~ legal ground allowing owners to move in themselves or close family | Der Vermieter kündigt die Wohnung wegen *Eigenbedarf*. | The landlord is terminating the lease for personal use. | Eigen·bedarf=own·need~strictly regulated ground for ending a lease
r Mieterschutzbund,Mieterschutzbünde = tenants association ~ member group offering legal advice on leases and bills | Wir lassen den Brief vom *Mieterschutzbund* prüfen. | We are having the tenants association check the letter. | Mieter·schutzbund=tenant·protection-league~non-profit legal advice group for renters
e Eigentumswohnung,Eigentumswohnungen = condominium ~ individually owned flat inside a shared residential block | Statt zu mieten, kaufen sie eine *Eigentumswohnung*. | Instead of renting, they are buying a condominium. | Eigentums·wohnung=ownership·flat~privately owned apartment in a shared building
s Hausgeld,- = monthly condo maintenance fee ~ paid by owners for upkeep and reserves, distinct from Nebenkosten | Zum Kredit kommt noch das monatliche *Hausgeld*. | On top of the loan comes the monthly maintenance fee. | Haus·geld=house·money~monthly HOA fee paid by condo owners
e Eigentümerversammlung,Eigentümerversammlungen = owners assembly ~ annual meeting deciding building repairs and house rules | Die nächste *Eigentümerversammlung* entscheidet über das Dach. | The next owners assembly will decide on the roof. | Eigentümer·versammlung=owners·meeting
e Nebenkostennachzahlung,Nebenkostennachzahlungen = utility back payment ~ extra sum owed if prepayments fell short | Die hohe *Nebenkostennachzahlung* hat uns sehr überrascht. | The large utility back payment really surprised us. | Nebenkosten·nachzahlung=utilities·back-payment
s Guthaben,- = credit balance ~ refund owed when annual Nebenkosten exceed actual consumption | Dieses Jahr bekommen wir ein kleines *Guthaben* zurück. | This year we are getting a small credit back. | Gut·haben=good·have~overpaid amount refunded or credited
p Betriebskosten,- = operating costs ~ statutory list of shared costs such as waste, lifts and street cleaning | Nicht alle Ausgaben zählen als umlagefähige *Betriebskosten*. | Not all expenses count as pass-through operating costs. | Betriebs·kosten=operation·costs
e Schönheitsreparatur,Schönheitsreparaturen = cosmetic repair ~ light painting or patching often disputed at move-out | Manche Klauseln zur *Schönheitsreparatur* sind unwirksam. | Some clauses on cosmetic repairs are invalid. | Schönheits·reparatur=beauty·repair~minor redecorating clause in German leases
r Schimmel,- = mould ~ frequent flashpoint in landlord disputes over heating and airing | Hinter dem Kleiderschrank hat sich *Schimmel* gebildet. | Mould has formed behind the wardrobe.
stoßlüften = to shock-ventilate ~ opening windows wide for five minutes to prevent damp and mould | Im Winter sollen wir dreimal täglich *stoßlüften*. | In winter we are supposed to shock-ventilate three times daily. | stoß·lüften=burst·air~brief cross-ventilation often advised in Hausordnung notes
e Kernsanierung,Kernsanierungen = gut renovation ~ stripping a flat back to bare walls, pipes and wiring | Vor dem Einzug erfolgte eine komplette *Kernsanierung*. | Before move-in there was a complete gut renovation. | Kern·sanierung=core·rehabilitation~deep overhaul down to the structure
r Wohnungsmangel,- = housing shortage ~ severe shortage driving long queues at city viewings | Der anhaltende *Wohnungsmangel* treibt die Preise hoch. | The ongoing housing shortage is driving prices up. | Wohnungs·mangel=housing·shortage
e Gentrifizierung,Gentrifizierungen = gentrification ~ rising rents gradually replacing long-time residents | Über die *Gentrifizierung* des Viertels wird heftig gestritten. | People argue fiercely about gentrification in the district.
r Altbau,Altbauten = pre-war building ~ prized for high ceilings and wooden floors, often less insulated | Ein sanierter *Altbau* mit hohen Decken bleibt beliebt. | A renovated pre-war building with high ceilings stays popular. | Alt·bau=old·building~typically built before 1949
r Neubau,Neubauten = new-build ~ modern insulated block, often outside older rent-cap rules | Im *Neubau* sinken die Heizkosten spürbar. | In a new-build, heating costs drop noticeably. | Neu·bau=new·building
e Dachgeschosswohnung,Dachgeschosswohnungen = attic flat ~ top-floor flat with sloped ceilings, often hot in summer | Im Sommer heizt sich die *Dachgeschosswohnung* stark auf. | In summer the attic flat heats up strongly. | Dachgeschoss·wohnung=attic-storey·flat
e Hausratversicherung,Hausratversicherungen = contents insurance ~ covers furniture and bikes against fire, water and theft | Eine gute *Hausratversicherung* lohnt sich schon für die erste Wohnung. | Good contents insurance is worth having even for a first flat. | Hausrat·versicherung=household-goods·insurance~separate from the owner's building insurance
e Staffelmiete,Staffelmieten = stepped rent ~ contract fixing annual rent increases in advance | Bei einer *Staffelmiete* steigt der Betrag planbar jährlich. | With stepped rent the amount rises predictably each year. | Staffel·miete=step·rent~lease with pre-agreed annual increases
e Indexmiete,Indexmieten = index-linked rent ~ lease tied directly to the official consumer price index | Durch die *Indexmiete* spürten wir die Inflation sofort. | With index-linked rent we felt inflation immediately. | Index·miete=index·rent
e Mängelrüge,Mängelrügen = formal defect notice ~ dated written complaint asking the landlord to fix an issue | Wir haben schriftlich eine *Mängelrüge* mit Frist geschickt. | We sent a formal defect notice with a deadline. | Mängel·rüge=defect·reprimand~written notice documenting a flat defect
e Räumungsklage,Räumungsklagen = eviction lawsuit ~ court claim required because landlords may never change locks | Erst als letzte Stufe droht eine *Räumungsklage*. | An eviction lawsuit only threatens as a last resort. | Räumungs·klage=clearance·lawsuit
r Makler,- = estate agent ~ rental broker paid by whoever commissioned them in Germany | Den *Makler* bezahlt heute meist der Vermieter selbst. | Today the landlord usually pays the estate agent.
s Bestellerprinzip,- = commissioning-party pays rule ~ rule stopping landlords shifting broker fees onto renters | Seit dem *Bestellerprinzip* sparen Mieter oft viel Geld. | Since the commissioning-party rule, tenants often save a lot. | Besteller·prinzip=orderer·principle~whoever hires the rental broker pays the fee
e Zwischenmiete,Zwischenmieten = temporary sublet ~ fixed-term stay while the main tenant travels or studies abroad | Die Wohnung ist für sechs Monate zur *Zwischenmiete* frei. | The flat is available for a six-month temporary sublet. | Zwischen·miete=between·rent
abwohnen = to wear down through living ~ normal wear a tenant does not have to replace | Alte Teppiche darf man im normalen Rahmen *abwohnen*. | Normal wear on old carpets is permitted. | ab·wohnen=off·live~everyday wear from ordinary living
sanierungsbedürftig = in need of refurbishment ~ ad label signalling major electrical, pipe or roof work | Das Haus am Eck wirkt stark *sanierungsbedürftig*. | The house on the corner looks badly in need of refurbishment. | sanierungs·bedürftig=renovation·needing
// PLACE: family
# Raising children, ageing parents and family tension | B2
e Erziehung,- = upbringing ~ how parents pass on habits, values and boundaries | Bei der *Erziehung* sind sich beide Eltern selten einig. | Both parents rarely agree completely on upbringing.
e Vorbildfunktion,Vorbildfunktionen = role-model function ~ influence adults have by living what they expect | Erwachsene unterschätzen oft ihre tägliche *Vorbildfunktion*. | Adults often underestimate their daily role-model function. | Vorbild·funktion=role-model·function
e Selbstständigkeit,- = independence ~ letting children handle age-appropriate tasks alone | Klare Aufgaben im Haushalt fördern die *Selbstständigkeit*. | Clear chores at home encourage independence. | Selbst·ständigkeit=self·standingness
e Medienzeit,Medienzeiten = screen time ~ daily family rule for phones, tablets and TV | Nach dem Abendessen ist die *Medienzeit* vorbei. | After dinner, screen time is over. | Medien·zeit=media·time
e Ganztagsschule,Ganztagsschulen = all-day school ~ school with afternoon care helping working parents | Eine *Ganztagsschule* erleichtert vielen Familien den Alltag. | An all-day school makes daily life easier for many families. | Ganztags·schule=full-day·school
e Vereinbarkeit,- = work-life balance ~ combining career demands with family caregiving | Die *Vereinbarkeit* von Beruf und Familie bleibt schwierig. | Balancing career and family remains difficult.
r Wiedereinstieg,Wiedereinstiege = return to work ~ resuming a career after parental or caregiving leave | Nach zwei Jahren plant sie den *Wiedereinstieg* in ihren Beruf. | After two years she plans her return to work. | Wieder·einstieg=again·entry
e Doppelbelastung,Doppelbelastungen = double burden ~ juggling paid work alongside unpaid care at home | Viele Eltern klagen über eine ständige *Doppelbelastung*. | Many parents complain about a constant double burden. | Doppel·belastung=double·load
e Familienzeit,Familienzeiten = family time ~ protected hours spent together free of work calls | Das Wochenende bleibt fest für *Familienzeit* reserviert. | The weekend stays firmly reserved for family time. | Familien·zeit=family·time
e Care-Arbeit,- = unpaid care work ~ everyday household and caregiving labour inside families | Unbezahlte *Care-Arbeit* bleibt oft unsichtbar im Alltag. | Unpaid care work often stays invisible in daily life.
e Patchworkfamilie,Patchworkfamilien = blended family ~ household bringing together children from prior relationships | In einer *Patchworkfamilie* brauchen Absprachen extra Geduld. | In a blended family, agreements take extra patience. | Patchwork·familie=patchwork·family
alleinerziehend = single-parenting ~ raising children alone in one household | Als sie *alleinerziehend* war, halfen die Nachbarn viel. | When she was raising the children alone, neighbours helped a lot. | allein·erziehend=alone·raising
e Pubertät,- = adolescence ~ teen years often marked by privacy and testing limits | In der *Pubertät* ziehen sich viele Jugendliche stärker zurück. | During adolescence many teenagers withdraw more strongly.
e Trotzphase,Trotzphasen = stubborn phase ~ toddler stage of loud refusals and testing boundaries | Unsere Kleine steckt gerade mitten in der *Trotzphase*. | Our little one is right in the middle of the stubborn phase. | Trotz·phase=defiance·phase
r Generationskonflikt,Generationskonflikte = generational conflict ~ clashes between age groups over values, money or lifestyle | Aus kleinen Streits entsteht manchmal ein *Generationskonflikt*. | Small arguments sometimes grow into a generational conflict. | Generations·konflikt=generation·conflict
e Pflegebedürftigkeit,- = need for long-term care ~ legal status unlocking German care-insurance support | Bei *Pflegebedürftigkeit* prüft der medizinische Dienst den Grad. | When long-term care is needed, assessors check the care level. | Pflege·bedürftigkeit=care·neediness
s Pflegeheim,Pflegeheime = nursing home ~ residential facility offering round-the-clock care | Ein gutes *Pflegeheim* in der Nähe war schwer zu finden. | A good nursing home nearby was hard to find. | Pflege·heim=care·home
r Pflegedienst,Pflegedienste = home care service ~ mobile nurses visiting older relatives at home | Morgens unterstützt der *Pflegedienst* meinen Vater im Bad. | In the morning the home care service helps my father bathe. | Pflege·dienst=care·service
e Patientenverfügung,Patientenverfügungen = living will ~ written medical instructions if a person cannot decide | Ohne *Patientenverfügung* stehen Angehörige vor schweren Entscheidungen. | Without a living will, relatives face tough decisions. | Patienten·verfügung=patient·directive
e Vorsorgevollmacht,Vorsorgevollmachten = lasting power of attorney ~ names a trusted relative to act if capacity is lost | Rechtzeitig eine *Vorsorgevollmacht* auszufüllen, erspart viel Stress. | Filling out a lasting power of attorney early saves stress. | Vorsorge·vollmacht=precaution·power-of-attorney
e Demenz,Demenzen = dementia ~ progressive loss of memory and orientation needing calm routines | Bei *Demenz* geben feste Tagesabläufe spürbar Sicherheit. | With dementia, steady daily routines give noticeable security.
e Altersarmut,- = poverty in old age ~ financial hardship when pensions fall short of costs | Viele Teilzeitjahre erhöhen leider das Risiko für *Altersarmut*. | Many years part-time unfortunately raise the risk of old-age poverty. | Alters·armut=age·poverty
e Entlastung,Entlastungen = relief ~ respite care or shared chores easing family strain | Ein Tag Tagespflege bringt spürbare *Entlastung* für alle. | One day of day-care brings noticeable relief for everyone.
r Angehörige,Angehörigen = relative (next of kin) ~ formal word used by hospitals, offices and care services | Im Notfall informiert das Krankenhaus den nächsten *Angehörigen*. | In an emergency the hospital notifies the next of kin.
r Familienrat,Familienräte = family council ~ sit-down talk settling holiday plans or caregiving duties | Am Sonntag halten wir wegen Oma einen *Familienrat* ab. | On Sunday we are holding a family council about Grandma. | Familien·rat=family·council
e Erbstreitigkeit,Erbstreitigkeiten = inheritance dispute ~ conflict over property, money or keepsakes after a death | Eine offene *Erbstreitigkeit* kann Geschwister jahrelang entzweien. | An open inheritance dispute can divide siblings for years. | Erb·streitigkeit=inheritance·dispute
e Ausgrenzung,Ausgrenzungen = exclusion ~ leaving a relative out of news, invitations or decisions | Stille *Ausgrenzung* verletzt innerhalb der Familie besonders tief. | Quiet exclusion hurts especially deeply within a family.
e Überforderung,- = feeling overwhelmed ~ common strain when balancing children and ageing parents | Wer keine Hilfe annimmt, riskiert rasch *Überforderung*. | Anyone who refuses help quickly risks feeling overwhelmed.
e Sandwich-Generation,Sandwich-Generationen = sandwich generation ~ middle-aged adults supporting both kids and ageing parents | Zur *Sandwich-Generation* zählen heute immer mehr Berufstätige. | More and more working adults belong to the sandwich generation.
r Rollenwechsel,- = role reversal ~ stage when adult children begin caring for ageing parents | Der *Rollenwechsel* zwischen Eltern und Kindern braucht Zeit. | The role reversal between parents and children takes time. | Rollen·wechsel=role·change
Grenzen setzen = to set boundaries ~ calm, honest way to protect your energy in family life | Man darf auch den eigenen Eltern *Grenzen setzen*. | You are allowed to set boundaries even with your own parents. | @boundaries to-set~Calmly stating what you can and cannot take on in a family.
sich aussprechen = to talk things through ~ honest conversation clearing built-up family tension | Nach dem Streit sollten wir *uns aussprechen* und zuhören. | After the argument we should talk things through and listen. | aus·sprechen=out·speak~honest talk aimed at clearing lingering resentment rather than winning
// PLACE: love
# Expectations, commitment and love in songs | B2 | casual
e Verbindlichkeit,- = commitment ~ serious mid-stage word, too heavy for a very first date | Nach einem halben Jahr wünscht sie sich mehr *Verbindlichkeit*. | After half a year she wants more commitment.
unverbindlich = non-committal ~ light early-dating word signalling low pressure | Lass uns erst einmal *unverbindlich* einen Kaffee trinken. | Let us just grab a casual, no-pressure coffee first. | un·verbindlich=un·binding~light and low-pressure, fine early on
e Lebensgemeinschaft,Lebensgemeinschaften = domestic partnership ~ serious long-term alternative to marriage, calm neutral tone | Auch ohne Trauschein leben sie in einer festen *Lebensgemeinschaft*. | Even without a marriage certificate they live in a committed partnership. | Lebens·gemeinschaft=life·community~serious, long-term alternative to marriage
r Ehevertrag,Eheverträge = prenuptial agreement ~ calm, practical late-stage topic before marriage | Ein *Ehevertrag* regelt Finanzen nüchtern und fair für beide. | A prenup settles finances calmly and fairly for both. | Ehe·vertrag=marriage·contract~serious adult topic once marriage is planned
sich binden = to commit ~ medium-to-strong verb once exclusivity comes up | Nach der Trennung will er *sich binden*, sobald es passt. | After the breakup he wants to commit once it feels right.
Bindungsangst haben = to fear commitment ~ mid-strength casual talk with friends or honestly after months | Vielleicht will er nicht reden, weil er *Bindungsangst hat*. | Maybe he avoids talking because he fears commitment. | @commitment-fear to-have~Mid-strength term used with friends or gently after months together.
auf einer Wellenlänge sein = to be on the same wavelength ~ light and warm, safe from a first date onwards | Wir mussten nur reden und waren *auf einer Wellenlänge*. | We only had to talk and were on the same wavelength. | @on one wavelength to-be~Light, friendly compliment safe even on a first or second date.
die Chemie stimmt = there is chemistry ~ light, upbeat phrase safe early when flirting | Schon nach zehn Minuten merkten wir, *die Chemie stimmt*. | After just ten minutes we noticed the chemistry was right. | @the chemistry agrees~Light and warm, natural right after a good first date.
es funkt = sparks are flying ~ playful and medium-light, fine early when interest feels mutual | Manchmal dauert es Wochen, bis *es funkt* zwischen zweien. | Sometimes it takes weeks before sparks fly between two people. | @it sparks~Playful everyday phrase for mutual attraction, fine early on.
zusammen alt werden = to grow old together ~ very strong and late-stage, tender or poetic in songs | Mit dir möchte ich irgendwann *zusammen alt werden*. | With you I want to grow old together someday. | @together old to-become~Very strong, late-stage promise or classic song lyric.
auf Augenhöhe = on equal footing ~ calm, mature medium-strong standard for serious dating | Eine gute Partnerschaft funktioniert auf Dauer nur *auf Augenhöhe*. | A good partnership only works long term on equal footing. | @at eye-level~Respectful, medium-strong standard once dating turns serious.
Freiraum brauchen = to need personal space ~ gentle mid-stage boundary softening tension | Sag offen, wenn du am Wochenende etwas *Freiraum brauchst*. | Say openly if you need some personal space at the weekend. | @free-space to-need~Gentle mid-stage phrase asking for air without sounding cold.
auf Abstand gehen = to pull back ~ gentle-to-serious warning sign early or mid-dating | Wenn es zu schnell geht, will er oft *auf Abstand gehen*. | When things move too fast, he often wants to pull back. | @on distance to-go~Moderate warning sign that someone needs space or is cooling off.
e Verlustangst,Verlustängste = fear of abandonment ~ deep, vulnerable late-trust word, not casual banter | Dahinter steckt oft gar keine Wut, sondern pure *Verlustangst*. | Behind it often lies no anger at all, just pure fear of loss. | Verlust·angst=loss·fear~vulnerable and serious, best saved for trusted talks
e Vertrauensbasis,- = foundation of trust ~ serious mid-to-late term after months together or after hurt | Ohne ehrliche *Vertrauensbasis* hält keine Beziehung lange durch. | Without an honest foundation of trust no relationship lasts long. | Vertrauens·basis=trust·basis~serious mid-to-late term for what keeps couples steady
ein schlechtes Bauchgefühl = a bad gut feeling ~ mild casual warning friends share from early dating on | Bei seinem plötzlichen Rückzug habe ich *ein schlechtes Bauchgefühl*. | With his sudden pullback I have a bad gut feeling. | @a bad belly-feeling~Casual, moderate warning phrase friends use from early dating onwards.
jemandem den Rücken stärken = to have someone's back ~ warm loyal phrase, medium-strong for committed partners | Gute Partner können *einem den Rücken stärken*, wenn's schwer wird. | Good partners have your back when things get hard. | @to-someone the back to-strengthen~Warm, loyal expression for committed partners and close friends.
auf sein Herz hören = to follow one's heart ~ mild hopeful advice phrase, safe early in friend chats | Hör beim Dating nicht nur auf Tipps, sondern *auf dein Herz*. | While dating, do not just listen to tips, listen to your heart. | @on one's heart to-listen~Classic gentle advice phrase, common in chats and pop songs.
nichts überstürzen = not to rush things ~ gentle, low-pressure phrase ideal in the first weeks | Wir mögen uns sehr, wollen aber *nichts überstürzen*. | We like each other a lot, but do not want to rush things. | @nothing to-rush~Gentle, reassuring line perfect during the first few weeks.
einen Schlussstrich ziehen = to draw a line under it ~ strong, final breakup phrase after a serious talk | Nach langem Hin und Her will sie *einen Schlussstrich ziehen*. | After long back and forth she wants to draw a line under it. | @a closing-line to-draw~Firm and decisive, used when ending a relationship for good.
über jemanden hinwegkommen = to get over someone ~ gentle casual advice after a breakup, warm and patient | Gib dir Zeit, du wirst *über ihn hinwegkommen*. | Give yourself time, you will get over him. | @over someone to-get-across~Everyday, kind phrase friends use during recovery after a split.
e Zweisamkeit,- = togetherness for two ~ tender, slightly poetic word for established couples | Nach der vollen Woche genießen beide die ruhige *Zweisamkeit*. | After the busy week both enjoy the quiet togetherness. | Zwei·samkeit=two·ness~tender, warm word best past the early stage
e Hingabe,- = devotion ~ very strong and literary, natural in novels and songs, intense early on | Der Roman beschreibt eine stille Liebe voller *Hingabe*. | The novel describes a quiet love full of devotion.
e Anziehungskraft,- = magnetic attraction ~ medium-strong, safe when describing chemistry or in novels | Zwischen den Hauptfiguren spürt man sofort eine starke *Anziehungskraft*. | Between the main characters you immediately feel a strong attraction. | Anziehungs·kraft=attraction·force~medium-strong word for chemistry, natural early on or in books
unerwidert = unrequited ~ tender, melancholy word common in novels, songs and honest advice | Alte Lieder erzählen oft von einer *unerwiderten* Liebe. | Old songs often tell of an unrequited love. | un·erwidert=un·returned~poetic, sad word for one-sided love
e Seelenverwandtschaft,- = soulmate bond ~ very strong and idealistic, better in songs than week one | Schon nach einer Woche von *Seelenverwandtschaft* zu reden wirkt überstürzt. | Talking of a soulmate bond after one week feels rushed. | Seelen·verwandtschaft=soul·kinship~very strong romantic claim, best for deep bonds or lyrics
r Liebesschwur,Liebesschwüre = vow of love ~ grand, theatrical phrase common in novels or playful teasing | Im Film klingt ein *Liebesschwur* im Regen natürlich großartig. | In a film a vow of love in the rain naturally sounds great. | Liebes·schwur=love·oath
r Herzschmerz,- = heartache ~ medium-strong, classic in pop lyrics and honest chats with friends | Gegen echten *Herzschmerz* hilft manchmal nur ein trauriges Lied. | Against real heartache sometimes only a sad song helps. | Herz·schmerz=heart·pain~slightly poetic pop-song staple understood warmly in casual chats
s Liebesgeständnis,Liebesgeständnisse = confession of love ~ strong milestone moment, usually weeks or months into dating | Sein unerwartetes *Liebesgeständnis* hat sie völlig überrascht. | His unexpected confession of love completely surprised her. | Liebes·geständnis=love·confession~big emotional milestone once feelings are clear
jemanden warmhalten = to string someone along ~ blunt casual warning among friends, harsh if said directly | Wenn er nie Pläne macht, will er dich nur *warmhalten*. | If he never makes plans, he only wants to string you along. | @someone to-keep-warm~Blunt warning phrase used among friends early or mid-dating.
die Luft ist raus = the spark has gone ~ casual, tired late-stage breakup phrase | Wir streiten kaum noch, aber irgendwie *ist die Luft raus*. | We barely argue anymore, yet somehow the spark has gone. | @the air is out~Casual, understated phrase for a relationship losing energy.
// PLACE: party
# Birthdays, presents and calendar holidays | A1
r Luftballon,Luftballons = balloon | An der Tür hängt ein roter *Luftballon*. | A red balloon hangs on the door. | Luft·ballon=air·balloon
e Girlande,Girlanden = garland | Wir hängen eine bunte *Girlande* ins Wohnzimmer. | We hang a colourful garland in the living room.
s Konfetti,- = confetti | Auf dem Boden liegt überall *Konfetti*. | There is confetti everywhere on the floor.
e Einladungskarte,Einladungskarten = invitation card | Heute schreibe ich die *Einladungskarte* für Oma. | Today I am writing the invitation card for Grandma. | Einladungs·karte=invitation·card
e Glückwunschkarte,Glückwunschkarten = greeting card | Kaufst du noch eine *Glückwunschkarte* für Lukas? | Are you also buying a greeting card for Lukas? | Glückwunsch·karte=congratulations·card
s Geschenkpapier,Geschenkpapiere = wrapping paper | Wo liegt das blaue *Geschenkpapier*? | Where is the blue wrapping paper? | Geschenk·papier=gift·paper
e Schleife,Schleifen = ribbon bow | Auf dem Paket sitzt eine goldene *Schleife*. | A golden ribbon bow sits on the parcel.
e Luftschlange,Luftschlangen = paper streamer | Auf dem Tisch liegt eine lange bunte *Luftschlange*. | A long colourful paper streamer lies on the table. | Luft·schlange=air·snake
r Partyhut,Partyhüte = party hat | Alle Gäste tragen heute einen lustigen *Partyhut*. | All the guests are wearing a funny party hat today. | Party·hut=party·hat
e Partydeko,- = party decorations ~ casual short form of Partydekoration | Lukas holt morgen die *Partydeko* aus dem Keller. | Lukas is getting the party decorations from the cellar tomorrow. | Party·deko=party·decor
auspusten = to blow out ~ like candles on a birthday cake | Wünsch dir etwas und dann *auspusten*! | Make a wish and then blow them out! | aus·pusten=out·blow
s Geburtstagsfest,Geburtstagsfeste = birthday party | Am Samstag feiern wir ein kleines *Geburtstagsfest*. | On Saturday we are having a small birthday party. | Geburtstags·fest=birthday·festival
s Geburtstagsgeschenk,Geburtstagsgeschenke = birthday present | Das Fahrrad ist ein tolles *Geburtstagsgeschenk*. | The bicycle is a great birthday present. | Geburtstags·geschenk=birthday·gift
r Geburtstagswunsch,Geburtstagswünsche = birthday wish | Mein größter *Geburtstagswunsch* ist ein Hund. | My biggest birthday wish is a dog. | Geburtstags·wunsch=birthday·wish
r Sektempfang,Sektempfänge = champagne reception | Die Feier beginnt mit einem kurzen *Sektempfang*. | The celebration starts with a short champagne reception. | Sekt·empfang=sparkling-wine·reception
r Advent,- = Advent ~ four weeks leading up to Christmas | Im *Advent* trinken viele gern warmen Tee. | During Advent many people like drinking warm tea.
r Nikolaustag,Nikolaustage = St Nicholas Day ~ 6 December, boots left out for small treats | Am *Nikolaustag* stehen Schokolade und Nüsse im Stiefel. | On St Nicholas Day chocolate and nuts sit in the boot. | Nikolaus·tag=Nicholas·day
e Wunderkerze,Wunderkerzen = sparkler ~ held at New Year's Eve or birthdays | Um Mitternacht halten wir eine helle *Wunderkerze*. | At midnight we hold a bright sparkler. | Wunder·kerze=wonder·candle
r Ostersonntag,Ostersonntage = Easter Sunday | Am *Ostersonntag* frühstücken wir mit der Familie. | On Easter Sunday we have breakfast with the family. | Oster·sonntag=Easter·Sunday
s Osterei,Ostereier = Easter egg | Im Garten liegt noch ein blaues *Osterei*. | There is still a blue Easter egg in the garden. | Oster·ei=Easter·egg
Pfingsten = Pentecost (Whitsun) ~ spring public holiday in May or June | An *Pfingsten* fahren viele Freunde aufs Land. | At Pentecost many friends drive to the countryside.
r Rosenmontag,Rosenmontage = Rose Monday ~ biggest carnival parade day in the Rhineland | Am *Rosenmontag* sind die Straßen voller Menschen. | On Rose Monday the streets are full of people. | Rosen·montag=rose·Monday
r Maibaum,Maibäume = maypole ~ tall decorated pole raised on 1 May in villages | Auf dem Dorfplatz steht ein hoher *Maibaum*. | A tall maypole stands on the village square. | Mai·baum=May·tree
s Oktoberfest,Oktoberfeste = Oktoberfest ~ famous Munich folk festival starting in September | Das *Oktoberfest* beginnt jedes Jahr im September. | Oktoberfest starts in September every year. | Oktober·fest=October·festival
r Martinstag,Martinstage = St Martin's Day ~ 11 November, celebrated with children's lantern walks | Am *Martinstag* singen die Kinder mit Laternen. | On St Martin's Day the children sing with lanterns. | Martins·tag=Martin's·day
r Ostermontag,Ostermontage = Easter Monday ~ spring public holiday in Germany | Am *Ostermontag* besuchen wir unsere Tante im Dorf. | On Easter Monday we visit our aunt in the village. | Oster·montag=Easter·Monday
r Muttertag,Muttertage = Mother's Day ~ second Sunday in May in Germany | Zum *Muttertag* backen wir einen Kuchen. | For Mother's Day we bake a cake. | Mutter·tag=mother·day
r Vatertag,Vatertage = Father's Day ~ Ascension Day in Germany, often celebrated outdoors | Am *Vatertag* machen viele Gruppen einen Ausflug. | On Father's Day many groups go on an outing. | Vater·tag=father·day
Tag der Arbeit = Labour Day ~ 1 May public holiday | Der erste Mai ist der *Tag der Arbeit*. | The first of May is Labour Day. | @day of work~Public holiday on 1 May, often with maypoles and rallies.
frohes neues Jahr = Happy New Year | Um Mitternacht rufen alle *frohes neues Jahr*! | At midnight everyone shouts Happy New Year! | @happy new year~Said right after midnight on 1 January and in the first week.
alles Gute = all the best | Ich wünsche dir von Herzen *alles Gute*! | I wish you all the best from the heart! | @all good~Short warm wish for birthdays, exams or new starts.
r Geburtstagskuchen,- = birthday cake | Oma backt heute einen großen *Geburtstagskuchen* mit Beeren. | Grandma is baking a big birthday cake with berries today. | Geburtstags·kuchen=birthday·cake
# Regional festivals, customs and party planning | B1
r Fasching,- = carnival (southern name) ~ word used mainly in Bavaria and Austria | In München nennt man die tolle Zeit *Fasching*. | In Munich people call the wild season Fasching.
e Fastnacht,- = carnival (western/southwestern name) ~ traditional name in Mainz and Baden | In Mainz feiern die Vereine traditionell *Fastnacht*. | In Mainz the clubs traditionally celebrate Fastnacht. | Fast·nacht=fast·night~eve before Lent begins
fünfte Jahreszeit = fifth season ~ nickname for carnival from 11 November to Ash Wednesday | Im Rheinland beginnt im November die *fünfte Jahreszeit*. | In the Rhineland the fifth season begins in November. | @fifth season~Carnival nickname used along the Rhine and in Mainz.
r Karnevalsumzug,Karnevalsumzüge = carnival parade ~ decorated floats throwing sweets to crowds | Wegen des *Karnevalsumzugs* sind viele Straßen gesperrt. | Because of the carnival parade many streets are closed. | Karnevals·umzug=carnival·parade
p Kamelle,- = sweets thrown at carnival ~ Rhineland dialect word shouted during parades | Die Kinder sammeln lachend eine Tasche voller *Kamelle*. | The children laughingly gather a bag full of carnival sweets.
s Dirndl,- = traditional Bavarian dress ~ worn at Oktoberfest and folk festivals | Sie trägt zur Kirchweih ein schlichtes *Dirndl*. | She wears a simple dirndl to the local fair.
e Lederhose,Lederhosen = leather shorts ~ traditional Alpine festival wear, often worn in summer fairs | Auf dem Fest sieht man fast jeden in *Lederhose*. | At the festival you see nearly everyone in leather shorts. | Leder·hose=leather·trousers
e Tracht,Trachten = regional traditional costume ~ style varies sharply between valleys and regions | Jede Region pflegt ihre eigene alte *Tracht*. | Every region keeps up its own old traditional costume.
s Bierzelt,Bierzelte = beer tent ~ huge festival hall with wooden benches and brass music | Im *Bierzelt* spielt die Blaskapelle bis spät abends. | In the beer tent the brass band plays until late evening. | Bier·zelt=beer·tent
e Wiesn,- = Oktoberfest nickname ~ Bavarian shorthand from Theresienwiese, the Munich grounds | Ohne Reservierung findest du auf der *Wiesn* kaum Plätze. | Without a reservation you barely find seats at Oktoberfest.
s Lebkuchenherz,Lebkuchenherzen = gingerbread heart ~ iced heart worn around the neck at funfairs | Auf dem Heimweg kauft Lukas ein *Lebkuchenherz*. | On the way home Lukas buys a gingerbread heart. | Lebkuchen·herz=gingerbread·heart
e Kirmes,Kirmessen = local funfair ~ travelling rides and stalls, called Kirchweih or Dult in the south | Auf der *Kirmes* riecht es nach gebrannten Mandeln. | At the funfair it smells of roasted almonds.
s Volksfest,Volksfeste = folk festival ~ regional fair with rides, food stalls and music tents | Jedes Jahr zieht das *Volksfest* tausende Besucher an. | Every year the folk festival attracts thousands of visitors. | Volks·fest=people's·festival
s Weinfest,Weinfeste = wine festival ~ late-summer celebration in German wine regions | Im September treffen wir uns auf dem *Weinfest*. | In September we meet at the wine festival. | Wein·fest=wine·festival
s Schützenfest,Schützenfeste = marksmen's festival ~ town fair with parades and brass bands in northern Germany | Das *Schützenfest* dauert im Dorf das ganze Wochenende. | The marksmen's festival lasts all weekend in the village. | Schützen·fest=marksmen's·festival
r Laternenumzug,Laternenumzüge = lantern parade ~ children walking at dusk on St Martin's Day | Beim *Laternenumzug* basteln die Kinder vorher eigene Lichter. | For the lantern parade children craft their own lights beforehand. | Laternen·umzug=lantern·parade
r Adventskranz,Adventskränze = Advent wreath ~ evergreen wreath with four candles lit Sunday by Sunday | Am ersten Sonntag zünden wir den *Adventskranz* an. | On the first Sunday we light the Advent wreath. | Advents·kranz=Advent·wreath
s Christkind,- = Christ Child ~ traditional gift-bringer in southern Germany and Austria | Im Süden bringt traditionell das *Christkind* die Geschenke. | In the south the Christ Child traditionally brings the presents. | Christ·kind=Christ·child
Tanz in den Mai = May Eve dance ~ party on 30 April welcoming spring | Gehst du dieses Jahr zum *Tanz in den Mai*? | Are you going to the May Eve dance this year? | @dance into the May~Popular party night on 30 April welcoming spring.
r Brauch,Bräuche = custom ~ traditional practice kept alive in a village or region | Dieser alte *Brauch* stammt noch aus dem Mittelalter. | This old custom still dates back to the Middle Ages.
r Gastgeber,- = host | Der *Gastgeber* begrüßt alle persönlich an der Tür. | The host greets everyone personally at the door. | Gast·geber=guest·giver
e Einweihungsparty,Einweihungspartys = housewarming party ~ guests often bring bread and salt for luck | Zur *Einweihungsparty* bringen wir Brot und Salz mit. | We are bringing bread and salt to the housewarming party. | Einweihungs·party=inauguration·party
e Motto-Party,Motto-Partys = themed party | Alle kamen zur *Motto-Party* in Kleidung der Neunziger. | Everyone came to the themed party in nineties clothes. | Motto-·Party=theme·party
s Buffet,Buffets = buffet ~ self-service table so the host can join guests | Beim *Buffet* findet jeder schnell etwas Passendes. | At the buffet everyone quickly finds something suitable.
e Mitbringparty,Mitbringpartys = potluck party ~ each guest contributes one dish or drink | Aus Zeitgründen machen wir diesmal eine *Mitbringparty*. | To save time we are having a potluck party this time. | Mitbring·party=bring-along·party
e Getränkekiste,Getränkekisten = drinks crate ~ deposit crate bought at a drinks shop (Getränkemarkt) | Kannst du noch eine *Getränkekiste* ins Auto heben? | Can you lift one more drinks crate into the car? | Getränke·kiste=drinks·crate
e Dekoration,Dekorationen = decoration | Die *Dekoration* aus Papier wirkt schlicht und freundlich. | The paper decoration looks simple and welcoming.
r Programmpunkt,Programmpunkte = schedule item ~ planned game, song or speech during a party | Unser letzter *Programmpunkt* ist ein kurzes Quiz. | Our last schedule item is a short quiz. | Programm·punkt=programme·point
r Polterabend,Polterabende = pre-wedding plate-smashing night ~ guests smash old porcelain for luck, never glass | Beim *Polterabend* fegt das Paar die Scherben zusammen. | At the Polterabend the couple sweeps up the shards together. | Polter·abend=rattle·evening~porcelain is broken for good luck before the wedding
e Lichterkette,Lichterketten = string of fairy lights ~ staple at Christmas markets and garden parties | Die *Lichterkette* im Hof macht sofort gute Stimmung. | The fairy lights in the courtyard create an instant mood. | Lichter·kette=lights·chain
e Blaskapelle,Blaskapellen = brass band ~ traditional band playing at parades, maypoles and tents | Auf dem Marktplatz spielt eine fröhliche *Blaskapelle* alte Lieder. | On the market square a cheerful brass band plays old songs. | Blas·kapelle=blow·band
# Speeches, public holidays and tradition versus commerce | B2
e Ansprache,Ansprachen = formal address ~ shorter and more ceremonial than a lecture | Vor dem Essen hielt die Bürgermeisterin eine kurze *Ansprache*. | Before dinner the mayor gave a short formal address.
r Trinkspruch,Trinksprüche = toast ~ brief wish spoken while glasses are raised | Sein witziger *Trinkspruch* brachte den ganzen Tisch zum Lachen. | His witty toast made the whole table laugh. | Trink·spruch=drink·saying
e Laudatio,Laudatios = tribute speech ~ formal speech praising someone at an anniversary or award | Die *Laudatio* auf die Jubilarin dauerte genau fünf Minuten. | The tribute speech for the honouree lasted five minutes.
e Dankesrede,Dankesreden = thank-you speech | In ihrer *Dankesrede* vergaß sie niemanden im Team. | In her thank-you speech she forgot nobody on the team. | Dankes·rede=thanks·speech
das Wort ergreifen = to take the floor ~ polite signal opening a toast or speech | Nach dem zweiten Gang wollte der Großvater *das Wort ergreifen*. | After the second course Grandfather wanted to take the floor. | @the word to-seize~Formal opening before giving a toast or speech.
ein Glas erheben = to raise a glass ~ ceremonial phrase ending a toast | Wollen wir gemeinsam *ein Glas erheben* und anstoßen? | Shall we raise a glass together and make a toast? | @a glass to-raise~Ceremonial closing phrase before clinking glasses.
s Jubiläum,Jubiläen = milestone anniversary ~ e.g. 25 or 50 years of a club, town or marriage | Unser Verein feiert im Juni sein hundertjähriges *Jubiläum*. | Our club celebrates its hundredth anniversary in June.
e Silberhochzeit,Silberhochzeiten = silver wedding anniversary ~ 25 years of marriage | Zur *Silberhochzeit* luden sie nur alte Wegbegleiter ein. | For their silver wedding anniversary they invited only old friends. | Silber·hochzeit=silver·wedding
Goldene Hochzeit = golden wedding anniversary ~ 50 years of marriage | Nächstes Jahr feiern meine Großeltern ihre *Goldene Hochzeit*. | Next year my grandparents celebrate their golden wedding anniversary. | @golden wedding~Celebration marking fifty years of marriage.
Tag der Deutschen Einheit = Day of German Unity ~ 3 October national holiday marking reunification in 1990 | Am dritten Oktober ist der *Tag der Deutschen Einheit*. | The third of October is the Day of German Unity. | @day of-the German unity~National holiday marking German reunification in 1990.
Buß- und Bettag = Day of Repentance and Prayer ~ public holiday today only in Saxony | Der *Buß- und Bettag* ist heute nur in Sachsen frei. | Today the Day of Repentance and Prayer is only off in Saxony. | @repentance- and prayer-day~Protestant holiday kept as a day off only in Saxony since 1995.
r Reformationstag,Reformationstage = Reformation Day ~ 31 October holiday in several northern and eastern states | Der *Reformationstag* erinnert an das Jahr 1517. | Reformation Day commemorates the year 1517. | Reformations·tag=Reformation·day
Allerheiligen = All Saints' Day ~ 1 November public holiday in mainly Catholic states | An *Allerheiligen* besuchen viele Familien die Friedhöfe. | On All Saints' Day many families visit the cemeteries. | Aller·heiligen=all·saints~quiet holiday on 1 November with dancing bans in some states
r Volkstrauertag,Volkstrauertage = People's Day of Mourning ~ November remembrance day with silent ceremonies | Am *Volkstrauertag* legen Städte Kränze an Gedenkstätten nieder. | On the Day of Mourning cities lay wreaths at memorials. | Volks·trauertag=people's·mourning-day
r Totensonntag,Totensonntage = Sunday of the Dead ~ solemn Protestant remembrance Sunday in late November | Der *Totensonntag* gilt als ruhiger Sonntag vor dem Advent. | Sunday of the Dead is a quiet Sunday before Advent. | Toten·sonntag=dead·Sunday
stiller Feiertag = quiet holiday ~ legally restricts loud music and dancing under state law | Karfreitag ist in allen Bundesländern ein *stiller Feiertag*. | Good Friday is a quiet holiday in every German state. | @quiet holiday~Holiday subject to dancing bans (Tanzverbot) under state laws.
s Tanzverbot,Tanzverbote = dancing ban ~ legal curb on club nights during quiet holidays | Das *Tanzverbot* sorgt jedes Frühjahr für neue Debatten. | The dancing ban sparks fresh debates every spring. | Tanz·verbot=dance·ban
r Brückentag,Brückentage = bridge day ~ weekday linking a holiday to the weekend | Viele nutzen den *Brückentag* für ein langes Wochenende. | Many use the bridge day for a long weekend. | Brücken·tag=bridge·day~weekday between a holiday and weekend
r Karfreitag,Karfreitage = Good Friday ~ spring quiet holiday with strict public-event rules | Am *Karfreitag* bleiben die meisten Clubs geschlossen. | On Good Friday most clubs stay closed. | Kar·freitag=mourning·Friday~from Old High German kara meaning grief
Christi Himmelfahrt = Ascension Day ~ Thursday holiday 40 days after Easter | An *Christi Himmelfahrt* ist in Deutschland stets Donnerstag. | Ascension Day always falls on a Thursday in Germany. | @Christ's heaven-journey~Public holiday falling forty days after Easter.
r Fronleichnam,- = Corpus Christi ~ public holiday in Catholic German states and Austria | In Köln ist *Fronleichnam* ein gesetzlicher Feiertag. | In Cologne Corpus Christi is a public holiday.
e Kommerzialisierung,- = commercialisation ~ debate over turning holidays into pure shopping seasons | Viele kritisieren die zunehmende *Kommerzialisierung* des Weihnachtsfests. | Many criticise the growing commercialisation of Christmas.
r Kaufrausch,- = shopping frenzy ~ peak December rush ahead of Christmas Eve | Der hektische *Kaufrausch* nimmt jedes Jahr früher zu. | The hectic shopping frenzy starts earlier every year. | Kauf·rausch=buying·rush
r Konsumzwang,- = pressure to consume ~ social pressure to spend heavily on gifts | Ein Fest ohne *Konsumzwang* wirkt deutlich entspannter. | A celebration without pressure to consume feels much more relaxed. | Konsum·zwang=consumption·pressure
e Besinnlichkeit,- = quiet contemplation ~ reflective Advent mood contrasted with busy shops | Zwischen Terminen geht die echte *Besinnlichkeit* schnell verloren. | Between appointments true quiet contemplation gets lost quickly.
r Brauchtumsverein,Brauchtumsvereine = heritage club ~ local group keeping parades, costumes and maypoles alive | Ohne den *Brauchtumsverein* gäbe es keinen Maibaum mehr. | Without the heritage club there would be no maypole left. | Brauchtums·verein=custom·club
e Ursprungsgeschichte,Ursprungsgeschichten = origin story ~ historical or religious root behind a custom | Kaum jemand kennt die genaue *Ursprungsgeschichte* des Festes. | Hardly anyone knows the exact origin story of the festival. | Ursprungs·geschichte=origin·story
s Erntedankfest,Erntedankfeste = harvest festival ~ autumn celebration giving thanks for the year's crop | Zum *Erntedankfest* schmückt das Dorf den Altar mit Äpfeln. | For the harvest festival the village decorates the altar with apples. | Erntedank·fest=harvest-thanks·festival
e Walpurgisnacht,Walpurgisnächte = Walpurgis Night ~ 30 April bonfire and folklore night, famous in the Harz | Im Harz lockt die *Walpurgisnacht* jedes Jahr viele Gäste an. | In the Harz, Walpurgis Night draws many visitors every year. | Walpurgis·nacht=Walpurgis·night
r Feiertagszuschlag,Feiertagszuschläge = holiday pay supplement ~ extra wages for working on public holidays | Kellner erhalten an Weihnachten oft einen *Feiertagszuschlag*. | Waiters often receive a holiday pay supplement at Christmas. | Feiertags·zuschlag=holiday·surcharge
festlich geschmückt = festively decorated | Der ganze Marktplatz ist im Dezember *festlich geschmückt*. | The entire market square is festively decorated in December. | @festively decorated~Standard phrase for squares, streets or Christmas markets.
im kleinen Kreis = in a small circle ~ celebrating privately with close family or friends | Den runden Geburtstag feiern sie lieber *im kleinen Kreis*. | They prefer to celebrate the milestone birthday in a small circle. | @in-the small circle~Used for modest private birthdays, weddings or anniversaries.
// PLACE: build
# Building parts, styles and public space | B2
r Grundriss,Grundrisse = floor plan ~ top-down drawing showing rooms, walls and openings | Auf dem *Grundriss* erkennt man sofort die klugen Laufwege. | On the floor plan you immediately spot the smart walkways. | Grund·riss=ground·plan
r Querschnitt,Querschnitte = cross-section ~ vertical cut showing ceiling heights and floor levels | Der *Querschnitt* zeigt die hohe Galerie über dem Hof. | The cross-section shows the tall gallery above the courtyard. | Quer·schnitt=cross·cut
s Modell,Modelle = scale model ~ miniature version of a building displayed in the window | Im Schaufenster steht ein kleines *Modell* unseres Rathauses. | In the shop window stands a small scale model of our town hall.
e Skizze,Skizzen = quick sketch | Die Architektin erklärt ihre Idee anhand einer *Skizze*. | The architect explains her idea using a sketch.
r Giebel,- = gable ~ triangular wall top beneath a pitched roof | Der weiße *Giebel* prägt die ganze schmale Gasse. | The white gable defines the entire narrow alley.
e Gaube,Gauben = dormer window ~ small window projecting out from a sloped roof | Eine breite *Gaube* bringt deutlich mehr Tageslicht ins Dach. | A wide dormer brings noticeably more daylight into the attic.
e Traufe,Traufen = eaves ~ lower roof edge carrying rainwater to the gutter | Das Regenwasser tropft laut von der *Traufe*. | The rainwater drips loudly from the eaves.
r Erker,- = bay window ~ enclosed projection extending outward from a facade | Vom sonnigen *Erker* überblickt man den ganzen Marktplatz. | From the sunny bay window you overlook the whole market square.
e Säule,Säulen = column ~ round load-bearing pillar supporting an arch or roof | Vier schlanke *Säulen* tragen das Vordach des Eingangs. | Four slender columns support the entrance canopy.
r Pfeiler,- = pier (pillar) ~ rectangular or massive load-bearing support | Der mittlere *Pfeiler* hält das Gewicht der Brücke. | The central pier bears the weight of the bridge.
r Bogen,Bögen = arch ~ curved span above a doorway, window or bridge | Über dem Tor spannt sich ein weiter *Bogen* aus Sandstein. | Above the gate stretches a wide sandstone arch.
s Gewölbe,- = vault ~ arched ceiling typical of historic cellars and halls | Im alten *Gewölbe* bleibt es selbst im Juli kühl. | In the old vault it stays cool even in July.
r Arkadengang,Arkadengänge = arcade walkway ~ covered row of arches shielding walkers from rain | Bei Regen gehen wir trocken unter dem *Arkadengang*. | In the rain we walk dry beneath the arcade walkway. | Arkaden·gang=arcade·corridor
r Innenhof,Innenhöfe = inner courtyard ~ sheltered open space inside a block of buildings | Der ruhige *Innenhof* wirkt wie eine grüne Oase. | The quiet inner courtyard feels like a green oasis. | Innen·hof=inner·courtyard
r Vorplatz,Vorplätze = forecourt ~ open square framing a building's main entrance | Der breite *Vorplatz* lädt Besucher zum Verweilen ein. | The wide forecourt invites visitors to linger. | Vor·platz=front·square
e Dachterrasse,Dachterrassen = rooftop terrace | Von der *Dachterrasse* aus sieht man alle Kirchtürme. | From the rooftop terrace you can see all the church spires. | Dach·terrasse=roof·terrace
s Geländer,- = railing ~ handrail securing stairs, galleries or balconies | Aus Sicherheitsgründen muss das *Geländer* höher sein. | For safety reasons the railing has to be higher.
tragende Wand = load-bearing wall ~ cannot be knocked down without structural engineering | Eine *tragende Wand* darf man niemals einfach entfernen. | You must never simply remove a load-bearing wall. | @load-bearing wall~Structural wall carrying floor or roof loads downward.
r Stuck,- = stucco plasterwork ~ decorative relief ceilings prized in Altbau flats | Handwerker haben den historischen *Stuck* sorgfältig erneuert. | Craftsmen carefully restored the historic stucco plasterwork.
s Fachwerk,Fachwerke = half-timbered framing ~ wood-beam frame filled with plaster or brick | Das restaurierte *Fachwerk* stammt aus dem siebzehnten Jahrhundert. | The restored half-timbered frame dates from the seventeenth century. | Fach·werk=bay·work
e Gotik,- = Gothic style ~ pointed arches, ribbed vaults and soaring stained glass | Die Spitzbögen verraten sofort die Zeit der *Gotik*. | The pointed arches immediately reveal the Gothic period.
r Barock,- = Baroque style ~ curved geometry, dramatic light and rich ornament | Typisch für den *Barock* sind geschwungene Treppenanlagen. | Sweeping staircases are typical of the Baroque.
r Jugendstil,- = Art Nouveau ~ floral ornament and crafted ironwork around 1900 | Das Treppenhaus zeigt wunderbare Details des *Jugendstils*. | The stairwell shows wonderful Art Nouveau details. | Jugend·stil=youth·style~named after the Munich magazine Die Jugend
r Klassizismus,- = Neoclassicism ~ calm symmetry and temple-inspired columns | Der *Klassizismus* setzt bewusst auf strenge Symmetrie. | Neoclassicism deliberately relies on strict symmetry.
r Brutalismus,- = Brutalism ~ raw exposed concrete and bold sculptural volumes | Über den *Brutalismus* der Sechziger streiten Bürger noch heute. | Residents still debate sixties Brutalism today.
e Symmetrie,Symmetrien = symmetry | Die klare *Symmetrie* verleiht dem Rathaus große Ruhe. | The clear symmetry gives the town hall great calm.
e Proportion,Proportionen = proportion ~ ratio linking wall height, width and window rhythm | Jede *Proportion* der Fassade folgt einem klaren Raster. | Every proportion of the facade follows a clear grid.
e Blickachse,Blickachsen = sightline ~ planned visual corridor framing a landmark or park | Die neue Allee betont die historische *Blickachse* zum Turm. | The new avenue highlights the historic sightline to the tower. | Blick·achse=gaze·axis
e Aufenthaltsqualität,- = liveability of a space ~ how inviting a square feels to stop and sit | Mehr Bänke und Schatten erhöhen sofort die *Aufenthaltsqualität*. | More benches and shade immediately raise the space's liveability. | Aufenthalts·qualität=stay·quality
e Blockrandbebauung,Blockrandbebauungen = perimeter block layout ~ classic European block framing streets with courtyards | Eine dichte *Blockrandbebauung* schirmt den Hof vor Verkehrslärm ab. | A dense perimeter block shields the courtyard from traffic noise. | Blockrand·bebauung=block-edge·building
großzügig geschnitten = generously proportioned ~ describes airy, well-laid-out rooms | Alle drei Zimmer wirken hell und *großzügig geschnitten*. | All three rooms feel bright and generously proportioned. | @generously cut~Used by architects and flat hunters for spacious layouts.
denkmalgeschützt = heritage-listed ~ legally protected against unapproved alterations | Wegen der *denkmalgeschützten* Fenster braucht man eine Erlaubnis. | Because of the heritage-listed windows you need a permit. | denkmal·geschützt=monument·protected
# Bauhaus, sustainability and defending a design | C1
e Formensprache,- = formal language ~ coherent vocabulary of shapes, materials and details | Der Entwurf entwickelt eine eigenständige, ruhige *Formensprache*. | The design develops a distinct, calm formal language. | Formen·sprache=forms·language
r Funktionalismus,- = functionalism ~ principle that layout and form serve everyday use | Der *Funktionalismus* stellt den Nutzen klar vor Dekor. | Functionalism places utility clearly before ornament.
e Materialgerechtigkeit,- = truth to materials ~ Bauhaus ideal revealing honest steel, timber or concrete | *Materialgerechtigkeit* verbietet es, Beton wie Holz anzumalen. | Truth to materials forbids painting concrete to look like wood. | Material·gerechtigkeit=material·justice
s Gesamtkunstwerk,Gesamtkunstwerke = total work of art ~ uniting architecture, light, furniture and graphics | Das Bauhaus dachte Gebäude oft als *Gesamtkunstwerk*. | The Bauhaus often conceived buildings as a total work of art. | Gesamt·kunstwerk=whole·artwork
e Sachlichkeit,- = objectivity ~ Neue Sachlichkeit movement favouring clarity over ornament | Die neue *Sachlichkeit* prägte ganze Wohnsiedlungen der Weimarer Zeit. | The New Objectivity shaped whole housing estates of the Weimar era.
e Vorhangfassade,Vorhangfassaden = curtain wall ~ non-load-bearing glass skin suspended from a frame | Eine gläserne *Vorhangfassade* trägt keinerlei Lasten des Hauses. | A glass curtain wall carries none of the building's loads. | Vorhang·fassade=curtain·facade
r Sichtbeton,- = fair-faced concrete ~ poured concrete left visibly exposed as final finish | Unverputzter *Sichtbeton* verzeiht bei der Schalung keinen Fehler. | Unplastered fair-faced concrete forgives no formwork mistake. | Sicht·beton=sight·concrete
e Lichtführung,- = handling of daylight ~ guiding natural light deep into interiors | Durchdachte *Lichtführung* spart Strom und verändert jede Raumstimmung. | Thoughtful daylighting saves power and transforms every room's mood. | Licht·führung=light·guidance
e Nutzungsoffenheit,- = adaptability of use ~ flexible plans allowing rooms to shift function over decades | Hohe *Nutzungsoffenheit* verlängert die Lebensdauer eines Hauses erheblich. | High adaptability of use extends a building's lifespan substantially. | Nutzungs·offenheit=use·openness
e Nachverdichtung,Nachverdichtungen = urban densification ~ adding storeys or infill sites instead of sprawl | Kluge *Nachverdichtung* schont wertvolle Flächen am Stadtrand. | Smart urban densification spares valuable land on the city edge. | Nach·verdichtung=after·compacting
e Bodenversiegelung,- = soil sealing ~ covering earth with concrete or asphalt, causing runoff | Zunehmende *Bodenversiegelung* verschärft die Gefahr lokaler Überflutungen. | Increasing soil sealing worsens the risk of local flooding. | Boden·versiegelung=soil·sealing
e Schwammstadt,Schwammstädte = sponge city ~ design absorbing rainwater in parks, roofs and permeable paths | Das Konzept der *Schwammstadt* kühlt Viertel in heißen Sommern. | The sponge city concept cools districts during hot summers. | Schwamm·stadt=sponge·city
graue Energie = embodied energy ~ hidden energy spent producing and transporting materials | Jeder Abriss verschwendet enorme Mengen an *grauer Energie*. | Every demolition wastes enormous amounts of embodied energy. | @grey energy~Energy embedded in materials before a building is even occupied.
e Kreislaufarchitektur,- = circular architecture ~ designing components for dismantling and reuse | *Kreislaufarchitektur* begreift Gebäude als temporäre Rohstofflager. | Circular architecture treats buildings as temporary material banks. | Kreislauf·architektur=cycle·architecture
r Holzhybridbau,Holzhybridbauten = timber-hybrid construction ~ combining engineered timber frames with concrete cores | Beim *Holzhybridbau* ergänzen sich Ökologie und Brandschutz sinnvoll. | In timber-hybrid building, ecology and fire safety complement each other. | Holzhybrid·bau=wood-hybrid·build
r Rückbau,- = selective deconstruction ~ dismantling piece by piece to salvage materials | Ein sauberer *Rückbau* trennt Stahl, Holz und Ziegel sortenrein. | Clean selective deconstruction separates steel, wood and brick cleanly. | Rück·bau=back·build
r Abriss,Abrisse = demolition ~ increasingly challenged when existing structures remain sound | Gegen den geplanten *Abriss* der Halle regt sich Protest. | Protest is growing against the planned demolition of the hall. | Ab·riss=off·tear
e Bestandserhaltung,- = preservation of existing stock ~ repairing and adapting older structures first | Aus Klimaschutzgründen hat die *Bestandserhaltung* klaren Vorrang. | For climate reasons, preserving existing stock takes clear priority. | Bestands·erhaltung=stock·preservation
r Bestandsschutz,- = grandfathering protection ~ legal right keeping compliant older structures standing | Der alte Anbau genießt bislang gesetzlichen *Bestandsschutz*. | The old extension currently enjoys statutory grandfathering protection. | Bestands·schutz=stock·protection
e Denkmalschutzauflage,Denkmalschutzauflagen = heritage restriction ~ binding rule covering windows, mortar or roof tiles | Jede strenge *Denkmalschutzauflage* erfordert viel Abstimmung im Vorfeld. | Every strict heritage restriction requires extensive coordination upfront. | Denkmalschutz·auflage=heritage-protection·condition
e Bausubstanz,- = building fabric ~ structural condition of walls, beams and foundations | Zuerst begutachten wir die historische *Bausubstanz* bis ins Detail. | First we assess the historic building fabric in detail. | Bau·substanz=build·substance
e Ensemblewirkung,- = ensemble effect ~ how a new building harmonises with historic neighbours | Der Neubau darf die feine *Ensemblewirkung* nicht stören. | The new-build must not disturb the delicate ensemble effect. | Ensemble·wirkung=ensemble·effect
e Kubatur,Kubaturen = building massing ~ outer volume and silhouette independent of facade ornament | Die abgestufte *Kubatur* nimmt die Traufhöhe der Nachbarn auf. | The stepped massing picks up the neighbours' eaves height.
e Erschließung,Erschließungen = circulation and access ~ how paths, stairs and lifts connect rooms to the street | Eine kurze *Erschließung* vermeidet unnötig dunkle Flure. | Compact circulation avoids unnecessarily dark corridors.
e Parzelle,Parzellen = plot of land ~ exact surveyed site boundary governing what may be built | Die schmale *Parzelle* verlangte einen besonders präzisen Entwurf. | The narrow plot demanded an especially precise design.
e Barrierefreiheit,- = step-free accessibility ~ inclusive layout for wheelchairs, prams and older residents | Echte *Barrierefreiheit* bedenkt Akustik und Kontraste gleich mit. | True accessibility also considers acoustics and visual contrast. | Barriere·freiheit=barrier·freedom
s Passivhaus,Passivhäuser = passive house ~ ultra-insulated building needing almost no active heating | Das zertifizierte *Passivhaus* nutzt sogar Abwärme und Sonne. | The certified passive house even uses waste heat and sunlight. | Passiv·haus=passive·house
e Statik,- = structural engineering ~ calculations guiding loads safely to foundations | Eine Änderung der Decke setzt stets neue *Statik* voraus. | Altering a ceiling always requires new structural calculations.
e Aufstockung,Aufstockungen = adding extra storeys ~ popular city method creating flats atop existing roofs | Eine leichte *Aufstockung* in Holz schafft schnell neuen Wohnraum. | A light timber storey addition quickly creates new housing. | Auf·stockung=up·storey-adding
sich in den Kontext einfügen = to fit into its context ~ classic jury defence showing respect for surroundings | Der ruhige Baukörper soll *sich in den Kontext einfügen*. | The calm building volume is meant to fit into its context. | @itself into the context to-fit~Standard phrase when defending a design before a jury.
// PLACE: diy
# Quotes, materials, safety and warranty claims | B2
e Schaufel,Schaufeln = shovel, spade | Gib mir mal die *Schaufel*. | Pass me the shovel.
r Kostenvoranschlag,Kostenvoranschläge = cost estimate ~ written quote before work begins, large overruns require notice | Vor jedem Auftrag fordern wir einen schriftlichen *Kostenvoranschlag* an. | Before every job we request a written cost estimate. | Kosten·voranschlag=cost·pre-estimate
r Festpreis,Festpreise = fixed price ~ agreed total protecting against surprise hourly charges | Ein verbindlicher *Festpreis* schützt vor bösen Überraschungen. | A binding fixed price protects against unpleasant surprises. | Fest·preis=fixed·price
r Stundensatz,Stundensätze = hourly rate ~ labour charge excluding materials and call-out fee | Prüfen Sie, ob der *Stundensatz* schon die Steuer enthält. | Check whether the hourly rate already includes tax. | Stunden·satz=hour·rate
e Anfahrtspauschale,Anfahrtspauschalen = call-out fee ~ flat charge covering the tradesperson's travel time | Für kurze Einsätze fällt eine feste *Anfahrtspauschale* an. | A fixed call-out fee applies for short jobs. | Anfahrts·pauschale=arrival·flat-fee
e Gewährleistung,Gewährleistungen = statutory warranty ~ legal defect liability, stronger than voluntary Garantie | Bei Bauwerken gilt oft eine fünfjährige *Gewährleistung*. | For building works a five-year statutory warranty often applies. | Gewähr·leistung=guarantee·service
e Reklamation,Reklamationen = formal complaint ~ reporting faulty work or damaged goods promptly | Bitte schicken Sie die *Reklamation* immer mit Fotos. | Please always send the formal complaint with photos.
e Abnahme,Abnahmen = formal handover sign-off ~ starts the warranty clock after inspecting finished work | Erst mit Ihrer *Abnahme* beginnt die Gewährleistungsfrist zu laufen. | Only upon your sign-off does the warranty period begin.
e Nachbesserung,Nachbesserungen = remedial work ~ tradesperson's first legal chance to fix a defect | Vor einer Preiskürzung hat der Betrieb Recht auf *Nachbesserung*. | Before a price cut the firm has the right to fix the defect. | Nach·besserung=after·improvement
r Dachdecker,- = roofer | Nach dem Sturm prüfte der *Dachdecker* alle losen Ziegel. | After the storm the roofer checked all loose tiles. | Dach·decker=roof·coverer
r Maurer,- = bricklayer | Der erfahrene *Maurer* zieht die neue Gartenmauer gerade hoch. | The experienced bricklayer builds the new garden wall straight.
r Fliesenleger,- = tiler | Im Bad beginnt der *Fliesenleger* am Montag früh. | In the bathroom the tiler starts early on Monday. | Fliesen·leger=tile·layer
r Dübel,- = wall plug ~ plastic anchor inserted before screwing into stone or brick | Ohne passenden *Dübel* hält das schwere Regal niemals sicher. | Without a matching wall plug the heavy shelf will never hold.
e Wasserwaage,Wasserwaagen = spirit level ~ checks horizontal and vertical alignment | Halt bitte kurz die *Wasserwaage* an den Rahmen. | Please briefly hold the spirit level against the frame. | Wasser·waage=water·scale
s Maßband,Maßbänder = tape measure | Messen Sie den Abstand lieber zweimal mit dem *Maßband*. | Better measure the distance twice with the tape measure. | Maß·band=measure·tape
r Akkuschrauber,- = cordless drill driver ~ staple DIY tool for screws and light drilling | Lade den *Akkuschrauber*, bevor du die Kisten öffnest. | Charge the cordless drill before you open the boxes. | Akku·schrauber=battery·screwer
r Schraubenschlüssel,- = spanner (wrench) | Reichen Sie mir bitte den kleineren *Schraubenschlüssel* herüber. | Please hand me the smaller spanner over here. | Schrauben·schlüssel=screw·key
r Inbusschlüssel,- = Allen key (hex key) | Für das Regal reicht ein einfacher *Inbusschlüssel*. | A simple Allen key is enough for the shelf. | Inbus·schlüssel=Allen·key
s Schleifpapier,- = sandpaper | Vor dem Lackieren glätten wir das Holz mit *Schleifpapier*. | Before varnishing we smooth the wood with sandpaper. | Schleif·papier=sand·paper
r Spachtel,- = putty knife | Mit dem breiten *Spachtel* ziehst du die Fuge sauber ab. | With the wide putty knife you smooth the joint cleanly.
e Spachtelmasse,- = filler compound ~ paste used to patch small cracks and screw holes | Die *Spachtelmasse* muss über Nacht vollständig trocknen. | The filler compound must dry completely overnight. | Spachtel·masse=putty·mass
e Grundierung,Grundierungen = primer coat ~ seals porous surfaces so paint adheres evenly | Auf neuem Putz verhindert eine *Grundierung* hässliche Flecken. | On fresh plaster a primer coat prevents ugly patches.
r Lack,Lacke = lacquer (varnish) ~ tough protective coating for wood or metal | Dieser matte *Lack* schützt das Bootsholz vor Feuchtigkeit. | This matte varnish protects the boat timber from moisture.
r Mörtel,- = mortar ~ binder joining bricks or stones firmly together | Der frische *Mörtel* darf beim Trocknen nicht gefrieren. | The fresh mortar must not freeze while drying.
r Kies,- = gravel ~ coarse aggregate for drainage, paths and concrete | Unter die Terrasse schütten wir zuerst groben *Kies*. | First we pour coarse gravel beneath the terrace.
e Gipskartonplatte,Gipskartonplatten = plasterboard (drywall) ~ lightweight board for interior stud walls | Jede *Gipskartonplatte* wird auf dem Metallprofil verschraubt. | Every plasterboard sheet is screwed onto the metal frame. | Gipskarton·platte=gypsum-cardboard·board
r Dämmstoff,Dämmstoffe = insulation material ~ mineral wool or wood fibre reducing heat loss | Guter *Dämmstoff* senkt im Winter spürbar den Verbrauch. | Good insulation material noticeably lowers winter energy use. | Dämm·stoff=insulation·material
e Dichtung,Dichtungen = seal (gasket) ~ rubber ring keeping pipes and window frames watertight | Meist ist nur eine kleine *Dichtung* im Hahn spröde. | Usually only a small gasket inside the tap is brittle.
s Gerüst,Gerüste = scaffolding ~ secured platform for safe facade and roof repairs | Für die Malerarbeiten steht ein stabiles *Gerüst* davor. | Sturdy scaffolding stands in front for the painting work.
e Schutzbrille,Schutzbrillen = safety goggles | Beim Schneiden von Metall ist eine *Schutzbrille* Pflicht. | When cutting metal, safety goggles are mandatory. | Schutz·brille=protection·glasses
r Gehörschutz,- = ear protection ~ protects hearing around loud saws and hammer drills | Vergessen Sie bei der Kreissäge niemals den *Gehörschutz*. | Never forget ear protection when using the circular saw. | Gehör·schutz=hearing·protection
e Atemschutzmaske,Atemschutzmasken = dust mask (respirator) ~ protects lungs from dust, fibres or mould | Beim Schleifen schützt eine dichte *Atemschutzmaske* deine Lunge. | While sanding, a tight dust mask protects your lungs. | Atemschutz·maske=breathing-protection·mask
`);

addWordPack(`
// === Batch B04 ===
// PLACE: school
# Classroom, subjects, and asking in class | A1
r Klassenraum,Klassenräume = classroom | Unser *Klassenraum* liegt im ersten Stock. | Our classroom is on the first floor. | Klassen·raum=class·room
e Schulbank,Schulbänke = school desk | Mia sitzt vorn an der *Schulbank*. | Mia sits at the front school desk. | Schul·bank=school·bench
s Pult,Pulte = teacher's desk | Das Buch liegt auf dem *Pult*. | The book is lying on the teacher's desk.
e Kreide,Kreiden = chalk | Die Lehrerin schreibt mit weißer *Kreide*. | The teacher writes with white chalk.
s Whiteboard,Whiteboards = whiteboard | Wir zeichnen das Bild ans *Whiteboard*. | We draw the picture on the whiteboard.
r Beamer,Beamer = projector ~ false friend: not a BMW car | Der *Beamer* zeigt ein Foto an. | The projector displays a photo.
s Arbeitsblatt,Arbeitsblätter = worksheet | Bitte füllen Sie das *Arbeitsblatt* aus. | Please fill out the worksheet. | Arbeits·blatt=work·sheet
s Schulbuch,Schulbücher = textbook | Schlagt bitte euer *Schulbuch* auf Seite zehn auf! | Please open your textbook to page ten! | Schul·buch=school·book
r Füller,Füller = fountain pen | In der Grundschule schreiben Kinder mit einem *Füller*. | In primary school children write with a fountain pen.
r Kuli,Kulis = ballpoint pen ~ short for Kugelschreiber | Hast du kurz einen blauen *Kuli*? | Do you have a blue ballpoint pen for a moment?
r Spitzer,Spitzer = pencil sharpener | Mein *Spitzer* liegt noch im Rucksack. | My pencil sharpener is still in my backpack.
s Mäppchen,Mäppchen = pencil case | Im *Mäppchen* sind viele bunte Stifte. | There are many colourful pens in the pencil case.
r Taschenrechner,Taschenrechner = calculator | Heute arbeiten wir ohne *Taschenrechner*. | Today we are working without a calculator. | Taschen·rechner=pocket·calculator
r Schulranzen,Schulranzen = school satchel ~ typical box-style pack for primary pupils | Der neue *Schulranzen* ist ziemlich leicht. | The new school satchel is quite light.
r Schulhof,Schulhöfe = schoolyard | Alle Kinder spielen auf dem *Schulhof*. | All the children play in the schoolyard. | Schul·hof=school·yard
e Turnhalle,Turnhallen = school gym | Der Sportkurs findet in der *Turnhalle* statt. | The PE lesson takes place in the school gym. | Turn·halle=gymnastics·hall
e Mensa,Mensen = school canteen ~ also university dining hall | Um zwölf essen wir in der *Mensa*. | At twelve we eat in the school canteen.
s Lehrerzimmer,Lehrerzimmer = staffroom | Frau Weber geht kurz ins *Lehrerzimmer*. | Ms Weber goes briefly into the staffroom. | Lehrer·zimmer=teachers·room
Mathe = maths ~ short for Mathematik | Montags haben wir gleich zweimal *Mathe*. | On Mondays we have maths twice right away.
e Erdkunde,- = geography ~ school name alongside Geografie | In *Erdkunde* lernen wir heute Europas Flüsse. | In geography today we are learning Europe's rivers.
s Schulfach,Schulfächer = school subject | Welches *Schulfach* magst du am liebsten? | Which school subject do you like best? | Schul·fach=school·subject
e Schulstunde,Schulstunden = class period ~ usually 45 minutes in Germany | Eine *Schulstunde* dauert hier fünfundvierzig Minuten. | One class period lasts forty-five minutes here. | Schul·stunde=school·hour
die erste Stunde = first period | Um acht Uhr beginnt *die erste Stunde*. | The first period starts at eight o'clock. | @the first hour~Usually starts around 8 a.m. in Germany
die große Pause = main break ~ longer morning recess | Endlich klingelt es für *die große Pause*! | Finally the bell rings for the main break! | @the big break~Usually 15 to 20 minutes between lessons
e Schulglocke,Schulglocken = school bell | Die *Schulglocke* läutet Punkt acht Uhr. | The school bell rings at eight sharp. | Schul·glocke=school·bell
was heißt das? = what does that mean? | Entschuldigung, *was heißt das*? | Excuse me, what does that mean? | @what is-called that?~Everyday way to ask a word's meaning
wie sagt man das? = how do you say that? | Sag mal, *wie sagt man das*? | Tell me, how do you say that? | @how says one that?~Impersonal man ("one") replaces English "you" in general questions.
wie schreibt man das? = how do you spell that? | Bitte helfen Sie mir, *wie schreibt man das*? | Please help me, how do you spell that? | @how writes one that?~Literally "how writes one that?" — standard way to ask spelling.
noch einmal bitte = once more please | *Noch einmal bitte*, ich habe das nicht verstanden. | Once more please, I did not understand that. | @still once please~Noch einmal literally means "still once", German for "once more".
langsamer bitte = slower please | Entschuldigung, *langsamer bitte*! | Excuse me, slower please! | @slower please~Comparative of langsam (-er) dropped into a polite short request.
ich habe eine Frage = I have a question | Herr Lehmann, *ich habe eine Frage*. | Mr Lehmann, I have a question. | @I have a question~Standard classroom opener; feminine Frage takes eine.
# German school system, exams, and motivation | B1
s Wissen,- = knowledge | Ihr *Wissen* über Pflanzen ist riesig. | Her knowledge of plants is enormous.
r Direktor,Direktoren = director, head | Der *Direktor* der Schule geht in Rente. | The head of the school is retiring.
r Teilnehmer,Teilnehmer = participant | Der Kurs hat zwölf *Teilnehmer*. | The course has twelve participants. | Teil·nehm·er=part·take·-er
r Abschluss,Abschlüsse = degree, completion | Nächstes Jahr mache ich meinen *Abschluss*. | I'm graduating next year. | Ab·schluss=off·closing~You close it off: a course, a deal, a year.
e Endung,Endungen = ending | Achte auf die *Endung* des Wortes. | Watch the ending of the word. | End·ung=end·-ing
e Realschule,Realschulen = intermediate secondary school ~ leads to an intermediate diploma | Nach der vierten Klasse besucht Jonas die *Realschule*. | After fourth grade Jonas attends the intermediate secondary school.
e Hauptschule,Hauptschulen = basic secondary school ~ emphasizes practical preparation | Die *Hauptschule* bereitet früh auf praktische Berufe vor. | The basic secondary school prepares early for practical jobs.
e Gesamtschule,Gesamtschulen = comprehensive school ~ combines all secondary tracks | An einer *Gesamtschule* lernen alle Leistungsstufen zusammen. | At a comprehensive school all ability tracks learn together. | Gesamt·schule=whole·school
s Abitur,- = A-levels ~ German university entrance exam | Nächstes Jahr macht Hannah ihr *Abitur*. | Next year Hannah takes her A-levels.
e Berufsschule,Berufsschulen = vocational school ~ attended alongside an apprenticeship | Zweimal pro Woche geht er zur *Berufsschule*. | Twice a week he goes to vocational school. | Berufs·schule=job·school
e Berufsausbildung,Berufsausbildungen = vocational training ~ combines company work and school | Eine duale *Berufsausbildung* dauert meistens drei Jahre. | A dual vocational training usually takes three years. | Berufs·ausbildung=job·training
r Auszubildende,Auszubildenden = apprentice ~ formal term for Azubi | Der neue *Auszubildende* lernt viel in der Werkstatt. | The new apprentice learns a lot in the workshop.
e Klausur,Klausuren = written exam ~ common in upper school and uni | Für die *Klausur* in Physik habe ich lange geübt. | I practised a long time for the written physics exam.
e Abschlussprüfung,Abschlussprüfungen = final exam | Die mündliche *Abschlussprüfung* findet erst im Juni statt. | The oral final exam does not take place until June. | Abschluss·prüfung=completion·exam
r Notendurchschnitt,Notendurchschnitte = grade average | Ihr *Notendurchschnitt* liegt dieses Halbjahr bei eins Komma acht. | Her grade average this term is one point eight. | Noten·durchschnitt=grade·average
sitzenbleiben = to repeat a grade ~ lit. stay sitting | Mit zwei Fünfen muss ein Schüler oft *sitzenbleiben*. | With two failing grades a pupil often has to repeat a year. | sitzen·bleiben=sit·stay~Staying in the same class for another year
s Stipendium,Stipendien = scholarship | Sie hat ein *Stipendium* für ein Jahr im Ausland bekommen. | She received a scholarship for a year abroad.
r Ehrgeiz,- = ambition ~ drive to achieve, usually positive | Mit viel *Ehrgeiz* verbessert er seine Noten ständig. | With a lot of ambition he keeps improving his grades. | Ehr·geiz=honour·greed~Today mostly means ambition and drive
r Leistungsdruck,- = pressure to perform | Viele Jugendliche spüren heute starken *Leistungsdruck*. | Many young people feel strong pressure to perform today. | Leistungs·druck=performance·pressure
e Prüfungsangst,Prüfungsängste = exam anxiety | Vor Referaten hat Lukas kaum noch *Prüfungsangst*. | Before presentations Lukas hardly feels exam anxiety anymore. | Prüfungs·angst=exam·fear
e Hypothese,Hypothesen = hypothesis | Im Unterricht testen wir erst unsere *Hypothese*. | In class we first test our hypothesis.
# Education debates, study methods, and applications | B2
e Chancengleichheit,- = equal opportunity | Gute Schulen sind entscheidend für echte *Chancengleichheit*. | Good schools are decisive for genuine equal opportunity. | Chancen·gleichheit=chance·equality
e Bildungsgerechtigkeit,- = educational equity | In der Debatte steht *Bildungsgerechtigkeit* weit oben. | Educational equity stands high on the agenda in the debate. | Bildungs·gerechtigkeit=education·justice
s Bildungssystem,Bildungssysteme = education system | Viele Eltern wünschen sich ein moderneres *Bildungssystem*. | Many parents wish for a more modern education system. | Bildungs·system=education·system
e Schulabbrecherquote,Schulabbrecherquoten = dropout rate | Durch gezielte Förderung sank die *Schulabbrecherquote*. | Through targeted support the dropout rate fell. | Schul·abbrecher·quote=school·quitter·rate
e Inklusion,- = inclusion ~ integrating pupils with disabilities | Gelungene *Inklusion* braucht Zeit und gut geschultes Personal. | Successful inclusion needs time and well-trained staff.
r Lehrplan,Lehrpläne = curriculum | Der neue *Lehrplan* räumt Informatik mehr Platz ein. | The new curriculum gives computer science more room. | Lehr·plan=teaching·plan
r Lehrkräftemangel,- = teacher shortage ~ gender-neutral term | Der *Lehrkräftemangel* trifft ländliche Regionen besonders hart. | The teacher shortage hits rural regions especially hard. | Lehrkräfte·mangel=teaching-staff·shortage
e Klassengröße,Klassengrößen = class size | Eine kleinere *Klassengröße* erlaubt individuelleres Feedback. | A smaller class size allows more individual feedback. | Klassen·größe=class·size
e Durchlässigkeit,- = mobility between school tracks | Kritiker fordern mehr *Durchlässigkeit* zwischen den Schulformen. | Critics demand more mobility between school types. | Durch·lässigkeit=through·permeability
die soziale Herkunft = social background | Zu oft bestimmt *die soziale Herkunft* den Schulweg. | Too often social background determines a child's school path. | @the social origin~Key factor in German education debates
e Noteninflation,- = grade inflation | Manche Universitäten warnen vor schleichender *Noteninflation*. | Some universities warn of creeping grade inflation. | Noten·inflation=grade·inflation
e Lernmethode,Lernmethoden = learning method | Nicht jede *Lernmethode* passt zu allen Schülerinnen und Schülern. | Not every learning method suits all pupils. | Lern·methode=learning·method
e Eselsbrücke,Eselsbrücken = mnemonic device | Mit einer lustigen *Eselsbrücke* behält man Regeln leichter. | With a funny mnemonic device rules stick more easily. | Esels·brücke=donkey's·bridge~Literally a bridge a donkey will walk over
e Lerngruppe,Lerngruppen = study group | Unsere *Lerngruppe* trifft sich zweimal wöchentlich in der Bibliothek. | Our study group meets twice a week in the library. | Lern·gruppe=learning·group
s Selbststudium,- = self-study | Im *Selbststudium* musst du deinen Alltag gut strukturieren. | In self-study you have to structure your day well. | Selbst·studium=self·study
s Auswendiglernen,- = rote learning | Reines *Auswendiglernen* ersetzt kein echtes Verständnis. | Pure rote learning does not replace genuine understanding. | Auswendig·lernen=by-heart·learning
r Lernfortschritt,Lernfortschritte = learning progress | Regelmäßiges Üben macht den eigenen *Lernfortschritt* sichtbar. | Regular practice makes your own learning progress visible. | Lern·fortschritt=learning·progress
r Distanzunterricht,- = remote teaching | Während der Sanierung findet vorübergehend *Distanzunterricht* statt. | During the renovation remote teaching takes place temporarily. | Distanz·unterricht=distance·teaching
e Medienkompetenz,- = media literacy | Kinder sollen früh eine kritische *Medienkompetenz* entwickeln. | Children should develop critical media literacy early on. | Medien·kompetenz=media·competence
sich aneignen = to acquire ~ e.g. knowledge or skills | Diesen Stoff kannst du dir Schritt für Schritt *aneignen*. | You can acquire this material step by step. | an·eignen=at·own~Making a skill or knowledge your own
verinnerlichen = to internalize | Erst durch Anwendung lässt sich das Prinzip wirklich *verinnerlichen*. | Only through application can the principle truly be internalized.
e Hochschulreife,- = higher education entrance qualification | Die allgemeine *Hochschulreife* berechtigt zum Studium aller Fächer. | The general entrance qualification entitles you to study any subject. | Hochschul·reife=university·maturity
der Numerus clausus = admission grade cutoff ~ often shortened to NC | Für Medizin gilt oft *der Numerus clausus*. | For medicine the admission grade cutoff often applies. | @the number closed~Latin term for restricted university places
e Zulassung,Zulassungen = admission ~ acceptance into a programme | Die *Zulassung* für den Studiengang kam per E-Mail. | The admission for the degree programme arrived by email.
s Wartesemester,Wartesemester = waiting semester ~ time spent waiting for a spot | Nach zwei *Wartesemestern* erhielt sie endlich ihren Platz. | After two waiting semesters she finally got her spot. | Warte·semester=wait·semester
e Bewerbungsfrist,Bewerbungsfristen = application deadline | Beachte unbedingt die *Bewerbungsfrist* am fünfzehnten Juli. | Be sure to observe the application deadline on July fifteenth. | Bewerbungs·frist=application·deadline
s Motivationsschreiben,Motivationsschreiben = motivation letter | Im *Motivationsschreiben* erklärst du dein Interesse am Fach. | In the motivation letter you explain your interest in the subject. | Motivations·schreiben=motivation·letter
e Studienberatung,Studienberatungen = academic advising | Bei Zweifeln hilft ein Termin bei der *Studienberatung*. | When in doubt an appointment with academic advising helps. | Studien·beratung=study·advising
r Semesterbeitrag,Semesterbeiträge = semester fee ~ covers transit and admin, not tuition | Im *Semesterbeitrag* ist meist das Nahverkehrsticket enthalten. | The semester fee usually includes the local transit ticket. | Semester·beitrag=semester·contribution
e Regelstudienzeit,Regelstudienzeiten = standard period of study | Ein Bachelor dauert in der *Regelstudienzeit* sechs Semester. | A bachelor's degree takes six semesters in the standard period. | Regel·studienzeit=rule·study-time
s BAföG,- = federal student aid ~ means-tested grant and loan | Viele Studierende finanzieren ihr Zimmer teilweise über *BAföG*. | Many students partly finance their room through federal student aid.
// PLACE: health
# Body parts, aches, and feeling unwell | A1
r Nacken,Nacken = back of the neck | Nach dem Schlafen ist mein *Nacken* steif. | After sleeping my neck is stiff.
r Knöchel,Knöchel = ankle | Beim Laufen ist mein linker *Knöchel* dick. | While running my left ankle is swollen.
r Körperteil,Körperteile = body part | Das Knie ist ein wichtiges *Körperteil*. | The knee is an important body part. | Körper·teil=body·part
s Gelenk,Gelenke = joint | Das *Gelenk* im Arm bewegt sich gut. | The joint in the arm moves well.
e Rippe,Rippen = rib | Der Arzt drückt leicht auf die *Rippe*. | The doctor presses lightly on the rib.
r Oberschenkel,Oberschenkel = thigh | Nach dem Sport ist mein *Oberschenkel* noch ganz schwer. | After sport my thigh is still very heavy. | Ober·schenkel=upper·leg
e Wade,Waden = calf ~ lower leg muscle | Meine rechte *Wade* ist heute hart. | My right calf is tight today.
r Oberarm,Oberarme = upper arm | Die Impfung geht in den linken *Oberarm*. | The vaccination goes into the left upper arm. | Ober·arm=upper·arm
r Unterarm,Unterarme = forearm | Auf dem *Unterarm* ist ein kleiner Fleck. | There is a small mark on the forearm. | Unter·arm=lower·arm
e Handfläche,Handflächen = palm | Leg die Münze auf meine *Handfläche*. | Put the coin on my palm. | Hand·fläche=hand·surface
e Fußsohle,Fußsohlen = sole of the foot | Ein kleiner Stein drückt unter der *Fußsohle*. | A small stone presses under the sole of my foot. | Fuß·sohle=foot·sole
e Achsel,Achseln = armpit | Die Jacke ist unter der *Achsel* eng. | The jacket is tight under the armpit.
r Bauchnabel,Bauchnabel = belly button | Das Kind zeigt auf seinen *Bauchnabel*. | The child points at his belly button. | Bauch·nabel=belly·navel
e Kehle,Kehlen = throat | Meine *Kehle* ist heute sehr trocken. | My throat is very dry today.
e Backe,Backen = cheek ~ everyday word, Wange is slightly more formal | Seine linke *Backe* ist noch ganz rot. | His left cheek is still very red.
s Zahnfleisch,- = gums | Das *Zahnfleisch* ist morgens manchmal rot. | The gums are sometimes red in the morning. | Zahn·fleisch=tooth·flesh
r Backenzahn,Backenzähne = molar | Der hintere *Backenzahn* ist sehr empfindlich. | The back molar is very sensitive. | Backen·zahn=cheek·tooth
p Zahnschmerzen,- = toothache | Paul hat seit gestern starke *Zahnschmerzen*. | Paul has had bad toothache since yesterday. | Zahn·schmerzen=tooth·pains
p Rückenschmerzen,- = back pain | Nach langem Sitzen habe ich *Rückenschmerzen*. | After sitting long I have back pain. | Rücken·schmerzen=back·pains
p Ohrenschmerzen,- = earache | Das kleine Kind weint wegen *Ohrenschmerzen*. | The small child is crying because of earache. | Ohren·schmerzen=ear·pains
r Kratzer,Kratzer = scratch | Auf dem Bein ist nur ein *Kratzer*. | There is only a scratch on the leg.
e Beule,Beulen = bump ~ on the head or skin | Am Kopf hat er eine kleine *Beule*. | He has a small bump on his head.
r Stich,Stiche = bite or sting ~ e.g. mosquito or bee | Der *Stich* am Arm ist ganz rot. | The bite on the arm is very red.
e Arztpraxis,Arztpraxen = doctor's office | Die *Arztpraxis* öffnet um acht Uhr. | The doctor's office opens at eight o'clock. | Arzt·praxis=doctor·practice
r Gips,Gipse = plaster cast | Der *Gips* bleibt vier Wochen am Arm. | The plaster cast stays on the arm for four weeks.
r Rollstuhl,Rollstühle = wheelchair | Vor dem Eingang gibt es Platz für den *Rollstuhl*. | In front of the entrance there is space for the wheelchair. | Roll·stuhl=roll·chair
ruhen = to rest | Der Fuß muss heute einfach *ruhen*. | The foot simply needs to rest today.
schmerzen = to hurt ~ simple verb for aching | Mein Rücken *schmerzt* nach der Arbeit. | My back hurts after work.
es tut weh = it hurts | Autsch, *es tut weh*! | Ouch, it hurts! | @it does sore~Simple phrase without naming a body part
wo tut es weh? = where does it hurt? | Sagen Sie bitte, *wo tut es weh*? | Please tell me, where does it hurt? | @where does it sore?~Common question from a doctor
ich bin müde = I am tired | *Ich bin müde* und schlafe jetzt. | I am tired and am sleeping now. | @I am tired~Predicate adjectives like müde stay uninflected after sein.
ich bin krank = I am ill | *Ich bin krank* und bleibe im Bett. | I am ill and am staying in bed. | @I am ill~German drops any article and leaves krank uninflected after sein.
# Illness, prevention, sleep, and health insurance | B1
e Bewegung,Bewegungen = movement, exercise | Du brauchst mehr *Bewegung*. | You need more exercise. | Beweg·ung=move·-ing
pflegen = to care for, to look after | Sie *pflegt* ihre kranke Mutter. | She looks after her sick mother.
e Infektion,Infektionen = infection | Ein Schnitt kann leicht zu einer *Infektion* führen. | A cut can easily lead to an infection.
sich schonen = to take it easy ~ classic advice from German doctors | Du solltest dich diese Woche unbedingt *schonen*. | You should definitely take it easy this week.
r Heuschnupfen,- = hay fever | Im Frühling plagt mich der *Heuschnupfen* jedes Jahr. | In spring hay fever bothers me every year. | Heu·schnupfen=hay·cold
e Migräne,Migränen = migraine | Bei einer *Migräne* hilft ihr nur ein dunkler Raum. | During a migraine only a dark room helps her.
r Schwindel,- = dizziness | Bei starkem *Schwindel* solltest du dich sofort setzen. | With strong dizziness you should sit down right away.
r Ausschlag,Ausschläge = rash | Nach der neuen Creme bekam er einen roten *Ausschlag*. | After the new cream he got a red rash.
r Juckreiz,- = itching | Eine kalte Kompresse lindert den *Juckreiz* schnell. | A cold compress quickly relieves the itching. | Juck·reiz=itch·stimulus
e Schwellung,Schwellungen = swelling | Kühlen hilft, damit die *Schwellung* schneller zurückgeht. | Cooling helps so the swelling goes down faster.
p Beschwerden,- = symptoms or complaints ~ everyday doctor word | Seit wann genau haben Sie diese *Beschwerden*? | Since when exactly have you had these symptoms?
abklingen = to subside ~ fever or pain gradually fading | Das Fieber wird hoffentlich bis morgen *abklingen*. | The fever will hopefully subside by tomorrow.
sich verschlechtern = to get worse | Wenn sich der Husten *verschlechtert*, kommen Sie wieder. | If the cough gets worse, come back again.
e Krankschreibung,Krankschreibungen = sick note ~ also called AU | Die *Krankschreibung* geht heute direkt digital an den Arbeitgeber. | The sick note goes digitally straight to the employer today. | Krank·schreibung=sick·writing
s Attest,Atteste = medical certificate | Für die Universität brauchst du ein ärztliches *Attest*. | For the university you need a medical certificate.
r Beipackzettel,Beipackzettel = package leaflet ~ inside a medicine box | Lies vor der Einnahme zuerst den *Beipackzettel*. | Read the package leaflet first before taking it. | Bei·pack·zettel=with·pack·slip
r Wirkstoff,Wirkstoffe = active ingredient | Beide Tabletten enthalten genau denselben *Wirkstoff*. | Both tablets contain the exact same active ingredient. | Wirk·stoff=effect·substance
s Antibiotikum,Antibiotika = antibiotic | Gegen normale Viren hilft ein *Antibiotikum* leider nicht. | Unfortunately an antibiotic does not help against normal viruses.
s Schmerzmittel,Schmerzmittel = painkiller | Nimm das *Schmerzmittel* am besten nach dem Essen. | It is best to take the painkiller after eating. | Schmerz·mittel=pain·remedy
rezeptfrei = over-the-counter ~ no prescription needed | Diesen Tee bekommst du *rezeptfrei* in der Apotheke. | You can get this tea over the counter at the pharmacy. | rezept·frei=prescription·free
e Genesung,- = recovery ~ returning to full health | Ich wünsche dir schnelle und gute *Genesung*! | I wish you a fast and full recovery!
e Vorsorgeuntersuchung,Vorsorgeuntersuchungen = preventive check-up | Ab fünfunddreißig wird eine regelmäßige *Vorsorgeuntersuchung* empfohlen. | From age thirty-five a regular preventive check-up is recommended. | Vorsorge·untersuchung=precaution·exam
r Impfpass,Impfpässe = vaccination booklet ~ yellow folder in Germany | Vergiss deinen gelben *Impfpass* nicht beim Arzt! | Do not forget your yellow vaccination booklet at the doctor! | Impf·pass=vaccine·passport
r Schlafmangel,- = lack of sleep | Dauerhafter *Schlafmangel* schwächt die Konzentration deutlich. | Ongoing lack of sleep clearly weakens concentration. | Schlaf·mangel=sleep·shortage
e Schlafstörung,Schlafstörungen = sleep disorder | Bei anhaltenden *Schlafstörungen* hilft ein festes Abendritual. | With persistent sleep disorders a steady evening routine helps. | Schlaf·störung=sleep·disturbance
e Stressbewältigung,- = stress management | Kurze Spaziergänge sind gut für die *Stressbewältigung*. | Short walks are good for stress management. | Stress·bewältigung=stress·coping
e Krankenversicherung,Krankenversicherungen = health insurance | In Deutschland ist eine *Krankenversicherung* für alle Pflicht. | In Germany health insurance is mandatory for everyone. | Kranken·versicherung=sick·insurance
e Gesundheitskarte,Gesundheitskarten = health insurance card ~ shown at every visit | Zeigen Sie an der Anmeldung bitte Ihre *Gesundheitskarte*. | Please show your health insurance card at reception. | Gesundheits·karte=health·card
e Zuzahlung,Zuzahlungen = co-payment ~ small fee on prescriptions | Die *Zuzahlung* für das Medikament beträgt fünf Euro. | The co-payment for the medication is five euros. | Zu·zahlung=additional·payment
r Facharzt,Fachärzte = specialist doctor | Für das Knie brauchen wir einen Termin beim *Facharzt*. | For the knee we need an appointment with a specialist. | Fach·arzt=field·doctor
r Blutdruck,- = blood pressure | Die Arzthelferin misst noch kurz Ihren *Blutdruck*. | The medical assistant briefly measures your blood pressure too. | Blut·druck=blood·pressure
# Treatment choices, chronic illness, and health system | B2
e Gegenanzeige,Gegenanzeigen = contraindication ~ German word for Kontraindikation | Auf dem Zettel steht eine *Gegenanzeige* bei Schwangerschaft. | The leaflet lists a contraindication during pregnancy. | Gegen·anzeige=counter·indication
e Behandlungsmethode,Behandlungsmethoden = treatment method | Die Ärztin erklärt uns jede sinnvolle *Behandlungsmethode*. | The doctor explains every sensible treatment method to us. | Behandlungs·methode=treatment·method
e Schulmedizin,- = conventional medicine | Manche Patienten kombinieren *Schulmedizin* mit sanfteren Verfahren. | Some patients combine conventional medicine with gentler methods. | Schul·medizin=school·medicine
e Naturheilkunde,- = naturopathy | In der *Naturheilkunde* spielen Pflanzen und Ruhe eine Rolle. | In naturopathy plants and rest play a role. | Natur·heilkunde=nature·healing-art
e Physiotherapie,Physiotherapien = physiotherapy | Nach der Operation folgten sechs Wochen *Physiotherapie*. | After the operation came six weeks of physiotherapy.
e Reha,Rehas = rehab ~ short for Rehabilitation | Eine dreiwöchige *Reha* stärkt die Beweglichkeit deutlich. | A three-week rehab clearly strengthens mobility.
e Zweitmeinung,Zweitmeinungen = second opinion | Vor großen Eingriffen ist eine *Zweitmeinung* ausdrücklich erlaubt. | Before major procedures a second opinion is expressly allowed. | Zweit·meinung=second·opinion
r Placeboeffekt,Placeboeffekte = placebo effect | Selbst ohne Wirkstoff wirkt oft der *Placeboeffekt*. | Even without an active ingredient the placebo effect often works. | Placebo·effekt=placebo·effect
absetzen = to discontinue ~ e.g. stop taking medicine | Sie sollten das Medikament nie eigenmächtig *absetzen*. | You should never discontinue the medication on your own.
lindern = to relieve ~ e.g. pain or discomfort | Die Salbe kann das Brennen spürbar *lindern*. | The ointment can noticeably relieve the burning.
e Langzeitfolge,Langzeitfolgen = long-term effect | Studien untersuchen noch mögliche *Langzeitfolgen* der Erkrankung. | Studies are still examining possible long-term effects of the illness. | Langzeit·folge=long-time·consequence
e Folgeerkrankung,Folgeerkrankungen = secondary illness | Frühe Therapie verhindert oft eine ernste *Folgeerkrankung*. | Early therapy often prevents a serious secondary illness. | Folge·erkrankung=follow·illness
r Risikofaktor,Risikofaktoren = risk factor | Rauchen gilt als zentraler *Risikofaktor* für viele Krankheiten. | Smoking is considered a central risk factor for many diseases. | Risiko·faktor=risk·factor
e Vorbelastung,Vorbelastungen = predisposition ~ e.g. genetic or family history | Bei familiärer *Vorbelastung* lohnen sich frühere Checks. | With a family predisposition earlier check-ups are worthwhile. | Vor·belastung=pre·burden
e Früherkennung,- = early detection ~ e.g. screening programmes | Gute *Früherkennung* erhöht die Chancen einer Behandlung erheblich. | Good early detection considerably raises the chances of treatment. | Früh·erkennung=early·recognition
s Immunsystem,Immunsysteme = immune system | Stress über Monate hinweg belastet das *Immunsystem*. | Stress over months strains the immune system. | Immun·system=immune·system
r Schlaganfall,Schlaganfälle = stroke | Schnelles Handeln rettet Leben nach einem *Schlaganfall*. | Fast action saves lives after a stroke. | Schlag·anfall=blow·attack
r Herzinfarkt,Herzinfarkte = heart attack | Bei Verdacht auf einen *Herzinfarkt* sofort die 112 rufen. | If a heart attack is suspected call 112 immediately. | Herz·infarkt=heart·infarct
e Antibiotikaresistenz,Antibiotikaresistenzen = antibiotic resistance | Zu häufige Einnahme fördert eine gefährliche *Antibiotikaresistenz*. | Too frequent use promotes dangerous antibiotic resistance. | Antibiotika·resistenz=antibiotics·resistance
r Rückfall,Rückfälle = relapse | Nach langer Pause fürchtete sie keinen *Rückfall* mehr. | After a long break she no longer feared a relapse. | Rück·fall=back·fall
therapierbar = treatable | Viele chronische Leiden sind heute gut *therapierbar*. | Many chronic conditions are well treatable today.
schmerzstillend = pain-relieving | Die Ärztin empfahl ein mildes, *schmerzstillendes* Gel. | The doctor recommended a mild, pain-relieving gel. | schmerz·stillend=pain·stilling
e Lebensqualität,- = quality of life | Ziel der Betreuung ist eine hohe *Lebensqualität*. | The goal of care is a high quality of life. | Lebens·qualität=life·quality
s Gesundheitssystem,Gesundheitssysteme = health system | Die Finanzierung des *Gesundheitssystems* sorgt oft für Streit. | The financing of the health system often causes debate. | Gesundheits·system=health·system
e Kassenleistung,Kassenleistungen = service covered by public insurance | Diese Impfung ist für Risikogruppen eine *Kassenleistung*. | This vaccination is covered by public insurance for risk groups. | Kassen·leistung=fund·service
e Eigenleistung,Eigenleistungen = out-of-pocket expense | Einige Extras werden nur als *Eigenleistung* angeboten. | Some extras are offered only as an out-of-pocket expense. | Eigen·leistung=own·service
e Zwei-Klassen-Medizin,- = two-tier healthcare ~ debate between public and private care | Manche kritisieren lange Wartezeiten als *Zwei-Klassen-Medizin*. | Some criticize long wait times as two-tier healthcare.
r Ärztemangel,- = shortage of doctors | Auf dem Land verschärft der *Ärztemangel* die Lage. | In rural areas the shortage of doctors worsens the situation. | Ärzte·mangel=doctors·shortage
e Pflegeversicherung,Pflegeversicherungen = long-term care insurance ~ mandatory in Germany | Die *Pflegeversicherung* hilft bei Kosten für häusliche Hilfe. | Long-term care insurance helps with costs for home care. | Pflege·versicherung=care·insurance
e Selbsthilfegruppe,Selbsthilfegruppen = support group | In einer *Selbsthilfegruppe* tauscht man praktische Erfahrungen aus. | In a support group people exchange practical experiences. | Selbsthilfe·gruppe=self-help·group
e Schweigepflicht,- = medical confidentiality ~ legally binding duty | Alles im Gespräch unterliegt der ärztlichen *Schweigepflicht*. | Everything in the conversation is subject to medical confidentiality. | Schweige·pflicht=silence·duty
// PLACE: hospital
# Departments, exams, procedures, and patient language | B2
e Intensivstation,Intensivstationen = intensive care unit | Nach der Operation kam er zur Beobachtung auf die *Intensivstation*. | After the operation he went to intensive care for observation. | Intensiv·station=intensive·ward
e Chirurgie,- = surgery department | Die *Chirurgie* befindet sich im dritten Obergeschoss. | The surgery department is located on the third floor.
e Kardiologie,- = cardiology department | Zur genaueren Kontrolle bringt man sie in die *Kardiologie*. | For closer monitoring they take her to cardiology.
e Neurologie,- = neurology department | Die *Neurologie* prüft die Nerven und Reflexe. | The neurology department checks the nerves and reflexes.
e Orthopädie,- = orthopaedics department | Mit dem gebrochenen Fuß meldet er sich in der *Orthopädie*. | With the broken foot he checks in at orthopaedics.
e Anästhesie,- = anaesthesiology department | Vorher klärt die *Anästhesie* die passende Narkose. | Beforehand anaesthesiology clarifies the right anaesthetic.
e Visite,Visiten = ward round ~ daily doctors' visit | Die morgendliche *Visite* beginnt um acht Uhr. | The morning ward round begins at eight o'clock.
r Oberarzt,Oberärzte = senior physician | Der *Oberarzt* bespricht den weiteren Plan mit Ihnen. | The senior physician discusses the further plan with you. | Ober·arzt=upper·doctor
r Chefarzt,Chefärzte = chief physician | Der *Chefarzt* leitet die gesamte Abteilung mit viel Erfahrung. | The chief physician leads the entire department with great experience. | Chef·arzt=boss·doctor
r Ultraschall,Ultraschalle = ultrasound | Der *Ultraschall* dauert nur etwa zehn Minuten. | The ultrasound only takes about ten minutes. | Ultra·schall=ultra·sound
e Röntgenaufnahme,Röntgenaufnahmen = X-ray image | Auf der *Röntgenaufnahme* ist kein Riss zu sehen. | On the X-ray image no crack is visible. | Röntgen·aufnahme=X-ray·image
s MRT,MRTs = MRI scan ~ short for Magnetresonanztomografie | Für das Knie hat sie morgen einen Termin zum *MRT*. | For her knee she has an MRI appointment tomorrow.
e Blutabnahme,Blutabnahmen = blood draw | Bitte bleiben Sie vor der *Blutabnahme* nüchtern. | Please remain fasting before the blood draw. | Blut·abnahme=blood·taking
e Magenspiegelung,Magenspiegelungen = gastroscopy ~ patient word, doctors say Gastroskopie | Vor einer *Magenspiegelung* dürfen Sie nichts essen. | Before a gastroscopy you may not eat anything. | Magen·spiegelung=stomach·mirroring
e Einweisung,Einweisungen = hospital referral | Bringen Sie zur Aufnahme bitte die *Einweisung* mit. | Please bring the hospital referral to admission.
r Entlassungsbrief,Entlassungsbriefe = discharge letter | Geben Sie den *Entlassungsbrief* später Ihrem Hausarzt. | Give the discharge letter to your GP later. | Entlassungs·brief=discharge·letter
e Vollnarkose,Vollnarkosen = general anaesthetic | Die Operation erfolgt unter kurzer *Vollnarkose*. | The operation takes place under a brief general anaesthetic. | Voll·narkose=full·narcosis
die örtliche Betäubung = local anaesthetic ~ medical term is Lokalanästhesie | Für die kleine Naht reicht *die örtliche Betäubung*. | For the small stitch a local anaesthetic is enough. | @the local numbing~Doctors also say Lokalanästhesie
r Tropf,- = IV drip ~ patient word, doctors say Infusion | Seit dem Morgen hängt er an einem *Tropf*. | Since morning he has been on an IV drip.
r Herzschrittmacher,Herzschrittmacher = pacemaker | Seit dem Eingriff schlägt sein Herz mit *Herzschrittmacher*. | Since the procedure his heart beats with a pacemaker. | Herz·schrittmacher=heart·pacer
r Aufwachraum,Aufwachräume = recovery room | Nach dem Eingriff bleibt sie kurz im *Aufwachraum*. | After the procedure she stays briefly in the recovery room. | Aufwach·raum=wake-up·room
r Bluthochdruck,- = high blood pressure ~ patient word, doctors say Hypertonie | Viele merken ihren *Bluthochdruck* jahrelang gar nicht. | Many do not notice their high blood pressure for years. | Blut·hochdruck=blood·high-pressure
e Kurzatmigkeit,- = shortness of breath ~ patient word, doctors say Dyspnoe | Bei *Kurzatmigkeit* auf der Treppe sollte man das abklären lassen. | With shortness of breath on the stairs you should get it checked. | Kurz·atmigkeit=short·breathingness
e Blutarmut,- = anaemia ~ patient word, doctors say Anämie | Müdigkeit kann manchmal ein Zeichen für *Blutarmut* sein. | Fatigue can sometimes be a sign of anaemia. | Blut·armut=blood·poverty
e Gelbsucht,- = jaundice ~ patient word, doctors say Ikterus | Bei einer *Gelbsucht* färben sich Haut und Augen gelb. | With jaundice the skin and eyes turn yellow. | Gelb·sucht=yellow·condition
e Lungenentzündung,Lungenentzündungen = pneumonia ~ patient word, doctors say Pneumonie | Die *Lungenentzündung* wird gezielt im Krankenhaus behandelt. | The pneumonia is treated specifically in hospital. | Lungen·entzündung=lung·inflammation
e Blinddarmentzündung,Blinddarmentzündungen = appendicitis ~ patient word, doctors say Appendizitis | Eine akute *Blinddarmentzündung* muss rasch operiert werden. | Acute appendicitis must be operated on quickly. | Blinddarm·entzündung=appendix·inflammation
e Blutvergiftung,Blutvergiftungen = sepsis ~ patient word, doctors say Sepsis | Eine *Blutvergiftung* ist immer ein dringender Notfall. | Sepsis is always an urgent emergency. | Blut·vergiftung=blood·poisoning
r Knochenbruch,Knochenbrüche = broken bone ~ patient word, doctors say Fraktur | Der *Knochenbruch* heilt mit Ruhe meist problemlos aus. | The broken bone usually heals with rest without trouble. | Knochen·bruch=bone·break
e Gehirnerschütterung,Gehirnerschütterungen = concussion ~ medical term is Commotio | Nach einer *Gehirnerschütterung* bleibt man zur Kontrolle hier. | After a concussion you stay here for observation. | Gehirn·erschütterung=brain·shaking
stationär = inpatient ~ staying overnight in hospital | Die Behandlung erfolgt leider doch *stationär* für zwei Nächte. | Unfortunately the treatment will be inpatient for two nights after all.
ansprechbar = responsive ~ able to answer when spoken to | Zum Glück war die Patientin sofort wieder *ansprechbar*. | Luckily the patient was immediately responsive again.
# Medical register, clinical research, and ethics | C1
r Atemzug,Atemzüge = breath | Mach einen tiefen *Atemzug*. | Take a deep breath. | Atem·zug=breath·pull
p Abdominalschmerzen,- = abdominal pain ~ medical term, patients say Bauchschmerzen | Der Patient klagt seit drei Tagen über *Abdominalschmerzen*. | The patient has been complaining of abdominal pain for three days.
e Hypertonie,- = hypertension ~ medical term, patients say Bluthochdruck | Bei unbehandelter *Hypertonie* steigt das Risiko für Gefäßschäden. | With untreated hypertension the risk of vascular damage rises.
e Dyspnoe,- = dyspnoea ~ medical term, patients say Kurzatmigkeit | Die Ärztin dokumentiert eine zunehmende *Dyspnoe* unter Belastung. | The doctor documents increasing dyspnoea on exertion.
e Anämie,Anämien = anaemia ~ medical term, patients say Blutarmut | Im Laborbefund zeigt sich eine leichte *Anämie*. | The lab report shows mild anaemia.
r Ikterus,- = jaundice ~ medical term, patients say Gelbsucht | Ein plötzlicher *Ikterus* erfordert eine sofortige Abklärung der Leber. | Sudden jaundice requires immediate investigation of the liver.
e Pneumonie,Pneumonien = pneumonia ~ medical term, patients say Lungenentzündung | Im Bericht steht der Verdacht auf eine bakterielle *Pneumonie*. | The report states suspicion of bacterial pneumonia.
e Appendizitis,Appendizitiden = appendicitis ~ medical term, patients say Blinddarmentzündung | Nach dem Ultraschall konnte eine *Appendizitis* ausgeschlossen werden. | After the ultrasound appendicitis could be ruled out.
e Sepsis,Sepsen = sepsis ~ medical term, patients say Blutvergiftung | Bei Anzeichen einer *Sepsis* zählt wirklich jede Minute. | With signs of sepsis every single minute really counts.
e Fraktur,Frakturen = fracture ~ medical term, patients say Knochenbruch | Die CT bestätigt eine glatte *Fraktur* ohne Verschiebung. | The CT confirms a clean fracture without displacement.
e Komorbidität,Komorbiditäten = comorbidity ~ co-occurring condition | Jede relevante *Komorbidität* fließt in die Therapieentscheidung ein. | Every relevant comorbidity enters into the treatment decision.
e Inzidenz,Inzidenzen = incidence ~ new cases in a period | Die *Inzidenz* sank nach Einführung des Impfprogramms deutlich. | The incidence dropped markedly after introduction of the vaccine programme.
e Prävalenz,Prävalenzen = prevalence ~ total existing cases | Die *Prävalenz* chronischer Atemwegserkrankungen nimmt im Alter zu. | The prevalence of chronic airway diseases increases with age.
e Differentialdiagnose,Differentialdiagnosen = differential diagnosis | Eine sorgfältige *Differentialdiagnose* verhindert vorschnelle Schlüsse. | A careful differential diagnosis prevents hasty conclusions.
e Doppelblindstudie,Doppelblindstudien = double-blind study | In einer *Doppelblindstudie* weiß niemand, wer den Wirkstoff erhält. | In a double-blind study nobody knows who receives the drug. | Doppel·blind·studie=double·blind·study
e Placebogruppe,Placebogruppen = placebo group | Die Werte werden anschließend mit der *Placebogruppe* verglichen. | The values are subsequently compared with the placebo group. | Placebo·gruppe=placebo·group
e Randomisierung,Randomisierungen = randomization | Saubere *Randomisierung* verringert Verzerrungen in klinischen Studien. | Clean randomization reduces bias in clinical trials.
e Leitlinie,Leitlinien = clinical guideline | Die aktuelle *Leitlinie* empfiehlt zunächst eine konservative Therapie. | The current clinical guideline recommends conservative therapy first. | Leit·linie=guide·line
evidenzbasiert = evidence-based | Gute Entscheidungen in der Klinik bleiben streng *evidenzbasiert*. | Good decisions in the clinic remain strictly evidence-based. | evidenz·basiert=evidence·based
verabreichen = to administer ~ formal medical verb for giving medicine | Das Team darf das Mittel nur intravenös *verabreichen*. | The team may administer the agent only intravenously.
e Patientenautonomie,- = patient autonomy | Jede Aufklärung dient dem Schutz der *Patientenautonomie*. | Every consultation serves to protect patient autonomy. | Patienten·autonomie=patient·autonomy
e Einwilligungsfähigkeit,- = capacity to consent | Vor dem Eingriff prüfen Ärztinnen die *Einwilligungsfähigkeit*. | Before the procedure doctors check the capacity to consent. | Einwilligungs·fähigkeit=consent·ability
e Ethikkommission,Ethikkommissionen = ethics committee | Ohne Votum der *Ethikkommission* darf die Studie nicht starten. | Without approval from the ethics committee the study cannot start. | Ethik·kommission=ethics·committee
e Triage,- = triage ~ prioritizing care when resources are scarce | Eine faire *Triage* erfordert klare und transparente Kriterien. | Fair triage requires clear and transparent criteria.
e Sterbebegleitung,- = end-of-life care | Eine einfühlsame *Sterbebegleitung* entlastet auch die Angehörigen. | Compassionate end-of-life care also eases the burden on relatives. | Sterbe·begleitung=dying·accompaniment
s Hospiz,Hospize = hospice | Im *Hospiz* stehen Würde und Ruhe an erster Stelle. | In the hospice dignity and peace come first.
r Hirntod,- = brain death | Erst nach strenger Prüfung darf der *Hirntod* festgestellt werden. | Only after strict examination may brain death be declared. | Hirn·tod=brain·death
e Organspende,Organspenden = organ donation | Ein offenes Gespräch über *Organspende* erspart Familien Zweifel. | An open conversation about organ donation spares families doubt. | Organ·spende=organ·donation
e Therapiezieländerung,Therapiezieländerungen = shift in treatment goal ~ e.g. curative to palliative | Eine *Therapiezieländerung* wird stets gemeinsam mit der Familie besprochen. | A shift in treatment goal is always discussed together with the family. | Therapie·ziel·änderung=therapy·goal·change
// PLACE: mind
# Therapy, perception, bias, and Freudian terms | C1
e Psychotherapie,Psychotherapien = psychotherapy | Eine *Psychotherapie* bietet einen geschützten Raum für neue Wege. | Psychotherapy offers a protected space for new paths.
e Verhaltenstherapie,Verhaltenstherapien = behavioural therapy | In der *Verhaltenstherapie* üben wir kleine Veränderungen im Alltag. | In behavioural therapy we practise small changes in everyday life. | Verhaltens·therapie=behaviour·therapy
e Tiefenpsychologie,- = psychodynamic psychology | Die *Tiefenpsychologie* blickt oft auf frühe Beziehungserfahrungen. | Psychodynamic psychology often looks at early relationship experiences. | Tiefen·psychologie=depth·psychology
e Psychoanalyse,- = psychoanalysis | Die klassische *Psychoanalyse* prägte viele Begriffe unserer Alltagssprache. | Classical psychoanalysis shaped many terms of our everyday language.
e Traumatherapie,Traumatherapien = trauma therapy | Eine behutsame *Traumatherapie* geht immer vom Sicherheitsgefühl aus. | Gentle trauma therapy always starts from a sense of safety. | Trauma·therapie=trauma·therapy
s Erstgespräch,Erstgespräche = initial consultation | Ein unverbindliches *Erstgespräch* hilft, die passende Person zu finden. | A non-binding initial consultation helps find the right person. | Erst·gespräch=first·talk
e Therapiestunde,Therapiestunden = therapy session | Eine reguläre *Therapiestunde* dauert in Deutschland fünfzig Minuten. | A regular therapy session lasts fifty minutes in Germany. | Therapie·stunde=therapy·hour
e Resilienz,- = resilience ~ inner capacity to adapt and recover | Verlässliche Beziehungen stärken die *Resilienz* in schweren Phasen. | Reliable relationships strengthen resilience during hard phases.
e Selbstwirksamkeit,- = self-efficacy ~ belief in one's ability to act | Kleine Erfolge nähren das Gefühl von *Selbstwirksamkeit*. | Small successes nourish the feeling of self-efficacy. | Selbst·wirksamkeit=self·effectiveness
e Achtsamkeit,- = mindfulness | *Achtsamkeit* bedeutet, den Moment ohne vorschnelles Urteil wahrzunehmen. | Mindfulness means noticing the moment without hasty judgment.
s Unbewusste,- = the unconscious ~ Freudian term, distinct from Unterbewusstsein | Nach Freud wirkt das *Unbewusste* oft still im Hintergrund. | According to Freud the unconscious often works quietly in the background.
s Über-Ich,- = superego ~ Freud's internalized moral voice | Ein strenges *Über-Ich* macht uns manchmal unnötig hart gegen uns selbst. | A strict superego sometimes makes us unnecessarily hard on ourselves.
e Verdrängung,Verdrängungen = repression ~ pushing painful feelings out of view | Kurzfristig schützt *Verdrängung*, langfristig kostet sie viel Kraft. | Short-term repression protects, long-term it costs a lot of energy.
e Projektion,Projektionen = projection ~ attributing own feelings to others | Manche Kritik entsteht aus unbemerkter *Projektion* eigener Wünsche. | Some criticism arises from unnoticed projection of one's own wishes.
e Übertragung,Übertragungen = transference ~ redirecting past feelings onto someone new | In der Therapie wird *Übertragung* behutsam gemeinsam angeschaut. | In therapy transference is gently looked at together.
r Abwehrmechanismus,Abwehrmechanismen = defence mechanism | Humor kann manchmal ein hilfreicher *Abwehrmechanismus* im Alltag sein. | Humour can sometimes be a helpful defence mechanism in everyday life. | Abwehr·mechanismus=defence·mechanism
e Rationalisierung,Rationalisierungen = rationalization ~ finding logical-sounding excuses | *Rationalisierung* versteckt oft verletzte Gefühle hinter kühlen Argumenten. | Rationalization often hides hurt feelings behind cool arguments.
e Fehlleistung,Fehlleistungen = Freudian slip ~ also everyday slip-up | Ein peinlicher Irrtum wird scherzhaft eine Freudsche *Fehlleistung* genannt. | An embarrassing mistake is jokingly called a Freudian slip. | Fehl·leistung=miss·performance
r Versprecher,Versprecher = slip of the tongue | Nicht jeder kleine *Versprecher* hat eine tiefe Bedeutung. | Not every small slip of the tongue has a deep meaning. | Ver·sprecher=mis·speaker
r Narzissmus,- = narcissism ~ often used loosely in everyday German | Im Alltag wird *Narzissmus* heute deutlich breiter verwendet als früher. | In everyday life narcissism is used much more broadly today than before.
e Wahrnehmungsverzerrung,Wahrnehmungsverzerrungen = perceptual distortion | Müdigkeit begünstigt manche *Wahrnehmungsverzerrung* in stressigen Gesprächen. | Fatigue encourages many a perceptual distortion in stressful talks. | Wahrnehmungs·verzerrung=perception·distortion
r Bestätigungsfehler,Bestätigungsfehler = confirmation bias | Der *Bestätigungsfehler* lässt uns passende Fakten lieber glauben. | Confirmation bias makes us prefer to believe facts that fit. | Bestätigungs·fehler=confirmation·error
r Halo-Effekt,Halo-Effekte = halo effect ~ one trait colours the whole view | Durch den *Halo-Effekt* wirkt jemand sympathischer als belegt. | Through the halo effect someone seems more likable than evidenced.
die kognitive Dissonanz = cognitive dissonance | *Die kognitive Dissonanz* entsteht, wenn Handeln und Werte kollidieren. | Cognitive dissonance arises when actions and values collide. | @the cognitive dissonance~Discomfort when beliefs and actions clash
e Bindungstheorie,Bindungstheorien = attachment theory | Die *Bindungstheorie* beschreibt, wie frühe Nähe Vertrauen formt. | Attachment theory describes how early closeness shapes trust. | Bindungs·theorie=bonding·theory
e Bewältigungsstrategie,Bewältigungsstrategien = coping strategy | Schreiben kann eine wohltuende *Bewältigungsstrategie* sein. | Writing can be a soothing coping strategy. | Bewältigungs·strategie=coping·strategy
s Verhaltensmuster,Verhaltensmuster = behaviour pattern | Ein altes *Verhaltensmuster* lässt sich mit Geduld freundlich umlernen. | An old behaviour pattern can be gently relearned with patience. | Verhaltens·muster=behaviour·pattern
r Glaubenssatz,Glaubenssätze = core belief ~ inner rule someone lives by | Ein alter *Glaubenssatz* darf später durchaus neu geprüft werden. | An old core belief may certainly be examined anew later. | Glaubens·satz=belief·sentence
e Ambivalenz,Ambivalenzen = ambivalence ~ holding mixed feelings at once | Bei *Ambivalenz* dürfen zwei gegensätzliche Gefühle gleichzeitig bestehen. | With ambivalence two opposing feelings may exist at the same time.
e Empathie,- = empathy | Echte *Empathie* hört zu, ohne sofort Lösungen anzubieten. | Genuine empathy listens without immediately offering solutions.
e Selbstreflexion,- = self-reflection | Ruhige *Selbstreflexion* trennt eigene Bedürfnisse von fremden Erwartungen. | Quiet self-reflection separates one's own needs from others' expectations. | Selbst·reflexion=self·reflection
`);

addWordPack(`
// === Batch B05 ===
// PLACE: train
# Missed connections, refunds and night trains | B1
r Umweg,Umwege = detour | Wir haben einen kleinen *Umweg* gemacht. | We made a little detour. | Um·weg=around·way
r Anschlusszug,Anschlusszüge = connecting train | Leider haben wir den *Anschlusszug* verpasst. | Unfortunately we missed the connecting train. | Anschluss·zug=connection·train
p Fahrgastrechte,- = passenger rights | Bei Verspätung gelten deine *Fahrgastrechte*. | In case of delay your passenger rights apply. | Fahrgast·rechte=passenger·rights
e Rückerstattung,Rückerstattungen = refund | Ich beantrage eine *Rückerstattung* online. | I am requesting a refund online. | Rück·erstattung=back·reimbursement
e Zugbindung,- = train-specific restriction ~ ticket valid only on the booked train | Ab zwanzig Minuten entfällt die *Zugbindung*. | From twenty minutes delay the train restriction is lifted. | Zug·bindung=train·binding
r Schienenersatzverkehr,- = rail replacement bus service | Wegen Bauarbeiten fährt heute *Schienenersatzverkehr*. | Due to construction a rail replacement service runs today. | Schienen·ersatz·verkehr=rail·replacement·traffic
e Entschädigung,Entschädigungen = compensation | Ab einer Stunde gibt es *Entschädigung*. | After one hour there is compensation.
e Stornierung,Stornierungen = cancellation | Die *Stornierung* kostet hier zehn Euro. | The cancellation costs ten euros here.
umbuchen = to rebook | Können Sie mich bitte *umbuchen*? | Could you please rebook me? | um·buchen=over·book
erstatten = to refund | Die Bahn wird das Geld *erstatten*. | The railway will refund the money.
r Bahnsteig,Bahnsteige = platform | Wir treffen uns direkt am *Bahnsteig*. | We will meet right on the platform. | Bahn·steig=railway·platform
r Kopfbahnhof,Kopfbahnhöfe = terminus station | München Hauptbahnhof ist ein großer *Kopfbahnhof*. | Munich Central Station is a large terminus station. | Kopf·bahnhof=head·station~Tracks end at the station hall so trains reverse out
e Endstation,Endstationen = final stop | Alle steigen an der *Endstation* aus. | Everyone gets off at the final stop. | End·station=end·station
r Nachtzug,Nachtzüge = night train | Im Sommer fahren wir im *Nachtzug*. | In summer we travel on the night train. | Nacht·zug=night·train
r Liegewagen,Liegewagen = couchette car | Im *Liegewagen* teilen sich vier Personen das Abteil. | In the couchette car four people share the compartment. | Liege·wagen=lying·car
r Schlafwagen,Schlafwagen = sleeper car | Der *Schlafwagen* ist ruhiger als das normale Abteil. | The sleeper car is quieter than the regular compartment. | Schlaf·wagen=sleep·car
s Bordbistro,Bordbistros = onboard bistro | Holst du uns Kaffee im *Bordbistro*? | Will you get us coffee from the onboard bistro? | Bord·bistro=board·bistro
r Speisewagen,Speisewagen = dining car | Im *Speisewagen* gibt es warme Suppe. | There is hot soup in the dining car. | Speise·wagen=dining·car
r Ruhebereich,Ruhebereiche = quiet zone | Bitte telefoniere nicht im *Ruhebereich*. | Please do not make phone calls in the quiet zone. | Ruhe·bereich=quiet·zone
r Wagenstandsanzeiger,Wagenstandsanzeiger = carriage position display | Schau mal auf den *Wagenstandsanzeiger*. | Take a look at the carriage position display. | Wagenstands·anzeiger=carriage-position·indicator
s Abteil,Abteile = compartment | Unser *Abteil* liegt ganz vorne im Zug. | Our compartment is right at the front of the train.
s Gepäckfach,Gepäckfächer = luggage rack | Mein Koffer passt ins *Gepäckfach*. | My suitcase fits in the luggage rack. | Gepäck·fach=luggage·rack
r Fensterplatz,Fensterplätze = window seat | Ich sitze am liebsten auf einem *Fensterplatz*. | I prefer sitting in a window seat. | Fenster·platz=window·seat
r Gangplatz,Gangplätze = aisle seat | Haben Sie noch einen *Gangplatz* frei? | Do you still have an aisle seat free? | Gang·platz=aisle·seat
e Sitzplatzreservierung,Sitzplatzreservierungen = seat reservation | Am Freitag lohnt sich eine *Sitzplatzreservierung*. | On Fridays a seat reservation is worth it. | Sitzplatz·reservierung=seat·reservation
e Reisedauer,- = travel duration | Die *Reisedauer* beträgt knapp vier Stunden. | The travel duration is just under four hours. | Reise·dauer=travel·duration
r Regionalexpress,Regionalexpresse = regional express train | Der *Regionalexpress* hält nicht überall. | The regional express does not stop everywhere.
r Fernverkehr,- = long-distance rail traffic | Der ICE gehört zum *Fernverkehr*. | The ICE belongs to long-distance traffic. | Fern·verkehr=far·traffic
r Nahverkehr,- = local public transport | Das Ticket gilt nur im *Nahverkehr*. | The ticket is only valid on local transport. | Nah·verkehr=near·traffic
r Sparpreis,Sparpreise = saver fare ~ cheaper ticket tied to one train | Ich habe früh einen *Sparpreis* gebucht. | I booked a saver fare early. | Spar·preis=saving·price
r Flexpreis,Flexpreise = flexible fare ~ valid on any train that day | Mit dem *Flexpreis* bleibst du spontan. | With the flexible fare you stay spontaneous. | Flex·preis=flexible·price
// PLACE: train
# Railway policy, commuting and announcements | B2
r Pendler,Pendler = commuter | Viele *Pendler* steigen morgens um sieben ein. | Many commuters board at seven in the morning.
e Pendlerpauschale,Pendlerpauschalen = commuter tax allowance ~ German tax deduction per km to work | Die *Pendlerpauschale* entlastet lange Arbeitswege. | The commuter allowance eases long commutes. | Pendler·pauschale=commuter·flat-rate
e Infrastruktur,Infrastrukturen = infrastructure | Die *Infrastruktur* braucht dringend neue Investitionen. | The infrastructure urgently needs new investment.
r Investitionsstau,- = investment backlog | Experten warnen vor einem jahrelangen *Investitionsstau*. | Experts warn of a years-long investment backlog. | Investitions·stau=investment·jam
e Sanierung,Sanierungen = renovation ~ major track or building overhaul | Nach der *Sanierung* sollen Züge pünktlicher fahren. | After the overhaul trains should run more punctually.
r Ausbau,- = expansion | Der *Ausbau* der Strecke dauert Jahre. | The expansion of the line takes years.
r Taktverkehr,- = regular-interval timetable | Ein dichter *Taktverkehr* macht Umstiege berechenbar. | A frequent regular-interval timetable makes transfers predictable. | Takt·verkehr=beat·traffic
r Deutschlandtakt,- = nationwide synchronized timetable ~ German rail planning concept | Der *Deutschlandtakt* soll Anschlüsse bundesweit abstimmen. | The synchronized national timetable aims to align connections nationwide. | Deutschland·takt=Germany·rhythm
e Verlässlichkeit,- = reliability | Für Berufstätige zählt vor allem *Verlässlichkeit*. | For working people reliability counts above all.
e Pünktlichkeitsquote,Pünktlichkeitsquoten = punctuality rate | Die *Pünktlichkeitsquote* sank im letzten Quartal. | The punctuality rate fell in the last quarter. | Pünktlichkeits·quote=punctuality·rate
e Verkehrsverlagerung,- = modal shift in transport ~ moving trips from road and air to rail | Die *Verkehrsverlagerung* auf die Schiene stockt. | The shift of traffic onto rail is stalling. | Verkehrs·verlagerung=traffic·shift
e Verkehrswende,- = mobility transition | Ohne gute Züge gelingt keine *Verkehrswende*. | Without good trains no mobility transition succeeds. | Verkehrs·wende=traffic·turn
s Deutschlandticket,- = nationwide local transit pass ~ monthly flat-rate pass in Germany | Seit Mai nutze ich das *Deutschlandticket*. | Since May I have been using the Deutschlandticket. | Deutschland·ticket=Germany·ticket
e Auslastung,- = occupancy rate | Die *Auslastung* ist am Sonntagabend extrem hoch. | Occupancy is extremely high on Sunday evening.
überfüllt = overcrowded | Der Zug war wieder komplett *überfüllt*. | The train was completely overcrowded again.
e Kapazität,Kapazitäten = capacity | Die alte Strecke erreicht ihre *Kapazität*. | The old line is reaching its capacity.
e Streckensperrung,Streckensperrungen = track closure | Eine *Streckensperrung* legt den Verkehr lahm. | A track closure brings traffic to a standstill. | Strecken·sperrung=line·closure
r Engpass,Engpässe = bottleneck | Am Knotenpunkt entsteht täglich ein *Engpass*. | A bottleneck forms daily at the junction. | Eng·pass=narrow·pass
e Betriebsstörung,Betriebsstörungen = operational disruption | Wegen einer *Betriebsstörung* warten wir weiter. | Because of an operational disruption we keep waiting. | Betriebs·störung=operation·disruption
e Weichenstörung,Weichenstörungen = points failure ~ switch malfunction common in German announcements | Schon wieder eine *Weichenstörung* vor Köln. | Another points failure outside Cologne. | Weichen·störung=switch·disruption
e Signalstörung,Signalstörungen = signal failure | Eine *Signalstörung* verzögert unsere Weiterfahrt. | A signal failure is delaying our onward journey. | Signal·störung=signal·disruption
e Verzögerung,Verzögerungen = delay ~ formal announcement word | Es kommt zu geringen *Verzögerungen*. | Minor delays are occurring.
r Fahrdienstleiter,Fahrdienstleiter = train dispatcher | Der *Fahrdienstleiter* gibt das Gleis frei. | The train dispatcher clears the track. | Fahrdienst·leiter=operations·controller
sich verzögern = to be delayed | Die Ankunft wird sich leicht *verzögern*. | The arrival will be slightly delayed.
abgehackt = choppy ~ broken sound over speakers | Die Durchsage klang total *abgehackt*. | The announcement sounded completely choppy.
r Ausfall,Ausfälle = cancellation ~ dropped train service | Ein *Ausfall* wurde erst spät angezeigt. | A cancellation was only displayed late.
e Gleisänderung,Gleisänderungen = platform change | Achtung, es gibt eine kurzfristige *Gleisänderung*. | Attention, there is a last-minute platform change. | Gleis·änderung=track·change
e Odyssee,Odysseen = odyssey ~ long chaotic journey | Unsere Rückfahrt wurde zur echten *Odyssee*. | Our return trip turned into a real odyssey.
gestrandet = stranded | Um Mitternacht waren wir in Ulm *gestrandet*. | At midnight we were stranded in Ulm.
sich durchschlagen = to scrape through ~ manage with improvisation | Mit Regionalzügen mussten wir uns *durchschlagen*. | We had to get through using regional trains.
ausgerechnet = of all things ~ ironic bad luck | *Ausgerechnet* mein Zug fiel aus. | Of all trains, mine was cancelled.
aufatmen = to breathe a sigh of relief | Als die Türen aufgingen, konnten wir *aufatmen*. | When the doors opened we could breathe a sigh of relief. | auf·atmen=up·breathe
// PLACE: town
# Directions, distances and town buildings | A1
r Ort,Orte = place | Das ist ein schöner *Ort*. | This is a beautiful place.
nach links = to the left | Gehen Sie an der Bank *nach links*. | Go to the left at the bank. | @to left~Direction uses nach without an article, unlike English "to the left".
nach rechts = to the right | Dann biegen Sie *nach rechts* ab. | Then turn to the right. | @to right~Fixed directional phrase with nach and no article.
hier entlang = this way | Bitte kommen Sie *hier entlang*. | Please come this way. | @here along~Entlang follows the word it marks: literally "here along".
da vorne = up ahead | Der Bahnhof ist gleich *da vorne*. | The train station is right up ahead. | @there forward~Spoken pair for something visible just ahead of you.
da hinten = back there | Die Post liegt *da hinten*. | The post office is back there. | @there behind~Spoken pair pointing farther back behind or past something.
nebenan = next door | Das Café ist direkt *nebenan*. | The café is right next door. | neben·an=beside·on
dazwischen = in between | Der Park liegt genau *dazwischen*. | The park lies right in between. | da·zwischen=there·between
dahinter = behind it | Die Schule steht direkt *dahinter*. | The school stands right behind it. | da·hinter=there·behind
nicht weit = not far | Das Hotel ist *nicht weit*. | The hotel is not far. | @not far~Short answer dropping "es ist" when giving nearby directions.
r Wegweiser,Wegweiser = signpost | Der *Wegweiser* zeigt zum Marktplatz. | The signpost points to the market square. | Weg·weiser=way·pointer
e Station,Stationen = stop | Wir steigen an dieser *Station* aus. | We get off at this stop.
r Stadtrand,Stadtränder = outskirts of town | Meine Tante wohnt am *Stadtrand*. | My aunt lives on the outskirts of town. | Stadt·rand=city·edge
s Freibad,Freibäder = outdoor swimming pool | Im Sommer gehen wir ins *Freibad*. | In summer we go to the outdoor pool. | Frei·bad=open·bath
s Hallenbad,Hallenbäder = indoor swimming pool | Im Winter öffnet das *Hallenbad* früh. | In winter the indoor pool opens early. | Hallen·bad=hall·bath
r Buchladen,Buchläden = bookshop | Neben dem Café gibt es einen *Buchladen*. | Next to the café there is a bookshop. | Buch·laden=book·shop
r Blumenladen,Blumenläden = flower shop | Ich kaufe Rosen im *Blumenladen*. | I am buying roses at the flower shop. | Blumen·laden=flower·shop
s Gasthaus,Gasthäuser = inn | Das alte *Gasthaus* hat gutes Essen. | The old inn has good food. | Gast·haus=guest·house
e Pizzeria,Pizzerien = pizzeria | Die *Pizzeria* macht frische Pizza. | The pizzeria makes fresh pizza.
r Stadtpark,Stadtparks = city park | Wir laufen gern durch den *Stadtpark*. | We like walking through the city park. | Stadt·park=city·park
e Sparkasse,Sparkassen = savings bank | Die *Sparkasse* ist gegenüber dem Rathaus. | The savings bank is opposite the town hall. | Spar·kasse=savings·chest
e Feuerwache,Feuerwachen = fire station | Die *Feuerwache* liegt an der Hauptstraße. | The fire station is on the main street. | Feuer·wache=fire·watch
s Fundbüro,Fundbüros = lost and found office | Frag mal im *Fundbüro* nach deiner Tasche. | Ask at the lost and found office about your bag. | Fund·büro=find·office
e Touristeninformation,Touristeninformationen = tourist office | Die *Touristeninformation* hat einen kostenlosen Stadtplan. | The tourist office has a free city map. | Touristen·information=tourist·information
e Gasse,Gassen = narrow lane | Die kleine *Gasse* führt zum Fluss. | The narrow lane leads to the river.
e Unterführung,Unterführungen = underpass | Geh durch die *Unterführung* zum Gleis. | Go through the underpass to the platform. | Unter·führung=under·passage
e Sackgasse,Sackgassen = dead-end street | Achtung, das ist eine *Sackgasse*. | Watch out, that is a dead-end street. | Sack·gasse=sack·lane
e Hauptstraße,Hauptstraßen = main street | Das Rathaus liegt an der *Hauptstraße*. | The town hall is on the main street. | Haupt·straße=main·street
e Nebenstraße,Nebenstraßen = side street | Mein Hotel liegt in einer *Nebenstraße*. | My hotel is on a side street. | Neben·straße=side·street
// PLACE: town
# Neighbourhoods, city history and tips | B1
e Laterne,Laternen = street lamp, lantern | Das Auto steht unter der *Laterne*. | The car is parked under the street lamp.
s Wahrzeichen,Wahrzeichen = landmark | Der Turm ist das *Wahrzeichen* der Stadt. | The tower is the landmark of the city. | Wahr·zeichen=true·sign
e Stadtführung,Stadtführungen = guided city tour | Morgen machen wir eine *Stadtführung*. | Tomorrow we are doing a guided city tour. | Stadt·führung=city·tour
r Rundgang,Rundgänge = walking tour | Der *Rundgang* dauert etwa zwei Stunden. | The walking tour takes about two hours. | Rund·gang=round·walk
r Stadtkern,Stadtkerne = city centre | Im *Stadtkern* fahren keine Autos. | No cars drive in the city centre. | Stadt·kern=city·core
s Fachwerkhaus,Fachwerkhäuser = half-timbered house | In Quedlinburg stehen viele *Fachwerkhäuser*. | Many half-timbered houses stand in Quedlinburg. | Fachwerk·haus=timber-frame·house
e Architektur,Architekturen = architecture | Die *Architektur* verbindet Alt und Neu. | The architecture connects old and new.
r Charme,- = charm | Das Viertel hat seinen ganz eigenen *Charme*. | The district has its very own charm.
beschaulich = peaceful | Sonntags wirkt die Altstadt richtig *beschaulich*. | On Sundays the old town seems really peaceful.
s Szeneviertel,Szeneviertel = trendy neighbourhood | Abends ist das *Szeneviertel* immer voll. | In the evening the trendy neighbourhood is always busy. | Szene·viertel=scene·quarter
empfehlenswert = recommendable | Das kleine Museum ist wirklich *empfehlenswert*. | The small museum is really worth recommending. | empfehlens·wert=recommendation·worth
erbaut = built ~ formal word for historic buildings | Das Tor wurde im Mittelalter *erbaut*. | The gate was built in the Middle Ages.
gegründet = founded | Die Stadt wurde vor tausend Jahren *gegründet*. | The city was founded a thousand years ago.
r Wiederaufbau,- = reconstruction | Nach dem Krieg begann der *Wiederaufbau*. | After the war reconstruction began. | Wieder·aufbau=re·building
zerstört = destroyed | Teile der Mauer wurden damals *zerstört*. | Parts of the wall were destroyed back then.
e Stadtmauer,Stadtmauern = city wall | Man kann noch auf der *Stadtmauer* laufen. | You can still walk on the city wall. | Stadt·mauer=city·wall
s Stadttor,Stadttore = city gate | Durch das alte *Stadttor* ging jeder Weg. | Every road passed through the old city gate. | Stadt·tor=city·gate
e Zunft,Zünfte = guild | Früher prägte jede *Zunft* eine Straße. | Formerly each guild shaped a street.
r Handelsweg,Handelswege = trade route | Die Stadt lag an einem wichtigen *Handelsweg*. | The city lay on an important trade route. | Handels·weg=trade·route
e Blütezeit,Blütezeiten = heyday | Die *Blütezeit* begann im sechzehnten Jahrhundert. | The heyday began in the sixteenth century. | Blüte·zeit=bloom·time
e Gedenktafel,Gedenktafeln = commemorative plaque | Eine *Gedenktafel* erinnert an den Dichter. | A plaque commemorates the poet. | Gedenk·tafel=remembrance·board
e Fußgängerbrücke,Fußgängerbrücken = footbridge | Über die *Fußgängerbrücke* kommst du zum Park. | Across the footbridge you reach the park. | Fußgänger·brücke=pedestrian·bridge
e Allee,Alleen = tree-lined avenue | Eine lange *Allee* führt zum Schloss. | A long tree-lined avenue leads to the palace.
r Hinterhof,Hinterhöfe = inner courtyard | Im *Hinterhof* versteckt sich ein ruhiges Café. | In the courtyard a quiet café hides. | Hinter·hof=back·yard
s Kopfsteinpflaster,- = cobblestone | Auf dem *Kopfsteinpflaster* fährt man langsam. | On cobblestones you drive slowly. | Kopfstein·pflaster=cobblestone·paving
e Promenade,Promenaden = promenade | Wir spazieren am Abend die *Promenade* entlang. | In the evening we stroll along the promenade.
r Abstecher,Abstecher = side trip | Ein kurzer *Abstecher* zur Burg lohnt sich. | A short side trip to the castle is worth it.
erkunden = to explore | Am besten kann man den Kiez zu Fuß *erkunden*. | It is best to explore the neighbourhood on foot.
// PLACE: hotel
# Stays, complaints and holiday planning | B1
s Einzelzimmer,Einzelzimmer = single room | Ich habe ein ruhiges *Einzelzimmer* gebucht. | I booked a quiet single room. | Einzel·zimmer=single·room
s Doppelzimmer,Doppelzimmer = double room | Das *Doppelzimmer* hat einen kleinen Balkon. | The double room has a small balcony. | Doppel·zimmer=double·room
e Halbpension,- = half board ~ breakfast and one main meal included | Bei *Halbpension* ist das Abendessen dabei. | With half board dinner is included. | Halb·pension=half·board
e Vollpension,- = full board | Wir haben dieses Jahr *Vollpension* gewählt. | We chose full board this year. | Voll·pension=full·board
s Frühstücksbuffet,Frühstücksbuffets = breakfast buffet | Das *Frühstücksbuffet* öffnet schon um halb sieben. | The breakfast buffet opens at half past six. | Frühstücks·buffet=breakfast·buffet
e Übernachtung,Übernachtungen = overnight stay | Eine *Übernachtung* kostet hundertzwanzig Euro. | One overnight stay costs one hundred twenty euros. | Über·nachtung=over·nighting
e Kurtaxe,Kurtaxen = tourist tax ~ small nightly fee in German resort towns | Die *Kurtaxe* bezahlt man erst vor Ort. | You only pay the tourist tax on site. | Kur·taxe=spa·tax
e Schlüsselkarte,Schlüsselkarten = key card | Meine *Schlüsselkarte* funktioniert nicht mehr. | My key card does not work anymore. | Schlüssel·karte=key·card
e Klimaanlage,Klimaanlagen = air conditioning | Die *Klimaanlage* ist nachts zu laut. | The air conditioning is too loud at night. | Klima·anlage=climate·system
e Minibar,Minibars = minibar | Getränke aus der *Minibar* sind ziemlich teuer. | Drinks from the minibar are quite expensive.
r Zimmerservice,- = room service | Wir bestellen heute Abend den *Zimmerservice*. | We are ordering room service tonight. | Zimmer·service=room·service
r Meerblick,- = sea view | Das Zimmer mit *Meerblick* war leider weg. | The room with a sea view was unfortunately gone. | Meer·blick=sea·view
verstopft = clogged | Der Abfluss im Bad ist *verstopft*. | The drain in the bathroom is clogged.
defekt = broken ~ out of order | Der Aufzug ist seit gestern *defekt*. | The lift has been out of order since yesterday.
dreckig = dirty | Das Handtuch war leider noch *dreckig*. | The towel was unfortunately still dirty.
e Beschwerde,Beschwerden = complaint | Wir haben eine *Beschwerde* an der Rezeption eingereicht. | We submitted a complaint at reception.
r Wasserschaden,Wasserschäden = water damage | Im Flur gibt es einen *Wasserschaden*. | There is water damage in the hallway. | Wasser·schaden=water·damage
r Preisnachlass,Preisnachlässe = price reduction | Nach dem Ärger bekamen wir einen *Preisnachlass*. | After the trouble we got a price reduction. | Preis·nachlass=price·discount
unzumutbar = unacceptable ~ unreasonable to put up with | Der Gestank im Zimmer war *unzumutbar*. | The smell in the room was unacceptable.
r Strandurlaub,Strandurlaube = beach holiday | Nach der Prüfung brauche ich einen *Strandurlaub*. | After the exam I need a beach holiday. | Strand·urlaub=beach·holiday
r Wanderurlaub,Wanderurlaube = hiking holiday | In Tirol machen wir oft *Wanderurlaub*. | In Tyrol we often go on a hiking holiday. | Wander·urlaub=hiking·holiday
r Skiurlaub,Skiurlaube = skiing holiday | Unser *Skiurlaub* fällt wegen Schneemangels aus. | Our skiing holiday is cancelled due to lack of snow. | Ski·urlaub=ski·holiday
r Städtetrip,Städtetrips = city break | Am langen Wochenende planen wir einen *Städtetrip*. | On the long weekend we are planning a city break. | Städte·trip=city·trip
e Pauschalreise,Pauschalreisen = package holiday | Bei der *Pauschalreise* ist der Transfer inklusive. | With the package holiday the transfer is included. | Pauschal·reise=lump-sum·trip
e Ferienwohnung,Ferienwohnungen = holiday flat | Mit Kindern ist eine *Ferienwohnung* praktischer. | With children a holiday flat is more practical. | Ferien·wohnung=holiday·flat
e Pension,Pensionen = guesthouse | Die kleine *Pension* wird familiär geführt. | The small guesthouse is family-run.
s Reiseziel,Reiseziele = destination | Welches *Reiseziel* gefällt euch am besten? | Which destination do you like best? | Reise·ziel=travel·goal
e Reisekasse,- = travel kitty ~ shared holiday budget | Alle zahlen in die *Reisekasse* ein. | Everyone pays into the travel kitty. | Reise·kasse=travel·cashbox
s Reisetagebuch,Reisetagebücher = travel journal | Jeden Abend schreibe ich ins *Reisetagebuch*. | Every evening I write in my travel journal. | Reise·tagebuch=travel·diary
unvergesslich = unforgettable | Der Abend am See war *unvergesslich*. | The evening by the lake was unforgettable.
// PLACE: hotel
# Tourism impacts, cancellations and travel writing | B2
e Rückkehr,- = return | Nach ihrer *Rückkehr* war alles anders. | After her return everything was different. | Rück·kehr=back·turn
r Massentourismus,- = mass tourism | Der *Massentourismus* belastet viele Küstenstädte. | Mass tourism strains many coastal towns. | Massen·tourismus=mass·tourism
r Übertourismus,- = overtourism | Venedig kämpft seit Jahren gegen *Übertourismus*. | Venice has fought overtourism for years. | Über·tourismus=over·tourism
r Ökotourismus,- = ecotourism | Echter *Ökotourismus* schützt sensible Lebensräume. | Genuine ecotourism protects fragile habitats. | Öko·tourismus=eco·tourism
e Wertschöpfung,- = value creation | Die regionale *Wertschöpfung* bleibt oft gering. | Regional value creation often stays low. | Wert·schöpfung=value·creation
e Einnahmequelle,Einnahmequellen = source of income | Der Tourismus ist hier die wichtigste *Einnahmequelle*. | Tourism is the main source of income here. | Einnahme·quelle=income·source
r Wohnraummangel,- = housing shortage | Ferienwohnungen verschärfen den *Wohnraummangel*. | Holiday flats worsen the housing shortage. | Wohnraum·mangel=housing·shortage
e Hauptsaison,Hauptsaisonen = peak season | In der *Hauptsaison* steigen die Preise stark. | In peak season prices rise sharply. | Haupt·saison=main·season
e Nebensaison,Nebensaisonen = off-season | Wir reisen bewusst in der *Nebensaison*. | We deliberately travel in the off-season. | Neben·saison=side·season
e Beeinträchtigung,Beeinträchtigungen = impairment ~ negative impact on residents or guests | Die Stadt möchte die *Beeinträchtigung* der Anwohner senken. | The city wants to reduce the impact on residents.
r Einheimische,Einheimischen = local ~ noun declines like an adjective | Viele *Einheimische* meiden die überfüllte Altstadt. | Many locals avoid the overcrowded old town.
kommerzialisiert = commercialised | Der Markt wirkt inzwischen stark *kommerzialisiert*. | The market now feels heavily commercialised.
authentisch = authentic | Die Gäste suchen oft *authentische* Orte. | Guests often look for authentic places.
unberührt = unspoilt | Das Tal blieb lange fast *unberührt*. | The valley stayed almost unspoilt for a long time.
e Stornogebühr,Stornogebühren = cancellation fee | Ab Montag fällt eine hohe *Stornogebühr* an. | From Monday a high cancellation fee applies. | Storno·gebühr=cancellation·fee
stornieren = to cancel ~ formal booking term | Sie können bis Freitag kostenlos *stornieren*. | You can cancel free of charge until Friday.
e Anzahlung,Anzahlungen = deposit ~ partial upfront payment | Eine *Anzahlung* von zwanzig Prozent ist fällig. | A deposit of twenty percent is due. | An·zahlung=on·payment
e Restzahlung,Restzahlungen = remaining balance payment | Die *Restzahlung* überweisen Sie vor Abreise. | You transfer the remaining balance before departure. | Rest·zahlung=rest·payment
e Reiserücktrittsversicherung,Reiserücktrittsversicherungen = trip cancellation insurance | Bei Krankheit hilft die *Reiserücktrittsversicherung*. | In case of illness trip cancellation insurance helps. | Reise·rücktritts·versicherung=trip·withdrawal·insurance
r Reiseveranstalter,Reiseveranstalter = tour operator | Der *Reiseveranstalter* muss eine Alternative anbieten. | The tour operator must offer an alternative. | Reise·veranstalter=travel·organiser
e Reisepreisminderung,Reisepreisminderungen = travel price reduction ~ statutory refund for defects | Fotos sichern deinen Anspruch auf *Reisepreisminderung*. | Photos protect your claim to a travel price reduction. | Reisepreis·minderung=trip-price·reduction
e Fristsetzung,Fristsetzungen = setting a deadline | Erst nach einer *Fristsetzung* greift das Recht. | Only after setting a deadline does the law apply. | Frist·setzung=deadline·setting
e Abhilfe,- = remedy | Der Gast verlangte sofortige *Abhilfe* vor Ort. | The guest demanded immediate remedy on site.
die höhere Gewalt = force majeure | Das Gesetz erkennt *die höhere Gewalt* als Ausnahme an. | The law recognises force majeure as an exception. | @the higher force~Legal clause exempting liability for unforeseeable events
e Kulanz,- = goodwill ~ voluntary concession not legally owed | Aus *Kulanz* erstatteten sie die Nacht. | As a goodwill gesture they refunded the night.
malerisch = picturesque | Die Boote liegen in einer *malerischen* Bucht. | The boats lie in a picturesque bay.
idyllisch = idyllic | Der Pfad führt durch ein *idyllisches* Tal. | The path leads through an idyllic valley.
karg = barren | Das Gebirge wirkt oben überraschend *karg*. | High up the mountains look surprisingly barren.
weitläufig = sprawling | Die *weitläufige* Küste lädt zum Laufen ein. | The sprawling coastline invites you to walk.
r Horizont,Horizonte = horizon | Nebel hängt tief über dem *Horizont*. | Mist hangs low above the horizon.
e Dämmerung,- = dusk | In der *Dämmerung* verstummten die Möwen. | At dusk the seagulls fell silent.
// PLACE: car
# Bike and car parts, parking and petrol | A2
s Rad,Räder = wheel, bike | Ich fahre mit dem *Rad* zur Arbeit. | I cycle to work.
r Wagen,- = car, carriage | Unser *Wagen* steht vor dem Haus. | Our car is in front of the house. | Wagen=waggon~The same word as English "wagon".
r Lenker,Lenker = handlebars | Halte den *Lenker* mit beiden Händen fest. | Hold the handlebars tightly with both hands.
r Sattel,Sättel = saddle | Der *Sattel* ist mir zu hoch. | The saddle is too high for me.
s Pedal,Pedale = pedal | Mein rechtes *Pedal* macht komische Geräusche. | My right pedal is making strange noises.
s Schutzblech,Schutzbleche = mudguard | Ohne *Schutzblech* wird deine Jacke nass. | Without a mudguard your jacket gets wet. | Schutz·blech=protection·plate
r Gepäckträger,Gepäckträger = luggage rack ~ on a bicycle | Die Tasche klemmt auf dem *Gepäckträger*. | The bag is strapped on the luggage rack. | Gepäck·träger=luggage·carrier
e Luftpumpe,Luftpumpen = air pump | Hast du kurz eine *Luftpumpe* für mich? | Do you have an air pump for me briefly? | Luft·pumpe=air·pump
s Flickzeug,- = puncture repair kit | Für die Tour nehme ich *Flickzeug* mit. | For the tour I am taking a repair kit along. | Flick·zeug=patch·gear
s Fahrradschloss,Fahrradschlösser = bike lock | Vergiss das *Fahrradschloss* am Bahnhof nicht. | Do not forget the bike lock at the station. | Fahrrad·schloss=bicycle·lock
r Radweg,Radwege = cycle lane | Kinder sollen auf dem *Radweg* fahren. | Children should ride on the cycle lane. | Rad·weg=bike·path
e Gangschaltung,Gangschaltungen = gear shift | Meine *Gangschaltung* springt am Berg heraus. | My gear shift slips on the hill. | Gang·schaltung=gear·shifting
aufpumpen = to pump up | Ich muss den Hinterreifen noch *aufpumpen*. | I still have to pump up the back tyre. | auf·pumpen=up·pump
e Motorhaube,Motorhauben = bonnet | Öffne bitte mal kurz die *Motorhaube*. | Please open the bonnet for a moment. | Motor·haube=engine·hood
r Auspuff,Auspuffe = exhaust pipe | Der *Auspuff* klappert unter dem Wagen. | The exhaust pipe is rattling under the car.
r Scheibenwischer,Scheibenwischer = windscreen wiper | Im Regen brauche ich neue *Scheibenwischer*. | In the rain I need new windscreen wipers. | Scheiben·wischer=pane·wiper
r Rückspiegel,Rückspiegel = rear-view mirror | Schau immer kurz in den *Rückspiegel*. | Always glance briefly in the rear-view mirror. | Rück·spiegel=back·mirror
r Kindersitz,Kindersitze = child seat | Der *Kindersitz* muss fest im Auto sitzen. | The child seat must sit firmly in the car. | Kinder·sitz=child·seat
s Kennzeichen,Kennzeichen = number plate | Ich habe mir sein *Kennzeichen* gemerkt. | I remembered his number plate.
r Verbandskasten,Verbandskästen = first-aid kit | Der *Verbandskasten* liegt im Kofferraum. | The first-aid kit is in the boot. | Verbands·kasten=bandage·box
s Warndreieck,Warndreiecke = warning triangle | Bei einer Panne stellst du das *Warndreieck* auf. | In a breakdown you put up the warning triangle. | Warn·dreieck=warning·triangle
e Warnweste,Warnwesten = high-vis vest | Alle brauchen im Auto eine *Warnweste*. | Everyone needs a high-vis vest in the car. | Warn·weste=warning·vest
r Ölwechsel,Ölwechsel = oil change | Nächste Woche ist der *Ölwechsel* fällig. | Next week the oil change is due. | Öl·wechsel=oil·change
r Parkschein,Parkscheine = parking ticket ~ paid slip for the dashboard | Leg den *Parkschein* gut sichtbar hinter die Scheibe. | Put the parking ticket clearly visible behind the windscreen. | Park·schein=park·slip
s Parkhaus,Parkhäuser = multi-storey car park | Wir stellen das Auto ins *Parkhaus*. | We are putting the car in the multi-storey car park. | Park·haus=park·house
e Parklücke,Parklücken = parking space | Hier vorne ist eine freie *Parklücke*. | There is a free parking space right up ahead. | Park·lücke=park·gap
e Parkscheibe,Parkscheiben = parking disc ~ cardboard clock used across Germany | Vergiss die blaue *Parkscheibe* nicht. | Do not forget the blue parking disc. | Park·scheibe=park·disc
r Strafzettel,Strafzettel = parking fine | Hinter dem Scheibenwischer klebt schon ein *Strafzettel*. | There is already a parking fine stuck under the wiper. | Straf·zettel=penalty·slip
e Zapfsäule,Zapfsäulen = petrol pump | Fahr bitte an die dritte *Zapfsäule*. | Please pull up to the third petrol pump. | Zapf·säule=tap·column
r Blitzer,Blitzer = speed camera | Hinter der Kurve steht ein *Blitzer*. | Behind the bend there is a speed camera.
einparken = to park into a space | In der engen Straße kann ich kaum *einparken*. | On the narrow street I can barely park. | ein·parken=in·park
rechts vor links = give way to the right ~ basic German intersection rule | Hier gilt *rechts vor links*, fahr langsam! | Here give way to the right applies, drive slowly! | @right before left~German rule giving priority to traffic from the right
// PLACE: car
# Insurance, electric cars and motorway debates | B2
e Vollkasko,- = fully comprehensive insurance | Bei einem Neuwagen lohnt sich oft *Vollkasko*. | For a new car fully comprehensive insurance is often worth it. | Voll·kasko=full·comprehensive
e Teilkasko,- = partial comprehensive insurance | Die *Teilkasko* zahlt bei Hagel oder Wildschaden. | Partial cover pays for hail or wildlife damage. | Teil·kasko=part·comprehensive
e Selbstbeteiligung,Selbstbeteiligungen = excess ~ deductible paid by the driver | Die *Selbstbeteiligung* liegt bei dreihundert Euro. | The excess is three hundred euros. | Selbst·beteiligung=self·participation
e Schadenfreiheitsklasse,Schadenfreiheitsklassen = no-claims bonus class | Nach einem Unfall sinkt die *Schadenfreiheitsklasse*. | After an accident the no-claims class drops. | Schadenfreiheits·klasse=damage-free·class
e Beitragserhöhung,Beitragserhöhungen = premium increase | Viele kündigen wegen einer *Beitragserhöhung*. | Many cancel because of a premium increase. | Beitrags·erhöhung=contribution·increase
r Unfallbericht,Unfallberichte = accident report | Beide Fahrer unterschreiben den *Unfallbericht*. | Both drivers sign the accident report. | Unfall·bericht=accident·report
r Gutachter,Gutachter = assessor ~ independent damage expert | Der *Gutachter* schätzt den Schaden auf viertausend Euro. | The assessor estimates the damage at four thousand euros.
e Deckungssumme,Deckungssummen = coverage limit | Die *Deckungssumme* sollte hoch genug sein. | The coverage limit should be high enough. | Deckungs·summe=coverage·sum
r Totalschaden,Totalschäden = write-off | Nach dem Aufprall war der Wagen ein *Totalschaden*. | After the crash the car was a write-off. | Total·schaden=total·damage
e Fahrlässigkeit,- = negligence | Grobe *Fahrlässigkeit* kostet den Versicherungsschutz. | Gross negligence voids insurance cover.
e Mitschuld,- = shared fault | Er trägt an dem Unfall eine *Mitschuld*. | He bears partial fault for the accident. | Mit·schuld=co·guilt
s Elektroauto,Elektroautos = electric car | Immer mehr Firmen bestellen ein *Elektroauto*. | More and more companies are ordering an electric car. | Elektro·auto=electric·car
e Ladesäule,Ladesäulen = charging station | Im Dorf fehlt noch eine öffentliche *Ladesäule*. | The village still lacks a public charging station. | Lade·säule=charging·column
e Ladezeit,Ladezeiten = charging time | Lange *Ladezeiten* schrecken manche Reisende ab. | Long charging times deter some travellers. | Lade·zeit=charging·time
e Reichweite,Reichweiten = driving range | Bei Kälte sinkt die *Reichweite* spürbar. | In cold weather the range drops noticeably. | Reich·weite=reach·width
e Reichweitenangst,- = range anxiety | Neue Akkus verringern die *Reichweitenangst*. | New batteries reduce range anxiety. | Reichweiten·angst=range·fear
e Wallbox,Wallboxen = home wall charger | Die *Wallbox* hängt seit Frühling in der Garage. | The wall charger has hung in the garage since spring.
r Verbrenner,Verbrenner = combustion-engine car | Auf dem Land fahren noch viele *Verbrenner*. | In the countryside many combustion cars still drive.
r Hybrid,Hybride = hybrid car | Ein *Hybrid* verbindet zwei Antriebsarten. | A hybrid combines two types of drivetrain.
e Kaufprämie,Kaufprämien = purchase subsidy | Ohne *Kaufprämie* stiegen die Verkäufe langsamer. | Without a purchase subsidy sales rose more slowly. | Kauf·prämie=purchase·bonus
emissionsfrei = zero-emission | Vor Ort fährt das Auto völlig *emissionsfrei*. | Locally the car drives completely emission-free. | emissions·frei=emission·free
e Ökobilanz,Ökobilanzen = environmental balance ~ lifecycle footprint | Die *Ökobilanz* hängt auch vom Strommix ab. | The environmental footprint also depends on the power mix. | Öko·bilanz=eco·balance
s Tempolimit,Tempolimits = speed limit ~ central German motorway debate | Das *Tempolimit* sorgt weiter für hitzige Debatten. | The speed limit continues to spark heated debates. | Tempo·limit=speed·limit
e Richtgeschwindigkeit,Richtgeschwindigkeiten = advisory speed ~ 130 km/h on German motorways | Auf Autobahnen gilt eine *Richtgeschwindigkeit* von 130 km/h. | On motorways an advisory speed of 130 km/h applies. | Richt·geschwindigkeit=guide·speed
e Autobahngebühr,Autobahngebühren = motorway toll | Nachbarn erheben längst eine *Autobahngebühr*. | Neighbours have long charged a motorway toll. | Autobahn·gebühr=motorway·fee
r Sicherheitsabstand,Sicherheitsabstände = safe stopping distance | Zu wenig *Sicherheitsabstand* verursacht schwere Unfälle. | Too little stopping distance causes serious accidents. | Sicherheits·abstand=safety·distance
r Drängler,Drängler = tailgater | Ein *Drängler* klebte dicht an unserer Stoßstange. | A tailgater stuck close to our bumper.
r Schadstoffausstoß,- = pollutant emissions | Weniger Tempo senkt auch den *Schadstoffausstoß*. | Lower speed also cuts pollutant emissions. | Schadstoff·ausstoß=pollutant·output
s Statussymbol,Statussymbole = status symbol | Für manche bleibt das Auto ein *Statussymbol*. | For some the car remains a status symbol. | Status·symbol=status·symbol
e Mobilität,- = mobility | Bezahlbare *Mobilität* gehört zur Daseinsvorsorge. | Affordable mobility belongs to basic public services.
e Fahrgemeinschaft,Fahrgemeinschaften = carpool | Wir bilden zur Arbeit eine *Fahrgemeinschaft*. | We form a carpool to work. | Fahr·gemeinschaft=driving·community
s Carsharing,- = car sharing | In der Stadt reicht mir oft *Carsharing*. | In the city car sharing is often enough for me.
// PLACE: airport
# Flying, borders, climate and DACH words | A2
r Flug,Flüge = flight | Unser *Flug* hat zwei Stunden Verspätung. | Our flight is two hours late.
r Zoll,- = customs | Nach dem Flug müssen wir durch den *Zoll*. | After the flight we have to go through customs.
e Sicherheitskontrolle,Sicherheitskontrollen = security check | Die Schlange an der *Sicherheitskontrolle* ist lang. | The queue at security check is long. | Sicherheits·kontrolle=security·check
s Handgepäck,- = hand luggage | Die Kamera bleibt im *Handgepäck*. | The camera stays in hand luggage. | Hand·gepäck=hand·luggage
s Übergepäck,- = excess baggage | Für *Übergepäck* zahlt man extra. | You pay extra for excess baggage. | Über·gepäck=over·luggage
e Bordkarte,Bordkarten = boarding pass | Hast du deine *Bordkarte* auf dem Handy? | Do you have your boarding pass on your phone? | Bord·karte=board·card
r Abflug,Abflüge = departure | Unser *Abflug* verschiebt sich um dreißig Minuten. | Our departure shifts by thirty minutes. | Ab·flug=off·flight
r Flugsteig,Flugsteige = boarding gate ~ German word for Gate | Der Flug startet am *Flugsteig* zwölf. | The flight departs from gate twelve. | Flug·steig=flight·pier
e Landung,Landungen = landing | Die *Landung* war wegen Wind etwas unruhig. | The landing was slightly bumpy because of wind.
e Gepäckausgabe,Gepäckausgaben = baggage reclaim | Wir warten unten an der *Gepäckausgabe*. | We are waiting downstairs at baggage reclaim. | Gepäck·ausgabe=luggage·output
e Flüssigkeit,Flüssigkeiten = liquid | Diese *Flüssigkeit* darf leider nicht mit. | This liquid is sadly not allowed through.
e Einreise,Einreisen = entry into a country | Für die *Einreise* braucht man ein Visum. | For entry into the country you need a visa. | Ein·reise=in·travel
e Zeitverschiebung,Zeitverschiebungen = time difference | Wegen der *Zeitverschiebung* bin ich früh wach. | Because of the time difference I am awake early. | Zeit·verschiebung=time·shift
r Jetlag,- = jet lag | Nach dem Langstreckenflug spüre ich den *Jetlag*. | After the long-haul flight I feel the jet lag.
r Zwischenstopp,Zwischenstopps = stopover | Wir fliegen mit einem *Zwischenstopp* in Wien. | We are flying with a stopover in Vienna. | Zwischen·stopp=between·stop
r Monsun,Monsune = monsoon | Im Juli bringt der *Monsun* viel Regen. | In July the monsoon brings heavy rain.
e Regenzeit,Regenzeiten = rainy season | In der *Regenzeit* sind Straßen oft nass. | In the rainy season roads are often wet. | Regen·zeit=rain·season
s Trinkwasser,- = drinking water | Hier gibt es sauberes *Trinkwasser* aus der Leitung. | There is clean drinking water from the tap here. | Trink·wasser=drink·water
r Reiseadapter,Reiseadapter = travel adapter | Ich habe meinen *Reiseadapter* vergessen. | I forgot my travel adapter. | Reise·adapter=travel·adapter
r Wechselkurs,Wechselkurse = exchange rate | Der *Wechselkurs* am Flughafen ist schlecht. | The exchange rate at the airport is bad. | Wechsel·kurs=exchange·rate
s Velo,Velos = bicycle ~ CH: standard Swiss word instead of Fahrrad | In Zürich fahren viele mit dem *Velo*. | In Zurich many people ride a bicycle.
s Trottoir,Trottoirs = pavement ~ CH: Swiss word instead of Bürgersteig | Bitte lauf auf dem *Trottoir*. | Please walk on the pavement.
s Billett,Billette = ticket ~ CH: Swiss word instead of Fahrkarte | Hast du das *Billett* schon gelöst? | Have you already bought the ticket?
s Gipfeli,Gipfeli = croissant ~ CH: Swiss word instead of Croissant | Morgens esse ich gern ein *Gipfeli*. | In the morning I like eating a croissant.
s Znüni,Znüni = mid-morning snack ~ CH: Swiss word around nine o'clock | In der Pause gibt es ein *Znüni*. | During the break there is a morning snack.
s Tram,Trams = tram ~ CH: neuter in Switzerland, feminine where used in Germany and Austria | Das *Tram* kommt alle sechs Minuten. | The tram arrives every six minutes.
e Jause,Jausen = snack ~ AT: Austrian word for a cold snack or break meal | Nach der Wanderung genießen wir eine *Jause*. | After the hike we enjoy a snack.
s Sackerl,Sackerl = bag ~ AT: Austrian word instead of Tüte | Brauchen Sie noch ein *Sackerl*? | Do you need a bag as well?
r Paradeiser,Paradeiser = tomato ~ AT: eastern Austrian word instead of Tomate | Auf dem Markt kaufen wir reife *Paradeiser*. | At the market we buy ripe tomatoes.
e Palatschinke,Palatschinken = thin pancake ~ AT: Austrian word instead of Pfannkuchen | Zum Nachtisch nehmen wir eine *Palatschinke*. | For dessert we take a thin pancake.
// PLACE: airport
# Living abroad, culture shock and DACH habits | B1
e Kultur,Kulturen = culture | Andere *Kulturen* haben mich immer interessiert. | Other cultures have always interested me.
r Kulturschock,Kulturschocks = culture shock | Am Anfang hatte ich einen echten *Kulturschock*. | At the start I had a real culture shock. | Kultur·schock=culture·shock
sich einleben = to settle in | Ich muss mich im neuen Viertel erst *einleben*. | I still have to settle into the new neighbourhood. | ein·leben=in·live
e Eingewöhnung,- = settling-in period | Nach der *Eingewöhnung* fühlt sich alles leichter an. | After settling in everything feels easier. | Ein·gewöhnung=in·habituation
e Umstellung,Umstellungen = adjustment | Die *Umstellung* auf den neuen Rhythmus dauerte Wochen. | Adjusting to the new rhythm took weeks. | Um·stellung=over·setting
e Sprachbarriere,Sprachbarrieren = language barrier | Manchmal sorgt die *Sprachbarriere* für Missverständnisse. | Sometimes the language barrier causes misunderstandings. | Sprach·barriere=language·barrier
e Gastfamilie,Gastfamilien = host family | Während des Jahres wohnte sie bei einer *Gastfamilie*. | During the year she lived with a host family. | Gast·familie=guest·family
r Auslandsaufenthalt,Auslandsaufenthalte = stay abroad | Mein *Auslandsaufenthalt* hat mir viel Mut gemacht. | My stay abroad gave me a lot of courage. | Auslands·aufenthalt=abroad·stay
fremdeln = to feel shy around unfamiliar things | Die ersten Wochen musste ich etwas *fremdeln*. | The first weeks I felt a bit uneasy around the unfamiliar.
sich zurechtfinden = to find one's way around | Nach zwei Tagen konnte ich mich gut *zurechtfinden*. | After two days I could find my way around well. | zurecht·finden=right·find
Fuß fassen = to gain a foothold | Im neuen Job will er langsam *Fuß fassen*. | In the new job he wants to slowly find his footing. | @foot to-grasp~Figurative phrase meaning to become established in a new place
e Direktheit,- = directness | Die *Direktheit* wirkt für Gäste manchmal ungewohnt. | The directness sometimes feels unusual to guests.
e Pünktlichkeit,- = punctuality | *Pünktlichkeit* wird im Büroalltag oft erwartet. | Punctuality is often expected in office life.
e Zurückhaltung,- = reserve | Diese *Zurückhaltung* sollte man nicht falsch deuten. | One should not misread this reserve.
e Höflichkeitsform,Höflichkeitsformen = polite form of address | Im Amt nutzt man die *Höflichkeitsform*. | At the office one uses the polite form of address. | Höflichkeits·form=politeness·form
e Du-Kultur,- = first-name culture ~ informal du address | In Start-ups herrscht oft eine lockere *Du-Kultur*. | In start-ups a relaxed first-name culture often prevails.
e Begrüßung,Begrüßungen = greeting | Die *Begrüßung* unterscheidet sich von Region zu Region. | The greeting differs from region to region.
r Händedruck,Händedrücke = handshake | Ein kurzer *Händedruck* gehört oft dazu. | A brief handshake is often part of it. | Hände·druck=hands·press
e Trinkgeldkultur,- = tipping culture | In den USA ist die *Trinkgeldkultur* ganz anders. | In the US tipping culture is completely different. | Trinkgeld·kultur=tip·culture
e Sonntagsruhe,- = Sunday quiet hours ~ shops closed and noise restrictions in D/A/CH | Wegen der *Sonntagsruhe* bohrt man nicht sonntags. | Because of Sunday quiet hours people do not drill on Sundays. | Sonntags·ruhe=Sunday·quiet
p Tischmanieren,- = table manners | Auch die *Tischmanieren* unterscheiden sich je nach Land. | Table manners also differ depending on the country. | Tisch·manieren=table·manners
r Smalltalk,- = small talk | Über das Wetter macht man schnell *Smalltalk*. | People quickly make small talk about the weather.
e Matura,- = secondary school leaving exam ~ AT and CH equivalent of German Abitur | In Österreich macht man nach der Schule *Matura*. | In Austria people take the Matura after school.
r Schlagobers,- = whipped cream ~ AT: Austrian word instead of Schlagsahne | Möchten Sie noch *Schlagobers* auf die Torte? | Would you like whipped cream on the cake too?
r Topfen,- = curd cheese ~ AT: Austrian word instead of Quark | Der Strudel ist mit frischem *Topfen* gefüllt. | The strudel is filled with fresh curd cheese.
r Apéro,Apéros = pre-dinner drinks ~ CH: Swiss social ritual | Nach dem Termin gehen wir zum *Apéro*. | After the meeting we are going for pre-dinner drinks.
s Sackgeld,- = pocket money ~ CH: Swiss word instead of Taschengeld | Mein Sohn bekommt jede Woche sein *Sackgeld*. | My son gets his pocket money every week. | Sack·geld=pocket·money
e Vignette,Vignetten = motorway toll sticker ~ AT and CH windscreen sticker | Ohne *Vignette* darfst du hier nicht fahren. | Without a toll sticker you may not drive here.
r Röstigraben,- = linguistic cultural divide in Switzerland ~ playful term for the border between German and French areas | Der *Röstigraben* wird vor Wahlen oft erwähnt. | The Röstigraben is often mentioned before elections. | Rösti·graben=rösti·ditch~Playful Swiss term referencing rösti potato fritters to mark the language divide
r Zügeltag,Zügeltage = official moving day ~ CH: traditional Swiss rental changeover date | Am *Zügeltag* stehen überall volle Lieferwagen. | On moving day full delivery vans stand everywhere. | Zügel·tag=moving·day
// PLACE: airport
# Migration, stereotypes, identity and DACH comparison | B2
r Kontinent,Kontinente = continent | Afrika ist ein *Kontinent*, kein Land. | Africa is a continent, not a country.
e Migration,- = migration | *Migration* prägt viele europäische Städte schon lange. | Migration has long shaped many European cities.
r Migrationshintergrund,Migrationshintergründe = migration background | Ein Viertel der Klasse hat einen *Migrationshintergrund*. | A quarter of the class has a migration background. | Migrations·hintergrund=migration·background
e Zuwanderung,- = immigration ~ policy and economic term | Fachleute diskutieren über gezielte *Zuwanderung*. | Experts debate targeted immigration. | Zu·wanderung=in·wandering
e Einbürgerung,Einbürgerungen = naturalisation | Nach mehreren Jahren beantragte er die *Einbürgerung*. | After several years he applied for naturalisation. | Ein·bürgerung=in·citizenry
e Staatsbürgerschaft,Staatsbürgerschaften = citizenship | Eine doppelte *Staatsbürgerschaft* ist heute häufiger möglich. | Dual citizenship is more often possible today. | Staats·bürgerschaft=state·citizenship
r Fachkräftemangel,- = skilled labour shortage | Der *Fachkräftemangel* betrifft Pflege und Handwerk. | The skilled labour shortage affects care and trades. | Fachkräfte·mangel=specialist·shortage
e Willkommenskultur,- = welcoming culture | Eine offene *Willkommenskultur* erleichtert den Start. | An open welcoming culture eases the start. | Willkommens·kultur=welcome·culture
e Teilhabe,- = participation ~ active role in society | Echte *Teilhabe* braucht Zugang zu Arbeit. | Genuine participation needs access to work. | Teil·habe=part·having
e Diaspora,- = diaspora | Die *Diaspora* pflegt Feste und eigene Medien. | The diaspora keeps up festivals and its own media.
e Sprachförderung,- = language support | Frühe *Sprachförderung* hilft Kindern in der Schule. | Early language support helps children at school. | Sprach·förderung=language·promotion
s Herkunftsland,Herkunftsländer = country of origin | Viele halten engen Kontakt zum *Herkunftsland*. | Many keep close contact with their country of origin. | Herkunfts·land=origin·country
s Klischee,Klischees = cliché ~ talk about clichés critically as a topic | Reisebücher wiederholen oft alte *Klischees*. | Travel books often repeat old clichés.
s Stereotyp,Stereotype = stereotype ~ discuss stereotypes as a concept, never as fact | Ein *Stereotyp* vereinfacht Menschen unzulässig. | A stereotype oversimplifies people unfairly.
pauschalisieren = to generalise sweeping labels | Bei Kulturvergleichen sollte man nicht *pauschalisieren*. | When comparing cultures one should not make sweeping generalisations.
e Zuschreibung,Zuschreibungen = attribution ~ label placed on a group | Äußere *Zuschreibungen* treffen selten die ganze Wahrheit. | External attributions rarely capture the whole truth.
e Voreingenommenheit,- = bias | Bewusste Reflexion baut eigene *Voreingenommenheit* ab. | Conscious reflection reduces one's own bias.
in eine Schublade stecken = to pigeonhole ~ idiom about stereotyping | Man sollte niemanden *in eine Schublade stecken*. | One should never pigeonhole anyone. | @into a drawer to-put~Critiques reducing complex individuals to one fixed stereotype
e Verallgemeinerung,Verallgemeinerungen = generalisation | Solche *Verallgemeinerungen* helfen im Gespräch nicht weiter. | Such generalisations do not help in conversation.
differenzieren = to differentiate | Man muss zwischen Region und Generation *differenzieren*. | One must differentiate between region and generation.
e Zugehörigkeit,- = belonging | *Zugehörigkeit* entsteht nicht allein durch einen Pass. | Belonging does not arise from a passport alone.
r Kanton,Kantone = canton ~ CH: Swiss federal state | Die Schweiz besteht aus sechsundzwanzig *Kantonen*. | Switzerland consists of twenty-six cantons.
r Föderalismus,- = federalism | Der *Föderalismus* stärkt Länder und Kantone. | Federalism strengthens states and cantons.
e Mehrsprachigkeit,- = multilingualism | In der Schweiz gehört *Mehrsprachigkeit* zum Alltag. | In Switzerland multilingualism is part of everyday life. | Mehr·sprachigkeit=multi·linguality
r Sprachraum,Sprachräume = language area | Im deutschen *Sprachraum* gelten verschiedene Standards. | Different standards apply in the German language area. | Sprach·raum=language·space
s Standarddeutsch,- = standard German | Nachrichten sprechen meist klares *Standarddeutsch*. | News broadcasts mostly speak clear standard German. | Standard·deutsch=standard·German
s Schweizerdeutsch,- = Swiss German | Besucher verstehen anfangs kaum *Schweizerdeutsch*. | Visitors barely understand Swiss German at first. | Schweizer·deutsch=Swiss·German
r Austriazismus,Austriazismen = Austrianism ~ standard Austrian German word | Paradeiser ist ein bekannter *Austriazismus*. | Paradeiser is a well-known Austrianism.
r Helvetismus,Helvetismen = Helvetism ~ standard Swiss German word | Velo zählt als typischer *Helvetismus*. | Velo counts as a typical Helvetism.
plurizentrisch = pluricentric ~ language with multiple equal standard centres | Deutsch gilt als *plurizentrische* Sprache. | German counts as a pluricentric language.
// PLACE: airport
# Interculturality, translation and belonging | C1
e Interkulturalität,- = interculturality | *Interkulturalität* verlangt Neugier und Selbstkritik. | Interculturality demands curiosity and self-criticism.
r Perspektivwechsel,Perspektivwechsel = shift of perspective | Ein echter *Perspektivwechsel* öffnet neue Einsichten. | A genuine shift of perspective opens new insights. | Perspektiv·wechsel=perspective·change
e Fremdheit,- = strangeness ~ feeling of otherness | Literarische Texte beschreiben *Fremdheit* sehr fein. | Literary texts describe strangeness very subtly.
e Andersartigkeit,- = otherness | Respekt hält *Andersartigkeit* einfach aus. | Respect simply endures otherness.
e Kulturvermittlung,- = cultural mediation | Gute *Kulturvermittlung* erklärt Kontext, ohne zu werten. | Good cultural mediation explains context without judging. | Kultur·vermittlung=culture·mediation
e Ambiguitätstoleranz,- = tolerance for ambiguity | *Ambiguitätstoleranz* hilft bei widersprüchlichen Regeln. | Tolerance for ambiguity helps with contradictory rules. | Ambiguitäts·toleranz=ambiguity·tolerance
r Eurozentrismus,- = Eurocentrism | Die Ausstellung hinterfragt den eigenen *Eurozentrismus*. | The exhibition questions its own Eurocentrism. | Euro·zentrismus=Euro·centrism
e Akkulturation,- = acculturation | *Akkulturation* verläuft meist in beide Richtungen. | Acculturation usually runs in both directions.
e Assimilation,- = assimilation | Integration unterscheidet sich klar von *Assimilation*. | Integration differs clearly from assimilation.
s Selbstverständnis,- = self-image ~ how a group understands itself | Sprache prägt das eigene *Selbstverständnis*. | Language shapes one's own self-image. | Selbst·verständnis=self·understanding
e Selbstverständlichkeit,Selbstverständlichkeiten = taken-for-granted assumption | Im Ausland prüft man jede *Selbstverständlichkeit*. | Abroad one examines every taken-for-granted assumption.
e Entwurzelung,- = uprooting | Der Roman schildert die leise *Entwurzelung*. | The novel portrays the quiet uprooting. | Ent·wurzelung=un·rooting
entwurzelt = uprooted | Manche fühlen sich zwischen Sprachen *entwurzelt*. | Some feel uprooted between languages.
beheimatet = rooted ~ at home culturally | Sie ist in zwei Kulturen *beheimatet*. | She is rooted in two cultures.
e Verortung,Verortungen = positioning ~ locating oneself culturally | Die kulturelle *Verortung* wandelt sich im Leben. | Cultural positioning shifts over a lifetime.
grenzüberschreitend = cross-border | *Grenzüberschreitende* Projekte brauchen Geduld. | Cross-border projects require patience. | grenz·überschreitend=border·crossing
e Sprachidentität,Sprachidentitäten = linguistic identity | Die *Sprachidentität* verändert sich mit dem Umfeld. | Linguistic identity changes with the environment. | Sprach·identität=language·identity
e Sprachbiografie,Sprachbiografien = language biography | Jede *Sprachbiografie* hat ihre eigenen Brüche. | Every language biography has its own breaks. | Sprach·biografie=language·biography
s Sprachgefühl,- = feel for language | Mit den Jahren wächst ein sicheres *Sprachgefühl*. | Over the years a sure feel for language grows. | Sprach·gefühl=language·feeling
r Sprachwandel,- = language change | Lehnwörter begleiten jeden *Sprachwandel*. | Loanwords accompany every language change. | Sprach·wandel=language·change
e Zweisprachigkeit,- = bilingualism | Gelebte *Zweisprachigkeit* öffnet soziale Räume. | Lived bilingualism opens social spaces. | Zwei·sprachigkeit=two·linguality
s Codeswitching,- = code-switching | Im Freundeskreis wirkt *Codeswitching* völlig natürlich. | Among friends code-switching sounds completely natural.
e Wahlheimat,- = adopted home | Nach zehn Jahren wurde Wien ihre *Wahlheimat*. | After ten years Vienna became her adopted home. | Wahl·heimat=choice·homeland
e Konnotation,Konnotationen = connotation | Das Wort trägt eine feine politische *Konnotation*. | The word carries a subtle political connotation.
s Register,Register = linguistic register | Im Gespräch wechselt sie geschickt das *Register*. | In conversation she skilfully shifts register.
unübersetzbar = untranslatable | Manche Witze bleiben leider fast *unübersetzbar*. | Some jokes unfortunately remain almost untranslatable. | un·übersetzbar=un·translatable
e Texttreue,- = fidelity to the source text | Beim Übersetzen ringt man oft um *Texttreue*. | In translating one often wrestles with fidelity to the text. | Text·treue=text·loyalty
r Bedeutungsverlust,Bedeutungsverluste = loss of meaning | Ein *Bedeutungsverlust* lässt sich kaum ganz vermeiden. | A loss of meaning can hardly be avoided entirely. | Bedeutungs·verlust=meaning·loss
s Äquivalent,Äquivalente = equivalent | Dafür gibt es kein exaktes *Äquivalent*. | There is no exact equivalent for that.
e Lesart,Lesarten = interpretation ~ reading of a text or phrase | Der Kontext entscheidet über die passende *Lesart*. | The context decides the fitting interpretation. | Les·art=reading·way
`);

addWordPack(`
// === Batch B06 ===
// PLACE: work
# Common jobs and work basics | A1
r Job,Jobs = job | Wie ist dein neuer *Job*? | How's your new job?
r Informatiker,- = IT specialist ~ female: die Informatikerin | Mein Bruder arbeitet als *Informatiker* in Köln. | My brother works as an IT specialist in Cologne.
r Tierarzt,Tierärzte = vet ~ female: die Tierärztin | Wir bringen unseren Hund heute zum *Tierarzt*. | We are taking our dog to the vet today. | Tier·arzt=animal·doctor
r Apotheker,- = pharmacist ~ female: die Apothekerin | Die Tabletten gibt mir der *Apotheker*. | The pharmacist gives me the tablets.
r Kassierer,- = cashier ~ female: die Kassiererin | An der Kasse wartet der *Kassierer*. | The cashier is waiting at the checkout.
r Postbote,Postboten = mail carrier ~ female: die Postbotin | Der *Postbote* bringt morgens alle Briefe. | The mail carrier brings all the letters in the morning. | Post·bote=mail·messenger
r Paketbote,Paketboten = parcel courier ~ female: die Paketbotin | Der *Paketbote* klingelt heute besonders früh. | The parcel courier rings especially early today. | Paket·bote=parcel·messenger
r Erzieher,- = childcare worker ~ female: die Erzieherin | Mein Sohn mag seinen *Erzieher* sehr. | My son likes his childcare worker a lot.
r Sozialarbeiter,- = social worker ~ female: die Sozialarbeiterin | Der *Sozialarbeiter* hilft Familien in Not. | The social worker helps families in need. | Sozial·arbeiter=social·worker
r Taxifahrer,- = taxi driver ~ female: die Taxifahrerin | Der *Taxifahrer* kennt jede kleine Straße. | The taxi driver knows every small street. | Taxi·fahrer=taxi·driver
r Lkw-Fahrer,- = truck driver ~ female: die Lkw-Fahrerin | Als *Lkw-Fahrer* ist man oft unterwegs. | As a truck driver you are often on the road. | Lkw-·Fahrer=truck·driver
r Lokführer,- = train driver ~ female: die Lokführerin | Der *Lokführer* bremst vor dem Bahnhof. | The train driver brakes before the station. | Lok·führer=locomotive·driver
r Flugbegleiter,- = flight attendant ~ female: die Flugbegleiterin | Der *Flugbegleiter* erklärt die Sicherheitsregeln ruhig. | The flight attendant explains the safety rules calmly. | Flug·begleiter=flight·companion
r Rezeptionist,Rezeptionisten = receptionist ~ female: die Rezeptionistin | Der *Rezeptionist* gibt uns den Zimmerschlüssel. | The receptionist gives us the room key.
r Florist,Floristen = florist ~ female: die Floristin | Der *Florist* bindet einen schönen Blumenstrauß. | The florist ties a lovely bouquet.
r Optiker,- = optician ~ female: die Optikerin | Ich brauche eine Brille vom *Optiker*. | I need glasses from the optician.
r Designer,- = designer ~ female: die Designerin | Der *Designer* zeichnet eine neue Lampe. | The designer sketches a new lamp.
r Praktikant,Praktikanten = intern ~ female: die Praktikantin | Unser neuer *Praktikant* lernt sehr schnell. | Our new intern learns very quickly.
r Manager,- = manager ~ female: die Managerin | Der *Manager* hat heute vier Termine. | The manager has four appointments today.
r Kinderarzt,Kinderärzte = pediatrician ~ female: die Kinderärztin | Wir gehen mit Lena zum *Kinderarzt*. | We are going to the pediatrician with Lena. | Kinder·arzt=children·doctor
e Pflegekraft,Pflegekräfte = care worker ~ gender-neutral term for hospital and care staff | Jede *Pflegekraft* arbeitet hier mit Herz. | Every care worker here works with heart. | Pflege·kraft=care·staff
e Reinigungskraft,Reinigungskräfte = cleaner ~ polite everyday term for cleaning staff | Die *Reinigungskraft* kommt immer abends vorbei. | The cleaner always comes by in the evening. | Reinigungs·kraft=cleaning·staff
e Hausfrau,Hausfrauen = homemaker (f.) ~ male: der Hausmann | Meine Tante war viele Jahre *Hausfrau*. | My aunt was a homemaker for many years. | Haus·frau=house·woman
e Teilzeit,- = part-time work | Nach der Elternzeit arbeitet sie *Teilzeit*. | After parental leave she works part-time. | Teil·zeit=part·time
e Vollzeit,- = full-time work | Er sucht ab September eine Stelle in *Vollzeit*. | He is looking for a full-time position starting in September. | Voll·zeit=full·time
r Nebenjob,Nebenjobs = side job | Neben dem Studium hat Tim einen *Nebenjob*. | Alongside his studies Tim has a side job. | Neben·job=side·job
r Arbeitsvertrag,Arbeitsverträge = employment contract | Bitte lesen Sie den *Arbeitsvertrag* in Ruhe. | Please read the employment contract calmly. | Arbeits·vertrag=work·contract
e Arbeitszeit,Arbeitszeiten = working hours | Meine *Arbeitszeit* beginnt um acht Uhr. | My working hours start at eight o'clock. | Arbeits·zeit=work·time
ich arbeite als = I work as ~ omit the article before most job titles | *Ich arbeite als* Lehrerin in einer Grundschule. | I work as a teacher at a primary school. | @I work as~No article is used before most jobs in German.
von Beruf = by profession | Was sind Sie eigentlich *von Beruf*? | What do you actually do for a living? | @by profession~Literally "by profession", used without an article for jobs.
Pause machen = to take a break | Um zwölf Uhr wollen wir *Pause machen*. | At twelve o'clock we want to take a break. | @break to-make~Fixed verb-noun pair: German "makes" a break instead of taking one.
Überstunden machen = to work overtime | Diese Woche muss ich leider *Überstunden machen*. | Unfortunately I have to work overtime this week. | @overtime to-make~Fixed verb-noun pair using machen with plural Überstunden.
// PLACE: work
# Negotiation, strategy, and office nuance | C1
r Verhandlungsspielraum,Verhandlungsspielräume = room to negotiate | Beim Preis haben wir kaum noch *Verhandlungsspielraum*. | We barely have any room to negotiate on price. | Verhandlungs·spielraum=negotiation·leeway
e Verhandlungsbasis,Verhandlungsbasen = basis for negotiation | Das Angebot dient lediglich als erste *Verhandlungsbasis*. | The offer merely serves as an initial basis for negotiation. | Verhandlungs·basis=negotiation·basis
e Gesprächsgrundlage,Gesprächsgrundlagen = starting point for talks | Dieser Entwurf schafft eine tragfähige *Gesprächsgrundlage*. | This draft creates a solid starting point for talks. | Gesprächs·grundlage=talk·foundation
s Einvernehmen,- = mutual consent ~ formal, often in im Einvernehmen mit | Die Änderung erfolgt im *Einvernehmen* mit allen. | The change happens by mutual consent with everyone.
e Kompromissbereitschaft,- = willingness to compromise | Ohne *Kompromissbereitschaft* scheitert jede schwierige Verhandlung. | Without willingness to compromise every difficult negotiation fails. | Kompromiss·bereitschaft=compromise·readiness
e Zielvereinbarung,Zielvereinbarungen = target agreement ~ annual goals signed with a manager | Wir besprechen morgen die neue *Zielvereinbarung*. | Tomorrow we will discuss the new target agreement. | Ziel·vereinbarung=goal·agreement
e Ressourcenverteilung,Ressourcenverteilungen = resource allocation | Die gerechte *Ressourcenverteilung* sorgt regelmäßig für Diskussionen. | Fair resource allocation regularly sparks discussion. | Ressourcen·verteilung=resource·distribution
e Machbarkeit,- = feasibility | Vor dem Start prüfen wir die *Machbarkeit*. | Before starting we check the feasibility. | Mach·barkeit=do·ability
abnicken = to rubber-stamp ~ colloquial for approving without real scrutiny | Die Geschäftsleitung wird den Vorschlag kaum *abnicken*. | Management is unlikely to simply rubber-stamp the proposal.
r Strategiewechsel,- = shift in strategy | Der überraschende *Strategiewechsel* verunsichert viele Teams. | The surprising shift in strategy unsettles many teams. | Strategie·wechsel=strategy·change
r Meilenstein,Meilensteine = milestone | Die Zulassung gilt als wichtiger *Meilenstein*. | The approval counts as an important milestone. | Meilen·stein=mile·stone
r Handlungsbedarf,- = need for action | Bei den Lieferzeiten besteht dringender *Handlungsbedarf*. | There is an urgent need for action on delivery times. | Handlungs·bedarf=action·need
e Weichenstellung,Weichenstellungen = pivotal decision ~ lit. setting railway points | Dieses Jahr bringt eine entscheidende *Weichenstellung*. | This year brings a pivotal decision. | Weichen·stellung=switch·setting~From rail tracks switched to choose a new direction.
r Tagesordnungspunkt,Tagesordnungspunkte = agenda item ~ abbreviated TOP in formal minutes | Den dritten *Tagesordnungspunkt* vertagen wir auf Dienstag. | We are postponing the third agenda item to Tuesday. | Tagesordnungs·punkt=agenda·point
s Beschlussprotokoll,Beschlussprotokolle = decision minutes ~ records agreed outcomes rather than debate | Für den Vorstand reicht ein knappes *Beschlussprotokoll*. | Concise decision minutes are enough for the board. | Beschluss·protokoll=decision·minutes
r Vermerk,Vermerke = file note (memo) ~ formal record in offices and ministries | Bitte legen Sie einen kurzen *Vermerk* an. | Please create a brief file note.
e Wiedervorlage,Wiedervorlagen = follow-up reminder ~ office file resurfaced on a set date | Der Vorgang liegt auf *Wiedervorlage* bis Mai. | The case is flagged for follow-up until May. | Wieder·vorlage=re·submission
r Dienstweg,Dienstwege = official channel ~ bypassing it often causes office friction | Bitte halten Sie bei Beschwerden den *Dienstweg* ein. | Please follow official channels for complaints. | Dienst·weg=service·path
r Flurfunk,- = office grapevine ~ lit. corridor radio | Laut *Flurfunk* verlässt der Bereichsleiter die Firma. | According to the office grapevine the division head is leaving. | Flur·funk=corridor·radio
e Rückendeckung,- = backing ~ usually political support from leadership | Ohne *Rückendeckung* von oben wird es schwierig. | Without backing from above it gets difficult. | Rücken·deckung=back·cover
r Interessenkonflikt,Interessenkonflikte = conflict of interest | Hier liegt eindeutig ein *Interessenkonflikt* vor. | There is clearly a conflict of interest here. | Interessen·konflikt=interest·conflict
e Vetternwirtschaft,- = nepotism ~ colloquial equivalent is Filz | Das Team wirft der Leitung *Vetternwirtschaft* vor. | The team accuses management of nepotism. | Vettern·wirtschaft=cousin·economy~Favoring relatives or friends in hiring and deals.
s Vieraugengespräch,Vieraugengespräche = one-on-one meeting ~ lit. four-eyes conversation | Die Chefin bittet mich zum *Vieraugengespräch*. | The boss asks me for a one-on-one meeting. | Vieraugen·gespräch=four-eyes·talk
e Federführung,- = lead responsibility ~ used with übernehmen or liegen bei | Unsere Abteilung übernimmt dabei die *Federführung*. | Our department takes lead responsibility for this. | Feder·führung=quill·leading~From holding the pen that drafts the document.
e Verschwiegenheitspflicht,Verschwiegenheitspflichten = duty of confidentiality | Alle Beteiligten unterliegen einer strengen *Verschwiegenheitspflicht*. | Everyone involved is bound by strict confidentiality. | Verschwiegenheits·pflicht=secrecy·duty
stets bemüht = always tried hard ~ Arbeitszeugnis code meaning poor performance | Die Formel *stets bemüht* klingt im Zeugnis vernichtend. | The phrase always tried hard sounds damning in a reference. | @always striving~In German reference letters, faint praise signals failure.
durch die Blume = indirectly ~ polite criticism wrapped gently | Sie hat es mir *durch die Blume* gesagt. | She told me indirectly. | @through the flower~Softening blunt criticism with polite hints.
zwischen den Zeilen = between the lines ~ essential for reading German feedback | Bei Zeugnissen muss man *zwischen den Zeilen* lesen. | With job references you have to read between the lines. | @between the lines~Hidden meaning beneath diplomatic wording.
an einem Strang ziehen = to pull together ~ teamwork idiom | Jetzt müssen alle Abteilungen *an einem Strang ziehen*. | Now all departments have to pull together. | @on one rope to-pull~Literally pulling the same rope together.
aushandeln = to negotiate | Beide Seiten wollen einen fairen Tarif *aushandeln*. | Both sides want to negotiate a fair wage agreement. | aus·handeln=out·bargain
nachjustieren = to fine-tune ~ common in strategy and review meetings | Nach dem Quartal müssen wir beim Budget *nachjustieren*. | After the quarter we need to fine-tune the budget. | nach·justieren=after·adjust
// PLACE: startup
# Start-up plans, investors, and Denglisch | C1
r Businessplan,Businesspläne = business plan ~ natural German loanword, while Geschäftsplan is more formal | Ohne soliden *Businessplan* überzeugt man keine Bank. | Without a solid business plan you cannot convince a bank. | Business·plan=business·plan
r Geschäftsplan,Geschäftspläne = business plan (traditional) ~ preferred by banks and public agencies | Das Amt verlangt einen detaillierten *Geschäftsplan*. | The agency requires a detailed business plan. | Geschäfts·plan=business·plan
s Pitchdeck,Pitchdecks = pitch deck ~ sounds natural in German start-up circles | Schick mir dein *Pitchdeck* vor dem Termin. | Send me your pitch deck before the meeting. | Pitch·deck=pitch·deck
s Alleinstellungsmerkmal,Alleinstellungsmerkmale = unique selling point ~ standard German instead of USP | Unser klares *Alleinstellungsmerkmal* ist der schnelle Service. | Our clear unique selling point is the fast service. | Alleinstellungs·merkmal=standing-alone·feature
e Marktlücke,Marktlücken = gap in the market | Mit der App haben sie eine *Marktlücke* entdeckt. | With the app they discovered a gap in the market. | Markt·lücke=market·gap
r Markteintritt,Markteintritte = market entry | Der *Markteintritt* in Österreich startet im Herbst. | Market entry into Austria begins in autumn. | Markt·eintritt=market·entry
e Finanzierungsrunde,Finanzierungsrunden = funding round | In der zweiten *Finanzierungsrunde* kamen zwei Millionen zusammen. | In the second funding round two million came together. | Finanzierungs·runde=funding·round
s Wagniskapital,- = venture capital ~ standard German, Risikokapital is also natural | Junge Firmen suchen oft nach *Wagniskapital*. | Young firms often look for venture capital. | Wagnis·kapital=venture·capital
e Anschubfinanzierung,Anschubfinanzierungen = seed funding | Die Förderbank bietet eine zinsgünstige *Anschubfinanzierung*. | The development bank offers low-interest seed funding. | Anschub·finanzierung=push-start·financing
e Unternehmensbewertung,Unternehmensbewertungen = company valuation | Die Investoren fanden die *Unternehmensbewertung* deutlich zu hoch. | The investors found the company valuation clearly too high. | Unternehmens·bewertung=company·valuation
e Ausstiegsstrategie,Ausstiegsstrategien = exit strategy ~ start-ups also casually say Exit | Jeder Geldgeber fragt früh nach der *Ausstiegsstrategie*. | Every backer asks early about the exit strategy. | Ausstiegs·strategie=exit·strategy
e Rechtsform,Rechtsformen = legal form ~ e.g. GmbH or UG in Germany | Vor der Eintragung wählt man eine *Rechtsform*. | Before registration you choose a legal form. | Rechts·form=legal·form
r Gesellschafter,- = shareholder ~ co-owner of a German GmbH | Alle drei *Gesellschafter* müssen dem Verkauf zustimmen. | All three shareholders must approve the sale.
s Stammkapital,- = share capital ~ 25,000 euros for a classic German GmbH | Für eine GmbH braucht man 25.000 Euro *Stammkapital*. | For a GmbH you need 25,000 euros in share capital. | Stamm·kapital=core·capital
e Skalierbarkeit,- = scalability | Investoren prüfen zuerst die *Skalierbarkeit* des Produkts. | Investors first check the scalability of the product. | Skalier·barkeit=scal·ability
e Rentabilität,- = profitability | Nach zwei Jahren rückt die *Rentabilität* in Reichweite. | After two years profitability moves within reach.
e Markenidentität,Markenidentitäten = brand identity | Eine glaubwürdige *Markenidentität* entsteht nicht über Nacht. | A credible brand identity is not created overnight. | Marken·identität=brand·identity
s Branding,- = branding ~ natural in marketing, while Markenführung sounds more corporate | Das neue *Branding* spricht eine jüngere Kundschaft an. | The new branding appeals to a younger clientele.
e Fehlerkultur,Fehlerkulturen = error culture ~ how openly a team discusses failure | Eine offene *Fehlerkultur* hilft beim schnellen Lernen. | An open error culture helps with fast learning. | Fehler·kultur=mistake·culture
e Zahlungsunfähigkeit,- = insolvency ~ formal legal term, everyday speech says Pleite | Bei drohender *Zahlungsunfähigkeit* muss man sofort handeln. | When insolvency threatens you must act immediately. | Zahlungs·unfähigkeit=payment·inability
r Stakeholder,- = stakeholder ~ normal in corporate German, stiff outside offices | Wir müssen alle relevanten *Stakeholder* früh einbinden. | We must involve all relevant stakeholders early.
s Mindset,Mindsets = mindset ~ buzzwordy Denglisch, often mocked outside start-ups | In Stellenanzeigen wird oft ein agiles *Mindset* gefordert. | Job ads often demand an agile mindset.
p Learnings,- = key takeaways ~ peak Denglisch, use Erkenntnisse in formal writing | Nach dem Test fassen wir unsere *Learnings* zusammen. | After the test we summarize our key takeaways.
s Wording,- = choice of words ~ natural in PR and agencies, mocked elsewhere | Beim *Wording* der Kampagne achten wir auf den Ton. | In the campaign wording we pay attention to the tone.
s Bootstrapping,- = bootstrapping ~ natural start-up loanword for self-funding | Durch *Bootstrapping* behielten die Gründer volle Kontrolle. | Through bootstrapping the founders kept full control.
pitchen = to pitch ~ natural in start-ups for presenting to investors | Morgen darf ich unsere Idee erstmals *pitchen*. | Tomorrow I get to pitch our idea for the first time.
skalieren = to scale ~ natural modern business German | Das Geschäftsmodell lässt sich europaweit gut *skalieren*. | The business model scales well across Europe.
challengen = to challenge ~ silly Denglisch, prefer hinterfragen in serious talks | Niemand sollte jede Zahl sinnlos *challengen*. | Nobody should pointlessly challenge every number.
alignen = to align ~ overdone Denglisch, Germans prefer sich abstimmen | Wir müssen uns vor dem Call kurz *alignen*. | We need to briefly align before the call.
gegen die Wand fahren = to run into the ground ~ blunt German idiom for failing badly | So darf man die Firma nicht *gegen die Wand fahren*. | You must not run the company into the ground like that. | @against the wall to-drive~Blunt image for ruining a project or company.
schwarze Zahlen schreiben = to be in the black ~ opposite: rote Zahlen schreiben | Ab nächstem Jahr wollen wir *schwarze Zahlen schreiben*. | From next year we want to be in the black. | @black numbers to-write~Accounting idiom meaning making a profit.
// PLACE: bank
# Paying, cards, change, and saving | A2
r Geldschein,Geldscheine = banknote | Haben Sie einen kleineren *Geldschein* dabei? | Do you have a smaller banknote with you? | Geld·schein=money·note
s Kleingeld,- = small change | Ich habe leider kein *Kleingeld* mehr im Beutel. | Unfortunately I have no small change left in my wallet. | Klein·geld=small·money
s Wechselgeld,- = change (money back) | Hier ist Ihr *Wechselgeld*, drei Euro fünfzig. | Here is your change, three euros fifty. | Wechsel·geld=exchange·money
e Girokarte,Girokarten = German debit card ~ still widely called EC-Karte | Kann ich hier mit meiner *Girokarte* zahlen? | Can I pay here with my debit card? | Giro·karte=clearing·card
s Girokonto,Girokonten = checking account | Mein Gehalt kommt direkt aufs *Girokonto*. | My salary goes straight into my checking account. | Giro·konto=clearing·account
s Sparkonto,Sparkonten = savings account | Jeden Monat lege ich etwas aufs *Sparkonto*. | Every month I put something into my savings account. | Spar·konto=savings·account
r Bankberater,- = bank adviser ~ female: die Bankberaterin | Der *Bankberater* erklärt mir die neuen Gebühren. | The bank adviser explains the new fees to me. | Bank·berater=bank·adviser
r Bankschalter,- = bank counter | Vor dem *Bankschalter* warten noch zwei Kunden. | Two customers are still waiting at the bank counter. | Bank·schalter=bank·counter
r Kontostand,Kontostände = account balance | In der App sehe ich meinen *Kontostand*. | In the app I can see my account balance. | Konto·stand=account·level
r Kontoauszug,Kontoauszüge = bank statement | Ich drucke mir den aktuellen *Kontoauszug* aus. | I print out my current bank statement. | Konto·auszug=account·extract
e Geheimzahl,Geheimzahlen = PIN ~ also commonly called die PIN | Bitte geben Sie jetzt Ihre *Geheimzahl* ein. | Please enter your PIN now. | Geheim·zahl=secret·number
e Einzahlung,Einzahlungen = deposit | Die *Einzahlung* dauert am Automaten nur eine Minute. | The deposit at the machine takes only a minute. | Ein·zahlung=in·payment
e Auszahlung,Auszahlungen = cash payout | Für größere *Auszahlungen* braucht man einen Ausweis. | For larger cash payouts you need an ID. | Aus·zahlung=out·payment
r Dauerauftrag,Daueraufträge = standing order ~ automatic fixed monthly payment like rent | Die Miete läuft über einen *Dauerauftrag*. | The rent runs via a standing order. | Dauer·auftrag=permanent·order
e Lastschrift,Lastschriften = direct debit ~ permission for a company to collect payment | Den Strom bezahlen wir per *Lastschrift*. | We pay for electricity by direct debit. | Last·schrift=debit·entry
s Sparschwein,Sparschweine = piggy bank | Die Münzen landen bei mir im *Sparschwein*. | My coins end up in the piggy bank. | Spar·schwein=saving·pig
s Taschengeld,- = pocket money | Kinder lernen mit *Taschengeld* gut zu sparen. | Children learn to save well with pocket money. | Taschen·geld=pocket·money
r Geldbeutel,- = wallet ~ everyday synonym for Portemonnaie and Geldbörse | Mein *Geldbeutel* liegt noch auf dem Küchentisch. | My wallet is still lying on the kitchen table. | Geld·beutel=money·pouch
e Parkbank,Parkbänke = park bench ~ pun: Bank means bank (Banken) or bench (Bänke)! | Die *Parkbank* steht direkt vor der Bank. | The park bench stands right in front of the bank. | Park·bank=park·bench~Same word Bank has two meanings and two plurals.
r Einkauf,Einkäufe = purchase | Den großen *Einkauf* bezahle ich immer donnerstags. | I always pay for the big shop on Thursdays. | Ein·kauf=in·buy
r Verkauf,Verkäufe = sale | Beim *Verkauf* des Fahrrads bekam er hundert Euro. | When selling the bike he got a hundred euros. | Ver·kauf=sale·act
gratis = free of charge ~ synonym for kostenlos | Die Kontoführung ist für Studierende *gratis*. | Account maintenance is free for students.
kontaktlos = contactless | Am liebsten zahle ich schnell und *kontaktlos*. | I prefer paying quickly and contactlessly. | kontakt·los=contact·less
zurückzahlen = to pay back | Ich kann dir das Geld morgen *zurückzahlen*. | I can pay the money back to you tomorrow. | zurück·zahlen=back·pay
borgen = to borrow or lend ~ everyday alternative to leihen | Kannst du mir kurz fünf Euro *borgen*? | Can you lend me five euros for a moment?
mit Karte bitte = by card please | Ich möchte zahlen. *Mit Karte bitte*. | I would like to pay. By card please. | @with card please~Drops the article before Karte in a quick checkout reply.
bar bitte = in cash please | Das macht zwölf Euro. *Bar bitte*. | That comes to twelve euros. In cash please. | @cash please~Bar is an uninflected adverb meaning "in cash", no preposition needed.
haben Sie es kleiner? = do you have smaller bills? | Entschuldigung, *haben Sie es kleiner*? | Excuse me, do you have smaller bills? | @have you it smaller?~Polite way to ask for change.
ein Konto eröffnen = to open an account | Ich möchte bei Ihrer Bank *ein Konto eröffnen*. | I would like to open an account at your bank. | @an account to-open~Formal verb eröffnen (not öffnen) is used for accounts and events.
Karte sperren = to block a card ~ do this right away if lost | Nach dem Diebstahl lasse ich die *Karte sperren*. | After the theft I have the card blocked. | @card to-block~Sperren means to lock or block access; article omitted in headline style.
// PLACE: bank
# Loans, taxes, pensions, and debt | B2
e Steuererklärung,Steuererklärungen = tax return | Viele schieben ihre *Steuererklärung* bis Mai auf. | Many put off their tax return until May. | Steuer·erklärung=tax·declaration
e Einkommensteuer,Einkommensteuern = income tax | Die *Einkommensteuer* wird monatlich vom Gehalt abgezogen. | Income tax is deducted monthly from the salary. | Einkommen·steuer=income·tax
r Steuerbescheid,Steuerbescheide = tax assessment notice | Gestern kam endlich der *Steuerbescheid* per Post. | Yesterday the tax assessment notice finally arrived by post. | Steuer·bescheid=tax·notice
e Steuerrückzahlung,Steuerrückzahlungen = tax refund | Mit der *Steuerrückzahlung* finanzieren wir die Reise. | With the tax refund we are financing the trip. | Steuer·rückzahlung=tax·repayment
e Altersvorsorge,- = retirement provision | Private *Altersvorsorge* wird in Deutschland immer wichtiger. | Private retirement provision is becoming more important in Germany. | Alters·vorsorge=old-age·provision
e Rentenlücke,Rentenlücken = pension gap ~ shortfall between state pension and actual costs | Durch Sparen wollen viele ihre *Rentenlücke* schließen. | Many want to close their pension gap by saving. | Renten·lücke=pension·gap
s Rentenalter,- = retirement age | Das gesetzliche *Rentenalter* steigt schrittweise weiter. | The statutory retirement age continues to rise gradually. | Renten·alter=pension·age
r Zinssatz,Zinssätze = interest rate | Vor der Unterschrift vergleichen wir jeden *Zinssatz*. | Before signing we compare every interest rate. | Zins·satz=interest·rate
e Tilgung,Tilgungen = loan repayment | Eine höhere *Tilgung* verkürzt die gesamte Laufzeit. | A higher repayment rate shortens the total term.
e Laufzeit,Laufzeiten = term (of a loan) | Der Vertrag hat eine *Laufzeit* von zehn Jahren. | The contract has a term of ten years. | Lauf·zeit=run·time
s Darlehen,- = loan ~ more formal than Kredit | Für den Umbau nahmen sie ein *Darlehen* auf. | For the renovation they took out a loan.
e Hypothek,Hypotheken = mortgage | Die Bank trägt eine *Hypothek* ins Grundbuch ein. | The bank enters a mortgage into the land register.
e Baufinanzierung,Baufinanzierungen = home financing | Unsere *Baufinanzierung* läuft über zwanzig Jahre fest. | Our home financing is fixed for twenty years. | Bau·finanzierung=building·financing
e Bonität,- = creditworthiness | Vor einem Kredit prüft die Bank Ihre *Bonität*. | Before a loan the bank checks your creditworthiness.
e Bürgschaft,Bürgschaften = guarantee (co-signing) ~ promising to cover someone else's debt | Ohne *Bürgschaft* der Eltern bekam sie die Wohnung nicht. | Without a parental guarantee she did not get the flat.
e Überschuldung,- = over-indebtedness | Beratung hilft Familien oft aus der *Überschuldung*. | Advice often helps families out of over-indebtedness. | Über·schuldung=over·debt
e Privatinsolvenz,Privatinsolvenzen = personal bankruptcy | Im äußersten Notfall bleibt nur die *Privatinsolvenz*. | In the worst emergency only personal bankruptcy remains. | Privat·insolvenz=private·insolvency
r Schuldner,- = debtor | Der *Schuldner* zahlt in kleinen monatlichen Raten. | The debtor pays in small monthly installments.
r Gläubiger,- = creditor | Jeder *Gläubiger* wartet nun auf sein Geld. | Every creditor is now waiting for their money.
e Pfändung,Pfändungen = asset seizure ~ court-ordered debt collection | Ohne Einigung droht leider eine *Pfändung* des Kontos. | Without an agreement account seizure unfortunately threatens.
r Dispokredit,Dispokredite = overdraft facility ~ colloquially der Dispo, with high interest | Nutze deinen *Dispokredit* möglichst nur ganz kurz. | Use your overdraft facility only very briefly if possible. | Dispo·kredit=discretionary·credit
e Geldanlage,Geldanlagen = investment (general) | Tagesgeld gilt als sichere, aber ruhige *Geldanlage*. | An instant-access account counts as a safe, modest investment. | Geld·anlage=money·placement
e Rendite,Renditen = yield (return) | Eine höhere *Rendite* bringt meistens auch mehr Risiko. | A higher return usually brings more risk as well.
e Dividende,Dividenden = dividend | Dieses Unternehmen zahlt jedes Jahr eine *Dividende*. | This company pays a dividend every year.
r Indexfonds,- = index fund ~ plain German term for ETF | Viele Einsteiger sparen monatlich in einen *Indexfonds*. | Many beginners save monthly into an index fund. | Index·fonds=index·fund
e Risikostreuung,- = diversification | Gute *Risikostreuung* schützt vor großen Verlusten. | Good diversification protects against large losses. | Risiko·streuung=risk·spreading
e Kaufkraft,- = purchasing power | Bei starker Inflation sinkt unsere *Kaufkraft* spürbar. | During high inflation our purchasing power drops noticeably. | Kauf·kraft=buying·power
e Rücklage,Rücklagen = financial reserve | Selbstständige bilden eine *Rücklage* für die Steuern. | Self-employed people build a reserve for taxes. | Rück·lage=back·deposit
r Notgroschen,- = emergency fund ~ lit. emergency penny | Drei Monatsgehälter reichen vielen als *Notgroschen*. | Three months' salary suffices for many as an emergency fund. | Not·groschen=emergency·coin~Small savings kept strictly for surprises.
tilgen = to pay off (a loan) | Sie möchte den Kredit so schnell wie möglich *tilgen*. | She wants to pay off the loan as quickly as possible.
// PLACE: shop
# Sizes, prices, and fitting rooms | A1
r Laden,Läden = shop | Der *Laden* macht um acht auf. | The shop opens at eight.
e Kleidung,- = clothes | Ich brauche warme *Kleidung*. | I need warm clothes. | Kleid·ung=dress·-ing
r Pulli,Pullis = jumper (casual) ~ short for Pullover | Der blaue *Pulli* ist schön weich. | The blue jumper is really soft.
r Sneaker,- = sneaker (trainer) | Diese weißen *Sneaker* gefallen mir sofort. | I like these white sneakers right away.
pink = hot pink ~ brighter than soft rosa | Ich suche ein Hemd in *pink*. | I am looking for a shirt in hot pink.
hellblau = light blue | Die Jacke gibt es auch in *hellblau*. | The jacket also comes in light blue. | hell·blau=light·blue
e Schuhgröße,Schuhgrößen = shoe size | Welche *Schuhgröße* haben Sie bitte? | What shoe size are you please? | Schuh·größe=shoe·size
e Kleidergröße,Kleidergrößen = clothing size | Die Hose hängt nach *Kleidergröße* sortiert. | The trousers hang sorted by clothing size. | Kleider·größe=clothes·size
s Preisschild,Preisschilder = price tag | Wo hängt hier das *Preisschild*? | Where is the price tag hanging here? | Preis·schild=price·tag
e Umkleidekabine,Umkleidekabinen = fitting room | Die *Umkleidekabine* ist hinten links frei. | The fitting room at the back left is free. | Umkleide·kabine=changing·booth
r Ausverkauf,Ausverkäufe = clearance sale | Im *Ausverkauf* kostet der Mantel die Hälfte. | In the clearance sale the coat costs half price. | Aus·verkauf=out·sale
s Sonderangebot,Sonderangebote = special offer | Diese Socken sind heute im *Sonderangebot*. | These socks are on special offer today. | Sonder·angebot=special·offer
// PLACE: shop
# Returns, online orders, and quality | B1
r Kundendienst,- = customer service | Der *Kundendienst* hat sofort geantwortet. | Customer service replied right away. | Kunden·dienst=customers'·service
e Auswahl,- = selection, choice | Der Laden hat eine große *Auswahl*. | The shop has a wide selection. | Aus·wahl=out·choice
r Stil,Stile = style | Der Mantel ist nicht mein *Stil*. | The coat isn't my style.
reinigen = to clean, to cleanse | Der Anzug muss *gereinigt* werden. | The suit has to be cleaned. | rein·igen=pure·make
e Retoure,Retouren = return parcel ~ standard German online-shopping word | Für die *Retoure* kleben Sie das Etikett aufs Paket. | For the return parcel stick the label onto the box.
r Gutschein,Gutscheine = voucher | Zum Geburtstag schenkt mir Lena einen *Gutschein*. | For my birthday Lena gives me a voucher. | Gut·schein=good·slip
e Gutschrift,Gutschriften = store credit | Statt Bargeld bietet der Laden eine *Gutschrift* an. | Instead of cash the shop offers store credit. | Gut·schrift=credit·note
e Verarbeitung,- = workmanship | Bei diesem Preis überzeugt mich die *Verarbeitung* wirklich. | At this price the workmanship really convinces me.
e Passform,Passformen = fit (of clothes) | Der Stoff ist gut, aber die *Passform* stimmt nicht. | The fabric is good, but the fit is wrong. | Pass·form=fit·shape
p Versandkosten,- = shipping costs | Ab fünfzig Euro entfallen die *Versandkosten* komplett. | Over fifty euros shipping costs are waived completely. | Versand·kosten=shipping·costs
e Paketstation,Paketstationen = parcel locker ~ popular self-service pickup point in Germany | Mein Päckchen liegt ab heute in der *Paketstation*. | My parcel is in the parcel locker starting today. | Paket·station=parcel·station
r Warenkorb,Warenkörbe = shopping cart (online) | Zwei Artikel liegen noch in meinem *Warenkorb*. | Two items are still sitting in my shopping cart. | Waren·korb=goods·basket
e Sendungsverfolgung,Sendungsverfolgungen = parcel tracking | Laut *Sendungsverfolgung* kommt das Paket morgen an. | According to parcel tracking the parcel arrives tomorrow. | Sendungs·verfolgung=shipment·tracking
r Rechnungskauf,Rechnungskäufe = purchase on invoice ~ popular in Germany: pay after delivery | Viele Deutsche wählen online gern den *Rechnungskauf*. | Many Germans like choosing purchase on invoice online. | Rechnungs·kauf=invoice·purchase
r Secondhandladen,Secondhandläden = second-hand shop | Diesen Mantel habe ich im *Secondhandladen* gefunden. | I found this coat in the second-hand shop. | Secondhand·laden=second-hand·shop
r Fehlkauf,Fehlkäufe = bad buy | Das zu enge Kleid war leider ein *Fehlkauf*. | The too-tight dress was unfortunately a bad buy. | Fehl·kauf=wrong·buy
s Rückgaberecht,Rückgaberechte = right of return | Im Internet gilt ein gesetzliches *Rückgaberecht*. | Online there is a statutory right of return. | Rückgabe·recht=return·right
einlaufen = to shrink (in the wash) | Bei sechzig Grad könnte der Pullover *einlaufen*. | At sixty degrees the sweater might shrink. | ein·laufen=in·run
neuwertig = as good as new ~ common keyword in second-hand ads | Die Winterstiefel sind kaum getragen und *neuwertig*. | The winter boots are barely worn and as good as new. | neu·wertig=new·valued
// PLACE: shop
# Fast fashion, ads, and consumer rights | B2
e Wegwerfmode,- = disposable fashion | Immer mehr Menschen kritisieren billige *Wegwerfmode*. | More and more people criticize cheap disposable fashion. | Wegwerf·mode=throwaway·fashion
e Ausbeutung,- = exploitation | Niedrige Preise verbergen manchmal schwere *Ausbeutung*. | Low prices sometimes hide severe exploitation. | Aus·beutung=out·booty
r Billiglohn,Billiglöhne = low wage | Viele Kleidungsstücke entstehen leider zu einem *Billiglohn*. | Many garments are sadly made for a low wage. | Billig·lohn=cheap·wage
e Überproduktion,- = overproduction | Große Rabatte sind oft Folge von *Überproduktion*. | Huge discounts are often the result of overproduction. | Über·produktion=over·production
r Textilmüll,- = textile waste | Jedes Jahr wachsen die Berge aus *Textilmüll*. | Every year the mountains of textile waste grow. | Textil·müll=textile·waste
e Klimabilanz,Klimabilanzen = carbon footprint | Secondhand verbessert die eigene *Klimabilanz* spürbar. | Second-hand noticeably improves your own carbon footprint. | Klima·bilanz=climate·balance
r Konsumrausch,- = shopping frenzy | Nach dem Feiertag endet der kurze *Konsumrausch*. | After the holiday the brief shopping frenzy ends. | Konsum·rausch=consumption·high
r Konsumverzicht,- = cutting back on consumption | Bewusster *Konsumverzicht* schont Umwelt und Geldbeutel. | Conscious cutting back spares both environment and wallet. | Konsum·verzicht=consumption·restraint
s Kaufverhalten,- = buying behavior | Werbung beeinflusst unser *Kaufverhalten* stärker als gedacht. | Advertising shapes our buying behavior more than thought. | Kauf·verhalten=buying·behavior
r Spontankauf,Spontankäufe = impulse buy | Gegen einen *Spontankauf* hilft manchmal eine Nacht warten. | Waiting one night sometimes helps prevent an impulse buy. | Spontan·kauf=spontaneous·buy
r Preisvergleich,Preisvergleiche = price comparison | Vor teuren Anschaffungen lohnt sich ein *Preisvergleich*. | Before expensive purchases a price comparison pays off. | Preis·vergleich=price·comparison
e Schleichwerbung,Schleichwerbungen = covert advertising ~ illegal online without marking as Werbung | Unmarkierte Produkttests gelten oft als *Schleichwerbung*. | Unmarked product tests often count as covert advertising. | Schleich·werbung=sneaking·advertising
e Werbekampagne,Werbekampagnen = advertising campaign | Die neue *Werbekampagne* richtet sich an Familien. | The new advertising campaign targets families. | Werbe·kampagne=ad·campaign
s Werbeversprechen,- = advertising promise | Das Produkt hält sein großes *Werbeversprechen* nicht. | The product does not keep its big advertising promise. | Werbe·versprechen=ad·promise
s Lockangebot,Lockangebote = loss-leader offer ~ cheap bait deal to pull customers in | Der günstige Preis war nur ein *Lockangebot*. | The low price was just a loss-leader offer. | Lock·angebot=lure·offer
e Mogelpackung,Mogelpackungen = deceptive packaging ~ big box with far less inside | Kunden beschweren sich über die neue *Mogelpackung*. | Customers complain about the new deceptive packaging. | Mogel·packung=cheat·pack
e Verbraucherzentrale,Verbraucherzentralen = consumer advice center ~ famous independent German watchdog | Bei Streit hilft die *Verbraucherzentrale* weiter. | In disputes the consumer advice center helps out. | Verbraucher·zentrale=consumer·hub
r Verbraucherschutz,- = consumer protection | Strenge Regeln stärken den europäischen *Verbraucherschutz*. | Strict rules strengthen European consumer protection. | Verbraucher·schutz=consumer·protection
s Widerrufsrecht,Widerrufsrechte = right of withdrawal ~ 14 days for online orders in the EU | Bei Onlinekäufen hat man ein *Widerrufsrecht*. | Online purchases come with a right of withdrawal. | Widerrufs·recht=revocation·right
r Kaufvertrag,Kaufverträge = sales contract | Mit der Bestätigung kommt ein *Kaufvertrag* zustande. | With the confirmation a sales contract is concluded. | Kauf·vertrag=purchase·contract
e Zahlungspflicht,- = obligation to pay ~ online button says zahlungspflichtig bestellen | Der Bestellknopf muss auf die *Zahlungspflicht* hinweisen. | The order button must indicate the obligation to pay. | Zahlungs·pflicht=payment·duty
e Vertragsbedingung,Vertragsbedingungen = contract term | Niemand liest gern jede einzelne *Vertragsbedingung*. | Nobody likes reading every single contract term. | Vertrags·bedingung=contract·condition
e Preisanpassung,Preisanpassungen = price adjustment ~ polite euphemism for raising prices | Der Anbieter kündigt eine weitere *Preisanpassung* an. | The provider announces another price adjustment. | Preis·anpassung=price·adjustment
e Täuschung,Täuschungen = deception | Falsche Rabatte sind eine klare *Täuschung*. | Fake discounts are clear deception.
r Markendruck,- = brand pressure | Auf dem Schulhof spürt man starken *Markendruck*. | In the schoolyard you feel strong brand pressure. | Marken·druck=brand·pressure
e Wegwerfgesellschaft,- = throwaway society | Reparieren passt nicht gut zur *Wegwerfgesellschaft*. | Repairing does not fit well with the throwaway society. | Wegwerf·gesellschaft=throwaway·society
boykottieren = to boycott | Manche Käufer *boykottieren* die Marke aus Protest. | Some buyers boycott the brand in protest.
sozialverträglich = socially responsible | Konsumenten fordern heute *sozialverträglich* produzierte Mode. | Consumers today demand socially responsible fashion. | sozial·verträglich=socially·compatible
preisbewusst = price-conscious | Familien kaufen in Krisenzeiten besonders *preisbewusst* ein. | Families shop especially price-consciously during crises. | preis·bewusst=price·aware
// PLACE: phone
# Privacy, scams, formal mail, and support | B2
e Datenschutzerklärung,Datenschutzerklärungen = privacy policy | Bitte lesen Sie vorab unsere *Datenschutzerklärung*. | Please read our privacy policy in advance. | Datenschutz·erklärung=data-protection·statement
s Datenleck,Datenlecks = data breach | Durch ein *Datenleck* wurden tausende Adressen sichtbar. | Because of a data breach thousands of addresses became visible. | Daten·leck=data·leak
e Einwilligung,Einwilligungen = consent ~ required before cookies or tracking | Ohne *Einwilligung* darf die Seite nicht tracken. | Without consent the site may not track you.
e Verschlüsselung,Verschlüsselungen = encryption | Sichere Chats nutzen heute durchgängige *Verschlüsselung*. | Secure chats today use end-to-end encryption.
r Passwortmanager,- = password manager | Ein *Passwortmanager* erstellt lange, sichere Kennwörter. | A password manager creates long, secure passwords. | Passwort·manager=password·manager
e Zwei-Faktor-Authentifizierung,Zwei-Faktor-Authentifizierungen = two-factor authentication | Aktivieren Sie sofort die *Zwei-Faktor-Authentifizierung*. | Enable two-factor authentication right away. | Zwei-Faktor-·Authentifizierung=two-factor·authentication
e Berechtigung,Berechtigungen = app permission | Prüfen Sie genau jede einzelne *Berechtigung*. | Check every single permission carefully.
e Datenweitergabe,Datenweitergaben = data sharing | Ich widerspreche der *Datenweitergabe* an Dritte. | I object to data sharing with third parties. | Daten·weitergabe=data·forwarding
r Medienkonsum,- = media consumption | Bewusster *Medienkonsum* sorgt für ruhigere Abende. | Mindful media consumption leads to calmer evenings. | Medien·konsum=media·consumption
e Echokammer,Echokammern = echo chamber | In einer *Echokammer* hört man kaum Gegenstimmen. | In an echo chamber you rarely hear opposing views. | Echo·kammer=echo·chamber
e Reizüberflutung,- = sensory overload ~ common after hours of scrolling | Ständige Nachrichten führen schnell zu *Reizüberflutung*. | Constant notifications quickly lead to sensory overload. | Reiz·überflutung=stimulus·flooding
r Kommentarbereich,Kommentarbereiche = comment section | Im *Kommentarbereich* eskaliert der Ton leider oft. | In the comment section the tone sadly often escalates. | Kommentar·bereich=comment·area
e Hetze,- = hate speech / incitement | Plattformen müssen gegen digitale *Hetze* vorgehen. | Platforms must take action against online hate speech.
r Betreff,Betreffe = subject line (e-mail) | Vergessen Sie niemals einen klaren *Betreff*. | Never forget a clear subject line.
e Grußformel,Grußformeln = closing salutation ~ formal email ending, unlike casual LG | Eine förmliche *Grußformel* passt nicht in Chats. | A formal closing salutation does not fit in chats. | Gruß·formel=greeting·formula
e Abwesenheitsnotiz,Abwesenheitsnotizen = out-of-office reply | Im Urlaub schalte ich meine *Abwesenheitsnotiz* ein. | On holiday I turn on my out-of-office reply. | Abwesenheits·notiz=absence·note
r Spamordner,- = spam folder | Die Bestätigungsmail landete leider im *Spamordner*. | The confirmation email unfortunately landed in the spam folder. | Spam·ordner=spam·folder
r Phishing-Versuch,Phishing-Versuche = phishing attempt | Löschen Sie diesen *Phishing-Versuch* ohne Klick. | Delete this phishing attempt without clicking. | Phishing-·Versuch=phishing·attempt
e Betrugsmasche,Betrugsmaschen = scam tactic | Die Polizei warnt vor einer neuen *Betrugsmasche*. | Police warn against a new scam tactic. | Betrugs·masche=fraud·trick
r Enkeltrick,- = grandparent scam ~ infamous German phone scam pretending to be family | Beim *Enkeltrick* verlangen Täter am Telefon Bargeld. | In the grandparent scam offenders demand cash by phone. | Enkel·trick=grandchild·trick
e Abofalle,Abofallen = subscription trap ~ hidden paid recurring contract online | Ein unbedachter Klick führt schnell in die *Abofalle*. | A careless click quickly leads into a subscription trap. | Abo·falle=subscription·trap
r Identitätsdiebstahl,Identitätsdiebstähle = identity theft | Starke Passwörter senken das Risiko von *Identitätsdiebstahl*. | Strong passwords reduce the risk of identity theft. | Identitäts·diebstahl=identity·theft
e Warteschleife,Warteschleifen = hold queue (phone) | Ich hänge seit zwanzig Minuten in der *Warteschleife*. | I have been stuck on hold for twenty minutes. | Warte·schleife=waiting·loop
e Störungsmeldung,Störungsmeldungen = fault report | Auf der Webseite steht eine aktuelle *Störungsmeldung*. | On the website there is a current fault report. | Störungs·meldung=outage·report
e Fernwartung,Fernwartungen = remote support | Der Techniker bittet um Erlaubnis zur *Fernwartung*. | The technician asks permission for remote support. | Fern·wartung=remote·maintenance
e Werkseinstellung,Werkseinstellungen = factory setting | Nach dem Reset gilt wieder die *Werkseinstellung*. | After the reset the factory setting applies again. | Werks·einstellung=factory·setting
e Sicherungskopie,Sicherungskopien = backup copy | Vor dem Update mache ich eine *Sicherungskopie*. | Before the update I make a backup copy. | Sicherungs·kopie=safety·copy
e Fehlermeldung,Fehlermeldungen = error message | Machen Sie bitte ein Foto der *Fehlermeldung*. | Please take a photo of the error message. | Fehler·meldung=error·message
sehr geehrte Damen und Herren = dear Sir or Madam ~ formal e-mail opening, never for chat | *Sehr geehrte Damen und Herren*, vielen Dank. | Dear Sir or Madam, thank you very much. | @very honored ladies and gentlemen~Standard formal opening when the name is unknown.
im Anhang finden Sie = attached please find ~ formal e-mail phrasing | *Im Anhang finden Sie* den unterschriebenen Vertrag. | Attached please find the signed contract. | @in-the attachment find you~Polite business phrasing for attaching files.
ich habe keinen Empfang = I have no signal | Entschuldigung, *ich habe keinen Empfang*. | Sorry, I have no signal. | @I have no reception~Masculine Empfang takes accusative keinen with haben.
// PLACE: police
# Calling 110 and 112 in emergencies | A2
verboten = forbidden | Rauchen ist hier *verboten*. | Smoking is forbidden here. | ver·boten=away·bidden~The same pair as English "for-bidden".
erlaubt = allowed | Sind hier Hunde *erlaubt*? | Are dogs allowed here?
schuld sein = to be to blame | Warum soll ich an allem *schuld sein*? | Why should I be to blame for everything?
e Achtung,- = attention, respect | *Achtung*, die Türen schließen! | Attention, the doors are closing! | Acht·ung=heed·-ing
die 110 = the 110 (police) ~ German police emergency number | Bei Gefahr wählen Sie sofort *die 110*. | In danger dial 110 immediately. | @the 110~Emergency number for police in Germany.
die 112 = the 112 (fire & ambulance) ~ EU-wide fire and medical emergency number | Bei Feuer oder Unfall rufen Sie *die 112*. | For fire or an accident call 112. | @the 112~Emergency number for fire and ambulance across Europe.
die Erste Hilfe = first aid | Im Notfall ist *die Erste Hilfe* sehr wichtig. | In an emergency first aid is very important. | @the first help~Fixed term for emergency care before help arrives.
e Polizeiwache,Polizeiwachen = police station | Die nächste *Polizeiwache* liegt am Bahnhof. | The nearest police station is by the train station. | Polizei·wache=police·station
r Notruf,Notrufe = emergency call | Der *Notruf* funktioniert auch ohne Guthaben. | The emergency call also works without phone credit. | Not·ruf=emergency·call
r Rettungswagen,- = ambulance | Der *Rettungswagen* kommt schon in fünf Minuten. | The ambulance is arriving in just five minutes. | Rettungs·wagen=rescue·van
r Notarzt,Notärzte = emergency doctor | Der *Notarzt* untersucht den verletzten Mann. | The emergency doctor examines the injured man. | Not·arzt=emergency·doctor
r Sanitäter,- = paramedic ~ female: die Sanitäterin | Ein *Sanitäter* bringt sofort die Trage mit. | A paramedic immediately brings the stretcher.
r Verkehrsunfall,Verkehrsunfälle = traffic accident | Auf der Kreuzung gab es einen *Verkehrsunfall*. | At the intersection there was a traffic accident. | Verkehrs·unfall=traffic·accident
r Brand,Brände = fire (blaze) | Der *Brand* in der Küche ist aus. | The fire in the kitchen is out.
e Verletzung,Verletzungen = injury | Zum Glück hat sie nur eine kleine *Verletzung*. | Luckily she only has a small injury.
r Feuerlöscher,- = fire extinguisher | Der *Feuerlöscher* hängt direkt neben der Tür. | The fire extinguisher hangs right next to the door. | Feuer·löscher=fire·extinguisher
r Rauchmelder,- = smoke detector ~ required by law in German homes | Unser *Rauchmelder* piept laut im Flur. | Our smoke detector is beeping loudly in the hall. | Rauch·melder=smoke·detector
r Notausgang,Notausgänge = emergency exit | Bitte halten Sie den *Notausgang* immer frei. | Please always keep the emergency exit clear. | Not·ausgang=emergency·exit
Hilfe! = Help! | *Hilfe*! Jemand hat meine Tasche gestohlen! | Help! Someone stole my bag!
ich brauche Hilfe = I need help | Bitte kommen Sie, *ich brauche Hilfe*! | Please come, I need help! | @I need help~Feminine mass noun Hilfe needs no article after brauchen.
es brennt = there is a fire | Raus hier, *es brennt* im Keller! | Get out of here, there is a fire in the basement! | @it burns~Impersonal es with brennen reports a fire without naming what burns.
wo sind Sie? = where are you? | Bleiben Sie ruhig. *Wo sind Sie*? | Stay calm. Where are you? | @where are you?~Often the first question dispatchers ask.
gibt es Verletzte? = is anyone injured? | *Gibt es Verletzte*? Nennen Sie die Zahl. | Is anyone injured? Give the number. | @are there injured-people?~Es gibt asks whether something exists; Verletzte is a noun from a participle.
rufen Sie die Polizei = call the police | Bitte *rufen Sie die Polizei*! | Please call the police! | @call you the police~Polite imperative with Sie.
hier ist ein Unfall = there is an accident here | Kommen Sie schnell, *hier ist ein Unfall*! | Come quickly, there is an accident here! | @here is an accident~Direct emergency phrasing using hier ist + singular Unfall.
an der Ecke = on the corner | Wir warten *an der Ecke* Hauptstraße. | We are waiting on the corner of Main Street. | @at the corner~Static location takes an + dative (feminine die Ecke → der Ecke).
in der Nähe von = near | Die Wache ist *in der Nähe von* hier. | The station is near here. | @in the vicinity of~Fixed dative phrase literally meaning "in the vicinity of".
// PLACE: police
# Witnesses, reports, and lost property | B1
e Suche,Suchen = search | Die *Suche* nach dem Kind dauerte die ganze Nacht. | The search for the child took all night.
r Prozess,Prozesse = process, trial | Das ist ein langsamer *Prozess*. | That's a slow process.
r Schutz,- = protection | Bäume bieten *Schutz* vor der Sonne. | Trees offer protection from the sun.
e Zeugenaussage,Zeugenaussagen = witness statement | Die Polizei schreibt meine *Zeugenaussage* sofort auf. | The police write down my witness statement right away. | Zeugen·aussage=witness·statement
e Tatzeit,Tatzeiten = time of the offense | Die genaue *Tatzeit* ist noch nicht bekannt. | The exact time of the offense is not yet known. | Tat·zeit=act·time
r Tathergang,Tathergänge = sequence of events (crime) | Der Zeuge schildert den *Tathergang* sehr klar. | The witness describes the sequence of events very clearly. | Tat·hergang=act·course
r Tatort,Tatorte = crime scene | Niemand darf den abgesperrten *Tatort* betreten. | Nobody may enter the cordoned-off crime scene. | Tat·ort=act·place
e Personenbeschreibung,Personenbeschreibungen = description of a person | Eine gute *Personenbeschreibung* hilft den Beamten sehr. | A good description of a person helps officers greatly. | Personen·beschreibung=person·description
r Verdächtige,Verdächtigen = suspect | Der *Verdächtige* wurde am Bahnhof kontrolliert. | The suspect was checked at the train station.
r Fingerabdruck,Fingerabdrücke = fingerprint | Auf dem Glas fand man einen *Fingerabdruck*. | A fingerprint was found on the glass. | Finger·abdruck=finger·print
e Überwachungskamera,Überwachungskameras = security camera | Eine *Überwachungskamera* filmte den gesamten Vorfall. | A security camera filmed the entire incident. | Überwachungs·kamera=surveillance·camera
r Vermisste,Vermissten = missing person | Der *Vermisste* wurde am Abend gefunden. | The missing person was found in the evening.
e Vermisstenanzeige,Vermisstenanzeigen = missing-person report | Die Familie gibt eine *Vermisstenanzeige* auf. | The family files a missing-person report. | Vermissten·anzeige=missing-person·report
e Fundsache,Fundsachen = lost item (found property) | Jede *Fundsache* bleibt sechs Monate dort liegen. | Every lost item stays there for six months. | Fund·sache=find·thing
r Finderlohn,Finderlöhne = finder's reward ~ legally regulated in Germany for returned items | Für die teure Uhr gab es *Finderlohn*. | There was a finder's reward for the expensive watch. | Finder·lohn=finder·reward
e Diebstahlanzeige,Diebstahlanzeigen = theft report | Die Versicherung verlangt eine Kopie der *Diebstahlanzeige*. | The insurance company requires a copy of the theft report. | Diebstahl·anzeige=theft·report
s Hausverbot,Hausverbote = ban from premises | Nach dem Streit bekam er *Hausverbot*. | After the argument he was banned from the premises. | Haus·verbot=house·ban
e Nachtruhe,- = quiet hours at night ~ usually 22:00 to 06:00 in Germany | Ab zehn Uhr abends gilt in Deutschland *Nachtruhe*. | From ten at night quiet hours apply in Germany. | Nacht·ruhe=night·quiet
e Verwarnung,Verwarnungen = official warning | Diesmal kam er mit einer *Verwarnung* davon. | This time he got away with an official warning.
e Haarfarbe,Haarfarben = hair color | Erinnern Sie sich noch an die *Haarfarbe*? | Do you still remember the hair color? | Haar·farbe=hair·color
e Körpergröße,Körpergrößen = height (of a person) | Ich schätze seine *Körpergröße* auf eins achtzig. | I estimate his height at one eighty. | Körper·größe=body·size
e Statur,Staturen = build (physique) | Der Mann war von kräftiger *Statur*. | The man was of strong build.
r Akzent,Akzente = accent | Er sprach Deutsch mit leichtem *Akzent*. | He spoke German with a slight accent.
e Tätowierung,Tätowierungen = tattoo | Am linken Arm hatte sie eine *Tätowierung*. | On her left arm she had a tattoo.
r Fluchtweg,Fluchtwege = escape route | Die Polizei sichert den möglichen *Fluchtweg*. | The police secure the possible escape route. | Flucht·weg=escape·path
festnehmen = to arrest (detain) | Die Beamten konnten den Einbrecher sofort *festnehmen*. | The officers were able to arrest the burglar immediately. | fest·nehmen=fast·take
Anzeige erstatten = to file a police report | Ich möchte wegen eines Diebstahls *Anzeige erstatten*. | I want to file a police report for a theft. | @report to-file~Formal phrase used at the police station.
sich ausweisen = to show ID | Bei einer Kontrolle müssen Sie *sich ausweisen*. | During a check you must show ID. | aus·weisen=out·identify
gegen eine Regel verstoßen = to break a rule | Er hat deutlich *gegen eine Regel verstoßen*. | He clearly broke a rule. | @against a rule to-violate~Verstoßen always pairs with gegen + accusative for breaking a rule.
`);

addWordPack(`
// === Batch B07 ===
// PLACE: nature
# Park and allotment garden basics | A1
r Kleingarten,Kleingärten = allotment garden ~ leased plot with club rules | Opa hat einen *Kleingarten* am Stadtrand. | Grandpa has an allotment garden on the edge of town. | Klein·garten=small·garden~A leased garden plot governed by strict association rules
r Schrebergarten,Schrebergärten = allotment garden (Schreber plot) ~ traditional everyday name | Im *Schrebergarten* wachsen Tomaten und Rosen. | Tomatoes and roses grow in the allotment garden. | Schreber·garten=Schreber·garden~Named after Dr Moritz Schreber, a nineteenth-century physician
e Gartenlaube,Gartenlauben = garden shed ~ small hut in an allotment garden | Wir trinken Kaffee in der *Gartenlaube*. | We drink coffee in the garden shed. | Garten·laube=garden·arbor~Overnight stays are usually restricted under club rules
r Gartenverein,Gartenvereine = allotment association | Der *Gartenverein* prüft jedes Jahr die Hecken. | The allotment association checks the hedges every year. | Garten·verein=garden·association
e Mittagsruhe,- = midday quiet hours ~ classic rule in German allotment gardens | In der *Mittagsruhe* bleibt der Rasenmäher aus. | During midday quiet hours the lawnmower stays off. | Mittags·ruhe=midday·quiet~Typically from one to three pm in German Kleingärten
e Gießkanne,Gießkannen = watering can | Bruno füllt die *Gießkanne* mit Wasser. | Bruno fills the watering can with water. | Gieß·kanne=watering·can
s Beet,Beete = flower bed | Die Tulpen stehen im kleinen *Beet*. | The tulips are in the small flower bed.
r Samen,Samen = seed | Im Frühling streut Anna den *Samen*. | In spring Anna scatters the seed.
r Ast,Äste = branch | Ein großer *Ast* liegt auf dem Weg. | A large branch is lying on the path.
s Laub,- = foliage ~ fallen leaves in autumn | Die Kinder spielen im bunten *Laub*. | The children are playing in the colorful leaves.
r Picknickplatz,Picknickplätze = picnic area | Dort drüben ist ein schöner *Picknickplatz*. | Over there is a nice picnic area. | Picknick·platz=picnic·area
e Picknickdecke,Picknickdecken = picnic blanket | Wir legen die *Picknickdecke* ins Gras. | We lay the picnic blanket on the grass. | Picknick·decke=picnic·blanket
s Picknick,Picknicks = picnic | Heute machen wir ein *Picknick* am Teich. | Today we are having a picnic by the pond.
e Liegewiese,Liegewiesen = sunbathing lawn | Auf der *Liegewiese* sitzen viele Familien. | Many families are sitting on the sunbathing lawn. | Liege·wiese=lying·meadow
e Gartentür,Gartentüren = small garden gate | Bitte mach die *Gartentür* wieder zu! | Please close the garden gate again! | Garten·tür=garden·door
s Gartentor,Gartentore = large garden gate ~ larger outer gate | Das *Gartentor* steht heute offen. | The garden gate is open today. | Garten·tor=garden·gate
e Wasserstelle,Wasserstellen = water tap | Die *Wasserstelle* ist gleich hinter dem Haus. | The water tap is right behind the house. | Wasser·stelle=water·spot
s Verbotsschild,Verbotsschilder = prohibition sign | Das *Verbotsschild* verbietet laute Musik hier. | The prohibition sign forbids loud music here. | Verbots·schild=prohibition·sign
s Vogelhäuschen,Vogelhäuschen = birdhouse | Im *Vogelhäuschen* sitzen zwei kleine Meisen. | Two little tits are sitting in the birdhouse. | Vogel·häuschen=bird·little-house
r Spaziergang,Spaziergänge = stroll | Wir machen nach dem Essen einen *Spaziergang*. | After dinner we go for a stroll.
r Rasensprenger,Rasensprenger = lawn sprinkler | Abends läuft im Garten der *Rasensprenger*. | In the evening the lawn sprinkler runs in the garden. | Rasen·sprenger=lawn·sprinkler
im Freien = outdoors | Bei Sonne essen wir gern *im Freien*. | When it is sunny we like eating outdoors. | @in-the open~Nominalised adjective das Freie in dative (in dem → im) means outdoors.
nach draußen = outside ~ with movement | Die Kinder laufen schnell *nach draußen*. | The children run outside quickly. | @to outside~Nach adds movement away toward the outside, unlike static draußen.
nach drinnen = inside ~ with movement | Bei Regen gehen wir *nach drinnen*. | When it rains we go inside. | @to inside~Nach adds movement inward, contrasting with static drinnen.
draußen sein = to be outside | Heute will ich einfach *draußen sein*. | Today I just want to be outside. | @outside be~Static location word draußen pairs with sein (no nach needed).
drinnen bleiben = to stay inside | Abends müssen die Stühle *drinnen bleiben*. | In the evening the chairs must stay inside. | @inside stay~Static location word drinnen stays without nach for remaining inside.
im Schatten = in the shade | Der Hund schläft ruhig *im Schatten*. | The dog sleeps calmly in the shade. | @in-the shade~Static location uses in dem → im with masculine Schatten.
in der Sonne = in the sun | Die Katzen liegen gern *in der Sonne*. | The cats like lying in the sun. | @in the sun~Static location uses in + dative (feminine die Sonne → der Sonne).
Blumen pflücken = to pick flowers | Im Stadtpark darfst du keine *Blumen pflücken*. | In the city park you must not pick flowers. | @flowers pick~Plural Blumen takes no article in general rules and signs.
# Hiking, seasonal gardening and forest finds | B1
s Gebiet,Gebiete = area, region | In diesem *Gebiet* gibt es viele Seen. | There are many lakes in this area.
r Blick,Blicke = look, view | Von hier hat man einen tollen *Blick*. | You have a great view from here.
umgraben = to dig over ~ turning soil in spring or autumn | Im Herbst müssen wir das Beet *umgraben*. | In autumn we have to dig over the flower bed. | um·graben=around·dig
jäten = to weed | Am Wochenende muss Bruno wieder *jäten*. | On the weekend Bruno has to weed again.
düngen = to fertilize | Du solltest die Rosen im Frühling *düngen*. | You should fertilize the roses in spring.
beschneiden = to prune ~ cutting back branches or hedges | Wir müssen die Büsche rechtzeitig *beschneiden*. | We have to prune the bushes in time.
r Kompost,- = compost | Das alte Laub gehört auf den *Kompost*. | The old leaves belong on the compost heap.
e Harke,Harken = rake ~ more common in northern Germany | Mit der *Harke* sammelst du das Laub ein. | You gather the leaves with the rake.
r Spaten,Spaten = spade | Für tiefe Löcher nehme ich den *Spaten*. | For deep holes I take the spade.
e Heckenschere,Heckenscheren = hedge shears | Wo liegt die *Heckenschere* für den Zaun? | Where are the hedge shears for the fence? | Hecken·schere=hedge·shears
e Brombeere,Brombeeren = blackberry | Am Waldrand pflücken wir reife *Brombeeren*. | At the edge of the forest we pick ripe blackberries. | Brom·beere=bramble·berry
e Blaubeere,Blaubeeren = blueberry ~ northern word alongside Heidelbeere | Aus frischen *Blaubeeren* backt Anna einen Kuchen. | Anna bakes a cake from fresh blueberries. | Blau·beere=blue·berry
r Steinpilz,Steinpilze = porcini mushroom | Nach dem Regen fanden wir einen *Steinpilz*. | After the rain we found a porcini mushroom. | Stein·pilz=stone·mushroom
r Pfifferling,Pfifferlinge = chanterelle mushroom | *Pfifferlinge* schmecken toll mit etwas Butter. | Chanterelles taste great with a little butter.
r Fliegenpilz,Fliegenpilze = fly agaric ~ poisonous red mushroom with white spots | Den roten *Fliegenpilz* darf man nie essen. | You must never eat the red fly agaric. | Fliegen·pilz=fly·mushroom~Named after an old use for catching flies in milk
r Wanderschuh,Wanderschuhe = hiking boot | Ohne feste *Wanderschuhe* wird der Pfad rutschig. | Without sturdy hiking boots the path gets slippery. | Wander·schuh=hiking·shoe
r Aussichtspunkt,Aussichtspunkte = viewpoint | Vom *Aussichtspunkt* sehen wir das ganze Tal. | From the viewpoint we see the whole valley. | Aussichts·punkt=view·point
s Panorama,Panoramen = panorama | Auf dem Berg erwartet uns ein tolles *Panorama*. | A great panorama awaits us on the mountain.
e Lichtung,Lichtungen = forest clearing | Rehe grasen abends auf der stillen *Lichtung*. | Deer graze on the quiet clearing in the evening.
sich erstrecken = to stretch ~ of a view or landscape | Siehst du, wie die Hügel *sich erstrecken*? | Do you see how the hills stretch out?
# Ecology, conservation and romantic nature | B2
e Waldeinsamkeit,- = forest solitude ~ German Romantic feeling of peace alone in the woods | In der *Waldeinsamkeit* vergisst man die Stadt schnell. | In forest solitude you quickly forget the city. | Wald·einsamkeit=forest·solitude~Key motif of German Romanticism coined by Ludwig Tieck
e Artenvielfalt,- = species diversity, biodiversity | Eine naturnahe Wiese fördert die *Artenvielfalt*. | A natural meadow promotes biodiversity. | Arten·vielfalt=species·diversity
e Biodiversität,- = biodiversity (scientific) ~ more scientific or policy register | Der Verlust der *Biodiversität* bedroht ganze Regionen. | The loss of biodiversity threatens entire regions.
s Naturschutzgebiet,Naturschutzgebiete = nature reserve | Im *Naturschutzgebiet* bleiben alle Wege gesperrt. | In the nature reserve all paths stay closed off. | Naturschutz·gebiet=nature-conservation·area
r Nationalpark,Nationalparks = national park | Der *Nationalpark* schützt den alten Bergwald. | The national park protects the old mountain forest. | National·park=national·park
s Biotop,Biotope = biotope ~ small defined habitat | Der alte Teich ist ein wertvolles *Biotop*. | The old pond is a valuable biotope.
e Nahrungskette,Nahrungsketten = food chain | Jedes Insekt zählt in der *Nahrungskette*. | Every insect counts in the food chain. | Nahrungs·kette=food·chain
r Kreislauf,Kreisläufe = cycle ~ natural or ecological cycle | Dürren stören den natürlichen *Kreislauf* des Wassers. | Droughts disrupt the natural water cycle. | Kreis·lauf=circle·run
e Bestäubung,- = pollination | Ohne *Bestäubung* tragen die Obstbäume keine Früchte. | Without pollination the fruit trees bear no fruit.
e Wiederaufforstung,- = reforestation | Die *Wiederaufforstung* kahler Hänge dauert Jahrzehnte. | The reforestation of bare slopes takes decades. | Wieder·aufforstung=re·forestation
r Mischwald,Mischwälder = mixed forest | Ein *Mischwald* übersteht Stürme meist deutlich besser. | A mixed forest usually survives storms much better. | Misch·wald=mixed·forest
e Monokultur,Monokulturen = monoculture | Reine Fichtenwälder als *Monokultur* sind sehr anfällig. | Pure spruce forests as a monoculture are very vulnerable. | Mono·kultur=mono·culture
s Totholz,- = deadwood ~ vital habitat for insects and fungi | Für Käfer ist liegen gebliebenes *Totholz* wichtig. | Deadwood left on the ground is important for beetles. | Tot·holz=dead·wood
r Kahlschlag,Kahlschläge = clear-cutting | Naturschützer protestieren laut gegen den *Kahlschlag*. | Conservationists protest loudly against clear-cutting. | Kahl·schlag=bare·cut
e Renaturierung,- = renaturation ~ restoring a river or wetland to nature | Die *Renaturierung* des Flusses bremst Hochwasser ab. | Restoring the river slows down floods.
e Versiegelung,- = soil sealing ~ covering ground with concrete or asphalt | Die *Versiegelung* von Böden verschärft Starkregenfolgen. | Soil sealing worsens the impact of heavy rain.
e Kleingartenordnung,- = allotment garden rules | Laut *Kleingartenordnung* ist die Hecke zu hoch. | According to the allotment rules the hedge is too high. | Kleingarten·ordnung=allotment·regulation~German Bundeskleingartengesetz and club bylaws set strict limits
e Naturromantik,- = Romanticism of nature | Caspar David Friedrich prägte die deutsche *Naturromantik*. | Caspar David Friedrich shaped German Romanticism of nature. | Natur·romantik=nature·romanticism
e Idylle,Idyllen = idyll | Die ländliche *Idylle* wirkt manchmal fast unecht. | The rural idyll sometimes seems almost unreal.
e Unberührtheit,- = unspoiled state | Wanderer schätzen die *Unberührtheit* dieser Bergregion. | Hikers value the unspoiled state of this mountain region.
e Wildnis,- = wilderness | In der *Wildnis* greift der Mensch nicht ein. | In the wilderness humans do not intervene.
erhaben = sublime ~ aesthetic term for awe-inspiring nature | Die steilen Gipfel wirken still und *erhaben*. | The steep peaks appear quiet and sublime.
vergänglich = transient ~ fading with time | Blütenpracht ist schön, aber leider sehr *vergänglich*. | A display of blossoms is lovely, but sadly very transient.
heimisch = native ~ originating in a region | Hier wachsen vor allem *heimische* Sträucher. | Mainly native shrubs grow here.
invasiv = invasive ~ of a non-native species spreading aggressively | Diese *invasive* Pflanze verdrängt seltene Wiesenblumen. | This invasive plant crowds out rare meadow flowers.
schonend = gentle, sparing ~ protecting material or health | Die Maschine wäscht Wolle besonders *schonend*. | The machine washes wool especially gently.
die Rote Liste = Red List ~ official inventory of endangered species | Biologen aktualisieren jedes Jahr *die Rote Liste*. | Biologists update the Red List every year. | @the Red List~Fixed title for the catalog of threatened species
sich ansiedeln = to settle ~ of wildlife establishing in a habitat | Ich hoffe, dass Biber *sich ansiedeln*. | I hope that beavers settle here.
gefährdet = endangered | Der Feldhamster gilt heute als stark *gefährdet*. | The European hamster is considered highly endangered today.
r Schädling,Schädlinge = pest | Nicht jedes Insekt im Beet ist ein *Schädling*. | Not every insect in the bed is a pest.
e Baumkrone,Baumkronen = treetop | Das Licht fällt sanft durch die *Baumkronen*. | Light falls gently through the treetops. | Baum·krone=tree·crown
// PLACE: zoo
# Zoo animals, pets and animal parts | A1
s Zebra,Zebras = zebra | Das *Zebra* hat schwarze und weiße Streifen. | The zebra has black and white stripes.
r Eisbär,Eisbären = polar bear | Der *Eisbär* schwimmt gern im kalten Wasser. | The polar bear likes swimming in the cold water. | Eis·bär=ice·bear
r Panda,Pandas = panda | Der *Panda* frisst den ganzen Tag Bambus. | The panda eats bamboo all day long.
r Koala,Koalas = koala | Der *Koala* schläft hoch oben im Baum. | The koala sleeps high up in the tree.
s Känguru,Kängurus = kangaroo | Das *Känguru* springt sehr weit und hoch. | The kangaroo jumps very far and high.
s Nilpferd,Nilpferde = hippopotamus | Das *Nilpferd* liegt fast den ganzen Tag im Fluss. | The hippopotamus lies in the river almost all day. | Nil·pferd=Nile·horse
s Nashorn,Nashörner = rhinoceros | Das *Nashorn* ist schwer und sehr stark. | The rhinoceros is heavy and very strong. | Nas·horn=nose·horn
s Kamel,Kamele = camel | Das *Kamel* braucht nur wenig Wasser. | The camel needs only a little water.
r Gorilla,Gorillas = gorilla | Der *Gorilla* sitzt ruhig bei seiner Familie. | The gorilla sits calmly with his family.
r Schimpanse,Schimpansen = chimpanzee | Ein *Schimpanse* klettert schnell auf den Ast. | A chimpanzee climbs quickly onto the branch.
r Leopard,Leoparden = leopard | Der *Leopard* ruht gern in den Bäumen. | The leopard likes resting in the trees.
r Gepard,Geparden = cheetah | Der *Gepard* ist schneller als jedes andere Tier. | The cheetah is faster than any other animal.
r Flamingo,Flamingos = flamingo | Der *Flamingo* steht oft auf einem Bein. | The flamingo often stands on one leg.
r Strauß,Strauße = ostrich ~ also means bouquet with plural Sträuße | Ein *Strauß* kann nicht fliegen, aber rennen. | An ostrich cannot fly, but it can run.
e Robbe,Robben = seal | Die *Robbe* klatscht laut nach dem Fisch. | The seal claps loudly after the fish.
r Seelöwe,Seelöwen = sea lion | Der *Seelöwe* taucht tief ins Becken ein. | The sea lion dives deep into the pool. | See·löwe=sea·lion
e Henne,Hennen = hen | Die braune *Henne* legt jeden Tag Eier. | The brown hen lays eggs every day.
r Stier,Stiere = bull | Der große *Stier* steht auf der Wiese. | The big bull is standing on the meadow.
r Goldfisch,Goldfische = goldfish | Im Teich schwimmen fünf orange *Goldfische*. | Five orange goldfish swim in the pond. | Gold·fisch=gold·fish
r Wellensittich,Wellensittiche = budgie | Mein *Wellensittich* singt morgens sehr laut. | My budgie sings very loudly in the morning. | Wellen·sittich=wave·parakeet
e Eidechse,Eidechsen = lizard | Die kleine *Eidechse* liegt auf dem Stein. | The small lizard is lying on the stone.
r Krake,Kraken = octopus | Der *Krake* hat acht sehr lange Arme. | The octopus has eight very long arms.
r Tierpark,Tierparks = animal park | Am Samstag besuchen wir den *Tierpark*. | On Saturday we are visiting the animal park. | Tier·park=animal·park
r Tierpfleger,Tierpfleger = zookeeper | Der *Tierpfleger* bringt morgens frisches Obst. | The zookeeper brings fresh fruit in the morning. | Tier·pfleger=animal·keeper
s Gehege,Gehege = enclosure | Das *Gehege* der Wölfe ist sehr groß. | The wolves' enclosure is very large.
s Aquarium,Aquarien = aquarium | Im *Aquarium* sehen wir bunte Fische. | In the aquarium we see colorful fish.
s Terrarium,Terrarien = terrarium | Die Schlange wohnt im warmen *Terrarium*. | The snake lives in the warm terrarium.
r Rüssel,Rüssel = trunk ~ elephant's trunk | Der Elefant trinkt mit seinem *Rüssel*. | The elephant drinks with its trunk.
r Schnabel,Schnäbel = beak | Der Vogel trägt Futter im *Schnabel*. | The bird carries food in its beak.
e Feder,Federn = feather | Auf dem Boden liegt eine weiße *Feder*. | A white feather is lying on the ground.
s Futter,- = animal feed | Bitte gib den Ziegen kein fremdes *Futter*. | Please do not give the goats outside feed.
# Animal behavior, care and idioms | B1
r Winterschlaf,- = hibernation | Der Igel hält im kalten Winter *Winterschlaf*. | The hedgehog hibernates in the cold winter. | Winter·schlaf=winter·sleep
r Zugvogel,Zugvögel = migratory bird | Der Storch ist ein bekannter *Zugvogel*. | The stork is a well-known migratory bird. | Zug·vogel=travel·bird
s Revier,Reviere = territory | Jeder Wolf verteidigt laut sein eigenes *Revier*. | Every wolf loudly defends its own territory.
r Instinkt,Instinkte = instinct | Tiere folgen oft ihrem sicheren *Instinkt*. | Animals often follow their reliable instinct.
s Rudel,Rudel = pack ~ of wolves or wild dogs | Im *Rudel* jagen Wölfe deutlich erfolgreicher. | Wolves hunt much more successfully in a pack.
r Nachwuchs,- = offspring | Der Zoo feiert diese Woche süßen *Nachwuchs*. | The zoo is celebrating cute offspring this week. | Nach·wuchs=after·growth
e Brutzeit,Brutzeiten = breeding season | In der *Brutzeit* bleiben Hunde an der Leine. | During breeding season dogs stay on the leash. | Brut·zeit=brood·time
e Fütterung,Fütterungen = feeding ~ scheduled feeding time at a zoo | Die öffentliche *Fütterung* beginnt um elf Uhr. | The public feeding starts at eleven o'clock.
s Halsband,Halsbänder = collar | Am *Halsband* hängt die kleine Telefonnummer. | The small phone number hangs on the collar. | Hals·band=neck·band
r Maulkorb,Maulkörbe = muzzle | In der Bahn braucht der Hund einen *Maulkorb*. | On the train the dog needs a muzzle. | Maul·korb=muzzle·basket
s Tierheim,Tierheime = animal shelter | Unsere Katze stammt aus dem *Tierheim*. | Our cat comes from the animal shelter. | Tier·heim=animal·home
s Geweih,Geweihe = antlers | Der alte Hirsch trägt ein großes *Geweih*. | The old stag wears large antlers.
e Mähne,Mähnen = mane | Die dunkle *Mähne* des Löwen glänzt. | The lion's dark mane shines.
e Kralle,Krallen = claw | Beim Klettern helfen der Katze scharfe *Krallen*. | Sharp claws help the cat while climbing.
e Schuppe,Schuppen = scale ~ of a fish or reptile | Jede *Schuppe* der Schlange schimmert leicht. | Each scale of the snake shimmers slightly.
s Gefieder,- = plumage | Das bunte *Gefieder* lockt Partner an. | The colorful plumage attracts mates.
e Tarnung,- = camouflage | Ohne gute *Tarnung* wäre der Hase leicht sichtbar. | Without good camouflage the hare would be easy to spot.
artgerecht = species-appropriate | Ein Gehege muss sauber und *artgerecht* sein. | An enclosure must be clean and species-appropriate. | art·gerecht=species·fair
scheu = shy ~ timid around people | Das Reh im Wald ist noch sehr *scheu*. | The deer in the forest is still very shy.
zutraulich = tame ~ trusting and friendly with humans | Nach Wochen wird der Vogel endlich *zutraulich*. | After weeks the bird finally grows trusting.
brüten = to brood ~ sit on eggs | Die Amseln wollen hier ungestört *brüten*. | The blackbirds want to brood undisturbed here.
sich tarnen = to camouflage oneself | Mit diesen Streifen können Zebras *sich tarnen*. | Zebras can camouflage themselves with these stripes.
im Käfig = in a cage | Kein Papagei lebt gern allein *im Käfig*. | No parrot likes living alone in a cage. | @in-the cage~Static location uses in dem → im with masculine Käfig.
wie Hund und Katze leben = to fight like cat and dog | Die beiden können manchmal *wie Hund und Katze leben*. | Those two can sometimes fight like cat and dog. | @like dog and cat live~Picture of two pets constantly bickering under one roof
die Katze aus dem Sack lassen = to let the cat out of the bag | Jetzt solltest du *die Katze aus dem Sack lassen*. | Now you should let the cat out of the bag. | @the cat out-of the sack let~Image of revealing a hidden secret at last
wie ein Fisch im Wasser = like a fish in water | Im neuen Team fühlt sie sich *wie ein Fisch im Wasser*. | In the new team she feels like a fish in water. | @like a fish in-the water~Picture of being completely in one's element
einen Frosch im Hals haben = to have a frog in one's throat | Ich muss wohl *einen Frosch im Hals haben*. | I must have a frog in my throat. | @a frog in-the throat have~Humorous image for a hoarse voice needing clearing
bekannt wie ein bunter Hund = known everywhere | Unser Bäcker ist im Dorf *bekannt wie ein bunter Hund*. | Our baker is known everywhere in the village. | @known like a colorful dog~An unusually spotted dog everyone immediately recognizes
mit den Hühnern ins Bett gehen = to go to bed with the chickens | Nach der Wanderung will ich *mit den Hühnern ins Bett gehen*. | After the hike I want to go to bed early. | @with the chickens into-the bed go~Chickens roost as soon as it gets dark
den Stier bei den Hörnern packen = to take the bull by the horns | Du musst jetzt *den Stier bei den Hörnern packen*. | You have to take the bull by the horns now. | @the bull by the horns grab~Confronting a tough challenge directly without hesitating
schlafende Hunde wecken = to wake sleeping dogs | Frag besser nicht nach, sonst wirst du *schlafende Hunde wecken*. | Better not ask, or you will wake sleeping dogs. | @sleeping dogs wake~Avoiding stirring up old trouble unnecessarily
# Zoo ethics, extinction and wildlife research | B2
e Tierhaltung,- = animal keeping | Kritiker fordern eine deutlich bessere *Tierhaltung*. | Critics demand significantly better animal keeping. | Tier·haltung=animal·keeping
e Gefangenschaft,- = captivity | Viele Großkatzen leiden stark in *Gefangenschaft*. | Many big cats suffer badly in captivity.
in freier Wildbahn = in the wild | Wenige Tiger leben heute *in freier Wildbahn*. | Few tigers still live in the wild today. | @in free wilderness~Fixed formal phrase without an article; strong fem. dative -er ending.
e Auswilderung,- = reintroduction into the wild | Die *Auswilderung* junger Luchse gelingt nicht immer. | Reintroducing young lynxes into the wild does not always succeed. | Aus·wilderung=out·rewilding
auswildern = to release back into the wild | Biologen wollen die geretteten Vögel bald *auswildern*. | Biologists want to release the rescued birds soon.
e Erhaltungszucht,- = conservation breeding | Moderne Zoos betonen ihre Rolle in der *Erhaltungszucht*. | Modern zoos stress their role in conservation breeding. | Erhaltungs·zucht=preservation·breeding
s Zuchtprogramm,Zuchtprogramme = breeding program | Das *Zuchtprogramm* rettete den Wisent vor dem Ende. | The breeding program saved the European bison from extinction. | Zucht·programm=breeding·program
r Tierschutz,- = animal protection | Strenge Regeln stärken europaweit den *Tierschutz*. | Strict rules strengthen animal welfare across Europe. | Tier·schutz=animal·protection
s Tierrecht,Tierrechte = animal right | Aktivisten streiten leidenschaftlich für grundlegende *Tierrechte*. | Activists argue passionately for fundamental animal rights. | Tier·recht=animal·right
e Tierquälerei,- = animal cruelty | Enge Käfige grenzen oft an offene *Tierquälerei*. | Cramped cages often border on outright animal cruelty. | Tier·quälerei=animal·torment
r Tierschützer,Tierschützer = animal welfare activist | Ein *Tierschützer* kritisierte die laute Abendveranstaltung. | An animal welfare activist criticized the loud evening event. | Tier·schützer=animal·protector
e Ausrottung,- = eradication | Die *Ausrottung* ganzer Raubtierarten rächte sich später. | The eradication of entire predator species backfired later. | Aus·rottung=out·uprooting
ausrotten = to wipe out | Menschen dürfen keine weitere Art leichtfertig *ausrotten*. | Humans must not carelessly wipe out another species.
vom Aussterben bedroht = threatened with extinction | Mehrere Nashornarten sind akut *vom Aussterben bedroht*. | Several rhino species are acutely threatened with extinction. | @from-the dying-out threatened~Nominalised verb das Aussterben takes von dem → vom after bedroht.
r Wilderer,Wilderer = poacher | Ranger spüren in Afrika bewaffnete *Wilderer* auf. | Rangers track down armed poachers in Africa.
e Wilderei,- = poaching | Illegale *Wilderei* bedroht Elefanten in Nationalparks. | Illegal poaching threatens elephants in national parks.
e Verhaltensforschung,- = behavioral research | Die *Verhaltensforschung* nutzt Kameras ohne Störung. | Behavioral research uses cameras without causing disturbance. | Verhaltens·forschung=behavior·research
e Beobachtungsstudie,Beobachtungsstudien = observational study | Eine *Beobachtungsstudie* prüft das Stressniveau der Bären. | An observational study checks the bears' stress level. | Beobachtungs·studie=observation·study
r Artenschwund,- = decline of species | Forscher warnen seit Jahrzehnten vor dem *Artenschwund*. | Researchers have warned for decades about the decline of species. | Arten·schwund=species·loss
e Domestizierung,- = domestication | Die *Domestizierung* des Wolfs begann vor Jahrtausenden. | The domestication of the wolf began millennia ago.
domestizieren = to domesticate | Menschen konnten Pferde schon früh *domestizieren*. | Humans were able to domesticate horses early on.
s Nutztier,Nutztiere = livestock animal | Auch ein *Nutztier* verdient Platz und frische Luft. | A livestock animal also deserves space and fresh air. | Nutz·tier=use·animal
s Wildtier,Wildtiere = wild animal | Ein *Wildtier* gewöhnt sich nie ganz an Lärm. | A wild animal never gets fully used to noise. | Wild·tier=wild·animal
s Raubtier,Raubtiere = predator | Das *Raubtier* braucht täglich neue Reize. | The predator needs new stimuli every day. | Raub·tier=prey-taking·animal
s Beutetier,Beutetiere = prey animal | Antilopen sind typische *Beutetiere* in der Savanne. | Antelopes are typical prey animals in the savanna. | Beute·tier=prey·animal
e Verhaltensstörung,Verhaltensstörungen = behavioral disorder ~ e.g. repetitive pacing | Endloses Hin- und Herlaufen zeigt eine *Verhaltensstörung*. | Endless pacing back and forth indicates a behavioral disorder. | Verhaltens·störung=behavior·disorder
r Bewegungsdrang,- = urge to move | Kein Becken erfüllt den vollen *Bewegungsdrang* eines Wals. | No tank meets a whale's full urge to move. | Bewegungs·drang=movement·urge
e Tierbeschäftigung,- = animal enrichment ~ games and hidden food | Gute *Tierbeschäftigung* beugt Langeweile im Gehege vor. | Good animal enrichment prevents boredom in the enclosure. | Tier·beschäftigung=animal·activity
s Tierwohl,- = animal welfare ~ everyday policy term | Viele Käufer achten heute stärker auf das *Tierwohl*. | Many shoppers pay closer attention to animal welfare today. | Tier·wohl=animal·wellbeing
r Bildungsauftrag,Bildungsaufträge = educational mandate | Befürworter verweisen auf den klaren *Bildungsauftrag* von Zoos. | Supporters point to zoos' clear educational mandate. | Bildungs·auftrag=education·mandate
e Daseinsberechtigung,- = right to exist ~ core question in the zoo debate | Haben klassische Stadtzoos heute noch eine *Daseinsberechtigung*? | Do classic city zoos still have a right to exist today? | Daseins·berechtigung=existence·justification
r Bestand,Bestände = population ~ headcount of a species | Der *Bestand* der Fischotter erholt sich langsam. | The otter population is slowly recovering.
// PLACE: weather
# Everyday weather, clothes and seasons | A1
es regnet = it is raining | Nimm den Schirm mit, denn *es regnet*. | Take the umbrella along because it is raining. | @it rains~Weather verbs use dummy subject es (like English "it rains").
es schneit = it is snowing | Schau mal aus dem Fenster, *es schneit*! | Look out the window, it is snowing! | @it snows~Weather verb with dummy subject es, no continuous form in German.
es ist kalt = it is cold | Zieh den Mantel an, *es ist kalt*. | Put on your coat, it is cold. | @it is cold~Impersonal es ist describes ambient weather; contrast with mir ist kalt.
es ist warm = it is warm | Heute brauchen wir keine Jacke, *es ist warm*. | Today we do not need a jacket, it is warm. | @it is warm~Impersonal es ist + warm describes the weather outside or a room.
es ist heiß = it is hot | Wir gehen ins Schwimmbad, denn *es ist heiß*. | We are going to the pool because it is hot. | @it is hot~Impersonal es ist + heiß describes ambient heat, not a person.
es ist windig = it is windy | Bleib lieber drinnen, *es ist windig*. | Better stay inside, it is windy. | @it is windy~Weather adjective formed from Wind + -ig after impersonal es ist.
es ist sonnig = it is sunny | Pack die Sonnenbrille ein, *es ist sonnig*. | Pack your sunglasses, it is sunny. | @it is sunny~Weather adjective formed from Sonne + -ig after impersonal es ist.
es ist bewölkt = it is cloudy | Keine Sonne heute, *es ist bewölkt*. | No sun today, it is cloudy. | @it is cloudy~Past-participle adjective from Wolke meaning covered in clouds.
die Sonne scheint = the sun is shining | Komm mit raus, *die Sonne scheint*. | Come outside with me, the sun is shining. | @the sun shines~Scheinen means both "to shine" (sun/light) and "to seem".
wie ist das Wetter? = what is the weather like? | Sag mal: *Wie ist das Wetter*? | Tell me: what is the weather like? | @how is the weather~German asks "how is the weather?" using wie, never was.
im Frühling = in spring | *Im Frühling* blühen wieder alle Blumen. | In spring all the flowers bloom again. | @in-the spring~Seasons always take in dem → im plus their masculine noun.
im Sommer = in summer | *Im Sommer* essen wir viel Eis draußen. | In summer we eat lots of ice cream outside. | @in-the summer~Seasons take in dem → im (dative masculine) in German.
im Herbst = in autumn | *Im Herbst* fallen die bunten Blätter ab. | In autumn the colorful leaves fall off. | @in-the autumn~Seasons take in dem → im; Herbst means both autumn and harvest.
im Winter = in winter | *Im Winter* tragen wir dicke Handschuhe. | In winter we wear thick gloves. | @in-the winter~Seasons take in dem → im with no article in English.
e Schneeflocke,Schneeflocken = snowflake | Auf meiner Nase landet eine *Schneeflocke*. | A snowflake lands on my nose. | Schnee·flocke=snow·flake
r Regentropfen,Regentropfen = raindrop | Große *Regentropfen* fallen auf das Dach. | Big raindrops fall on the roof. | Regen·tropfen=rain·drop
r Sonnenstrahl,Sonnenstrahlen = sunbeam | Ein warmer *Sonnenstrahl* scheint ins Zimmer. | A warm sunbeam shines into the room. | Sonnen·strahl=sun·beam
r Wetterbericht,Wetterberichte = weather report | Der *Wetterbericht* meldet morgen viel Sonne. | The weather report predicts lots of sun tomorrow. | Wetter·bericht=weather·report
e Regenjacke,Regenjacken = rain jacket | Vergiss deine rote *Regenjacke* nicht! | Do not forget your red rain jacket! | Regen·jacke=rain·jacket
r Regenmantel,Regenmäntel = raincoat | Der gelbe *Regenmantel* hält dich trocken. | The yellow raincoat keeps you dry. | Regen·mantel=rain·coat
r Gummistiefel,Gummistiefel = rubber boot | Mit *Gummistiefeln* springt er ins Wasser. | He jumps into the water with rubber boots. | Gummi·stiefel=rubber·boot
wolkig = cloudy | Heute Nachmittag wird es leider etwas *wolkig*. | This afternoon it will sadly get a bit cloudy.
r Schneeball,Schneebälle = snowball | Tim wirft einen weichen *Schneeball*. | Tim throws a soft snowball. | Schnee·ball=snow·ball
e Schneeballschlacht,Schneeballschlachten = snowball fight | Die Kinder machen eine wilde *Schneeballschlacht*. | The children have a wild snowball fight. | Schneeball·schlacht=snowball·battle
r Schneefall,- = snowfall | Bei starkem *Schneefall* fahren Autos langsam. | During heavy snowfall cars drive slowly. | Schnee·fall=snow·fall
e Regenwolke,Regenwolken = rain cloud | Eine dunkle *Regenwolke* kommt von Westen. | A dark rain cloud is coming from the west. | Regen·wolke=rain·cloud
s Thermometer,Thermometer = thermometer | Das *Thermometer* zeigt heute zwanzig Grad. | The thermometer shows twenty degrees today.
heiter = clear ~ bright weather with few clouds | Morgen bleibt es den ganzen Tag *heiter*. | Tomorrow it stays bright and clear all day.
plus fünf Grad = five degrees above zero | Heute haben wir *plus fünf Grad*. | Today we have five degrees above zero. | @plus five degrees~Grad stays singular after numbers in German, unlike English "degrees".
minus zwei Grad = two degrees below zero | Nachts wird es kalt mit *minus zwei Grad*. | At night it gets cold with minus two degrees. | @minus two degrees~Grad never adds -e after numbers; minus precedes the figure.
e Wärme,- = warmth | Nach dem Winter liebe ich die *Wärme*. | After winter I love the warmth.
die Temperatur steigt = the temperature is rising | Ab Mittag heißt es, *die Temperatur steigt*. | From noon on they say the temperature is rising. | @the temperature rises~Forecast phrase using steigen (to climb/rise) for temperatures.
# Storms, climate comparison and weather idioms | B1
s Frühjahr,Frühjahre = spring | Im *Frühjahr* ziehen wir um. | We're moving in the spring. | Früh·jahr=early·year~The early part of the year.
s Unwetter,Unwetter = severe storm | Wegen des schweren *Unwetters* fallen Züge aus. | Because of the severe storm trains are canceled. | Un·wetter=bad·weather
e Unwetterwarnung,Unwetterwarnungen = severe weather warning | Die App schickt gerade eine *Unwetterwarnung*. | The app is sending a severe weather warning right now. | Unwetter·warnung=severe-weather·warning
e Böe,Böen = gust | Eine kräftige *Böe* drehte meinen Schirm um. | A strong gust flipped my umbrella inside out.
r Orkan,Orkane = hurricane-force storm | Der *Orkan* deckte gestern mehrere Dächer ab. | The hurricane-force storm tore off several roofs yesterday.
r Wirbelsturm,Wirbelstürme = cyclone | An der Küste wütet ein schwerer *Wirbelsturm*. | A severe cyclone is raging along the coast. | Wirbel·sturm=whirl·storm
r Starkregen,- = heavy rain | Durch den *Starkregen* stehen Keller unter Wasser. | Because of the heavy rain basements are flooded. | Stark·regen=strong·rain
r Platzregen,- = downpour | Ein plötzlicher *Platzregen* überraschte uns im Park. | A sudden downpour surprised us in the park. | Platz·regen=burst·rain
r Nieselregen,- = drizzle | Bei leichtem *Nieselregen* gehen wir trotzdem los. | In light drizzle we set off anyway. | Niesel·regen=drizzle·rain
r Schneesturm,Schneestürme = blizzard | Im *Schneesturm* sieht man kaum zehn Meter. | In the blizzard you can barely see ten meters. | Schnee·sturm=snow·storm
s Glatteis,- = black ice | Achtung, auf den Brücken droht *Glatteis*! | Careful, black ice threatens on the bridges! | Glatt·eis=smooth·ice
r Schauer,Schauer = shower ~ brief burst of rain | Am Nachmittag zieht ein kurzer *Schauer* durch. | A brief shower moves through in the afternoon.
r Tau,- = dew | Morgens glitzert der frische *Tau* im Gras. | In the morning fresh dew glistens on the grass.
s Tauwetter,- = thaw | Das schnelle *Tauwetter* lässt die Bäche steigen. | The rapid thaw makes the streams rise. | Tau·wetter=thaw·weather
e Luftfeuchtigkeit,- = humidity | Die hohe *Luftfeuchtigkeit* drückt heute sehr. | The high humidity feels very oppressive today. | Luft·feuchtigkeit=air·moisture
e Hitzewelle,Hitzewellen = heatwave | Seit einer Woche dauert diese *Hitzewelle* an. | This heatwave has been lasting for a week. | Hitze·welle=heat·wave
e Kältewelle,Kältewellen = cold snap | Eine plötzliche *Kältewelle* trifft den Norden. | A sudden cold snap hits the north. | Kälte·welle=cold·wave
hageln = to hail | Hoffentlich wird es heute Abend nicht *hageln*. | Hopefully it will not hail this evening.
aufklaren = to clear up ~ of sky and weather | Gegen Mittag soll der Himmel *aufklaren*. | Around noon the sky is supposed to clear up.
umschlagen = to turn ~ of weather changing abruptly | In den Bergen kann das Wetter rasch *umschlagen*. | In the mountains the weather can turn quickly.
wehen = to blow ~ of wind | Abends soll ein frischer Wind *wehen*. | In the evening a fresh wind is supposed to blow.
wechselhaft = changeable | Im April ist das Wetter typisch *wechselhaft*. | In April the weather is typically changeable.
drückend = oppressive ~ of heavy muggy heat | Die Luft im Tal war gestern *drückend*. | The air in the valley was oppressive yesterday.
unbeständig = unsettled | Der Urlaub begann leider ziemlich *unbeständig*. | The holiday sadly began rather unsettled.
kontinental = continental ~ climate with hot summers and cold winters | Hier herrscht ein deutlich *kontinentales* Klima. | A clearly continental climate prevails here.
gemäßigt = temperate | Deutschland liegt in einer *gemäßigten* Klimazone. | Germany lies in a temperate climate zone.
s Seeklima,- = maritime climate | Das milde *Seeklima* bremst den Frost ab. | The mild maritime climate dampens frost. | See·klima=sea·climate
e Trockenzeit,Trockenzeiten = dry season | In der *Trockenzeit* regnet es monatelang nicht. | In the dry season it does not rain for months. | Trocken·zeit=dry·time
im Regen stehen = to be left out in the rain | Bei Problemen lässt sie keinen *im Regen stehen*. | When there are problems she leaves nobody stranded. | @in-the rain stand~Figurative picture of being abandoned without help
aus allen Wolken fallen = to be completely stunned | Wenn er das hört, wird er *aus allen Wolken fallen*. | When he hears that, he will be completely stunned. | @out-of all clouds fall~Image of being shocked as if dropping from the sky
wie ein Blitz aus heiterem Himmel = like a bolt from the blue | Die Nachricht kam *wie ein Blitz aus heiterem Himmel*. | The news came like a bolt from the blue. | @like a lightning-bolt out-of clear sky~Sudden shock with no warning sign at all
# Climate data, forecasts and extreme weather | B2
r Wetterdienst,Wetterdienste = weather service ~ e.g. Deutscher Wetterdienst | Der *Wetterdienst* veröffentlicht stündlich neue Messdaten. | The weather service publishes new data every hour. | Wetter·dienst=weather·service
e Messstation,Messstationen = measuring station | Die *Messstation* auf dem Berg meldet Böen. | The measuring station on the mountain reports gusts. | Mess·station=measurement·station
r Luftdruck,- = air pressure | Ein sinkender *Luftdruck* kündigt meistens Regen an. | Falling air pressure usually signals rain. | Luft·druck=air·pressure
s Hochdruckgebiet,Hochdruckgebiete = high-pressure area | Ein stabiles *Hochdruckgebiet* bringt sonnige Tage. | A stable high-pressure area brings sunny days. | Hochdruck·gebiet=high-pressure·area
s Tiefdruckgebiet,Tiefdruckgebiete = low-pressure area | Das nächste *Tiefdruckgebiet* zieht vom Atlantik heran. | The next low-pressure area is moving in from the Atlantic. | Tiefdruck·gebiet=low-pressure·area
e Kaltfront,Kaltfronten = cold front | Nach der *Kaltfront* sinken die Werte spürbar. | After the cold front the readings drop noticeably. | Kalt·front=cold·front
e Warmfront,Warmfronten = warm front | Die *Warmfront* bringt zunächst dichten Dauerregen. | The warm front first brings dense steady rain. | Warm·front=warm·front
e Niederschlagsmenge,Niederschlagsmengen = precipitation amount | Die *Niederschlagsmenge* lag weit unter dem Mittel. | The precipitation amount was far below average. | Niederschlags·menge=precipitation·amount
e Windstärke,Windstärken = wind force | An den Inseln droht morgen *Windstärke* zehn. | Force ten wind threatens the islands tomorrow. | Wind·stärke=wind·strength
r Taupunkt,Taupunkte = dew point | Beim *Taupunkt* bildet sich rasch Nebel. | At the dew point fog forms quickly. | Tau·punkt=dew·point
e Hitzebelastung,- = heat stress | In dichten Städten steigt die *Hitzebelastung* stark. | In dense cities heat stress rises sharply. | Hitze·belastung=heat·burden
r Jahresdurchschnitt,Jahresdurchschnitte = annual average | Der *Jahresdurchschnitt* steigt seit Jahren spürbar. | The annual average has risen noticeably for years. | Jahres·durchschnitt=year·average
r Langzeitwert,Langzeitwerte = long-term average | Dieser Juli übertrifft den *Langzeitwert* deutlich. | This July clearly exceeds the long-term average. | Langzeit·wert=long-term·value
r Temperaturanstieg,Temperaturanstiege = temperature rise | Der rasche *Temperaturanstieg* verändert die Alpen sichtbar. | The rapid temperature rise visibly changes the Alps. | Temperatur·anstieg=temperature·rise
r Hitzerekord,Hitzerekorde = heat record | Im August wurde ein neuer *Hitzerekord* gemessen. | In August a new heat record was measured. | Hitze·rekord=heat·record
s Extremwetter,- = extreme weather | Versicherer warnen zunehmend vor *Extremwetter*. | Insurers increasingly warn of extreme weather. | Extrem·wetter=extreme·weather
e Extremwetterlage,Extremwetterlagen = extreme weather event | Solche *Extremwetterlagen* häufen sich in Europa. | Such extreme weather events are becoming more frequent in Europe. | Extremwetter·lage=extreme-weather·situation
e Sturzflut,Sturzfluten = flash flood | Eine *Sturzflut* riss im Tal Straßen weg. | A flash flood swept away roads in the valley. | Sturz·flut=plunge·flood
e Lawine,Lawinen = avalanche | Nach Neuschnee besteht akute Gefahr durch *Lawinen*. | After fresh snow there is acute avalanche danger.
r Erdrutsch,Erdrutsche = landslide | Dauerregen löste am Steilhang einen *Erdrutsch* aus. | Steady rain triggered a landslide on the steep slope. | Erd·rutsch=earth·slide
r Pegelstand,Pegelstände = water level | Der *Pegelstand* des Rheins steigt stündlich an. | The water level of the Rhine rises hourly. | Pegel·stand=gauge·level
e Schneeschmelze,- = snowmelt | Im Mai verstärkt die *Schneeschmelze* den Fluss. | In May snowmelt strengthens the river. | Schnee·schmelze=snow·melt
r Permafrost,- = permafrost | Auftauender *Permafrost* macht ganze Berghänge instabil. | Thawing permafrost makes entire mountain slopes unstable. | Perma·frost=perma·frost
r Kipppunkt,Kipppunkte = tipping point | Fachleute warnen vor ökologischen *Kipppunkten*. | Experts warn of ecological tipping points. | Kipp·punkt=tipping·point
r CO2-Fußabdruck,- = carbon footprint | Flugreisen vergrößern den eigenen *CO2-Fußabdruck* erheblich. | Air travel greatly increases one's carbon footprint.
r Treibhauseffekt,- = greenhouse effect | Der *Treibhauseffekt* speichert Wärme in der Atmosphäre. | The greenhouse effect traps heat in the atmosphere. | Treibhaus·effekt=greenhouse·effect
e Klimaanpassung,- = climate adaptation | Begrünte Dächer helfen bei der *Klimaanpassung*. | Green roofs help with climate adaptation. | Klima·anpassung=climate·adaptation
e Klimakrise,- = climate crisis | Die *Klimakrise* erfordert schnelles Handeln aller Staaten. | The climate crisis requires swift action from all states. | Klima·krise=climate·crisis
r Klimaschutz,- = climate protection | *Klimaschutz* und Wirtschaft lassen sich klug verbinden. | Climate protection and economy can be smartly combined. | Klima·schutz=climate·protection
e Prognose,Prognosen = forecast | Jede *Prognose* über zehn Tage bleibt unsicher. | Any forecast beyond ten days remains uncertain.
übersteigen = to exceed | Die Temperaturen werden heute vierzig Grad *übersteigen*. | Temperatures will exceed forty degrees today.
schwanken = to fluctuate | Im Gebirge *schwanken* die Werte extrem stark. | In the mountains the readings fluctuate extremely strongly.
// PLACE: farm
# Farm life, crops and village versus town | A2
e Scheune,Scheunen = barn | Das trockene Heu liegt in der *Scheune*. | The dry hay lies in the barn.
r Kuhstall,Kuhställe = cowshed | Morgens um fünf öffnet der *Kuhstall*. | At five in the morning the cowshed opens. | Kuh·stall=cow·barn
r Hühnerstall,Hühnerställe = chicken coop | Die Eier holen wir aus dem *Hühnerstall*. | We fetch the eggs from the chicken coop. | Hühner·stall=chicken·coop
e Weide,Weiden = pasture | Im Sommer stehen die Kühe auf der *Weide*. | In summer the cows stand in the pasture.
s Ferkel,Ferkel = piglet | Fünf rosa *Ferkel* laufen über den Hof. | Five pink piglets run across the farmyard.
e Sau,Sauen = sow | Die *Sau* passt genau auf ihre Jungen auf. | The sow watches closely over her young.
r Weizen,- = wheat | Im August ist der goldene *Weizen* reif. | In August the golden wheat is ripe.
r Hafer,- = oats | Pferde fressen morgens gern frischen *Hafer*. | Horses like eating fresh oats in the morning.
r Roggen,- = rye | Aus dunklem *Roggen* backt man kräftiges Brot. | Strong bread is baked from dark rye.
e Gerste,- = barley | Auf diesem Feld wächst dieses Jahr *Gerste*. | Barley grows on this field this year.
r Raps,- = rapeseed | Im Mai blüht der gelbe *Raps*. | In May the yellow rapeseed blooms.
e Zuckerrübe,Zuckerrüben = sugar beet | Im Herbst erntet man dicke *Zuckerrüben*. | In autumn thick sugar beets are harvested. | Zucker·rübe=sugar·beet
r Apfelbaum,Apfelbäume = apple tree | Hinter dem Haus steht ein alter *Apfelbaum*. | Behind the house stands an old apple tree. | Apfel·baum=apple·tree
r Obstgarten,Obstgärten = orchard | Im *Obstgarten* wachsen Äpfel, Birnen und Kirschen. | Apples, pears and cherries grow in the orchard. | Obst·garten=fruit·garden
r Hofladen,Hofläden = farm shop | Käse kaufen wir direkt im *Hofladen*. | We buy cheese straight from the farm shop. | Hof·laden=farm·shop
e Heuernte,Heuernten = hay harvest | Bei trockenem Wetter beginnt die *Heuernte*. | In dry weather the hay harvest begins. | Heu·ernte=hay·harvest
r Mähdrescher,Mähdrescher = combine harvester | Ein großer *Mähdrescher* fährt über das Feld. | A big combine harvester drives across the field. | Mäh·drescher=mow·thresher
r Pflug,Pflüge = plow | Der Traktor zieht den schweren *Pflug*. | The tractor pulls the heavy plow.
r Anhänger,Anhänger = trailer | Wir laden Kartoffeln auf den *Anhänger*. | We load potatoes onto the trailer.
r Mist,- = manure | Der Bauer bringt *Mist* auf den Acker. | The farmer spreads manure on the field.
r Landwirt,Landwirte = farmer ~ more formal than Bauer | Der junge *Landwirt* führt den Betrieb allein. | The young farmer runs the farm alone. | Land·wirt=land·keeper
melken = to milk | Jeden Morgen muss sie zehn Kühe *melken*. | Every morning she has to milk ten cows.
säen = to sow | Im Frühling will der Bauer wieder *säen*. | In spring the farmer wants to sow again.
pflügen = to plow | Vor dem Säen muss man *pflügen*. | Before sowing you have to plow.
ländlich = rural | Wir wohnen in einer sehr *ländlichen* Gegend. | We live in a very rural area.
auf dem Land = in the countryside | *Auf dem Land* ist es nachts ganz still. | In the countryside it is completely quiet at night. | @on the land~German says "on the land" (auf + dative) for living in the countryside.
in der Stadt = in the city | *In der Stadt* gibt es mehr Busse. | In the city there are more buses. | @in the city~Static location uses in + dative (feminine die Stadt → der Stadt).
e Dorfgemeinschaft,Dorfgemeinschaften = village community | Die *Dorfgemeinschaft* feiert jedes Jahr zusammen. | The village community celebrates together every year. | Dorf·gemeinschaft=village·community
r Dorfladen,Dorfläden = village shop | Leider schließt bald der kleine *Dorfladen*. | Sadly the small village shop is closing soon. | Dorf·laden=village·shop
r Dorfplatz,Dorfplätze = village square | Die Leute treffen sich auf dem *Dorfplatz*. | People meet on the village square. | Dorf·platz=village·square
e Aussaat,- = sowing | Nach der *Aussaat* braucht das Feld Regen. | After sowing the field needs rain. | Aus·saat=out·sowing
# Farm policy, rural change and wolves | B2
e Herde,Herden = herd, flock | Der Hund passt auf die *Herde* auf. | The dog looks after the flock.
r Deich,Deiche = dyke | Auf dem *Deich* stehen Schafe. | There are sheep on the dyke.
e Landwirtschaft,- = agriculture | Die regionale *Landwirtschaft* steht vor großen Umbrüchen. | Regional agriculture faces major upheavals. | Land·wirtschaft=land·economy
r Ökolandbau,- = organic farming ~ formal policy term | Der Staat will den *Ökolandbau* gezielt ausbauen. | The state wants to expand organic farming specifically. | Öko·landbau=eco·farming
konventionell = conventional | *Konventionelle* Betriebe arbeiten oft mit mehr Technik. | Conventional farms often work with more technology.
e Weidehaltung,- = pasture grazing | Kühe aus *Weidehaltung* finden draußen frisches Gras. | Cows from pasture grazing find fresh grass outside. | Weide·haltung=pasture·keeping
e Agrarpolitik,- = agricultural policy | Die europäische *Agrarpolitik* sorgt regelmäßig für Proteste. | European agricultural policy regularly sparks protests. | Agrar·politik=agrarian·policy
e Agrarwende,- = agricultural transition | Eine echte *Agrarwende* braucht faire Preise. | A real agricultural transition needs fair prices. | Agrar·wende=agrarian·turn
e Förderung,Förderungen = subsidy | Kleine Höfe hoffen auf gezielte *Förderung*. | Small farms hope for targeted subsidies.
p Fördermittel,- = funding | Ohne *Fördermittel* rechnet sich kaum ein Stallbau. | Without funding hardly any barn build pays off. | Förder·mittel=support·means
r Strukturwandel,- = structural change | Der *Strukturwandel* trifft besonders kleine Familienhöfe. | Structural change hits small family farms especially hard. | Struktur·wandel=structure·change
s Höfesterben,- = disappearance of family farms | Seit Jahrzehnten spricht man vom schleichenden *Höfesterben*. | For decades people have spoken of vanishing family farms. | Höfe·sterben=farms·dying
r Generationenwechsel,- = generational handover | Oft scheitert der Hof erst am *Generationenwechsel*. | Often a farm only fails at the generational handover. | Generationen·wechsel=generation·change
e Fruchtfolge,Fruchtfolgen = crop rotation | Eine kluge *Fruchtfolge* hält den Boden gesund. | Smart crop rotation keeps the soil healthy. | Frucht·folge=crop·sequence
e Überdüngung,- = over-fertilization | *Überdüngung* belastet das Grundwasser mit Nitrat. | Over-fertilization pollutes groundwater with nitrate. | Über·düngung=over·fertilization
e Gülle,- = liquid manure | Das Ausbringen von *Gülle* ist streng geregelt. | Spreading liquid manure is strictly regulated.
e Bodenerosion,- = soil erosion | Starkregen verstärkt auf steilen Hängen die *Bodenerosion*. | Heavy rain worsens soil erosion on steep slopes. | Boden·erosion=soil·erosion
s Pestizid,Pestizide = pesticide | Viele Käufer wünschen Obst ganz ohne *Pestizide*. | Many shoppers want fruit completely without pesticides.
e Selbstversorgung,- = self-sufficiency | Ein eigener Garten bringt nur begrenzte *Selbstversorgung*. | One's own garden brings only limited self-sufficiency. | Selbst·versorgung=self·supply
e Direktvermarktung,- = direct marketing ~ selling straight from the farm | Durch *Direktvermarktung* bleibt mehr Erlös auf dem Hof. | Direct marketing keeps more revenue on the farm. | Direkt·vermarktung=direct·marketing
e Landflucht,- = rural depopulation | Junge Leute ziehen weg, die *Landflucht* wächst. | Young people move away; rural depopulation is growing. | Land·flucht=countryside·flight
r Leerstand,Leerstände = vacancy ~ empty village homes and shops | Im Ortskern zeigt sich der *Leerstand* deutlich. | In the village center vacancy shows clearly. | Leer·stand=empty·state
e Nahversorgung,- = local basic services | Ohne Bus und Laden bricht die *Nahversorgung* weg. | Without a bus and shop local services collapse. | Nah·versorgung=near·supply
r Breitbandausbau,- = broadband expansion | Für junge Familien ist schneller *Breitbandausbau* entscheidend. | Fast broadband expansion is decisive for young families. | Breitband·ausbau=broadband·expansion
r Herdenschutz,- = livestock protection | Landwirte fordern bezahlbaren *Herdenschutz* gegen Wölfe. | Farmers demand affordable livestock protection against wolves. | Herden·schutz=herd·protection
r Wolfsriss,Wolfsrisse = wolf attack on livestock | Nach jedem *Wolfsriss* eskaliert die Debatte neu. | After every wolf attack the debate escalates anew. | Wolfs·riss=wolf·kill
r Schäfer,Schäfer = shepherd | Ein *Schäfer* wacht nachts bei seinen Schafen. | A shepherd watches over his sheep at night.
r Elektrozaun,Elektrozäune = electric fence | Ein hoher *Elektrozaun* hält die Wölfe fern. | A high electric fence keeps the wolves away. | Elektro·zaun=electric·fence
`);

addWordPack(`
// === Batch B08 ===
// PLACE: recycle
# Sorting rubbish and saving at home | A2
e Biotonne,Biotonnen = organic waste bin ~ Usually brown or green in Germany | Schalen gehören in die *Biotonne*. | Peels belong in the organic waste bin. | Bio·tonne=organic·bin
r Restmüll,- = residual waste ~ Grey or black bin for non-recyclables | Windeln kommen in den *Restmüll*. | Nappies go into the residual waste. | Rest·müll=rest·rubbish
s Altpapier,- = waste paper ~ Blue bin in most German towns | Alte Zeitungen gehören ins *Altpapier*. | Old newspapers belong in the waste paper. | Alt·papier=old·paper
s Altglas,- = waste glass ~ Sorted by white, green, and brown | Leere Flaschen bringst du zum *Altglas*. | You take empty bottles to the waste glass. | Alt·glas=old·glass
der Gelbe Sack = yellow recycling bag ~ For light packaging like yoghurt pots | Plastikbecher gehören in *den Gelben Sack*. | Plastic cups belong in the yellow recycling bag. | @the yellow sack~For plastic, metal, and carton packaging in Germany.
e Papiertonne,Papiertonnen = paper bin | Die blaue *Papiertonne* ist schon voll. | The blue paper bin is already full. | Papier·tonne=paper·bin
r Glascontainer,Glascontainer = bottle bank ~ Glass goes in only during quiet hours | Am Sonntag ist der *Glascontainer* tabu. | On Sunday the bottle bank is off limits. | Glas·container=glass·container~Quiet hours apply so neighbours are not disturbed.
r Sperrmüll,- = bulky waste ~ Old furniture and big broken items | Das alte Sofa ist *Sperrmüll*. | The old sofa is bulky waste. | Sperr·müll=bulky·rubbish
r Wertstoff,Wertstoffe = recyclable material | Dosen sind ein wertvoller *Wertstoff*. | Cans are a valuable recyclable material. | Wert·stoff=value·material
e Müllabfuhr,- = rubbish collection | Die *Müllabfuhr* kommt jeden Dienstag früh. | Rubbish collection comes every Tuesday morning. | Müll·abfuhr=rubbish·collection
r Kaffeesatz,- = coffee grounds | Den *Kaffeesatz* werfe ich in die Biotonne. | I throw the coffee grounds into the organic bin. | Kaffee·satz=coffee·sediment
e Eierschale,Eierschalen = eggshell | Die *Eierschale* gehört zum Biomüll. | The eggshell belongs in the organic waste. | Eier·schale=egg·shell
p Essensreste,- = food scraps | *Essensreste* gehören nicht ins Klo. | Food scraps do not belong in the toilet. | Essens·reste=food·leftovers
e Konservendose,Konservendosen = tin can | Die leere *Konservendose* ist aus Blech. | The empty tin can is made of tin. | Konserven·dose=preserves·can
e Getränkedose,Getränkedosen = drinks can ~ Usually has a 25-cent deposit | Auf die *Getränkedose* gibt es Pfand. | There is a deposit on the drinks can. | Getränke·dose=drinks·can
r Joghurtbecher,Joghurtbecher = yoghurt pot ~ Peel the foil lid off before sorting | Trenne den Deckel vom *Joghurtbecher*! | Separate the lid from the yoghurt pot! | Joghurt·becher=yoghurt·cup
r Karton,Kartons = cardboard box ~ Flatten before putting in blue bin | Falte den *Karton* bitte ganz flach. | Please fold the cardboard box completely flat.
e Milchtüte,Milchtüten = milk carton ~ Goes in the yellow bin, not paper | Die leere *Milchtüte* gehört in den Gelben Sack. | The empty milk carton belongs in the yellow bag. | Milch·tüte=milk·carton
e Plastiktüte,Plastiktüten = plastic bag | Ich nehme lieber keine *Plastiktüte*. | I prefer not to take a plastic bag. | Plastik·tüte=plastic·bag
r Stoffbeutel,Stoffbeutel = cloth bag | Zum Einkaufen habe ich einen *Stoffbeutel*. | I have a cloth bag for shopping. | Stoff·beutel=cloth·bag
e Mehrwegflasche,Mehrwegflaschen = returnable bottle ~ Refilled many times, smaller deposit | Eine *Mehrwegflasche* wird oft neu befüllt. | A returnable bottle is refilled many times. | Mehrweg·flasche=multi-way·bottle
e Einwegflasche,Einwegflaschen = single-use bottle ~ Crushed and recycled after return | Diese *Einwegflasche* bringt fünfundzwanzig Cent Pfand. | This single-use bottle gives twenty-five cents deposit. | Einweg·flasche=one-way·bottle
r Pfandautomat,Pfandautomaten = bottle return machine | Der *Pfandautomat* steht links am Eingang. | The bottle return machine is left of the entrance. | Pfand·automat=deposit·machine
r Kronkorken,Kronkorken = bottle cap | Sammelst du die *Kronkorken* auch? | Do you collect the bottle caps too? | Kron·korken=crown·cork
e Glühbirne,Glühbirnen = light bulb | Die *Glühbirne* im Flur ist kaputt. | The light bulb in the hallway is broken. | Glüh·birne=glow·pear~Old bulbs look pear-shaped.
e Steckdosenleiste,Steckdosenleisten = power strip ~ Switch off to cut standby power | Mach nachts die *Steckdosenleiste* aus. | Turn off the power strip at night. | Steckdosen·leiste=socket·strip
r Wasserverbrauch,- = water consumption | Kurzes Duschen senkt unseren *Wasserverbrauch*. | Short showers lower our water consumption. | Wasser·verbrauch=water·usage
r Stromverbrauch,- = electricity consumption | Im Winter steigt der *Stromverbrauch*. | In winter electricity consumption rises. | Strom·verbrauch=power·usage
sortieren = to sort | In Deutschland muss man Müll *sortieren*. | In Germany you have to sort rubbish.
zudrehen = to turn off ~ Taps and valves | Beim Zähneputzen sollte man den Hahn *zudrehen*. | When brushing teeth you should turn off the tap. | zu·drehen=shut·turn
# Sustainable daily life and reuse | B1
e Erneuerung,Erneuerungen = renewal
erneuerbar = renewable
schützen = to protect
verschmutzen = to pollute
recyceln = to recycle
wiederverwendbar = reusable | Diese Tasche ist stabil und *wiederverwendbar*. | This bag is sturdy and reusable. | wieder·verwend·bar=again·use·-able
e Mehrwegverpackung,Mehrwegverpackungen = reusable packaging | Wir kaufen Milch in einer *Mehrwegverpackung*. | We buy milk in reusable packaging. | Mehr·weg·verpackung=multiple·way·packaging
r Ökostrom,- = green electricity | Wir beziehen seit Januar echten *Ökostrom*. | We have used real green electricity since January. | Öko·strom=eco·power
e Wärmepumpe,Wärmepumpen = heat pump | Eine *Wärmepumpe* heizt das Haus mit Strom. | A heat pump heats the house with electricity. | Wärme·pumpe=heat·pump
e Wärmedämmung,Wärmedämmungen = thermal insulation | Gute *Wärmedämmung* spart viel Heizenergie. | Good thermal insulation saves lots of heating energy. | Wärme·dämmung=heat·insulation
p Heizkosten,- = heating costs | Durch richtiges Lüften sinken die *Heizkosten*. | Heating costs drop with proper airing. | Heiz·kosten=heating·costs
r Stromfresser,Stromfresser = power guzzler ~ Informal for wasteful appliances | Der alte Kühlschrank ist ein echter *Stromfresser*. | The old fridge is a real power guzzler. | Strom·fresser=power·devourer
r Thermostat,Thermostate = thermostat | Dreh den *Thermostat* im Flur etwas herunter. | Turn the thermostat in the hallway down a bit.
e Fernwärme,- = district heating | Viele Neubauten nutzen heute *Fernwärme*. | Many new buildings use district heating today. | Fern·wärme=distant·heat
e Ladestation,Ladestationen = charging station | Am Supermarkt gibt es eine neue *Ladestation*. | There is a new charging station at the supermarket. | Lade·station=charge·station
r Kraftstoff,Kraftstoffe = fuel | Weniger Tempo senkt den Bedarf an *Kraftstoff*. | Lower speed reduces the need for fuel. | Kraft·stoff=power·substance
s Tauschregal,Tauschregale = swap shelf | Im Hausflur steht ein kleines *Tauschregal*. | In the hallway there is a small swap shelf. | Tausch·regal=swap·shelf
s Repair-Café,Repair-Cafés = repair café ~ Community event to fix broken things | Im *Repair-Café* reparieren wir den Toaster gemeinsam. | At the repair café we repair the toaster together.
r Unverpacktladen,Unverpacktläden = zero-waste shop | Im *Unverpacktladen* bringe ich eigene Gläser mit. | At the zero-waste shop I bring my own jars. | Unverpackt·laden=unpacked·shop
r Elektroschrott,- = e-waste | Alte Kabel gehören zum *Elektroschrott*. | Old cables belong in e-waste. | Elektro·schrott=electro·scrap
e Wertstoffinsel,Wertstoffinseln = recycling point | Die nächste *Wertstoffinsel* ist zwei Straßen weiter. | The nearest recycling point is two streets over. | Wertstoff·insel=recyclable·island
s Regenwasser,- = rainwater | Wir gießen den Garten nur mit *Regenwasser*. | We water the garden only with rainwater. | Regen·wasser=rain·water
flicken = to mend ~ Clothes, bike tyres, small holes | Ich will den Fahrradschlauch erst *flicken*. | I want to mend the bike inner tube first.
weitergeben = to pass on ~ Donate or hand down usable items | Gute Kinderkleidung kann man leicht *weitergeben*. | Good children's clothes are easy to pass on. | weiter·geben=further·give
wiederverwerten = to recycle, reprocess ~ Recover raw material from waste | Aluminium lässt sich gut *wiederverwerten*. | Aluminium can be recycled easily. | wieder·verwerten=again·repurpose
langlebig = durable ~ Built to last rather than disposable | Eine gute Tasche ist *langlebig*. | A good bag is durable. | lang·lebig=long·living
# Climate policy, law and scepticism | C1
e Studienlage,- = body of research | Die *Studienlage* ist inzwischen erstaunlich eindeutig. | The body of research is now surprisingly clear. | Studien·lage=study·situation
r Befund,Befunde = finding ~ Empirical result of a study | Dieser *Befund* widerspricht früheren Annahmen. | This finding contradicts earlier assumptions.
e Messreihe,Messreihen = measurement series | Eine einzelne *Messreihe* beweist noch keinen Trend. | A single measurement series does not prove a trend. | Mess·reihe=measure·series
e Hochrechnung,Hochrechnungen = projection ~ Extrapolation from current data | Die *Hochrechnung* beruht auf konservativen Schätzungen. | The projection rests on conservative estimates. | Hoch·rechnung=up·calculation
e Klimaskepsis,- = climate scepticism | Manche Debatten nähren gezielt *Klimaskepsis*. | Some debates deliberately fuel climate scepticism. | Klima·skepsis=climate·scepticism
e Verharmlosung,Verharmlosungen = downplaying | Fachleute warnen vor einer *Verharmlosung* der Folgen. | Experts warn against downplaying the consequences.
s Greenwashing,- = greenwashing ~ Misleading eco-claims in marketing | Die Werbekampagne gilt als klassisches *Greenwashing*. | The ad campaign counts as classic greenwashing.
e Scheinlösung,Scheinlösungen = pseudo-solution | Kritiker halten Kompensation oft für eine *Scheinlösung*. | Critics often view offsetting as a pseudo-solution. | Schein·lösung=illusion·solution
r Rebound-Effekt,Rebound-Effekte = rebound effect ~ Efficiency gains offset by higher use | Der *Rebound-Effekt* frisst viele Einsparungen auf. | The rebound effect eats up many savings.
e Entwarnung,Entwarnungen = all-clear | Trotz milder Winter gibt es keine *Entwarnung*. | Despite mild winters there is no all-clear. | Ent·warnung=de·warning
anzweifeln = to call into question | Man darf die Datenbasis durchaus *anzweifeln*. | One may certainly call the dataset into question. | an·zweifeln=at·doubt
verifizieren = to verify | Unabhängige Labore müssen die Ergebnisse *verifizieren*. | Independent labs must verify the results.
e Wachstumsgrenze,Wachstumsgrenzen = limit to growth | Ökonomen streiten über die ökologische *Wachstumsgrenze*. | Economists argue about the ecological limit to growth. | Wachstums·grenze=growth·border
e Kreislaufwirtschaft,- = circular economy | Eine echte *Kreislaufwirtschaft* vermeidet Abfälle schon früh. | A true circular economy avoids waste early on. | Kreislauf·wirtschaft=cycle·economy
e Entkopplung,Entkopplungen = decoupling ~ Separating growth from emissions | Eine absolute *Entkopplung* gelingt bisher selten. | Absolute decoupling has so far succeeded rarely.
e Suffizienz,- = sufficiency ~ Cutting consumption rather than only efficiency | Neben Effizienz fordern manche mehr *Suffizienz*. | Alongside efficiency some demand more sufficiency.
e Rohstoffknappheit,- = raw material scarcity | Die *Rohstoffknappheit* verteuert neue Akkus. | Raw material scarcity makes new batteries pricier. | Rohstoff·knappheit=raw-material·scarcity
e Übernutzung,- = overexploitation | Die *Übernutzung* der Böden gefährdet Ernten. | The overexploitation of soils endangers harvests. | Über·nutzung=over·use
e Belastungsgrenze,Belastungsgrenzen = carrying capacity ~ Load limit of an ecosystem | Die *Belastungsgrenze* der Ozeane ist fast erreicht. | The load limit of the oceans is nearly reached. | Belastungs·grenze=load·limit
e Generationengerechtigkeit,- = intergenerational justice | Klimapolitik berührt immer auch die *Generationengerechtigkeit*. | Climate policy always also touches intergenerational justice. | Generationen·gerechtigkeit=generations·justice
r Zielkonflikt,Zielkonflikte = conflict of goals | Zwischen Schutz und Neubau entsteht ein *Zielkonflikt*. | A conflict of goals arises between protection and building. | Ziel·konflikt=goal·conflict
e Umweltauflage,Umweltauflagen = environmental requirement | Das Werk erfüllt jede neue *Umweltauflage*. | The plant meets every new environmental requirement. | Umwelt·auflage=environment·condition
r Emissionshandel,- = emissions trading | Der *Emissionshandel* setzt einen Preis für CO2. | Emissions trading puts a price on CO2. | Emissions·handel=emissions·trade
r Grenzwert,Grenzwerte = statutory limit ~ Legal threshold value | Der *Grenzwert* für Feinstaub wurde überschritten. | The statutory limit for fine dust was exceeded. | Grenz·wert=border·value
e CO2-Abgabe,CO2-Abgaben = carbon levy | Die *CO2-Abgabe* steigt ab Januar leicht an. | The carbon levy rises slightly from January.
s Verursacherprinzip,- = polluter-pays principle | Das Gesetz stützt sich auf das *Verursacherprinzip*. | The law rests on the polluter-pays principle. | Verursacher·prinzip=causer·principle
e Verbandsklage,Verbandsklagen = association lawsuit ~ Legal tool for German NGOs | Per *Verbandsklage* stoppte der Verein das Projekt. | Through an association lawsuit the group halted the project. | Verbands·klage=association·lawsuit
e Übergangsfrist,Übergangsfristen = transition period | Betriebe bekommen eine dreijährige *Übergangsfrist*. | Businesses receive a three-year transition period. | Übergangs·frist=transition·deadline
rechtsverbindlich = legally binding | Die neuen Klimaziele sind endlich *rechtsverbindlich*. | The new climate targets are finally legally binding. | rechts·verbindlich=law·binding
// PLACE: sport
# Sports by name and watching games | A1
s Badminton,- = badminton | Wir spielen freitags gern *Badminton*. | We like playing badminton on Fridays.
s Tischtennis,- = table tennis | Im Park gibt es Platten für *Tischtennis*. | In the park there are tables for table tennis. | Tisch·tennis=table·tennis
s Eishockey,- = ice hockey | Mein Bruder schaut abends *Eishockey*. | My brother watches ice hockey in the evening. | Eis·hockey=ice·hockey
s Golf,- = golf | Mein Onkel spielt am Wochenende *Golf*. | My uncle plays golf at the weekend.
s Judo,- = judo | Die Kinder lernen im Verein *Judo*. | The children learn judo at the club.
s Karate,- = karate | Sie macht seit zwei Jahren *Karate*. | She has been doing karate for two years.
s Fechten,- = fencing | *Fechten* braucht sehr schnelle Reaktionen. | Fencing needs very fast reactions.
s Bogenschießen,- = archery | Im Sommer probieren wir *Bogenschießen* aus. | In summer we are trying out archery. | Bogen·schießen=bow·shooting
s Snowboarden,- = snowboarding | In den Bergen lieben wir *Snowboarden*. | In the mountains we love snowboarding.
s Schlittschuhlaufen,- = ice skating | Im Winter gehen alle zum *Schlittschuhlaufen*. | In winter everyone goes ice skating. | Schlittschuh·laufen=ice-skate·running
s Inlineskaten,- = inline skating | Am Fluss ist *Inlineskaten* super schön. | Along the river inline skating is really nice.
s Krafttraining,- = strength training | Zweimal pro Woche mache ich *Krafttraining*. | Twice a week I do strength training. | Kraft·training=strength·training
s Radrennen,Radrennen = cycle race | Das *Radrennen* führt durch unsere Stadt. | The cycle race goes through our town. | Rad·rennen=bike·race
r Marathon,Marathons = marathon | Er trainiert für seinen ersten *Marathon*. | He is training for his first marathon.
r Triathlon,Triathlons = triathlon | Ein *Triathlon* verbindet Schwimmen, Radfahren und Laufen. | A triathlon combines swimming, cycling, and running.
s Bowling,- = bowling | Heute Abend gehen wir zum *Bowling*. | Tonight we are going bowling.
s Billard,- = billiards | In der Kneipe spielen wir *Billard*. | In the pub we play billiards.
r Mannschaftssport,- = team sport | Fußball ist ein beliebter *Mannschaftssport*. | Football is a popular team sport. | Mannschafts·sport=team·sport
r Einzelsport,- = individual sport | Laufen ist ein typischer *Einzelsport*. | Running is a typical individual sport. | Einzel·sport=single·sport
r Wintersport,- = winter sport | In Österreich ist *Wintersport* sehr groß. | In Austria winter sport is very big. | Winter·sport=winter·sport
r Wassersport,- = water sport | Am See machen viele *Wassersport*. | Many people do water sport at the lake. | Wasser·sport=water·sport
r Fan,Fans = fan | Ich bin ein großer *Fan* vom Verein. | I am a big fan of the club.
r Fanschal,Fanschals = team scarf | Er trägt im Stadion seinen *Fanschal*. | He wears his team scarf in the stadium. | Fan·schal=fan·scarf
e Tribüne,Tribünen = stand ~ Seating section in a stadium | Wir sitzen oben auf der *Tribüne*. | We sit up in the stand.
r Anpfiff,Anpfiffe = kick-off | Der *Anpfiff* ist genau um halb vier. | Kick-off is exactly at half past three. | An·pfiff=start·whistle
r Abpfiff,Abpfiffe = final whistle | Nach dem *Abpfiff* feiern alle Fans. | After the final whistle all the fans celebrate. | Ab·pfiff=off·whistle
r Sportplatz,Sportplätze = sports field | Die Jugend spielt auf dem *Sportplatz*. | The youth team plays on the sports field. | Sport·platz=sport·ground
e Sporthalle,Sporthallen = sports hall | Bei Regen trainieren wir in der *Sporthalle*. | When it rains we train in the sports hall. | Sport·halle=sport·hall
r Jubel,- = cheering | Der *Jubel* im Stadion ist riesig. | The cheering in the stadium is huge.
anfeuern = to cheer on | Wir wollen unsere Mannschaft laut *anfeuern*. | We want to cheer on our team loudly. | an·feuern=on·fire
mitfiebern = to follow excitedly ~ Watch a match with tension | Beim Finale wollen wir zusammen *mitfiebern*. | We want to follow the final excitedly together. | mit·fiebern=with·fever
kicken = to play football ~ Casual everyday verb | Nach der Schule gehen wir *kicken*. | After school we go play football.
# Training, gear and the swimming pool | A2
s Ausdauertraining,- = endurance training | Laufen ist gutes *Ausdauertraining* für mich. | Running is good endurance training for me. | Ausdauer·training=stamina·training
r Trainingsplan,Trainingspläne = training plan | Lukas schreibt mir einen neuen *Trainingsplan*. | Lukas is writing me a new training plan. | Trainings·plan=training·plan
r Weltrekord,Weltrekorde = world record | Sie hat einen neuen *Weltrekord* aufgestellt. | She set a new world record. | Welt·rekord=world·record
e Verlängerung,Verlängerungen = extra time | Das Spiel geht in die *Verlängerung*. | The match goes into extra time.
s Elfmeterschießen,Elfmeterschießen = penalty shootout | Im *Elfmeterschießen* hat unser Team gewonnen. | Our team won in the penalty shootout. | Elfmeter·schießen=eleven-metre·shooting
r Vorsprung,Vorsprünge = lead ~ Advantage in score or time | Wir haben zwei Tore *Vorsprung*. | We have a two-goal lead. | Vor·sprung=ahead·jump
aufholen = to catch up | Wir können das Spiel noch *aufholen*. | We can still catch up in the game. | auf·holen=up·fetch
r Tennisschläger,Tennisschläger = tennis racket | Ich habe meinen *Tennisschläger* vergessen. | I forgot my tennis racket. | Tennis·schläger=tennis·racket
s Trikot,Trikots = jersey ~ Team shirt | Sie trägt das blaue *Trikot*. | She wears the blue jersey.
e Stoppuhr,Stoppuhren = stopwatch | Der Trainer drückt auf die *Stoppuhr*. | The coach presses the stopwatch. | Stopp·uhr=stop·clock
e Hantel,Hanteln = dumbbell | Zuerst übt er mit einer leichten *Hantel*. | First he practises with a light dumbbell.
s Schwimmbecken,Schwimmbecken = pool basin | Das *Schwimmbecken* ist fünfzig Meter lang. | The pool basin is fifty metres long. | Schwimm·becken=swim·basin
e Schwimmbahn,Schwimmbahnen = swimming lane | Bitte bleib auf deiner *Schwimmbahn*! | Please stay in your swimming lane! | Schwimm·bahn=swim·lane
r Sprungturm,Sprungtürme = diving tower | Er springt vom drei Meter hohen *Sprungturm*. | He jumps from the three-metre diving tower. | Sprung·turm=jump·tower
e Badekappe,Badekappen = swim cap | In manchen Bädern brauchst du eine *Badekappe*. | In some pools you need a swim cap. | Bade·kappe=bathing·cap
# Commentary, fairness and sports idioms | B2
r Kommentator,Kommentatoren = commentator | Der *Kommentator* wird bei der Chance plötzlich laut. | The commentator suddenly gets loud at the chance.
e Aufstellung,Aufstellungen = line-up | Die *Aufstellung* überrascht heute alle Fans. | The line-up surprises all the fans today.
r Spielzug,Spielzüge = play ~ Coordinated passing move | Was für ein klug herausgespielter *Spielzug*! | What a cleverly worked play! | Spiel·zug=game·move
r Konter,Konter = counter-attack | Ein schneller *Konter* bringt die Entscheidung. | A fast counter-attack settles the match.
r Steilpass,Steilpässe = through ball | Der *Steilpass* schneidet die ganze Abwehr auf. | The through ball cuts open the whole defence. | Steil·pass=steep·pass
e Flanke,Flanken = cross ~ Ball sent from the wing | Eine präzise *Flanke* landet direkt im Strafraum. | A precise cross lands straight in the box.
s Abseits,- = offside | Das Tor zählt wegen *Abseits* leider nicht. | Unfortunately the goal does not count for offside.
s Eigentor,Eigentore = own goal | Durch ein unglückliches *Eigentor* liegen sie zurück. | Through an unlucky own goal they fall behind.
e Glanzparade,Glanzparaden = brilliant save | Der Torwart hält mit einer *Glanzparade*. | The goalkeeper stops it with a brilliant save. | Glanz·parade=shine·parade
e Nachspielzeit,- = stoppage time | In der *Nachspielzeit* fällt der Ausgleich. | In stoppage time the equaliser comes. | Nach·spielzeit=after·playtime
r Videobeweis,Videobeweise = VAR review | Erst der *Videobeweis* klärt das Handspiel. | Only the VAR review clarifies the handball. | Video·beweis=video·proof
die Gelbe Karte = yellow card ~ Warning issued by the referee | Für das Foul sieht er *die Gelbe Karte*. | For the foul he gets the yellow card. | @the yellow card~Referee caution before a sending-off.
abpfeifen = to blow the whistle ~ End a match or stop play | Der Schiedsrichter will pünktlich *abpfeifen*. | The referee wants to blow the final whistle on time. | ab·pfeifen=off·whistle
patzen = to blunder ~ Make a costly mistake | Ausgerechnet im Finale darf niemand *patzen*. | Nobody can afford to blunder especially in the final.
e Ablösesumme,Ablösesummen = transfer fee | Die *Ablösesumme* sorgt für heftige Debatten. | The transfer fee sparks fierce debates. | Ablöse·summe=release·sum
r Sponsorenvertrag,Sponsorenverträge = sponsorship deal | Der neue *Sponsorenvertrag* rettet die Vereinskasse. | The new sponsorship deal saves the club finances. | Sponsoren·vertrag=sponsors·contract
e Trikotwerbung,- = shirt sponsorship | Ohne *Trikotwerbung* überlebt kaum ein Profiklub. | Without shirt sponsorship hardly any pro club survives. | Trikot·werbung=jersey·advertising
p Übertragungsrechte,- = broadcasting rights | Die *Übertragungsrechte* werden immer teurer. | The broadcasting rights keep getting more expensive. | Übertragungs·rechte=broadcast·rights
e Gehaltsobergrenze,Gehaltsobergrenzen = salary cap | Viele fordern eine europäische *Gehaltsobergrenze*. | Many call for a European salary cap. | Gehalts·obergrenze=salary·upper-limit
s Fairplay,- = fair play | Im Amateursport zählt *Fairplay* besonders. | In amateur sport fair play matters especially.
r Dopingtest,Dopingtests = doping test | Nach dem Rennen folgt ein *Dopingtest*. | After the race comes a doping test. | Doping·test=doping·test
e Sperre,Sperren = suspension ~ Ban from matches after foul or doping | Die *Sperre* gilt für vier Spiele. | The suspension applies for four matches.
e Disqualifikation,Disqualifikationen = disqualification | Der Fehlstart führte zur sofortigen *Disqualifikation*. | The false start led to immediate disqualification.
e Wettbewerbsverzerrung,Wettbewerbsverzerrungen = distortion of competition | Manipulierte Spiele sind klare *Wettbewerbsverzerrung*. | Fixed matches are a clear distortion of competition. | Wettbewerbs·verzerrung=competition·distortion
e Schwalbe,Schwalben = dive ~ Faking a foul in football | Der Schiedsrichter wertet den Sturz als *Schwalbe*. | The referee judges the fall as a dive. | Schwalbe=swallow~Player leaps dramatically like a bird.
überführen = to catch out ~ Prove guilt, e.g. in doping | Neue Tests können Betrüger spät *überführen*. | New tests can catch cheats out years later.
am Ball bleiben = to keep at it ~ Sports idiom | Bei der Sprache musst du *am Ball bleiben*. | With the language you have to keep at it. | @on-the ball stay~Literally stay on the ball, keep pushing persistently.
den Ball flach halten = to keep things low-key ~ Stay modest or calm | Nach dem Sieg sollten wir *den Ball flach halten*. | After the win we should keep things low-key. | @the ball flat hold~A low pass stays controllable, so do not get cocky.
das Handtuch werfen = to throw in the towel ~ Give up | Nach zwei Niederlagen wollte er *das Handtuch werfen*. | After two losses he wanted to throw in the towel. | @the towel throw~From boxing, where the coach throws it to stop the fight.
den Kürzeren ziehen = to come off worse ~ Lose out | Im direkten Vergleich müssen wir *den Kürzeren ziehen*. | In the direct comparison we have to come off worse. | @the shorter-one pull~Drawing the shorter straw means losing.
// PLACE: hobby
# Simple hobbies and how often | A1
s Foto,Fotos = photo | Machst du ein *Foto* von uns? | Will you take a photo of us?
s Musizieren,- = making music | Zusammen *Musizieren* macht mir viel Spaß. | Making music together is great fun for me.
s Gärtnern,- = gardening | *Gärtnern* auf dem Balkon entspannt mich. | Gardening on the balcony relaxes me.
s Camping,- = camping | Im Sommer mögen wir *Camping* am See. | In summer we like camping by the lake.
s Stricken,- = knitting | Meine Oma liebt *Stricken* im Winter. | My grandma loves knitting in winter.
s Häkeln,- = crocheting | Sie lernt gerade *Häkeln* mit einem Video. | She is learning crocheting with a video right now.
s Puzzeln,- = doing jigsaws | An Regentagen hilft mir *Puzzeln* sehr. | On rainy days doing jigsaws helps me a lot.
s Spazierengehen,- = going for a walk | Nach dem Essen tut *Spazierengehen* gut. | After eating going for a walk feels good. | Spazieren·gehen=stroll·going
r Spieleabend,Spieleabende = games night | Am Freitag ist bei uns *Spieleabend*. | On Friday it is games night at our place. | Spiele·abend=games·evening
r Tanzkurs,Tanzkurse = dance class | Wir besuchen zusammen einen *Tanzkurs*. | We attend a dance class together. | Tanz·kurs=dance·course
r Kochkurs,Kochkurse = cooking class | Im *Kochkurs* lernen wir neue Rezepte. | In the cooking class we learn new recipes. | Koch·kurs=cook·course
s Tagebuch,Tagebücher = diary | Vor dem Schlafen schreibe ich *Tagebuch*. | Before sleeping I write in my diary. | Tage·buch=day·book
s Kreuzworträtsel,Kreuzworträtsel = crossword | Mein Opa löst jeden Tag ein *Kreuzworträtsel*. | My grandad solves a crossword every day. | Kreuz·wort·rätsel=cross·word·puzzle
s Hörbuch,Hörbücher = audiobook | Beim Joggen höre ich ein *Hörbuch*. | When jogging I listen to an audiobook. | Hör·buch=listen·book
r Podcast,Podcasts = podcast | Auf dem Weg höre ich einen *Podcast*. | On the way I listen to a podcast.
campen = to camp | Im Urlaub wollen wir am Meer *campen*. | On holiday we want to camp by the sea.
knipsen = to snap photos ~ Casual everyday verb | Sie will auf der Reise Bilder *knipsen*. | She wants to snap pictures on the trip.
jeden Monat = every month | Wir gehen *jeden Monat* ins Theater. | We go to the theatre every month. | @every month~Accusative time phrase without a preposition (masculine Monat → jeden).
töpfern = to do pottery | Im Kurs wollen wir heute Tassen *töpfern*. | In the class we want to make cups today.
unter der Woche = during the week | *Unter der Woche* habe ich wenig Zeit. | During the week I have little time. | @under the week~Standard idiom for weekdays.
zusehen = to watch ~ Observe someone doing something | Ich möchte dir beim Malen einfach *zusehen*. | I just want to watch you painting. | zu·sehen=at·look
jeden Tag = every day | Ich lese *jeden Tag* zehn Seiten. | I read ten pages every day. | @every day~Accusative time phrase without a preposition for repeating days.
jede Woche = every week | Wir treffen uns *jede Woche* im Park. | We meet every week in the park. | @every week~Feminine Woche takes accusative jede with no preposition.
alle zwei Wochen = every two weeks | Der Buchclub läuft *alle zwei Wochen*. | The book club runs every two weeks. | @every two weeks~Plural alle + number + noun expresses regular intervals.
einmal die Woche = once a week | Ich gehe *einmal die Woche* schwimmen. | I go swimming once a week. | @once the week~Common spoken way to say once per week.
fast nie = almost never | Ich schaue *fast nie* fern. | I almost never watch TV. | @almost never~Adverb fast (almost) sits directly before nie to soften it.
fast immer = almost always | Am Sonntag bin ich *fast immer* draußen. | On Sunday I am almost always outside. | @almost always~Adverb fast (almost) sits directly before immer.
eher selten = rather rarely | Wir gehen *eher selten* ins Kino. | We go to the cinema rather rarely. | @rather rarely~Eher softens selten from "rarely" to "rather rarely / not very often".
hin und wieder = now and then | *Hin und wieder* male ich Aquarell. | Now and then I paint watercolours. | @there and again~Casual everyday synonym for manchmal.
wochenends = at weekends | *Wochenends* schlafe ich gern etwas länger. | At weekends I like sleeping a bit longer.
aus Spaß = for fun | Wir spielen nur *aus Spaß* Schach. | We only play chess for fun. | @out-of fun~Aus + dative names a motive or feeling behind an action.
# Crafts, games, collecting and music | A2
e Stricknadel,Stricknadeln = knitting needle | Mir fehlt noch eine dünne *Stricknadel*. | I am still missing a thin knitting needle. | Strick·nadel=knit·needle
e Nähmaschine,Nähmaschinen = sewing machine | Mit der *Nähmaschine* geht das schneller. | It goes faster with the sewing machine. | Näh·maschine=sew·machine
e Wasserfarbe,Wasserfarben = watercolour paint | Die Kinder malen gern mit *Wasserfarbe*. | The children like painting with watercolour paint. | Wasser·farbe=water·paint
r Modellbau,- = model making | Für *Modellbau* braucht man ruhige Hände. | For model making you need steady hands. | Modell·bau=model·building
schnitzen = to carve ~ Wood or pumpkins | Mein Opa konnte kleine Tiere *schnitzen*. | My grandad could carve little animals.
r Spielstein,Spielsteine = game piece | Dein roter *Spielstein* steht noch am Start. | Your red game piece is still at the start. | Spiel·stein=game·stone
e Spielkarte,Spielkarten = playing card | Hier liegt noch eine *Spielkarte* unterm Tisch. | There is still a playing card under the table. | Spiel·karte=game·card
e Spielanleitung,Spielanleitungen = game instructions | Lies bitte kurz die *Spielanleitung* vor. | Please read the game instructions aloud briefly. | Spiel·anleitung=game·guide
austeilen = to deal ~ Cards | Wer möchte die Karten jetzt *austeilen*? | Who would like to deal the cards now? | aus·teilen=out·share
e Sammelkarte,Sammelkarten = trading card | Er tauscht eine seltene *Sammelkarte* auf dem Schulhof. | He swaps a rare trading card in the schoolyard. | Sammel·karte=collect·card
s Sammelalbum,Sammelalben = collection album | Mein *Sammelalbum* ist fast komplett voll. | My collection album is almost completely full. | Sammel·album=collect·album
e Schallplatte,Schallplatten = vinyl record | Am Flohmarkt suche ich alte *Schallplatten*. | At the flea market I look for old vinyl records. | Schall·platte=sound·disc
r Comic,Comics = comic book | Auf dem Sofa lese ich einen *Comic*. | On the sofa I read a comic book.
r Sammler,Sammler = collector | Jeder echte *Sammler* kennt den Wert. | Every real collector knows the value.
r Bass,Bässe = bass | In der Schulband spiele ich *Bass*. | In the school band I play bass.
e Bandprobe,Bandproben = band rehearsal | Donnerstags haben wir abends *Bandprobe*. | On Thursdays we have band rehearsal in the evening. | Band·probe=band·rehearsal
e Radtour,Radtouren = bike tour | Am Sonntag machen wir eine lange *Radtour*. | On Sunday we go on a long bike tour. | Rad·tour=bike·tour
# Joining clubs, rules and gaming | B1
s Mitglied,Mitglieder = member | Bist du *Mitglied* in einem Verein? | Are you a member of a club? | Mit·glied=with·limb~A Glied is a limb: you are one limb of the whole body.
r Mitgliedsbeitrag,Mitgliedsbeiträge = membership fee | Der *Mitgliedsbeitrag* wird jährlich abgebucht. | The membership fee is debited annually. | Mitglieds·beitrag=member·fee
e Schnupperstunde,Schnupperstunden = trial session | Die erste *Schnupperstunde* ist bei uns kostenlos. | The first trial session is free with us. | Schnupper·stunde=taster·hour
r Kassenwart,Kassenwarte = club treasurer | Unser *Kassenwart* prüft alle Rechnungen. | Our club treasurer checks all the invoices. | Kassen·wart=cash·keeper
beitreten = to join ~ A club or association | Ich möchte dem Sportverein bald *beitreten*. | I would like to join the sports club soon. | bei·treten=by·step
r Regelverstoß,Regelverstöße = rule violation | Jeder *Regelverstoß* führt zu einem Punktabzug. | Every rule violation leads to a point deduction. | Regel·verstoß=rule·offence
r Speicherstand,Speicherstände = save file | Mein alter *Speicherstand* ist leider weg. | Unfortunately my old save file is gone. | Speicher·stand=save·state
freischalten = to unlock ~ Features, levels, achievements | Nach zehn Siegen kannst du neue Level *freischalten*. | After ten wins you can unlock new levels. | frei·schalten=free·switch
r Arbeitsdienst,Arbeitsdienste = volunteer work shift ~ Expected hours in German clubs | Im Frühjahr ist wieder *Arbeitsdienst* im Verein. | In spring there is a club work shift again. | Arbeits·dienst=work·duty
anpacken = to pitch in ~ Help out hands-on | Beim Vereinsfest müssen alle kurz *anpacken*. | At the club festival everyone has to pitch in briefly. | an·packen=at·grab
# Community work, craft and passion | B2
s Vereinsleben,- = club life | Das *Vereinsleben* prägt viele deutsche Dörfer. | Club life shapes many German villages. | Vereins·leben=club·life
e Vereinsmeierei,- = petty club bureaucracy ~ Mildly mocking word for over-formal clubs | Mich stört manchmal diese typische *Vereinsmeierei*. | Sometimes this typical petty club bureaucracy bothers me. | Vereins·meierei=club·fuss
e Gemeinnützigkeit,- = non-profit status ~ Tax-privileged status for German clubs | Das Finanzamt prüft regelmäßig unsere *Gemeinnützigkeit*. | The tax office regularly checks our non-profit status.
e Nachwuchsarbeit,- = youth development ~ Recruiting and training younger members | Ohne gute *Nachwuchsarbeit* stirbt der Verein aus. | Without good youth development the club dies out. | Nachwuchs·arbeit=young-talent·work
r Zusammenhalt,- = cohesion ~ Feeling of sticking together | Im Dorf zählt der *Zusammenhalt* besonders. | In the village sticking together counts especially. | Zusammen·halt=together·hold
s Mitspracherecht,Mitspracherechte = right to have a say | Jedes Mitglied hat hier echtes *Mitspracherecht*. | Every member has a real say here. | Mitsprache·recht=co-say·right
e Jahreshauptversammlung,Jahreshauptversammlungen = annual general meeting | Zur *Jahreshauptversammlung* wählen wir den Vorstand neu. | At the annual general meeting we elect a new board. | Jahres·hauptversammlung=year·main-assembly
e Kassenprüfung,Kassenprüfungen = club audit | Die *Kassenprüfung* lief dieses Jahr völlig glatt. | The club audit went completely smoothly this year. | Kassen·prüfung=treasury·check
r Kleingartenverein,Kleingartenvereine = allotment association ~ Classic German Schrebergarten club | Sie warten auf einen Platz im *Kleingartenverein*. | They are waiting for a spot in the allotment association. | Kleingarten·verein=small-garden·club
die Freiwillige Feuerwehr = volunteer fire brigade ~ Pillar of German rural towns | Viele engagieren sich bei *der Freiwilligen Feuerwehr*. | Many volunteer with the volunteer fire brigade. | @the volunteer fire-brigade~Backbone of firefighting outside big cities in Germany.
e Aufwandsentschädigung,Aufwandsentschädigungen = expense allowance ~ Small stipend for volunteers | Als Jugendtrainer bekommt sie eine kleine *Aufwandsentschädigung*. | As a youth coach she gets a small expense allowance. | Aufwands·entschädigung=effort·compensation
e Fingerfertigkeit,- = dexterity | Uhrenbau verlangt erstaunlich viel *Fingerfertigkeit*. | Watchmaking requires astonishing dexterity. | Finger·fertigkeit=finger·skill
s Augenmaß,- = good judgement ~ Literally eye measurement | Beim Sägen brauchst du einfach *Augenmaß*. | When sawing you simply need a good eye. | Augen·maß=eye·measure
e Geduldsprobe,Geduldsproben = test of patience | So ein Modellschiff ist eine echte *Geduldsprobe*. | A model ship like that is a real test of patience. | Gedulds·probe=patience·test
r Ausgleich,- = counterbalance ~ Hobby balancing a stressful job | Holzarbeit ist mein perfekter *Ausgleich* zum Büro. | Woodwork is my perfect counterbalance to the office. | Aus·gleich=out·balance
r Tüftler,Tüftler = tinkerer ~ Loves solving fiddly technical problems | Mein Nachbar ist ein begeisterter *Tüftler*. | My neighbour is an enthusiastic tinkerer.
r Laie,Laien = layperson ~ Weak noun declined as Laien | Für einen *Laien* klingt das erst mal kompliziert. | To a layperson that sounds complicated at first.
r Quereinsteiger,Quereinsteiger = latecomer from outside ~ Joining without prior background | Auch als *Quereinsteiger* bist du im Chor willkommen. | Even as a newcomer from outside you are welcome in the choir. | Quer·einsteiger=sideways·boarder
s Naturtalent,Naturtalente = natural talent | Unsere neue Schlagzeugerin ist ein echtes *Naturtalent*. | Our new drummer is a real natural talent. | Natur·talent=nature·talent
r Erfahrungsschatz,Erfahrungsschätze = wealth of experience | Ältere Mitglieder teilen ihren *Erfahrungsschatz* gern. | Older members gladly share their wealth of experience. | Erfahrungs·schatz=experience·treasure
tüfteln = to tinker | Stundenlang kann ich an einer Schaltung *tüfteln*. | I can tinker with a circuit for hours.
fachsimpeln = to talk shop ~ Discuss specialist details enthusiastically | Nach der Probe *fachsimpeln* sie über Saiten. | After rehearsal they talk shop about strings. | fach·simpeln=subject·chat
eintauchen = to immerse oneself | Beim Lesen kann ich völlig *eintauchen*. | When reading I can immerse myself completely. | ein·tauchen=in·dive
r Einstieg,Einstiege = getting started ~ Entry point into a hobby | Der *Einstieg* ins Imkern ist nicht schwer. | Getting started with beekeeping is not hard. | Ein·stieg=in·climb
e Einstiegshürde,Einstiegshürden = barrier to entry | Gute Leihausrüstung senkt die *Einstiegshürde*. | Good rental gear lowers the barrier to entry. | Einstiegs·hürde=entry·hurdle
e Lernkurve,Lernkurven = learning curve | Am Anfang ist die *Lernkurve* ziemlich steil. | At the start the learning curve is quite steep. | Lern·kurve=learn·curve
das reizt mich daran = that appeals to me ~ How to explain a hobby's pull | Es bleibt knifflig, *das reizt mich daran*. | It stays tricky, that is what appeals to me about it. | @that appeals-to me about-it~Natural way to explain a hobby's pull.
`);

addWordPack(`
// === Batch B09 ===
// PLACE: film
# Film genres and cinema visits | A2
s Programm,Programme = programme | Was steht heute auf dem *Programm*? | What's on the programme today?
r Actionfilm,Actionfilme = action film | Am Freitag sehen wir einen neuen *Actionfilm*. | On Friday we are watching a new action film. | Action·film=action·film
e Komödie,Komödien = comedy | Diese *Komödie* ist wirklich sehr lustig. | This comedy is really very funny.
r Liebesfilm,Liebesfilme = romance film | Meine Schwester schaut gern einen *Liebesfilm*. | My sister likes watching a romance film. | Liebes·film=love·film
r Horrorfilm,Horrorfilme = horror film | Allein schaue ich keinen *Horrorfilm* an. | I do not watch a horror film alone. | Horror·film=horror·film
r Dokumentarfilm,Dokumentarfilme = documentary | Wir sehen im Unterricht einen *Dokumentarfilm*. | We are watching a documentary in class. | Dokumentar·film=documentary·film
r Trickfilm,Trickfilme = animated film | Die Kinder lachen über den *Trickfilm*. | The children laugh at the animated film. | Trick·film=trick·film
r Kinderfilm,Kinderfilme = children's film | Am Sonntag läuft ein schöner *Kinderfilm*. | A nice children's film is showing on Sunday. | Kinder·film=children·film
r Science-Fiction-Film,Science-Fiction-Filme = science fiction film | Magst du diesen alten *Science-Fiction-Film* auch? | Do you like this old science fiction film too?
r Kurzfilm,Kurzfilme = short film | Der *Kurzfilm* dauert nur zwölf Minuten. | The short film lasts only twelve minutes. | Kurz·film=short·film
r Thriller,Thriller = thriller | Gestern Abend lief ein guter *Thriller*. | A good thriller was on last night.
e Kinokarte,Kinokarten = cinema ticket | Ich kaufe heute zwei *Kinokarten* online. | I am buying two cinema tickets online today. | Kino·karte=cinema·ticket
e Kinokasse,Kinokassen = box office | Wir treffen uns an der *Kinokasse*. | We will meet at the box office. | Kino·kasse=cinema·till
r Kinosaal,Kinosäle = cinema hall | Der große *Kinosaal* ist fast voll. | The big cinema hall is almost full. | Kino·saal=cinema·hall
r Kinobesuch,Kinobesuche = cinema visit | Nach der Prüfung planen wir einen *Kinobesuch*. | After the exam we plan a cinema visit. | Kino·besuch=cinema·visit
e Sitzreihe,Sitzreihen = row of seats | Unsere Plätze sind in *Sitzreihe* sieben. | Our seats are in row seven. | Sitz·reihe=seat·row
e Spätvorstellung,Spätvorstellungen = late-night screening | Für die *Spätvorstellung* habe ich keine Energie. | I have no energy for the late-night screening. | Spät·vorstellung=late·showing
r Trailer,Trailer = trailer | Der *Trailer* zeigt schon zu viel. | The trailer already shows too much.
r Einlass,- = admission ~ When doors open before a screening | Der *Einlass* beginnt zwanzig Minuten früher. | Admission begins twenty minutes earlier. | Ein·lass=in·let
e Ermäßigung,Ermäßigungen = discount ~ For students, pupils, or seniors | Gibt es mit Ausweis eine *Ermäßigung*? | Is there a discount with an ID?
s Popcorn,- = popcorn | Möchtest du salziges oder süßes *Popcorn*? | Would you like salty or sweet popcorn?
p Nachos,- = nachos | Wir teilen uns eine Portion *Nachos*. | We are sharing a portion of nachos.
e Jugendfreigabe,Jugendfreigaben = age rating ~ Such as FSK 12 or FSK 16 in Germany | Dieser Film hat eine *Jugendfreigabe* ab zwölf. | This film has an age rating from twelve. | Jugend·freigabe=youth·release
vorbestellen = to book in advance | Am Wochenende sollte man Karten *vorbestellen*. | On the weekend you should book tickets in advance. | vor·bestellen=before·order
sich anschauen = to watch ~ Casual alternative to ansehen | Wollen wir den Film zusammen *anschauen*? | Shall we watch the film together? | an·schauen=at·look
ermäßigt = reduced ~ Used for discounted tickets | Einmal *ermäßigt* für die zweite Reihe, bitte. | One reduced ticket for the second row, please.
enttäuschend = disappointing | Das Ende war leider ziemlich *enttäuschend*. | The ending was unfortunately quite disappointing.
rührend = touching | Die letzte Szene ist wirklich *rührend*. | The last scene is really touching.
worum geht es? = what is it about? | Sag mal, *worum geht es*? | Tell me, what is it about? | @about-what goes it?~Common question about a film or story.
welcher Film läuft? = which film is on? | Weißt du, *welcher Film läuft*? | Do you know which film is on? | @which film runs?~In German a cinema film runs rather than plays.
mir hat er gefallen = I liked it ~ For a masculine noun like der Film | Ehrlich gesagt, *mir hat er gefallen*. | Honestly, I liked it. | @to-me has he pleased~Dative mir carries the experiencer.
gar nicht mein Fall = not my thing at all | Gruselfilme sind *gar nicht mein Fall*. | Scary films are not my thing at all. | @at-all not my case~Polite way to express dislike.
# Plots, series and dubbing | B1
e Wendung,Wendungen = plot twist | Die überraschende *Wendung* hat mich geschockt. | The surprising plot twist shocked me.
r Höhepunkt,Höhepunkte = climax | Der Kampf bildet den *Höhepunkt* des Films. | The fight forms the climax of the film. | Höhe·punkt=height·point
r Spoiler,Spoiler = spoiler | Bitte erzähl mir bloß keinen *Spoiler*! | Please do not tell me any spoiler!
spoilern = to spoil ~ To give away a plot twist | Du darfst die neue Folge nicht *spoilern*. | You must not spoil the new episode.
spielen in = to be set in | Die Geschichte *spielt in* einem Dorf. | The story is set in a village. | @play in~Also means to act in a film.
e Hauptrolle,Hauptrollen = leading role | Sie übernimmt die *Hauptrolle* im neuen Drama. | She takes the leading role in the new drama. | Haupt·rolle=main·role
e Nebenrolle,Nebenrollen = supporting role | Er glänzt in einer kleinen *Nebenrolle*. | He shines in a small supporting role. | Neben·rolle=side·role
e Schauspielerin,Schauspielerinnen = actress | Die *Schauspielerin* spielt ihre Rolle sehr natürlich. | The actress plays her role very naturally. | Schau·spielerin=show·player
e Miniserie,Miniserien = miniseries | Am Wochenende schaue ich eine kurze *Miniserie*. | At the weekend I watch a short miniseries. | Mini·serie=mini·series
r Vorspann,Vorspanne = opening credits | Während des *Vorspanns* läuft ruhige Musik. | Calm music plays during the opening credits. | Vor·spann=pre·span
r Abspann,Abspanne = end credits | Wir bleiben bis zum Ende des *Abspanns*. | We stay until the end of the end credits. | Ab·spann=off·span
e Synchronfassung,Synchronfassungen = dubbed version | In Deutschland läuft oft die *Synchronfassung*. | In Germany the dubbed version is often shown. | Synchron·fassung=sync·version
r Synchronsprecher,Synchronsprecher = voice actor ~ For dubbing films | Dieser *Synchronsprecher* leiht vielen Helden seine Stimme. | This voice actor lends his voice to many heroes. | Synchron·sprecher=sync·speaker
synchronisieren = to dub | Fast alle Blockbuster werden auf Deutsch *synchronisiert*. | Almost all blockbusters are dubbed into German.
e Originalfassung,Originalfassungen = original version ~ Often marked OV in cinema listings | Ich schaue Filme lieber in der *Originalfassung*. | I prefer watching films in the original version. | Original·fassung=original·version
untertiteln = to subtitle | Der Sender lässt die Serie komplett *untertiteln*. | The broadcaster has the whole series subtitled. | unter·titeln=under·title
# Film criticism, suspense and directing | B2
e Fortsetzung,Fortsetzungen = continuation, sequel | Die *Fortsetzung* kommt im Herbst ins Kino. | The sequel is coming to the cinema in autumn. | Fort·setz·ung=forth·set·-ing
e Filmkritik,Filmkritiken = film review | Die *Filmkritik* lobt besonders die Kameraarbeit. | The film review praises the camerawork in particular. | Film·kritik=film·criticism
r Kassenschlager,Kassenschlager = box-office hit | Die Komödie wurde überraschend zum *Kassenschlager*. | The comedy surprisingly became a box-office hit. | Kassen·schlager=till·hit
r Flop,Flops = flop | Trotz teurer Werbung war der Film ein *Flop*. | Despite expensive advertising the film was a flop.
r Klassiker,Klassiker = classic | Dieser alte Krimi ist ein echter *Klassiker*. | This old crime film is a real classic.
r Kultfilm,Kultfilme = cult film | In kleinen Kinos läuft der *Kultfilm* noch. | The cult film still runs in small cinemas. | Kult·film=cult·film
s Meisterwerk,Meisterwerke = masterpiece | Viele halten dieses Drama für ein *Meisterwerk*. | Many consider this drama a masterpiece. | Meister·werk=master·work
s Einspielergebnis,Einspielergebnisse = box-office gross | Das *Einspielergebnis* übertraf alle Erwartungen des Studios. | The box-office gross exceeded all studio expectations. | Einspiel·ergebnis=taking-in·result
vorhersehbar = predictable | Leider wirkt die Handlung manchmal etwas *vorhersehbar*. | Unfortunately the plot sometimes feels a bit predictable. | vorher·sehbar=before·seeable
tiefgründig = profound | Der Film stellt überraschend *tiefgründig* große Fragen. | The film asks big questions surprisingly profoundly. | tief·gründig=deep·grounded
überzeichnet = overdrawn ~ Exaggerated characters or acting | Der Bösewicht wirkt in dieser Szene *überzeichnet*. | The villain seems overdrawn in this scene. | über·zeichnet=over·drawn
e Schauspielkunst,- = art of acting | Das Drama lebt von großer *Schauspielkunst*. | The drama lives from great acting. | Schauspiel·kunst=acting·art
e Darbietung,Darbietungen = performance | Die Kritik feiert seine ruhige *Darbietung*. | Critics celebrate his quiet performance.
e Besetzung,Besetzungen = cast | Die *Besetzung* harmoniert in jeder einzelnen Szene. | The cast works well together in every single scene.
r Darsteller,Darsteller = actor ~ Formal or neutral review term for performer | Der junge *Darsteller* überzeugt ohne große Worte. | The young actor convinces without big words.
e Regie,- = direction ~ The directing of a film | Die *Regie* setzt auf lange, ruhige Bilder. | The direction relies on long, quiet shots.
Regie führen = to direct ~ Fixed phrase for a film director | Wer wird bei dem neuen Projekt *Regie führen*? | Who will direct the new project? | @direction lead~Standard verb phrase for directing.
e Kameraführung,- = camerawork | Die ruhige *Kameraführung* verstärkt die Einsamkeit. | The calm camerawork reinforces the loneliness. | Kamera·führung=camera·leading
r Kameramann,Kameraleute = cinematographer ~ Or camera operator | Der *Kameramann* arbeitet gern mit natürlichem Licht. | The cinematographer likes working with natural light. | Kamera·mann=camera·man
r Schnitt,Schnitte = editing | Der schnelle *Schnitt* macht die Verfolgung hektisch. | The fast editing makes the chase hectic.
e Filmmusik,- = film score | Die zurückhaltende *Filmmusik* trägt die ganze Stimmung. | The restrained film score carries the whole mood. | Film·musik=film·music
e Kulisse,Kulissen = film set ~ Scenery or backdrop | Die historische *Kulisse* sieht täuschend echt aus. | The historical set looks deceptively real.
e Requisite,Requisiten = prop | Jede kleine *Requisite* auf dem Tisch stimmt. | Every small prop on the table fits.
p Dreharbeiten,- = filming ~ The shooting of a film | Die *Dreharbeiten* dauerten fast ein halbes Jahr. | Filming lasted almost half a year. | Dreh·arbeiten=shooting·works
r Drehort,Drehorte = filming location | Ein altes Schloss diente als *Drehort*. | An old castle served as the filming location. | Dreh·ort=shooting·place
r Spannungsbogen,Spannungsbögen = suspense arc | Der *Spannungsbogen* bleibt bis zum Schluss straff. | The suspense arc stays tight until the end. | Spannungs·bogen=tension·bow
e Rückblende,Rückblenden = flashback | Eine kurze *Rückblende* erklärt endlich sein Schweigen. | A brief flashback finally explains his silence. | Rück·blende=back·fade
r Cliffhanger,Cliffhanger = cliffhanger | Die Staffel endet mit einem fiesen *Cliffhanger*. | The season ends with a nasty cliffhanger.
fesselnd = gripping | Dieser Thriller ist vom ersten Bild *fesselnd*. | This thriller is gripping from the first frame.
beklemmend = oppressive ~ Tense and claustrophobic mood | Die stille, *beklemmend* inszenierte Szene wirkt nach. | The quiet, oppressively staged scene lingers.
e Dokumentation,Dokumentationen = documentary ~ Formal full word | Die *Dokumentation* zeigt den Alltag in Berlin. | The documentary shows everyday life in Berlin.
r Zeitzeuge,Zeitzeugen = contemporary witness ~ Common in historical documentaries | Ein *Zeitzeuge* berichtet ruhig aus seiner Jugend. | A contemporary witness speaks calmly about his youth. | Zeit·zeuge=time·witness
# Film language and German cinema | C1
e Montage,Montagen = montage | Eine rhythmische *Montage* verdichtet mehrere Jahre. | A rhythmic montage condenses several years.
e Plansequenz,Plansequenzen = long take ~ Continuous shot without cuts | Die fünfminütige *Plansequenz* verlangt perfekte Vorbereitung. | The five-minute long take requires perfect preparation. | Plan·sequenz=shot·sequence
e Totale,Totalen = wide shot ~ Establishes place and scale | Eine weite *Totale* öffnet die nächste Szene. | A wide shot opens the next scene.
e Nahaufnahme,Nahaufnahmen = close-up ~ Usually head and shoulders | Die *Nahaufnahme* enthüllt seine innere Unsicherheit. | The close-up reveals his inner uncertainty. | Nah·aufnahme=near·shot
e Großaufnahme,Großaufnahmen = extreme close-up ~ Tight frame on face or detail | In der *Großaufnahme* sieht man jede Träne. | In the extreme close-up you see every tear. | Groß·aufnahme=large·shot
r Kameraschwenk,Kameraschwenks = camera pan | Ein langsamer *Kameraschwenk* verbindet die beiden Figuren. | A slow camera pan connects the two characters. | Kamera·schwenk=camera·swing
e Kamerafahrt,Kamerafahrten = tracking shot | Die ruhige *Kamerafahrt* gleitet durch den Flur. | The smooth tracking shot glides through the corridor. | Kamera·fahrt=camera·ride
e Vogelperspektive,Vogelperspektiven = bird's-eye view | Aus der *Vogelperspektive* wirkt die Stadt winzig. | From a bird's-eye view the city looks tiny. | Vogel·perspektive=bird·perspective
e Froschperspektive,Froschperspektiven = low-angle shot | Die *Froschperspektive* lässt das Gebäude bedrohlich wirken. | The low-angle shot makes the building seem threatening. | Frosch·perspektive=frog·perspective
e Überblendung,Überblendungen = dissolve ~ Gradual transition between two shots | Eine sanfte *Überblendung* verbindet Sommer und Winter. | A gentle dissolve links summer and winter. | Über·blendung=over·fading
e Handkamera,Handkameras = handheld camera | Die unruhige *Handkamera* erzeugt unmittelbare Nähe. | The restless handheld camera creates immediate closeness. | Hand·kamera=hand·camera
e Tiefenschärfe,- = depth of field | Geringe *Tiefenschärfe* lenkt den Blick nach vorn. | Shallow depth of field draws the eye forward. | Tiefen·schärfe=depth·sharpness
s Gegenlicht,- = backlighting | Das starke *Gegenlicht* zeichnet nur dunkle Konturen. | The strong backlighting draws only dark outlines. | Gegen·licht=against·light
e Dramaturgie,Dramaturgien = dramaturgy | Die präzise *Dramaturgie* vermeidet jeden überflüssigen Dialog. | The precise dramaturgy avoids any unnecessary dialogue.
e Bildsprache,- = visual language | Seine kühle *Bildsprache* erinnert an späten Expressionismus. | His cool visual language recalls late Expressionism. | Bild·sprache=image·language
r Subtext,Subtexte = subtext | Der eigentliche Konflikt liegt tief im *Subtext*. | The real conflict lies deep in the subtext. | Sub·text=under·text
s Leitmotiv,Leitmotive = leitmotif | Eine kleine Melodie kehrt als *Leitmotiv* zurück. | A small melody returns as a leitmotif. | Leit·motiv=guiding·motif
e Schlüsselszene,Schlüsselszenen = key scene | In der *Schlüsselszene* kippt die gesamte Beziehung. | In the key scene the entire relationship shifts. | Schlüssel·szene=key·scene
r Stummfilm,Stummfilme = silent film | Der expressionistische *Stummfilm* prägte die Weimarer Ära. | Expressionist silent film shaped the Weimar era. | Stumm·film=silent·film
r Tonfilm,Tonfilme = sound film | Der frühe *Tonfilm* veränderte Schauspiel und Schnitt. | Early sound film changed acting and editing. | Ton·film=sound·film
r Autorenfilm,Autorenfilme = auteur film | Der europäische *Autorenfilm* feiert persönliche Handschrift. | European auteur cinema celebrates a personal signature. | Autoren·film=author·film
r Heimatfilm,Heimatfilme = homeland film ~ Idealised postwar German rural genre | Der klassische *Heimatfilm* bot nachkriegsmüden Zuschauern Trost. | The classic homeland film offered comfort to postwar viewers. | Heimat·film=home·film
r Trümmerfilm,Trümmerfilme = rubble film ~ Postwar films shot in destroyed German cities | Der frühe *Trümmerfilm* blickte nüchtern auf Zerstörung. | Early rubble film looked soberly at destruction. | Trümmer·film=rubble·film
der Neue Deutsche Film = New German Cinema ~ Influential wave from the 1960s to 1980s | *Der Neue Deutsche Film* prägte eine Generation. | New German Cinema shaped a generation. | @the New German Film~Movement including Fassbinder, Herzog, and Wenders.
das Oberhausener Manifest = Oberhausen Manifesto ~ 1962 call to renew German film | Mit *dem Oberhausener Manifest* begann der Aufbruch. | With the Oberhausen Manifesto the renewal began. | @the Oberhausen Manifesto~Signed by 26 young filmmakers in 1962.
e DEFA,- = DEFA ~ State film studio of East Germany | Im Archiv lagern viele Werke der *DEFA*. | Many works of the DEFA rest in the archive.
e Berlinale,- = Berlinale ~ Berlin International Film Festival | Auf der *Berlinale* feiern viele Arthouse-Filme Premiere. | Many arthouse films premiere at the Berlinale.
e Inszenierung,Inszenierungen = staging ~ Way a film or play is directed | Die karge *Inszenierung* lässt viel Raum offen. | The sparse staging leaves much space open.
lakonisch = laconic ~ Dry, brief, understated style | Sein *lakonisch* gespielter Held verzichtet auf Pathos. | His laconically played hero avoids pathos.
bildgewaltig = visually stunning | Das *bildgewaltig* erzählte Epos überwältigt im Kino. | The visually stunning epic overwhelms in the cinema. | bild·gewaltig=image·mighty
sperrig = unwieldy ~ Challenging, not easy to digest | Die Kritik lobt den bewusst *sperrig* gebauten Film. | Critics praise the deliberately challenging film.
e Verfremdung,Verfremdungen = alienation effect ~ Brechtian distancing technique | Durch *Verfremdung* bleibt das Publikum kritisch wach. | Through distancing the audience stays critically alert. | Ver·fremdung=making·strange
// PLACE: music
# Instruments, genres and concert trips | A2
r Ton,Töne = sound, tone | Mach mal den *Ton* leiser. | Turn the sound down.
s Cello,Celli = cello | Meine Freundin spielt seit Jahren sehr gut *Cello*. | My friend has played cello well for years.
s Saxofon,Saxofone = saxophone | Auf der Bühne klingt das *Saxofon* warm. | On stage the saxophone sounds warm.
e Klarinette,Klarinetten = clarinet | Die *Klarinette* spielt heute ein kurzes Solo. | The clarinet plays a short solo today.
r Kontrabass,Kontrabässe = double bass | Der *Kontrabass* steht hinten rechts im Orchester. | The double bass stands back right in the orchestra. | Kontra·bass=counter·bass
e Harfe,Harfen = harp | Die große *Harfe* glänzt im Bühnenlicht. | The big harp shines in the stage light.
e Klassik,- = classical music | Am Abend höre ich gern ruhige *Klassik*. | In the evening I like listening to calm classical music.
r Jazz,- = jazz | In diesem kleinen Keller spielen sie *Jazz*. | In this little basement they play jazz.
e Volksmusik,- = folk music | Auf dem Dorffest läuft traditionelle *Volksmusik*. | Traditional folk music plays at the village festival. | Volks·musik=folk·music
s Volkslied,Volkslieder = folk song | Wir singen zusammen ein altes *Volkslied*. | We sing an old folk song together. | Volks·lied=folk·song
r Rhythmus,Rhythmen = rhythm | Dieser schnelle *Rhythmus* macht sofort gute Laune. | This fast rhythm immediately puts you in a good mood.
r Gesang,- = singing | Ihr leiser *Gesang* füllt den ganzen Raum. | Her soft singing fills the whole room.
e Konzertkarte,Konzertkarten = concert ticket | Die *Konzertkarte* kostet heute dreißig Euro. | The concert ticket costs thirty euros today. | Konzert·karte=concert·ticket
ins Konzert gehen = to go to a concert | Wollen wir am Samstag *ins Konzert gehen*? | Shall we go to a concert on Saturday? | @into-the concert go~Movement into an event uses in das → ins with neuter Konzert.
# Bands, rehearsal and musical feeling | B1
s Studio,Studios = studio | Die Band ist gerade im *Studio*. | The band is in the studio right now.
r Gitarrist,Gitarristen = guitarist | Der *Gitarrist* spielt ein sehr langes Solo. | The guitarist plays a very long solo.
r Schlagzeuger,Schlagzeuger = drummer | Unser *Schlagzeuger* hält immer genau das Tempo. | Our drummer always keeps the exact tempo. | Schlagzeug·er=drum·player
r Pianist,Pianisten = pianist | Der junge *Pianist* übt fünf Stunden täglich. | The young pianist practises five hours daily.
r Dirigent,Dirigenten = conductor | Der *Dirigent* hebt ruhig beide Arme. | The conductor calmly raises both arms.
r Proberaum,Proberäume = rehearsal room | Unsere Band mietet einen kleinen *Proberaum*. | Our band rents a small rehearsal room. | Probe·raum=rehearsal·room
r Auftritt,Auftritte = gig ~ Also stage performance | Vor dem ersten *Auftritt* sind alle nervös. | Everyone is nervous before the first gig. | Auf·tritt=on·step
e Tournee,Tourneen = tour | Im Herbst geht die Band auf *Tournee*. | In autumn the band goes on tour.
r Verstärker,Verstärker = amplifier | Dreh den *Verstärker* bitte etwas leiser. | Please turn the amplifier down a bit.
s Mischpult,Mischpulte = mixing desk | Der Techniker sitzt konzentriert am *Mischpult*. | The technician sits focused at the mixing desk. | Misch·pult=mixing·desk
e Saite,Saiten = string ~ On an instrument like guitar or violin | Auf der Probe riss mir eine *Saite*. | During rehearsal one of my strings snapped.
e Probe,Proben = rehearsal | Die *Probe* beginnt pünktlich um sechs Uhr. | Rehearsal begins promptly at six o'clock.
e Generalprobe,Generalproben = dress rehearsal | Bei der *Generalprobe* klappt endlich jeder Übergang. | At the dress rehearsal every transition finally works. | General·probe=general·rehearsal
s Notenblatt,Notenblätter = sheet music | Das *Notenblatt* fiel einfach vom Ständer. | The sheet music simply fell off the stand. | Noten·blatt=note·sheet
s Lampenfieber,- = stage fright | Kurz vor Beginn habe ich starkes *Lampenfieber*. | Shortly before the start I have bad stage fright. | Lampen·fieber=lamp·fever~Lit. fever under the stage lights.
einüben = to practise thoroughly ~ To learn a piece by repetition | Wir müssen diese Stelle gemeinsam *einüben*. | We need to practise this passage together. | ein·üben=in·practise
im Takt bleiben = to keep time | Du musst beim Spielen *im Takt bleiben*. | You have to keep time while playing. | @in-the beat stay~Fixed musical phrase: in dem → im + Takt (beat/bar).
e Strophe,Strophen = verse | Das alte Volkslied hat vier kurze *Strophen*. | The old folk song has four short verses.
r Refrain,Refrains = chorus | Beim *Refrain* singt der ganze Saal mit. | During the chorus the whole hall sings along.
r Liedtext,Liedtexte = song lyrics | Der schlichte *Liedtext* erzählt von Heimweh. | The simple song lyrics tell of homesickness. | Lied·text=song·text
berühren = to move emotionally | Diese leise Geige kann mich tief *berühren*. | This soft violin can move me deeply.
# Opera, concert stage and music industry | B2
r Saal,Säle = hall | Der *Saal* war bis auf den letzten Platz voll. | The hall was full down to the last seat.
e Sinfonie,Sinfonien = symphony | Das Orchester spielt eine späte *Sinfonie*. | The orchestra plays a late symphony.
s Solokonzert,Solokonzerte = concerto | Dieses *Solokonzert* fordert die Geigerin sehr. | This concerto demands a lot from the violinist. | Solo·konzert=solo·concert
e Kammermusik,- = chamber music | Im kleinen Saal erklingt intime *Kammermusik*. | Intimate chamber music sounds in the small hall. | Kammer·musik=chamber·music
e Sonate,Sonaten = sonata | Er spielt eine ruhige *Sonate* für Cello. | He plays a calm sonata for cello.
s Streichquartett,Streichquartette = string quartet | Das *Streichquartett* probt konzentriert ohne Dirigenten. | The string quartet rehearses focused without a conductor. | Streich·quartett=string·quartet
e Ouvertüre,Ouvertüren = overture | Die *Ouvertüre* eröffnet den langen Opernabend. | The overture opens the long evening at the opera.
r Taktstock,Taktstöcke = baton | Mit dem *Taktstock* gibt sie den Einsatz. | With the baton she gives the cue. | Takt·stock=beat·stick
e Philharmonie,Philharmonien = philharmonic hall ~ Or orchestra | Wir haben Karten für die *Philharmonie*. | We have tickets for the philharmonic hall.
r Solist,Solisten = soloist | Der *Solist* erhält am Ende stürmischen Beifall. | The soloist receives stormy applause at the end.
s Ensemble,Ensembles = ensemble | Das junge *Ensemble* spielt mit viel Spielfreude. | The young ensemble plays with great joy.
improvisieren = to improvise | Gute Jazzmusiker können völlig frei *improvisieren*. | Good jazz musicians can improvise completely freely.
e Arie,Arien = aria | Die traurige *Arie* berührt das ganze Publikum. | The sad aria moves the entire audience.
s Duett,Duette = duet | Im zweiten Akt singen beide ein *Duett*. | In the second act both sing a duet.
s Libretto,Libretti = libretto | Das *Libretto* stammt von einem bekannten Dichter. | The libretto comes from a well-known poet.
e Partitur,Partituren = musical score | Der Dirigent folgt jeder Zeile der *Partitur*. | The conductor follows every line of the score.
r Orchestergraben,Orchestergräben = orchestra pit | Die Musiker sitzen tief im *Orchestergraben*. | The musicians sit deep in the orchestra pit. | Orchester·graben=orchestra·trench
e Souffleuse,Souffleusen = prompter | Die *Souffleuse* flüstert leise das nächste Wort. | The prompter softly whispers the next word.
r Tenor,Tenöre = tenor | Der *Tenor* erreicht den hohen Ton mühelos. | The tenor reaches the high note effortlessly.
r Sopran,Soprane = soprano | Ihr klarer *Sopran* schwebt über dem Orchester. | Her clear soprano floats above the orchestra.
r Bariton,Baritone = baritone | Der warme *Bariton* füllt den großen Raum. | The warm baritone fills the big hall.
e Loge,Logen = theatre box | Von der *Loge* aus sieht man wunderbar. | From the box you have a wonderful view.
s Parkett,- = stalls ~ Ground-floor seating in an opera or concert hall | Wir sitzen heute weit vorn im *Parkett*. | We are sitting far forward in the stalls today.
r Buhruf,Buhrufe = boo | Nach der Regiearbeit ertönte ein einzelner *Buhruf*. | After the staging a single boo rang out. | Buh·ruf=boo·call
s Opernhaus,Opernhäuser = opera house | Das *Opernhaus* öffnet seine Türen um neunzehn Uhr. | The opera house opens its doors at seven pm. | Opern·haus=opera·house
e Plattenfirma,Plattenfirmen = record label | Eine unabhängige *Plattenfirma* nimmt die Band unter Vertrag. | An independent record label signs the band. | Platten·firma=record·company
r Plattenvertrag,Plattenverträge = record deal | Nach Jahren im Proberaum kommt der *Plattenvertrag*. | After years in rehearsal comes the record deal. | Platten·vertrag=record·contract
s Urheberrecht,- = copyright | Das *Urheberrecht* schützt Komponisten und ihre Texte. | Copyright protects composers and their lyrics. | Urheber·recht=creator·law
e GEMA,- = GEMA ~ German music rights and royalty organisation | Veranstalter melden jedes öffentliche Konzert bei der *GEMA*. | Organisers register every public concert with GEMA.
p Tantiemen,- = royalties | Musiker erhalten regelmäßig *Tantiemen* für gespielte Werke. | Musicians regularly receive royalties for performed works.
e Gage,Gagen = performance fee | Die vereinbarte *Gage* wird nach dem Konzert bezahlt. | The agreed fee is paid after the concert.
r Streamingdienst,Streamingdienste = streaming service | Viele Hörer nutzen täglich einen *Streamingdienst*. | Many listeners use a streaming service every day. | Streaming·dienst=streaming·service
# Sound, composition and German music history | C1
e Klangfarbe,Klangfarben = tone colour ~ Characteristic sound of an instrument or voice | Die warme *Klangfarbe* der Bratsche fasziniert mich. | The warm tone colour of the viola fascinates me. | Klang·farbe=sound·colour
r Klangraum,Klangräume = acoustic space | Die alte Kirche bietet einen weiten *Klangraum*. | The old church offers a wide acoustic space. | Klang·raum=sound·space
e Klangfülle,- = richness of sound | Das Orchester beeindruckt durch seine dunkle *Klangfülle*. | The orchestra impresses with its dark richness of sound. | Klang·fülle=sound·fullness
s Timbre,Timbres = timbre ~ Nuanced vocal or instrumental quality | Ihr brüchiges *Timbre* passt perfekt zum Lied. | Her fragile timbre suits the song perfectly.
e Dynamik,- = dynamics ~ Loudness contrast in music | Feine *Dynamik* unterscheidet gute von flachen Aufnahmen. | Subtle dynamics separate good from flat recordings.
e Resonanz,Resonanzen = resonance | Der Holzkorpus verstärkt die natürliche *Resonanz*. | The wooden body amplifies the natural resonance.
r Nachhall,- = reverberation | Im Gewölbe steht ein langer, weicher *Nachhall*. | A long, soft reverberation hangs in the vault. | Nach·hall=after·echo
r Oberton,Obertöne = overtone | Jeder gesungene Ton erzeugt feine *Obertöne*. | Every sung note produces delicate overtones. | Ober·ton=over·tone
e Harmonie,Harmonien = harmony | Eine überraschende *Harmonie* löst die Spannung auf. | A surprising harmony resolves the tension.
e Dissonanz,Dissonanzen = dissonance | Die scharfe *Dissonanz* reibt sich am Grundton. | The sharp dissonance rubs against the root note.
e Polyphonie,- = polyphony | Bachs späte Werke feiern strenge *Polyphonie*. | Bach's late works celebrate strict polyphony.
r Kontrapunkt,Kontrapunkte = counterpoint | Der *Kontrapunkt* führt mehrere eigenständige Stimmen zusammen. | Counterpoint brings several independent voices together. | Kontra·punkt=counter·point
e Fuge,Fugen = fugue | Die vierstimmige *Fuge* steigert sich unaufhaltsam. | The four-voice fugue builds relentlessly.
e Kadenz,Kadenzen = cadence ~ Harmonic close or solo cadenza | Eine virtuose *Kadenz* zeigt das ganze Können. | A virtuosic cadence displays all the skill.
e Zwölftontechnik,- = twelve-tone technique | Die *Zwölftontechnik* brach radikal mit alter Tonalität. | Twelve-tone technique broke radically with old tonality. | Zwölfton·technik=twelve-tone·technique
s Intervall,Intervalle = interval | Dieses große *Intervall* klingt offen und fragend. | This wide interval sounds open and questioning.
e Oktave,Oktaven = octave | Die Melodie springt plötzlich eine *Oktave* höher. | The melody suddenly jumps an octave higher.
e Synkope,Synkopen = syncopation | Die leichte *Synkope* verschiebt den erwarteten Schwerpunkt. | The light syncopation shifts the expected beat.
verhallen = to fade away ~ Of sound in a space | Der letzte Akkord darf langsam im Raum *verhallen*. | The final chord may slowly fade into the room. | ver·hallen=away·echo
verklingen = to die away | Die hohen Streicher *verklingen* fast unhörbar. | The high strings die away almost inaudibly. | ver·klingen=away·sound
ätherisch = ethereal | Die hohen Flöten schaffen eine *ätherische* Atmosphäre. | The high flutes create an ethereal atmosphere.
spröde = brittle ~ Austere or dry sonic texture | Der neue Klang wirkt bewusst kühl und *spröde*. | The new sound feels deliberately cool and brittle.
die Wiener Klassik = Viennese Classicism ~ Era of Haydn, Mozart, and Beethoven | *Die Wiener Klassik* prägte die Form der Sinfonie. | Viennese Classicism shaped the form of the symphony. | @the Viennese Classicism~Core period of German-language art music.
e Romantik,- = Romanticism ~ Emotional 19th-century musical era | In der *Romantik* standen Sehnsucht und Natur im Zentrum. | In Romanticism longing and nature stood at the centre.
e Spätromantik,- = late Romanticism | Die *Spätromantik* vergrößerte das Orchester gewaltig. | Late Romanticism expanded the orchestra enormously. | Spät·romantik=late·Romanticism
s Musikdrama,Musikdramen = music drama ~ Wagner's unified stage work concept | Wagner formte aus Opern ein dichtes *Musikdrama*. | Wagner shaped operas into a dense music drama. | Musik·drama=music·drama
die unendliche Melodie = endless melody ~ Wagner's continuous melodic flow | Wagner prägte den Begriff *die unendliche Melodie*. | Wagner coined the term endless melody. | @the endless melody~Avoids clear stops between separate arias.
e Atonalität,- = atonality | Die *Atonalität* löste feste Dur- und Moll-Zentren auf. | Atonality dissolved fixed major and minor centres.
die Neue Musik = New Music ~ 20th- and 21st-century experimental art music | *Die Neue Musik* sucht bewusst ungewohnte Klänge. | New Music deliberately seeks unfamiliar sounds. | @the New Music~Often associated with festivals like Donaueschingen.
r Krautrock,- = Krautrock ~ Experimental 1970s West German rock | Der *Krautrock* verband Hypnose, Motorik und Elektronik. | Krautrock combined hypnosis, motorik, and electronics. | Kraut·rock=cabbage·rock~Playful British press name adopted proudly.
e Technokultur,- = techno culture ~ Post-1989 German club and sound movement | Die Berliner *Technokultur* entstand in leeren Fabriken. | Berlin techno culture emerged in empty factories. | Techno·kultur=techno·culture
e Klangästhetik,- = sound aesthetic | Jede Epoche entwickelt ihre eigene *Klangästhetik*. | Every era develops its own sound aesthetic. | Klang·ästhetik=sound·aesthetic
`);

addWordPack(`
// === Batch B10 ===
// PLACE: art
# Colors, shapes, and describing pictures | A2
s Zeichen,Zeichen = sign, signal | Das ist ein gutes *Zeichen*. | That's a good sign.
dunkelgrün = dark green | Die Bäume im Tal sind *dunkelgrün*. | The trees in the valley are dark green. | dunkel·grün=dark·green
dunkelrot = dark red | Das Dach der Kirche wirkt *dunkelrot*. | The roof of the church looks dark red. | dunkel·rot=dark·red
hellgelb = light yellow | Die Sonne malt den Himmel *hellgelb*. | The sun paints the sky light yellow. | hell·gelb=light·yellow
himmelblau = sky blue | Über den Bergen liegt ein *himmelblauer* See. | Above the mountains lies a sky-blue lake. | himmel·blau=sky·blue
mehrfarbig = multicolored | Der Teppich am Boden ist schön *mehrfarbig*. | The rug on the floor is nicely multicolored. | mehr·farbig=multi·colored
r Farbton,Farbtöne = shade of color | Dieser warme *Farbton* erinnert an den Herbst. | This warm shade of color recalls autumn. | Farb·ton=color·tone
s Rechteck,Rechtecke = rectangle | Das Fenster hat die Form eines *Rechtecks*. | The window has the shape of a rectangle. | Recht·eck=right·corner
s Oval,Ovale = oval | Der Spiegel hängt als großes *Oval* da. | The mirror hangs there as a large oval.
e Raute,Rauten = diamond shape | Auf der Fahne sehe ich eine blaue *Raute*. | On the flag I see a blue diamond shape.
e Pyramide,Pyramiden = pyramid | Vor dem Museum steht eine große *Pyramide*. | In front of the museum stands a large pyramid.
r Zylinder,Zylinder = cylinder | Der Hut sieht aus wie ein schwarzer *Zylinder*. | The hat looks like a black cylinder.
r Kegel,Kegel = cone | Jeder Turm endet in einem spitzen *Kegel*. | Each tower ends in a pointed cone.
r Strich,Striche = line or stroke | Mit einem kurzen *Strich* zeichnet er den Weg. | With one short stroke he draws the path.
r Umriss,Umrisse = outline | Man erkennt nur den dunklen *Umriss* des Berges. | You only recognize the dark outline of the mountain. | Um·riss=around·tear
r Buntstift,Buntstifte = colored pencil | Das Kind malt den Fluss mit einem *Buntstift*. | The child colors the river with a colored pencil. | Bunt·stift=colorful·pencil
r Filzstift,Filzstifte = felt-tip pen | Bitte drück nicht zu fest auf den *Filzstift*. | Please do not press too hard on the felt-tip pen. | Filz·stift=felt·pen
r Farbkasten,Farbkästen = paintbox | Mein *Farbkasten* liegt noch offen auf dem Tisch. | My paintbox is still lying open on the table. | Farb·kasten=color·box
e Ölfarbe,Ölfarben = oil paint | Diese *Ölfarbe* trocknet leider sehr langsam. | This oil paint unfortunately dries very slowly. | Öl·farbe=oil·paint
s Aquarell,Aquarelle = watercolor painting | Das helle *Aquarell* zeigt ein ruhiges Dorf. | The bright watercolor painting shows a quiet village.
s Skizzenbuch,Skizzenbücher = sketchbook | Im Park hat sie immer ihr *Skizzenbuch* dabei. | In the park she always has her sketchbook with her. | Skizzen·buch=sketch·book
s Porträt,Porträts = portrait | An der Wand hängt das *Porträt* einer Frau. | On the wall hangs the portrait of a woman.
s Stillleben,Stillleben = still life | Auf dem *Stillleben* liegen Äpfel und Brot. | On the still life lie apples and bread. | Still·leben=still·life
e Skulptur,Skulpturen = sculpture | Im Garten steht eine moderne *Skulptur* aus Stein. | In the garden stands a modern sculpture of stone.
e Statue,Statuen = statue | Vor dem Rathaus steht eine alte *Statue*. | In front of the town hall stands an old statue.
r Bilderrahmen,Bilderrahmen = picture frame | Der goldene *Bilderrahmen* passt gut zum Bild. | The golden picture frame matches the picture well. | Bilder·rahmen=picture·frame
s Schwarzweißfoto,Schwarzweißfotos = black-and-white photo | Dieses *Schwarzweißfoto* zeigt unsere Straße früher. | This black-and-white photo shows our street back then. | Schwarzweiß·foto=black-and-white·photo
verwackelt = blurry ~ from camera shake | Schade, das Foto vom Turm ist leider *verwackelt*. | Too bad, the photo of the tower is blurry.
r Vordergrund,Vordergründe = foreground | Im *Vordergrund* steht ein alter Holzstuhl. | In the foreground stands an old wooden chair. | Vorder·grund=front·ground
r Hintergrund,Hintergründe = background | Im *Hintergrund* sieht man hohe graue Berge. | In the background you can see high gray mountains. | Hinter·grund=back·ground
ausmalen = to color in | Wollen wir die ganze Karte zusammen *ausmalen*? | Shall we color in the whole map together?
# Picture composition, styles, and museums | B1
s Werk,Werke = work (of art), factory | Das ist sein bekanntestes *Werk*. | That's his best-known work.
r Rahmen,- = frame | Das Bild braucht einen neuen *Rahmen*. | The picture needs a new frame.
r Bildaufbau,- = composition ~ how elements are arranged in a picture | Der klare *Bildaufbau* lenkt den Blick zur Mitte. | The clear composition guides the eye to the center. | Bild·aufbau=picture·structure
r Blickfang,Blickfänge = eye-catcher | Die rote Tür ist sofort der *Blickfang* im Bild. | The red door is immediately the eye-catcher in the picture. | Blick·fang=gaze·catch
r Farbkontrast,Farbkontraste = color contrast | Der starke *Farbkontrast* macht das Gemälde lebendig. | The strong color contrast makes the painting lively. | Farb·kontrast=color·contrast
r Farbverlauf,Farbverläufe = color gradient | Der *Farbverlauf* am Himmel geht von Orange zu Blau. | The color gradient in the sky shifts from orange to blue. | Farb·verlauf=color·flow
s Motiv,Motive = motif or subject | Die Küste ist ein beliebtes *Motiv* bei Malern. | The coast is a popular subject among painters.
gegenständlich = representational ~ showing recognizable objects | Nicht jedes Werk hier ist *gegenständlich* gemalt. | Not every work here is painted representationally.
abstrakt = abstract | Mir gefällt dieses *abstrakte* Bild mit den Kreisen. | I like this abstract painting with the circles.
realistisch = realistic | Die Lichtspiegelung auf dem Wasser wirkt erstaunlich *realistisch*. | The reflection of light on the water looks amazingly realistic.
düster = gloomy or somber | Die Farben im unteren Teil sind ziemlich *düster*. | The colors in the lower part are quite gloomy.
strahlend = radiant | Über dem Tal liegt ein *strahlendes* Abendlicht. | Over the valley lies a radiant evening light.
s Atelier,Ateliers = artist studio | In ihrem hellen *Atelier* riecht es nach Farbe. | In her bright studio it smells of paint.
e Staffelei,Staffeleien = easel | Die große *Staffelei* steht direkt neben dem Fenster. | The large easel stands right beside the window.
gestalten = to design or shape | Sie möchte den Eingangsbereich neu *gestalten*. | She wants to redesign the entrance area.
darstellen = to depict | Was soll diese Szene eigentlich *darstellen*? | What is this scene actually supposed to depict?
e Sonderausstellung,Sonderausstellungen = special exhibition | Die *Sonderausstellung* läuft nur noch bis Ende Mai. | The special exhibition only runs until the end of May. | Sonder·ausstellung=special·exhibition
e Dauerausstellung,Dauerausstellungen = permanent exhibition | Die *Dauerausstellung* zeigt Kunst aus drei Jahrhunderten. | The permanent exhibition shows art from three centuries. | Dauer·ausstellung=permanent·exhibition
s Exponat,Exponate = exhibit | Bitte fassen Sie dieses empfindliche *Exponat* nicht an. | Please do not touch this fragile exhibit.
e Leihgabe,Leihgaben = loan piece | Das berühmte Bild ist eine *Leihgabe* aus Wien. | The famous painting is a loan piece from Vienna. | Leih·gabe=loan·gift
r Audioführer,Audioführer = audio guide | Mit dem *Audioführer* versteht man die Räume besser. | With the audio guide you understand the rooms better. | Audio·führer=audio·guide
r Kurator,Kuratoren = curator | Der *Kurator* erklärt die Auswahl der Werke ruhig. | The curator calmly explains the selection of works.
# Interpreting art, design, and photography | B2
e Interpretation,Interpretationen = interpretation | Jede Epoche findet ihre eigene *Interpretation* des Bildes. | Every era finds its own interpretation of the painting.
e Deutung,Deutungen = reading or interpretation | Diese *Deutung* überzeugt mich wegen der Details. | This interpretation convinces me because of the details.
entschlüsseln = to decipher | Ohne Kontext lässt sich das Symbol kaum *entschlüsseln*. | Without context the symbol can hardly be deciphered.
s Sinnbild,Sinnbilder = emblem or symbol | Die Brücke dient hier als *Sinnbild* des Übergangs. | The bridge serves here as a symbol of transition. | Sinn·bild=meaning·image
r Fluchtpunkt,Fluchtpunkte = vanishing point | Alle Linien laufen auf einen einzigen *Fluchtpunkt* zu. | All lines converge toward a single vanishing point. | Flucht·punkt=escape·point
r Pinselduktus,- = brushwork | Der kräftige *Pinselduktus* verrät die Eile des Malers. | The forceful brushwork reveals the painter's haste. | Pinsel·duktus=brush·stroke-style
e Mischtechnik,Mischtechniken = mixed media | Das Werk entstand in einer aufwendigen *Mischtechnik*. | The work was created in an elaborate mixed media technique. | Misch·technik=mixed·technique
r Siebdruck,Siebdrucke = screen printing | Für die Plakatserie nutzte er klassischen *Siebdruck*. | For the poster series he used classic screen printing. | Sieb·druck=screen·print
r Holzschnitt,Holzschnitte = woodcut | Ein alter *Holzschnitt* zeigt den Marktplatz um 1500. | An old woodcut shows the market square around 1500. | Holz·schnitt=wood·cut
s Produktdesign,- = product design | Gutes *Produktdesign* fällt im Alltag kaum auf. | Good product design is hardly noticed in daily life. | Produkt·design=product·design
r Gebrauchsgegenstand,Gebrauchsgegenstände = everyday object | Auch ein schlichter *Gebrauchsgegenstand* kann Kunst sein. | Even a simple everyday object can be art. | Gebrauchs·gegenstand=use·object
e Formgebung,- = form design or styling | Die ruhige *Formgebung* folgt streng der Funktion. | The calm form design strictly follows function. | Form·gebung=form·giving
e Ergonomie,- = ergonomics | Bei Stühlen entscheidet die *Ergonomie* über den Komfort. | With chairs ergonomics decides comfort.
alltagstauglich = practical for daily use | Schönes Design sollte immer auch *alltagstauglich* bleiben. | Beautiful design should always stay practical for daily use. | alltags·tauglich=everyday·suitable
zeitlos = timeless | Diese Lampe wirkt auch nach fünfzig Jahren *zeitlos*. | This lamp still looks timeless after fifty years. | zeit·los=time·less
r Kunstmarkt,Kunstmärkte = art market | Auf dem internationalen *Kunstmarkt* steigen die Preise rasant. | On the international art market prices are rising rapidly. | Kunst·markt=art·market
s Auktionshaus,Auktionshäuser = auction house | Das *Auktionshaus* hat das Bild gestern versteigert. | The auction house auctioned off the painting yesterday. | Auktions·haus=auction·house
ersteigern = to buy at auction | Eine Stiftung konnte die Zeichnung günstig *ersteigern*. | A foundation was able to buy the drawing cheaply at auction.
r Schätzwert,Schätzwerte = estimated value | Das Gemälde erzielte den dreifachen *Schätzwert*. | The painting fetched three times its estimated value. | Schätz·wert=estimate·value
r Mäzen,Mäzene = patron of the arts | Ein reicher *Mäzen* finanzierte den Neubau des Museums. | A wealthy patron financed the new museum building.
e Fälschung,Fälschungen = forgery | Die Experten entlarvten das Bild als geschickte *Fälschung*. | The experts exposed the painting as a clever forgery.
e Blende,Blenden = aperture | Mit offener *Blende* verschwimmt der Hintergrund weich. | With a wide aperture the background blurs softly.
e Verschlusszeit,Verschlusszeiten = shutter speed | Eine kurze *Verschlusszeit* friert jede Bewegung ein. | A fast shutter speed freezes every movement. | Verschluss·zeit=shutter·time
e Brennweite,Brennweiten = focal length | Diese *Brennweite* eignet sich ideal für Straßenfotografie. | This focal length is ideal for street photography. | Brenn·weite=focal·distance
s Stativ,Stative = tripod | Bei Nachtaufnahmen stelle ich die Kamera aufs *Stativ*. | For night shots I put the camera on the tripod.
überbelichtet = overexposed | Der Himmel ist leider völlig *überbelichtet*. | The sky is unfortunately completely overexposed. | über·belichtet=over·lit
retuschieren = to retouch | Er wollte die Kratzer im alten Negativ *retuschieren*. | He wanted to retouch the scratches in the old negative.
# Art movements, criticism, and provocation | C1
r Expressionismus,- = Expressionism | Der deutsche *Expressionismus* setzt stark auf grelle Farben. | German Expressionism relies heavily on vivid colors.
r Impressionismus,- = Impressionism | Im *Impressionismus* zählt der flüchtige Eindruck des Lichts. | In Impressionism the fleeting impression of light counts.
s Bauhaus,- = Bauhaus ~ influential modernist design school | Das *Bauhaus* verband Handwerk, Architektur und klares Design. | The Bauhaus united craft, architecture, and clear design.
r Kubismus,- = Cubism | Der *Kubismus* zerlegt Körper in geometrische Flächen. | Cubism breaks bodies down into geometric planes.
r Surrealismus,- = Surrealism | Der *Surrealismus* öffnet Räume jenseits der Vernunft. | Surrealism opens spaces beyond reason.
r Dadaismus,- = Dadaism | Mit Unsinn protestierte der *Dadaismus* gegen den Krieg. | With nonsense Dadaism protested against the war.
e Avantgarde,Avantgarden = avant-garde | Die *Avantgarde* bricht bewusst mit alten Sehgewohnheiten. | The avant-garde deliberately breaks with old ways of seeing.
die Neue Sachlichkeit = New Objectivity ~ 1920s German art movement | *Die Neue Sachlichkeit* blickte nüchtern auf die Weimarer Zeit. | New Objectivity looked soberly at the Weimar era. | @the New Objectivity~Influential Weimar-era movement rejecting Expressionist emotion.
r Stilbruch,Stilbrüche = stylistic break | Der bewusste *Stilbruch* irritiert viele Betrachter zunächst. | The deliberate stylistic break irritates many viewers at first. | Stil·bruch=style·break
e Kunstströmung,Kunstströmungen = art movement | Diese *Kunstströmung* prägte ganz Europa nach 1910. | This art movement shaped all of Europe after 1910. | Kunst·strömung=art·current
zeitgenössisch = contemporary | Das Haus sammelt vor allem *zeitgenössische* Skulpturen. | The museum mainly collects contemporary sculptures. | zeit·genössisch=time·sharing
e Kunstkritik,Kunstkritiken = art criticism | Gute *Kunstkritik* urteilt scharf, aber fair begründet. | Good art criticism judges sharply, yet with fair reasons. | Kunst·kritik=art·criticism
e Werkbetrachtung,Werkbetrachtungen = close analysis of a work | Die *Werkbetrachtung* beginnt bei Material und Format. | The analysis of the work begins with material and format. | Werk·betrachtung=work·contemplation
e Ikonografie,- = iconography | Ohne Kenntnis der *Ikonografie* bleiben viele Hinweise stumm. | Without knowledge of iconography many clues stay silent.
e Materialästhetik,- = aesthetics of material | In der *Materialästhetik* trägt Rost selbst Bedeutung. | In material aesthetics rust itself carries meaning. | Material·ästhetik=material·aesthetics
e Konzeptkunst,- = conceptual art | Bei *Konzeptkunst* wiegt die Idee mehr als die Ausführung. | In conceptual art the idea outweighs the execution. | Konzept·kunst=concept·art
e Rauminstallation,Rauminstallationen = spatial installation | Die *Rauminstallation* verändert sich mit jedem Besucher. | The spatial installation changes with every visitor. | Raum·installation=room·installation
e Kunstfreiheit,- = artistic freedom | Das Grundgesetz schützt die *Kunstfreiheit* ausdrücklich. | The Basic Law explicitly protects artistic freedom. | Kunst·freiheit=art·freedom
wegweisend = groundbreaking or pioneering | Ihr Frühwerk gilt bis heute als *wegweisend*. | Her early work is still regarded as groundbreaking today. | weg·weisend=way·pointing
virtuos = masterly or virtuoso | Die Linie wirkt spontan und zugleich *virtuos* gesetzt. | The line looks spontaneous and at the same time masterly.
epigonal = derivative or imitative | Manche Kritiker nennen die Serie bloß *epigonal*. | Some critics call the series merely derivative.
r Kitsch,- = kitsch | Zwischen Pathos und *Kitsch* liegt oft ein schmaler Grat. | Between pathos and kitsch there is often a fine line.
e Provokation,Provokationen = provocation | Das Museum verstand das Objekt als politische *Provokation*. | The museum understood the object as a political provocation.
provozieren = to provoke | Manche Künstler wollen das Publikum ganz bewusst *provozieren*. | Some artists quite deliberately want to provoke the audience.
r Tabubruch,Tabubrüche = breaking of a taboo | Was einst ein *Tabubruch* war, hängt heute im Saal. | What was once a taboo break hangs in the hall today. | Tabu·bruch=taboo·break
e Grenzüberschreitung,Grenzüberschreitungen = transgression | Die Ausstellung lebt von mutigen *Grenzüberschreitungen*. | The exhibition thrives on bold transgressions. | Grenz·überschreitung=border·crossing
polarisieren = to polarize | Die neue Skulptur am Platz dürfte stark *polarisieren*. | The new sculpture on the square is likely to polarize sharply.
verstörend = disturbing | Viele finden die dunkle Videoschleife zutiefst *verstörend*. | Many find the dark video loop deeply disturbing.
subversiv = subversive | Hinter dem Witz steckt eine *subversive* Kritik. | Behind the joke lies a subversive critique.
r Bildersturm,Bilderstürme = iconoclasm | Die Debatte erinnert an einen digitalen *Bildersturm*. | The debate recalls a digital iconoclasm. | Bilder·sturm=image·storm
anstößig = offensive or indecent | Das Gericht stufte das Plakat nicht als *anstößig* ein. | The court did not classify the poster as offensive.
// PLACE: books
# Kinds of books and reading habits | A2
s Kinderbuch,Kinderbücher = children's book | Dieses *Kinderbuch* hat viele lustige Bilder. | This children's book has many funny pictures. | Kinder·buch=children·book
s Bilderbuch,Bilderbücher = picture book | Vor dem Schlafen schauen wir ein *Bilderbuch* an. | Before sleep we look at a picture book. | Bilder·buch=picture·book
s Jugendbuch,Jugendbücher = young adult book | Mein Bruder liest gerade ein spannendes *Jugendbuch*. | My brother is currently reading an exciting young adult book. | Jugend·buch=youth·book
s Kochbuch,Kochbücher = cookbook | Das alte *Kochbuch* stammt von meiner Oma. | The old cookbook is from my grandma. | Koch·buch=cook·book
s Sachbuch,Sachbücher = nonfiction book | Er kauft lieber ein *Sachbuch* als einen Roman. | He prefers buying a nonfiction book to a novel. | Sach·buch=fact·book
s Taschenbuch,Taschenbücher = paperback | Im Urlaub nehme ich nur ein leichtes *Taschenbuch* mit. | On vacation I only bring a light paperback. | Taschen·buch=pocket·book
die gebundene Ausgabe = hardcover edition | *Die gebundene Ausgabe* kostet etwas mehr im Laden. | The hardcover edition costs a bit more in the shop. | @the bound edition~Standard German term for a hardcover book.
e Kurzgeschichte,Kurzgeschichten = short story | Im Zug lese ich gern eine *Kurzgeschichte*. | On the train I like to read a short story. | Kurz·geschichte=short·story
e Fabel,Fabeln = fable | In dieser *Fabel* sprechen ein Fuchs und ein Rabe. | In this fable a fox and a raven speak.
e Sage,Sagen = legend | Die alte *Sage* erzählt von einem Berggeist. | The old legend tells of a mountain spirit.
r Liebesroman,Liebesromane = romance novel | Sie hat im Sommer drei *Liebesromane* gelesen. | She read three romance novels over the summer. | Liebes·roman=love·novel
e Gruselgeschichte,Gruselgeschichten = ghost story | Abends im Zelt erzählen wir eine *Gruselgeschichte*. | At night in the tent we tell a ghost story. | Grusel·geschichte=scary·story
e Bücherei,Büchereien = public library | Unsere *Bücherei* hat auch samstags lange offen. | Our public library is also open late on Saturdays.
r Büchereiausweis,Büchereiausweise = library card | Hast du deinen *Büchereiausweis* heute dabei? | Do you have your library card with you today? | Bücherei·ausweis=library·card
s Bücherregal,Bücherregale = bookshelf | Das *Bücherregal* im Flur ist schon fast voll. | The bookshelf in the hallway is almost full already. | Bücher·regal=books·shelf
s Lesezeichen,Lesezeichen = bookmark | Mein *Lesezeichen* liegt genau in der Mitte. | My bookmark lies right in the middle. | Lese·zeichen=reading·mark
e Lesebrille,Lesebrillen = reading glasses | Ohne *Lesebrille* sehe ich die kleinen Buchstaben nicht. | Without reading glasses I cannot see the small letters. | Lese·brille=reading·glasses
e Leseecke,Leseecken = reading corner | Am Fenster haben wir eine ruhige *Leseecke*. | By the window we have a quiet reading corner. | Lese·ecke=reading·corner
e Leselampe,Leselampen = reading lamp | Die kleine *Leselampe* gibt warmes Licht abends. | The small reading lamp gives warm light in the evening. | Lese·lampe=reading·lamp
r Buchdeckel,Buchdeckel = book cover | Der blaue *Buchdeckel* zeigt einen langen Fluss. | The blue book cover shows a long river. | Buch·deckel=book·lid
r Buchrücken,Buchrücken = book spine | Auf dem *Buchrücken* steht der Name der Autorin. | On the book spine is the author's name. | Buch·rücken=book·back
s Inhaltsverzeichnis,Inhaltsverzeichnisse = table of contents | Das *Inhaltsverzeichnis* hilft bei der schnellen Suche. | The table of contents helps with a quick search. | Inhalts·verzeichnis=contents·list
r Klappentext,Klappentexte = blurb | Der *Klappentext* klingt richtig interessant für mich. | The blurb sounds really interesting to me. | Klappen·text=flap·text
blättern = to flip through | Er beginnt ruhig in dem neuen Heft zu *blättern*. | He calmly starts flipping through the new booklet.
durchblättern = to leaf through | Ich möchte das Buch erst kurz *durchblättern*. | I would like to leaf through the book briefly first.
schmökern = to browse and read for pleasure ~ cozy reading verb | Bei Regen kann ich stundenlang hier *schmökern*. | When it rains I can browse and read here for hours.
weiterlesen = to keep reading | Darf ich das nächste Kapitel noch *weiterlesen*? | May I keep reading the next chapter?
es war einmal = once upon a time | Viele Märchen beginnen mit *Es war einmal*. | Many fairy tales begin with once upon a time. | @it was once~Classic German opening formula for fairy tales.
am Ende = in the end | *Am Ende* finden alle Kinder wieder nach Hause. | In the end all the children find their way home. | @at-the end~Common ending linker in simple stories.
zurückstellen = to put back ~ on the shelf | Ich möchte das Buch hier wieder *zurückstellen*. | I would like to put the book back here. | zurück·stellen=back·place
vor dem Schlafengehen = before bedtime | *Vor dem Schlafengehen* lese ich immer zehn Seiten. | Before bedtime I always read ten pages. | @before the going-to-sleep~Common everyday reading habit phrase.
leicht zu lesen = easy to read | Diese Geschichte ist kurz und *leicht zu lesen*. | This story is short and easy to read. | @easy to read~Handy phrase for recommending beginner-friendly books.
# Plots, characters, borrowing, and comics | B1
r Inhalt,Inhalte = content | Der *Inhalt* des Pakets war kaputt. | The contents of the parcel were broken. | In·halt=in·hold~What a thing holds inside.
e Zeile,Zeilen = line (of text) | Lies bitte die erste *Zeile*. | Please read the first line.
e Hauptfigur,Hauptfiguren = main character | Die *Hauptfigur* zieht am Anfang in eine neue Stadt. | The main character moves to a new city at the start. | Haupt·figur=main·figure
e Nebenfigur,Nebenfiguren = supporting character | Sogar die *Nebenfigur* hat eine eigene Geschichte. | Even the supporting character has a story of her own. | Neben·figur=side·figure
r Erzähler,Erzähler = narrator | Der *Erzähler* kennt die Gedanken aller Personen. | The narrator knows the thoughts of all characters.
r Wendepunkt,Wendepunkte = turning point | Dieser Brief ist der große *Wendepunkt* im Roman. | This letter is the major turning point in the novel. | Wende·punkt=turn·point
r Schauplatz,Schauplätze = setting | Der *Schauplatz* der Geschichte ist eine kleine Insel. | The setting of the story is a small island. | Schau·platz=show·place
handeln von = to be about | Wovon soll dein neues Buch genau *handeln*? | What is your new book supposed to be about? | @deal of~Always pairs with von when summarizing a book's topic.
e Ausleihe,Ausleihen = borrowing ~ or lending desk | Die *Ausleihe* schließt zehn Minuten vor Feierabend. | The lending desk closes ten minutes before closing time.
e Leihfrist,Leihfristen = loan period | Die *Leihfrist* für Romane beträgt vier Wochen. | The loan period for novels is four weeks. | Leih·frist=loan·deadline
e Mahngebühr,Mahngebühren = late fee | Leider musste ich zwei Euro *Mahngebühr* zahlen. | Unfortunately I had to pay a two-euro late fee. | Mahn·gebühr=reminder·fee
e Fernleihe,Fernleihen = interlibrary loan | Über die *Fernleihe* bekommen wir auch seltene Titel. | Through interlibrary loan we can also get rare titles. | Fern·leihe=distant·loan
r Comicstrip,Comicstrips = comic strip | In der Zeitung lese ich zuerst den *Comicstrip*. | In the newspaper I read the comic strip first. | Comic·strip=comic·strip
e Sprechblase,Sprechblasen = speech bubble | Der Text in dieser *Sprechblase* ist witzig. | The text in this speech bubble is funny. | Sprech·blase=speech·bubble
e Karikatur,Karikaturen = caricature | Die politische *Karikatur* trifft den Punkt genau. | The political caricature hits the nail on the head.
r Leserbrief,Leserbriefe = letter to the editor | Viele schreiben einen wütenden *Leserbrief* dazu. | Many people write an angry letter to the editor about it. | Leser·brief=reader·letter
r Lokalteil,Lokalteile = local section ~ of a newspaper | Die Termine stehen meistens im *Lokalteil*. | The dates are usually listed in the local section. | Lokal·teil=local·section
# Narrators, style, authors, and recommendations | B2
e Tinte,Tinten = ink | Der Brief war mit blauer *Tinte* geschrieben. | The letter was written in blue ink.
e Novelle,Novellen = novella | Eine klassische *Novelle* konzentriert sich auf ein Ereignis. | A classic novella focuses on one single event.
e Erzählung,Erzählungen = short narrative or tale | Diese *Erzählung* liest man an einem langen Abend. | You can read this tale in one long evening.
e Biografie,Biografien = biography | Die *Biografie* beschreibt auch die schweren Jahre offen. | The biography also describes the hard years openly.
e Autobiografie,Autobiografien = autobiography | In ihrer *Autobiografie* korrigiert sie alte Gerüchte. | In her autobiography she corrects old rumors.
r Essay,Essays = essay | Im *Essay* verbindet er Literatur mit Zeitgeschichte. | In the essay he connects literature with contemporary history.
r Bildungsroman,Bildungsromane = coming-of-age novel | Der *Bildungsroman* verfolgt den Weg eines jungen Menschen. | The coming-of-age novel follows a young person's path. | Bildungs·roman=formation·novel
e Buchmesse,Buchmessen = book fair | Auf der *Buchmesse* stellen Verlage ihre Herbsttitel vor. | At the book fair publishers present their autumn titles. | Buch·messe=book·fair
r Literaturpreis,Literaturpreise = literary prize | Der *Literaturpreis* macht unbekannte Stimmen sichtbar. | The literary prize makes unknown voices visible. | Literatur·preis=literature·prize
e Erstausgabe,Erstausgaben = first edition | Sammler zahlen viel für eine signierte *Erstausgabe*. | Collectors pay a lot for a signed first edition. | Erst·ausgabe=first·edition
e Lesung,Lesungen = public reading | Nach der *Lesung* beantwortete die Autorin Fragen. | After the reading the author answered questions.
s Vorwort,Vorworte = foreword | Im *Vorwort* erklärt der Herausgeber die Textauswahl. | In the foreword the editor explains the text selection. | Vor·wort=before·word
s Nachwort,Nachworte = afterword | Das *Nachwort* ordnet das Buch historisch ein. | The afterword places the book in its historical context. | Nach·wort=after·word
e Widmung,Widmungen = dedication | Die kurze *Widmung* gilt ihrer älteren Schwester. | The short dedication is for her older sister.
e Fußnote,Fußnoten = footnote | In der *Fußnote* steht die genaue Quelle des Zitats. | In the footnote is the exact source of the quote. | Fuß·note=foot·note
s Eselsohr,Eselsohren = dog-ear ~ folded page corner | Bitte mach kein *Eselsohr* in ein geliehenes Buch. | Please do not fold a dog-ear into a borrowed book. | Esels·ohr=donkey·ear
e Erzählperspektive,Erzählperspektiven = narrative perspective | Der Wechsel der *Erzählperspektive* überrascht sofort. | The shift in narrative perspective surprises immediately. | Erzähl·perspektive=narrative·perspective
r Ich-Erzähler,Ich-Erzähler = first-person narrator | Der *Ich-Erzähler* wirkt sympathisch, aber kaum neutral. | The first-person narrator seems likable, yet hardly neutral. | Ich-·Erzähler=I·narrator
auktorial = omniscient ~ narrator knowing more than characters | Ein *auktorialer* Erzähler blickt sogar in die Zukunft. | An omniscient narrator even looks into the future.
der innere Monolog = interior monologue | Im *inneren Monolog* kreisen Gedanken ohne Pause. | In the interior monologue thoughts circle without pause. | @the interior monologue~Narrative technique rendering unfiltered thoughts directly.
e Erzählzeit,Erzählzeiten = narrative time | Die *Erzählzeit* umfasst nur wenige Stunden. | The narrative time spans only a few hours. | Erzähl·zeit=telling·time
r Schreibstil,Schreibstile = writing style | Ihr klarer *Schreibstil* verzichtet auf jedes unnötige Wort. | Her clear writing style avoids every unnecessary word. | Schreib·stil=writing·style
r Tonfall,Tonfälle = tone of voice ~ also in prose | Der ruhige *Tonfall* steht im Kontrast zum Drama. | The calm tone stands in contrast to the drama. | Ton·fall=tone·fall
e Wortwahl,- = choice of words | Seine präzise *Wortwahl* schafft sofort Nähe. | His precise choice of words immediately creates closeness. | Wort·wahl=word·choice
packend = gripping | Das erste Kapitel ist von Anfang an *packend*. | The first chapter is gripping right from the start.
schleppend = slow-moving or dragging | Leider beginnt der Mittelteil etwas *schleppend*. | Unfortunately the middle section starts somewhat slowly.
e Entstehungsgeschichte,Entstehungsgeschichten = history of creation | Die *Entstehungsgeschichte* des Romans dauerte zehn Jahre. | The novel's creation history took ten years. | Entstehungs·geschichte=origin·story
weiterempfehlen = to recommend further | Diesen Band kann ich ohne Zögern *weiterempfehlen*. | I can recommend this volume without hesitation.
nicht aus der Hand legen = unable to put down | Ich konnte den Roman *nicht aus der Hand legen*. | I could not put the novel down. | @not out-of the hand lay~Idiomatic praise for a page-turner.
# Literary German, irony, and text analysis | C1
doppelbödig = ambiguous or double-layered | Sein ruhiger Satz wirkt merkwürdig *doppelbödig*. | His calm sentence feels strangely double-layered. | doppel·bödig=double·floored
vielschichtig = multilayered | Das Drama bleibt auch beim dritten Lesen *vielschichtig*. | The play remains multilayered even on a third reading. | viel·schichtig=many·layered
abgründig = unfathomable or dark | Hinter der Höflichkeit lauert ein *abgründiger* Humor. | Behind the politeness lurks a dark, unfathomable humor.
befremdlich = disconcerting or eerie | Der sachliche Ton wirkt angesichts der Gewalt *befremdlich*. | The matter-of-fact tone seems disconcerting given the violence.
absurd = absurd | Bei Kafka scheint selbst die Bürokratie völlig *absurd*. | In Kafka even bureaucracy appears completely absurd.
kafkaesk = Kafkaesque | Diese endlose Warteschlange mutet geradezu *kafkaesk* an. | This endless queue feels downright Kafkaesque.
e Doppeldeutigkeit,Doppeldeutigkeiten = ambiguity or double meaning | Der Titel spielt gezielt mit sprachlicher *Doppeldeutigkeit*. | The title deliberately plays with linguistic ambiguity. | Doppel·deutigkeit=double·meaning
s Ironiesignal,Ironiesignale = marker of irony | Die Übertreibung dient hier als klares *Ironiesignal*. | The exaggeration serves here as a clear marker of irony. | Ironie·signal=irony·signal
deutungsoffen = open to interpretation | Das Ende bleibt bewusst *deutungsoffen*. | The ending deliberately remains open to interpretation. | deutungs·offen=interpretation·open
unzuverlässig = unreliable ~ often for a narrator | Ein *unzuverlässiger* Erzähler stellt jedes Urteil infrage. | An unreliable narrator calls every judgment into question. | un·zuverlässig=un·reliable
geschraubt = stilted or ornate | Die alte Übersetzung klingt heute leider etwas *geschraubt*. | The old translation unfortunately sounds somewhat stilted today.
wortgewaltig = eloquent and forceful | Der Roman malt die Krise in *wortgewaltigen* Bildern. | The novel paints the crisis in forceful, eloquent images. | wort·gewaltig=word·mighty
aphoristisch = aphoristic | Seine Tagebücher sind oft *aphoristisch* zugespitzt. | His diaries are often sharpened aphoristically.
fragmentarisch = fragmentary | Der späte Text ist nur *fragmentarisch* erhalten. | The late text survives only in fragmentary form.
e Allegorie,Allegorien = allegory | Die verschlossene Tür lässt sich als *Allegorie* lesen. | The locked door can be read as an allegory.
e Parabel,Parabeln = parable | Diese kurze *Parabel* verweigert eine einfache Moral. | This short parable refuses a simple moral.
e Metapher,Metaphern = metaphor | Das Meer wird zur *Metapher* für das Vergessen. | The sea becomes a metaphor for forgetting.
die erlebte Rede = free indirect speech | *Die erlebte Rede* mischt Erzähler und Figur unmerklich. | Free indirect speech blends narrator and character imperceptibly. | @the experienced speech~Classic German literary term blending third-person prose with inner voice.
e Intertextualität,- = intertextuality | Ohne *Intertextualität* entgehen einem viele Anspielungen. | Without intertextuality one misses many allusions.
e Parodie,Parodien = parody | Die Szene funktioniert als bissige *Parodie*. | The scene works as a biting parody.
r Verfremdungseffekt,Verfremdungseffekte = alienation effect ~ Brechtian distancing | Der *Verfremdungseffekt* soll das Publikum wach halten. | The alienation effect is meant to keep the audience alert. | Verfremdungs·effekt=estrangement·effect
e Textanalyse,Textanalysen = text analysis | Eine saubere *Textanalyse* trennt Befund und Deutung. | A sound text analysis separates observation and interpretation. | Text·analyse=text·analysis
e Deutungshoheit,- = interpretive authority | Niemand besitzt die alleinige *Deutungshoheit* über ein Werk. | Nobody holds sole interpretive authority over a work. | Deutungs·hoheit=interpretation·sovereignty
r Kanon,Kanons = literary canon | Der *Kanon* verändert sich mit jeder Generation. | The literary canon changes with every generation.
e Weltliteratur,- = world literature | Goethes Begriff der *Weltliteratur* ist hochaktuell. | Goethe's concept of world literature is highly topical. | Welt·literatur=world·literature
r Nachlass,Nachlässe = literary estate | Die Briefe wurden erst im *Nachlass* entdeckt. | The letters were only discovered in the estate. | Nach·lass=after·leaving
s Manuskript,Manuskripte = manuscript | Das *Manuskript* zeigt noch zahllose handschriftliche Änderungen. | The manuscript still shows countless handwritten changes.
s Lektorat,Lektorate = editorial office or copyediting | Ein gutes *Lektorat* strafft ohne Stilverlust. | Good editing tightens without losing style.
s Plagiat,Plagiate = plagiarism | Der Vorwurf des *Plagiats* traf den Autor schwer. | The accusation of plagiarism hit the author hard.
// PLACE: news
# Plain headlines, radio, and television | A2
e Zeitschrift,Zeitschriften = magazine | Im Wartezimmer liegen alte *Zeitschriften*. | There are old magazines in the waiting room. | Zeit·schrift=time·writing~Writing that comes out again and again as time goes by.
e Eilmeldung,Eilmeldungen = breaking news alert | Gerade kam eine *Eilmeldung* aufs Handy. | A breaking news alert just came onto the phone. | Eil·meldung=urgent·report
e Meldung,Meldungen = news report | Diese kurze *Meldung* stand ganz oben. | This short report was right at the top.
e Kurzmeldung,Kurzmeldungen = news brief | In der *Kurzmeldung* steht nur das Wichtigste. | In the news brief there is only the most important part. | Kurz·meldung=short·report
e Verkehrsmeldung,Verkehrsmeldungen = traffic report | Nach der Musik kommt die *Verkehrsmeldung*. | After the music comes the traffic report. | Verkehrs·meldung=traffic·report
r Stromausfall,Stromausfälle = power outage | Im Süden gab es gestern einen *Stromausfall*. | In the south there was a power outage yesterday. | Strom·ausfall=power·failure
s Hochwasser,Hochwasser = flood | Das *Hochwasser* hat viele Straßen überflutet. | The flood inundated many streets. | Hoch·wasser=high·water
r Protest,Proteste = protest | Am Bahnhof gab es einen friedlichen *Protest*. | At the station there was a peaceful protest.
e Eröffnung,Eröffnungen = opening | Die *Eröffnung* der neuen Brücke war im Fernsehen. | The opening of the new bridge was on TV.
e Sturmwarnung,Sturmwarnungen = storm warning | Wegen der *Sturmwarnung* fahren weniger Züge. | Because of the storm warning fewer trains are running. | Sturm·warnung=storm·warning
p Bauarbeiten,- = construction work | Wegen *Bauarbeiten* ist die Hauptstraße gesperrt. | Because of construction work the main street is closed. | Bau·arbeiten=building·works
e Tageszeitung,Tageszeitungen = daily newspaper | Mein Großvater liest morgens noch die *Tageszeitung*. | My grandfather still reads the daily newspaper in the morning. | Tages·zeitung=day·newspaper
e Wochenzeitung,Wochenzeitungen = weekly newspaper | Diese *Wochenzeitung* erscheint jeden Donnerstag. | This weekly newspaper comes out every Thursday. | Wochen·zeitung=week·newspaper
p Lokalnachrichten,- = local news | Die *Lokalnachrichten* beginnen immer um halb acht. | The local news always starts at half past seven. | Lokal·nachrichten=local·news
p Sportnachrichten,- = sports news | Nach dem Wetter folgen die *Sportnachrichten*. | After the weather comes the sports news. | Sport·nachrichten=sports·news
r Kulturteil,Kulturteile = culture section | Im *Kulturteil* gibt es Tipps fürs Wochenende. | In the culture section there are tips for the weekend. | Kultur·teil=culture·part
e Nachrichtensendung,Nachrichtensendungen = news broadcast | Um zwanzig Uhr läuft die *Nachrichtensendung*. | At eight p.m. the news broadcast is on. | Nachrichten·sendung=news·program
r Nachrichtensprecher,Nachrichtensprecher = news anchor | Der *Nachrichtensprecher* liest alles ruhig vor. | The news anchor reads everything aloud calmly. | Nachrichten·sprecher=news·speaker
r Moderator,Moderatoren = host or presenter | Der *Moderator* begrüßt die Gäste im Studio. | The presenter welcomes the guests in the studio.
r Reporter,Reporter = reporter | Ein *Reporter* steht live vor dem Stadion. | A reporter is standing live in front of the stadium.
r Fernsehsender,Fernsehsender = TV station | Dieser *Fernsehsender* zeigt abends oft Dokus. | This TV station often shows documentaries in the evening. | Fernseh·sender=TV·broadcaster
r Radiosender,Radiosender = radio station | Im Auto höre ich immer denselben *Radiosender*. | In the car I always listen to the same radio station. | Radio·sender=radio·station
r Sender,Sender = broadcaster or channel | Welcher *Sender* bringt heute das Spiel? | Which channel is showing the game today?
r Kanal,Kanäle = channel | Kannst du bitte den *Kanal* wechseln? | Can you please switch the channel?
e Sendezeit,Sendezeiten = broadcast time | Zur besten *Sendezeit* schauen Millionen Menschen zu. | At prime broadcast time millions of people watch. | Sende·zeit=broadcast·time
e Werbepause,Werbepausen = commercial break | In der *Werbepause* mache ich schnell Tee. | During the commercial break I quickly make tea. | Werbe·pause=ad·break
s Fernsehstudio,Fernsehstudios = TV studio | Das *Fernsehstudio* ist größer als erwartet. | The TV studio is bigger than expected. | Fernseh·studio=TV·studio
umschalten = to switch channels | Wir können gleich auf das Erste *umschalten*. | We can switch over to channel one right away.
bestätigen = to confirm | Die Polizei konnte den Bericht noch nicht *bestätigen*. | The police could not confirm the report yet.
brandaktuell = brand-new or up-to-the-minute | Das Thema ist heute Morgen *brandaktuell*. | The topic is up-to-the-minute this morning. | brand·aktuell=fire·current
in den Nachrichten = on the news | Das habe ich gerade *in den Nachrichten* gehört. | I just heard that on the news. | @in the news~Most common way to say you heard something on the news.
im Fernsehen = on television | Läuft der Film heute *im Fernsehen*? | Is the film on television today? | @in-the television~Standard preposition phrase for watching on TV.
# Headline language, bias, and commentary | B2
r Faktencheck,Faktenchecks = fact-check | Der *Faktencheck* widerlegt die Zahl deutlich. | The fact-check clearly refutes the figure. | Fakten·check=fact·check
e Falschmeldung,Falschmeldungen = false report or fake news | Die *Falschmeldung* verbreitete sich rasend schnell. | The false report spread at breakneck speed. | Falsch·meldung=false·report
e Desinformation,- = disinformation | Gezielte *Desinformation* will Vertrauen untergraben. | Targeted disinformation aims to undermine trust.
tendenziös = biased or tendentious | Der Artikel formuliert den Vorwurf auffallend *tendenziös*. | The article phrases the accusation in a strikingly biased way.
voreingenommen = prejudiced or biased | Ein guter Journalist darf nicht *voreingenommen* fragen. | A good journalist must not ask biased questions. | vor·eingenommen=pre·occupied
reißerisch = sensationalist | Die *reißerische* Überschrift verspricht viel mehr als der Text. | The sensationalist headline promises far more than the text.
r Klickköder,Klickköder = clickbait | Solche *Klickköder* schaden dem Ruf des Mediums. | Such clickbait harms the outlet's reputation. | Klick·köder=click·bait
r Aufmacher,Aufmacher = lead story | Der *Aufmacher* behandelt heute die Energiepreise. | Today's lead story covers energy prices.
e Bildunterschrift,Bildunterschriften = photo caption | Erst die *Bildunterschrift* nennt Ort und Datum. | Only the photo caption names place and date. | Bild·unterschrift=image·caption
die indirekte Rede = indirect speech | Für Aussagen Dritter nutzt die Presse *die indirekte Rede*. | For third-party statements the press uses indirect speech. | @the indirect speech~Uses Konjunktiv I to distance the reporter from claims.
wie es heißt = allegedly or reportedly | Das Gesetz soll bald kommen, *wie es heißt*. | The law is supposed to come soon, reportedly. | @as it is-called~Common newspaper phrase signaling unverified information.
laut Angaben = according to statements | *Laut Angaben* der Stadt bleibt die Brücke gesperrt. | According to city statements the bridge remains closed. | @according-to statements~Standard headline attribution formula.
r Korrespondent,Korrespondenten = correspondent | Unser *Korrespondent* berichtet direkt aus Brüssel. | Our correspondent reports directly from Brussels.
r Chefredakteur,Chefredakteure = editor-in-chief | Der *Chefredakteur* entschuldigte sich öffentlich. | The editor-in-chief apologized publicly. | Chef·redakteur=chief·editor
e Kolumne,Kolumnen = newspaper column | Ihre *Kolumne* verbindet Witz mit scharfer Beobachtung. | Her column combines wit with sharp observation.
r Leitartikel,Leitartikel = editorial or lead article | Der *Leitartikel* bezieht klar Position zur Debatte. | The editorial takes a clear stance on the debate. | Leit·artikel=guiding·article
e Reportage,Reportagen = feature report | Die lange *Reportage* gibt Betroffenen eine Stimme. | The long feature report gives those affected a voice.
e Gegendarstellung,Gegendarstellungen = right of reply or rebuttal | Der Anwalt verlangte sofort eine *Gegendarstellung*. | The lawyer immediately demanded a formal rebuttal. | Gegen·darstellung=counter·account
dementieren = to officially deny | Der Sprecher musste das Gerücht klar *dementieren*. | The spokesperson had to clearly deny the rumor.
verzerren = to distort | Eine Überschrift darf die Fakten nicht *verzerren*. | A headline must not distort the facts.
# Newspaper language, satire, and media ethics | C1
e Glosse,Glossen = wry short column ~ sharp humorous commentary piece | Die *Glosse* auf Seite eins bringt es trocken auf den Punkt. | The wry short column on page one puts it dryly.
e Satire,Satiren = satire | Gute *Satire* legt Widersprüche ohne Belehrung offen. | Good satire exposes contradictions without lecturing.
e Polemik,Polemiken = polemic | Der Beitrag kippt von Analyse in scharfe *Polemik*. | The piece tips from analysis into sharp polemic.
bissig = biting or caustic | Ihr Kommentar fällt diesmal ungewohnt *bissig* aus. | Her commentary turns out unusually biting this time.
entlarvend = revealing or exposing | Das Zitat wirkt im Rückblick geradezu *entlarvend*. | In hindsight the quote seems downright revealing.
s Feuilleton,Feuilletons = arts and culture section ~ classic German newspaper desk | Im *Feuilleton* wird erbittert über Stil gestritten. | In the culture pages people argue fiercely over style.
s Ressort,Ressorts = editorial desk or department | Sie leitet seit drei Jahren das *Ressort* Politik. | She has headed the politics desk for three years.
e Anmoderation,Anmoderationen = presenter's lead-in | Die knappe *Anmoderation* setzt den richtigen Ton. | The brisk lead-in sets the right tone. | An·moderation=on·moderation
e Abmoderation,Abmoderationen = presenter's sign-off | In der *Abmoderation* dankt er dem Team im Studio. | In the sign-off he thanks the team in the studio. | Ab·moderation=off·moderation
r Korrekturhinweis,Korrekturhinweise = correction note | Ein transparenter *Korrekturhinweis* stärkt das Vertrauen. | A transparent correction note strengthens trust. | Korrektur·hinweis=correction·notice
r Presserat,- = press council ~ voluntary German media watchdog | Der *Presserat* prüft Beschwerden über schlechten Journalismus. | The Press Council reviews complaints about poor journalism. | Presse·rat=press·council
r Pressekodex,- = press code of ethics | Der *Pressekodex* verlangt Achtung vor der Menschenwürde. | The Press Code requires respect for human dignity. | Presse·kodex=press·code
e Rüge,Rügen = formal reprimand | Das Blatt erhielt eine öffentliche *Rüge*. | The paper received a public reprimand.
e Sorgfaltspflicht,Sorgfaltspflichten = duty of care | Journalisten verletzen oft die *Sorgfaltspflicht* unter Zeitdruck. | Journalists often breach the duty of care under time pressure. | Sorgfalts·pflicht=diligence·duty
r Quellenschutz,- = protection of sources | Ohne *Quellenschutz* würden viele Missstände verborgen bleiben. | Without source protection many abuses would stay hidden. | Quellen·schutz=source·protection
r Whistleblower,Whistleblower = whistleblower | Ein *Whistleblower* übergab der Redaktion die Akten. | A whistleblower handed the files to the newsroom.
e Verdachtsberichterstattung,- = suspicion-based reporting | *Verdachtsberichterstattung* verlangt besondere Zurückhaltung. | Suspicion-based reporting demands particular restraint. | Verdachts·berichterstattung=suspicion·reporting
e Unschuldsvermutung,- = presumption of innocence | Bis zum Urteil gilt streng die *Unschuldsvermutung*. | Until the verdict the presumption of innocence strictly applies. | Unschulds·vermutung=innocence·presumption
s Persönlichkeitsrecht,Persönlichkeitsrechte = right to privacy and personality | Die Fotos verletzten das *Persönlichkeitsrecht* der Familie. | The photos violated the family's privacy rights. | Persönlichkeits·recht=personality·right
e Verleumdung,Verleumdungen = slander or defamation | Eine bewusste Lüge erfüllt den Tatbestand der *Verleumdung*. | A deliberate lie meets the offense of defamation.
die üble Nachrede = defamation ~ spreading unproven harmful claims | *Die üble Nachrede* bleibt auch im Netz strafbar. | Defamation remains punishable online as well. | @the bad after-talk~Legal term for spreading unproven claims damaging reputation.
e Faktentreue,- = factual accuracy | *Faktentreue* wiegt mehr als das erste Posting. | Factual accuracy weighs more than the first post. | Fakten·treue=fact·faithfulness
öffentlich-rechtlich = public-service ~ of broadcasters | *Öffentlich-rechtliche* Sender sind staatsfern organisiert. | Public-service broadcasters are organized independently of the state. | öffentlich-·rechtlich=public·legal
r Rundfunkbeitrag,Rundfunkbeiträge = broadcasting fee | Haushalte finanzieren den Service über den *Rundfunkbeitrag*. | Households finance the service via the broadcasting fee. | Rundfunk·beitrag=broadcast·fee
e Staatsferne,- = independence from the state | Das Prinzip der *Staatsferne* schützt die Berichterstattung. | The principle of state independence protects reporting. | Staats·ferne=state·distance
e Grundversorgung,- = basic public broadcasting provision | Zur *Grundversorgung* gehören Nachrichten, Kultur und Bildung. | Basic provision includes news, culture, and education. | Grund·versorgung=basic·supply
r Meinungspluralismus,- = pluralism of opinion | *Meinungspluralismus* lebt von echten Gegenpositionen. | Pluralism of opinion thrives on genuine counter-positions. | Meinungs·pluralismus=opinion·pluralism
r Meinungskorridor,Meinungskorridore = corridor of acceptable opinion | Manche klagen über einen engeren *Meinungskorridor*. | Some complain about a narrower corridor of opinion. | Meinungs·korridor=opinion·corridor
s Framing,- = framing | Schon ein Wort verrät ein subtiles *Framing*. | Even a single word reveals subtle framing.
e Deutungsmacht,- = power to shape interpretation | Wer die Begriffe prägt, gewinnt oft *Deutungsmacht*. | Whoever coins the terms often gains interpretive power. | Deutungs·macht=interpretation·power
e Aufmerksamkeitsökonomie,- = attention economy | Die *Aufmerksamkeitsökonomie* belohnt laute Zuspitzung. | The attention economy rewards loud exaggeration. | Aufmerksamkeits·ökonomie=attention·economy
r Investigativjournalismus,- = investigative journalism | *Investigativjournalismus* braucht Zeit, Geld und Ausdauer. | Investigative journalism needs time, money, and endurance. | Investigativ·journalismus=investigative·journalism
// PLACE: feelings
# Basic feelings and how you are | A1
froh = glad | Ich bin *froh*, dass du da bist. | I'm glad you're here.
schade = a pity, a shame | *Schade*, dass du schon gehst. | It's a pity you're leaving already. | schade=harm~From Schaden, harm: a harm that nobody can help.
schläfrig = sleepy | Nach dem Mittagessen bin ich oft *schläfrig*. | After lunch I am often sleepy.
durstig = thirsty | Hast du Wasser? Ich bin sehr *durstig*. | Do you have water? I am very thirsty.
munter = cheerful and awake | Heute Morgen sind alle Kinder schon *munter*. | This morning all the children are already bright and awake.
ausgeruht = well rested | Nach acht Stunden Schlaf bin ich endlich *ausgeruht*. | After eight hours of sleep I am finally well rested. | aus·geruht=out·rested
ärgerlich = annoyed or annoying | Das späte Telefonat war wirklich *ärgerlich*. | The late phone call was really annoying.
ungeduldig = impatient | Vor der Tür wartet mein Bruder schon *ungeduldig*. | In front of the door my brother is already waiting impatiently. | un·geduldig=im·patient
unangenehm = unpleasant | Der kalte Regen im Gesicht ist *unangenehm*. | The cold rain on my face is unpleasant. | un·angenehm=un·pleasant
freudig = joyful | Sie öffnet den Brief mit einem *freudigen* Lächeln. | She opens the letter with a joyful smile.
hoffnungsvoll = hopeful | Trotz des Regens bleibt sie *hoffnungsvoll*. | Despite the rain she stays hopeful. | hoffnungs·voll=hope·full
unruhig = restless | Vor der Probe ist das ganze Team *unruhig*. | Before the rehearsal the whole team is restless. | un·ruhig=un·calm
übel = nauseous ~ mir ist übel | Mir ist von dem Bus leider etwas *übel*. | Unfortunately I feel a bit nauseous from the bus.
elend = miserable | Mit Fieber fühle ich mich einfach *elend*. | With a fever I just feel miserable.
gute Laune = good mood | Musik am Morgen macht sofort *gute Laune*. | Music in the morning immediately puts you in a good mood. | @good mood~Very common everyday expression with haben or machen.
schlechte Laune = bad mood | Ohne Kaffee hat er morgens *schlechte Laune*. | Without coffee he is in a bad mood in the morning. | @bad mood~Opposite of gute Laune; pairs naturally with haben.
e Furcht,- = fear | *Furcht* vor Fehlern macht die Stimme leise. | Fear of mistakes makes the voice quiet.
e Panik,- = panic | Keine *Panik*, wir haben noch zehn Minuten. | No panic, we still have ten minutes.
r Schreck,- = fright | Was für ein *Schreck* in der dunklen Küche! | What a fright in the dark kitchen!
r Schock,Schocks = shock | Nach der Nachricht stand sie noch unter *Schock*. | After the news she was still in shock.
r Ekel,- = disgust | Beim kalten Fisch zeigt er offen *Ekel*. | At the cold fish he openly shows disgust.
p Tränen,- = tears | Vor Lachen stehen mir *Tränen* in den Augen. | From laughing I have tears in my eyes.
e Traurigkeit,- = sadness | Die leise *Traurigkeit* steht ihr im Gesicht. | The quiet sadness shows on her face.
freuen = to make happy | Das kleine Geschenk wird ihn sicher *freuen*. | The small gift will surely make him happy.
sich sorgen = to worry | Du musst dich nicht um mich *sorgen*. | You do not need to worry about me.
grinsen = to grin | Die Schwester muss auf der Bühne plötzlich *grinsen*. | The sister suddenly has to grin on stage.
staunen = to be amazed | Die Kinder *staunen* über den großen Vorhang. | The children are amazed at the big curtain.
entspannen = to relax | Nach dem Theater wollen wir einfach *entspannen*. | After the theater we just want to relax.
wie geht es dir = how are you | Hallo Anna, *wie geht es dir* heute? | Hello Anna, how are you today? | @how goes it to-you~Informal everyday greeting with dative dir.
mir geht es gut = I am doing well | Danke, *mir geht es gut* und dir? | Thanks, I am doing well, and you? | @to-me goes it good~Standard reply using dative mir.
mir geht es schlecht = I am doing badly | Es tut mir leid, *mir geht es schlecht*. | I am sorry, I am doing badly. | @to-me goes it bad~Honest answer when you feel sick or sad.
ich habe Angst = I am afraid | Es ist dunkel, und *ich habe Angst*. | It is dark, and I am afraid. | @I have fear~German says have fear rather than be afraid.
# Nuanced character, tension, and hidden feelings | B2
empathisch = empathetic | Sie hört wirklich *empathisch* zu, ohne zu urteilen. | She listens truly empathetically without judging.
feinfühlig = sensitive and tactful | Für die Rolle braucht man eine *feinfühlige* Stimme. | For the role you need a sensitive voice. | fein·fühlig=fine·feeling
aufbrausend = quick-tempered | Im Streit reagiert ihr Onkel oft *aufbrausend*. | In an argument her uncle often reacts with a quick temper.
jähzornig = hot-tempered | Ein *jähzorniger* Chef verdirbt schnell das Klima. | A hot-tempered boss quickly ruins the atmosphere. | jäh·zornig=sudden·angry
verkrampft = tense or uptight | Auf der Bühne wirkt sein Lachen etwas *verkrampft*. | On stage his laugh seems a bit tense.
verbissen = dogged or grimly determined | Er probte die Szene fast *verbissen*. | He rehearsed the scene almost grimly.
distanziert = aloof or detached | Nach der Pause wirkte sein Ton plötzlich *distanziert*. | After the break his tone suddenly seemed aloof.
unnahbar = unapproachable | Hinter ihrer Rolle bleibt die Schauspielerin *unnahbar*. | Behind her role the actress remains unapproachable. | un·nahbar=un·approachable
zugeknöpft = tight-lipped or reserved | Bei persönlichen Fragen gibt er sich *zugeknöpft*. | With personal questions he acts tight-lipped. | zu·geknöpft=buttoned·up
wankelmütig = fickle | In wichtigen Momenten zeigt er sich leider *wankelmütig*. | In important moments he unfortunately shows himself fickle. | wankel·mütig=waver·minded
nachsichtig = lenient or indulgent | Sie war erstaunlich *nachsichtig* mit seinem Fehler. | She was surprisingly forgiving of his mistake. | nach·sichtig=after·seeing
eigensinnig = headstrong or stubborn | Das Kind ist klug, aber manchmal recht *eigensinnig*. | The child is clever, yet sometimes quite headstrong. | eigen·sinnig=own·minded
e Anspannung,Anspannungen = tension | Vor der Premiere steigt die *Anspannung* im Saal. | Before the premiere the tension rises in the hall. | An·spannung=on·tension
beklommen = uneasy or anxious | Im leeren Treppenhaus wurde mir plötzlich *beklommen*. | In the empty stairwell I suddenly felt uneasy.
bedrückend = oppressive | Die Stille nach dem Streit war wirklich *bedrückend*. | The silence after the argument was truly oppressive.
e Erlösung,Erlösungen = relief or release | Das Lachen im Publikum wirkte wie eine *Erlösung*. | The laughter in the audience felt like a relief.
befreit = relieved and freed | Nach dem Geständnis atmete er *befreit* aus. | After the confession he breathed out relieved.
r Nervenkitzel,- = thrill | Genau dieser *Nervenkitzel* zieht viele ans Theater. | Precisely this thrill draws many people to the theater. | Nerven·kitzel=nerve·tickle
e Seelenruhe,- = peace of mind | Mit erstaunlicher *Seelenruhe* nahm sie ihre Maske ab. | With astonishing calm she took off her mask. | Seelen·ruhe=soul·calm
r Zuspruch,- = encouragement | Sein ruhiger *Zuspruch* nahm ihr sofort die Angst. | His calm encouragement immediately took away her fear. | Zu·spruch=to·speech
überspielen = to mask or gloss over | Mit Witzen will er seine Angst nur *überspielen*. | With jokes he only wants to mask his fear. | über·spielen=over·play
verbergen = to conceal | Hinter dem Lächeln lässt sich Trauer leicht *verbergen*. | Behind a smile grief can easily be concealed.
vorspielen = to pretend or put on an act | Du musst mir wirklich keine Ruhe *vorspielen*. | You really do not have to pretend calm for me. | vor·spielen=before·play
heucheln = to feign or be hypocritical | Höfliches Nicken kann manchmal auch Interesse *heucheln*. | Polite nodding can sometimes also feign interest.
vortäuschen = to fake | Er versuchte, eine sichere Haltung zu *vortäuschen*. | He tried to fake a confident posture. | vor·täuschen=before·deceive
durchschauen = to see through | Ihre Schwester kann diese Maske sofort *durchschauen*. | Her sister can see right through this mask. | durch·schauen=through·look
e Verlegenheit,Verlegenheiten = embarrassment | Aus *Verlegenheit* starrte er auf den Boden. | Out of embarrassment he stared at the floor.
s Schuldgefühl,Schuldgefühle = feeling of guilt | Das leise *Schuldgefühl* ließ ihn kaum schlafen. | The quiet feeling of guilt hardly let him sleep. | Schuld·gefühl=guilt·feeling
p Gewissensbisse,- = pangs of conscience | Später plagten ihn heftige *Gewissensbisse*. | Later intense pangs of conscience tormented him. | Gewissens·bisse=conscience·bites
e Gemütslage,Gemütslagen = emotional state | Das Wetter spiegelt genau seine *Gemütslage*. | The weather mirrors his emotional state exactly. | Gemüts·lage=mind·state
r Seufzer,Seufzer = sigh | Mit einem tiefen *Seufzer* setzte sie sich ans Fenster. | With a deep sigh she sat down by the window.
# Shades of emotion, untranslatable words, and pathos | C1
e Schwermut,- = heavy melancholy | Über dem letzten Akt liegt eine stille *Schwermut*. | Over the final act lies a quiet melancholy. | Schwer·mut=heavy·spirit
e Wehmut,- = bittersweet nostalgia | Mit leiser *Wehmut* blickt sie auf den leeren Saal. | With quiet wistfulness she looks at the empty hall. | Weh·mut=ache·spirit
wehmütig = wistful | Das Lied klingt zugleich *wehmütig* und zart. | The song sounds wistful and tender at once. | weh·mütig=ache·spirited
e Zerrissenheit,- = inner turmoil | Das Stück zeigt menschliche *Zerrissenheit* ohne Trost. | The play shows human inner turmoil without comfort.
ambivalent = ambivalent | Ihre Gefühle bleiben nach dem Gespräch *ambivalent*. | Her feelings remain ambivalent after the conversation.
hin- und hergerissen = torn between two options | Zwischen Stolz und Zweifel wirkt sie *hin- und hergerissen*. | Between pride and doubt she seems torn. | @thither- and torn-hither~Idiomatic picture of being pulled in two directions.
e Ernüchterung,- = disillusionment | Nach dem Jubel setzte rasche *Ernüchterung* ein. | After the cheers swift disillusionment set in.
e Resignation,- = resignation | In seinem Lachen schwingt schon *Resignation* mit. | In his laugh resignation already resonates.
e Ohnmacht,- = powerlessness | Wut schlägt oft in bittere *Ohnmacht* um. | Anger often turns into bitter powerlessness. | Ohn·macht=without·power
e Euphorie,- = euphoria | Die anfängliche *Euphorie* verflog bereits am Morgen. | The initial euphoria evaporated already in the morning.
r Überschwang,- = exuberance | Im *Überschwang* versprach er weit mehr als möglich. | In his exuberance he promised far more than possible. | Über·schwang=over·swing
e Inbrunst,- = fervor | Mit tiefer *Inbrunst* sprach er den letzten Monolog. | With deep fervor he spoke the final monologue.
e Wanderlust,- = wanderlust ~ strong urge to travel and explore | Im Frühling packt mich jedes Jahr die *Wanderlust*. | Every spring wanderlust grips me. | Wander·lust=wandering·desire
e Fremdscham,- = vicarious embarrassment | Die peinliche Rede löste im Saal pure *Fremdscham* aus. | The embarrassing speech triggered pure secondhand embarrassment. | Fremd·scham=foreign·shame
s Gemüt,Gemüter = mind or temperament ~ untranslatable blend of heart and mood | Er hat ein ruhiges, aber tiefes *Gemüt*. | He has a calm yet deep temperament.
e Betroffenheit,- = dismay or quiet shock | Die Nachricht löste im Ensemble stille *Betroffenheit* aus. | The news triggered quiet dismay in the ensemble.
e Erschütterung,- = deep shock or agitation | Man spürte die *Erschütterung* selbst in der Stille. | You could feel the shock even in the silence.
s Pathos,- = pathos ~ grand elevated emotion | Zu viel *Pathos* nimmt dem Drama seine Wahrheit. | Too much pathos strips the drama of its truth.
pathetisch = overly dramatic or solemn | Der Schluss klang leider etwas *pathetisch*. | The ending unfortunately sounded somewhat overly dramatic.
rührselig = sentimental or mawkish | Diese *rührselige* Musik wirkt schnell übertrieben. | This mawkish music quickly seems overdone. | rühr·selig=touch·blissful
melodramatisch = melodramatic | Ihr Abgang fiel erstaunlich *melodramatisch* aus. | Her exit turned out remarkably melodramatic.
theatralisch = theatrical | Mit einer *theatralischen* Geste nahm er Abschied. | With a theatrical gesture he took his leave.
aufgesetzt = forced or put-on | Sein Lächeln wirkt in dieser Szene völlig *aufgesetzt*. | His smile feels completely put-on in this scene. | auf·gesetzt=put·on
gekünstelt = artificial or affected | Die ganze Aussprache klang leider *gekünstelt*. | The whole delivery unfortunately sounded artificial.
affektiert = affected or pretentious | Diese *affektierte* Stimme passt nicht zur Figur. | This affected voice does not suit the character.
unverstellt = genuine and undisguised | Endlich zeigt sie eine *unverstellte* Regung. | At last she shows an undisguised emotion. | un·verstellt=un·disguised
ergreifend = deeply moving | Der stille Abschied blieb lange *ergreifend*. | The quiet farewell remained deeply moving.
r Groll,- = grudge or lingering resentment | Ein alter *Groll* frisst im Verborgenen weiter. | An old grudge keeps eating away in secret.
e Missgunst,- = begrudging envy | Aus bloßer *Missgunst* verweigerte er den Applaus. | Out of sheer begrudging envy he withheld applause. | Miss·gunst=ill·favor
e Häme,- = gloating malice | Ihre *Häme* traf ihn stärker als die Kritik. | Her gloating malice hit him harder than the criticism.
r Zynismus,- = cynicism | Hinter seinem *Zynismus* steckt oft Verletzlichkeit. | Behind his cynicism often hides vulnerability.
e Verachtung,- = contempt | In diesem Blick lag offene *Verachtung*. | In that look lay open contempt.
`);

addWordPack(`
// === Batch B11 ===
// PLACE: cases
# Post office and parcels | A2
s Päckchen,Päckchen = small parcel ~ lighter than a Paket | Das kleine *Päckchen* kostet weniger als ein Paket. | The small parcel costs less than a package. | Päck·chen=pack·little
s Porto,- = postage | Wie hoch ist das *Porto* nach Österreich? | How much is the postage to Austria?
r Briefumschlag,Briefumschläge = envelope | Schreib die Adresse bitte auf den *Briefumschlag*. | Please write the address on the envelope. | Brief·umschlag=letter·cover
r Briefschlitz,Briefschlitze = letter slot | Der Postbote wirft den Brief in den *Briefschlitz*. | The postman drops the letter through the letter slot. | Brief·schlitz=letter·slot
s Postfach,Postfächer = P.O. box | Die Firma holt ihre Briefe aus dem *Postfach*. | The company picks up its letters from the P.O. box. | Post·fach=mail·compartment
e Postfiliale,Postfilialen = post office branch | Die *Postfiliale* macht heute um achtzehn Uhr zu. | The post office branch closes at six p.m. today. | Post·filiale=mail·branch
r Postschalter,Postschalter = post office counter | Am *Postschalter* stehen heute drei Leute vor mir. | Three people are ahead of me at the post counter today. | Post·schalter=mail·counter
e Paketmarke,Paketmarken = parcel stamp ~ prepaid shipping label | Ich klebe die *Paketmarke* direkt auf den Karton. | I stick the parcel stamp right onto the box. | Paket·marke=parcel·stamp
r Paketschein,Paketscheine = parcel slip | Füll bitte den *Paketschein* für den Versand aus. | Please fill out the parcel slip for shipping. | Paket·schein=parcel·slip
r Abholschein,Abholscheine = collection slip | Ohne den *Abholschein* bekomme ich das Paket nicht. | Without the collection slip I cannot get the parcel. | Abhol·schein=pickup·slip
e Benachrichtigungskarte,Benachrichtigungskarten = delivery notice card | Im Briefkasten liegt eine *Benachrichtigungskarte* der Post. | There is a delivery notice card from the post in the mailbox. | Benachrichtigungs·karte=notification·card
e Rücksendung,Rücksendungen = return shipment | Die *Rücksendung* der Schuhe ist diesmal kostenlos. | The return shipment of the shoes is free this time. | Rück·sendung=back·shipment
e Sendungsnummer,Sendungsnummern = tracking number | Mit der *Sendungsnummer* findest du dein Paket online. | With the tracking number you find your parcel online. | Sendungs·nummer=shipment·number
r Adressaufkleber,Adressaufkleber = address label | Der *Adressaufkleber* klebt sauber oben auf dem Karton. | The address label is stuck neatly on top of the box. | Adress·aufkleber=address·sticker
s Zollformular,Zollformulare = customs form | Für die Schweiz brauchen wir ein *Zollformular*. | For Switzerland we need a customs form. | Zoll·formular=customs·form
r Poststempel,Poststempel = postmark | Auf dem Umschlag sieht man noch den *Poststempel*. | You can still see the postmark on the envelope. | Post·stempel=mail·stamp
r Paketshop,Paketshops = parcel shop ~ pickup point in a kiosk or store | Mein Paket wartet jetzt im *Paketshop* um die Ecke. | My parcel is waiting now at the parcel shop around the corner. | Paket·shop=parcel·shop
r Standardbrief,Standardbriefe = standard letter | Für einen *Standardbrief* reicht eine kleine Marke. | One small stamp is enough for a standard letter. | Standard·brief=standard·letter
s Packpapier,- = wrapping paper ~ brown kraft paper for parcels | Ich wickle das Buch sorgfältig in *Packpapier*. | I carefully wrap the book in brown wrapping paper. | Pack·papier=packing·paper
e Luftpolsterfolie,Luftpolsterfolien = bubble wrap | Schütze die Tasse bitte mit *Luftpolsterfolie*! | Please protect the cup with bubble wrap! | Luftpolster·folie=air-cushion·film
e Briefwaage,Briefwaagen = letter scale | Die *Briefwaage* zeigt genau fünfzig Gramm an. | The letter scale shows exactly fifty grams. | Brief·waage=letter·scale
e Leerung,Leerungen = mailbox collection ~ time when a letterbox is emptied | Die nächste *Leerung* ist heute um siebzehn Uhr. | The next mailbox collection is today at five p.m.
r Versand,- = shipping ~ dispatch | Der *Versand* innerhalb Deutschlands dauert zwei Tage. | Shipping within Germany takes two days.
frankieren = to stamp ~ apply postage | Vergiss nicht, den Brief richtig zu *frankieren*! | Do not forget to stamp the letter properly!
verschicken = to send off ~ mail something | Ich will das Geschenk heute noch *verschicken*. | I still want to send off the gift today. | ver·schicken=away·send
beschriften = to label ~ write an address on | Bitte *beschriften* Sie das Paket gut lesbar. | Please label the parcel clearly. | be·schriften=on·write
zukleben = to tape shut | Wir müssen den Karton noch fest *zukleben*. | We still have to tape the box shut tightly. | zu·kleben=shut·glue
aushändigen = to hand over ~ formal delivery to recipient | Der Bote darf den Brief nur mir *aushändigen*. | The carrier may only hand the letter over to me. | aus·händigen=out·hand
per Post = by mail ~ dative fixed phrase | Der Vertrag kommt morgen sicher *per Post* an. | The contract arrives safely by mail tomorrow. | @by mail~Fixed phrase for sending something through the postal service.
an den Empfänger = to the recipient ~ accusative direction | Die Post liefert das Paket *an den Empfänger*. | The post delivers the parcel to the recipient. | @to the-acc recipient~Accusative marks the target receiving the parcel.
vom Absender = from the sender ~ dative origin | Die Adresse *vom Absender* steht oben links. | The address from the sender is in the top left. | @from-the-dat sender~Short for von dem Absender using dative after von.
dem Postboten = to the postman ~ dative receiver | Ich gebe das schwere Paket *dem Postboten*. | I hand the heavy parcel to the postman. | @the-dat postman-dat~Dative marks the person receiving something plus weak-noun ending -n.
// PLACE: clock
# Fractions, years, and everyday statistics | B1
ein Drittel = one third | Fast *ein Drittel* der Gäste kommt mit dem Zug. | Almost one third of the guests arrive by train. | @one third~Fractions above half are neuter nouns formed with -tel.
drei Viertel = three quarters | Etwa *drei Viertel* der Plätze sind schon besetzt. | About three quarters of the seats are already taken. | @three quarters~Very common for time, amounts, and survey results.
ein Fünftel = one fifth | Nur *ein Fünftel* der Befragten kannte den Plan. | Only one fifth of those surveyed knew the plan. | @one fifth~Used in news and everyday estimates.
ein Zehntel = one tenth | Das ist nur *ein Zehntel* der gesamten Kosten. | That is only one tenth of the total costs. | @one tenth~Literally one tenth part.
anderthalb = one and a half ~ also eineinhalb | Wir haben *anderthalb* Stunden auf den Bus gewartet. | We waited one and a half hours for the bus.
r Anteil,Anteile = share ~ proportion | Der *Anteil* an Fahrrädern steigt jedes Jahr. | The share of bicycles rises every year. | An·teil=on·part
r Bruchteil,Bruchteile = fraction ~ tiny part | Die Reparatur dauert nur einen *Bruchteil* der Zeit. | The repair takes only a fraction of the time. | Bruch·teil=break·part
jeder Dritte = one in three ~ literally every third person | *Jeder Dritte* in der Stadt kauft hier Brot. | One in three people in the city buys bread here. | @every third~Natural spoken German for one third of people.
s Jahrtausend,Jahrtausende = millennium | Diese Brücke steht fast ein halbes *Jahrtausend* dort. | This bridge has stood there for almost half a millennium. | Jahr·tausend=year·thousand
s Halbjahr,Halbjahre = half-year ~ six months | Im ersten *Halbjahr* hatten wir viel Regen. | In the first half of the year we had a lot of rain. | Halb·jahr=half·year
s Quartal,Quartale = quarter ~ three-month period | Die Miete zahlen wir am Ende jedes *Quartals*. | We pay the rent at the end of each quarter.
s Schaltjahr,Schaltjahre = leap year | In einem *Schaltjahr* hat der Februar neunundzwanzig Tage. | In a leap year February has twenty-nine days. | Schalt·jahr=switch·year
s Lebensjahr,Lebensjahre = year of life ~ age in formal phrasing | Ab dem achtzehnten *Lebensjahr* darf man hier wählen. | From the age of eighteen you may vote here. | Lebens·jahr=life·year
r Zeitraum,Zeiträume = time period | In diesem kurzen *Zeitraum* ist viel passiert. | A lot happened in this short time period. | Zeit·raum=time·space
r Prozentsatz,Prozentsätze = percentage rate | Der *Prozentsatz* liegt dieses Jahr bei zwölf Prozent. | The percentage rate is at twelve percent this year. | Prozent·satz=percent·rate
r Mittelwert,Mittelwerte = average value ~ mean | Der *Mittelwert* aller Noten war diesmal recht gut. | The average value of all grades was quite good this time. | Mittel·wert=middle·value
r Höchstwert,Höchstwerte = peak value ~ record high | Die Temperatur erreichte gestern einen neuen *Höchstwert*. | The temperature reached a new peak yesterday. | Höchst·wert=highest·value
r Tiefstwert,Tiefstwerte = lowest value ~ record low | Nachts fällt die Temperatur auf den *Tiefstwert*. | At night the temperature drops to the lowest value. | Tiefst·wert=lowest·value
e Schätzung,Schätzungen = estimate | Nach einer groben *Schätzung* kommen rund hundert Gäste. | According to a rough estimate about a hundred guests are coming.
s Diagramm,Diagramme = chart ~ diagram | Das *Diagramm* zeigt die Preise seit Januar. | The chart shows the prices since January.
e Zunahme,Zunahmen = increase | Wir sehen eine deutliche *Zunahme* bei jungen Mitgliedern. | We see a clear increase among young members. | Zu·nahme=toward·taking
e Schwankung,Schwankungen = fluctuation | Eine leichte *Schwankung* beim Preis ist ganz normal. | A slight fluctuation in price is completely normal.
annähernd = approximately ~ more precise than etwa | Wir haben *annähernd* fünfzig Euro gespart. | We saved approximately fifty euros.
circa = roughly ~ often abbreviated ca. | Die Fahrt dauert *circa* eine halbe Stunde. | The trip takes roughly half an hour.
exakt = exact | Ich brauche die *exakte* Uhrzeit für den Termin. | I need the exact time for the appointment.
punktgenau = right on the dot | Die Bahn traf heute *punktgenau* in Köln ein. | The train arrived in Cologne right on the dot today. | punkt·genau=point·exact
im Schnitt = on average ~ casual everyday phrase | *Im Schnitt* lese ich zwei Bücher pro Monat. | On average I read two books per month. | @in-the cut~Everyday shortening of im Durchschnitt.
knapp unter = just under | Der Preis liegt *knapp unter* zwanzig Euro. | The price is just under twenty euros. | @tightly under~Used for rough figures just below a round number.
knapp über = just over | Das Paket wiegt *knapp über* zwei Kilo. | The parcel weighs just over two kilos. | @tightly over~Used for rough figures just above a round number.
aufrunden = to round up | Können wir die Rechnung auf zehn Euro *aufrunden*? | Can we round the bill up to ten euros? | auf·runden=up·round
abrunden = to round down | Wir können den Betrag ruhig etwas *abrunden*. | We can go ahead and round the amount down a bit. | ab·runden=down·round
verdoppeln = to double | Die Zahl der Besucher wird sich bald *verdoppeln*. | The number of visitors will soon double. | ver·doppeln=make·double
// PLACE: paint
# Comparisons and everyday qualities | A2
bereit = ready, willing | Ich bin *bereit*, dir zu helfen. | I'm willing to help you.
aktiv = active | Meine Oma ist noch sehr *aktiv*. | My grandma is still very active.
angenehm = pleasant | Das Wasser ist *angenehm* warm. | The water is pleasantly warm. | an·genehm=on·takeable~From annehmen, to accept: something you gladly take.
häufig = frequent, often | Das passiert ziemlich *häufig*. | That happens quite often. | häuf·ig=heap·-y~It comes in heaps.
schlimm = bad, serious | Ist es sehr *schlimm*? | Is it very bad?
unterschiedlich = different, varying | Wir sind sehr *unterschiedlich*. | We are very different. | unter·schied·lich=apart·parted·-ly
unbekannt = unknown | Die Nummer ist mir *unbekannt*. | I don't know that number. | un·bekannt=un·known
unbedingt = definitely, at all costs | Den Film musst du *unbedingt* sehen! | You absolutely have to see that film! | un·bedingt=un·conditioned~With no conditions attached.
männlich = male, masculine | Ist das Wort *männlich* oder weiblich? | Is the word masculine or feminine? | männ·lich=man·-ly
weiblich = female, feminine | Die meisten Kunden sind *weiblich*. | Most customers are female. | weib·lich=wife·-ly~Weib is the old word for woman, the cousin of "wife".
positiv = positive | Versuch, *positiv* zu denken. | Try to think positively.
negativ = negative | Sei nicht immer so *negativ*. | Don't always be so negative.
extra = extra, on purpose | Das hab ich nicht *extra* gemacht! | I didn't do that on purpose!
schwierig = difficult | Die Frage war echt *schwierig*. | The question was really difficult.
anders = different, differently | Heute ist alles *anders*. | Everything is different today.
passend = suitable, matching | Ich suche ein *passendes* Geschenk. | I'm looking for a suitable present. | pass·end=fit·-ing
genauso gut = just as good | Dein Kuchen schmeckt *genauso gut* wie meiner. | Your cake tastes just as good as mine. | @just-as good~Used with wie to show two things are equal.
anders als = different from | Heute ist das Wetter *anders als* gestern. | Today the weather is different from yesterday. | @different than~German always uses als after anders, never wie.
am meisten = most ~ superlative of viel | Welche Farbe magst du *am meisten*? | Which color do you like the most? | @at-the most~Superlative adverb for liking or having the most.
am wenigsten = least ~ superlative of wenig | Diese Aufgabe gefällt mir *am wenigsten*. | I like this task the least. | @at-the least~Superlative adverb for the smallest amount.
größer = bigger ~ comparative of groß | Unsere neue Küche ist deutlich *größer*. | Our new kitchen is clearly bigger.
teurer = more expensive ~ comparative of teuer | Die Wohnung im Zentrum ist viel *teurer*. | The flat in the center is much more expensive.
unordentlich = messy ~ untidy | Nach dem Umzug ist mein Zimmer noch *unordentlich*. | After the move my room is still messy. | un·ordentlich=un·tidy
unbequem = uncomfortable | Dieser alte Stuhl im Café ist ziemlich *unbequem*. | This old chair in the café is pretty uncomfortable. | un·bequem=un·comfortable
sinnvoll = sensible ~ meaningful | Eine kleine Pause ist jetzt wirklich *sinnvoll*. | A short break is really sensible right now. | sinn·voll=sense·full
undeutlich = unclear ~ hard to read or hear | Die Schrift auf dem Zettel ist leider *undeutlich*. | The writing on the note is unfortunately unclear. | un·deutlich=un·clear
geschickt = skillful ~ handy | Mein Bruder ist mit Holz sehr *geschickt*. | My brother is very handy with wood.
ungeschickt = clumsy ~ awkward | Beim Malen bin ich leider etwas *ungeschickt*. | When painting I am unfortunately a bit clumsy. | un·geschickt=un·skillful
entspannend = relaxing | Ein Spaziergang am Fluss ist sehr *entspannend*. | A walk by the river is very relaxing.
unfreundlich = unfriendly | Der Ton am Telefon war heute leider *unfreundlich*. | The tone on the phone was unfortunately unfriendly today. | un·freundlich=un·friendly
mittelgroß = medium-sized | Wir suchen einen *mittelgroßen* Tisch für den Balkon. | We are looking for a medium-sized table for the balcony. | mittel·groß=middle·big
// PLACE: sew
# Joining clauses and sequence words | B1
zwar ... aber = admittedly ... but ~ concedes a point before contrasting | Der Mantel ist *zwar* teuer, *aber* wirklich warm. | The coat is admittedly expensive, but really warm. | @admittedly ... but~Introduces a concession followed by a contrast.
einerseits ... andererseits = on the one hand ... on the other hand | *Einerseits* mag ich die Stadt, *andererseits* ist sie laut. | On the one hand I like the city, on the other hand it is loud. | @one-side ... other-side~Balances two opposing sides of one topic.
mal ... mal = sometimes ... sometimes ~ casual | Er kommt *mal* früh, *mal* erst nach acht. | He comes sometimes early, sometimes only after eight. | @once ... once~Spoken German for alternating habits.
teils ... teils = partly ... partly | Die Antworten waren *teils* hilfreich, *teils* unklar. | The answers were partly helpful, partly unclear. | @partly ... partly~Describes a mixed result.
ob ... oder = whether ... or | Egal, *ob* es regnet *oder* schneit, wir gehen los. | No matter whether it rains or snows, we are setting off. | @whether ... or~Links two alternatives inside a subordinate clause.
andernfalls = otherwise ~ formal twin of sonst | Ruf bitte vorher an, *andernfalls* warten wir umsonst. | Please call ahead, otherwise we will wait in vain. | andern·falls=other·case
daraufhin = thereupon ~ as a result of that | Sie lachte kurz und ging *daraufhin* nach Hause. | She laughed briefly and thereupon went home. | darauf·hin=on-that·toward
trotz alledem = despite all that | *Trotz alledem* bleiben wir bei unserem ersten Plan. | Despite all that we are sticking to our first plan. | @despite all-that~Stronger than trotzdem after several setbacks.
aus diesem Grund = for this reason | *Aus diesem Grund* fahren wir lieber eine Stunde früher. | For this reason we prefer to leave an hour earlier. | @out-of this reason~Clear written and spoken link before a conclusion.
auch wenn = even if, although ~ even though | *Auch wenn* es spät wird, warte ich kurz. | Even if it gets late, I will wait briefly. | @also when~Introduces a concession with verb at the end.
selbst wenn = even if (emphatic) ~ stronger hypothetical | *Selbst wenn* er absagt, treffen wir uns zu zweit. | Even if he cancels, the two of us will meet. | @even when~Stronger than auch wenn for an unlikely case.
im Gegensatz dazu = in contrast to that | Gestern war es kalt; *im Gegensatz dazu* scheint heute die Sonne. | Yesterday it was cold; in contrast, the sun shines today. | @in-the contrast to-that~Clean contrast link between two sentences.
zudem = moreover ~ in addition | Die Wohnung ist hell und *zudem* sehr günstig. | The flat is bright and moreover very affordable. | zu·dem=to·that
anschließend = afterwards ~ subsequently | Wir essen erst zusammen und gehen *anschließend* spazieren. | We eat together first and go for a walk afterwards.
währenddessen = meanwhile ~ at the same time | Ich koche die Pasta; *währenddessen* deckst du den Tisch. | I cook the pasta; meanwhile you set the table. | während·dessen=during·that
wodurch = whereby ~ as a result of which | Der Bus fiel aus, *wodurch* wir zu spät kamen. | The bus was cancelled, as a result of which we arrived late. | wo·durch=where·through
weshalb = why ~ for which reason | Ich verstehe nicht, *weshalb* er so wütend war. | I do not understand why he was so angry. | wes·halb=whose·behalf
ohne zu = without ...-ing ~ same subject | Er ging raus, *ohne zu* grüßen. | He walked out without saying hello. | @without to~Pairs with an infinitive when both clauses share a subject.
anstatt zu = instead of ...-ing ~ same subject | Sie liest ein Buch, *anstatt zu* schlafen. | She reads a book instead of sleeping. | @instead to~Pairs with an infinitive when both clauses share a subject.
// PLACE: sew
# Formal connectors and text structure | C1
seitens = on the part of | *Seitens* der Firma gab es keine Antwort. | There was no answer on the part of the company. | seiten·s=side·of
binnen = within (time) | Bitte antworten Sie *binnen* einer Woche. | Please reply within a week. | binnen=by in~By in: inside that time.
einst = once, long ago | Hier stand *einst* eine Burg. | A castle once stood here. | einst=one time~From eins, one.
seither = since then | *Seither* habe ich ihn nicht gesehen. | I haven't seen him since. | seit·her=since·hither
überdies = moreover ~ elevated written German | Die Studie ist gründlich und *überdies* gut lesbar. | The study is thorough and moreover easy to read. | über·dies=over·this
ferner = furthermore ~ formal listing | Es wurde *ferner* beschlossen, die Frist zu verlängern. | It was furthermore decided to extend the deadline.
indessen = however ~ meanwhile in formal prose | Der Vorschlag stieß *indessen* auf breite Zustimmung. | The proposal met, however, with broad approval.
demgegenüber = by contrast ~ formally opposes the prior sentence | *Demgegenüber* zeigen neuere Daten ein klares Wachstum. | By contrast, newer data show clear growth. | dem·gegenüber=that·opposite
obgleich = although ~ literary synonym of obwohl | *Obgleich* die Zeit knapp war, gelang der Abschluss. | Although time was short, the completion succeeded. | ob·gleich=if·equal
wenngleich = even though ~ formal written German | Der Erfolg ist real, *wenngleich* noch fragil. | The success is real, even though still fragile. | wenn·gleich=if·equal
nichtsdestoweniger = nevertheless ~ formal twin of dennoch | Die Zweifel bleiben; *nichtsdestoweniger* lohnt sich der Versuch. | The doubts remain; nevertheless the attempt is worth it. | nichts·desto·weniger=nothing·the·less
mithin = therefore ~ formal logical conclusion | Die Frist verstrich; *mithin* ist der Antrag ungültig. | The deadline passed; therefore the application is invalid.
demgemäß = accordingly ~ matching what was just stated | Die Regeln wurden geändert und *demgemäß* umgesetzt. | The rules were changed and implemented accordingly. | dem·gemäß=that·according
insoweit = insofar ~ to that extent | Ich stimme *insoweit* zu, als die Daten stimmen. | I agree insofar as the data are correct. | in·soweit=in·so-far
zumal = especially since ~ adds a decisive extra reason | Wir fahren früh los, *zumal* Stau gemeldet ist. | We are leaving early, especially since traffic is reported. | zu·mal=at·time
mangels = for lack of ~ takes genitive | *Mangels* klarer Beweise wurde das Verfahren eingestellt. | For lack of clear evidence the proceedings were dropped.
anlässlich = on the occasion of ~ takes genitive | *Anlässlich* des Jubiläums gibt es eine Ausstellung. | On the occasion of the anniversary there is an exhibition.
unbeschadet = without prejudice to ~ legal or formal, genitive | *Unbeschadet* früherer Zusagen prüfen wir den Vertrag neu. | Without prejudice to earlier promises we are reviewing the contract anew.
eingangs = at the outset ~ introducing a talk or essay | Wie *eingangs* erwähnt, fehlen noch zwei Zahlen. | As mentioned at the outset, two figures are still missing.
vorab = in advance ~ beforehand | Ich sende Ihnen die wichtigsten Punkte *vorab* zu. | I will send you the most important points in advance. | vor·ab=before·off
im Folgenden = in the following ~ structuring a section | *Im Folgenden* werden drei zentrale Argumente vorgestellt. | In the following, three central arguments are presented. | @in-the following~Classic signpost announcing what comes next in a text.
sodann = then ~ subsequently in formal narration | Wir prüften die Quellen und zogen *sodann* Bilanz. | We checked the sources and then took stock. | so·dann=so·then
abschließend = in conclusion ~ closing a section | *Abschließend* fasse ich die Ergebnisse kurz zusammen. | In conclusion I will briefly summarize the results.
zusammenfassend = summarizing ~ summing up | *Zusammenfassend* lässt sich ein klares Muster erkennen. | In summary, a clear pattern can be recognized.
kurzum = in short | Die Reise war teuer, anstrengend, *kurzum* unvergesslich. | The trip was expensive, exhausting, in short unforgettable. | kurz·um=short·around
mit anderen Worten = in other words | *Mit anderen Worten*, wir müssen schneller handeln. | In other words, we must act faster. | @with other words~Polite way to rephrase a dense point plainly.
hierbei = in this connection ~ in doing so | *Hierbei* spielt die Qualität der Daten eine Hauptrolle. | In this connection the quality of data plays a main role. | hier·bei=here·by
hierdurch = through this ~ thereby | Die Abläufe sind klarer; *hierdurch* sinken die Kosten. | The processes are clearer; costs fall through this. | hier·durch=here·through
allenfalls = at best ~ at most | Das hilft *allenfalls* für die nächsten zwei Wochen. | That helps at best for the next two weeks. | allen·falls=all·case
widrigenfalls = otherwise ~ formal warning of consequences | Reichen Sie alles ein; *widrigenfalls* verfällt der Anspruch. | Submit everything; otherwise the claim expires. | widrigen·falls=adverse·case
keinesfalls = by no means ~ under no circumstances | Diese Chance sollten wir *keinesfalls* verpassen. | We should under no circumstances miss this chance. | keines·falls=no·case
durchweg = consistently ~ throughout | Die Bewertungen der neuen Ausstellung sind *durchweg* positiv. | The reviews of the new exhibition are consistently positive. | durch·weg=through·way
`);

addWordPack(`
// === Batch B12 ===
// PLACE: tales
# Once upon a time in the woods | B1
r Geist,Geister = mind, spirit, ghost | In dem alten Haus soll ein *Geist* wohnen. | A ghost is said to live in the old house.
es war einmal ... = once upon a time | *Es war einmal* ein armer König im Wald. | Once upon a time there was a poor king in the woods. | @it was once ...~Classic German fairy-tale opening phrase.
vor langer Zeit = a long time ago | *Vor langer Zeit* lebte hier eine weise Frau. | A long time ago a wise woman lived here. | @before long time~Storytelling opener using dative Zeit.
tief im Wald = deep in the woods | *Tief im Wald* stand ein kleines Haus. | Deep in the woods stood a small house. | @deep in-the forest~The classic Grimm setting where magic and danger wait.
und wenn sie nicht gestorben sind = and they lived happily ever after | *Und wenn sie nicht gestorben sind*, leben sie noch heute. | And if they have not died, they are still alive today. | @and if they not died are~Traditional closing line hinting the story lives on.
s Königreich,Königreiche = kingdom | Das ganze *Königreich* feierte die Geburt des Kindes. | The whole kingdom celebrated the child's birth. | König·reich=king·realm~Reich means realm or empire.
r Thron,Throne = throne | Der alte König stieg von seinem *Thron* herab. | The old king stepped down from his throne.
e Krone,Kronen = crown | Sie trug eine goldene *Krone* auf dem Kopf. | She wore a golden crown on her head.
e Kutsche,Kutschen = carriage | Eine weiße *Kutsche* hielt vor dem Tor an. | A white carriage stopped in front of the gate.
e Fee,Feen = fairy | Eine gute *Fee* schenkte dem Kind drei Wünsche. | A good fairy gave the child three wishes.
r Kobold,Kobolde = goblin | Ein frecher *Kobold* versteckte die Schuhe im Keller. | A cheeky goblin hid the shoes in the cellar.
s Einhorn,Einhörner = unicorn | Das *Einhorn* trank ruhig aus der klaren Quelle. | The unicorn drank calmly from the clear spring. | Ein·horn=one·horn
r Müller,Müller = miller ~ classic Grimm character | Der arme *Müller* prahlte vor dem König. | The poor miller boasted in front of the king.
e Spindel,Spindeln = spindle ~ central object in Sleeping Beauty | Das Mädchen stach sich an einer *Spindel*. | The girl pricked herself on a spindle.
s Lebkuchenhaus,Lebkuchenhäuser = gingerbread house | Die Kinder fanden ein *Lebkuchenhaus* zwischen den Bäumen. | The children found a gingerbread house among the trees. | Lebkuchen·haus=gingerbread·house
r Zauberspiegel,Zauberspiegel = magic mirror | Die Frau befragte jeden Morgen ihren *Zauberspiegel*. | The woman asked her magic mirror every morning. | Zauber·spiegel=magic·mirror
r Zaubertrank,Zaubertränke = magic potion | Der *Zaubertrank* roch nach Honig und Rauch. | The magic potion smelled of honey and smoke. | Zauber·trank=magic·drink
r Zauberspruch,Zaubersprüche = magic spell | Mit einem kurzen *Zauberspruch* öffnete sie die Tür. | With a short magic spell she opened the door. | Zauber·spruch=magic·saying
r Fluch,Flüche = curse | Ein schwerer *Fluch* lag hundert Jahre auf dem Schloss. | A heavy curse lay on the castle for a hundred years.
r Segen,Segen = blessing | Der *Segen* der alten Frau schützte die Reisenden. | The old woman's blessing protected the travelers.
e List,Listen = cunning trick | Mit einer klugen *List* täuschte er den Riesen. | With a clever trick he fooled the giant.
r Waldrand,Waldränder = edge of the forest | Am *Waldrand* begann ein schmaler Pfad. | At the edge of the forest a narrow path began. | Wald·rand=forest·edge
verzaubern = to enchant | Die Hexe *verzauberte* den Garten zu Stein. | The witch enchanted the garden into stone. | ver·zaubern=completely·do-magic
verwünschen = to put a curse on | Eine zornige Frau *verwünschte* den kleinen Brunnen. | An angry woman put a curse on the little well. | ver·wünschen=wrongly·wish~Prefix ver- turns wishing into wishing ill.
erlösen = to free from a spell | Nur echte Treue *erlöste* ihn von dem Bann. | Only true loyalty freed him from the spell.
sich verwandeln = to transform | Der Frosch *verwandelte sich* plötzlich in einen König. | The frog suddenly transformed into a king.
verschlingen = to devour ~ literary verb for wolves and dragons | Der hungrige Wolf *verschlang* die ganze Großmutter. | The hungry wolf devoured the whole grandmother.
erwachen = to awaken ~ literary simple past erwachte | Nach langem Schlaf *erwachte* sie im stillen Turm. | After a long sleep she awoke in the quiet tower.
erblicken = to catch sight of ~ storytelling simple past erblickte | Am Horizont *erblickte* der Jäger ein helles Licht. | On the horizon the hunter caught sight of a bright light.
flehen = to plead ~ storytelling simple past flehte | Der Gefangene *flehte* leise um Gnade. | The prisoner quietly pleaded for mercy.
tapfer = brave, valiant | Der *tapfere* Schneider besiegte zwei Riesen mit Verstand. | The brave tailor beat two giants with his wits.
verwunschen = enchanted, cursed | Sie betraten ein *verwunschenes* Schloss ohne jedes Geräusch. | They entered an enchanted castle without a single sound.
# Symbols morals and retellings | B2
s Märchenmotiv,Märchenmotive = fairy-tale motif | Der dunkle Wald ist ein klassisches *Märchenmotiv*. | The dark forest is a classic fairy-tale motif. | Märchen·motiv=tale·motif
e Neuerzählung,Neuerzählungen = modern retelling, reimagining | In der *Neuerzählung* gewinnt der Wolf das Vertrauen. | In the retelling the wolf wins the trust. | Neu·erzählung=new·telling
e Zauberformel,Zauberformeln = magic spell, incantation | Mit einer kurzen *Zauberformel* öffnete sich das Tor. | With a short magic spell the gate opened. | Zauber·formel=magic·formula
e Überlieferung,Überlieferungen = oral tradition, transmission | Durch mündliche *Überlieferung* blieb das Märchen lebendig. | Through oral tradition the fairy tale stayed alive. | Über·lieferung=over·handing
s Volksmärchen,Volksmärchen = folk tale | Ein *Volksmärchen* hat selten einen einzigen bekannten Autor. | A folk tale rarely has a single known author. | Volks·märchen=folk·tale
s Kunstmärchen,Kunstmärchen = literary fairy tale ~ written by a known author | Andersens Geschichten zählen zum *Kunstmärchen*. | Andersen's stories belong to the literary fairy tale. | Kunst·märchen=art·tale
r Mythos,Mythen = myth | Der *Mythos* prägt bis heute viele moderne Romane. | The myth shapes many modern novels to this day.
e Rahmenhandlung,Rahmenhandlungen = frame narrative | Die *Rahmenhandlung* verbindet mehrere kurze Geschichten. | The frame narrative connects several short stories. | Rahmen·handlung=frame·action
r Handlungsbogen,Handlungsbögen = story arc | Der *Handlungsbogen* führt vom Verlust zur Versöhnung. | The story arc leads from loss to reconciliation. | Handlungs·bogen=plot·arc
e Märchengestalt,Märchengestalten = fairy-tale figure | Oma kannte jede *Märchengestalt* aus der Sammlung. | Grandma knew every fairy-tale figure from the collection. | Märchen·gestalt=tale·figure
r Archetyp,Archetypen = archetype | Die weise Alte wirkt wie ein vertrauter *Archetyp*. | The wise old woman acts like a familiar archetype.
e Symbolik,- = symbolism | Ohne Kenntnis der *Symbolik* wirkt vieles rätselhaft. | Without knowing the symbolism much seems puzzling.
s Warnmärchen,Warnmärchen = cautionary tale | Ursprünglich war Rotkäppchen ein strenges *Warnmärchen*. | Originally Little Red Riding Hood was a strict cautionary tale. | Warn·märchen=warning·tale
e Lehre,Lehren = moral, lesson | Welche *Lehre* zieht man heute aus dieser Geschichte? | What lesson do we draw from this story today?
e Urfassung,Urfassungen = original version ~ first recorded text | Die *Urfassung* von 1812 klang deutlich düsterer. | The original version from 1812 sounded much darker. | Ur·fassung=primeval·draft
e Neufassung,Neufassungen = revised version | Spätere Ausgaben glätteten die *Neufassung* für Kinder. | Later editions smoothed the revised version for children. | Neu·fassung=new·draft
e Neuinterpretation,Neuinterpretationen = reinterpretation | Diese *Neuinterpretation* erzählt den Stoff aus Sicht der Hexe. | This reinterpretation tells the material from the witch's view. | Neu·interpretation=new·interpretation
e Nacherzählung,Nacherzählungen = retelling, narrative summary | Eine moderne *Nacherzählung* stellt alte Helden infrage. | A modern retelling questions old heroes. | Nach·erzählung=after·telling
e Verfilmung,Verfilmungen = film adaptation | Die neue *Verfilmung* setzt auf ruhige Bilder statt Kitsch. | The new film adaptation favors quiet images over kitsch.
e Entschärfung,Entschärfungen = softening, toning down | Durch die *Entschärfung* verlor das Ende seinen Schrecken. | Through the softening the ending lost its terror.
s Rollenbild,Rollenbilder = gender role model | Heutige Autoren hinterfragen das starre *Rollenbild*. | Today's authors question the rigid gender role model. | Rollen·bild=role·image
e Zensur,- = censorship | Stille *Zensur* strich frühere Szenen einfach heraus. | Quiet censorship simply cut earlier scenes out.
entschärfen = to tone down | Herausgeber wollten grausame Details gezielt *entschärfen*. | Editors wanted to deliberately tone down cruel details. | ent·schärfen=de·sharpen~Literally to take the sharp edge off.
umdeuten = to reinterpret | Junge Bühnen wollen klassische Motive mutig *umdeuten*. | Young theaters want to reinterpret classic motifs boldly. | um·deuten=re·interpret
versinnbildlichen = to symbolize | Die Spindel kann auch den Übergang *versinnbildlichen*. | The spindle can also symbolize transition.
widerspiegeln = to reflect | Viele sehen, dass Volksmärchen alte Ängste *widerspiegeln*. | Many see that folk tales reflect old fears. | wider·spiegeln=against·mirror
// PLACE: sayings
# Visual idioms and everyday proverbs | B1 | casual
die Flinte ins Korn werfen = to give up too soon | Nach einem Fehler solltest du nicht *die Flinte ins Korn werfen*. | After one mistake you shouldn't give up too soon. | @the shotgun into-the grain throw~A soldier drops his gun in the cornfield to quit the fight.
Eulen nach Athen tragen = to do something completely pointless | Erklärst du einem Bäcker Mehl, trägst du *Eulen nach Athen*. | If you explain flour to a baker, you are carrying owls to Athens. | @owls to Athens carry~Ancient Athens already had real owls everywhere and owls on its coins.
zwei linke Hände haben = to be clumsy | Beim Heimwerken merkt man, dass ich *zwei linke Hände habe*. | Doing DIY you notice I am all thumbs. | @two left hands have~Having two left hands makes manual work awkward in a right-handed world.
über seinen eigenen Schatten springen = to overcome one's hesitation | Ruf ihn an und versuch, *über deinen eigenen Schatten zu springen*. | Call him and try to get over your own hesitation. | @over one's own shadow jump~Trying to leap ahead of the shadow glued to your feet.
auf großem Fuß leben = to live lavishly | Mit dem teuren Wagen lebt er wirklich *auf großem Fuß*. | With that expensive car he really lives large. | @on big foot live~Medieval nobles flaunted status with absurdly long pointed shoes.
jemandem auf die Finger schauen = to watch someone closely | Der Meister wollte dem Neuen *auf die Finger schauen*. | The master wanted to keep a close eye on the newcomer. | @to-someone on the fingers look~Checking every move a craftsperson makes by hand.
die Nadel im Heuhaufen suchen = to look for a needle in a haystack | Den Beleg zu finden heißt *die Nadel im Heuhaufen suchen*. | Finding that receipt is like looking for a needle in a haystack. | @the needle in-the haystack search~An almost hopeless hunt inside a huge mound of hay.
den Wald vor lauter Bäumen nicht sehen = to miss the wood for the trees | Bei dem Chaos seh ich *den Wald vor lauter Bäumen nicht*. | With this chaos I can't see the wood for the trees. | @the forest for sheer trees not see~Standing so close to details that you miss the whole view.
in den sauren Apfel beißen = to bite the bullet | Jetzt muss ich wohl *in den sauren Apfel beißen*. | Now I guess I have to bite the bullet. | @into the sour apple bite~Swallowing something sour just to get an unpleasant job done.
das fünfte Rad am Wagen sein = to be a third wheel | Bei dem Paar fühlte ich mich wie *das fünfte Rad am Wagen*. | Around that couple I felt like a third wheel. | @the fifth wheel at-the wagon be~A cart only needs four wheels so a fifth gets in the way.
Öl ins Feuer gießen = to add fuel to the fire | Mit diesem Spruch gießt du nur *Öl ins Feuer*. | With that remark you are only pouring oil on the fire. | @oil into-the fire pour~Oil makes an argument flare up even higher.
ein Tropfen auf den heißen Stein = a drop in the ocean | Die kleine Spende war *ein Tropfen auf den heißen Stein*. | The small donation was just a drop in the ocean. | @a drop onto the hot stone~One drop hisses away immediately on a scorching stone.
den Kopf in den Sand stecken = to bury one's head in the sand | Bei Schulden darf man nicht *den Kopf in den Sand stecken*. | With debts you must not bury your head in the sand. | @the head into the sand stick~From the old myth that ostriches hide from danger like that.
die Zähne zusammenbeißen = to grit one's teeth | Auf den letzten Metern musste sie *die Zähne zusammenbeißen*. | On the last meters she had to grit her teeth. | @the teeth together-bite~Clenching your jaw shut to get through pain or effort.
alle Hebel in Bewegung setzen = to pull out all the stops | Das Amt versprach, *alle Hebel in Bewegung zu setzen*. | The office promised to pull out all the stops. | @all levers into motion set~Pulling every machine lever at once to force a result.
etwas durch die rosarote Brille sehen = to see through rose-tinted glasses | Du siehst die Beziehung noch *durch die rosarote Brille*. | You still see the relationship through rose-tinted glasses. | @something through the pink-red glasses see~Pink lenses tint even harsh reality bright and warm.
das Eis brechen = to break the ice | Ein kurzer Witz half sofort, *das Eis zu brechen*. | A short joke helped right away to break the ice. | @the ice break~Cracking the frozen surface so people start talking easily.
eine Extrawurst bekommen = to get special treatment | Nur der Chef will wieder *eine Extrawurst bekommen*. | Only the boss wants to get special treatment again. | @an extra-sausage get~Getting a special extra sausage made just for you at the butcher.
einen Kloß im Hals haben = to have a lump in one's throat | Beim Abschied musste ich schlucken und hatte *einen Kloß im Hals*. | Saying goodbye I had to swallow with a lump in my throat. | @a dumpling in-the throat have~Emotion feeling like a heavy dumpling stuck inside your throat.
sich die Finger verbrennen = to get one's fingers burned | Bei dem Deal könnte man *sich die Finger verbrennen*. | You could really get your fingers burned on that deal. | @oneself the fingers burn~Touching something too hot and learning the painful way.
jemandem unter die Arme greifen = to lend a helping hand | Beim Umzug will ich dir *unter die Arme greifen*. | I want to lend you a hand with the move. | @to-someone under the arms reach~Literally catching and propping someone up by the elbows.
alles in Butter = everything is fine | Keine Panik, bei uns ist *alles in Butter*! | No panic, everything is totally fine with us! | @everything in butter~Fragile glass packed in cooled butter survived bumpy cart rides.
über den Tellerrand schauen = to think outside the box | Im Ausland lernt man, *über den Tellerrand zu schauen*. | Abroad you learn to look beyond your own horizon. | @over the plate-rim look~Looking past your own dinner plate to see the wider world.
Butter bei die Fische = let's get down to it ~ Northern German | Genug geredet, jetzt mal *Butter bei die Fische*! | Enough talking, let's get down to brass tacks! | @butter by the fish~Northern saying meaning put butter on the fish and stop stalling.
Kleider machen Leute = clothes make the man | Vor dem Termin dachte er an *Kleider machen Leute*. | Before the appointment he remembered clothes make the man. | @clothes make people~Proverb warning how quickly others judge by appearance.
Es ist noch kein Meister vom Himmel gefallen = no one is born an expert | Üb weiter, *es ist noch kein Meister vom Himmel gefallen*. | Keep practicing, no one is born a master. | @it is yet no master from-the sky fallen~Skill takes slow practice instead of dropping ready-made from above.
Stille Wasser sind tief = still waters run deep | Unterschätz sie nicht, *stille Wasser sind tief*. | Don't underestimate her, still waters run deep. | @still waters are deep~Quiet people often hide deep thoughts or strong feelings.
Geteiltes Leid ist halbes Leid = a problem shared is halved | Erzähl es mir einfach, *geteiltes Leid ist halbes Leid*. | Just tell me, a problem shared is a problem halved. | @shared sorrow is half sorrow~Speaking trouble aloud makes the weight easier to bear.
Aller guten Dinge sind drei = third time lucky | Wir versuchen es nochmal, *aller guten Dinge sind drei*. | We'll try once more, third time lucky. | @of-all good things are three~Traditional saying treating three attempts as a lucky charm.
Aufgeschoben ist nicht aufgehoben = postponed is not cancelled | Wir holen die Reise nach, *aufgeschoben ist nicht aufgehoben*. | We'll make up the trip, postponed isn't cancelled. | @pushed-off is not lifted-up~A delayed promise still stands until you keep it.
Viele Köche verderben den Brei = too many cooks spoil the broth | Bei diesem Plan gilt leider *viele Köche verderben den Brei*. | With this plan sadly too many cooks spoil the broth. | @many cooks spoil the porridge~Too many people stirring one pot ruin the dish.
Neue Besen kehren gut = a new broom sweeps clean | Er legt los wie verrückt, *neue Besen kehren gut*. | He starts out like mad, new brooms sweep clean. | @new brooms sweep well~Newcomers are full of energy before old habits creep back.
# Wordplay and idioms in the press | C1 | casual
die Quadratur des Kreises = squaring the circle ~ press idiom for an impossible task | Die Reform gleicht oft *der Quadratur des Kreises*. | The reform often resembles squaring the circle. | @the squaring of-the circle~Journalist shorthand for a task that pulls in opposite directions.
die Büchse der Pandora öffnen = to open Pandora's box | Mit dem Gesetz könnte man *die Büchse der Pandora öffnen*. | With that law they could open Pandora's box. | @the box of Pandora open~One step unleashing unforeseen chains of trouble.
den Rubikon überschreiten = to cross the Rubicon | Mit dieser Entscheidung hat der Senat *den Rubikon überschritten*. | With this decision the senate crossed the Rubicon. | @the Rubicon cross~Passing a point of no return like Caesar crossing the river.
ein zweischneidiges Schwert = a double-edged sword | Diese Subvention erweist sich als *ein zweischneidiges Schwert*. | This subsidy turns out to be a double-edged sword. | @a two-edged sword~A measure that helps and harms at the same time.
den gordischen Knoten durchschlagen = to cut the Gordian knot | Nur ein Kompromiss kann *den gordischen Knoten durchschlagen*. | Only a compromise can cut the Gordian knot. | @the Gordian knot through-strike~Breaking a hopeless deadlock with one bold stroke.
zwischen den Stühlen sitzen = to fall between two stools | Die Partei droht nun *zwischen den Stühlen zu sitzen*. | The party now risks falling between two stools. | @between the chairs sit~Caught between opposing camps with no seat of your own.
auf Messers Schneide stehen = to be on a knife-edge | Der Ausgang der Wahl *steht auf Messers Schneide*. | The outcome of the election is on a knife-edge. | @on knife's blade stand~Balanced so finely that one tiny tip decides it.
ein Sturm im Wasserglas = a storm in a teacup | Viele nannten die Debatte *einen Sturm im Wasserglas*. | Many called the debate a storm in a teacup. | @a storm in-the water-glass~Dramatic waves inside a tiny drinking glass.
mit zweierlei Maß messen = to use double standards | Kritiker werfen dem Blatt vor, *mit zweierlei Maß zu messen*. | Critics accuse the paper of using double standards. | @with two-kinds-of measure measure~Using one ruler for friends and another for rivals.
den Bock zum Gärtner machen = to put the wrong person in charge | Das hieße ja wirklich, *den Bock zum Gärtner zu machen*. | That would really be setting the goat to guard the garden. | @the billy-goat to-the gardener make~Entrusting cabbages to a hungry goat.
die Spreu vom Weizen trennen = to separate wheat from chaff | Gute Recherche muss *die Spreu vom Weizen trennen*. | Good reporting has to separate the wheat from the chaff. | @the chaff from-the wheat separate~Blowing away empty husks to keep only solid grain.
im Trüben fischen = to fish in troubled waters | Gerüchte laden Spekulanten ein, *im Trüben zu fischen*. | Rumors invite speculators to fish in troubled waters. | @in-the murky fish~Exploiting confusion or secrecy for one's own gain.
den Finger in die Wunde legen = to put one's finger on the sore spot | Der Leitartikel wagte es, *den Finger in die Wunde zu legen*. | The editorial dared to put its finger on the sore spot. | @the finger into the wound lay~Pressing directly where a problem hurts most.
die Kuh vom Eis holen = to avert a crisis | In Nachtsitzungen wollte man *die Kuh vom Eis holen*. | In late-night talks they wanted to pull the cow off the ice. | @the cow from-the ice fetch~Rescuing a stubborn problem before thin ice gives way.
den Karren aus dem Dreck ziehen = to salvage a messy situation | Jetzt muss ein Team *den Karren aus dem Dreck ziehen*. | Now a team has to pull the cart out of the mud. | @the cart out-of the mud pull~Heaving a bogged-down wagon back onto solid ground.
die Nagelprobe bestehen = to pass the acid test | Das Konzept muss nun *die Nagelprobe bestehen*. | The concept must now pass the acid test. | @the nail-test pass~Medieval drinkers tipped an empty cup onto a thumbnail to prove not a drop remained.
Sand ins Getriebe streuen = to throw a spanner in the works | Blockaden im Rat *streuen Sand ins Getriebe*. | Deadlocks in the council throw sand into the gears. | @sand into-the gearbox strew~Gritty sand slowing down smooth machinery.
auf verlorenem Posten stehen = to fight a losing battle | Mit dieser Taktik *steht er auf verlorenem Posten*. | With this tactic he is fighting a losing battle. | @on lost post stand~A sentry left guarding a position that cannot be held.
das Kind mit dem Bade ausschütten = to throw the baby out with the bathwater | Bitte nicht *das Kind mit dem Bade ausschütten*! | Please don't throw the baby out with the bathwater! | @the child with the bath out-pour~Discarding what is valuable along with what is broken.
Wasser predigen und Wein trinken = to preach water and drink wine ~ press charge of hypocrisy | Der Minister schien *Wasser zu predigen und Wein zu trinken*. | The minister seemed to preach water and drink wine. | @water preach and wine drink~Mocking hypocrisy when leaders ignore their own rules.
kein Blatt vor den Mund nehmen = to not mince words | Die Kolumnistin pflegt *kein Blatt vor den Mund zu nehmen*. | The columnist tends not to mince her words. | @no leaf before the mouth take~Old actors hid behind a leaf when speaking blunt truths.
auf tönernen Füßen stehen = to rest on shaky foundations | Der gesamte Kompromiss *steht auf tönernen Füßen*. | The entire compromise rests on feet of clay. | @on clay feet stand~From the biblical statue resting on brittle clay.
des Pudels Kern = the heart of the matter ~ literary quote from Goethe's Faust | Erst am Schluss zeigt sich *des Pudels Kern*. | Only at the end does the real core appear. | @the poodle's core~Goethe joke from Faust revealing the hidden truth inside.
aus dem Nähkästchen plaudern = to reveal insider details | Ein Ex-Berater begann *aus dem Nähkästchen zu plaudern*. | A former adviser began to spill insider stories. | @out-of the sewing-box chat~Trading secrets like neighbors chatting over a sewing basket.
einen Bärendienst erweisen = to do a disservice | Mit dem Tweet hat er sich *einen Bärendienst erwiesen*. | With that tweet he did himself a disservice. | @a bear-service render~Fable where a loyal bear kills a fly on his friend's head with a rock.
Papier ist geduldig = paper never refuses ink ~ dry comment on big promises | Schöne Versprechen im Wahlkampf, doch *Papier ist geduldig*. | Pretty promises in the campaign, yet paper is patient. | @paper is patient~Wry remark meaning anyone can write grand claims down.
der Ton macht die Musik = it's how you say it | Selbst in scharfer Kritik gilt: *der Ton macht die Musik*. | Even in sharp criticism it holds: it's how you say it. | @the tone makes the music~Commentators quote this when blunt wording causes uproar.
wer im Glashaus sitzt = people in glass houses ~ half-quoted proverb | Bei solchen Vorwürfen gilt wohl: *wer im Glashaus sitzt*! | With accusations like that, people in glass houses! | @who in-the glass-house sits~Leaves unspoken the warning not to throw stones.
wer Wind sät = sow the wind ~ half-quoted proverb | Die Überschrift warnte knapp: *wer Wind sät*. | The headline warned tersely: he who sows the wind. | @who wind sows~Leaves unspoken the punchline about reaping a storm.
wer A sagt = in for a penny ~ half-quoted proverb | Sie wissen doch, *wer A sagt*! | You know the saying, whoever says A! | @who A says~Leaves unspoken the obligation to say B as well.
wes Brot ich ess = whose bread I eat ~ half-quoted proverb about bias | Journalisten spotten manchmal nur: *wes Brot ich ess*. | Journalists sometimes quip just: whose bread I eat. | @whose bread I eat~Leaves unspoken whose song I sing.
nichts wird so heiß gegessen = it's never as bad as it sounds ~ half-quoted proverb | Erst mal abwarten, *nichts wird so heiß gegessen*. | Wait and see first, nothing is eaten that hot. | @nothing is so hot eaten~Leaves unspoken the ending as it is cooked.
// PLACE: dialect
# Regional voices and standard contrasts | B2
dahoam = at home ~ Bavarian for standard daheim | Auf Bairisch ist man nach dem Urlaub endlich wieder *dahoam*! | In Bavarian you are finally back home after holiday!
mia san mia = we are who we are ~ Bavarian for standard wir sind wir | Am Stammtisch in München hört man stolz *mia san mia*! | At the regulars table in Munich you proudly hear we are who we are! | @we are we~Iconic Bavarian motto showing wir becoming mia and sind becoming san.
griaß di = hi ~ Bavarian informal for standard grüß dich | Der Wirt winkt und sagt freundlich *griaß di*! | The innkeeper waves and says hi warmly! | @greet you~Diphthong ia replaces standard ü in spoken Bavarian.
e Brezn,Brezn = pretzel ~ Bavarian for standard die Brezel | Beim Bäcker bestellt man eine frische *Brezn*. | At the bakery you order a fresh pretzel.
s Schmankerl,Schmankerl = delicacy, highlight ~ Bavarian with -erl diminutive | Die Suppe war ein echtes *Schmankerl* aus der Küche. | The soup was a real treat from the kitchen.
fei = mind you, really ~ Bavarian emphasis particle | Das stimmt *fei* nicht, schau nochmal hin! | That really isn't true, mind you, look again!
e Marille,Marillen = apricot ~ Austrian for standard die Aprikose | Im Sommer kaufen wir gern reife *Marillen*. | In summer we like buying ripe apricots.
r Karfiol,- = cauliflower ~ Austrian for standard der Blumenkohl | Auf dem Markt in Wien liegt frischer *Karfiol*. | At the market in Vienna there is fresh cauliflower.
r Erdapfel,Erdäpfel = potato ~ Austrian for standard die Kartoffel | Zu dem Braten gibt es warme *Erdäpfel*. | With the roast there are warm potatoes. | Erd·apfel=earth·apple
s Faschierte,- = minced meat ~ Austrian for standard das Hackfleisch | Für die Soße nimmt man *Faschiertes* vom Rind. | For the sauce you use minced beef.
r Mistkübel,Mistkübel = rubbish bin ~ Austrian for standard der Mülleimer | Wirf das Papier einfach in den *Mistkübel*. | Just throw the paper in the rubbish bin. | Mist·kübel=rubbish·tub
e Stiege,Stiegen = staircase ~ Austrian for standard die Treppe | Die Wohnung liegt zwei *Stiegen* weiter oben. | The apartment is two flights of stairs higher up.
sich ausgehen = to work out, be enough ~ Austrian for klappen or reichen | Keine Sorge, zeitlich sollte es *sich ausgehen*. | Don't worry, there should still be enough time.
r Coiffeur,Coiffeure = hairdresser ~ Swiss for standard der Friseur | Morgen habe ich einen Termin beim *Coiffeur*. | Tomorrow I have an appointment at the hairdresser.
s Natel,Natels = mobile phone ~ Swiss for standard das Handy | Wo liegt schon wieder mein *Natel*? | Where is my mobile phone again?
s Rüebli,Rüebli = carrot ~ Swiss with -li diminutive for die Möhre | In der Suppe schwimmen kleine *Rüebli*. | Small carrots are floating in the soup.
s Poulet,Poulets = chicken ~ Swiss for standard das Hähnchen | Heute Abend braten wir *Poulet* mit Kräutern. | Tonight we're roasting chicken with herbs.
parkieren = to park ~ Swiss for standard parken | Hier darf man leider nicht *parkieren*. | Unfortunately you aren't allowed to park here.
luege = to look ~ Swiss spoken Alemannic for schauen | In Zürich sagt die Nachbarin, sie muss kurz *luege*. | In Zurich the neighbor says she just needs to look.
hüt = today ~ Swiss Alemannic short vowel for heute | Auf dem Dorfplatz ist *hüt* Wochenmarkt. | Today there's a weekly market on the village square.
e Deern,Deerns = girl ~ Northern German for standard das Mädchen | Die *Deern* lief lachend über den Deich. | The girl ran laughing across the dike.
klönen = to chat cozily ~ Northern German for plaudern | Nach Feierabend *klönen* sie noch eine Stunde. | After work they chat cozily for another hour.
dösig = drowsy, dopey ~ Northern German for schläfrig | Nach der langen Fahrt war ich völlig *dösig*. | After the long trip I was completely drowsy.
s Schietwetter,- = foul weather ~ Northern German for schlechtes Wetter | Bei diesem *Schietwetter* bleibt man lieber drin. | In this foul weather you'd rather stay inside. | Schiet·wetter=dirt·weather
lütt = little, small ~ Northern German with unshifted t for klein | Das *lütte* Boot schaukelte im Hafen. | The little boat rocked in the harbor.
r Klönschnack,- = friendly chat ~ Northern German conversation | Beim *Klönschnack* am Zaun vergeht die Zeit schnell. | Time passes quickly chatting warmly by the fence. | Klön·schnack=chat·talk
e Boulette,Bouletten = meatball ~ Berlin for standard die Frikadelle | Im Imbiss nahm er zwei *Bouletten* mit Senf. | At the snack stand he took two meatballs with mustard.
janz = completely, quite ~ Berlin j for g, standard ganz | In Berlin ruft man lachend, wir sollen *janz* ruhig bleiben! | In Berlin people laughingly shout that we should stay totally calm!
jenau = exactly ~ Berlin j for g, standard genau | Auf die Frage nickte der Berliner, *jenau* so ist es. | At the question the Berliner nodded, that's exactly how it is.
kieken = to look, peek ~ Berlin and Northern unshifted k for gucken | Komm ans Fenster und lass uns *kieken*. | Come to the window and let's take a look.
koofen = to buy ~ Berlin oo for au, standard kaufen | Willst du heute frisches Brot *koofen* gehen? | Do you want to go buy fresh bread today?
keene = no, none ~ Berlin ee for ei, standard keine | In Berlin hört man statt keine einfach *keene* Ahnung! | In Berlin instead of keine you simply hear keene Ahnung!
# Language history and dialect attitudes | C1
e Lautverschiebung,Lautverschiebungen = consonant sound shift | Die zweite *Lautverschiebung* trennte Nord- und Süddeutsch. | The second consonant sound shift split northern and southern German. | Laut·verschiebung=sound·shift
s Althochdeutsch,- = Old High German ~ roughly 750 to 1050 | Erste Klöster schrieben Texte auf *Althochdeutsch*. | Early monasteries wrote texts in Old High German.
s Mittelhochdeutsch,- = Middle High German ~ roughly 1050 to 1350 | Manche Dialekte bewahren Vokale aus dem *Mittelhochdeutschen*. | Some dialects preserve vowels from Middle High German.
s Frühneuhochdeutsch,- = Early New High German ~ era of Luther and printing | Der Buchdruck förderte das *Frühneuhochdeutsche* rasch. | Printing rapidly promoted Early New High German.
die Benrather Linie = the Benrath line ~ maken vs machen boundary | Nördlich der *Benrather Linie* sagte man traditionell maken. | North of the Benrath line people traditionally said maken. | @the Benrath line~Major sound-shift border dividing Low German from High German.
e Isoglosse,Isoglossen = isogloss ~ map border of a linguistic feature | Eine *Isoglosse* markiert den Wechsel zwischen Apfel und Appel. | An isogloss marks the shift between Apfel and Appel.
e Sprachgrenze,Sprachgrenzen = language boundary | Eine *Sprachgrenze* verläuft selten genau an Staatsgrenzen. | A language boundary rarely runs exactly along state borders. | Sprach·grenze=language·border
s Sprachgebiet,Sprachgebiete = language area | Das deutsche *Sprachgebiet* umfasst mehrere Staaten. | The German language area spans several states. | Sprach·gebiet=language·region
e Diglossie,Diglossien = diglossia ~ strict split of spoken dialect and written standard | In der Deutschschweiz herrscht eine klassische *Diglossie*. | In German-speaking Switzerland there is classic diglossia.
r Regiolekt,Regiolekte = regiolect ~ leveled regional speech | Viele junge Menschen sprechen eher einen *Regiolekt*. | Many young people speak more of a regiolect.
e Mundart,Mundarten = dialect ~ native term warmer than Dialekt | Im Dorf pflegt der Chor Lieder in *Mundart*. | In the village the choir keeps songs in dialect alive. | Mund·art=mouth·manner
s Dialektkontinuum,Dialektkontinua = dialect continuum | Nachbardörfer bilden über Grenzen hinweg ein *Dialektkontinuum*. | Neighboring villages form a dialect continuum across borders. | Dialekt·kontinuum=dialect·continuum
s Dialektsterben,- = dialect extinction | Forscher diskutieren kontrovers über das angebliche *Dialektsterben*. | Researchers debate hotly about the alleged death of dialects. | Dialekt·sterben=dialect·dying
e Dialektpflege,- = dialect preservation | Viele Schulen fördern heute wieder bewusste *Dialektpflege*. | Many schools today promote conscious dialect preservation again. | Dialekt·pflege=dialect·care
s Sprachprestige,- = language prestige | Ein hohes *Sprachprestige* beeinflusst sogar Bewerbungsgespräche. | High language prestige even influences job interviews. | Sprach·prestige=language·prestige
e Stigmatisierung,Stigmatisierungen = stigmatization | Manche Regionen leiden unter sprachlicher *Stigmatisierung*. | Some regions suffer from linguistic stigmatization.
r Sprachpurismus,- = linguistic purism | Strenger *Sprachpurismus* lehnt Lehnwörter pauschal ab. | Strict linguistic purism rejects loanwords across the board. | Sprach·purismus=language·purism
e Schriftsprache,Schriftsprachen = written standard | Eine gemeinsame *Schriftsprache* erleichterte den Handel erheblich. | A shared written standard made trade much easier. | Schrift·sprache=script·language
e Kanzleisprache,Kanzleisprachen = chancery language ~ early court standard | Die *Kanzleisprache* prägte die spätere Norm entscheidend. | Chancery language decisively shaped the later norm. | Kanzlei·sprache=chancery·language
e Ausgleichssprache,Ausgleichssprachen = leveled common language | Aus vielen Regionen entstand langsam eine *Ausgleichssprache*. | From many regions a leveled common language slowly emerged. | Ausgleichs·sprache=compromise·language
r Lautwandel,- = sound change | *Lautwandel* verläuft nie chaotisch, sondern folgt Mustern. | Sound change never runs chaotically, it follows patterns. | Laut·wandel=sound·change
e Diphthongierung,Diphthongierungen = diphthongization ~ e.g. hus to Haus | Durch die *Diphthongierung* wurde altes hus zu Haus. | Through diphthongization old hus became Haus.
e Monophthongierung,Monophthongierungen = monophthongization | Die *Monophthongierung* vereinfachte ältere Doppellaute spürbar. | Monophthongization noticeably simplified older double vowels.
e Apokope,Apokopen = dropping of final e ~ southern hab, sag, mach | Die *Apokope* kürzt im Süden viele Endsilben ab. | Apocope shortens many final syllables in the south.
s Lehnwort,Lehnwörter = loanword | Ein altes *Lehnwort* fällt heute kaum noch auf. | An old loanword is barely noticed today. | Lehn·wort=borrowed·word
s Erbwort,Erbwörter = inherited native word | Ein *Erbwort* lässt sich oft bis ins Germanische verfolgen. | An inherited word can often be traced back to Germanic. | Erb·wort=inherited·word
s Sprachrelikt,Sprachrelikte = linguistic relic ~ old feature preserved locally | Abgelegene Täler hüten manches seltene *Sprachrelikt*. | Remote valleys guard many a rare linguistic relic. | Sprach·relikt=language·relic
e Verkleinerungsform,Verkleinerungsformen = diminutive form | Jede Gegend bildet eine eigene *Verkleinerungsform*. | Every region forms its own diminutive ending. | Verkleinerungs·form=making-small·form
die doppelte Verneinung = double negation ~ preserved in Bavarian and Swabian | Dialekte bewahren oft noch *die doppelte Verneinung*. | Dialects often still preserve double negation. | @the double negation~Kept from Middle High German in speech such as nix net.
verpönt = frowned upon | Lange war Dialekt im Klassenzimmer leider *verpönt*. | For a long time dialect was sadly frowned upon in class.
bodenständig = down-to-earth, rooted | Viele verbinden einen leichten Akzent mit *bodenständiger* Wärme. | Many associate a light accent with down-to-earth warmth. | boden·ständig=ground·standing
belächeln = to smile dismissively at | Mancher starke Akzent wurde früher schnell *belächelt*. | Many a strong accent used to be smiled at dismissively.
`);

addWordPack(`
// === Batch B13 ===
// PLACE: castle
# Knights, trades, Reformation, and legends | B2
e Rüstung,Rüstungen = armor | Eine schwere *Rüstung* wurde vom Knappen sorgfältig geputzt. | A heavy suit of armor was carefully polished by the squire.
s Wappen,Wappen = coat of arms | Das alte *Wappen* wurde über dem Burgtor angebracht. | The old coat of arms was mounted above the castle gate.
e Belagerung,Belagerungen = siege | Die *Belagerung* der Stadt dauerte fast drei Monate. | The siege of the town lasted nearly three months.
belagern = to besiege | Die Festung wurde im Herbst monatelang *belagert*. | The fortress was besieged for months in the autumn.
e Festung,Festungen = fortress | Auf dem Hügel wurde eine starke *Festung* gebaut. | A strong fortress was built on the hill.
r Burggraben,Burggräben = moat | Der tiefe *Burggraben* wurde früher mit Wasser gefüllt. | The deep moat used to be filled with water. | Burg·graben=castle·moat
e Zugbrücke,Zugbrücken = drawbridge | Bei Gefahr wurde die *Zugbrücke* sofort hochgezogen. | In case of danger the drawbridge was pulled up immediately. | Zug·brücke=pull·bridge
r Knappe,Knappen = squire | Ein junger *Knappe* trug den Schild des Ritters. | A young squire carried the knight's shield.
e Schlacht,Schlachten = battle | Die entscheidende *Schlacht* wurde im Tal geschlagen. | The decisive battle was fought in the valley.
r Lehnsherr,Lehnsherren = feudal lord | Dem *Lehnsherrn* wurden Treue und Abgaben geschworen. | Loyalty and dues were sworn to the feudal lord. | Lehns·herr=fief·lord
s Stadtrecht,Stadtrechte = town charter | Im Mittelalter wurde dem Ort das *Stadtrecht* verliehen. | In the Middle Ages the town was granted its charter. | Stadt·recht=town·right
r Geselle,Gesellen = journeyman | Nach der Lehre ging der *Geselle* auf Wanderschaft. | After his apprenticeship the journeyman went traveling for training.
s Handwerk,Handwerke = craft ~ skilled trade | Viele alte *Handwerke* wurden in Zünften streng geregelt. | Many old crafts were strictly regulated inside guilds. | Hand·werk=hand·work
r Kaufmann,Kaufleute = merchant | Ein reicher *Kaufmann* brachte Seide aus dem Süden. | A wealthy merchant brought silk from the south. | Kauf·mann=buy·man
e Handelsmesse,Handelsmessen = trade fair | Auf der *Handelsmesse* wurden Tuche und Gewürze getauscht. | At the trade fair cloth and spices were traded. | Handels·messe=trade·fair
r Wegezoll,Wegezölle = road toll | An der Brücke wurde ein hoher *Wegezoll* verlangt. | A high road toll was charged at the bridge. | Wege·zoll=road·toll
e Pest,- = the plague | Viele Dörfer wurden von der *Pest* schwer getroffen. | Many villages were hit hard by the plague.
r Buchdruck,- = printing ~ invention of movable-type book printing | Durch den *Buchdruck* wurden Schriften viel schneller verbreitet. | Through printing, writings were spread much faster. | Buch·druck=book·printing
e Druckerei,Druckereien = printing shop | In der ersten *Druckerei* wurden Hunderte Blätter hergestellt. | In the first printing shop hundreds of sheets were produced.
s Flugblatt,Flugblätter = pamphlet ~ early printed broadsheet | Jedes neue *Flugblatt* wurde auf dem Markt verteilt. | Every new pamphlet was handed out at the market. | Flug·blatt=flying·sheet
e Bibelübersetzung,Bibelübersetzungen = Bible translation | Die deutsche *Bibelübersetzung* wurde damals rasch bekannt. | The German Bible translation quickly became well known back then. | Bibel·übersetzung=Bible·translation
r Ablasshandel,- = sale of indulgences | Der *Ablasshandel* wurde von Reformatoren scharf kritisiert. | The sale of indulgences was sharply criticized by reformers. | Ablass·handel=indulgence·trade
r Kaiser,Kaiser = emperor | Der junge *Kaiser* wurde im Dom feierlich gekrönt. | The young emperor was solemnly crowned in the cathedral.
r Fürst,Fürsten = prince ~ territorial ruler | Die mächtigen *Fürsten* stritten oft über neue Steuern. | The powerful princes often argued over new taxes.
r Adel,- = nobility | Der niedere *Adel* wohnte häufig auf kleinen Burgen. | The lower nobility often lived in small castles.
e Krönung,Krönungen = coronation | Zur *Krönung* wurden Gäste aus dem ganzen Reich eingeladen. | Guests from the entire empire were invited to the coronation.
errichten = to erect ~ build a tower or fortress | Der steinerne Turm wurde um 1250 *errichtet*. | The stone tower was erected around 1250.
im Jahre = in the year ~ formal historical phrasing | Die Burg wurde *im Jahre* 1180 erstmals erwähnt. | The castle was first mentioned in the year 1180. | @in-the year~Formal dated phrasing used in historical texts and plaques.
s Nibelungenlied,- = Song of the Nibelungs ~ medieval German epic | Im *Nibelungenlied* wird von Mut und Verrat erzählt. | The Song of the Nibelungs tells of courage and betrayal. | Nibelungen·lied=Nibelung·song
e Tarnkappe,Tarnkappen = cloak of invisibility | Mit der *Tarnkappe* wurde der Held völlig unsichtbar. | With the cloak of invisibility the hero became completely invisible. | Tarn·kappe=camouflage·cloak
unverwundbar = invulnerable | Nach der Sage wurde Siegfried fast überall *unverwundbar*. | According to the legend Siegfried became invulnerable almost everywhere. | un·verwundbar=un·vulnerable
// PLACE: castle
# Historical sources, myths, and surviving words | C1
e Primärquelle,Primärquellen = primary source | Jede *Primärquelle* wird von Forschenden genau geprüft. | Every primary source is carefully examined by researchers. | Primär·quelle=primary·source
e Chronik,Chroniken = chronicle | In der städtischen *Chronik* wurde jeder Brand verzeichnet. | Every fire was recorded in the city chronicle.
e Urkunde,Urkunden = charter ~ official historical deed | Die königliche *Urkunde* wurde mit Wachs gesiegelt. | The royal charter was sealed with wax.
s Archiv,Archive = archive | Die Briefe wurden im städtischen *Archiv* sicher aufbewahrt. | The letters were kept safely in the municipal archive.
überliefern = to hand down | Viele Lieder wurden nur mündlich *überliefert*. | Many songs were handed down only orally.
e Inschrift,Inschriften = inscription | Die verwitterte *Inschrift* am Tor wurde kaum erkannt. | The weathered inscription on the gate could barely be made out.
entziffern = to decipher | Die alte Handschrift konnte nur mühsam *entziffert* werden. | The old manuscript could only be deciphered with difficulty.
e Quellenkritik,- = source criticism ~ assessing reliability and bias | Ohne *Quellenkritik* wird manche Legende für Wahrheit gehalten. | Without source criticism many a legend is taken for truth. | Quellen·kritik=source·criticism
e Echtheit,- = authenticity | Die *Echtheit* des Siegels wurde im Labor bestätigt. | The authenticity of the seal was confirmed in the lab.
r Gründungsmythos,Gründungsmythen = founding myth | Um die Stadt entstand früh ein stolzer *Gründungsmythos*. | A proud founding myth formed early around the town. | Gründungs·mythos=founding·myth
verklären = to romanticize ~ idealize the past | Das Mittelalter wird in Romanen häufig *verklärt*. | The Middle Ages are often romanticized in novels.
vereinnahmen = to co-opt ~ claim history for a cause | Die Sage wurde später politisch *vereinnahmt*. | The legend was later co-opted politically.
instrumentalisieren = to instrumentalize ~ exploit for political ends | Alte Heldenbilder wurden leider oft *instrumentalisiert*. | Old heroic images were unfortunately often exploited for political ends.
e Geschichtsschreibung,- = historiography | Die moderne *Geschichtsschreibung* hinterfragt einfache Heldengeschichten. | Modern historiography questions simple tales of heroes. | Geschichts·schreibung=history·writing
e Nachwelt,- = posterity | Das Bauwerk sollte der *Nachwelt* erhalten bleiben. | The structure was meant to be preserved for posterity. | Nach·welt=after·world
r Anachronismus,Anachronismen = anachronism | Eine Uhr im Ritterfilm ist ein klarer *Anachronismus*. | A wristwatch in a knight film is a clear anachronism.
e Kontinuität,Kontinuitäten = continuity | In den Zunftregeln zeigt sich eine lange *Kontinuität*. | The guild rules reveal a long continuity.
in Vergessenheit geraten = to fall into oblivion | Viele kleine Kapellen sind heute *in Vergessenheit geraten*. | Many small chapels have fallen into oblivion today. | @in oblivion get~Standard phrase for people or events no longer remembered.
die Vergangenheit bemühen = to invoke the past | Redner wollten *die Vergangenheit bemühen*, um Macht zu sichern. | Speakers wanted to invoke the past to secure power. | @the past summon~Formal phrase for citing history to justify present claims.
im Laufe der Zeit = over the course of time | Die Burg wurde *im Laufe der Zeit* mehrfach umgebaut. | The castle was rebuilt several times over the course of time. | @in-the course of-the time~Standard narrative phrase marking gradual historical change.
r Pranger,Pranger = pillory ~ survives in the phrase an den Pranger stellen | Früher wurden Betrüger öffentlich an den *Pranger* gestellt. | In the past swindlers were publicly placed in the pillory.
s Kleinod,Kleinodien = jewel ~ treasured heirloom or gem | Die alte Krone gilt als kostbares *Kleinod*. | The old crown is regarded as a precious jewel.
e Obhut,- = safekeeping ~ old word alive in legal and historical prose | Die wertvolle Chronik wurde in sichere *Obhut* gegeben. | The valuable chronicle was placed in safe custody.
e Mär,Mären = tale ~ archaic word for a rumor or story | Über den Schatz kursierte lange eine dunkle *Mär*. | A dark tale circulated for a long time about the treasure.
e Schmach,- = disgrace ~ elevated historical word for humiliation | Die verlorene Schlacht wurde als tiefe *Schmach* empfunden. | The lost battle was felt as a deep disgrace.
r Spießbürger,Spießbürger = narrow-minded burgher ~ originally a spear-carrying townsman | Heute klingt *Spießbürger* spöttisch, früher war das Wort ehrenhaft. | Today Spießbürger sounds mocking, whereas earlier the word was honorable. | Spieß·bürger=spear·citizen
sich entsinnen = to recall ~ elevated literary verb taking the genitive | Kaum noch jemand konnte sich des alten Namens *entsinnen*. | Hardly anyone could still recall the old name.
e Fehde,Fehden = feud ~ medieval conflict still used figuratively | Aus einer alten *Fehde* entstand ein jahrelanger Streit. | An old feud turned into a years-long dispute.
// PLACE: poet
# Short poems, rhythm, old forms, and letters | B2
r Vers,Verse = verse line | Der letzte *Vers* bleibt besonders lange im Ohr. | The final verse stays in the ear especially long.
s Versmaß,Versmaße = meter ~ rhythmic pattern of a poem | Das regelmäßige *Versmaß* macht den Text leicht lesbar. | The regular meter makes the text easy to read. | Vers·maß=verse·measure
r Reim,Reime = rhyme | Ein guter *Reim* klingt natürlich und nie erzwungen. | A good rhyme sounds natural and never forced.
s Reimschema,Reimschemata = rhyme scheme | Wir lesen zunächst das *Reimschema* jeder Strophe ab. | We first read off the rhyme scheme of each stanza. | Reim·schema=rhyme·scheme
r Paarreim,Paarreime = rhyming couplet ~ AABB pattern | Im *Paarreim* klingen zwei Nachbarzeilen sofort zusammen. | In a rhyming couplet two neighboring lines chime right away. | Paar·reim=pair·rhyme
r Kreuzreim,Kreuzreime = alternate rhyme ~ ABAB pattern | Ein *Kreuzreim* verbindet die erste und dritte Zeile. | An alternate rhyme links the first and third line. | Kreuz·reim=cross·rhyme
r Kehrreim,Kehrreime = refrain | Der *Kehrreim* kehrt nach jeder Strophe wieder. | The refrain returns after every stanza. | Kehr·reim=return·rhyme
e Betonung,Betonungen = stress ~ emphasis on a syllable | Eine falsche *Betonung* verändert sofort den ganzen Klang. | A wrong stress immediately changes the whole sound.
e Hebung,Hebungen = stressed beat ~ in verse meter | Jede *Hebung* trägt beim Vorlesen einen klaren Takt. | Every stressed beat carries a clear pulse when read aloud.
e Senkung,Senkungen = unstressed beat ~ in verse meter | Jede *Senkung* wird beim Lesen etwas leiser gesprochen. | Every unstressed beat is spoken a little softer when reading.
r Zeilenumbruch,Zeilenumbrüche = line break | Der *Zeilenumbruch* setzt eine stille Pause im Atem. | The line break places a quiet pause in the breath. | Zeilen·umbruch=line·break
e Ballade,Balladen = ballad ~ narrative poem | Eine alte *Ballade* erzählt oft eine düstere Geschichte. | An old ballad often tells a dark story.
e Lyrik,- = lyric poetry | In der *Lyrik* zählt jedes einzelne Wort doppelt. | In lyric poetry every single word counts twice.
vortragen = to recite | Er möchte das kurze Gedicht heute frei *vortragen*. | He wants to recite the short poem from memory today.
e Schreibweise,Schreibweisen = spelling | Die ältere *Schreibweise* wirkt im Brief zunächst ungewohnt. | The older spelling feels unfamiliar at first in the letter. | Schreib·weise=writing·manner
die alte Rechtschreibung = old spelling ~ pre-1996 German orthography | In alten Büchern begegnet dir noch *die alte Rechtschreibung*. | In old books you still encounter the old spelling. | @the old spelling~German orthography found in editions printed before 1996.
r Odem,- = breath ~ archaic poetic word for Atem | Ein kühler *Odem* zog morgens über das stille Tal. | A cool breath drifted across the quiet valley in the morning.
r Lenz,Lenze = spring ~ poetic word for Frühling | Wenn der *Lenz* kommt, öffnen sich wieder die Fenster. | When spring arrives, the windows open again.
s Antlitz,Antlitze = countenance ~ poetic word for face | Im Mondlicht wirkte ihr *Antlitz* ruhig und ernst. | In the moonlight her countenance appeared calm and serious.
s Haupt,Häupter = head ~ poetic word for Kopf | Der alte Dichter neigte langsam sein graues *Haupt*. | The old poet slowly bowed his gray head.
ward = became ~ archaic past tense of werden | Aus dem jungen Schüler *ward* bald ein bekannter Dichter. | The young student soon became a well-known poet.
ehedem = formerly ~ old-fashioned word for früher | *Ehedem* schrieb man Briefe noch mit Feder und Tinte. | Formerly people still wrote letters with quill and ink.
fürwahr = truly ~ archaic emphatic word for wirklich | Das ist *fürwahr* ein ungewöhnlich stilles Herbstgedicht. | That is truly an unusually quiet autumn poem.
dieweil = while ~ archaic conjunction for während | Sie las den Brief, *dieweil* der Tee langsam abkühlte. | She read the letter while the tea slowly cooled.
gemach = unhurriedly ~ archaic adverb meaning langsam | Geh nur *gemach*, der Weg durch den Wald ist weit. | Just walk unhurriedly, the path through the forest is long.
e Brieffreundschaft,Brieffreundschaften = pen friendship | Aus einer *Brieffreundschaft* entstanden hundert schöne Seiten. | A pen friendship produced a hundred lovely pages. | Brief·freundschaft=letter·friendship
e Handschrift,Handschriften = handwriting ~ also manuscript | Die geschwungene *Handschrift* war trotz ihres Alters gut lesbar. | The flowing handwriting was easy to read despite its age. | Hand·schrift=hand·writing
verfassen = to compose ~ write a poem or formal letter | Sie wollte ein kurzes Gedicht für ihren Bruder *verfassen*. | She wanted to compose a short poem for her brother.
s Postskriptum,Postskripta = postscript ~ note added after a letter signature | Im *Postskriptum* fügte er noch einen kleinen Gruß hinzu. | In the postscript he added one more little greeting.
// PLACE: poet
# Classical voices, imagery, and writing verse | C1
r Zweizeiler,Zweizeiler = couplet ~ two-line stanza | Der kurze *Zweizeiler* fasst das ganze Gedicht zusammen. | The short couplet sums up the whole poem. | Zwei·zeil·er=two·line·-er
e Versform,Versformen = verse form | Das Gedicht nutzt eine strenge *Versform*. | The poem uses a strict verse form. | Vers·form=verse·form
e Wortmelodie,Wortmelodien = cadence, verbal melody | Die ruhige *Wortmelodie* trägt den ganzen Abend. | The calm verbal melody carries the whole evening. | Wort·melodie=word·melody
e Gedankenlyrik,- = reflective poetry ~ poetry driven by ideas | In der *Gedankenlyrik* zählt die Frage mehr als das Bild. | In reflective poetry the question counts more than the image. | Gedanken·lyrik=thought·lyric
e Anapher,Anaphern = anaphora ~ repeating a word at line starts | Die *Anapher* am Zeilenanfang steigert die Spannung. | The anaphora at the start of lines raises the tension.
s Sprachbild,Sprachbilder = figure of speech ~ vivid verbal image | Ein starkes *Sprachbild* bleibt ohne jede Erklärung hängen. | A strong verbal image sticks without any explanation. | Sprach·bild=language·image
r Gleichklang,- = assonance ~ harmony of similar sounds | Der weiche *Gleichklang* der Vokale beruhigt den Satz. | The soft assonance of the vowels calms the sentence. | Gleich·klang=same·sound
e Alliteration,Alliterationen = alliteration | Mit einer knappen *Alliteration* gewinnt die Zeile Schwung. | With a crisp alliteration the line gains momentum.
r Stabreim,Stabreime = head rhyme ~ Germanic alliterative verse | Alte Heldenlieder nutzten statt Endreim oft den *Stabreim*. | Old heroic lays often used head rhyme instead of end rhyme. | Stab·reim=staff·rhyme
e Lautmalerei,- = onomatopoeia | Das Wort Rauschen ist ein Beispiel für *Lautmalerei*. | The word Rauschen is an example of onomatopoeia. | Laut·malerei=sound·painting
r Gedankensprung,Gedankensprünge = leap of thought | Der plötzliche *Gedankensprung* öffnet einen zweiten Sinn. | The sudden leap of thought opens a second meaning. | Gedanken·sprung=thought·leap
e Doppelbödigkeit,- = layered ambiguity | Gerade die *Doppelbödigkeit* macht kurze Texte so fesselnd. | Layered ambiguity is precisely what makes short texts so gripping. | Doppel·bödigkeit=double·bottomedness
r Wortklang,Wortklänge = sound of a word | Manchmal entscheidet allein der *Wortklang* über eine Zeile. | Sometimes the sound of a word alone decides a line. | Wort·klang=word·sound
Sturm und Drang = Storm and Stress ~ movement of young Goethe | Im *Sturm und Drang* standen Gefühl und Aufbruch im Mittelpunkt. | In Sturm und Drang, feeling and upheaval stood center stage. | @storm and urge~Literary movement linked to the young Goethe around 1770.
e Naturlyrik,- = nature poetry | Goethes frühe *Naturlyrik* wirkt bis heute erstaunlich unmittelbar. | Goethe's early nature poetry still feels astonishingly direct today. | Natur·lyrik=nature·lyric
s Dinggedicht,Dinggedichte = object poem ~ form associated with Rilke | Ein *Dinggedicht* beschreibt einen Gegenstand mit ruhiger Schärfe. | An object poem describes a thing with calm precision. | Ding·gedicht=thing·poem
e Verwandlung,Verwandlungen = metamorphosis ~ key motif in Kafka's prose | Das Motiv der *Verwandlung* zeigt Entfremdung im Alltag. | The motif of metamorphosis shows alienation in everyday life.
s Prosagedicht,Prosagedichte = prose poem | Ein *Prosagedicht* verzichtet auf Verse, behält aber Rhythmus. | A prose poem drops verse lines yet keeps its rhythm. | Prosa·gedicht=prose·poem
e Spottdichtung,- = satirical verse ~ mocking poetry like Heine's | Heines scharfe *Spottdichtung* zielte oft auf falschen Stolz. | Heine's sharp satirical verse often aimed at false pride. | Spott·dichtung=mockery·poetry
r Vierzeiler,Vierzeiler = quatrain ~ four-line poem | Versuch heute selbst einen schlichten *Vierzeiler* zu schreiben. | Try writing a simple four-line poem yourself today. | Vier·zeiler=four·liner
e Rohfassung,Rohfassungen = rough draft | Eine *Rohfassung* darf holprig und noch unfertig sein. | A rough draft is allowed to be rough and unfinished. | Roh·fassung=raw·version
feilen = to polish ~ refine wording or verse carefully | Später kannst du geduldig an jeder Zeile *feilen*. | Later you can patiently polish every single line.
e Streichung,Streichungen = deletion ~ cutting an unnecessary word | Eine mutige *Streichung* macht den Text oft stärker. | A bold cut often makes the text stronger.
e Verdichtung,Verdichtungen = condensation ~ from dicht (dense), packing meaning into fewer words | Gute Lyrik entsteht oft durch geduldige *Verdichtung*. | Good lyric poetry often emerges through patient condensation.
e Schlichtheit,- = simplicity ~ restrained poetic clarity | Statt großer Worte hilft oft ruhige *Schlichtheit*. | Calm simplicity often helps more than grand words.
e Auslassung,Auslassungen = omission | Eine gezielte *Auslassung* lässt dem Leser eigenen Raum. | A deliberate omission leaves the reader room of their own.
// PLACE: philosophy
# Freedom, duty, truth, and big questions | C1
e Willensfreiheit,- = free will | Ob wir wirklich *Willensfreiheit* besitzen, bleibt offen. | Whether we truly possess free will remains open. | Willens·freiheit=will·freedom
e Selbstbestimmung,- = self-determination | Ohne *Selbstbestimmung* verliert eine freie Wahl ihr Gewicht. | Without self-determination a free choice loses its weight. | Selbst·bestimmung=self·determination
e Pflichtethik,- = ethics of duty | Kants *Pflichtethik* fragt zuerst nach dem richtigen Prinzip. | Kant's ethics of duty asks first about the right principle. | Pflicht·ethik=duty·ethics
e Glückseligkeit,- = eudaimonia ~ lasting fulfillment beyond passing joy | *Glückseligkeit* meint mehr als ein flüchtiger guter Moment. | Eudaimonia means more than a fleeting good moment. | Glück·seligkeit=happiness·blessedness
e Wahrhaftigkeit,- = truthfulness | *Wahrhaftigkeit* bedeutet, auch vor sich selbst ehrlich zu bleiben. | Truthfulness means staying honest even with yourself.
e Redlichkeit,- = intellectual honesty | Philosophisches Denken beginnt mit schlichter *Redlichkeit* im Zweifel. | Philosophical thinking begins with plain honesty in doubt.
e Beschaffenheit,- = nature ~ intrinsic quality of something | Wir fragen oft nach der wahren *Beschaffenheit* der Dinge. | We often ask about the true nature of things.
e Maxime,Maximen = maxim ~ personal rule guiding an action | Prüfe zuerst, ob deine *Maxime* für alle gelten könnte. | First test whether your maxim could apply to everyone.
der kategorische Imperativ = categorical imperative ~ Kant's universal duty test | Handle so, wie *der kategorische Imperativ* es verlangt. | Act in the way the categorical imperative demands. | @the categorical imperative~Kant's test asking if your rule could bind everyone.
e Urteilskraft,- = faculty of judgment | Arendt betonte, wie zerbrechlich unsere eigene *Urteilskraft* ist. | Arendt emphasized how fragile our own faculty of judgment is. | Urteils·kraft=judgment·power
das Ding an sich = thing-in-itself ~ Kant's reality beyond perception | Nach Kant bleibt uns *das Ding an sich* verborgen. | According to Kant the thing-in-itself stays hidden from us. | @the thing at itself~Kant's phrase for reality independent of how we perceive it.
r Perspektivismus,- = perspectivism ~ truth depending on vantage point | Nietzsches *Perspektivismus* misstraut jedem angeblich absoluten Blick. | Nietzsche's perspectivism distrusts every supposedly absolute gaze.
e Umwertung,Umwertungen = revaluation ~ rethinking inherited values | Eine *Umwertung* fragt neu, was wirklich wertvoll ist. | A revaluation asks anew what is truly valuable. | Um·wertung=re·valuation
e Lebensbejahung,- = affirmation of life | Trotz allem Leid fordert Nietzsche eine mutige *Lebensbejahung*. | Despite all suffering Nietzsche calls for bold affirmation of life. | Lebens·bejahung=life·affirmation
e Pluralität,- = plurality ~ Arendt's condition of diverse equals | Für Arendt entsteht Politik erst durch menschliche *Pluralität*. | For Arendt politics arises only through human plurality.
e Gedankenlosigkeit,- = thoughtlessness ~ Arendt's warning against unthinking obedience | Arendt warnte eindringlich vor bequemer *Gedankenlosigkeit* im Alltag. | Arendt warned urgently against comfortable thoughtlessness in everyday life. | Gedanken·losigkeit=thought·lessness
e Selbsttäuschung,Selbsttäuschungen = self-deception | Schmerzhafte Fragen decken manchmal eine alte *Selbsttäuschung* auf. | Painful questions sometimes uncover an old self-deception. | Selbst·täuschung=self·deception
s Gedankenexperiment,Gedankenexperimente = thought experiment | Ein gutes *Gedankenexperiment* macht verborgene Werte sofort sichtbar. | A good thought experiment makes hidden values visible at once. | Gedanken·experiment=thought·experiment
e Prämisse,Prämissen = premise ~ starting assumption of an argument | Wenn eine *Prämisse* wackelt, fällt das ganze Argument. | If a premise wobbles, the whole argument collapses.
e Gegenprobe,Gegenproben = countercheck ~ testing the opposite case | Mach die *Gegenprobe*: Gilt dein Satz auch umgekehrt? | Do the countercheck: does your claim hold the other way around too? | Gegen·probe=counter·test
r Zirkelschluss,Zirkelschlüsse = circular argument | Ein *Zirkelschluss* setzt heimlich voraus, was bewiesen werden soll. | A circular argument secretly assumes what needs to be proved. | Zirkel·schluss=circle·conclusion
angenommen = supposing ~ introduces a hypothetical case | *Angenommen*, niemand sähe dich — würdest du gleich handeln? | Supposing no one saw you, would you act the same?
allgemeingültig = universally valid | Gibt es eine Regel, die wirklich *allgemeingültig* ist? | Is there a rule that is truly universally valid? | allgemein·gültig=generally·valid
e Begriffsklärung,Begriffsklärungen = clarification of a term | Am Anfang jedes Gesprächs steht eine ehrliche *Begriffsklärung*. | At the start of every conversation stands an honest clarification of terms. | Begriffs·klärung=concept·clarification
e Abgrenzung,Abgrenzungen = demarcation ~ drawing a clear line between concepts | Eine saubere *Abgrenzung* trennt Wissen von bloßem Glauben. | A clean demarcation separates knowledge from mere belief.
s Werturteil,Werturteile = value judgment | Eine Tatsache ist noch längst kein *Werturteil*. | A fact is far from being a value judgment yet. | Wert·urteil=value·judgment
r Selbstzweck,Selbstzwecke = end in itself | Ein Mensch ist immer *Selbstzweck*, niemals bloßes Werkzeug. | A human being is always an end in itself, never a mere tool. | Selbst·zweck=self·purpose
in Frage stellen = to call into question | Wer nachdenkt, darf eigene Gewissheiten *in Frage stellen*. | Whoever reflects may call their own certainties into question. | @in question put~Core philosophical habit of testing what seems obvious.
einen Schritt zurücktreten = to step back ~ gain critical distance | Manchmal musst du *einen Schritt zurücktreten*, um klarer zu sehen. | Sometimes you have to step back to see more clearly. | @a step back-step~Useful expression for examining your own thoughts from afar.
e Gesamtschau,- = holistic view ~ seeing everything together from the summit | Von hier oben gelingt eine ruhige *Gesamtschau* des Tals. | From up here you get a calm holistic view of the valley. | Gesamt·schau=whole·view
der Blick zurück = the look back ~ taking stock of what you have built | *Der Blick zurück* zeigt alles, was du gebaut hast. | The look back shows everything that you have built. | @the look back~Reflective phrase for surveying the path from the valley top.
`);

addWordPack(`
// === Batch B14 ===
// PLACE: dock
# Machine parts, measurement and passive workflow | B2
s Zahnrad,Zahnräder = gear wheel | Das große *Zahnrad* wird jetzt ausgetauscht. | The big gear wheel is being replaced now. | Zahn·rad=tooth·wheel
s Ventil,Ventile = valve | Vor dem Start wird das *Ventil* geprüft. | Before starting, the valve is checked.
r Kolben,Kolben = piston | Der *Kolben* bewegt sich gleichmäßig im Zylinder. | The piston moves evenly inside the cylinder.
e Antriebswelle,Antriebswellen = drive shaft | Die *Antriebswelle* wird präzise ausgerichtet. | The drive shaft is aligned precisely. | Antriebs·welle=drive·shaft
s Kugellager,Kugellager = ball bearing | Das defekte *Kugellager* wird sofort ersetzt. | The defective ball bearing is replaced immediately. | Kugel·lager=ball·bearing
s Getriebe,Getriebe = gearbox ~ Also means transmission in vehicles | Im *Getriebe* wird das Öl regelmäßig gewechselt. | The oil in the gearbox is changed regularly.
s Gehäuse,Gehäuse = housing ~ Protective outer shell of a machine | Das *Gehäuse* schützt die Elektronik vor Wasser. | The housing protects the electronics from water.
e Schweißnaht,Schweißnähte = weld seam | Jede *Schweißnaht* wird per Röntgen geprüft. | Every weld seam is checked by X-ray. | Schweiß·naht=weld·seam
s Bauteil,Bauteile = component ~ Structural or machine part | Dieses *Bauteil* wird erst morgen geliefert. | This component will not be delivered until tomorrow. | Bau·teil=build·part
r Sensor,Sensoren = sensor | Ein *Sensor* misst die Temperatur im Motorraum. | A sensor measures the temperature in the engine room.
e Schiffsschraube,Schiffsschrauben = ship propeller | Die neue *Schiffsschraube* wird im Trockendock befestigt. | The new ship propeller is attached in the dry dock. | Schiffs·schraube=ship·screw~Literally ship's screw, fitting the shipyard setting.
r Antrieb,Antriebe = drive unit ~ Propulsion or drive mechanism | Der elektrische *Antrieb* läuft überraschend leise. | The electric drive unit runs surprisingly quietly. | An·trieb=on·drive
e Wartung,Wartungen = maintenance ~ Scheduled servicing | Die jährliche *Wartung* ist im Plan vermerkt. | The annual maintenance is noted in the schedule.
e Fertigung,Fertigungen = manufacturing | In der *Fertigung* wird rund um die Uhr gearbeitet. | In manufacturing, work runs around the clock.
s Werkstück,Werkstücke = workpiece | Das *Werkstück* wird sicher eingespannt. | The workpiece is clamped securely. | Werk·stück=work·piece
r Arbeitsschritt,Arbeitsschritte = work step | Jeder *Arbeitsschritt* wird einzeln dokumentiert. | Each work step is documented separately. | Arbeits·schritt=work·step
r Messschieber,Messschieber = caliper ~ Sliding gauge for small dimensions | Mit dem *Messschieber* prüfen wir die exakte Breite. | With the caliper we check the exact width. | Mess·schieber=measure·slider
r Durchmesser,Durchmesser = diameter | Der *Durchmesser* beträgt genau zwölf Zentimeter. | The diameter is exactly twelve centimetres. | Durch·messer=through·measurer
e Konstruktionszeichnung,Konstruktionszeichnungen = engineering drawing | Die Maße stehen in der *Konstruktionszeichnung*. | The dimensions are listed in the engineering drawing. | Konstruktions·zeichnung=design·drawing
s Drehmoment,Drehmomente = torque | Die Schraube wird mit hohem *Drehmoment* angezogen. | The bolt is tightened with high torque. | Dreh·moment=turn·moment
r Probelauf,Probeläufe = test run | Nach der Montage folgt ein kurzer *Probelauf*. | After assembly a short test run follows. | Probe·lauf=trial·run
s Prüfprotokoll,Prüfprotokolle = inspection report | Das Ergebnis wird im *Prüfprotokoll* festgehalten. | The result is recorded in the inspection report. | Prüf·protokoll=check·record
schweißen = to weld | Die Stahlplatten werden hier sauber *geschweißt*. | The steel plates are welded cleanly here.
fräsen = to mill ~ Cut metal precisely with a rotating tool | Das Aluminiumteil wird auf den Millimeter *gefräst*. | The aluminium part is milled to the millimetre.
schmieren = to lubricate ~ Oil or grease moving parts | Alle Gelenke werden wöchentlich neu *geschmiert*. | All joints are freshly lubricated every week.
löten = to solder | Die feinen Kontakte werden sorgfältig *gelötet*. | The fine contacts are soldered carefully.
kalibrieren = to calibrate ~ Adjust a gauge against a reference | Vor Schichtbeginn wird jedes Gerät *kalibriert*. | Before the shift starts, every device is calibrated.
verschrauben = to bolt together | Der Deckel wird mit sechs Bolzen *verschraubt*. | The cover is bolted down with six bolts. | ver·schrauben=fasten·screw
lackieren = to coat, paint ~ Apply protective industrial paint | Der Schiffsrumpf wird zweimal mit Schutzlack *lackiert*. | The ship's hull is coated twice with protective paint.
in Betrieb nehmen = to commission ~ Formally start up a machine | Die neue Pumpe wird morgen *in Betrieb genommen*. | The new pump will be commissioned tomorrow. | @in operation take~Formal phrase for starting up a machine or plant.
hydraulisch = hydraulic | Die schwere Klappe wird *hydraulisch* angehoben. | The heavy hatch is lifted hydraulically.
wartungsarm = low-maintenance | Kunden wünschen sich einen besonders *wartungsarmen* Motor. | Customers want an especially low-maintenance motor. | wartungs·arm=maintenance·low
# Precision, fault analysis and engineering standards | C1
e Konstruktion,Konstruktionen = engineering design | Die neue *Konstruktion* spart deutlich Gewicht ein. | The new engineering design saves considerable weight.
r Konstruktionsfehler,Konstruktionsfehler = design flaw | Ein *Konstruktionsfehler* wurde erst im Dauertest entdeckt. | A design flaw was only spotted during endurance testing. | Konstruktions·fehler=design·fault
e Sollbruchstelle,Sollbruchstellen = predetermined breaking point ~ Weak point built in to fail first | Diese *Sollbruchstelle* schützt das teurere Getriebe. | This predetermined breaking point protects the costlier gearbox. | Soll·bruch·stelle=should·break·spot~Protects pricier parts, or cynically limits lifespan.
e Materialermüdung,Materialermüdungen = material fatigue | Nach Jahren droht bei Stahl *Materialermüdung*. | After years, steel faces the risk of material fatigue. | Material·ermüdung=material·fatigue
r Verschleiß,- = wear and tear | Durch Reibung entsteht unvermeidlich *Verschleiß*. | Friction inevitably causes wear and tear.
e Korrosion,- = corrosion | Salzwasser beschleunigt die *Korrosion* am Rumpf. | Salt water accelerates corrosion on the hull.
r Haarriss,Haarrisse = hairline crack | Per Ultraschall wird selbst ein *Haarriss* erkannt. | By ultrasound, even a hairline crack is detected. | Haar·riss=hair·crack
e Undichtigkeit,Undichtigkeiten = leak ~ Spot or tendency where fluid escapes | Eine kleine *Undichtigkeit* wurde am Flansch behoben. | A small leak was fixed at the flange.
e Unwucht,Unwuchten = imbalance ~ Uneven mass in a spinning part | Die starke *Unwucht* bringt die Welle zum Vibrieren. | The strong imbalance makes the shaft vibrate.
e Fehlerursache,Fehlerursachen = root cause ~ Underlying cause of a fault | Die genaue *Fehlerursache* wird noch untersucht. | The exact root cause is still being investigated. | Fehler·ursache=fault·cause
r Ausschuss,- = scrap ~ Rejected defective units in production | Zu viel *Ausschuss* verteuert die gesamte Produktion. | Too much scrap drives up the entire production cost.
r Prototyp,Prototypen = prototype | Der erste *Prototyp* wird nächste Woche getestet. | The first prototype will be tested next week.
e Serienreife,- = production readiness | Das System hat endlich die *Serienreife* erreicht. | The system has finally reached production readiness. | Serien·reife=series·maturity
s Lastenheft,Lastenhefte = requirements specification ~ Client document stating what must work | Alle Kundenwünsche stehen klar im *Lastenheft*. | All client requirements are clearly stated in the specification. | Lasten·heft=loads·booklet~Client document listing what a system must achieve.
s Pflichtenheft,Pflichtenhefte = functional specification ~ Contractor plan answering the Lastenheft | Die technische Umsetzung wird im *Pflichtenheft* beschrieben. | The technical implementation is described in the functional spec. | Pflichten·heft=duties·booklet~Contractor plan replying to the Lastenheft.
e Industrienorm,Industrienormen = industrial standard ~ e.g. DIN norms in Germany | Jedes Bauteil wird nach *Industrienorm* gefertigt. | Every component is manufactured to industrial standard. | Industrie·norm=industry·norm~German industrial standards are known as DIN norms.
e Maßhaltigkeit,- = dimensional accuracy | Die *Maßhaltigkeit* wird per Laser überprüft. | Dimensional accuracy is verified by laser. | Maß·haltigkeit=measure·holding
e Fertigungstoleranz,Fertigungstoleranzen = manufacturing tolerance | Diese Abweichung überschreitet die *Fertigungstoleranz*. | This deviation exceeds the manufacturing tolerance. | Fertigungs·toleranz=production·tolerance
e Zugfestigkeit,- = tensile strength | Der neue Stahl bietet eine enorme *Zugfestigkeit*. | The new steel offers enormous tensile strength. | Zug·festigkeit=pull·strength
e Belastungsprobe,Belastungsproben = stress test | Die Brücke wird einer strengen *Belastungsprobe* unterzogen. | The bridge is subjected to a strict stress test. | Belastungs·probe=load·test
e Stichprobe,Stichproben = random sample check | Einmal täglich wird eine *Stichprobe* gezogen. | Once a day a random sample check is taken. | Stich·probe=stab·test~From piercing a sack to sample grain inside.
e Stillstandszeit,Stillstandszeiten = downtime ~ Time a machine stands idle | Kurze *Stillstandszeiten* sichern die Termintreue. | Short downtimes ensure on-time delivery. | Stillstands·zeit=standstill·time
e Wertarbeit,- = quality workmanship ~ Often deutsche Wertarbeit as a brand image | Der Betrieb wirbt noch mit deutscher *Wertarbeit*. | The workshop still advertises German quality workmanship. | Wert·arbeit=value·work~Often paired with deutsche for reliable craftsmanship.
e Ingenieurskunst,- = engineering skill ~ Prestigious image of German engineering | Diese Schleuse gilt als Meisterwerk der *Ingenieurskunst*. | This lock is seen as a masterpiece of engineering skill. | Ingenieurs·kunst=engineer·art
überkonstruiert = over-engineered ~ More complex than strictly necessary | Kritiker finden das alte Modell völlig *überkonstruiert*. | Critics find the old model completely over-engineered. | über·konstruiert=over·engineered
passgenau = precision-fit | Alle Teile werden *passgenau* aufeinander abgestimmt. | All parts are matched to fit each other precisely. | pass·genau=fit·exact
ausfallsicher = fail-safe | Die Steuerung muss auch bei Sturm *ausfallsicher* bleiben. | The control system must stay fail-safe even in a storm. | ausfall·sicher=outage·safe
reproduzierbar = reproducible | Gute Messergebnisse müssen jederzeit *reproduzierbar* sein. | Good measurement results must be reproducible at any time.
beheben = to rectify ~ Fix a technical fault | Der Fehler wird noch heute *behoben*. | The fault will be rectified today.
nachrüsten = to retrofit ~ Upgrade existing equipment later | Ältere Schiffe werden mit Filtern *nachgerüstet*. | Older ships are being retrofitted with filters. | nach·rüsten=after·equip
freigeben = to clear for use ~ Formally approve after testing | Erst nach der Prüfung wird die Anlage *freigegeben*. | Only after testing is the system cleared for use. | frei·geben=free·give
in Serie gehen = to enter mass production | Nächstes Jahr soll der Motor *in Serie gehen*. | Next year the motor is due to enter mass production. | @in series go~Starts mass production after prototyping.
// PLACE: data
# Software, networks, bugs and plain explanations | B2
e Datenbank,Datenbanken = database | Alle Kundendaten liegen in einer zentralen *Datenbank*. | All customer data sits in a central database. | Daten·bank=data·bank
s Rechenzentrum,Rechenzentren = data centre | Unser *Rechenzentrum* läuft komplett mit Ökostrom. | Our data centre runs completely on green electricity. | Rechen·zentrum=computing·centre
r Quellcode,Quellcodes = source code ~ Short form Code is normal German | Wir prüfen den *Quellcode* vor jeder Veröffentlichung. | We check the source code before every release. | Quell·code=source·code
s Betriebssystem,Betriebssysteme = operating system | Bitte aktualisiere zuerst dein *Betriebssystem*. | Please update your operating system first. | Betriebs·system=operating·system
e Nutzeroberfläche,Nutzeroberflächen = user interface ~ Devs casually say UI | Die neue *Nutzeroberfläche* wirkt viel übersichtlicher. | The new user interface looks much clearer. | Nutzer·oberfläche=user·surface
r Arbeitsspeicher,- = RAM ~ Literally working memory | Mit zu wenig *Arbeitsspeicher* wird der Laptop langsam. | With too little RAM the laptop gets slow. | Arbeits·speicher=work·memory
e Festplatte,Festplatten = hard drive | Meine *Festplatte* ist fast komplett voll. | My hard drive is almost completely full. | Fest·platte=solid·disk
r Datensatz,Datensätze = data record ~ Also means dataset | Ein einzelner *Datensatz* fehlt in der Tabelle. | A single data record is missing from the table. | Daten·satz=data·set
e Abfrage,Abfragen = query ~ Database or search request | Die *Abfrage* dauert diesmal nur zwei Sekunden. | The query takes only two seconds this time. | Ab·frage=off·query
r Router,Router = router ~ English loanword is standard German | Starte einfach den *Router* kurz neu. | Just restart the router briefly.
e Bandbreite,Bandbreiten = bandwidth | Für Videokonferenzen brauchen wir mehr *Bandbreite*. | For video calls we need more bandwidth. | Band·breite=band·width
e Latenz,Latenzen = latency ~ Delay in a network connection | Eine hohe *Latenz* stört beim Spielen extrem. | High latency is extremely annoying when gaming.
s Datenpaket,Datenpakete = data packet | Jedes *Datenpaket* findet seinen Weg durchs Netz. | Every data packet finds its way across the net. | Daten·paket=data·packet
r Zugriff,Zugriffe = access | Ohne Passwort hast du keinen *Zugriff* darauf. | Without a password you have no access to it. | Zu·griff=to·grip
e Firewall,Firewalls = firewall ~ English loanword is standard German | Die *Firewall* blockiert verdächtige Verbindungen sofort. | The firewall blocks suspicious connections immediately.
e IP-Adresse,IP-Adressen = IP address | Jedes Gerät erhält eine eigene *IP-Adresse*. | Every device receives its own IP address.
e Ausfallzeit,Ausfallzeiten = downtime ~ System or server outage time | Die *Ausfallzeit* betrug gestern nur fünf Minuten. | Yesterday's downtime was only five minutes. | Ausfall·zeit=outage·time
r Datenverkehr,- = data traffic ~ IT teams also say Traffic | Nachts ist der *Datenverkehr* deutlich geringer. | At night the data traffic is much lower. | Daten·verkehr=data·traffic
r Bug,Bugs = software bug ~ Normal English loanword in German IT | Wir haben diesen *Bug* endlich gefunden. | We finally found this bug.
r Patch,Patches = patch ~ Normal English loanword in German IT | Der neue *Patch* behebt das Problem sofort. | The new patch fixes the problem immediately.
e Endlosschleife,Endlosschleifen = infinite loop | Das Programm hängt in einer *Endlosschleife* fest. | The programme is stuck in an infinite loop. | Endlos·schleife=endless·loop
r Systemabsturz,Systemabstürze = system crash | Nach dem *Systemabsturz* war die Datei weg. | After the system crash the file was gone. | System·absturz=system·crash
e Fehlerbehebung,Fehlerbehebungen = troubleshooting ~ Fixing faults or bugs | Die *Fehlerbehebung* dauert leider bis heute Abend. | Troubleshooting will unfortunately take until this evening. | Fehler·behebung=fault·removal
kompatibel = compatible | Die alte App ist hiermit nicht *kompatibel*. | The old app is not compatible with this.
fehleranfällig = error-prone | Manuelle Eingaben sind oft sehr *fehleranfällig*. | Manual entries are often very error-prone. | fehler·anfällig=fault·prone
zurücksetzen = to reset ~ Say zurücksetzen rather than Denglisch resetten | Im Notfall kannst du das Handy *zurücksetzen*. | In an emergency you can reset the phone. | zurück·setzen=back·set
einspielen = to deploy ~ Install a patch or update | Das Team will das Update nachts *einspielen*. | The team wants to deploy the update at night. | ein·spielen=in·play~Standard German IT verb for installing updates.
abrufen = to fetch ~ Retrieve data from a server | Du kannst die Rechnung online *abrufen*. | You can fetch the invoice online. | ab·rufen=off·call
entpacken = to unzip ~ Unpack a compressed archive | Zuerst musst du das Archiv kurz *entpacken*. | First you have to unzip the archive briefly. | ent·packen=un·pack
zwischenspeichern = to cache ~ Save temporarily for faster access | Der Browser darf Seiten lokal *zwischenspeichern*. | The browser may cache pages locally. | zwischen·speichern=between·save
laienverständlich = plain-language ~ Easy for non-experts to understand | Erkläre das Problem bitte möglichst *laienverständlich*. | Please explain the problem as plainly as possible. | laien·verständlich=layperson·understandable
einfach ausgedrückt = put simply ~ Helps explain tech jargon plainly | *Einfach ausgedrückt* merkt sich das System deine Auswahl. | Put simply, the system remembers your choice. | @simply expressed~Transition for translating jargon into plain German.
# AI systems, security, ethics and regulation | C1
e Rechenleistung,- = computing power | Große Modelle brauchen enorm viel *Rechenleistung*. | Large models need an enormous amount of computing power. | Rechen·leistung=computing·power
p Trainingsdaten,- = training data | Die Qualität der *Trainingsdaten* prägt das Ergebnis. | The quality of the training data shapes the result. | Trainings·daten=training·data
s Sprachmodell,Sprachmodelle = language model | Ein modernes *Sprachmodell* schreibt erstaunlich flüssig. | A modern language model writes astonishingly fluently. | Sprach·modell=language·model
das neuronale Netz = neural network | *Das neuronale Netz* erkennt Muster in Bildern sehr schnell. | The neural network recognises patterns in images very quickly. | @the neural network~Standard German term for an AI neural network.
die Künstliche Intelligenz = artificial intelligence ~ Abbreviated KI not AI in German | *Die Künstliche Intelligenz* verändert viele Berufe spürbar. | Artificial intelligence is noticeably changing many professions. | @the artificial intelligence~German uses the abbreviation KI rather than AI.
r Prompt,Prompts = prompt ~ English loanword is standard in German AI | Ein klarer *Prompt* liefert deutlich bessere Antworten. | A clear prompt yields markedly better answers.
e Halluzination,Halluzinationen = AI hallucination ~ Plausible but invented model output | Man sollte KI-Antworten stets auf *Halluzinationen* prüfen. | You should always check AI answers for hallucinations.
e Mustererkennung,- = pattern recognition | Starke *Mustererkennung* hilft auch in der Medizin. | Strong pattern recognition also helps in medicine. | Muster·erkennung=pattern·recognition
e Datenverzerrung,Datenverzerrungen = data bias ~ Bias is also normal in tech teams | Eine *Datenverzerrung* benachteiligt oft kleinere Gruppen. | Data bias often disadvantages smaller groups. | Daten·verzerrung=data·distortion
e Überanpassung,- = overfitting ~ Model memorising training data | Bei *Überanpassung* versagt das Modell bei neuen Daten. | With overfitting the model fails on new data. | Über·anpassung=over·fitting
r Schwellenwert,Schwellenwerte = threshold value | Ab diesem *Schwellenwert* schlägt das System Alarm. | Above this threshold value the system raises an alarm. | Schwellen·wert=threshold·value
e Sicherheitslücke,Sicherheitslücken = security vulnerability | Die *Sicherheitslücke* wurde rasch geschlossen. | The security vulnerability was closed quickly. | Sicherheits·lücke=security·gap
r Cyberangriff,Cyberangriffe = cyberattack ~ Cyber prefix is standard German now | Ein *Cyberangriff* legte die Klinik lahm. | A cyberattack paralysed the clinic. | Cyber·angriff=cyber·attack
e Schadsoftware,- = malware ~ Malware is equally normal in IT | Ein einziger Klick lud die *Schadsoftware* herunter. | A single click downloaded the malware. | Schad·software=harm·software
e Erpressungssoftware,- = ransomware ~ News uses this while IT says Ransomware | Die *Erpressungssoftware* blockierte alle Dateien. | The ransomware blocked all files. | Erpressungs·software=extortion·software
s Phishing,- = phishing ~ English loanword is the normal German word | Die Polizei warnt aktuell wieder vor *Phishing*. | Police are currently warning again about phishing.
e Zweifaktor-Authentifizierung,- = two-factor authentication ~ Often shortened to 2FA | Aktiviere jetzt die *Zweifaktor-Authentifizierung* für dein Konto. | Activate two-factor authentication for your account now.
e Ende-zu-Ende-Verschlüsselung,- = end-to-end encryption | Der Messenger nutzt durchgehend *Ende-zu-Ende-Verschlüsselung*. | The messenger uses end-to-end encryption throughout.
e Sicherheitsprüfung,Sicherheitsprüfungen = security audit ~ Security-Audit sounds like Denglisch | Jedes System durchläuft eine jährliche *Sicherheitsprüfung*. | Every system undergoes an annual security audit. | Sicherheits·prüfung=security·check
s Einfallstor,Einfallstore = gateway for attackers | Alte Plug-ins sind ein häufiges *Einfallstor*. | Old plug-ins are a frequent gateway for attackers. | Einfalls·tor=invasion·gate~Figurative term for a weak entry point.
e Nachvollziehbarkeit,- = traceability ~ Transparency of automated decisions | Bei Entscheidungen zählt vor allem die *Nachvollziehbarkeit*. | In decisions, traceability matters above all.
e Urheberrechtsverletzung,Urheberrechtsverletzungen = copyright infringement | Die Kläger werfen dem Anbieter *Urheberrechtsverletzung* vor. | The plaintiffs accuse the provider of copyright infringement. | Urheberrechts·verletzung=copyright·violation
e Datenminimierung,- = data minimisation ~ Core GDPR principle | Das Prinzip der *Datenminimierung* verbietet unnötiges Sammeln. | The principle of data minimisation forbids unnecessary collection. | Daten·minimierung=data·minimisation
e Zweckbindung,- = purpose limitation ~ Using data only for the stated aim | Dank der *Zweckbindung* bleiben Daten nicht frei nutzbar. | Thanks to purpose limitation, data is not freely reusable. | Zweck·bindung=purpose·binding
e Aufsichtsbehörde,Aufsichtsbehörden = supervisory authority | Die *Aufsichtsbehörde* kann hohe Bußgelder verhängen. | The supervisory authority can impose steep fines. | Aufsichts·behörde=supervision·authority
e Kennzeichnungspflicht,Kennzeichnungspflichten = labelling obligation ~ Mandatory disclosure of AI content | Politiker diskutieren eine klare *Kennzeichnungspflicht*. | Politicians are debating a clear labelling obligation. | Kennzeichnungs·pflicht=labelling·duty
e Datenschutz-Grundverordnung,- = GDPR ~ Abbreviated DSGVO in Germany | Firmen in Europa folgen der *Datenschutz-Grundverordnung*. | Companies in Europe follow the GDPR.
quelloffen = open-source ~ Open Source is equally common in tech | Ein *quelloffenes* Modell lässt sich leichter prüfen. | An open-source model is easier to inspect. | quell·offen=source·open
datenschutzkonform = privacy-compliant ~ Compliant with GDPR rules | Wir arbeiten streng *datenschutzkonform*. | We work in strict compliance with privacy rules. | datenschutz·konform=data-protection·compliant
anfällig = vulnerable ~ Susceptible to attacks or errors | Ungepflegte Server sind besonders *anfällig*. | Unmaintained servers are especially vulnerable.
absichern = to safeguard ~ Protect systems against threats | Wir müssen das Netz gegen Ausfälle *absichern*. | We have to safeguard the network against outages. | ab·sichern=off·secure
verfälschen = to distort ~ Skew data or results | Schlechte Stichproben können jedes Ergebnis *verfälschen*. | Bad samples can distort any result. | ver·fälschen=make·false
// PLACE: energy
# Power generation, grids, efficiency and bills | B2
e Energie,Energien = energy
r Strom,- = electricity, stream
e Spannung,Spannungen = voltage, tension
e Windkraftanlage,Windkraftanlagen = wind power plant, wind turbine (technical) ~ Technical term for a wind unit | Hinter dem Deich steht eine große *Windkraftanlage*. | Behind the dyke stands a large wind turbine. | Windkraft·anlage=wind-power·plant
s Windrad,Windräder = wind turbine (everyday) ~ Everyday word for tower and blades | Vom Zug aus sieht man viele *Windräder*. | From the train you can see many wind turbines. | Wind·rad=wind·wheel
e Photovoltaik,- = photovoltaics ~ Solar electricity technology | Auf dem Hallendach lohnt sich *Photovoltaik*. | Photovoltaics pay off on the warehouse roof.
e Wasserkraft,- = hydropower | Im Süden liefert *Wasserkraft* einen großen Anteil. | In the south hydropower supplies a large share. | Wasser·kraft=water·power
e Geothermie,- = geothermal energy | *Geothermie* nutzt die Wärme tief im Boden. | Geothermal energy uses heat deep underground.
e Braunkohle,- = lignite ~ Brown coal mined near the surface | Alte Kraftwerke verbrennen noch immer *Braunkohle*. | Old power plants still burn lignite. | Braun·kohle=brown·coal
e Kernenergie,- = nuclear energy ~ Atomkraft is more colloquial | Viele Länder nutzen weiter *Kernenergie* zur Stromerzeugung. | Many countries continue using nuclear energy for electricity. | Kern·energie=core·energy
s Kohlekraftwerk,Kohlekraftwerke = coal-fired power plant | Das *Kohlekraftwerk* geht nächstes Jahr vom Netz. | The coal-fired power plant leaves the grid next year. | Kohle·kraftwerk=coal·power-plant
s Gaskraftwerk,Gaskraftwerke = gas-fired power plant | Ein *Gaskraftwerk* kann sehr schnell hochfahren. | A gas-fired power plant can ramp up very quickly. | Gas·kraftwerk=gas·power-plant
e Turbine,Turbinen = turbine | Dampf treibt im Inneren die schwere *Turbine* an. | Steam drives the heavy turbine inside.
r Generator,Generatoren = generator | Der *Generator* wandelt Bewegung in Strom um. | The generator converts motion into electricity.
s Rotorblatt,Rotorblätter = rotor blade | Ein einziges *Rotorblatt* ist siebzig Meter lang. | A single rotor blade is seventy metres long. | Rotor·blatt=rotor·blade
r Wechselrichter,Wechselrichter = inverter ~ Converts solar DC to AC power | Im Keller hängt der neue *Wechselrichter*. | The new inverter hangs in the cellar. | Wechsel·richter=change·rectifier
s Stromnetz,Stromnetze = power grid | Das europäische *Stromnetz* verbindet viele Länder. | The European power grid connects many countries. | Strom·netz=power·grid
e Hochspannungsleitung,Hochspannungsleitungen = high-voltage line | Die *Hochspannungsleitung* führt bis in den Süden. | The high-voltage line runs all the way south. | Hochspannungs·leitung=high-voltage·line
s Umspannwerk,Umspannwerke = substation ~ Steps voltage up or down | Im *Umspannwerk* wird die Spannung heruntergesetzt. | In the substation the voltage is stepped down. | Umspann·werk=transform·station
r Transformator,Transformatoren = transformer | Ein *Transformator* brummt leise hinter dem Zaun. | A transformer hums quietly behind the fence.
r Gleichstrom,- = direct current ~ Abbreviated DC | Solarmodule erzeugen zunächst *Gleichstrom*. | Solar modules first generate direct current. | Gleich·strom=equal·current
r Wechselstrom,- = alternating current ~ Abbreviated AC | Aus der Steckdose kommt *Wechselstrom*. | Alternating current comes out of the wall socket. | Wechsel·strom=alternating·current
r Stromzähler,Stromzähler = electricity meter | Der neue *Stromzähler* misst digital und exakt. | The new electricity meter measures digitally and precisely. | Strom·zähler=power·counter
e Kilowattstunde,Kilowattstunden = kilowatt-hour ~ Billing unit for electricity | Eine *Kilowattstunde* kostet aktuell dreißig Cent. | One kilowatt-hour currently costs thirty cents. | Kilowatt·stunde=kilowatt·hour
r Stromtarif,Stromtarife = electricity tariff | Wir wechseln bald in einen günstigeren *Stromtarif*. | We are soon switching to a cheaper electricity tariff. | Strom·tarif=power·tariff
r Abschlag,Abschläge = monthly instalment ~ Estimated monthly utility payment | Unser monatlicher *Abschlag* wurde leicht erhöht. | Our monthly instalment was raised slightly.
e Nachzahlung,Nachzahlungen = back payment ~ Extra owed after annual meter reading | Wegen der Heizung droht eine hohe *Nachzahlung*. | Because of the heating, a steep back payment looms. | Nach·zahlung=after·payment
r Wirkungsgrad,Wirkungsgrade = efficiency rating ~ Share of input turned into useful power | Moderne Anlagen haben einen höheren *Wirkungsgrad*. | Modern plants have a higher efficiency rating. | Wirkungs·grad=effect·degree
einspeisen = to feed in ~ Supply electricity into the grid | Solarstrom wird tagsüber direkt ins Netz *eingespeist*. | Solar power is fed directly into the grid by day. | ein·speisen=in·feed
drosseln = to throttle ~ Cut output briefly to protect the grid | Bei Überlast müssen wir den Park *drosseln*. | During overload we have to throttle the wind farm.
ablesen = to read a meter ~ Record usage from a gauge | Ende des Monats muss ich den Zähler *ablesen*. | At the end of the month I have to read the meter. | ab·lesen=off·read
# Energy transition, storage and grid statistics | C1
e Energiewende,- = energy transition ~ Shift to renewable power generation | Die *Energiewende* erfordert Speicher und neue Leitungen. | The energy transition requires storage and new lines. | Energie·wende=energy·turn
e Grundlast,- = baseload ~ Minimum continuous grid demand | Die *Grundlast* muss zu jeder Tageszeit gedeckt sein. | The baseload must be covered at every hour of the day. | Grund·last=base·load
e Spitzenlast,- = peak load ~ Short-term highest grid demand | Abends erreicht der Bedarf die *Spitzenlast*. | In the evening demand reaches peak load. | Spitzen·last=peak·load
e Netzstabilität,- = grid stability | Regelkraftwerke sichern die *Netzstabilität* in Echtzeit. | Balancing power plants secure grid stability in real time. | Netz·stabilität=grid·stability
e Versorgungssicherheit,- = security of supply | Auch im Winter hat die *Versorgungssicherheit* Vorrang. | Even in winter, security of supply takes priority. | Versorgungs·sicherheit=supply·security
r Netzengpass,Netzengpässe = grid bottleneck | Ein *Netzengpass* bremst den Transport nach Süden. | A grid bottleneck slows transport to the south. | Netz·engpass=grid·bottleneck
r Batteriespeicher,Batteriespeicher = battery storage unit | Große *Batteriespeicher* fangen kurzfristige Spitzen auf. | Large battery storage units absorb short-term peaks. | Batterie·speicher=battery·storage
s Pumpspeicherkraftwerk,Pumpspeicherkraftwerke = pumped-storage plant | Das *Pumpspeicherkraftwerk* speichert Überschussstrom in Bergseen. | The pumped-storage plant stores surplus power in mountain lakes. | Pumpspeicher·kraftwerk=pumped-storage·power-plant
r Wasserstoff,- = hydrogen | Grüner *Wasserstoff* gilt als Speicher für die Industrie. | Green hydrogen is seen as storage for industry. | Wasser·stoff=water·substance
e Dunkelflaute,Dunkelflauten = dunkelflaute ~ Calm cloudy spell with little wind or sun | In einer *Dunkelflaute* springen Reservekraftwerke ein. | During a dunkelflaute, backup power plants step in. | Dunkel·flaute=dark·lull~German energy term now widely used in English too.
e Abregelung,Abregelungen = curtailment ~ Throttling renewables during grid overload | Die *Abregelung* vermeidet überlastete Stromleitungen. | Curtailment prevents overloaded power lines. | Ab·regelung=down·regulation
r Strommix,- = electricity mix ~ Share of sources in total supply | Der Anteil Erneuerbarer im *Strommix* wächst stetig. | The renewable share in the electricity mix grows steadily. | Strom·mix=power·mix
e Abwärme,- = waste heat | Die *Abwärme* wird direkt ins Wärmenetz geleitet. | The waste heat is piped directly into the heating grid. | Ab·wärme=off·heat
witterungsabhängig = weather-dependent | Windstrom bleibt von Natur aus *witterungsabhängig*. | Wind power remains inherently weather-dependent. | witterungs·abhängig=weather·dependent
r Flächenbedarf,- = land requirement | Der *Flächenbedarf* großer Solarparks sorgt für Debatten. | The land requirement of large solar parks sparks debate. | Flächen·bedarf=area·need
r Mindestabstand,Mindestabstände = minimum setback ~ Required gap from turbines to homes | Zum Dorf gilt ein fester *Mindestabstand*. | A fixed minimum setback applies to the village. | Mindest·abstand=minimum·distance
r Schattenschlag,- = shadow flicker ~ Moving blade shadows on nearby homes | Anwohner klagen vor allem über den *Schattenschlag*. | Residents complain mainly about the shadow flicker. | Schatten·schlag=shadow·stroke
r Vogelschlag,- = bird strike ~ Collisions with spinning rotor blades | Kameras reduzieren den *Vogelschlag* am Windpark. | Cameras reduce bird strikes at the wind farm. | Vogel·schlag=bird·strike
s Landschaftsbild,Landschaftsbilder = visual landscape | Neue Masten verändern das gewohnte *Landschaftsbild*. | New pylons alter the familiar visual landscape. | Landschafts·bild=landscape·picture
e Stromtrasse,Stromtrassen = power line corridor | Die neue *Stromtrasse* stößt lokal auf Widerstand. | The new power line corridor meets local resistance. | Strom·trasse=power·route
s Erdkabel,Erdkabel = underground cable | Ein *Erdkabel* schont die Aussicht, kostet aber mehr. | An underground cable spares the view but costs more. | Erd·kabel=earth·cable
r Nutzungskonflikt,Nutzungskonflikte = land-use conflict | Zwischen Ackerbau und Energie entsteht ein *Nutzungskonflikt*. | A land-use conflict arises between farming and energy. | Nutzungs·konflikt=use·conflict
r Prozentpunkt,Prozentpunkte = percentage point ~ Absolute gap between two percentages | Der Anteil stieg um drei *Prozentpunkte*. | The share rose by three percentage points. | Prozent·punkt=percent·point
e Kennzahl,Kennzahlen = key metric | Diese *Kennzahl* vergleicht alle Standorte fair. | This key metric compares all sites fairly. | Kenn·zahl=indicator·number
e Schwankungsbreite,Schwankungsbreiten = range of fluctuation | Die *Schwankungsbreite* der Preise war extrem groß. | The range of fluctuation in prices was extremely wide. | Schwankungs·breite=fluctuation·width
e Zuwachsrate,Zuwachsraten = growth rate | Die jährliche *Zuwachsrate* übertraf jede Prognose. | The annual growth rate exceeded every forecast. | Zuwachs·rate=growth·rate
e Zeitreihe,Zeitreihen = time series | Eine zehnjährige *Zeitreihe* zeigt den klaren Trend. | A ten-year time series shows the clear trend. | Zeit·reihe=time·series
r Ausreißer,Ausreißer = outlier ~ Value far outside the normal spread | Dieser kalte Januar war ein statistischer *Ausreißer*. | That cold January was a statistical outlier. | Aus·reißer=out·runner
stagnieren = to stagnate | Seit Jahren scheint der Ausbau hier zu *stagnieren*. | For years expansion seems to be stagnating here.
sich einpendeln = to level off ~ Settle around a stable figure | Fachleute erwarten, dass die Preise *sich einpendeln*. | Experts expect that prices will level off. | ein·pendeln=in·swing~Like a pendulum slowing to a steady value.
rückläufig = declining ~ Trending downward in data | Der Kohleverbrauch ist seit Jahren klar *rückläufig*. | Coal consumption has clearly been declining for years. | rück·läufig=back·running
`);

addWordPack(`
// === Batch B15 ===
// PLACE: lab
# Substances and material properties | B2
r Stoff,Stoffe = substance, fabric
s Element,Elemente = element
verdampfen = to evaporate
gefrieren = to freeze
r Aggregatzustand,Aggregatzustände = state of matter | Wasser hat bei Raumtemperatur einen flüssigen *Aggregatzustand*. | Water is in a liquid state of matter at room temperature. | Aggregat·zustand=aggregate·state
r Siedepunkt,Siedepunkte = boiling point | Der *Siedepunkt* von Ethanol liegt unter hundert Grad. | The boiling point of ethanol is below one hundred degrees. | Siede·punkt=boiling·point
r Schmelzpunkt,Schmelzpunkte = melting point | Reines Gold besitzt einen sehr hohen *Schmelzpunkt*. | Pure gold has a very high melting point. | Schmelz·punkt=melting·point
e Löslichkeit,- = solubility | Wärme erhöht meistens die *Löslichkeit* von Salzen. | Heat usually increases the solubility of salts.
e Dichte,- = density | Öl schwimmt wegen seiner geringeren *Dichte* oben. | Oil floats on top because of its lower density.
e Säure,Säuren = acid | Zitronensaft enthält eine schwache organische *Säure*. | Lemon juice contains a weak organic acid.
e Lauge,Laugen = alkaline solution ~ everyday lab term for an aqueous base | Diese *Lauge* fühlt sich auf der Haut seifig an. | This alkaline solution feels soapy on the skin.
s Gemisch,Gemische = mixture | Dieses *Gemisch* lässt sich durch Filtern trennen. | This mixture can be separated by filtering.
brennbar = flammable | Alkohol ist eine leicht *brennbare* Flüssigkeit. | Alcohol is an easily flammable liquid.
flüchtig = volatile ~ also used figuratively for fleeting | Bewahren Sie *flüchtige* Lösungsmittel immer verschlossen auf. | Always keep volatile solvents tightly closed.
# Conducting an experiment step by step | B2
s Reagenzglas,Reagenzgläser = test tube | Füllen Sie drei Milliliter in das *Reagenzglas*. | Pour three milliliters into the test tube. | Reagenz·glas=reagent·glass
s Becherglas,Bechergläser = beaker | Wir stellen das *Becherglas* auf die Heizplatte. | We place the beaker on the hot plate. | Becher·glas=cup·glass
e Pipette,Pipetten = pipette | Gib einen Tropfen mit der *Pipette* hinzu. | Add one drop using the pipette.
r Bunsenbrenner,Bunsenbrenner = Bunsen burner | Zünden Sie den *Bunsenbrenner* erst nach Prüfung an. | Light the Bunsen burner only after checking.
r Messzylinder,Messzylinder = graduated cylinder | Lies das Volumen genau am *Messzylinder* ab. | Read the volume accurately on the graduated cylinder. | Mess·zylinder=measuring·cylinder
r Versuchsaufbau,Versuchsaufbauten = experimental setup | Kontrollieren Sie zuerst den gesamten *Versuchsaufbau*. | First check the entire experimental setup. | Versuchs·aufbau=experiment·setup
erhitzen = to heat | Man muss die Mischung langsam *erhitzen*. | You have to heat the mixture slowly.
verdünnen = to dilute | Bitte die konzentrierte Säure vorsichtig *verdünnen*. | Please carefully dilute the concentrated acid.
ausfällen = to precipitate ~ force a solid to settle out of solution | Wir wollen das weiße Salz jetzt *ausfällen*. | We want to precipitate the white salt now.
# Lab safety and cause and effect | B2
r Abzug,Abzüge = fume hood ~ also deduction or trigger outside the lab | Giftige Dämpfe gehören zwingend unter den *Abzug*. | Toxic vapors strictly belong under the fume hood.
r Laborkittel,Laborkittel = lab coat | Im Praktikum trägt jeder einen geschlossenen *Laborkittel*. | In the lab course everyone wears a buttoned lab coat. | Labor·kittel=lab·coat
e Notdusche,Notduschen = emergency shower | Bei Spritzern rennen Sie sofort zur *Notdusche*. | In case of splashes run straight to the emergency shower. | Not·dusche=emergency·shower
e Verätzung,Verätzungen = chemical burn | Starke Laugen verursachen schwere *Verätzungen* der Haut. | Strong alkalis cause severe chemical burns to the skin.
r Sondermüll,- = hazardous waste | Reste von Schwermetallen kommen in den *Sondermüll*. | Heavy metal residues go into hazardous waste. | Sonder·müll=special·waste
e Kettenreaktion,Kettenreaktionen = chain reaction | Ein kleiner Funke kann eine *Kettenreaktion* auslösen. | A small spark can trigger a chain reaction. | Ketten·reaktion=chain·reaction
hemmen = to inhibit ~ slow down or block a reaction | Tiefe Temperaturen *hemmen* diese chemische Reaktion stark. | Low temperatures strongly inhibit this chemical reaction.
unumkehrbar = irreversible | Manche Verbrennungsprozesse sind praktisch *unumkehrbar*. | Some combustion processes are practically irreversible.
# Chemical synthesis and industrial history | C1
r Katalysator,Katalysatoren = catalyst | Ein *Katalysator* senkt die nötige Aktivierungsenergie deutlich. | A catalyst significantly lowers the required activation energy.
e Elektrolyse,Elektrolysen = electrolysis | Durch *Elektrolyse* wird Wasser in zwei Gase gespalten. | Through electrolysis water is split into two gases.
e Synthese,Synthesen = synthesis | Die industrielle *Synthese* von Ammoniak veränderte die Landwirtschaft. | The industrial synthesis of ammonia transformed agriculture.
e Destillation,Destillationen = distillation | Mit *Destillation* trennen wir Flüssigkeiten nach ihrem Siedepunkt. | With distillation we separate liquids by their boiling point.
e Titration,Titrationen = titration | Die *Titration* bestimmt die genaue Konzentration der Säure. | Titration determines the exact concentration of the acid.
e Legierung,Legierungen = alloy | Stahl ist eine besonders belastbare *Legierung*. | Steel is a particularly durable alloy.
s Molekül,Moleküle = molecule | Dieses *Molekül* besitzt eine sehr stabile Ringstruktur. | This molecule has a very stable ring structure.
s Isotop,Isotope = isotope | Das radioaktive *Isotop* dient zur Altersbestimmung. | The radioactive isotope is used for age dating.
e Chemieindustrie,- = chemical industry | Entlang des Rheins prägte die *Chemieindustrie* ganze Städte. | Along the Rhine the chemical industry shaped entire cities. | Chemie·industrie=chemistry·industry
e Altlast,Altlasten = contaminated site ~ also figurative baggage or legacy debt | Alte Fabriken hinterlassen oft giftige *Altlasten*. | Old factories often leave behind toxic contaminated sites. | Alt·last=old·burden
biologisch abbaubar = biodegradable | Die neue Verpackung ist vollständig *biologisch abbaubar*. | The new packaging is completely biodegradable. | @biologically degradable~Compound adjective: -bar works like English "-able" (can be broken down).
# Hypotheses, error analysis, and doubt | C1
e Arbeitshypothese,Arbeitshypothesen = working hypothesis | Unsere *Arbeitshypothese* lässt sich bisher nicht bestätigen. | Our working hypothesis cannot be confirmed so far. | Arbeits·hypothese=working·hypothesis
e Versuchsreihe,Versuchsreihen = series of experiments | Die zweite *Versuchsreihe* lieferte deutlich klarere Werte. | The second series of experiments yielded much clearer values. | Versuchs·reihe=experiment·series
r Blindversuch,Blindversuche = blank test ~ control run without the active substance | Ein *Blindversuch* schließt Verunreinigungen im Wasser aus. | A blank test rules out impurities in the water. | Blind·versuch=blind·experiment
e Messunsicherheit,Messunsicherheiten = measurement uncertainty | Jedes Diagramm muss auch die *Messunsicherheit* zeigen. | Every diagram must also show the measurement uncertainty. | Mess·unsicherheit=measuring·uncertainty
e Abweichung,Abweichungen = deviation | Eine kleine *Abweichung* deutet auf Wärmeverlust hin. | A small deviation points toward heat loss.
e Fehlerquelle,Fehlerquellen = source of error | Unsauberes Ablesen ist eine häufige *Fehlerquelle*. | Imprecise reading is a frequent source of error. | Fehler·quelle=error·source
e Störgröße,Störgrößen = confounding variable ~ disturbance affecting results | Temperaturschwankungen wirken oft als unbemerkte *Störgröße*. | Temperature fluctuations often act as an unnoticed confounding variable. | Stör·größe=disturbance·variable
e Reproduzierbarkeit,- = reproducibility | Ohne *Reproduzierbarkeit* bleibt jedes Ergebnis angreifbar. | Without reproducibility every result remains vulnerable.
verwerfen = to discard ~ reject a hypothesis or faulty data | Nach dem Test mussten wir die Annahme *verwerfen*. | After the test we had to discard the assumption.
# Writing and defending a lab report | C1
s Versuchsprotokoll,Versuchsprotokolle = lab report | Das *Versuchsprotokoll* wird spätestens am Freitag abgegeben. | The lab report is handed in by Friday at the latest. | Versuchs·protokoll=experiment·record
e Fragestellung,Fragestellungen = research question | Eine präzise *Fragestellung* bildet den Anfang des Berichts. | A precise research question forms the start of the report. | Frage·stellung=question·framing
e Durchführung,- = execution ~ lab report section describing the procedure | Im Abschnitt *Durchführung* stehen alle Schritte im Passiv. | In the execution section all steps are written in the passive.
e Fehlerbetrachtung,Fehlerbetrachtungen = error analysis | Eine ehrliche *Fehlerbetrachtung* zählt mehr als perfekte Zahlen. | An honest error analysis counts more than perfect numbers. | Fehler·betrachtung=error·examination
s Literaturverzeichnis,Literaturverzeichnisse = bibliography | Alle zitierten Studien stehen im *Literaturverzeichnis*. | All cited studies appear in the bibliography. | Literatur·verzeichnis=literature·index
e Aussagekraft,- = validity ~ evidential weight of data | Eine zu kleine Stichprobe mindert die *Aussagekraft*. | Too small a sample reduces the validity. | Aussage·kraft=statement·strength
r Rückschluss,Rückschlüsse = conclusion ~ logical inference drawn from data | Diese Messreihe lässt noch keinen sicheren *Rückschluss* zu. | This series of measurements does not yet allow a reliable conclusion. | Rück·schluss=back·conclusion
ausklammern = to exclude ~ set aside a variable or aspect deliberately | Diesen Nebenaspekt sollten wir im Fazit nicht *ausklammern*. | We should not exclude this minor aspect in the conclusion.
im Widerspruch zu = in contradiction to | Der Befund steht *im Widerspruch zu* früheren Studien. | The finding stands in contradiction to earlier studies. | @in-the contradiction to~Fixed formal frame taking zu + dative for contradicting a claim.
im Einklang mit = in agreement with | Unsere Messwerte stehen *im Einklang mit* der Theorie. | Our measured values are in agreement with the theory. | @in-the harmony with~Fixed formal frame taking mit + dative; Einklang literally means "one sound".
// PLACE: physics
# Reading formulas and arithmetic aloud | B2
e Kraft,Kräfte = force, strength
e Welle,Wellen = wave
e Masse,Massen = mass
e Geschwindigkeit,Geschwindigkeiten = speed
plus = plus ~ read aloud for addition or positive values | Drei *plus* vier ergibt genau sieben. | Three plus four equals exactly seven.
minus = minus ~ read aloud for subtraction or negative numbers | Zehn *minus* sechs ist vier. | Ten minus six is four.
geteilt durch = divided by ~ spoken division operator | Zwölf *geteilt durch* drei ergibt vier. | Twelve divided by three equals four. | @divided through~Literally "divided through", the standard spoken division sign.
malnehmen = to multiply ~ everyday spoken verb alongside multiplizieren | Man muss die Breite mit der Länge *malnehmen*. | You have to multiply the width by the length. | mal·nehmen=times·take
ist gleich = equals ~ spoken aloud for the equals sign | Fünf plus drei *ist gleich* acht. | Five plus three equals eight. | @is equal~Standard spoken reading for the equals sign in arithmetic and equations.
ungleich = unequal ~ written x ≠ 0 | X ist *ungleich* der Zahl zwei. | X is unequal to the number two.
ungefähr gleich = approximately equal to | Pi ist *ungefähr gleich* drei Komma eins vier. | Pi is approximately equal to three point one four. | @approximately equal~Spoken reading for the ≈ sign before a rounded value.
zum Quadrat = squared ~ spoken after a number or variable | Drei *zum Quadrat* ergibt genau neun. | Three squared equals exactly nine. | @to-the square~Literally "to the square" (zu dem → zum), placed after the base.
die Wurzel aus = the square root of ~ spoken before the value under the radical | *Die Wurzel aus* neun ist drei. | The square root of nine is three. | @the root from~Literally "the root out of"; aus marks the value under the radical.
Klammer auf = open parenthesis ~ paired with Klammer zu when reading formulas aloud | *Klammer auf* a plus b Klammer zu mal c. | Open parenthesis a plus b close parenthesis times c. | @bracket open~Shorthand direction meaning "open bracket" when reading formulas aloud.
Klammer zu = close parenthesis | Schließen Sie den Term mit *Klammer zu*. | Close the expression with a closing parenthesis. | @bracket closed~Shorthand direction meaning "close bracket" when reading formulas aloud.
# Force, motion, and optics | B2
e Beschleunigung,Beschleunigungen = acceleration | Eine größere Kraft bewirkt eine höhere *Beschleunigung*. | A larger force produces a higher acceleration.
e Reibung,- = friction | Auf Eis ist die *Reibung* extrem gering. | On ice the friction is extremely low.
e Schwerkraft,- = gravity | Die *Schwerkraft* hält die Planeten auf ihrer Bahn. | Gravity keeps the planets on their orbit. | Schwer·kraft=heavy·force
e Trägheit,- = inertia ~ also sluggishness in everyday speech | Wegen seiner *Trägheit* bremst ein Zug langsam. | Because of its inertia a train brakes slowly.
e Lichtgeschwindigkeit,- = speed of light | Nichts bewegt sich schneller als die *Lichtgeschwindigkeit*. | Nothing moves faster than the speed of light. | Licht·geschwindigkeit=light·speed
e Brechung,- = refraction ~ bending of light at an interface | Durch *Brechung* wirkt der Strohhalm im Glas geknickt. | Through refraction the straw in the glass looks bent.
r Lichtstrahl,Lichtstrahlen = light ray | Der *Lichtstrahl* trifft genau im rechten Winkel auf. | The light ray strikes at exactly a right angle. | Licht·strahl=light·beam
r Stromkreis,Stromkreise = electric circuit | Ein offener *Stromkreis* leitet keinen elektrischen Strom. | An open circuit carries no electric current. | Strom·kreis=current·circle
schwingen = to oscillate ~ also swing or vibrate | Das Pendel kann stundenlang gleichmäßig *schwingen*. | The pendulum can oscillate steadily for hours.
# Shapes, graphs, and conditionals | B2
s Koordinatensystem,Koordinatensysteme = coordinate system | Zeichne den Punkt zuerst ins *Koordinatensystem* ein. | First plot the point in the coordinate system. | Koordinaten·system=coordinate·system
e Steigung,Steigungen = slope ~ gradient of a line or hill | Eine gerade Linie hat überall dieselbe *Steigung*. | A straight line has the same slope everywhere.
r Schnittpunkt,Schnittpunkte = intersection point | Beide Graphen treffen sich in einem *Schnittpunkt*. | Both graphs meet at one intersection point. | Schnitt·punkt=cut·point
r Radius,Radien = radius | Wir messen den *Radius* vom Mittelpunkt zum Rand. | We measure the radius from the center to the edge.
e Gleichung,Gleichungen = equation | Lösen Sie die *Gleichung* nach x auf. | Solve the equation for x.
e Nachkommastelle,Nachkommastellen = decimal place ~ read 3,5 aloud as drei Komma fünf | Runde bitte auf zwei *Nachkommastellen* ab. | Please round down to two decimal places. | Nachkomma·stelle=after-comma·place
dann und nur dann = if and only if ~ strict logical equivalence | Das gilt *dann und nur dann*, wenn x positiv ist. | That holds if and only if x is positive. | @then and only then~Math equivalence phrase pairing with a wenn clause for "iff".
# Calculus and reading complex formulas | C1
hoch drei = cubed ~ general power reading uses basis hoch exponent | Zwei *hoch drei* ergibt genau acht. | Two cubed equals exactly eight. | @high three~Used after a base to read an exponent aloud.
dritte Wurzel aus = cube root of | Die *dritte Wurzel aus* acht ist zwei. | The cube root of eight is two. | @third root from~Literally "third root out of", omitting the article in formulas.
e Ableitung,Ableitungen = derivative ~ also derivation in logic or linguistics | Die *Ableitung* der Strecke nach der Zeit ist Geschwindigkeit. | The derivative of distance with respect to time is velocity.
s Integral,Integrale = integral | Dieses *Integral* berechnet die Fläche unter der Kurve. | This integral calculates the area under the curve.
e Fakultät,Fakultäten = factorial ~ also university department | Fünf *Fakultät* entspricht genau einhundertzwanzig. | Five factorial equals exactly one hundred twenty.
r Logarithmus,Logarithmen = logarithm | Der *Logarithmus* macht Multiplikationen wieder zu Additionen. | The logarithm turns multiplications back into additions.
unendlich = infinite ~ also read aloud as infinity in limits | Die Reihe wächst theoretisch bis ins *Unendliche*. | The series theoretically grows to infinity.
konvergieren = to converge ~ spoken limit expression | Für große x muss die Folge gegen einen Wert *konvergieren*. | For large x the sequence must converge toward a value.
proportional zu = proportional to | Die Kraft ist direkt *proportional zu* der Beschleunigung. | Force is directly proportional to acceleration. | @proportional to~Fixed math adjective pairing with zu + dative.
e Zehnerpotenz,Zehnerpotenzen = power of ten | Große Abstände schreibt man kompakt als *Zehnerpotenz*. | Large distances are written compactly as a power of ten. | Zehner·potenz=tens·power
# Relativity and quantum ideas | C1
e Raumzeit,- = spacetime | Schwere Massen krümmen die vierdimensionale *Raumzeit*. | Heavy masses curve four-dimensional spacetime. | Raum·zeit=space·time
e Zeitdilatation,- = time dilation | Laut Relativitätstheorie führt hohe Geschwindigkeit zu *Zeitdilatation*. | According to relativity high speed leads to time dilation. | Zeit·dilatation=time·dilation
e Längenkontraktion,- = length contraction | Bei annähernder Lichtgeschwindigkeit tritt *Längenkontraktion* auf. | Near the speed of light length contraction occurs. | Längen·kontraktion=length·contraction
s Bezugssystem,Bezugssysteme = frame of reference | Geschwindigkeit hängt immer vom gewählten *Bezugssystem* ab. | Velocity always depends on the chosen frame of reference. | Bezugs·system=reference·system
r Ereignishorizont,Ereignishorizonte = event horizon | Hinter dem *Ereignishorizont* entkommt nicht einmal Licht. | Beyond the event horizon not even light escapes. | Ereignis·horizont=event·horizon
e Kernfusion,- = nuclear fusion | Die Sonne erzeugt ihre Energie durch *Kernfusion*. | The sun generates its energy through nuclear fusion. | Kern·fusion=core·fusion
e Halbwertszeit,Halbwertszeiten = half-life | Nach einer *Halbwertszeit* ist die Hälfte zerfallen. | After one half-life half has decayed. | Halbwerts·zeit=half-value·time
s Photon,Photonen = photon | Ein einzelnes *Photon* trägt ein winziges Energiepaket. | A single photon carries a tiny packet of energy.
e Unschärferelation,- = uncertainty principle | Die *Unschärferelation* setzt genauen Messungen prinzipielle Grenzen. | The uncertainty principle sets fundamental limits on exact measurements. | Unschärfe·relation=fuzziness·relation
e Verschränkung,Verschränkungen = entanglement ~ quantum linking of states | Quantenphysiker testen die *Verschränkung* über weite Strecken. | Quantum physicists test entanglement over long distances.
e Entropie,- = entropy | In einem geschlossenen System nimmt die *Entropie* zu. | In a closed system entropy increases.
# Proof, models, and thought experiments | C1
r Widerspruchsbeweis,Widerspruchsbeweise = proof by contradiction | Ein *Widerspruchsbeweis* widerlegt das Gegenteil der Behauptung. | A proof by contradiction refutes the opposite of the claim. | Widerspruchs·beweis=contradiction·proof
s Axiom,Axiome = axiom | Jede mathematische Theorie ruht auf klaren *Axiomen*. | Every mathematical theory rests on clear axioms.
e Näherung,Näherungen = approximation | Für kleine Winkel genügt diese einfache *Näherung*. | For small angles this simple approximation suffices.
r Grenzfall,Grenzfälle = limiting case | Wir prüfen die Formel zuerst für einen *Grenzfall*. | We test the formula first for a limiting case. | Grenz·fall=limit·case
e Falsifizierbarkeit,- = falsifiability | Ohne *Falsifizierbarkeit* gilt eine Hypothese nicht als wissenschaftlich. | Without falsifiability a hypothesis does not count as scientific.
e Kausalität,- = causality | Korrelation beweist noch lange keine echte *Kausalität*. | Correlation does not prove real causality.
abstrahieren = to abstract ~ strip away secondary details in a model | Physiker müssen zunächst von der Reibung *abstrahieren*. | Physicists must first abstract away from friction.
Schrödingers Katze = Schrödinger's cat ~ quantum superposition thought experiment | *Schrödingers Katze* veranschaulicht das Problem der Überlagerung. | Schrödinger's cat illustrates the problem of superposition. | @Schrödinger's cat~Possessive -s attaches directly to the physicist name without an apostrophe.
s Zwillingsparadoxon,- = twin paradox ~ relativity thought experiment on aging | Das *Zwillingsparadoxon* erklärt ungleich schnell alternde Geschwister. | The twin paradox explains siblings aging at different speeds. | Zwillings·paradoxon=twin·paradox
r Beobachtereffekt,- = observer effect | Bei winzigen Teilchen verändert der *Beobachtereffekt* die Messung. | With tiny particles the observer effect alters the measurement. | Beobachter·effekt=observer·effect
// PLACE: ocean
# Cells, organs, and marine organisms | B2
e Zelle,Zellen = cell
r Zellkern,Zellkerne = cell nucleus | Im *Zellkern* liegt fast die gesamte Erbinformation. | Almost all genetic information lies in the cell nucleus. | Zell·kern=cell·core
e Zellmembran,Zellmembranen = cell membrane | Die *Zellmembran* regelt genau, was eindringen darf. | The cell membrane regulates precisely what may enter. | Zell·membran=cell·membrane
s Gewebe,Gewebe = tissue ~ biological tissue or woven fabric | Unter dem Mikroskop erkennen wir verletztes *Gewebe*. | Under the microscope we spot injured tissue.
r Stoffwechsel,- = metabolism | Kälte bremst den *Stoffwechsel* vieler Meeresbewohner ab. | Cold slows down the metabolism of many marine creatures. | Stoff·wechsel=substance·exchange
e Zellteilung,- = cell division | Durch *Zellteilung* wächst ein junger Organismus schnell. | Through cell division a young organism grows quickly. | Zell·teilung=cell·division
e Photosynthese,- = photosynthesis | Wasserpflanzen erzeugen mit *Photosynthese* gelösten Sauerstoff. | Aquatic plants produce dissolved oxygen via photosynthesis.
e Kieme,Kiemen = gill | Fische atmen unter Wasser über feine *Kiemen*. | Fish breathe underwater through delicate gills.
e Flosse,Flossen = fin | Mit seiner großen *Flosse* steuert der Delfin mühelos. | With its large fin the dolphin steers effortlessly.
e Schwimmblase,Schwimmblasen = swim bladder | Mit der *Schwimmblase* hält der Fisch die Tiefe. | With the swim bladder the fish holds its depth. | Schwimm·blase=swim·bladder
s Plankton,- = plankton | Winziges *Plankton* bildet die Grundlage mariner Ernährung. | Tiny plankton forms the basis of marine nutrition.
e Alge,Algen = algae | Mancherorts überwuchern dichte *Algen* die gesamte Bucht. | In some places dense algae overgrow the entire bay.
# Evolution and marine food webs | B2
e Anpassung,Anpassungen = adaptation | Die Tarnfarbe ist eine erstaunliche *Anpassung*. | The camouflage color is an astonishing adaptation.
e Auslese,- = natural selection ~ German term alongside natürliche Selektion | Durch natürliche *Auslese* setzen sich robuste Arten durch. | Through natural selection hardy species prevail.
e Vererbung,- = heredity | Bei der *Vererbung* werden Merkmale weitergegeben. | In heredity traits are passed on.
r Vorfahr,Vorfahren = ancestor | Unsere gemeinsamen *Vorfahren* lebten vor Millionen Jahren. | Our common ancestors lived millions of years ago.
s Fossil,Fossilien = fossil | Ein gut erhaltenes *Fossil* zeigt frühe Fische. | A well-preserved fossil shows early fish.
r Überlebensvorteil,Überlebensvorteile = survival advantage | Schnellere Flossen bieten einen klaren *Überlebensvorteil*. | Faster fins offer a clear survival advantage. | Überlebens·vorteil=survival·advantage
s Nahrungsnetz,Nahrungsnetze = food web | Im *Nahrungsnetz* hängt jede Art indirekt von anderen ab. | In the food web every species indirectly depends on others. | Nahrungs·netz=food·net
r Zersetzer,Zersetzer = decomposer | Bakterien am Meeresboden arbeiten als fleißige *Zersetzer*. | Bacteria on the seabed work as diligent decomposers.
e Symbiose,Symbiosen = symbiosis | Clownfisch und Anemone leben in enger *Symbiose*. | Clownfish and anemone live in close symbiosis.
sich vermehren = to reproduce ~ or multiply rapidly | Manche Quallen können *sich vermehren*, wenn das Wasser wärmer wird. | Some jellyfish can multiply when the water gets warmer.
# Coast, tides, and ocean currents | B2
p Gezeiten,- = tides ~ plural-only noun in German | Die *Gezeiten* folgen vor allem dem Rhythmus des Mondes. | The tides mainly follow the rhythm of the moon.
s Watt,- = tidal mudflat ~ typical shallow coastal zone of the North Sea | Bei Ebbe spaziert man barfuß durch das *Watt*. | At low tide you walk barefoot across the mudflats.
r Tidenhub,- = tidal range | In der Bucht erreicht der *Tidenhub* drei Meter. | In the bay the tidal range reaches three meters. | Tiden·hub=tide·lift
e Brandung,- = surf ~ breaking waves along the coast | Die kräftige *Brandung* formt die Sandküste ständig um. | The strong surf constantly reshapes the sandy coast.
e Steilküste,Steilküsten = cliff coast | Nach Winterstürmen bröckelt die hohe *Steilküste* langsam ab. | After winter storms the high cliff coast slowly crumbles. | Steil·küste=steep·coast
e Meeresströmung,Meeresströmungen = ocean current | Diese warme *Meeresströmung* mildert das Klima in Europa. | This warm ocean current softens the climate in Europe. | Meeres·strömung=sea·current
r Salzgehalt,- = salinity | Im Toten Meer ist der *Salzgehalt* extrem hoch. | In the Dead Sea the salinity is extremely high. | Salz·gehalt=salt·content
e Tiefsee,- = deep sea | In der dunklen *Tiefsee* herrscht enormer Wasserdruck. | In the dark deep sea enormous water pressure prevails. | Tief·see=deep·sea
s Korallenriff,Korallenriffe = coral reef | Das bunte *Korallenriff* schützt die Küste vor Wellen. | The colorful coral reef protects the coast from waves. | Korallen·riff=coral·reef
trockenfallen = to be exposed at low tide | Zweimal täglich muss diese kleine Sandbank *trockenfallen*. | Twice a day this small sandbank is exposed at low tide. | trocken·fallen=dry·fall
# Genetics and molecular biology | C1
s Erbgut,- = genome ~ collective genetic material | Forschende vergleichen das *Erbgut* verwandter Arten. | Researchers compare the genome of related species. | Erb·gut=inherited·goods
s Chromosom,Chromosomen = chromosome | Jedes *Chromosom* trägt Tausende von einzelnen Genen. | Each chromosome carries thousands of individual genes.
e Mutation,Mutationen = mutation | Nicht jede *Mutation* hat spürbare Folgen für das Tier. | Not every mutation has noticeable consequences for the animal.
e Erbkrankheit,Erbkrankheiten = hereditary disease | Eine gezielte Analyse kann manche *Erbkrankheit* früh erkennen. | A targeted analysis can detect some hereditary diseases early. | Erb·krankheit=inherited·illness
e Sequenzierung,Sequenzierungen = sequencing | Die schnelle *Sequenzierung* senkte die Laborkosten drastisch. | Rapid sequencing drastically lowered laboratory costs.
e Genschere,Genscheren = gene scissors ~ common German term for CRISPR editing | Mithilfe der *Genschere* lassen sich DNA-Abschnitte verändern. | With gene scissors DNA segments can be altered. | Gen·schere=gene·scissors
s Enzym,Enzyme = enzyme | Dieses *Enzym* spaltet Eiweiße im kalten Wasser. | This enzyme splits proteins in cold water.
e Stammzelle,Stammzellen = stem cell | Eine *Stammzelle* kann sich zu verschiedenen Geweben entwickeln. | A stem cell can develop into different tissues. | Stamm·zelle=stem·cell
vererben = to inherit genetically ~ pass traits down to offspring | Manche Merkmale lassen sich über Generationen *vererben*. | Some traits can be passed down across generations.
rezessiv = recessive | Ein *rezessives* Merkmal tritt nur doppelt sichtbar hervor. | A recessive trait only becomes visible when doubled.
# Research expeditions and ocean change | C1
s Forschungsschiff,Forschungsschiffe = research vessel | Das *Forschungsschiff* verlässt den Hafen bei Morgengrauen. | The research vessel leaves the harbor at dawn. | Forschungs·schiff=research·ship
e Tiefseesonde,Tiefseesonden = deep-sea probe | Die *Tiefseesonde* schickt Daten aus viertausend Metern Tiefe. | The deep-sea probe sends data from four thousand meters deep. | Tiefsee·sonde=deep-sea·probe
s Echolot,Echolote = echo sounder | Mit dem *Echolot* vermessen wir den Meeresboden genau. | With the echo sounder we survey the seabed accurately. | Echo·lot=echo·plumb
r Sedimentkern,Sedimentkerne = sediment core | Der *Sedimentkern* bewahrt Klimaspuren aus Jahrtausenden. | The sediment core preserves climate traces from millennia. | Sediment·kern=sediment·core
e Messboje,Messbojen = measurement buoy | Jede *Messboje* meldet stündlich Temperatur und Wind. | Each measurement buoy reports temperature and wind hourly. | Mess·boje=measuring·buoy
e Feldforschung,- = field research | Echte *Feldforschung* auf See erfordert robuste Planung. | Real field research at sea requires robust planning. | Feld·forschung=field·research
e Versauerung,- = acidification ~ especially ocean acidification from CO2 | Die *Versauerung* der Meere schwächt Schalen von Muscheln. | Ocean acidification weakens mussel shells.
e Korallenbleiche,Korallenbleichen = coral bleaching | Warme Sommer lösen weltweit massive *Korallenbleichen* aus. | Warm summers trigger massive coral bleaching events worldwide. | Korallen·bleiche=coral·bleaching
r Beifang,- = bycatch | Viele Delfine sterben leider als ungewollter *Beifang*. | Many dolphins sadly die as unwanted bycatch. | Bei·fang=by·catch
e Überfischung,- = overfishing | Jahrzehntelange *Überfischung* leerte ganze Küstenregionen. | Decades of overfishing emptied entire coastal regions.
bergen = to recover ~ retrieve equipment or samples from the sea | Die Crew konnte die schwere Boje sicher *bergen*. | The crew managed to recover the heavy buoy safely.
# Biodiversity and bioethics | C1
e Bestandsaufnahme,Bestandsaufnahmen = stock assessment ~ formal inventory | Eine umfassende *Bestandsaufnahme* zeigt den wahren Rückgang. | A comprehensive stock assessment shows the true decline. | Bestands·aufnahme=stock·recording
e Schlüsselart,Schlüsselarten = keystone species | Fällt eine *Schlüsselart* aus, kippt das ganze Ökosystem. | If a keystone species drops out, the whole ecosystem tips. | Schlüssel·art=key·species
s Meeresschutzgebiet,Meeresschutzgebiete = marine protected area | Im neuen *Meeresschutzgebiet* gilt ein strenges Fischereiverbot. | A strict fishing ban applies in the new marine protected area. | Meeres·schutz·gebiet=sea·protection·area
e Fangquote,Fangquoten = catch quota | Strenge *Fangquoten* sollen den Bestand langfristig stabilisieren. | Strict catch quotas are meant to stabilize stocks long term. | Fang·quote=catch·quota
e Bioethik,- = bioethics | Die *Bioethik* fragt nach Grenzen neuer Eingriffe. | Bioethics asks about limits on new interventions.
e Gentechnik,- = genetic engineering | Bei der *Gentechnik* prallen Hoffnungen und Sorgen aufeinander. | In genetic engineering hopes and worries collide. | Gen·technik=gene·technology
r Tiefseebergbau,- = deep-sea mining | Umstritten bleibt vor allem der geplante *Tiefseebergbau*. | Above all, planned deep-sea mining remains controversial. | Tiefsee·bergbau=deep-sea·mining
e Forschungsgenehmigung,Forschungsgenehmigungen = research permit | Ohne gültige *Forschungsgenehmigung* darf kein Schiff auslaufen. | Without a valid research permit no ship may set sail. | Forschungs·genehmigung=research·permit
e Abwägung,Abwägungen = weighing up ~ balancing risks and benefits | Jede Freigabe erfordert eine sorgfältige *Abwägung*. | Every approval requires careful weighing up.
ethisch vertretbar = ethically justifiable | Nicht jeder technische Eingriff ist *ethisch vertretbar*. | Not every technical intervention is ethically justifiable. | @ethically defensible~Vertretbar (-bar means -able) literally means able to be defended or stood for.
// PLACE: space
# Orbits, celestial bodies, and missions | C1
r Planet,Planeten = planet
r Weltraum,- = outer space
s Weltall,- = universe
e Galaxie,Galaxien = galaxy
e Umlaufbahn,Umlaufbahnen = orbit
s Teleskop,Teleskope = telescope
r Himmelskörper,Himmelskörper = celestial body | Ein kleiner *Himmelskörper* streift bald die Umlaufbahn. | A small celestial body will soon graze the orbit. | Himmels·körper=sky·body
r Exoplanet,Exoplaneten = exoplanet | Der neu entdeckte *Exoplanet* kreist um einen roten Zwerg. | The newly discovered exoplanet orbits a red dwarf.
e Fluchtgeschwindigkeit,- = escape velocity | Ohne ausreichende *Fluchtgeschwindigkeit* fällt die Rakete zurück. | Without sufficient escape velocity the rocket falls back. | Flucht·geschwindigkeit=escape·speed
e Bahnebene,Bahnebenen = orbital plane | Fast alle Planeten liegen in derselben *Bahnebene*. | Almost all planets lie in the same orbital plane. | Bahn·ebene=orbit·plane
e Trägerrakete,Trägerraketen = launch vehicle | Die schwere *Trägerrakete* hebt pünktlich von der Rampe ab. | The heavy launch vehicle lifts off from the pad on time. | Träger·rakete=carrier·rocket
e Nutzlast,Nutzlasten = payload | Der Satellit macht den Großteil der *Nutzlast* aus. | The satellite makes up most of the payload. | Nutz·last=use·load
e Raumsonde,Raumsonden = space probe | Die unbemannte *Raumsonde* erreichte den Mars planmäßig. | The uncrewed space probe reached Mars on schedule. | Raum·sonde=space·probe
s Andockmanöver,Andockmanöver = docking maneuver | Das automatische *Andockmanöver* verlief ohne jede Störung. | The automatic docking maneuver went without any glitch. | Andock·manöver=docking·maneuver
r Wiedereintritt,- = atmospheric re-entry | Beim *Wiedereintritt* erhitzt sich der Hitzeschild stark. | During re-entry the heat shield heats up intensely. | Wieder·eintritt=re·entry
umkreisen = to orbit ~ transitive verb taking a direct object | Der Mond muss unsere Erde ständig *umkreisen*. | The moon must constantly orbit our earth.
# Life in space and the cost of research | C1
e Schwerelosigkeit,- = weightlessness | An die dauerhafte *Schwerelosigkeit* gewöhnt man sich schwer. | It is hard to get used to permanent weightlessness.
e Schleuse,Schleusen = airlock ~ also a lock in a canal or river | Vor dem Ausstieg schließt sich die innere *Schleuse*. | Before stepping out the inner airlock closes.
r Außenbordeinsatz,Außenbordeinsätze = spacewalk ~ official term for EVA | Beim *Außenbordeinsatz* reparierten zwei Astronauten die Antenne. | During the spacewalk two astronauts repaired the antenna. | Außen·bord·einsatz=outer·board·deployment
e Strahlenbelastung,Strahlenbelastungen = radiation exposure | Außerhalb des Magnetfelds steigt die *Strahlenbelastung* massiv. | Outside the magnetic field radiation exposure rises massively. | Strahlen·belastung=radiation·burden
r Muskelschwund,- = muscle atrophy | Tägliches Training verhindert starken *Muskelschwund* im All. | Daily training prevents severe muscle atrophy in space. | Muskel·schwund=muscle·loss
r Weltraumschrott,- = space debris | Winziger *Weltraumschrott* gefährdet aktive Wettersatelliten. | Tiny space debris endangers active weather satellites. | Weltraum·schrott=space·scrap
e Kostenexplosion,Kostenexplosionen = cost explosion | Eine massive *Kostenexplosion* stellte das ganze Projekt infrage. | A massive cost explosion called the whole project into question. | Kosten·explosion=cost·explosion
e Grundlagenforschung,- = basic research | Viel *Grundlagenforschung* zahlt sich erst Jahrzehnte später aus. | Much basic research pays off only decades later. | Grundlagen·forschung=fundamentals·research
unbemannt = uncrewed ~ also unmanned, common for robotic probes | *Unbemannte* Missionen kosten deutlich weniger und retten Leben. | Uncrewed missions cost far less and save lives.
# Science fiction and cosmic horizons | C1
das Schwarze Loch = black hole ~ inflected adjective inside a fixed term | Hinter dem Ereignishorizont beginnt *das Schwarze Loch*. | Beyond the event horizon begins the black hole. | @the black hole~Schwarze takes adjective inflection after das.
s Lichtjahr,Lichtjahre = light-year | Der nächste Nachbarstern liegt über vier *Lichtjahre* entfernt. | The nearest neighboring star lies over four light-years away. | Licht·jahr=light·year
s Wurmloch,Wurmlöcher = wormhole | In Romanen verkürzt ein *Wurmloch* interstellare Reisen. | In novels a wormhole shortens interstellar travel. | Wurm·loch=worm·hole
r Überlichtantrieb,Überlichtantriebe = faster-than-light drive | Ein *Überlichtantrieb* bleibt bisher reine Science-Fiction. | A faster-than-light drive remains pure science fiction so far. | Über·licht·antrieb=above·light·drive
e Erstbegegnung,Erstbegegnungen = first contact | Viele Filme inszenieren die *Erstbegegnung* sehr dramatisch. | Many films stage first contact very dramatically. | Erst·begegnung=first·encounter
s Generationenschiff,Generationenschiffe = generation ship | Ein *Generationenschiff* wäre jahrhundertelang unterwegs. | A generation ship would be underway for centuries. | Generationen·schiff=generation·ship
lebensfeindlich = hostile to life | Die Venus besitzt eine äußerst *lebensfeindliche* Atmosphäre. | Venus has an extremely hostile-to-life atmosphere. | lebens·feindlich=life·hostile
`);

addWordPack(`
// === Batch B16 ===
// PLACE: parliament
# Coalitions, federalism, speeches, and democracy | C1
r Koalitionsvertrag,Koalitionsverträge = coalition agreement | Nach langen Verhandlungen unterzeichneten beide Parteien den *Koalitionsvertrag*. | After long negotiations both parties signed the coalition agreement. | Koalitions·vertrag=coalition·agreement
r Koalitionspartner,Koalitionspartner = coalition partner | Der kleinere *Koalitionspartner* forderte zwei weitere Ministerien. | The smaller coalition partner demanded two additional ministries. | Koalitions·partner=coalition·partner
e Fraktion,Fraktionen = parliamentary group ~ party caucus in parliament | Die größte *Fraktion* eröffnet heute die Plenardebatte. | The largest parliamentary group opens the plenary debate today.
r Fraktionszwang,- = party-line voting pressure ~ informal expectation rather than law | Im Grundgesetz gibt es offiziell keinen *Fraktionszwang*. | Under the Basic Law there is officially no binding party-line vote. | Fraktions·zwang=caucus·compulsion
e Sondierung,Sondierungen = exploratory talk ~ before formal coalition negotiations | Die erste *Sondierung* dauerte bis spät in die Nacht. | The first exploratory talk lasted until late into the night.
e Minderheitsregierung,Minderheitsregierungen = minority government | Ohne stabile Mehrheit entsteht manchmal eine *Minderheitsregierung*. | Without a stable majority a minority government sometimes forms. | Minderheits·regierung=minority·government
e Vertrauensfrage,Vertrauensfragen = vote of confidence ~ posed by the chancellor | Der Kanzler stellte im Bundestag die *Vertrauensfrage*. | The chancellor put the vote of confidence to the Bundestag. | Vertrauens·frage=trust·question
s Misstrauensvotum,Misstrauensvoten = vote of no confidence ~ constructive in Germany | Ein konstruktives *Misstrauensvotum* braucht sofort einen neuen Kanzler. | A constructive vote of no confidence immediately needs a new chancellor. | Misstrauens·votum=distrust·vote
e Legislaturperiode,Legislaturperioden = legislative term ~ four years for the Bundestag | Diese *Legislaturperiode* endet regulär im kommenden Herbst. | This legislative term ends as scheduled next autumn. | Legislatur·periode=legislation·period
e Enthaltung,Enthaltungen = abstention | Der Antrag ging bei drei *Enthaltungen* knapp durch. | The motion narrowly passed with three abstentions.
e Sperrminorität,Sperrminoritäten = blocking minority ~ enough seats to halt major changes | Mit einem Drittel der Sitze entsteht eine *Sperrminorität*. | One third of the seats forms a blocking minority. | Sperr·minorität=blocking·minority
e Fünfprozenthürde,- = five-percent threshold ~ minimum share for Bundestag seats | Kleine Parteien scheitern oft knapp an der *Fünfprozenthürde*. | Small parties often fall just short of the five-percent threshold. | Fünf·prozent·hürde=five·percent·hurdle
r Vermittlungsausschuss,Vermittlungsausschüsse = mediation committee ~ between Bundestag and Bundesrat | Bei Streit beruft man den *Vermittlungsausschuss* ein. | In case of dispute the mediation committee is convened. | Vermittlungs·ausschuss=mediation·committee
r Länderfinanzausgleich,- = fiscal equalization between states | Der *Länderfinanzausgleich* bleibt zwischen den Ländern umstritten. | Fiscal equalization among the federal states remains controversial. | Länder·finanz·ausgleich=states·finance·balancing
e Zustimmungspflicht,Zustimmungspflichten = requirement of Bundesrat consent | Bei dieser Reform besteht eine klare *Zustimmungspflicht*. | This reform clearly requires the consent of the Bundesrat. | Zustimmungs·pflicht=approval·duty
r Ministerpräsident,Ministerpräsidenten = state premier ~ head of a German state government | Der *Ministerpräsident* vertritt sein Bundesland im Bundesrat. | The state premier represents his federal state in the Bundesrat. | Minister·präsident=minister·president
r Zwischenruf,Zwischenrufe = parliamentary interjection ~ heckling during a speech | Ein lauter *Zwischenruf* unterbrach die Rede der Ministerin. | A loud interjection interrupted the minister's speech. | Zwischen·ruf=in-between·call
e Wortmeldung,Wortmeldungen = request to speak ~ in a debate or committee | Zu diesem Tagesordnungspunkt liegen fünf *Wortmeldungen* vor. | Five requests to speak are queued for this agenda item. | Wort·meldung=word·registration
r Slogan,Slogans = campaign slogan | Ein kurzer *Slogan* erklärt selten ein komplexes Programm. | A short slogan rarely explains a complex program.
e Symbolpolitik,- = symbolic politics ~ gestures without deep practical impact | Kritiker nannten den Vorschlag bloße *Symbolpolitik*. | Critics called the proposal mere symbolic politics. | Symbol·politik=symbol·politics
r Populismus,- = populism ~ term used analytically across the spectrum | *Populismus* verspricht oft einfache Lösungen für schwierige Fragen. | Populism often promises simple solutions to difficult questions.
e Polarisierung,- = polarization | Fachleute warnen vor einer wachsenden *Polarisierung* im Land. | Experts warn of growing polarization in the country.
e Wählerwanderung,Wählerwanderungen = voter shift ~ movement of voters between parties | Die Grafik zeigt die *Wählerwanderung* nach der letzten Wahl. | The chart shows voter shifts after the previous election. | Wähler·wanderung=voter·migration
e Wahlbeteiligung,- = voter turnout | Die *Wahlbeteiligung* lag diesmal deutlich über siebzig Prozent. | Voter turnout this time was well over seventy percent. | Wahl·beteiligung=election·participation
r Volksentscheid,Volksentscheide = referendum ~ binding vote on the state level | Die Bürger stimmten im *Volksentscheid* über die Bebauung ab. | Citizens voted on the development project in a referendum. | Volks·entscheid=people·decision
e Versammlungsfreiheit,- = freedom of assembly | Die *Versammlungsfreiheit* schützt friedliche Demonstrationen im Freien. | Freedom of assembly protects peaceful outdoor demonstrations. | Versammlungs·freiheit=assembly·freedom
ziviler Ungehorsam = civil disobedience ~ deliberate non-violent rule breaking | Über *zivilen Ungehorsam* diskutieren Demokratien oft kontrovers. | Democracies often debate civil disobedience controversially. | @civil disobedience~Conscious non-violent protest against rules deemed unjust.
sich enthalten = to abstain ~ in a formal vote | Zwei Abgeordnete wollen sich bei der Abstimmung *enthalten*. | Two members of parliament want to abstain in the vote.
durchwinken = to rubber-stamp ~ approve without real scrutiny | Das Parlament darf dieses Gesetz nicht einfach *durchwinken*. | Parliament must not simply rubber-stamp this bill. | durch·winken=through·wave~Figurative image of waving a bill straight through.
überparteilich = non-partisan ~ crossing party lines | Die Stiftung arbeitet bewusst neutral und *überparteilich*. | The foundation deliberately works neutrally and on a non-partisan basis. | über·parteilich=above·partisan
Farbe bekennen = to take a clear stand ~ literally confess color | Nach wochenlangem Zögern muss die Fraktion *Farbe bekennen*. | After weeks of hesitation the group must take a clear stand. | @color confess~Originally from card games where players show their suit.
// PLACE: court
# Trials, rights, contracts, and proof | B2
r Verteidiger,Verteidiger = defense lawyer | Der *Verteidiger* beantragte eine kurze Pause für Rücksprachen. | The defense lawyer requested a short recess for consultation.
r Beklagte,Beklagten = defendant ~ in a civil lawsuit | Der *Beklagte* weist alle Forderungen der Firma zurück. | The defendant rejects all claims made by the company.
r Schöffe,Schöffen = lay judge ~ ordinary citizen assisting professional judges | Ein *Schöffe* berät im Strafprozess gleichberechtigt über das Urteil. | A lay judge deliberates equally on the verdict in a criminal trial.
r Sachverständige,Sachverständigen = court-appointed expert | Der *Sachverständige* erklärte den technischen Ablauf im Detail. | The expert witness explained the technical sequence in detail. | Sach·verständige=matter·knowledgeable
r Gerichtssaal,Gerichtssäle = courtroom ~ Gericht means both court and dish | Im vollen *Gerichtssaal* gibt es heute keine Speisekarte. | In the crowded courtroom there is no menu today. | Gerichts·saal=court·hall~Gericht also means dish, a classic German pun with the café.
e Hauptverhandlung,Hauptverhandlungen = main trial | Die *Hauptverhandlung* beginnt am Montag um neun Uhr. | The main trial begins on Monday at nine o'clock. | Haupt·verhandlung=main·hearing
e Beweisaufnahme,Beweisaufnahmen = taking of evidence | Während der *Beweisaufnahme* hörte das Gericht vier Zeugen. | During the taking of evidence the court heard four witnesses. | Beweis·aufnahme=proof·recording
e Vernehmung,Vernehmungen = interrogation ~ formal questioning of witness or suspect | Das Protokoll der ersten *Vernehmung* liegt den Akten bei. | The transcript of the first questioning is attached to the files.
s Plädoyer,Plädoyers = closing argument | In seinem *Plädoyer* betonte der Anwalt die fehlenden Beweise. | In his closing argument the lawyer emphasized the missing evidence.
r Freispruch,Freisprüche = acquittal | Das Gericht beendete die Verhandlung mit einem klaren *Freispruch*. | The court ended the hearing with a clear acquittal. | Frei·spruch=free·ruling
e Bewährung,- = probation ~ suspended sentence period | Das Gericht setzte die Strafe für zwei Jahre auf *Bewährung* aus. | The court suspended the sentence on probation for two years.
e Geldstrafe,Geldstrafen = fine ~ monetary criminal penalty | Statt Haft verhängte die Richterin eine hohe *Geldstrafe*. | Instead of prison the judge imposed a heavy fine. | Geld·strafe=money·penalty
e Freiheitsstrafe,Freiheitsstrafen = prison sentence | Für schweren Betrug droht eine mehrjährige *Freiheitsstrafe*. | Serious fraud carries the threat of a multi-year prison sentence. | Freiheits·strafe=freedom·penalty
s Indiz,Indizien = circumstantial evidence | Ein einzelnes *Indiz* reicht selten für eine Verurteilung. | A single piece of circumstantial evidence rarely suffices for a conviction.
e Beweislast,- = burden of proof | Im Zivilprozess trägt meistens der Kläger die *Beweislast*. | In a civil case the plaintiff usually bears the burden of proof. | Beweis·last=proof·burden
r Vorsatz,- = intent ~ deliberate commission of an offense | Ohne nachgewiesenen *Vorsatz* fällt das Strafmaß milder aus. | Without proven intent the sentence turns out milder.
e Notwehr,- = self-defense ~ legally justified defensive action | Das Gericht stufte sein Eingreifen eindeutig als *Notwehr* ein. | The court clearly classified his intervention as self-defense. | Not·wehr=emergency·defense
die Aussage verweigern = to refuse to testify | Angeklagte dürfen vor Gericht jederzeit *die Aussage verweigern*. | Defendants may refuse to testify in court at any time. | @the statement refuse~Protected right against self-incrimination.
e Klausel,Klauseln = contract clause | Diese *Klausel* im Mietvertrag ist rechtlich unwirksam. | This clause in the lease is legally invalid.
s Kleingedruckte,- = fine print ~ small-text contract terms | Lesen Sie vor der Unterschrift unbedingt *das Kleingedruckte*. | Be sure to read the fine print before signing. | Klein·gedruckte=small·printed
r Schadensersatz,- = damages ~ financial compensation for loss | Nach dem Wasserschaden fordert die Mieterin *Schadensersatz*. | After the water damage the tenant demands compensation. | Schadens·ersatz=damage·replacement
vor Gericht ziehen = to go to court ~ note Gericht also means dish | Wegen der Rechnung will er *vor Gericht ziehen*. | Because of the bill he wants to go to court. | @before court move~In German das Gericht means both law court and café dish.
// PLACE: economy
# Supply, companies, inflation, trade, and charts | B2
e Inflation,- = inflation | Eine hohe *Inflation* frisst die Ersparnisse langsam auf. | High inflation slowly eats away at savings.
e Teuerung,Teuerungen = price surge ~ everyday cost-of-living rise | Viele Familien spüren die *Teuerung* vor allem beim Einkaufen. | Many families feel the price surge especially when shopping.
r Verbraucherpreis,Verbraucherpreise = consumer price | Im Vergleich zum Vorjahr stiegen die *Verbraucherpreise* moderat. | Compared with the previous year consumer prices rose moderately. | Verbraucher·preis=consumer·price
e Knappheit,Knappheiten = scarcity ~ shortage of a good | Die *Knappheit* an Chips bremste monatelang die Produktion. | The scarcity of chips slowed production for months.
r Überschuss,Überschüsse = surplus | Die Gemeinde erwirtschaftete erstmals einen kleinen *Überschuss*. | The municipality generated a small surplus for the first time. | Über·schuss=over·shot
s Defizit,Defizite = deficit | Im Haushalt klafft noch ein deutliches *Defizit*. | There is still a noticeable deficit in the budget.
e Gewinnspanne,Gewinnspannen = profit margin | Durch steigende Rohstoffpreise schrumpfte die *Gewinnspanne* erheblich. | Rising raw material prices shrank the profit margin considerably. | Gewinn·spanne=profit·span
r Marktanteil,Marktanteile = market share | Das Unternehmen konnte seinen *Marktanteil* in Europa ausbauen. | The company was able to expand its market share in Europe. | Markt·anteil=market·share
e Produktivität,- = productivity | Neue Maschinen steigerten die *Produktivität* im gesamten Werk. | New machines raised productivity across the entire plant.
r Konzern,Konzerne = large corporation | Der globale *Konzern* betreibt Fabriken auf drei Kontinenten. | The global corporation runs factories on three continents.
r Mittelstand,- = small and medium-sized businesses ~ backbone of German industry | Der deutsche *Mittelstand* bildet viele junge Fachkräfte aus. | German small and medium-sized businesses train many young specialists. | Mittel·stand=middle·standing
e Aktiengesellschaft,Aktiengesellschaften = stock corporation ~ abbreviated AG | Nach dem Börsengang ist die Firma eine *Aktiengesellschaft*. | After the IPO the firm is a stock corporation. | Aktien·gesellschaft=share·company
s Familienunternehmen,Familienunternehmen = family business | Das *Familienunternehmen* wird bereits in vierter Generation geführt. | The family business is already run by the fourth generation. | Familien·unternehmen=family·enterprise
r Geschäftsführer,Geschäftsführer = managing director ~ typical head of a GmbH | Der *Geschäftsführer* stellte den neuen Jahresplan persönlich vor. | The managing director presented the new annual plan personally. | Geschäfts·führer=business·leader
r Aktionär,Aktionäre = shareholder | Auf der Hauptversammlung fragen viele *Aktionäre* kritisch nach. | At the annual general meeting many shareholders ask critical questions.
e Bilanz,Bilanzen = balance sheet | Die jährliche *Bilanz* zeigt solide Rücklagen und wenig Schulden. | The annual balance sheet shows solid reserves and little debt.
r Außenhandel,- = foreign trade | Deutschlands Wirtschaft hängt stark vom *Außenhandel* ab. | Germany's economy depends heavily on foreign trade. | Außen·handel=outer·trade
r Exportüberschuss,Exportüberschüsse = export surplus | Der hohe *Exportüberschuss* sorgt international immer wieder für Debatten. | The high export surplus repeatedly sparks international debates. | Export·überschuss=export·surplus
s Bruttoinlandsprodukt,- = gross domestic product ~ abbreviated BIP | Das *Bruttoinlandsprodukt* wuchs im zweiten Quartal nur leicht. | Gross domestic product grew only slightly in the second quarter. | Brutto·inlands·produkt=gross·domestic·product
s Wirtschaftswachstum,- = economic growth | Ohne Investitionen schwächt sich das *Wirtschaftswachstum* spürbar ab. | Without investment economic growth weakens noticeably. | Wirtschafts·wachstum=economy·growth
e Konjunktur,- = economic cycle ~ overall business climate | Eine schwache *Konjunktur* dämpft die Stimmung in der Industrie. | A weak economic climate dampens sentiment in industry.
r Abschwung,Abschwünge = economic downturn | Auf den Boom folgte leider ein spürbarer *Abschwung*. | Unfortunately a noticeable downturn followed the boom. | Ab·schwung=down·swing
s Säulendiagramm,Säulendiagramme = bar chart | Das *Säulendiagramm* vergleicht die Umsätze der fünf Jahre. | The bar chart compares revenues across the five years. | Säulen·diagramm=column·chart
s Liniendiagramm,Liniendiagramme = line chart | Im *Liniendiagramm* erkennt man den Trend sofort. | In the line chart you can spot the trend immediately. | Linien·diagramm=line·chart
s Kreisdiagramm,Kreisdiagramme = pie chart | Das *Kreisdiagramm* zeigt die Anteile der einzelnen Regionen. | The pie chart shows the shares of each region. | Kreis·diagramm=circle·chart
r Höchststand,Höchststände = peak ~ highest level on a chart | Die Nachfrage erreichte im Sommer einen neuen *Höchststand*. | Demand reached a new peak in summer. | Höchst·stand=highest·level
r Tiefpunkt,Tiefpunkte = low point ~ trough on a chart | Nach dem *Tiefpunkt* im März stabilisierten sich die Kurse. | After the low point in March prices stabilized. | Tief·punkt=low·point
schrumpfen = to shrink ~ contract in size or output | Die Industrieproduktion musste im Winter deutlich *schrumpfen*. | Industrial output had to contract significantly in winter.
zulegen = to gain ~ rise in business reporting | Unsere Exporte nach Asien konnten kräftig *zulegen*. | Our exports to Asia managed to gain strongly. | zu·legen=to·add~Literally to add on to a figure or value.
sich belaufen auf = to amount to ~ neutral phrasing for totals | Die Gesamtkosten *belaufen sich auf* vier Millionen Euro. | The total costs amount to four million euros. | @itself run-up to~Formal business verb used when citing exact sums or chart values.
# Central banks, crises, markets, and globalisation | C1
e Zentralbank,Zentralbanken = central bank | Die *Zentralbank* beobachtet die Preisentwicklung sehr genau. | The central bank monitors price developments very closely. | Zentral·bank=central·bank
r Leitzins,Leitzinsen = key interest rate | Eine Erhöhung des *Leitzinses* verteuert neue Kredite spürbar. | Raising the key interest rate makes new loans noticeably pricier. | Leit·zins=lead·interest
e Geldpolitik,- = monetary policy | Mit ihrer *Geldpolitik* will die Notenbank Inflation bremsen. | With its monetary policy the central bank aims to curb inflation. | Geld·politik=money·policy
e Zinswende,Zinswenden = interest rate turnaround | Die überraschende *Zinswende* veränderte viele Immobilienprojekte sofort. | The surprising interest rate turnaround immediately changed many property projects. | Zins·wende=interest·turn
e Staatsanleihe,Staatsanleihen = government bond | Anleger betrachten eine deutsche *Staatsanleihe* als sehr sicher. | Investors regard a German government bond as very safe. | Staats·anleihe=state·bond
e Liquidität,- = liquidity ~ available cash in a market or firm | In Krisenzeiten sichert ausreichende *Liquidität* das Überleben. | In times of crisis sufficient liquidity ensures survival.
e Preisstabilität,- = price stability ~ main mandate of the ECB | Das oberste Ziel der Notenbank bleibt die *Preisstabilität*. | The central bank's top goal remains price stability. | Preis·stabilität=price·stability
e Aufwertung,Aufwertungen = currency appreciation | Eine starke *Aufwertung* des Euro erschwert manchen Export. | A strong appreciation of the euro makes some exports harder. | Auf·wertung=up·valuation
e Abwertung,Abwertungen = currency depreciation | Die *Abwertung* der Währung verteuerte wichtige Importgüter. | The depreciation of the currency made vital imports pricier. | Ab·wertung=down·valuation
r Protektionismus,- = protectionism | Wachsender *Protektionismus* gefährdet offene globale Handelswege. | Growing protectionism endangers open global trade routes.
r Freihandel,- = free trade | Vom *Freihandel* profitieren nicht alle Regionen gleichermaßen. | Not all regions benefit equally from free trade. | Frei·handel=free·trade
r Handelskonflikt,Handelskonflikte = trade conflict | Der *Handelskonflikt* belastete die Aktienkurse weltweit. | The trade conflict weighed on share prices worldwide. | Handels·konflikt=trade·conflict
die soziale Marktwirtschaft = social market economy ~ Germany's postwar economic model | Nach 1948 prägte *die soziale Marktwirtschaft* den Aufbau. | After 1948 the social market economy shaped reconstruction. | @the social market-economy~Combines free market competition with a social safety net.
e Tarifautonomie,- = collective bargaining autonomy ~ wages set without state interference | In Deutschland gilt verfassungsrechtlich die *Tarifautonomie*. | In Germany collective bargaining autonomy is constitutionally protected. | Tarif·autonomie=tariff·autonomy
r Flächentarifvertrag,Flächentarifverträge = industry-wide wage agreement | Ein *Flächentarifvertrag* legt Löhne für eine ganze Branche fest. | An industry-wide wage agreement sets pay for an entire sector. | Flächen·tarif·vertrag=area·tariff·contract
e Mitbestimmung,- = codetermination ~ worker seats on company boards | Die betriebliche *Mitbestimmung* hat hier eine lange Tradition. | Workplace codetermination has a long tradition here. | Mit·bestimmung=co·determination
s Kartellamt,Kartellämter = antitrust authority | Das *Kartellamt* prüft die geplante Übernahme sehr streng. | The antitrust authority is examining the planned takeover very strictly. | Kartell·amt=cartel·office
e Wettbewerbsfähigkeit,- = competitiveness | Hohe Energiekosten drücken auf die industrielle *Wettbewerbsfähigkeit*. | High energy costs weigh on industrial competitiveness. | Wettbewerbs·fähigkeit=competition·ability
e Schuldenbremse,- = debt brake ~ constitutional limit on public borrowing | Über eine Reform der *Schuldenbremse* wird heftig gestritten. | There is fierce debate over reforming the debt brake. | Schulden·bremse=debt·brake
s Konjunkturpaket,Konjunkturpakete = stimulus package | Der Staat schnürte ein großes *Konjunkturpaket* gegen die Krise. | The state put together a large stimulus package against the crisis. | Konjunktur·paket=cycle·package
e Rezession,Rezessionen = recession ~ two consecutive quarters of contraction | Zwei schwache Quartale in Folge gelten als *Rezession*. | Two weak quarters in a row count as a recession.
e Spekulationsblase,Spekulationsblasen = speculative bubble | Als die *Spekulationsblase* platzte, fielen die Preise drastisch. | When the speculative bubble burst, prices fell drastically. | Spekulations·blase=speculation·bubble
e Kreditklemme,Kreditklemmen = credit crunch | Eine *Kreditklemme* trifft junge Firmen besonders hart. | A credit crunch hits young firms especially hard. | Kredit·klemme=credit·squeeze
r Kurseinbruch,Kurseinbrüche = share price plunge | Nach der Meldung kam es zum abrupten *Kurseinbruch*. | Following the news there was an abrupt share price plunge. | Kurs·einbruch=price·collapse
e Gewinnwarnung,Gewinnwarnungen = profit warning | Die *Gewinnwarnung* überraschte Analysten und Anleger gleichermaßen. | The profit warning surprised analysts and investors alike. | Gewinn·warnung=profit·warning
e Fusion,Fusionen = merger | Durch die *Fusion* entsteht ein neuer europäischer Marktführer. | The merger creates a new European market leader.
e Kurzarbeit,- = short-time work scheme ~ state-supported reduced hours during crises | Mit *Kurzarbeit* vermied der Betrieb zahlreiche Entlassungen. | With short-time work the company avoided numerous layoffs. | Kurz·arbeit=short·work
ankurbeln = to boost ~ stimulate economic demand | Günstigere Kredite sollen private Investitionen wieder *ankurbeln*. | Cheaper loans are meant to boost private investment again. | an·kurbeln=on·crank~Metaphor from cranking up an engine.
abfedern = to cushion ~ soften the blow of a shock | Staatliche Hilfen sollten die Preisspitzen sozial *abfedern*. | State aid was meant to cushion the price spikes socially. | ab·federn=off·spring
gegensteuern = to take countermeasures | Bei Überhitzung muss die Bank frühzeitig *gegensteuern*. | When the economy overheats the bank must take early countermeasures. | gegen·steuern=counter·steer
systemrelevant = systemically important ~ too critical to fail | Große Zahlungsdienstleister gelten oft als *systemrelevant*. | Large payment providers are often considered systemically important. | system·relevant=system·relevant
rote Zahlen schreiben = to operate in the red ~ make a financial loss | Trotz hoher Nachfrage muss das Werk *rote Zahlen schreiben*. | Despite strong demand the plant has to operate in the red. | @red numbers write~Bookkeeping idiom for recording losses in red ink.
// PLACE: society
# Welfare state, identity debates, and reading studies | C1
r Sozialstaat,- = welfare state | Ein stabiler *Sozialstaat* sichert Bürger in Notlagen ab. | A stable welfare state protects citizens in times of need. | Sozial·staat=social·state
e Umverteilung,- = redistribution ~ shifting resources via taxes and transfers | Das Ausmaß der *Umverteilung* bleibt politisch stark umstritten. | The extent of redistribution remains fiercely debated politically. | Um·verteilung=re·distribution
s Solidaritätsprinzip,- = solidarity principle ~ mutual support regardless of individual risk | Gesetzliche Kassen beruhen auf dem *Solidaritätsprinzip*. | Statutory insurers are based on the solidarity principle. | Solidaritäts·prinzip=solidarity·principle
r Generationenvertrag,- = intergenerational contract ~ working cohorts fund current pensions | Der *Generationenvertrag* gerät durch weniger Beitragszahler unter Druck. | The intergenerational contract comes under pressure from fewer contributors. | Generationen·vertrag=generation·contract
e Sozialabgabe,Sozialabgaben = social security contribution | Steigende *Sozialabgaben* verringern das monatliche Nettoeinkommen. | Rising social security contributions reduce monthly net income. | Sozial·abgabe=social·levy
s Bürgergeld,- = citizen's basic income benefit | Befürworter und Kritiker debattieren sachlich über das *Bürgergeld*. | Supporters and critics debate the citizen's basic income factually. | Bürger·geld=citizen·money
e Bedürftigkeit,- = financial neediness ~ eligibility test for welfare aid | Vor einer Auszahlung prüft das Amt die *Bedürftigkeit*. | Before paying out, the office verifies financial neediness.
s Leistungsprinzip,- = merit principle ~ rewarding individual effort and achievement | Andere Positionen betonen stärker das *Leistungsprinzip*. | Other positions place greater emphasis on the merit principle. | Leistungs·prinzip=performance·principle
der demografische Wandel = demographic change ~ aging population and fewer births | *Der demografische Wandel* verändert Pflege und Arbeitsmarkt tiefgreifend. | Demographic change profoundly alters care work and the labor market. | @the demographic change~Long-term shift in the age structure of society.
e Vermögensungleichheit,- = wealth inequality | Neue Berichte lenken den Blick auf die *Vermögensungleichheit*. | New reports draw attention to wealth inequality. | Vermögens·ungleichheit=wealth·inequality
der soziale Aufstieg = upward social mobility | Bildung gilt für viele als Weg für *den sozialen Aufstieg*. | Many see education as a path to upward social mobility. | @the social ascent~Moving to a higher socioeconomic tier across a lifetime or generation.
e Leitkultur,- = guiding culture ~ contested term in integration debates | Der Begriff *Leitkultur* wird von allen Seiten unterschiedlich gedeutet. | The term guiding culture is interpreted differently on all sides. | Leit·kultur=lead·culture
e Diskriminierung,- = discrimination | Betroffene berichten im Ausschuss von alltäglicher *Diskriminierung*. | Those affected report everyday discrimination to the committee.
e Identitätspolitik,- = identity politics ~ praised by some and criticized by others | Über Chancen und Grenzen der *Identitätspolitik* wird breit diskutiert. | The opportunities and limits of identity politics are widely discussed. | Identitäts·politik=identity·politics
r Kulturkampf,Kulturkämpfe = culture war | Manche Kommentatoren warnen vor einem zugespitzten *Kulturkampf*. | Some commentators warn against an escalating culture war. | Kultur·kampf=culture·struggle
e Sprachsensibilität,- = language sensitivity | Einige Redaktionen legen großen Wert auf *Sprachsensibilität*. | Some newsrooms place great value on language sensitivity. | Sprach·sensibilität=language·sensitivity
geschlechtergerechte Sprache = gender-inclusive language ~ hotly debated between inclusion and clarity | *Geschlechtergerechte Sprache* findet im Alltag sowohl Zuspruch als auch Kritik. | Gender-inclusive language meets both support and criticism in daily life. | @gender-fair language~Neutral term for forms aiming to represent all genders explicitly.
e Sprachregelung,Sprachregelungen = language guideline ~ official wording rule, often debated | Eine feste *Sprachregelung* empfinden manche Bürger als Bevormundung. | Some citizens perceive a fixed language guideline as patronizing. | Sprach·regelung=language·regulation
sich abgrenzen = to distance oneself ~ draw clear ideological or social boundaries | Die Gruppe wollte sich klar von extremen Parolen *abgrenzen*. | The group wanted to distance itself clearly from extreme slogans. | ab·grenzen=off·border
e Grundgesamtheit,Grundgesamtheiten = target population ~ entire group a study represents | Die Auswahl muss zur gewünschten *Grundgesamtheit* passen. | The selection must match the intended target population. | Grund·gesamtheit=base·totality
e Korrelation,Korrelationen = correlation | Zwischen beiden Messwerten besteht zwar eine deutliche *Korrelation*. | There is indeed a clear correlation between both measured values.
e Scheinkorrelation,Scheinkorrelationen = spurious correlation | Die Statistik liefert nur eine klassische *Scheinkorrelation*. | The statistic delivers only a classic spurious correlation. | Schein·korrelation=seeming·correlation
e Verzerrung,Verzerrungen = bias ~ systematic skew in data or surveys | Durch Online-Umfragen entsteht leicht eine *Verzerrung* nach Alter. | Online surveys easily create an age-related bias.
e Datenlage,- = available body of data | Bei diesem Thema ist die *Datenlage* noch sehr dünn. | On this topic the available body of data is still very thin. | Daten·lage=data·situation
e Dunkelziffer,Dunkelziffern = unreported figure ~ unrecorded cases | Bei solchen Delikten vermuten Forschende eine hohe *Dunkelziffer*. | For such offenses researchers suspect a high unreported figure. | Dunkel·ziffer=dark·digit
repräsentativ = representative ~ mirroring the wider population | Erst eine zufällige Auswahl macht die Befragung *repräsentativ*. | Only a random selection makes the survey representative.
anekdotisch = anecdotal ~ based on isolated stories, not data | Einzelne Berichte bleiben wissenschaftlich betrachtet rein *anekdotisch*. | Viewed scientifically, isolated reports remain purely anecdotal.
// PLACE: history
# Modern German history, division, and reunification | B2
s Kaiserreich,Kaiserreiche = German Empire ~ 1871 to 1918 | Das *Kaiserreich* entstand im Jahr 1871 nach drei Kriegen. | The German Empire was founded in 1871 after three wars. | Kaiser·reich=emperor·empire
e Reichsgründung,- = founding of the Empire ~ January 1871 | Die *Reichsgründung* veränderte das Gleichgewicht der Mächte in Europa. | The founding of the Empire changed the balance of power in Europe. | Reichs·gründung=empire·founding
die Weimarer Republik = Weimar Republic ~ Germany's first democracy, 1919 to 1933 | *Die Weimarer Republik* kämpfte von Beginn an mit Krisen. | The Weimar Republic struggled with crises from the start. | @the Weimar republic~Named after the city where its constitution was drafted.
e Weltwirtschaftskrise,- = Great Depression ~ beginning in 1929 | Die *Weltwirtschaftskrise* trieb Millionen Menschen in die Arbeitslosigkeit. | The Great Depression drove millions of people into unemployment. | Welt·wirtschafts·krise=world·economy·crisis
e Hyperinflation,- = hyperinflation ~ extreme currency collapse in 1923 | Während der *Hyperinflation* verlor die Mark rasch jeden Wert. | During hyperinflation the mark quickly lost all value. | Hyper·inflation=hyper·inflation
e Machtübertragung,- = transfer of power ~ preferred term for January 1933 | Historiker sprechen heute oft präziser von der *Machtübertragung*. | Historians today often speak more precisely of the transfer of power. | Macht·übertragung=power·transfer
e Diktatur,Diktaturen = dictatorship | In der *Diktatur* wurden oppositionelle Parteien schnell verboten. | Under the dictatorship opposition parties were quickly banned.
r Nationalsozialismus,- = National Socialism | Die Ausstellung dokumentiert die Verbrechen unter dem *Nationalsozialismus*. | The exhibition documents the crimes committed under National Socialism. | National·sozialismus=national·socialism
e Gleichschaltung,- = enforced ideological conformity ~ Nazi consolidation of power | Durch die *Gleichschaltung* verlor jede unabhängige Institution ihre Eigenständigkeit. | Through enforced conformity every independent institution lost its autonomy. | Gleich·schaltung=same·switching
e Entrechtung,- = stripping of legal rights | Die systematische *Entrechtung* begann bereits in den ersten Monaten. | The systematic stripping of rights began already in the first months.
e Verfolgung,Verfolgungen = persecution | Viele Menschen flohen vor staatlicher *Verfolgung* ins Ausland. | Many people fled abroad from state persecution.
e Deportation,Deportationen = deportation ~ forced removal by the regime | Gedenksteine erinnern an die *Deportation* jüdischer Nachbarn. | Memorial stones commemorate the deportation of Jewish neighbors.
e Kapitulation,- = capitulation ~ unconditional surrender on 8 May 1945 | Mit der bedingungslosen *Kapitulation* endete der Zweite Weltkrieg. | With unconditional surrender the Second World War ended.
e Befreiung,- = liberation ~ framing of 8 May 1945 in postwar remembrance | Der achte Mai gilt heute als Tag der *Befreiung*. | The eighth of May is regarded today as the Day of Liberation.
e Nachkriegszeit,- = postwar period | In der *Nachkriegszeit* prägten Trümmer und Wohnungsnot den Alltag. | In the postwar period rubble and housing shortages shaped daily life. | Nach·kriegs·zeit=after·war·time
e Besatzungszone,Besatzungszonen = occupation zone ~ four allied zones after 1945 | Nach Kriegsende teilten die Alliierten Deutschland in vier *Besatzungszonen*. | After the war's end the Allies divided Germany into four occupation zones. | Besatzungs·zone=occupation·zone
e Luftbrücke,- = Berlin Airlift ~ 1948 to 1949 | Die *Luftbrücke* versorgte West-Berlin über Monate mit Lebensmitteln. | The Berlin Airlift supplied West Berlin with food for months. | Luft·brücke=air·bridge
s Wirtschaftswunder,- = economic miracle ~ rapid West German recovery in the 1950s | Das *Wirtschaftswunder* verbesserte den Lebensstandard in Westdeutschland rasch. | The economic miracle rapidly improved living standards in West Germany. | Wirtschafts·wunder=economy·miracle
der Kalte Krieg = Cold War | *Der Kalte Krieg* prägte Europa über mehr als vier Jahrzehnte. | The Cold War shaped Europe for more than four decades. | @the cold war~Geopolitical confrontation between Western and Eastern blocs without direct war.
e Teilung,- = division ~ split into FRG and GDR from 1949 to 1990 | Die *Teilung* Deutschlands riss unzählige Familien auseinander. | The division of Germany tore countless families apart.
r Mauerbau,- = building of the Berlin Wall ~ August 1961 | Nach dem *Mauerbau* war ein freier Grenzübertritt unmöglich. | After the building of the Wall free border crossing was impossible. | Mauer·bau=wall·construction
r Todesstreifen,Todesstreifen = death strip ~ heavily guarded zone along the Wall | Der bewachte *Todesstreifen* trennte Ost und West jahrzehntelang. | The guarded death strip separated East and West for decades. | Todes·streifen=death·strip
e Republikflucht,- = fleeing the GDR ~ official East German legal term | In der DDR wurde Ausreise ohne Erlaubnis *Republikflucht* genannt. | In the GDR leaving without permission was called fleeing the republic. | Republik·flucht=republic·flight
e Staatssicherheit,- = State Security ~ GDR secret police known as Stasi | Das Ministerium für *Staatssicherheit* überwachte weite Teile der Bevölkerung. | The Ministry for State Security monitored large parts of the population. | Staats·sicherheit=state·security
r Aufstand,Aufstände = uprising ~ e.g. 17 June 1953 | Der *Aufstand* vom siebzehnten Juni wurde gewaltsam niedergeschlagen. | The uprising of June seventeenth was violently suppressed. | Auf·stand=up·standing
e Montagsdemonstration,Montagsdemonstrationen = Monday demonstration ~ peaceful protests in 1989 | In Leipzig wuchs die *Montagsdemonstration* Woche für Woche. | In Leipzig the Monday demonstration grew week by week. | Montags·demonstration=Monday·demonstration
die Friedliche Revolution = Peaceful Revolution ~ non-violent autumn of 1989 | *Die Friedliche Revolution* erzwang ohne Blutvergießen den politischen Wechsel. | The Peaceful Revolution forced political change without bloodshed. | @the peaceful revolution~Citizen-led protests across East Germany in autumn 1989.
r Mauerfall,- = fall of the Berlin Wall ~ 9 November 1989 | Der *Mauerfall* im November 1989 bewegte die ganze Welt. | The fall of the Wall in November 1989 moved the entire world. | Mauer·fall=wall·fall
e Wiedervereinigung,- = reunification ~ 3 October 1990 | Mit der *Wiedervereinigung* begann ein langer Prozess des Zusammenwachsens. | With reunification a long process of growing together began. | Wieder·vereinigung=re·unification
bespitzeln = to spy on systematically ~ especially by secret police | Nachbarn wurden teilweise über Jahre heimlich durch Spitzel *bespitzelt*. | Neighbors were in some cases secretly spied on by informants for years.
totalitär = totalitarian | Ein *totalitär* geführter Staat duldet keinerlei freien Widerspruch. | A totalitarian state tolerates no free dissent whatsoever.
# Memory culture, sources, and historical language | C1
r Untergang,Untergänge = decline, sinking | Wir sahen den *Untergang* der Sonne. | We watched the sun go down. | Unter·gang=under·going
e Vergangenheitsbewältigung,- = coming to terms with the past | Die *Vergangenheitsbewältigung* prägt das deutsche Selbstverständnis bis heute. | Coming to terms with the past shapes German self-understanding to this day. | Vergangenheits·bewältigung=past·mastering
e Erinnerungskultur,- = culture of remembrance | Eine lebendige *Erinnerungskultur* verlangt genaues Hinsehen und Wissen. | A living culture of remembrance requires close attention and knowledge. | Erinnerungs·kultur=memory·culture
e Aufarbeitung,- = critical reappraisal ~ working through dictatorship or injustice | Die wissenschaftliche *Aufarbeitung* der Diktatur dauert weiter an. | The scholarly reappraisal of the dictatorship continues. | Auf·arbeitung=up·working
e Gedenkstätte,Gedenkstätten = memorial site | Jedes Jahr besuchen zahlreiche Schulklassen die historische *Gedenkstätte*. | Every year numerous school classes visit the historical memorial site. | Gedenk·stätte=commemoration·site
s Mahnmal,Mahnmale = warning monument ~ memorial meant to admonish | Ein zentrales *Mahnmal* erinnert an die ermordeten europäischen Juden. | A central memorial admonishes us to remember the murdered European Jews. | Mahn·mal=admonition·mark
r Stolperstein,Stolpersteine = memorial cobblestone ~ brass plaque outside a victim's home | Vor dem Wohnhaus erinnert ein kleiner *Stolperstein* an die Familie. | In front of the apartment building a small brass stone remembers the family. | Stolper·stein=stumble·stone
r Gedenktag,Gedenktage = day of remembrance | Am offiziellen *Gedenktag* sprechen Überlebende im Bundestag. | On the official day of remembrance survivors speak in the Bundestag. | Gedenk·tag=commemoration·day
e Kollektivschuld,- = collective guilt ~ widely rejected in favor of historical responsibility | Viele Historiker lehnen den Begriff der *Kollektivschuld* ab. | Many historians reject the concept of collective guilt. | Kollektiv·schuld=collective·guilt
e Schlussstrichdebatte,Schlussstrichdebatten = debate over ending remembrance | Die *Schlussstrichdebatte* kehrt in jeder Generation neu zurück. | The debate over drawing a line under the past returns in every generation. | Schluss·strich·debatte=closing·line·debate
e Wiedergutmachung,- = restitution ~ term widely discussed for its limits | Der Begriff *Wiedergutmachung* stößt wegen des unermesslichen Leids auf Kritik. | The term restitution draws criticism because of the immeasurable suffering. | Wieder·gut·machung=again·good·making
e Geschichtsvergessenheit,- = historical amnesia | Redner warnen in Gedenkstunden vor wachsender *Geschichtsvergessenheit*. | Speakers warn against growing historical amnesia during memorial ceremonies. | Geschichts·vergessenheit=history·forgetfulness
r Geschichtsrevisionismus,- = historical revisionism ~ distorting established historical facts | Fachleute weisen jede Form von *Geschichtsrevisionismus* entschieden zurück. | Scholars firmly reject every form of historical revisionism. | Geschichts·revisionismus=history·revisionism
e Zeugenschaft,- = bearing witness ~ ethical role of eyewitness accounts | Die direkte *Zeugenschaft* der letzten Überlebenden geht bald zu Ende. | The direct witness of the last survivors is soon coming to an end.
e Sekundärquelle,Sekundärquellen = secondary source | Das Lehrbuch zählt für die Untersuchung als *Sekundärquelle*. | The textbook counts as a secondary source for the study. | Sekundär·quelle=secondary·source
s Zeitdokument,Zeitdokumente = contemporary document | Dieses Tagebuch gilt als eindrucksvolles *Zeitdokument* der Nachkriegsjahre. | This diary is regarded as a striking contemporary document of the postwar years. | Zeit·dokument=time·document
e Aktenlage,- = state of archival files | Aufgrund der lückenhaften *Aktenlage* bleiben einige Fragen offen. | Given the incomplete state of the files some questions remain open. | Akten·lage=file·situation
e Propaganda,- = propaganda | Staatliche *Propaganda* nutzte gezielt Angst und Wiederholung. | State propaganda deliberately used fear and repetition.
s Deutungsmuster,Deutungsmuster = interpretive pattern | Solche *Deutungsmuster* beeinflussen noch heute Schulbücher und Debatten. | Such interpretive patterns still influence textbooks and debates today. | Deutungs·muster=interpretation·pattern
r Sprachgebrauch,- = linguistic usage | Der historische *Sprachgebrauch* verrät viel über das Denken einer Zeit. | Historical linguistic usage reveals much about the thinking of an era. | Sprach·gebrauch=language·usage
r Kampfbegriff,Kampfbegriffe = loaded polemical term | Aus dem neutralen Wort wurde rasch ein politischer *Kampfbegriff*. | The neutral word quickly became a politically loaded term. | Kampf·begriff=fight·concept
r Bedeutungswandel,- = semantic shift | Manche Wörter durchlaufen nach Diktaturen einen starken *Bedeutungswandel*. | Some words undergo a strong semantic shift after dictatorships. | Bedeutungs·wandel=meaning·change
r Euphemismus,Euphemismen = euphemism ~ masking harsh reality in neutral words | Bürokratische *Euphemismen* verdeckten damals oft brutale Gewalt. | Bureaucratic euphemisms often masked brutal violence at that time.
r Mitläufer,Mitläufer = passive conformist ~ postwar denazification category | Viele Bürger wurden nach dem Krieg lediglich als *Mitläufer* eingestuft. | Many citizens were classified merely as passive conformists after the war. | Mit·läufer=with·runner
die Stunde Null = zero hour ~ postwar myth of a complete fresh start in 1945 | Historiker hinterfragen den Mythos *der Stunde Null* schon lange. | Historians have long questioned the myth of the zero hour. | @the hour zero~Postwar idea of starting completely fresh, questioned due to continuities.
gedenken = to commemorate ~ takes the genitive case | Die Stadt möchte heute aller Opfer würdevoll *gedenken*. | Today the city wishes to commemorate all victims with dignity.
quellenkritisch = source-critical | Wir müssen dieses Protokoll unbedingt *quellenkritisch* prüfen. | We must examine this record from a source-critical perspective. | quellen·kritisch=source·critical
// PLACE: embassy
# EU institutions, diplomacy, treaties, and peace | C1
r Botschafter,- = ambassador | Der *Botschafter* hat uns eingeladen. | The ambassador has invited us. | Botschaft·er=message·-er~The man with the message.
e Ratspräsidentschaft,Ratspräsidentschaften = EU Council presidency ~ rotates every six months | Im Juli übernimmt das Nachbarland die *Ratspräsidentschaft*. | In July the neighboring country assumes the Council presidency. | Rats·präsidentschaft=council·presidency
s Europaparlament,- = European Parliament | Das *Europaparlament* stimmte der neuen Verordnung gestern zu. | The European Parliament approved the new regulation yesterday. | Europa·parlament=Europe·parliament
r Binnenmarkt,- = single market ~ EU free flow of goods, services, capital, people | Der gemeinsame *Binnenmarkt* erleichtert Handel über Grenzen hinweg. | The common single market facilitates trade across borders. | Binnen·markt=inner·market
e Freizügigkeit,- = freedom of movement ~ EU right to live and work abroad | Dank der *Freizügigkeit* dürfen Unionsbürger frei umziehen. | Thanks to freedom of movement EU citizens may relocate freely. | Frei·zügigkeit=free·mobility
r Beitritt,Beitritte = accession ~ formally joining a treaty or union | Die Gespräche über den möglichen *Beitritt* dauern mehrere Jahre. | Talks about possible accession last several years. | Bei·tritt=by·step
e Einstimmigkeit,- = unanimity | In der Außenpolitik verlangt der Rat meistens *Einstimmigkeit*. | In foreign policy the Council usually requires unanimity. | Ein·stimmigkeit=one·voicedness
s Vetorecht,Vetorechte = veto right | Mit seinem *Vetorecht* blockierte ein Mitgliedstaat den Beschluss. | With its veto right one member state blocked the decision. | Veto·recht=veto·right
e Souveränität,- = sovereignty | Manche Verträge berühren direkt die staatliche *Souveränität*. | Some treaties directly touch upon national sovereignty.
e Rechtsstaatlichkeit,- = rule of law | Die *Rechtsstaatlichkeit* bildet eine Grundbedingung jeder Mitgliedschaft. | The rule of law forms a basic condition of every membership. | Rechts·staatlichkeit=law·statehood
e Subsidiarität,- = subsidiarity ~ decisions taken as locally as possible | Das Prinzip der *Subsidiarität* stärkt regionale Entscheidungsbefugnisse. | The principle of subsidiarity strengthens regional decision-making powers.
e Außenpolitik,- = foreign policy | Eine abgestimmte *Außenpolitik* erhöht das europäische Gewicht weltweit. | A coordinated foreign policy increases European weight worldwide. | Außen·politik=outer·policy
s Konsulat,Konsulate = consulate ~ handles passports and citizen services | Für einen neuen Reisepass wenden Sie sich ans *Konsulat*. | For a new passport contact the consulate.
s Kommuniqué,Kommuniqués = official communiqué ~ carefully worded diplomatic statement | Das abschließende *Kommuniqué* blieb in mehreren Punkten bewusst vage. | The final communiqué remained deliberately vague on several points.
e Akkreditierung,Akkreditierungen = diplomatic accreditation | Mit der *Akkreditierung* tritt die Diplomatin ihr Amt an. | With accreditation the diplomat takes up her office.
e Verbalnote,Verbalnoten = note verbale ~ formal unsigned diplomatic message | Das Ministerium übermittelte eine höfliche, aber klare *Verbalnote*. | The ministry delivered a polite but clear note verbale. | Verbal·note=verbal·note~Botschaft means both embassy and message in German.
e Annäherung,Annäherungen = rapprochement | Nach Monaten der Spannung hoffen beide Seiten auf *Annäherung*. | After months of tension both sides hope for rapprochement.
e Eiszeit,Eiszeiten = diplomatic freeze | Eine diplomatische *Eiszeit* unterbricht fast alle offiziellen Besuche. | A diplomatic freeze interrupts nearly all official visits. | Eis·zeit=ice·age
mit Besorgnis verfolgen = to follow with concern ~ diplomatic understatement for warning | Die Regierung erklärte, man werde die Lage *mit Besorgnis verfolgen*. | The government stated it would follow the situation with concern. | @with concern follow~Measured diplomatic phrasing signaling serious disapproval without confrontation.
im konstruktiven Austausch = in constructive dialogue ~ diplomat code for tough talks | Beide Delegationen befinden sich laut Sprecher *im konstruktiven Austausch*. | According to the spokesperson both delegations are in constructive dialogue. | @in-the constructive exchange~Polite diplomatic formula that often hides sharp disagreements.
bekräftigen = to reaffirm ~ formal confirmation of a stance | Beide Länder wollen ihre enge Partnerschaft erneut *bekräftigen*. | Both countries want to reaffirm their close partnership once again.
e Entwicklungszusammenarbeit,- = development cooperation ~ preferred modern term | Nachhaltige *Entwicklungszusammenarbeit* setzt auf gleichberechtigte Partnerschaften vor Ort. | Sustainable development cooperation builds on equal local partnerships. | Entwicklungs·zusammenarbeit=development·cooperation
humanitäre Hilfe = humanitarian aid | Mehrere Organisationen koordinieren gemeinsam die *humanitäre Hilfe*. | Several organizations jointly coordinate humanitarian aid. | @humanitarian help~Emergency relief such as food, shelter, and medical care in crises.
e Sanktion,Sanktionen = sanction | Die Union verhängte gezielte *Sanktionen* gegen die Verantwortlichen. | The Union imposed targeted sanctions against those responsible.
s Embargo,Embargos = embargo | Ein striktes *Embargo* stoppte den Export dieser Güter. | A strict embargo halted the export of these goods.
r Waffenstillstand,Waffenstillstände = ceasefire | Beide Seiten verhandelten endlich über einen dauerhaften *Waffenstillstand*. | Both sides finally negotiated over a lasting ceasefire. | Waffen·stillstand=weapon·standstill
e Friedensmission,Friedensmissionen = peacekeeping mission | Die internationale *Friedensmission* überwacht das brüchige Abkommen. | The international peacekeeping mission monitors the fragile agreement. | Friedens·mission=peace·mission
e Abrüstung,- = disarmament | Neue Verträge zur *Abrüstung* verlangen gegenseitiges Vertrauen. | New disarmament treaties require mutual trust. | Ab·rüstung=down·arming
e Abschreckung,- = deterrence | Sicherheitsstrategien verbinden Dialog oft mit glaubwürdiger *Abschreckung*. | Security strategies often combine dialogue with credible deterrence. | Ab·schreckung=off·frightening
ratifizieren = to ratify | Alle Mitgliedstaaten müssen das Abkommen noch *ratifizieren*. | All member states still have to ratify the agreement.
völkerrechtlich = under international law | Dieser Schritt ist *völkerrechtlich* leider höchst umstritten. | Under international law this step is unfortunately highly disputed. | völker·rechtlich=peoples·legal
`);
