// More graded stories (A2 to C1), written as plain text so they are easy to read and add to.
//   = id | level | title | topic | 4 pattern ids | summary
//   @ who speaks (name, m or f voice, English name)
//   Name: German | English | words > role > note ; words > role > note
//   # words the word list does not know: form in the text = base form (e/r/s gender first) = English
//   ? German question | right answer | wrong | wrong | wrong | why
const STORY_TEXT_2 = `
= koffer | A2 | Der falsche Koffer | Short story | c6,t6,x4,w7 | A suitcase mix-up in Vienna, a toaster and twelve pairs of socks.
@ Erzähler m Narrator, Frau f Woman
Erzähler: Um elf Uhr abends stand ich in meinem Hotelzimmer in Wien und öffnete meinen Koffer. | At eleven at night I was standing in my hotel room in Vienna, and I opened my suitcase. | in meinem Hotelzimmer > dat > Where? in + dative ; öffnete > v2 > Simple past: -te
Erzähler: Aber es war nicht mein Koffer. | But it wasn’t my suitcase.
Erzähler: In dem Koffer waren ein rotes Kleid, ein Paar Tanzschuhe und ein dickes Buch über Fische. | In the suitcase were a red dress, a pair of dancing shoes and a thick book about fish. | über Fische > acc > ein Buch über + accusative = a book about
Erzähler: Ich suchte einen Namen, aber ich fand nur eine Telefonnummer im Buch. | I looked for a name, but I only found a phone number in the book. | fand > v2 > finden → fand
Erzähler: Ich rief sofort an. | I called straight away. | an > vend > anrufen = to call
Frau: Hallo? Wer ist da? | Hello? Who’s there?
Erzähler: Guten Abend. Ich glaube, ich habe Ihren Koffer. | Good evening. I think I have your suitcase. | Ihren > acc > Ihr = your (polite), der Koffer → Ihren
Frau: Gott sei Dank! Und ich habe Ihren. Ich sitze hier mit zwölf Paar Socken und einem Toaster. | Thank God! And I have yours. I’m sitting here with twelve pairs of socks and a toaster. | einem Toaster > dat > mit + dative
Erzähler: Das ist ein Geschenk für meine Schwester. | That’s a present for my sister. | für meine Schwester > acc > für + accusative
Frau: Die Socken oder der Toaster? | The socks or the toaster?
Erzähler: Der Toaster. Die Socken sind für mich. Ich habe immer kalte Füße. | The toaster. The socks are for me. I always have cold feet.
Erzähler: Sie lachte. Dann wurde sie plötzlich ernst. | She laughed. Then she suddenly became serious. | wurde > v2 > werden → wurde = became
Frau: Ich brauche meine Schuhe morgen um zehn. Ich tanze auf der Hochzeit von meiner besten Freundin. | I need my shoes tomorrow at ten. I’m dancing at my best friend’s wedding. | auf der Hochzeit > dat > At an event: auf + dative
Erzähler: Kein Problem. In welchem Hotel sind Sie? | No problem. Which hotel are you in? | In welchem Hotel > dat > das Hotel → in welchem Hotel
Frau: Im Hotel Adler, Zimmer zweihundertvierzehn. | At the Hotel Adler, room two hundred and fourteen.
Erzähler: Ich sah auf meinen Schlüssel. Darauf stand: Hotel Adler, Zimmer zweihundertfünfzehn. | I looked at my key. It said: Hotel Adler, room two hundred and fifteen. | auf meinen Schlüssel > acc > Looking somewhere is a movement: auf + accusative ; stand > v2 > It stood on it = it said
Erzähler: Ich nahm den Koffer, ging auf den Flur und klopfte an die Tür nebenan. | I took the suitcase, went out into the hallway and knocked on the door next to mine. | auf den Flur > acc > Where to? auf + accusative ; an die Tür > acc > klopfen an + accusative
Erzähler: Eine Frau machte auf. Sie hatte ein Telefon am Ohr und trug meine Socken. | A woman opened. She had a phone to her ear and was wearing my socks. | trug > v2 > tragen → trug
Frau: Entschuldigung. Ich hatte auch kalte Füße. | Sorry. I had cold feet too.
Erzähler: Wir tauschten die Koffer. Die Socken durfte sie behalten. | We swapped suitcases. She was allowed to keep the socks. | durfte > v2 > Object first, the verb stays second
Erzähler: Am nächsten Tag war ich auch auf der Hochzeit, denn sie brauchte noch einen Tanzpartner. | The next day I was at the wedding too, because she still needed a dance partner. | denn > conn > denn does not move the verb
Erzähler: Ich kann nicht tanzen. Aber meine Füße waren warm. | I can’t dance. But my feet were warm.
# Hotelzimmer=das Hotelzimmer=hotel room ; Tanzschuhe=die Tanzschuhe=dancing shoes ; zweihundertvierzehn=zweihundertvierzehn=214 (two hundred and four-teen) ; zweihundertfünfzehn=zweihundertfünfzehn=215 (two hundred and five-teen) ; Tanzpartner=der Tanzpartner=dance partner ; Paar=das Paar=pair
? Was ist im falschen Koffer? | Ein Kleid, Tanzschuhe und ein Buch | Ein Toaster und Socken | Nur ein Buch | Ein Geschenk für die Schwester | The toaster and the socks are in his own suitcase.
? Wo ist die Frau? | Im Zimmer nebenan | In einem anderen Hotel | Am Flughafen | Auf der Hochzeit | He is in 215, she is in 214.
? Warum trägt sie seine Socken? | Sie hat kalte Füße. | Sie findet sie schön. | Sie hat keine Schuhe. | Er hat sie ihr geschenkt. | “Ich hatte auch kalte Füße.”

= umzug | A2 | Fünfter Stock, kein Aufzug | Short story | w3,v6,c6,t6 | Three friends, one sofa and a very long staircase.
@ Ben m Ben, Lisa f Lisa, Omar m Omar, Frau Schulz f Mrs Schulz
Ben: Lisa zieht heute um, und ich habe gesagt, dass ich helfe. | Lisa is moving house today, and I said that I’d help. | um > vend > umziehen = to move house ; dass > conn > dass sends the verb to the end
Ben: Das war ein Fehler, denn die neue Wohnung ist im fünften Stock, und es gibt keinen Aufzug. | That was a mistake, because the new flat is on the fifth floor and there’s no lift. | keinen Aufzug > acc > es gibt + accusative
Lisa: Zuerst das Sofa! Dann haben wir das Schlimmste hinter uns. | The sofa first! Then we’ll have the worst behind us. | hinter uns > dat > Where is it? hinter + dative
Omar: Wie schwer ist das denn? Ist da jemand drin? | How heavy is that thing? Is there somebody in it?
Lisa: Das ist ein Schlafsofa. Von meiner Oma. | It’s a sofa bed. From my grandma. | Von meiner Oma > dat > von + dative
Ben: Im ersten Stock waren wir noch lustig. Im zweiten Stock redete niemand mehr. | On the first floor we were still cheerful. On the second floor nobody was talking any more. | redete > v2 > Place first, verb second
Omar: Dreh es ein bisschen nach links! Nein, das andere Links! | Turn it a bit to the left! No, the other left! | Dreh > v2 > Command: the du-form without -st
Ben: Im dritten Stock saßen wir auf dem Sofa und machten eine Pause. | On the third floor we sat on the sofa and took a break. | auf dem Sofa > dat > Where? auf + dative ; saßen > v2 > sitzen → saß
Ben: Eine alte Frau kam aus ihrer Wohnung und stellte drei Gläser Wasser auf den Boden. | An old woman came out of her flat and put three glasses of water on the floor. | auf den Boden > acc > Where to? auf + accusative
Frau Schulz: Sie sehen müde aus. Wohin wollen Sie denn mit dem schönen Sofa? | You look tired. Where are you going with that lovely sofa? | aus > vend > aussehen = to look (tired)
Lisa: In den fünften Stock. Ich bin die neue Nachbarin. | To the fifth floor. I’m the new neighbour. | In den fünften Stock > acc > Where to? in + accusative
Frau Schulz: Das ist ja komisch. Dieses Haus hat nur vier Stockwerke. | That’s strange. This building only has four floors.
Ben: Wir sahen uns an. Dann sah Lisa auf ihr Handy und wurde ganz blass. | We looked at each other. Then Lisa looked at her phone and went very pale.
Lisa: Gartenstraße siebzehn. Das hier ist doch die siebzehn? | Gartenstraße seventeen. This is number seventeen, isn’t it?
Frau Schulz: Nein, meine Liebe. Das ist die einundsiebzig. | No, my dear. This is seventy-one. | einundsiebzig > conn > One-and-seventy: the last digit comes first
Omar: Ich gehe nie wieder irgendwohin. | I’m never going anywhere again.
Ben: Und dann sagte Frau Schulz einen Satz, der unser Leben gerettet hat. | And then Mrs Schulz said a sentence that saved our lives. | der > conn > der Satz, der … = the sentence that … ; gerettet hat > vend > Verb last
Frau Schulz: Ich suche seit Monaten ein Sofa. Was wollen Sie dafür haben? | I’ve been looking for a sofa for months. What do you want for it? | seit Monaten > dat > seit + dative, present tense: still going on
Ben: Lisa sah das Sofa an. Dann sah sie uns an. | Lisa looked at the sofa. Then she looked at us.
Lisa: Drei Stück Kuchen. Und Sie müssen uns manchmal einladen. | Three pieces of cake. And you have to invite us sometimes. | einladen > vend > After müssen the infinitive goes last
Ben: Heute sitzen wir jeden zweiten Sonntag auf diesem Sofa. Es ist wirklich sehr bequem. | These days we sit on that sofa every other Sunday. It’s really very comfortable. | jeden zweiten Sonntag > acc > How often? Time in the accusative
# Schlimmste=das Schlimmste=the worst (from schlimm, bad) ; Schlafsofa=das Schlafsofa=sofa bed (sleep-sofa) ; Gartenstraße=die Gartenstraße=Garden Street ; Liebe=lieb=dear (meine Liebe: my dear) ; Links=das Links=left (as a thing: the other left)
? Warum ist Lisa im falschen Haus? | Sie hat 17 und 71 verwechselt. | Sie hat die Straße vergessen. | Ben hat ihr die falsche Adresse gegeben. | Das Haus hat keinen Aufzug. | siebzehn is 17, einundsiebzig is 71.
? Was passiert mit dem Sofa? | Frau Schulz bekommt es. | Sie tragen es in den fünften Stock. | Es steht auf der Straße. | Omar nimmt es mit. | She has been looking for one for months.
? Was will Lisa für das Sofa? | Kuchen und Einladungen | Viel Geld | Drei Gläser Wasser | Nichts | “Drei Stück Kuchen. Und Sie müssen uns manchmal einladen.”

= abendessen | A2 | Rouladen für Klaras Eltern | Short story | t6,c19,w3,c4 | He wants to impress her parents. The kitchen has other plans.
@ Emil m Emil, Klara f Klara, Vater m Father, Mutter f Mother
Emil: Heute kommen Klaras Eltern zum ersten Mal zu uns, und ich koche. | Today Klara’s parents are coming to our place for the first time, and I’m cooking. | zu uns > dat > zu + dative: to our place
Klara: Bist du sicher? Wir können auch etwas bestellen. | Are you sure? We can order something too.
Emil: Nein! Ich mache Rouladen, wie meine Oma. | No! I’m making beef rolls, like my grandma.
Klara: Emil, meine Mutter hat ein Restaurant. | Emil, my mother has a restaurant.
Emil: Was? Das hast du mir nie gesagt! | What? You never told me that! | mir > dat > sagen: tell whom? → dative
Klara: Ich wollte dir keine Angst machen. | I didn’t want to scare you. | dir > dat > jemandem Angst machen = to make fear to someone
Emil: Um fünf legte ich das Fleisch in die Pfanne. Um halb sechs rief meine Schwester an. | At five I put the meat in the pan. At half past five my sister called. | in die Pfanne > acc > Where to? in + accusative ; halb sechs > conn > Half towards six = half past five
Emil: Meine Schwester redet gern. Um sechs war die Küche voller Rauch. | My sister likes to talk. At six the kitchen was full of smoke.
Emil: Ich machte alle Fenster auf und warf die Rouladen in den Müll. | I opened all the windows and threw the beef rolls in the bin. | warf > v2 > werfen → warf ; auf > vend > aufmachen = to open
Klara: Was riecht hier so komisch? | What smells so funny in here?
Emil: Das war unser Abendessen. | That was our dinner.
Emil: In diesem Moment klingelte es an der Tür. | At that moment the doorbell rang. | klingelte es > v2 > es klingelt = the bell is ringing
Vater: Guten Abend! Oh. Brennt es bei euch? | Good evening! Oh. Is something on fire? | bei euch > dat > bei + dative = at your place
Emil: Nicht mehr. Es tut mir so leid. Ich habe alles verbrannt. | Not any more. I’m so sorry. I’ve burnt everything. | mir > dat > Es tut mir leid = it does me sorrow ; verbrannt > vend > verbrennen: no ge- after ver-
Emil: Klaras Mutter sagte nichts. Sie ging in die Küche und sah in den Müll. | Klara’s mother said nothing. She went into the kitchen and looked in the bin.
Mutter: Rouladen? | Beef rolls?
Emil: Ja. Nach dem Rezept von meiner Oma. | Yes. My grandma’s recipe. | Nach dem Rezept > dat > nach + dative = following the recipe
Mutter: Soll ich dir etwas verraten? Beim ersten Essen für seine Eltern habe ich das Huhn mit der Plastiktüte in den Ofen gestellt. | Shall I tell you a secret? At the first dinner for his parents I put the chicken in the oven with the plastic bag still on. | gestellt > vend > stellen: the participle goes last
Vater: Meine Mutter hat es trotzdem gegessen. Fast. | My mother ate it anyway. Almost.
Emil: Alle lachten. Dann machte Klaras Mutter ihre große Tasche auf. | Everyone laughed. Then Klara’s mother opened her big bag.
Mutter: Ich habe vier Pizzen dabei. Klara hat mir gesagt, dass du kochst. | I’ve got four pizzas with me. Klara told me you were cooking. | dass > conn > dass … kochst: verb last
# Klaras=Klara=Klara’s ; Rouladen=die Roulade=beef rolls (thin meat rolled around a filling) ; Plastiktüte=die Plastiktüte=plastic bag ; Pizzen=die Pizza=pizzas ; dabei=dabei=with me (dabeihaben: to have there-by)
? Warum sind die Rouladen verbrannt? | Emil hat zu lange telefoniert. | Der Ofen war kaputt. | Klara hat sie vergessen. | Das Rezept war falsch. | His sister called at half past five and likes to talk.
? Was hat die Mutter früher falsch gemacht? | Sie hat Plastik in den Ofen gestellt. | Sie hat Rouladen verbrannt. | Sie hat zu viel gekocht. | Sie hat eine Pizza bestellt. | “… das Huhn mit der Plastiktüte in den Ofen gestellt.”
? Warum hat die Mutter Pizza dabei? | Klara hat sie gewarnt. | Emil hat sie bestellt. | Sie mag keine Rouladen. | Das Restaurant war zu. | “Klara hat mir gesagt, dass du kochst.”

= paket | A2 | Das Paket tickt | Short story | w3,c14,c6,t4 | She takes in a parcel for her neighbour. Then it starts to make a noise.
@ Erzählerin f Narrator, Postbote m Postman, Herr Novak m Mr Novak
Erzählerin: Am Montag klingelte der Postbote. | On Monday the postman rang.
Postbote: Können Sie ein Paket für Ihren Nachbarn nehmen? Herr Novak ist nicht da. | Can you take a parcel for your neighbour? Mr Novak isn’t in. | Ihren Nachbarn > acc > für + accusative, and der Nachbar adds -n
Erzählerin: Natürlich, sagte ich und stellte das Paket neben die Tür. | Of course, I said, and put the parcel next to the door. | neben die Tür > acc > stellen: where to? + accusative
Erzählerin: Am Dienstag war Herr Novak immer noch nicht zu Hause. | On Tuesday Mr Novak still wasn’t home.
Erzählerin: Am Mittwoch hörte ich etwas. Das Paket machte ein Geräusch. | On Wednesday I heard something. The parcel was making a noise.
Erzählerin: Tick, tack, tick, tack. | Tick, tock, tick, tock.
Erzählerin: Ich legte mein Ohr auf das Paket. Es war ganz klar: Da drin tickte etwas. | I put my ear on the parcel. It was quite clear: something was ticking in there. | auf das Paket > acc > legen: where to? + accusative
Erzählerin: Soll ich die Polizei rufen? Nein, dachte ich. Vielleicht ist es nur ein Wecker. | Should I call the police? No, I thought. Maybe it’s just an alarm clock. | dachte > v2 > denken → dachte
Erzählerin: Am Donnerstag konnte ich nicht schlafen, weil es so laut tickte. | On Thursday I couldn’t sleep because it was ticking so loudly. | weil > conn > weil … tickte: verb last
Erzählerin: Ich legte ein Kissen auf das Paket. Dann zwei. Dann stellte ich es in den Kühlschrank. | I put a pillow on the parcel. Then two. Then I put it in the fridge. | in den Kühlschrank > acc > Where to? in + accusative
Erzählerin: Am Freitag kam Herr Novak endlich nach Hause. | On Friday Mr Novak finally came home. | nach Hause > dat > nach Hause = (going) home
Herr Novak: Guten Abend! Haben Sie ein Paket für mich? | Good evening! Do you have a parcel for me?
Erzählerin: Ja. Moment, es ist im Kühlschrank. | Yes. One moment, it’s in the fridge. | im Kühlschrank > dat > Where is it? in + dative
Herr Novak: Im Kühlschrank? Warum das denn? | In the fridge? Whatever for?
Erzählerin: Weil es tickt! | Because it’s ticking!
Erzählerin: Er machte das Paket auf. Darin war eine alte Uhr aus Holz. | He opened the parcel. Inside was an old wooden clock. | aus Holz > dat > aus + dative = made of
Herr Novak: Die hat meinem Vater gehört. Mein Bruder hat sie repariert. | It belonged to my father. My brother repaired it. | meinem Vater > dat > gehören + dative ; repariert > vend > -ieren verbs take no ge-
Erzählerin: Plötzlich ging oben eine kleine Tür auf, und ein Vogel kam heraus. | Suddenly a little door opened at the top and a bird came out. | auf > vend > aufgehen = to open (by itself)
Herr Novak: Sie geht wieder! Zum ersten Mal seit zwanzig Jahren. | It’s working again! For the first time in twenty years. | geht > v2 > A clock “goes” when it works
Erzählerin: Er hatte Tränen in den Augen. Ich auch, aber aus einem anderen Grund. | He had tears in his eyes. So did I, but for a different reason.
Erzählerin: Seine Wohnung liegt nämlich direkt neben meinem Schlafzimmer. | You see, his flat is right next to my bedroom. | neben meinem Schlafzimmer > dat > Where is it? neben + dative
Erzählerin: Die Uhr ist sehr pünktlich. Jede Stunde. Auch nachts. | The clock is very punctual. Every hour. At night too.
# Postbote=der Postbote=postman (post-messenger) ; Tick=tick=tick ; tack=tack=tock ; tick=tick=tick ; tickte=ticken=ticked ; tickt=ticken=is ticking ; gehört=gehören=belonged ; geht=gehen=works (a clock goes)
? Was ist in dem Paket? | Eine alte Uhr | Ein Wecker | Ein Vogel | Ein Radio | The bird lives in the clock: it is a cuckoo clock.
? Warum steht das Paket im Kühlschrank? | Es ist zu laut. | Es ist etwas zu essen. | Es ist zu groß für den Flur. | Herr Novak wollte es so. | She can’t sleep because of the ticking.
? Warum hat die Erzählerin am Ende Tränen in den Augen? | Sie hört die Uhr jetzt jede Nacht. | Sie freut sich für Herrn Novak. | Sie hat die Uhr kaputt gemacht. | Herr Novak zieht um. | His flat is next to her bedroom.

= arbeitstag | A2 | Der erste Arbeitstag | Short story | t4,n4,w3,v6 | New job, best blouse, empty streets. Something is wrong.
@ Nadia f Nadia, Mann m Man, Chefin f Boss
Nadia: Heute ist mein erster Arbeitstag, und ich bin seit fünf Uhr wach. | Today is my first day at work, and I’ve been awake since five o’clock. | seit fünf Uhr > dat > seit + present tense: still going on
Nadia: Ich habe meine beste Bluse angezogen und mir zweimal die Zähne geputzt. | I’ve put on my best blouse and brushed my teeth twice. | mir > dat > Body parts: to me the teeth
Nadia: Der Bus kam nicht. Also bin ich zu Fuß gegangen, vierzig Minuten lang. | The bus didn’t come. So I walked, for forty minutes. | bin > v2 > gehen takes sein: ich bin gegangen
Nadia: Komisch, dachte ich. Auf der Straße sind heute so wenige Leute. | Strange, I thought. There are so few people in the street today.
Nadia: Um zehn vor acht stand ich vor der Firma. Die Tür war zu. | At ten to eight I was standing in front of the company. The door was shut. | vor der Firma > dat > Where? vor + dative
Nadia: Ich klopfte. Nach ein paar Minuten kam ein alter Mann mit einem Hund. | I knocked. After a few minutes an old man with a dog came. | mit einem Hund > dat > mit + dative
Mann: Was machen Sie denn hier? | What are you doing here?
Nadia: Ich arbeite hier. Seit heute. | I work here. Since today.
Mann: Heute arbeitet hier niemand. Nur ich und Bruno. | Nobody’s working here today. Just me and Bruno. | arbeitet > v2 > Time first, verb second
Nadia: Aber heute ist doch Donnerstag! | But today is Thursday!
Mann: Heute ist der dritte Oktober, Tag der Deutschen Einheit. Ganz Deutschland hat frei. | Today is the third of October, the Day of German Unity. All of Germany has the day off. | der dritte Oktober > conn > Dates: der + number + -te ; der Deutschen Einheit > gen > die Einheit → der Einheit = of unity
Nadia: Ich setzte mich auf die Treppe. Ich wollte lachen und weinen. | I sat down on the stairs. I wanted to laugh and cry. | auf die Treppe > acc > sich setzen: where to? + accusative
Mann: Kommen Sie rein. Ich mache uns einen Kaffee. | Come in. I’ll make us a coffee. | Kommen Sie > v2 > Polite command: verb first, then Sie
Nadia: Er zeigte mir alles: die Küche, den Drucker und den besten Platz am Fenster. | He showed me everything: the kitchen, the printer and the best seat by the window. | mir > dat > zeigen: whom → dative, what → accusative
Mann: Nehmen Sie nicht diesen Stuhl, der ist kaputt. Und sprechen Sie vor neun nie mit Herrn Wolf. | Don’t take this chair, it’s broken. And never talk to Mr Wolf before nine. | Herrn > dat > Herr adds -n outside the subject
Nadia: Am Freitag kam ich wieder. Die Chefin wollte mir das Büro zeigen. | On Friday I came back. The boss wanted to show me the office. | zeigen > vend > After wollte the infinitive goes last
Chefin: Das ist die Küche. Bei der Kaffeemaschine müssen Sie ... | This is the kitchen. With the coffee machine you have to ...
Nadia: ... zweimal drücken, sonst kommt kein Kaffee. | ... press twice, otherwise no coffee comes out. | sonst > conn > sonst = otherwise, verb next
Chefin: Woher wissen Sie das denn? | How do you know that?
Nadia: Ich habe gestern schon ein bisschen gearbeitet, sagte ich. | I already did a bit of work yesterday, I said. | gearbeitet > vend > Perfect: participle last
Nadia: Bruno lag unter dem Tisch und sagte nichts. | Bruno was lying under the table and said nothing. | unter dem Tisch > dat > Where? unter + dative
# Arbeitstag=der Arbeitstag=day at work ; Bruno=Bruno=a name ; Chefin=die Chefin=boss (woman)
? Warum ist die Firma zu? | Es ist ein Feiertag. | Es ist Sonntag. | Nadia ist zu spät. | Die Firma ist umgezogen. | The third of October is a public holiday.
? Wer ist Bruno? | Ein Hund | Ein Kollege | Der Chef | Der Busfahrer | He came with the old man and lies under the table.
? Woher weiß Nadia, wie die Kaffeemaschine funktioniert? | Der alte Mann hat es ihr gezeigt. | Sie hat die gleiche zu Hause. | Herr Wolf hat es gesagt. | Sie hat es gelesen. | He showed her everything on the holiday.

= fahrrad | B1 | Mein Fahrrad im Internet | Short story | t7,w8,w9,w12 | Her bike is stolen. Three days later somebody wants to sell it to her.
@ Paula f Paula, Polizist m Police officer, Verkäufer m Seller
Paula: Mein Fahrrad war weg. Das Schloss lag noch da, sauber in zwei Teile geschnitten. | My bike was gone. The lock was still lying there, neatly cut in two.
Paula: Die Polizei schrieb alles auf und machte mir keine große Hoffnung. | The police wrote everything down and didn’t give me much hope. | mir > dat > jemandem Hoffnung machen = to give someone hope
Polizist: Ehrlich gesagt finden wir nur jedes zehnte Rad wieder. | To be honest, we only find one bike in ten. | jedes zehnte Rad > acc > Every tenth bike = one in ten
Paula: Drei Tage später entdeckte ich es im Internet: blauer Rahmen, gelbe Klingel, hundertfünfzig Euro. | Three days later I spotted it on the internet: blue frame, yellow bell, a hundred and fifty euros. | blauer Rahmen > conn > No article, so the adjective wears its ending: der → blauer
Paula: Die Klingel hatte ich selbst angemalt, es gab also keinen Zweifel. | I’d painted the bell myself, so there was no doubt. | hatte > v2 > The past before the past: hatte + participle
Paula: Ich schrieb dem Verkäufer und fragte, ob das Rad noch zu haben sei. | I wrote to the seller and asked whether the bike was still available. | ob > conn > ob = whether, verb last
Verkäufer: Ja, ist noch da. Heute um sechs am Bahnhof? | Yes, still here. Today at six at the station?
Paula: Um sechs stand dort ein junger Mann, der noch nervöser aussah als ich. | At six there was a young man standing there who looked even more nervous than me. | der > conn > Relative clause: verb last ; nervöser > conn > Compare: -er als
Paula: Darf ich eine Runde fahren? Ich möchte wissen, ob die Bremsen funktionieren. | Can I ride a lap? I’d like to know whether the brakes work.
Verkäufer: Klar. Aber lassen Sie mir etwas hier. Ihren Rucksack zum Beispiel. | Sure. But leave me something here. Your backpack for example. | lassen > v2 > hierlassen = to leave here
Paula: Ich gab ihm meinen Rucksack, stieg auf mein eigenes Rad und fuhr los. | I gave him my backpack, got on my own bike and set off. | ihm meinen Rucksack > dat > Person first (dative), thing second (accusative)
Paula: Erst bis zur Ecke. Dann bis zur nächsten. Dann nach Hause. | First to the corner. Then to the next one. Then home.
Paula: Im Rucksack waren übrigens nur drei alte Zeitungen und ein Zettel. | By the way, there were only three old newspapers and a note in the backpack.
Paula: Darauf stand: Vielen Dank, dass Sie auf mein Rad aufgepasst haben. Die Polizei hat Ihre Nummer. | It said: Thank you very much for looking after my bike. The police have your number. | auf mein Rad > acc > aufpassen auf + accusative = to look after
Paula: Am nächsten Morgen klingelte mein Telefon. | The next morning my phone rang.
Polizist: Frau Berger, wir haben zwar nicht Ihr Fahrrad, aber wir haben den Dieb. | Ms Berger, we don’t have your bike, but we do have the thief. | zwar > conn > zwar … aber = it’s true that … but
Paula: Und woher wissen Sie, dass er es war? | And how do you know it was him?
Polizist: Er ist zu uns gekommen, um einen Diebstahl zu melden. Ihm hat jemand ein blaues Fahrrad gestohlen. | He came to us to report a theft. Somebody stole a blue bike from him. | um > conn > um … zu = in order to ; Ihm > dat > stehlen: from whom? → dative
Paula: Ich musste mich setzen, so sehr habe ich gelacht. | I had to sit down, I was laughing so hard.
Polizist: Eine Frage noch. Er sagt, dass die Diebin sehr höflich war. | One more question. He says that the thief was very polite.
Paula: Das stimmt. Meine Eltern haben mich gut erzogen. | That’s right. My parents raised me well.
# zehnte=zehnte=tenth ; hundertfünfzig=hundertfünfzig=150 ; Berger=Berger=a name ; Diebin=die Diebin=thief (woman)
? Woran erkennt Paula ihr Rad? | An der Klingel, die sie selbst angemalt hat | An dem kaputten Schloss | An der Nummer am Rahmen | An den Bremsen | “Die Klingel hatte ich selbst angemalt.”
? Warum geht der Verkäufer zur Polizei? | Er will einen Diebstahl melden. | Er will die Wahrheit sagen. | Er will den Rucksack zurückgeben. | Die Polizei hat ihn gerufen. | The thief reports that “his” bike was stolen.
? Was war im Rucksack? | Alte Zeitungen und ein Zettel | Hundertfünfzig Euro | Paulas Ausweis | Ein neues Schloss | The note thanks him for looking after her bike.

= schreibtisch | B1 | Die Schublade | Short story | x2,t7,w9,x3 | An old desk, a drawer that won’t open and a letter from August 1961.
@ Erzähler m Narrator, Walter m Walter, Frau Hartmann f Mrs Hartmann
Erzähler: Ich kaufte den alten Schreibtisch, weil er billig war und genau unter mein Fenster passte. | I bought the old desk because it was cheap and fitted exactly under my window. | unter mein Fenster > acc > Where to? unter + accusative
Erzähler: Erst zu Hause merkte ich, dass eine Schublade klemmte. | Only at home did I notice that one drawer was stuck. | Erst zu Hause > conn > erst = only, not until
Erzähler: Nach einer Stunde, zwei Werkzeugen und vielen schlechten Wörtern ging sie endlich auf. | After an hour, two tools and a lot of bad words it finally opened. | vielen schlechten Wörtern > dat > nach + dative plural: -n everywhere
Erzähler: Darin lag ein Brief, der nie abgeschickt worden war. | In it lay a letter that had never been sent. | abgeschickt worden war > vend > Passive in the past before the past
Erzähler: Das Datum: zwölfter August 1961. | The date: the twelfth of August 1961.
Walter: Liebe Inge, morgen um drei warte ich am Brandenburger Tor auf dich. Ich muss dich etwas fragen. | Dear Inge, tomorrow at three I’ll be waiting for you at the Brandenburg Gate. I have to ask you something. | auf dich > acc > warten auf + accusative
Erzähler: Ich wusste sofort, was das bedeutete. In der Nacht danach wurde die Mauer gebaut. | I knew at once what that meant. During the night that followed, the Wall was built. | wurde > v2 > Passive: werden + participle
Erzähler: Auf dem Umschlag stand ein Name: Inge Hartmann, Berlin. | On the envelope was a name: Inge Hartmann, Berlin.
Erzähler: Natürlich suchte ich sie. Es dauerte zwei Monate. | Of course I looked for her. It took two months.
Erzähler: Sie war vierundachtzig und wohnte noch immer in derselben Straße. | She was eighty-four and still lived in the same street. | in derselben Straße > dat > derselbe: both parts change
Frau Hartmann: Kommen Sie rein, aber ziehen Sie bitte die Schuhe aus. | Come in, but please take off your shoes.
Erzähler: Ich gab ihr den Brief. Sie las ihn zweimal und legte ihn dann vorsichtig auf den Tisch. | I gave her the letter. She read it twice and then carefully put it on the table. | ihr den Brief > dat > Person first, thing second
Frau Hartmann: Damals habe ich gedacht, dass er mich vergessen hat. | Back then I thought that he had forgotten me.
Erzähler: Wissen Sie, was aus ihm geworden ist? | Do you know what became of him? | aus ihm > dat > aus jemandem werden = to become of someone
Frau Hartmann: Er lebte auf der anderen Seite. Eine Stadt, zwei Welten. | He lived on the other side. One city, two worlds.
Erzähler: Wenn Sie möchten, suche ich auch ihn. | If you like, I’ll look for him too.
Frau Hartmann: Das brauchen Sie nicht. 1989 stand er plötzlich vor meiner Tür. | You needn’t. In 1989 he was suddenly standing at my door.
Frau Hartmann: Er hat behauptet, er hätte mir damals geschrieben. Ich habe ihm kein Wort geglaubt. | He claimed he’d written to me back then. I didn’t believe a word of it. | ihm > dat > glauben: believe whom? → dative
Erzähler: Aus dem Nebenzimmer hörte ich eine Stimme. | From the next room I heard a voice.
Walter: Inge, wer ist denn da? | Inge, who is it?
Frau Hartmann: Jemand mit einem Beweis, Walter! | Somebody with proof, Walter!
Frau Hartmann: Seit über dreißig Jahren sind wir verheiratet. Und jetzt muss ich mich bei ihm entschuldigen. | We’ve been married for more than thirty years. And now I have to apologise to him. | bei ihm > dat > sich entschuldigen bei + dative
# zwölfter=zwölfte=twelfth ; Brandenburger=Brandenburger=of Brandenburg (das Brandenburger Tor: the Brandenburg Gate) ; derselben=dieselbe=the same ; Nebenzimmer=das Nebenzimmer=next room (beside-room) ; Liebe=lieb=dear
? Warum hat Inge den Brief nie bekommen? | Er wurde nie abgeschickt. | Die Post hat ihn verloren. | Sie war umgezogen. | Walter hatte die falsche Adresse. | It was still in the drawer of the desk.
? Was passierte in der Nacht nach dem zwölften August 1961? | Die Mauer wurde gebaut. | Die Mauer fiel. | Walter zog um. | Inge heiratete. | Building began in the night to 13 August 1961. The Wall fell in 1989.
? Wer ist im Nebenzimmer? | Walter, ihr Mann | Der Bruder von Inge | Der Verkäufer des Schreibtischs | Niemand, es ist das Radio | He came back in 1989 and they married.

= hecke | B1 | Ein Meter fünfundzwanzig | Short story | w4,a1,x2,w12 | A small garden, forty pages of rules and a neighbour with a tape measure.
@ Erzählerin f Narrator, Herr Krause m Mr Krause
Erzählerin: Seit April haben wir einen kleinen Garten am Rand der Stadt, mit einer Hütte und drei Apfelbäumen. | Since April we’ve had a small garden on the edge of town, with a hut and three apple trees. | der Stadt > gen > die Stadt → der Stadt = of the town
Erzählerin: Was uns niemand gesagt hatte: Zum Garten gehört ein Heft mit vierzig Seiten Regeln. | What nobody had told us: the garden comes with a booklet with forty pages of rules. | Zum Garten > dat > gehören zu + dative = to be part of
Herr Krause: Ihre Hecke ist ein Meter dreißig hoch. Erlaubt sind ein Meter fünfundzwanzig. | Your hedge is one metre thirty high. One metre twenty-five is allowed.
Erzählerin: So lernte ich unseren Nachbarn kennen. Er hatte ein Maßband in der Hand. | That’s how I met our neighbour. He had a tape measure in his hand. | kennen > vend > kennenlernen = to get to know
Erzählerin: Ich schnitt die Hecke. Am nächsten Tag war er wieder da. | I cut the hedge. The next day he was back.
Herr Krause: Zwischen eins und drei ist Mittagsruhe. Da darf der Rasen nicht gemäht werden. | Between one and three it’s quiet time. The lawn mustn’t be mown then. | gemäht werden > vend > Passive after a modal: participle + werden
Erzählerin: Ich mähte später. Am Samstag hing ein Zettel an unserem Tor. | I mowed later. On Saturday there was a note hanging on our gate. | an unserem Tor > dat > hängen: where? an + dative
Herr Krause: Auf einem Drittel der Fläche muss Obst oder Gemüse wachsen. Paragraf sieben. | Fruit or vegetables have to grow on a third of the area. Section seven. | der Fläche > gen > a third of the area
Erzählerin: Also pflanzten wir Zucchini, obwohl bei uns niemand Zucchini mag. | So we planted courgettes, although nobody in our family likes courgettes. | obwohl > conn > obwohl … mag: verb last
Erzählerin: Im Juli kam die Hitze, und wir fuhren für zwei Wochen ans Meer. | In July the heat came, and we went to the seaside for two weeks. | ans Meer > acc > Where to? an das → ans
Erzählerin: Erst im Zug fiel mir ein, dass niemand unsere Pflanzen gießen würde. | Only on the train did it occur to me that nobody would water our plants. | mir > dat > mir fällt ein = it occurs to me
Erzählerin: Als wir zurückkamen, rechnete ich mit einer Wüste. | When we came back, I was expecting a desert. | Als > conn > als = when, once in the past ; mit einer Wüste > dat > rechnen mit + dative = to expect
Erzählerin: Aber alles war grün. Die Zucchini waren so groß wie Babys. | But everything was green. The courgettes were as big as babies.
Erzählerin: Neben der Hütte standen eine Gießkanne und ein Paar Schuhe, die uns nicht gehörten. | Next to the hut stood a watering can and a pair of shoes that didn’t belong to us. | die > conn > ein Paar Schuhe, die …: verb last
Erzählerin: Herr Krause saß auf unserer Bank und schlief. | Mr Krause was sitting on our bench, asleep.
Erzählerin: Waren Sie etwa jeden Tag hier? | Don’t tell me you were here every day? | etwa > conn > etwa in a question = don’t tell me …
Herr Krause: Morgens um sechs und abends um acht. Zwischen eins und drei ist ja Mittagsruhe. | At six in the morning and at eight in the evening. Between one and three it’s quiet time, after all.
Erzählerin: Ich wusste nicht, was ich sagen sollte. Also gab ich ihm eine Zucchini. | I didn’t know what to say. So I gave him a courgette. | sollte > vend > Indirect question: verb last
Herr Krause: Danke, aber ich mag keine Zucchini. Ich pflanze sie auch nur, weil ich muss. | Thanks, but I don’t like courgettes. I only plant them because I have to, too.
Erzählerin: Seitdem trinken wir jeden Samstag zusammen Kaffee. Unsere Hecke ist jetzt einen Meter vierzig hoch. | Since then we’ve had coffee together every Saturday. Our hedge is one metre forty high now. | einen Meter vierzig > acc > Measures stand in the accusative
Erzählerin: Herr Krause hat sein Maßband verloren, sagt er. | Mr Krause has lost his tape measure, he says.
# Apfelbäumen=der Apfelbaum=apple trees ; Maßband=das Maßband=tape measure (measure-ribbon) ; Mittagsruhe=die Mittagsruhe=quiet time after lunch (midday-rest) ; Gießkanne=die Gießkanne=watering can (pour-can) ; gehört=gehören=belongs ; etwa=etwa=surely not (in a question) ; Bank=die Bank=bench ; Heft=das Heft=booklet
? Warum pflanzt die Familie Zucchini? | Weil es die Regeln verlangen | Weil sie gern Zucchini isst | Weil Herr Krause Zucchini mag | Weil sie wenig Wasser brauchen | A third of the area has to be fruit or vegetables.
? Was hat Herr Krause im Juli gemacht? | Er hat die Pflanzen gegossen. | Er hat die Hecke geschnitten. | Er ist ans Meer gefahren. | Er hat neue Regeln geschrieben. | Everything was green, and his shoes stood by the hut.
? Was zeigt der letzte Satz? | Die Regeln sind ihm nicht mehr so wichtig. | Er sucht sein Maßband. | Er ist böse auf die Nachbarn. | Er will einen neuen Garten. | The hedge is too high, and he “lost” his tape measure.

= pfand | B1 | Fünfundzwanzig Cent | Short story | w9,c12,w4,x3 | A man collects bottles in the park. He used to do something else.
@ Erzähler m Narrator, Herr Seidel m Mr Seidel, Studentin f Student
Erzähler: Fast jede Flasche in Deutschland ist ein kleines bisschen Geld wert: acht Cent, fünfzehn oder fünfundzwanzig. | Almost every bottle in Germany is worth a little bit of money: eight cents, fifteen or twenty-five.
Erzähler: Wer sie nicht zurückbringen will, stellt sie neben den Mülleimer. Irgendjemand nimmt sie schon mit. | If you don’t want to take them back, you put them next to the bin. Somebody will take them. | Wer > conn > wer … = whoever, anyone who ; neben den Mülleimer > acc > Where to? neben + accusative
Erzähler: Bei uns im Park ist dieser Jemand Herr Seidel. | In our park this somebody is Mr Seidel.
Herr Seidel: Guten Abend. Brauchen Sie die noch? | Good evening. Do you still need those?
Erzähler: Nein, nehmen Sie sie ruhig. Möchten Sie sich kurz setzen? | No, go ahead and take them. Would you like to sit down for a moment? | ruhig > conn > ruhig in an invitation = feel free
Herr Seidel: Fünf Minuten. Um acht ist das Fußballspiel zu Ende, dann muss ich arbeiten. | Five minutes. The football match ends at eight, then I have to work.
Erzähler: Er war einundsiebzig und hatte vierzig Jahre lang als Drucker gearbeitet. | He was seventy-one and had worked as a printer for forty years. | hatte > v2 > The past before the past
Herr Seidel: Der Beruf, nicht das Gerät. Heute macht das Gerät alles allein. | The job, not the machine. These days the machine does everything by itself.
Erzähler: Reicht denn die Rente nicht? | Isn’t the pension enough?
Herr Seidel: Für die Miete schon. Für das Leben nicht ganz. Aber es geht mir nicht nur um das Geld. | For the rent, yes. For life, not quite. But for me it’s not just about the money. | um das Geld > acc > es geht um + accusative = it is about
Herr Seidel: Wenn ich zu Hause sitze, redet niemand mit mir. Hier kenne ich jeden Hund beim Namen. | When I sit at home, nobody talks to me. Here I know every dog by name. | redet > v2 > Clause in front: verb, comma, verb
Erzähler: Während er sprach, kam eine Gruppe Studenten vorbei. Sie stellten ihre Flaschen ordentlich neben seine Tasche. | While he was talking, a group of students came past. They put their bottles neatly next to his bag. | Während > conn > während = while, verb last
Studentin: Schönen Abend noch, Herr Seidel! Die Prüfung habe ich übrigens bestanden. | Have a nice evening, Mr Seidel! By the way, I passed the exam. | Die Prüfung > acc > The object can come first, the verb stays second
Herr Seidel: Das habe ich dir doch gesagt! | I told you so!
Erzähler: Sie helfen ihr beim Lernen? | You help her study? | ihr > dat > helfen + dative
Herr Seidel: Nur bei der Rechtschreibung. Vierzig Jahre lang habe ich die Fehler von anderen Leuten gefunden, bevor sie gedruckt wurden. | Only with the spelling. For forty years I found other people’s mistakes before they were printed. | gedruckt wurden > vend > Passive in the past, verb last after bevor
Erzähler: Ich erzählte ihm, dass ich gerade meinen ersten Roman schrieb und niemanden hatte, der ihn las. | I told him that I was writing my first novel and had nobody to read it. | der > conn > niemand, der … = nobody who
Erzähler: Er sah mich lange an. Dann stellte er die Tasche ab und holte einen roten Stift aus der Jacke. | He looked at me for a long time. Then he put down the bag and took a red pen out of his jacket.
Herr Seidel: Was bezahlen Sie pro Seite? | What do you pay per page?
Erzähler: Fünfundzwanzig Cent? | Twenty-five cents?
Herr Seidel: So viel wie eine Dose. Einverstanden. | As much as a can. Agreed.
# Cent=der Cent=cents ; Irgendjemand=irgendjemand=somebody or other ; Fußballspiel=das Fußballspiel=football match ; ruhig=ruhig=go ahead (calmly: no need to worry)
? Was war Herr Seidel von Beruf? | Drucker | Lehrer | Schriftsteller | Verkäufer von Druckern | “Der Beruf, nicht das Gerät.” Drucker is both a person and a machine.
? Warum sammelt er Flaschen? | Wegen des Geldes und weil er nicht allein sein will | Weil er Fußball mag | Weil er den Park sauber halten muss | Weil er einen Roman schreibt | “Es geht mir nicht nur um das Geld.”
? Was macht er für den Erzähler? | Er sucht Fehler in seinem Roman. | Er druckt sein Buch. | Er bringt seine Flaschen weg. | Er gibt ihm Geld. | The red pen: he will correct the novel, for the price of a can per page.

= radio | B1 | Radio Mitternacht | Everyday dialogue | w11,w8,x1,w3 | Two in the morning. A bus driver who can’t sleep calls a radio show.
@ Moderatorin f Presenter, Dieter m Dieter
Moderatorin: Es ist zwei Uhr sieben, und ihr hört Radio Mitternacht. Wer nicht schlafen kann, ruft an. | It’s seven minutes past two, and you’re listening to Radio Midnight. If you can’t sleep, give us a call. | Wer > conn > wer … = anyone who
Moderatorin: Am Telefon ist jemand aus Leipzig. Wie heißt du, und warum bist du noch wach? | On the phone there’s somebody from Leipzig. What’s your name, and why are you still awake?
Dieter: Dieter. Ich bin Busfahrer und muss in drei Stunden aufstehen. Das ist ja das Problem. | Dieter. I’m a bus driver and I have to get up in three hours. That’s just the problem.
Moderatorin: Du kannst nicht schlafen, weil du weißt, dass du schlafen musst? | You can’t sleep because you know that you have to sleep? | weil > conn > Two clauses inside each other: each has its verb last
Dieter: Genau. Ich schaue auf die Uhr und rechne: noch vier Stunden, noch drei. Je mehr ich rechne, desto wacher werde ich. | Exactly. I look at the clock and do the sums: four more hours, three more. The more I calculate, the more awake I get. | Je > conn > je … desto = the more … the more
Moderatorin: Das kennen hier viele. Hast du schon etwas versucht? | A lot of people here know that. Have you tried anything yet?
Dieter: Alles! Warme Milch, kalte Milch, Schafe. Nach zweihundert Schafen bekam ich Hunger. | Everything! Warm milk, cold milk, sheep. After two hundred sheep I got hungry. | zweihundert Schafen > dat > nach + dative plural: Schafe → Schafen
Moderatorin: Ich habe vor kurzem mit einer Ärztin gesprochen, die sich mit Schlaf beschäftigt. | Not long ago I talked to a doctor who works on sleep. | mit Schlaf > dat > sich beschäftigen mit + dative
Moderatorin: Sie sagt, dass man aufstehen soll, wenn man nach zwanzig Minuten noch wach ist. | She says you should get up if you’re still awake after twenty minutes. | aufstehen soll > vend > After dass the modal goes to the very end
Dieter: Aufstehen? Aber dann schlafe ich ja erst recht nicht! | Get up? But then I definitely won’t sleep! | erst recht > conn > erst recht = all the more, even more so
Moderatorin: Doch. Sonst lernt dein Kopf, dass das Bett ein Ort zum Nachdenken ist. | Yes, you will. Otherwise your head learns that bed is a place for thinking. | Doch > conn > doch = yes, after a no
Moderatorin: Also: aufstehen, etwas Langweiliges machen und erst wieder ins Bett gehen, wenn du müde bist. | So: get up, do something boring and only go back to bed when you’re tired. | etwas Langweiliges > acc > etwas + adjective with a capital and -es
Dieter: Etwas Langweiliges. Ich könnte den Fahrplan lesen. | Something boring. I could read the timetable. | könnte > v2 > könnte = could
Moderatorin: Perfekt! Lies ihn uns vor. | Perfect! Read it to us. | vor > vend > vorlesen = to read aloud
Dieter: Jetzt? Im Radio? Na gut. Linie sechzehn, Hauptbahnhof: fünf Uhr zwei. Marktplatz: fünf Uhr vier. | Now? On the radio? All right. Line sixteen, main station: two minutes past five. Market square: four minutes past five.
Dieter: Rathaus: fünf Uhr sieben. Krankenhaus: fünf ... Uhr ... zehn. | Town hall: seven minutes past five. Hospital: ten ... past ... five.
Moderatorin: Dieter? Dieter, bist du noch da? | Dieter? Dieter, are you still there?
Moderatorin: Ich glaube, er schläft. Bitte seid ganz leise, wenn ihr jetzt anruft. | I think he’s asleep. Please be very quiet if you call now. | seid > v2 > Command for ihr: seid
Moderatorin: Und falls um fünf Uhr zwei kein Bus am Hauptbahnhof steht, wisst ihr jetzt, warum. | And in case there’s no bus at the main station at two minutes past five, now you know why. | falls > conn > falls = in case, verb last
# Leipzig=Leipzig=a city in Saxony ; kurzem=vor kurzem=recently (before short) ; recht=erst recht=all the more
? Warum kann Dieter nicht schlafen? | Er denkt zu viel an die Uhr. | Das Radio ist zu laut. | Er hat Hunger. | Er arbeitet nachts. | “Je mehr ich rechne, desto wacher werde ich.”
? Was soll man tun, wenn man nach zwanzig Minuten noch wach ist? | Aufstehen und etwas Langweiliges machen | Im Bett bleiben und warten | Warme Milch trinken | Auf die Uhr schauen | Otherwise your head learns that bed is for thinking.
? Was passiert am Ende? | Dieter schläft am Telefon ein. | Dieter fährt zur Arbeit. | Der Bus kommt zu spät. | Die Moderatorin schläft ein. | The timetable was boring enough.

= buergermeister | B2 | Bürgermeister wider Willen | Short story | x6,x12,x2,t8 | Nobody wants to be mayor of a tiny village. So the villagers write in a name themselves.
@ Erzähler m Narrator, Jutta f Jutta, Nachbarin f Neighbour
Erzähler: In unserem Dorf wohnen dreihundertzwölf Menschen, und keiner von ihnen wollte Bürgermeister werden. | Three hundred and twelve people live in our village, and none of them wanted to become mayor. | keiner von ihnen > conn > keiner = not one, with the endings of der
Erzähler: Der alte hatte nach vierundzwanzig Jahren aufgehört, angeblich wegen seines Rückens. | The old one had stopped after twenty-four years, supposedly because of his back. | wegen seines Rückens > gen > wegen + genitive ; angeblich > conn > angeblich = so he says
Erzähler: Wenn es keinen Kandidaten gibt, wird bei uns trotzdem gewählt. | If there is no candidate, we hold the election anyway. | wird ... gewählt > v2 > Passive with no subject: “it is voted”
Erzähler: Man bekommt dann einen leeren Zettel und darf irgendeinen Namen daraufschreiben. | You then get an empty slip of paper and may write any name you like on it.
Erzähler: Am Wahlsonntag war ich mit dem Rad unterwegs und dachte an nichts Böses. | On election Sunday I was out on my bike, suspecting nothing. | an nichts Böses > acc > “thought of nothing bad” = suspected nothing
Erzähler: Als ich zurückkam, stand das halbe Dorf vor meinem Haus, und jemand hatte eine Trompete dabei. | When I came back, half the village was standing in front of my house, and somebody had brought a trumpet.
Jutta: Herzlichen Glückwunsch! Du hast neunundachtzig Stimmen. | Congratulations! You have eighty-nine votes. | Stimmen > e > die Stimme = voice and also vote
Erzähler: Neunundachtzig Stimmen wofür? | Eighty-nine votes for what?
Jutta: Na, für das Amt. Du bist der neue Bürgermeister. | Well, for the job. You’re the new mayor. | Na > conn > na = well, a filler
Erzähler: Ich erklärte, das müsse ein Irrtum sein, ich hätte doch gar nicht kandidiert. | I explained that this had to be a mistake, that I hadn’t even stood for election. | müsse > v2 > Reported speech: er sagt, es müsse … ; hätte > v2 > ich habe looks normal, so reported speech borrows hätte
Jutta: Eben. Wer kandidiert, will Macht. Du willst nur deine Ruhe. Das ist genau der Richtige für uns. | Exactly. Anyone who stands wants power. You just want to be left in peace. That’s exactly the right man for us. | Eben > conn > eben = exactly, that’s the point
Erzähler: Ich hätte ablehnen können. Rückblickend weiß ich nicht, warum ich es nicht getan habe. | I could have said no. Looking back, I don’t know why I didn’t. | hätte ablehnen können > vend > Could have done: hätte + two infinitives
Erzähler: Vermutlich lag es an der Trompete. | It was probably down to the trumpet. | lag es an der > dat > es liegt an + dative = it is because of
Erzähler: In den ersten Wochen kam jeden Abend jemand vorbei, um sich über etwas zu beschweren. | In the first few weeks somebody came by every evening to complain about something. | über etwas > acc > sich beschweren über + accusative
Nachbarin: Die Glocken seien zu laut, sagt mein Mann. Und die Straßenlaterne sei zu hell. | My husband says the bells are too loud. And the street lamp is too bright. | seien > v2 > Reported speech: sie sind → sie seien ; sei > v2 > Reported speech: sie ist → sie sei
Erzähler: Ich hörte zu, nickte und schrieb alles in ein grünes Heft. | I listened, nodded and wrote everything down in a green notebook.
Erzähler: Mehr tat ich nicht, denn ich hatte weder Geld noch eine Ahnung. | That was all I did, because I had neither money nor a clue. | weder > conn > weder … noch = neither … nor
Erzähler: Erstaunlicherweise löste sich die Hälfte der Probleme von selbst. | Astonishingly, half of the problems solved themselves. | der Probleme > gen > half of the problems ; Erstaunlicherweise > conn > -erweise makes a comment: astonishingly
Erzähler: Die andere Hälfte erledigten die Leute gemeinsam, sobald sie merkten, dass ich es nicht konnte. | People dealt with the other half together as soon as they noticed that I couldn’t. | sobald > conn > sobald = as soon as, verb last
Erzähler: Der Schmied reparierte die Laterne, und die Glocken schweigen jetzt von zehn bis sechs. | The blacksmith repaired the lamp, and the bells are now silent from ten to six.
Erzähler: Vier Jahre später stand ich wieder vor einer Wahl. Diesmal gab es zwei Kandidaten, jung, klug und voller Pläne. | Four years later there was another election. This time there were two candidates, young, clever and full of plans.
Erzähler: Endlich, dachte ich, setzte mich aufs Rad und fuhr bis zum Abend durch den Wald. | At last, I thought, got on my bike and rode through the forest until evening.
Erzähler: Schon von Weitem hörte ich die Trompete. | I could hear the trumpet from far away. | von Weitem > dat > von Weitem = from afar
# dreihundertzwölf=dreihundertzwölf=312 ; daraufschreiben=daraufschreiben=to write on it ; Wahlsonntag=der Wahlsonntag=election Sunday ; Böses=böse=anything bad (from böse) ; kandidiert=kandidieren=stood for election ; Rückblickend=rückblickend=looking back (back-looking) ; Straßenlaterne=die Straßenlaterne=street lamp ; Erstaunlicherweise=erstaunlicherweise=astonishingly (in an astonishing way) ; Schmied=der Schmied=blacksmith ; Stimmen=die Stimme=votes, voices ; leeren=leer=empty ; dabei=dabei=with them (dabeihaben: to have there-by)
? Wie wird gewählt, wenn niemand kandidiert? | Man schreibt selbst einen Namen auf den Zettel. | Der alte Bürgermeister bleibt. | Die Wahl fällt aus. | Das Los entscheidet. | “Man … darf irgendeinen Namen daraufschreiben.”
? Warum hält Jutta ihn für den Richtigen? | Weil er keine Macht will | Weil er viele Pläne hat | Weil er Trompete spielt | Weil er schon einmal im Amt war | “Wer kandidiert, will Macht. Du willst nur deine Ruhe.”
? Wie wurden die Probleme gelöst? | Von selbst oder von den Leuten im Dorf | Mit viel Geld | Durch das grüne Heft allein | Von den neuen Kandidaten | Half vanished, the other half the villagers did together.
? Was bedeutet die Trompete am Ende? | Er wurde wieder gewählt. | Es brennt im Dorf. | Jemand übt ein Instrument. | Die jungen Leute haben gewonnen. | It is the same sound as after the first election.

= stimme | B2 | Die Stimme vom Gleis | Short story | x7,t10,x12,c12 | Everybody knows her voice. Nobody knows her face.
@ Erzähler m Narrator, Frau Wendt f Ms Wendt, Schaffnerin f Conductor
Erzähler: Die Frau mir gegenüber hatte eine Stimme, die ich kannte, obwohl ich sicher war, ihr Gesicht noch nie gesehen zu haben. | The woman opposite me had a voice I knew, although I was sure I had never seen her face before. | mir gegenüber > dat > gegenüber + dative, and it can stand after the pronoun ; gesehen zu haben > vend > zu + haben: to have seen
Frau Wendt: Entschuldigung, ist der Platz neben Ihnen noch frei? | Excuse me, is the seat next to you still free?
Erzähler: Ein ganz gewöhnlicher Satz. Trotzdem griff ich, ohne nachzudenken, nach meinem Koffer und trat einen Schritt zurück. | A perfectly ordinary sentence. Yet without thinking I reached for my suitcase and took a step back. | ohne nachzudenken > conn > ohne … zu = without doing ; nach meinem Koffer > dat > greifen nach + dative = to reach for
Erzähler: Sie lächelte, als würde ihr das ständig passieren. | She smiled as if that happened to her all the time. | als würde > conn > als + verb = as if
Frau Wendt: Sie brauchen nicht zurückzutreten. Der Zug steht ja noch. | You needn’t step back. The train isn’t moving yet, after all. | brauchen nicht > v2 > nicht brauchen zu = needn’t
Erzähler: Da fiel bei mir der Groschen. | That’s when the penny dropped. | fiel ... der Groschen > v2 > The coin falls: you finally get it
Erzähler: Sie sind die Frau vom Bahnhof! Vorsicht an der Bahnsteigkante! | You’re the woman from the station! Mind the platform edge!
Frau Wendt: Bitte nicht so laut. Letztes Mal wollte jemand wissen, warum sein Zug ausgefallen ist. | Not so loud, please. Last time somebody wanted to know why their train had been cancelled.
Erzähler: Vor neunzehn Jahren hatte sie in einem fensterlosen Studio drei Wochen lang Zahlen, Städte und Entschuldigungen gelesen. | Nineteen years earlier she had spent three weeks in a windowless studio reading out numbers, cities and apologies. | fensterlosen > dat > -los = without: windowless
Erzähler: Ein Computer setzt ihre aufgenommenen Wörter seitdem zu immer neuen Sätzen zusammen. | Since then a computer has been putting her recorded words together into ever new sentences. | aufgenommenen > acc > Participle as an adjective: recorded ; setzt ... zusammen > v2 > zusammensetzen = to put together
Frau Wendt: Ich habe mich also bei Millionen Menschen entschuldigt, ohne jemals selbst zu spät gewesen zu sein. | So I’ve apologised to millions of people without ever having been late myself. | bei Millionen Menschen > dat > sich entschuldigen bei + dative
Erzähler: Stört es Sie, dass niemand Ihren Namen kennt? | Does it bother you that nobody knows your name?
Frau Wendt: Im Gegenteil. Stellen Sie sich vor, jeder Fremde würde Sie für jede Verspätung verantwortlich machen. | On the contrary. Imagine if every stranger held you responsible for every delay. | für jede Verspätung > acc > verantwortlich machen für + accusative
Erzähler: Dann erzählte sie von einem Mann, dessen Brief sie bis heute in ihrer Handtasche trägt. | Then she told me about a man whose letter she still carries in her handbag. | dessen > gen > dessen = whose, for der and das
Erzähler: Er war nach einem Unfall erblindet und fuhr jeden Morgen allein zur Arbeit. | He had gone blind after an accident and travelled to work alone every morning. | erblindet > vend > er- + blind: to become blind
Frau Wendt: Er schrieb, meine Stimme sei die einzige, die ihn morgens begrüße und ihm immer sage, wohin es gehe. | He wrote that my voice was the only one that greeted him in the morning and always told him where things were heading. | sei > v2 > Reported speech all the way: sei, begrüße, sage, gehe
Erzähler: Haben Sie ihm geantwortet? | Did you answer him?
Frau Wendt: Natürlich. Aber nicht mit einem Brief, das wäre ja sinnlos gewesen. | Of course. But not with a letter, that would have been pointless. | wäre ... gewesen > v2 > Would have been: wäre + gewesen
Frau Wendt: Ich bin eines Morgens zu seinem Bahnhof gefahren und habe mich auf Gleis zwei hinter ihn gestellt. | One morning I went to his station and stood behind him on platform two. | eines Morgens > gen > One morning, in the genitive ; hinter ihn > acc > Where to? hinter + accusative
Erzähler: Und was haben Sie gesagt? | And what did you say?
Erzähler: In diesem Augenblick ging die Tür auf, und die Schaffnerin betrat den Wagen. | At that moment the door opened and the conductor entered the carriage.
Schaffnerin: Die Fahrkarten, bitte. Heute leider mit zwanzig Minuten Verspätung. | Tickets, please. Twenty minutes late today, I’m afraid.
Frau Wendt: Ich bitte um Entschuldigung, sagte die Frau neben mir leise, und der halbe Wagen drehte sich um. | I apologise, said the woman beside me quietly, and half the carriage turned round. | um Entschuldigung > acc > bitten um + accusative = to ask for
# Groschen=der Groschen=an old ten-pfennig coin ; Bahnsteigkante=die Bahnsteigkante=platform edge ; fensterlosen=fensterlos=windowless ; aufgenommenen=aufnehmen=recorded (from aufnehmen, to take up) ; erblindet=erblinden=gone blind ; Schaffnerin=die Schaffnerin=train conductor (woman) ; Fremde=der Fremde=stranger
? Warum tritt der Erzähler einen Schritt zurück? | Er kennt die Stimme aus den Durchsagen am Bahnhof. | Der Zug fährt an. | Er hat Angst vor der Frau. | Sein Koffer steht im Weg. | The voice always says: step back from the platform edge.
? Wie entstehen die Durchsagen? | Ein Computer setzt aufgenommene Wörter zusammen. | Frau Wendt spricht sie jeden Morgen neu. | Die Schaffnerin liest sie vor. | Sie werden aus Briefen übernommen. | She recorded for three weeks, nineteen years ago.
? Warum wäre ein Brief sinnlos gewesen? | Der Mann ist blind. | Sie hatte seine Adresse nicht. | Er war umgezogen. | Sie schreibt nicht gern. | He went blind after an accident, so she went to speak to him.
? Warum drehen sich am Ende alle um? | Sie erkennen die Stimme. | Die Schaffnerin ist zu laut. | Der Zug hält plötzlich. | Der Erzähler hat gelacht. | “Ich bitte um Entschuldigung”: the sentence everyone has heard at the station.

= wolf | B2 | Der Wolf ist wieder da | Article | x2,x6,x11,c8 | For almost a century there were no wolves in Germany. Now there are, and not everyone is happy.
@ Text m Article, Schäferin f Shepherd, Biologe m Biologist
Text: Im Februar 1904 wurde in der Lausitz ein Wolf erschossen, der damals als der letzte in Deutschland galt. | In February 1904 a wolf was shot in Lusatia which was regarded at the time as the last one in Germany. | wurde ... erschossen > v2 > Passive in the past: wurde + participle ; galt > vend > gelten als = to be regarded as
Text: Fast hundert Jahre lang kannte man das Tier nur aus Märchen, in denen es Großmütter fraß. | For almost a hundred years people knew the animal only from fairy tales, in which it ate grandmothers. | in denen > dat > Relative pronoun, plural dative: denen
Text: Dann wanderten einzelne Wölfe aus Polen ein, und im Jahr 2000 kamen in Sachsen wieder Junge zur Welt. | Then a few wolves came in from Poland, and in the year 2000 pups were born in Saxony again. | wanderten ... ein > v2 > einwandern = to immigrate ; zur Welt > dat > zur Welt kommen = to be born
Text: Heute leben hier mehr als zweihundert Rudel, vor allem im Norden und Osten des Landes. | Today more than two hundred packs live here, mainly in the north and east of the country. | des Landes > gen > das Land → des Landes
Text: Für den Naturschutz ist das ein Erfolg, mit dem kaum jemand gerechnet hatte. | For nature conservation this is a success hardly anyone had expected. | mit dem > dat > rechnen mit → mit dem … gerechnet
Text: Für Menschen, die von ihren Schafen leben, ist es etwas anderes. | For people who live off their sheep, it is something else. | von ihren Schafen > dat > leben von + dative
Schäferin: An einem einzigen Morgen lagen elf Tiere tot auf der Wiese. Das vergisst man nicht. | On one single morning eleven animals lay dead in the meadow. You don’t forget that.
Schäferin: Der Staat bezahlt mir die Schafe. Die Nächte, in denen ich seitdem nicht schlafe, bezahlt mir niemand. | The state pays me for the sheep. Nobody pays me for the nights in which I haven’t slept since. | mir > dat > bezahlen: pay whom → dative, for what → accusative
Text: Wölfe fressen hauptsächlich Rehe, Hirsche und Wildschweine. Ein Schaf ist jedoch leichter zu fangen. | Wolves mainly eat roe deer, red deer and wild boar. A sheep, however, is easier to catch. | ist ... zu fangen > v2 > sein + zu + infinitive = can be caught ; jedoch > conn > jedoch = however
Biologe: Der Wolf ist weder böse noch gut. Er rechnet: wenig Mühe, viel Fleisch. | The wolf is neither evil nor good. It calculates: little effort, lots of meat. | weder > conn > weder … noch = neither … nor
Text: Dagegen helfen Elektrozäune und große Hunde, die gemeinsam mit der Herde aufwachsen. | Electric fences and large dogs that grow up together with the flock help against this. | Dagegen > conn > da + gegen = against that
Text: Beides kostet Zeit und Geld, und auf einem Deich an der Küste lässt sich kaum ein Zaun bauen. | Both cost time and money, and on a dyke by the coast it’s hardly possible to build a fence. | lässt sich > v2 > sich lassen + infinitive = can be done
Text: Viele fordern deshalb, der Wolf müsse leichter gejagt werden dürfen. | Many are therefore demanding that it be made easier to hunt wolves. | müsse > v2 > Reported demand: Konjunktiv I ; gejagt werden dürfen > vend > Passive + modal: be allowed to be hunted
Text: Andere warnen, damit werde das Problem nicht gelöst, sondern nur verschoben. | Others warn that this would not solve the problem but only postpone it. | werde > v2 > Reported speech: wird → werde ; sondern > conn > nicht … sondern = not … but
Biologe: Seit ihrer Rückkehr ist in Deutschland kein einziger Mensch von einem wilden Wolf getötet worden. | Since their return not a single person in Germany has been killed by a wild wolf. | getötet worden > vend > Passive in the perfect: worden, without ge-
Biologe: Trotzdem verstehe ich die Angst. Sie ist älter als jede Statistik. | Even so, I understand the fear. It is older than any statistic.
Text: Wer nachts durch den Wald geht, denkt eben nicht an Zahlen, sondern an Rotkäppchen. | Anyone walking through the forest at night simply isn’t thinking of numbers but of Little Red Riding Hood. | an Zahlen > acc > denken an + accusative
Text: Vielleicht geht es in dem Streit gar nicht so sehr um das Tier. | Perhaps the argument isn’t really so much about the animal. | um das Tier > acc > es geht um + accusative = it is about
Text: Es geht um die Frage, wie viel Wildnis ein Land verträgt, in dem jeder Quadratmeter jemandem gehört. | It’s about the question of how much wilderness a country can take in which every square metre belongs to somebody. | jemandem > dat > gehören + dative
Schäferin: Ich habe nichts gegen den Wolf. Ich hätte nur gern, dass er etwas gegen Schafe hat. | I have nothing against the wolf. I’d just like him to have something against sheep. | hätte ... gern > v2 > hätte gern = would like
# Lausitz=die Lausitz=Lusatia (a region by the Polish border) ; erschossen=erschießen=shot dead (er- + schießen) ; Sachsen=Sachsen=Saxony ; Rudel=das Rudel=packs (of wolves) ; Naturschutz=der Naturschutz=nature conservation (nature-protection) ; Wildschweine=das Wildschwein=wild boar (wild-pigs) ; Elektrozäune=der Elektrozaun=electric fences ; Rotkäppchen=das Rotkäppchen=Little Red Riding Hood (little red cap) ; Wildnis=die Wildnis=wilderness ; Quadratmeter=der Quadratmeter=square metre ; gehört=gehören=belongs ; Junge=das Junge=pups, young ones ; galt=gelten=was regarded (gelten als)
? Seit wann gibt es wieder junge Wölfe in Deutschland? | Seit dem Jahr 2000 | Seit 1904 | Seit fast hundert Jahren | Seit letztem Jahr | “Im Jahr 2000 kamen in Sachsen wieder Junge zur Welt.”
? Warum greifen Wölfe Schafe an? | Sie sind leicht zu fangen. | Es gibt keine Rehe mehr. | Sie sind böse. | Sie leben auf dem Deich. | “Wenig Mühe, viel Fleisch.”
? Was sagt der Biologe über die Angst? | Er versteht sie, obwohl die Zahlen dagegen sprechen. | Er hält sie für lächerlich. | Er hat sie selbst. | Er sagt, sie sei neu. | “Sie ist älter als jede Statistik.”
? Worum geht es laut Text eigentlich in dem Streit? | Darum, wie viel Wildnis wir ertragen | Um den Preis von Zäunen | Um alte Märchen | Um die Zahl der Hunde | The last but one paragraph says so.

= gehalt | B2 | Das Gehaltsgespräch | Everyday dialogue | x1,x5,x10,w11 | She has prepared everything. So has he. A pay talk with a turn.
@ Frau Aydin f Ms Aydin, Herr Lenz m Mr Lenz
Herr Lenz: Frau Aydin, kommen Sie herein. Sie wollten mich unter vier Augen sprechen? | Ms Aydin, come in. You wanted to speak to me in private? | unter vier Augen > dat > “under four eyes” = just the two of us
Frau Aydin: Ja, danke, dass Sie sich die Zeit nehmen. Ich würde gern über mein Gehalt reden. | Yes, thank you for taking the time. I’d like to talk about my salary. | über mein Gehalt > acc > reden über + accusative
Herr Lenz: Ah. Das habe ich befürchtet. Die Lage ist im Moment nicht einfach, wie Sie wissen. | Ah. I was afraid of that. The situation isn’t easy at the moment, as you know.
Frau Aydin: Das ist mir klar. Darf ich Ihnen trotzdem kurz zeigen, was sich im letzten Jahr verändert hat? | I’m aware of that. May I still briefly show you what has changed over the last year? | mir > dat > Das ist mir klar = that is clear to me
Herr Lenz: Bitte. | Go ahead.
Frau Aydin: Seit Herr Brandt weg ist, betreue ich nicht nur meine eigenen Kunden, sondern auch seine. | Since Mr Brandt left, I’ve been looking after not only my own clients but also his. | nicht nur > conn > nicht nur … sondern auch = not only … but also
Frau Aydin: Von den zwölf haben elf ihren Vertrag verlängert, und einer hat sogar mehr bestellt. | Eleven of the twelve have extended their contracts, and one has even ordered more.
Herr Lenz: Das ist uns durchaus aufgefallen. Und was ist mit dem zwölften? | We’ve certainly noticed that. And what about the twelfth? | uns > dat > auffallen + dative: it struck us
Frau Aydin: Der ist in Rente gegangen. Daran konnte selbst ich nichts ändern. | He’s retired. Even I couldn’t do anything about that. | Daran > conn > etwas ändern an → daran
Herr Lenz: Gut, reden wir nicht um den heißen Brei herum. An welche Summe haben Sie gedacht? | All right, let’s not beat about the bush. What figure did you have in mind? | um den heißen Brei > acc > “around the hot porridge” = beating about the bush ; An welche Summe > acc > denken an + accusative
Frau Aydin: An fünfzehn Prozent mehr. | Fifteen per cent more.
Herr Lenz: Fünfzehn? Damit hätte ich ehrlich gesagt nicht gerechnet. Ich könnte Ihnen fünf anbieten. | Fifteen? To be honest, I wouldn’t have expected that. I could offer you five. | hätte ... gerechnet > v2 > Would have expected: hätte + participle
Frau Aydin: Fünf Prozent gleichen gerade einmal die gestiegenen Preise aus. | Five per cent only just makes up for the higher prices. | gestiegenen > acc > Participle as an adjective: risen ; gleichen ... aus > v2 > ausgleichen = to even out
Frau Aydin: Ich mache Ihnen einen Vorschlag: zehn Prozent jetzt, und in einem Jahr sprechen wir über den Rest. | I’ll make you a suggestion: ten per cent now, and in a year we’ll talk about the rest.
Herr Lenz: Sie haben sich gut vorbereitet. Je länger ich Ihnen zuhöre, desto teurer wird es. | You’ve prepared well. The longer I listen to you, the more expensive it gets. | Je länger > conn > je + -er, desto + -er
Frau Aydin: Dann sollten wir uns vielleicht schnell einigen. | Then perhaps we should come to an agreement quickly.
Herr Lenz: Was würden Sie eigentlich tun, wenn ich Nein sagte? | What would you actually do if I said no? | sagte > vend > wenn + past form = if I said
Frau Aydin: Dann würde ich mich bedanken, an meinen Platz gehen und eine E-Mail beantworten. | Then I’d thank you, go back to my desk and answer an email.
Herr Lenz: Eine E-Mail von wem, wenn ich fragen darf? | An email from whom, if I may ask? | von wem > dat > von + dative: wer → wem
Frau Aydin: Von Herrn Brandt. Er hat jetzt eine eigene Firma und sucht noch jemanden. | From Mr Brandt. He has his own company now and is still looking for somebody.
Herr Lenz: Verstehe. Zehn Prozent, ab dem nächsten Ersten. Aber die E-Mail löschen Sie bitte. | I see. Ten per cent, from the first of next month. But please delete that email. | ab dem nächsten Ersten > dat > ab + dative = from … on
Frau Aydin: Das geht leider nicht. Ich muss ihm doch höflich absagen. | I’m afraid I can’t do that. I do have to turn him down politely. | doch > conn > doch = after all, surely you see ; ihm > dat > absagen + dative = to turn someone down
Herr Lenz: Wie viel Prozent hat er Ihnen denn geboten? | How many per cent did he offer you, then? | denn > conn > denn in a question = curious
Frau Aydin: Acht. | Eight.
# Ah=ah=ah ; Brei=der Brei=porridge, mush ; gestiegenen=steigen=risen ; heißen=heiß=hot ; herum=um … herum=around
? Was ist nach dem Weggang von Herrn Brandt passiert? | Frau Aydin hat seine Kunden übernommen. | Zwölf Kunden sind gegangen. | Herr Lenz hat seine Arbeit gemacht. | Die Firma hat Kunden verloren. | She looks after her own clients and his.
? Worauf einigen sich die beiden? | Auf zehn Prozent | Auf fünfzehn Prozent | Auf fünf Prozent | Auf acht Prozent | “Zehn Prozent, ab dem nächsten Ersten.”
? Warum gibt Herr Lenz am Ende nach? | Er hat Angst, sie an Herrn Brandt zu verlieren. | Die Preise sind gesunken. | Der zwölfte Kunde kommt zurück. | Er muss das Gespräch beenden. | As soon as he hears who wrote the email, he agrees.
? Was ist der Witz am Schluss? | Das andere Angebot war niedriger. | Herr Brandt hat gar nicht geschrieben. | Sie nimmt die andere Stelle an. | Herr Lenz bietet noch mehr. | Brandt offered only eight per cent.

= zeitkapsel | B2 | Brief an mich selbst | Short story | x12,t7,x10,w13 | At fourteen they buried letters to themselves. Twenty-five years later they dig them up.
@ Erzählerin f Narrator, Jonas m Jonas, Herr Pohl m Mr Pohl
Erzählerin: Als wir vierzehn waren, ließ uns unser Deutschlehrer einen Brief an uns selbst schreiben. | When we were fourteen, our German teacher had us write a letter to ourselves. | ließ > v2 > lassen + infinitive = to have someone do ; an uns selbst > acc > ein Brief an + accusative
Herr Pohl: Schreibt, wer ihr in fünfundzwanzig Jahren sein wollt. Und bitte seid ehrlich, ich lese nichts davon. | Write who you want to be in twenty-five years. And please be honest, I won’t read any of it.
Erzählerin: Die Briefe kamen in eine Blechkiste, und die Kiste wurde unter der Kastanie hinter der Schule vergraben. | The letters went into a tin box, and the box was buried under the chestnut tree behind the school. | wurde ... vergraben > v2 > Passive: ver- + graben, no ge-
Erzählerin: Ich hatte die ganze Sache längst vergessen, als mich im Frühjahr eine Einladung erreichte. | I had long forgotten the whole thing when an invitation reached me in the spring. | hatte ... vergessen > v2 > The past before the past
Erzählerin: Von den sechsundzwanzig waren neunzehn gekommen, einige mit Kindern, einer mit einer Schaufel. | Of the twenty-six, nineteen had come, some with children, one with a spade.
Jonas: Du hast dich überhaupt nicht verändert! | You haven’t changed at all!
Erzählerin: Das sagt man, wenn einem nichts Besseres einfällt. Er selbst hatte keine Haare mehr. | That’s what people say when they can’t think of anything better. He himself had no hair left. | einem > dat > man → einem in the dative
Erzählerin: Das Problem war nur, dass es inzwischen drei Kastanien gab. | The only problem was that there were three chestnut trees by now.
Erzählerin: Wir gruben zwei Stunden lang, stritten wie damals und lachten, bis uns die Tränen kamen. | We dug for two hours, argued as we used to and laughed until we cried. | bis > conn > bis = until, verb last
Erzählerin: Herr Pohl, inzwischen über achtzig, saß auf einem Klappstuhl und sah uns zu. | Mr Pohl, now over eighty, sat on a folding chair and watched us. | uns > dat > zusehen + dative
Herr Pohl: Etwas weiter links. Ich will euch ja nichts vorschreiben. | A little further to the left. Not that I want to tell you what to do. | ja > conn > ja = as you know, of course
Erzählerin: Als die Schaufel endlich auf Blech stieß, wurde es still. | When the spade finally hit tin, everything went quiet. | auf Blech > acc > stoßen auf + accusative = to come across
Erzählerin: Jonas las seinen Brief als Erster und wurde rot. | Jonas read his letter first and went red.
Jonas: Ich wollte Pilot werden und Sabine heiraten. Beides hat nicht geklappt. | I wanted to become a pilot and marry Sabine. Neither worked out. | geklappt > vend > klappen = to work out
Erzählerin: Zum Glück, rief Sabine von hinten, und alle lachten wieder. | Thank goodness, Sabine called from the back, and everyone laughed again.
Erzählerin: Dann öffnete ich meinen. Es waren nur zwei Zeilen in grüner Tinte. | Then I opened mine. It was only two lines in green ink.
Erzählerin: Darin stand: Wenn du das liest, bist du alt. Ich hoffe, du hast aufgehört, allen gefallen zu wollen. | It said: If you’re reading this, you’re old. I hope you’ve stopped wanting everyone to like you. | allen gefallen > dat > gefallen + dative = to please ; aufgehört > vend > aufhören + zu = to stop doing
Erzählerin: Ich las die Zeilen dreimal und wünschte, ich hätte sie früher gelesen. | I read the lines three times and wished I had read them earlier. | hätte > v2 > Wish about the past: hätte + participle
Erzählerin: Ich hätte mir ein paar Umwege erspart, zwei Jobs und vermutlich eine Ehe. | I’d have spared myself a few detours, two jobs and probably a marriage. | mir > dat > sich etwas ersparen = to spare oneself something
Herr Pohl: Und, was hat sie geschrieben, die junge Dame? | So, what did she write, the young lady?
Erzählerin: Sie hatten versprochen, nichts davon zu lesen. | You promised not to read any of it. | davon > conn > da + von = of it
Herr Pohl: Damals. Heute frage ich ja nur. | Back then. Today I’m only asking.
Erzählerin: Bevor wir gingen, vergruben wir die Kiste wieder, mit neuen Briefen, neunzehn Stück. | Before we left, we buried the box again, with new letters, nineteen of them. | Bevor > conn > bevor = before + clause
Erzählerin: Eigentlich waren es zwanzig. Herr Pohl hatte auch einen geschrieben, an sich selbst, in fünfundzwanzig Jahren. | Actually it was twenty. Mr Pohl had written one too, to himself, in twenty-five years’ time.
# Deutschlehrer=der Deutschlehrer=German teacher ; Blechkiste=die Blechkiste=tin box ; Kastanie=die Kastanie=chestnut tree ; Kastanien=die Kastanie=chestnut trees ; vergraben=vergraben=buried (ver- + graben, to dig) ; vergruben=vergraben=buried ; gruben=graben=dug ; Klappstuhl=der Klappstuhl=folding chair (flap-chair) ; stieß=stoßen=hit, bumped (auf: came across) ; Sabine=Sabine=a name
? Warum dauert die Suche so lange? | Es stehen inzwischen drei Kastanien da. | Die Schule wurde abgerissen. | Niemand hat eine Schaufel. | Herr Pohl weiß nicht mehr, wo die Schule ist. | They remember one tree, now there are three.
? Was stand im Brief der Erzählerin? | Sie hofft, nicht mehr allen gefallen zu wollen. | Sie möchte Jonas heiraten. | Sie will Lehrerin werden. | Sie will reich werden. | “Ich hoffe, du hast aufgehört, allen gefallen zu wollen.”
? Was denkt sie über den Rat? | Sie hätte ihn früher gebraucht. | Er ist kindisch. | Er kommt von Herrn Pohl. | Sie versteht ihn nicht. | “Ich … wünschte, ich hätte sie früher gelesen.”
? Was ist an Herrn Pohls Brief besonders? | Er ist über achtzig und schreibt trotzdem an sein späteres Ich. | Er liest alle Briefe laut vor. | Er schreibt an seine Schüler. | Er hat ihn vor fünfundzwanzig Jahren geschrieben. | He would be well over a hundred when it is opened.

= bescheinigung | C1 | Die Lebensbescheinigung | Short story | b7,x6,c17,x11 | A man goes to an office to prove that he is alive. It turns out to be harder than expected.
@ Erzähler m Narrator, Beamter m Clerk, Herr Moll m Mr Moll
Erzähler: Herr Moll, dreiundachtzig Jahre alt und bei bester Gesundheit, erhielt an einem Dienstag ein Schreiben seiner Rentenkasse. | Mr Moll, eighty-three years old and in the best of health, received a letter from his pension office on a Tuesday. | seiner Rentenkasse > gen > The letter of his pension office
Erzähler: Zwecks Fortsetzung der Zahlungen werde er gebeten, binnen vier Wochen einen Nachweis über sein Weiterleben zu erbringen. | For the purpose of continuing the payments, he was requested to furnish proof of his continued existence within four weeks. | Zwecks Fortsetzung > gen > Official for “um … fortzusetzen” ; binnen > conn > binnen = within, formal ; einen Nachweis ... zu erbringen > acc > Noun + verb chunk: simply “to prove”
Erzähler: Da er ein ordentlicher Mensch war, zog er sein gutes Jackett an und begab sich aufs Amt. | As he was an orderly person, he put on his good jacket and made his way to the office. | begab sich > v2 > sich begeben = to go, elevated
Herr Moll: Guten Tag. Ich möchte mir bescheinigen lassen, dass ich lebe. | Good morning. I’d like to have it certified that I am alive. | mir bescheinigen lassen > vend > lassen: to have something done for oneself
Beamter: Haben Sie einen Termin? | Do you have an appointment?
Herr Moll: Nein. Ich dachte, in diesem Fall käme es vor allem auf die Anwesenheit an. | No. I thought that in this case what mattered most was being present. | auf die Anwesenheit > acc > es kommt auf + accusative an = it depends on ; käme > v2 > Polite, doubtful: kommen → käme
Beamter: Anwesend sind hier viele. Das besagt rechtlich gar nichts. | Plenty of people are present here. Legally that means nothing at all. | besagt > v2 > be- + sagen: to state, to mean
Erzähler: Der Beamte tippte Herrn Molls Namen ein, runzelte die Stirn und drehte den Bildschirm eine Spur zur Seite. | The clerk typed in Mr Moll’s name, frowned and turned the screen slightly to one side. | runzelte die Stirn > v2 > die Stirn runzeln = to wrinkle the forehead: to frown
Beamter: Hier liegt allerdings eine Unstimmigkeit vor. Laut System sind Sie im März verstorben. | There is, however, a discrepancy here. According to the system you passed away in March. | liegt ... vor > v2 > vorliegen = to exist, office German for “there is” ; Laut > conn > laut = according to
Herr Moll: Das müsste mir doch aufgefallen sein. | Surely I would have noticed that. | müsste ... aufgefallen sein > v2 > Guess about the past: müsste + participle + sein
Beamter: Sie glauben gar nicht, wie oft ich diesen Satz höre. | You have no idea how often I hear that sentence.
Erzähler: Eine Berichtigung sei durchaus möglich, erklärte der Beamte, müsse aber vom Betroffenen persönlich beantragt werden. | A correction was entirely possible, the clerk explained, but it had to be applied for by the person concerned in person. | sei > v2 > Reported speech: ist → sei ; vom Betroffenen > dat > The person concerned: a participle used as a noun
Herr Moll: Wunderbar. Hier bin ich. | Wonderful. Here I am.
Beamter: Verstorbene sind leider nicht antragsberechtigt. | Unfortunately, the deceased are not entitled to apply. | antragsberechtigt > conn > der Antrag + s + berechtigt: entitled to apply
Erzähler: Eine Weile herrschte Schweigen. Hinter der Scheibe summte ein Drucker, dem offensichtlich ebenfalls etwas fehlte. | For a while silence reigned. Behind the glass hummed a printer which was obviously missing something as well. | dem > dat > jemandem fehlt etwas: the lacking one is dative
Herr Moll: Angenommen, ich wäre tatsächlich tot. Wer müsste dann die Gebühr bezahlen, die auf diesem Schild steht? | Suppose I really were dead. Who would then have to pay the fee stated on this sign? | Angenommen > conn > angenommen = supposing
Beamter: Welche Gebühr? Ach so, die acht Euro fünfzig. Die wären natürlich vom Antragsteller zu entrichten. | What fee? Oh, I see, the eight euros fifty. Those would of course be payable by the applicant. | wären ... zu entrichten > v2 > sein + zu = must be paid
Herr Moll: Also von mir. | By me, then.
Beamter: Also von ... | By ...
Erzähler: Man konnte dem Mann dabei zusehen, wie ihm der Boden unter dem Paragrafen wegrutschte. | You could watch the ground slipping away from under the man’s paragraph. | dem Mann > dat > zusehen + dative ; der Boden > r > Normally “unter den Füßen”: here the law loses its footing
Erzähler: In Ermangelung einer passenden Vorschrift traf er schließlich eine Entscheidung, vermutlich die erste seit Jahren. | For lack of a suitable regulation he finally made a decision, probably his first in years. | In Ermangelung > gen > For lack of + genitive ; traf ... eine Entscheidung > v2 > eine Entscheidung treffen = to make a decision
Beamter: Ich nehme Ihr Geld, und Sie bekommen eine Quittung. Quittungen werden ausschließlich an Lebende ausgestellt. | I’ll take your money, and you’ll get a receipt. Receipts are issued exclusively to the living. | werden ... ausgestellt > v2 > Passive: are issued
Erzähler: Herr Moll faltete das Papier sorgfältig zusammen. Darauf stand sein Name, das Datum und der Betrag. | Mr Moll carefully folded up the paper. On it were his name, the date and the amount.
Erzähler: Die Rentenkasse erkannte den Beleg ohne Weiteres an. | The pension office accepted the receipt without further ado. | erkannte ... an > v2 > anerkennen = to accept as valid ; ohne Weiteres > acc > ohne Weiteres = just like that
Erzähler: Seither geht er jedes Jahr im März aufs Amt, bezahlt acht Euro fünfzig und ist für weitere zwölf Monate am Leben. | Since then he has gone to the office every March, paid eight euros fifty and been alive for another twelve months. | am Leben > dat > am Leben sein = to be alive
# Rentenkasse=die Rentenkasse=pension office (pension-till) ; Weiterleben=das Weiterleben=continued existence (on-living) ; erbringen=erbringen=to furnish (proof) ; Jackett=das Jackett=jacket (of a suit) ; begab=sich begeben=made his way ; besagt=besagen=means, states ; Molls=Moll=Moll’s ; runzelte=runzeln=wrinkled (die Stirn runzeln: to frown) ; Betroffenen=der Betroffene=person concerned (the one it hits) ; antragsberechtigt=antragsberechtigt=entitled to apply (application-entitled) ; Antragsteller=der Antragsteller=applicant (application-placer) ; Ermangelung=die Ermangelung=lack ; Lebende=der Lebende=the living ; Laut=laut=according to ; Spur=die Spur=a touch (literally a trace) ; Weiteres=ohne Weiteres=just like that (without further) ; Zwecks=zwecks=for the purpose of ; ausgestellt=ausstellen=issued ; käme=kommen=came (es kommt auf … an: it depends on) ; dabei=dabei=at it, while he did so
? Warum geht Herr Moll aufs Amt? | Er braucht einen Nachweis, dass er lebt. | Er will seine Rente beantragen. | Er hat eine Strafe bekommen. | Er möchte seinen Namen ändern. | The pension office wants proof of his “Weiterleben”.
? Worin besteht der Widerspruch? | Nur er selbst darf die Berichtigung beantragen, aber Tote dürfen keinen Antrag stellen. | Er hat einen Termin, aber der Beamte nicht. | Die Gebühr ist höher als die Rente. | Der Drucker ist kaputt. | Officially he is dead, and the dead cannot apply.
? Wie beweist Herr Moll am Ende, dass er lebt? | Mit einer Quittung | Mit einem Pass | Mit einem Brief des Arztes | Mit einem Foto | “Quittungen werden ausschließlich an Lebende ausgestellt.”
? Was wird in der Geschichte verspottet? | Eine Verwaltung, die Papieren mehr glaubt als Menschen | Die Vergesslichkeit alter Leute | Die Höhe der Renten | Die Technik im Büro | The man stands there, but only the paper counts.

= dolmetscherin | C1 | Warten auf das Verb | Short story | w14,x15,b8,t10 | An interpreter, a very long German sentence and forty people waiting for its last word.
@ Erzählerin f Narrator, Minister m Minister, Kollege m Colleague
Erzählerin: Wer simultan dolmetscht, hinkt dem Redner stets um einige Sekunden hinterher. | Anyone who interprets simultaneously always limps a few seconds behind the speaker. | dem Redner > dat > hinterherhinken + dative: to limp behind someone
Erzählerin: In den meisten Sprachen lässt sich damit leben. Im Deutschen hingegen kommt das Wichtigste gern zum Schluss. | In most languages you can live with that. In German, however, the most important thing likes to come at the end. | lässt sich > v2 > sich lassen + infinitive = can be done ; hingegen > conn > hingegen = however, by contrast
Erzählerin: Es war der dritte Verhandlungstag, und die Luft im Saal war so verbraucht wie die Argumente. | It was the third day of negotiations, and the air in the hall was as stale as the arguments. | verbraucht > vend > Used up: participle as an adjective
Kollege: Heute spricht er frei, ohne Manuskript. Mein Beileid. | He’s speaking off the cuff today, without a script. My condolences. | spricht er frei > v2 > frei sprechen = to speak without notes
Erzählerin: Dann ergriff der Minister das Wort, und mit dem ersten Atemzug wusste ich, dass es ein langer Satz werden würde. | Then the minister took the floor, and with the first breath I knew it was going to be a long sentence. | ergriff ... das Wort > v2 > das Wort ergreifen = to start to speak
Minister: Meine Damen und Herren, wir werden den von Ihnen gestern vorgelegten und in unserem Hause eingehend geprüften Vorschlag ... | Ladies and gentlemen, the proposal which you submitted yesterday and which we have examined thoroughly in our ministry we will ... | den von Ihnen gestern vorgelegten > acc > A whole relative clause squeezed between den and Vorschlag
Erzählerin: Ein Vorschlag. Gut. Aber was geschah mit ihm? Annehmen? Ablehnen? Zum Frühstück verspeisen? | A proposal. Good. But what was happening to it? Accept it? Reject it? Eat it for breakfast?
Erzählerin: In vierzig Kopfhörern herrschte Stille, denn ich hatte noch nichts, was ich hätte sagen können. | In forty pairs of headphones there was silence, because I did not yet have anything I could have said. | hätte sagen können > vend > Double infinitive: hätte moves in front of the two
Minister: ... trotz der zweifellos berechtigten Bedenken, die insbesondere seitens der Wirtschaft geäußert worden sind ... | ... despite the undoubtedly justified concerns that have been voiced by business in particular ... | trotz der ... Bedenken > gen > trotz + genitive ; seitens der Wirtschaft > gen > seitens = on the part of
Erzählerin: Trotz der Bedenken! Das klang nach einem Ja. Ich holte Luft und schwieg dennoch. | Despite the concerns! That sounded like a yes. I took a breath, and yet stayed silent. | nach einem Ja > dat > klingen nach + dative = to sound like ; dennoch > conn > dennoch = even so
Erzählerin: Man lernt in diesem Beruf, seinen eigenen Vermutungen zu misstrauen. | In this job you learn to distrust your own assumptions. | seinen eigenen Vermutungen > dat > misstrauen + dative
Minister: ... und ungeachtet der Tatsache, dass wir uns seinerzeit anders entschieden hatten ... | ... and regardless of the fact that we had decided differently at the time ... | ungeachtet der Tatsache > gen > ungeachtet = regardless of + genitive
Erzählerin: Drüben beugte sich der Botschafter vor und klopfte prüfend auf seinen Kopfhörer. | On the other side the ambassador leaned forward and tapped his headphones to test them. | prüfend > conn > -end: while testing
Erzählerin: Mein Kollege schob mir einen Zettel zu, auf dem ein einziges Wort stand: Geduld. | My colleague pushed me a note with a single word on it: patience.
Erzählerin: Der Minister nahm einen Schluck Wasser. Er stellte das Glas ab. Er rückte seine Brille zurecht. | The minister took a sip of water. He put the glass down. He straightened his glasses. | rückte ... zurecht > v2 > zurechtrücken = to straighten
Erzählerin: Zwischen Hilfsverb und Hauptverb lagen inzwischen zwei Nebensätze und, wie es mir vorkam, die Zukunft zweier Länder. | Between the auxiliary and the main verb there now lay two subordinate clauses and, as it seemed to me, the future of two countries. | zweier Länder > gen > Two, in the genitive: zweier ; mir > dat > mir kommt es vor = it seems to me
Minister: ... in vollem Umfang ... | ... to the full extent ...
Kollege: Jetzt! | Now!
Minister: ... unterstützen. | ... support.
Erzählerin: Ich sagte den ganzen Satz in vier Sekunden, und auf der anderen Seite des Tisches atmete ein halber Kontinent auf. | I said the whole sentence in four seconds, and on the other side of the table half a continent breathed a sigh of relief. | atmete ... auf > v2 > aufatmen = to breathe a sigh of relief
Erzählerin: Später, beim Empfang, kam der Botschafter auf mich zu und schüttelte mir die Hand. | Later, at the reception, the ambassador came up to me and shook my hand. | auf mich > acc > zukommen auf + accusative ; mir > dat > Body parts: to me the hand
Erzählerin: Er habe in seinem ganzen Leben, sagte er, noch nie einem so spannenden Schweigen zugehört. | He had never in his whole life, he said, listened to such an exciting silence. | habe > v2 > Reported speech: hat → habe ; einem so spannenden Schweigen > dat > zuhören + dative
# simultan=simultan=simultaneously ; dolmetscht=dolmetschen=interprets (out loud, from one language into another) ; hinterher=hinterher=behind, after ; Verhandlungstag=der Verhandlungstag=day of negotiations ; Manuskript=das Manuskript=script (hand-written) ; vorgelegten=vorlegen=submitted (laid before us) ; geprüften=prüfen=examined ; verspeisen=verspeisen=to eat up, to consume ; Drüben=drüben=over there ; prüfend=prüfend=testing ; rückte=rücken=moved (a little) ; zurecht=zurecht=into its right place ; Hilfsverb=das Hilfsverb=auxiliary verb (help-verb) ; Hauptverb=das Hauptverb=main verb ; Nebensätze=der Nebensatz=subordinate clauses (beside-sentences) ; Minister=der Minister=minister ; vorkam=vorkommen=seemed (es kommt mir vor: it seems to me) ; Deutschen=das Deutsche=German (the language)
? Warum schweigt die Dolmetscherin so lange? | Ohne das letzte Verb kennt sie die Aussage nicht. | Ihr Kopfhörer ist kaputt. | Sie hat den Text verloren. | Der Minister spricht zu leise. | annehmen, ablehnen … the verb only comes at the very end.
? Warum übersetzt sie nach „trotz der Bedenken“ noch nicht? | Sie misstraut ihren Vermutungen. | Sie hat den Satz nicht gehört. | Der Kollege übernimmt. | Sie ist anderer Meinung. | It sounds like a yes, but she has learned not to guess.
? Was sagt der Minister zu dem Vorschlag? | Er unterstützt ihn ganz. | Er lehnt ihn ab. | Er will ihn noch prüfen. | Er hat ihn nicht gelesen. | “… in vollem Umfang unterstützen.”
? Womit spielt der letzte Satz? | Dass ein Schweigen spannend sein kann wie eine Rede | Dass der Botschafter taub ist | Dass die Rede langweilig war | Dass niemand etwas verstanden hat | You normally listen to words, not to silence.

= sprachverfall | C1 | Früher war alles besser gesagt | Essay | x15,x7,w15,b7 | People have complained about the decline of German for centuries. German doesn’t seem to mind.
@ Text f Essay, Leser m Reader
Text: Seit es Sprachen gibt, gibt es auch Menschen, die deren Untergang beklagen. | For as long as there have been languages, there have been people lamenting their decline. | deren > gen > deren = their, whose, for plural
Text: Der Vorwurf lautet stets gleich: Die Jugend könne nicht mehr richtig sprechen, von Schreiben ganz zu schweigen. | The accusation is always the same: the young can no longer speak properly, let alone write. | könne > v2 > Reported speech: kann → könne ; ganz zu schweigen > vend > von … ganz zu schweigen = let alone
Leser: Früher, so schreibt mir ein Leser, habe man wenigstens noch den Genitiv beherrscht. | In the past, a reader writes to me, people at least still mastered the genitive. | habe > v2 > Reported speech: hat → habe
Text: Wegen dem Genitiv macht sich allerdings nicht erst unsere Zeit Sorgen. | However, ours is not the first age to worry because of the genitive. | Wegen dem > dat > A joke: wegen with the dative, exactly what the reader complains about
Text: Bereits im siebzehnten Jahrhundert schlossen sich gelehrte Herren zusammen, um das Deutsche von fremden Wörtern zu reinigen. | As early as the seventeenth century learned gentlemen joined forces to cleanse German of foreign words. | schlossen sich ... zusammen > v2 > sich zusammenschließen = to join forces ; Bereits > conn > bereits = already, formal
Text: Manches von dem, was sie erfanden, benutzen wir bis heute, ohne es zu bemerken. | Some of what they invented we still use today without noticing. | was > conn > das, was = that which
Text: Statt Adresse sagen wir Anschrift, statt Passion sagen wir Leidenschaft. | Instead of Adresse we say Anschrift, instead of Passion we say Leidenschaft.
Text: Anderes setzte sich nicht durch, und das Fenster heißt trotz aller Bemühungen immer noch Fenster. | Other things did not catch on, and despite all efforts the window is still called a Fenster. | setzte sich ... durch > v2 > sich durchsetzen = to prevail, to catch on ; trotz aller Bemühungen > gen > trotz + genitive
Text: Kaum jemand ahnt, dass dieses so deutsch klingende Wort aus dem Lateinischen stammt. | Hardly anyone suspects that this word, which sounds so German, comes from Latin. | dieses so deutsch klingende Wort > s > A clause packed in front of the noun: “this so-German-sounding word”
Text: Die Römer brachten die Sache mit, und das Wort blieb gleich da. | The Romans brought the thing along, and the word simply stayed.
Text: Mit dem Englischen verhält es sich heute kaum anders. | With English it is hardly any different today. | verhält es sich > v2 > es verhält sich = the matter stands
Text: Wer sein Fahrrad gecheckt und seine Fotos geliked hat, hat zwei Verben entlehnt, sie jedoch sofort deutschen Regeln unterworfen. | Anyone who has “gecheckt” their bike and “geliked” their photos has borrowed two verbs but immediately subjected them to German rules. | unterworfen > vend > unterwerfen + dative = to subject to ; jedoch > conn > jedoch = however
Text: Sie bekommen ein ge- vorne, eine Endung hinten und ihren Platz am Ende des Satzes. | They get a ge- at the front, an ending at the back and their place at the end of the sentence. | des Satzes > gen > der Satz → des Satzes
Text: Eine Sprache, die so mit ihren Gästen umgeht, liegt nicht im Sterben. Sie hat offenbar Appetit. | A language that treats its guests like this is not dying. It evidently has an appetite. | mit ihren Gästen > dat > umgehen mit + dative = to treat ; liegt ... im Sterben > dat > im Sterben liegen = to be dying
Leser: Und das Handy? Das versteht doch kein Engländer! | And what about Handy? No English person understands that!
Text: Eben. Deshalb ist es ja auch kein englisches Wort, sondern ein deutsches, das englische Kleider trägt. | Precisely. That’s why it isn’t an English word but a German one wearing English clothes. | sondern > conn > kein … sondern = not a … but a
Text: Zugegeben, manches geht tatsächlich verloren, und nicht alles davon war überflüssig. | Admittedly, some things really are being lost, and not all of them were superfluous. | Zugegeben > conn > zugegeben = admittedly ; geht ... verloren > v2 > verloren gehen = to get lost
Text: Um ein Wort wie blümerant, mit dem man einst ein flaues Gefühl im Magen beschrieb, ist es schade. | It is a pity about a word like blümerant, once used to describe a queasy feeling in the stomach. | Um ein Wort > acc > es ist schade um + accusative
Text: Doch selbst dieses scheinbar urdeutsche Wort kam einmal als Fremder ins Land, nämlich aus Frankreich. | But even this seemingly ancient German word once entered the country as a stranger, namely from France. | nämlich > conn > nämlich = namely, you see
Text: Vielleicht sollte man die Sprache daher weniger als Denkmal betrachten denn als Garten. | Perhaps one should therefore regard language less as a monument than as a garden. | denn als > conn > denn als = than as, elegant
Text: Es darf gejätet werden. Aber wer alles ausreißt, was er nicht selbst gepflanzt hat, steht am Ende vor nackter Erde. | Weeding is allowed. But anyone who tears out everything they did not plant themselves ends up facing bare earth. | gejätet werden > vend > Passive with no subject ; vor nackter Erde > dat > No article: the adjective wears the ending, der Erde → nackter
# Genitiv=der Genitiv=the genitive (des, der) ; Passion=die Passion=passion ; siebzehnten=siebzehnte=seventeenth ; gelehrte=gelehrt=learned (having been taught) ; klingende=klingend=sounding ; Lateinischen=das Lateinische=Latin ; Römer=der Römer=Romans ; geliked=liken=liked (a photo online) ; entlehnt=entlehnen=borrowed (of words) ; ge=ge-=the front part of a past participle ; blümerant=blümerant=queasy, dizzy (old, from French bleu mourant, dying blue) ; flaues=flau=queasy ; urdeutsche=urdeutsch=thoroughly German (ur- means original, ancient) ; gejätet=jäten=weeded ; Deutsche=das Deutsche=German (the language) ; umgeht=umgehen=treats (umgehen mit: to go around with) ; setzte=sich durchsetzen=caught on (setzte … durch) ; schade=schade=a pity
? Was fällt am Satz „Wegen dem Genitiv …“ auf? | Er macht selbst den Fehler, über den geklagt wird. | Er enthält ein lateinisches Wort. | Er steht im Passiv. | Er stammt vom Leser. | The strict rule wants wegen + genitive, so the sentence is teasing.
? Was wollten die Gelehrten im siebzehnten Jahrhundert? | Fremde Wörter ersetzen | Den Genitiv abschaffen | Latein einführen | Englisch lernen | “… um das Deutsche von fremden Wörtern zu reinigen.”
? Was beweisen „gecheckt“ und „geliked“ laut Text? | Dass Deutsch fremde Wörter seinen Regeln anpasst | Dass Deutsch stirbt | Dass die Jugend keine Grammatik kennt | Dass Englisch leichter ist | ge- at the front, an ending at the back, a place at the end.
? Wofür steht das Bild vom Garten? | Sprache verändert sich und braucht Pflege, aber keine Mauern | Sprache muss so bleiben, wie sie ist | Neue Wörter sind Unkraut | Früher gab es mehr Blumen | A monument stays the same, a garden grows.
`;
const readStoryText = text => text.trim().split(/\n\s*\n/).map(block => {
  const [head, ...rest] = block.split('\n').map(l => l.trim()), cut = (l, by) => l.split(by).map(x => x.trim());
  const [id, level, title, topic, patterns, summary] = cut(head.slice(2), '|');
  const s = { id, title, level, topic, minutes: 1, patterns: cut(patterns, ','), summary, cast: {}, sentences: [], vocab: {}, quiz: [] };
  for (const l of rest) {
    if (l[0] === '@') for (const c of cut(l.slice(2), ',')) { const [, name, sex, en] = c.match(/^(.+?) ([mf]) (.+)$/); s.cast[name] = [sex, en]; }
    else if (l[0] === '#') for (const w of cut(l.slice(2), ';')) { const [form, base, en] = cut(w, '='), g = /^(der|die|das) /.exec(base)?.[1]; s.vocab[form] = [base, { der: 'r', die: 'e', das: 's' }[g] || '', en]; }
    else if (l[0] === '?') { const [q, a, x, y, z, why] = cut(l.slice(2), '|'), opts = [x, y, z]; opts.splice(q.length % 4, 0, a); s.quiz.push({ q, opts, a, why }); }
    else { const at = l.indexOf(': '), [de, en, notes] = cut(l.slice(at + 2), '|'); s.sentences.push({ by: l.slice(0, at), de, en, notes: notes ? cut(notes, ' ; ').map(n => cut(n, ' > ')) : [] }); }
  }
  s.minutes = Math.max(1, Math.round(s.sentences.reduce((n, x) => n + x.de.split(' ').length, 0) / 100)); // about 100 words a minute for a learner
  return s;
});
STORIES.push(...readStoryText(STORY_TEXT_2));
STORIES.sort((a, b) => a.level < b.level ? -1 : a.level > b.level ? 1 : 0); // easy ones first, otherwise as written
