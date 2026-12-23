// Very common words that js/words.js did not have, each with the sentence you meet it in.
// id,plural = English | German with the word between *stars* | English | its parts, as in LIT_WORDS of js/literal.js (optional)
// An id starts with r, e, s or p (der, die, das, plural) when it is a noun. Loaded after meet.js, before literal.js.
const WORDS_2_TEXT = `
# Everyday words | A1
in = in, into | Ich bin *in* der Küche. | I'm in the kitchen.
an = at, on (a wall, a day) | Das Bild hängt *an* der Wand. | The picture is hanging on the wall.
eins = one | Es ist schon *eins*. | It's already one o'clock.
zwei = two | Wir haben *zwei* Kinder. | We have two children.
drei = three | Ich warte seit *drei* Stunden. | I've been waiting for three hours.
ein paar = a few | Ich komme in *ein paar* Minuten. | I'm coming in a few minutes.
fertig = finished, ready | Bist du *fertig*? | Are you ready?
froh = glad | Ich bin *froh*, dass du da bist. | I'm glad you're here.
selbst = myself, yourself, oneself | Das hab ich *selbst* gemacht. | I made that myself.
es gibt = there is, there are | *Es gibt* heute Pizza. | There's pizza today.
s Essen,- = food, meal | Das *Essen* schmeckt super. | The food tastes great.
r Ort,Orte = place | Das ist ein schöner *Ort*. | This is a beautiful place.
e Person,Personen = person | Ein Tisch für vier *Personen*, bitte. | A table for four people, please.
s Foto,Fotos = photo | Machst du ein *Foto* von uns? | Will you take a photo of us?
r Laden,Läden = shop | Der *Laden* macht um acht auf. | The shop opens at eight.
e Freundin,Freundinnen = girlfriend, (female) friend | Meine *Freundin* kommt aus Köln. | My girlfriend is from Cologne. | Freund·in=friend·-ess~The ending -in turns any man into a woman: Lehrer, Lehrerin.
r Job,Jobs = job | Wie ist dein neuer *Job*? | How's your new job?
e Kleidung,- = clothes | Ich brauche warme *Kleidung*. | I need warm clothes. | Kleid·ung=dress·-ing
r Besuch,Besuche = visit, visitors | Wir haben heute *Besuch*. | We have visitors today.
reden = to talk | Können wir kurz *reden*? | Can we talk for a moment?
nennen = to call, to name | Alle *nennen* mich Alex. | Everyone calls me Alex.
hundert = hundred | Das kostet *hundert* Euro. | That costs a hundred euros.
tausend = thousand | Hier wohnen *tausend* Leute. | A thousand people live here.
geboren = born | Ich bin im Mai *geboren*. | I was born in May. | ge·boren=(done)·borne~The same word as English "borne": your mother carried you.
s Internet,- = internet | Das *Internet* ist heute so langsam. | The internet is so slow today.
schade = a pity, a shame | *Schade*, dass du schon gehst. | It's a pity you're leaving already. | schade=harm~From Schaden, harm: a harm that nobody can help.
s Radio,Radios = radio | Morgens höre ich immer *Radio*. | I always listen to the radio in the morning.
e Telefonnummer,Telefonnummern = phone number | Gibst du mir deine *Telefonnummer*? | Will you give me your phone number? | Telefon·nummer=telephone·number
r Hauptbahnhof,Hauptbahnhöfe = main station | Der Zug hält am *Hauptbahnhof*. | The train stops at the main station. | Haupt·bahn·hof=head·track·yard~Haupt is an old word for head, so Haupt- means the main one. A Hof is a yard.
e Information,Informationen = information | Ich brauche mehr *Informationen*. | I need more information.
# Everyday words | A2
bereit = ready, willing | Ich bin *bereit*, dir zu helfen. | I'm willing to help you.
r Plan,Pläne = plan | Was ist der *Plan* für morgen? | What's the plan for tomorrow?
e Chance,Chancen = chance, opportunity | Gib mir noch eine *Chance*! | Give me one more chance!
r Umzug,Umzüge = move (to a new home) | Nach dem *Umzug* waren alle müde. | After the move everyone was tired. | Um·zug=around·pull~You pull your things over to a new place. Zug, the train, is the thing that pulls.
r Flug,Flüge = flight | Unser *Flug* hat zwei Stunden Verspätung. | Our flight is two hours late.
e Fahrt,Fahrten = journey, drive | Die *Fahrt* dauert drei Stunden. | The journey takes three hours.
e Abfahrt,Abfahrten = departure | Wir treffen uns zehn Minuten vor der *Abfahrt*. | We're meeting ten minutes before departure. | Ab·fahrt=off·drive
e Bahn,Bahnen = railway, train | Ich fahre lieber mit der *Bahn*. | I prefer going by train.
r Stock,- = floor (of a building) | Wir wohnen im dritten *Stock*. | We live on the third floor.
s Gespräch,Gespräche = conversation | Das war ein gutes *Gespräch*. | That was a good conversation. | Ge·spräch=together·speech~Ge- gathers things up: talking back and forth is ein Gespräch.
s Thema,Themen = topic | Können wir das *Thema* wechseln? | Can we change the subject?
r Wunsch,Wünsche = wish | Hast du einen *Wunsch* zum Geburtstag? | Is there anything you'd like for your birthday?
e Liste,Listen = list | Schreib Milch auf die *Liste*. | Put milk on the list.
e Medizin,- = medicine | Meine Schwester studiert *Medizin*. | My sister is studying medicine.
e Natur,- = nature | Am Wochenende sind wir gern in der *Natur*. | At the weekend we like being out in nature.
r Raum,Räume = room, space | Der *Raum* ist zu klein für uns alle. | The room is too small for all of us.
e Reaktion,Reaktionen = reaction | Mit dieser *Reaktion* habe ich nicht gerechnet. | I didn't expect that reaction.
e Ordnung,- = order, tidiness | Hier herrscht *Ordnung*! | Everything is tidy here! | Ordn·ung=arrange·-ing
s Programm,Programme = programme | Was steht heute auf dem *Programm*? | What's on the programme today?
s Zeichen,Zeichen = sign, signal | Das ist ein gutes *Zeichen*. | That's a good sign.
e Zeitschrift,Zeitschriften = magazine | Im Wartezimmer liegen alte *Zeitschriften*. | There are old magazines in the waiting room. | Zeit·schrift=time·writing~Writing that comes out again and again as time goes by.
s Rad,Räder = wheel, bike | Ich fahre mit dem *Rad* zur Arbeit. | I cycle to work.
s Schild,Schilder = sign (board) | Auf dem *Schild* steht "Betreten verboten". | The sign says "No entry".
r Ton,Töne = sound, tone | Mach mal den *Ton* leiser. | Turn the sound down.
r Rat,- = advice | Darf ich dir einen *Rat* geben? | May I give you some advice?
r Beamte,Beamten = civil servant, official | Der *Beamte* wollte meinen Ausweis sehen. | The official wanted to see my ID.
verboten = forbidden | Rauchen ist hier *verboten*. | Smoking is forbidden here. | ver·boten=away·bidden~The same pair as English "for-bidden".
erlaubt = allowed | Sind hier Hunde *erlaubt*? | Are dogs allowed here?
schuld sein = to be to blame | Warum soll ich an allem *schuld sein*? | Why should I be to blame for everything?
behalten = to keep | Du kannst das Buch *behalten*. | You can keep the book. | be·halten=firmly·hold
drehen = to turn | *Dreh* den Schlüssel nach links. | Turn the key to the left.
diskutieren = to discuss | Wir haben lange darüber *diskutiert*. | We discussed it for a long time.
besorgen = to get, to buy | Kannst du noch Brot *besorgen*? | Can you get some bread too? | be·sorgen=over·care~Sorge is care: you take care that it gets here.
begleiten = to accompany | Soll ich dich nach Hause *begleiten*? | Shall I walk you home?
akzeptieren = to accept | Das kann ich nicht *akzeptieren*. | I can't accept that.
notieren = to note down | Ich *notiere* mir deine Adresse. | I'm noting down your address.
sich ansehen = to look at, to watch | Wollen wir *uns* den Film *ansehen*? | Shall we watch the film? | an·sehen=at·see
einfallen = to occur to someone | Mir *fällt* gerade nichts *ein*. | I can't think of anything right now. | ein·fallen=in·fall~An idea falls into your head: es fällt mir ein, "it falls in to me".
bedienen = to serve, to operate | Werden Sie schon *bedient*? | Are you being served? | be·dienen=upon·serve
trocknen = to dry | Die Wäsche muss noch *trocknen*. | The washing still has to dry.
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
insgesamt = in total, altogether | Das macht *insgesamt* zwölf Euro. | That's twelve euros altogether. | ins·gesamt=into the·gathered
deswegen = that's why | Es regnet, *deswegen* bleibe ich hier. | It's raining, that's why I'm staying here. | des·wegen=of that·ways~Because of that. Wegen comes from Weg: on the ways of it.
dafür = for it, in favour | Ich habe keine Zeit *dafür*. | I have no time for it. | da·für=there·for
darum = that's why, about it | *Darum* rufe ich dich an. | That's why I'm calling you. | dar·um=there·around
darüber = about it, above it | Wir reden morgen *darüber*. | We'll talk about it tomorrow. | dar·über=there·over
daneben = next to it | Das Café ist gleich *daneben*. | The café is right next to it. | da·neben=there·beside
davor = before that, in front of it | Kurz *davor* hat er noch gelacht. | Shortly before that he was still laughing. | da·vor=there·before
danach = after that | Erst essen wir, *danach* gehen wir raus. | First we'll eat, after that we'll go out. | da·nach=there·after
dorthin = (to) there | Wie komme ich am besten *dorthin*? | What's the best way to get there? | dort·hin=there·away~Hin points away from the speaker, her points towards you.
bisher = until now, so far | *Bisher* hat alles geklappt. | So far everything has worked out. | bis·her=until·here
seitdem = since then | *Seitdem* haben wir uns nicht mehr gesehen. | We haven't seen each other since then. | seit·dem=since·that
eher = rather, sooner | Ich bin *eher* müde als krank. | I'm tired rather than ill.
wohl = probably, well | Das wird *wohl* stimmen. | That's probably right.
nun = now, well then | Was machen wir *nun*? | What do we do now?
mehrere = several | Es gibt *mehrere* Möglichkeiten. | There are several possibilities.
manche = some, quite a few | *Manche* Leute lernen es nie. | Some people never learn.
s Mal,Male = time, occasion | Das nächste *Mal* zahle ich. | Next time I'm paying.
r Tipp,Tipps = tip, hint | Danke für den *Tipp*! | Thanks for the tip!
sich interessieren = to be interested | *Interessierst* du dich für Kunst? | Are you interested in art?
r Bereich,Bereiche = area, field | In diesem *Bereich* kenne ich mich nicht aus. | I'm not familiar with this field. | Be·reich=(all the)·reach
willkommen = welcome | Herzlich *willkommen* bei uns! | A warm welcome to our place! | will·kommen=wished-for·come~Someone whose coming is what you wished for.
schwierig = difficult | Die Frage war echt *schwierig*. | The question was really difficult.
ausfüllen = to fill in | Bitte *füllen* Sie das Formular *aus*. | Please fill in the form. | aus·füllen=out·fill
decken = to cover, to lay (the table) | *Deckst* du schon mal den Tisch? | Will you lay the table?
füttern = to feed | Hast du die Katze schon *gefüttert*? | Have you fed the cat yet?
ausprobieren = to try out | Das muss ich gleich *ausprobieren*. | I have to try that out right away. | aus·probieren=out·try
umtauschen = to exchange (a purchase) | Kann ich die Schuhe *umtauschen*? | Can I exchange the shoes? | um·tauschen=around·swap
r Kassenbon,Kassenbons = receipt | Ohne *Kassenbon* geht das leider nicht. | Unfortunately that's not possible without a receipt. | Kassen·bon=till·slip
r Wagen,- = car, carriage | Unser *Wagen* steht vor dem Haus. | Our car is in front of the house. | Wagen=waggon~The same word as English "wagon".
r Rauch,- = smoke | Die Küche war voller *Rauch*. | The kitchen was full of smoke.
r Busfahrer,- = bus driver | Der *Busfahrer* hat auf mich gewartet. | The bus driver waited for me. | Bus·fahr·er=bus·drive·-er
e Vorsicht,- = caution, watch out! | *Vorsicht*, der Teller ist heiß! | Careful, the plate is hot! | Vor·sicht=fore·sight~You look ahead before something happens.
anders = different, differently | Heute ist alles *anders*. | Everything is different today.
beantworten = to answer (a question, a letter) | Kannst du meine Frage *beantworten*? | Can you answer my question? | be·antworten=be-·answer~be- aims the verb straight at a thing: you answer the question itself, with no preposition.
r Glückwunsch,Glückwünsche = congratulations, good wish | Herzlichen *Glückwunsch* zur neuen Wohnung! | Congratulations on the new flat! | Glück·wunsch=luck·wish
e Ahnung,Ahnungen = idea, clue, hunch | Ich habe keine *Ahnung*, wo er ist. | I have no idea where he is. | Ahn·ung=sense·-ing
e Dame,Damen = lady | Die alte *Dame* wohnt allein. | The old lady lives alone.
e Nachbarin,Nachbarinnen = neighbour (woman) | Meine *Nachbarin* gießt die Blumen. | My neighbour waters the flowers. | Nach·bar·in=near·dweller·-ess~The same word as English "neighbour": the farmer who lives near.
e Ärztin,Ärztinnen = doctor (woman) | Die *Ärztin* kommt gleich. | The doctor will be here in a moment. | Ärzt·in=doctor·-ess
r Appetit,- = appetite | Heute habe ich keinen *Appetit*. | I have no appetite today.
e Achtung,- = attention, respect | *Achtung*, die Türen schließen! | Attention, the doors are closing! | Acht·ung=heed·-ing
zweihundert = two hundred | Das Buch hat *zweihundert* Seiten. | The book has two hundred pages. | zwei·hundert=two·hundred
diesmal = this time | *Diesmal* bezahle ich. | This time I'm paying. | dies·mal=this·time
passend = suitable, matching | Ich suche ein *passendes* Geschenk. | I'm looking for a suitable present. | pass·end=fit·-ing
r Unsinn,- = nonsense | Das ist doch *Unsinn*! | That's nonsense! | Un·sinn=un-·sense
# Everyday words | B1
renovieren = to renovate, to redecorate | Wir *renovieren* gerade das Bad. | We're redecorating the bathroom right now.
überweisen = to transfer (money) | Ich habe dir das Geld schon *überwiesen*. | I've already transferred the money to you. | über·weisen=over·direct
ablehnen = to turn down, to reject | Er hat das Angebot leider *abgelehnt*. | Unfortunately he turned down the offer. | ab·lehnen=away·lean~You lean away from it.
einreichen = to hand in, to submit | Bis wann muss ich den Antrag *einreichen*? | By when do I have to hand in the application? | ein·reichen=in·reach
umsetzen = to put into practice | Eine gute Idee, aber wer *setzt* sie *um*? | A good idea, but who's going to put it into practice? | um·setzen=over·set
e Reparatur,Reparaturen = repair | Die *Reparatur* kostet mehr als ein neues Handy. | The repair costs more than a new phone.
r Kundendienst,- = customer service | Der *Kundendienst* hat sofort geantwortet. | Customer service replied right away. | Kunden·dienst=customers'·service
e Disziplin,- = discipline | Dafür fehlt mir die *Disziplin*. | I don't have the discipline for that.
unverschämt = outrageous, cheeky | Das ist ja *unverschämt*! | That's outrageous! | un·verschämt=not·ashamed~Without any shame.
r Fall,Fälle = case | In diesem *Fall* mache ich eine Ausnahme. | In this case I'll make an exception.
s System,Systeme = system | Das *System* ist abgestürzt. | The system has crashed.
e Funktion,Funktionen = function | Welche *Funktion* hat dieser Knopf? | What does this button do?
e Kultur,Kulturen = culture | Andere *Kulturen* haben mich immer interessiert. | Other cultures have always interested me.
e Politik,- = politics, policy | Über *Politik* streiten wir uns immer. | We always argue about politics.
e Industrie,Industrien = industry | Die *Industrie* braucht mehr Strom. | Industry needs more electricity.
e Gemeinde,Gemeinden = municipality, parish | Die *Gemeinde* baut einen neuen Spielplatz. | The council is building a new playground. | Ge·meinde=together·shared~From gemein, shared: the people who share a place.
s Gebiet,Gebiete = area, region | In diesem *Gebiet* gibt es viele Seen. | There are many lakes in this area.
r Geist,Geister = mind, spirit, ghost | In dem alten Haus soll ein *Geist* wohnen. | A ghost is said to live in the old house.
r Gott,Götter = god | Die Griechen hatten viele *Götter*. | The Greeks had many gods.
r Inhalt,Inhalte = content | Der *Inhalt* des Pakets war kaputt. | The contents of the parcel were broken. | In·halt=in·hold~What a thing holds inside.
e Einheit,Einheiten = unit, unity | Im Oktober feiern wir den Tag der Deutschen *Einheit*. | In October we celebrate the Day of German Unity. | Ein·heit=one·-ness
r Einwohner,Einwohner = inhabitant | Die Stadt hat zwei Millionen *Einwohner*. | The city has two million inhabitants. | Ein·wohn·er=in·live·-er
e Bewegung,Bewegungen = movement, exercise | Du brauchst mehr *Bewegung*. | You need more exercise. | Beweg·ung=move·-ing
r Betrieb,Betriebe = business, operation | Der *Betrieb* hat fünfzig Mitarbeiter. | The business has fifty employees. | Be·trieb=(all the)·driving~From treiben, to drive: whatever is being kept going.
r Besitzer,Besitzer = owner | Der *Besitzer* des Hundes war nicht da. | The dog's owner wasn't there. | Be·sitz·er=upon·sit·-er~What you sit on is yours.
r Blick,Blicke = look, view | Von hier hat man einen tollen *Blick*. | You have a great view from here.
r Dienst,Dienste = service, duty | Ich habe heute bis acht *Dienst*. | I'm on duty until eight today.
e Pflicht,Pflichten = duty | Es ist unsere *Pflicht* zu helfen. | It's our duty to help.
e Rede,Reden = speech | Ihr Vater hat eine lange *Rede* gehalten. | Her father gave a long speech.
r Schlag,Schläge = blow, stroke | Das war ein harter *Schlag* für die Familie. | That was a hard blow for the family.
e Schwierigkeit,Schwierigkeiten = difficulty | Wir hatten *Schwierigkeiten*, das Haus zu finden. | We had difficulty finding the house. | Schwierig·keit=difficult·-ness
e Tatsache,Tatsachen = fact | Das ist keine Meinung, das ist eine *Tatsache*. | That's not an opinion, that's a fact. | Tat·sache=deed·thing~A thing that has been done, so nobody can argue it away.
e Technik,Techniken = technology, technique | Die *Technik* funktioniert heute nicht. | The technology isn't working today.
s Volk,Völker = people, nation | Das *Volk* wählt das Parlament. | The people elect the parliament.
e Weise,Weisen = way, manner | Auf diese *Weise* sparen wir viel Zeit. | This way we save a lot of time.
s Werk,Werke = work (of art), factory | Das ist sein bekanntestes *Werk*. | That's his best-known work.
s Wissen,- = knowledge | Ihr *Wissen* über Pflanzen ist riesig. | Her knowledge of plants is enormous.
e Suche,Suchen = search | Die *Suche* nach dem Kind dauerte die ganze Nacht. | The search for the child took all night.
r Kampf,Kämpfe = fight, struggle | Der *Kampf* gegen die Krankheit war lang. | The fight against the illness was long.
r Prozess,Prozesse = process, trial | Das ist ein langsamer *Prozess*. | That's a slow process.
e Presse,- = press | Die *Presse* wartet schon vor der Tür. | The press is already waiting outside the door.
r Präsident,Präsidenten = president | Der *Präsident* hält heute eine Rede. | The president is giving a speech today.
r Bürgermeister,Bürgermeister = mayor | Der *Bürgermeister* eröffnet das Fest. | The mayor is opening the festival. | Bürger·meister=citizens'·master
r Direktor,Direktoren = director, head | Der *Direktor* der Schule geht in Rente. | The head of the school is retiring.
s Mitglied,Mitglieder = member | Bist du *Mitglied* in einem Verein? | Are you a member of a club? | Mit·glied=with·limb~A Glied is a limb: you are one limb of the whole body.
r Teilnehmer,Teilnehmer = participant | Der Kurs hat zwölf *Teilnehmer*. | The course has twelve participants. | Teil·nehm·er=part·take·-er
e Veränderung,Veränderungen = change | Ich mag keine *Veränderungen*. | I don't like changes. | Ver·änder·ung=away·other·-ing~Making a thing other than it was.
r Vergleich,Vergleiche = comparison | Dieser *Vergleich* ist unfair. | That comparison is unfair. | Ver·gleich=(put)·equal
e Vorbereitung,Vorbereitungen = preparation | Die *Vorbereitungen* für die Hochzeit laufen. | The preparations for the wedding are under way. | Vor·bereit·ung=before·ready·-ing
r Schutz,- = protection | Bäume bieten *Schutz* vor der Sonne. | Trees offer protection from the sun.
s Projekt,Projekte = project | Das *Projekt* läuft noch bis Juni. | The project runs until June.
r Erwachsene,Erwachsenen = adult | Der Film ist nur für *Erwachsene*. | The film is only for adults. | Er·wachs·ene=out·grown·one~Someone who has finished growing, like "grown-up".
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
sich leisten = to afford | Das kann ich *mir* nicht *leisten*. | I can't afford that.
lehren = to teach | Das Leben hat mich viel *gelehrt*. | Life has taught me a lot.
loben = to praise | Der Lehrer hat sie *gelobt*. | The teacher praised her.
pflegen = to care for, to look after | Sie *pflegt* ihre kranke Mutter. | She looks after her sick mother.
senden = to send | Bitte *senden* Sie uns Ihre Unterlagen. | Please send us your documents.
schalten = to switch, to change gear | Du musst in den dritten Gang *schalten*. | You have to change into third gear.
unternehmen = to do (an activity) | Wollen wir am Sonntag etwas *unternehmen*? | Shall we do something on Sunday? | unter·nehmen=under·take
vergehen = to pass (time) | Die Zeit *vergeht* so schnell. | Time passes so quickly. | ver·gehen=away·go
sich verhalten = to behave | Er hat *sich* komisch *verhalten*. | He behaved strangely. | ver·halten=(in place)·hold~How you hold yourself.
sich wehren = to defend oneself | *Wehr* dich doch! | Stand up for yourself!
sich wenden an = to turn to, to contact | Bei Fragen *wenden* Sie *sich an* meine Kollegin. | If you have questions, contact my colleague.
sich gewöhnen = to get used to | Ich muss *mich* erst daran *gewöhnen*. | I have to get used to it first. | ge·wöhnen=(fully)·accustom
sich kümmern = to take care of | *Kümmerst* du *dich* um die Musik? | Will you take care of the music? | kümmern=worry~Kummer is grief: you make it your worry.
empfangen = to receive, to welcome | Sie hat uns herzlich *empfangen*. | She gave us a warm welcome. | emp·fangen=towards·catch
einrichten = to furnish, to set up | Wir müssen die Wohnung noch *einrichten*. | We still have to furnish the flat. | ein·richten=in·make right
beraten = to advise | Können Sie mich *beraten*? | Can you advise me? | be·raten=upon·counsel
bezweifeln = to doubt | Das *bezweifle* ich. | I doubt that. | be·zweifeln=upon·doubt
finanziell = financial | *Finanziell* geht es uns gut. | We're doing well financially.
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
dauernd = constantly | Er schaut *dauernd* auf sein Handy. | He's constantly looking at his phone. | dauer·nd=last·-ing
bereits = already | Wir haben *bereits* gegessen. | We have already eaten.
zunächst = at first, first of all | *Zunächst* war alles ruhig. | At first everything was quiet. | zu·nächst=to·nearest
sowie = as well as | Es gibt Kaffee *sowie* Kuchen. | There's coffee as well as cake. | so·wie=so·as
verantwortlich = responsible | Wer ist dafür *verantwortlich*? | Who is responsible for this? | ver·antwort·lich=(fully)·answer·-ly~You have to give the answers, like "responsible" and "respond".
vermutlich = presumably | Er steht *vermutlich* im Stau. | He's presumably stuck in traffic. | ver·mut·lich=for·mind·-ly
offenbar = apparently, evidently | Sie hat *offenbar* keine Lust. | Apparently she doesn't feel like it. | offen·bar=open·-able
grundsätzlich = in principle, always | Ich esse *grundsätzlich* kein Fleisch. | As a rule I don't eat meat. | grund·sätz·lich=ground·sentence·-ly~A Grundsatz is a sentence you stand on, a principle.
jeweils = each, in each case | Die Kurse dauern *jeweils* zwei Stunden. | The courses last two hours each.
jedoch = however | Das Zimmer ist klein, *jedoch* sehr hell. | The room is small, however very bright. | je·doch=ever·though
wobei = although, in which | Ich nehme den Fisch. *Wobei*, der ist teuer. | I'll have the fish. Although, it's expensive. | wo·bei=where·by
entweder ... oder = either ... or | *Entweder* du kommst mit, *oder* ich gehe allein. | Either you come along or I'll go alone.
umso = all the more | Je früher, *umso* besser. | The sooner the better. | um·so=by·so
dagegen = against it, by contrast | Hast du etwas *dagegen*? | Do you mind? | da·gegen=there·against
e Einstellung,Einstellungen = attitude, setting | Mir gefällt deine *Einstellung*. | I like your attitude. | Ein·stell·ung=in·place·-ing~How your mind, or a machine, has been set.
e Diskussion,Diskussionen = discussion | Nach dem Film gab es eine lange *Diskussion*. | There was a long discussion after the film.
e Mauer,Mauern = wall (outside, of stone) | Die Katze sitzt auf der *Mauer*. | The cat is sitting on the wall.
einverstanden = agreed, in agreement | Bist du mit dem Plan *einverstanden*? | Do you agree with the plan? | ein·verstanden=in·understood~You are in on the same understanding.
r Rahmen,- = frame | Das Bild braucht einen neuen *Rahmen*. | The picture needs a new frame.
r Irrtum,Irrtümer = mistake, misunderstanding | Das muss ein *Irrtum* sein. | That must be a mistake. | Irr·tum=err·-dom
e Glocke,Glocken = bell (of a church) | Um zwölf läuten die *Glocken*. | At twelve the bells ring.
e Laterne,Laternen = street lamp, lantern | Das Auto steht unter der *Laterne*. | The car is parked under the street lamp.
r Kandidat,Kandidaten = candidate | Es gibt nur einen *Kandidaten*. | There is only one candidate.
weder ... noch = neither ... nor | Ich habe *weder* Zeit *noch* Geld. | I have neither time nor money.
je ... desto = the more ... the more | *Je* länger ich warte, *desto* müder werde ich. | The longer I wait, the more tired I get.
jemals = ever | Warst du *jemals* in Wien? | Have you ever been to Vienna? | je·mals=ever·times
sinnlos = pointless | Es ist *sinnlos*, mit ihm zu streiten. | It's pointless to argue with him. | sinn·los=sense·-less
e Mühe,Mühen = effort, trouble | Danke für deine *Mühe*. | Thanks for your trouble.
betreuen = to look after | Sie *betreut* die neuen Kunden. | She looks after the new clients. | be·treuen=be-·true~You stay true to someone: you take care of them.
e Zeile,Zeilen = line (of text) | Lies bitte die erste *Zeile*. | Please read the first line.
r Umweg,Umwege = detour | Wir haben einen kleinen *Umweg* gemacht. | We made a little detour. | Um·weg=around·way
s Frühjahr,Frühjahre = spring | Im *Frühjahr* ziehen wir um. | We're moving in the spring. | Früh·jahr=early·year~The early part of the year.
s Studio,Studios = studio | Die Band ist gerade im *Studio*. | The band is in the studio right now.
sich beschäftigen = to keep busy, to deal with | Ich *beschäftige* mich viel mit Musik. | I spend a lot of time on music. | be·schäftigen=be-·business~From schaffen, to get done. What you work on follows with mit.
e Zahlung,Zahlungen = payment | Die *Zahlung* ist noch nicht da. | The payment hasn't arrived yet. | Zahl·ung=pay·-ing
e Auswahl,- = selection, choice | Der Laden hat eine große *Auswahl*. | The shop has a wide selection. | Aus·wahl=out·choice
e Ernährung,- = diet, nutrition | Eine gesunde *Ernährung* ist wichtig. | A healthy diet is important. | Er·nähr·ung=er-·nourish·-ing
r Respekt,- = respect | Ich habe großen *Respekt* vor ihr. | I have great respect for her.
e Wirklichkeit,- = reality | In *Wirklichkeit* ist er sehr nett. | In reality he's very nice. | Wirk·lich·keit=work·-ly·-ness~Real is what works, what has an effect.
e Karriere,Karrieren = career | Sie hat schnell *Karriere* gemacht. | She built a career quickly.
r Stil,Stile = style | Der Mantel ist nicht mein *Stil*. | The coat isn't my style.
r Abschluss,Abschlüsse = degree, completion | Nächstes Jahr mache ich meinen *Abschluss*. | I'm graduating next year. | Ab·schluss=off·closing~You close it off: a course, a deal, a year.
e Katastrophe,Katastrophen = catastrophe, disaster | Das Essen war eine *Katastrophe*. | The meal was a disaster.
klemmen = to jam, to be stuck | Die Tür *klemmt* schon wieder. | The door is stuck again.
mähen = to mow | Er *mäht* jeden Samstag den Rasen. | He mows the lawn every Saturday.
e Endung,Endungen = ending | Achte auf die *Endung* des Wortes. | Watch the ending of the word. | End·ung=end·-ing
reinigen = to clean, to cleanse | Der Anzug muss *gereinigt* werden. | The suit has to be cleaned. | rein·igen=pure·make
# Everyday words | B2
auswerten = to evaluate, to analyse | Wir müssen die Daten noch *auswerten*. | We still have to analyse the data. | aus·werten=out·value~You get the value out of it.
infolge = as a result of | *Infolge* des Sturms fallen Züge aus. | As a result of the storm, trains are cancelled. | in·folge=in·following
insofern = in that respect | Du bist da, *insofern* ist alles gut. | You're here, so in that respect all is well. | in·so·fern=in·so·far
e Stellung,Stellungen = position | Er hat eine hohe *Stellung* in der Firma. | He has a high position in the company. | Stell·ung=place·-ing
sowohl = both (with als auch) | Sie spricht *sowohl* Deutsch als auch Polnisch. | She speaks both German and Polish. | so·wohl=as·well
s Ausmaß,Ausmaße = extent | Das *Ausmaß* des Schadens ist noch unklar. | The extent of the damage is still unclear. | Aus·maß=out·measure
r Maßstab,Maßstäbe = standard, scale | Das setzt neue *Maßstäbe*. | That sets new standards. | Maß·stab=measure·stick
r Vortrag,Vorträge = talk, lecture | Sie hält morgen einen *Vortrag*. | She's giving a talk tomorrow. | Vor·trag=before·carry~You carry your words before the people.
stets = always (formal) | Er ist *stets* pünktlich. | He is always punctual.
befürchten = to fear | Ich *befürchte*, dass es regnet. | I'm afraid it's going to rain. | be·fürchten=be-·fear
e Rückkehr,- = return | Nach ihrer *Rückkehr* war alles anders. | After her return everything was different. | Rück·kehr=back·turn
e Vermutung,Vermutungen = guess, assumption | Das ist nur eine *Vermutung*. | That's only a guess. | Ver·mut·ung=for-·mind·-ing
r Saal,Säle = hall | Der *Saal* war bis auf den letzten Platz voll. | The hall was full down to the last seat.
r Kontinent,Kontinente = continent | Afrika ist ein *Kontinent*, kein Land. | Africa is a continent, not a country.
s Beileid,- = condolences | Mein herzliches *Beileid*. | My sincere condolences. | Bei·leid=by·sorrow~You stand by someone in their sorrow.
stammen = to come from | Das Wort *stammt* aus dem Lateinischen. | The word comes from Latin. | stammen=stem~From Stamm, the trunk of a tree: it grew from there.
lauten = to be, to read (of words) | Wie *lautet* das Passwort? | What is the password? | lauten=sound~From laut, sound: how does it sound when you say it?
herrschen = to rule, to prevail | Im Raum *herrschte* Stille. | Silence reigned in the room. | herrschen=lord it~From Herr, the lord: whatever rules the room.
e Anwesenheit,- = presence | Ihre *Anwesenheit* ist nicht nötig. | Your presence is not necessary. | An·wesen·heit=at·being·-hood
e Anschrift,Anschriften = address (formal) | Bitte schreiben Sie Ihre *Anschrift* auf. | Please write down your address. | An·schrift=to·writing~What you write on the letter to send it to someone.
e Fortsetzung,Fortsetzungen = continuation, sequel | Die *Fortsetzung* kommt im Herbst ins Kino. | The sequel is coming to the cinema in autumn. | Fort·setz·ung=forth·set·-ing
e Tinte,Tinten = ink | Der Brief war mit blauer *Tinte* geschrieben. | The letter was written in blue ink.
e Schaufel,Schaufeln = shovel, spade | Gib mir mal die *Schaufel*. | Pass me the shovel.
s Blech,Bleche = sheet metal, tin, baking tray | Der Kuchen kommt vom *Blech*. | The cake comes from a baking tray.
e Herde,Herden = herd, flock | Der Hund passt auf die *Herde* auf. | The dog looks after the flock.
r Deich,Deiche = dyke | Auf dem *Deich* stehen Schafe. | There are sheep on the dyke.
scheinbar = seemingly | Das ist nur *scheinbar* einfach. | That's only seemingly simple. | schein·bar=shine·-able~Schein is the shine on the surface, the look of a thing.
# Everyday words | C1
r Umfang,Umfänge = extent, size | Der *Umfang* der Arbeit ist enorm. | The extent of the work is enormous. | Um·fang=around·catch~What your arms can catch around.
s Bedenken,- = doubt, concern | Ich habe *Bedenken* bei diesem Plan. | I have concerns about this plan. | Be·denken=be-·thinking
seitens = on the part of | *Seitens* der Firma gab es keine Antwort. | There was no answer on the part of the company. | seiten·s=side·of
misstrauen = to distrust | Er *misstraut* jedem Fremden. | He distrusts every stranger. | miss·trauen=mis-·trust
r Botschafter,- = ambassador | Der *Botschafter* hat uns eingeladen. | The ambassador has invited us. | Botschaft·er=message·-er~The man with the message.
r Redner,- = speaker | Der *Redner* kam zu spät. | The speaker was late.
r Untergang,Untergänge = decline, sinking | Wir sahen den *Untergang* der Sonne. | We watched the sun go down. | Unter·gang=under·going
beklagen = to lament, to complain about | Viele *beklagen* die hohen Preise. | Many complain about the high prices. | be·klagen=be-·lament
e Bemühung,Bemühungen = effort | Trotz aller *Bemühungen* blieb die Tür zu. | Despite all efforts the door stayed shut. | Be·müh·ung=be-·trouble·-ing
binnen = within (time) | Bitte antworten Sie *binnen* einer Woche. | Please reply within a week. | binnen=by in~By in: inside that time.
bescheinigen = to certify | Der Arzt *bescheinigt*, dass ich krank bin. | The doctor certifies that I'm ill. | be·schein·igen=be-·slip·make~A Schein is a paper slip. You make it official with one.
verstorben = deceased | Sein Vater ist früh *verstorben*. | His father passed away early. | ver·storben=away·died
eingehend = thorough, in depth | Wir haben den Plan *eingehend* geprüft. | We examined the plan thoroughly. | ein·gehend=in·going~You go into it.
einst = once, long ago | Hier stand *einst* eine Burg. | A castle once stood here. | einst=one time~From eins, one.
sich äußern = to comment, to express oneself | Sie wollte sich nicht dazu *äußern*. | She didn't want to comment on it. | äußern=to outer~From außen, outside: you bring it out.
unterwerfen = to subject, to subdue | Rom hat viele Völker *unterworfen*. | Rome subdued many peoples. | unter·werfen=under·throw
seither = since then | *Seither* habe ich ihn nicht gesehen. | I haven't seen him since. | seit·her=since·hither
r Atemzug,Atemzüge = breath | Mach einen tiefen *Atemzug*. | Take a deep breath. | Atem·zug=breath·pull
e Berichtigung,Berichtigungen = correction | Ich bitte um *Berichtigung* des Datums. | Please correct the date. | Be·richtig·ung=be-·right·-ing
e Unstimmigkeit,Unstimmigkeiten = discrepancy | In der Rechnung gibt es eine *Unstimmigkeit*. | There is a discrepancy in the bill. | Un·stimm·ig·keit=un-·be right·-y·-ness
`;
/* Hand the words, sentences and literal parts to the places the rest of the app reads them from */
const WORDS_2 = WORDS_2_TEXT.trim().split('\n').map(l => {
  if (l[0] === '#') return { head: l };
  const [entry, de = '', en = '', lit = ''] = l.split(' | ').map(s => s.trim()), id = entry.split(' = ')[0].split(',')[0].trim();
  return { id, entry: entry.replace(' = ', '='), de, en, lit };
});
const WORDLIST_2 = WORDS_2.map(x => x.head || x.entry).join('\n');
const LIT_WORDS_2 = WORDS_2.map(x => x.lit).filter(Boolean).join('\n');
for (const x of WORDS_2) if (x.id && x.de) MEET[x.id] ||= [x.de, x.en];
