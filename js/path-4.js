/* B1 chats (units 81 to 110) and the reader for all four parts. The format is explained in js/path.js. */
const PATH_TEXT_4 = `
# 81 | Flat-hunting in Berlin | Nora | f | On the sofa at home. Tom and his girlfriend Nora scroll through Berlin flat listings together.
w mieten | e Miete = rent | Notice the verb ends in -en: to rent a flat.
w e Entscheidung | entscheiden = to decide, -ung = -ing | Every -ung noun is die.
w e Möglichkeit | möglich = possible, -keit = -ity | Every -keit noun is die.
w s Problem | ~ | das Problem, plural die Probleme.
w r Unterschied | unterscheiden = to distinguish | Word for word: what sits between two things.
w sicher | ~ | Like secure: safe, certain, sure.
w e Sache | | In everyday chat, just “thing” or “matter”.
w kriegen | | Everyday spoken version of bekommen (to get).
w klappen | | Casual verb for “to work out” or “go as planned”.
+ die, der, das = the / which (f), the / who (m), the / that (n)
+ halt, eh, mal, doch, eigentlich = just, anyway, just, after all, actually
+ Wohnung, Balkon, Altbau, Neubau, Besichtigung = flat, balcony, old building, new build, viewing
+ Prenzlauer, Friedrichshain, U-Bahn, Kaltmiete, hoher = Prenzlauer Berg, Friedrichshain, underground, base rent, high (dat f)
+ kriegst, kriegt, klappt, mietet, sicherer = get (you), gets, works out, rents, safer
+ anschaue, anschauen, schreiben, schreib, schreibst = look at, to look at, write, write!, write (you)
< Schau mal, Tom! Das ist die Wohnung, die einen Balkon hat. = Look, Tom! That's the flat that has a balcony.
> Die ist doch sicher sofort weg! Und was ist das Problem? = That one will be gone in no time, surely! And what's the problem?
< Der Unterschied zu den anderen ist halt die Kaltmiete. Die ist ziemlich hoch. = The difference from the others is just the basic rent. It's pretty high.
> Hm, dann ist das keine echte Möglichkeit für uns. = Hm, then it's not really an option for us.
< Schade. Aber schau dir die Sache in Friedrichshain an, die ich dir geschickt hab. = Shame. But look at the place in Friedrichshain that I sent you.
> Die Wohnung, die direkt an der U-Bahn liegt? / Die an der U-Bahn? = The flat that's right by the underground?
< Genau! Wenn wir die mieten, haben wir endlich mehr Platz. = Exactly! If we rent that one, we'll finally have more space.
> Meinst du echt, wir kriegen da eine Besichtigung? = Do you really think we'll get a viewing there?
< Klar! Ich schreib denen eh gleich. Das klappt schon. = Sure! I'll message them right away anyway. It'll work out.
> Gut, dann treffen wir die Entscheidung nach der Besichtigung. = Good, then we'll make the decision after the viewing.
r w9 | Die Wohnung, die einen Balkon hat. = The flat that has a balcony. ; Die Sache, die ich dir geschickt hab. = The thing that I sent you. | The flat that lies near the park. = Die Wohnung, die nah am Park liegt. / Die Wohnung, die liegt nah am Park. / Die Wohnung, das nah am Park liegt. | Relative clauses send the verb last | Match der, die, or das to the noun before the comma, then kick the verb to the very end. In casual talk, Nora drops -e on ich schreib and uses kriegen instead of bekommen, and eh / halt soften the tone.
t Der Mann, der da steht, ist mein Vater. / Der Mann, der dort steht, ist mein Vater. = The man who's standing there is my father.
t Das ist das Buch, das ich suche. = That's the book I'm looking for.
t Die Frau, die oben wohnt, ist sehr nett. = The woman who lives upstairs is very nice.
t Wo ist der Kaffee, den ich gekauft habe? = Where's the coffee I bought?
q Welche Wohnung hat einen Balkon? = Die Wohnung mit hoher Kaltmiete / Die Wohnung im Neubau / Die Wohnung ohne Küche
q Wann treffen Tom und Nora die Entscheidung? = Nach der Besichtigung / Sofort heute Abend / Vor der Nachricht
s Das ist der Balkon, der morgens viel Sonne hat. = That's the balcony that gets lots of sun in the morning.
s Ich suche eine Wohnung, die wir ab Mai mieten können. = I'm looking for a flat that we can rent from May.
s Eine Entscheidung, die man zu schnell trifft, ist oft falsch. = A decision you make too quickly is often wrong.
s Das ist die einzige Möglichkeit, die uns bleibt. = That's the only option we have left.
s Wir haben ein Problem, das wir heute noch lösen müssen. = We have a problem that we need to solve today.
s Der Unterschied, der mir sofort auffällt, ist der Preis. = The difference that jumps out at me right away is the price.
s Ich kenne ein Viertel, das abends sehr sicher ist. = I know a neighbourhood that is very safe in the evening.
s Die Sache, die mich stört, ist der laute Hof. = The thing that bothers me is the noisy courtyard.
s Glaubst du, wir kriegen eine Antwort, die positiv ist? = Do you think we'll get an answer that's positive?
s Wenn das mit der Besichtigung klappt, feiern wir! = If the viewing works out, we'll celebrate!
s Ist das der Altbau, den du gestern gesehen hast? = Is that the old building that you saw yesterday?
s Schreib bitte der Frau, die das Zimmer anbietet. = Please write to the woman who's offering the room.

# 82 | Viewing a flat | Frau Berg | f | A sunny Altbau flat. Landlord Frau Berg shows Tom and Nora around politely.
w renovieren | ~ | Like renovate; -ieren verbs stay stress-free at the end and take no ge- in the past.
w umziehen | um = around/over, ziehen = pull/move | Separable verb for moving house.
w sich leisten | | Always reflexive in the dative: ich kann mir das leisten.
w erlauben | | Opposite of verbieten; also “to allow”.
w verbieten | ver- = away/wrong, bieten = offer | Think “forbid” — verbieten takes dative + accusative.
w e Vorbereitung | vorbereiten = to prepare, -ung = -ing | Die Vorbereitung = preparation.
w r Standort | Stand = stand, Ort = place | Literally “standing-place”: location.
w ist alles okay? | ~ | Friendly check-in phrase you hear everywhere.
+ um, zu, umzuziehen = in order to, to, to move house (with zu)
+ Ihnen, Ihr, Ihrer = to you (formal), your (formal), your (formal dat/gen)
+ ideal, einwandfrei, frühestens, Vermieterin, Hausordnung = ideal, flawlessly, at the earliest, landlord (f), house rules
+ Mieter, Haustiere, Innenhof, Bad, Küche = tenants, pets, courtyard, bathroom, kitchen
+ Parkett, Heizung, Strom, Schlüssel, nächsten Monat = parquet floor, heating, electricity, key, next month
< Guten Tag! Es freut mich, Ihnen die Wohnung zu zeigen. = Good afternoon! It's a pleasure to show you the flat.
> Vielen Dank, Frau Berg. Der Standort ist wirklich ideal. = Thank you very much, Frau Berg. The location is really ideal.
< Ja, und wir haben die Küche erst letzten Monat renovieren lassen. = Yes, and we only had the kitchen redone last month.
> Das sieht sehr gut aus. Ist alles okay mit der Heizung? = That looks very good. Is everything okay with the heating?
< Selbstverständlich. Sie funktioniert einwandfrei. Haben Sie noch Fragen zur Vorbereitung auf den Umzug? = Of course. It works perfectly. Do you have any more questions about preparing for the move?
> Wann könnten wir denn frühestens umziehen? = When could we move at the earliest?
< Es ist möglich, schon am Ersten den Schlüssel zu bekommen, um in Ruhe umzuziehen. = You can get the key on the first, so you can move in your own time.
> Gut zu wissen. Und darf ich fragen: Erlauben Sie Haustiere? = Good to know. And may I ask: do you allow pets?
< Kleine Tiere erlauben wir, aber laute Hunde müssen wir leider verbieten. = We allow small pets, but I'm afraid we can't allow noisy dogs.
> Kein Problem, wir können uns sowieso kaum einen Hund leisten. = No problem, we can hardly afford a dog anyway.
r w8 | Es freut mich, Ihnen die Wohnung zu zeigen. = It's a pleasure to show you the flat. ; um in Ruhe umzuziehen = to move in your own time | She has no time to move house today. = Sie hat heute keine Zeit, umzuziehen. / Sie hat heute keine Zeit, zu umziehen. / Sie hat heute keine Zeit, umziehen zu. | zu + infinitive, and um … zu | Put zu right before the infinitive at the end. For separable verbs like umziehen, zu slips inside the verb: umzuziehen! Add um to mean “in order to”. With Frau Berg you use the formal Sie: Ihnen, Haben Sie. With friends it would be dir and hast du.
t Ich habe keine Zeit zu kochen. = I have no time to cook.
t Er versucht, früh aufzustehen. = He's trying to get up early.
t Ich lerne Deutsch, um in Berlin zu arbeiten. = I'm learning German in order to work in Berlin.
t Es ist schön, dich zu sehen. = It's nice to see you.
q Was wurde letzten Monat renoviert? = Die Küche / Das Bad / Der Balkon
q Was verbietet Frau Berg? = Laute Hunde / Kleine Katzen / Fahrräder im Hof
s Es macht Spaß, die neue Wohnung zu renovieren. = It's fun to do up the new flat.
s Wir haben vor, schon nächsten Monat umzuziehen. / Wir wollen nächsten Monat umziehen. = We plan to move house next month.
s Es ist schwer, sich heute eine große Wohnung in Berlin zu leisten. = It's hard to afford a big flat in Berlin today.
s Die Hausordnung verbietet es, nachts laute Musik zu machen. = The house rules forbid playing loud music at night.
s Ich finde es gut, kleine Haustiere im Haus zu erlauben. = I think it's good to allow small pets in the building.
s Die Vermieterin erlaubt uns, die Wände weiß zu streichen. = The landlord allows us to paint the walls white.
s Ohne gute Vorbereitung ist es schwer, an einem Tag umzuziehen. = Without good preparation it's hard to move house in one day.
s Wir nutzen den Nachmittag, um uns den neuen Standort genau anzusehen. = We're using the afternoon to take a close look at the new location.
s Ist alles okay? Sie scheinen etwas nervös zu sein. = Is everything okay? You seem to be a bit nervous.
s Es ist nicht leicht, einen guten Standort ohne lange Suche zu finden. = It's not easy to find a good location without a long search.
s Frau Berg arbeitet hart, um das Bad rechtzeitig zu renovieren. = Frau Berg is working hard to renovate the bathroom in time.
s Ich rufe an, um zu fragen, wann wir umziehen können. = I'm calling to ask when we can move.

# 83 | Talking through the flat | Nora | f | Walking back to the U-Bahn after the viewing. Tom and Nora weigh the pros and cons.
w sich kümmern | | Always takes um + accusative: sich kümmern um.
w sich beschweren | schwer = heavy | Literally “to weigh oneself down” — always takes über + acc.
w warten auf | warten = wait, auf = on | Always auf + accusative!
w sich gewöhnen | gewohnt = used to | Takes an + accusative: sich gewöhnen an.
w e Meinung | meinen = to think/opine, -ung = -ing | Die Meinung = opinion.
w sich beeilen | e Eile = hurry | Always reflexive: Beeil dich!
w s Ding | | Casual word for “thing” (plural die Dinge).
w e Kohle | | Coal — and everyday slang for money.
w darum geht's nicht | darum = about that, geht's = goes it | Handy pushback phrase: “that's not the point”.
+ kümmerst, kümmere, beschwere, beschweren, gewöhnen, gewöhnt, beeilen = take care of, take care of, complain, complain, get used to, used to, hurry
+ ans, aufs, ums, über = at/to the, on/for the, about the, about
+ Hausverwaltung, Lärm, Umzug, Zusage, U-Bahn, Nachbar, Kartons, Küchentisch = property management, noise, move, acceptance, underground, neighbour, boxes, kitchen table
+ echt, doch, mal, schon, eh, Worum = really, after all, just, surely, anyway, what about
< Und, was ist deine Meinung? Gefällt dir die Wohnung? = So, what do you think? Do you like the flat?
> Total! Ich denke schon die ganze Zeit an die Küche. = Totally! I've been thinking about the kitchen the whole time.
< Ich auch. Aber sag mal, wir müssen noch auf die Zusage warten, oder? = Me too. But we still have to wait for them to say yes, right?
> Klar. Alle warten auf eine Mail von Frau Berg. = Sure. Everyone's waiting for an email from Frau Berg.
< Hoffentlich müssen wir uns dann nicht über den Lärm beschweren. = Hopefully we won't have to complain about the noise then.
> Ach, an die Straße kann ich mich schnell gewöhnen. = Oh, I'll soon get used to the road.
< Und wer kümmert sich um das ganze Ding mit dem Umzug? = And who's taking care of the whole moving thing?
> Keine Sorge, ich kümmere mich um die Hausverwaltung und die Kartons! = Don't worry, I'll deal with the property management and the boxes!
< Gut, aber die Kohle wird knapp, wenn wir neue Möbel kaufen. = Good, but money will be tight if we buy new furniture.
> Ach, darum geht's nicht! Komm, beeilen wir uns, sonst fährt die Bahn ohne uns. = Oh, that's not the point! Come on, let's hurry, or the train will leave without us.
r c12 | Alle warten auf eine Mail. = Everyone's waiting for an email. ; Ich kümmere mich um die Kartons. = I'll take care of the boxes. | Which preposition goes with sich kümmern? = um / auf / an | Verbs married to a preposition | Many German verbs lock onto one exact preposition and case: warten auf (+acc), denken an (+acc), sich kümmern um (+acc), sich beschweren über (+acc), sich gewöhnen an (+acc). Don't translate literally from English (“wait FOR” is auf, not für!). Casual Kohle and Ding keep Nora and Tom's chat relaxed compared to Geld and Sache.
t Ich warte auf den Bus. = I'm waiting for the bus.
t Denkst du oft an deine Oma? = Do you often think of your grandma?
t Er kümmert sich um die Kinder. = He looks after the children.
t Sie beschwert sich über das Essen. / Sie beschwert sich übers Essen. = She's complaining about the food.
q Worauf warten Tom und Nora? = Auf eine Zusage / Auf einen neuen Hund / Auf die Polizei
q Worum kümmert sich Tom? = Um die Hausverwaltung und die Kartons / Um den Lärm / Um die alte Küche
s Ich bin der Meinung, dass wir nicht lange streiten sollten. = In my opinion we shouldn't argue for long.
s Ich kümmere mich gern um die Papiere für den Vertrag. = I'm happy to take care of the paperwork for the contract.
s Man darf sich nicht über jedes kleine Problem beschweren. = You can't complain about every little problem.
s Wir warten auf die Nachricht, bevor wir etwas planen. = We're waiting for the message before we plan anything.
s Ich muss mich erst an die neue Arbeit gewöhnen. = I still have to get used to the new job.
s Wir müssen uns beeilen, weil der Bus gleich fährt. = We have to hurry because the bus leaves soon.
s Was ist das für ein Ding auf dem Küchentisch? = What's that thing on the kitchen table?
s Diesen Monat habe ich echt wenig Kohle übrig. = I've got hardly any cash left this month.
s Ach, darum geht's nicht, ich will nur ehrlich reden. = Oh, that's not the point, I just want to talk honestly.
s Denkst du noch an die Wohnung mit dem großen Balkon? = Are you still thinking about the flat with the big balcony?
s Tom wartet auf den Anruf und schaut dauernd aufs Handy. = Tom's waiting for the call and keeps looking at his phone.
s Ich beschwere mich erst, wenn gar nichts mehr läuft. = I only complain when nothing's working at all.

# 84 | Debating rent and commute | Ben | m | Over coffee with Tom's friend Ben. They weigh higher rent against a shorter commute.
w r Grund | ~ | Like ground (the underlying reason): plural die Gründe.
w r Vergleich | vergleichen = to compare | im Vergleich zu = compared to.
w vergleichen | gleich = same/equal | To set two things side by side to see if they match.
w r Zweifel | zwei = two | Being torn in two: doubt!
w überzeugen | Zeuge = witness | To bring someone over to your side with proof.
w e Wahrheit | wahr = true, -heit = -ness | Every -heit noun is die.
w e Knete | | Play dough — and casual slang for cash!
w kapieren | | Colloquial for verstehen (to get / cotton on).
w so ein Mist | r Mist = manure/rubbish | A very common mild groan: “what a pain!”
+ dafür, davon, darüber, daran, damit, worüber, wovon, womit, woran = for it, of it, about it, of/at it, with it, what about, what of, what with, what at
+ Arbeitsweg, Miete, Monat, Konto, echt, halt, eigentlich, eh = commute, rent, month, bank account, really, just, actually, anyway
+ kostet, vergleicht, zweifel, überzeugt, kapiere, kapiert, zögert, zögerst, Mist = costs, compares, doubt, convinced, get, gets, hesitates, hesitate, rubbish/crap
< Und, nimmst du die neue Wohnung? Oder zögerst du noch? = So, are you taking the new flat? Or are you still hesitating?
> Ich hab echt noch Zweifel. Die Miete frisst so viel Knete. = I still have real doubts. The rent eats up so much cash.
< Ja, aber worüber ärgerst du dich mehr? Über die Miete oder den Arbeitsweg? = Yeah, but what annoys you more? The rent or the commute?
> Über den Weg natürlich. Das ist ja der Grund dafür, dass ich umziehen will. = The commute, of course. That's the reason I want to move.
< Schau, im Vergleich zur alten Wohnung sparst du eine Stunde am Tag. = Look, compared to the old flat you save an hour a day.
> Okay, da haste recht. Ich kapiere halt nicht, warum alles so teuer ist. / Okay, da hast du recht. = Okay, you're right there. I just don't get why everything's so expensive.
< Das ist leider die Wahrheit in Berlin. So ein Mist! = Sadly that's the truth in Berlin. What a pain!
> Wenn man die zwei Angebote vergleicht, klingt Friedrichshain schon besser. = When you compare the two offers, Friedrichshain actually sounds better.
< Siehst du! Bist du jetzt davon überzeugt? = See! Are you convinced now?
> Ja, fast. Danke, dass du dir die Zeit dafür nimmst. = Yes, almost. Thanks for taking the time.
r c13 | Der kurze Weg ist der Grund dafür. = The short commute is the reason for it. ; Worüber ärgerst du dich? = What are you annoyed about? | What are you waiting for? = Worauf wartest du? / Wofür wartest du? / Woran wartest du? | da- and wo- replace “it” and “what” | Instead of auf es or über was, glue da- or wo- to the preposition (insert -r- before a vowel: darauf, darüber, worüber). That works for things, not people! In casual speech you hear Auf was wartest du?, haste (hast du), Knete (money) and kapieren (understand). In formal writing it's worauf, hast du, Geld and verstehen.
t Worüber lachst du? / Über was lachst du? = What are you laughing about?
t Denkst du noch daran? = Do you still think about it?
t Wofür brauchst du das Geld? / Für was brauchst du das Geld? = What do you need the money for?
t Sie spricht nie darüber. / Sie redet nie darüber. = She never talks about it.
q Warum zögert Tom noch? = Wegen der hohen Miete / Weil die Wohnung zu klein ist / Weil er nicht nach Berlin will
q Was spart Tom in Friedrichshain? = Eine Stunde am Tag / Eine halbe Miete / Einen Umzug
s Was ist der Grund dafür, dass du so früh gehst? = What's the reason you're leaving so early?
s Im Vergleich zum letzten Jahr zahlen wir viel mehr. = Compared to last year we're paying much more.
s Lass uns die beiden Preise erst mal in Ruhe vergleichen. = Let's compare the two prices in peace first.
s Ich habe keinen Zweifel daran, dass es klappt. = I have no doubt that it'll work out.
s Sein Argument konnte mich sofort davon überzeugen. = His argument convinced me right away.
s Sag mir einfach die Wahrheit, ich bin dir nicht böse. = Just tell me the truth, I'm not angry with you.
s Am Ende des Monats bleibt wenig Knete auf dem Konto. = At the end of the month there's not much cash left in the account.
s Jetzt kapiere ich endlich, wovon du die ganze Zeit sprichst! = Now I finally get what you've been talking about the whole time!
s Der Zug fällt aus, so ein Mist! = The train is cancelled, what a pain!
s Womit fährst du jeden Morgen zur Arbeit? = What do you take to work every morning?
s Ich freue mich schon sehr darauf, bald kürzer zu pendeln. = I'm really looking forward to a shorter commute soon.
s Darüber haben wir gestern noch lange gesprochen. = We talked about that for a long time yesterday.

# 85 | Polite requests at work | Frau Weber | f | At the office. Tom politely asks his manager Frau Weber for moving days and remote work.
w wünschen | ~ | English wish, German wünschen (with umlaut + n).
w s Projekt | ~ | das Projekt, plural die Projekte.
w s Team | ~ | Borrowed directly from English: das Team.
w e Abteilung | Teil = part, -ung = -ing | Literally a “parting off”: department.
w r Mitarbeiter | mit = with, r Arbeiter = worker | A co-worker / staff member.
w möglich | mögen = may/can, -lich = -ly | Opposite: unmöglich.
w r Status | ~ | Borrowed Latin word: der Status (unchanged plural).
w e Benachrichtigung | e Nachricht = message, -ung = -ing | An app or email notification.
+ hätte, wäre, könnte, dürfte, würde, könnten = would have, would be, could, might/may, would, could (Sie/wir)
+ Homeoffice, Urlaub, Freitag, Montag, Nachricht, Bescheid = remote work, holiday/leave, Friday, Monday, message, word/update
+ neuen, guten, kurzer, kurze = new, good, short (m), short (f)
+ Ihnen, Ihr, sehr, Worum, vorab, Dokument = to you (formal), your (formal), very, what about, beforehand, document
> Guten Tag, Frau Weber. Hätten Sie kurz Zeit für mich? = Good afternoon, Frau Weber. Would you have a moment for me?
< Ja, natürlich, Herr Miller. Worum geht es? = Yes, of course, Mr Miller. What is it about?
> Ich würde gern nächsten Freitag fürs Projekt von zu Hause arbeiten. = I'd like to work from home next Friday for the project.
< Wäre es möglich, das vorab mit dem Team zu klären? = Would it be possible to clear that with the team beforehand?
> Ja, ich informiere jeden Mitarbeiter in unserer Abteilung rechtzeitig. = Yes, I'll inform every staff member in our department in good time.
< Und wie ist der aktuelle Status beim neuen Kunden? = And what's the current status with the new client?
> Alles läuft gut. Ich schicke Ihnen nachher eine kurze Benachrichtigung. = Everything's going well. I'll send you a quick notification later.
< Wunderbar. Könnten Sie mir den Plan auch per Mail senden? = Wonderful. Could you also send me the plan by email?
> Gern! Ich würde mir außerdem wünschen, am Montag für den Umzug frei zu haben. / Gern! Ich hätte außerdem am Montag gern frei. = Of course! I'd also like to have Monday off for the move.
< Wenn der Plan steht, wäre das für mich in Ordnung. = Once the plan is set, that would be fine by me.
r x1 | Hätten Sie kurz Zeit? = Would you have a moment? ; Ich würde gern von zu Hause arbeiten. = I'd like to work from home. | Which is the polite “could you help me”? = Könnten Sie mir helfen? / Können Sie mir helfen? / Konnten Sie mir helfen? | Soften requests with Konjunktiv II | Past tense + umlaut gives you polite “would” forms: hätte (would have), wäre (would be), könnte (could), dürfte (might). For other verbs use würde + infinitive. In a German office, Sie + hätte/könnte shows respect; with friends like Ben you'd just say Kannst du mir mal helfen?
t Könnten Sie das Fenster aufmachen? / Könnten Sie das Fenster öffnen? = Could you open the window? | to a stranger
t Ich hätte gern einen Kaffee. / Ich hätte gerne einen Kaffee. = I'd like a coffee. | use haben
t Das wäre sehr schön! = That would be very nice!
t Würdest du mir helfen? = Would you help me? | to a friend
q Worum bittet Tom Frau Weber? = Um Homeoffice am Freitag und einen freien Montag / Um mehr Geld / Um ein neues Team
q Was schickt Tom Frau Weber per Mail? = Den Plan / Einen Mietvertrag / Ein Foto
s Ich würde mir wünschen, am Freitag früher gehen zu können. = I'd really like to be able to leave early on Friday.
s Unser Projekt wäre ohne klare Ziele nicht so erfolgreich. = Our project wouldn't be as successful without clear goals.
s Das Team könnte morgen schon mit dem Test starten. = The team could already start the test tomorrow.
s In unserer Abteilung hätte niemand etwas gegen Homeoffice. = In our department nobody would mind people working from home.
s Jeder Mitarbeiter sollte eine klare Antwort bekommen. = Every staff member should get a clear answer.
s Wäre es möglich, das Treffen auf zehn Uhr zu verschieben? = Would it be possible to move the meeting to ten o'clock?
s Ich hätte gern den aktuellen Status vor dem Mittagessen. = I'd like the current status before lunch.
s Eine Benachrichtigung aufs Handy wäre sehr praktisch. = A notification on the phone would be very practical.
s Könnten Sie bitte kurz sagen, was Sie sich wünschen? = Could you briefly say what you'd like, please?
s Ich würde gern heute noch mit dem ganzen Team sprechen. = I'd like to speak to the whole team today.
s Wäre es Ihnen möglich, mir das Dokument zu senden? = Would it be possible for you to send me the document?
s Wenn jeder Mitarbeiter hilft, schaffen wir es bis Freitag. = If every staff member helps, we'll make it by Friday.

# 86 | Repair work in the building | Frau Berg | f | A phone call from Frau Berg about scheduled repairs in the stairwell and cellar.
w e Reparatur | reparieren = to repair | Feminine: die Reparatur, plural die Reparaturen.
w kaputt | | Everyday word for broken, out of order.
w e Energie | ~ | Die Energie — watch the final stress: e-ner-GIE.
w r Schutz | schützen = to protect | der Schutz = protection.
w schützen | r Schutz = protection | Regular verb: schützt, geschützt.
w funktionieren | Funktion = function | To work / run properly (machines, plans).
w das bleibt unter uns | unter = among, uns = us | Literally “that stays among us”: just between us.
w was ist los? | los = loose/going on | Classic phrase: “what's going on? / what's wrong?”
+ wird, werden, wurde, wurden = is (passive), are (passive), was (passive), were (passive)
+ repariert, erneuert, gestrichen, geschützt, gespart, ausgeschaltet, abgestellt, kontrolliert = repaired, replaced, painted, protected, saved, switched off, turned off, checked
+ Treppenhaus, Wasser, Licht, Keller, Handwerker, Termin, Staub, Oha, Folien, beendet = stairwell, water, light, cellar, tradespeople, appointment, dust, oh, plastic sheets, finished
+ ab, bis, leider, nächste Woche, morgens = from, until, sadly, next week, in the morning
< Guten Tag, Herr Miller. Nächste Woche wird das Treppenhaus renoviert. = Good afternoon, Mr Miller. Next week the stairwell is being renovated.
> Oha, was ist los? Ist schon wieder etwas kaputt? = Oh, what's going on? Is something broken again?
< Nein, die alte Heizung wurde schon letztes Jahr repariert. = No, the old heating was already repaired last year.
> Und warum ist jetzt schon wieder eine Reparatur nötig? = So why does it need another repair already?
< Die Rohre werden erneuert, damit weniger Energie verloren geht. = The pipes are being replaced so that less energy is lost.
> Sehr gut. Funktioniert das Wasser denn trotzdem? = Very good. Will the water still work, though?
< Nein, es wird morgens von acht bis elf abgestellt. = No, it'll be turned off from eight to eleven in the morning.
> Alles klar. Und unsere Türen? Werden die vor Staub geschützt? = All right. And our doors? Will they be protected from the dust?
< Ja, zum Schutz werden Folien geklebt. Ach, und das bleibt unter uns: Die Handwerker kommen gern zu spät. = Yes, plastic sheets will be taped up to protect them. Oh, and this stays between us: the workers like to turn up late.
> Danke für den Tipp! Gut zu wissen. / Danke, Frau Berg. = Thanks for the tip! Good to know.
r x2 | Das Treppenhaus wird renoviert. = The stairwell is being renovated. ; Die Heizung wurde repariert. = The heating was repaired. | The pipes are being checked tomorrow. = Die Rohre werden morgen kontrolliert. / Die Rohre haben morgen kontrolliert. / Die Rohre sind morgen kontrollieren. | Passive: werden + Partizip II | Use werden + past participle when the action matters more than who does it (das Licht wird ausgeschaltet, wurde repariert). Official notices love the passive, while friends say Die stellen das Wasser ab or Die machen das Treppenhaus neu.
t Das Haus wird verkauft. = The house is being sold.
t Hier wird Deutsch gesprochen. = German is spoken here.
t Der Brief wurde gestern geschrieben. = The letter was written yesterday.
t Das Brot wird hier gebacken. = The bread is baked here.
q Wann wird das Wasser abgestellt? = Morgens von acht bis elf / Abends nach acht / Am ganzen Wochenende
q Was soll unter Frau Berg und Tom bleiben? = Dass die Handwerker gern zu spät kommen / Dass die Heizung kaputt ist / Dass die Miete steigt
s Die Reparatur wird leider erst am Montag beendet. = Unfortunately the repair won't be finished until Monday.
s Meine Lampe war kaputt und wurde sofort repariert. = My lamp was broken and was repaired right away.
s Durch neue Fenster wird viel Energie im Haus gespart. = New windows save a lot of energy in the building.
s Der Schutz an den Türen wird heute noch angebracht. = The protection on the doors is being put up today.
s Die alten Bäume im Hof müssen gut geschützt werden. = The old trees in the courtyard have to be well protected.
s Ohne Strom funktioniert der Aufzug im Keller nicht. = The lift in the cellar doesn't work without electricity.
s Das bleibt unter uns, aber die Miete wird nicht erhöht. = This stays between us, but the rent isn't being raised.
s Was ist los? Warum wurde das Licht plötzlich ausgeschaltet? = What's going on? Why was the light suddenly switched off?
s Die Wände im Flur werden diese Woche neu gestrichen. = The walls in the hall are being repainted this week.
s Jede Tür wird sorgfältig kontrolliert, bevor alle gehen. = Every door is carefully checked before everyone leaves.
s Eine große Reparatur wurde gestern von der Firma angekündigt. = The company announced a big repair yesterday.
s Die neue Technik funktioniert erst, wenn alles geprüft wurde. = The new tech will only work once everything's been checked.

# 87 | Growing up stories | Nora | f | Sitting between moving boxes. Tom and Nora swap childhood stories and laugh.
w e Vergangenheit | vergehen = to pass by | Die Vergangenheit = the past (what has passed).
w e Zukunft | kommen = to come (old stem) | Die Zukunft = the future (what is coming).
w klingen | | Like English clink/cling: to sound.
w bemerken | merken = to notice | Slightly more formal/complete than merken.
w e Entwicklung | entwickeln = to develop, -ung = -ing | Literally “un-wrapping” (to unfold): development.
w beinahe | bei = near, nahe = close | Synonym for fast (almost, nearly).
w e Mama | ~ | Warm everyday word for mum.
w r Papa | ~ | Warm everyday word for dad.
w quasseln | | Chatty, funny word: to natter, blabber on.
+ als, wenn, wann = when (once in past), when/if (repeated/present), when (question)
+ früher, damals, Kind, groß, Umzugskarton, Stadt, Garten = earlier, back then, child, big/grown up, moving box, city, garden
+ klang, bemerkte, bemerkst, quasselten, quasselst, zogen = sounded, noticed, notice (you), nattered, natter (you), moved
< Schau, ich hab ein altes Foto von mir gefunden! = Look, I found an old photo of myself!
> Haha, wann war das denn? Du siehst beinahe aus wie heute. = Haha, when was that? You look almost the same as today.
< Als ich zehn war, im Garten bei Mama und Papa. = When I was ten, in the garden at Mum and Dad's.
> Das klingt echt schön! Erzähl mir mehr aus deiner Vergangenheit. = That sounds really lovely! Tell me more about your past.
< Ja, immer wenn es warm war, haben wir draußen gegessen und ewig gequasselt. = Yes, whenever it was warm, we'd eat outside and natter for hours.
> Als wir damals umzogen, hab ich erst bemerkt, wie groß die Stadt ist. = When we moved back then, I noticed for the first time how big the city is.
< Stimmt, so eine Entwicklung merkt man immer erst später. = True, you only ever notice a development like that later.
> Und wenn du an die Zukunft denkst — was wünschst du dir? = And when you think about the future, what do you wish for?
< Ein ruhiges Wochenende! Und dass wir nicht so viel quasseln, sondern endlich packen! = A quiet weekend! And for us to stop nattering and finally pack!
r x3 | Als ich zehn war. = When I was ten. ; Immer wenn es warm war. = Whenever it was warm. ; Wann war das denn? = When was that? | When I arrived in Berlin yesterday, it was raining. = Als ich gestern in Berlin ankam, regnete es. / Wenn ich gestern in Berlin ankam, regnete es. / Wann ich gestern in Berlin ankam, regnete es. | als, wenn, and wann | All three translate as “when”, but never swap them! als = one finished event in the past; wenn = repeated (“every time”) or “if”; wann = direct or indirect questions. With friends Nora uses Mama, Papa and gequasselt; in formal talk you'd say Mutter, Vater and lange gesprochen.
t Als ich klein war, hatten wir eine Katze. / Wir hatten eine Katze, als ich klein war. = When I was little, we had a cat.
t Wenn es regnet, fahre ich mit dem Bus. / Ich fahre mit dem Bus, wenn es regnet. = When it rains, I go by bus.
t Wann kommst du nach Hause? = When are you coming home?
t Als er nach Hause kam, war niemand da. / Niemand war da, als er nach Hause kam. = When he came home, nobody was there.
q Wann hat Nora im Garten gegessen? = Immer wenn es warm war / Nur als sie zehn war / Immer am Montag
q Wann merkt man eine Entwicklung laut Nora? = Immer erst später / Sofort beim Umzug / Nie
s Als er von seiner Vergangenheit erzählte, musste ich lachen. = When he talked about his past, I had to laugh.
s Wenn ich an unsere Zukunft denke, freue ich mich richtig. = When I think about our future, I feel really happy.
s Das klingt nach einem richtig schönen Plan für morgen. = That sounds like a really nice plan for tomorrow.
s Hast du schon bemerkt, wie schnell die Zeit vergeht? = Have you noticed how fast time goes by?
s Diese Entwicklung hat mich wirklich sehr überrascht. = This development really surprised me a lot.
s Ich wäre beinahe ohne meinen Schlüssel losgegangen. = I almost left without my key.
s Wann besuchen wir endlich wieder meine Mama? = When are we finally visiting my mum again?
s Immer wenn mein Papa kocht, gibt es Nudeln mit Soße. = Whenever my dad cooks, there's pasta with sauce.
s Wir können stundenlang quasseln, wenn wir Kaffee trinken. = We can natter for hours whenever we drink coffee.
s Als er ein Kind war, wohnte er direkt am Wald. = When he was a child, he lived right by the forest.
s Weißt du noch, wann wir das erste Foto gemacht haben? = Do you still remember when we took the first photo?
s Wenn es regnet, bleiben wir einfach gemütlich zu Hause. = When it rains, we simply stay cosy at home.

# 88 | Annual check-in at work | Frau Weber | f | Tom's annual review meeting with Frau Weber in the conference room.
w e Ausbildung | bilden = to form/educate | Training, apprenticeship, or qualification.
w e Verantwortung | antworten = to answer | Being able to answer for something: responsibility.
w verantwortlich | e Verantwortung = responsibility | Adjective: verantwortlich für (+acc).
w s Ergebnis | ergeben = to yield/result | Das Ergebnis, plural die Ergebnisse.
w e Stärke | stark = strong | Literally strong-ness: strength.
w e Schwierigkeit | schwierig = difficult, -keit = -ity | Die Schwierigkeit = difficulty.
w feiern | | Used in both casual and office speech: to celebrate.
w mitkommen | mit = along, kommen = come | Separable verb: to come along (or keep up).
+ seit, vor, für = since/for (still going), ago, for (planned length)
+ Jahr, Jahre, Jahren, Monaten, zwei, drei, einem, Woche = year, years, years (dat), months (dat), two, three, one (dat), week
+ Aufgabe, Prüfung, Firma, Gespräch, Projektende, Kollege = task, exam, company, conversation, project end, colleague
+ übernommen, abgeschlossen, übernehme, gefeiert, mitzukommen, beendet, Planung, Meeting = taken over, finished, take over, celebrated, to come along, finished, planning, meeting
< Schön, dass Sie da sind, Herr Miller. Vor einem Jahr hatten wir unser letztes Gespräch. = Good to see you, Mr Miller. We had our last review a year ago.
> Stimmt, seit zwölf Monaten arbeite ich jetzt in Ihrem Team. = That's right, I've been working in your team for twelve months now.
< Und Ihre Ausbildung haben Sie vor drei Jahren abgeschlossen. = And you finished your training three years ago.
> Ja, und seit dem Frühling bin ich für die neue Aufgabe verantwortlich. = Yes, and since spring I've been responsible for the new task.
< Wie sehen Sie das Ergebnis bisher? = How do you see the result so far?
> Sehr positiv! Geduld ist meine Stärke, auch wenn es mal eine Schwierigkeit gab. = Very positive! Patience is my strength, even when there was the odd difficulty.
< Das merkt man. Möchten Sie für die nächsten zwei Jahre mehr Verantwortung übernehmen? = You can tell. Would you like to take on more responsibility for the next two years?
> Auf jeden Fall! Ich lerne gern weiter und übernehme das Projekt. = Definitely! I'm happy to keep learning and take over the project.
< Wunderbar. Nächste Woche feiern wir das Projektende. Wollen Sie nach der Arbeit mitkommen? = Wonderful. Next week we're celebrating the end of the project. Do you want to come along after work?
> Sehr gern! Ich freue mich darauf. / Klar, ich komme gern mit! = I'd love to! I'm looking forward to it.
r x9 | Vor einem Jahr hatten wir unser letztes Gespräch. = We had our last talk a year ago. ; Seit zwölf Monaten arbeite ich hier. = I've been working here for twelve months. ; Für die nächsten zwei Jahre. = For the next two years. | I have been living in Berlin for three years. = Ich wohne seit drei Jahren in Berlin. / Ich wohne für drei Jahren in Berlin. / Ich wohne vor drei Jahren in Berlin. | seit, vor, and für | English uses “for” twice, German never mixes them up! seit (+dative) = started in the past and still going; vor (+dative) = finished in the past (“ago”); für (+accusative) = planned length. Frau Weber keeps the polite Sie throughout, even when she invites Tom to celebrate.
t Ich warte seit einer Stunde. / Ich warte schon seit einer Stunde. = I've been waiting for an hour.
t Vor zwei Jahren war ich in Wien. = Two years ago I was in Vienna.
t Wir fahren für eine Woche ans Meer. = We're going to the seaside for a week.
t Er ist vor einer Stunde gegangen. = He left an hour ago.
q Wie lange arbeitet Tom schon im Team? = Seit zwölf Monaten / Vor drei Jahren / Für zwei Wochen
q Wann feiern sie das Projektende? = Nächste Woche / Gestern / In zwei Jahren
s Ich habe meine Ausbildung vor zwei Jahren erfolgreich beendet. = I successfully finished my training two years ago.
s Seit letztem Monat trage ich die volle Verantwortung dafür. = I've had full responsibility for it since last month.
s Er ist für die ganze Planung verantwortlich. = He's responsible for all the planning.
s Auf das Ergebnis warten wir schon seit drei Tagen. = We've been waiting for the result for three days now.
s Geduld war schon immer eine echte Stärke von ihr. = Patience has always been a real strength of hers.
s Bei dieser Schwierigkeit hat das Team mir sofort geholfen. = The team helped me with this difficulty right away.
s Am Freitag wollen wir unseren Erfolg für ein paar Stunden feiern. = On Friday we want to celebrate our success for a few hours.
s Willst du nach dem Meeting kurz mitkommen? = Do you want to come along for a bit after the meeting?
s Vor einer Woche hatten wir noch gar keine Antwort. = A week ago we still had no answer at all.
s Ich bleibe noch für einen Monat in dieser Abteilung. = I'm staying in this department for one more month.
s Seit wann arbeiten Sie schon in dieser Firma? = How long have you been working at this company?
s Ich bin sehr stolz auf das starke Ergebnis von heute. = I'm very proud of today's strong result.

# 89 | Picking furniture | Nora | f | At a furniture shop. Tom and Nora pick a sofa, shelves, and a rug for their new flat.
w e Farbe | | Colour or paint: die Farbe, plural die Farben.
w dick | ~ | Thick, chunky, or fat (opposite: dünn).
w dünn | ~ | The same word as thin (d -> th, ü -> i).
w gesamt | zusammen = together | Whole, entire: das gesamte Wohnzimmer.
w e Idee | ~ | Cognate with idea! Die Idee, plural die Ideen.
w entscheiden | e Entscheidung = decision | Strong verb: entschied, entschieden.
w hammermäßig | r Hammer = hammer | Super casual: “amazing, brilliant!”
w fett | ~ | Fat — and in slang “huge” or “amazing”.
w schmeißen | | Casual verb for werfen (to chuck, toss, throw out).
+ graue, grauen, blaue, blauen, große, großen, alte, alten = grey (nom/acc f/n), grey (other), blue (nom/acc f/n), blue (other), big (nom/acc f/n), big (other), old (nom/acc f/n), old (other)
+ dicke, dicken, dünne, dünnen, neue, neuen, gesamte, gesamten = thick (nom/acc f/n), thick (other), thin (nom/acc f/n), thin (other), new (nom/acc f/n), new (other), whole (nom/acc f/n), whole (other)
+ rote, roten, kleine, kleinen, gute, dunkle, Deal, Couch, Kartons = red (nom/acc f/n), red (other), small (nom/acc f/n), small (other), good (nom/acc f/n), dark (nom/acc f/n), deal, couch, boxes
+ Sofa, Teppich, Regal, Wohnzimmer, Möbel, Ecke, Wand, raus = sofa, rug, shelf, living room, furniture, corner, wall, out
+ schmeißt, schmeiße, rausschmeißen, entschieden, entscheide, doch, halt, echt = chucks, chuck, throw out, decided, decide, after all, just, really
< Schau dir das große Sofa an! Die graue Farbe passt perfekt. = Look at that big sofa! The grey is a perfect match.
> Boah, das sieht echt hammermäßig aus! Und so gemütlich! = Whoa, that looks amazing! And so cosy!
< Und da hinten liegt der dicke Teppich fürs Wohnzimmer. = And back there is the thick rug for the living room.
> Cool, ein richtig fettes Teil! Das macht den Raum gleich wärmer. = Cool, that's a proper chunky one! It makes the room feel warmer right away.
< Ja! Aber das dünne Regal in der Ecke mag ich nicht so. = Yes! But I don't like the thin shelf in the corner that much.
> Stimmt, da passen ja kaum Bücher rein. Schmeißen wir eigentlich das alte Sofa raus? = True, you can hardly fit any books in it. Are we actually chucking out the old sofa?
< Auf jeden Fall! Das macht das gesamte Zimmer nur eng. = Definitely! It only makes the whole room cramped.
> Ich hab eine gute Idee: Wir messen erst alles aus und entscheiden dann. = I've got a good idea: let's measure everything first and then decide.
< Perfekt! Aber der graue Teppich kommt sicher mit. = Perfect! But the grey rug is definitely coming with us.
> Deal! Du suchst den großen Teppich aus, ich nehme die kleine Lampe. = Deal! You pick out the big rug, I'll take the small lamp.
r a1 | das große Sofa = the big sofa ; der dicke Teppich = the thick rug ; dem alten Sofa = the old sofa (dative) | The new shelf is thin. = Das neue Regal ist dünn. / Das neuen Regal ist dünn. / Das neuer Regal ist dünn. | After der/die/das: only -e and -en | Once a definite article (der, die, das, den, dem) already shows gender and case, the adjective stays super simple: -e in nominative singular (and feminine/neuter accusative), and -en everywhere else — including all plurals! Casual Nora and Tom toss around hammermäßig, fett and schmeißen; in a shop ad you'd see beeindruckend, großzügig and entsorgen.
t Der alte Hut gefällt mir. / Ich mag den alten Hut. = I like the old hat.
t Ich nehme den roten Apfel. = I'll take the red apple.
t Die kleine Katze schläft. = The little cat is asleep.
t Wo sind die neuen Schuhe? = Where are the new shoes?
q Was mag Nora nicht? = Das dünne Regal / Das große Sofa / Den dicken Teppich
q Was wollen Tom und Nora mit dem alten Sofa machen? = Es rausschmeißen / Es in die Küche stellen / Es neu streichen
s Die blaue Farbe an der neuen Wand gefällt mir sehr. = I really like the blue on the new wall.
s Wir kaufen den dicken Teppich für das gesamte Wohnzimmer. = We're buying the thick rug for the whole living room.
s Ich finde das dünne Regal zu klein für die vielen Bücher. = I think the thin shelf is too small for all the books.
s Die gesamte Wohnung wirkt mit der neuen Lampe heller. = The entire flat looks brighter with the new lamp.
s Hast du die gute Idee von gestern schon wieder vergessen? = Have you already forgotten the good idea from yesterday?
s Lass uns nach dem Essen über die graue Couch entscheiden. = Let's decide about the grey couch after dinner.
s Der Blick vom großen Balkon ist echt hammermäßig! = The view from the big balcony is amazing!
s Da legen wir noch den fetten Teppich vor das rote Sofa. = We'll put the big fat rug in front of the red sofa there.
s Wir schmeißen die alten Kartons einfach direkt in den Müll. = We'll just chuck the old boxes straight in the bin.
s Mit dem dicken Pulli ist es auf dem Balkon nicht kalt. = With the thick jumper on, it's not cold on the balcony.
s Ich entscheide mich heute für die kleine, dunkle Lampe. = I'm going for the small, dark lamp today.
s Der fette Kater liegt schon auf dem neuen Bett. = The fat tomcat is already lying on the new bed.

# 90 | At the street delicatessen | Verkäuferin | f | A bustling Berlin corner delicatessen. Tom picks up bread, cheese, and olives for dinner.
w herstellen | her = here/forth, stellen = place | To produce / manufacture (separable verb).
w enthalten | | To contain: er enthält. Don't mix it up with erhalten (to receive).
w ziemlich | | Very useful softener: “quite, rather, pretty”.
w wirklich | wirken = to work/act, -lich = -ly | Really, truly.
w mindestens | mindest = least | Opposite of höchstens: at least.
w höchstens | hoch = high | Opposite of mindestens: at most.
w mega lecker | mega = mega, lecker = tasty | Very natural spoken praise: “super tasty”.
w futtern | s Futter = fodder/feed | Fun casual verb: to munch / gobble up.
+ frisches, warmer, kalter, dunkles, gute, scharfen = fresh (n), warm (m), cold (m), dark (n), good (f), spicy (acc m)
+ milde, alter, grüne, feinen, reifen, trockener = mild (f/pl), old (m), green (pl), fine (acc m), ripe (acc m), dry (m)
+ Brot, Käse, Oliven, Wein, Honig, Zucker, Nüsse, Gramm, Tag, Park, Kilo, Theke, dreihundert = bread, cheese, olives, wine, honey, sugar, nuts, grams, day, park, kilo, counter, three hundred
+ hergestellt, enthält, futtern, futtere, gern, sonst = made/produced, contains, munch, munch (I), gladly, otherwise
< Guten Tag! Was darf es für Sie sein? = Good afternoon! What can I get for you?
> Ich hätte gern frisches Brot und etwas Käse, bitte. = I'd like some fresh bread and some cheese, please.
< Gern! Möchten Sie dunkles Brot oder lieber helles? = Of course! Would you like dark bread, or do you prefer light?
> Dunkles, bitte. Wo stellen Sie den Käse her? = Dark, please. Where do you make the cheese?
< Den lassen wir auf einem kleinen Hof herstellen. Er schmeckt wirklich toll! = We have it made on a small farm. It tastes really great!
> Enthält der Käse Nüsse? Nora verträgt keine. = Does the cheese contain nuts? Nora can't have any.
< Nein, er enthält nur Milch und Salz. Nehmen Sie mindestens zweihundert Gramm? = No, it only contains milk and salt. Will you take at least two hundred grams?
> Zweihundert, höchstens dreihundert. Das ist ziemlich viel! Und die Oliven sehen mega lecker aus. = Two hundred, three hundred at most. That's quite a lot! And the olives look super tasty.
< Gute Wahl! Kalter Wein passt übrigens super dazu. = Good choice! Cold wine goes really well with that, by the way.
> Stimmt, aber den Käse futtern wir eh schon auf dem Weg nach Hause! = True, but we'll munch the cheese on the way home anyway!
r a3 | frisches Brot = fresh bread ; dunkles Brot = dark bread ; kalter Wein = cold wine ; grüne Oliven = green olives | Which means “warm coffee” (no article)? = warmer Kaffee / warmes Kaffee / warme Kaffee | No article? The adjective wears its ending! | With no der/die/das in front, the adjective steals the article's ending so you can still hear gender and case: der -> -er (kalter Wein), die -> -e (gute Wahl), das -> -es (frisches Brot), plural -> -e (grüne Oliven). Note how Tom uses polite Sie with the Verkäuferin, then drops casual mega lecker and futtern at the end!
t Ich trinke gern kalte Milch. / Ich trinke gerne kalte Milch. = I like drinking cold milk.
t Das ist guter Kaffee! = That's good coffee!
t Haben Sie frische Brötchen? = Do you have fresh rolls? | to a stranger
t Kaltes Wasser, bitte! = Cold water, please!
q Wie viele Gramm Käse will Tom höchstens? = Dreihundert Gramm / Zweihundert Gramm / Ein Kilo
q Was enthält der Käse nicht? = Nüsse / Milch / Salz
s Wir stellen in diesem Laden jeden Morgen frisches Brot her. = We make fresh bread in this shop every morning.
s Das Gericht enthält nur milde Gewürze und gar keinen Zucker. = The dish only contains mild spices and no sugar at all.
s Der Weg nach Hause ist heute ziemlich weit. = The way home is quite far today.
s Warmer Käse auf Brot schmeckt wirklich am besten! = Warm cheese on bread really does taste best!
s Für das Fest brauchen wir mindestens zwei Kilo Oliven. = For the party we need at least two kilos of olives.
s Ich bleibe höchstens eine Stunde, dann muss ich los. = I'll stay an hour at most, then I have to get going.
s Die Suppe hier ist mega lecker, besonders im Winter! = The soup here is super tasty, especially in winter!
s Abends futtern wir auf dem Sofa oft frisches Obst. = In the evening we often munch fresh fruit on the sofa.
s Kalter Tee ist im Sommer eine ziemlich gute Idee. = Cold tea is quite a good idea in summer.
s In diesem kleinen Betrieb werden alle Soßen selbst hergestellt. = In this small business all sauces are made in-house.
s Diese Packung enthält höchstens zehn Prozent Zucker. = This pack contains ten per cent sugar at most.
s Trockener Wein passt gut dazu, aber wir brauchen mindestens zwei Flaschen. = Dry wine goes well with it, but we need at least two bottles.

# 91 | Working from home or the office? | Lukas | m | Lunch break with Tom's friend and colleague Lukas. Is it better to work from home or go to the office?
w s Netzwerk | s Netz = net, s Werk = work | Exact match to English network.
w sich unterhalten | unter = among, halten = hold | Reflexive: to have a chat (er unterhält sich).
w e Bewegung | bewegen = to move, -ung = -ing | Exercise or movement.
w r Einfluss | ein = in, r Fluss = flow | Literally an “in-flow”: influence.
w e Disziplin | ~ | Watch the stress at the end: Dis-zi-PLIN.
w e Technik | ~ | Technology or technique (stress on TEch-).
w pennen | | Very common slang for schlafen (to kip, sleep in).
w so was von müde | so was = such a thing | Super emphatic spoken phrase: “so incredibly tired!”
w Bro | ~ | Friendly casual address among mates (also Digga).
+ entweder, oder, sowohl, als, auch, weder, noch, zwar, aber = either, or, both, as, too/and, neither, nor, admittedly, but
+ unterhalten, unterhält, gepennt, penne, pennt, jammern, Deal, Luxus = chat, chats, kipped, kip, kips, complain, deal, luxury
+ Bildschirm, Büro, Stuhl, Schlaf, Rücken, Kaffee, Pause, Mittagessen, Kollegen, Verbindung = screen, office, chair, sleep, back, coffee, break, lunch, colleagues, connection
+ echt, halt, eh, mal, doch = really, just, anyway, just, after all
< Moin, Bro! Du siehst heute so was von müde aus. = Morning, bro! You look so incredibly tired today.
> Ja, ich hab kaum gepennt. Wegen dem Umzug komm ich kaum zur Ruhe. = Yeah, I hardly slept. I hardly get any rest because of the move.
< Haha, kenn ich! Arbeitest du diese Woche im Büro oder von zu Hause? = Haha, know the feeling! Are you working in the office this week or from home?
> Entweder ich arbeite im Büro oder ich mache halbe Tage zu Hause. = Either I work in the office or I do half days at home.
< Klar. Homeoffice hat zwar Vorteile, aber man braucht halt viel Disziplin. = Sure. Working from home has its advantages, but you do need a lot of discipline.
> Stimmt. Dafür hat das Büro sowohl ein besseres Netzwerk als auch bessere Technik. = True. On the other hand the office has both a better network and better tech.
< Und man kann sich in der Pause einfach mal mit Leuten unterhalten. = And you can just have a quick chat with people during the break.
> Voll! Zu Hause fehlt mir oft Bewegung, das hat echt Einfluss auf die Laune. = Totally! I often don't get enough exercise at home, and that really affects my mood.
< Na dann, weder pennen noch weiter jammern — Kaffee holen! = Right then, no kipping and no more moaning — let's get coffee!
> Deal! Aber du zahlst heute. / Danke, du bist der Beste! = Deal! You're paying today, though.
r w11 | Entweder ich arbeite im Büro oder ich mache halbe Tage. = Either I work in the office or I do half days. ; Sowohl ein besseres Netzwerk als auch bessere Technik. = Both a better network and better tech. | Which means “neither coffee nor tea”? = weder Kaffee noch Tee / entweder Kaffee oder Tee / sowohl Kaffee als auch Tee | Two-part connectors link balanced ideas | Pair them up as fixed twins: entweder … oder (either … or), sowohl … als auch (both … and), weder … noch (neither … nor), zwar … aber (admittedly … but). In speech Lukas throws in Bro, so was von müde, pennen, and wegen dem Umzug (standard: wegen des Umzugs).
t Er spricht weder Deutsch noch Englisch. = He speaks neither German nor English.
t Wir fahren entweder heute oder morgen. = We're going either today or tomorrow.
t Sie mag sowohl Tee als auch Kaffee. = She likes both tea and coffee. | use sowohl
t Das Auto ist zwar alt, aber schnell. / Das Auto ist zwar alt, aber es ist schnell. = The car may be old, but it's fast. | use zwar
q Warum ist Tom heute so müde? = Wegen des Umzugs hat er kaum geschlafen / Er war die ganze Nacht im Büro / Die Technik war kaputt
q Was gefällt Tom am Büro besser? = Netzwerk, Technik und Bewegung / Dass man dort pennen kann / Dass es weniger Disziplin braucht
s Ein gutes Netzwerk ist sowohl für Arbeit als auch für Ideen wichtig. = A good network is important both for work and for ideas.
s Wir können uns entweder im Café oder im Park unterhalten. = We can chat either in the café or in the park.
s Ohne tägliche Bewegung bin ich abends so was von müde. = Without exercise every day I'm so incredibly tired in the evening.
s Das Wetter hat zwar Einfluss auf mich, aber ich gehe trotzdem raus. = The weather does affect me, but I go out anyway.
s Für Homeoffice braucht man weder ein riesiges Büro noch Luxus, sondern Disziplin. = To work from home you don't need a huge office or luxury, just discipline.
s Die Technik läuft jetzt sowohl im Büro als auch zu Hause gut. = The tech now works well both at the office and at home.
s Am Wochenende will ich einfach lange pennen und nichts tun. = At the weekend I just want to have a long lie-in and do nothing.
s Nach der langen Nacht war ich so was von müde! = After the long night I was so incredibly tired!
s Danke, Bro, dass du mir heute beim Schleppen hilfst! = Thanks, bro, for helping me carry stuff today!
s Ich brauche zwar noch mehr Disziplin, aber der Plan stimmt. = I do still need more discipline, but the plan is right.
s Weder die alte Technik noch das alte Netzwerk waren schnell genug. = Neither the old tech nor the old network was fast enough.
s Wir unterhalten uns später in der Pause mal darüber. = We'll have a chat about it later, in the break.

# 92 | Reading the rental contract | Frau Berg | f | At Frau Berg's small office table. Tom checks every clause of the rental contract before signing.
w e Regel | ~ | The same word as rule. Die Regel, plural die Regeln.
w s Recht | ~ | The same word as right (also: recht haben, to be right).
w s Gesetz | setzen = to set/place | What has been “set down”: law (das Gesetz).
w gelten | | Strong verb (es gilt): to be valid, to apply.
w betreffen | treffen = to hit/meet | To concern / affect (es betrifft).
w r Inhalt | halten = to hold | Literally “in-hold”: content(s).
w s Vertrauen | vertrauen = to trust | Trust between people. You have it: Vertrauen haben.
w r Haken | | Hook — and metaphorically “the catch” in a deal or contract!
+ des, der, wegen, trotz, während = of the (m/n), the / of the (f/pl), because of, despite, during
+ Mietvertrags, Gesetzes, Vertrauens, Inhalts, Hausordnung, Jahres, Kündigungsfrist, Klausel, Monat, Unterschrift = of the rental contract, of the law, of the trust, of the content, house rules, of the year, notice period, clause, month, signature
+ gilt, betrifft, unterschreiben, unterschreibe, prüfen, geprüft, ruhig = applies, concerns, to sign, sign (I), check, checked, calmly
< Hier ist der Mietvertrag. Nehmen Sie sich gern Zeit für die Prüfung des Inhalts. = Here's the rental contract. Take your time checking the contents.
> Vielen Dank. Welche Regel gilt eigentlich während der ersten drei Monate? = Thank you very much. Which rule actually applies during the first three months?
< Während des ersten Jahres gilt die normale Kündigungsfrist. = During the first year the normal notice period applies.
> Verstehe. Und das Gesetz steht über dem Vertrag, richtig? = I see. And the law stands above the contract, right?
< Selbstverständlich. Trotz der Hausordnung bleibt jedes Recht des Mieters gültig. = Of course. Despite the house rules, every right of the tenant remains valid.
> Gut. Gibt es da sonst noch einen Haken? = Good. Is there a catch anywhere?
< Nein, gar keinen! Dieser Absatz betrifft nur das Treppenhaus. = No, none at all! This paragraph only concerns the stairwell.
> Danke für das Vertrauen und die klare Erklärung des Gesetzes! = Thank you for your trust and for explaining the law so clearly!
< Sehr gern. Dann können wir wegen Ihres Umzugs schon bald die Schlüssel übergeben. = My pleasure. Then we can hand over the keys very soon for your move.
> Perfekt! Ich unterschreibe gleich hier. / Wo darf ich unterschreiben? = Perfect! I'll sign right here.
r c8 | die Prüfung des Inhalts = checking the contents ; während des ersten Jahres = during the first year ; trotz der Hausordnung = despite the house rules | “Because of the contract” in Genitive = wegen des Vertrags / wegen den Vertrag / wegen der Vertrag | Genitive: des + -(e)s, and der | To say “of” or after wegen, trotz, während, masculine and neuter take des + -(e)s (des Gesetzes, des Inhalts), while feminine and plural take der (der Regel). Formal writing and contracts use Genitive strictly; in casual street talk Germans often slip into dative (wegen dem Vertrag).
t Das ist das Auto meines Vaters. = That's my father's car. | without von
t Wegen des Regens bleiben wir hier. = We're staying here because of the rain.
t Trotz des Wetters gehen wir raus. = We're going out in spite of the weather.
t Am Ende des Tages bin ich müde. = At the end of the day I'm tired.
q Was bleibt trotz der Hausordnung gültig? = Jedes Recht des Mieters / Nur die hohe Miete / Die Reparatur im Keller
q Worauf bezieht sich der letzte Absatz? = Nur auf das Treppenhaus / Auf den Urlaub / Auf das Internet
s Die neue Regel gilt ab dem Ersten des nächsten Monats. = The new rule applies from the first of next month.
s Wegen des neuen Gesetzes müssen wir einen Absatz ändern. = Because of the new law we have to change one paragraph.
s Jeder Mieter hat ein Recht auf eine ruhige Nacht. = Every tenant has a right to a quiet night.
s Trotz der langen Diskussion gilt dieser Vertrag noch immer. = Despite the long discussion this contract still applies.
s Dieser Punkt betrifft den Preis der Wohnung und des Kellers. = This point concerns the price of the flat and the cellar.
s Den Inhalt des Vertrags sollten wir zuerst genau lesen. = We should read the contents of the contract closely first.
s Das Vertrauen des Teams ist für mich sehr wichtig. = The team's trust is very important to me.
s Wenn etwas zu gut klingt, suche ich immer erst den Haken. = If something sounds too good, I always look for the catch first.
s Während des langen Gesprächs hatten wir keinen einzigen Streit. = During the long conversation we didn't have a single argument.
s Das Vertrauen der Nachbarn ist uns wichtiger als jede Regel. = Our neighbours' trust matters more to us than any rule.
s Die Frage betrifft das Recht des Mieters auf Ruhe. = The question concerns the tenant's right to peace and quiet.
s Bei einem guten Mietvertrag gibt es keinen versteckten Haken. = With a good rental contract there's no hidden catch.

# 93 | Bike service and stress | Ben | m | Outside the bike shop. Tom meets his friend Ben after picking up his bike with a brand-new tyre.
w r Reifen | | Tyre — der Reifen, plural die Reifen.
w s Geräusch | rauschen = to rustle/roar | Ge- noun (usually das): noise, sound.
w r Schraubenzieher | schrauben = to screw, ziehen = to pull | Literally “screw-puller”: screwdriver.
w e Zange | | Pliers, tongs — die Zange, plural die Zangen.
w r Motor | ~ | Exact cognate: der Motor (engines, e-bikes!).
w dauernd | dauern = to last | Constantly, all the time.
w verdammt | | Mild-to-medium curse: damn, darn, damn it!
w klauen | | Casual verb for stehlen (to nick, pinch, steal).
w r Typ | ~ | Colloquial for guy, bloke, type (der Typ).
+ lassen, lasse, lässt, ließ, reparieren, wechseln, stehen, liegen = let/have done, let, lets, left, to repair, to change, stand, lie
+ Werkstatt, Fahrrad, Licht, Bremsen, platt, Ding, Kette, Straße, durchatmen, Werkbank, testen = workshop, bike, light, brakes, flat, thing, chain, street, catch one's breath, workbench, test
+ geklaut, repariert, macht, halt, eh, echt, doch = nicked, repaired, makes, just, anyway, really, after all
< Na, hast du dein Fahrrad endlich zurück? = So, have you finally got your bike back?
> Ja, ich hab den Reifen wechseln lassen. Der war dauernd platt! = Yes, I had the tyre changed. It kept going flat!
< Und was war das für ein komisches Geräusch an der Kette? = And what was that funny noise from the chain?
> Verdammt, ich weiß es nicht. Aber der Typ in der Werkstatt hat's sofort gehört. = Damn, I don't know. But the guy in the workshop heard it right away.
< Hat er das Rad mit Schraubenzieher und Zange wieder fit gemacht? = Did he fix it up with a screwdriver and pliers?
> Klar! Und mein Licht? Das hat gestern noch jemand geklaut! = Sure! And my light? Someone nicked it yesterday!
< Ach nein! Man kann hier echt nichts draußen stehen lassen! = Oh no! You really can't leave anything outside round here!
> Lass mich erst mal durchatmen. Nächstes Mal lass ich die Bremsen auch gleich prüfen. = Let me catch my breath first. Next time I'll have the brakes checked too.
< Oder du holst dir ein Rad mit Motor — kein Stress mehr! = Or get yourself a bike with a motor — no more stress!
> Haha, lass gut sein! Mein altes Rad reicht mir noch. = Haha, forget it! My old bike's still good enough for me.
r v9 | Ich hab den Reifen wechseln lassen. = I had the tyre changed. ; Man kann nichts draußen stehen lassen. = You can't leave anything outside. | Which means “I'm having my bike repaired”? = Ich lasse mein Fahrrad reparieren. / Ich lasse mein Fahrrad repariert. / Ich mache mein Fahrrad lassen. | lassen: let, leave, or have done | Pair lassen with a plain infinitive at the end (no zu!): to allow (lass mich mal), to leave behind (stehen lassen), or to have someone do it (den Reifen wechseln lassen). Notice how Tom says geklaut and Typ; a police report would say gestohlen and der Mitarbeiter.
t Ich lasse mein Auto waschen. = I'm having my car washed.
t Lass mich schlafen! = Let me sleep! | to a friend
t Er hat seinen Hut hier liegen lassen. / Er hat seinen Hut hier liegen gelassen. = He left his hat lying here.
t Sie lässt sich die Haare schneiden. = She's having her hair cut.
q Was ließ Tom in der Werkstatt machen? = Den Reifen wechseln / Einen Motor einbauen / Den Schraubenzieher kaufen
q Was wurde gestern geklaut? = Toms Licht / Toms Reifen / Die Zange
s Ich muss morgen endlich den alten Reifen wechseln lassen. = I really must get the old tyre changed tomorrow.
s Mein Fahrrad macht beim Fahren dauernd so ein seltsames Geräusch. = My bike keeps making such a strange noise when I ride it.
s Gibst du mir mal den Schraubenzieher von der Werkbank? = Will you pass me the screwdriver from the workbench?
s Ohne eine gute Zange kriegen wir den Draht nicht fest. = Without good pliers we won't get the wire tight.
s Ein Rad mit Motor würde mir viel Zeit sparen. = A bike with a motor would save me a lot of time.
s Es nervt echt, dass mein Licht dauernd kaputt geht. = It's really annoying that my light keeps breaking.
s Verdammt, ich hab meinen Schlüssel im Büro liegen lassen! = Damn, I've left my key at the office!
s Wer will schon so ein altes Fahrrad klauen? = Who'd even want to nick such an old bike?
s Der Typ im Laden lässt mich die neue Kette kurz testen. = The guy in the shop is letting me try out the new chain.
s Ich lasse mein Rad heute Nacht lieber nicht draußen stehen. = I'd rather not leave my bike outside tonight.
s Lass dich von dem kleinen Geräusch nicht verrückt machen! = Don't let that little noise drive you crazy!
s Er hat das Kabel mit der Zange wieder gerade gebogen. = He bent the cable straight again with the pliers.

# 94 | Returning a borrowed book | Anna | f | Outside Anna's door. Tom drops off a borrowed novel and a card game before moving out.
w r Roman | | Novel — der Roman, plural die Romane.
w s Kartenspiel | e Karte = card, s Spiel = game | Compound noun takes the last noun's gender: das Spiel -> das Kartenspiel.
w s Brettspiel | s Brett = board, s Spiel = game | Same rule: das Brettspiel!
w sich entschuldigen | e Schuld = guilt/blame | Literally “to un-blame oneself”: to apologise.
w vertrauen | | Takes dative! Ich vertraue dir.
w e Nachricht | | Message or (plural) news.
w e Ehrenfrau | e Ehre = honour, e Frau = woman | Fun modern slang: “absolute legend!”
w sag's keinem weiter | sag's = say it, keinem = to no one, weiter = further | Idiom: “don't tell anyone!”
w wer ist dabei? | dabei = along/there | Friendly invite: “who's in?”
+ mir, dir, ihm, ihr, uns, euch, es, ihn, sie = to me, to you, to him, to her, to us, to you all, it, him, her/them
+ gebe, gibst, gibt, geliehen, zurückgeben, zurück, brachte, bringe, schicke, geschickt, entschuldige, maile = give, give, gives, lent, return, back, brought, bring, send, sent, apologise, email
+ Abend, Spieleabend, Umzug, Wochenende, Wohnung, Kaffee, Kuchen, Überraschung, Geheimnis = evening, games night, move, weekend, flat, coffee, cake, surprise, secret
+ total, halt, mal, echt, noch = totally, just, just, really, still
> Hey, Anna! Ich hab deine Sachen dabei. Ich gebe dir den Roman gleich zurück. = Hey, Anna! I've got your things with me. I'll give you the novel back right away.
< Oh danke! Ich hab mich schon gefragt, wann du ihn mir gibst. = Oh thanks! I was wondering when you'd give it back to me.
> Ich muss mich echt entschuldigen — ich wollte dir auch das Kartenspiel früher bringen! = I really have to apologise — I wanted to bring you the card game earlier too!
< Halb so wild! Ich vertrau dir doch, du bist schließlich zuverlässig. = No big deal! I trust you, you know. You're always reliable.
> Und das Brettspiel? Ich geb's dir morgen, okay? / Und das Brettspiel? Ich gebe es dir morgen, okay? = And the board game? I'll give it to you tomorrow, okay?
< Nein, behalt es noch bis Samstag! Wir machen einen Spieleabend — wer ist dabei? = No, keep it until Saturday! We're having a games night — who's in?
> Nora und ich kommen gern! Ich schick dir noch eine Nachricht. = Nora and I would love to come! I'll send you a message later.
< Super! Du bringst dann das Brettspiel mit, und ich back uns einen Kuchen! = Great! You bring the board game, and I'll bake us a cake!
> Du bist echt eine Ehrenfrau! Ach, und sag's keinem weiter: Wir haben schon einen Mietvertrag! = You're a real legend! Oh, and don't tell anyone: we've already got a rental contract!
< Wie cool! Ich verrat es keinem. Und am Samstag feiern wir das! = How cool! I won't tell a soul. And on Saturday we'll celebrate!
r c15 | Ich gebe dir den Roman zurück. = I'll give you the novel back. ; Wann du ihn mir gibst. = When you give it to me. ; Ich geb's dir. = I'll give it to you. | Put both pronouns in the right order: “I give it to you” = Ich gebe es dir. / Ich gebe dir es. / Ich es gebe dir. | Two objects: which comes first? | Two nouns? Dative (person) goes first: Ich gebe dem Nachbarn den Roman. Both pronouns? Flip it — accusative (thing) goes first: Ich gebe ihn dir / Ich gebe es dir! Spoken German also shortens ich vertraue to ich vertrau and ich gebe es to ich geb's; in writing keep ich gebe es dir.
t Ich gebe meinem Bruder das Buch. = I'm giving my brother the book.
t Kannst du es mir zeigen? = Can you show it to me?
t Ich bringe ihn dir morgen. / Ich bringe ihn dir morgen vorbei. = I'll bring it to you tomorrow. | it is the key
t Er schenkt sie seiner Mutter. = He's giving them to his mother. | they are flowers
q Warum muss sich Tom entschuldigen? = Weil er das Kartenspiel spät zurückbringt / Weil der Roman kaputt ist / Weil er nicht kommen kann
q Was soll Anna keinem weitersagen? = Dass Tom und Nora einen Mietvertrag haben / Dass es Kuchen gibt / Dass ein Brettspiel fehlt
s Ich gebe meiner Schwester morgen den neuen Roman zurück. = I'll give my sister the new novel back tomorrow.
s Gibst du mir bitte das Kartenspiel? Ich brauche es heute Abend. = Will you please give me the card game? I need it tonight.
s Er leiht seinem Freund das Brettspiel und bringt es ihm abends vorbei. = He lends his friend the board game and brings it over to him in the evening.
s Ich möchte mich noch einmal ehrlich für den Fehler entschuldigen. = I'd like to sincerely apologise once more for the mistake.
s Ich vertraue dir, also gebe ich dir gern den Schlüssel. = I trust you, so I'm happy to give you the key.
s Hast du mir die Nachricht geschickt? Ja, ich schicke sie dir gleich. = Did you send me the message? Yes, I'll send it to you right away.
s Danke, Anna, du bist wirklich eine Ehrenfrau! = Thanks, Anna, you're a real legend!
s Wir ziehen schon bald um, aber sag's keinem weiter! = We're moving soon, but don't tell anyone!
s Wir planen für Freitag einen Abend mit Spielen — wer ist dabei? = We're planning an evening of games for Friday — who's in?
s Sie hat ihrem Bruder den Roman geliehen, und er hat ihn ihr zurückgegeben. = She lent her brother the novel, and he gave it back to her.
s Ich bringe dem Team die Liste, bevor ich sie dir maile. = I'll bring the team the list before I email it to you.
s Kannst du mir das Brettspiel kurz holen? = Can you quickly fetch me the board game?

# 95 | Missed appointment | Dr. Richter | m | At the doctor's. Tom politely explains to Dr. Richter why he missed his last check-up during the move.
w e Ursache | e Ur- = original, e Sache = thing | Literally the “original thing”: root cause.
w e Folge | folgen = to follow | What follows after something: consequence.
w nötig | e Not = need | Necessary, needed.
w schaffen | | Very versatile: to manage, make it, pull off!
w erreichen | reichen = to reach/be enough | To reach (a person, place, goal).
w brennen | | Mixed verb! brennen -> brannte -> gebrannt (to burn).
w total verrückt | total = totally, verrückt = crazy | Everyday expression: totally crazy / hectic.
w echt nett | echt = really, nett = nice | Warm, everyday thanks (“really kind”).
+ kannte, dachte, brachte, wusste, nannte, brannte = knew, thought, brought, knew, named, was burning
+ gekannt, gedacht, gebracht, gewusst, genannt, gebrannt = known, thought, brought, known, named, burned
+ Praxis, Termin, Stress, Rezept, Telefon, Untersuchung, Woche, Tage, Zeit, Stimme, Hals, Verständnis, Dr, Formular = practice, appointment, stress, prescription, phone, check-up, week, days, time, voice, throat, understanding, Dr., form
+ geschafft, erreicht, versäumt, angerufen, leider, gestern, wirklich, hektisch = managed, reached, missed, called, sadly, yesterday, really, hectic
< Guten Tag, Herr Miller. Letzten Dienstag hatten wir eigentlich einen Termin. = Good afternoon, Mr Miller. We actually had an appointment last Tuesday.
> Es tut mir sehr leid, Herr Dr. Richter. Ich dachte, der Termin wäre am Mittwoch. = I'm very sorry, Dr. Richter. I thought the appointment was on Wednesday.
< Ach so! Das kannte ich von Ihnen bisher gar nicht. Was war denn die Ursache? = I see! That's not like you at all. What was the reason?
> Die ganze Woche war total verrückt wegen des Umzugs. Ich hab's einfach nicht geschafft. = The whole week was totally crazy because of the move. I just didn't manage it.
< Haben Sie versucht, die Praxis zu erreichen? = Did you try to reach the practice?
> Ja, am Mittwoch brachte ich noch das Formular vorbei, aber mein Hals brannte plötzlich. = Yes, I dropped the form off on Wednesday, but suddenly my throat was burning.
< Ich wusste gar nicht, dass es Ihnen so schlecht ging. Hatte das schlimme Folgen? = I had no idea you were feeling so bad. Were there any bad after-effects?
> Zum Glück nicht. Aber eine kurze Untersuchung wäre heute wirklich nötig. = Luckily not. But I really do need a quick check-up today.
< Natürlich. Meine Kollegin nannte vorhin schon Ihren Namen. Ich schaue mir das sofort an. = Of course. My colleague mentioned your name earlier. I'll take a look right away.
> Vielen Dank für Ihr Verständnis — das ist echt nett! / Danke, das ist sehr nett von Ihnen. = Thank you for being so understanding — that's really kind!
r t5 | Ich dachte, der Termin wäre am Mittwoch. = I thought the appointment was on Wednesday. ; Das kannte ich noch nicht. = I didn't know that before. ; Mein Hals brannte. = My throat was burning. ; Ich wusste es nicht. = I didn't know it. | Past tense of “bring” (mixed verb) = brachte / bringte / brengte | Mixed verbs: vowel change + -te | A small VIP group mixes strong and weak rules: the vowel shifts AND you still add -te! Remember: kennen/kannte, denken/dachte, bringen/brachte, wissen/wusste, nennen/nannte, brennen/brannte. With Dr. Richter you use Sie and wäre nötig. Even so, total verrückt and echt nett sound warm, not rude.
t Das wusste ich nicht. / Das habe ich nicht gewusst. = I didn't know that.
t Sie brachte uns einen Kuchen. / Sie hat uns einen Kuchen gebracht. = She brought us a cake.
t Ich dachte, du bist krank. / Ich dachte, du wärst krank. / Ich dachte, dass du krank bist. = I thought you were ill.
t Kannten Sie meinen Vater? / Haben Sie meinen Vater gekannt? = Did you know my father? | to a stranger
q Warum hat Tom den Termin verpasst? = Er dachte, der Termin wäre am Mittwoch, und die Woche war hektisch / Er hatte keine Lust / Er wusste nicht, wo die Praxis ist
q Was war bei Tom außerdem los? = Sein Hals brannte / Sein Arm tat weh / Sein Fahrrad war weg
s Die Ursache des Problems haben wir gestern endlich gefunden. = Yesterday we finally found the cause of the problem.
s Als Folge der Verspätung mussten wir eine Stunde warten. = Because of the delay we had to wait an hour.
s Ist heute noch eine zweite Untersuchung nötig? = Is a second check-up needed today?
s Ich wusste nicht, ob wir den Zug noch schaffen. = I didn't know whether we'd still make the train.
s Wir haben versucht, Sie den ganzen Tag zu erreichen. = We tried to reach you all day.
s Die Sonne brannte gestern stark, als wir nach Hause gingen. = The sun was burning down yesterday when we walked home.
s Die letzten drei Tage waren einfach total verrückt! = The last three days were just totally crazy!
s Danke, dass Sie das so schnell prüfen — das ist echt nett. = Thanks for checking that so quickly — that's really nice.
s Ich dachte, du kennst die neue Nummer der Praxis schon. = I thought you already knew the practice's new number.
s Sie brachte alle Unterlagen mit, die wir für das Gespräch brauchten. = She brought along all the documents we needed for the meeting.
s Er nannte sofort die Ursache für den Fehler. = He named the cause of the mistake straight away.
s Ich habe es leider nicht geschafft, rechtzeitig anzurufen. = Unfortunately I didn't manage to call in time.

# 96 | Keys locked inside | Nora | f | Late at night outside the old flat door in the cold. Tom has just realised that his keys are still inside.
w r Ärger | | Trouble, annoyance — from arg (bad).
w e Geduld | dulden = endure | Patience: literally enduring quietly.
w e Lösung | lösen = solve | Solution: loosening a knot.
w e Erleichterung | leicht = light, easy | Relief: a heavy weight becoming light.
w bloß | | Merely, just — often adds urgency in questions (where on earth...?).
w sich entspannen | spannen = stretch | To relax: un-stretch the tension.
w todmüde | Tod = death, müde = tired | Casual booster: dead tired.
w saukalt | Sau = sow, kalt = cold | Casual booster: freezing cold.
w das nervt | nerven = get on nerves | Everyday moan: that's annoying!
+ Gedächtnis, Hausschlüssel, hingelegt = memory, house key, put down
+ hatte, hatten, hätte, war = had, had (we), had (I only thought so), was
+ ausgesperrt, zugemacht, eingesteckt = locked out, shut, put in my pocket
+ Jackentasche, Ersatzschlüssel, Schlüsseldienst = jacket pocket, spare key, locksmith
+ eingeschlafen, geklingelt, rübergekommen = fallen asleep, rang the bell, came over
+ Küchentisch, Nachbar, ruhig, sofort, Gott sei Dank = kitchen table, neighbour, calm, immediately, thank goodness
+ angekommen, gemerkt, gesucht, gefroren, vergessen = arrived, noticed, looked for, froze, forgot
+ geärgert, tief, durchgeatmet, endlich, geöffnet = annoyed, deep, breathed deeply, finally, opened
+ Stress, Tür, Flur, Wohnung, kalt, spät, klar = stress, door, hallway, flat, cold, late, of course
< Tom, bitte sag nicht, dass wir uns ausgesperrt haben. Es ist saukalt hier! = Tom, please don't say we've locked ourselves out. It's freezing out here!
> Tut mir leid! Ich dachte, ich hätte den Schlüssel eingesteckt. = I'm sorry! I thought I'd put the key in my pocket.
< Das nervt! Nachdem du die Tür zugemacht hattest, hast du noch gelacht. = That's annoying! After you'd shut the door, you even laughed.
> Echt? Wo hab ich bloß meinen Kopf? Ich bin einfach todmüde! / Echt? Wo habe ich bloß meinen Kopf? Ich bin einfach todmüde! = Really? Where on earth is my head? I'm just dead tired!
< Okay, kein Ärger jetzt. Wir brauchen Geduld und eine gute Lösung. = Okay, no arguing now. We need patience and a good solution.
> Stimmt. Ich hatte den Ersatzschlüssel doch bei Ben gelassen! = That's right. I'd left the spare key with Ben!
< Gott sei Dank! Was für eine Erleichterung! Aber der schläft doch sicher schon! = Thank goodness! What a relief! But he's surely asleep by now!
> Nein, er hat gerade noch geschrieben. Wir können uns gleich entspannen! = No, he's only just texted. We can relax in a minute!
< Ruf ihn sofort an, bevor ich hier festfriere! = Call him right now, before I freeze to the spot!
> Mach ich schon. Danach trinken wir erst mal heißen Tee. = On it. And after that we're having hot tea.
r t7 | Nachdem wir die Tür zugemacht hatten, merkte ich es. = After we'd shut the door, I noticed it. ; Als wir ankamen, war Ben schon eingeschlafen. = When we arrived, Ben had already fallen asleep. | Which form marks the earlier past event after nachdem? = hatte/war + Partizip II / habe/bin + Partizip II / wird + Infinitiv | Pluperfect: the past before the past | Use hatte or war plus the past participle for the action that happened earlier: ich hatte den Schlüssel vergessen. In casual spoken German people often shorten this to Perfekt and add schon, while standard German and writing keep the pluperfect sharp, especially after nachdem.
t Ich hatte meinen Schlüssel vergessen. = I had forgotten my key.
t Der Zug war schon abgefahren. / Der Zug war schon weggefahren. = The train had already left.
t Nachdem er gegessen hatte, schlief er ein. / Nachdem er gegessen hatte, ist er eingeschlafen. = After he had eaten, he fell asleep.
t Sie war noch nie in Berlin gewesen. / Sie war nie in Berlin gewesen. = She had never been to Berlin.
+ abgefahren = departed
q Warum ist Nora zuerst gestresst? = Sie haben sich ausgesperrt und es ist saukalt / Der Tee ist leer / Ben ist im Urlaub
q Wer hatte den Ersatzschlüssel? = Ben / Der Schlüsseldienst / Nora
s Nach der langen Fahrt war ich todmüde. = After the long drive I was dead tired.
s Im Januar ist es morgens saukalt. = In January it's freezing cold in the mornings.
s Der Bus hat schon wieder Verspätung, das nervt! = The bus is late again, that's annoying!
s Zum Glück gab es am Ende keinen großen Ärger. = Luckily there wasn't much trouble in the end.
s Mit etwas Geduld finden wir eine gute Lösung. = With a little patience we'll find a good solution.
s Nach dem Streit hatten beide endlich eine Lösung gefunden. = After the argument they had both finally found a solution.
s Was für eine Erleichterung, dass du den Ausweis gefunden hast! = What a relief that you found the ID card!
s Wo habe ich bloß meinen Hausschlüssel hingelegt? = Where on earth did I put my house key?
s Am Wochenende möchte ich mich einfach auf dem Sofa entspannen. = At the weekend I just want to relax on the sofa.
s Nachdem wir die Tür geöffnet hatten, konnten wir uns entspannen. = After we'd opened the door, we could relax.
s Ich hatte den Ärger vom Tag längst vergessen. = I'd long since forgotten the day's trouble.
s Bitte hab noch einen Moment Geduld mit mir. = Please bear with me a moment longer.

# 97 | Workplace misunderstanding | Frau Weber | f | In Frau Weber's bright office. Tom clarifies a mix-up over a translated report and a client assignment.
w e Sitzung | sitzen = sit | A meeting: literally a sitting together.
w e Präsentation | ~ | Presentation — -tion nouns are always die.
w s Protokoll | ~ | Minutes or official record of a meeting.
w r Auftrag | auftragen = assign | Order or assignment given to someone.
w r Vorgesetzte | vorsetzen = place ahead | Your boss or manager. It takes adjective endings: der Vorgesetzte, mein Vorgesetzter.
w endgültig | Ende = end, gültig = valid | Final, definitive.
w vielen Dank für Ihre Nachricht | | Standard polite email opener: thank you for your message.
w könnten Sie mich zurückrufen? | | Polite callback request using Konjunktiv II.
w r Tippfehler | tippen = type, Fehler = mistake | Typo: a slip while typing.
+ maile, Änderungen, Unklarheiten = email, changes, uncertainties
+ übersetzt, übersetzen, setzt über, übersetze = translated, translate, ferries across, translate
+ wiederholt, wiederhole, holt wieder, wiederholen = repeated, repeat, fetches back, repeat
+ umfahren, fährt um, umfährt, überlegt, überlegen = drive around, knocks over, drives around, considers, think over
+ Fassung, Bericht, Abteilung, Fähre, Insel, Datei, Entwurf = version, report, department, ferry, island, file, draft
+ geändert, verschickt, besprochen, geprüft, korrigiert, freigegeben = changed, sent out, discussed, checked, corrected, approved
+ leider, gestern, außerdem, natürlich, bereits, allerdings, sofort = unfortunately, yesterday, moreover, of course, already, however, immediately
+ Missverständnis, Schild, Fahrer, Kunde, Team, Büro, Mail = misunderstanding, sign, driver, client, team, office, email
< Guten Morgen, Herr Miller. Vielen Dank für Ihre Nachricht von gestern. = Good morning, Mr Miller. Thank you for your message from yesterday.
> Guten Morgen, Frau Weber. Ich wollte das Missverständnis kurz klären. = Good morning, Frau Weber. I just wanted to clear up the misunderstanding.
< Der Vorgesetzte hat nach dem Auftrag gefragt. Haben Sie den Bericht schon übersetzt? = The manager asked about the assignment. Have you translated the report yet?
> Ja, ich übersetze gerade die letzte Seite der Präsentation. = Yes, I'm just translating the last page of the presentation.
< Gut, aber ich habe im Protokoll noch einen Tippfehler entdeckt. = Good. But I found another typo in the minutes.
> Danke für den Hinweis! Ich korrigiere ihn sofort und wiederhole die Prüfung. = Thanks for letting me know! I'll correct it right away and check again.
< Können wir die endgültige Fassung in der Sitzung um vier besprechen? = Can we discuss the final version in the meeting at four?
> Sehr gern. Ich schicke Ihnen das Protokoll vor der Sitzung zu. / Ich maile es Ihnen vorher. = Of course. I'll send you the minutes before the meeting.
< Perfekt. Falls noch Fragen offen sind, könnten Sie mich zurückrufen? = Perfect. If there are any questions left, could you call me back?
> Natürlich, ich melde mich dann sofort bei Ihnen. = Of course, I'll get back to you right away.
r v7 | Ich übersetze den Bericht. = I'm translating the report. ; Die Fähre setzt die Gäste über. = The ferry carries the guests across. | Which verb splits into two pieces? = Die Fähre setzt über (literal) / Ich übersetze (figurative) / Ich wiederhole (repeat) | Dual prefixes: literal splits, figurative stays glued | Four prefixes (über-, unter-, um-, durch-) plus wieder- can work both ways. Literal physical motion splits and stresses the prefix: über·setzen (ferry over), um·fahren (knock over). Figurative meaning stays glued with no ge- in the past: übersetzen (translate), umfahren (bypass), wiederholen (repeat). In spoken German listen to the stress: UM-fahren is bad news for a street sign!
t Ich wiederhole die Frage. = I'll repeat the question.
t Er hat den Brief übersetzt. = He translated the letter.
t Die Sonne geht unter. = The sun is going down.
t Er hat das Schild umgefahren. = He knocked the sign down with his car.
q Was will Frau Weber um vier Uhr besprechen? = Die endgültige Fassung / Den Urlaub / Ein neues Büro
q Was hat Frau Weber im Protokoll gefunden? = Einen Tippfehler / Einen alten Schlüssel / Den Vorgesetzten
s Vielen Dank für Ihre Nachricht, ich antworte Ihnen bis Freitag. = Thank you for your message. I'll reply by Friday.
s Die Sitzung beginnt pünktlich um neun Uhr im dritten Stock. = The meeting starts on time at nine o'clock on the third floor.
s Ihre Präsentation war sehr klar und gut vorbereitet. = Your presentation was very clear and well prepared.
s Wer schreibt heute das Protokoll für die Abteilung? = Who's writing the minutes for the department today?
s Wir haben einen neuen Auftrag von einem Kunden aus Wien bekommen. = We've got a new order from a client in Vienna.
s Der Vorgesetzte hat die Änderungen schon gestern geprüft. = The manager already checked the changes yesterday.
s Ist das die endgültige Fassung oder nur ein Entwurf? = Is that the final version or only a draft?
s Falls es noch Unklarheiten gibt, könnten Sie mich zurückrufen? = If anything is still unclear, could you call me back?
s Auf der ersten Seite steht leider ein kleiner Tippfehler. = Unfortunately there's a small typo on the first page.
s Die Fähre setzt die Autos sicher über den Fluss. = The ferry carries the cars safely across the river.
s Er hat das kleine Schild beim Parken fast umgefahren. = He almost knocked over the small sign while parking.
s Ich muss den letzten Satz noch einmal laut wiederholen. = I have to repeat the last sentence out loud once more.

# 98 | Venting after a rough commute | Ben | m | At the kitchen table with two mugs of tea. Ben just arrived soaked after a chaotic commute.
w r Lärm | | Noise, racket.
w verhindern | Hindernis = obstacle | Inseparable ver- + prevent.
w vermeiden | meiden = shun | Inseparable ver- + avoid.
w e Geschwindigkeit | geschwind = swift | Speed: how swiftly something moves.
w hupen | ~ | Sounds like what a horn does: to honk.
w e Bremse | bremsen = to brake | Brake: what you press to stop.
w ausrasten | Rast = rest | Casual: snap out of your rest, lose it.
w motzen | | Casual: to grumble or moan endlessly.
w e Karre | ~ | Casual: old car, banger, cart (like English car/cart).
+ Hölle, reduzieren = hell, reduce
+ Baustelle, Fahrradweg, Pfütze, Regen, Ampel, Verkehr, Schirm = roadworks, cycle lane, puddle, rain, traffic light, traffic, umbrella
+ nass, wütend, gefährlich, laut, plötzlich, echt, total, halt = wet, angry, dangerous, loud, suddenly, really, totally, just
+ verloren, zerbrochen, entdeckt, besucht, zerstört, gebremst, gehupt = lost, shattered, discovered, visited, destroyed, braked, honked
+ ausgerastet, gemotzt, verhindert, vermieden, passiert, überholt = freaked out, grumbled, prevented, avoided, happened, overtook
+ Unfall, Fahrer, Lkw, Bus, Zug, U-Bahn, Strecke, Morgen = accident, driver, lorry, bus, train, underground, route, morning
+ voll, ruhig, knapp, dichten, nervig, klitschnass = full, calm, close, heavy (thick), annoying, soaking wet
< Mann, dieser Morgen war echt die Hölle. Ich bin fast ausgerastet! = Man, this morning was absolute hell. I almost lost it!
> Oh je, setz dich erst mal. Was ist denn passiert? = Oh dear, sit down first. What happened?
< Ein Typ in einer alten Karre hat mich total knapp überholt! = A guy in an old banger overtook me way too close!
> Bei der Geschwindigkeit? Das geht ja gar nicht! / Voll gefährlich! = At that speed? That's totally unacceptable!
< Und dann hat er auch noch wie verrückt gehupt, voll der Lärm. = And then he honked like crazy too, what a racket.
> Zum Glück hat deine Bremse funktioniert und einen Unfall verhindert. = Luckily your brake worked and prevented an accident.
< Ja, aber ich konnte die riesige Pfütze nicht vermeiden. Ich bin klitschnass! = Yes, but I couldn't avoid the huge puddle. I'm soaking wet!
> Typisch du, wieder nur am Motzen. Komm, ich mach dir Tee. = Typical, grumbling again. Come on, I'll make you tea.
< Danke, ich weiß, ich motze halt gern. Hast du Socken für mich? = Thanks, I know, I just like to grumble. Have you got some socks for me?
> Klar, bedien dich einfach im Flur. = Sure, just help yourself in the hallway.
r b3 | Meine Bremse hat den Unfall verhindert. = My brake prevented the accident. ; Die Pfütze war nicht zu vermeiden. = The puddle could not be avoided. | Which prefix usually means broken into pieces? = zer- (zerbrechen) / ent- (entdecken) / be- (besuchen) | Inseparable prefixes: ver-, zer-, ent-, be- | These four prefixes never split off and never take ge- in the past participle (verhindert, never geverhindert). ver- shows something going wrong or away (verlieren), zer- means to pieces (zerreißen), ent- removes or uncovers (entdecken), and be- aims the verb directly at an object (besuchen). Casual ausrasten is different: aus- does split off, so it takes ge- (ausgerastet).
t Wir haben ein neues Café entdeckt. = We've discovered a new café.
t Das Glas ist zerbrochen. = The glass has broken.
t Hast du Lena besucht? = Did you visit Lena?
t Ich habe das Spiel verloren. = I lost the game.
q Warum ist Ben fast ausgerastet? = Ein Autofahrer hat ihn knapp überholt und gehupt / Er hat seinen Zug verpasst / Seine Jacke ist weg
q Was konnte Ben leider nicht vermeiden? = Eine riesige Pfütze / Einen Unfall / Eine Baustelle
s Der Lärm auf der Straße hat mich heute früh geweckt. = The noise on the street woke me up early today.
s Eine gute Bremse kann oft einen schweren Unfall verhindern. = A good brake can often prevent a serious accident.
s Morgens versuche ich, den dichten Verkehr zu vermeiden. = In the mornings I try to avoid the heavy traffic.
s Bei diesem Regen musst du die Geschwindigkeit reduzieren. = In this rain you have to reduce your speed.
s Die Fahrer hinter mir hupen sofort, wenn die Ampel grün wird. = The drivers behind me honk the moment the light turns green.
s Die hintere Bremse an meinem Rad macht seltsame Geräusche. = The rear brake on my bike is making strange noises.
s Mein Chef ist gestern wegen eines kleinen Fehlers fast ausgerastet. = My boss almost lost it yesterday over a small mistake.
s Hör auf zu motzen, in zehn Minuten sind wir da! = Stop grumbling, we'll be there in ten minutes!
s Seine alte Karre springt im Winter manchmal gar nicht an. = His old banger sometimes doesn't start at all in winter.
s Ich habe gestern mein Ticket verloren und den Schirm zerbrochen. = Yesterday I lost my ticket and broke my umbrella.
s Mit dem Rad vermeide ich den Lärm der großen Straßen. = By bike I avoid the noise of the big roads.
s Im Sommer entdecken wir gern ruhige Wege außerhalb der Stadt. = In summer we like discovering quiet paths outside the city.

# 99 | Moving boxes into the flat | Lukas | m | Moving day on the stairwell of Tom and Nora's new flat. Lukas helps carry boxes up from the car.
w r Kofferraum | Koffer = suitcase, Raum = room | Car boot: suitcase space.
w s Klebeband | kleben = glue, Band = tape | Sticky tape.
w falten | ~ | To fold.
w rollen | ~ | To roll.
w wickeln | | To wrap up (think wicker twisting).
w binden | ~ | To tie, bind.
w r Kasten | | Casual/everyday crate or box (plural Kästen).
w r Kram | | Casual: odds and ends, clutter.
w s Zeug | | Casual: stuff, things (always singular das).
+ drüben, Kartons, Taxi = over there, boxes, taxi
+ rein, raus, rüber, runter, hoch = in, out, over, down, up
+ hinein, hinaus, hinüber, herunter = into, out of, over to, down towards
+ Karton, Teppich, Gläser, Zeitungspapier, Schnur, Kabel, Decke, Sofa, Flur = box, rug, glasses, newspaper, string, cable, blanket, sofa, hallway
+ Treppe, Keller, Wohnung, Ecke, Balkon, Seite, Auto, schwer, fertig = stairs, cellar, flat, corner, balcony, side, car, heavy, finished
+ gefaltet, gerollt, gewickelt, gebunden, getragen, gestellt, geholt = folded, rolled, wrapped, tied, carried, placed, fetched
+ mal, doch, bloß, noch, gleich, schon, direkt, zusammen = just, really, just, still, soon, already, directly, together
< Wo sollen wir den ganzen Kram eigentlich hinstellen? = Where are we actually supposed to put all this stuff?
> Trag den Kasten erst mal rein in den Flur! / Trag ihn erst mal hinein! = Carry the crate into the hallway first!
< Okay, mach ich. Im Kofferraum liegt aber noch mega viel Zeug. = Okay, will do. There's still tons of stuff in the boot though.
> Komm mal kurz raus! Wir wickeln die Gläser erst in Papier ein. = Come outside for a sec! Let's wrap the glasses in paper first.
< Gute Idee. Soll ich den großen Teppich hier einfach rollen? = Good idea. Should I just roll the big rug here?
> Ja, und bind bitte die Schnur fest drum. Wo ist das Klebeband? = Yes, and please tie the string tightly around it. Where is the sticky tape?
< Da drüben auf dem Tisch. Und die leeren Kartons? = Over there on the table. And the empty boxes?
> Die falten wir flach und bringen sie nachher rüber in den Keller. = We'll fold them flat and take them over to the cellar later.
< Alles klar! Ich hol noch schnell die letzte Kiste hoch. = All right! I'll just bring the last box up.
> Danke, Lukas! Danach gibt's Pizza für uns alle. = Thanks, Lukas! After that there's pizza for all of us.
r b9 | Komm rein! = Come in! (towards me) ; Trag den Kasten rüber! = Carry the crate over! | Which way does her- (herein, herunter) point? = towards the speaker / away from the speaker / straight up | hin- goes away, her- comes towards you | Directional hin- points away from the speaker (hineingehen, hinübertragen), while her- points towards the speaker (hereinkommen, herunterkommen). In standard writing you keep the full prefix, whereas everyday spoken German shortens both to rein, raus, rüber, runter, rauf — one quick shortcut that works in both directions!
t Komm bitte runter! / Bitte komm runter! / Komm bitte herunter! = Come down, please! | to a friend
t Wir gehen jetzt rein. / Wir gehen jetzt hinein. = We're going in now.
t Bring den Stuhl raus! / Bring den Stuhl hinaus! / Bring den Stuhl nach draußen! = Take the chair outside! | to a friend
t Sie kommt die Treppe rauf. / Sie kommt die Treppe herauf. / Sie kommt die Treppe hoch. = She's coming up the stairs.
q Was macht Tom mit den Gläsern? = Er wickelt sie in Papier ein / Er faltet sie / Er stellt sie in den Keller
q Wohin kommen die leeren Kartons? = Rüber in den Keller / Zurück in den Kofferraum / Auf den Balkon
s Der Kofferraum ist bis oben hin voll mit Taschen. = The boot is full to the top with bags.
s Gib mir mal das Klebeband, der Karton geht wieder auf. = Pass me the sticky tape, the box is coming open again.
s Wir falten die alten Decken ordentlich zusammen. = We're folding up the old blankets neatly.
s Bitte roll den Teppich fest auf, dann passt er ins Auto. = Please roll the rug up tightly, then it'll fit in the car.
s Ich wickle den Teller in ein Handtuch, damit er nicht zerbricht. = I'm wrapping the plate in a towel so that it doesn't break.
s Kannst du die Kabel mit einem Band zusammenbinden? = Can you tie the cables together with a ribbon?
s Stell den schweren Kasten bloß nicht auf meinen Fuß! = Whatever you do, don't put that heavy crate on my foot!
s Wohin soll dieser ganze alte Kram aus dem Flur? = Where should all this old clutter from the hallway go?
s Pack dein Zeug zusammen, das Taxi kommt in fünf Minuten. = Pack up your stuff, the taxi's coming in five minutes.
s Komm doch schnell rein, draußen wird es dunkel! = Come on in quickly, it's getting dark outside!
s Wir tragen das Sofa zusammen rüber ins Wohnzimmer. = We'll carry the sofa over into the living room together.
s Die Kinder laufen aus dem Garten hinaus auf die Straße. = The children run out of the garden onto the street.

# 100 | Dinner with Nora's parents | Nora | f | Sunday evening after dinner at Nora's parents' house. Tom and Nora walk back towards the bus stop together.
w r Humor | ~ | Sense of humour (masculine, no plural).
w e Ehrlichkeit | ehrlich = honest | Honesty: -keit nouns are always die.
w bescheiden | | Modest, humble.
w aufmerksam | merken = notice | Attentive: taking careful notice.
w e Dankbarkeit | dankbar = grateful | Gratitude.
w r Stolz | stolz = proud | Pride (no plural).
w du bist mein Lieblingsmensch | Liebling = darling, Mensch = person | Warm everyday compliment: you're my favourite person.
w ich vertrau dir | vertrauen = trust | Spoken shortening of ich vertraue dir.
w ich bin so glücklich mit dir | glücklich = happy | Warm affection: I'm so happy with you.
+ Lieblingsmensch, Noras = favourite person, Nora's
+ Nachbarn, Kollegen, Kunden, Menschen, Jungen, Herrn, Eltern, Vater, Mutter = neighbour, colleague, client, person, boy, Mr, parents, father, mother
+ Abendessen, Besuch, Blumen, Gespräch, Küche, Tisch, Geschichte, Gefühl = dinner, visit, flowers, conversation, kitchen, table, story, feeling
+ ehrlich, ruhig, freundlich, nervös, wunderbar, trocken, eigentlich, einfach = honest, calm, friendly, nervous, wonderful, dry, actually, simply
+ gemocht, erzählt, gelacht, gegessen, gefragt, gefühlt, mitgebracht, geglänzt = liked, told, laughed, eaten, asked, felt, brought along, shone
+ wirklich, sogar, total, genau, immer, nie, ganz, so = really, even, totally, exact, always, never, completely, so
< Na, du hast heute Abend aber echt geglänzt! Meine Eltern mochten dich sofort. = Well, you really shone tonight! My parents liked you right away.
> Danke, ich war erst nervös. Dein Vater hat einen tollen Humor! = Thanks, I was nervous at first. Your dad has a great sense of humour!
< Ja, und er mag deine Ehrlichkeit. Du bleibst immer so bescheiden. = Yes, and he likes your honesty. You're always so modest.
> Das freut mich. Wir haben lange über den Nachbarn und meinen Kollegen gesprochen. = I'm glad. We talked for ages about the neighbour and my colleague.
< Und du warst so aufmerksam mit den Blumen für meine Mutter! = And the flowers for my mother were so thoughtful of you!
> Ich wollte ihnen einfach meine Dankbarkeit zeigen. Sie haben uns toll empfangen. = I just wanted to show them my gratitude. They gave us a wonderful welcome.
< Ich habe den Stolz in ihrem Blick gesehen. Und Tom: du bist mein Lieblingsmensch. = I saw the pride in her eyes. And Tom: you're my favourite person.
> Ich bin so glücklich mit dir, Nora. Ich vertrau dir voll und ganz. = I'm so happy with you, Nora. I trust you completely.
< Danke, ich vertrau dir auch! Komm, der Bus kommt gleich. = Thanks, I trust you too! Come on, the bus is coming soon.
> Gut, dann gehen wir los. Das war ein perfekter Abend. = Good, then let's head off. That was a perfect evening.
r c10 | Wir haben über den Nachbarn gesprochen. = We talked about the neighbour. ; Ich habe einen netten Kollegen getroffen. = I met a nice colleague. | Which form is right after mit (dative)? = mit dem Kunden / mit dem Kunde / mit den Kunde | N-declension: some der-nouns add -(e)n | A small group of masculine nouns (males in -e like Kollege/Junge, words in -ent/-ant/-ist like Student/Polizist, plus Nachbar, Mensch, Herr) take -(e)n in every case except nominative singular: den Kollegen, dem Nachbarn, Herrn Schmidt. Dropping the -n (dem Kunde) is common in casual speech, but many people hear it as a mistake.
t Kennst du den Studenten? = Do you know the student? | a man
t Ich helfe meinem Nachbarn. = I'm helping my neighbour. | a man
t Sie spricht mit Herrn Krause. / Sie redet mit Herrn Krause. = She's talking to Herr Krause.
t Ich habe einen Jungen gesehen. = I saw a boy.
q Was gefällt Noras Vater an Tom? = Seine Ehrlichkeit und bescheidene Art / Sein schnelles Auto / Sein teurer Anzug
q Über wen haben Tom und Noras Vater gesprochen? = Über den Nachbarn und einen Kollegen / Über den Urlaub / Über einen Film
s Mein Großvater hat einen sehr trockenen Humor. = My grandfather has a very dry sense of humour.
s Ehrlichkeit ist mir in einer Freundschaft am wichtigsten. = Honesty is what matters most to me in a friendship.
s Obwohl sie viel erreicht hat, bleibt sie immer bescheiden. = Although she's achieved a lot, she always stays modest.
s Vielen Dank, dass du heute so aufmerksam zugehört hast. = Thank you very much for listening so attentively today.
s Er schrieb eine kurze Karte voller Dankbarkeit. = He wrote a short card full of gratitude.
s Mit großem Stolz zeigte sie den Eltern ihre neue Wohnung. = With great pride she showed her parents her new flat.
s Sag es ruhig noch einmal: du bist mein Lieblingsmensch! = Go ahead and say it again: you're my favourite person!
s Ich vertrau dir, egal was andere Leute sagen. = I trust you, no matter what other people say.
s Nach diesem ruhigen Jahr weiß ich: ich bin so glücklich mit dir. = After this calm year I know: I'm so happy with you.
s Wir laden den freundlichen Nachbarn am Sonntag zum Essen ein. = We're inviting the friendly neighbour over for dinner on Sunday.
s Kennst du den neuen Kollegen aus dem dritten Stock? = Do you know the new colleague from the third floor?
s Ich helfe einem älteren Menschen gern über die Straße. = I'm happy to help an older person across the road.

# 101 | Talking about news and strangers | Anna | f | Afternoon coffee on the sunny balcony with neighbour Anna, catching up on local gossip and surprising news.
w bekannt | kennen = know | Well known, familiar.
w geheim | Heim = home | Secret: kept safely at home, out of sight.
w erstaunlich | staunen = be amazed | Astonishing.
w e Neugier | neu = new, Gier = greed | Curiosity: hunger for what is new.
w e Aufregung | aufregen = excite/upset | Excitement (no plural).
w beschreiben | schreiben = write | To describe: write about something.
w was hab ich verpasst? | | Everyday catch-up question: what did I miss?
w ist was? | | Casual check-in: is something up?
w hat sie das echt gesagt? | | Casual disbelief: did she really say that?
+ testen, Angestellter = test, employee (m)
+ Neues, Gutes, Interessantes, Schönes, Beste = new thing, good thing, interesting thing, lovely thing, best
+ Bekannte, Bekannten, Angestellte, Deutsche = acquaintance, acquaintances, employee, German person
+ Balkon, Café, Firma, Stadt, Nachricht, Artikel, Straße, Nachbarin, Zeitung = balcony, café, company, city, message/news, article, street, neighbour (f), newspaper
+ plötzlich, endlich, eigentlich, sowieso, bestimmt, total, wirklich, genau = suddenly, finally, actually, anyway, certainly, totally, really, exact
+ gehört, gelesen, getroffen, geredet, gemeint, passiert, gelacht, geschrieben = heard, read, met, talked, meant, happened, laughed, written
+ irgendwas, etwas, nichts, viel, alles, jemand, niemand, Leute = something, something, nothing, much, everything, someone, nobody, people
< Hey Tom, setz dich! Hier gibt es heute richtig viel Neues! = Hey Tom, sit down! There's loads of news today!
> Ist was? Ich war zwei Tage weg. Was hab ich verpasst? = Is something up? I was away for two days. What did I miss?
< Ein Bekannter von mir kennt einen bekannten Koch, und der macht unten ein Café auf! = An acquaintance of mine knows a famous chef, and he's opening a café downstairs!
> Echt? Das ist ja erstaunlich! Die ganze Straße redet bestimmt darüber. = Really? That's astonishing! I bet the whole street's talking about it.
< Ja, aber zuerst war es total geheim. Meine Neugier hat gewonnen! = Yes, but at first it was top secret. My curiosity won!
> Kannst du den Laden mal kurz beschreiben? Gibt es auch Kuchen? = Can you quickly describe the place? Is there cake too?
< Klar, eine Angestellte sagte, es gibt nichts Besseres in der Stadt! = Sure, one of the staff said there's nothing better in town!
> Hat sie das echt gesagt? Ich spüre schon die ganze Aufregung! / Jetzt bin ich neugierig! = Did she really say that? I can already feel all the excitement!
< Keine Sorge, wir testen es am Samstag einfach selbst. = No worries, we'll just test it ourselves on Saturday.
> Abgemacht! Ich bringe schon mal Hunger mit. = Deal! I'll bring my appetite.
r c18 | Hier gibt es heute viel Neues. = There's lots of new stuff here today. ; Ein Bekannter von mir macht ein Café auf. = An acquaintance of mine is opening a café. | Which phrase has the right adjectival noun? = etwas Gutes / etwas gute / etwas Guten | Adjectival nouns stay adjectives in disguise | After etwas, nichts, viel, wenig, and alles, adjectives turn into capitalised neuter nouns ending in -es: etwas Neues, nichts Gutes, viel Schönes (note: alles Gute takes -e). People-nouns like der Bekannte, der Angestellte, or der Deutsche keep full adjective endings: ein Bekannter, einen Bekannten. You hear ist was? and etwas Neues all the time in spoken German.
t Ich habe etwas Schönes gefunden. = I've found something beautiful.
t Er sagt nichts Gutes über uns. = He says nothing good about us.
t Ich brauche etwas Warmes. = I need something warm.
t Eine Bekannte von mir wohnt hier. = A woman I know lives here. | use bekannt
q Was passiert unten in der Straße? = Ein bekannter Koch eröffnet ein Café / Die Straße wird gesperrt / Anna zieht um
q Warum weiß Tom noch nichts? = Er war zwei Tage weg / Er hat kein Telefon / Er schläft noch
s Diese Bäckerei ist für ihr frisches Brot weit bekannt. = This bakery is widely known for its fresh bread.
s Den neuen Plan halten wir bis Freitag noch geheim. = We're keeping the new plan secret until Friday.
s Es ist erstaunlich, wie schnell du Deutsch gelernt hast! = It's astonishing how fast you've learnt German!
s Aus reiner Neugier habe ich den langen Artikel gelesen. = Out of pure curiosity I read the long article.
s Vor dem großen Konzert lag viel Aufregung in der Luft. = Before the big concert there was a lot of excitement in the air.
s Kannst du mir den Weg zum Bahnhof kurz beschreiben? = Can you quickly describe the way to the station for me?
s Sorry, ich bin zu spät — was hab ich verpasst? = Sorry, I'm late — what did I miss?
s Du bist heute so ruhig — ist was? = You're so quiet today — is something up?
s Sie kündigt ihren Job? Hat sie das echt gesagt? = She's quitting her job? Did she really say that?
s Gibt es heute etwas Neues oder wieder nichts Gutes? = Is there anything new today or nothing good again?
s Gestern habe ich einen alten Bekannten aus dem Büro getroffen. = Yesterday I ran into an old acquaintance from the office.
s Ein Angestellter hat uns freundlich alles genau beschrieben. = An employee kindly described everything to us in detail.

# 102 | At the Bürgeramt | Sachbearbeiterin | f | At the registration office counter. Tom hands in his address registration and residence paperwork.
w r Antrag | antragen = propose | Official application or request (plural Anträge).
w s Formular | Form = form | Paper or online form to fill out.
w r Ausweis | ausweisen = prove identity | ID card or passport card.
w e Unterschrift | unter = under, schreiben = write | Signature: written underneath.
w e Bescheinigung | scheinen = seem/show | Official written proof or certificate.
w gültig | gelten = be valid | Valid (opposite: ungültig).
w hätten Sie morgen Zeit? | | Polite formal scheduling question.
w ich melde mich bei Ihnen | | Standard formal promise: I will get back to you.
w r Empfang | empfangen = receive | Casual/everyday: phone reception, signal.
+ Akten, Reisenden, Untergeschoss = files, travellers, basement
+ Bürgeramt, Meldebescheinigung, Vermieter, Schalter, Termin, Dokument, Keller, Gebäude = citizens' office, registration certificate, landlord, counter, appointment, document, basement, building
+ ausgefüllt, geprüft, vergessen, gefehlt, unterschrieben, mitgebracht, erhalten, bestätigt = filled in, checked, forgotten, missed, signed, brought along, received, confirmed
+ leider, bisher, vorher, danach, bitte, noch, bereits, genau, dort = unfortunately, so far, before, afterwards, please, still, already, exact, there
+ was, wo, alles, nichts, Einzige, Stadt, Amt, Seite, Linie, Platz, Raum = what, where, everything, nothing, only thing, city, office, page, line, place, room
+ Netz, Handy, Nummer, Post, E-Mail, Datum, Wohnung, Jahr = network, mobile phone, number, post, email, date, flat, year
< Guten Tag! Haben Sie das Formular für den Antrag schon ausgefüllt? = Good afternoon! Have you already filled in the form for the application?
> Guten Tag. Ja, hier ist alles, was Sie brauchen. = Good afternoon. Yes, here's everything you need.
< Danke. Ich brauche noch Ihren Ausweis. Ist er noch gültig? = Thank you. I still need your ID card. Is it still valid?
> Ja, er ist bis nächstes Jahr gültig. Hier bitte! = Yes, it's valid until next year. Here you are!
< Gut. Leider fehlt noch die Bescheinigung von Ihrem Vermieter. = Good. Unfortunately the certificate from your landlord is still missing.
> Oh, die habe ich auf dem Handy! Aber hier gibt es kaum Empfang. = Oh, I have it on my phone! But there's hardly any signal here.
< Dann zeigen Sie sie mir nächstes Mal. Und das Einzige, was hier noch fehlt, ist Ihre Unterschrift. = Then show me next time. And the only thing still missing here is your signature.
> Erledigt! Hätten Sie morgen Zeit für den zweiten Termin? / Passt es morgen? = Done! Would you have time tomorrow for the second appointment?
< Morgen bin ich in dem Büro, wo wir die Akten haben. Ich melde mich bei Ihnen. = Tomorrow I'm at the office where we keep the files. I'll get back to you.
> Vielen Dank für Ihre Hilfe! Auf Wiedersehen. = Thank you very much for your help! Goodbye.
r x13 | Hier ist alles, was Sie brauchen. = Here's everything you need. ; Das ist die Stadt, wo ich wohne. = That's the city where I live. | Which word follows alles, nichts, or das Beste? = was / das / der | Relative pronouns was and wo | Use was (never das) after vague pronouns like alles, etwas, nichts, viel, or superlatives like das Beste: alles, was fehlt. Use wo for places, cities, and buildings instead of bulky in dem / in der: die Stadt, wo ich arbeite. In formal office emails and forms you will often read in der / in dem, while spoken German strongly prefers the smooth wo.
t Das ist alles, was ich weiß. = That's all I know.
t Ist das etwas, was du brauchst? / Ist das etwas, das du brauchst? = Is that something you need?
t Das ist das Dorf, wo meine Oma wohnt. / Das ist das Dorf, in dem meine Oma wohnt. = That's the village where my grandma lives.
t Es gibt nichts, was er nicht isst. = There's nothing he doesn't eat.
q Was fehlt noch für den Antrag? = Die Bescheinigung und die Unterschrift / Der Ausweis / Das Formular
q Warum kann Tom das Dokument nicht sofort öffnen? = Es gibt kaum Empfang im Raum / Sein Handy ist kaputt / Das Formular ist leer
s Der Antrag auf eine neue Karte liegt schon auf dem Tisch. = The application for a new card is already on the table.
s Bitte füllen Sie das Formular in deutlicher Schrift aus. = Please fill in the form in clear handwriting.
s An der Grenze brauchen alle Reisenden einen Ausweis. = All travellers need an ID card at the border.
s Ohne Ihre Unterschrift ist dieses Papier leider nicht gültig. = Unfortunately this paper isn't valid without your signature.
s Ich brauche eine Bescheinigung für meine neue Firma. = I need a certificate for my new company.
s Ist das Ticket auch am Sonntag noch gültig? = Is the ticket still valid on Sunday too?
s Hätten Sie morgen Zeit für ein kurzes Gespräch am Telefon? = Would you have time for a quick phone call tomorrow?
s Vielen Dank für den Antrag — ich melde mich bei Ihnen. = Thank you for the application — I'll get back to you.
s Im Untergeschoss gibt es leider gar keinen Empfang. = Unfortunately there's no signal at all in the basement.
s Es gibt nichts, was wir heute nicht klären können. = There's nothing we can't sort out today.
s Das ist das Amt, wo ich meine Wohnung angemeldet habe. = That's the office where I registered my flat.
s Alles, was ich Ihnen geschickt habe, ist noch gültig. = Everything I sent you is still valid.

# 103 | Career crossroads | Frau Weber | f | End-of-year feedback meeting in Frau Weber's office about leading a new team next spring.
w e Gelegenheit | liegen = lie | Opportunity: how things happen to lie in place.
w e Pflicht | pflegen = tend/care | Duty, obligation — stem + -t, so always die.
w fähig | | Capable, able (related to fangen = catch/grasp).
w ehrgeizig | Ehre = honour, Geiz = greed | Ambitious: hungry for honour.
w erfolgreich | Erfolg = success, reich = rich | Successful.
w ernsthaft | Ernst = seriousness | Serious, earnest.
w es ist kompliziert | kompliziert = complicated | Everyday hedging phrase: it's complicated.
w stressen | Stress = stress | To stress out (verb from English Stress).
w ich brauch mehr Zeit für mich | | Spoken shortening of ich brauche mehr Zeit für mich.
+ Offenheit, zögert = openness, hesitates
+ wird, werden, wurde, würden, würde = becomes/will/is, become/will/are, became/was, would (pl), would
+ Projektleitung, Projektleiter, Rolle, Aufgabe, Angebot, Verantwortung, Gehalt, Entscheidung, Frühling = running the project, project lead, role, task, offer, responsibility, salary, decision, spring
+ persönlich, beruflich, ruhig, stark, langfristig, allerdings, eigentlich, tatsächlich = personal, professional, calm, strong, long-term, however, actually, indeed
+ Bereich, Team, Zukunft, Projekt, Plan, Jahr, Woche, Schritt, Ende, Wahl = area, team, future, project, plan, year, week, step, end, choice
< Herr Miller, die neue Projektleitung wird im Frühling frei. Das wäre eine tolle Gelegenheit! = Mr Miller, the job of project lead is coming free in spring. That would be a great opportunity!
> Vielen Dank, Frau Weber! Das Projekt wird sicher sehr erfolgreich. = Thank you very much, Frau Weber! The project will certainly be very successful.
< Sie sind ehrgeizig und absolut fähig, das Team zu leiten. = You're ambitious and absolutely capable of leading the team.
> Ich würde die Aufgabe gern übernehmen. Aber es ist kompliziert. = I'd love to take on the job. But it's complicated.
< Wieso? Haben Sie ernsthaft Zweifel? Es hängt davon ab, wie viel Verantwortung Sie tragen möchten. = Why? Do you have serious doubts? It all depends on how much responsibility you'd like to take on.
> Der neue Job soll mich nicht stressen. Ich brauch mehr Zeit für mich. = I don't want the new job to stress me out. I need more time for myself.
< Das verstehe ich. Pausen sind ja fast eine Pflicht, wenn man gut arbeiten will. = I understand. Breaks are almost a duty if you want to work well.
> Wann werden die Verträge denn genau vorbereitet? / Wann wird das entschieden? = When exactly will the contracts be prepared?
< Der Plan wurde gestern besprochen. Ende der Woche wird er endgültig feststehen. = The plan was discussed yesterday. By the end of the week it will be final.
> Danke für Ihre Offenheit. Ich überlege es mir bis Freitag. = Thank you for being so open. I'll think it over by Friday.
r x14 | Sie werden Projektleiter. = You're becoming project lead. ; Der Vertrag wird heute geprüft. = The contract is being checked today. | What job does werden do in „Es wird morgen regnen“? = future (will) / passive (is done) / become | The four faces of werden | Look at the very end of the sentence to decode werden: alone or with a noun/adjective it means become (es wird kalt); with an infinitive it is future (es wird starten); with a past participle it is passive (der Plan wird geprüft); as würde + infinitive it means would (ich würde bleiben). Standard German uses future and passive heavily at work, while casual speech often swaps them for the present tense.
t Er wird bald Vater. = He's going to be a father soon.
t Es wird langsam dunkel. = It's slowly getting dark.
t Die Tür wird gerade repariert. = The door is being repaired right now.
t Ich würde gern mitkommen. / Ich würde gerne mitkommen. = I'd like to come along. | use werden
q Warum zögert Tom bei dem Angebot? = Er braucht mehr Zeit für sich und will sich nicht stressen / Er findet die Arbeit langweilig / Er kündigt sofort
q Wann wurde der Plan besprochen? = Gestern / Nächsten Frühling / Vor zwei Jahren
s Eine solche Gelegenheit kommt nicht jeden Tag. = An opportunity like that doesn't come along every day.
s Es ist meine Pflicht, alle Kollegen fair zu informieren. = It's my duty to inform all colleagues fairly.
s Das Team ist fähig, das schwere Problem schnell zu lösen. = The team is capable of solving the difficult problem quickly.
s Sie ist sehr ehrgeizig und lernt jede Woche etwas Neues. = She's very ambitious and learns something new every week.
s Der Kurs war im letzten Jahr besonders erfolgreich. = The course was especially successful last year.
s Wir müssen ernsthaft über Ihren nächsten Schritt sprechen. = We need to talk seriously about your next step.
s Die Frage klingt leicht, aber es ist kompliziert. = The question sounds easy, but it's complicated.
s Lass dich von der kurzen Frist bloß nicht stressen! = Don't let the tight deadline stress you out!
s Nach den vielen Überstunden weiß ich: ich brauch mehr Zeit für mich. = After all the overtime I know: I need more time for myself.
s Unsere Abteilung wird im nächsten Monat größer. = Our department is getting bigger next month.
s Der Bericht wird gerade von Frau Weber gelesen. = The report is being read by Frau Weber right now.
s Ich würde dieses Angebot sehr gern annehmen. = I'd be very happy to accept this offer.

# 104 | Talking about a story | Nora | f | Sunday afternoon on the sofa. Tom is deep in a story in a magazine, and Nora wants to know what it's about.
w r Autor | ~ | Author (plural Autoren).
w r Leser | lesen = read | Reader: person who reads.
w e Handlung | handeln = act | Plot or action of a book or film.
w r Besitzer | besitzen = own | Owner (same root as sitzen = sit on).
w besitzen | sitzen = sit | To own, possess.
w unterscheiden | scheiden = separate | To distinguish, tell apart.
w fass mal zusammen | fassen = grasp | Casual: sum it up for me!
w stinklangweilig | stinken = stink, langweilig = boring | Casual booster: dead boring.
w saugut | Sau = sow, gut = good | Casual booster: damn good.
+ Worum, verlorenen, frühere, Besitzerin = what about, lost, previous, owner (f)
+ Entscheidung, entscheiden, Veränderung, verändern = decision, decide, change, change
+ Erfahrung, erfahren, Entdeckung, entdecken = experience, learn, discovery, discover
+ Artikel, Roman, Essay, Anfang, Ende, Seite, Geschichte, Figur, Welt, Idee = article, novel, essay, beginning, end, page, story, character, world, idea
+ genau, ziemlich, irgendwie, zuerst, danach, plötzlich, eigentlich, ruhig = exact, fairly, somehow, first, afterwards, suddenly, actually, calmly
+ gelesen, verstanden, gefunden, erfunden, beschrieben, besessen, unterschieden = read, understood, found, invented, described, owned, distinguished
+ spannend, klar, klug, alt, neu, echt, groß, klein, kurz, lang = exciting, clear, clever, old, new, real, big, small, short, long
< Was liest du da eigentlich die ganze Zeit? Fass mal zusammen! = What have you been reading all this time? Sum it up for me!
> Es ist eine Geschichte über alte Bücher. Der Anfang war stinklangweilig. = It's a story about old books. The beginning was dead boring.
< Und warum legst du es dann nicht einfach weg? = So why don't you just put it away?
> Weil die Handlung ab Seite drei saugut wird! / Weil es danach richtig spannend ist! = Because the plot gets damn good from page three!
< Echt? Worum geht es genau? Wer ist der Autor? = Really? What exactly is it about? Who's the author?
> Keine Ahnung! Eine junge Frau sucht einen verlorenen Roman. Sie ist die echte Besitzerin! = No idea! A young woman is looking for a lost novel. She's the real owner!
< Moment, sie will ein Buch besitzen, das überhaupt niemand kennt? = Hang on, she wants to own a book that nobody's ever heard of?
> Ja, der frühere Besitzer hat es versteckt. Nur ein aufmerksamer Leser merkt das! = Yes, the previous owner hid it. Only an attentive reader notices that!
< Spannend! Man kann kaum unterscheiden, was wahr ist und was erfunden. = Exciting! You can hardly tell what's true and what's made up.
> Genau! Und am Ende muss sie eine schwere Entscheidung treffen. = Exactly! And at the end she has to make a hard decision.
r b5 | Der Leser liest gern. = The reader likes to read. ; Der Besitzer besitzt ein altes Buch. = The owner owns an old book. | Which word belongs to the same family as entscheiden? = die Entscheidung / die Erfahrung / die Erfindung | Word families from one root | German loves building whole families from one stem: sitzen → besitzen → der Besitzer; lesen → der Leser → die Lesung; entscheiden → die Entscheidung; verändern → die Veränderung. Learn the stem and the suffixes (-er = person, -ung = noun) and every single word unlocks three or four more for free!
t Der Fahrer fährt zu schnell. = The driver is driving too fast.
t Die Wohnung ist sehr teuer. = The flat is very expensive.
t Das war eine gute Erklärung. = That was a good explanation.
t Die Verkäuferin war sehr nett. / Die Verkäuferin war sehr freundlich. = The shop assistant was very nice. | a woman
q Wie fand Tom den Anfang der Geschichte? = Stinklangweilig / Saugut / Zu kurz
q Was merkt nur ein aufmerksamer Leser? = Dass der frühere Besitzer das Buch versteckt hat / Dass der Autor fehlt / Dass es kein Ende gibt
s Der Autor hat dieses Buch in nur sechs Monaten geschrieben. = The author wrote this book in only six months.
s Jeder Leser versteht diese ruhige Geschichte ein bisschen anders. = Every reader understands this quiet story a little differently.
s Die Handlung spielt im Winter in einer kleinen Stadt am Meer. = The plot is set in winter in a small town by the sea.
s Der Besitzer des Cafés hat das Haus selbst gebaut. = The owner of the café built the house himself.
s Ich möchte nicht viele Dinge besitzen, nur ein paar gute Bücher. = I don't want to own many things, just a few good books.
s Kannst du die beiden Brüder auf dem Foto unterscheiden? = Can you tell the two brothers in the photo apart?
s Ich habe keine Zeit für alles — fass mal zusammen! = I haven't got time for all of it — sum it up for me!
s Der erste Teil vom Vortrag war leider stinklangweilig. = The first part of the talk was unfortunately dead boring.
s Die Musik auf dem Konzert gestern Abend war saugut! = The music at the concert last night was damn good!
s Mit mehr Erfahrung fällt so eine Entscheidung oft leichter. = With more experience a decision like that is often easier.
s Eine kleine Veränderung macht das ganze Zimmer schöner. = One small change makes the whole room nicer.
s Wer genau liest, versteht auch die Handlung. = If you read closely, you understand the plot too.

# 105 | Reading a news headline | Ben | m | Sitting at a café table. Ben scrolls headlines on his phone and laughs at giant German compound words.
w e Tagesordnung | Tag = day, Ordnung = order | Agenda: order of the day (glue -es-).
w r Sicherheitsgurt | Sicherheit = safety, Gurt = belt | Seat belt (glue -s- after -heit).
w e Betreffzeile | Betreff = subject, Zeile = line | Email subject line (no glue letter).
w r Wanderweg | wandern = hike, Weg = path | Hiking trail (no glue letter).
w e Webseite | Web = web, Seite = page | Website (no glue letter).
w e Sendung | senden = broadcast | A TV or radio programme — or a parcel in the post.
w e Autokorrektur | Auto = auto, Korrektur = correction | Autocorrect on your phone.
w s Meme | ~ | Meme (neuter: das Meme, plural Memes).
w s Datenvolumen | Daten = data, Volumen = volume | Mobile data allowance.
+ Sicherheitsgurtpflicht, zusammenkleben, Wanderkeks, Monatsende, Tageskeks, Autokeks = having to wear a seat belt, glue together, hiking biscuit, end of the month, day biscuit, car biscuit
+ Arbeitszeit, Lebensmittel, Straßenbahn, Geburtstag, Sonnenbrille, Schlagzeile, Wort, Handy, Gruppe = working hours, food, tram, birthday, sunglasses, headline, word, phone, group
+ lustig, verrückt, riesig, lang, leer, falsch, kaputt, neu, schon, wieder = funny, crazy, huge, long, empty, wrong, broken, new, already, again
+ gelesen, gelacht, geschickt, geteilt, verbraucht, repariert, geändert, gehört = read, laughed, sent, shared, used up, repaired, changed, heard
+ Auto, Regel, Bus, Berg, Nachricht, Abend, Radio, Fernsehen, Fehler, Freund = car, rule, bus, mountain, message, evening, radio, TV, mistake, friend
+ Punkt, Folge, Blick, Teil, Geld, Monat, Bild, Ende, Pause = point, episode, look, part, money, month, picture, end, break
< Haha, schau dir diese Schlagzeile an! Kennst du das Wort Sicherheitsgurtpflicht? = Haha, look at this headline! Do you know the word Sicherheitsgurtpflicht (having to wear a seat belt)?
> Sicherheitsgurt und Pflicht — einfach zusammenkleben! / Typisch Deutsch! = Seat belt plus duty — just glue them together!
< Genau! Und meine Autokorrektur hat aus Wanderweg gerade Wanderkeks gemacht. = Exactly! And my autocorrect has just turned “hiking trail” into “hiking biscuit”.
> Schick das nicht in die Gruppe! Sonst wird sofort ein Meme draus. / Schick das nicht in die Gruppe! Sonst wird sofort ein Meme daraus. = Don't send that to the group! It'll be a meme in no time.
< Zu spät! Das steht schon als Betreffzeile in meiner Mail an Lukas! = Too late! It's already the subject line of my email to Lukas!
> Oh nein! Hoffentlich hast du noch genug Datenvolumen für die Webseite. = Oh no! I hope you've still got enough mobile data for the website.
< Leider fast nichts mehr. Ich habe heute früh eine ganze Sendung im Bus geschaut! = Almost none left, sadly. I watched a whole programme on the bus this morning!
> Kein Wunder! Schau lieber auf die Tagesordnung für unser Wochenende. = No wonder! Look at the agenda for our weekend instead.
< Stimmt, Punkt eins: kein Handy mehr beim Kaffee. = True. Point one: no more phones over coffee.
> Abgemacht! Dann legen wir beide die Handys jetzt weg. = Deal! Then let's both put our phones away now.
r b6 | die Tagesordnung (Tag + -es- + Ordnung) = the agenda ; der Sicherheitsgurt (Sicherheit + -s- + Gurt) = the seat belt | Which glue letter always follows -heit, -keit, -ung, or -schaft? = -s- (Sicherheitsgurt) / -es- (Tagesordnung) / -n- (Straßenbahn) | The glue inside long words | German sticks nouns together like Lego, often using a tiny bridge letter so the seam glides smoothly: Tag + es + Ordnung, Sicherheit + s + Gurt, Straße + n + Bahn. After -heit, -keit, -ung, and -schaft the glue is always -s-. You can make up new ones like Wanderkeks on the spot. Read them from the back: the last word sets the gender!
t Das ist mein Lieblingsbuch. = That's my favourite book.
t Mein Arbeitstag ist sehr lang. = My working day is very long.
t Die Wohnungstür ist offen. / Die Wohnungstür ist auf. = The door to the flat is open.
t Hast du ein Geburtstagsgeschenk? = Do you have a birthday present?
q Was hat Bens Autokorrektur falsch geschrieben? = Wanderkeks statt Wanderweg / Tageskeks statt Tagesordnung / Autokeks statt Autobahn
q Warum ist Bens Datenvolumen fast weg? = Er hat im Bus eine ganze Sendung geschaut / Er hat zehn Memes gedruckt / Sein Handy ist aus
s Der erste Punkt auf der Tagesordnung ist unser nächster Urlaub. = The first point on the agenda is our next holiday.
s Im Auto muss jeder den Sicherheitsgurt anlegen. = In the car everyone has to put their seat belt on.
s Schreib bitte eine klare Betreffzeile für die E-Mail. = Please write a clear subject line for the email.
s Der neue Wanderweg führt direkt durch den ruhigen Wald. = The new hiking trail goes right through the quiet forest.
s Auf der Webseite findest du alle Zeiten und Preise. = On the website you'll find all times and prices.
s Heute Abend läuft eine gute Sendung über den Norden. = There's a good programme about the north on tonight.
s Die Autokorrektur verändert manchmal meinen ganzen Satz! = Autocorrect sometimes changes my entire sentence!
s Tom hat ein lustiges Meme über die Straßenbahn geteilt. = Tom shared a funny meme about the tram.
s Am Monatsende ist mein Datenvolumen immer fast weg. = At the end of the month my mobile data is always almost gone.
s In der Arbeitszeit kaufe ich keine Lebensmittel ein. = I don't do my food shopping during working hours.
s Die Tagesordnung für die Sitzung steht schon auf der Webseite. = The agenda for the meeting is already on the website.
s Ohne Sicherheitsgurt darfst du nicht losfahren. = You're not allowed to drive off without a seat belt.

# 106 | Sports, fitness and habits | Lukas | m | Jogging in the park and stretching by a wooden bench with Lukas.
w e Ausdauer | dauern = last | Stamina: ability to keep lasting.
w e Kondition | ~ | Not “condition”: it means how fit you are.
w r Muskelaufbau | Muskel = muscle, Aufbau = build-up | Muscle building.
w r Wettkampf | Wett = contest, Kampf = fight | Contest, competition.
w r Sieg | siegen = win | Victory (bare verb stem → der).
w r Schlag | schlagen = hit | Blow or stroke (bare verb stem → der).
w noch eine Runde | Runde = round | Casual: one more round/lap!
w r Faulpelz | faul = lazy, Pelz = fur | Casual teasing: lazybones!
w safe | ~ | Slang/casual: for sure, definitely!
+ fünfte, Rückhand, Lunge, Marathon, Samstagmorgen = fifth, backhand, lungs, marathon, Saturday morning
+ Lauf, Besuch, Schlaf, Fahrt, Sicht, Sprung, Park, Bank, Pause, Training, Sport, Sommer, Stadion, Spiel, Plan, Schmerz = run, visit, sleep, drive, view, jump, park, bench, break, training, sport, summer, stadium, game, plan, pain
+ gelaufen, trainiert, geschlagen, gewonnen, geschafft, gelacht, geglaubt, begonnen, geplant = run, trained, hit, won, managed, laughed, believed, begun, planned
+ fit, schnell, müde, stark, schwer, leicht, hart, gut, voll, echt, noch, gleich, bloß = fit, fast, tired, strong, hard, easy, tough, good, full, real, still, soon, just
+ Tennis, Team, Woche, Monat, Minute, Kilometer, Atem, Ball, Kraft, Ruhe = tennis, team, week, month, minute, kilometre, breath, ball, strength, rest
< Uff, meine Lunge brennt! Das war schon der fünfte Lauf diese Woche. = Phew, my lungs are burning! That was my fifth run this week.
> Stark! Deine Ausdauer und Kondition sind echt viel besser geworden. = Impressive! Your stamina and fitness have got much better.
< Danke! Aber ich mache jetzt auch noch mehr Muskelaufbau im Studio. = Thanks! But I'm doing more muscle building at the gym now too.
> Bereitest du dich auf einen Wettkampf vor? = Are you preparing for a competition?
< Ja, safe! Im Sommer will ich meinen ersten Sieg holen! = Yes, for sure! In the summer I want to get my first win!
> Deine Rückhand beim Tennis war gestern auch schon richtig stark! = Your backhand was really strong at tennis yesterday too!
< Haha, danke, kein Schlag daneben! Komm, noch eine Runde um den Teich! = Haha, thanks, I didn't miss a single shot! Come on, one more lap around the pond!
> Puh, ich setz mich lieber kurz hin — nenn mich ruhig einen Faulpelz! / Puh, ich setze mich lieber kurz hin — nenn mich ruhig einen Faulpelz! = Phew, I'd rather sit down for a bit — go on, call me a lazybones!
< Ach was, kein Faulpelz! Du hast super mitgehalten. Noch eine langsame Runde? = Nonsense, you're no lazybones! You kept up brilliantly. One more slow lap?
> Okay, überredet. Danach sind wir aber wirklich fertig! = Okay, you've talked me into it. But then we're really done!
r g7 | laufen → der Lauf = the run ; siegen → der Sieg = the victory | Which noun takes die because it ends in -t? = die Fahrt (fahren) / der Sprung (springen) / der Schlaf (schlafen) | Bare stem der, stem + -t die | Strip -en off a verb to build a noun: the bare stem is almost always masculine (der Lauf, der Sieg, der Schlag, der Schlaf, der Besuch). Add a -t to the stem and the gender flips to feminine (die Fahrt, die Sicht, die Pflicht). With this trick you can guess lots of genders on sight! Note: safe is youth slang. In formal German say auf jeden Fall or sicher.
t Die Fahrt war sehr lang. = The journey was very long. | use fahren
t Der Anfang war schwer. / Der Anfang war schwierig. = The beginning was hard. | use anfangen
t Danke für den Besuch! / Danke für deinen Besuch! / Danke für Ihren Besuch! / Danke für euren Besuch! = Thanks for the visit!
t Der Flug war zu kurz. = The flight was too short.
q Was will Lukas im Sommer erreichen? = Seinen ersten Sieg in einem Wettkampf / Eine lange Reise / Weniger Sport
q Was macht Lukas neben dem Laufen? = Muskelaufbau im Studio / Fußball mit Ben / Kochen
s Für einen Marathon braucht man viel Ausdauer. = For a marathon you need a lot of stamina.
s Nach zwei Wochen Pause ist meine Kondition sofort weg. = After a two-week break my fitness is gone.
s Zum Muskelaufbau trainiert er dreimal pro Woche. = He trains three times a week to build muscle.
s Der Wettkampf beginnt am Samstagmorgen um acht Uhr. = The competition starts on Saturday morning at eight o'clock.
s Nach dem letzten Spiel feierten alle den großen Sieg. = After the last game everyone celebrated the big victory.
s Ein einziger Schlag hat das ganze Match entschieden. = A single stroke decided the whole match.
s Komm, noch eine Runde, dann gehen wir duschen! = Come on, one more lap, then we'll go shower!
s Am Sonntag bin ich ein richtiger Faulpelz auf dem Sofa. = On Sundays I'm a real lazybones on the sofa.
s Gehst du morgen mit ins Studio? — Ja, safe! = Are you coming to the gym tomorrow? — Yes, for sure!
s Der Lauf im Park tut nach dem langen Tag gut. = The run in the park feels good after the long day.
s Die Fahrt zum Wettkampf dauert nur eine Stunde. = The drive to the competition takes only an hour.
s Bei gutem Schlaf steigt die Kondition viel schneller. = You get fit much faster if you sleep well.

# 107 | Visiting a museum | Nora | f | Rainy Saturday afternoon inside a big natural history and modern art museum with Nora.
w s Element | ~ | Element (plural Elemente).
w r Planet | ~ | Planet (plural Planeten, n-declension!).
w s Original | ~ | Original piece (plural Originale).
w e Kopie | ~ | Copy (plural Kopien).
w r Held | | Hero (plural Helden, n-declension!).
w berühmt | Ruhm = fame | Famous.
w Daumen hoch | Daumen = thumb, hoch = up | Everyday approval: thumbs up!
w weird | ~ | Casual loanword: weird, strange.
w wild | ~ | Casual/standard: wild, intense.
+ müder, Paris, Sicherheitsgründen = tired, Paris, security reasons
+ Museum, Museen, Thema, Themen, Risiko, Risiken = museum, museums, topic, topics, risk, risks
+ Visum, Visa, Praxis, Praxen, Raum, Ausstellung = visa, visas, practice, practices, room, exhibition
+ Bild, Gemälde, Statue, Geschichte, Stern, Licht, Farbe, Form, Saal, Ecke, Regen, Kunst, Samstag = painting, painting, statue, history, star, light, colour, shape, hall, corner, rain, art, Saturday
+ echt, fast, eigentlich, schon, nur, gar, lieber, wirklich, dort, hier = really, almost, actually, already, only, at all, rather, really, there, here
+ gesehen, gebaut, gedacht, gemalt, gelernt, erklärt, besucht, verstanden = seen, built, thought, painted, learnt, explained, visited, understood
+ spannend, groß, alt, neu, modern, hell, dunkel, klar, klein = exciting, big, old, new, modern, bright, dark, clear, small
< Endlich im Trockenen! Dieses Museum hat richtig viele spannende Themen. = Dry at last! This museum has loads of exciting topics.
> Ja, zuerst gehen wir in den Saal über Sterne und Planeten! = Yes, let's go to the hall about stars and planets first!
< Schau, das ist ein berühmtes Gemälde. Ist das wirklich das Original? = Look, that's a famous painting. Is that really the original?
> Nein, unter dem Bild steht klein: es ist eine Kopie! = No, it says in small letters under the picture: it's a copy!
< Oh, schade. Und wie findest du die moderne Kunst da in der Ecke? = Oh, what a shame. And what do you think of the modern art there in the corner?
> Ganz ehrlich? Die Statue sieht ein bisschen weird aus! / Ziemlich seltsam! = Honestly? The statue looks a bit weird!
< Haha, wild! Für mich sieht der Typ eher aus wie ein müder Held. = Haha, wild! To me the guy looks more like a tired hero.
> Und das Element daneben, die blaue Lampe? Gehört die auch dazu? = And the bit next to it, the blue lamp? Is that part of it too?
< Keine Ahnung! Aber für den Raum: Daumen hoch! = No idea! But thumbs up for the room!
> Auf jeden Fall! Bei dem Regen hätte ich auch keine Lust auf den Park gehabt. = Definitely! In this rain I wouldn't have fancied the park anyway.
r p4 | das Thema → die Themen = the topic → topics ; das Museum → die Museen = the museum → museums | What is the plural of das Risiko? = die Risiken / die Risiki / die Risike | Irregular Latin & Greek plurals | Borrowed academic words often keep special plural endings: -a → -en (das Thema → die Themen), -um → -en or -a (das Museum → die Museen, das Visum → die Visa), -o → -en (das Risiko → die Risiken), -is → -en (die Praxis → die Praxen). Words like weird and wild slide smoothly into casual German — in a formal review you would say seltsam or ungewöhnlich instead!
t Die Museen sind heute zu. / Die Museen sind heute geschlossen. = The museums are closed today.
t Wir haben zwei Themen. = We have two topics.
t Die Risiken sind groß. / Die Risiken sind hoch. = The risks are big.
t Die Firmen suchen neue Leute. = The companies are looking for new people.
q Was steht unter dem berühmten Bild? = Es ist eine Kopie / Es ist das Original / Es ist ein Planet
q Wie findet Nora den Raum? = Sehr gut, Daumen hoch / Langweilig / Zu dunkel
s Gold ist ein Element, das sehr selten ist. = Gold is an element that's very rare.
s Der Saturn ist ein berühmter Planet mit schönen Ringen. = Saturn is a famous planet with beautiful rings.
s Das Original hängt nicht hier, sondern in Paris. = The original isn't here, it's in Paris.
s Aus Sicherheitsgründen zeigt die Ausstellung nur eine Kopie. = For security reasons the exhibition is only showing a copy.
s In diesem alten Roman rettet der Held am Ende die ganze Stadt. = In this old novel the hero saves the whole city at the end.
s Diese Künstlerin ist durch ihre hellen Farben berühmt geworden. = This artist became famous through her bright colours.
s Das Essen war super — wirklich Daumen hoch für das Café! = The food was great — a real thumbs up for the café!
s Sein Humor ist manchmal ein bisschen weird, aber ich mag ihn. = His humour is sometimes a bit weird, but I like him.
s Die Geschichte über den Sturm war ganz schön wild! = The story about the storm was pretty wild!
s Wir besuchen am Wochenende zwei kleine Museen in der Altstadt. = At the weekend we're visiting two small museums in the old town.
s Im Unterricht sprechen wir heute über sehr ernste Themen. = In class today we're talking about very serious topics.
s Ohne gültiges Visum darf niemand in das Land reisen. = Without a valid visa nobody may enter the country.

# 108 | Splitting bills and statistics | Ben | m | Sitting at a café table with a long receipt and a newspaper chart, splitting the cost.
w gemeinsam | gemein = common | Shared, joint, together.
w größtenteils | groß = big, Teil = part | For the most part, mostly.
w einigermaßen | einige = some, Maß = measure | Reasonably, fairly well.
w nützlich | nutzen = use | Useful (opposite: nutzlos).
w nutzlos | nutzen = use, los = without | Useless.
w genauso | genau = exact, so = so | Just as, equally.
w sauteuer | Sau = sow, teuer = expensive | Casual booster: ridiculously expensive.
w das ist nicht fair | fair = fair | Everyday complaint: that's not fair!
w schlürfen | ~ | Sounds like what it is: to slurp.
+ Studierenden = students
+ Rechnung, Hälfte, Drittel, Viertel, Prozent, Euro, Cent, Glas, Tasse, Wasser, Kaffee, Kuchen, Statistik, Artikel = bill, half, third, quarter, per cent, euro, cent, glass, cup, water, coffee, cake, statistic, article
+ geteilt, bezahlt, gerechnet, gekostet, bestellt, geschaut, gepasst, gespart = split, paid, calculated, cost, ordered, looked, fit, saved
+ tausend, hundert, neunzehnhundertneunzig, fünfzig, acht, vier, zwei, drei, eins, fünf, sechs = thousand, hundred, 1990, fifty, eight, four, two, three, one, five, six
+ wirklich, fast, genau, bloß, doch, noch, lieber, zusammen, allein, wieder = really, almost, exact, just, really, still, rather, together, alone, again
+ Café, Tipp, Idee, Seite, Preis, Geld, Mensch, Stück, Ende, Rest = café, tip, idea, side, price, money, person, piece, end, rest
< Uff, das ist echt sauteuer! Haben wir so viel bestellt? = Ugh, that's ridiculously expensive! Did we really order that much?
> Ja, ein Glas Wasser kostet hier genauso viel wie drei Tassen Kaffee! = Yes, a glass of water costs just as much as three cups of coffee here!
< Wir zahlen einfach gemeinsam. Die Hälfte für dich, die Hälfte für mich? = Let's just pay together. Half for you, half for me?
> Moment, das ist nicht fair! Ich hatte zwei Drittel vom Kuchen! = Wait, that's not fair! I had two thirds of the cake!
< Stimmt auch wieder. Dein Mathe-Tipp ist wenigstens einigermaßen nützlich. = Fair point. At least your maths tip is reasonably useful.
> Haha, danke! Und die Preise an der Wand sind von neunzehnhundertneunzig. Völlig nutzlos! = Haha, thanks! And the prices on the wall are from 1990. Completely useless!
< Oh, hör bitte auf, den Rest so laut zu schlürfen! = Oh, please stop slurping the last bit so loudly!
> Sorry! Laut dieser Statistik zahlen drei Viertel der Leute hier mit Karte. = Sorry! According to this statistic, three quarters of the people here pay by card.
< Ja, größtenteils stimmt das sicher. Geben wir noch zwei Euro fünfzig Trinkgeld? = Yes, that's probably mostly true. Shall we leave a two-euro-fifty tip?
> Klar, genau so machen wir das! = Sure, that's exactly how we'll do it!
r n6 | ein Glas Wasser = a glass of water ; zwei Drittel der Leute = two thirds of the people | How do Germans write three euros fifty? = 3,50 € / 3.50 € / 3/50 € | No "of" in quantities, comma for decimals | German skips "of" completely after quantities: ein Glas Wasser, eine Tasse Kaffee, ein Stück Kuchen. Fractions end in -tel (ein Viertel, zwei Drittel), and years in the 1900s are read as hundreds: neunzehnhundertneunzig (1990), never eintausendneunhundert... Watch punctuation too: German swaps comma and dot (3,50 € and 1.000)!
t Ein Glas Milch, bitte. = A glass of milk, please.
t Ich hätte gern zwei Stück Kuchen. / Ich hätte gerne zwei Stück Kuchen. / Ich möchte zwei Stück Kuchen. = I'd like two pieces of cake.
t Ein Drittel ist schon weg. = A third is already gone.
t Sie trinkt drei Tassen Tee am Tag. / Sie trinkt am Tag drei Tassen Tee. / Sie trinkt jeden Tag drei Tassen Tee. = She drinks three cups of tea a day.
q Warum sagt Tom „Das ist nicht fair“? = Weil er zwei Drittel vom Kuchen gegessen hat / Weil er gar keinen Kaffee hatte / Weil Ben kein Geld hat
q Wie viel Trinkgeld geben sie zusammen? = Zwei Euro fünfzig / Fünf Euro / Gar nichts
s Wir bezahlen die Miete und den Strom immer gemeinsam. = We always pay the rent and electricity together.
s Die Gruppe besteht größtenteils aus jungen Studierenden. = The group consists mostly of young students.
s Mein Spanisch ist nach einem Jahr einigermaßen okay. = After a year my Spanish is reasonably okay.
s Eine kleine App zum Rechnen ist im Alltag sehr nützlich. = A little calculator app is very useful in everyday life.
s Ohne Internet ist mein Handy fast nutzlos. = Without internet my phone is almost useless.
s Der Kaffee am Bahnhof ist genauso teuer wie hier. = Coffee at the station is just as expensive as it is here.
s Die Mieten in der Innenstadt sind inzwischen sauteuer! = Rents in the city centre are ridiculously expensive now!
s Du nimmst das größte Stück Kuchen — das ist nicht fair! = You're taking the biggest piece of cake — that's not fair!
s Bitte schlürf deine Suppe am Tisch nicht so laut! = Please don't slurp your soup so loudly at the table!
s Bringst du mir bitte ein Glas Wasser und ein Stück Brot? = Will you please bring me a glass of water and a piece of bread?
s Die Hälfte des Kuchens war nach fünf Minuten weg. = Half of the cake was gone after five minutes.
s Ich wurde neunzehnhundertneunzig in einer kleinen Stadt geboren. = I was born in 1990 in a small town.

# 109 | Funny English-speaker slips | Nora | f | Relaxing on the sofa at home. Nora affectionately teases Tom about his funniest early mistakes in German.
w sich irren | irre = astray | To be mistaken: wander off the right path.
w s Gelächter | lachen = laugh | Laughter (always das, no plural).
w ähnlich | | Similar, alike.
w verschieden | scheiden = separate | Different, distinct.
w e Schwäche | schwach = weak | Weakness (plural Schwächen).
w recht | | Quite, rather; also used in recht haben (to be right).
w war nur Spaß | Spaß = fun | Casual softener after teasing: just kidding!
w willst du mich veräppeln? | Apfel = apple | Playful slang: are you pulling my leg?
w r Klugscheißer | klug = clever, scheißen = shit | Cheeky teasing noun: smart-arse, know-it-all.
+ become, begin, hilfreich, Präpositionen, Lernenden, Quiz = become (EN), begin (EN), helpful, prepositions, learners, quiz
+ Fehler, Deutsch, Jahr, Jahren, seit, bekommen, werden, fragen, bitten, gibt, sind, kalt, mir = mistake, German, year, years, since/for, get/receive, become, ask, request, is/are, are, cold, to me
+ gelacht, erinnert, gesagt, gemeint, gewartet, gedacht, gehört, gemacht, gelernt = laughed, remembered, said, meant, waited, thought, heard, made, learnt
+ Arzt, Suppe, Kaffee, Tee, Bahnhof, Urlaub, Sommer, Film, Wort, Satz = doctor, soup, coffee, tea, station, holiday, summer, film, word, sentence
+ früher, heute, damals, wirklich, noch, schon, bloß, doch, einfach, natürlich, fast = formerly, today, back then, really, still, already, just, really, simply, of course, almost
+ klein, groß, lustig, peinlich, ehrlich, lieb, klar, falsch, richtig, gut = small, big, funny, embarrassing, honest, dear, clear, wrong, right, good
< Erinnerst du dich? Früher hast du mal gesagt: Ich bekomme ein Arzt! = Do you remember? You once said you were “getting a doctor” instead of becoming one!
> Oh nein, bekommen klingt ähnlich wie become! Ich habe mich geirrt! = Oh no, bekommen sounds like become! I got it wrong!
< Und das Gelächter war groß! Und fragen und bitten sind auch ganz verschieden. = And how everyone laughed! And fragen and bitten are quite different too.
> Haha, danke! Aber willst du mich veräppeln? Ich sage jetzt immer: seit zwei Jahren! = Haha, thanks! Are you pulling my leg, though? I always say seit zwei Jahren now!
< Sehr gut, kein „für zwei Jahre“ mehr! Und: mir ist kalt, nicht „ich bin kalt“! = Very good, no more “für zwei Jahre”! And: mir ist kalt, not “ich bin kalt”!
> Du bist echt ein Klugscheißer! / Na gut, du hast ja recht. = You're such a smart-arse!
< Hey, war nur Spaß! Kleine Schwächen hatte doch jeder am Anfang. = Hey, just kidding! Everyone had their little weaknesses at the start.
> Stimmt. Und ich interessiere mich für jede gute Regel — das ist recht hilfreich! = True. And I'm interested in every good rule — it's quite helpful!
< Und ich freue mich auf unseren nächsten Urlaub ganz ohne Fehler! = And I'm looking forward to our next holiday without any mistakes!
> Oh, ein paar kleine Fehler passieren sicher trotzdem! = Oh, I'm sure a few little mistakes will still happen!
r x17 | Ich lerne seit zwei Jahren Deutsch. = I've been learning German for two years. ; Ich werde Arzt (nicht: ich bekomme). = I'm becoming a doctor (not: I receive). | Which sentence avoids the English-speaker trap? = Es gibt hier viele Bücher. / Hier ist viele Bücher. / Ich bin kalt heute. | Top English-speaker traps fixed | Watch four classic direct translations: (1) ongoing time takes seit + present (ich wohne seit einem Jahr hier), (2) become is werden, never bekommen (= receive), (3) "there is/are" is es gibt (+ acc), (4) ask a question is fragen, ask a favour is bitten. Also pair verbs carefully: sich freuen über (now/past) vs auf (future), sprechen über, sich interessieren für! In casual teasing friends add war nur Spaß so it stays warm.
t Ich lerne seit einem Jahr Deutsch. / Ich lerne schon seit einem Jahr Deutsch. = I've been learning German for a year.
t Sie wird Lehrerin. = She's becoming a teacher.
t Mir ist kalt, und ich habe Hunger. = I'm cold and I'm hungry.
t Kann ich dich etwas fragen? / Darf ich dich etwas fragen? = Can I ask you something? | to a friend
q Was dachte Tom früher über das Wort „bekommen“? = Dass es „become“ bedeutet / Dass es „bring“ bedeutet / Dass es „begin“ bedeutet
q Worauf freut sich Nora am Ende? = Auf den nächsten Urlaub / Auf das Gelächter / Auf eine Prüfung
s Entschuldigung, ich habe mich bei dem Datum geirrt. = Sorry, I got the date wrong.
s Nach dem Witz brach im ganzen Raum lautes Gelächter aus. = After the joke the whole room burst out laughing.
s Die beiden Wörter klingen ähnlich, haben aber verschiedene Bedeutungen. = The two words sound similar but have different meanings.
s Unsere Ideen sind recht verschieden, aber beide sind gut. = Our ideas are quite different, but both are good.
s Präpositionen sind bei vielen Lernenden noch eine kleine Schwäche. = Prepositions are still a small weakness for many learners.
s Der Film über den Urlaub war recht lustig. = The film about the holiday was quite funny.
s Sei nicht sauer, der Kommentar war nur Spaß! = Don't be cross, I was only joking!
s Ein Ticket kostet fünfzig Euro? Willst du mich veräppeln? = A ticket costs fifty euros? Are you pulling my leg?
s Lukas ist bei jedem Quiz ein echter Klugscheißer! = Lukas is a real smart-arse at every quiz!
s Ich wohne schon seit zwei Jahren in dieser schönen Stadt. = I've lived in this lovely city for two years now.
s Ich möchte dich kurz um einen kleinen Gefallen bitten. = I'd like to ask you a small favour.
s Gibt es in der Nähe einen ruhigen Park? = Is there a quiet park nearby?

# 110 | Two registers, one voice | Nora | f | Evening on the sofa in Tom and Nora's new flat. Two glasses on the table, celebrating 110 chats and picking Tom's first real German book.
w s Kapitel | ~ | Chapter (same singular and plural).
w r Krimi | ~ | Crime thriller (short for Kriminalroman).
w e Leidenschaft | leiden = suffer/endure | Passion: feeling something deeply.
w r Mut | | Courage (same old root as English mood).
w e Begeisterung | Geist = spirit | Enthusiasm: being lifted in spirit.
w sich wohlfühlen | wohl = well, fühlen = feel | To feel comfortable, at home.
w ich seh eine Zukunft mit dir | seh = sehe | Warm spoken shortening: I see a future with you.
w du kannst mir alles sagen | | Warm trust phrase: you can tell me anything.
w immer das Gleiche mit dir | | Playful teasing: it's always the same with you!
+ Hundertzehn, geehrter, Kochbuch = a hundred and ten, honoured, cookbook
+ Sprache, Buch, Bücher, Geschichte, Geschichten, Alltag, Büro, Wort, Welt, Glas, Sofa, Abend, Weg, Stufe = language, book, books, story, stories, everyday life, office, word, world, glass, sofa, evening, path, level
+ angefangen, geschafft, gelesen, gesprochen, gelacht, gelernt, gewechselt, gefeiert, genommen, ausgewählt = started, managed, read, spoken, laughed, learnt, switched, celebrated, taken, picked
+ höflich, locker, stolz, ruhig, offen, stark, weit, echt, wirklich, endlich, heute, bald, sogar, schon, mal, doch, halt = polite, relaxed, proud, calm, open, strong, far, real, really, finally, today, soon, even, already, just, really, just
+ hundert, zehn, erste, nächste, beide, zusammen, hier, da, nach, über = hundred, ten, first, next, both, together, here, there, after, over
< Hundertzehn Gespräche geschafft! Weißt du noch, wie du im Flur nur Hallo gesagt hast? = A hundred and ten chats done! Do you remember when all you said in the hallway was Hallo?
> Kaum zu glauben! Damals brauchte ich viel Mut für jeden Satz. = Hard to believe! Back then I needed a lot of courage for every sentence.
< Und heute kannst du im Büro höflich bleiben und mit Freunden locker reden. = And today you can stay polite at the office and talk casually with friends.
> Am wichtigsten ist, dass ich mich in dieser Sprache wirklich wohlfühle. = The most important thing is that I really feel at home in this language.
< Ich spüre deine Begeisterung richtig! Hast du jetzt schon ein erstes Buch ausgewählt? = I can really feel your enthusiasm! Have you picked your first book yet?
> Na klar, einen Krimi! Du weißt doch, Lesen ist meine Leidenschaft. = Of course, a crime thriller! You know reading is my passion.
< Immer das Gleiche mit dir — Hauptsache spannend! Lies mal das erste Kapitel vor! = Always the same with you: as long as it's exciting! Go on, read me the first chapter!
> Mach ich gern. Und Nora: du kannst mir alles sagen. = Happy to. And Nora: you can tell me anything.
< Danke, Tom. Ich seh eine Zukunft mit dir — auf Deutsch und im Leben! = Thank you, Tom. I see a future with you — in German and in life!
> Auf uns beide und auf das nächste Kapitel! = To us both, and to the next chapter!
r - | Sehr geehrte Frau Weber, ich melde mich bei Ihnen. = Dear Frau Weber, I'll get back to you. ; Hey, ich ruf dich gleich zurück, okay? = Hey, I'll call you right back, okay? | Which line fits a warm chat with a close friend? = Hey, ich ruf dich gleich zurück! / Sehr geehrte Dame, ich melde mich. / Könnten Sie das Protokoll prüfen? | Two registers, one voice | Real German lives in two gears: polished standard German (Sie, full verb endings, clear connectors, exact tenses) for work and offices, and relaxed spoken German (du, modal particles like mal/doch/halt/eh, shortcuts like rein/raus/ich seh) for friends and love. If you can switch between the two, you're ready for real stories and whole German books. Congratulations on all 110 chats!
t Haben Sie morgen Zeit, Frau Weber? = Do you have time tomorrow, Frau Weber?
t Hast du morgen Zeit, Ben? = Do you have time tomorrow, Ben?
t Ich danke Ihnen für Ihre Hilfe. / Vielen Dank für Ihre Hilfe. / Danke für Ihre Hilfe. = Thank you for your help. | in an email to Frau Weber
t Danke für deine Hilfe, Lukas! = Thanks for your help, Lukas!
q Was für ein Buch hat Tom ausgewählt? = Einen Krimi / Ein Kochbuch / Eine Tagesordnung
q Was hat Nora Tom gesagt? = Ich seh eine Zukunft mit dir / Ich gehe ins Büro / Ich brauche mehr Geduld
s Das erste Kapitel hat mich sofort in die Geschichte gezogen. = The first chapter pulled me straight into the story.
s Am Wochenende lese ich auf dem Sofa gern einen spannenden Krimi. = At the weekend I like reading an exciting crime thriller on the sofa.
s Musik und Sprachen sind seit meiner Jugend meine große Leidenschaft. = Music and languages have been my great passion since my youth.
s Für einen neuen Anfang braucht man manchmal ein bisschen Mut. = Sometimes you need a little courage for a new beginning.
s Mit großer Begeisterung erzählte sie von ihrer Reise nach Wien. = With great enthusiasm she talked about her trip to Vienna.
s In unserer neuen Wohnung können wir uns endlich richtig wohlfühlen. = In our new flat we can finally feel really comfortable.
s Egal, wohin wir ziehen: ich seh eine Zukunft mit dir. = No matter where we move: I see a future with you.
s Wenn etwas schwer ist: du kannst mir alles sagen. = If something's hard, you can tell me anything.
s Schon wieder den Schlüssel vergessen? Immer das Gleiche mit dir! = Forgot the key again? It's always the same with you!
s Ich lese das zweite Kapitel heute Abend vor dem Schlafen. = I'm reading the second chapter tonight before bed.
s Sehr geehrter Herr Miller, vielen Dank für Ihre Begeisterung und Ihren Mut! = Dear Mr Miller, thank you very much for your enthusiasm and your courage!
s Im neuen Jahr beginnen wir zusammen ein ganz neues Kapitel. = In the new year we're starting a whole new chapter together.
`;

