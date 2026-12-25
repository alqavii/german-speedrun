// More sentences to meet a word in, in the same form as js/meet.js: id | German, with the word between stars | English.
// Every single word of the course now has one. The order is the order you meet them in. A verb or phrase in two parts has stars around both.
const MEET_TEXT_2 = `
krass | Echt? Das ist ja *krass*! | Really? Wow, that's crazy!
sowieso | Ich muss *sowieso* in die Stadt. | I have to go into town anyway.
s Schlafzimmer | Das *Schlafzimmer* ist oben. | The bedroom is upstairs.
e Klasse | In meiner *Klasse* sind zwanzig Kinder. | There are twenty children in my class.
s T-Shirt | Wo ist mein blaues *T-Shirt*? | Where is my blue T-shirt?
abgeben | Ich muss die Arbeit morgen *abgeben*. | I have to hand in the paper tomorrow.
e Temperatur | Nachts fällt die *Temperatur* ganz schön. | At night the temperature really drops.
e Praxis | Die *Praxis* ist heute geschlossen. | The doctor's practice is closed today.
r Arbeiter | Die *Arbeiter* machen gerade Pause. | The workers are on a break right now.
e Stirn | Deine *Stirn* ist ganz heiß. | Your forehead is really hot.
e Postkarte | Schreib mir eine *Postkarte* aus Spanien! | Write me a postcard from Spain!
e Fernbedienung | Gib mir bitte mal die *Fernbedienung*. | Pass me the remote control, please.
s Wohnzimmer | Papa schläft im *Wohnzimmer*. | Dad is asleep in the living room.
r Tiger | Der *Tiger* schläft fast den ganzen Tag. | The tiger sleeps almost all day.
e Innenstadt | In der *Innenstadt* gibt es kaum Parkplätze. | There are hardly any parking spaces in the town centre.
s Klassenzimmer | Unser *Klassenzimmer* ist im ersten Stock. | Our classroom is on the first floor.
e Jeans | Die *Jeans* ist mir zu eng. | The jeans are too tight for me.
abstellen | Du kannst deine Tasche hier *abstellen*. | You can put your bag down here.
r Grad | Heute sind es dreißig *Grad*. | It's thirty degrees today.
r Schlaf | Ich brauche mehr *Schlaf*. | I need more sleep.
s Badetuch | Vergiss dein *Badetuch* nicht! | Don't forget your beach towel!
e Großmutter | Meine *Großmutter* wird morgen achtzig. | My grandmother turns eighty tomorrow.
r Zahnarzt | Ich hab Angst vor dem *Zahnarzt*. | I'm scared of the dentist.
r Angestellte | Der *Angestellte* war sehr freundlich. | The employee was very friendly.
böse | Bist du mir *böse*? | Are you angry with me?
e Wange | Sie küsst ihn auf die *Wange*. | She kisses him on the cheek.
e Marmelade | Ich esse mein Brot mit *Marmelade*. | I have jam on my bread.
s Badezimmer | Das *Badezimmer* ist gerade besetzt. | The bathroom is occupied right now.
r Stadtteil | Wir wohnen in einem ruhigen *Stadtteil*. | We live in a quiet district.
e Grundschule | Mein Sohn geht noch in die *Grundschule*. | My son is still at primary school.
e Bluse | Die weiße *Bluse* steht dir gut. | The white blouse suits you.
abziehen | Kannst du die Folie bitte *abziehen*? | Can you peel off the film, please?
e Hitze | Bei dieser *Hitze* kann ich nicht schlafen. | I can't sleep in this heat.
e Farbe | Welche *Farbe* gefällt dir am besten? | Which colour do you like best?
r Großvater | Mein *Großvater* war Lehrer. | My grandfather was a teacher.
Ostern | An *Ostern* fahren wir zu Oma. | At Easter we're going to grandma's.
r Hausarzt | Geh lieber mal zum *Hausarzt*. | You'd better go to the GP.
r Arbeitgeber | Mein *Arbeitgeber* zahlt das Ticket. | My employer pays for the ticket.
r Käsekuchen | Oma macht den besten *Käsekuchen*. | Grandma makes the best cheesecake.
s Kinn | Du hast Soße am *Kinn*. | You have sauce on your chin.
e Verlängerungsschnur | Wir brauchen eine *Verlängerungsschnur* für die Lampe. | We need an extension lead for the lamp.
bb | Muss jetzt los, *bb*! | Got to go now, bye!
hdl | Gute Nacht, *hdl*! | Good night, luv u!
s Kinderzimmer | Das *Kinderzimmer* ist ein einziges Chaos. | The children's room is one big mess.
r Affe | Der *Affe* hat meine Banane geklaut! | The monkey stole my banana!
s Gymnasium | Nach der vierten Klasse geht sie aufs *Gymnasium*. | After fourth grade she'll go to grammar school.
e Unterhose | Pack genug *Unterhosen* ein! | Pack enough underpants!
s Müsli | Morgens esse ich meistens *Müsli*. | I usually have muesli in the morning.
e Ziffer | Die letzte *Ziffer* kann ich nicht lesen. | I can't read the last digit.
r Absender | Auf dem Brief steht kein *Absender*. | There's no sender on the letter.
erhalten | Haben Sie meine E-Mail *erhalten*? | Did you receive my email?
treten | Au, du hast mich *getreten*! | Ow, you kicked me!
e Cousine | Meine *Cousine* kommt aus Wien. | My cousin is from Vienna.
vorhin | Ich hab ihn *vorhin* noch gesehen. | I saw him just a little while ago.
e Lippe | Meine *Lippen* sind ganz trocken. | My lips are really dry.
kuscheln | Heute will ich nur *kuscheln*. | Today I just want to cuddle.
s Arbeitszimmer | Der Drucker steht im *Arbeitszimmer*. | The printer is in the study.
e Giraffe | Eine *Giraffe* schläft nur zwei Stunden am Tag. | A giraffe sleeps only two hours a day.
r Vorort | Wir wohnen in einem *Vorort* von München. | We live in a suburb of Munich.
r Kindergarten | Ich hole Mia vom *Kindergarten* ab. | I'm picking Mia up from kindergarten.
r BH | Der *BH* sitzt nicht richtig. | The bra doesn't fit properly.
r Frost | Heute Nacht gibt es *Frost*. | There'll be frost tonight.
weit | Wie *weit* ist es noch? | How much further is it?
r Albtraum | Ich hatte einen schrecklichen *Albtraum*. | I had a terrible nightmare.
s Ding | Was ist das denn für ein *Ding*? | What kind of thing is that?
r Bikini | Der *Bikini* ist noch nass. | The bikini is still wet.
etwa | Es dauert *etwa* eine Stunde. | It takes about an hour.
r Körper | Mein ganzer *Körper* tut weh. | My whole body hurts.
Silvester | Was machst du an *Silvester*? | What are you doing on New Year's Eve?
s Plätzchen | Wer hat alle *Plätzchen* gegessen? | Who ate all the cookies?
r Kleiderschrank | Der *Kleiderschrank* ist schon wieder voll. | The wardrobe is full again already.
tot | Mein Handy ist *tot*. | My phone is dead.
r Imbiss | Am Bahnhof gibt es einen guten *Imbiss*. | There's a good snack bar at the station.
r Joghurt | Der *Joghurt* ist seit gestern abgelaufen. | The yoghurt went out of date yesterday.
s Prozent | Heute ist alles zwanzig *Prozent* billiger. | Everything is twenty per cent cheaper today.
r Empfänger | Der *Empfänger* ist unbekannt verzogen. | The recipient has moved to an unknown address.
r Neffe | Mein *Neffe* ist erst drei. | My nephew is only three.
e Untersuchung | Die *Untersuchung* dauert nur zehn Minuten. | The examination only takes ten minutes.
r Metzger | Das Fleisch kaufe ich beim *Metzger*. | I buy the meat at the butcher's.
s Krokodil | Im Fluss schwimmt ein *Krokodil*! | There's a crocodile swimming in the river!
e Altstadt | Die *Altstadt* ist wunderschön. | The old town is beautiful.
s Fach | Mein liebstes *Fach* ist Geschichte. | My favourite subject is history.
e Zunge | Ich hab mir die *Zunge* verbrannt. | I burnt my tongue.
e Strumpfhose | Meine *Strumpfhose* hat schon wieder ein Loch. | My tights have got a hole again.
anfassen | Bitte nicht *anfassen*! | Please don't touch!
r Hagel | Der *Hagel* hat unser Auto beschädigt. | The hail damaged our car.
bd | Okay, um acht. *bd*! | Okay, at eight. See you then!
wenigstens | Du hättest *wenigstens* anrufen können. | You could at least have called.
schließlich | *Schließlich* hat er doch Ja gesagt. | In the end he said yes after all.
inzwischen | *Inzwischen* wohnt sie in Hamburg. | Meanwhile she's living in Hamburg.
neulich | *Neulich* hab ich deinen Bruder getroffen. | I met your brother the other day.
nachher | Kommst du *nachher* noch vorbei? | Are you coming round later?
jedes Mal | Du sagst *jedes Mal* das Gleiche. | You say the same thing every time.
cool | Das ist eine *coole* Idee. | That's a cool idea.
hdgdl | Bis morgen, *hdgdl*! | See you tomorrow, luv u loads!
r Pinguin | *Pinguine* können nicht fliegen. | Penguins can't fly.
s Rathaus | Das *Rathaus* ist gleich da vorne. | The town hall is just up ahead.
e Note | Ich hab eine gute *Note* in Mathe. | I got a good grade in maths.
e Nichte | Meine *Nichte* lernt gerade laufen. | My niece is just learning to walk.
e Behandlung | Die *Behandlung* hat nicht wehgetan. | The treatment didn't hurt.
r Maler | Morgen kommen die *Maler*. | The painters are coming tomorrow.
r Schlafanzug | Er sitzt noch im *Schlafanzug* am Tisch. | He's still sitting at the table in his pyjamas.
angeben | Er muss immer mit seinem Auto *angeben*. | He always has to show off with his car.
r Sturm | Der *Sturm* hat einen Baum umgeworfen. | The storm knocked over a tree.
e Augenbraue | Sie zog eine *Augenbraue* hoch. | She raised an eyebrow.
r Quark | *Quark* mit Obst ist mein Frühstück. | Quark with fruit is my breakfast.
e Menge | Da war eine *Menge* los. | There was a lot going on there.
e Briefmarke | Ich brauche eine *Briefmarke* für diesen Brief. | I need a stamp for this letter.
s Neujahr | An *Neujahr* schlafen alle lange. | On New Year's Day everyone sleeps in.
r Pfannkuchen | Sonntags gibt es bei uns *Pfannkuchen*. | We have pancakes on Sundays.
r Kleiderbügel | Hast du noch einen *Kleiderbügel* für mich? | Do you have another coat hanger for me?
e Gegenwart | Er lebt nur in der *Gegenwart*. | He lives only in the present.
verdienen | Du hast eine Pause *verdient*. | You've earned a break.
e Terrasse | Wir essen heute auf der *Terrasse*. | We're eating on the terrace today.
r Delfin | Wir haben zwei *Delfine* gesehen! | We saw two dolphins!
r Marktplatz | Wir treffen uns auf dem *Marktplatz*. | We're meeting in the market square.
s Zeugnis | Ihr *Zeugnis* war besser als meins. | Her school report was better than mine.
kündigen | Ich hab gestern *gekündigt*. | I handed in my notice yesterday.
bg | Bin unterwegs, *bg*! | On my way, see you in a bit!
mieten | Wir wollen ein Auto *mieten*. | We want to rent a car.
r Badeanzug | Ich hab meinen *Badeanzug* vergessen. | I forgot my swimsuit.
anhalten | Kannst du da vorne kurz *anhalten*? | Can you pull over up there for a moment?
umziehen | Wir müssen im Mai *umziehen*. | We have to move house in May.
r Donner | Der Hund hat Angst vor *Donner*. | The dog is afraid of thunder.
e Enkelin | Ihre *Enkelin* besucht sie jeden Sonntag. | Her granddaughter visits her every Sunday.
e Spritze | Die *Spritze* tut nur kurz weh. | The injection only hurts for a moment.
r Elektriker | Der *Elektriker* kommt um neun. | The electrician is coming at nine.
e Schlaflosigkeit | Gegen *Schlaflosigkeit* hilft mir ein Buch. | A book helps me with insomnia.
e Luftmatratze | Du kannst auf der *Luftmatratze* schlafen. | You can sleep on the airbed.
e Speisekarte | Könnten wir bitte die *Speisekarte* haben? | Could we have the menu, please?
s Trinkgeld | Wie viel *Trinkgeld* gibt man hier? | How much do people tip here?
e Wimper | Du hast eine *Wimper* auf der Wange. | You have an eyelash on your cheek.
küssen | Darf ich dich *küssen*? | May I kiss you?
e Vorspeise | Als *Vorspeise* nehme ich die Suppe. | I'll have the soup as a starter.
r Schinken | Ein Brötchen mit *Schinken*, bitte. | A roll with ham, please.
sich vorstellen | Kannst du dir das *vorstellen*? | Can you imagine that?
sich fühlen | Wie *fühlst* du dich heute? | How do you feel today?
s Herz-Emoji | Er schickt mir immer ein *Herz-Emoji*. | He always sends me a heart emoji.
e Summe | Die *Summe* stimmt nicht. | The sum isn't right.
e Postleitzahl | Wie ist deine *Postleitzahl*? | What's your postcode?
e Garage | Das Auto steht in der *Garage*. | The car is in the garage.
r Wal | Ein *Wal* ist kein Fisch. | A whale is not a fish.
e Badehose | Ich hab keine *Badehose* dabei. | I haven't got my swimming trunks with me.
anklicken | Du musst nur den Link *anklicken*. | You just have to click on the link.
ausgehen | Wollen wir heute Abend *ausgehen*? | Shall we go out tonight?
r Regenbogen | Schau mal, ein *Regenbogen*! | Look, a rainbow!
e Sicherheit | Die *Sicherheit* der Kinder geht vor. | The children's safety comes first.
e Schuld | Das ist nicht deine *Schuld*. | It's not your fault.
ild | *ild*, bis später! | ily, see you later!
r Schwager | Mein *Schwager* hilft uns beim Umzug. | My brother-in-law is helping us move.
r Heiligabend | An *Heiligabend* essen wir immer Fisch. | We always eat fish on Christmas Eve.
zuletzt | Wann hast du ihn *zuletzt* gesehen? | When did you last see him?
e Impfung | Nach der *Impfung* tat mein Arm weh. | My arm hurt after the vaccination.
r Klempner | Wir warten seit Stunden auf den *Klempner*. | We've been waiting for the plumber for hours.
s Croissant | Ein *Croissant* und einen Kaffee, bitte. | A croissant and a coffee, please.
bedeuten | Was *bedeutet* dieses Wort? | What does this word mean?
aussprechen | Wie wird das *ausgesprochen*? | How is that pronounced?
r Bart | Der *Bart* steht dir gut. | The beard suits you.
r Nachttisch | Mein Handy liegt auf dem *Nachttisch*. | My phone is on the bedside table.
e Ausbildung | Nach der Schule macht er eine *Ausbildung*. | He's doing an apprenticeship after school.
r Dachboden | Auf dem *Dachboden* stehen alte Kisten. | There are old boxes in the attic.
r Hai | Keine Angst, hier gibt es keine *Haie*. | Don't worry, there are no sharks here.
r Spielplatz | Die Kinder wollen auf den *Spielplatz*. | The children want to go to the playground.
p Ferien | In den *Ferien* schlafe ich bis zehn. | In the holidays I sleep until ten.
r Bademantel | Er öffnete die Tür im *Bademantel*. | He opened the door in his bathrobe.
anschauen | Willst du dir die Fotos *anschauen*? | Do you want to look at the photos?
s Hauptgericht | Was nimmst du als *Hauptgericht*? | What are you having as a main course?
r Speck | Ich mag Eier mit *Speck*. | I like eggs with bacon.
vlg | Bis bald, *vlg*, Anna | See you soon, many kind regards, Anna
e Jahreszeit | Der Herbst ist meine liebste *Jahreszeit*. | Autumn is my favourite season.
feiern | Wir *feiern* heute meinen Geburtstag. | We're celebrating my birthday today.
e Anrede | Welche *Anrede* passt in diese E-Mail? | Which form of address fits this email?
entwickeln | Sie *entwickelt* Apps für Kinder. | She develops apps for children.
e Schwägerin | Meine *Schwägerin* ist auch Ärztin. | My sister-in-law is a doctor too.
anfangs | *Anfangs* war alles sehr schwer. | At first everything was very hard.
s Pflaster | Ich brauche ein *Pflaster* für meinen Finger. | I need a plaster for my finger.
r Mechaniker | Der *Mechaniker* findet den Fehler nicht. | The mechanic can't find the fault.
r Beweis | Hast du einen *Beweis* dafür? | Do you have proof of that?
e Glatze | Mein Onkel hat eine *Glatze*. | My uncle is bald.
p Möbel | Die *Möbel* kommen erst nächste Woche. | The furniture isn't coming until next week.
s Huhn | Unsere *Hühner* legen jeden Tag Eier. | Our hens lay eggs every day.
r Stundenplan | Der neue *Stundenplan* gefällt mir nicht. | I don't like the new timetable.
e Erwartung | Der Film war besser als meine *Erwartungen*. | The film was better than I expected.
e Enttäuschung | Das Spiel war eine große *Enttäuschung*. | The game was a big disappointment.
überraschen | Ich wollte dich *überraschen*! | I wanted to surprise you!
e Überraschung | Ich hab eine *Überraschung* für dich. | I have a surprise for you.
r Turnschuh | Meine *Turnschuhe* sind schon wieder nass. | My trainers are wet again.
aufessen | Du musst nicht alles *aufessen*. | You don't have to eat it all up.
zerstören | Das Feuer hat das Haus *zerstört*. | The fire destroyed the house.
r Schatten | Komm, wir setzen uns in den *Schatten*. | Come on, let's sit in the shade.
sinken | Die Preise *sinken* endlich wieder. | Prices are finally falling again.
zunehmen | Im Winter *nehme* ich immer zu. | I always gain weight in winter.
abnehmen | Ich will bis zum Sommer *abnehmen*. | I want to lose weight by summer.
verbrauchen | Der alte Kühlschrank *verbraucht* zu viel Strom. | The old fridge uses too much electricity.
erzeugen | Unser Dach *erzeugt* jetzt Strom. | Our roof generates electricity now.
r Weihnachtsbaum | Der *Weihnachtsbaum* ist fast drei Meter hoch. | The Christmas tree is almost three metres tall.
r Muffin | Ich hab *Muffins* für alle gebacken. | I baked muffins for everyone.
herstellen | Die Firma *stellt* Fahrräder her. | The company makes bicycles.
s Produkt | Das *Produkt* gibt es nur online. | The product is only available online.
e Müdigkeit | Gegen *Müdigkeit* hilft frische Luft. | Fresh air helps against tiredness.
e Sandburg | Das Meer hat unsere *Sandburg* zerstört. | The sea destroyed our sandcastle.
e Fabrik | Mein Vater arbeitet in einer *Fabrik*. | My father works in a factory.
e Nachfrage | Die *Nachfrage* ist größer als das Angebot. | Demand is greater than supply.
anbieten | Darf ich dir etwas zu trinken *anbieten*? | May I offer you something to drink?
r Nachtisch | Zum *Nachtisch* gibt es Eis. | There's ice cream for dessert.
e Salami | Eine Pizza mit *Salami*, bitte. | A pizza with salami, please.
r Wecker | Mein *Wecker* hat nicht geklingelt. | My alarm clock didn't ring.
e Schwiegermutter | Meine *Schwiegermutter* bleibt zwei Wochen. | My mother-in-law is staying for two weeks.
r Verband | Der *Verband* muss jeden Tag gewechselt werden. | The bandage has to be changed every day.
r Tischler | Der *Tischler* hat uns ein Bett gebaut. | The carpenter built us a bed.
führen | Sie *führt* uns durch die Stadt. | She's guiding us through the city.
s Regal | Das Buch steht ganz oben im *Regal*. | The book is right at the top of the shelf.
r Hahn | Der *Hahn* weckt uns um fünf. | The cockerel wakes us at five.
r Bürgersteig | Das Auto steht halb auf dem *Bürgersteig*. | The car is parked half on the pavement.
e Tafel | Ich hab eine ganze *Tafel* Schokolade gegessen. | I ate a whole bar of chocolate.
leiten | Sie *leitet* ein Team von zehn Leuten. | She leads a team of ten people.
r Kilometer | Bis zum See sind es drei *Kilometer*. | It's three kilometres to the lake.
r Gruß | Schöne *Grüße* an deine Eltern! | Say hello to your parents!
teilnehmen | Möchtest du am Kurs *teilnehmen*? | Would you like to take part in the course?
e Veranstaltung | Die *Veranstaltung* beginnt um acht. | The event starts at eight.
e Falte | Oma hat viele *Falten* und lacht viel. | Grandma has lots of wrinkles and laughs a lot.
e Unterstützung | Danke für deine *Unterstützung*! | Thanks for your support!
e Sandale | Bei Regen sind *Sandalen* keine gute Idee. | Sandals aren't a good idea in the rain.
aufgeben | Du darfst jetzt nicht *aufgeben*! | You mustn't give up now!
r Sonnenschein | Bei *Sonnenschein* sieht alles besser aus. | Everything looks better in the sunshine.
schmusen | Die Katze will nur *schmusen*. | The cat just wants to snuggle.
selbstverständlich | Das ist doch *selbstverständlich*. | But of course, don't mention it.
lg | Bis Montag, *lg*, Tom | See you Monday, regards, Tom
folglich | Er war krank und kam *folglich* nicht. | He was ill and consequently didn't come.
hübsch | Das ist aber ein *hübsches* Kleid! | What a pretty dress!
hinsichtlich | *Hinsichtlich* des Preises sind wir uns einig. | We agree with regard to the price.
bezüglich | Ich rufe *bezüglich* der Wohnung an. | I'm calling about the flat.
r Sessel | Opa schläft im *Sessel*. | Grandpa is asleep in the armchair.
e Ziege | Die *Ziege* hat mein Brot gefressen. | The goat ate my bread.
r Zebrastreifen | Autos müssen am *Zebrastreifen* halten. | Cars have to stop at the zebra crossing.
r Kugelschreiber | Hast du mal einen *Kugelschreiber*? | Have you got a pen?
sodass | Es war laut, *sodass* ich nichts verstand. | It was loud, so I didn't understand anything.
r Schwiegervater | Mein *Schwiegervater* kocht besser als ich. | My father-in-law cooks better than me.
wöchentlich | Wir telefonieren *wöchentlich*. | We talk on the phone weekly.
e Grippe | Sie liegt mit *Grippe* im Bett. | She's in bed with the flu.
r Hausschuh | Zieh bitte deine *Hausschuhe* an. | Please put your slippers on.
aufheben | Kannst du das bitte *aufheben*? | Can you pick that up, please?
e Beilage | Als *Beilage* gibt es Reis oder Pommes. | There's rice or chips as a side dish.
s Rindfleisch | Sie isst kein *Rindfleisch*. | She doesn't eat beef.
mfg | Vielen Dank. *mfg* Karl Weber | Many thanks. Yours sincerely, Karl Weber
e Brust | Das Baby schläft auf meiner *Brust*. | The baby is asleep on my chest.
r Weihnachtsmarkt | Heute Abend gehen wir auf den *Weihnachtsmarkt*. | We're going to the Christmas market tonight.
e Hefe | Für den Teig brauchst du *Hefe*. | You need yeast for the dough.
r Zentimeter | Es fehlen nur zwei *Zentimeter*. | It's only two centimetres short.
e Einleitung | Die *Einleitung* ist viel zu lang. | The introduction is much too long.
heben | Ich kann die Kiste nicht *heben*. | I can't lift the box.
aktuell | Hast du die *aktuellen* Zahlen? | Do you have the current figures?
e Blumenvase | Die Katze hat die *Blumenvase* umgeworfen. | The cat knocked over the vase.
e Persönlichkeit | Sie hat eine starke *Persönlichkeit*. | She has a strong personality.
e Trauer | Seine *Trauer* war groß. | His grief was great.
e Landschaft | Die *Landschaft* hier ist traumhaft. | The landscape here is gorgeous.
e Kommode | Die Socken sind in der *Kommode*. | The socks are in the chest of drawers.
r Esel | Der *Esel* will nicht weitergehen. | The donkey won't go any further.
e Fußgängerzone | In der *Fußgängerzone* darf man nicht Rad fahren. | You're not allowed to cycle in the pedestrian zone.
r Bleistift | Schreib das lieber mit *Bleistift*. | You'd better write that in pencil.
r Roman | Ich lese gerade einen spannenden *Roman*. | I'm reading an exciting novel at the moment.
absolut | Du hast *absolut* recht. | You're absolutely right.
e Krawatte | Muss ich wirklich eine *Krawatte* tragen? | Do I really have to wear a tie?
aufhängen | Ich muss noch die Wäsche *aufhängen*. | I still have to hang up the washing.
denken an | Ich *denke an* dich. | I'm thinking of you.
s Kartenspiel | Kennst du ein gutes *Kartenspiel*? | Do you know a good card game?
übrigens | *Übrigens*, morgen hab ich frei. | By the way, I'm off tomorrow.
r Ehemann | Ihr *Ehemann* arbeitet im Ausland. | Her husband works abroad.
monatlich | Die Miete wird *monatlich* bezahlt. | The rent is paid monthly.
r Schnupfen | Ich hab nur einen *Schnupfen*. | I've only got a runny nose.
r Fahrer | Der *Fahrer* wartet unten auf uns. | The driver is waiting for us downstairs.
r Motor | Der *Motor* macht komische Geräusche. | The engine is making strange noises.
s Fitnessstudio | Ich gehe zweimal pro Woche ins *Fitnessstudio*. | I go to the gym twice a week.
r Schraubenzieher | Gib mir mal den kleinen *Schraubenzieher*. | Pass me the small screwdriver.
schieben | Wir mussten das Auto *schieben*. | We had to push the car.
r Sonnenaufgang | Für den *Sonnenaufgang* stehe ich gern früh auf. | I don't mind getting up early for the sunrise.
r Po | Mir tut der *Po* vom Sitzen weh. | My bottom hurts from sitting.
s Geräusch | Hast du das *Geräusch* auch gehört? | Did you hear that noise too?
sich ausziehen | Du musst dich nicht ganz *ausziehen*. | You don't have to get completely undressed.
schleichen | Er ist leise aus dem Haus *geschlichen*. | He quietly crept out of the house.
allgemein | Das ist eine *allgemeine* Frage. | That's a general question.
r Mittagsschlaf | Opa macht gerade seinen *Mittagsschlaf*. | Grandpa is having his afternoon nap.
e Liege | Alle *Liegen* am Pool sind schon besetzt. | All the sunloungers by the pool are already taken.
s Schweinefleisch | Ist da *Schweinefleisch* drin? | Is there pork in it?
e Schublade | Die Schere liegt in der *Schublade*. | The scissors are in the drawer.
e Gans | An Weihnachten gibt es bei uns *Gans*. | We have goose at Christmas.
r Parkplatz | Ich finde keinen *Parkplatz*. | I can't find a parking space.
r Radiergummi | Kann ich kurz deinen *Radiergummi* haben? | Can I have your rubber for a second?
e Million | Was würdest du mit einer *Million* machen? | What would you do with a million?
r Schluss | Der *Schluss* war richtig traurig. | The ending was really sad.
hdsl | Schlaf gut, *hdsl*! | Sleep well, luv u so much!
e Weste | Die *Weste* passt gut zum Anzug. | The waistcoat goes well with the suit.
aufladen | Ich muss mein Handy *aufladen*. | I have to charge my phone.
r Charakter | Er hat einen schwierigen *Charakter*. | He has a difficult character.
s Bürgeramt | Den Ausweis bekommst du im *Bürgeramt*. | You get the ID card at the citizens' office.
r Mitarbeiter | Unsere *Mitarbeiter* helfen Ihnen gern. | Our staff will be happy to help you.
s Gebirge | Im *Gebirge* liegt noch Schnee. | There's still snow in the mountains.
e Ehefrau | Seine *Ehefrau* wusste nichts davon. | His wife knew nothing about it.
r Weihnachtsmann | Glaubst du noch an den *Weihnachtsmann*? | Do you still believe in Father Christmas?
e Wettervorhersage | Laut *Wettervorhersage* regnet es morgen. | According to the weather forecast it'll rain tomorrow.
jährlich | Das Fest findet *jährlich* im Juli statt. | The festival takes place yearly in July.
p Halsschmerzen | Ich hab seit gestern *Halsschmerzen*. | I've had a sore throat since yesterday.
r Briefträger | Unser Hund mag den *Briefträger* nicht. | Our dog doesn't like the postman.
s Backpulver | Ohne *Backpulver* wird der Kuchen flach. | Without baking powder the cake turns out flat.
bisherig | Das ist mein *bisheriger* Rekord. | That's my record so far.
s Gedicht | Er hat ein *Gedicht* für sie geschrieben. | He wrote a poem for her.
äußerst | Das ist *äußerst* interessant. | That's extremely interesting.
e Hüfte | Oma hat eine neue *Hüfte*. | Grandma has a new hip.
spitze | Dein Essen war *spitze*! | Your food was top-notch!
schlagen | Mein Herz *schlägt* so schnell. | My heart is beating so fast.
e Matratze | Die *Matratze* ist mir zu weich. | The mattress is too soft for me.
glg | Danke für alles, *glg*, Lena | Thanks for everything, lots of love, Lena
s Kaninchen | Unser *Kaninchen* frisst am liebsten Karotten. | Our rabbit likes carrots best.
r Kreisverkehr | Im *Kreisverkehr* nehmen Sie die zweite Ausfahrt. | At the roundabout take the second exit.
s Lineal | Ohne *Lineal* wird die Linie krumm. | Without a ruler the line will be crooked.
r Blumentopf | Der Schlüssel liegt unter dem *Blumentopf*. | The key is under the flowerpot.
s Getränk | Die *Getränke* stehen im Kühlschrank. | The drinks are in the fridge.
r Lachs | Ich nehme den *Lachs* mit Reis. | I'll have the salmon with rice.
r Ärmel | Die *Ärmel* sind viel zu lang. | The sleeves are much too long.
auflegen | Sie hat einfach *aufgelegt*! | She just hung up!
warten auf | Ich *warte auf* den Bus. | I'm waiting for the bus.
s Brettspiel | Sonntags spielen wir oft *Brettspiele*. | On Sundays we often play board games.
r Reifen | Der *Reifen* hat ein Loch. | The tyre has a hole in it.
e Übungseinheit | Nach jeder *Übungseinheit* trinke ich viel Wasser. | After every workout session I drink a lot of water.
r Schneemann | Unser *Schneemann* ist schon geschmolzen. | Our snowman has already melted.
e Zange | Mit der *Zange* geht es leichter. | It's easier with the pliers.
damalig | Mein *damaliger* Chef war sehr nett. | My boss at that time was very nice.
e Stärke | Geduld ist deine größte *Stärke*. | Patience is your greatest strength.
e Einsamkeit | Gegen *Einsamkeit* helfen gute Freunde. | Good friends help against loneliness.
s Finanzamt | Ich hab Post vom *Finanzamt* bekommen. | I got a letter from the tax office.
e Abteilung | Ich arbeite in einer anderen *Abteilung*. | I work in a different department.
r Gipfel | Vom *Gipfel* sieht man das ganze Tal. | From the summit you can see the whole valley.
s Ehepaar | Das alte *Ehepaar* geht jeden Tag spazieren. | The old couple goes for a walk every day.
p Kopfschmerzen | Von dem Lärm bekomme ich *Kopfschmerzen*. | The noise gives me a headache.
r Feuerwehrmann | Als Kind wollte ich *Feuerwehrmann* werden. | As a child I wanted to be a firefighter.
kratzen | Der Pullover *kratzt* total. | The jumper is really scratchy.
e Bettwäsche | Ich hab die *Bettwäsche* gerade gewechselt. | I've just changed the bed linen.
s Meerschweinchen | Mein *Meerschweinchen* heißt Krümel. | My guinea pig is called Krümel.
e Einbahnstraße | Stopp, das ist eine *Einbahnstraße*! | Stop, this is a one-way street!
e Taille | Das Kleid ist an der *Taille* zu eng. | The dress is too tight at the waist.
r Kragen | Dein *Kragen* sitzt schief. | Your collar is crooked.
aufsetzen | *Setz* bitte deine Mütze auf! | Please put your hat on!
s Märchen | Opa kennt hundert *Märchen*. | Grandpa knows a hundred fairy tales.
r Klang | Ich liebe den *Klang* ihrer Stimme. | I love the sound of her voice.
beinahe | Ich hätte es *beinahe* vergessen. | I nearly forgot it.
tja | *Tja*, da kann man nichts machen. | Oh well, nothing you can do about it.
sich abtrocknen | Du musst dich erst *abtrocknen*. | You have to dry yourself first.
schlendern | Wir sind durch die Altstadt *geschlendert*. | We strolled through the old town.
reiben | Er *reibt* sich müde die Augen. | He rubs his eyes tiredly.
r Osterhase | Der *Osterhase* hat die Eier im Garten versteckt. | The Easter bunny hid the eggs in the garden.
r Puderzucker | Auf den Kuchen kommt noch *Puderzucker*. | The cake still needs icing sugar on top.
r Tropfen | Es ist kein *Tropfen* Milch mehr da. | There isn't a drop of milk left.
s Mineralwasser | Ein *Mineralwasser* ohne Kohlensäure, bitte. | A still mineral water, please.
r Thunfisch | Ich mag keinen *Thunfisch* auf der Pizza. | I don't like tuna on pizza.
r Langschläfer | Sonntags sind wir alle *Langschläfer*. | On Sundays we're all late risers.
e Schwimmbrille | Ohne *Schwimmbrille* sehe ich unter Wasser nichts. | Without swimming goggles I can't see anything underwater.
e Ehe | Die *Ehe* hat nur ein Jahr gehalten. | The marriage lasted only a year.
ab und zu | Wir telefonieren *ab und zu*. | We talk on the phone now and then.
p Bauchschmerzen | Er hat zu viel gegessen und *Bauchschmerzen*. | He ate too much and has a stomach ache.
r Soldat | Mein Uropa war *Soldat*. | My great-grandfather was a soldier.
e Schwäche | Schokolade ist meine große *Schwäche*. | Chocolate is my big weakness.
e Aufregung | Vor *Aufregung* konnte ich nichts essen. | I was so excited I couldn't eat anything.
r Vorgesetzte | Sprich lieber mit deinem *Vorgesetzten*. | You'd better talk to your superior.
s Tal | Unser Dorf liegt in einem *Tal*. | Our village lies in a valley.
r Vorhang | Mach bitte den *Vorhang* zu. | Please close the curtain.
r Hamster | Der *Hamster* läuft die ganze Nacht im Rad. | The hamster runs in its wheel all night.
r Ordner | Die Rechnung ist im blauen *Ordner*. | The bill is in the blue folder.
s Fensterbrett | Die Katze sitzt auf dem *Fensterbrett*. | The cat is sitting on the windowsill.
e Höhe | Ich hab Angst vor der *Höhe*. | I'm afraid of heights.
s Fragezeichen | Am Ende fehlt ein *Fragezeichen*. | There's a question mark missing at the end.
graben | Der Hund *gräbt* ein Loch im Garten. | The dog is digging a hole in the garden.
r Ellbogen | Ich hab mir den *Ellbogen* gestoßen. | I banged my elbow.
r Reißverschluss | Der *Reißverschluss* klemmt schon wieder. | The zip is stuck again.
aufwecken | Pst, du *weckst* das Baby auf! | Shh, you'll wake the baby!
sich freuen auf | Ich *freue mich auf* dich. | I'm looking forward to seeing you.
r Würfel | Wo ist der zweite *Würfel*? | Where is the second dice?
s Lenkrad | Bitte beide Hände ans *Lenkrad*! | Both hands on the steering wheel, please!
knutschen | Die zwei *knutschen* schon den ganzen Abend. | Those two have been making out all evening.
einfallsreich | Das ist eine sehr *einfallsreiche* Lösung. | That's a very inventive solution.
r Muskelaufbau | Für den *Muskelaufbau* isst er viele Eier. | He eats a lot of eggs to build muscle.
sonnig | Morgen wird es warm und *sonnig*. | Tomorrow it will be warm and sunny.
e Säge | Für den Ast brauchst du eine *Säge*. | You need a saw for that branch.
binden | Kannst du schon deine Schuhe *binden*? | Can you tie your shoes yet?
e Schildkröte | Unsere *Schildkröte* ist älter als ich. | Our tortoise is older than me.
r Turm | Vom *Turm* sieht man die ganze Stadt. | From the tower you can see the whole city.
bloß | Das war doch *bloß* ein Witz. | That was just a joke.
r Zwilling | Sie sind *Zwillinge*, aber ganz verschieden. | They're twins, but completely different.
so oft wie möglich | Wir sehen uns *so oft wie möglich*. | We see each other as often as possible.
e Allergie | Ich hab eine *Allergie* gegen Nüsse. | I have an allergy to nuts.
r Wissenschaftler | Die *Wissenschaftler* suchen noch nach dem Grund. | The scientists are still looking for the reason.
e Limonade | An heißen Tagen machen wir *Limonade*. | On hot days we make lemonade.
e Garnele | Ich hätte gern die Nudeln mit *Garnelen*. | I'd like the pasta with prawns.
r Absatz | Mein *Absatz* ist gerade abgebrochen! | My heel just broke off!
ausdrucken | Kannst du mir das Ticket *ausdrucken*? | Can you print out the ticket for me?
r Humor | Er hat wirklich keinen *Humor*. | He really has no sense of humour.
e Erleichterung | Was für eine *Erleichterung*! | What a relief!
e Sitzung | Die *Sitzung* hat drei Stunden gedauert. | The meeting lasted three hours.
r Hügel | Das Haus steht auf einem *Hügel*. | The house stands on a hill.
einmalig | Das ist eine *einmalige* Chance. | This is a unique opportunity.
s Handgelenk | Mir tut das *Handgelenk* vom Tippen weh. | My wrist hurts from typing.
s Feuerwerk | Um Mitternacht gibt es ein großes *Feuerwerk*. | There are big fireworks at midnight.
r Zimt | Apfelkuchen ohne *Zimt* geht gar nicht. | Apple cake without cinnamon is a no-go.
bewölkt | Heute ist es den ganzen Tag *bewölkt*. | It's cloudy all day today.
e Breite | Die *Breite* passt, aber die Höhe nicht. | The width fits, but the height doesn't.
s Ausrufezeichen | Sie schreibt immer drei *Ausrufezeichen*. | She always writes three exclamation marks.
wickeln | Ich *wickle* das Glas in Papier. | I'm wrapping the glass in paper.
r Fernseher | Der *Fernseher* läuft den ganzen Tag. | The television is on all day.
r Papagei | Mein *Papagei* sagt jeden Morgen Hallo. | My parrot says hello every morning.
s Gebäude | In diesem *Gebäude* war früher eine Schule. | There used to be a school in this building.
r Schrei | Hast du den *Schrei* gehört? | Did you hear the scream?
r Korkenzieher | Ohne *Korkenzieher* gibt es keinen Wein. | No corkscrew, no wine.
sich entspannen | Am Wochenende will ich mich nur *entspannen*. | At the weekend I just want to relax.
marschieren | Wir sind zehn Kilometer durch den Wald *marschiert*. | We marched ten kilometres through the forest.
s Einzelkind | Ich bin *Einzelkind*, und du? | I'm an only child, and you?
niemals | Das würde ich *niemals* tun! | I would never ever do that!
r Durchfall | Bei *Durchfall* musst du viel trinken. | With diarrhoea you have to drink a lot.
r Schriftsteller | Kafka war ein berühmter *Schriftsteller*. | Kafka was a famous writer.
e Kapuze | Es regnet, setz die *Kapuze* auf! | It's raining, put your hood up!
ausleihen | Kann ich mir dein Fahrrad *ausleihen*? | Can I borrow your bike?
sich freuen über | Sie *freut sich über* jede Karte. | She's happy about every card.
s Puzzle | Bei dem *Puzzle* fehlt ein Teil. | There's a piece missing from the jigsaw.
endgültig | Ist das deine *endgültige* Antwort? | Is that your final answer?
falten | Kannst du die Handtücher *falten*? | Can you fold the towels?
e Bremse | Die *Bremsen* machen ein komisches Geräusch. | The brakes are making a funny noise.
s Kapitel | Ich lese nur noch dieses *Kapitel*. | I'll just finish this chapter.
regnerisch | Der Sommer war kühl und *regnerisch*. | The summer was cool and rainy.
r Mut | Mir fehlt der *Mut*, sie anzusprechen. | I lack the courage to talk to her.
r Ärger | Ich will keinen *Ärger* mit den Nachbarn. | I don't want any trouble with the neighbours.
e Unterschrift | Hier fehlt noch Ihre *Unterschrift*. | Your signature is still missing here.
e Tagesordnung | Was steht heute auf der *Tagesordnung*? | What's on the agenda today?
e Wiese | Die Kühe stehen auf der *Wiese*. | The cows are standing in the meadow.
einigermaßen | Mir geht es wieder *einigermaßen* gut. | I'm feeling reasonably well again.
r Daumen | Ich drück dir die *Daumen*! | I'll keep my fingers crossed for you!
e Ausdauer | Zum Laufen braucht man *Ausdauer*. | You need stamina for running.
hdgggdl | Du bist die Beste, *hdgggdl*! | You're the best, luv u loads and loads!
e Cola | Zwei *Cola* mit Eis, bitte. | Two colas with ice, please.
s Hackfleisch | Für die Soße brauchen wir *Hackfleisch*. | We need mince for the sauce.
r Bohrer | Hast du einen *Bohrer* für mich? | Have you got a drill for me?
r Igel | In unserem Garten wohnt ein *Igel*. | A hedgehog lives in our garden.
s Schloss | Der Schlüssel passt nicht ins *Schloss*. | The key doesn't fit the lock.
e Mathematik | *Mathematik* war nie meine Stärke. | Mathematics was never my strong point.
r Frühaufsteher | Als *Frühaufsteher* ist sie um zehn schon müde. | Being an early bird, she's tired by ten.
r Bademeister | Der *Bademeister* passt auf die Kinder auf. | The lifeguard keeps an eye on the children.
e Länge | Die *Länge* der Hose ist perfekt. | The length of the trousers is perfect.
r Doppelpunkt | Nach dem *Doppelpunkt* kommt die Liste. | The list comes after the colon.
kleben | Wir *kleben* die Fotos in ein Album. | We're sticking the photos into an album.
r Schmuck | Oma hat mir ihren *Schmuck* geschenkt. | Grandma gave me her jewellery.
aussuchen | Du darfst dir eins *aussuchen*. | You can pick one out.
erfolgreich | Ihr erstes Buch war sehr *erfolgreich*. | Her first book was very successful.
r Verwandte | An Weihnachten kommen alle *Verwandten*. | All the relatives come at Christmas.
r Karneval | Im *Karneval* trägt halb Köln ein Kostüm. | During carnival half of Cologne wears a costume.
längst | Das weiß ich doch *längst*. | I've known that for ages.
e Übelkeit | Gegen *Übelkeit* hilft manchmal Ingwer. | Ginger sometimes helps against nausea.
r Journalist | Der *Journalist* hat viele Fragen gestellt. | The journalist asked a lot of questions.
e Vanille | Eine Kugel *Vanille* und eine Kugel Schokolade, bitte. | One scoop of vanilla and one scoop of chocolate, please.
windig | Am Meer ist es immer *windig*. | It's always windy by the sea.
r Fingernagel | Mir ist ein *Fingernagel* abgebrochen. | I broke a fingernail.
r Wasserhahn | Der *Wasserhahn* tropft die ganze Nacht. | The tap drips all night.
r Dachs | Nachts läuft ein *Dachs* durch den Wald. | At night a badger runs through the forest.
e Burg | Die alte *Burg* steht auf dem Berg. | The old castle stands on the mountain.
e Biologie | In *Biologie* lernen wir gerade alles über Bäume. | In biology we're learning all about trees.
r Stolz | Sie zeigte ihm voller *Stolz* das Bild. | Full of pride, she showed him the picture.
r Hass | *Hass* macht nichts besser. | Hatred doesn't make anything better.
r Ausweis | Kann ich bitte Ihren *Ausweis* sehen? | Can I see your ID, please?
s Protokoll | Wer schreibt heute das *Protokoll*? | Who's taking the minutes today?
r Bach | Die Kinder spielen am *Bach*. | The children are playing by the stream.
rollen | Der Ball ist unter das Auto *gerollt*. | The ball rolled under the car.
r Titel | Wie ist der *Titel* von dem Buch? | What's the title of the book?
r Dosenöffner | Wo hast du den *Dosenöffner* hingelegt? | Where did you put the tin opener?
r Rotwein | Auf dem Teppich ist *Rotwein*. | There's red wine on the carpet.
e Pute | Er isst lieber *Pute* als Schwein. | He prefers turkey to pork.
klasse | Das hast du *klasse* gemacht! | You did a great job!
ernsthaft | Meinst du das *ernsthaft*? | Do you seriously mean that?
e Puppe | Die *Puppe* hat nur noch einen Arm. | The doll has only one arm left.
e Kette | Die *Kette* war ein Geschenk von ihm. | The necklace was a present from him.
vlt | *vlt* komm ich später noch. | Maybe I'll come later.
austauschen | Die Batterie muss man *austauschen*. | The battery has to be swapped.
s Gaspedal | Nimm den Fuß vom *Gaspedal*! | Take your foot off the accelerator!
s Gelächter | Aus der Küche kommt lautes *Gelächter*. | There's loud laughter coming from the kitchen.
r Stiefvater | Mein *Stiefvater* ist wie ein Freund für mich. | My stepfather is like a friend to me.
kürzlich | Sie ist erst *kürzlich* umgezogen. | She moved house only recently.
r Virus | Der *Virus* hat alle meine Dateien gelöscht. | The virus deleted all my files.
r Fotograf | Der *Fotograf* sagt immer: Bitte lächeln! | The photographer always says: smile, please!
sich treffen | Wollen wir uns um acht *treffen*? | Shall we meet at eight?
neblig | Fahr vorsichtig, es ist *neblig*. | Drive carefully, it's foggy.
rutschen | Pass auf, dass du nicht *rutschst*! | Be careful you don't slip!
e Tiefe | In dieser *Tiefe* ist es ganz dunkel. | At this depth it's completely dark.
e Klammer | Die Erklärung steht in *Klammern*. | The explanation is in brackets.
e Kondition | Nach zwei Treppen merke ich meine schlechte *Kondition*. | After two flights of stairs I notice how unfit I am.
s Waschbecken | Das *Waschbecken* ist schon wieder verstopft. | The washbasin is blocked again.
s Reh | Da steht ein *Reh* am Waldrand. | There's a deer at the edge of the forest.
r Dom | Vom Bahnhof sieht man sofort den *Dom*. | From the station you see the cathedral straight away.
e Chemie | Ich hatte in *Chemie* immer schlechte Noten. | I always had bad grades in chemistry.
humpeln | Warum *humpelst* du denn so? | Why are you limping like that?
r Pinsel | Mit einem breiten *Pinsel* geht es schneller. | It's quicker with a wide paintbrush.
r Zeh | Au, das war mein *Zeh*! | Ow, that was my toe!
erstaunlich | Es ist *erstaunlich*, wie schnell sie lernt. | It's astonishing how quickly she learns.
r Neid | Er ist grün vor *Neid*. | He's green with envy.
e Aufenthaltserlaubnis | Meine *Aufenthaltserlaubnis* gilt noch zwei Jahre. | My residence permit is valid for another two years.
e Präsentation | Ich muss meine *Präsentation* noch üben. | I still have to practise my presentation.
r Teich | Im *Teich* schwimmen drei Enten. | Three ducks are swimming in the pond.
sich streiten | Müsst ihr euch immer *streiten*? | Do you always have to argue?
r Ohrring | Ich hab einen *Ohrring* verloren. | I've lost an earring.
austrinken | *Trink* aus, wir müssen los! | Drink up, we have to go!
r Valentinstag | Zum *Valentinstag* hat er nichts gesagt. | He didn't say anything on Valentine's Day.
r Kakao | Ein heißer *Kakao* hilft immer. | A hot cocoa always helps.
stolpern | Ich bin über deine Schuhe *gestolpert*. | I tripped over your shoes.
r Weißwein | Zum Fisch passt am besten *Weißwein*. | White wine goes best with fish.
e Torte | Die *Torte* sieht zu schön zum Essen aus. | The cake looks too beautiful to eat.
stürmisch | Die Fahrt über das Meer war *stürmisch*. | The sea crossing was stormy.
e Stiefmutter | Sie versteht sich gut mit ihrer *Stiefmutter*. | She gets on well with her stepmother.
demnächst | Wir ziehen *demnächst* um. | We're moving house before long.
e Entzündung | Der Arzt sagt, es ist eine *Entzündung*. | The doctor says it's an inflammation.
r Schauspieler | Der *Schauspieler* kennt seinen Text nicht. | The actor doesn't know his lines.
extrem | Der Kaffee ist *extrem* stark. | The coffee is extremely strong.
e Badewanne | Sie liegt seit einer Stunde in der *Badewanne*. | She's been lying in the bath for an hour.
r Hirsch | Plötzlich stand ein *Hirsch* auf der Straße. | Suddenly there was a stag on the road.
s Denkmal | Vor dem Rathaus steht ein *Denkmal*. | There's a monument in front of the town hall.
e Physik | *Physik* ist leichter, als viele denken. | Physics is easier than many people think.
e Nachteule | Du bist wirklich eine *Nachteule*. | You really are a night owl.
s Sprungbrett | Traust du dich vom *Sprungbrett*? | Do you dare to jump off the diving board?
fähig | Dazu ist er nicht *fähig*. | He isn't capable of that.
e Kaffeemaschine | Die *Kaffeemaschine* ist kaputt. Katastrophe! | The coffee machine is broken. Disaster!
stürzen | Er ist vom Fahrrad *gestürzt*. | He fell off his bike.
r Bindestrich | Schreibt man das mit *Bindestrich*? | Is that written with a hyphen?
sich erinnern an | Ich *erinnere mich an* jeden Tag. | I remember every day.
s Kuscheltier | Ohne ihr *Kuscheltier* schläft sie nicht. | She won't sleep without her cuddly toy.
e Ferse | Die neuen Schuhe reiben an der *Ferse*. | The new shoes rub at the heel.
s Armband | Das *Armband* ist aus Silber. | The bracelet is made of silver.
auswählen | Bitte *wählen* Sie eine Sprache aus. | Please select a language.
e Kupplung | Lass die *Kupplung* langsam kommen. | Let the clutch out slowly.
e Neugier | Meine *Neugier* war größer als meine Angst. | My curiosity was greater than my fear.
e Scham | Vor *Scham* wurde sie ganz rot. | She went bright red with shame.
s Visum | Brauche ich für Japan ein *Visum*? | Do I need a visa for Japan?
e Küste | Wir fahren mit dem Auto die *Küste* entlang. | We're driving along the coast.
r Wettkampf | Am Samstag hat sie einen *Wettkampf*. | She has a contest on Saturday.
e Toilette | Wo ist hier die *Toilette*? | Where is the toilet here?
e Eule | Nachts hört man eine *Eule*. | At night you can hear an owl.
r Brunnen | Der *Brunnen* auf dem Marktplatz ist uralt. | The fountain in the market square is ancient.
ähm | *Ähm*, wie heißt das noch mal? | Um, what's that called again?
klatschen | Am Ende haben alle *geklatscht*. | At the end everybody clapped.
rechtzeitig | Wir sind gerade noch *rechtzeitig* angekommen. | We arrived just in time.
s Symptom | Welche *Symptome* haben Sie? | What symptoms do you have?
r Musiker | Der *Musiker* spielt jeden Abend auf der Straße. | The musician plays in the street every evening.
fest | Halt dich *fest*! | Hold on tight!
r Sekt | Um Mitternacht trinken alle *Sekt*. | At midnight everyone drinks sparkling wine.
r Keks | Ich hab dir einen *Keks* aufgehoben. | I saved you a biscuit.
r Leser | Die Zeitung hat immer weniger *Leser*. | The newspaper has fewer and fewer readers.
s Flüstern | Aus dem Kinderzimmer kommt leises *Flüstern*. | There's quiet whispering coming from the children's room.
e Armbanduhr | Meine *Armbanduhr* geht fünf Minuten vor. | My watch is five minutes fast.
einsammeln | Der Lehrer will die Hefte *einsammeln*. | The teacher wants to collect the exercise books.
wmds | Hey, *wmds*? | Hey, wyd?
r Glühwein | Nach zwei *Glühwein* war mir nicht mehr kalt. | After two mulled wines I wasn't cold any more.
e Zuckerwatte | Die *Zuckerwatte* klebt an meinen Fingern. | The candyfloss is sticking to my fingers.
r Muskel | Jeder *Muskel* tut mir weh. | Every muscle hurts.
genauso | Mir geht es *genauso* wie dir. | I feel just the same as you.
sich wohlfühlen | Hier kann man sich *wohlfühlen*. | You can feel comfortable here.
taumeln | Er *taumelte* müde ins Bett. | He staggered into bed, tired.
pfeifen | Papa *pfeift* immer beim Kochen. | Dad always whistles while cooking.
schwül | Heute ist es so *schwül*. | It's so muggy today.
s Quadrat | Mal ein *Quadrat* auf das Papier. | Draw a square on the paper.
e Leertaste | Meine *Leertaste* klemmt. | My space bar is stuck.
s Klopapier | Es ist kein *Klopapier* mehr da! | There's no toilet paper left!
r Adler | Über dem Berg kreist ein *Adler*. | An eagle is circling above the mountain.
e Bibliothek | In der *Bibliothek* muss man leise sein. | You have to be quiet in the library.
e Geografie | In *Geografie* kennt er jede Hauptstadt. | In geography he knows every capital city.
e Ehrlichkeit | Danke für deine *Ehrlichkeit*. | Thank you for your honesty.
s Mitleid | Ich will kein *Mitleid* von dir. | I don't want pity from you.
e Staatsangehörigkeit | Welche *Staatsangehörigkeit* haben Sie? | What nationality are you?
r Auftrag | Die Firma hat einen großen *Auftrag* bekommen. | The company got a big order.
s Ufer | Das Boot liegt am *Ufer*. | The boat is on the shore.
flüssig | Die Butter ist schon *flüssig*. | The butter is already liquid.
e Kindheit | In meiner *Kindheit* gab es kein Internet. | In my childhood there was no internet.
gleichzeitig | Ich kann nicht zwei Dinge *gleichzeitig* machen. | I can't do two things at the same time.
e Nebenwirkung | Hat das Medikament *Nebenwirkungen*? | Does the medicine have side effects?
r Architekt | Der *Architekt* zeigt uns seine Pläne. | The architect is showing us his plans.
r Toaster | Der *Toaster* hat das Brot verbrannt. | The toaster burnt the bread.
s Vertrauen | Danke für dein *Vertrauen*. | Thank you for your trust.
sprechen über | Wir müssen *über* alles *sprechen*. | We have to talk about everything.
e Schaukel | Die *Schaukel* ist gerade frei. | The swing is free right now.
e Handtasche | In ihrer *Handtasche* findet sie nie etwas. | She never finds anything in her handbag.
hupen | Warum *hupt* der denn die ganze Zeit? | Why does he keep honking?
r Gang | Du fährst immer noch im zweiten *Gang*. | You're still driving in second gear.
s Bonbon | Magst du ein *Bonbon*? | Would you like a sweet?
r Magen | Mein *Magen* knurrt schon. | My stomach is already rumbling.
feucht | Die Wäsche ist noch *feucht*. | The laundry is still damp.
r Verlag | Der *Verlag* will ihr Buch drucken. | The publisher wants to print her book.
e Waschmaschine | Die *Waschmaschine* ist gleich fertig. | The washing machine is almost done.
r Rabe | Auf dem Dach sitzt ein *Rabe*. | There's a raven sitting on the roof.
e Buchhandlung | In der *Buchhandlung* vergesse ich immer die Zeit. | I always lose track of time in the bookshop.
e Informatik | Sie studiert *Informatik* in Berlin. | She's studying computer science in Berlin.
gemischt | Ein *gemischter* Salat, bitte. | A mixed salad, please.
e Meisterschaft | Unser Verein hat die *Meisterschaft* gewonnen! | Our club won the championship!
größtenteils | Das stimmt *größtenteils*. | That's true for the most part.
r Morgenmuffel | Sprich mich nicht an, ich bin ein *Morgenmuffel*. | Don't talk to me, I'm a morning grump.
r Strandkorb | Wir haben einen *Strandkorb* für heute gemietet. | We've rented a beach chair for today.
aufmerksam | Danke, das ist sehr *aufmerksam* von dir. | Thanks, that's very attentive of you.
e Dankbarkeit | Mit einem Kuchen zeigte sie ihre *Dankbarkeit*. | She showed her gratitude with a cake.
e Bescheinigung | Ich brauche eine *Bescheinigung* für meinen Arbeitgeber. | I need a certificate for my employer.
e E-Mail | Hast du meine *E-Mail* gelesen? | Did you read my email?
e Höhle | In der *Höhle* ist es kalt und dunkel. | It's cold and dark in the cave.
s Dreieck | Ein *Dreieck* hat drei Seiten. | A triangle has three sides.
r Großbuchstabe | Das Passwort braucht einen *Großbuchstaben*. | The password needs a capital letter.
s Portemonnaie | Ich hab mein *Portemonnaie* zu Hause vergessen. | I left my wallet at home.
eintreten | Bitte *treten* Sie ein! | Please come in!
r Kleber | Der *Kleber* ist noch nicht trocken. | The glue isn't dry yet.
e Jugend | In seiner *Jugend* war er sehr sportlich. | In his youth he was very athletic.
r Lebkuchen | Im Advent essen wir *Lebkuchen*. | We eat gingerbread during Advent.
sekundenlang | *Sekundenlang* war es ganz still. | For seconds it was completely quiet.
e Salbe | Die *Salbe* hilft gegen den Schmerz. | The ointment helps with the pain.
r Programmierer | Die *Programmierer* arbeiten oft bis spät in die Nacht. | The programmers often work late into the night.
r Lutscher | Mein *Lutscher* schmeckt nach Kirsche. | My lollipop tastes of cherry.
eisig | Heute weht ein *eisiger* Wind. | There's an icy wind blowing today.
geheim | Das Rezept ist streng *geheim*. | The recipe is strictly secret.
r Trockner | Der Pulli darf nicht in den *Trockner*. | The jumper mustn't go in the dryer.
e Taube | Die *Taube* will nur mein Brötchen. | The pigeon just wants my roll.
r Friseur | Ich muss mal wieder zum *Friseur*. | I need to go to the hairdresser again.
e Lunge | Rauchen ist schlecht für die *Lunge*. | Smoking is bad for the lungs.
r Lärm | Bei dem *Lärm* kann ich nicht arbeiten. | I can't work with that noise.
besitzen | Sie *besitzt* zwei Häuser am Meer. | She owns two houses by the sea.
r Strohhalm | Ein Glas Limonade mit *Strohhalm*, bitte. | A glass of lemonade with a straw, please.
r Pudding | Der *Pudding* muss erst kalt werden. | The pudding has to cool down first.
träumen von | Ich *träume von* einem Haus am Meer. | I dream of a house by the sea.
e Rutsche | Die *Rutsche* ist nass vom Regen. | The slide is wet from the rain.
s Geschirrtuch | Nimm das *Geschirrtuch*, nicht das Handtuch! | Take the tea towel, not the hand towel!
s Parfüm | Dein *Parfüm* riecht gut. | Your perfume smells good.
einwerfen | Kannst du den Brief für mich *einwerfen*? | Can you post the letter for me?
sich irren | Da *irrst* du dich. | You're mistaken there.
kp | *kp*, frag Tom | no idea, ask Tom
klammern | Das Kind *klammert* sich an seine Mutter. | The child is clinging to its mother.
e Handlung | Die *Handlung* war mir zu kompliziert. | The plot was too complicated for me.
r Jugendliche | Im Park sitzen ein paar *Jugendliche*. | A few teenagers are sitting in the park.
stundenlang | Wir haben *stundenlang* geredet. | We talked for hours.
r Hustensaft | Der *Hustensaft* schmeckt schrecklich. | The cough syrup tastes awful.
r Buchhalter | Der *Buchhalter* hat einen Fehler gefunden. | The accountant found a mistake.
bescheiden | Sei nicht so *bescheiden*! | Don't be so modest!
e Begeisterung | Seine *Begeisterung* steckt alle an. | His enthusiasm is contagious.
e Geburtsurkunde | Für die Hochzeit brauchst du deine *Geburtsurkunde*. | You need your birth certificate for the wedding.
r Anhang | Die Rechnung ist im *Anhang*. | The bill is in the attachment.
r Felsen | Wir saßen auf einem *Felsen* am Meer. | We sat on a rock by the sea.
r Kofferraum | Die Taschen sind schon im *Kofferraum*. | The bags are already in the boot.
bilden | *Bilden* Sie einen Satz mit diesem Wort. | Make a sentence with this word.
hauptsächlich | Ich trinke *hauptsächlich* Wasser. | I mainly drink water.
gewaltig | Der Unterschied ist *gewaltig*. | The difference is enormous.
e Linie | Welche *Linie* fährt zum Bahnhof? | Which line goes to the station?
e Rechtschreibung | Meine *Rechtschreibung* ist eine Katastrophe. | My spelling is a disaster.
r Staubsauger | Der *Staubsauger* macht der Katze Angst. | The vacuum cleaner scares the cat.
r Storch | Auf dem Dach wohnt ein *Storch*. | A stork lives on the roof.
e Metzgerei | Die *Metzgerei* hat montags zu. | The butcher's is closed on Mondays.
s Semester | Ich bin im dritten *Semester*. | I'm in my third semester.
r Sieg | Nach dem *Sieg* haben alle gefeiert. | Everybody celebrated after the victory.
e Leber | Alkohol schadet der *Leber*. | Alcohol damages the liver.
e Schminke | Sie braucht keine *Schminke*. | She doesn't need make-up.
festhalten | Du musst dich gut *festhalten*. | You have to hold on tight.
r Kuss-Smiley | Warum schickt mir der Chef einen *Kuss-Smiley*? | Why is the boss sending me a kissing face?
r Adventskalender | Im *Adventskalender* ist jeden Tag Schokolade. | There's chocolate in the advent calendar every day.
r Kaugummi | An meinem Schuh klebt ein *Kaugummi*. | There's chewing gum stuck to my shoe.
s Klebeband | Mit *Klebeband* hält alles. | Everything holds with sticky tape.
bieten | Das Hotel *bietet* viel für wenig Geld. | The hotel offers a lot for little money.
r Eiswürfel | Mit oder ohne *Eiswürfel*? | With or without ice cubes?
e Waffel | Es riecht nach frischen *Waffeln*. | It smells of fresh waffles.
gewöhnlich | Heute war ein ganz *gewöhnlicher* Tag. | Today was a perfectly ordinary day.
tagelang | Es hat *tagelang* geregnet. | It rained for days.
e Krankenkasse | Das bezahlt die *Krankenkasse*. | The health insurer pays for that.
e Sekretärin | Die *Sekretärin* gibt dir einen Termin. | The secretary will give you an appointment.
unglaublich | Das ist eine *unglaubliche* Geschichte. | That's an unbelievable story.
s Bügeleisen | Vorsicht, das *Bügeleisen* ist noch heiß! | Careful, the iron is still hot!
r Schwan | Ein *Schwan* kann ganz schön böse werden. | A swan can get pretty angry.
r Kiosk | Am *Kiosk* gibt es Zeitungen und Eis. | You can get newspapers and ice cream at the kiosk.
e Vorlesung | Die *Vorlesung* fällt heute aus. | The lecture is cancelled today.
egoistisch | Sei nicht so *egoistisch*! | Don't be so selfish!
e Leidenschaft | Kochen ist meine *Leidenschaft*. | Cooking is my passion.
e Kopie | Ich brauche eine *Kopie* von Ihrem Pass. | I need a copy of your passport.
e Betreffzeile | Du hast die *Betreffzeile* leer gelassen. | You left the subject line empty.
r Pfad | Der *Pfad* führt durch den Wald. | The path leads through the forest.
r Held | Für mich bist du ein *Held*. | To me you're a hero.
dienen | Womit kann ich *dienen*? | How can I help you?
wg | Treffen fällt aus *wg* Regen | Meeting cancelled because of rain
abhängen von | Das *hängt von* dir *ab*. | That depends on you.
r Sandkasten | Die Kinder spielen im *Sandkasten*. | The children are playing in the sandpit.
r Lippenstift | Du hast *Lippenstift* an den Zähnen. | You have lipstick on your teeth.
e Niere | Er hat seinem Bruder eine *Niere* gegeben. | He gave his brother a kidney.
e Form | Der Keks hat die *Form* von einem Stern. | The biscuit has the shape of a star.
hinfallen | Pass auf, dass du nicht *hinfällst*! | Be careful you don't fall over!
e Abkürzung | Komm, ich kenne eine *Abkürzung*. | Come on, I know a short cut.
s Spülmittel | Wir haben kein *Spülmittel* mehr. | We've run out of washing-up liquid.
s Schlaflied | Mama singt mir ein *Schlaflied*. | Mum sings me a lullaby.
planschen | Die Kleinen *planschen* im Wasser. | The little ones are splashing about in the water.
r Knall | Plötzlich gab es einen lauten *Knall*. | Suddenly there was a loud bang.
gültig | Ist das Ticket noch *gültig*? | Is the ticket still valid?
r Sicherheitsgurt | Bitte legen Sie den *Sicherheitsgurt* an. | Please fasten your seat belt.
r Aufzug | Der *Aufzug* ist schon wieder kaputt. | The lift is broken again.
e Fliege | In meiner Suppe ist eine *Fliege*! | There's a fly in my soup!
s Kaufhaus | Im *Kaufhaus* findest du bestimmt etwas. | You're sure to find something in the department store.
r Buchstabe | Mein Name hat nur vier *Buchstaben*. | My name has only four letters.
e Sonnencreme | Hast du die *Sonnencreme* eingepackt? | Did you pack the sunscreen?
s Alter | In deinem *Alter* war ich auch so. | At your age I was like that too.
e Krankmeldung | Die *Krankmeldung* muss heute noch zum Chef. | The sick note has to go to the boss today.
r Dolmetscher | Ohne *Dolmetscher* hätte ich nichts verstanden. | Without an interpreter I wouldn't have understood anything.
drohen | Willst du mir etwa *drohen*? | Are you threatening me?
e Portion | Noch eine *Portion* Pommes, bitte! | Another portion of chips, please!
p Chips | Wer hat die ganzen *Chips* gegessen? | Who ate all the crisps?
e Niederlage | Nach der *Niederlage* waren alle ganz still. | After the defeat everyone was very quiet.
sich konzentrieren | Ich muss mich *konzentrieren*. | I have to concentrate.
umklammern | Sie *umklammert* ihre Tasche. | She's clutching her bag.
ehrgeizig | Er ist jung und sehr *ehrgeizig*. | He's young and very ambitious.
e Überzeugung | Das sage ich aus *Überzeugung*. | I say that out of conviction.
r Drucker | Der *Drucker* druckt nie, wenn man ihn braucht. | The printer never prints when you need it.
r Wanderweg | Der *Wanderweg* geht um den ganzen See. | The hiking trail goes round the whole lake.
e Geburtstagstorte | Auf der *Geburtstagstorte* stehen dreißig Kerzen. | There are thirty candles on the birthday cake.
e Praline | Eine *Praline* geht noch! | There's room for one more chocolate!
e Baumwolle | Das Hemd ist aus *Baumwolle*. | The shirt is made of cotton.
hinsetzen | *Setz* den Kleinen bitte hier hin. | Sit the little one down here, please.
ungültig | Ihr Ausweis ist leider *ungültig*. | Unfortunately your ID is invalid.
r Draht | Er hat die Tür mit *Draht* zugemacht. | He fastened the door with wire.
e Heldin | Meine Oma ist meine *Heldin*. | My grandma is my heroine.
ehren | Heute *ehren* wir die besten Schüler. | Today we're honouring the best pupils.
s Erdgeschoss | Wir wohnen im *Erdgeschoss*. | We live on the ground floor.
e Mücke | Eine *Mücke* hat mich gestochen. | A mosquito bit me.
e Drogerie | Zahnpasta gibt es in der *Drogerie*. | You can get toothpaste at the chemist's.
r Vokal | Vor dem R steht ein langer *Vokal*. | There's a long vowel before the R.
e Rückmeldung | Danke für die schnelle *Rückmeldung*! | Thanks for the quick reply!
relativ | Die Wohnung ist *relativ* günstig. | The flat is relatively cheap.
mittags | *Mittags* esse ich nur einen Salat. | At midday I only have a salad.
s Wartezimmer | Das *Wartezimmer* ist heute voll. | The waiting room is full today.
r Übersetzer | Der *Übersetzer* arbeitet von zu Hause. | The translator works from home.
achten auf | Du musst *auf* die Endungen *achten*. | You have to pay attention to the endings.
s Versteckspiel | Beim *Versteckspiel* finde ich sie nie. | I never find her at hide-and-seek.
e Wolle | Der Pulli ist aus reiner *Wolle*. | The jumper is pure wool.
hinstellen | Wo soll ich die Blumen *hinstellen*? | Where shall I put the flowers?
e Frischhaltefolie | Pack den Rest in *Frischhaltefolie*. | Wrap the rest in cling film.
erben | Er hat das Haus von seiner Tante *geerbt*. | He inherited the house from his aunt.
herrlich | Was für ein *herrlicher* Tag! | What a glorious day!
e Kugel | Zwei *Kugeln* Schokolade, bitte. | Two scoops of chocolate, please.
s Gummibärchen | Die roten *Gummibärchen* sind die besten. | The red gummy bears are the best.
eingebildet | Er ist ganz schön *eingebildet*. | He's pretty conceited.
e Zufriedenheit | Geld ist nicht alles, *Zufriedenheit* schon. | Money isn't everything, contentment is.
e Windschutzscheibe | Im Winter muss ich die *Windschutzscheibe* frei machen. | In winter I have to clear the windscreen.
e Figur | Sie hat eine sportliche *Figur*. | She has an athletic figure.
s Stockwerk | Das Büro ist im fünften *Stockwerk*. | The office is on the fifth floor.
e Ameise | In der Küche sind überall *Ameisen*! | There are ants everywhere in the kitchen!
r Flohmarkt | Die Lampe ist vom *Flohmarkt*. | The lamp is from the flea market.
e Silbe | Das Wort hat drei *Silben*. | The word has three syllables.
sozusagen | Er ist *sozusagen* mein zweiter Vater. | He's my second father, so to speak.
r Sonnenbrand | Ohne Creme bekommst du *Sonnenbrand*. | You'll get sunburnt without cream.
anordnen | Der Arzt hat Ruhe *angeordnet*. | The doctor ordered rest.
erfahren | Ich hab es erst heute *erfahren*. | I only found out today.
s Unentschieden | Das Spiel endete mit einem *Unentschieden*. | The match ended in a draw.
r Bösewicht | Der *Bösewicht* ist die beste Figur im Film. | The villain is the best character in the film.
s Echo | Ruf mal laut, dann hörst du das *Echo*. | Shout loudly and you'll hear the echo.
r Blumenstrauß | Er steht mit einem *Blumenstrauß* vor der Tür. | He's at the door with a bouquet.
e Sprechstunde | Die *Sprechstunde* ist von acht bis zwölf. | Surgery hours are from eight to twelve.
e Friseurin | Meine *Friseurin* weiß alles über mich. | My hairdresser knows everything about me.
e Schlagsahne | Kuchen mit oder ohne *Schlagsahne*? | Cake with or without whipped cream?
s Leder | Die Jacke ist aus echtem *Leder*. | The jacket is real leather.
kaputtgehen | Bei mir *geht* immer alles kaputt. | Everything always breaks with me.
r Rand | Er isst den *Rand* von der Pizza nie. | He never eats the crust of the pizza.
e Zusage | Ich hab die *Zusage* für den Job! | I've been accepted for the job!
anspruchsvoll | Die neue Arbeit ist sehr *anspruchsvoll*. | The new job is very demanding.
einnicken | Opa ist vor dem Fernseher *eingenickt*. | Grandpa nodded off in front of the TV.
sich sonnen | Die Katze *sonnt* sich auf dem Balkon. | The cat is sunbathing on the balcony.
historisch | Das ist ein *historischer* Moment. | This is a historic moment.
s Verbrechen | Kaffee ohne Milch ist doch kein *Verbrechen*. | Coffee without milk isn't a crime.
e Bildung | *Bildung* ist für alle wichtig. | Education is important for everyone.
s Bewusstsein | Er hat kurz das *Bewusstsein* verloren. | He briefly lost consciousness.
r Anlass | Sekt? Was ist denn der *Anlass*? | Sparkling wine? What's the occasion?
eine Entscheidung treffen | Bis Freitag muss ich *eine Entscheidung treffen*. | I have to make a decision by Friday.
s Brett | Leg das Brot auf das *Brett*. | Put the bread on the board.
e Klingel | Die *Klingel* geht nicht, bitte klopfen. | The doorbell doesn't work, please knock.
e Wespe | Auf deinem Kuchen sitzt eine *Wespe*. | There's a wasp on your cake.
e Bushaltestelle | Ich warte an der *Bushaltestelle* auf dich. | I'll wait for you at the bus stop.
e Aussprache | Deine *Aussprache* ist schon richtig gut. | Your pronunciation is already really good.
r Umweltschutz | Beim *Umweltschutz* müssen alle mitmachen. | Everyone has to do their bit for environmental protection.
nieseln | Es *nieselt* nur ein bisschen. | It's only drizzling a little.
s Interesse | Hast du *Interesse* an dem Fahrrad? | Are you interested in the bike?
e Gebühr | Für den neuen Pass zahlt man eine *Gebühr*. | You pay a fee for the new passport.
r Anruf | Ich hab drei verpasste *Anrufe* von dir. | I have three missed calls from you.
s Lagerfeuer | Abends sitzen wir am *Lagerfeuer*. | In the evening we sit by the campfire.
greifen | Das Baby *greift* nach meiner Brille. | The baby is reaching for my glasses.
s Gewicht | Das *Gewicht* steht auf der Packung. | The weight is on the packet.
erfüllen | Du hast mir einen Wunsch *erfüllt*. | You fulfilled a wish of mine.
genial | Deine Idee ist einfach *genial*! | Your idea is simply ingenious!
e Scheibe | Möchtest du noch eine *Scheibe* Brot? | Would you like another slice of bread?
p Süßigkeiten | Zu viele *Süßigkeiten* sind schlecht für die Zähne. | Too many sweets are bad for your teeth.
e Auffassung | Ich bin da anderer *Auffassung*. | I'm of a different opinion there.
e Arbeitsbelastung | Die *Arbeitsbelastung* ist einfach zu hoch. | The workload is simply too high.
ansammeln | Im Keller hat sich viel *angesammelt*. | A lot has accumulated in the cellar.
ka | *ka*, wann der Bus kommt | dunno when the bus is coming
antworten auf | *Antworte* bitte *auf* meine Frage. | Please answer my question.
r Kinderwagen | Kannst du mir mit dem *Kinderwagen* helfen? | Can you help me with the pram?
e Seide | Das Tuch ist aus *Seide*. | The scarf is made of silk.
loslassen | *Lass* mich los! | Let go of me!
inhaltlich | *Inhaltlich* ist der Text gut. | In terms of content the text is good.
e Alufolie | Wickel die Kartoffeln in *Alufolie*. | Wrap the potatoes in tin foil.
streicheln | Darf ich Ihren Hund *streicheln*? | May I stroke your dog?
e Beerdigung | Auf der *Beerdigung* haben alle geweint. | Everyone cried at the funeral.
nachts | *Nachts* ist es hier ganz still. | At night it's really quiet here.
r Krankenpfleger | Der *Krankenpfleger* bringt mir das Essen. | The nurse brings me my food.
r Briefkasten | Im *Briefkasten* war nur Werbung. | There was only junk mail in the letterbox.
e Schnecke | Du bist langsam wie eine *Schnecke*! | You're as slow as a snail!
r Stadtplan | Auf dem *Stadtplan* finde ich die Straße nicht. | I can't find the street on the map.
e Grammatik | Die *Grammatik* lernt man am besten mit Sätzen. | Grammar is best learned with sentences.
r Scheinwerfer | Ein *Scheinwerfer* ist kaputt. | One headlight is broken.
aufwendig | Das Rezept ist lecker, aber *aufwendig*. | The recipe is delicious but elaborate.
e Serie | Diese *Serie* musst du sehen! | You have to watch this series!
e Spitze | Die *Spitze* vom Bleistift ist abgebrochen. | The tip of the pencil has broken off.
e Absage | Schon wieder eine *Absage*. | Another rejection.
donnern | Hörst du, wie es *donnert*? | Can you hear it thundering?
kb | *kb* auf Schule heute | can't be bothered with school today
aufbauen | Hilfst du mir, das Zelt *aufzubauen*? | Will you help me put up the tent?
e Narbe | Die *Narbe* sieht man kaum noch. | You can hardly see the scar any more.
r Verbrecher | Die Polizei hat den *Verbrecher* gefasst. | The police caught the criminal.
sensibel | Meine Haut ist sehr *sensibel*. | My skin is very sensitive.
e Langeweile | Vor lauter *Langeweile* hab ich geputzt. | I cleaned out of sheer boredom.
r Nachweis | Dafür brauchen wir einen *Nachweis*. | We need proof for that.
r Anrufbeantworter | Sprich mir auf den *Anrufbeantworter*. | Leave me a message on the answering machine.
r Schlafsack | Im *Schlafsack* ist es schön warm. | It's nice and warm in the sleeping bag.
e Arbeitslosigkeit | Die *Arbeitslosigkeit* ist wieder gestiegen. | Unemployment has risen again.
s Unterbewusstsein | Das macht dein *Unterbewusstsein* ganz allein. | Your subconscious does that all by itself.
r Anspruch | Sie haben *Anspruch* auf 30 Tage Urlaub. | You're entitled to 30 days of holiday.
e Eisdiele | Treffen wir uns vor der *Eisdiele*? | Shall we meet in front of the ice cream parlour?
teilweise | Die Antwort ist nur *teilweise* richtig. | The answer is only partly right.
r Unternehmer | Sein Vater ist ein reicher *Unternehmer*. | His father is a rich entrepreneur.
r Gegner | Unser *Gegner* war einfach stärker. | Our opponent was simply stronger.
gestreift | Wo ist mein *gestreiftes* Hemd? | Where is my striped shirt?
mitmachen | Willst du auch *mitmachen*? | Do you want to join in too?
erhöhen | Der Vermieter will die Miete *erhöhen*. | The landlord wants to raise the rent.
r Schluck | Darf ich einen *Schluck* von deinem Kaffee? | Can I have a sip of your coffee?
r Snack | Für die Fahrt brauchen wir *Snacks*. | We need snacks for the journey.
r Rentner | Als *Rentner* hat Opa endlich viel Zeit. | As a pensioner grandpa finally has lots of time.
e Operation | Die *Operation* hat vier Stunden gedauert. | The operation took four hours.
r Hausmeister | Der *Hausmeister* repariert das Licht im Flur. | The caretaker is repairing the light in the hall.
r Hof | Die Fahrräder stehen im *Hof*. | The bikes are in the courtyard.
r Wurm | Igitt, im Apfel ist ein *Wurm*! | Yuck, there's a worm in the apple!
r Fußgänger | Hier haben *Fußgänger* Vorrang. | Pedestrians have priority here.
r Wortschatz | Mein *Wortschatz* wird jeden Tag größer. | My vocabulary is growing every day.
eine Frage stellen | Darf ich dir *eine Frage stellen*? | May I ask you a question?
unterstützen | Meine Eltern haben mich immer *unterstützt*. | My parents always supported me.
e Verschmutzung | Die *Verschmutzung* der Meere nimmt zu. | The pollution of the seas is increasing.
e Lautstärke | Bei dieser *Lautstärke* verstehe ich nichts. | I can't understand anything at this volume.
s Holz | Der Tisch ist aus *Holz*. | The table is made of wood.
blitzen | Es *blitzt* und donnert. | There's thunder and lightning.
aufdecken | Eine Zeitung hat den Betrug *aufgedeckt*. | A newspaper uncovered the fraud.
ausführlich | Sie hat mir alles *ausführlich* erklärt. | She explained everything to me in detail.
bitten um | Darf ich dich *um* Hilfe *bitten*? | May I ask you for help?
e Windel | Die *Windel* ist schon wieder voll. | The nappy is full again already.
erleben | So etwas hab ich noch nie *erlebt*. | I've never experienced anything like it.
lebendig | Abends wird die Stadt *lebendig*. | In the evening the city comes alive.
kariert | Er trägt immer *karierte* Hemden. | He always wears checked shirts.
e Sommersprosse | Im Sommer bekommt sie viele *Sommersprossen*. | In summer she gets lots of freckles.
e Fläche | Die ganze *Fläche* gehört der Stadt. | The whole area belongs to the city.
e Staffel | Wann kommt endlich die neue *Staffel*? | When is the new season finally coming out?
s Tablett | Er bringt das Frühstück auf einem *Tablett*. | He brings breakfast on a tray.
gerecht | Das ist einfach nicht *gerecht*! | That's just not fair!
e Träne | Vor Lachen kamen ihr die *Tränen*. | She laughed until she cried.
e Genehmigung | Ohne *Genehmigung* darf man hier nicht bauen. | You can't build here without a permit.
e Unterlage | Bitte bringen Sie alle *Unterlagen* mit. | Please bring all the documents.
e Taschenlampe | Nimm die *Taschenlampe* mit in den Keller. | Take the torch down to the cellar.
dösen | Der Hund *döst* in der Sonne. | The dog is dozing in the sun.
sich eincremen | Hast du dich schon *eingecremt*? | Have you put sunscreen on yet?
sich umdrehen | *Dreh* dich mal um! | Turn around!
zerren | Der Hund *zerrt* an der Leine. | The dog is tugging at the lead.
r Zaun | Unser Nachbar streicht seinen *Zaun*. | Our neighbour is painting his fence.
e Fledermaus | Abends fliegen hier *Fledermäuse*. | Bats fly around here in the evening.
r Radfahrer | Vorsicht, da kommt ein *Radfahrer*! | Careful, there's a cyclist coming!
e Übersetzung | Die *Übersetzung* klingt komisch. | The translation sounds funny.
r Blinker | Du hast den *Blinker* vergessen! | You forgot to indicate!
r Täter | Der *Täter* war erst siebzehn. | The culprit was only seventeen.
e Ansicht | Meiner *Ansicht* nach ist das falsch. | In my view that's wrong.
r Feierabendverkehr | Im *Feierabendverkehr* dauert es doppelt so lang. | In rush-hour traffic it takes twice as long.
ledig | Sind Sie *ledig* oder verheiratet? | Are you single or married?
vor kurzem | Ich war erst *vor kurzem* dort. | I was there only recently.
untersuchen | Der Arzt will mich noch mal *untersuchen*. | The doctor wants to examine me again.
auffordern | Die Polizei hat alle *aufgefordert* zu gehen. | The police called on everyone to leave.
überwiegend | Morgen ist es *überwiegend* sonnig. | Tomorrow it will be mostly sunny.
e Ungleichheit | Die *Ungleichheit* im Land wächst. | Inequality in the country is growing.
s Gedächtnis | Mein *Gedächtnis* wird immer schlechter. | My memory is getting worse and worse.
r Aufwand | Der *Aufwand* hat sich gelohnt. | The effort was worth it.
tauen | Der Schnee *taut* schon. | The snow is already thawing.
r Bissen | Ich kriege keinen *Bissen* mehr runter. | I can't manage another bite.
s Vollkornbrot | Ich nehme lieber das *Vollkornbrot*. | I'd rather have the wholegrain bread.
r Gewinn | Dieses Jahr macht die Firma *Gewinn*. | The company is making a profit this year.
vllt | *vllt* klappt es ja morgen | maybe it'll work out tomorrow
frohe Weihnachten | *Frohe Weihnachten* euch allen! | Merry Christmas to you all!
e Backform | Die *Backform* muss gut eingefettet sein. | The baking tin has to be well greased.
gepunktet | Sie trägt ein rot *gepunktetes* Kleid. | She's wearing a dress with red dots.
nachfragen | Soll ich noch mal *nachfragen*? | Shall I ask again?
r Schiedsrichter | Der *Schiedsrichter* hat das nicht gesehen! | The referee didn't see that!
auffällig | Der Mann benimmt sich *auffällig*. | The man is behaving conspicuously.
schlank | Sie ist groß und *schlank*. | She's tall and slim.
r Rasen | Papa mäht den *Rasen*. | Dad is mowing the lawn.
e Ratte | Im Keller war eine *Ratte*! | There was a rat in the cellar!
r Autofahrer | Der *Autofahrer* hat uns nicht gesehen. | The driver didn't see us.
ersparen | Das hätte ich dir gern *erspart*. | I would have liked to spare you that.
aufführen | Die Klasse will ein Stück *aufführen*. | The class wants to perform a play.
eine Rolle spielen | Geld soll dabei keine *Rolle spielen*. | Money shouldn't play a role here.
gutmütig | Der große Hund ist total *gutmütig*. | The big dog is totally good-natured.
prima | Das hat doch *prima* geklappt! | That worked out splendidly!
s Lächeln | Dein *Lächeln* macht mich glücklich. | Your smile makes me happy.
e Notiz | Ich mach mir schnell eine *Notiz*. | I'll quickly make a note.
e Aussicht | Die *Aussicht* von hier oben ist toll. | The view from up here is great.
r Haufen | Auf dem Bett liegt ein *Haufen* Wäsche. | There's a pile of laundry on the bed.
wmd | Hey, *wmd* heute Abend? | Hey, wyd tonight?
s Missgeschick | Mir ist ein kleines *Missgeschick* passiert. | I had a little mishap.
e Erderwärmung | Die *Erderwärmung* betrifft alle Länder. | Global warming affects all countries.
es gießt in Strömen | Bleib lieber hier, *es gießt in Strömen*. | Better stay here, it's pouring.
r Regisseur | Der *Regisseur* war nie zufrieden. | The director was never satisfied.
verheiratet | Seit wann seid ihr *verheiratet*? | How long have you been married?
in letzter Zeit | *In letzter Zeit* schlafe ich schlecht. | I've been sleeping badly lately.
behandeln | Sie hat mich immer gut *behandelt*. | She always treated me well.
e Werkstatt | Mein Auto ist in der *Werkstatt*. | My car is at the garage.
s Metall | Der Stuhl ist aus *Metall*. | The chair is made of metal.
lächerlich | Mach dich nicht *lächerlich*! | Don't be ridiculous!
danken für | Ich *danke* dir *für* alles. | Thank you for everything.
r Schnuller | Ohne *Schnuller* schläft das Baby nicht ein. | The baby won't fall asleep without the dummy.
einfarbig | Ich trage lieber *einfarbige* Kleidung. | I prefer to wear plain clothes.
nachsehen | Ich *sehe* kurz im Keller nach. | I'll have a quick look in the cellar.
s Opfer | Das *Opfer* konnte den Täter beschreiben. | The victim was able to describe the culprit.
vegetarisch | Haben Sie auch etwas *Vegetarisches*? | Do you have anything vegetarian as well?
e Haferflocke | Morgens esse ich *Haferflocken* mit Milch. | In the morning I eat oats with milk.
r Becher | Ein *Becher* Joghurt reicht mir. | One pot of yoghurt is enough for me.
erwischen | Ich hab den Bus gerade noch *erwischt*. | I just managed to catch the bus.
vor allem | Ich mag *vor allem* die Musik. | Above all I like the music.
e Stille | Ich genieße die *Stille* am Morgen. | I enjoy the stillness in the morning.
e Einwanderung | Alle reden über *Einwanderung*. | Everyone is talking about immigration.
r Ausdruck | Diesen *Ausdruck* kenne ich nicht. | I don't know this expression.
r Verlust | Der *Verlust* tut immer noch weh. | The loss still hurts.
aufklappen | Er hat seinen Laptop *aufgeklappt*. | He opened his laptop.
s Küken | Die *Küken* sind heute aus dem Ei gekommen. | The chicks hatched today.
r Verkehr | Der *Verkehr* war heute furchtbar. | The traffic was terrible today.
r Test | Morgen schreiben wir einen *Test*. | We have a test tomorrow.
kräftig | Er hat *kräftige* Arme. | He has strong arms.
s Nummernschild | Hast du dir das *Nummernschild* gemerkt? | Did you remember the number plate?
unauffällig | Benimm dich ganz *unauffällig*! | Act completely natural!
bei schönem Wetter | *Bei schönem Wetter* essen wir draußen. | In good weather we eat outside.
lose | An der Jacke ist ein Knopf *lose*. | A button on the jacket is loose.
geschieden | Meine Eltern sind *geschieden*. | My parents are divorced.
guten Rutsch | *Guten Rutsch* und bis nächstes Jahr! | Happy New Year and see you next year!
von Anfang an | Ich mochte dich *von Anfang an*. | I liked you from the start.
impfen | Hast du dich *impfen* lassen? | Did you get vaccinated?
e Baustelle | Wegen der *Baustelle* gibt es Stau. | There's a traffic jam because of the building site.
s Nudelholz | Ohne *Nudelholz* nehme ich eine Flasche. | Without a rolling pin I use a bottle.
herzlich | *Herzlichen* Dank für die Einladung! | Many thanks for the invitation!
e Stimmung | Die *Stimmung* auf der Party war super. | The atmosphere at the party was great.
e Wartenummer | Ich hab die *Wartenummer* achtzig. | I have queue number eighty.
r Kalendereintrag | Ich hab dir einen *Kalendereintrag* geschickt. | I sent you a calendar entry.
e Ernte | Die *Ernte* war dieses Jahr schlecht. | The harvest was bad this year.
existieren | Die Firma *existiert* nicht mehr. | The company doesn't exist any more.
modisch | Sie ist immer *modisch* angezogen. | She's always fashionably dressed.
umdrehen | Jetzt musst du den Pfannkuchen *umdrehen*. | Now you have to turn the pancake over.
sich anschnallen | Bitte *anschnallen*, es geht los! | Fasten your seat belts, here we go!
schütteln | Vor dem Öffnen gut *schütteln*. | Shake well before opening.
r Stapel | Auf meinem Tisch liegt ein *Stapel* Bücher. | There's a stack of books on my table.
r Zuschauer | Die *Zuschauer* klatschen begeistert. | The spectators are clapping enthusiastically.
e Behauptung | Das ist nur eine *Behauptung*, kein Beweis. | That's just a claim, not proof.
e Kundschaft | Der Laden hat eine treue *Kundschaft*. | The shop has a loyal clientele.
auflösen | Die Tablette in Wasser *auflösen*. | Dissolve the tablet in water.
schnarchen | Mein Mann *schnarcht* jede Nacht. | My husband snores every night.
untertauchen | Traust du dich, ganz *unterzutauchen*? | Do you dare to go right under?
r Mieter | Die neuen *Mieter* sind sehr nett. | The new tenants are very nice.
r Welpe | Der *Welpe* hat meine Schuhe zerkaut. | The puppy chewed up my shoes.
e Entfernung | Aus dieser *Entfernung* sehe ich nichts. | I can't see anything from this distance.
in Frage kommen | Das würde für mich nie *in Frage kommen*. | That would never be an option for me.
vegan | Der Kuchen ist *vegan* und trotzdem lecker. | The cake is vegan and still delicious.
e Mahlzeit | Das Frühstück ist meine liebste *Mahlzeit*. | Breakfast is my favourite meal.
mollig | Als Baby war ich richtig *mollig*. | As a baby I was really plump.
r Januar | Im *Januar* ist es hier am kältesten. | It's coldest here in January.
merkbar | Der Unterschied ist kaum *merkbar*. | The difference is barely noticeable.
s Treibhausgas | Auch Kühe erzeugen *Treibhausgase*. | Cows produce greenhouse gases too.
r Mord | In dem Krimi geht es um einen *Mord*. | The crime novel is about a murder.
fragen nach | Er hat *nach* dir *gefragt*. | He asked about you.
s Fläschchen | Das Baby will sein *Fläschchen*. | The baby wants its bottle.
bedeutend | Sie war eine *bedeutende* Künstlerin. | She was an important artist.
r Kunststoff | Die Flasche ist aus *Kunststoff*. | The bottle is made of plastic.
e Auswanderung | Er denkt schon lange über *Auswanderung* nach. | He's been thinking about emigrating for a long time.
e Aufmerksamkeit | Vielen Dank für Ihre *Aufmerksamkeit*. | Thank you for your attention.
wohingegen | Sie ist laut, *wohingegen* er kaum spricht. | She's loud, whereas he hardly speaks.
r Austausch | Durch den *Austausch* hat sie viel gelernt. | She learned a lot through the exchange.
anprobieren | Möchten Sie die Hose *anprobieren*? | Would you like to try on the trousers?
verwitwet | Sie ist seit zwei Jahren *verwitwet*. | She's been widowed for two years.
den ganzen Tag | Es hat *den ganzen Tag* geregnet. | It rained all day.
operieren | Das Knie muss *operiert* werden. | The knee has to be operated on.
s Lager | Ich schau mal im *Lager* nach. | I'll have a look in the warehouse.
r Umsatz | Der *Umsatz* ist im Dezember am höchsten. | Turnover is highest in December.
hilfsbereit | Unsere Nachbarn sind sehr *hilfsbereit*. | Our neighbours are very helpful.
kraulen | Die Katze will am Kopf *gekrault* werden. | The cat wants its head scratched.
ängstlich | Der kleine Hund ist sehr *ängstlich*. | The little dog is very anxious.
e Überweisung | Die *Überweisung* dauert einen Tag. | The bank transfer takes one day.
s Vorstellungsgespräch | Morgen hab ich ein *Vorstellungsgespräch*. | I have a job interview tomorrow.
r Acker | Der Bauer fährt über den *Acker*. | The farmer is driving across the field.
e Wärmflasche | Mit *Wärmflasche* schläft es sich besser. | You sleep better with a hot-water bottle.
aufnehmen | Ich hab das Lied mit dem Handy *aufgenommen*. | I recorded the song on my phone.
e Hausarbeit | Wir teilen uns die *Hausarbeit*. | We share the housework.
s Haustier | Haben Sie ein *Haustier*? | Do you have a pet?
abbiegen | An der Ampel musst du links *abbiegen*. | You have to turn left at the lights.
s Benzin | Das *Benzin* wird immer teurer. | Petrol is getting more and more expensive.
e Größenordnung | In welcher *Größenordnung* liegt der Preis? | What order of magnitude is the price?
e Verständigung | Die *Verständigung* klappt auch ohne Worte. | Communication works even without words.
r Februar | Im *Februar* fahren wir in den Schnee. | In February we're off to the snow.
anstoßen | Lasst uns auf euch *anstoßen*! | Let's drink to you!
kneten | Den Teig zehn Minuten *kneten*. | Knead the dough for ten minutes.
e Szene | In der letzten *Szene* musste ich weinen. | I had to cry at the last scene.
murmeln | Was hast du da *gemurmelt*? | What did you just mumble?
muskulös | Er ist nicht dick, sondern *muskulös*. | He's not fat, he's muscular.
anhaben | Was soll ich morgen *anhaben*? | What should I wear tomorrow?
vorbeigehen | Ich *gehe* jeden Tag an dem Haus vorbei. | I walk past the house every day.
alkoholfrei | Ein *alkoholfreies* Bier, bitte. | An alcohol-free beer, please.
s Lebensmittel | *Lebensmittel* wirft man nicht weg. | You don't throw food away.
aufteilen | Wir können uns die Arbeit *aufteilen*. | We can split up the work.
verwandt | Seid ihr miteinander *verwandt*? | Are you related to each other?
seit Jahren | Wir kennen uns schon *seit Jahren*. | We've known each other for years.
bluten | Du *blutest* ja am Knie! | Your knee is bleeding!
r Torwart | Der *Torwart* hat den Ball gehalten! | The goalkeeper saved the ball!
e Wäsche | Machst du heute die *Wäsche*? | Are you doing the laundry today?
s Profilbild | Dein neues *Profilbild* ist schön. | Your new profile picture is lovely.
überqueren | Schau nach links, bevor du die Straße *überquerst*. | Look left before you cross the street.
unterrichten | Sie *unterrichtet* Musik an einer Schule. | She teaches music at a school.
r Mörder | Der *Mörder* ist am Ende immer der Gärtner. | In the end the murderer is always the gardener.
humorvoll | Er erzählt sehr *humorvoll*. | He tells stories with a lot of humour.
begeistert | Alle waren *begeistert* von ihrem Vortrag. | Everyone was thrilled with her talk.
r Geldautomat | Wo ist der nächste *Geldautomat*? | Where is the nearest cash machine?
r Lebenslauf | Schick uns bitte deinen *Lebenslauf*. | Please send us your CV.
r Bauernhof | In den Ferien waren wir auf einem *Bauernhof*. | We were on a farm in the holidays.
altmodisch | Der Name klingt etwas *altmodisch*. | The name sounds a bit old-fashioned.
abgefuckt | Das ganze Haus sah *abgefuckt* aus. | The whole house looked wrecked.
e Integration | Die Sprache hilft bei der *Integration*. | The language helps with integration.
e Vorstellungskraft | Kinder haben viel *Vorstellungskraft*. | Children have a lot of imagination.
als ob | Er tut so, *als ob* er schläft. | He's acting as if he's asleep.
r Auszug | Beim *Auszug* müssen die Wände weiß sein. | When you move out the walls have to be white.
in Ordnung bringen | Ich muss das wieder *in Ordnung bringen*. | I have to put that right again.
r März | Im *März* blühen die ersten Blumen. | The first flowers bloom in March.
e Einnahme | Die *Einnahmen* gehen an die Schule. | The takings go to the school.
sich anmelden | Du musst dich online *anmelden*. | You have to register online.
kneifen | *Kneif* mich, ich glaub, ich träume! | Pinch me, I think I'm dreaming!
e Dürre | Wegen der *Dürre* fehlt überall Wasser. | There's a lack of water everywhere because of the drought.
gehören zu | Du *gehörst zu* unserer Familie. | You are part of our family.
e Wiege | Das Baby schläft in der *Wiege*. | The baby is sleeping in the cradle.
gehorchen | Der Hund *gehorcht* nur ihr. | The dog only obeys her.
e Begründung | Er sagte Nein, ohne *Begründung*. | He said no without giving a reason.
r Ansprechpartner | Wer ist hier mein *Ansprechpartner*? | Who is my contact person here?
sich schminken | Ich muss mich noch *schminken*. | I still have to put my make-up on.
vorhaben | Hast du heute schon was *vor*? | Have you got plans for today?
s Plastik | Wir kaufen kein *Plastik* mehr. | We don't buy plastic any more.
blond | Als Kind war ich *blond*. | I was blond as a child.
Digga | *Digga*, was machst du da? | Bro, what are you doing?
r Durchschnitt | Im *Durchschnitt* schlafe ich sieben Stunden. | On average I sleep seven hours.
s Schweigen | Nach der Frage herrschte *Schweigen*. | There was silence after the question.
r Liegestuhl | Im *Liegestuhl* lese ich am liebsten. | I like reading best in a deckchair.
r Staub | Unter dem Bett liegt viel *Staub*. | There's a lot of dust under the bed.
s Fell | Das *Fell* von der Katze ist so weich. | The cat's fur is so soft.
um die Ecke | Der Bäcker ist gleich *um die Ecke*. | The baker's is just round the corner.
beibringen | Kannst du mir das *beibringen*? | Can you teach me that?
erwachsen | Meine Kinder sind schon *erwachsen*. | My children are already grown up.
eines Tages | *Eines Tages* stand er einfach vor der Tür. | One day he was just standing at the door.
heilen | Die Wunde *heilt* gut. | The wound is healing well.
e Kohle | Ich hab diesen Monat keine *Kohle* mehr. | I've got no money left this month.
r Untertitel | Ich schaue Filme mit deutschen *Untertiteln*. | I watch films with German subtitles.
schnorcheln | Hier kann man super *schnorcheln*. | You can snorkel brilliantly here.
nackt | Er ist *nackt* ins Wasser gesprungen! | He jumped into the water naked!
reservieren | Ich möchte einen Tisch *reservieren*. | I'd like to reserve a table.
e Konserve | Im Keller stehen noch *Konserven*. | There are still some tins of food in the cellar.
r Diesel | Achtung, das Auto braucht *Diesel*! | Careful, the car takes diesel!
bemerkenswert | Das ist wirklich *bemerkenswert*. | That is really remarkable.
genügen | Eine kurze Nachricht *genügt*. | A short message is enough.
schmücken | Heute *schmücken* wir den Baum. | Today we're decorating the tree.
bestreuen | Den Kuchen mit Zucker *bestreuen*. | Sprinkle the cake with sugar.
eig | was machst du *eig* heute? | what are you actually doing today?
besorgt | Mama klang am Telefon *besorgt*. | Mum sounded worried on the phone.
e Kreditkarte | Kann ich mit *Kreditkarte* zahlen? | Can I pay by credit card?
s Anschreiben | Das *Anschreiben* muss kurz sein. | The cover letter has to be short.
r Traktor | Vor uns fährt ein *Traktor*. | There's a tractor driving in front of us.
ausgleichen | Sport *gleicht* den Stress aus. | Exercise balances out the stress.
r Einbruch | Gestern gab es im Haus einen *Einbruch*. | There was a burglary in the building yesterday.
sich rasieren | Er *rasiert* sich nur am Sonntag. | He only shaves on Sundays.
vorlesen | Kannst du mir eine Geschichte *vorlesen*? | Can you read me a story?
zumindest | *Zumindest* hat er sich entschuldigt. | At least he apologised.
e Herkunft | Die *Herkunft* spielt keine Rolle. | Where you come from doesn't matter.
r Verstand | Hast du den *Verstand* verloren? | Have you lost your mind?
braunhaarig | Meine Schwester ist *braunhaarig*, ich bin blond. | My sister is brown-haired, I'm blond.
r Schmutz | An den Schuhen klebt noch *Schmutz*. | There's still dirt on the shoes.
r Flügel | Der Vogel hat einen verletzten *Flügel*. | The bird has an injured wing.
rechnen | Kannst du gut *rechnen*? | Are you good at sums?
r Stürmer | Der *Stürmer* hat zwei Tore geschossen. | The striker scored two goals.
geschehen | Es ist einfach so *geschehen*. | It just happened like that.
normal | Das ist doch ganz *normal*. | That's completely normal.
e Investition | Ein gutes Bett ist eine gute *Investition*. | A good bed is a good investment.
stottern | Wenn er nervös ist, *stottert* er. | He stutters when he's nervous.
minderjährig | Sie ist noch *minderjährig*. | She's still underage.
heutzutage | *Heutzutage* hat jeder ein Handy. | Nowadays everyone has a mobile.
sich erkälten | Ich hab mich im Regen *erkältet*. | I caught a cold in the rain.
e Schicht | Meine *Schicht* fängt um sechs an. | My shift starts at six.
moin | *Moin*, alles klar bei dir? | Hey, everything all right with you?
Bescheid wissen | Ich will nur *Bescheid wissen*. | I just want to know what's going on.
e Anzahl | Die *Anzahl* der Plätze ist begrenzt. | The number of places is limited.
s Stichwort | Pause? Das ist mein *Stichwort*! | Break? That's my cue!
glauben an | Ich *glaube an* dich. | I believe in you.
r Spielkamerad | Der Hund ist ihr bester *Spielkamerad*. | The dog is her best playmate.
ausnutzen | Lass dich nicht *ausnutzen*! | Don't let yourself be exploited!
e Überschwemmung | Nach dem Regen gab es *Überschwemmungen*. | There was flooding after the rain.
beständig | Das Wetter bleibt *beständig*. | The weather is staying settled.
sich kämmen | Hast du dich heute schon *gekämmt*? | Have you combed your hair today?
vorkommen | So was kann *vorkommen*. | These things can happen.
e Leinwand | Im Kino ist die *Leinwand* riesig. | The screen at the cinema is huge.
einschenken | Darf ich dir noch Wein *einschenken*? | May I pour you some more wine?
e Dose | In der *Dose* sind noch Kekse. | There are still biscuits in the tin.
launisch | Ohne Schlaf bin ich *launisch*. | I'm moody without sleep.
dankbar | Ich bin dir sehr *dankbar*. | I'm very grateful to you.
r Kredit | Für das Haus haben sie einen *Kredit* aufgenommen. | They took out a loan for the house.
s Praktikum | Im Sommer mache ich ein *Praktikum*. | I'm doing an internship in the summer.
s Getreide | Aus *Getreide* macht man Mehl. | Flour is made from grain.
r Beton | Der Boden ist aus *Beton*. | The floor is made of concrete.
e Hängematte | Ich liege den ganzen Tag in der *Hängematte*. | I lie in the hammock all day.
traumhaft | Der Strand war *traumhaft*. | The beach was like a dream.
r Lappen | Gib mir mal einen nassen *Lappen*. | Pass me a wet cloth.
r Schwanz | Der Hund wedelt mit dem *Schwanz*. | The dog is wagging its tail.
in der Nähe | Gibt es hier *in der Nähe* einen Supermarkt? | Is there a supermarket nearby?
buchstabieren | Können Sie das bitte *buchstabieren*? | Can you spell that, please?
notwendig | Ist das wirklich *notwendig*? | Is that really necessary?
gn8 | bin müde, *gn8*! | I'm tired, gn!
lockig | Er hat *lockige* Haare. | He has curly hair.
sich abmelden | Ich muss mich beim Amt noch *abmelden*. | I still have to deregister at the office.
tasten | Im Dunkeln *taste* ich nach dem Licht. | I feel around for the light in the dark.
r Tank | Der *Tank* ist fast leer. | The tank is almost empty.
r Einbrecher | Der *Einbrecher* kam durch das Fenster. | The burglar came in through the window.
r Kompromiss | Können wir einen *Kompromiss* finden? | Can we find a compromise?
e Zielsetzung | Mit klarer *Zielsetzung* lernt man schneller. | You learn faster with a clear objective.
zusätzlich | Das kostet *zusätzlich* fünf Euro. | That costs an extra five euros.
ausschließen | Das kann ich nicht *ausschließen*. | I can't rule that out.
auspacken | Darf ich das Geschenk jetzt *auspacken*? | Can I unwrap the present now?
sich verletzen | Hast du dich *verletzt*? | Have you hurt yourself?
e Überstunde | Diese Woche hab ich zehn *Überstunden* gemacht. | I did ten hours of overtime this week.
verzieren | Wir *verzieren* die Torte mit Erdbeeren. | We're decorating the cake with strawberries.
e Religion | Über *Religion* streiten sie oft. | They often argue about religion.
e Vernunft | Hör doch auf die *Vernunft*! | Listen to reason!
r Beitrag | Jeder kann einen *Beitrag* leisten. | Everyone can make a contribution.
sich die Zähne putzen | Ich muss mir noch *die Zähne putzen*. | I still have to brush my teeth.
wegwerfen | Nicht *wegwerfen*, das brauche ich noch! | Don't throw it away, I still need it!
e Aktie | Die *Aktien* sind heute gefallen. | The shares fell today.
r Entwurf | Das ist nur ein erster *Entwurf*. | It's only a first draft.
r Schwamm | Mit dem *Schwamm* geht der Fleck weg. | The stain comes off with the sponge.
e Pfote | Gib *Pfote*! Braver Hund! | Give me your paw! Good dog!
entlang | Geh einfach die Straße *entlang*. | Just go along the street.
perfekt | Niemand ist *perfekt*. | Nobody is perfect.
dauerhaft | Das ist keine *dauerhafte* Lösung. | That's not a permanent solution.
s Spielfeld | Ein Hund ist auf das *Spielfeld* gelaufen. | A dog ran onto the pitch.
leidenschaftlich | Sie tanzt *leidenschaftlich* gern. | She's passionate about dancing.
deprimiert | Nach dem Anruf war er völlig *deprimiert*. | He was completely depressed after the call.
p Zinsen | Bei der Bank bekommt man kaum *Zinsen*. | You hardly get any interest at the bank.
s Heu | Die Pferde fressen *Heu*. | The horses are eating hay.
s Schnitzel | Einmal *Schnitzel* mit Pommes, bitte. | One schnitzel with chips, please.
e Packung | In der *Packung* war nur noch ein Keks. | There was only one biscuit left in the packet.
schlafwandeln | Als Kind bin ich oft *geschlafwandelt*. | I often sleepwalked as a child.
surfen | Auf Hawaii will ich *surfen* lernen. | I want to learn to surf in Hawaii.
Rücksicht nehmen auf | Bitte *nehmt Rücksicht auf* die Nachbarn. | Please be considerate of the neighbours.
informieren | Wir *informieren* Sie, sobald es fertig ist. | We'll inform you as soon as it's ready.
glatthaarig | Beide Eltern sind *glatthaarig*, das Kind hat Locken. | Both parents have straight hair, the child has curls.
aussetzen | Wer *setzt* denn einen Hund an der Straße *aus*? | Who abandons a dog by the road?
lachen über | Wir *lachen* heute noch *über* den Urlaub. | We still laugh about that holiday today.
s Rätsel | Sein Verhalten ist mir ein *Rätsel*. | His behaviour is a mystery to me.
erziehen | Sie hat drei Kinder allein *erzogen*. | She raised three children on her own.
im Voraus | Vielen Dank *im Voraus*! | Many thanks in advance!
sich übergeben | Ihm ist so schlecht, er muss sich *übergeben*. | He feels so sick he has to vomit.
r Lohn | Der *Lohn* kommt am Ende des Monats. | The wages come at the end of the month.
r Waldbrand | Der *Waldbrand* ist endlich unter Kontrolle. | The forest fire is finally under control.
föhnen | Ich muss mir noch die Haare *föhnen*. | I still have to blow-dry my hair.
weglaufen | Bitte nicht *weglaufen*! | Please don't run away!
schluchzen | Sie hat vor Freude *geschluchzt*. | She sobbed with joy.
persönlich | Das ist nichts *Persönliches*. | It's nothing personal.
r Mülleimer | Der *Mülleimer* ist voll, bringst du ihn raus? | The bin is full, will you take it out?
s Nest | Im Baum ist ein *Nest* mit vier Eiern. | There's a nest with four eggs in the tree.
zu Fuß | *Zu Fuß* sind es nur zehn Minuten. | It's only ten minutes on foot.
r Raub | Nach dem *Raub* kam sofort die Polizei. | The police came straight away after the robbery.
auswärts | Heute Abend essen wir *auswärts*. | We're eating out tonight.
r Gartenschlauch | Die Kinder spielen mit dem *Gartenschlauch*. | The children are playing with the garden hose.
r Ziegel | Bei dem Sturm sind *Ziegel* vom Dach gefallen. | Tiles fell off the roof in the storm.
kämpfen | Er musste um sein Leben *kämpfen*. | He had to fight for his life.
r Glaube | Der *Glaube* hat ihr Kraft gegeben. | Her faith gave her strength.
r Wille | Wo ein *Wille* ist, ist auch ein Weg. | Where there's a will, there's a way.
je ... desto | *Je* früher, *desto* besser. | The sooner, the better.
ausstatten | Die Küche ist gut *ausgestattet*. | The kitchen is well equipped.
r Lkw | Der *Lkw* passt nicht unter die Brücke. | The lorry doesn't fit under the bridge.
eindeutig | Die Antwort war *eindeutig* Nein. | The answer was clearly no.
formulieren | Wie soll ich das höflich *formulieren*? | How can I phrase that politely?
schmelzen lassen | Die Butter langsam *schmelzen lassen*. | Let the butter melt slowly.
naiv | War ich wirklich so *naiv*? | Was I really that naive?
erleichtert | Ich bin so *erleichtert*! | I'm so relieved!
e Ersparnis | Ihre ganzen *Ersparnisse* sind weg. | All her savings are gone.
e Weiterbildung | Die Firma bezahlt mir eine *Weiterbildung*. | The company is paying for further training for me.
iwie | bin *iwie* voll müde heute | I'm somehow really tired today
s Stroh | Die Kuh liegt im *Stroh*. | The cow is lying in the straw.
e Börse | Er hat an der *Börse* viel Geld verloren. | He lost a lot of money on the stock exchange.
blass | Du bist ganz *blass*, geht's dir gut? | You're really pale, are you OK?
e Bratwurst | Eine *Bratwurst* mit Senf, bitte. | A fried sausage with mustard, please.
zu eng | Die Schuhe sind mir *zu eng*. | The shoes are too tight for me.
adoptieren | Sie haben ein kleines Mädchen *adoptiert*. | They adopted a little girl.
auf Dauer | *Auf Dauer* ist das zu teuer. | In the long run that's too expensive.
sich erholen | Hast du dich im Urlaub gut *erholt*? | Did you have a good rest on holiday?
e Rente | Noch zwei Jahre bis zur *Rente*! | Only two more years until retirement!
kontrollieren | Der Mann *kontrolliert* die Tickets. | The man is checking the tickets.
praktisch | Die Tasche ist nicht schön, aber *praktisch*. | The bag isn't pretty, but it's practical.
e Flöte | Meine Tochter lernt *Flöte*. | My daughter is learning the flute.
s Waschmittel | Zu viel *Waschmittel* ist nicht gut. | Too much detergent isn't good.
r Stall | Die Kühe sind schon im *Stall*. | The cows are already in the barn.
sich bedanken | Ich wollte mich nur *bedanken*. | I just wanted to say thank you.
zeigen auf | Das Kind *zeigt auf* den Hund. | The child is pointing at the dog.
e Einigung | Nach langer Zeit gab es eine *Einigung*. | After a long time an agreement was reached.
r Zeitdruck | Unter *Zeitdruck* mache ich Fehler. | I make mistakes under time pressure.
r Elfmeter | *Elfmeter*! Das war doch ein Foul! | Penalty! That was a foul!
Abschied nehmen | Es ist Zeit, *Abschied* zu *nehmen*. | It's time to say goodbye.
leiden unter | Viele *leiden unter* der Hitze. | Many people suffer from the heat.
e Hexe | Im Märchen wohnt die *Hexe* im Wald. | In the fairy tale the witch lives in the forest.
r September | Im *September* fängt die Schule wieder an. | School starts again in September.
r Betrug | Das ist doch *Betrug*! | That's fraud!
kürzen | Der Text ist zu lang, bitte *kürzen*. | The text is too long, please shorten it.
daheim | Bist du schon *daheim*? | Are you home yet?
r Status | Dein *Status* ist seit Jahren der gleiche. | Your status has been the same for years.
einheitlich | Es gibt keine *einheitliche* Regel. | There's no uniform rule.
weitergehen | So kann es nicht *weitergehen*. | It can't go on like this.
e Abholzung | Durch die *Abholzung* verlieren Tiere ihr Zuhause. | Animals lose their homes through deforestation.
gebräunt | Sie kam *gebräunt* aus dem Urlaub zurück. | She came back from her holiday tanned.
unpraktisch | Weiße Schuhe sind im Winter *unpraktisch*. | White shoes are impractical in winter.
offenherzig | Er redet sehr *offenherzig* über alles. | He talks very openly about everything.
klappen | Hat alles *geklappt*? | Did everything work out?
erschöpft | Nach dem Umzug waren wir total *erschöpft*. | We were totally exhausted after the move.
s Einkommen | Die Hälfte vom *Einkommen* geht für die Miete drauf. | Half of the income goes on rent.
e Beförderung | Glückwunsch zur *Beförderung*! | Congratulations on your promotion!
r Busch | Im *Busch* sitzt ein kleiner Vogel. | A little bird is sitting in the bush.
abgespaced | Die Musik ist total *abgespaced*. | The music is totally spaced out.
benachrichtigen | Bitte *benachrichtigen* Sie meine Familie. | Please notify my family.
e Obdachlosigkeit | In großen Städten ist *Obdachlosigkeit* ein Problem. | Homelessness is a problem in big cities.
s Gewissen | Ich hab ein schlechtes *Gewissen*. | I have a guilty conscience.
nicht nur ... sondern auch | Er ist *nicht nur* nett, *sondern auch* lustig. | He's not only nice but also funny.
e Beschreibung | Die *Beschreibung* passt genau auf ihn. | The description fits him exactly.
r Wäscheständer | Der *Wäscheständer* steht mitten im Wohnzimmer. | The clothes rack is in the middle of the living room.
e Leine | Hunde müssen hier an die *Leine*. | Dogs must be on a lead here.
korrigieren | *Korrigier* mich bitte, wenn ich Fehler mache. | Please correct me when I make mistakes.
massieren | Kannst du mir den Rücken *massieren*? | Can you massage my back?
e Braut | Die *Braut* kommt zwanzig Minuten zu spät. | The bride is twenty minutes late.
erkältet | Ich bin schon wieder *erkältet*. | I've got a cold again.
r Rasenmäher | Sonntags darf man keinen *Rasenmäher* benutzen. | You're not allowed to use a lawnmower on Sundays.
beitragen | Was kann ich dazu *beitragen*? | What can I contribute to it?
e Currywurst | In Berlin musst du eine *Currywurst* essen. | You have to eat a currywurst in Berlin.
s Stückchen | Nur noch ein kleines *Stückchen*! | Just one more little piece!
s Eisen | Das Tor ist aus *Eisen*. | The gate is made of iron.
r Handel | Der *Handel* mit China wächst. | Trade with China is growing.
leeren | Wer *leert* heute den Briefkasten? | Who's emptying the letterbox today?
durchschlafen | Das Baby hat zum ersten Mal *durchgeschlafen*. | The baby slept through for the first time.
kd | *kd*, mach ich gern | no prob, happy to
sonnenverbrannt | Sein Rücken ist völlig *sonnenverbrannt*. | His back is completely sunburnt.
s Motorrad | Mama hat Angst, wenn ich *Motorrad* fahre. | Mum is scared when I ride a motorbike.
abkühlen | Der Kuchen muss erst *abkühlen*. | The cake has to cool down first.
e Trompete | Der Nachbar übt jeden Abend *Trompete*. | The neighbour practises the trumpet every evening.
brüllen | Du musst nicht so *brüllen*! | You don't have to yell like that!
preiswert | Das Essen ist gut und *preiswert*. | The food is good and inexpensive.
elegant | Du siehst heute aber *elegant* aus! | You look elegant today!
zudecken | *Deck* dich gut zu, es wird kalt. | Cover yourself up well, it's getting cold.
e Unordnung | In dieser *Unordnung* finde ich nichts. | I can't find anything in this mess.
r Zoo | Die Kinder wollen in den *Zoo*. | The children want to go to the zoo.
sich auskennen | *Kennst* du dich hier aus? | Do you know your way around here?
eingreifen | Die Polizei musste *eingreifen*. | The police had to intervene.
einseitig | Der Artikel ist sehr *einseitig*. | The article is very one-sided.
verdammt | *Verdammt*, ich hab den Bus verpasst! | Damn it, I missed the bus!
optimistisch | Ich bin da ganz *optimistisch*. | I'm quite optimistic about it.
erschrocken | Sie sah mich *erschrocken* an. | She looked at me, startled.
e Ausgabe | Wir müssen unsere *Ausgaben* senken. | We have to cut our expenses.
e Gehaltserhöhung | Ich hab um eine *Gehaltserhöhung* gebeten. | I asked for a pay rise.
e Knete | Die Kinder spielen mit *Knete*. | The children are playing with play dough.
e Hecke | Der Ball ist hinter der *Hecke*. | The ball is behind the hedge.
r Bräutigam | Der *Bräutigam* ist nervöser als die Braut. | The groom is more nervous than the bride.
allergisch | Ich bin *allergisch* gegen Katzen. | I'm allergic to cats.
einstellen | Die Firma *stellt* gerade neue Leute ein. | The company is hiring new people.
e Geisel | Alle *Geiseln* sind wieder frei. | All the hostages are free again.
irgendwohin | Lass uns *irgendwohin* ans Meer fahren. | Let's go somewhere by the sea.
e Halbzeit | Bis zur *Halbzeit* gab es kein Tor. | There was no goal before half-time.
mitteilen | Ich muss Ihnen etwas *mitteilen*. | I have to tell you something.
Platz nehmen | Bitte *nehmen* Sie *Platz*! | Please take a seat!
nachdenken über | Ich muss *über* das Angebot *nachdenken*. | I have to think about the offer.
e Wohnungsnot | In München ist die *Wohnungsnot* groß. | There's a serious housing shortage in Munich.
e Beteiligung | Danke für Ihre *Beteiligung*. | Thank you for taking part.
r November | Der *November* ist mir zu grau. | November is too grey for me.
p Pommes | Einmal *Pommes* mit Mayo, bitte. | One portion of chips with mayo, please.
regelmäßig | Machst du *regelmäßig* Sport? | Do you exercise regularly?
iwas | muss noch *iwas* essen | still need to eat something
sich verabschieden | Ich wollte mich noch *verabschieden*. | I wanted to say goodbye.
sich bücken | Mit dem Rücken kann ich mich nicht *bücken*. | I can't bend down with my back.
e Bürste | In der *Bürste* sind viele Haare. | There's a lot of hair in the brush.
zurückgehen | Ich *gehe* nie wieder dahin zurück. | I'm never going back there.
e Uneinigkeit | Über den Preis herrscht *Uneinigkeit*. | There's disagreement about the price.
e Vereinbarung | Wir haben doch eine *Vereinbarung*. | We have an agreement, don't we?
r Abfall | *Abfall* bitte nicht auf den Boden werfen. | Please don't throw waste on the ground.
staubsaugen | Ich muss heute noch *staubsaugen*. | I still have to vacuum today.
r Tourist | Im Sommer ist die Stadt voller *Touristen*. | In summer the city is full of tourists.
durchfallen | Er ist schon zweimal *durchgefallen*. | He has already failed twice.
einführen | Die Schule will neue Regeln *einführen*. | The school wants to introduce new rules.
s Vogelhaus | Im *Vogelhaus* sitzen drei Vögel. | There are three birds in the birdhouse.
r Chor | Montags singe ich im *Chor*. | On Mondays I sing in the choir.
r Stahl | Die Brücke ist aus *Stahl*. | The bridge is made of steel.
sich verkleiden | Als was *verkleidest* du dich? | What are you dressing up as?
r Augenblick | Einen *Augenblick*, bitte. | One moment, please.
schwindlig | Mir ist auf einmal *schwindlig*. | I suddenly feel dizzy.
naschhaft | Ich bin leider sehr *naschhaft*. | Unfortunately I have a very sweet tooth.
r Roller | Er fährt mit dem *Roller* zur Schule. | He rides his scooter to school.
erforderlich | Eine Anmeldung ist nicht *erforderlich*. | No registration is required.
pessimistisch | Sei doch nicht so *pessimistisch*! | Don't be so pessimistic!
fassungslos | Ich bin einfach *fassungslos*. | I'm simply stunned.
r Betrag | Bitte überweisen Sie den *Betrag* bis Freitag. | Please transfer the amount by Friday.
r Betriebsrat | Der *Betriebsrat* hilft dir bei dem Problem. | The works council will help you with the problem.
s Moos | Auf dem Stein wächst *Moos*. | Moss is growing on the stone.
r Dezember | Im *Dezember* wird es um vier dunkel. | In December it gets dark at four.
r Kamm | Hast du mal einen *Kamm* für mich? | Have you got a comb for me?
zurückrufen | Kann ich dich gleich *zurückrufen*? | Can I call you back in a minute?
r Follower | Sie hat über tausend *Follower*. | She has more than a thousand followers.
e Waffe | Die *Waffe* hat man nie gefunden. | The weapon was never found.
nirgends | Ich finde meine Brille *nirgends*. | I can't find my glasses anywhere.
einhalten | Bitte die Regeln *einhalten*. | Please keep to the rules.
bügeln | Das Hemd muss ich noch *bügeln*. | I still have to iron the shirt.
miauen | Die Katze *miaut* vor der Tür. | The cat is miaowing outside the door.
e Sehenswürdigkeit | An einem Tag schafft man nicht alle *Sehenswürdigkeiten*. | You can't manage all the sights in one day.
auswendig lernen | Musst du das Gedicht *auswendig lernen*? | Do you have to learn the poem by heart?
nachhaken | Wenn er nicht antwortet, musst du *nachhaken*. | If he doesn't answer you have to follow up.
r Zwinker-Smiley | Mit *Zwinker-Smiley* klingt es netter. | It sounds nicer with a winking face.
r Liter | Trink zwei *Liter* Wasser am Tag. | Drink two litres of water a day.
kreischen | Die Kinder *kreischen* vor Freude. | The children are shrieking with joy.
e Digitalisierung | Die *Digitalisierung* der Schulen geht zu langsam. | The digitalisation of schools is going too slowly.
e Darstellung | Ihre *Darstellung* der Königin war großartig. | Her portrayal of the queen was wonderful.
kapieren | Ich *kapier* das einfach nicht. | I just don't get it.
vermieten | Wir *vermieten* ein Zimmer an Studenten. | We rent out a room to students.
r Pokal | Unser Team hat den *Pokal* gewonnen! | Our team won the cup!
Stellung nehmen zu | Der Minister wollte dazu nicht *Stellung nehmen*. | The minister didn't want to comment on it.
servus | *Servus*, bis morgen! | Bye, see you tomorrow!
ausgeschlafen | Endlich bin ich mal *ausgeschlafen*. | I'm finally well rested for once.
nasskalt | Bei dem *nasskalten* Wetter bleibe ich drin. | I'm staying in with this cold, wet weather.
suchen nach | Ich *suche nach* meinem Schlüssel. | I'm looking for my key.
r Drache | Im Märchen bewacht ein *Drache* das Gold. | In the fairy tale a dragon guards the gold.
arm | Der *arme* Kerl! | The poor guy!
schmerzhaft | War die Behandlung *schmerzhaft*? | Was the treatment painful?
r Vorrat | Wir haben einen *Vorrat* an Nudeln. | We have a supply of pasta.
asozial | Den Müll hier liegen lassen ist *asozial*. | Leaving rubbish here is antisocial.
r Komponist | Beethoven war ein großer *Komponist*. | Beethoven was a great composer.
e Zahnbürste | Ich hab meine *Zahnbürste* vergessen. | I forgot my toothbrush.
zusammenarbeiten | Wir haben schon oft *zusammengearbeitet*. | We've often worked together.
einladend | Das Café sieht *einladend* aus. | The café looks inviting.
fehlerhaft | Die Rechnung ist leider *fehlerhaft*. | Unfortunately the bill contains mistakes.
ordentlich | Sein Zimmer ist immer *ordentlich*. | His room is always tidy.
fröhlich | Sie ist immer so *fröhlich*. | She's always so cheerful.
e Währung | Welche *Währung* braucht man in Polen? | Which currency do you need in Poland?
e Probezeit | In der *Probezeit* kann ich schneller kündigen. | I can quit faster during the trial period.
s Unkraut | Im Garten wächst nur *Unkraut*. | Only weeds grow in the garden.
wischen | Ich muss noch den Boden *wischen*. | I still have to mop the floor.
e Führung | Die *Führung* durch das Schloss beginnt jetzt. | The tour of the castle starts now.
aufschreiben | Kannst du mir das *aufschreiben*? | Can you write that down for me?
e Mülltrennung | Die *Mülltrennung* ist hier eine Wissenschaft. | Sorting waste is a science here.
nutzen | Du musst deine Chance *nutzen*! | You have to use your chance!
r Grill | Leg noch zwei Würste auf den *Grill*. | Put two more sausages on the barbecue.
festlich | Der Saal ist *festlich* geschmückt. | The hall is festively decorated.
saftig | Der Kuchen ist richtig *saftig*. | The cake is really moist.
viereckig | Der Tisch ist *viereckig*, nicht rund. | The table is rectangular, not round.
ausrichten | Soll ich ihm etwas *ausrichten*? | Shall I give him a message?
reif | Die Bananen sind noch nicht *reif*. | The bananas aren't ripe yet.
rückwärts | Kannst du *rückwärts* einparken? | Can you park backwards?
r Helm | Ohne *Helm* fährst du nicht los! | You're not setting off without a helmet!
s Gold | Der Ring ist aus *Gold*. | The ring is made of gold.
sich strecken | Die Katze gähnt und *streckt* sich. | The cat yawns and stretches.
e Beute | Die Diebe haben ihre *Beute* im Wald versteckt. | The thieves hid their loot in the forest.
r Streitpunkt | Das Geld ist immer der *Streitpunkt*. | Money is always the point of contention.
e Vertretung | Wer macht die *Vertretung*, wenn du im Urlaub bist? | Who covers for you when you're on holiday?
r Braten | Sonntags gibt es bei Oma *Braten*. | There's a roast at grandma's on Sundays.
s Gramm | Zweihundert *Gramm* Käse, bitte. | Two hundred grams of cheese, please.
wiegen | Wie viel *wiegt* das Paket? | How much does the parcel weigh?
r Kalender | Ich schreibe es in den *Kalender*. | I'll write it in the calendar.
einleiten | Die Regierung will neue Schritte *einleiten*. | The government wants to initiate new steps.
e Zahnpasta | Die *Zahnpasta* ist schon wieder leer. | The toothpaste is empty again.
zusammenpassen | Die zwei *passen* gut zusammen. | Those two go well together.
e Einladung | Danke für die *Einladung*! | Thanks for the invitation!
e Sekunde | Warte, nur eine *Sekunde*! | Wait, just a second!
ansteckend | Lachen ist *ansteckend*. | Laughter is contagious.
ordnen | Ich muss erst meine Gedanken *ordnen*. | I have to sort out my thoughts first.
fegen | Kannst du bitte die Küche *fegen*? | Can you sweep the kitchen, please?
beißen | Keine Angst, der Hund *beißt* nicht. | Don't worry, the dog doesn't bite.
s Ticket | Ich hab zwei *Tickets* für das Konzert. | I have two tickets for the concert.
nachschlagen | Ich muss das Wort *nachschlagen*. | I have to look the word up.
e Globalisierung | Die *Globalisierung* hat zwei Seiten. | Globalisation has two sides.
e Eigenart | Jeder hat so seine *Eigenarten*. | Everyone has their quirks.
chaotisch | Bei uns ist es morgens immer *chaotisch*. | It's always chaotic at ours in the morning.
gerührt | Ich bin ganz *gerührt*, danke! | I'm really touched, thank you!
e Kaution | Die *Kaution* beträgt drei Monatsmieten. | The deposit is three months' rent.
r Urlaubsantrag | Hast du den *Urlaubsantrag* schon abgegeben? | Have you handed in the holiday request yet?
e Eiche | Die *Eiche* ist über hundert Jahre alt. | The oak is more than a hundred years old.
flexibel | Meine Arbeitszeiten sind *flexibel*. | My working hours are flexible.
s Publikum | Das *Publikum* wollte noch ein Lied. | The audience wanted one more song.
doof | Das ist echt *doof* gelaufen. | That went really stupidly.
r Hersteller | Fragen Sie bitte den *Hersteller*. | Please ask the manufacturer.
sanft | Sie hat eine *sanfte* Stimme. | She has a gentle voice.
teilnehmen an | Möchtest du *an* dem Kurs *teilnehmen*? | Would you like to take part in the course?
r Riese | Er ist ein *Riese*, neben ihm bin ich klein. | He's a giant, I'm small next to him.
Bezug nehmen auf | Ich *nehme Bezug auf* Ihr Schreiben vom Montag. | I refer to your letter of Monday.
e Medaille | Sie hat eine *Medaille* gewonnen. | She won a medal.
einsetzen | Wir müssen die Zeit klug *einsetzen*. | We have to use the time wisely.
s Jahrhundert | Das Haus ist aus dem letzten *Jahrhundert*. | The house is from the last century.
s Shampoo | Das *Shampoo* riecht nach Apfel. | The shampoo smells of apple.
abwarten | Wir müssen einfach *abwarten*. | We just have to wait and see.
stöhnen | Er *stöhnt* bei jeder Treppe. | He groans at every staircase.
ähneln | Du *ähnelst* deiner Mutter sehr. | You look a lot like your mother.
Wäsche waschen | Heute muss ich *Wäsche waschen*. | I have to do the laundry today.
stechen | Au, mich hat was *gestochen*! | Ow, something stung me!
r Eintritt | Der *Eintritt* ist für Kinder frei. | Admission is free for children.
unterstreichen | Bitte alle Verben *unterstreichen*. | Please underline all the verbs.
abmildern | Die Tabletten *mildern* die Schmerzen etwas ab. | The tablets ease the pain a little.
e Viertelstunde | Ich brauche noch eine *Viertelstunde*. | I need another quarter of an hour.
bewusstlos | Er lag *bewusstlos* auf dem Boden. | He was lying on the floor unconscious.
selbstständig | Seit letztem Jahr ist sie *selbstständig*. | She's been self-employed since last year.
eckig | Rund oder *eckig*, das ist mir egal. | Round or square, I don't mind.
missverstehen | Du hast mich *missverstanden*. | You misunderstood me.
iwann | *iwann* schaff ich das | I'll manage it sometime
akribisch | Er schreibt alles *akribisch* auf. | He writes everything down painstakingly.
r Abgrund | Geh nicht so nah an den *Abgrund*! | Don't go so close to the edge!
s Kraftwerk | Das alte *Kraftwerk* ist jetzt ein Museum. | The old power station is now a museum.
anlächeln | Das Baby hat mich *angelächelt*! | The baby smiled at me!
r Eintopf | Im Winter gibt es oft *Eintopf*. | We often have stew in winter.
s Dutzend | Ein *Dutzend* Eier, bitte. | A dozen eggs, please.
vorwärts | Ein Schritt *vorwärts*, zwei zurück. | One step forwards, two back.
e Drohung | Das klingt wie eine *Drohung*. | That sounds like a threat.
e Grillkohle | Wir haben Würste, aber keine *Grillkohle*. | We have sausages but no charcoal.
r Paragraf | Das steht in *Paragraf* fünf. | It's in section five.
gleichwohl | Er war krank, ging *gleichwohl* zur Arbeit. | He was ill and nonetheless went to work.
traditionell | Das ist ein *traditionelles* Gericht. | That's a traditional dish.
cremig | Die Suppe ist schön *cremig*. | The soup is nice and creamy.
zart | Das Fleisch ist ganz *zart*. | The meat is really tender.
rücksichtsvoll | Danke, dass du so *rücksichtsvoll* bist. | Thank you for being so considerate.
hilflos | Ohne Handy bin ich völlig *hilflos*. | I'm completely helpless without my phone.
r Mietvertrag | Lies den *Mietvertrag* genau durch! | Read the rental contract carefully!
Bro | *Bro*, das war so gut! | Bro, that was so good!
e Dienstreise | Sie ist bis Freitag auf *Dienstreise*. | She's on a business trip until Friday.
e Buche | Unter der alten *Buche* steht eine Bank. | There's a bench under the old beech.
gängig | Das ist hier so *gängig*. | That's common here.
s Verkehrsschild | Hast du das *Verkehrsschild* nicht gesehen? | Didn't you see the traffic sign?
einstufen | Der Test *stuft* dich in einen Kurs ein. | The test places you in a course.
e Alterung | Zu viel Sonne beschleunigt die *Alterung* der Haut. | Too much sun speeds up the ageing of the skin.
s Bedürfnis | Jeder Mensch hat andere *Bedürfnisse*. | Every person has different needs.
somit | Niemand war dagegen, *somit* ist es entschieden. | Nobody was against it, thus it's decided.
s Ereignis | Das war das *Ereignis* des Jahres. | That was the event of the year.
verschlafen | Ich hab heute *verschlafen*. | I overslept today.
wolkenlos | Der Himmel ist heute *wolkenlos*. | The sky is cloudless today.
s Silber | *Silber* wird mit der Zeit schwarz. | Silver turns black over time.
s Jahrzehnt | Sie leben seit *Jahrzehnten* hier. | They've lived here for decades.
abschwächen | Er wollte seine Kritik *abschwächen*. | He wanted to tone down his criticism.
s Duschgel | Wer hat mein *Duschgel* leer gemacht? | Who used up my shower gel?
ausmessen | Wir müssen erst das Zimmer *ausmessen*. | We have to measure the room first.
s Like | Das Foto hat schon hundert *Likes*. | The photo already has a hundred likes.
den Tisch decken | Kannst du bitte *den Tisch decken*? | Can you lay the table, please?
fressen | Der Hund hat meine Socke *gefressen*! | The dog ate my sock!
e Öffnungszeit | Die *Öffnungszeiten* stehen an der Tür. | The opening hours are on the door.
ankreuzen | Bitte nur eine Antwort *ankreuzen*. | Please tick only one answer.
r Applaus | Einen großen *Applaus* für die Band! | A big round of applause for the band!
r Lieferant | Der *Lieferant* steht schon vor der Tür. | The supplier is already at the door.
klauen | Mir hat jemand das Fahrrad *geklaut*! | Someone nicked my bike!
altern | Gute Weine *altern* langsam. | Good wines age slowly.
anmaßend | Ich finde das ziemlich *anmaßend*. | I find that rather presumptuous.
asi | Das war echt *asi* von ihm. | That was really trashy of him.
e Abneigung | Ich hab eine *Abneigung* gegen Fisch. | I have an aversion to fish.
produzieren | Hier *produzieren* sie Käse. | They produce cheese here.
s Andenken | Die Tasse ist ein *Andenken* an Wien. | The cup is a souvenir of Vienna.
e Weile | Das dauert noch eine *Weile*. | That'll take a while yet.
gebrochen | Mein Arm ist *gebrochen*. | My arm is broken.
berufstätig | Beide Eltern sind *berufstätig*. | Both parents work.
s Gegenargument | Fällt dir ein *Gegenargument* ein? | Can you think of a counterargument?
e Elternzeit | Er ist gerade in *Elternzeit*. | He's on parental leave right now.
sich wundern | Ich *wundere* mich über nichts mehr. | Nothing surprises me any more.
sich lehnen | *Lehn* dich nicht aus dem Fenster! | Don't lean out of the window!
schädlich | Rauchen ist *schädlich*. | Smoking is harmful.
einsehen | Er will den Fehler nicht *einsehen*. | He won't accept that it was a mistake.
sich bedanken für | Ich *bedanke mich für* Ihre Hilfe. | I thank you for your help.
r Zwerg | Im Garten steht ein *Zwerg* mit roter Mütze. | There's a gnome with a red hat in the garden.
sich ausdrücken | Ich kann mich auf Deutsch schon gut *ausdrücken*. | I can already express myself well in German.
iwo | der Schlüssel liegt hier *iwo* | the key is somewhere here
einen Antrag stellen | Dafür müssen Sie *einen Antrag stellen*. | You have to file an application for that.
r Knödel | Zum Braten gibt es *Knödel*. | There are dumplings with the roast.
süßsauer | Ich nehme das Huhn *süßsauer*. | I'll have the sweet and sour chicken.
abweichen | Wir dürfen nicht vom Plan *abweichen*. | We mustn't deviate from the plan.
s Schwimmen | *Schwimmen* ist gut für den Rücken. | Swimming is good for the back.
mies | Ich hab heute *miese* Laune. | I'm in a lousy mood today.
seitwärts | Der Krebs läuft *seitwärts*. | The crab walks sideways.
e Erpressung | Das ist doch *Erpressung*! | That's blackmail!
r Rasierer | Mein *Rasierer* ist kaputt, daher der Bart. | My razor is broken, hence the beard.
umkehren | Wir haben uns verlaufen, lass uns *umkehren*. | We're lost, let's turn back.
rücksichtslos | Er fährt völlig *rücksichtslos*. | He drives completely inconsiderately.
hoffnungslos | Die Lage ist nicht *hoffnungslos*. | The situation isn't hopeless.
e Kündigung | Gestern kam die *Kündigung* mit der Post. | The notice came in the post yesterday.
e Mittagspause | In der *Mittagspause* gehe ich kurz raus. | I go out briefly during my lunch break.
e Tanne | Die *Tanne* im Garten ist riesig geworden. | The fir tree in the garden has got huge.
abwaschen | Du kochst, ich *wasche* ab. | You cook, I'll do the dishes.
kriechen | Das Baby *kriecht* durch die Wohnung. | The baby is crawling through the flat.
s Souvenir | Ich hab dir ein *Souvenir* mitgebracht. | I brought you a souvenir.
fließend | Sie spricht *fließend* Deutsch. | She speaks fluent German.
geeignet | Der Film ist für Kinder nicht *geeignet*. | The film isn't suitable for children.
s Gutachten | Für den Prozess brauchen wir ein *Gutachten*. | We need an expert report for the trial.
indes | Er wartete, sie war *indes* schon weg. | He waited; she, however, had already gone.
e Windkraft | Im Norden kommt viel Strom aus *Windkraft*. | In the north a lot of electricity comes from wind power.
ausgefeilt | Ihr Plan ist sehr *ausgefeilt*. | Their plan is very sophisticated.
r Anreiz | Mehr Geld ist ein guter *Anreiz*. | More money is a good incentive.
r Sonnenschirm | Setz dich unter den *Sonnenschirm*. | Sit under the sunshade.
r Wohlstand | Der *Wohlstand* ist ungleich verteilt. | Prosperity is unevenly distributed.
r Trieb | Schlaf ist ein starker *Trieb*. | Sleep is a strong drive.
dadurch | Es regnete, *dadurch* war die Straße glatt. | It rained, and as a result the road was slippery.
e Erklärung | Dafür gibt es eine einfache *Erklärung*. | There's a simple explanation for that.
schmal | Die Straße ist hier sehr *schmal*. | The street is very narrow here.
blinzeln | Sie *blinzelt* in die Sonne. | She's blinking in the sun.
e Erinnerung | Das ist meine schönste *Erinnerung*. | That's my nicest memory.
e Tradition | Das ist bei uns *Tradition*. | It's a tradition in our family.
r Zeitpunkt | Das ist kein guter *Zeitpunkt*. | This isn't a good time.
geschwollen | Mein Fuß ist ganz *geschwollen*. | My foot is really swollen.
freiberuflich | Sie arbeitet *freiberuflich* als Fotografin. | She works freelance as a photographer.
zäh | Das Fleisch ist leider etwas *zäh*. | Unfortunately the meat is a bit tough.
festlegen | Wir müssen noch einen Termin *festlegen*. | We still have to set a date.
anknüpfen an | Ich möchte *an* das Gespräch von gestern *anknüpfen*. | I'd like to pick up on yesterday's conversation.
s Gemälde | Das *Gemälde* ist Millionen wert. | The painting is worth millions.
summen | Sie *summt* beim Kochen ein Lied. | She hums a song while cooking.
e Geschwindigkeitsbegrenzung | Hier gibt es keine *Geschwindigkeitsbegrenzung*. | There's no speed limit here.
reagieren | Wie hat er *reagiert*? | How did he react?
e Ware | Die *Ware* kommt erst am Montag. | The goods won't arrive until Monday.
r Föhn | Im Hotel gibt es einen *Föhn*. | There's a hairdryer in the hotel.
umfallen | Ich bin so müde, ich *falle* gleich um. | I'm so tired I'm about to keel over.
s Kupfer | Das Dach ist aus *Kupfer*. | The roof is made of copper.
jagen | Die Katze *jagt* eine Maus. | The cat is chasing a mouse.
besichtigen | Morgen wollen wir das Schloss *besichtigen*. | We want to visit the castle tomorrow.
schriftlich | Bitte geben Sie mir das *schriftlich*. | Please give me that in writing.
winzig | Das Zimmer ist *winzig*. | The room is tiny.
sich austauschen | Hier kann man sich gut *austauschen*. | You can exchange views well here.
s Sauerkraut | Oma macht ihr *Sauerkraut* selbst. | Grandma makes her own sauerkraut.
lauwarm | Der Kaffee ist nur noch *lauwarm*. | The coffee is only lukewarm now.
selbstbewusst | Sie tritt sehr *selbstbewusst* auf. | She comes across as very self-confident.
neidisch | Ich bin ein bisschen *neidisch* auf dich. | I'm a little envious of you.
e Haftpflichtversicherung | Zum Glück hab ich eine *Haftpflichtversicherung*. | Luckily I have liability insurance.
e Kantine | Das Essen in der *Kantine* ist okay. | The food in the canteen is okay.
e Kiefer | Der Sturm hat die *Kiefer* umgeworfen. | The storm knocked over the pine.
ungeeignet | Das Messer ist dafür *ungeeignet*. | The knife is unsuitable for that.
fortsetzen | Wir *setzen* das Gespräch morgen fort. | We'll continue the conversation tomorrow.
ausgeprägt | Er hat einen *ausgeprägten* Sinn für Humor. | He has a pronounced sense of humour.
e Anspielung | Hast du die *Anspielung* verstanden? | Did you get the allusion?
anprangern | Die Zeitung *prangert* die Zustände an. | The newspaper denounces the conditions.
hinauf | Der Weg *hinauf* ist sehr steil. | The way up is very steep.
regeln | Keine Sorge, ich *regel* das. | Don't worry, I'll sort it out.
e Festnahme | Bei der *Festnahme* wehrte er sich nicht. | He didn't resist arrest.
sich bewerben um | Hast du dich *um* die Stelle *beworben*? | Did you apply for the job?
niesen | Ich muss die ganze Zeit *niesen*. | I keep having to sneeze.
e Freundschaft | Unsere *Freundschaft* ist mir wichtig. | Our friendship is important to me.
e Frist | Die *Frist* endet am Freitag. | The deadline ends on Friday.
fit | Mit achtzig ist er immer noch *fit*. | At eighty he's still fit.
in Teilzeit | Seit der Geburt arbeitet sie *in Teilzeit*. | She's worked part-time since the birth.
eine Rede halten | Musst du auf der Hochzeit *eine Rede halten*? | Do you have to give a speech at the wedding?
r Rechtsstreit | Der *Rechtsstreit* dauert schon Jahre. | The lawsuit has been going on for years.
mitunter | Das kann *mitunter* lange dauern. | That can take a long time at times.
übermüdet | Fahr nicht, du bist *übermüdet*! | Don't drive, you're overtired!
erfrischend | Das kalte Wasser ist so *erfrischend*. | The cold water is so refreshing.
s Turnen | Beim *Turnen* hat sie sich verletzt. | She got injured doing gymnastics.
r Mittag | Zu *Mittag* gibt es Suppe. | There's soup for lunch.
e Creme | Die *Creme* ist für trockene Haut. | The cream is for dry skin.
auffallen | Ist dir etwas *aufgefallen*? | Did you notice anything?
lüften | Hier muss man mal *lüften*. | This room needs some fresh air.
zahm | Der Vogel ist ganz *zahm*. | The bird is really tame.
r Ausflug | Am Sonntag machen wir einen *Ausflug*. | We're going on a trip on Sunday.
mündlich | Die *mündliche* Prüfung ist morgen. | The oral exam is tomorrow.
e Solidarität | In der Krise gab es viel *Solidarität*. | There was a lot of solidarity in the crisis.
e Sucht | Das Handy ist für ihn eine *Sucht*. | His phone is an addiction for him.
e Forderung | Die *Forderungen* sind viel zu hoch. | The demands are far too high.
e Streitfrage | Das ist eine alte *Streitfrage*. | That's an old controversy.
r Kündigungsschutz | In der Probezeit gibt es keinen *Kündigungsschutz*. | There's no protection against dismissal during the trial period.
sich fürchten | Ich *fürchte* mich im Dunkeln. | I'm scared in the dark.
sich beugen | Er *beugte* sich über das Bett. | He leaned over the bed.
e Zeichnung | Die *Zeichnung* ist von meiner Tochter. | The drawing is by my daughter.
steil | Vorsicht, die Treppe ist *steil*! | Careful, the stairs are steep!
anstreben | Sie *strebt* eine Karriere als Ärztin an. | She's aiming for a career as a doctor.
herausgeben | Er hat drei Bücher *herausgegeben*. | He has published three books.
e Solaranlage | Die *Solaranlage* spart uns viel Geld. | The solar installation saves us a lot of money.
e Haustür | Hast du die *Haustür* abgeschlossen? | Did you lock the front door?
s Kostüm | Dein *Kostüm* ist der Hammer! | Your costume is amazing!
verbrannt | Der Toast ist total *verbrannt*. | The toast is completely burnt.
bahnbrechend | Das war eine *bahnbrechende* Erfindung. | That was a groundbreaking invention.
r Aufschwung | Alle hoffen auf einen *Aufschwung*. | Everyone is hoping for an upturn.
sparsam | Wir müssen *sparsam* mit dem Wasser sein. | We have to be sparing with the water.
panisch | Sie hat *panische* Angst vor Spinnen. | She's terrified of spiders.
r Rabatt | Mit der Karte gibt es zehn Prozent *Rabatt*. | You get a ten per cent discount with the card.
e Gleitzeit | Dank *Gleitzeit* kann ich länger schlafen. | Thanks to flexitime I can sleep longer.
e Birke | Die *Birke* hat eine weiße Rinde. | The birch has white bark.
gleich groß | Die Zwillinge sind genau *gleich groß*. | The twins are exactly the same size.
vorwarnen | Du hättest mich *vorwarnen* können! | You could have warned me!
gefroren | Der See ist *gefroren*. | The lake is frozen.
r Hashtag | Unter welchem *Hashtag* finde ich das? | Under which hashtag can I find that?
gezielt | Du musst *gezielt* üben. | You have to practise with a target in mind.
e Umleitung | Wegen der Baustelle gibt es eine *Umleitung*. | There's a diversion because of the building site.
r Kuss | Bekomme ich einen *Kuss*? | Do I get a kiss?
schlucken | Es tut weh, wenn ich *schlucke*. | It hurts when I swallow.
r Alltag | Der *Alltag* hat uns wieder. | Everyday life has us back.
behindert | Mein Bruder ist seit dem Unfall *behindert*. | My brother has been disabled since the accident.
in Vollzeit | Sie arbeitet wieder *in Vollzeit*. | She's working full-time again.
s Deo | Im Bus sollte jeder *Deo* benutzen. | Everyone should use deodorant on the bus.
ausfallen | Der Unterricht *fällt* morgen aus. | Class is cancelled tomorrow.
möbliert | Ist das Zimmer *möbliert*? | Is the room furnished?
giftig | Iss das nicht, der Pilz ist *giftig*! | Don't eat that, the mushroom is poisonous!
r Aufenthalt | Wir wünschen einen schönen *Aufenthalt*! | We wish you a pleasant stay!
begabt | Das Mädchen ist sehr *begabt*. | The girl is very gifted.
r Gummi | Die Schuhe sind aus *Gummi*. | The shoes are made of rubber.
hinunter | Er rannte die Treppe *hinunter*. | He ran down the stairs.
e Ermittlung | Die *Ermittlungen* laufen noch. | The investigation is still going on.
iwer | hat *iwer* mein Handy gesehen? | has anyone seen my phone?
aufwerfen | Das *wirft* neue Fragen auf. | That raises new questions.
rascheln | Im Gebüsch *raschelt* etwas. | Something is rustling in the bushes.
hinweisen auf | Darf ich Sie *auf* die Regeln *hinweisen*? | May I point out the rules to you?
e Klage | Die *Klage* hatte keinen Erfolg. | The legal action was unsuccessful.
zuweilen | *Zuweilen* zweifle ich an ihm. | Occasionally I have doubts about him.
sich konzentrieren auf | *Konzentrier dich* bitte *auf* den Weg. | Please concentrate on the road.
e Königin | Die *Königin* wohnt in einem Schloss. | The queen lives in a castle.
beharrlich | Er fragte *beharrlich* immer wieder. | He tenaciously asked again and again.
Mädels | Na, *Mädels*, was geht heute Abend? | Hey girls, what's happening tonight?
e Aufklärung | Wir fordern die *Aufklärung* des Falls. | We demand that the case be cleared up.
s Ehrenamt | Im *Ehrenamt* hilft sie alten Menschen. | She does voluntary work helping old people.
e Störung | Entschuldigen Sie die *Störung*! | Sorry to disturb you!
darüber hinaus | *Darüber hinaus* gibt es viele Extras. | Furthermore there are lots of extras.
schätzen | Ich *schätze* deine Ehrlichkeit sehr. | I value your honesty a lot.
Kritik üben an | Viele *üben Kritik an* dem neuen Gesetz. | Many are voicing criticism of the new law.
s Kunstwerk | Deine Torte ist ein *Kunstwerk*! | Your cake is a work of art!
streng | Unsere Lehrerin ist *streng*, aber fair. | Our teacher is strict but fair.
unglücklich | Er sieht so *unglücklich* aus. | He looks so unhappy.
e Garantie | Auf das Gerät gibt es zwei Jahre *Garantie*. | The device comes with a two-year guarantee.
e Zusammenarbeit | Danke für die gute *Zusammenarbeit*. | Thank you for the good cooperation.
e Rose | Er hat mir eine *Rose* geschenkt. | He gave me a rose.
s Skifahren | Beim *Skifahren* bin ich nur hingefallen. | I did nothing but fall over when skiing.
r Kerl | Der *Kerl* von nebenan ist komisch. | The bloke next door is strange.
ausarten | Die Party ist total *ausgeartet*. | The party got totally out of hand.
glaubwürdig | Seine Geschichte klingt nicht *glaubwürdig*. | His story doesn't sound credible.
stumpf | Das Messer ist total *stumpf*. | The knife is completely blunt.
nachgeben | Einer von euch muss *nachgeben*. | One of you has to give in.
e Marke | Welche *Marke* kaufst du immer? | Which brand do you always buy?
r Verbrauch | Der *Verbrauch* im Winter ist viel höher. | Consumption is much higher in winter.
schmeißen | *Schmeiß* das endlich weg! | Chuck that away already!
schimpfen | Oma *schimpft* den ganzen Tag. | Grandma grumbles all day.
belanglos | Wir reden nur über *belanglose* Dinge. | We only talk about trivial things.
e Ausgewogenheit | Bei der Ernährung zählt die *Ausgewogenheit*. | With diet it's balance that counts.
herum | Wir sitzen alle um den Tisch *herum*. | We're all sitting round the table.
fett | Das Konzert war *fett*! | The concert was wicked!
begründen | Können Sie das bitte *begründen*? | Can you give reasons for that, please?
einarbeiten | Wer *arbeitet* den neuen Kollegen ein? | Who's training up the new colleague?
e Ausfahrt | Nehmen Sie die nächste *Ausfahrt*. | Take the next exit.
sich beruhigen | Jetzt *beruhig* dich erst mal! | Calm down first!
sich ducken | *Duck* dich, der Ast ist niedrig! | Duck, the branch is low!
ausblenden | Den Lärm kann ich gut *ausblenden*. | I can blank out the noise well.
r Kläger | Der *Kläger* bekam recht. | The plaintiff won the case.
schlechthin | Das ist das Sommerlied *schlechthin*. | That's the summer song par excellence.
technisch | Wir haben ein *technisches* Problem. | We have a technical problem.
nachholen | Können wir das Treffen *nachholen*? | Can we make up for the meeting another time?
s Wachs | Die Kerze ist aus echtem *Wachs*. | The candle is made of real wax.
furchtbar | Das Wetter ist *furchtbar*. | The weather is terrible.
sympathisch | Deine neue Freundin ist mir sehr *sympathisch*. | I really like your new girlfriend.
unsicher | Ich bin mir da *unsicher*. | I'm unsure about that.
e Lieferung | Die *Lieferung* ist kostenlos. | Delivery is free.
e Leistung | Das war eine tolle *Leistung*! | That was a great performance!
e Tulpe | Ich hab *Tulpen* auf dem Markt gekauft. | I bought tulips at the market.
senken | Sie wollen die Preise *senken*. | They want to lower the prices.
e Spende | Jede *Spende* hilft, auch eine kleine. | Every donation helps, even a small one.
e Angststörung | Seine *Angststörung* wird schon besser. | His anxiety disorder is already getting better.
stattdessen | Kein Fleisch, *stattdessen* gibt es Gemüse. | No meat, there are vegetables instead.
r Gegenstand | Was ist das für ein *Gegenstand*? | What kind of object is that?
e Oper | In der *Oper* bin ich eingeschlafen. | I fell asleep at the opera.
günstigstenfalls | *Günstigstenfalls* sind wir um acht da. | At best we'll be there at eight.
sich unterscheiden von | Er *unterscheidet sich* sehr *von* seinem Bruder. | He's very different from his brother.
r Prinz | Ich warte nicht auf einen *Prinzen*. | I'm not waiting for a prince.
ausloten | Wir müssen erst die Grenzen *ausloten*. | We have to sound out the limits first.
in Anspruch nehmen | Sie können die Hilfe jederzeit *in Anspruch nehmen*. | You can make use of the help at any time.
berechtigt | Das ist eine *berechtigte* Frage. | That's a justified question.
s Bestreben | Unser *Bestreben* ist es, allen zu helfen. | Our endeavour is to help everyone.
knacken | Kannst du mir die Nuss *knacken*? | Can you crack the nut for me?
e Dienstleistung | Die *Dienstleistung* war ihr Geld wert. | The service was worth the money.
siegen | Am Ende hat die Vernunft *gesiegt*. | In the end reason triumphed.
nachlassen | Der Regen *lässt* langsam nach. | The rain is slowly easing off.
s Eislaufen | Beim *Eislaufen* halte ich mich an dir fest. | I'll hold on to you when we go ice skating.
absichtlich | Das hast du doch *absichtlich* gemacht! | You did that on purpose!
e Anzeige | Ich hab die *Anzeige* im Internet gesehen. | I saw the ad on the internet.
r Rohstoff | Holz ist ein wichtiger *Rohstoff*. | Wood is an important raw material.
unsympathisch | Er ist mir irgendwie *unsympathisch*. | Somehow I don't like him.
unzufrieden | Bist du *unzufrieden* mit deiner Arbeit? | Are you dissatisfied with your job?
e Bestellung | Ihre *Bestellung* ist unterwegs. | Your order is on its way.
e Qualität | Gute *Qualität* hat ihren Preis. | Good quality comes at a price.
e Sonnenblume | Die *Sonnenblume* ist größer als ich. | The sunflower is taller than me.
beanspruchen | Die Kinder *beanspruchen* viel Zeit. | The children take up a lot of time.
r Angeklagte | Der *Angeklagte* sagte kein Wort. | The defendant didn't say a word.
geradezu | Das ist ja *geradezu* unglaublich. | That's downright unbelievable.
hochwertig | Die Möbel sind sehr *hochwertig*. | The furniture is very high-quality.
e Einfahrt | Bitte nicht vor der *Einfahrt* parken! | Please don't park in front of the driveway!
offenlegen | Er musste seine Einnahmen *offenlegen*. | He had to disclose his income.
unberechtigt | Deine Sorge ist *unberechtigt*. | Your worry is unjustified.
e Bereicherung | Die neue Kollegin ist eine *Bereicherung*. | The new colleague is an enrichment.
s Ballett | Sie geht zweimal die Woche ins *Ballett*. | She goes to ballet twice a week.
e Kinderbetreuung | Wir suchen dringend eine *Kinderbetreuung*. | We urgently need childcare.
e Depression | Eine *Depression* ist eine Krankheit, keine Laune. | Depression is an illness, not a mood.
zsm | wollen wir *zsm* lernen? | shall we study together?
ansonsten | *Ansonsten* geht es mir gut. | Apart from that I'm fine.
s Gleichgewicht | Pass auf, du verlierst das *Gleichgewicht*! | Careful, you're losing your balance!
e Pappe | Die Kiste ist nur aus *Pappe*. | The box is only cardboard.
beanstanden | Der Kunde *beanstandet* die Qualität. | The customer is objecting to the quality.
argumentieren | Du *argumentierst* immer mit dem Preis. | You always argue with the price.
einspringen | Kannst du morgen für mich *einspringen*? | Can you step in for me tomorrow?
spüren | *Spürst* du das auch? | Can you feel that too?
sich verabschieden von | Ich muss *mich von* allen *verabschieden*. | I have to say goodbye to everyone.
e Prinzessin | An Karneval geht sie als *Prinzessin*. | She's going as a princess at carnival.
sich verändern | Du hast dich gar nicht *verändert*! | You haven't changed at all!
r Vertrieb | Sie arbeitet im *Vertrieb*. | She works in sales.
zur Verfügung stehen | Für Fragen *stehe* ich gern *zur Verfügung*. | I'm happy to answer any questions.
standhalten | Das Dach konnte dem Sturm nicht *standhalten*. | The roof couldn't withstand the storm.
ungewöhnlich | Das ist ein *ungewöhnlicher* Name. | That's an unusual name.
tolerant | Meine Eltern sind sehr *tolerant*. | My parents are very tolerant.
verletzlich | Hinter der Fassade ist er sehr *verletzlich*. | Behind the façade he's very vulnerable.
r Umtausch | Ohne Kassenzettel kein *Umtausch*. | No exchange without a receipt.
r Druck | Mach mir bitte keinen *Druck*. | Please don't put pressure on me.
s Gänseblümchen | Im Gras blühen schon *Gänseblümchen*. | Daisies are already blooming in the grass.
aus Versehen | Ich hab die Nachricht *aus Versehen* gelöscht. | I deleted the message by accident.
s Gefängnis | Er saß drei Jahre im *Gefängnis*. | He spent three years in prison.
beträchtlich | Der Schaden ist *beträchtlich*. | The damage is considerable.
r Beweggrund | Seine *Beweggründe* sind mir unklar. | His motives are unclear to me.
r Handball | In der Schule haben wir oft *Handball* gespielt. | We often played handball at school.
jeweilig | Fragen Sie den *jeweiligen* Lehrer. | Ask the respective teacher.
r Haken | Die Sache hat einen *Haken*. | There's a catch.
beherrschen | Sie *beherrscht* vier Sprachen. | She has mastered four languages.
e Berufung | Lehrerin sein ist für sie eine *Berufung*. | Being a teacher is a vocation for her.
nahezu | Das ist *nahezu* unmöglich. | That's virtually impossible.
s Schauspiel | Das Theater zeigt ein neues *Schauspiel*. | The theatre is putting on a new play.
quietschen | Die Tür *quietscht* furchtbar. | The door squeaks terribly.
s Erdöl | Aus *Erdöl* macht man Benzin. | Petrol is made from crude oil.
e Umfrage | Haben Sie Zeit für eine kurze *Umfrage*? | Do you have time for a short survey?
e Therapie | Die *Therapie* hat ihm geholfen. | The therapy helped him.
vielmehr | Es war kein Zufall, *vielmehr* war es geplant. | It was no accident, rather it was planned.
r Hinweis | Danke für den *Hinweis*! | Thanks for pointing that out!
überblicken | Von hier kann man die Stadt *überblicken*. | From here you can look out over the city.
unheimlich | Nachts ist der Wald *unheimlich*. | The forest is eerie at night.
quasseln | Die zwei *quasseln* schon seit Stunden. | Those two have been nattering for hours.
e Spur | Fahr auf die linke *Spur*. | Get into the left lane.
steuern | Der Kapitän *steuert* das Schiff in den Hafen. | The captain is steering the ship into the harbour.
brisant | Das Thema ist politisch *brisant*. | The topic is politically explosive.
s Küsschen | Gib Oma ein *Küsschen*! | Give grandma a little kiss!
e Debattenkultur | Uns fehlt eine gute *Debattenkultur*. | We lack a good culture of debate.
beherzigen | Ich werde deinen Rat *beherzigen*. | I'll take your advice to heart.
vernünftig | Sei doch *vernünftig*! | Be sensible!
verlegen | Er lächelte *verlegen*. | He smiled, embarrassed.
r Kassenzettel | Brauchen Sie den *Kassenzettel*? | Do you need the receipt?
e Verhandlung | Die *Verhandlungen* dauern schon Wochen. | The negotiations have been going on for weeks.
r Löwenzahn | Auf der Wiese wächst überall *Löwenzahn*. | There are dandelions all over the meadow.
r Einzelhandel | Der *Einzelhandel* leidet unter dem Internet. | Retail is suffering because of the internet.
schrecklich | Das ist ja *schrecklich*! | That's awful!
r Schalter | Der *Schalter* für das Licht ist links. | The light switch is on the left.
knapp | Das war *knapp*! | That was close!
sich vorbereiten auf | Ich *bereite mich auf* die Prüfung *vor*. | I'm preparing for the exam.
ausnahmsweise | Heute darfst du *ausnahmsweise* länger aufbleiben. | Today, as an exception, you can stay up longer.
e Haft | Er ist seit gestern in *Haft*. | He's been in custody since yesterday.
überfordern | Bin ich der Einzige, den das *überfordert*? | Am I the only one who's overwhelmed by this?
unnötig | Das war doch völlig *unnötig*. | That was completely unnecessary.
stimmen | Das *stimmt* nicht! | That's not right!
zur Verfügung stellen | Die Firma *stellt* uns Laptops *zur Verfügung*. | The company provides us with laptops.
r Einspruch | *Einspruch*! Das ist nicht wahr! | Objection! That isn't true!
vornehmlich | Hier wohnen *vornehmlich* Studenten. | It's chiefly students who live here.
beleuchten | Kerzen *beleuchten* den Raum. | Candles light up the room.
hammermäßig | Der Abend war *hammermäßig*! | The evening was awesome!
r Zirkus | Der *Zirkus* ist in der Stadt! | The circus is in town!
überreden | Er hat mich zu dem Film *überredet*. | He persuaded me to see the film.
vertagen | Die Sitzung wurde *vertagt*. | The meeting was adjourned.
r Volleyball | Am Strand spielen sie *Volleyball*. | They're playing volleyball on the beach.
dezent | Ihr Parfüm ist sehr *dezent*. | Her perfume is very subtle.
s Dilemma | Ich stecke in einem *Dilemma*. | I'm in a dilemma.
sich weigern | Er *weigert* sich, mit mir zu reden. | He refuses to talk to me.
starren | Warum *starrst* du mich so an? | Why are you staring at me like that?
Jungs | *Jungs*, das Essen ist fertig! | Lads, dinner's ready!
e Statistik | Die *Statistik* sagt etwas anderes. | The statistics say something different.
s Selbstbewusstsein | Der Erfolg gab ihr mehr *Selbstbewusstsein*. | Success gave her more self-confidence.
s Hindernis | Die Sprache ist kein *Hindernis*. | The language is no obstacle.
verantwortungsvoll | Das ist eine *verantwortungsvolle* Aufgabe. | That's a responsible job.
verwirrt | Jetzt bin ich völlig *verwirrt*. | Now I'm completely confused.
besprechen | Können wir das morgen *besprechen*? | Can we discuss that tomorrow?
blühen | Im Garten *blühen* die ersten Rosen. | The first roses are blooming in the garden.
überlassen | Das *überlasse* ich dir. | I'll leave that to you.
ursprünglich | *Ursprünglich* wollte ich Lehrer werden. | Originally I wanted to become a teacher.
e Tussi | Sie nennt sie nur die *Tussi* von nebenan. | She just calls her the bimbo from next door.
s Erdgas | Wir heizen noch mit *Erdgas*. | We still heat with natural gas.
bemängeln | Viele Gäste *bemängeln* das Essen. | Many guests find fault with the food.
konsequent | Beim Lernen musst du *konsequent* sein. | You have to be consistent when learning.
grüezi | *Grüezi*, was darf es sein? | Hello, what can I get you?
e Kurve | Fahr langsam, da kommt eine *Kurve*. | Drive slowly, there's a bend coming.
e Insolvenz | Die Firma musste *Insolvenz* anmelden. | The company had to file for insolvency.
heiser | Nach dem Konzert war ich ganz *heiser*. | I was really hoarse after the concert.
glücklicherweise | *Glücklicherweise* ist nichts passiert. | Fortunately nothing happened.
tauschen | Wollen wir die Plätze *tauschen*? | Shall we swap seats?
e Flucht | Auf der *Flucht* haben sie alles verloren. | They lost everything while fleeing.
diffus | Ich hab nur so ein *diffuses* Gefühl. | I just have a vague feeling.
e Diskrepanz | Zwischen Plan und Wirklichkeit gibt es eine *Diskrepanz*. | There's a discrepancy between the plan and reality.
übermitteln | Bitte *übermitteln* Sie ihm meine Grüße. | Please pass on my greetings to him.
sich wundern über | Ich *wundere mich über* gar nichts mehr. | I'm not surprised at anything any more.
r Schatz | Guten Morgen, mein *Schatz*! | Good morning, my darling!
vollständig | Ist die Liste *vollständig*? | Is the list complete?
e Verjährung | Bei Mord gibt es keine *Verjährung*. | There's no limitation period for murder.
seinerzeit | *Seinerzeit* gab es noch keine Handys. | At that time there were no mobiles yet.
e Sicherung | Alles dunkel! Die *Sicherung* ist raus. | Everything's dark! The fuse has gone.
benötigen | Wir *benötigen* noch Ihre Adresse. | We still need your address.
e Vorstellung | Die *Vorstellung* beginnt um acht. | The performance starts at eight.
verschlossen | Er ist ein sehr *verschlossener* Mensch. | He's a very reserved person.
verzweifelt | Sie sucht *verzweifelt* eine Wohnung. | She's desperately looking for a flat.
vereinbaren | Ich möchte einen Termin *vereinbaren*. | I'd like to make an appointment.
jz | muss *jz* los, bis dann! | got to go now, see you!
pflücken | Wir haben Äpfel *gepflückt*. | We picked apples.
zum Ausdruck bringen | Ich möchte meinen Dank *zum Ausdruck bringen*. | I would like to express my thanks.
s Selbstvertrauen | Du brauchst mehr *Selbstvertrauen*. | You need more self-belief.
angesichts | *Angesichts* des Wetters bleiben wir hier. | In view of the weather we're staying here.
e Lage | Die Wohnung hat eine tolle *Lage*. | The flat has a great location.
töten | Zu viel Wasser kann die Pflanze *töten*. | Too much water can kill the plant.
kostbar | Deine Zeit ist *kostbar*. | Your time is precious.
r Standort | Teil mir mal deinen *Standort*. | Share your location with me.
s Yoga | Morgens mache ich zehn Minuten *Yoga*. | I do ten minutes of yoga in the morning.
übertragen | Das Spiel wird live *übertragen*. | The match is being broadcast live.
drastisch | Die Preise sind *drastisch* gestiegen. | Prices have risen drastically.
r Diskurs | Im öffentlichen *Diskurs* fehlt oft Respekt. | There's often a lack of respect in public discourse.
vorherig | Lies noch mal das *vorherige* Kapitel. | Read the previous chapter again.
beschönigen | Da gibt es nichts zu *beschönigen*. | There's no glossing over it.
e Gründung | Seit der *Gründung* sind hundert Jahre vergangen. | A hundred years have passed since the founding.
trennen | In Deutschland *trennt* man den Müll. | In Germany people separate their rubbish.
r Ausstoß | Wir müssen den *Ausstoß* von CO2 senken. | We have to lower CO2 emissions.
r Überfall | Bei dem *Überfall* wurde niemand verletzt. | Nobody was hurt in the raid.
nachweislich | Das hilft *nachweislich* gegen Stress. | That demonstrably helps against stress.
protokollieren | Wer kann heute *protokollieren*? | Who can take minutes today?
e Vorfahrt | Halt, der andere hat *Vorfahrt*! | Stop, the other car has right of way!
sich befinden | Die Küche *befindet* sich im Erdgeschoss. | The kitchen is located on the ground floor.
zucken | Er hat nur mit den Schultern *gezuckt*. | He just shrugged his shoulders.
gesellig | Das war ein *geselliger* Abend. | That was a sociable evening.
zornig | Sein Vater wurde richtig *zornig*. | His father got really angry.
abheben | Ich muss noch Geld *abheben*. | I still have to withdraw some money.
erstellen | Hast du schon ein Konto *erstellt*? | Have you created an account yet?
pflanzen | Wir haben einen Apfelbaum *gepflanzt*. | We planted an apple tree.
e Haftung | Für Taschen übernehmen wir keine *Haftung*. | We accept no liability for bags.
fortan | *Fortan* lebte sie allein. | From then on she lived alone.
r Künstlername | Das ist nur ihr *Künstlername*. | That's only her stage name.
umfassen | Der Kurs *umfasst* zehn Stunden. | The course comprises ten lessons.
bestreiten | Er *bestreitet* alles. | He disputes everything.
wertvoll | Dieser Ring ist sehr *wertvoll*. | This ring is very valuable.
überleben | Zum Glück haben alle *überlebt*. | Luckily everyone survived.
riechen nach | Hier *riecht* es *nach* Kaffee. | It smells of coffee in here.
s Gespenst | Du bist blass wie ein *Gespenst*. | You're as pale as a ghost.
eigenwillig | Sein Stil ist sehr *eigenwillig*. | His style is very idiosyncratic.
e Eigenverantwortung | Hier zählt die *Eigenverantwortung*. | Personal responsibility is what counts here.
langfristig | *Langfristig* lohnt sich das. | In the long term it's worth it.
r Rückschritt | Das wäre ein großer *Rückschritt*. | That would be a big step backwards.
s Verständnis | Vielen Dank für Ihr *Verständnis*. | Thank you for your understanding.
r Mangel | Es gibt einen *Mangel* an Ärzten. | There's a shortage of doctors.
s Rohr | Im Bad ist ein *Rohr* geplatzt. | A pipe burst in the bathroom.
schrill | Der Wecker ist furchtbar *schrill*. | The alarm clock is terribly shrill.
zur Sprache bringen | Ich muss etwas *zur Sprache bringen*. | I have to bring something up.
umformulieren | Den Satz würde ich *umformulieren*. | I would rephrase that sentence.
übernehmen | Kannst du heute meine Schicht *übernehmen*? | Can you take over my shift today?
bevorstehen | Uns *steht* ein langer Winter bevor. | A long winter lies ahead of us.
s Boxen | Beim *Boxen* lernt man, nicht aufzugeben. | Boxing teaches you not to give up.
e Filiale | Die *Filiale* in der Stadt hat geschlossen. | The branch in town has closed.
möglicherweise | *Möglicherweise* kommt er später. | He may possibly come later.
schlau | Das war ein *schlauer* Trick. | That was a smart trick.
gleichgültig | Es ist mir nicht *gleichgültig*. | I'm not indifferent to it.
einzahlen | Ich möchte Geld *einzahlen*. | I'd like to pay in some money.
bearbeiten | Sie *bearbeitet* gerade die Fotos. | She's editing the photos right now.
ernten | Im Herbst *ernten* wir Äpfel. | In autumn we harvest apples.
e Spurensuche | Die Polizei ist noch auf *Spurensuche*. | The police are still searching for clues.
einleuchtend | Die Erklärung ist *einleuchtend*. | The explanation makes sense.
e Entfremdung | Nach dem Streit kam die *Entfremdung*. | After the argument came the alienation.
e Verpackung | Die *Verpackung* gehört in die gelbe Tonne. | The packaging goes in the yellow bin.
e Vollmacht | Mit einer *Vollmacht* kann ich das Paket abholen. | With a power of attorney I can collect the parcel.
sinngemäß | Er hat *sinngemäß* Nein gesagt. | In essence he said no.
s Drehbuch | Sie schreibt gerade ein *Drehbuch*. | She's writing a screenplay.
kurzfristig | Das Treffen wurde *kurzfristig* abgesagt. | The meeting was cancelled at short notice.
s Bußgeld | Ohne Ticket zahlst du ein *Bußgeld*. | Without a ticket you'll pay a fine.
dahinterstecken | Wer *steckt* wohl dahinter? | I wonder who's behind it?
umgehen mit | Sie kann gut *mit* Kindern *umgehen*. | She's good with children.
r Trend | Der *Trend* geht zum kleinen Auto. | The trend is towards small cars.
s Mitgefühl | Er hat kein *Mitgefühl* mit anderen. | He has no compassion for others.
s Merkmal | Was ist das wichtigste *Merkmal*? | What's the most important feature?
schmecken nach | Die Suppe *schmeckt nach* nichts. | The soup tastes of nothing.
s Ungeheuer | Unter dem Bett wohnt ein *Ungeheuer*! | There's a monster living under the bed!
einwenden | Dagegen kann man nichts *einwenden*. | You can't object to that.
priorisieren | Du musst deine Aufgaben *priorisieren*. | You have to prioritise your tasks.
einschlägig | Haben Sie *einschlägige* Erfahrung? | Do you have relevant experience?
s Erbe | Das Haus ist ein *Erbe* von meiner Tante. | The house is an inheritance from my aunt.
übertreiben | Jetzt *übertreibst* du aber! | Now you're exaggerating!
sich etwas leisten | Das kann ich mir nicht *leisten*. | I can't afford that.
gestikulieren | Er *gestikuliert* beim Reden wild. | He gestures wildly when he talks.
schlagfertig | Sie ist wirklich *schlagfertig*. | She's really quick-witted.
schockiert | Ich war *schockiert*, als ich das hörte. | I was shocked when I heard that.
anmelden | Ich hab dich zum Kurs *angemeldet*. | I registered you for the course.
verwalten | Sie *verwaltet* das Geld vom Verein. | She administers the club's money.
zelten | Im Sommer gehen wir *zelten*. | In summer we go camping.
unter Druck setzen | Ich will dich nicht *unter Druck setzen*. | I don't want to put you under pressure.
darlegen | Bitte *legen* Sie Ihre Gründe dar. | Please set out your reasons.
umgeben | Das Dorf ist von Wald *umgeben*. | The village is surrounded by forest.
normalerweise | *Normalerweise* stehe ich um sieben auf. | Normally I get up at seven.
r Vorstand | Der *Vorstand* hat Nein gesagt. | The board said no.
r Kommissar | Der *Kommissar* stellt viele Fragen. | The inspector asks a lot of questions.
zahlreich | *Zahlreiche* Gäste kamen zu spät. | Numerous guests arrived late.
lückenlos | Sein Alibi ist nicht *lückenlos*. | His alibi isn't without gaps.
e Leichtathletik | In der *Leichtathletik* läuft und springt man. | In athletics you run and jump.
e Kritik | Mit *Kritik* kann er nicht umgehen. | He can't handle criticism.
dumpf | Ich hörte einen *dumpfen* Knall. | I heard a dull bang.
e Verordnung | Die neue *Verordnung* gilt ab Montag. | The new decree applies from Monday.
wortwörtlich | Das hat er *wortwörtlich* gesagt. | He said that word for word.
ergiebig | Das Gespräch war sehr *ergiebig*. | The conversation was very productive.
e Errungenschaft | Das Internet ist eine große *Errungenschaft*. | The internet is a great achievement.
einbeziehen | Wir wollen alle Kollegen *einbeziehen*. | We want to include all colleagues.
e Zielgruppe | Junge Leute sind unsere *Zielgruppe*. | Young people are our target group.
r Artenverlust | Der *Artenverlust* geht immer schneller. | The loss of species is getting faster and faster.
unterliegen | Die Preise *unterliegen* starken Schwankungen. | Prices are subject to strong fluctuations.
scheiße | Ich fühl mich heute echt *scheiße*. | I feel really shitty today.
s Mittel | Das ist ein gutes *Mittel* gegen Husten. | That's a good remedy for a cough.
r Fahrschüler | Vorsicht, vor uns fährt ein *Fahrschüler*. | Careful, there's a learner driver in front of us.
spießig | Früher fand ich Gärten *spießig*. | I used to find gardens stuffy.
motiviert | Heute bin ich richtig *motiviert*. | I'm really motivated today.
genehmigen | Der Chef hat meinen Urlaub *genehmigt*. | The boss approved my holiday.
präsentieren | Morgen *präsentieren* wir unsere Ideen. | Tomorrow we're presenting our ideas.
angeln | Opa geht jeden Samstag *angeln*. | Grandpa goes fishing every Saturday.
zufällig | Ich hab sie *zufällig* getroffen. | I met her by chance.
unterbrechen | Darf ich dich kurz *unterbrechen*? | May I interrupt you for a moment?
anfangen mit | Wann *fangen* wir *mit* dem Essen *an*? | When do we start eating?
hüpfen | Der Frosch *hüpft* ins Wasser. | The frog hops into the water.
mangelhaft | Die Arbeit war leider *mangelhaft*. | Unfortunately the work was deficient.
einbüßen | Er hat viel Vertrauen *eingebüßt*. | He has forfeited a lot of trust.
pennen | Kann ich heute bei dir *pennen*? | Can I crash at yours tonight?
r Staatsanwalt | Der *Staatsanwalt* fordert fünf Jahre Haft. | The prosecutor is demanding five years in prison.
r Aufsichtsrat | Der *Aufsichtsrat* trifft sich viermal im Jahr. | The supervisory board meets four times a year.
unterstellen | Willst du mir etwas *unterstellen*? | Are you insinuating something?
ernüchternd | Das Ergebnis ist *ernüchternd*. | The result is sobering.
e Fassade | Die *Fassade* wird gerade renoviert. | The façade is being renovated.
r Lachsmiley | Nach jedem Satz kommt ein *Lachsmiley*. | There's a laughing face after every sentence.
untergehen | Im Winter *geht* die Sonne schon um vier unter. | In winter the sun sets as early as four.
Einfluss haben auf | Das Wetter *hat Einfluss auf* meine Laune. | The weather has an influence on my mood.
r Bestseller | Ihr Roman wurde sofort ein *Bestseller*. | Her novel became a bestseller straight away.
bohren | Der Nachbar *bohrt* schon wieder. | The neighbour is drilling again.
durchsichtig | Das Kleid ist ja *durchsichtig*! | That dress is see-through!
e Vorschrift | So ist nun mal die *Vorschrift*. | Those are the rules, I'm afraid.
andeutungsweise | Er hat es nur *andeutungsweise* gesagt. | He only hinted at it.
widersprüchlich sein | Seine Aussagen *sind widersprüchlich*. | His statements are contradictory.
kalkulieren | Wir müssen genau *kalkulieren*. | We have to calculate carefully.
temperamentvoll | Sie ist eine *temperamentvolle* Frau. | She's a spirited woman.
ausgeglichen | Seit dem Urlaub ist er viel *ausgeglichener*. | He's been much more balanced since the holiday.
verlängern | Ich muss meinen Pass *verlängern*. | I have to renew my passport.
delegieren | Ein guter Chef kann *delegieren*. | A good boss can delegate.
reiten | Kannst du *reiten*? | Can you ride a horse?
sich etwas merken | Das muss ich mir *merken*. | I have to remember that.
nd | ich kann heute *nd* | I can't today
umkippen | Pass auf, das Glas *kippt* um! | Careful, the glass is tipping over!
einhergehen mit | Freiheit *geht mit* Verantwortung *einher*. | Freedom goes hand in hand with responsibility.
s Rennen | Wer hat das *Rennen* gewonnen? | Who won the race?
knorke | Das ist ja *knorke*! | That's groovy!
r Verbraucher | Die *Verbraucher* zahlen am Ende mehr. | In the end consumers pay more.
e Anerkennung | Für die Arbeit bekam sie viel *Anerkennung*. | She got a lot of recognition for the work.
e Nutzung | Die *Nutzung* der App ist kostenlos. | Use of the app is free.
verbinden | Können Sie mich mit Frau Klein *verbinden*? | Can you put me through to Ms Klein?
e Umarmung | Ich brauche jetzt eine *Umarmung*. | I need a hug right now.
untersagen | Das Rauchen ist hier *untersagt*. | Smoking is prohibited here.
mehrdeutig | Der Satz ist leider *mehrdeutig*. | Unfortunately the sentence is ambiguous.
fadenscheinig | Das ist eine *fadenscheinige* Ausrede. | That's a flimsy excuse.
s Feingefühl | Da braucht man etwas *Feingefühl*. | You need a bit of tact there.
tanken | Wir müssen noch *tanken*. | We still have to fill up.
undicht | Das Dach ist *undicht*. | The roof is leaky.
s Ökosystem | Der See ist ein empfindliches *Ökosystem*. | The lake is a sensitive ecosystem.
ohrenbetäubend | Der Lärm war *ohrenbetäubend*. | The noise was deafening.
tatsächlich | Er hat *tatsächlich* gewonnen! | He actually won!
entgegenwirken | Wie kann man dem Stress *entgegenwirken*? | How can you counteract the stress?
s Geständnis | Ich muss dir ein *Geständnis* machen. | I have a confession to make.
e Ehrenfrau | Sie hat dichtgehalten, eine echte *Ehrenfrau*! | She kept quiet, a real legend!
aufhören mit | *Hör* bitte *mit* dem Lärm *auf*! | Please stop that noise!
krabbeln | Unser Baby *krabbelt* schon. | Our baby is already crawling.
r Konkurrent | Sein größter *Konkurrent* ist sein Bruder. | His biggest rival is his brother.
veranlassen | Was hat dich dazu *veranlasst*? | What prompted you to do that?
warmherzig | Meine Tante ist sehr *warmherzig*. | My aunt is very warm-hearted.
sorglos | Kinder sind oft so *sorglos*. | Children are often so carefree.
liefern | Wann können Sie *liefern*? | When can you deliver?
verflixt | *Verflixt*, wo ist mein Schlüssel? | Darn, where's my key?
befördern | Letzte Woche wurde sie *befördert*. | She was promoted last week.
segeln | Wir wollen einmal um die Welt *segeln*. | We want to sail round the world.
e Richtlinie | Es gibt dafür klare *Richtlinien*. | There are clear guidelines for that.
ausdrücklich | Ich hab dich *ausdrücklich* gewarnt. | I expressly warned you.
e Mama | *Mama*, wo sind meine Socken? | Mum, where are my socks?
glänzend | Sie hat *glänzende* Augen. | She has shining eyes.
Verständnis haben für | Dafür *habe* ich volles *Verständnis*. | I completely understand that.
facettenreich | Die Figur ist sehr *facettenreich*. | The character is very multifaceted.
e Gegebenheit | Wir passen uns den *Gegebenheiten* an. | We adapt to the circumstances.
verbringen | Wo *verbringt* ihr den Sommer? | Where are you spending the summer?
sägen | Er *sägt* den Ast vom Baum. | He's sawing the branch off the tree.
e Benachrichtigung | Ich hab alle *Benachrichtigungen* ausgeschaltet. | I've turned off all notifications.
entkräften | Dieses Argument kann ich leicht *entkräften*. | I can easily refute this argument.
r Konsum | Unser *Konsum* schadet der Umwelt. | Our consumption harms the environment.
e Bestätigung | Sie bekommen eine *Bestätigung* per E-Mail. | You'll get a confirmation by email.
e Öffentlichkeit | Er küsst sie nie in der *Öffentlichkeit*. | He never kisses her in public.
mühsam | Der Weg nach oben ist *mühsam*. | The way up is laborious.
veranstalten | Wir *veranstalten* ein großes Fest. | We're hosting a big party.
matt | Seit der Grippe fühle ich mich *matt*. | I've felt weary since the flu.
freiwillig | Das mache ich nicht *freiwillig*. | I'm not doing that voluntarily.
verletzen | Deine Worte haben mich *verletzt*. | Your words hurt me.
wsl | komm *wsl* später | probably coming later
e Unschuld | Er schwört seine *Unschuld*. | He swears he's innocent.
befürworten | Viele *befürworten* das neue Gesetz. | Many support the new law.
aufstocken | Sie will ihre Stunden *aufstocken*. | She wants to increase her hours.
bremsen | Er konnte nicht mehr *bremsen*. | He couldn't brake any more.
zickig | Sei nicht so *zickig*! | Don't be so bitchy!
schuldig | Fühlst du dich *schuldig*? | Do you feel guilty?
sich lohnen für | Die Reise hat *sich für* uns *gelohnt*. | The trip paid off for us.
entlassen | Die Firma hat hundert Leute *entlassen*. | The company dismissed a hundred people.
rudern | Sie *rudern* über den See. | They're rowing across the lake.
kacke | Der Film war echt *kacke*. | The film was really crappy.
entrichten | Die Gebühr ist bar zu *entrichten*. | The fee is to be paid in cash.
e Wüstenbildung | Bäume helfen gegen die *Wüstenbildung*. | Trees help against desertification.
gediegen | Das Hotel ist alt, aber *gediegen*. | The hotel is old but tasteful.
e Gratwanderung | Das ist immer eine *Gratwanderung*. | It's always a balancing act.
e Konkurrenz | Die *Konkurrenz* schläft nicht. | The competition never sleeps.
spannungsgeladen | Die Stimmung war *spannungsgeladen*. | The atmosphere was charged with tension.
sich überlegen | Das muss ich mir noch *überlegen*. | I still have to think that over.
ausrutschen | Ich bin auf dem Eis *ausgerutscht*. | I slipped on the ice.
sich beschäftigen mit | Sie *beschäftigt sich* viel *mit* Musik. | She spends a lot of time on music.
schaukeln | Das Boot *schaukelt* ganz schön. | The boat is rocking quite a bit.
r Verstoß | Das ist ein *Verstoß* gegen die Regeln. | That's a violation of the rules.
stillschweigend | Alle haben es *stillschweigend* akzeptiert. | Everyone tacitly accepted it.
verbreiten | Wer *verbreitet* denn so was? | Who spreads things like that?
mutmaßlich | Der *mutmaßliche* Täter schweigt. | The alleged culprit is staying silent.
verlassen | Sie hat die Stadt *verlassen*. | She has left the city.
futtern | Beim Film *futtern* wir Chips. | We munch crisps during the film.
lautlos | Stell dein Handy bitte auf *lautlos*. | Please put your phone on silent.
klebrig | Meine Finger sind ganz *klebrig*. | My fingers are really sticky.
tschö | *Tschö*, bis nächste Woche! | Bye, see you next week!
e Ablehnung | Mit einer *Ablehnung* hatte ich nicht gerechnet. | I hadn't expected a rejection.
e Phase | Das ist nur eine *Phase*. | It's just a phase.
erachten als | Ich *erachte* das *als* wichtig. | I deem that important.
Wert legen auf | Sie *legt* viel *Wert auf* gutes Essen. | She attaches great importance to good food.
geläufig | Das Wort ist mir nicht *geläufig*. | I'm not familiar with the word.
s Gedankengut | Dieses *Gedankengut* ist gefährlich. | This body of thought is dangerous.
schrauben | Er *schraubt* gern an alten Autos. | He likes tinkering with old cars.
zurückhaltend | Am Anfang war sie sehr *zurückhaltend*. | At the start she was very reserved.
unschuldig | Ich bin *unschuldig*, ich schwöre! | I'm innocent, I swear!
ausbilden | Wir *bilden* junge Leute aus. | We train young people.
tauchen | Im Urlaub will ich *tauchen* lernen. | I want to learn to dive on holiday.
verfolgen | Ich glaube, der Mann *verfolgt* uns. | I think that man is following us.
verlangen | Das kannst du nicht von mir *verlangen*! | You can't demand that of me!
barfuß | Im Sommer laufe ich gern *barfuß*. | In summer I like walking barefoot.
dehnen | Nach dem Laufen immer *dehnen*! | Always stretch after running!
rutschig | Achtung, der Boden ist *rutschig*! | Careful, the floor is slippery!
erahnen | Im Nebel kann man den Berg nur *erahnen*. | In the fog you can only guess where the mountain is.
unterhaltsam | Das Buch ist sehr *unterhaltsam*. | The book is very entertaining.
r Jahresabschluss | Im März muss der *Jahresabschluss* fertig sein. | The annual accounts have to be ready in March.
naheliegend | Das ist die *naheliegendste* Lösung. | That's the most obvious solution.
überholen | Hier darf man nicht *überholen*. | You're not allowed to overtake here.
r Beschluss | Der *Beschluss* gilt für alle. | The resolution applies to everyone.
unverblümt | Sie sagt *unverblümt* ihre Meinung. | She bluntly says what she thinks.
r Meeresspiegel | Der *Meeresspiegel* steigt jedes Jahr. | The sea level rises every year.
vermischen | Öl und Wasser kann man nicht *vermischen*. | You can't mix oil and water.
verlagern | Die Firma *verlagert* die Arbeit ins Ausland. | The company is shifting the work abroad.
gravierend | Das war ein *gravierender* Fehler. | That was a serious mistake.
r Inbegriff | Er ist der *Inbegriff* von Geduld. | He's the epitome of patience.
rechnen mit | Damit hatte ich nicht *gerechnet*. | I hadn't expected that.
toben | Die Kinder *toben* im Garten. | The children are romping in the garden.
r Wettbewerber | Unsere *Wettbewerber* sind billiger. | Our competitors are cheaper.
e Belastung | Der Lärm ist eine große *Belastung*. | The noise is a big strain.
erwägen | Wir *erwägen* einen Umzug. | We're considering a move.
verschwommen | Ohne Brille sehe ich alles *verschwommen*. | Without glasses everything looks blurry.
zugeben | *Gib* doch zu, dass du es warst! | Just admit it was you!
arrogant | Er wirkt *arrogant*, ist aber nur schüchtern. | He seems arrogant but he's just shy.
beruhigen | Die Musik *beruhigt* das Baby. | The music calms the baby.
zuständig | Wer ist hier *zuständig*? | Who's in charge here?
e Ebbe | Bei *Ebbe* kann man zur Insel laufen. | At low tide you can walk to the island.
verpacken | Kannst du das als Geschenk *verpacken*? | Can you gift-wrap that?
sich verstecken | Wo hast du dich *versteckt*? | Where were you hiding?
hinken | Der Hund *hinkt* seit gestern. | The dog has been limping since yesterday.
Sport treiben | Ich sollte mehr *Sport treiben*. | I should do more sport.
auf Deutsch | Wie sagt man das *auf Deutsch*? | How do you say that in German?
vermeintlich | Der *vermeintliche* Arzt war gar keiner. | The supposed doctor wasn't one at all.
langatmig | Der Vortrag war sehr *langatmig*. | The talk was very long-winded.
gedämpft | Wir hörten *gedämpfte* Stimmen. | We heard muted voices.
oberste | Das Buch liegt im *obersten* Fach. | The book is on the top shelf.
grotesk | Die ganze Lage ist *grotesk*. | The whole situation is grotesque.
e Kluft | Die *Kluft* zwischen Arm und Reich wächst. | The gulf between rich and poor is growing.
flirten | *Flirtest* du gerade mit mir? | Are you flirting with me?
hämmern | Mein Kopf *hämmert*. | My head is pounding.
erwidern | Darauf konnte er nichts *erwidern*. | He couldn't reply anything to that.
e Krise | Wir haben die *Krise* überstanden. | We got through the crisis.
staubig | Die Bücher sind ganz *staubig*. | The books are really dusty.
dufte | Opa findet alles *dufte*. | Grandpa thinks everything is swell.
e Zuständigkeit | Das fällt nicht in meine *Zuständigkeit*. | That's not within my jurisdiction.
beiläufig | Sie hat es nur *beiläufig* erwähnt. | She only mentioned it in passing.
turnen | Dienstags *turnt* sie im Verein. | On Tuesdays she does gymnastics at the club.
brav | Warst du heute auch *brav*? | Have you been good today?
erschrecken | Hast du mich *erschreckt*! | You gave me such a fright!
kostenpflichtig | Achtung, die Nummer ist *kostenpflichtig*. | Careful, there's a charge for that number.
qualifiziert | Sie ist für die Stelle gut *qualifiziert*. | She's well qualified for the job.
e Flut | Bei *Flut* ist der Strand weg. | At high tide the beach is gone.
lenken | Kannst du kurz *lenken*? | Can you steer for a second?
r Nutzername | Der *Nutzername* ist schon vergeben. | The username is already taken.
vermerken | Das ist im Kalender *vermerkt*. | It's noted in the calendar.
auswandern | Nächstes Jahr wollen sie *auswandern*. | They want to emigrate next year.
meiner Meinung nach | *Meiner Meinung nach* ist das Unsinn. | In my opinion that's nonsense.
s Pfand | Auf die Flasche gibt es *Pfand*. | There's a deposit on the bottle.
festigen | Übung *festigt* das Wissen. | Practice consolidates knowledge.
telefonieren mit | Ich *telefoniere* gerade *mit* Oma. | I'm on the phone to grandma.
würfeln | Du musst eine Sechs *würfeln*. | You have to roll a six.
verschwenden | *Verschwende* nicht so viel Wasser! | Don't waste so much water!
heikel | Das ist ein *heikles* Thema. | That's a delicate subject.
r Konsens | Darüber gibt es einen breiten *Konsens*. | There's broad consensus on that.
rostig | Das Fahrrad ist schon ganz *rostig*. | The bike is all rusty.
rasch | Wir brauchen eine *rasche* Lösung. | We need a swift solution.
mit Absicht | Das war doch nicht *mit Absicht*! | It wasn't deliberate!
verhaften | Die Polizei hat ihn *verhaftet*. | The police arrested him.
berührend | Das Lied ist so *berührend*. | The song is so touching.
verpflichten | Das *verpflichtet* Sie zu nichts. | That doesn't oblige you to do anything.
Zeit verschwenden | Lass uns keine *Zeit verschwenden*. | Let's not waste any time.
versorgen | Wer *versorgt* die Katze, wenn du weg bist? | Who looks after the cat when you're away?
gedeihen | Die Pflanzen *gedeihen* hier gut. | The plants thrive here.
investieren | Ich will mehr Zeit *investieren*. | I want to invest more time.
gemein | Das war echt *gemein* von dir. | That was really mean of you.
bereuen | Das wirst du noch *bereuen*! | You'll regret that!
inklusive | Ist das Frühstück *inklusive*? | Is breakfast included?
e Strömung | Vorsicht, die *Strömung* ist hier stark. | Careful, the current is strong here.
e Befugnis | Dazu haben Sie keine *Befugnis*. | You have no authority to do that.
unumwunden | Er gab es *unumwunden* zu. | He frankly admitted it.
einsichtig | Nach dem Gespräch war er *einsichtig*. | After the talk he saw reason.
sich krankmelden | Ich musste mich heute *krankmelden*. | I had to call in sick today.
zerbrechlich | Vorsicht, das ist *zerbrechlich*! | Careful, that's fragile!
hinfällig | Damit ist der Vertrag *hinfällig*. | That makes the contract void.
e Kehrseite | Das ist die *Kehrseite* der Medaille. | That's the other side of the coin.
sich verspäten | Der Zug *verspätet* sich um zehn Minuten. | The train is ten minutes late.
balancieren | Sie *balanciert* auf der Mauer. | She's balancing on the wall.
einwandern | Meine Großeltern sind in den Sechzigern *eingewandert*. | My grandparents immigrated in the sixties.
unbewusst | Das hab ich ganz *unbewusst* gemacht. | I did that completely unconsciously.
im Vergleich zu | *Im Vergleich zu* gestern ist es warm. | Compared to yesterday it's warm.
r Rückblick | Im *Rückblick* war es eine schöne Zeit. | Looking back, it was a lovely time.
verstärken | Das *verstärkt* nur das Problem. | That only makes the problem stronger.
versichern | Ich *versichere* dir, es ist alles in Ordnung. | I assure you everything's all right.
hörbar | Der Unterschied ist kaum *hörbar*. | The difference is barely audible.
gelten als | Sie *gilt als* sehr streng. | She's regarded as very strict.
sachlich | Bleiben wir bitte *sachlich*! | Let's stick to the facts, please!
jmd | kennt *jmd* einen guten Arzt? | does somebody know a good doctor?
blinken | Du musst *blinken*, bevor du abbiegst! | You have to indicate before you turn!
s Grundwasser | Das *Grundwasser* wird knapp. | Groundwater is getting scarce.
vergleichen mit | *Vergleich* dich nicht *mit* anderen! | Don't compare yourself with others!
s Händchenhalten | Beim *Händchenhalten* wurde er ganz rot. | He went all red holding hands.
zaubern | Kann der Mann wirklich *zaubern*? | Can the man really do magic?
im Durchschnitt | *Im Durchschnitt* braucht man drei Monate. | On average it takes three months.
lila | Oma hat jetzt *lila* Haare! | Grandma has purple hair now!
ermitteln | Die Polizei *ermittelt* noch. | The police are still investigating.
sehenswert | Die Altstadt ist wirklich *sehenswert*. | The old town is really worth seeing.
verteilen | Kannst du die Karten *verteilen*? | Can you hand out the cards?
bewundern | Ich *bewundere* deine Geduld. | I admire your patience.
wertlos | Das alte Geld ist heute *wertlos*. | The old money is worthless today.
erreichbar | Bist du heute Abend *erreichbar*? | Can I reach you tonight?
r Anker | Der Kapitän lässt den *Anker* fallen. | The captain drops the anchor.
r Ehrenmann | Danke, du bist ein *Ehrenmann*! | Thanks, you're a legend!
immens | Der Druck ist *immens*. | The pressure is immense.
e Legitimität | Viele zweifeln an der *Legitimität* der Wahl. | Many doubt the legitimacy of the election.
verspüren | Ich *verspüre* keine Lust dazu. | I feel no desire to do that.
herbeiführen | Wir müssen eine Entscheidung *herbeiführen*. | We have to bring about a decision.
gründen | Sie wollen eine Band *gründen*. | They want to start a band.
r Geschädigte | Der *Geschädigte* bekommt sein Geld zurück. | The injured party gets his money back.
scherzhaft | Das war nur *scherzhaft* gemeint. | That was only meant jokingly.
sich Mühe geben | Du musst dir mehr *Mühe geben*. | You have to make more of an effort.
orange | Der Himmel war ganz *orange*. | The sky was completely orange.
verwenden | Dieses Wort *verwendet* man selten. | This word is rarely used.
schleichend | Das ist ein *schleichender* Prozess. | It's a creeping process.
r Papa | Mein *Papa* kann alles reparieren. | My dad can fix anything.
sich integrieren | Im Verein kann man sich gut *integrieren*. | A club is a good place to integrate.
geistig | Oma ist *geistig* noch topfit. | Grandma's mind is still razor-sharp.
im Gegensatz zu | *Im Gegensatz zu* dir bin ich pünktlich. | In contrast to you, I'm on time.
r Schaden | Wer bezahlt den *Schaden*? | Who pays for the damage?
herleiten | Kann man das *herleiten*? | Can you derive that?
befestigen | Wie *befestige* ich das an der Wand? | How do I fix this to the wall?
vertreten | Wer *vertritt* dich im Urlaub? | Who stands in for you when you're on holiday?
implizit | *Implizit* hat sie Ja gesagt. | Implicitly she said yes.
ätzend | Dieses Warten ist so *ätzend*. | This waiting is so annoying.
s Leitbild | Unser *Leitbild* hängt im Flur. | Our mission statement hangs in the hall.
besiegen | Er hat den Krebs *besiegt*. | He beat cancer.
im Gegenteil | Ich bin nicht böse, *im Gegenteil*! | I'm not angry, on the contrary!
grausam | Das Ende vom Film ist *grausam*. | The ending of the film is cruel.
enttäuschen | Du hast mich sehr *enttäuscht*. | You've really disappointed me.
bar bezahlen | Kann ich auch *bar bezahlen*? | Can I pay cash as well?
abwesend | Sie ist bis Montag *abwesend*. | She's absent until Monday.
s Ruder | Wir haben ein *Ruder* verloren! | We've lost an oar!
gestehen | Ich muss dir etwas *gestehen*. | I have to confess something to you.
unbestritten | Sie ist *unbestritten* die Beste. | She's undisputedly the best.
sich überarbeiten | *Überarbeite* dich nicht! | Don't overwork yourself!
daten | Seit wann *datet* ihr euch? | How long have you two been dating?
anschnallen | Bitte alle *anschnallen*! | Everybody buckle up, please!
verwechseln | Ich *verwechsle* die beiden immer. | I always mix those two up.
türkis | Das Meer ist hier ganz *türkis*. | The sea is really turquoise here.
Angst haben vor | *Hast* du *Angst vor* Hunden? | Are you afraid of dogs?
erraten | Du wirst es nie *erraten*! | You'll never guess!
umweltfreundlich | Die Bahn ist *umweltfreundlicher* als das Auto. | The train is more environmentally friendly than the car.
sich einigen | Könnt ihr euch bitte *einigen*? | Can you please come to an agreement?
schweben | Ein Ballon *schwebt* über der Stadt. | A balloon is floating above the city.
schlürfen | *Schlürf* bitte nicht so laut! | Please don't slurp so loudly!
hervorrufen | Nüsse können eine Allergie *hervorrufen*. | Nuts can trigger an allergy.
exportieren | Das Land *exportiert* viele Autos. | The country exports a lot of cars.
s Testament | Opa hat sein *Testament* geändert. | Grandpa changed his will.
spöttisch | Warum lachst du so *spöttisch*? | Why are you laughing so mockingly?
melodisch | Ihre Stimme ist sehr *melodisch*. | Her voice is very melodic.
pervers | Das ist doch *pervers* teuer! | That's insanely expensive!
verwandeln | Der Frosch *verwandelt* sich in einen Prinzen. | The frog turns into a prince.
sorgfältig | Lies den Vertrag *sorgfältig* durch. | Read the contract carefully.
verwöhnen | Oma *verwöhnt* uns immer. | Grandma always spoils us.
explizit | Das steht nicht *explizit* im Vertrag. | That isn't stated explicitly in the contract.
e Mündigkeit | Kant schrieb viel über die *Mündigkeit*. | Kant wrote a lot about autonomy.
sich Sorgen machen | Du musst dir keine *Sorgen machen*. | You don't need to worry.
spenden | Ich will Blut *spenden*. | I want to donate blood.
seelisch | Körperlich geht es ihr gut, *seelisch* nicht. | Physically she's fine, emotionally she isn't.
auf der einen Seite | *Auf der einen Seite* hast du recht. | On the one hand you're right.
s Schicksal | Vielleicht war es *Schicksal*. | Maybe it was fate.
beige | Die *beige* Jacke passt zu allem. | The beige jacket goes with everything.
hinterhältig | Das war ganz schön *hinterhältig*! | That was pretty sneaky!
beneiden | Ich *beneide* dich um deine Ruhe. | I envy you your calm.
anwesend | Sind alle *anwesend*? | Is everyone present?
s Segel | Das Boot hat ein rotes *Segel*. | The boat has a red sail.
innewohnen | Jedem Anfang *wohnt* ein Zauber *inne*. | There's magic in every beginning.
im Allgemeinen | *Im Allgemeinen* bin ich zufrieden. | In general I'm satisfied.
voraussagen | Das konnte niemand *voraussagen*. | Nobody could predict that.
wagen | Ich *wage* es kaum zu fragen. | I hardly dare to ask.
dichten | Nach zwei Gläsern Wein fängt er an zu *dichten*. | After two glasses of wine he starts writing poetry.
leugnen | Es hat keinen Sinn, es zu *leugnen*. | There's no point in denying it.
e Autokorrektur | Die *Autokorrektur* hat den Satz ruiniert. | Autocorrect ruined the sentence.
montieren | Er *montiert* die Lampe an der Decke. | He's fitting the lamp to the ceiling.
irreführend | Der Titel ist völlig *irreführend*. | The title is completely misleading.
e Nachsicht | Hab bitte etwas *Nachsicht* mit ihm. | Please be a little lenient with him.
verteidigen | Warum *verteidigst* du ihn immer? | Why do you always defend him?
golden | Sie trägt eine *goldene* Kette. | She's wearing a golden necklace.
spürbar | Es wird *spürbar* kälter. | It's getting noticeably colder.
abschleppen | Die Polizei hat mein Auto *abgeschleppt*. | The police towed my car away.
anfechten | Sie will das Testament *anfechten*. | She wants to contest the will.
e Nuance | Es fehlt nur eine *Nuance*. | It's only off by a shade.
sich schützen vor | *Schütz dich vor* der Sonne! | Protect yourself from the sun!
kichern | Die Mädchen *kichern* die ganze Zeit. | The girls keep giggling.
importieren | Deutschland *importiert* viel Obst. | Germany imports a lot of fruit.
konstatieren | Der Arzt *konstatierte* eine leichte Besserung. | The doctor observed a slight improvement.
bedroht | Der Tiger ist vom Aussterben *bedroht*. | The tiger is threatened with extinction.
vorgehen | Wie sollen wir *vorgehen*? | How should we proceed?
intelligent | Das ist ein sehr *intelligenter* Hund. | That's a very intelligent dog.
trauern | Sie *trauert* noch um ihren Mann. | She's still grieving for her husband.
Steuern zahlen | Jeder muss *Steuern zahlen*. | Everyone has to pay taxes.
überfordert | Ich bin gerade total *überfordert*. | I'm totally overwhelmed right now.
s Boot | Wir sind mit dem *Boot* gekommen. | We came by boat.
ich bin der Meinung, dass | *Ich bin der Meinung, dass* er recht hat. | I am of the opinion that he's right.
ausgebrannt | Nach dem Projekt war sie *ausgebrannt*. | She was burnt out after the project.
diskriminieren | Niemand darf *diskriminiert* werden. | Nobody may be discriminated against.
körperlich | Die Arbeit ist *körperlich* sehr schwer. | The work is physically very hard.
im Hinblick auf | *Im Hinblick auf* den Winter kaufen wir Holz. | With a view to winter we're buying wood.
r Schritt | Der erste *Schritt* ist der schwerste. | The first step is the hardest.
silbern | Das *silberne* Auto gehört uns. | The silver car is ours.
kontraproduktiv | Zu viel Druck ist *kontraproduktiv*. | Too much pressure is counterproductive.
e Notwendigkeit | Ich sehe dafür keine *Notwendigkeit*. | I see no need for that.
wecken | Kannst du mich um sechs *wecken*? | Can you wake me at six?
Gefahr laufen | Wir *laufen Gefahr*, den Zug zu verpassen. | We run the risk of missing the train.
bzgl | Frage *bzgl* morgen: wann genau? | Question regarding tomorrow: when exactly?
sich versprechen | Sorry, ich hab mich *versprochen*. | Sorry, slip of the tongue.
wackeln | Der Tisch *wackelt*. | The table is wobbling.
legitimieren | Erfolg *legitimiert* nicht alles. | Success doesn't legitimise everything.
unter anderem | Sie spricht *unter anderem* Japanisch. | Among other things she speaks Japanese.
komponieren | Mit sechs hat er schon Lieder *komponiert*. | At six he was already composing songs.
eintönig | Die Arbeit ist mir zu *eintönig*. | The work is too monotonous for me.
erpressen | Willst du mich etwa *erpressen*? | Are you trying to blackmail me?
vorliegen | Uns *liegt* noch keine Antwort vor. | We don't have an answer yet.
wirken | Die Tablette *wirkt* schon. | The tablet is already working.
aussagen | Sie muss vor Gericht *aussagen*. | She has to testify in court.
r Unterton | Ich mag deinen *Unterton* nicht. | I don't like your undertone.
lebhaft | Es gab eine *lebhafte* Diskussion. | There was a lively discussion.
seufzen | Warum *seufzt* du denn so? | Why are you sighing like that?
Geld ausgeben | Ich will nicht so viel *Geld ausgeben*. | I don't want to spend so much money.
ausgebucht | Das Hotel ist leider *ausgebucht*. | Unfortunately the hotel is fully booked.
e Muschel | Wir sammeln *Muscheln* am Strand. | We're collecting shells on the beach.
dunkelblau | Er trägt einen *dunkelblauen* Anzug. | He's wearing a dark blue suit.
werben | Sie *werben* überall für das neue Handy. | They're advertising the new phone everywhere.
missachten | Er hat das Stoppschild *missachtet*. | He ignored the stop sign.
angreifen | Die Katze hat den Hund *angegriffen*! | The cat attacked the dog!
lapidar | Seine Antwort war sehr *lapidar*. | His answer was very terse.
e Obergrenze | Es gibt eine *Obergrenze* von hundert Euro. | There's an upper limit of a hundred euros.
zusammenstoßen | Zwei Autos sind *zusammengestoßen*. | Two cars collided.
warnen vor | Ich hab dich *vor* ihm *gewarnt*. | I warned you about him.
spucken | Das Baby hat auf mein Hemd *gespuckt*. | The baby spat up on my shirt.
vorführen | Er *führt* uns sein neues Fahrrad vor. | He's showing us his new bike.
anhimmeln | Sie *himmelt* den Sänger an. | She adores the singer.
benachteiligen | Das Gesetz *benachteiligt* Familien. | The law disadvantages families.
süchtig | Ich bin *süchtig* nach dieser Serie. | I'm addicted to this series.
in Bezug auf | *In Bezug auf* Essen bin ich einfach. | When it comes to food I'm easy to please.
r Sinn | Das macht keinen *Sinn*. | That makes no sense.
ade | *Ade*, schönen Tag noch! | Goodbye, have a nice day!
biologisch | Das Gemüse ist aus *biologischem* Anbau. | The vegetables are organically grown.
zum Beispiel | Im Sommer, *zum Beispiel*, essen wir draußen. | In summer, for example, we eat outside.
überzeugend | Das klingt *überzeugend*. | That sounds convincing.
mutmaßen | Über den Grund kann man nur *mutmaßen*. | We can only guess at the reason.
inszenieren | Er *inszeniert* ein Stück von Schiller. | He's staging a play by Schiller.
hellgrün | Die Wände sind *hellgrün*. | The walls are light green.
überfallen | Gestern wurde die Bank *überfallen*. | The bank was robbed yesterday.
im Stich lassen | Ich *lasse* dich nicht *im Stich*. | I won't leave you in the lurch.
wahrsagen | Die Frau auf dem Markt kann *wahrsagen*. | The woman at the market can tell fortunes.
pflichtbewusst | Sie ist sehr *pflichtbewusst*. | She's very dutiful.
jubeln | Die Fans *jubeln* nach dem Tor. | The fans are cheering after the goal.
Schulden machen | Dafür will ich keine *Schulden machen*. | I don't want to get into debt for that.
im Büro | Ich bin noch *im Büro*. | I'm still at the office.
e Qualle | Ich bin auf eine *Qualle* getreten! | I stepped on a jellyfish!
latent | Die Gefahr ist *latent* immer da. | The danger is always there, latently.
nervig | Der Lärm ist so *nervig*. | The noise is so annoying.
s Paradox | Das ist doch ein *Paradox*. | That's a paradox.
zweifeln | Ich *zweifle* nicht an dir. | I don't doubt you.
es kommt darauf an, ob | *Es kommt darauf an, ob* du Zeit hast. | It depends on whether you have time.
termingerecht | Wir haben *termingerecht* geliefert. | We delivered on schedule.
beglaubigen | Die Kopie muss *beglaubigt* sein. | The copy has to be certified.
e Redewendung | Diese *Redewendung* kannte ich noch nicht. | I didn't know this idiom yet.
vermarkten | Sie *vermarktet* ihre Seife im Internet. | She markets her soap on the internet.
nahelegen | Der Arzt hat mir *nahegelegt*, weniger zu arbeiten. | The doctor strongly suggested I work less.
farbig | Ich mag *farbige* Wände. | I like coloured walls.
sich benehmen | Kannst du dich bitte *benehmen*? | Can you please behave?
kreisen | Die Erde *kreist* um die Sonne. | The Earth circles the sun.
stumm | Vor Schreck war er *stumm*. | He was speechless with shock.
zwingen | Niemand *zwingt* dich dazu. | Nobody is forcing you to do it.
protestieren | Tausende *protestieren* gegen das Gesetz. | Thousands are protesting against the law.
angespannt | Du wirkst heute so *angespannt*. | You seem so tense today.
auf diese Weise | *Auf diese Weise* sparen wir Zeit. | In this way we save time.
wild | Die Kinder sind heute ganz *wild*. | The children are really wild today.
e Strecke | Die *Strecke* ist zehn Kilometer lang. | The route is ten kilometres long.
zurückführen auf | Das kann man *auf* einen Fehler *zurückführen*. | That can be traced back to a mistake.
abdichten | Wir müssen das Fenster *abdichten*. | We have to seal the window.
übersichtlich | Die Seite ist sehr *übersichtlich*. | The page is very clearly laid out.
Gas geben | *Gib Gas*, wir sind spät dran! | Step on it, we're late!
sich ärgern über | Ich *ärgere mich über* den Fehler. | I'm annoyed about the mistake.
sabbern | Das Baby *sabbert* auf mein T-Shirt. | The baby is dribbling on my T-shirt.
makellos | Ihre Haut ist *makellos*. | Her skin is flawless.
p Klamotten | Ich brauche neue *Klamotten*. | I need new clothes.
applaudieren | Alle standen auf und *applaudierten*. | Everyone stood up and applauded.
plädieren für | Ich *plädiere für* eine Pause. | I'm arguing for a break.
weise | Das war eine *weise* Entscheidung. | That was a wise decision.
ertragen | Ich kann den Lärm nicht mehr *ertragen*. | I can't bear the noise any more.
e Nähe | Bleib bitte in meiner *Nähe*. | Please stay close to me.
persönlich abgeben | Den Antrag muss man *persönlich abgeben*. | You have to hand in the application in person.
im Homeoffice | Freitags arbeite ich *im Homeoffice*. | On Fridays I work from home.
e Möwe | Eine *Möwe* hat mein Eis geklaut! | A seagull stole my ice cream!
einbrechen | Bei uns wurde *eingebrochen*. | We had a break-in.
klimaneutral | Bis 2045 will das Land *klimaneutral* sein. | The country wants to be climate-neutral by 2045.
saukalt | Mach das Fenster zu, es ist *saukalt*! | Shut the window, it's freezing!
farblos | Wasser ist *farblos*. | Water is colourless.
zerbrechen | Die Vase ist in tausend Teile *zerbrochen*. | The vase shattered into a thousand pieces.
zurückhalten | Ich konnte die Tränen nicht *zurückhalten*. | I couldn't hold back the tears.
in Verbindung stehen | Wir *stehen* noch *in Verbindung*. | We're still in contact.
einklagen | Sie will ihr Geld *einklagen*. | She wants to sue for her money.
s Sprichwort | Wie heißt das *Sprichwort* noch mal? | How does the proverb go again?
abrechnen | Am Ende der Woche *rechnen* wir ab. | We settle up at the end of the week.
hocken | Er *hockt* den ganzen Tag vor dem Computer. | He sits in front of the computer all day.
markant | Er hat ein *markantes* Gesicht. | He has a distinctive face.
e Schnittstelle | Sie arbeitet an der *Schnittstelle* von Kunst und Technik. | She works at the interface of art and technology.
unerwartet | Der Besuch kam völlig *unerwartet*. | The visit was completely unexpected.
sich engagieren | Er *engagiert* sich für den Tierschutz. | He's active in animal protection.
unter der Bedingung, dass | Ich komme *unter der Bedingung, dass* du fährst. | I'll come on condition that you drive.
e Struktur | Dem Text fehlt eine klare *Struktur*. | The text lacks a clear structure.
zurücktreten | Der Minister ist *zurückgetreten*. | The minister has resigned.
schmuggeln | Er wollte Zigaretten *schmuggeln*. | He tried to smuggle cigarettes.
im Grunde genommen | *Im Grunde genommen* hast du recht. | When it comes down to it, you're right.
evtl | komme *evtl* etwas später | might come a bit later
fristlos | Ihm wurde *fristlos* gekündigt. | He was dismissed without notice.
relativieren | Das *relativiert* meine Probleme. | That puts my problems into perspective.
nüchtern betrachtet | *Nüchtern betrachtet* war es keine gute Idee. | Looked at soberly, it wasn't a good idea.
r Spielraum | Beim Preis gibt es noch *Spielraum*. | There's still some leeway on the price.
easy | Kein Stress, das ist *easy*. | No stress, that's easy.
aussterben | Viele Sprachen *sterben* gerade aus. | Many languages are dying out right now.
freisprechen | Das Gericht hat sie *freigesprochen*. | The court acquitted her.
e Umgangssprache | In der *Umgangssprache* sagt man das anders. | You say that differently in everyday language.
unverzichtbar | Kaffee ist für mich *unverzichtbar*. | Coffee is indispensable for me.
zusammenbrechen | Unter dem Schnee ist das Dach *zusammengebrochen*. | The roof collapsed under the snow.
haften | Eltern *haften* für ihre Kinder. | Parents are liable for their children.
schildern | Bitte *schildern* Sie genau, was passiert ist. | Please describe exactly what happened.
Fortschritte machen | Du *machst* wirklich *Fortschritte*! | You're really making progress!
r Tippfehler | Im Text sind zwei *Tippfehler*. | There are two typos in the text.
regieren | Die Königin *regierte* siebzig Jahre. | The queen reigned for seventy years.
belastbar | Für den Job muss man *belastbar* sein. | You have to be resilient for the job.
im Großen und Ganzen | *Im Großen und Ganzen* war es schön. | By and large it was nice.
e Umgebung | Die *Umgebung* ist wunderschön. | The surroundings are beautiful.
obsolet | Das alte System ist längst *obsolet*. | The old system has long been obsolete.
r Stellenwert | Familie hat bei uns einen hohen *Stellenwert*. | Family is very important to us.
zutreffen | Das *trifft* auf mich nicht zu. | That doesn't apply to me.
fälschen | Er hat ihre Unterschrift *gefälscht*. | He forged her signature.
schüren | Solche Artikel *schüren* nur Angst. | Articles like that only stir up fear.
vergeblich | Wir haben *vergeblich* gewartet. | We waited in vain.
erlassen | Man hat ihm die Strafe *erlassen*. | They let him off the punishment.
e Schlagfertigkeit | Ich bewundere ihre *Schlagfertigkeit*. | I admire her quick wit.
entgegnen | Was soll man darauf *entgegnen*? | What can you say to that?
auslasten | Wir sind im Moment voll *ausgelastet*. | We're at full capacity at the moment.
penibel | Beim Putzen ist er *penibel*. | He's fastidious about cleaning.
e Tragweite | Er versteht die *Tragweite* nicht. | He doesn't understand the consequences.
vergiften | Die Pilze hätten uns *vergiften* können. | The mushrooms could have poisoned us.
sich anbahnen | Zwischen den beiden *bahnt* sich was an. | Something's brewing between those two.
meines Erachtens | *Meines Erachtens* ist das zu teuer. | In my view that's too expensive.
leistungsfähig | Der neue Rechner ist sehr *leistungsfähig*. | The new computer is very powerful.
gleichberechtigt | In unserer Ehe sind wir *gleichberechtigt*. | We're equals in our marriage.
einfühlsam | Der Arzt war sehr *einfühlsam*. | The doctor was very empathetic.
alles in allem | *Alles in allem* war es ein guter Tag. | All in all it was a good day.
r Umstand | Das hängt von den *Umständen* ab. | That depends on the circumstances.
Lärm machen | Bitte *macht* nicht so viel *Lärm*. | Please don't make so much noise.
verurteilen | Er wurde zu zwei Jahren *verurteilt*. | He was sentenced to two years.
verständlich | Das ist doch *verständlich*. | That's understandable.
entlarven | Sie hat ihn als Lügner *entlarvt*. | She unmasked him as a liar.
sich anmaßen | Was *maßt* du dir an? | How dare you presume?
prägnant | Bitte kurz und *prägnant*! | Short and concise, please!
r Trugschluss | Das ist leider ein *Trugschluss*. | Unfortunately that's a fallacy.
verstoßen gegen | Das *verstößt gegen* das Gesetz. | That violates the law.
schnurren | Die Katze *schnurrt* auf meinem Schoß. | The cat is purring on my lap.
e Ironie | Du verstehst meine *Ironie* nicht. | You don't understand my irony.
rentabel | Das Geschäft ist nicht mehr *rentabel*. | The business is no longer profitable.
sich bewähren | Diese Methode hat sich *bewährt*. | This method has proved itself.
sich verknallen | Ich glaub, ich hab mich *verknallt*. | I think I've fallen for someone.
entnehmen | Das kann man dem Text *entnehmen*. | You can infer that from the text.
gesellschaftlich | Das ist ein *gesellschaftliches* Problem. | That's a social problem.
wahrnehmen | Hast du den Geruch auch *wahrgenommen*? | Did you notice the smell too?
ohnehin | Ich wollte *ohnehin* gerade gehen. | I was about to leave anyhow.
e Ungeduld | Meine *Ungeduld* ist mein größter Fehler. | My impatience is my biggest flaw.
verzichten | Auf Zucker kann ich nicht *verzichten*. | I can't do without sugar.
vertraut | Deine Stimme klingt so *vertraut*. | Your voice sounds so familiar.
prekär | Ihre finanzielle Lage ist *prekär*. | Her financial situation is precarious.
e Überheblichkeit | Seine *Überheblichkeit* nervt mich. | His arrogance gets on my nerves.
kriminell | Das ist ja *kriminell* teuer! | That's criminally expensive!
einen Fehler begehen | Er hat *einen* großen *Fehler begangen*. | He committed a big error.
sich erübrigen | Damit *erübrigt* sich die Frage. | That makes the question unnecessary.
entsprechen | Das *entspricht* nicht der Wahrheit. | That doesn't correspond to the truth.
es steht fest, dass | *Es steht fest, dass* er gelogen hat. | It's certain that he lied.
lukrativ | Das ist ein *lukratives* Geschäft. | That's a lucrative business.
vollstrecken | Das Urteil wurde nie *vollstreckt*. | The sentence was never carried out.
e Übertreibung | Das ist keine *Übertreibung*. | That's no exaggeration.
redundant | Der letzte Absatz ist *redundant*. | The last paragraph is redundant.
s Umdenken | Beim Klima brauchen wir ein *Umdenken*. | We need a rethink on the climate.
konkurrenzfähig | Unsere Preise sind *konkurrenzfähig*. | Our prices are competitive.
spontan | Lass uns *spontan* ans Meer fahren! | Let's spontaneously go to the sea!
sich niederschlagen in | Das *schlägt sich in* den Preisen *nieder*. | That is reflected in the prices.
vorläufig | Das ist nur eine *vorläufige* Lösung. | That's only a provisional solution.
entstehen lassen | So kann man neue Ideen *entstehen lassen*. | That's how you can bring new ideas into being.
wirtschaftlich | Dem Land geht es *wirtschaftlich* gut. | The country is doing well economically.
verdrängen | Ich hab den Termin völlig *verdrängt*. | I completely blocked out the appointment.
lediglich | Ich hab *lediglich* eine Frage. | I merely have one question.
gewalttätig | Er war nie *gewalttätig*. | He was never violent.
einsparen | Wir müssen Kosten *einsparen*. | We have to cut costs.
sich sträuben | Die Katze *sträubt* sich gegen das Bad. | The cat is resisting the bath.
schwerwiegend | Es gibt keine *schwerwiegenden* Nebenwirkungen. | There are no serious side effects.
r Umbruch | Die ganze Branche ist im *Umbruch*. | The whole industry is in upheaval.
entwerfen | Sie *entwirft* Möbel aus altem Holz. | She designs furniture from old wood.
eine Lösung finden | Wir werden schon *eine Lösung finden*. | We'll find a solution.
widerrufen | Er hat sein Geständnis *widerrufen*. | He withdrew his confession.
e Untertreibung | Müde ist eine *Untertreibung*. | Tired is an understatement.
wirkungslos | Das Mittel ist völlig *wirkungslos*. | The remedy is completely ineffective.
zahlungsfähig | Die Firma ist nicht mehr *zahlungsfähig*. | The company can no longer pay its bills.
sich widmen | Jetzt kann ich mich dem Garten *widmen*. | Now I can devote myself to the garden.
kulturell | Die Stadt hat *kulturell* viel zu bieten. | The city has a lot to offer culturally.
verarbeiten | Das muss ich erst mal *verarbeiten*. | I have to process that first.
r Verlauf | Im *Verlauf* des Abends wurde es lustig. | Over the course of the evening it got fun.
souverän | Sie hat *souverän* geantwortet. | She answered with confidence.
e Unabhängigkeit | Meine *Unabhängigkeit* ist mir wichtig. | My independence is important to me.
bewaffnet | Die Täter waren *bewaffnet*. | The culprits were armed.
davon abgesehen | *Davon abgesehen* war alles gut. | Apart from that everything was good.
ehrenamtlich | Sie arbeitet *ehrenamtlich* im Tierheim. | She volunteers at the animal shelter.
sich zuspitzen | Die Lage *spitzt* sich zu. | The situation is coming to a head.
zeitgemäß | Das ist nicht mehr *zeitgemäß*. | That's out of date.
zustehen | Mir *stehen* noch fünf Tage Urlaub zu. | I'm still owed five days of holiday.
s Wortspiel | Das war ein schlechtes *Wortspiel*. | That was a bad pun.
wiederverwenden | Die Tüte kann man *wiederverwenden*. | You can reuse the bag.
bescheuert | Das ist doch *bescheuert*! | That's idiotic!
entziehen | Man hat ihm den Führerschein *entzogen*. | They took away his driving licence.
stichhaltig | Das ist kein *stichhaltiges* Argument. | That's not a sound argument.
e Verflechtung | Die *Verflechtung* der Märkte nimmt zu. | The interdependence of the markets is growing.
ein Gespräch führen | Wir müssen *ein* ernstes *Gespräch führen*. | We need to have a serious conversation.
marktführend | Die Firma ist in Europa *marktführend*. | The company is the market leader in Europe.
thematisieren | Der Film *thematisiert* Einsamkeit. | The film deals with loneliness.
sozial | Sie hat einen *sozialen* Beruf. | She has a job in the social sector.
nachempfinden | Das kann ich gut *nachempfinden*. | I can well understand how that feels.
ebenfalls | Danke, *ebenfalls*! | Thanks, same to you!
s Vermögen | Das Auto kostet ein *Vermögen*! | The car costs a fortune!
verdächtig | Hier ist es *verdächtig* still. | It's suspiciously quiet here.
erfassen | Das Kind hat die Lage sofort *erfasst*. | The child grasped the situation at once.
zielstrebig | Sie ist jung und *zielstrebig*. | She's young and determined.
subtil | Der Unterschied ist sehr *subtil*. | The difference is very subtle.
e Vergänglichkeit | Das Gedicht handelt von der *Vergänglichkeit*. | The poem is about transience.
trachten nach | Er *trachtet* nur *nach* Macht. | He aspires only to power.
fahrlässig | Das war grob *fahrlässig*. | That was grossly negligent.
umschreiben | Wenn dir das Wort fehlt, *umschreib* es. | If you lack the word, paraphrase it.
bzw | Ich komme heute *bzw* morgen. | I'll come today or rather tomorrow.
genau genommen | *Genau genommen* ist das verboten. | Strictly speaking that's forbidden.
verhandelbar | Der Preis ist nicht *verhandelbar*. | The price is not negotiable.
entsorgen | Wo kann ich alte Farbe *entsorgen*? | Where can I dispose of old paint?
steuerfrei | Trinkgeld ist *steuerfrei*. | Tips are tax-free.
unterbinden | Der Lehrer will das *unterbinden*. | The teacher wants to put a stop to that.
den Überblick behalten | Es ist schwer, *den Überblick* zu *behalten*. | It's hard to keep track.
glotzen | Was *glotzt* du so? | What are you gawping at?
staatlich | Das ist eine *staatliche* Schule. | That's a state school.
sich einbilden | Das *bildest* du dir nur ein. | You're just imagining that.
triftig | Dafür brauche ich einen *triftigen* Grund. | I need a valid reason for that.
s Vermächtnis | Seine Bücher sind sein *Vermächtnis*. | His books are his legacy.
tatverdächtig | Drei Personen sind *tatverdächtig*. | Three people are suspected of the crime.
zufriedenstellend | Das Ergebnis ist *zufriedenstellend*. | The result is satisfactory.
ergänzen | Möchte jemand noch etwas *ergänzen*? | Would anyone like to add something?
safe | Der kommt *safe* zu spät. | He'll be late for sure.
verdeutlichen | Ein Beispiel soll das *verdeutlichen*. | An example should make that clear.
vorsätzlich | War es *vorsätzlich* oder ein Unfall? | Was it intentional or an accident?
anspielen auf | Sie hat *auf* deinen Ex *angespielt*. | She was alluding to your ex.
unabdingbar | Vertrauen ist hier *unabdingbar*. | Trust is imperative here.
e Verunsicherung | Die *Verunsicherung* ist groß. | There's a lot of uncertainty.
ergreifen | Du musst die Chance *ergreifen*! | You have to seize the chance!
mittelständisch | Er leitet einen *mittelständischen* Betrieb. | He runs a medium-sized business.
international | Wir sind ein *internationales* Team. | We're an international team.
ahnen | Das konnte ich doch nicht *ahnen*! | I couldn't have known that!
beziehungsweise | Wir treffen uns bei dir *beziehungsweise* bei mir. | We'll meet at yours, or rather at mine.
e Wahrscheinlichkeit | Die *Wahrscheinlichkeit* ist sehr klein. | The probability is very small.
e Karre | Die alte *Karre* fährt immer noch! | The old banger is still running!
zwecklos | Es ist *zwecklos*, mit ihm zu reden. | It's pointless talking to him.
verfechten | Sie hat diese Idee immer *verfochten*. | She always championed this idea.
strafbar | Das ist *strafbar*! | That's a criminal offence!
gefährden | Rauchen *gefährdet* Ihre Gesundheit. | Smoking endangers your health.
ums Leben kommen | Bei dem Unfall ist niemand *ums Leben gekommen*. | Nobody lost their life in the accident.
s Emoji | Welches *Emoji* passt hier? | Which emoji fits here?
erläutern | Können Sie das kurz *erläutern*? | Can you briefly explain that?
unerlässlich | Für den Job ist Englisch *unerlässlich*. | English is essential for the job.
s Wagnis | Ein eigenes Café ist ein *Wagnis*. | Having your own café is a risky venture.
so gesehen | *So gesehen* war es Glück. | Seen that way it was luck.
e Zärtlichkeit | Er streichelt ihr voller *Zärtlichkeit* übers Haar. | He strokes her hair full of tenderness.
fachkundig | Im Laden wird man *fachkundig* beraten. | You get expert advice in the shop.
verharmlosen | Man darf das Problem nicht *verharmlosen*. | You mustn't play down the problem.
rechtskräftig | Das Urteil ist jetzt *rechtskräftig*. | The judgment is now legally binding.
herausstellen | Er *stellt* gern seine Erfolge heraus. | He likes to stress his successes.
verknallt | Bist du etwa in ihn *verknallt*? | Do you have a crush on him?
zweideutig | Seine Antwort war *zweideutig*. | His answer was ambiguous.
ermöglichen | Das hat mir die Reise *ermöglicht*. | That made the trip possible for me.
befristet | Mein Vertrag ist auf ein Jahr *befristet*. | My contract is limited to one year.
mehrsprachig | Unsere Kinder wachsen *mehrsprachig* auf. | Our children are growing up multilingual.
begreifen | Ich kann es immer noch nicht *begreifen*. | I still can't grasp it.
schlichtweg | Das ist *schlichtweg* falsch. | That's simply wrong.
verkörpern | Er *verkörpert* den jungen König. | He plays the young king.
r Kackhaufen | Mein kleiner Bruder schickt mir nur *Kackhaufen*. | My little brother only sends me poo emojis.
ungeachtet | *Ungeachtet* der Kälte gingen sie baden. | Regardless of the cold they went swimming.
e Weitsicht | Das war eine Entscheidung mit *Weitsicht*. | That was a decision made with foresight.
gesetzlich | Sind Sie *gesetzlich* versichert? | Do you have statutory insurance?
smooth | Das lief richtig *smooth*. | That went really smoothly.
bewahren | Wir müssen Ruhe *bewahren*. | We have to stay calm.
außer Acht lassen | Das darf man nicht *außer Acht lassen*. | You mustn't disregard that.
eröffnen | Nächste Woche *eröffnet* ein neues Café. | A new café is opening next week.
rechtswidrig | Die Kündigung war *rechtswidrig*. | The dismissal was unlawful.
durchblicken lassen | Sie hat *durchblicken lassen*, dass sie geht. | She let on that she's leaving.
vernachlässigen | Du *vernachlässigst* deine Freunde. | You're neglecting your friends.
unermüdlich | Sie hilft *unermüdlich* allen anderen. | She tirelessly helps everyone else.
unmissverständlich | Das war ein *unmissverständliches* Nein. | That was an unmistakable no.
s Weltbild | Das passt nicht in sein *Weltbild*. | That doesn't fit his view of the world.
unbefristet | Endlich hab ich einen *unbefristeten* Vertrag! | I finally have a permanent contract!
gläubig | Meine Großeltern sind sehr *gläubig*. | My grandparents are very devout.
sich identifizieren | Mit der Figur kann ich mich *identifizieren*. | I can identify with the character.
durchaus | Das ist *durchaus* möglich. | That's perfectly possible.
r Widerstand | Gegen den Plan gibt es *Widerstand*. | There's resistance to the plan.
erregen | Der Film hat viel Aufsehen *erregt*. | The film caused quite a stir.
meinetwegen | *Meinetwegen* können wir gehen. | We can go, if you like.
illegal | Das ist hier *illegal*. | That's illegal here.
im Nachhinein | *Im Nachhinein* ist man immer klüger. | You're always wiser in hindsight.
teamfähig | Wir suchen jemanden, der *teamfähig* ist. | We're looking for a team player.
verschleiern | Er wollte die Wahrheit *verschleiern*. | He wanted to obscure the truth.
unverhältnismäßig | Die Strafe ist *unverhältnismäßig* hoch. | The punishment is disproportionately high.
r Werdegang | Erzählen Sie uns von Ihrem *Werdegang*. | Tell us about your career.
verblüffend | Die Ähnlichkeit ist *verblüffend*. | The resemblance is astonishing.
einstweilig | Das Gericht erließ eine *einstweilige* Verfügung. | The court issued an interim injunction.
etwas zur Kenntnis nehmen | Er hat mich nicht mal *zur Kenntnis genommen*. | He didn't even take notice of me.
erschaffen | Sie hat eine ganze Welt *erschaffen*. | She created a whole world.
vertiefen | Ich möchte mein Deutsch *vertiefen*. | I'd like to deepen my German.
in Kraft treten | Das Gesetz *tritt* am Montag *in Kraft*. | The law comes into force on Monday.
usw | Wir brauchen Brot, Käse, Obst *usw*. | We need bread, cheese, fruit etc.
gewerblich | Der Raum ist nur für die *gewerbliche* Nutzung. | The space is for commercial use only.
obdachlos | Nach dem Feuer waren sie *obdachlos*. | After the fire they were homeless.
beabsichtigen | Das war nicht *beabsichtigt*. | That wasn't intended.
r Zufall | Was für ein *Zufall*! | What a coincidence!
legal | Ist das überhaupt *legal*? | Is that even legal?
unzureichend | Die Informationen sind *unzureichend*. | The information is insufficient.
e Willkür | Das ist doch pure *Willkür*! | That's pure arbitrariness!
verunsichern | Lass dich nicht *verunsichern*. | Don't let it unsettle you.
erstaunen | Das *erstaunt* mich nicht. | That doesn't astonish me.
hartnäckig | Der Husten ist ziemlich *hartnäckig*. | The cough is rather persistent.
gerichtlich | Sie geht *gerichtlich* dagegen vor. | She's taking legal action against it.
etwas auf den Punkt bringen | Du hast es *auf den Punkt gebracht*. | You put it in a nutshell.
verwirklichen | Endlich kann sie ihren Traum *verwirklichen*. | She can finally realise her dream.
erweitern | Ich will meinen Wortschatz *erweitern*. | I want to expand my vocabulary.
hungrig | Geh nie *hungrig* einkaufen! | Never go shopping hungry!
nichtsdestotrotz | *Nichtsdestotrotz* war es ein schöner Tag. | Nevertheless it was a lovely day.
stressresistent | Als Koch muss man *stressresistent* sein. | As a cook you have to be good under pressure.
verhängnisvoll | Das war ein *verhängnisvoller* Irrtum. | That was a fateful mistake.
r Zeitaufwand | Der *Zeitaufwand* ist enorm. | The time required is enormous.
schmelzen | Mein Eis *schmilzt*! | My ice cream is melting!
sauteuer | Die Schuhe waren *sauteuer*. | The shoes were ridiculously expensive.
Gebrauch machen von | *Von* dem Angebot möchte ich *Gebrauch machen*. | I'd like to take up the offer.
verfügbar | Ist die Wohnung noch *verfügbar*? | Is the flat still available?
wohlhabend | Sie kommt aus einer *wohlhabenden* Familie. | She comes from a wealthy family.
anerkennen | Mein Abschluss wird hier nicht *anerkannt*. | My degree isn't recognised here.
gegebenenfalls | *Gegebenenfalls* rufe ich noch mal an. | If need be I'll call again.
r Zweck | Was ist der *Zweck* von diesem Knopf? | What's the purpose of this button?
vermisst | Seit gestern wird ein Junge *vermisst*. | A boy has been missing since yesterday.
zügig | Bitte gehen Sie *zügig* weiter. | Please keep moving briskly.
vorbeugen | Sport *beugt* Rückenschmerzen vor. | Exercise prevents back pain.
erzielen | Wir haben ein gutes Ergebnis *erzielt*. | We achieved a good result.
verheerend | Die Folgen waren *verheerend*. | The consequences were devastating.
e Zivilcourage | Danke, dass Sie *Zivilcourage* zeigen. | Thank you for showing moral courage.
unzulässig | Diese Frage ist im Gespräch *unzulässig*. | This question is inadmissible in an interview.
zwischen den Zeilen lesen | Bei ihm muss man *zwischen den Zeilen lesen*. | With him you have to read between the lines.
vorenthalten | Warum hast du mir das *vorenthalten*? | Why did you keep that from me?
verlockend | Das Angebot klingt *verlockend*. | The offer sounds tempting.
e Zuversicht | Sie blickt voller *Zuversicht* nach vorn. | She looks ahead full of confidence.
wahren | Bitte *wahren* Sie Abstand. | Please keep your distance.
zulässig | Hunde sind hier nicht *zulässig*. | Dogs are not permitted here.
den Ton angeben | In der Familie *gibt* Oma *den Ton an*. | In the family it's grandma who sets the tone.
weichen | Das alte Haus muss einer Straße *weichen*. | The old house has to make way for a road.
verwerflich | Ich finde das moralisch *verwerflich*. | I find that morally reprehensible.
r Zwiespalt | Ich bin in einem inneren *Zwiespalt*. | I'm torn inside.
zerstreuen | Das konnte meine Zweifel nicht *zerstreuen*. | That couldn't dispel my doubts.
weitreichend | Die Entscheidung hat *weitreichende* Folgen. | The decision has far-reaching consequences.
e Zäsur | Das Jahr 1989 war eine *Zäsur*. | The year 1989 was a turning point.
mildernd | Gibt es *mildernde* Umstände? | Are there mitigating circumstances?
sich etwas verkneifen | Den Kommentar konnte ich mir nicht *verkneifen*. | I couldn't resist making that comment.
zugestehen | Das muss man ihm *zugestehen*. | You have to grant him that.
willkürlich | Die Auswahl wirkt *willkürlich*. | The selection seems arbitrary.
s Zugeständnis | Beide Seiten machten *Zugeständnisse*. | Both sides made concessions.
zuschreiben | Dieses Bild wird Rembrandt *zugeschrieben*. | This painting is attributed to Rembrandt.
eidesstattlich | Sie gab eine *eidesstattliche* Erklärung ab. | She made a declaration in lieu of an oath.
in Worte fassen | Ich kann es nicht *in Worte fassen*. | I can't put it into words.
sich verabreden | Wollen wir uns für Samstag *verabreden*? | Shall we arrange to meet on Saturday?
zwiespältig | Ich hab *zwiespältige* Gefühle dabei. | I have mixed feelings about it.
e Zwickmühle | Jetzt sitzen wir in der *Zwickmühle*. | Now we're in a catch-22.
zusichern | Der Chef hat mir das *zugesichert*. | The boss pledged that to me.
vergeben | Sorry, ich bin schon *vergeben*. | Sorry, I'm already taken.
motzen | Hör auf zu *motzen*! | Stop grumbling!
s Herzchen | Sie schickt mir ganz viele *Herzchen*. | She sends me lots of little hearts.
r Streuner | Der *Streuner* wohnt jetzt bei uns. | The stray lives with us now.
e Sprachi | Ich schick dir gleich eine *Sprachi*. | I'll send you a voice note in a sec.
sweet | Das ist ja voll *sweet* von dir. | That's really sweet of you.
gerne | Ja, sehr *gerne*! | Yes, gladly!
r Kasten | Bring noch einen *Kasten* Wasser mit. | Bring a crate of water as well.
s Herzklopfen | Vor jedem Date hab ich *Herzklopfen*. | My heart pounds before every date.
schräg | Das Bild hängt *schräg*. | The picture is crooked.
platt | Ich bin total *platt* heute. | I'm totally knackered today.
r Videoanruf | Oma liebt unsere *Videoanrufe*. | Grandma loves our video calls.
edgy | Er will immer so *edgy* sein. | He always wants to be so edgy.
saugut | Die Pizza ist *saugut*! | The pizza is damn good!
merkwürdig | Das ist aber *merkwürdig*. | That's odd.
schlapp | Ich fühl mich heute *schlapp*. | I feel listless today.
cringe | Das Video ist so *cringe*. | The video is so cringe.
r Klugscheißer | Danke, du *Klugscheißer*! | Thanks, you smart-arse!
r Kram | Räum mal deinen *Kram* weg! | Clear your stuff away!
ca. | Das dauert *ca.* zehn Minuten. | That takes approx. ten minutes.
s Meme | Das *Meme* passt perfekt zu dir. | That meme fits you perfectly.
s Leckerli | Sitz! Dann bekommst du ein *Leckerli*. | Sit! Then you'll get a treat.
stressen | *Stress* mich nicht! | Don't stress me out!
r Schnappschuss | Das Foto ist nur ein *Schnappschuss*. | The photo is just a snapshot.
zusagen | Hast du schon *zugesagt*? | Have you said yes yet?
weird | Irgendwie ist das *weird*. | Somehow that's weird.
gruselig | Der Keller ist mir zu *gruselig*. | The cellar is too creepy for me.
gestresst | Du siehst *gestresst* aus. | You look stressed.
inkl. | Das kostet zehn Euro *inkl.* Getränk. | That costs ten euros incl. a drink.
icke | Na wer wohl? *Icke*! | Well, who do you think? Me!
s Datenvolumen | Mein *Datenvolumen* ist schon wieder leer. | My mobile data has run out again.
lost | Ohne Karte bin ich komplett *lost*. | Without a map I'm completely lost.
r Angsthase | Spring doch, du *Angsthase*! | Jump, you scaredy-cat!
s Zeug | Was ist das für ein *Zeug*? | What is that stuff?
s Date | Wie war dein *Date* gestern? | How was your date yesterday?
r Filter | Das Foto ist ohne *Filter*. | The photo has no filter.
ausrasten | Papa ist total *ausgerastet*. | Dad totally lost it.
e Gänsehaut | Bei dem Lied bekomme ich *Gänsehaut*. | That song gives me goosebumps.
stinklangweilig | Der Film war *stinklangweilig*. | The film was dead boring.
sry | *sry*, hab's jetzt erst gesehen | sorry, only just saw it
basic | Pizza mit Käse ist mir zu *basic*. | Pizza with cheese is too basic for me.
zwinkern | Warum *zwinkerst* du mir zu? | Why are you winking at me?
eklig | Igitt, ist das *eklig*! | Yuck, that's disgusting!
genervt | Ich bin nur ein bisschen *genervt*. | I'm just a bit annoyed.
r Schwarm | Mein *Schwarm* hat mir geschrieben! | My crush texted me!
r Empfang | Hier hab ich keinen *Empfang*. | I've got no signal here.
e Streicheleinheit | Die Katze will ihre *Streicheleinheiten*. | The cat wants its cuddles.
r Screenshot | Schick mir mal einen *Screenshot*. | Send me a screenshot.
ausflippen | Du wirst *ausflippen*, wenn du das hörst! | You'll flip out when you hear this!
thx | *thx*, bis später! | thanks, see you later!
nice | Oh *nice*, ich komm mit! | Oh nice, I'll come along!
r Faulpelz | Steh auf, du *Faulpelz*! | Get up, lazybones!
peinlich | Oh Gott, ist das *peinlich*! | Oh God, that's embarrassing!
gelangweilt | Er sieht *gelangweilt* aus. | He looks bored.
unnormal | Das ist *unnormal* lecker! | That's insanely tasty!
dit | *Dit* is Berlin! | That's Berlin!
r Crush | Mein *Crush* geht in meine Klasse. | My crush is in my class.
vorglühen | Wo wollen wir *vorglühen*? | Where shall we pre-drink?
e Verabredung | Ich hab heute eine *Verabredung*. | I have a date today.
np | *np*, kein Stress | no problem, don't stress
todmüde | Ich bin *todmüde* und geh ins Bett. | I'm dead tired and going to bed.
e Galerie | Das Bild ist in meiner *Galerie*. | The picture is in my gallery.
durchdrehen | Bei dem Lärm *dreh* ich noch durch! | This noise will drive me crazy!
lahm | Die Party war ganz schön *lahm*. | The party was pretty lame.
verkatert | Sonntags ist er immer *verkatert*. | He's always hungover on Sundays.
r Flirt | Das war doch nur ein kleiner *Flirt*. | It was just a little flirt.
ehrenlos | Das war echt *ehrenlos* von ihm. | That was a really low move.
lowkey | Ich hab *lowkey* Hunger. | I'm lowkey hungry.
r Dummkopf | Ich *Dummkopf* hab den Schlüssel vergessen! | Dummy that I am, I forgot the key!
saufen | Musst du immer so viel *saufen*? | Do you always have to booze so much?
btw | *btw*, morgen ist frei | btw, tomorrow is a day off
r Flugmodus | Mein Handy war im *Flugmodus*. | My phone was in flight mode.
s Frauchen | Wo ist denn dein *Frauchen*? | Where's your mistress, then?
rangehen | Kannst du mal *rangehen*? | Can you pick up?
attraktiv | Findest du ihn *attraktiv*? | Do you find him attractive?
e Fernbeziehung | Wir führen seit einem Jahr eine *Fernbeziehung*. | We've had a long-distance relationship for a year.
schwänzen | Wollen wir heute die Schule *schwänzen*? | Shall we skip school today?
jut | Allet *jut* bei dir? | Everything good with you?
r Anmachspruch | Das ist der schlechteste *Anmachspruch* der Welt! | That's the worst chat-up line in the world!
öde | Hier ist es so *öde*. | It's so dull here.
lol | *lol*, das glaub ich nicht | lol, I don't believe it
e Aura | Er hat so eine ruhige *Aura*. | He has such a calm aura.
e Bildschirmzeit | Meine *Bildschirmzeit* ist viel zu hoch. | My screen time is much too high.
stinksauer | Mama ist *stinksauer* auf mich. | Mum is furious with me.
random | Das war jetzt total *random*. | That was totally random.
r Quatschkopf | Ach du *Quatschkopf*! | Oh you silly billy!
r Traummann | Ich glaub, er ist mein *Traummann*. | I think he's my dream man.
zurückspulen | Kannst du kurz *zurückspulen*? | Can you rewind a bit?
quatschen | Wir haben die ganze Nacht *gequatscht*. | We chatted all night.
omg | *omg*, hast du das gesehen? | omg, did you see that?
blaumachen | Heute mach ich einfach *blau*. | Today I'm just pulling a sickie.
e Sehnsucht | Ich hab *Sehnsucht* nach dem Meer. | I'm longing for the sea.
r Vibe | Der Laden hat einen guten *Vibe*. | The place has a good vibe.
r Kontakt | Wir haben kaum noch *Kontakt*. | We're hardly in contact any more.
e Traumfrau | Sie ist einfach meine *Traumfrau*. | She's simply my dream woman.
s Herrchen | Der Hund wartet auf sein *Herrchen*. | The dog is waiting for its master.
e Schrippe | Zwei *Schrippen*, bitte. | Two rolls, please.
labern | *Laber* nicht! | Don't talk rubbish!
wtf | *wtf*, was ist hier los? | wtf, what's going on here?
wegdrücken | Hast du mich gerade *weggedrückt*? | Did you just reject my call?
sus | Der Typ ist irgendwie *sus*. | That guy is kind of sus.
r Trottel | Ich bin so ein *Trottel*! | I'm such a dope!
r Kiez | In meinem *Kiez* kennt jeder jeden. | In my neighbourhood everyone knows everyone.
schummeln | Hey, du hast *geschummelt*! | Hey, you cheated!
e Sprachnachricht | Deine *Sprachnachricht* ist zehn Minuten lang! | Your voice message is ten minutes long!
arschkalt | Draußen ist es *arschkalt*. | It's cold as hell outside.
r Influencer | Er ist jetzt *Influencer*. | He's an influencer now.
s Wiedersehen | Ich freu mich auf unser *Wiedersehen*! | I'm looking forward to our reunion!
abhauen | Komm, wir *hauen* ab! | Come on, let's clear off!
idk | *idk*, frag jemand anderen | idk, ask someone else
zusammenziehen | Wollen wir *zusammenziehen*? | Shall we move in together?
gemütlich | Dein Sofa ist so *gemütlich*. | Your sofa is so cosy.
texten | Wir *texten* den ganzen Tag. | We text all day long.
e Laune | Heute hab ich gute *Laune*. | I'm in a good mood today.
vermasseln | Ich hab die Prüfung *vermasselt*. | I messed up the exam.
stabil | Auf dich ist Verlass, *stabil*! | You can be relied on, solid!
e Schlafmütze | Guten Morgen, du *Schlafmütze*! | Good morning, sleepyhead!
e Bude | Meine *Bude* ist nicht aufgeräumt. | My place isn't tidy.
rumhängen | Wir *hängen* nur so rum. | We're just hanging around.
fyi | *fyi*: morgen kein Training | fyi: no training tomorrow
e Semmel | Holst du *Semmeln* zum Frühstück? | Will you get rolls for breakfast?
e Männergrippe | Er stirbt nicht, es ist nur *Männergrippe*. | He's not dying, it's just man flu.
knurren | Mein Bauch *knurrt* so laut. | My tummy is rumbling so loudly.
charmant | Du kannst ja richtig *charmant* sein. | You can be really charming.
r Abschied | Zum *Abschied* gab es eine Umarmung. | There was a hug to say goodbye.
p Gefühle | Ich kann meine *Gefühle* nicht zeigen. | I can't show my feelings.
ausziehen | *Zieh* bitte die Schuhe aus. | Please take your shoes off.
chillig | Das war ein *chilliger* Abend. | That was a chilled evening.
chatten | Mit wem *chattest* du da? | Who are you chatting with?
asap | Ruf mich *asap* zurück! | Call me back asap!
fremdgehen | Er ist ihr nie *fremdgegangen*. | He never cheated on her.
verpennen | Sorry, ich hab *verpennt*! | Sorry, I overslept!
steinreich | Sein Onkel ist *steinreich*. | His uncle is filthy rich.
r Screen | Mein *Screen* ist schwarz. | My screen is black.
r Dickkopf | Du bist so ein *Dickkopf*! | You're so stubborn!
e Glotze | Mach mal die *Glotze* aus! | Turn the telly off!
e Kneipe | Kommst du noch mit in die *Kneipe*? | Are you coming along to the pub?
mom | *mom*, bin gleich da | one sec, almost there
einziehen | Wann *zieht* ihr ein? | When are you moving in?
entspannt | Im Urlaub bin ich so *entspannt*. | I'm so relaxed on holiday.
stummschalten | Ich hab die Gruppe *stummgeschaltet*. | I've muted the group.
r Muskelkater | Aua, ich hab *Muskelkater*! | Ouch, my muscles are sore!
niedlich | Das Baby ist so *niedlich*! | The baby is so adorable!
s Heimweh | Ich hab ein bisschen *Heimweh*. | I'm a bit homesick.
sich trennen | Die beiden haben sich *getrennt*. | The two of them split up.
versauen | Du hast mir den Tag *versaut*! | You ruined my day!
r Wecken | Vier *Wecken*, bitte. | Four rolls, please.
e Suchmaschine | Welche *Suchmaschine* benutzt du? | Which search engine do you use?
schniefen | Warum *schniefst* du? Weinst du? | Why are you sniffling? Are you crying?
fauchen | Die Katze *faucht* den Hund an. | The cat is hissing at the dog.
r Club | Am Samstag gehen wir in den *Club*. | On Saturday we're going to the club.
we | schönes *we* dir! | have a nice weekend!
r Tollpatsch | Ich bin so ein *Tollpatsch*. | I'm such a klutz.
r Fraß | Diesen *Fraß* esse ich nicht! | I'm not eating this muck!
rausbringen | Bringst du bitte den Müll *raus*? | Will you take the rubbish out, please?
locker | Bleib *locker*! | Take it easy!
blockieren | Ich hab ihn überall *blockiert*. | I've blocked him everywhere.
s Klo | Ich muss mal aufs *Klo*. | I need the loo.
blitzschnell | Die Katze war *blitzschnell* weg. | The cat was gone in a flash.
trödeln | *Trödel* nicht so, wir sind spät dran! | Don't dawdle, we're late!
r Klingelton | Wessen *Klingelton* ist das? | Whose ringtone is that?
umwerfend | Du siehst *umwerfend* aus! | You look stunning!
trösten | Komm her, ich *tröste* dich. | Come here, I'll comfort you.
std | bin in einer *std* da | I'll be there in an hour
sich verpissen | Er soll sich einfach *verpissen*. | He should just piss off.
wegräumen | Kannst du deine Sachen *wegräumen*? | Can you put your things away?
stressig | Die Woche war so *stressig*. | The week was so stressful.
weiterleiten | Kannst du mir die Mail *weiterleiten*? | Can you forward me the email?
s Nickerchen | Ich mach kurz ein *Nickerchen*. | I'm taking a quick nap.
s Busserl | Krieg ich ein *Busserl*? | Do I get a little kiss?
e Nervensäge | Du kleine *Nervensäge*! | You little pest!
r Schnaps | Nach dem Essen gab es einen *Schnaps*. | After the meal there was a shot of schnapps.
r Kater | Nie wieder Wein, ich hab so einen *Kater*. | No more wine ever, I've got such a hangover.
min | noch fünf *min*! | five more mins!
heiraten | Willst du mich *heiraten*? | Will you marry me?
schuften | Ich hab den ganzen Tag *geschuftet*. | I slogged away all day.
e Nachrichtenflut | Bei dieser *Nachrichtenflut* lese ich nichts mehr. | With this flood of messages I don't read any of them.
naschen | Wer hat vom Kuchen *genascht*? | Who's been nibbling at the cake?
verschnupft | Du klingst ganz *verschnupft*. | You sound all bunged up.
wedeln | Der Hund *wedelt* vor Freude. | The dog is wagging its tail with joy.
bezaubernd | Du siehst heute *bezaubernd* aus. | You look enchanting today.
getrennt | Zahlen Sie zusammen oder *getrennt*? | Are you paying together or separately?
aufmuntern | Wie kann ich dich *aufmuntern*? | How can I cheer you up?
mega | Das Konzert war *mega*! | The concert was amazing!
knallrot | Du bist ja *knallrot* im Gesicht! | Your face is bright red!
anstrengend | Der Tag war *anstrengend*. | The day was exhausting.
r Chat | Schreib das in den *Chat*. | Write that in the chat.
r Heißhunger | Ich hab *Heißhunger* auf Schokolade. | I'm craving chocolate.
r Kumpel | Ich treffe mich mit einem *Kumpel*. | I'm meeting up with a mate.
mMn | *mMn* ist das zu teuer | imo that's too expensive
s Abo | Ich muss das *Abo* noch kündigen. | I still have to cancel the subscription.
sich verloben | Wir haben uns *verlobt*! | We got engaged!
faulenzen | Am Sonntag will ich nur *faulenzen*. | On Sunday I just want to laze about.
necken | Er *neckt* sie, weil er sie mag. | He teases her because he likes her.
s Schnäppchen | Das war ein echtes *Schnäppchen*! | That was a real bargain!
bussi | Baba und *bussi*! | Bye and kiss kiss!
e Clique | Unsere *Clique* trifft sich jeden Freitag. | Our group of friends meets every Friday.
aka | Tom *aka* der Partykönig | Tom aka the party king
heftig | Das war echt *heftig*. | That was really intense.
e Gruppe | Ich hab dich zur *Gruppe* hinzugefügt. | I've added you to the group.
lieb | Das ist so *lieb* von dir! | That's so kind of you!
sich melden | *Meld* dich, wenn du da bist! | Let me know when you're there!
ermutigen | Sie hat mich immer *ermutigt*. | She always encouraged me.
r Controller | Gib mir mal den *Controller*. | Pass me the controller.
tippen | Er *tippt* schon seit fünf Minuten. | He's been typing for five minutes.
schnippeln | Hilfst du mir beim *Schnippeln*? | Will you help me with the chopping?
kränklich | Du siehst etwas *kränklich* aus. | You look a bit sickly.
stubenrein | Ist der Welpe schon *stubenrein*? | Is the puppy house-trained yet?
betrügen | Er hat sie *betrogen*. | He cheated on her.
gammeln | Heute will ich nur *gammeln*. | Today I just want to bum around.
s Feierabendbier | Lust auf ein *Feierabendbier*? | Fancy an after-work beer?
tmi | sorry, *tmi* | sorry, too much information
stockdunkel | Hier ist es ja *stockdunkel*! | It's pitch dark in here!
ärgern | *Ärger* deine Schwester nicht! | Don't annoy your sister!
r Trick | Ich zeig dir einen *Trick*. | I'll show you a trick.
p Nebenkosten | Die *Nebenkosten* kommen noch dazu. | Utilities come on top.
übertrieben | Das ist doch total *übertrieben*! | That's totally over the top!
s Selfie | Komm, wir machen ein *Selfie*! | Come on, let's take a selfie!
abschicken | Ich hab's schon *abgeschickt*. | I've already sent it.
liebevoll | Er geht so *liebevoll* mit ihr um. | He's so loving with her.
telefonieren | Können wir kurz *telefonieren*? | Can we have a quick call?
zuhören | *Hör* mir bitte mal zu! | Please listen to me!
r Späti | Ich hol noch schnell Bier vom *Späti*. | I'll quickly get some beer from the corner shop.
bff | Du bist meine *bff*! | You're my bff!
sich kennenlernen | Wo habt ihr euch *kennengelernt*? | Where did you two meet?
reinhauen | Guten Appetit, *haut* rein! | Enjoy your meal, dig in!
s Madl | Des is a liebes *Madl*. | She's a sweet girl.
r Filmabend | Freitag ist *Filmabend* bei mir. | Friday is film night at mine.
kitschig | Der Film war total *kitschig*, ich hab geweint. | The film was totally cheesy, I cried.
r Sticker | Woher hast du den *Sticker*? | Where did you get that sticker?
kitzeln | Hör auf, das *kitzelt*! | Stop it, that tickles!
r Döner | Einen *Döner* mit allem, bitte! | A doner with everything, please!
DM | Schreib mir einfach eine *DM*. | Just send me a DM.
anpingen | *Ping* mich an, wenn du online bist. | Ping me when you're online.
vernaschen | Er hat die ganze Schokolade *vernascht*. | He gobbled up all the chocolate.
s Hausmittel | Omas *Hausmittel* hilft immer. | Grandma's home remedy always helps.
verschmust | Unser Kater ist total *verschmust*. | Our tomcat is a real cuddler.
pitschnass | Ich bin *pitschnass* geworden. | I got soaking wet.
zusammenhalten | Wir müssen jetzt *zusammenhalten*. | We have to stick together now.
rumalbern | Hört auf *rumzualbern*! | Stop fooling around!
unwiderstehlich | Dein Kuchen ist *unwiderstehlich*. | Your cake is irresistible.
e Konsole | Wir spielen den ganzen Abend *Konsole*. | We play on the console all evening.
r Einkaufszettel | Milch steht schon auf dem *Einkaufszettel*. | Milk is already on the shopping list.
schick | Du siehst aber *schick* aus! | You look so stylish!
e Story | Hast du meine *Story* gesehen? | Did you see my story?
e Auszeit | Ich brauche dringend eine *Auszeit*. | I urgently need some time out.
r Absacker | Noch einen *Absacker*, dann geh ich. | One last drink, then I'm going.
Bday | Happy *Bday*! | Happy Bday!
r Bub | Der *Bub* ist gewachsen! | The boy has grown!
entfolgen | Sie hat mir einfach *entfolgt*. | She just unfollowed me.
veräppeln | Willst du mich *veräppeln*? | Are you pulling my leg?
r Tratsch | Ich liebe *Tratsch*! | I love gossip!
ghosten | Er hat mich einfach *geghostet*. | He just ghosted me.
rummachen | Die haben auf der Party *rumgemacht*. | They made out at the party.
abonnieren | Ich hab ihren Kanal *abonniert*. | I've subscribed to her channel.
mucksmäuschenstill | Im Zimmer war es *mucksmäuschenstill*. | It was as quiet as a mouse in the room.
r Ex | Mein *Ex* hat mir geschrieben. | My ex texted me.
vorbeikommen | Kann ich kurz *vorbeikommen*? | Can I come over for a bit?
Wallah | *Wallah*, ich war das nicht! | I swear, it wasn't me!
albern | Sei nicht so *albern*! | Don't be so silly!
s Gerücht | Das ist nur ein *Gerücht*. | That's just a rumour.
schnacken | Lass uns mal wieder *schnacken*. | Let's have a chat again some time.
kommentieren | Er *kommentiert* jedes Foto von ihr. | He comments on every photo of hers.
s Spielbrett | Das *Spielbrett* liegt noch auf dem Tisch. | The game board is still on the table.
e Ex | Er redet nur von seiner *Ex*. | He only talks about his ex.
losgehen | Wann *geht* es los? | When does it start?
yallah | *Yallah*, wir müssen los! | Come on, we have to go!
tollpatschig | Ich bin heute so *tollpatschig*. | I'm so clumsy today.
e Macke | Jeder hat so seine *Macken*. | Everyone has their quirks.
splitternackt | Er stand *splitternackt* im Flur! | He was standing stark naked in the hall!
verlinken | Kannst du mich auf dem Foto *verlinken*? | Can you tag me in the photo?
r Partner | Mein *Partner* kommt später nach. | My partner will join us later.
schwätzen | Die zwei *schwätzen* den ganzen Tag. | Those two chat all day.
scrollen | Du *scrollst* schon seit einer Stunde. | You've been scrolling for an hour.
stur | Sei doch nicht so *stur*! | Don't be so stubborn!
r Streber | Du *Streber* hast schon alles fertig? | You swot, you've finished everything already?
e Partnerin | Seine *Partnerin* ist total nett. | His partner is really nice.
dableiben | Kannst du nicht noch *dableiben*? | Can't you stay a bit longer?
bildhübsch | Deine Schwester ist *bildhübsch*. | Your sister is pretty as a picture.
s Level | Ich komm nicht durch dieses *Level*. | I can't get through this level.
googeln | *Googel* das doch einfach! | Just google it!
r Gruppenchat | Der *Gruppenchat* hört nie auf. | The group chat never stops.
sich verpieseln | Er hat sich heimlich *verpieselt*. | He sneaked off.
r Macker | Ihr *Macker* hat sie abgeholt. | Her bloke picked her up.
vergesslich | Ich werde langsam *vergesslich*. | I'm getting forgetful.
r Promi | Da vorne steht ein *Promi*! | There's a celeb over there!
r Heiratsantrag | Er hat mir einen *Heiratsantrag* gemacht! | He proposed to me!
stalken | Ich hab sein Profil *gestalkt*. | I stalked his profile.
sich verkrümeln | Komm, wir *verkrümeln* uns! | Come on, let's slip away!
spottbillig | Die Schuhe waren *spottbillig*. | The shoes were dirt cheap.
e Verlobung | Glückwunsch zur *Verlobung*! | Congratulations on your engagement!
runterkommen | *Komm* mal runter, alles gut! | Calm down, it's all good!
r Azubi | Der neue *Azubi* ist echt fit. | The new apprentice is really good.
markieren | Du hast mich auf dem Foto *markiert*. | You tagged me in the photo.
sich rausreden | *Red* dich nicht raus! | Don't try to talk your way out of it!
r Admin | Wer ist hier der *Admin*? | Who's the admin here?
anpumpen | Er wollte mich schon wieder *anpumpen*. | He tried to scrounge money off me again.
r Spielstand | Wie ist der *Spielstand*? | What's the score?
r Jahrestag | Morgen ist unser *Jahrestag*! | Tomorrow is our anniversary!
abschalten | Im Urlaub kann ich endlich *abschalten*. | On holiday I can finally switch off.
archivieren | Ich hab den Chat *archiviert*. | I've archived the chat.
r Krach | Was macht ihr denn für einen *Krach*? | What's all that racket you're making?
kerngesund | Opa ist mit neunzig noch *kerngesund*. | At ninety grandpa is still fit as a fiddle.
blechen | Dafür musste ich ganz schön *blechen*. | I had to cough up quite a bit for that.
e Trennung | Nach der *Trennung* ging es ihr schlecht. | She felt awful after the break-up.
ausschlafen | Morgen kann ich endlich *ausschlafen*. | Tomorrow I can finally have a lie-in.
zurückschreiben | Warum *schreibst* du nie zurück? | Why do you never text back?
anheften | Ich hab die Nachricht oben *angeheftet*. | I've pinned the message at the top.
r Streit | Wir hatten gestern *Streit*. | We had an argument yesterday.
r Idiot | Ich bin so ein *Idiot*! | I'm such an idiot!
verplempern | *Verplemper* nicht deine Zeit! | Don't fritter away your time!
sich vertippen | Ups, ich hab mich *vertippt*. | Oops, I made a typo.
e Scheidung | Nach der *Scheidung* zog er nach Köln. | After the divorce he moved to Cologne.
sich gönnen | Heute *gönn* ich mir ein Eis. | Today I'm treating myself to an ice cream.
lästern | Wir *lästern* nicht, wir analysieren. | We're not bitching, we're analysing.
r Endgegner | Montag ist der *Endgegner*. | Monday is the final boss.
hellwach | Um drei Uhr nachts bin ich *hellwach*. | At three in the morning I'm wide awake.
überreagieren | Okay, ich hab *überreagiert*. | Okay, I overreacted.
abzocken | Die wollten mich voll *abzocken*! | They really tried to rip me off!
e Eifersucht | Seine *Eifersucht* nervt total. | His jealousy is so annoying.
chillen | Wir *chillen* heute am See. | We're chilling at the lake today.
r Arsch | Beweg deinen *Arsch*, wir müssen los! | Move your arse, we have to go!
r Mitbewohner | Mein *Mitbewohner* spült nie ab. | My flatmate never does the dishes.
r Liebeskummer | Gegen *Liebeskummer* hilft nur Eis. | Only ice cream helps against heartbreak.
anquatschen | Er wurde im Club *angequatscht*. | Someone chatted him up at the club.
e Abzocke | Zehn Euro für ein Wasser? *Abzocke*! | Ten euros for a water? Rip-off!
sich aufregen | *Reg* dich nicht so auf! | Don't get so worked up!
superlieb | Deine Mama ist *superlieb*! | Your mum is super sweet!
s Missverständnis | Das war nur ein *Missverständnis*. | It was just a misunderstanding.
zocken | Wollen wir heute Abend *zocken*? | Shall we play video games tonight?
s Arschloch | Mein Ex war ein *Arschloch*. | My ex was an arsehole.
e Kippe | Hast du mal 'ne *Kippe*? | Got a ciggie?
leiwand | Der Abend war *leiwand*! | The evening was brilliant!
hinhalten | Er *hält* mich seit Wochen hin. | He's been stringing me along for weeks.
r Klassenchat | Im *Klassenchat* geht es um die Hausaufgaben. | The class chat is about the homework.
tratschen | Oma *tratscht* gern mit den Nachbarn. | Grandma likes gossiping with the neighbours.
r Bulle | Der *Bulle* steht auf der Wiese. | The bull is standing in the meadow.
e Treue | *Treue* ist mir sehr wichtig. | Faithfulness is very important to me.
sich zusammenreißen | *Reiß* dich zusammen! | Pull yourself together!
e Versöhnung | Zur *Versöhnung* hat er gekocht. | He cooked to make up.
abhängen | Wollen wir heute *abhängen*? | Shall we hang out today?
e Zicke | Sei keine *Zicke*! | Don't be such a diva!
e Pfütze | Die Kinder springen in die *Pfützen*. | The children are jumping in the puddles.
urgemütlich | Das kleine Café ist *urgemütlich*. | The little café is super cosy.
r Knast | Dafür kommst du in den *Knast*! | You'll go to jail for that!
treu | Bist du mir *treu*? | Are you faithful to me?
sich blamieren | Ich hab mich total *blamiert*. | I totally embarrassed myself.
oida | *Oida*, was machst du da? | Dude, what are you doing?
s Drama | Mach kein *Drama* draus! | Don't make a drama out of it!
r Spam | Die Mail war im *Spam*. | The email was in spam.
checken | Ich *check* das nicht. | I don't get it.
r Spinner | Du *Spinner*, komm da runter! | You nutter, get down from there!
e Panne | Wir hatten eine *Panne* auf der Autobahn. | We had a breakdown on the motorway.
r Assi | Benimm dich nicht wie ein *Assi*! | Don't behave like a lout!
untreu | War er dir *untreu*? | Was he unfaithful to you?
sich verquatschen | Sorry, wir haben uns *verquatscht*! | Sorry, we lost track of time chatting!
petzen | Du darfst nicht *petzen*! | No telling tales!
brandneu | Mein Handy ist *brandneu*. | My phone is brand new.
r Jänner | Im *Jänner* fahren wir Ski. | We go skiing in January.
e Funkstille | Seit dem Streit herrscht *Funkstille*. | It's been radio silence since the argument.
e Kettennachricht | Bitte schick mir keine *Kettennachrichten*. | Please don't send me chain messages.
sich vertragen | Könnt ihr euch nicht *vertragen*? | Can't you two get along?
liken | Er *likt* jeden Post von ihr. | He likes every one of her posts.
r Blödsinn | So ein *Blödsinn*! | What nonsense!
r Reinfall | Das Date war ein totaler *Reinfall*. | The date was a total flop.
r Penner | Wo bleibst du, du *Penner*? | Where are you, you bum?
e Affäre | Sie hat eine *Affäre* mit ihrem Chef. | She's having an affair with her boss.
sich schämen | *Schäm* dich! | Shame on you!
r Saftladen | Was ist das hier für ein *Saftladen*? | What kind of shambles is this place?
sich verfahren | Wir haben uns total *verfahren*. | We got completely lost driving.
verzeihen | Kannst du mir *verzeihen*? | Can you forgive me?
posten | Hast du das Bild schon *gepostet*? | Have you posted the picture yet?
r Schwachsinn | Das ist doch *Schwachsinn*! | That's utter rubbish!
r Volltreffer | Dein Geschenk war ein *Volltreffer*! | Your present was spot on!
steinalt | Unser Hund ist schon *steinalt*. | Our dog is ancient.
heuer | *Heuer* war der Winter mild. | The winter was mild this year.
e Ausrede | Das ist doch nur eine *Ausrede*! | That's just an excuse!
r Insider | Das ist ein *Insider*, vergiss es. | It's an inside joke, forget it.
ausplaudern | Wer hat das Geheimnis *ausgeplaudert*? | Who blabbed the secret?
e Bruchbude | Ihre erste Wohnung war eine *Bruchbude*. | Her first flat was a dump.
p Schwiegereltern | Weihnachten sind wir bei den *Schwiegereltern*. | We're at the in-laws' for Christmas.
sich verlaufen | Hilfe, ich hab mich *verlaufen*! | Help, I'm lost!
beleidigt | Bist du jetzt *beleidigt*? | Are you in a huff now?
swipen | Sie *swipt* fast immer nach links. | She almost always swipes left.
e Frechheit | So eine *Frechheit*! | What a cheek!
s Mitbringsel | Hast du ein *Mitbringsel* für uns? | Have you got a little gift for us?
kinderleicht | Das Rezept ist *kinderleicht*. | The recipe is easy as pie.
r Schuppen | Das Rad steht im *Schuppen*. | The bike is in the shed.
sich vertun | Da hab ich mich wohl *vertan*. | I must have got that wrong.
e Brotzeit | Komm, wir machen *Brotzeit*! | Come on, let's have a snack!
eingeschnappt | Sie ist immer gleich *eingeschnappt*. | She always gets huffy straight away.
s Geburtstagskind | Das *Geburtstagskind* darf sich was wünschen. | The birthday child gets to make a wish.
schmollen | Er sitzt in der Ecke und *schmollt*. | He's sitting in the corner sulking.
matchen | Wir haben gestern *gematcht*. | We matched yesterday.
meckern | Du *meckerst* den ganzen Tag. | You moan all day long.
r Gefallen | Kannst du mir einen *Gefallen* tun? | Can you do me a favour?
e Plörre | Diese *Plörre* nennst du Kaffee? | You call this dishwater coffee?
r Seelenverwandte | Ich glaub, du bist mein *Seelenverwandter*. | I think you're my soulmate.
sich einkriegen | *Krieg* dich mal wieder ein! | Get over it!
siezen | Du musst mich nicht *siezen*. | You don't have to say Sie to me.
r Besserwessi | Mein Opa nennt ihn nur den *Besserwessi*. | My grandpa just calls him the know-it-all from the West.
nagelneu | Das Fahrrad ist *nagelneu*! | The bike is spanking new!
dat | *Dat* is ja lecker! | That's tasty!
mitlesen | Er *liest* im Chat immer nur mit. | He only ever reads along in the chat.
nachtragend | Zum Glück bin ich nicht *nachtragend*. | Luckily I don't hold grudges.
flexen | Er muss immer *flexen*. | He always has to show off.
fluchen | Beim Autofahren *flucht* sie ständig. | She swears constantly when driving.
r Spruch | Der *Spruch* ist so alt wie du. | That line is as old as you are.
r Papierkram | Ich hasse *Papierkram*. | I hate paperwork.
s Pärchen | Im Park sitzen überall *Pärchen*. | There are couples sitting all over the park.
sich anstellen | *Stell* dich nicht so an! | Don't make such a fuss!
`;
for (const l of MEET_TEXT_2.trim().split('\n')) { const [id, de, en] = l.split('|').map(s => s.trim()); MEET[id] ||= [de, en]; }