/* ---------- Reader ---------- */
const PATH = (() => {
  const out = [], cut = (s, by) => s.split(by).map(x => x.trim()), eq = s => { const i = s.indexOf(' = '); return i < 0 ? [s.trim(), ''] : [s.slice(0, i).trim(), s.slice(i + 3).trim()]; };
  const ask = s => { const [q, a] = eq(s), opts = cut(a, ' / '); return { q, a: opts[0], opts }; };
  let u = null;
  for (const raw of (PATH_TEXT_1 + PATH_TEXT_2 + PATH_TEXT_3 + PATH_TEXT_4).split('\n')) {
    const l = raw.trim(); if (!l) continue;
    const kind = l[0], rest = l.slice(1).trim();
    if (kind === '#') { const [n, title, who, sex, scene] = cut(rest, '|'); out.push(u = { n: +n, id: 'c' + n.padStart(2, '0'), level: +n <= 50 ? 'A1' : +n <= 80 ? 'A2' : 'B1', title, who, sex, scene, words: [], plus: [], lines: [], rule: null, drills: [], qs: [], say: [] }); }
    else if (kind === 'w') { const [de, clue = '', why = ''] = cut(rest, '|'); u.words.push({ de, clue, why }); }
    else if (kind === '+') { const [de, en] = eq(rest); u.plus.push({ de, en }); }
    else if (kind === '<' || kind === '>') { const [de, en] = eq(rest), [main, ...also] = cut(de, ' / '); u.lines.push({ me: kind === '>', de: main, also, en }); }
    else if (kind === 'r') { const [pat, ex, q, title, why] = cut(rest, '|'); u.rule = { pat: pat === '-' ? '' : pat, ex: cut(ex, ' ; ').map(x => { const [de, en] = eq(x); return { de, en }; }), ...ask(q), title, why }; }
    else if (kind === 't') { const [line, tip = ''] = cut(rest, '|'), [de, en] = eq(line), [main, ...also] = cut(de, ' / '); u.drills.push({ de: main, also, en, tip }); }
    else if (kind === 'q' || kind === 'Q') u.qs.push({ ...ask(rest), de: kind === 'q' });
    else if (kind === 's') { const [de, en] = eq(rest), [main, ...also] = cut(de, ' / '); u.say.push({ de: main, also, en }); }
  }
  for (const x of out) x.mine = x.lines.map((l, i) => l.me ? i : -1).filter(i => i >= 0);
  return out;
})();
