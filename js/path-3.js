/* A2 chats (units 51 to 80): everyday spoken German alongside standard real-world German.
   The format is explained in js/path.js. */
const PATH_TEXT_3 = `
# 51 | First week at the new job | Frau Weber | f | Your first Friday at a small Berlin office. Frau Weber stops by your desk.
w e Arbeit | ~ (false friend: not art) | Related to old English "earfoþ" (hardship).
w s Büro | bureau (~) | Always das Büro, plural die Büros.
w r Kollege | colleague (~) | Weak masculine noun: den Kollegen, dem Kollegen.
w passieren | to pass/happen (~) | Ends in -ieren, so no ge- in the past: ist passiert.
w erklären | klar = clear | To make clear: no ge- because of er-.
w versuchen | suchen = to search | To try out: no ge- because of ver-.
w klar | ~ | Means both "clear" and casual "sure!".
w gern geschehen | gern = gladly, geschehen = happened | Warm reply to danke: my pleasure!
w okay | ~ | Same as English OK, very common in speech.
+ erste, Woche, neuen, guten, guten Morgen = first, week, new (dative), good, good morning
+ lief, läuft, mir, Ihnen, Ihnen auch = went, is going, to me, to you (formal), to you too
+ passiert, erklärt, versucht, bezahlt, besucht, verkauft, studiert = happened, explained, tried, paid, visited, sold, studied
+ viel, viel Spaß, nette, netten, Kollegen, alles, alles klar = much, have fun, nice, nice (plural), colleagues, everything, all clear
+ Fragen, noch, immer, ruhig, gern, danke sehr = questions, still, always, calmly/feel free, gladly, thanks a lot
+ letzte, Monat, Firma, neue, Projekt, endlich, selbst, Kaffee, Chef, Rechnung, Kunde, E-Mail, Deutsch, Aufgabe = last, month, company, new, project, finally, yourself, coffee, boss, bill, customer, email, German, task
+ leider, bisher, richtig, schnell, verstanden, geschafft, vorbereitet = unfortunately, so far, really/right, fast, understood, managed, prepared
< Guten Morgen, Tom! Wie läuft Ihre erste Woche im Büro? = Good morning, Tom! How is your first week in the office going?
> Guten Morgen, Frau Weber! Die Arbeit macht mir echt Spaß. = Good morning, Frau Weber! I'm really enjoying the work.
< Das freut mich. Haben Sie einen netten Kollegen gefunden? = I'm glad to hear that. Have you found a nice colleague?
> Ja, Jonas hat mir gestern alles genau erklärt. = Yes, Jonas explained everything carefully to me yesterday.
< Sehr gut. Ist diese Woche etwas passiert, das schwer war? = Very good. Did anything happen this week that was difficult?
> Ich hab ein Programm nicht verstanden, aber ich hab es selbst versucht. / Ich habe ein Programm nicht verstanden, aber ich habe es selbst versucht. = I didn't understand a program, but I tried it myself.
< Klar, das ist am Anfang normal. Fragen Sie immer ruhig! = Sure, that's normal at the start. Always feel free to ask!
> Okay, danke sehr für die Hilfe! = Okay, thank you very much for the help!
< Gern geschehen! Viel Spaß noch heute! = My pleasure! Enjoy the rest of your day!
r t2 | Jonas hat mir alles erklärt. = Jonas explained everything to me. ; Ich hab es selbst versucht. = I tried it myself. | What is the past participle of bezahlen? = bezahlt / gebezahlt / begezahlt | No ge- on be-, ver-, er-, ent-, zer-, -ieren | Verbs that start with these unstressed prefixes or end in -ieren drop ge- in the Perfekt: erklärt, versucht, passiert, bezahlt, besucht, verkauft. In casual speech Tom also shortens habe to hab.
q Wer hat Tom alles erklärt? = Ein Kollege / Der Chef / Frau Weber
q Was sagt Frau Weber nach „Danke sehr“? = Gern geschehen! / Auf Wiedersehen! / Es tut mir leid!
s Die Arbeit im Büro gefällt mir gut. = I like the work in the office.
s Mein Kollege hat mir das Programm erklärt. = My colleague explained the program to me.
s Was ist gestern im Büro passiert? = What happened in the office yesterday?
s Ich habe die Aufgabe selbst versucht. = I tried the task myself.
s Das Büro ist heute sehr ruhig. = The office is very quiet today.
s Der Kollege hat schon viel erklärt. = The colleague has already explained a lot.
s Klar, ich komme sofort! = Sure, I'm coming right away!
s Gern geschehen, ich helfe Ihnen gern. = My pleasure, I'm happy to help you.
s Okay, wir machen das morgen. = Okay, we'll do that tomorrow.
s Die Arbeit fängt um neun Uhr an. = Work starts at nine o'clock.
s Hast du das dem Kunden schon erklärt? = Have you already explained that to the customer?
s So etwas ist mir noch nie passiert. = Something like that has never happened to me.

# 52 | Flatmate mornings | Lukas | m | Saturday morning in the shared kitchen. Lukas is already making coffee; Tom shuffles in half-asleep.
w aufwachen | auf = up, wachen = to be awake | Separable: ich wache auf, bin aufgewacht.
w aufstehen | auf = up, stehen = to stand | Separable + sein in past: bin aufgestanden.
w einkaufen | ein = in, kaufen = to buy | Separable: ich kaufe ein, habe eingekauft.
w anrufen | an = at, rufen = to call | Separable: ich rufe an, habe angerufen.
w frühstücken | früh = early, Stück = piece | Early bite! Participle: gefrühstückt.
w s Müsli | ~ | Always das Müsli, very German breakfast word.
w ich bin hundemüde | Hund = dog, müde = tired | Word for word: dog-tired.
w hast du Hunger? | Hunger = hunger | Literally: do you have hunger?
w was essen wir heute? | essen = to eat, heute = today | Everyday flatmate question.
+ aufgewacht, aufgestanden, eingekauft, angerufen, angekommen, aufgemacht, gefrühstückt = woken up, got up, shopped, called, arrived, opened, had breakfast
+ schon, früh, Brötchen, Milch, Eier, Mama, gleich, mal, komm, setz dich = already, early, bread rolls, milk, eggs, mum, in a moment, just, come, sit down
+ Kaffee, fertig, nee, erst, halb, zehn, nachher, noch, dann, ja, na ja = coffee, ready, nope, only, half, ten, later, still, then, yes, well
+ bin, bist, müde, hundemüde, wach, wachst, stehst, kaufe, kaufst, rufe, rufst, frühstückst = am, are, tired, dog-tired, awake, wake up (you), get up (you), shop (I), shop (you), call (I), call (you), have breakfast (you)
+ Joghurt, Obst, Brot, Käse, Honig, Tisch, Küche, heute Morgen, gestern Abend, Samstag, Sonntag, später, Uhr, bald = yoghurt, fruit, bread, cheese, honey, table, kitchen, this morning, yesterday evening, Saturday, Sunday, later, o'clock, soon
+ habe, hab, hast, hat, hatte, möchte, willst, machen, essen, trinken, holen, kochen, schlafen = have, have (spoken), have (you), has, had, would like, want, to make, to eat, to drink, to fetch, to cook, to sleep
< Morgen, Tom! Du siehst ja noch halb im Schlaf aus. = Morning, Tom! You still look half asleep.
> Ich bin hundemüde. Ich bin erst um halb zehn aufgewacht. = I'm dog-tired. I only woke up at half past nine.
< Wann bist du aufgestanden? = When did you get up?
> Gerade eben! Hast du schon eingekauft? = Just now! Have you already been shopping?
< Ja, ich hab Brötchen und Milch geholt. Und Mama hat angerufen. / Ja, ich habe Brötchen und Milch geholt. Und Mama hat angerufen. = Yes, I fetched bread rolls and milk. And Mum called.
> Oh, schön! Hast du Hunger? = Oh, nice! Are you hungry?
< Klar, ich hab noch nicht gefrühstückt. Was essen wir heute? = Sure, I haven't had breakfast yet. What are we eating today?
> Ich mach uns Müsli mit Milch und Obst! / Ich mache uns Müsli mit Milch und Obst! = I'm making us muesli with milk and fruit!
< Mega! Und danach rufe ich Mama kurz zurück. = Awesome! And afterwards I'll call Mum back briefly.
r t3 | Ich bin um halb zehn aufgewacht. = I woke up at half past nine. ; Hast du schon eingekauft? = Have you already been shopping? | What is the past participle of anrufen? = angerufen / geanrufen / anrufen | Separable verbs trap ge- in the middle | With separable prefixes (auf-, ein-, an-, ab-, aus-), ge- slips right between prefix and stem: aufgestanden, eingekauft, angerufen. Notice aufwachen and aufstehen take sein in the past. In spoken German, habe becomes hab and mache becomes mach.
q Wann ist Tom aufgewacht? = Um halb zehn / Um sieben Uhr / Um acht Uhr
q Was hat Lukas schon gemacht? = Er hat eingekauft / Er hat Müsli gemacht / Er hat geschlafen
s Ich bin heute um sieben Uhr aufgewacht. = I woke up at seven o'clock today.
s Bist du am Sonntag spät aufgestanden? = Did you get up late on Sunday?
s Wir haben gestern zusammen eingekauft. = We went shopping together yesterday.
s Meine Mutter hat mich heute Morgen angerufen. = My mother called me this morning.
s Wann frühstückst du unter der Woche? = When do you have breakfast during the week?
s Ich esse jeden Morgen Müsli mit Joghurt. = I eat muesli with yoghurt every morning.
s Ich bin hundemüde nach der Arbeit! = I'm dog-tired after work!
s Hast du Hunger? Es gibt Brot und Käse. = Are you hungry? There's bread and cheese.
s Was essen wir heute Abend? = What are we eating tonight?
s Ich habe das Müsli noch nicht gegessen. = I haven't eaten the muesli yet.
s Lukas hat die Brötchen schon geholt. = Lukas has already fetched the bread rolls.
s Ich wache ohne Wecker nie früh auf. = I never wake up early without an alarm.

# 53 | Spoken German I: Modal particles | Ben | m | Sitting at a corner café table with your friend Ben as rain taps the window.
w eigentlich | eigen = own | Means "actually" — softens questions and shifts expectations.
w trotzdem | Trotz = defiance | Means "nevertheless / even so" — verb stays in place 2.
w e Sprache | sprechen = to speak | Related to English "speech" — always die Sprache.
w s Café | ~ | Loanword from French, always das Café.
w r Regen | ~ | Related to English "rain" — der Regen.
w halt | halten = to hold | Spoken particle: "just, that's how it is".
w eh | ~ | Spoken twin of sowieso: "anyway".
w also | ~ | NOT English "also"! It means "so / well".
w egal | equal (via French) | Means "doesn't matter / whatever".
+ mal, doch, schon, denn, eben, ja, bloß, ruhig = just/once (softener), surely/after all, already/certainly, then (curious), just (like halt), indeed (shared knowledge), just (urgent), feel free
+ regnet, draußen, ganze, ganzen, komisch, anders, Buch, Lehrbuch, Leute, Alltag, echt, genau, stimmt = is raining, outside, whole, whole (acc), weird, different, book, textbook, people, everyday life, really, exactly, true
+ kleinen, Worte, Wort, Satz, klingt, weicher, natürlicher, sag, sagst, schaust, guckst, versteh, verstehe = small, words, word, sentence, sounds, softer, more natural, say, say (you), look (you), watch (you), understand (spoken), understand
+ mir egal, macht mir nichts, keine Lust, rein, gehen, sitzen, bleiben, trinken, lernen, reden, wissen, warten, Kaffee, Tee, Kuchen = I don't care, doesn't matter to me, no desire, inside, go, sit, stay, drink, learn, talk, know, wait, coffee, tea, cake
+ ach so, na ja, weißt du, weiß ich, mach, machst, komm, hör = oh I see, well, you know, I know, do (spoken), do (you), come, listen
< Also, draußen regnet es schon wieder. = So, it's raining outside again.
> Egal! Im Café ist es doch warm. = Doesn't matter! It's warm in the café after all.
< Stimmt. Sag mal, verstehst du die Leute hier eigentlich? = True. Tell me, do you actually understand the people here?
> Na ja, im Buch klingt die Sprache echt anders. = Well, in the book the language sounds really different.
< Das ist halt so! Wir sagen dauernd mal, doch, halt und eh. = That's just how it is! We constantly say mal, doch, halt and eh.
> Trotzdem gefällt mir das. Es klingt viel weicher! = Still, I like that. It sounds much softer!
< Genau! Komm, trink mal deinen Kaffee, der wird eh kalt. = Exactly! Come on, drink your coffee, it's getting cold anyway.
> Ach so, und mit doch? Das heißt „du weißt es doch“? = Oh I see, and with doch? That means "you know it after all"?
< Ja! Und beim Regen bleiben wir eh noch hier sitzen. = Yes! And with the rain we'll stay sitting here anyway.
r - | Sag mal, verstehst du die Leute eigentlich? = Tell me, do you actually understand the people? ; Der wird eh kalt. = It's getting cold anyway. | Which particle makes a request sound friendly and casual? = mal / deshalb / obwohl | Modal particles: halt, mal, doch, eh | These tiny unstressed words give everyday German its warmth and tone — textbooks often drop them. mal softens requests ("Sag mal!"), halt shrugs ("Das ist halt so"), doch points to something you both know ("Es ist doch warm"), and eh is spoken sowieso ("anyway"). In formal writing, prefer sowieso or einfach instead of eh and halt.
q Warum ist die Sprache im Café anders als im Buch? = Weil man halt, mal, doch und eh sagt / Weil es keinen Kaffee gibt / Weil niemand Deutsch spricht
q Was machen Tom und Ben, weil es draußen regnet? = Sie bleiben im Café sitzen / Sie gehen nach Hause / Sie kaufen ein Buch
s Eigentlich wollte ich heute nicht rausgehen. = Actually I didn't want to go out today.
s Der Regen ist stark, trotzdem gehen wir ins Café. = The rain is heavy, nevertheless we're going into the café.
s Deutsch ist eine interessante Sprache. = German is an interesting language.
s Dieses kleine Café hat sehr guten Kuchen. = This small café has very good cake.
s Bei diesem Regen bleibe ich lieber zu Hause. = In this rain I'd rather stay at home.
s Das ist halt nicht so einfach. = That's just not so simple.
s Ich bin eh gleich fertig. = I'll be done in a moment anyway.
s Also, was machen wir jetzt? = So, what are we doing now?
s Mir ist das Wetter heute egal. = I don't care about the weather today.
s Hör mal, das klingt doch super! = Listen, that sounds great after all!
s Ich verstehe die Sprache eigentlich schon ganz gut. = Actually I already understand the language quite well.
s Trotzdem muss ich noch viel lernen. = Nevertheless I still have a lot to learn.

# 54 | At the doctor's office | Dr. Richter | m | A Tuesday morning at Dr. Richter's practice. Formal Sie throughout.
w e Praxis | doctor's practice (~) | Always die Praxis, plural die Praxen.
w r Hausarzt | Haus = house, Arzt = doctor | Your regular family doctor / GP.
w r Schmerz | smart (pain) | Often plural: Schmerzen.
w r Rücken | ridge | Same old root as English "ridge" — der Rücken.
w s Medikament | medication (~) | Always das Medikament, plural Medikamente.
w e Untersuchung | untersuchen = to examine | Every -ung noun is die!
w total | ~ | Very common in spoken German: totally.
w keine Sorge | keine = no, Sorge = worry | Reassuring phrase: don't worry!
w sowieso | ~ | Standard version of casual eh: anyway.
+ tut weh, tun weh, wehtut, seit, drei, Tagen, helfen, hilft, geholfen, passen, passt, fehlen, fehlt, gefallen, gefällt, gehören, gehört, danken, danke = hurts, hurt, hurts (sub), since, three, days, to help, helps, helped, to suit/fit, suits, to be missing, is missing, to please, pleases, to belong, belongs, to thank, thank
+ Ihnen, mir, dem, der, Patienten, Patientin, Arzt, Ärztin, Tablette, Tabletten, Bewegung, Stuhl, Bett, Kopf, Hals, Bauch = to you (formal), to me, to the (m/n), to the (f), patient (m), patient (f), doctor (m), doctor (f), tablet, tablets, movement, chair, bed, head, throat, stomach
+ herzlich, willkommen, bitte, nehmen Sie Platz, kurz, nachsehen, verschreibe, verschreibt, täglich, zweimal, viel, trinken, spazieren gehen, gute Besserung = warmly, welcome, please, have a seat, briefly, take a look, prescribe (I), prescribes, daily, twice, lots, drink, go for a walk, get well soon
+ sitze, arbeite, ganzen, Tag, lang, stark, leichte, leichten, bekommen, brauche, wollen, sollen, darf, kann, wirklich, bald, besser, sehr = sit (I), work (I), whole, day, long, strong, light, light (acc), get, need (I), want, should, may, can, really, soon, better, very
+ Dr., Dr = doctor (title), doctor (title)
+ Herr, Frau, guten Tag, auf Wiedersehen, Termin, Uhr, Morgen, heute, gestern = Mr, Ms/Mrs, good day, goodbye, appointment, o'clock, morning, today, yesterday
< Guten Tag, Tom, willkommen in meiner Praxis! Was fehlt Ihnen denn? = Good day, Tom, welcome to my practice! What is troubling you?
> Guten Tag, Herr Dr. Richter. Mir tut der Rücken total weh. = Good day, Dr. Richter. My back hurts a lot.
< Seit wann haben Sie diese Schmerzen? = Since when have you had this pain?
> Seit drei Tagen. Ich sitze im Büro den ganzen Tag. = Since three days ago. I sit in the office all day.
< Dann mache ich erst eine kurze Untersuchung. Passt Ihnen das? = Then I'll do a quick examination first. Does that suit you?
> Ja, danke. Ich wollte sowieso bald zum Hausarzt gehen. = Yes, thank you. I wanted to go to the GP soon anyway.
< Keine Sorge! Es ist nicht schlimm. Dieses Medikament hilft Ihnen schnell. = Don't worry! It's not serious. This medicine will help you quickly.
> Vielen Dank, Herr Doktor! Das hilft mir wirklich sehr. = Thank you very much, Doctor! That really helps me a lot.
< Gern! Und gehen Sie jeden Tag kurz spazieren. Das tut dem Rücken gut. = Gladly! And go for a short walk every day. That's good for your back.
r c7 | Was fehlt Ihnen denn? = What's troubling you? ; Dieses Medikament hilft Ihnen schnell. = This medicine helps you quickly. | Choose the correct pronoun with helfen: Ich helfe ___ gern. = dir / dich / du | Verbs that take dative | helfen, passen, fehlen, gefallen, gehören, danken and wehtun always take the dative (mir, dir, ihm, ihr, Ihnen, dem Mann, der Frau). English uses a direct object ("help you"), German uses "help to you". Notice the formal Sie becomes Ihnen in dative — never Sie!
q Wo hat Tom Schmerzen? = Im Rücken / Im Kopf / Im Hals
q Was gibt Dr. Richter Tom gegen die Schmerzen? = Ein Medikament / Einen Kaffee / Eine Aufgabe
s Die Praxis von meinem Hausarzt ist sehr modern. = My GP's practice is very modern.
s Mein Hausarzt hat mir gut geholfen. = My GP helped me well.
s Haben Sie starke Schmerzen im Rücken? = Do you have strong pain in your back?
s Der Rücken tut mir nach dem Sitzen weh. = My back hurts after sitting.
s Dieses Medikament gehört dem Patienten. = This medicine belongs to the patient.
s Die Untersuchung dauert nur zehn Minuten. = The examination only takes ten minutes.
s Ich bin heute total müde von der Arbeit. = I'm totally tired from work today.
s Keine Sorge, die Untersuchung tut nicht weh! = Don't worry, the examination doesn't hurt!
s Ich muss sowieso noch zur Praxis gehen. = I have to go to the practice anyway.
s Ich danke Ihnen für die schnelle Hilfe. = Thank you for the quick help.
s Passt Ihnen der Termin am Dienstag? = Does the appointment on Tuesday suit you?
s Was fehlt dem Patienten heute? = What is wrong with the patient today?

# 55 | A broken bike at the shop | Anna | f | Outside your flat. Your bicycle chain came off and your neighbour Anna knows a good workshop nearby.
w zeigen | to show (~) | Takes dative person + accusative thing: zeig mir das!
w holen | haul | Same old root as English "haul" — to fetch.
w e Ecke | edge | Corner — always die Ecke (an der Ecke).
w r Fuß | foot | Cognate: zu Fuß = on foot.
w r Stadtteil | Stadt = town, Teil = part | Gender comes from der Teil!
w nah | nigh | Related to English "nigh" / near.
w kein Ding | kein = no, Ding = thing | Casual spoken "no biggie / no worries".
w super | ~ | Everyday positive reaction: super!
w na klar | na = well, klar = sure | Warm casual "of course!".
+ Fahrrad, Rad, kaputt, Werkstatt, Mechaniker, Nachbarin, Kette, Reifen, Kind, Kindern, Straße, Bahnhof, Laden, Weg = bike, bike (short), broken, workshop, mechanic, female neighbour, chain, tyre, child, children (dat), street, station, shop, way
+ zeig, zeigst, zeigt, hol, holst, geholt, erkläre, bringe, schau, guck, laufe, laufen, gehe, gehen, fahre, fahren = show, show (you), shows, fetch, fetch (you), fetched, explain (I), bring (I), look, look (casual), walk (I), to walk, go (I), to go, ride (I), to ride
+ meinem, meiner, meinen, einem, einer, diesem, dieser, dem, der, den, zu Fuß, um die Ecke, gleich da, hier, da, bei, mit, aus, von, nach, zu, an = my (dat m/n), my (dat f), my (dat pl), a (dat m/n), a (dat f), this (dat m/n), this (dat f), the (dat m/n), the (dat f), the (dat pl), on foot, around the corner, right there, here, there, at/near, with, from, of/from, to, to, at
+ kannst, kann, soll, muss, danke, bist, echt, lieb, los, zusammen, hin, heute, morgen, schnell, gut = can (you), can (I), should, must, thanks, are, really, kind, off/go, together, there, today, tomorrow, quickly, good
+ Werkstatt, Mann, Frau, Freunden = workshop, man, woman, friends (dat pl)
< Hey Anna! Mein Fahrrad ist kaputt. Kennst du hier eine Werkstatt? = Hey Anna! My bike is broken. Do you know a workshop around here?
> Na klar! Direkt an der Ecke bei dem kleinen Bahnhof. = Of course! Right on the corner by the small station.
< Ist die wirklich so nah? = Is it really that close?
> Ja, fünf Minuten zu Fuß! Zeig sie doch mal dem Mann dort! = Yes, five minutes on foot! Go show it to the man there!
< Danke! Ich hol kurz noch das Rad aus dem Hof. / Danke! Ich hole kurz noch das Rad aus dem Hof. = Thanks! I'll just quickly grab the bike from the courtyard.
> Kein Ding, ich geh mit dir hin! / Kein Ding, ich gehe mit dir hin! = No biggie, I'll walk over with you!
< Oh, das ist super lieb. Ich mag diesen Stadtteil echt. = Oh, that's super kind. I really like this district.
> Ich auch! Und der Mann hilft den Kindern immer sogar kostenlos. = Me too! And the man even always helps the children for free.
< Echt? Dann geb ich ihm aber ein Trinkgeld! = Really? Then I'll definitely give him a tip!
+ Hof, sogar, kostenlos, geb, gebe, ihm, Trinkgeld = courtyard, even, for free, give (spoken), give, to him, tip
r c3 | Direkt an der Ecke bei dem Bahnhof. = Right on the corner by the station. ; Der Mann hilft den Kindern. = The man helps the children. | Choose the dative ending: Ich zeige es ___ Frau. = der / dem / den | Dative endings: m, r, m, n | After dative verbs or prepositions (mit, bei, zu, von, aus, nach), articles change to dem (m), der (f), dem (n), den (pl + -n on the noun): m, r, m, n! Watch the extra -n on plural nouns like Kindern and Freunden. In spoken German, bei dem often fuses to beim, zu dem to zum, and an dem to am.
q Wo ist die Werkstatt? = An der Ecke beim Bahnhof / Im anderen Stadtteil / Neben dem Café
q Wie gehen Tom und Anna zur Werkstatt? = Zu Fuß / Mit dem Bus / Mit dem Auto
s Zeig dem Mechaniker das kaputte Fahrrad! = Show the mechanic the broken bike!
s Ich muss das Rad bei der Werkstatt holen. = I have to fetch the bike from the workshop.
s Der Laden ist gleich um die Ecke. = The shop is right around the corner.
s Wir gehen heute zu Fuß zur Arbeit. = We're walking to work today.
s In diesem Stadtteil wohnen viele Freunde. = Many friends live in this district.
s Meine Wohnung ist sehr nah am Bahnhof. = My flat is very close to the station.
s Kein Ding, ich helfe meiner Nachbarin gern! = No biggie, I'm happy to help my neighbour!
s Die Werkstatt ist super, danke für den Tipp! = The workshop is super, thanks for the tip!
s Na klar, du kannst mit meinem Rad fahren. = Of course, you can ride my bike.
s Ich gebe den Kindern eine kleine Karte. = I'm giving the children a small card.
s Er wohnt bei einer netten Frau. = He lives with a nice woman.
s Wir reden mit dem Mann an der Ecke. = We're talking to the man on the corner.

# 56 | Getting ready for Friday night | Lukas | m | Friday evening at the flat. You and Lukas are getting ready to meet friends.
w sich freuen | Freude = joy | Reflexive: ich freue mich auf (+ future) / über (+ now).
w duschen | douche (~) | Reflexive optional (ich dusche / ich dusche mich).
w waschen | wash (~) | Reflexive! ich wasche mich, aber: ich wasche mir die Hände.
w fühlen | feel (~) | Reflexive: ich fühle mich gut / müde.
w e Jeans | ~ | Plural form in German too, takes die.
w s Gesicht | sehen = to see | Always das Gesicht, plural die Gesichter.
w ausgehen | aus = out, gehen = to go | Separable: wir gehen heute aus!
w was machen wir heute Abend? | Abend = evening | Classic Friday flatmate question.
w e Party | ~ | Always die Party, plural die Partys.
+ freue, freu, freust, freut, mich, dich, sich, uns, mir, dir, beeile, beeilen, ziehe, ziehst, anziehen, an, um, fühle, fühlst, fühlt, wasche, wäschst, dusche, duschst = look forward (I), look forward (spoken), look forward (you), looks forward, myself, yourself, oneself, ourselves, to myself, to yourself, hurry (I), to hurry, put on (I), put on (you), to put on, on, change (clothes), feel (I), feel (you), feels, wash (I), wash (you), shower (I), shower (you)
+ Hände, Gesicht, Haare, Jacke, Schuhe, neue, blauen, schwarzes, weißes, schick, fertig, gleich, auf, die, den, der, das, nach, erst = hands, face, hair, jacket, shoes, new, blue, black, white, smart/stylish, ready, soon/right away, forward to, the, the, the, the, to, first
+ Freitag, heute Abend, morgen, Freunde, Freunden, Jonas, Club, Bar, Musik, spät, schon, mal, doch, los, echt, total, krass = Friday, tonight, tomorrow, friends, friends (dat), Jonas, club, bar, music, late, already, just, after all, go, really, totally, intense
+ kommst, gehst, gehen, zieh, beeil, warte, trag, trage, ziehen, nehme, nimmt, finde, findest, sag, denk = come (you), go (you), go, put on (imp), hurry (imp), wait, wear (imp), wear (I), pull/put, take (I), takes, think (I), think (you), say, think
+ blaues, rotes, sauber, müde, gut, schlecht, toll, super, krank, allein, zusammen = blue, red, clean, tired, good, bad, great, super, ill, alone, together
< Hey Tom, was machen wir heute Abend? Gehen wir endlich mal aus? = Hey Tom, what are we doing tonight? Are we finally going out?
> Klar! Wir können zu Jonas auf die Party gehen! = Sure! We can go to Jonas's party!
< Mega, Jonas freut sich auch schon total! Ich geh noch kurz duschen. / Mega, Jonas freut sich auch schon total! Ich gehe noch kurz duschen. = Awesome, Jonas is really excited too! I'm just going to take a quick shower.
> Okay, beeil dich ein bisschen. Wir wollen um neun los. = Okay, hurry up a bit. We want to leave at nine.
< Bin gleich fertig! Ich wasche mir nur noch die Hände. = Ready in a minute! I'm just washing my hands.
> Was ziehst du an? Die blaue Jeans? = What are you putting on? The blue jeans?
< Ja, die blaue Jeans und das weiße Hemd. Ich wasche noch kurz mein Gesicht. Wie fühlst du dich? = Yes, the blue jeans and the white shirt. I'm just quickly washing my face. How are you feeling?
> Ich fühl mich heute richtig gut! Ich freu mich auf die Musik. / Ich fühle mich heute richtig gut! Ich freue mich auf die Musik. = I'm feeling really good today! I'm looking forward to the music.
< Dann los, lass uns ausgehen! = Then let's go, let's go out!
+ blaue, weißen, weiße, Hemd = blue (f/pl), white (dat/weak), white (n), shirt
r c11 | Jonas freut sich auch schon total! = Jonas is really excited too! ; Wie fühlst du dich? = How are you feeling? | Choose the right pronoun: Lukas wäscht ___ das Gesicht. = sich / mich / dich | Reflexives: mich, dich, sich, uns | Reflexive verbs bounce back to the person doing the action: ich freue mich, du beeilst dich, er/sie/es zieht sich an, wir freuen uns. Watch out when you add a body part: ich wasche mir die Hände (dative mir, not mich!). In everyday speech ich freue mich often becomes ich freu mich.
q Wohin gehen Tom und Lukas heute Abend? = Auf eine Party / Ins Büro / In die Praxis
q Was wäscht sich Lukas noch kurz? = Sein Gesicht / Seine Schuhe / Seine Jacke
s Ich freue mich sehr auf das Wochenende! = I'm really looking forward to the weekend!
s Nach dem Sport muss ich erst duschen. = After sport I have to shower first.
s Vor dem Essen wasche ich mir die Hände. = Before eating I wash my hands.
s Wie fühlst du dich heute? Schon besser? = How are you feeling today? Better already?
s Diese Jeans passt mir wirklich gut. = These jeans fit me really well.
s Lukas wäscht sich das Gesicht vor der Party. = Lukas washes his face before the party.
s Am Freitag gehen wir mit Freunden aus. = On Friday we're going out with friends.
s Was machen wir heute Abend nach dem Kino? = What are we doing tonight after the cinema?
s Die Party bei Jonas war echt toll! = The party at Jonas's was really great!
s Er fühlt sich in Berlin schon zu Hause. = He already feels at home in Berlin.
s Beeil dich, wir gehen gleich aus! = Hurry up, we're going out right away!
s Lukas freut sich über die Einladung zur Party. = Lukas is happy about the invitation to the party.

# 57 | Rearranging the flat | Anna | f | Saturday afternoon. Anna drops by to help you move furniture in your flat.
w stellen | stand | Action (upright): ich stelle die Lampe hin (wohin? -> acc).
w legen | lay | Action (flat): ich lege das Buch hin (wohin? -> acc).
w setzen | set/seat | Action (sitting): ich setze mich hin (wohin? -> acc).
w s Wohnzimmer | wohnen = to live, Zimmer = room | Living room — gender comes from das Zimmer.
w s Schlafzimmer | schlafen = to sleep, Zimmer = room | Bedroom — also das Zimmer.
w r Kleiderschrank | Kleider = clothes, Schrank = cupboard | Wardrobe — der Schrank gives the gender.
w von mir aus | von = from, mir = me, aus = out | Casual "fine by me / I don't mind".
w cool | ~ | Used constantly in spoken German.
w finde ich super | finden = to find | Natural casual opinion: I think that's great!
+ Lampe, Sofa, Tisch, Stuhl, Teppich, Buch, Bücher, Bild, Ecke, Fenster, Wand, Tür, Boden, Bett, Regal, Kiste = lamp, sofa, table, chair, rug, book, books, picture, corner, window, wall, door, floor, bed, shelf, box
+ stell, stellst, stellt, stehen, steht, leg, legst, legt, liegen, liegt, setz, setzt, sitzen, sitzt, schieben, schwer = put upright (imp), put (you), puts, stand, stands, lay (imp), lay (you), lays, lie, lies, sit (imp), sits, sit, sits, push, heavy
+ ins, aufs, ans, in die, an die, auf den, in den, neben den, neben dem, hinter den, hinter dem, unter den, vor das, vor dem, zwischen = into the (n), onto the (n), to the (n), into the (f), against the (f), onto the (m), into the (m), next to the (m acc), next to the (m dat), behind the (m acc), behind the (m dat), under the (m acc), in front of the (n acc), in front of the (n dat), between
+ links, rechts, vorn, hinten, hier, dort, drüben, jetzt, besser, viel, noch, mal, doch, vielleicht, genau, okay = left, right, front, back, here, there, over there, now, better, much, still, just, after all, maybe, exactly, okay
+ hängen, hängt, pause, machen, erst, Kaffee, müde, Wohnung, Zimmer, Platz, Licht, sauber, groß, klein = hang, hangs, break, make, first, coffee, tired, flat, room, space, light, clean, big, small
< Wo wollen wir den Kleiderschrank hinstellen? = Where do we want to put the wardrobe?
> Stellen wir ihn lieber ins Schlafzimmer, neben die Tür! = Let's put it in the bedroom instead, next to the door!
< Cool! Dann steht er nicht so im Weg. Und die Lampe? = Cool! Then it isn't in the way so much. And the lamp?
> Ich stell sie ins Wohnzimmer, genau ans Fenster! / Ich stelle sie ins Wohnzimmer, genau ans Fenster! = I'm putting it in the living room, right by the window!
< Ja, da steht sie gut! Wohin legst du die Bücher? = Yes, it sits well there! Where are you putting the books?
> Ich leg sie erst mal auf den Tisch. / Ich lege sie erst mal auf den Tisch. = I'm just laying them on the table for now.
< Von mir aus! Und jetzt setzen wir uns kurz aufs Sofa! = Fine by me! And now let's sit down on the sofa for a second!
> Finde ich super. Wir sitzen hier mit Kaffee und schauen mal! = I think that's great. We'll sit here with coffee and take a look!
< Echt krass, wie viel größer das Wohnzimmer jetzt aussieht! = Really wild how much bigger the living room looks now!
+ hinstellen, Weg, erst mal, schauen, sieht, größer, aussieht = put down, way, for now, look, looks, bigger, looks
r c14 | Ich stell die Lampe ans Fenster. = I put the lamp by the window. ; Da steht sie gut! = It stands well there! | Choose the right verb: Das Buch ___ auf dem Tisch. = liegt / legt / stellt | Action vs position: stellen/stehen, legen/liegen, setzen/sitzen | German uses pairs! Action verbs (movement, wohin? + accusative) are regular: stellen (put upright), legen (lay flat), setzen (seat). Position verbs (rest, wo? + dative) stay put: stehen, liegen, sitzen. Think: you put the lamp (stellt -> ans Fenster), and then it stands there (steht -> am Fenster).
q Wohin stellen Tom und Anna den Kleiderschrank? = Ins Schlafzimmer / Ins Wohnzimmer / In die Küche
q Wo liegen die Bücher am Ende? = Auf dem Tisch / Auf dem Boden / Im Schrank
s Stell die Lampe bitte in die Ecke! = Please put the lamp in the corner!
s Die Lampe steht jetzt neben dem Fenster. = The lamp is standing next to the window now.
s Ich lege meine Jacke auf den Stuhl. = I'm laying my jacket on the chair.
s Die Bücher liegen schon auf dem Tisch. = The books are already lying on the table.
s Wir setzen uns kurz auf das neue Sofa. = We sit down briefly on the new sofa.
s Unser Wohnzimmer sieht jetzt viel ruhiger aus. = Our living room looks much calmer now.
s Das Schlafzimmer hat endlich mehr Platz. = The bedroom finally has more space.
s Der Kleiderschrank steht links an der Wand. = The wardrobe stands on the left against the wall.
s Von mir aus können wir das Sofa dort stehen lassen. = Fine by me, we can leave the sofa standing there.
s Die Idee mit der Ecke ist echt cool! = The idea with the corner is really cool!
s Dass wir das heute schaffen, finde ich super! = I think it's great that we're getting this done today!
s Wo willst du die Kiste hinstellen? = Where do you want to put the box?

# 58 | Planning a weekend trip to Hamburg | Ben | m | Sunday evening on the sofa with a laptop, planning a weekend trip north with Ben.
w reisen | Reise = trip | Takes sein in the past: ich bin gereist.
w e Bahn | ~ | Both train/railway and metro/tram compounds (U-Bahn, S-Bahn).
w e Fahrt | fahren = to drive/go | Always die Fahrt, plural die Fahrten.
w s Wetter | weather (~) | Always das Wetter (no plural!).
w s Ladegerät | laden = to charge, Gerät = device | Gender from das Gerät!
w hoffentlich | hoffen = to hope | Very handy word: hopefully.
w lass uns wegfahren | lassen = to let, wegfahren = go away | Natural suggestion: let's get away!
w auf jeden Fall | jeden = every, Fall = case | Definitely / in any case!
w soll ich was mitbringen? | was = etwas, mitbringen = bring along | Classic spoken offer!
+ Wochenende, Samstag, Freitag, Sonntag, morgen, früh, spät, zusammen, allein, mit dem, mit der, nach, ans, Meer, Hafen, Hotel, Karte, Tickets, Rucksack, Koffer = weekend, Saturday, Friday, Sunday, tomorrow, early, late, together, alone, with the (m/n), with the (f), to, to the, sea, harbour, hotel, ticket/map, tickets, backpack, suitcase
+ reise, reisst, reist, gereist, fahren, fährst, fährt, dauert, nehmen, nimmst, buche, buchst, packe, packst, vergessen, vergiss, bring, bringe, mit = travel (I), travel (you), travels, travelled, go, go (you), goes, lasts, take, take (you), book (I), book (you), pack (I), pack (you), forget, forget (imp), bring, bring (I), along
+ drei, Stunden, zwei, vier, Minuten, Uhr, schnell, billig, teuer, schön, warm, kalt, Regen, Sonne, Jacke, Kamera, Snacks, Wasser, Handy = three, hours, two, four, minutes, o'clock, fast, cheap, expensive, nice, warm, cold, rain, sun, jacket, camera, snacks, water, phone
+ hast, Lust, Bock, Zeit, losfahren, zurückkommen, bleiben, sehen, spazieren, Fischbrötchen, essen, mal, doch, ja, klar, cool, genau = have, desire, mood (cas), time, set off, come back, stay, see, walk, fish roll, eat, just, after all, yes, sure, cool, exact
< Ben, komm, lass uns wegfahren! Wie wär's mit Hamburg? = Ben, come on, let's go away! How about Hamburg?
> Auf jeden Fall! Ich reise total gern mit der Bahn. = Definitely! I really love travelling by train.
< Wie lange dauert die Fahrt? = How long does the journey take?
> Nur zwei Stunden! Wir fahren am Freitag früh mit der Bahn nach Hamburg. = Only two hours! We'll go to Hamburg by train early on Friday.
< Perfekt! Hoffentlich spielt das Wetter mit. = Perfect! Hopefully the weather plays along.
> Ich packe eh eine Jacke ein. Vergiss dein Ladegerät nicht! = I'm packing a jacket anyway. Don't forget your charger!
< Hab ich schon auf der Liste! Soll ich was mitbringen? = Already on my list! Should I bring anything?
> Ja, bring mal Snacks für die Fahrt mit! Ich buche heute Abend die Tickets. = Yes, bring some snacks for the journey! I'll book the tickets tonight.
< Super, dann treffen wir uns Freitag um acht am Bahnhof! = Great, then we'll meet at the station at eight on Friday!
+ nächstes, wie wär's, spielt mit, packe ein, hab ich, Liste, perfekter, perfekt = next, how about, plays along, pack (I), have I, list, perfect, perfect
r w6 | Wir fahren am Freitag früh mit der Bahn nach Hamburg. = We're going to Hamburg early on Friday by train. ; Ich buche heute Abend die Tickets. = I'm booking the tickets tonight. | Put the parts in Time, Manner, Place order: Wir fahren ___. = morgen mit der Bahn nach Hamburg / nach Hamburg morgen mit der Bahn / mit der Bahn nach Hamburg morgen | Time, Manner, Place | In German neutral sentences, extra details come in a strict rhythm: Wann? (Time) -> Wie? (Manner) -> Wo/Wohin? (Place). So: morgen (T) mit der Bahn (M) nach Hamburg (P). You can put Time first for emphasis (Am Freitag fahren wir...), and the rest still keeps Manner before Place!
q Wohin wollen Tom und Ben am Wochenende fahren? = Nach Hamburg / Nach München / Nach Wien
q Was soll Tom für die Fahrt mitbringen? = Snacks / Eine Lampe / Ein Sofa
s Ich reise am liebsten mit der Bahn. = I prefer travelling by train.
s Die Bahn fährt heute Morgen sehr pünktlich. = The train is running very punctually this morning.
s Die Fahrt nach Hamburg dauert nur zwei Stunden. = The journey to Hamburg only takes two hours.
s Wie wird das Wetter am Samstag in Hamburg? = What will the weather be like on Saturday in Hamburg?
s Ich habe mein Ladegerät zu Hause vergessen. = I forgot my charger at home.
s Hoffentlich bleibt es morgen trocken. = Hopefully it stays dry tomorrow.
s Komm, lass uns wegfahren — ans Meer! = Come on, let's go away — to the sea!
s Ich komme auf jeden Fall mit! = I'm definitely coming along!
s Soll ich was mitbringen für die Fahrt? = Should I bring anything for the journey?
s Wir fahren morgen zusammen mit dem Zug nach Hamburg. = We're going to Hamburg together by train tomorrow.
s Ohne Ladegerät ist mein Handy bald leer. = Without a charger my phone will soon be dead.
s Wir gehen am Samstag ruhig durch den Hafen. = We're walking calmly through the harbour on Saturday.
+ pünktlich, wird, trocken, leer, Hafen, liebsten = punctual, becomes/will be, dry, empty/dead, harbour, most gladly

# 59 | Missed train at Hauptbahnhof | Schaffnerin | f | On the platform at Berlin Hauptbahnhof. You just missed your connecting train and speak to the conductor (Schaffnerin).
w r Anschluss | anschließen = to connect | Der Anschluss (or Anschlusszug): connecting train.
w e Abfahrt | abfahren = to depart | Opposite of die Ankunft (arrival).
w r Sitzplatz | sitzen = to sit, Platz = place | Always der Sitzplatz, plural Sitzplätze.
w ankommen | an = at, kommen = to come | Separable + sein: ist angekommen!
w leihen | lend | Strong verb ei-ie-ie: lieh, geliehen!
w e Nummer | number (~) | Phone, house, or train number — die Nummer.
w schon gut | schon = already, gut = good | Warm forgiving reply: it's all right.
w toll | ~ | Everyday "great!" (or dryly ironic if things go wrong).
w und dann? | und = and, dann = then | Everyday prompt to keep a story or answer going.
+ Entschuldigung, Zug, Gleis, Hauptbahnhof, Bahnsteig, Ticket, Fahrkarte, Verspätung, Minute, Minuten, nächste, nächsten, Stunde, später, halben, endlich = excuse me, train, platform/track, main station, platform, ticket, ticket, delay, minute, minutes, next, next (dat/acc), hour, later, half, finally
+ verpasst, geblieben, blieb, bleiben, geschrieben, schrieb, schreiben, gestiegen, stieg, steigen, lieh, geliehen, angekommen, ankommt, komme, kommt, fährt, zeigt = missed, stayed, stayed (past), to stay, written, wrote, to write, climbed/got on, got on (past), to climb/get on, lent, lent (pp), arrived, arrives, come (I), comes, departs, shows
+ konnte, musste, durfte, bin, ist, sind, war, habe, haben, hatte, mein, meine, meinen, kein, keine, einen, eine, ein, dieses, dieser, diesem, dem, der, den, auf, in, mit, bei, nach, für, um, von, noch, leider, sofort, gleich, dort, da = could, had to, was allowed, am, is, are, was, have, have (pl/Sie), had, my, my (f/pl), my (m acc), no, no (f/pl), a (m acc), a (f), a (n), this (n), this (f), this (dat), the (dat m/n), the (f), the (m acc), on, in, with, at, to, for, at, from, still, unfortunately, right away, soon, there, there
+ Stift, Handy, Akku, Powerbank, kurz, schnell, ruhig, bitte, danke, vielen Dank, tut mir leid, ja, nein, leider = pen, phone, battery, power bank, briefly, quickly, calmly, please, thanks, many thanks, sorry, yes, no, unfortunately
+ Frau, Herr, Schaffnerin, Mann = Ms, Mr, conductor (f), man
< Entschuldigung! Ist der Zug nach Hamburg schon weg? = Excuse me! Is the train to Hamburg already gone?
> Ja, leider! Ich hab den Anschluss verpasst. / Ja, leider! Ich habe den Anschluss verpasst. = Yes, unfortunately! I missed the connecting train.
< Oh je! Da haben Sie Pech gehabt. Der vorherige Zug blieb wegen einer Störung stehen. = Oh dear! Bad luck. The previous train stopped because of a fault.
> Und dann? Wann ist die nächste Abfahrt? = And then? When is the next departure?
< In einer halben Stunde, auf Gleis acht. Da kommen Sie um zwei Uhr an. = In half an hour, on platform eight. You'll arrive there at two o'clock.
> Toll, vielen Dank! Ist mein Sitzplatz noch gültig? = Great, thanks a lot! Is my seat still valid?
< Ich schreibe Ihnen die neue Nummer kurz auf. Haben Sie einen Stift? = I'll quickly write the new number down for you. Do you have a pen?
> Oh, ich bin ohne Stift los. Ein Mann im Zug lieh mir vorhin seinen! = Oh, I left without a pen. A man on the train lent me his earlier!
< Schon gut, ich hab noch einen! Hier ist Ihre Nummer. Gute Reise! = It's all right, I've still got one! Here's your number. Have a good trip!
+ Oh je, Pech, vorherige, Störung, gültig, schreibe auf, vorhin, seinen, Ihre, gute Reise = oh dear, bad luck, previous, disruption, valid, write down (I), a little while ago, his, your (formal), have a good trip
r s1 | Der vorherige Zug blieb stehen. = The previous train stopped. ; Ein Mann lieh mir seinen Stift. = A man lent me his pen. | Which past pair matches bleiben? = blieb, geblieben / blub, geblubben / bleibte, gebleibt | Strong verb family ei-ie-ie | Strong verbs with -ei- often flip to -ie- in both Präteritum and Partizip II: bleiben -> blieb -> geblieben, schreiben -> schrieb -> geschrieben, steigen -> stieg -> gestiegen, leihen -> lieh -> geliehen. Spot the pattern and you learn four families at once! (And some short ones go ei-i-i: schneiden -> schnitt.)
q Wann fährt der nächste Zug ab? = In einer halben Stunde / In zwei Stunden / Morgen früh
q Warum hatte der vorherige Zug ein Problem? = Wegen einer Störung / Wegen Regen / Ohne Grund
s Ich habe gestern meinen Anschluss verpasst. = I missed my connecting train yesterday.
s Die Abfahrt ist heute auf Gleis vier. = The departure is on platform four today.
s Haben Sie schon einen Sitzplatz gebucht? = Have you already booked a seat?
s Wann wird der Zug in Berlin ankommen? = When will the train arrive in Berlin?
s Kannst du mir kurz deinen Stift leihen? = Can you lend me your pen briefly?
s Meine Freundin hat mir einen Schirm geliehen. = My friend lent me an umbrella.
s Können Sie mir die Nummer vom Gleis geben? = Can you give me the platform number?
s Schon gut, das kann jedem passieren! = It's all right, that can happen to anyone!
s Ein freier Sitzplatz am Fenster, wie toll! = A free seat by the window, how great!
s Und dann? Wann fährt der nächste Zug? = And then? When does the next train leave?
s Wir blieben zwei Stunden am Hauptbahnhof. = We stayed two hours at the main station.
s Er schrieb mir die Abfahrt auf einen Zettel. = He wrote the departure time on a slip of paper for me.
+ gebucht, Schirm, jedem, freier, Zettel, vom = booked, umbrella, everyone (dat), free, slip of paper, of/from the

# 60 | Spoken German II: Contractions & shortcuts | Ben | m | Meeting Ben outside a snack bar (Imbiss). You missed his voice note and laugh over how fast real Germans speak.
w s Handy | ~ | German false-anglicism for mobile phone!
w r Imbiss | im- + Biss (bite) | A quick bite spot — snack bar.
w schicken | ~ | Everyday verb: to send (a message, photo, voice note).
w bekommen | be- + kommen | NOT "become"! It means "to get / receive".
w wahrscheinlich | wahr = true, Schein = appearance | True-seeming -> probably.
w naja | na = well, ja = yes | Spoken hesitation: well, hmm.
w hab mein Handy nicht gehört | hab = habe | Classic spoken apology for a missed call.
w macht nix | nix = nichts | Spoken twin of macht nichts: never mind!
w krass | ~ | Huge spoken favourite: wild, intense, crazy!
+ hab, mach, geh, brauch, seh, geb, gibt's, geht's, wie geht's, nix, nee, mal, grad, drüber, wär's, für's, ins, aufs, beim, zum, zur, vom = have (spoken), do (spoken), go (spoken), need (spoken), see (spoken), give (spoken), there is (spoken), goes it (spoken), how's it going, nothing (spoken), nope (spoken), once (spoken), right now (spoken), about it (spoken), would be (spoken), for the, into the, onto the, at the, to the (m/n), to the (f), from the
+ Nachricht, Sprachnachricht, Sprachi, Anruf, gehört, geschickt, bekommen, wahrscheinlich, erst, gerade, gleich, später, noch, schon, hier, da, weg, los, kurz, lang = message, voice note, voice note (slang), call, heard, sent, received, probably, only, just now, right away, later, still, already, here, there, gone, go, short, long
+ Hunger, Döner, Pommes, Currywurst, Bier, Cola, Wasser, kalt, heiß, lecker, laut, voll, schnell, klar, genau, echt, total, okay, egal = hunger, doner kebab, chips, currywurst, beer, cola, water, cold, hot, tasty, loud, full, fast, sure, exact, really, totally, okay, doesn't matter
+ ich, du, er, sie, es, wir, mir, dir, mich, dich, mein, dein, dein, deine, das, der, die, den, dem, ein, eine, einen, was, wie, wo, wann, aber, und, oder, nicht, kein, keine, auch, sehr, so = I, you, he, she, it, we, to me, to you, me, you, my, your, your, your (f/pl), the, the, the, the, the, a, a, a, what, how, where, when, but, and, or, not, no, no (f/pl), too, very, so
+ sorry, bist, bin, war, hast, hat, hatte, hol, hole, bestell, bestelle, komm, komme, trink, trinke, ess, esse, reden, reden wir, schreib = sorry, are, am, was, have (you), has, had, grab (spoken), grab (I), order (spoken), order (I), come, come (I), drink, drink (I), eat, eat (I), talk, let's talk, write (spoken)
< Hey, sorry! Ich hab mein Handy nicht gehört. = Hey, sorry! I didn't hear my phone.
> Macht nix! Ich bin eh grad erst beim Imbiss angekommen. = Never mind! I only just arrived at the snack bar anyway.
< Krass, wie schnell du schreibst! Hab deine Nachricht aber nicht bekommen. = Crazy how fast you type! Didn't get your message though.
> Naja, hier gibt's fast kein Netz! Ich schicke dir nachher noch ein Foto. / Naja, hier gibt es fast kein Netz! Ich schick dir nachher noch ein Foto. = Well, there's almost no signal here! I'll send you a photo later.
< Nee, passt schon! Wie geht's dir überhaupt? = Nah, it's all good! How are you doing anyway?
> Gut! Ich hab echt Hunger. Gibt's hier gute Pommes? = Good! I'm really hungry. Are there good chips here?
< Klar, die besten! Ich hol uns zwei, und du suchst einen Platz. / Klar, die besten! Ich hole uns zwei, und du suchst einen Platz. = Sure, the best! I'll grab us two, and you look for a seat.
> Wahrscheinlich kommen wir spät heim, oder? = We'll probably get home late, right?
< Nee, ich mach heute früh Schluss. Morgen muss ich früh raus! = Nah, I'm calling it a night early today. I have to be up early tomorrow!
+ passt schon, überhaupt, Netz, besten, suchst, heim, Schluss, raus, nachher = all good, at all, signal, best, look for (you), home, finish, out, later
r - | Ich hab mein Handy nicht gehört. = I didn't hear my phone. ; Gibt's hier gute Pommes? = Are there good chips here? | What is the full standard version of „Nee, nix!“? = Nein, nichts! / Na klar, nicht! / Nie, noch! | Spoken contractions and shortcuts | Everyday German clips final -e on ich-verbs (hab, mach, geh, hol, schick), fuses es onto verbs (gibt's = gibt es, geht's = geht es, wär's = wäre es), and turns nichts into nix, nein into nee, and gerade into grad. Use these with friends — keep full standard forms (habe, mache, nichts, nein) in emails and formal speech.
q Warum hat Tom Bens Handy-Nachricht nicht gehört? = Er hat sein Handy nicht gehört / Er war im Büro / Er hat geschlafen
q Was holt Ben beim Imbiss? = Zwei Pommes / Zwei Kaffee / Einen Apfelkuchen
s Ich habe mein neues Handy gestern bekommen. = I received my new phone yesterday.
s Der Imbiss an der Ecke hat bis spät offen. = The snack bar on the corner is open late.
s Kannst du mir das Foto gleich schicken? = Can you send me the photo right away?
s Wir haben noch keine Antwort bekommen. = We haven't got an answer yet.
s Wahrscheinlich regnet es heute Abend noch. = It'll probably rain later tonight.
s Naja, ganz so einfach ist das nicht. = Well, it's not quite that simple.
s Sorry, ich hab mein Handy nicht gehört! = Sorry, I didn't hear my phone!
s Du hast keine Zeit heute? Macht nix! = You don't have time today? Never mind!
s Wie krass ist diese neue Serie denn?! = How wild is this new series?!
s Gibt's heute im Imbiss wieder Currywurst? = Is there currywurst at the snack bar again today?
s Ich mach nix mehr heute Abend, ich bin müde. = I'm not doing anything else tonight, I'm tired.
s Nee, ich geh heute nicht mehr raus. = Nah, I'm not going back out today.
+ offen, Serie, wieder, mehr = open, series, again, more

# 61 | Meeting Nora at a bookshop café | Nora | f | Saturday afternoon in a cosy bookshop café in Berlin. You strike up a conversation with Nora at the counter.
w r Apfelkuchen | r Apfel + r Kuchen | Last word Kuchen gives der!
w r Käsekuchen | r Käse + r Kuchen | Last word Kuchen gives der!
w e Innenstadt | innen + e Stadt | Last word Stadt gives die!
w e Altstadt | alt + e Stadt | Last word Stadt gives die!
w e Postkarte | e Post + e Karte | Last word Karte gives die!
w treffen | ~ | Often with sich: wir treffen uns!
w genau mein Ding | Ding = thing | Warm casual "right up my street!".
w ich bin ein bisschen nervös | nervös = nervous | Honest, charming line when meeting someone new.
w wie wär's mit morgen? | wär's = wäre es | Sweet natural way to ask for a next meet-up.
+ Buchladen, Buchcafé, Buch, Bücher, Roman, Seite, Geschichte, Fensterplatz, Tisch, frei, besetzt, Tee, Kaffee, Stück, lecker, wirklich, gern, schön, nett, warm, gemütlich, ruhig = bookshop, book café, book, books, novel, page, story, window seat, table, free, taken, tea, coffee, piece, tasty, really, gladly, lovely, nice, warm, cosy, calm
+ treff, treffe, triffst, trifft, getroffen, lache, lachst, lese, liest, sitzen, sitze, setzen, setzt, nehme, nimmst, nimmt, suche, suchst, finde, findest, kenne, kennst, wohne, wohnst = meet (spoken), meet (I), meet (you), meets, met, laugh (I), laugh (you), read (I), read (you), sit, sit (I), sit down, sits down, take (I), take (you), takes, look for (I), look for (you), find (I), find (you), know (I), know (you), live (I), live (you)
+ schreib, schreibe, schreibst, kaufen, kaufe, kaufst, bringe, bringen, erzähl, erzähle, lern, lerne, reden, reden wir, geh, gehen, spazieren = write (spoken), write (I), write (you), buy, buy (I), buy (you), bring (I), bring, tell (spoken), tell (I), learn (spoken), learn (I), talk, let's talk, go (spoken), go, walk
+ meine, mein, meinen, deine, dein, deinen, uns, dich, mich, dir, mir, sie, er, ihr, ihn, hier, da, dort, oft, immer, manchmal, noch, schon, auch, mal, doch, halt, eh, echt, total, super, cool, oh, hm = my, my, my, your, your, your, us, you, me, to you, to me, she/they, he, her (dat), him (acc), here, there, over there, often, always, sometimes, still, already, too, just, after all, just, anyway, really, totally, super, cool, oh, hm
+ nebenan, dort drüben, hinten, vorn, am Fluss, Berlin, Spree, heute, gestern, morgen, nächstes, nächster, gute, guter, gutes = next door, over there, at the back, at the front, by the river, Berlin, Spree, today, yesterday, tomorrow, next (n), next (m), good (f), good (m), good (n)
< Hallo! Ist dieser Platz hier noch frei? = Hello! Is this seat here still free?
> Ja, klar! Ich bin Tom. Setz dich gern! = Yes, sure! I'm Tom. Feel free to sit down!
< Danke, ich bin Nora! Ich nehme einen Apfelkuchen und einen Tee. = Thanks, I'm Nora! I'm having an apple cake and a tea.
> Und ich den Käsekuchen. Ein Buchladen mit Café ist genau mein Ding! = And I'm having the cheesecake. A bookshop with a café is right up my street!
< Meins auch! Ich hab hier sogar eine Postkarte aus der Altstadt gefunden. = Mine too! I even found a postcard from the old town here.
> Echt cool! Wohnst du nah an der Innenstadt? = Really cool! Do you live close to the town centre?
< Ja, gleich um die Ecke. Ich bin ein bisschen nervös, aber ich treffe gern neue Leute. = Yes, right around the corner. I'm a bit nervous, but I like meeting new people.
> Ich bin auch ein bisschen nervös, ehrlich gesagt! Aber es ist echt schön hier. = I'm a bit nervous too, to be honest! But it's really lovely here.
< Wollen wir uns bald noch mal treffen? = Shall we meet up again soon?
> Wie wär's mit morgen? Ein Spaziergang an der Spree? = How about tomorrow? A walk along the Spree?
+ meins, sogar, ehrlich gesagt, Spaziergang, noch mal = mine (n), even, to be honest, walk, again
r g8 | Ich nehme einen Apfelkuchen. = I'm having an apple cake. ; Eine Postkarte aus der Altstadt. = A postcard from the old town. | What gender is das Arbeitszimmer (die Arbeit + das Zimmer)? = das / die / der | Compound nouns take the last word's gender | German glues nouns together like Lego, and the LAST word always decides the gender: der Apfel + der Kuchen = der Apfelkuchen; die Post + die Karte = die Postkarte; die Arbeit + das Zimmer = das Arbeitszimmer. Even long ones follow this single rule — always read from the right!
q Welchen Kuchen nimmt Tom im Café? = Den Käsekuchen / Den Apfelkuchen / Keinen Kuchen
q Was schlägt Tom für morgen vor? = Einen Spaziergang an der Spree / Einen Film im Kino / Einen Kaffee im Büro
s Der Apfelkuchen hier schmeckt wie bei Oma. = The apple cake here tastes like Grandma's.
s Magst du Käsekuchen oder Apfelkuchen lieber? = Do you prefer cheesecake or apple cake?
s Die Innenstadt ist am Samstag immer sehr voll. = The town centre is always very crowded on Saturday.
s Wir gehen nachher durch die alte Altstadt. = Afterwards we're walking through the old town.
s Ich schreibe meiner Mutter eine Postkarte. = I'm writing my mother a postcard.
s Sollen wir uns morgen um drei Uhr treffen? = Shall we meet tomorrow at three o'clock?
s Ein ruhiges Café mit Büchern ist genau mein Ding! = A quiet café with books is right up my street!
s Ich bin ein bisschen nervös vor dem Treffen. = I'm a bit nervous before the meeting.
s Wie wär's mit morgen nach der Arbeit? = How about tomorrow after work?
s Das Buchcafé liegt mitten in der Innenstadt. = The book café is right in the middle of the town centre.
s Ich habe die Postkarte in dem Buchladen gekauft. = I bought the postcard in the bookshop.
s Nora und Tom treffen sich morgen an der Spree. = Nora and Tom are meeting tomorrow by the Spree.
+ schmeckt, Oma, magst, lieber, mitten, ersten, Treffen, alte = tastes, Grandma, like (you), rather/prefer, right in the middle, first, meeting, old

# 62 | Walking along the Spree | Nora | f | Sunday afternoon. You and Nora stroll along the river Spree in soft sunshine.
w e Sonne | sun (~) | Always die Sonne (die Sonne scheint).
w r Vogel | fowl | Related to English "fowl" — plural die Vögel.
w e Blume | bloom (~) | Always die Blume, plural die Blumen.
w s Viertel | vier = four, Teil = part | Quarter / neighbourhood — das Viertel.
w ruhig | Ruhe = quiet/rest | Calm, quiet, peaceful.
w besonders | ~ | Especially — great qualifier!
w schönes Wetter heute | schön = lovely, Wetter = weather | Classic warm starter on a walk.
w erzähl mir mehr | erzählen = to tell | Warm, engaged listener phrase!
w worauf hast du Lust? | worauf = on what | Natural spoken "what are you in the mood for?".
+ scheint, scheinen, Himmel, Fluss, Wasser, Brücke, Bank, Park, Baum, Bäume, Luft, Frühling, Sommer, Wind, Licht, Weg, Leute, Musik, Eis, Café, Wein = shines, shine, sky, river, water, bridge, bench, park, tree, trees, air, spring, summer, wind, light, path, people, music, ice cream, café, wine
+ dieser, diese, dieses, diesem, diesen, jeder, jede, jedes, jedem, jeden, welcher, welche, welches, welchem, welchen, mancher, manche, manches = this (m), this (f), this (n), this (dat m/n), this (m acc), every (m), every (f), every (n), every (dat m/n), every (m acc), which (m), which (f), which (n), which (dat m/n), which (m acc), some (m), some (f), some (n)
+ Vögel, Blumen, singen, blühen, riechen, laufen, spazieren, sitzen, setzen, hören, hörst, sehen, siehst, kennst, zeige, zeig, liebe, liebst, mag, magst, finde, findest = birds, flowers, sing, bloom, smell, walk, stroll, sit, sit down, hear, hear (you), see, see (you), know (you), show (I), show, love (I), love (you), like (I), like (you), find (I), find (you)
+ mir, dir, mich, dich, uns, ich, du, wir, man, hier, dort, da, sehr, so, echt, total, wirklich, mal, doch, ja, noch, schon, fast, ganz, zusammen, langsam, weiter, danach, später = to me, to you, me, you, us, I, you, we, one, here, there, there, very, so, really, totally, truly, just, after all, yes, still, already, almost, quite, together, slowly, further, afterwards, later
+ lachst, lache, gefällt, gefällt mir, wunderbar, warm, hell, laut, schön, schönste, beste, beste Zeit, dein, deine, mein, meine, auf, an, in, über, neben, von, aus, für = laugh (you), laugh (I), pleases, I like, wonderful, warm, bright, loud, lovely, prettiest, best, best time, your, your (f/pl), my, my (f/pl), on, at, in, over, next to, from, out of, for
+ Familie, Heimat, Studium, Stadt, Berlin, Musik, Gitarre, Jahr, Jahre, Monat, Tag, Tage = family, hometown, studies, city, Berlin, music, guitar, year, years, month, day, days
< Schönes Wetter heute, oder? Die Sonne scheint richtig warm! = Lovely weather today, right? The sun is shining really warmly!
> Ja, total schön! Ich mag dieses Viertel an der Spree besonders. = Yes, really lovely! I especially like this neighbourhood by the Spree.
< Hör mal, jeder Vogel hier singt heute! Und schau, diese Blume da! = Listen, every bird here is singing today! And look, that flower there!
> Hier ist es auch so ruhig. Welcher Weg führt zur alten Brücke? = It's so calm here too. Which path leads to the old bridge?
< Dieser hier rechts! Und erzähl mir mehr von dir — seit wann wohnst du in Berlin? = This one here on the right! And tell me more about yourself — since when have you lived in Berlin?
> Seit einem Jahr. Mir gefällt diese Stadt an jedem Tag mehr! = Since a year ago. I like this city more every day!
< Das klingt schön! Worauf hast du Lust nach dem Spaziergang? = That sounds lovely! What are you in the mood for after the walk?
> Auf ein Eis! Oder wir sitzen einfach noch auf dieser Bank. = For an ice cream! Or we just sit on this bench a bit longer.
< Eis in der Sonne! Perfekter Plan! = Ice cream in the sun! Perfect plan!
+ führt, alten, Jahr, seit einem, einfacher, einfach, perfekter, Plan, Spaziergang, oder = leads, old (dat), year, for a, simpler, simply, perfect, plan, walk, or
r c16 | Ich mag dieses Viertel. = I like this neighbourhood. ; Jeder Vogel hier singt. = Every bird here is singing. | Fill in the right ending: ___ Blume riecht gut. (dies-) = Diese / Dieser / Dieses | der-words copy der, die, das | Words like dieser, jeder, welcher and mancher steal the exact ending of der (-er), die (-e), das (-es), den (-en), dem (-em). So: der Vogel -> dieser Vogel, die Blume -> diese Blume, das Viertel -> dieses Viertel, an dem Tag -> an jedem Tag! No guessing needed once you know the gender.
q Was mag Tom an der Spree besonders? = Dieses ruhige Viertel / Die lauten Autos / Den Regen
q Worauf hat Tom nach dem Spaziergang Lust? = Auf ein Eis / Auf die Arbeit / Auf ein Medikament
s Im Frühling scheint die Sonne endlich wieder länger. = In spring the sun finally shines longer again.
s Jeden Morgen singt ein Vogel vor meinem Fenster. = Every morning a bird sings outside my window.
s Welche Blume gefällt dir am besten? = Which flower do you like best?
s In diesem Viertel gibt es viele alte Bäume. = There are many old trees in this neighbourhood.
s Auf dieser Bank ist es wunderbar ruhig. = On this bench it's wonderfully quiet.
s Dieser Tee schmeckt heute besonders gut. = This tea tastes especially good today.
s Schönes Wetter heute, lass uns rausgehen! = Lovely weather today, let's go outside!
s Das klingt spannend — erzähl mir mehr! = That sounds exciting — tell me more!
s Worauf hast du Lust: Eis oder Kaffee? = What are you in the mood for: ice cream or coffee?
s Welcher Weg ist kürzer zur Brücke? = Which path is shorter to the bridge?
s An jedem warmen Tag gehen wir an den Fluss. = On every warm day we go to the river.
s Diese Blumen riechen wirklich toll. = These flowers smell really great.
+ länger, besten, spannend, kürzer, warmen, riechen = longer, best, exciting, shorter, warm (dat), smell

# 63 | Cooking disaster at the flat | Lukas | m | Tuesday evening in the shared kitchen. You and Lukas attempt a proper dinner — and lose the battle.
w ziehen | tug (no, related to tow!) | Strong verb ie-o-o: zog, gezogen.
w verlieren | for-lose | Strong verb ie-o-o: verlor, verloren!
w e Pfanne | pan (~) | Always die Pfanne, plural die Pfannen.
w r Deckel | deck/cover | Lid — der Deckel!
w r Ofen | oven (~) | Always der Ofen, plural die Öfen.
w abziehen | ab- + ziehen | To peel off (or subtract): zog ab, abgezogen!
w riecht lecker! | riechen = to smell | What you say before things burn!
w sollen wir was bestellen? | was = etwas | Classic rescue question after a kitchen fail.
w ich hab Bock auf Pizza | Bock = mood (slang) | Very natural spoken "I'm craving pizza!".
+ Rauch, Qualm, heiß, verbrannt, schwarz, Rezept, Zettel, Folie, Haut, Knoblauch, Zwiebel, Zwiebeln, Tomaten, Nudeln, Pizza, Öl, Herd, Topf, Küche, Fenster, Tür, auf = smoke, thick smoke, hot, burnt, black, recipe, slip of paper, foil, skin, garlic, onion, onions, tomatoes, pasta, pizza, oil, stove, pot, kitchen, window, door, open
+ zog, gezogen, zog ab, abgezogen, verlor, verloren, flog, geflogen, schloss, geschlossen, gebrannt, brennt, mach, machst, machen, mach auf, zu, zieh, zieh ab, hol, fallen, gefallen, fiel = pulled, pulled (pp), peeled off, peeled off (pp), lost, lost (pp), flew, flown, closed, closed (pp), burnt, is burning, turn/do, do (you), make, open up, closed, pull, peel off, grab, fall, fallen, fell
+ riecht, schmeckt, lecker, schlimm, krass, egal, schnell, sofort, schon, noch, wieder, alles, nichts, nix, ich, du, wir, mir, dir, mich, das, die, der, den, dem, aus, in, auf, von, vom, mit, zu, an = smells, tastes, tasty, bad, wild, doesn't matter, fast, right away, already, still, again, all, nothing, nothing (spoken), I, you, we, to me, to you, me, the, the, the, the, the, out, in, on, from, from the, with, to, on
+ Bestellung, Lieferdienst, Margherita, Salami, halb, Stunde, da, weg, fertig, oh nein, haha, haha! = order, delivery service, Margherita, salami, half, hour, here, gone, ready, oh no, haha, haha
+ vergiss, vergessen, bitte, mal, doch, ja, nee, halt, eh, echt, total, genau, super, okay, los, jetzt, gerade = forget (imp), forgotten, please, just, after all, yes, nope, just, anyway, really, totally, exact, super, okay, go, now, right now
< Oh, das riecht lecker! Was brätst du da? = Oh, that smells delicious! What are you frying there?
> Nudeln mit Tomaten und Knoblauch! Ich hab gerade das Rezept im Ofen gesucht. = Pasta with tomatoes and garlic! I was just looking for the recipe in the oven.
< Warte — äh, warum kommt Rauch aus der Pfanne?! = Wait — uh, why is smoke coming out of the pan?!
> Oh nein! Der Deckel flog hoch, und ich verlor das Rezept! = Oh no! The lid flew up, and I lost the recipe!
< Schnell, zieh die Pfanne vom Herd! Ich mach das Fenster auf! = Quick, pull the pan off the stove! I'm opening the window!
> Und ich hab die Folie nicht vom Deckel abgezogen! = And I didn't peel the foil off the lid!
< Haha, krass! Die Küche ist eh voll Rauch. Sollen wir was bestellen? = Haha, wild! The kitchen's full of smoke anyway. Shall we order something?
> Auf jeden Fall! Ich hab Bock auf Pizza! = Definitely! I'm craving pizza!
< Ich auch! Und dann schließen wir die Küche bis morgen! = Me too! And then we'll close the kitchen until tomorrow!
+ brätst, äh, flog hoch, warte, schließen = frying (you), uh, flew up, wait, close
r s2 | Der Deckel flog hoch. = The lid flew up. ; Ich verlor das Rezept. = I lost the recipe. | What are the past forms of ziehen? = zog, gezogen / ziehte, gezieht / zug, gezugen | Strong verb family ie-o-o | Another strong pattern: -ie- shifts to -o- and stays -o-! fliegen -> flog -> geflogen, ziehen -> zog -> gezogen (and abziehen -> zog ab -> abgezogen), verlieren -> verlor -> verloren, schließen -> schloss -> geschlossen (short o!). Spot ie -> o -> o and you'll nail these fast.
q Warum kam Rauch aus der Pfanne? = Weil die Folie auf dem Deckel war / Weil kein Öl da war / Weil das Fenster zu war
q Was machen Tom und Lukas nach dem Chaos in der Küche? = Sie bestellen Pizza / Sie kochen noch mal / Sie gehen ins Büro
s Ich zog die heiße Pfanne schnell vom Herd. = I quickly pulled the hot pan off the stove.
s Mein Schlüssel ist weg — ich hab ihn verloren! = My key is gone — I lost it!
s Die Pfanne war viel zu heiß für das Öl. = The pan was way too hot for the oil.
s Mach den Deckel auf den Topf, bitte! = Put the lid on the pot, please!
s Der Ofen ist noch auf zweihundert Grad an. = The oven is still on at two hundred degrees.
s Hast du die Folie schon vom Käse abgezogen? = Have you already peeled the foil off the cheese?
s Oh, das riecht lecker! Gibt's schon Essen? = Oh, that smells delicious! Is there food yet?
s Ich bin zu müde zum Kochen. Sollen wir was bestellen? = I'm too tired to cook. Shall we order something?
s Ich hab Bock auf Pizza mit viel Käse! = I'm craving pizza with lots of cheese!
s Die Tür flog zu und wir verloren unseren Schlüssel. = The door flew shut and we lost our key.
s Ich habe die Folie nicht abgezogen. = I didn't peel off the foil.
s Lukas schloss schnell das Fenster in der Küche. = Lukas quickly closed the window in the kitchen.
+ zweihundert, Grad, Kochen, unseren, flog zu, viel zu = two hundred, degrees, cooking, our (m acc), flew shut, way too

# 64 | Talking plans over coffee | Nora | f | Over Sunday-evening coffee with Nora, talking about your next weeks and future plans.
w nächste | nah = near | Superlative of near: next (nächste Woche, nächster Monat).
w hoffen | hope (~) | Regular verb: ich hoffe, ich habe gehofft.
w r Flug | fliegen = to fly | Notice the vowel match with flog/geflogen!
w besuchen | suchen = to search | Takes accusative + no ge-: ich habe besucht!
w p Großeltern | groß = grand, Eltern = parents | Always plural: die Großeltern.
w bereit | ready (~) | Ready/prepared: bist du bereit?
w hast du heute was vor? | vorhaben = to have planned | Everyday spoken "do you have plans today?".
w ich brauch dringend Urlaub | brauchen = to need, dringend = urgently | Super natural everyday sigh!
w wann sehen wir uns? | sehen = to see | Warm question for making the next plan.
+ werde, wirst, wird, werden, werdet, fliegen, fliege, reisen, fahren, sehen, treffen, planen, arbeiten, bleiben, lernen, machen, kommen, erzählen, besuchen, besuche, hoffentlich, bald, sicher, bestimmt, zusammen = will (I), will (you), will (he/she), will (we/they), will (you pl), fly, fly (I), travel, drive/go, see, meet, plan, work, stay, learn, do, come, tell, visit, visit (I), hopefully, soon, surely, definitely, together
+ Woche, Wochen, Monat, Sommer, Herbst, Jahr, Urlaub, Meer, Berge, Dorf, Garten, Haus, Küche, Kaffee, Kuchen, Ruhe, Stress, Büro, Arbeit, Prüfung, Reise = week, weeks, month, summer, autumn, year, holiday, sea, mountains, village, garden, house, kitchen, coffee, cake, calm, stress, office, work, exam, trip
+ habe, hab, hast, hat, bin, bist, ist, sind, vor, ich, du, wir, mir, dir, mich, dich, uns, sie, ihnen, mein, meine, meinen, dein, deine, deinen, auf, in, nach, mit, bei, zu, für, von, an, über = have, have (spoken), have (you), has, am, are, is, are, planned (prefix), I, you, we, to me, to you, me, you, us, they/her, to them, my, my, my, your, your, your, on, in, to, with, at, to, for, from, on, about
+ noch, schon, auch, mal, doch, ja, nein, nee, halt, eh, echt, total, sehr, so, wirklich, ganz, viel, gut, toll, super, cool, klar, oder, und, aber, dann, wenn, weil = still, already, too, just, after all, yes, no, nope, just, anyway, really, totally, very, so, truly, quite, much, good, great, super, cool, sure, or, and, but, then, if/when, because
+ Freitag, Samstag, Sonntag, Dienstag, Abend, Morgen, Nachmittag, erst, spät, früh = Friday, Saturday, Sunday, Tuesday, evening, morning, afternoon, only, late, early
< Hey Tom, hast du heute was vor nach dem Kaffee? = Hey Tom, do you have any plans today after coffee?
> Nee, nichts Großes! Aber ich brauch dringend Urlaub. = Nah, nothing big! But I badly need a holiday.
< Oh ja, ich auch! Nächste Woche buche ich vielleicht einen Flug ans Meer. = Oh yes, me too! Next week I might book a flight to the sea.
> Echt? Wo wird deine Reise hingehen? = Really? Where will your trip go?
< Ich werde zuerst meine Großeltern besuchen. Und dann ans Meer fahren! = First I'm going to visit my grandparents. And then go to the sea!
> Das klingt wunderbar! Ich hoffe, ich kann bald auch mal weg. = That sounds wonderful! I hope I can get away soon too.
< Du wirst sicher eine gute Zeit finden! Bist du bereit für die nächste Woche im Büro? = You'll definitely find a good time! Are you ready for next week at the office?
> Halbwegs! Aber vorher: Wann sehen wir uns? = Sort of! But before that: when will we see each other?
< Ich werde dir am Dienstag schreiben. Und dann gehen wir wieder raus! = I'll text you on Tuesday. And then we'll go out again!
+ Großes, buche, vielleicht, hingehen, zuerst, halbwegs, vorher, schreiben, raus = big (n), book (I), maybe, go to, first, sort of, before that, write/text, out
r v8 | Wo wird deine Reise hingehen? = Where will your trip go? ; Ich werde meine Großeltern besuchen. = I will visit my grandparents. | Complete the future sentence: Ich ___ morgen fliegen. = werde / wird / wirst | Future: werden + infinitive | To form the future, conjugate werden in place 2 (ich werde, du wirst, er/sie/es wird, wir werden) and push the main verb as an infinitive to the very end! Everyday spoken German also loves present tense + a time word (Nächste Woche buche ich einen Flug), using werden mostly for promises, plans and guesses.
q Was will Nora zuerst machen? = Ihre Großeltern besuchen / Ans Meer fliegen / Im Büro bleiben
q Wann will Nora Tom schreiben? = Am Dienstag / Am Freitag / Morgen früh
s Nächste Woche fängt mein neuer Kurs an. = Next week my new course starts.
s Ich hoffe, das Wetter wird richtig schön! = I hope the weather will be really nice!
s Unser Flug geht am Samstag um sieben Uhr. = Our flight leaves on Saturday at seven o'clock.
s Im Sommer werde ich meine Großeltern besuchen. = In summer I will visit my grandparents.
s Meine Großeltern wohnen in einem kleinen Dorf. = My grandparents live in a small village.
s Ich bin noch nicht bereit für den Flug! = I'm not ready for the flight yet!
s Hast du heute was vor nach der Arbeit? = Do you have plans today after work?
s Ich brauch dringend Urlaub nach diesem Monat! = I badly need a holiday after this month!
s Wann sehen wir uns endlich wieder? = When will we finally see each other again?
s Wirst du nächste Woche nach Hamburg fliegen? = Will you fly to Hamburg next week?
s Ich hoffe, wir werden bald zusammen kochen. = I hope we'll cook together soon.
s Du wirst deine Großeltern sicher bald besuchen. = You'll surely visit your grandparents soon.
+ Kurs, neuer, geht, fängt an, endlich, zusammen = course, new, leaves, starts, finally, together

# 65 | Booking a table & birthdays | Nora | f | Calling a small Italian restaurant with Nora to plan a birthday dinner — and finding out when each other's birthday is.
w s Restaurant | ~ | Always das Restaurant, plural die Restaurants.
w einladen | ein- + laden | Separable: ich lade dich ein, habe eingeladen!
w e Zahl | ~ | Number (for counting, size, guests) — die Zahl.
w e Adresse | address (~) | Always die Adresse, plural die Adressen.
w e Freude | freuen = to be happy | Joy — die Freude!
w letzte | last | Opposite of nächste: last.
w alles Gute zum Geburtstag! | gut = good, Geburtstag = birthday | Standard warm birthday wish!
w alles Liebe zum Geburtstag | Liebe = love | Intimate/affectionate birthday wish (friends, partner, family).
w wann passt es dir? | passen = to suit | Super useful scheduling question!
+ Geburtstag, Tisch, reservieren, reserviert, Personen, Gäste, Datum, Monat, Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember = birthday, table, reserve, reserved, people, guests, date, month, January, February, March, April, May, June, July, August, September, October, November, December
+ erste, ersten, zweite, zweiten, dritte, dritten, siebte, siebten, achte, achten, zehnte, zehnten, vierzehnte, vierzehnten, zwanzigste, zwanzigsten, dreiundzwanzigste, dreiundzwanzigsten, dreißigste, dreißigsten, neunzehnten = first, first (dat), second, second (dat), third, third (dat), seventh, seventh (dat), eighth, eighth (dat), tenth, tenth (dat), fourteenth, fourteenth (dat), twentieth, twentieth (dat), twenty-third, twenty-third (dat), thirtieth, thirtieth (dat), nineteenth (dat)
+ lade ein, lädst ein, lädt ein, eingeladen, haben, habe, hab, hast, hat, ist, war, sind, feiern, gefeiert, schicke, schick, schreibe, schreib, danke, kriege, freue, freu, passt, super, toll, schön, genau, oh, ja, nee, halt, eh, echt = invite (I), invite (you), invites, invited, have, have (I), have (spoken), have (you), has, is, was, are, celebrate, celebrated, send (I), send (spoken), write (I), write (spoken), thank, get (cas), look forward (I), look forward (spoken), suits, super, great, lovely, exactly, oh, yes, nope, just, anyway, really
+ mein, meine, meinen, dein, deine, deinen, mich, dich, mir, dir, uns, wir, ich, du, sie, er, es, der, die, das, den, dem, am, im, um, zum, zur, von, für, bei, auf, mit, nach, noch, schon, auch, mal, doch, vielleicht, bald, dann, oder, aber, und, nicht, sehr, so, viel, groß, kleine, kleines = my, my, my, your, your, your, me, you, to me, to you, us, we, I, you, she/they, he, it, the, the, the, the, the, on the, in the, at, to the (m/n), to the (f), of/from, for, at, on, with, to, still, already, too, just, after all, maybe, soon, then, or, but, and, not, very, so, much, big, small, small (n)
+ letzten, letztes, nächste, Jahr, Abend, acht, neun, Uhr, zwei, vier, sechs, sieben, Straße, Weg, Karte, Wein, Kerze, Geschenk, Nummer, Freunde, Anna, Lukas, Ben = last (dat/acc), last (n), next, year, evening, eight, nine, o'clock, two, four, six, seven, street, way, menu/card, wine, candle, present, number, friends, Anna, Lukas, Ben
< Du, sag mal: Wann hast du eigentlich Geburtstag? = Hey, tell me: when is your birthday, actually?
> Am dreiundzwanzigsten Mai! Und du? = On the twenty-third of May! And you?
< Oh, ich hab am vierzehnten April! Letzte Woche bin ich schon nervös gewesen — das ist bald! = Oh, mine's on the fourteenth of April! Last week I was already nervous — that's soon!
> Dann lade ich dich in mein Lieblingsrestaurant ein! Wann passt es dir? = Then I'm inviting you to my favourite restaurant! When suits you?
< Am vierzehnten um acht Uhr? Das macht mir so eine Freude! = On the fourteenth at eight o'clock? That brings me so much joy!
> Super! Ich hab die Adresse vom Restaurant schon. Wie ist die Zahl der Gäste? = Great! I already have the address of the restaurant. What's the number of guests?
< Nur wir zwei! Oder willst du noch Anna und Lukas einladen? = Just us two! Or do you also want to invite Anna and Lukas?
> Erst mal wir zwei! Und im April kriegst du alles Gute zum Geburtstag! = Just us two first! And in April you'll get Happy Birthday!
< Oh, und dann auch alles Liebe zum Geburtstag? Haha, danke schon mal, Tom! = Oh, and then lots of love on your birthday too? Haha, thanks in advance, Tom!
+ Lieblingsrestaurant, erst mal, nervös, gewesen, merk mir, schon mal, der = favourite restaurant, for now, nervous, been, remember (I), in advance, of the
r n4 | Am vierzehnten April! = On the fourteenth of April! ; Am dreiundzwanzigsten Mai! = On the twenty-third of May! | How do you say "on the 20th of June"? = am zwanzigsten Juni / am zwanzigtn Juni / am zwanzig Juni | Dates: -te up to 19, -ste from 20 | Build dates with -te from 1 to 19 (vierzehnte, neunzehnte) and -ste from 20 up (zwanzigste, dreißigste). Remember the irregulars: erste (1st), dritte (3rd), siebte (7th), achte (8th). After am (an + dem, dative!), always add -n: am vierzehnten, am dreiundzwanzigsten! Notice also Alles Gute zum Geburtstag (friendly/general) vs Alles Liebe zum Geburtstag (warm/close, for family, friends, or someone special).
q Wann hat Nora Geburtstag? = Am vierzehnten April / Am dreiundzwanzigsten Mai / Am ersten Juni
q Wie viele Gäste wollen zuerst ins Restaurant gehen? = Zwei / Vier / Zehn
s Das kleine Restaurant an der Spree ist wunderschön. = The small restaurant by the Spree is gorgeous.
s Ich möchte dich am Samstag zum Essen einladen. = I'd like to invite you to dinner on Saturday.
s Schreib mir bitte die genaue Zahl der Gäste! = Please write me the exact number of guests!
s Hast du die Adresse von dem Restaurant noch? = Do you still have the address of the restaurant?
s Es ist eine große Freude, dich zu sehen! = It's a great joy to see you!
s Letzte Woche waren wir im selben Restaurant. = Last week we were in the same restaurant.
s Alles Gute zum Geburtstag, liebe Anna! = Happy birthday, dear Anna!
s Alles Liebe zum Geburtstag, meine liebe Nora! = Lots of love on your birthday, my dear Nora!
s Ich lade dich zum Kaffee ein — wann passt es dir? = I'm inviting you for coffee — when suits you?
s Mein Geburtstag ist am dritten Oktober. = My birthday is on the third of October.
s Am zwanzigsten Juni feiern wir bei Lukas. = On the twentieth of June we're celebrating at Lukas's.
s Letzte Woche hat mein Bruder am siebten März gefeiert. = Last week my brother celebrated on the seventh of March.
+ wunderschön, Essen, genaue, waren, selben, liebe, meine liebe, feiern = gorgeous, dinner/food, exact, were, same, dear, my dear, celebrate

# 66 | Office project review | Frau Weber | f | A bright meeting room on Tuesday morning. Frau Weber reviews Tom's new project presentation with a red pen and a warm smile.
w r Plan | ~ |
w r Erfolg | folgen = follow | What follows when you work well: success.
w r Fehler | fehlen = be missing | A gap or slip-up: mistake.
w s Ziel | | Goal, target, or destination.
w e Erfahrung | fahren = travel | What you gather by going through things: experience.
w s Beispiel | Spiel = game | zum Beispiel (z. B.) means for example.
w übrigens | über = over | A smooth way to add a side note: by the way.
w sozusagen | so = so, sagen = say | Word for word: so-to-say. Very common in spoken German.
w vielen lieben Dank | viel = much, lieb = dear, Dank = thanks | Warmer than danke, polite with Sie too.
+ Präsentation, Projekt, Wirtschaft = presentation, project, economy
+ Dokument, Zentrum, Museum = document, centre, museum
+ Optimismus, Motor, Team = optimism, engine, team
+ Zusammenarbeit, Besprechung, nächste = teamwork, meeting, next
+ gefunden, erreicht, geprüft, gezeigt = found, reached, checked, shown
+ klares, guter, gute, kleinen, klein = clear, good, good, small, small
+ zeigt, bringt, passt = shows, brings, fits
+ fast, sofort, schon, noch = almost, immediately, already, still
< Guten Morgen, Tom! Ihre Präsentation über unser Projekt ist fast fertig. = Good morning, Tom! Your presentation about our project is almost ready.
> Vielen lieben Dank, Frau Weber! Passt der Plan so? / Ist der Plan so gut? = Thank you so much, Frau Weber! Does the plan work like this?
< Ja, der Plan ist stark. Ein klares Ziel bringt immer Erfolg. = Yes, the plan is strong. A clear goal always brings success.
> Ich hab das Dokument gestern noch geprüft und einen kleinen Fehler gefunden. = I checked the document again yesterday and found a small mistake.
< Kein Problem! Ihre Erfahrung mit der Wirtschaft hilft dem Team sehr. = No problem! Your experience with the economy helps the team a lot.
> Danke. Soll ich ein Beispiel aus dem Zentrum zeigen? = Thanks. Should I show an example from the centre?
< Gute Idee, das ist sozusagen der Motor für die Zusammenarbeit. = Good idea, that is so to speak the engine for the teamwork.
> Übrigens, ich bringe den Optimismus gleich mit in die Besprechung! = By the way, I'll bring the optimism straight into the meeting!
< Sehr gut. Das Museum ist übrigens unser nächstes Projekt. = Very good. The museum is by the way our next project.
> Das wird ein guter Erfolg. Vielen lieben Dank für Ihre Zeit! = That will be a great success. Thank you so much for your time!
r g3 | Die Präsentation und die Zusammenarbeit sind fertig. = The presentation and the teamwork are ready. ; Das Dokument aus dem Zentrum liegt hier. = The document from the centre is here. | Which article fits “Freundschaft”, “Optimismus” and “Instrument”? = die, der, das / der, das, die / das, die, der | Endings fix the gender | Nouns in -schaft and -ion are always die (die Wirtschaft, die Präsentation). -ment and -um are always das (das Dokument, das Zentrum). -ismus and -or are always der (der Optimismus, der Motor). In speech, notice how Tom casually shortens “ich habe” to “ich hab” and adds “sozusagen” to soften a point even in a polite Sie meeting.
q Was findet Tom gestern im Dokument? = Einen kleinen Fehler / Einen neuen Plan / Ein Museum
q Welches Projekt kommt als Nächstes? = Das Museum / Die Wirtschaft / Das Zentrum
s Unser Plan für das nächste Projekt ist fertig. = Our plan for the next project is ready.
s Die Präsentation war ein großer Erfolg! = The presentation was a big success!
s In dem Dokument war nur ein kleiner Fehler. = There was only one small mistake in the document.
s Unser Ziel ist eine gute Zusammenarbeit. = Our goal is good teamwork.
s Frau Weber hat viel Erfahrung in der Wirtschaft. = Frau Weber has a lot of experience in the economy.
s Geben Sie mir bitte ein klares Beispiel! = Please give me a clear example!
s Übrigens, die Besprechung fängt um zehn Uhr an. = By the way, the meeting starts at ten o'clock.
s Das Zentrum ist sozusagen der Motor der Stadt. = The centre is so to speak the engine of the city.
s Vielen lieben Dank für Ihre schnelle Hilfe! = Thank you so much for your quick help!
s Aus Fehlern lernt man immer etwas Neues. = You always learn something new from mistakes.
s Ich habe das Ziel fast erreicht. = I've almost reached the goal.
s Hast du schon Erfahrung mit dem Team? = Do you already have experience with the team?

# 67 | Picking up a parcel | Herr Krause | m | Outside Herr Krause's flat on the second floor. He opens the door holding a surprisingly large parcel.
w s Paket | ~ | Remember: das Paket, one k, stressed at the end.
w r Stock | | Floor of a building. Also means stick.
w e Hilfe | helfen = help | Noun of helfen: die Hilfe.
w aussprechen | aus = out, sprechen = speak | Pronounce. Uses strong verb sprechen (e-a-o).
w r Eingang | ein = in, Gang = walk | The entrance. Opposite of Ausgang.
w e Briefmarke | Brief = letter, Marke = mark | Postage stamp.
w bitte schön | bitte = please, schön = nice | Polite “here you go” or “you're welcome”.
w nichts zu danken | nichts = nothing, danken = thank | Don't mention it. Spoken: nix zu danken!
w eben | | Means “just now” or “exactly”. Very common spoken glue.
+ zweiten, schweres, kleine, alten = second, heavy, small, old
+ Postbote, Postboten, Name, Namen, Nachbar = postman, postman, name, names, neighbour
+ genommen, gesprochen, geholfen, getroffen = taken, spoken, helped, met
+ nehme, sprichst, spricht, trifft = take, speak, speaks, meets
+ nahm, sprach, half, traf = took, spoke, helped, met
+ klingelte, lag, wohne, rauf = rang, lay, live, up
+ aus, unten, gern, ja, doch, mal = off, downstairs, gladly, indeed, though, just
+ dafür, drüben, oben = for it, over there, upstairs
< Guten Tag, Tom! Der Postbote war eben da und hat Ihr Paket gebracht. = Good afternoon, Tom! The postman was just here and brought your parcel.
> Oh, hallo Herr Krause! Danke für die Hilfe. Ich wohne ja im zweiten Stock. = Oh, hello Herr Krause! Thanks for the help. I live on the second floor, after all.
< Kein Problem, ich hab es unten am Eingang genommen. Bitte schön! = No problem, I took it downstairs at the entrance. Here you go!
> Vielen Dank! Der Postbote hat meinen Namen wahrscheinlich falsch ausgesprochen. = Thank you very much! The postman probably pronounced my name wrong.
< Nein, er hat ihn gut ausgesprochen. Nur eine Briefmarke fehlte auf dem Brief daneben. = No, he pronounced it well. Only a postage stamp was missing on the letter next to it.
> Ach, wie peinlich! Soll ich gleich eine neue Briefmarke holen? = Oh, how embarrassing! Should I go get a new stamp right away?
< Das hat Zeit bis morgen. Ich hab kurz mit dem Postboten gesprochen. = That can wait until tomorrow. I spoke briefly with the postman.
> Er hat mich zum Glück im zweiten Stock getroffen! Vielen Dank noch einmal! = Luckily he ran into me on the second floor! Thank you very much again!
< Ach, nichts zu danken! Brauchen Sie noch Hilfe beim Tragen? = Oh, don't mention it! Do you need help carrying it?
> Nein, danke, das geht schon. Schönen Abend noch! = No, thanks, I've got it. Have a nice evening!
r s4 | Ich habe das Paket genommen und mit ihm gesprochen. = I took the parcel and spoke with him. ; Er hat mir geholfen und mich am Eingang getroffen. = He helped me and met me at the entrance. | Complete the e-a-o chain: treffen, traf, ___. = getroffen / getreffen / getrofft | Strong verbs: e, a, o | Watch the vowel rhythm: nehmen – nahm – genommen, sprechen – sprach – gesprochen, helfen – half – geholfen, treffen – traf – getroffen. In the present tense, er/sie/es flips e to i: er spricht, er hilft, er trifft, er nimmt. Notice “nichts zu danken” is standard polite German; in casual speech with friends you'll often hear “nix zu danken” or “kein Ding”.
q Wo hat Herr Krause das Paket genommen? = Unten am Eingang / Im zweiten Stock / Vor dem Geschäft
q Was fehlte auf dem Brief neben dem Paket? = Eine Briefmarke / Der Name / Die Adresse
s Das Paket ist ziemlich schwer. = The parcel is quite heavy.
s Mein Büro liegt im zweiten Stock. = My office is on the second floor.
s Danke für Ihre schnelle Hilfe, Herr Krause! = Thank you for your quick help, Herr Krause!
s Wie spricht man dieses Wort aus? = How do you pronounce this word?
s Wir treffen uns um acht Uhr am Eingang. = We're meeting at eight o'clock at the entrance.
s Ich brauche noch eine Briefmarke für den Brief. = I still need a postage stamp for the letter.
s Bitte schön, hier ist Ihr Kaffee! = Here you go, here is your coffee!
s Nichts zu danken, ich helfe immer gern! = Don't mention it, I'm always glad to help!
s Er hat mich eben noch angerufen. = He just called me a moment ago.
s Frau Weber hat mir heute sehr geholfen. = Frau Weber helped me a lot today.
s Ich habe das Paket schon am Eingang gesehen. = I already saw the parcel at the entrance.
s Kannst du meinen Namen richtig aussprechen? = Can you pronounce my name properly?

# 68 | Introducing Nora to Anna | Anna | f | Saturday afternoon on the stairs. Tom brings his girlfriend Nora over to meet Anna for the first time.
w e Schwägerin | Schwager = brother-in-law, -in = female | Female family noun: plural Schwägerinnen.
w r Schwager | | Brother-in-law. Plural adds an umlaut: die Schwäger.
w e Enkelin | Enkel = grandchild, -in = female | Granddaughter. Plural: die Enkelinnen.
w s Stadion | ~ | Sports stadium. Plural swaps -on to -en: die Stadien.
w r Raum | room = Raum | Room or space. Plural: die Räume.
w e Maus | ~ | Mouse. Plural adds an umlaut: die Mäuse.
w sie werden dich lieben | werden = will, lieben = love | Warm phrase before meeting friends or family.
w hübsch | | Pretty, nice-looking (for people, flats, villages).
w bring gern jemanden mit | bringen = bring, gern = gladly | Friendly invitation: feel free to bring someone.
+ Oma, Omas, Noras, Familie, Konzert, Konzerte = grandma, grandma's, Nora's, family, concert, concerts
+ Schwägerinnen, Schwäger, Enkelinnen, Stadien, Räume, Mäuse = sisters-in-law, brothers-in-law, granddaughters, stadiums, rooms, mice
+ Freundin, Freundinnen, Wohnung, Party, Keller = girlfriend, female friends, flat, party, cellar
+ große, großen, alte, altes, neuen, nette = big, big, old, old, new, nice
+ wohnt, kommen, besuchen, gesehen = lives, come, visit, seen
+ echt, voll, mal, eigentlich, zum Glück, ganz = really, totally, just, actually, luckily, quite
< Tom! Und das ist Nora? Komm rein, ihr zwei! = Tom! And this is Nora? Come on in, you two!
> Hi Anna! Genau, das ist meine Freundin Nora. = Hi Anna! Exactly, this is my girlfriend Nora.
< Hallo Nora! Du hast aber eine echt hübsche Jacke an! = Hello Nora! What a really pretty jacket you're wearing!
> Sie kommt aus einer großen Familie: zwei Schwägerinnen und drei Schwäger! = She comes from a big family: two sisters-in-law and three brothers-in-law!
< Wahnsinn! Meine Enkelin kommt heute auch vorbei, und meine andere Enkelin ist im Stadion. = Amazing! My granddaughter is dropping by today too, and my other granddaughter is at the stadium.
> Wir gehen gern zusammen in große Stadien zu Konzerten. = We like going together to big stadiums for concerts.
< Sehr schön! Am Samstag mach ich ein kleines Fest. Bring gern jemanden mit, Nora! = Lovely! On Saturday I'm throwing a small party. Feel free to bring someone, Nora!
> Unsere neuen Räume oben sind jetzt fertig, sogar ohne Mäuse! = Our new rooms upstairs are finished now, even without mice!
< Eine Maus im Keller reicht ja auch! Keine Sorge, Nora — sie werden dich lieben! = One mouse in the cellar is plenty! Don't worry, Nora — they're going to love you!
> Das klingt voll nett. Danke, Anna! = That sounds super nice. Thanks, Anna!
r p3 | Eine Schwägerin, zwei Schwägerinnen. = One sister-in-law, two sisters-in-law. ; Ein Stadion, viele Stadien. Ein Raum, zwei Räume. = One stadium, many stadiums. One room, two rooms. | What is the plural of “die Enkelin” and “die Maus”? = die Enkelinnen, die Mäuse / die Enkelins, die Mausen / die Enkelen, die Maus | Three neat plural shifts | Female nouns in -in double to -innen (die Schwägerin → die Schwägerinnen, die Freundin → die Freundinnen). Some nouns simply add an umlaut (der Raum → die Räume, die Maus → die Mäuse, der Schwager → die Schwäger). Words in -um or -on swap the ending for -en (das Stadion → die Stadien, das Museum → die Museen). In warm casual speech Anna drops the e in “mach ich” and adds “aber” and “voll” for warmth.
q Was gibt es in Noras Familie? = Zwei Schwägerinnen und drei Schwäger / Eine Maus / Drei Enkelinnen
q Wohin gehen Tom und Nora gern zu Konzerten? = In große Stadien / In den Keller / In den Park
s Meine Schwägerin wohnt in Hamburg. = My sister-in-law lives in Hamburg.
s Mein Schwager kocht am Sonntag für uns. = My brother-in-law is cooking for us on Sunday.
s Omas Enkelin spielt gern Fußball. = Grandma's granddaughter likes playing football.
s In Berlin gibt es zwei große Stadien. = There are two big stadiums in Berlin.
s Die Räume in unserer Wohnung sind sehr hell. = The rooms in our flat are very bright.
s Oh nein, im alten Keller ist eine Maus! = Oh no, there's a mouse in the old cellar!
s Keine Sorge, sie werden dich lieben! = Don't worry, they're going to love you!
s Deine neue Wohnung ist echt hübsch! = Your new flat is really pretty!
s Wir feiern am Freitag — bring gern jemanden mit! = We're celebrating on Friday — feel free to bring someone!
s Alle meine Freundinnen mögen die Schwägerin von Tom. = All my friends like Tom's sister-in-law.
s Die Mäuse laufen schnell über den Boden. = The mice run quickly across the floor.
s Ich habe das Stadion noch nie von innen gesehen. = I've never seen the stadium from the inside.

# 69 | Sunday lunch with friends | Ben | m | Sunday midday at Ben's flat. A table sits out on the balcony with bowls of food steaming in the sun.
w e Schüssel | | Bowl. Dative plural adds -n: in den Schüsseln.
w s Hauptgericht | Haupt = main, Gericht = dish | Main course.
w e Vorspeise | vor = before, Speise = food | Starter, appetizer.
w r Schinken | | Ham.
w s Huhn | | Chicken or hen. Plural: die Hühner (dative: den Hühnern).
w r Balkon | ~ | Balcony. Dative plural: auf den Balkonen.
w ich sterbe vor Hunger | sterben = die, Hunger = hunger | Dramatic casual classic: I'm starving!
w fehlt noch Salz | fehlen = be missing, Salz = salt | Casual table verdict: needs salt.
w ich bin satt | satt = full | Full after eating. Never say “ich bin voll” (that means drunk!).
+ Freunden, Eltern, Kindern, Stühlen, Tischen, Schüsseln, Hühnern, Balkonen, Autos = friends, parents, children, chairs, tables, bowls, chickens, balconies, cars
+ Suppe, Salat, Nudeln, Tisch, Küche, Nachbarn = soup, salad, pasta, table, kitchen, neighbours
+ schmeckt, kocht, stehen, sitzen, essen = tastes, cooks, stand, sit, eat
+ leckeres, frischen, großen, warmen = delicious, fresh, big, warm
+ nix, echt, halt, eh, noch, schon = nothing, really, just, anyway, still, already
< Hey Tom, hey Nora! Kommt raus auf den Balkon, ich mach gleich das Essen! = Hey Tom, hey Nora! Come out onto the balcony, I'll sort the food in a second!
> Hey Ben! Ich sterbe vor Hunger! Was gibt's heute? = Hey Ben! I'm starving! What's for lunch today?
< Als Vorspeise gibt's Suppe mit Schinken, und als Hauptgericht Huhn aus dem Ofen. = As a starter there's soup with ham, and as the main course chicken from the oven.
> Super! Ich helf dir mit den Schüsseln in der Küche. = Great! I'll help you with the bowls in the kitchen.
< Danke! Bei meinen Eltern stehen die Schüsseln immer schon auf dem Tisch. = Thanks! At my parents' place the bowls are always already on the table.
> Die Suppe ist echt gut, aber hier fehlt noch Salz. = The soup is really good, but it still needs salt.
< Ach, gib's einfach rüber! Sonntags ess ich am liebsten mit den Freunden draußen. = Oh, just pass it over! On Sundays I love eating outside with my friends.
> Das Hauptgericht mit dem Huhn ist der Wahnsinn. Ich bin satt! = The main course with the chicken is unreal. I'm stuffed!
< Schön! Auf den Balkonen nebenan sitzen die Nachbarn auch schon mit den Kindern. = Nice! On the balconies next door the neighbours are already sitting with the kids too.
> Und ich steh heute mal nicht in der Küche. Echt perfekt! = And for once I'm not standing in the kitchen today. Really perfect!
r p5 | Ich esse mit den Freunden auf den Balkonen. = I eat with my friends on the balconies. ; Das Essen liegt in den Schüsseln. = The food is in the bowls. | How do you say “with the children” (die Kinder)? = mit den Kindern / mit den Kinder / mit dem Kindern | Dative plural adds -n | After mit, bei, von, aus, zu, in (location), a plural noun takes den AND adds -n at the end: mit den Freunden, in den Schüsseln, bei den Hühnern. Skip the extra -n only if the plural already ends in -n (den Frauen, den Eltern) or -s (den Autos). Also watch out for the classic trap: say “ich bin satt” for full after food, never “ich bin voll” (which means drunk!).
q Was gibt es als Hauptgericht bei Ben? = Huhn aus dem Ofen / Suppe mit Schinken / Nur Salat
q Was fehlt in der Vorspeise noch? = Salz / Schinken / Eine Schüssel
s Der Salat steht in den großen Schüsseln auf dem Tisch. = The salad is in the big bowls on the table.
s Als Vorspeise essen wir eine warme Suppe. = As a starter we're having a warm soup.
s Das Hauptgericht schmeckt richtig gut! = The main course tastes really good!
s Ich möchte ein Brot mit frischem Schinken. = I'd like a slice of bread with fresh ham.
s Zum Sonntag gibt es heute Huhn mit Reis. = For Sunday we're having chicken with rice today.
s Wir sitzen gern draußen auf dem Balkon. = We like sitting outside on the balcony.
s Komm schnell, ich sterbe vor Hunger! = Come quick, I'm starving!
s Die Suppe ist gut, aber es fehlt noch Salz. = The soup is good, but it still needs salt.
s Danke, ich bin satt und sehr glücklich! = Thanks, I'm full and very happy!
s Bei meinen Eltern essen wir oft mit den Nachbarn. = At my parents' place we often eat with the neighbours.
s Die Kinder spielen auf den Balkonen nebenan. = The children are playing on the balconies next door.
s Hast du die Schüssel schon in die Küche gebracht? = Have you already brought the bowl into the kitchen?

# 70 | Spoken German III: From Sie to du | Frau Weber | f | Late Friday afternoon at the office. After a big week, Frau Weber stops by Tom's desk with two mugs.
w e Anrede | an = at, reden = talk | Form of address: Sie or du.
w s Gespräch | sprechen = speak | Conversation, talk.
w anfangs | Anfang = beginning | At first, in the beginning.
w inzwischen | in = in, zwischen = between | Meanwhile, by now.
w schließlich | Schluss = end | In the end, finally, after all.
w deswegen | dessen = whose, wegen = because of | That's why, therefore.
w endlich Freitag! | endlich = finally, Freitag = Friday | Classic Friday-afternoon relief.
w wir schaffen das | schaffen = manage | We'll manage it, we've got this.
w ich bin dabei | dabei = along, there | I'm in!
+ Klara, Kollegin, Kollegen, Woche, Kaffee = Klara, female colleague, colleagues, week, coffee
+ duzen, siezen, anbieten, durchatmen, getrunken = call du, call Sie, offer, take a breath, drunk
+ höflich, locker, leicht, ruhig, nett, meist = polite, relaxed, easy, calm, nice, mostly
+ einfach, wirklich, natürlich, zusammen, heute, mal = simply, really, of course, together, today, just
+ trinke, trinken, wollen, gehst, warst, war = drink, drink, want, go, were, was
< Endlich Freitag, Tom! Danke noch einmal für das gute Gespräch gestern. = Friday at last, Tom! Thanks again for the good conversation yesterday.
> Ja, endlich Freitag! Anfangs war ich echt nervös wegen der Anrede hier im Büro. = Yes, Friday at last! At first I was really nervous about how to address people here at the office.
< Das ist normal. Inzwischen kennen wir uns gut — wollen wir das Du benutzen? = That's normal. By now we know each other well — shall we use “du”?
> Oh, sehr gerne! Danke! Dann bin ich einfach Tom. Und Sie? / Und wie heißen Sie? = Oh, very gladly! Thanks! Then I'm just Tom. And you?
< Ich bin Klara! Schließlich arbeiten wir jeden Tag zusammen. = I'm Klara! After all, we work together every day.
> Das klingt sofort locker. Deswegen mag ich das Team hier so! = That immediately sounds relaxed. That's why I like the team here so much!
< Du darfst ruhig mal durchatmen. Nächste Woche haben wir viel, aber wir schaffen das! = You can go ahead and take a breath. Next week we have a lot, but we've got this!
> Auf jeden Fall, wir schaffen das! Gehst du gleich noch einen Kaffee trinken? = Definitely, we've got this! Are you grabbing a coffee in a bit?
< Ja, ich bin dabei! Und merk dir: Bei der Anrede im Büro bietet meist der Chef das Du an. = Yes, I'm in! And remember: with forms of address at the office, the boss usually offers the “du”.
> Das merk ich mir. Danke, Klara — fühlt sich richtig gut an! = I'll remember that. Thanks, Klara — that feels really good!
r - | Wollen wir das Du benutzen? Ich bin Klara! = Shall we use “du”? I'm Klara! ; Anfangs war ich nervös, inzwischen ist es locker. = At first I was nervous, meanwhile it's relaxed. | In a German office, who normally offers to switch from “Sie” to “du”? = The older or more senior colleague / Always the youngest person / Nobody ever uses du at work | Switching from Sie to du | Using Sie keeps distance and respect; offering the “du” (duzen) marks real warmth. Wait for the older or more senior person to offer it, then use first names immediately. Once you switch, spoken German loosens up fast: “Ich bin dabei!”, “Wir schaffen das!”, “Endlich Freitag!” and clipped endings like “merk ich” replace stiffer phrases.
q Warum war Tom anfangs nervös? = Wegen der Anrede im Büro / Wegen des Kaffees / Wegen eines Fehlers
q Wer bietet im Büro meistens das Du an? = Der Chef oder die ältere Person / Immer der neue Kollege / Die Gäste
s Die Anrede „Sie“ ist in Deutschland sehr höflich. = The form of address “Sie” is very polite in Germany.
s Das Gespräch mit Frau Weber war sehr freundlich. = The conversation with Frau Weber was very friendly.
s Anfangs fand ich die Grammatik ziemlich schwer. = At first I found the grammar quite hard.
s Inzwischen spreche ich im Büro schon viel sicherer. = By now I speak much more confidently at the office.
s Schließlich haben wir uns auf das Du geeinigt. = In the end we agreed to use “du”.
s Es regnet, deswegen bleiben wir heute drinnen. = It's raining, that's why we're staying inside today.
s Endlich Freitag! Ich bin total müde. = Friday at last! I'm totally tired.
s Keine Angst, wir schaffen das zusammen! = Don't worry, we'll manage it together!
s Wir gehen ins Café — kommst du mit? Ja, ich bin dabei! = We're going to the café — are you coming? Yes, I'm in!
s Im Gespräch wechseln wir heute von Sie zu du. = In the conversation today we're switching from Sie to du.
s Anfangs waren alle ruhig, inzwischen lachen sie. = At first everyone was quiet, meanwhile they're laughing.
s Schließlich ist doch alles gut gegangen! = After all, everything turned out fine!

# 71 | Evening course sign-up | Beraterin | f | A bright reception desk at the evening school. Posters advertise courses in German, music and photography.
w e Universität | ~ | Ends in -tät, always die.
w e Natur | ~ | Ends in -ur, always die.
w r Student | ~ | Ends in -ent, always der (female: die Studentin).
w s Zeugnis | zeigen = show | Certificate, school report. Ends in -nis: mostly das.
w r Kurs | ~ | Course, class.
w e Prüfung | prüfen = test | Exam, test.
w ähm | ~ | Natural German thinking pause: um, er.
w tja | | Resigned or thoughtful “oh well” / “well then”.
w spitze | | Top-notch, brilliant!
+ Volkshochschule, Grammatik, Musik, Kultur, Technik = adult education centre, grammar, music, culture, tech
+ Honig, König, Tourist, Ergebnis, Erlaubnis = honey, king, tourist, result, permission
+ Abendkurs, Platz, Anmeldung, Sprache, Fotografie = evening course, spot, registration, language, photography
+ frei, voll, spannend, offizielles, wichtig, letzten = free, full, exciting, official, important, last
+ besuchen, brauche, möchte, bekommen, lerne, gibt's = attend, need, would like, get, learn, there is
+ mal, doch, noch, genau, aber, eigentlich, tagsüber = just, indeed, still, exactly, but, actually, during the day
< Guten Tag! Wie kann ich Ihnen helfen? = Good afternoon! How can I help you?
> Guten Tag! Ich möchte mich für einen Kurs anmelden. = Good afternoon! I'd like to sign up for a course.
< Sehr gern. Sind Sie Student an der Universität? = With pleasure. Are you a student at the university?
> Ähm, nein, ich arbeite tagsüber und suche einen Abendkurs. = Um, no, I work during the day and I'm looking for an evening course.
< Tja, der Kurs für Grammatik und Kultur ist leider fast voll. = Well, the course for grammar and culture is unfortunately almost full.
> Gibt's noch einen Platz für Musik oder Fotografie in der Natur? = Is there still a spot for music or photography in nature?
< Ja, im Kurs für Fotografie in der Natur ist noch ein Platz frei! = Yes, there's still one spot free in the nature photography course!
> Das ist spitze! Bekomme ich am Ende auch ein Zeugnis? = That's brilliant! Do I also get a certificate at the end?
< Ja, wenn Sie die kleine Prüfung bestehen, bekommen Sie ein offizielles Zeugnis. = Yes, if you pass the short exam, you'll get an official certificate.
> Wunderbar! Für den Student-Preis brauch ich aber eine Erlaubnis, oder? = Wonderful! For the student price I need permission though, right?
r g4 | Die Universität und die Natur sind hier. = The university and nature are here. ; Der Student bekommt das Zeugnis. = The student gets the certificate. | Which noun breaks the “-nis is das” rule? = die Erlaubnis / das Zeugnis / das Ergebnis | More gender endings | -tät, -ik and -ur are always die (die Universität, die Grammatik, die Natur). People in -ent, -ant, -ist and nouns in -ig are der (der Student, der Tourist, der Honig). -nis is usually das (das Zeugnis, das Ergebnis) — watch out for the famous exception die Erlaubnis! In spoken German, “ähm” buys thinking time and “tja” softens mild bad news.
q Welcher Kurs hat noch einen freien Platz? = Fotografie in der Natur / Grammatik und Kultur / Musik an der Universität
q Wann bekommt Tom ein offizielles Zeugnis? = Nach der Prüfung / Sofort heute / Nie
s Meine Schwester studiert an der Universität in Köln. = My sister studies at the university in Cologne.
s Am Wochenende gehe ich gern raus in die Natur. = At the weekend I like going out into nature.
s Der Student fragt nach einem Kurs für Deutsch. = The student asks about a German course.
s Das Zeugnis liegt in meiner Tasche. = The certificate is in my bag.
s Der Kurs beginnt jeden Dienstag um sieben Uhr. = The course starts every Tuesday at seven o'clock.
s Hast du Angst vor der Prüfung morgen? = Are you nervous about the exam tomorrow?
s Ähm, wie war der Name von dem Buch noch mal? = Um, what was the name of that book again?
s Tja, der Zug ist leider schon weg! = Oh well, the train has unfortunately already left!
s Deine Idee für das Projekt ist echt spitze! = Your idea for the project is really top-notch!
s Ich brauche die Erlaubnis für die Prüfung. = I need permission for the exam.
s Nach dem Kurs gehen wir oft noch in die Natur. = After the course we often go out into nature.
s Der Student hat ein super Zeugnis bekommen. = The student got a great report.

# 72 | Catching up after a busy week | Nora | f | Friday night in Tom and Nora's kitchen. Steam rises from a pot on the stove while Nora leans against the counter.
w sich ansehen | sehen = see, an = at | To look at, to watch (separable, e-a-e).
w ausgeben | geben = give, aus = out | To spend money (separable, e-a-e).
w e Zeitung | Zeit = time | Newspaper — literally “time-thing”.
w e Hausaufgabe | Haus = house, Aufgabe = task | Homework.
w s Trinkgeld | trinken = drink, Geld = money | Tip — literally “drink money”.
w e Rechnung | rechnen = calculate | Bill, invoice.
w das Essen ist fertig | Essen = food, fertig = ready | Classic call to the table.
w ich koch, du spülst | kochen = cook, spülen = wash up | Everyday kitchen deal. Drops -e in ich koch!
w was hat er gesagt? | sagen = say | Natural gossip/catch-up opener.
+ Woche, Café, Restaurant, Kellner, Euro, Film, Abend, Deal = week, café, restaurant, waiter, euro, film, evening, deal
+ sah, las, gab, aß, vergaß = saw, read, gave, ate, forgot
+ gesehen, gelesen, gegeben, gegessen, vergessen = seen, read, given, eaten, forgotten
+ sieht, liest, gibt, isst, vergisst = sees, reads, gives, eats, forgets
+ stressige, hohen, lange, gute, neuen, viel = stressful, high, long, good, new, much
+ einfach, endlich, wieder, grad, eh, mal, voll, doch = simply, finally, again, just now, anyway, just, totally, though
+ zu, im, beim, für, viel = too, in the, at the, for, much
< Puh, was für eine Woche! Komm, das Essen ist fertig! = Phew, what a week! Come on, food's ready!
> Endlich! Ich koch, du spülst — gilt der Deal noch? / Alles klar? = At last! I cook, you wash up — is the deal still on?
< Klar! Ich hab grad noch die Zeitung gelesen und einen neuen Film gefunden. = Sure! I just read the newspaper and found a new film.
> Cool, den sehen wir uns nachher zusammen an! Ich hab aber meine Hausaufgabe vergessen. = Cool, we'll watch it together later! I forgot my homework though.
< Mach dir keinen Stress. Und was hat der Kellner im Café noch gesagt? = Don't stress. And what else did the waiter at the café say?
> Du meinst Ben? Ich hab dich gar nicht gefragt: Was hat er gesagt? = You mean Ben? I didn't even ask you: what did he say?
< Er gab uns gestern eine riesige Rechnung, und ich hab zu viel Geld ausgegeben! = He gave us a huge bill yesterday, and I spent too much money!
> Hast du wenigstens gutes Trinkgeld gegeben? = Did you at least give a good tip?
< Ja, klar — fünf Euro! Wir aßen wie Könige. = Yes, of course — five euros! We ate like royalty.
> Na dann sehen wir uns jetzt den Film an und vergessen die Rechnung einfach! = Well then let's watch the film now and just forget about the bill!
r s5 | Er gab uns die Rechnung, wir aßen zusammen. = He gave us the bill, we ate together. ; Ich sah den Film und las die Zeitung. = I saw the film and read the newspaper. | Complete the e-a-e family: geben, gab, ___. = gegeben / gegaben / gegibt | Strong verbs: e, a, e | These everyday verbs keep the exact same vowel at start and finish, with an “a” in the middle: sehen – sah – gesehen, lesen – las – gelesen, geben – gab – gegeben, essen – aß – gegessen, vergessen – vergaß – vergessen. Note the spoken style here: “ich koch” drops the -e, “ich hab” clips habe, and “grad” shortens gerade.
q Was hat Tom für den Kurs vergessen? = Seine Hausaufgabe / Die Rechnung / Die Zeitung
q Wie viel Trinkgeld hat Nora gegeben? = Fünf Euro / Zehn Euro / Nichts
s Wollen wir uns heute Abend den neuen Film ansehen? = Shall we watch the new film tonight?
s Ich habe diesen Monat zu viel Geld ausgegeben. = I spent too much money this month.
s Mein Vater liest jeden Morgen die Zeitung. = My father reads the newspaper every morning.
s Hast du die Hausaufgabe für morgen schon gemacht? = Have you already done the homework for tomorrow?
s Der Kellner war sehr nett, also geben wir gutes Trinkgeld. = The waiter was very nice, so we'll give a good tip.
s Können wir bitte die Rechnung haben? = Can we have the bill please?
s Kommt an den Tisch, das Essen ist fertig! = Come to the table, food's ready!
s Heute machen wir's einfach: ich koch, du spülst! = Let's keep it simple today: I cook, you wash up!
s Du warst bei Ben — was hat er gesagt? = You were at Ben's — what did he say?
s Ich las die Rechnung und sah den Fehler sofort. = I read the bill and saw the mistake immediately.
s Wir haben schon zu Abend gegessen und wollen einen Film ansehen. = We've already eaten dinner and want to watch a film.
s Vergiss bitte nicht, das Trinkgeld zu lassen! = Please don't forget to leave the tip!

# 73 | Autumn weekend by the lake | Nora | f | Saturday afternoon on a wooden jetty by the lake. Dark clouds roll over the birch trees as Tom and Nora laugh through their hoods.
w r Sturm | ~ | Weather noun: always der.
w r Donner | ~ | Thunder. Weather noun: always der.
w r Hagel | ~ | Hail. Weather noun: always der.
w r Regenbogen | Regen = rain, Bogen = arch | Rainbow. Weather noun: always der.
w e Jahreszeit | Jahr = year, Zeit = time | Season of the year.
w s Schwimmbad | schwimmen = swim, Bad = bath | Swimming pool.
w Berge oder Meer? | Berg = mountain, Meer = sea | Classic holiday question.
w du bist echt lustig | echt = really, lustig = funny | Casual warm teasing.
w wohin sollen wir fahren? | wohin = where to, fahren = go | Weekend trip opener.
+ See, Herbst, Oktober, Birke, Eiche, Rose, Blume = lake, autumn, October, birch, oak, rose, flower
+ Grün, Rot, Schwimmen, Wandern, Lesen, Wetter = green, red, swimming, hiking, reading, weather
+ Regen, Wolken, Bäume, Jacke, Kaffee, Plan = rain, clouds, trees, jacket, coffee, plan
+ kalte, bunten, nassen, großen, warmen = cold, colourful, wet, big, warm
+ kommt, wird, fängt, lachen, rennen, schwimmen = comes, gets, starts, laugh, run, swim
+ plötzlich, lieber, doch, schon, erst, grad, mal = suddenly, rather, though, already, only, just now, just
< Wohin sollen wir fahren, Tom? Erst der See oder gleich das Schwimmbad? = Where should we go, Tom? First the lake or straight to the swimming pool?
> Erst mal an den See! Der Herbst ist doch meine liebste Jahreszeit. = First to the lake! Autumn is my favourite season after all.
< Das Rot und das Grün der Eiche und der Birke sind grad echt schön! = The red and green of the oak and birch are really pretty right now!
> Und nächste Woche: Berge oder Meer? = And next week: mountains or sea?
< Bei dem Wetter? Da kommt ein Sturm — hörst du den Donner? = In this weather? There's a storm coming — do you hear the thunder?
> Oh krass, und jetzt kommt auch noch Hagel! Schnell unter die Birke! = Oh wild, and now there's hail too! Quick under the birch tree!
< Du bist echt lustig — bei Donner stehen wir nicht unter der Eiche! = You're really funny — during thunder we don't stand under the oak!
> Okay, okay, rennen wir lieber ins Schwimmbad! Das Schwimmen ist drinnen eh wärmer. = Okay, okay, let's run to the swimming pool instead! Swimming is warmer indoors anyway.
< Oh schau! Die Rose am Weg ist noch da — und ein Regenbogen über dem See! = Oh look! The rose by the path is still there — and a rainbow over the lake!
> Perfekt. Nach dem Sturm gibt's immer einen Regenbogen! = Perfect. After the storm there's always a rainbow!
r g5 | Der Herbst, der Sturm, der Donner, der Hagel und der Regenbogen. = Autumn, the storm, thunder, hail and the rainbow. ; Das Rot, das Schwimmen, die Eiche und die Rose. = Red, swimming, the oak and the rose. | Which group takes “das”? = Colours and verb-nouns / Weather and seasons / Trees and flowers | Meaning decides the gender | Days, months, seasons and weather take der (der Oktober, der Herbst, der Sturm, der Donner, der Hagel, der Regenbogen). Colours and verbs used as nouns take das (das Rot, das Grün, das Schwimmen). Most trees and flowers take die (die Eiche, die Birke, die Rose, die Blume). Notice Nora's relaxed spoken style: “grad”, “eh” (anyway), and “du bist echt lustig”.
q Welche Jahreszeit mag Tom am liebsten? = Den Herbst / Den Winter / Den Sommer
q Was sehen Tom und Nora nach dem Sturm? = Einen Regenbogen / Schnee / Eine Maus
s Der Sturm wird heute Abend noch stärker. = The storm will get even stronger tonight.
s Hast du den lauten Donner gehört? = Did you hear the loud thunder?
s Der Hagel hat unser Auto laut getroffen. = The hail hit our car loudly.
s Nach dem Regen steht ein Regenbogen über der Stadt. = After the rain there's a rainbow over the town.
s Der Frühling ist meine liebste Jahreszeit. = Spring is my favourite season.
s Wenn es kalt ist, gehen wir ins Schwimmbad. = When it's cold, we go to the swimming pool.
s Für den Urlaub: Berge oder Meer? = For the holiday: mountains or sea?
s Du bist echt lustig, wenn du nervös bist! = You're really funny when you're nervous!
s Wohin sollen wir fahren am langen Wochenende? = Where should we go on the long weekend?
s Der Donner und der Hagel kamen ganz plötzlich. = The thunder and hail came very suddenly.
s Im Schwimmbad ist das Schwimmen viel wärmer als im See. = In the pool swimming is much warmer than in the lake.
s Die bunten Farben machen jede Jahreszeit schön. = The bright colours make every season beautiful.

# 74 | Car rental for the road trip | Mitarbeiter | m | A bright car rental desk near the station. A clerk slides a folder across the counter with a polite smile.
w abfahren | ab = off, fahren = drive | To depart (a-u-a: fuhr ab, abgefahren).
w anhalten | an = at, halten = hold | To stop, pull over (a-ie-a: hielt an, angehalten).
w behalten | be- + halten = hold | To keep (inseparable, a-ie-a: behielt, behalten).
w r Vertrag | tragen = carry | Contract. Watch the strong verb tragen inside it.
w e Garage | ~ | Garage. Pronounced the French way, ending in -zhe.
w r Unfall | fallen = fall | Accident.
w ist mir zu teuer | teuer = expensive | Everyday pushback: too expensive for me.
w klasse | ~ | Great, first-class! Polite and warm in speech.
w hatte kein Netz | Netz = network | Had no signal. Short for “ich hatte kein Netz”.
+ Wagen, Autoschlüssel, Versicherung, Koffer, Tank, Parkplatz, Bahnhof, SMS = car, car key, insurance, suitcase, tank, car park, station, text message
+ fuhr, trug, schlief, ließ, hielt = drove, carried, slept, let, held
+ gefahren, getragen, geschlafen, gelassen, gehalten = driven, carried, slept, left, stopped
+ fährt, trägt, schläft, lässt, hält = drives, carries, sleeps, lets, holds
+ kleinste, große, zweite, neuen, nächsten, voll = smallest, big, second, new, next, full
+ bitte, noch, schon, gleich, kurz, dann, hier = please, still, already, right away, briefly, then, here
< Guten Tag! Sie möchten mit dem Wagen heute um elf Uhr abfahren? = Good afternoon! You'd like to depart with the car today at eleven?
> Guten Tag! Entschuldigung, ich hab Ihre SMS nicht gesehen — ich hatte kein Netz! = Good afternoon! Sorry, I didn't see your text — I had no signal!
< Kein Problem. Hier ist der Vertrag. Möchten Sie die große Versicherung? = No problem. Here is the contract. Would you like the full insurance?
> Hm, vierzig Euro extra? Nein, das ist mir zu teuer! = Hm, forty euros extra? No, that's too expensive for me!
< Alles klar, dann lassen wir das. Sie dürfen den Wagen in jeder Garage parken. = All right, we'll leave that out then. You may park the car in any garage.
> Klasse! Und was mache ich bei einem Unfall? = Great! And what do I do in case of an accident?
< Sofort anhalten, warnen und uns anrufen! Und den Vertrag bitte immer im Wagen behalten. = Pull over immediately, put up a warning and call us! And please always keep the contract in the car.
> Alles klar. Wir hielten schon letztes Mal an einer Garage an. = Got it. Last time we already stopped at a garage.
< Super! Ihr Freund hat seinen Koffer schon getragen — der Wagen steht auf Platz vier. = Great! Your friend already carried his suitcase — the car is in space four.
> Klasse! Vielen Dank — wir bringen ihn morgen früh zurück! = Great! Thank you very much — we'll bring it back tomorrow morning!
r s6 | Er fuhr ab und trug den Koffer. = He departed and carried the suitcase. ; Sie hielt an der Garage an und behielt den Vertrag. = She stopped at the garage and kept the contract. | Which verb belongs to the a-ie-a group? = schlafen / fahren / tragen | Strong verbs: a-u-a and a-ie-a | Two clean families keep their “a” at start and end. a-u-a: fahren – fuhr – gefahren, tragen – trug – getragen. a-ie-a: schlafen – schlief – geschlafen, lassen – ließ – gelassen, halten – hielt – gehalten (and anhalten, behalten). Notice the formal clerk uses polite Sie, while Tom reacts naturally with “ist mir zu teuer”, “klasse”, and subject-dropped “hatte kein Netz”.
q Was kostet Tom zu viel? = Die große Versicherung / Die Garage / Der Vertrag
q Wo soll Tom den Vertrag behalten? = Immer im Wagen / In der Garage / Zu Hause
s Der Zug wird um neun Uhr pünktlich abfahren. = The train will depart on time at nine o'clock.
s Bitte halten Sie an der nächsten Ampel an! = Please stop at the next traffic light!
s Kann ich den alten Vertrag behalten? = Can I keep the old contract?
s Lesen Sie den Vertrag bitte vor dem Start! = Please read the contract before starting!
s Unser Auto steht nachts in der Garage. = Our car stays in the garage at night.
s Zum Glück gab es keinen schweren Unfall. = Luckily there was no serious accident.
s Der Kaffee am Bahnhof ist mir zu teuer. = The coffee at the station is too expensive for me.
s Die neue Versicherung ist echt klasse! = The new insurance is really great!
s Entschuldigung, ich war im Tunnel und hatte kein Netz. = Sorry, I was in the tunnel and had no signal.
s Er trug die Koffer, während ich den Wagen aus der Garage fuhr. = He carried the suitcases while I drove the car out of the garage.
s Sie haben schlecht geschlafen und hielten kurz an. = They slept badly and pulled over briefly.
s Wir wollen um neun Uhr abfahren und unterwegs kurz anhalten. = We want to depart at nine o'clock and stop briefly on the way.

# 75 | Shopping for a jacket | Nora | f | A bright clothing shop in central Berlin. Tom holds up a mustard jacket while Nora grins from behind a rack.
w arbeitslos | Arbeit = work, -los = -less | Unemployed. Classic -los adjective.
w unterschiedlich | Unterschied = difference, un- + -lich | Different, varying.
w ehrlich | Ehre = honour, -lich = -ly | Honest. Very common spoken opener: ehrlich gesagt.
w e Kasse | | Checkout, till.
w r Kleiderbügel | Kleid = dress, Bügel = frame | Coat hanger.
w sich anziehen | ziehen = pull, an = on | To get dressed (separable).
w unglaublich | glauben = believe, un- + -lich | Unbelievable, incredible!
w gefällt mir gut | gefallen = please | I like it (lit. it pleases me well).
w was soll ich anziehen? | anziehen = wear | Everyday mirror question.
+ Jacke, Jacken, Farbe, Preis, Euro, Mantel, Größe, Spiegel, Verkäuferin = jacket, jackets, colour, price, euro, coat, size, mirror, sales assistant
+ wunderbar, tragbar, bezahlbar, lautlos, kostenlos, hundertzwanzig = wonderful, wearable, affordable, silent, free of charge, one hundred twenty
+ unmöglich, unfreundlich, einfach, grau, gelb, schick = impossible, unfriendly, simple, grey, yellow, smart
+ hängt, probiere, kostet, zahlen, schaust, sagt = hangs, try, costs, pay, look, says
+ eigentlich, echt, halt, voll, aber, mal, doch, lieber = actually, really, just, totally, but, just, though, rather
< Tom, was soll ich anziehen zur Party? Die graue oder die gelbe Jacke? = Tom, what should I wear to the party? The grey jacket or the yellow one?
> Die gelbe gefällt mir gut! Und sie hängt noch ordentlich auf dem Kleiderbügel. = I like the yellow one! And it's still hanging neatly on the coat hanger.
< Schau, beide sind unterschiedlich teuer. Ist die gelbe bezahlbar? = Look, both are differently priced. Is the yellow one affordable?
> Ehrlich gesagt, die kostet hundertzwanzig Euro — unglaublich! = Honestly, it costs a hundred and twenty euros — unbelievable!
< Puh, ich war grad arbeitslos vor zwei Monaten, das ist unmöglich! = Phew, I was just unemployed two months ago, that's impossible!
> Kein Ding, schau mal da: die blaue ist echt wunderbar und kostenlos zum Umtauschen. = No worries, look over there: the blue one is really wonderful and free to exchange.
< Die gefällt mir gut! Ich zieh sie mal kurz an. = I like that one! I'll slip it on for a second.
> Du musst dich schnell anziehen, die Kasse macht gleich zu! = You have to get dressed quickly, the checkout is about to close!
< Na ja, das war echt ehrlich von dir. Komm, ab zur Kasse! = Well, that was really honest of you. Come on, off to the checkout!
> Und häng den Kleiderbügel noch zurück — die Verkäuferin war sonst unfreundlich! = And hang the coat hanger back up — otherwise the sales assistant will be unfriendly!
r b2 | Das ist bezahlbar, wunderbar und tragbar. = That's affordable, wonderful and wearable. ; Ich war arbeitslos, jetzt ist das unglaublich! = I was unemployed, now that's unbelievable! | Build the German word for “unbelievable”: = unglaublich / glaublos / glaubbar | Building words with -bar, -los, un- | -bar works like -able (bezahlbar = affordable, tragbar = wearable). -los works like -less (arbeitslos = jobless, kostenlos = free, lautlos = silent). un- flips meaning like un- (unglaublich = unbelievable, unmöglich = impossible, unterschiedlich = differing). Notice Nora's relaxed spoken cadence: “ich zieh sie mal kurz an” and “ehrlich gesagt”.
q Welche Jacke kostet hundertzwanzig Euro? = Die gelbe Jacke / Die blaue Jacke / Die graue Jacke
q Warum will Nora nicht zu viel ausgeben? = Sie war vor zwei Monaten arbeitslos / Die Kasse ist kaputt / Die Jacke ist zu groß
s Mein Onkel war letztes Jahr drei Monate arbeitslos. = My uncle was unemployed for three months last year.
s Die beiden Jacken sehen sehr unterschiedlich aus. = The two jackets look very different.
s Sag mir bitte ehrlich: Passt mir der Mantel? = Tell me honestly please: does the coat suit me?
s An der Kasse gibt es heute eine lange Schlange. = At the checkout there's a long queue today.
s Häng die Jacke bitte auf den Kleiderbügel! = Please hang the jacket on the coat hanger!
s Wir müssen uns schnell anziehen, der Bus kommt gleich! = We have to get dressed quickly, the bus is coming soon!
s Der Preis für die schöne Jacke ist unglaublich! = The price for the nice jacket is unbelievable!
s Die neue Farbe gefällt mir gut. = I really like the new colour.
s Oh Mann, was soll ich anziehen heute Abend? = Oh man, what should I wear tonight?
s Ehrlich gesagt, die kleine Tasche ist echt wunderbar. = Honestly, the small bag is really wonderful.
s Hast du den Kleiderbügel an der Kasse abgegeben? = Did you hand the coat hanger in at the checkout?
s Wir haben ganz unterschiedliche Ideen für die Party. = We have completely different ideas for the party.

# 76 | Call with customer service | Kundendienst | f | Tom sits at his desk on a rainy afternoon, calling customer service about his laptop screen.
w e Auskunft | aus = out, kommen = come | Information desk or phone info line.
w anklicken | an = on, klicken = click | To click on (prefix an-).
w r Bildschirm | Bild = picture, Schirm = shield | Computer or TV screen.
w r Computer | ~ | Computer.
w reparieren | ~ | To repair, fix.
w benutzen | nutzen = use | To use (a device, room, tool).
w Handy war aus | aus = off | Everyday text/call excuse: phone was off.
w Handy war auf lautlos | lautlos = silent | Everyday excuse: phone was on silent (-los!).
w das wird schon | werden = become | Reassuring spoken line: it'll work out.
+ Kundendienst, Techniker, Toms, Taste, Knopf, Datei, Verbindung, Problem = customer service, technician, Tom's, key, button, file, connection, problem
+ aufmachen, zumachen, anmachen, ausmachen, mitmachen = open, close, turn on, turn off, join in
+ gedrückt, probiert, angerufen, gesehen, geschickt, neu = pressed, tried, called, seen, sent, new
+ funktioniert, bleibt, schwarz, bitte, dann, mal, wieder = works, stays, black, please, then, just, again
+ konnte, wollte, soll, machen, starten, genau = could, wanted, should, do, start, exactly
< Guten Tag, Auskunft und Kundendienst! Wie kann ich Ihnen helfen? = Good afternoon, information and customer service! How can I help you?
> Guten Tag! Ich hab grad ein Problem: Mein Bildschirm bleibt schwarz. = Good afternoon! I've got a problem right now: my screen stays black.
< Haben Sie den Computer schon einmal ausgemacht und wieder angemacht? = Have you already turned the computer off and back on again?
> Ja, zweimal! Und vorher haben Sie angerufen? Sorry, mein Handy war aus. = Yes, twice! And did you call earlier? Sorry, my phone was off.
< Kein Problem, ich hab es versucht. Und vorhin war es wohl auf lautlos? = No problem, I tried. And earlier it was probably on silent?
> Ja, stimmt, Handy war auf lautlos! Ich konnte die Auskunft nicht erreichen. = Yes, right, my phone was on silent! I couldn't reach the info line.
< Machen Sie bitte das Fenster zu und drücken Sie kurz den Knopf links — dann anklicken. = Please close the window and briefly press the button on the left — then click it.
> Okay, ich mache den Computer neu an und kann die Datei wieder aufmachen! = Okay, I turn the computer back on and can open the file again!
< Sehr gut! Können Sie ihn normal benutzen, oder müssen wir ihn reparieren? = Very good! Can you use it normally, or do we have to repair it?
> Er läuft wieder! Das wird schon, vielen Dank für die Geduld! = It's running again! It'll be fine, thank you so much for your patience!
r b4 | Den Computer ausmachen und wieder anmachen. = Turn the computer off and back on again. ; Das Fenster zumachen und die Datei aufmachen. = Close the window and open the file. | Which verb means “to turn a device off”? = ausmachen / aufmachen / mitmachen | One verb, many prefixes | A tiny separable prefix flips the whole meaning of machen: aufmachen (open), zumachen (close), anmachen (turn on), ausmachen (turn off), mitmachen (join in). Watch the prefix fly to the end of the clause: Ich mache den Computer aus. In speech, Germans shorten “auf lautlos stellen” to “Handy war auf lautlos” and drop “mein” in quick excuses.
q Was war das Problem mit Toms Computer? = Der Bildschirm blieb schwarz / Die Taste fehlte / Der Akku war voll
q Warum hat Tom den Anruf zuerst verpasst? = Handy war aus und auf lautlos / Er war im Urlaub / Er hatte keinen Computer
s Ich frage kurz an der Auskunft nach dem richtigen Raum. = I'll quickly ask at the information desk for the right room.
s Bitte hier anklicken, um die Datei zu öffnen! = Please click here to open the file!
s Mein neuer Bildschirm ist groß und sehr hell. = My new screen is big and very bright.
s Oh nein, mein Computer ist schon wieder kaputt! = Oh no, my computer is broken again!
s Der Techniker muss meinen Laptop leider reparieren. = Unfortunately the technician has to repair my laptop.
s Du darfst meinen Computer heute gern benutzen. = You're welcome to use my computer today.
s Tut mir leid, mein Handy war aus! = Sorry, my phone was off!
s Sorry, ich hab nichts gehört — Handy war auf lautlos! = Sorry, I didn't hear anything — phone was on silent!
s Keine Sorge, das wird schon bis morgen! = Don't worry, it'll work out by tomorrow!
s Mach den Bildschirm bitte aus, bevor du gehst. = Please turn the screen off before you leave.
s Kann ich dieses Programm sofort benutzen? = Can I use this program right away?
s Wir können die alte Datei einfach reparieren. = We can simply repair the old file.

# 77 | At the Berlin street market | Ben | m | Saturday morning at a busy Berlin street market. Stalls glow with fresh bread, pastries, cheese and fruit.
w r Marktplatz | Markt = market, Platz = square | Market square.
w r Pfannkuchen | Pfanne = pan, Kuchen = cake | In Berlin, a Pfannkuchen is a jam doughnut!
w r Speck | ~ | Bacon (related to English speck/spot).
w r Quark | ~ | Soft German curd cheese, halfway between yogurt and cream cheese.
w r Wunsch | wünschen = wish | Wish, desire. Vowel-shift cognate with wish!
w probieren | ~ | To taste, try (food or a new idea).
w probier mal | probieren = try, mal = just | Casual friend offer: go on, try it!
w der Hammer | Hammer = hammer | Casual slang: awesome, the bomb!
w wir grillen am Samstag | grillen = barbecue | Classic summer-friend plan.
+ Berlin, Berliner, Brücke, Küche, Öl, Tür, Grün, Gefühl, Brötchen = Berlin, Berlin-style, bridge, kitchen, oil, door, green, feeling, bread roll
+ Marmelade, Käse, Apfel, Gemüse, Fleisch, Stand, Obst, Donut, Gebäck = jam, cheese, apple, vegetables, meat, stall, fruit, doughnut, pastry
+ frisch, grünes, warmen, süß, lecker, geil, grillen = fresh, green, warm, sweet, tasty, great, barbecue
+ hören, fühlen, wünschen, kaufen, essen, holen = hear, feel, wish, buy, eat, fetch
+ echt, voll, eh, mal, doch, gleich, noch, nix = really, totally, anyway, just, though, right away, still, nothing
< Komm, Tom! Hier auf dem Marktplatz gleich hinter der Brücke gibt's das beste Essen! = Come on, Tom! Here on the market square right behind the bridge is the best food!
> Wahnsinn, wie voll das hier ist! Ich riech schon den Speck und frisches Brot! = Wild, how crowded it is here! I can already smell the bacon and fresh bread!
< Und schau mal da — ein echter Berliner Pfannkuchen mit Marmelade! = And look over there — a real Berlin doughnut with jam!
> Oh, der ist hier also ein Donut? Ich muss ihn unbedingt probieren! = Oh, so here that's a doughnut? I definitely have to try it!
< Hier, probier mal den frischen Quark mit grünem Öl und Brot! = Here, try the fresh quark with green oil and bread!
> Boah, der Hammer! Ich fühl mich gleich wie ein echter Berliner. = Whoa, amazing! I feel like a real Berliner already.
< Hörst du die Musik an der Tür zum Stand? Ein Wunsch noch: Speck fürs Brötchen? = Do you hear the music by the door to the stall? One more wish: bacon for the bread roll?
> Na klar! Ach übrigens: Wir grillen am Samstag — kommst du vorbei? = Of course! Oh by the way: we're having a barbecue on Saturday — coming over?
< Safe, ich bring Quark und grünes Öl aus meiner Küche mit! = For sure, I'll bring quark and green oil from my kitchen!
> Mega! Probier mal am Samstag dann auch meine Soße — die wird der Hammer! = Awesome! Try my sauce on Saturday too — it's going to be the bomb!
r shift2 | Die Brücke, die Küche, der Wunsch und fühlen. = The bridge, the kitchen, the wish and to feel. ; Das Öl, hören und die Tür am Marktplatz. = The oil, to hear and the door at the market square. | Which English word matches “die Brücke” and “der Wunsch”? = bridge, wish / brook, wing / brick, wind | Umlaut & vowel-shift cognates | English i, ee, ea or o often turn into German ü or ö, especially next to r, l or n: Brücke ↔ bridge, Küche ↔ kitchen, grün ↔ green, fühlen ↔ feel, Wunsch ↔ wish, hören ↔ hear, Öl ↔ oil, Tür ↔ door. Spot the consonants first, then relax the vowel! Also remember: in Berlin, “ein Pfannkuchen” is a jam doughnut — in southern Germany it's called “Krapfen”.
q Was ist ein Berliner Pfannkuchen? = Ein Gebäck mit Marmelade / Ein Stück Speck / Eine Schüssel Quark
q Was machen Tom und Ben am Samstag? = Sie grillen zusammen / Sie fahren zur Brücke / Sie gehen zur Schule
s Samstags treffen wir uns oft auf dem Marktplatz. = On Saturdays we often meet on the market square.
s In Berlin isst man einen Pfannkuchen gern mit Kaffee. = In Berlin people like eating a jam doughnut with coffee.
s Der Speck riecht wirklich wunderbar! = The bacon smells really wonderful!
s Ich esse morgens gern Brot mit frischem Quark. = In the morning I like eating bread with fresh quark.
s Hast du noch einen Wunsch für das Frühstück? = Do you have another wish for breakfast?
s Du musst unbedingt die neue Suppe probieren! = You definitely have to try the new soup!
s Hier, probier mal den Käse vom Marktplatz! = Here, try the cheese from the market square!
s Das frische Brot von hier ist echt der Hammer! = The fresh bread from here is really amazing!
s Sag Anna Bescheid: Wir grillen am Samstag im Garten! = Let Anna know: we're having a barbecue in the garden on Saturday!
s Auf dem Marktplatz kann man Speck und Quark frisch kaufen. = At the market square you can buy bacon and quark fresh.
s Hast du den Pfannkuchen schon probiert? = Have you already tried the jam doughnut?
s Mein Wunsch ist ein kleiner Balkon mit viel Sonne. = My wish is a small balcony with lots of sun.

# 78 | Funny English-German mix-ups | Nora | f | Sunday evening on the sofa with tea. Nora laughs as Tom retells his funniest German mistakes from the past months.
w r Rat | | Advice — NOT a rat (die Ratte)!
w e Note | | School grade (and musical note). Not a written memo (die Notiz).
w e Bank | ~ | Both bank and park bench! Plural: Banken (banks) or Bänke (benches).
w s Konto | | Bank account.
w sich erinnern | erinnern = remind | To remember (sich erinnern an + acc).
w s Thema | ~ | Topic, theme. Plural: die Themen.
w wie meinst du? | meinen = mean | Casual clarification: what do you mean?
w ach komm | kommen = come | Playful disbelief: oh come on!
w mir ist heiß | heiß = hot | Literal: to me it is hot. NEVER “ich bin heiß”!
+ bekommen, aktuell, sympathisch, Chef, Gymnasium, Gift = receive, current, likeable, boss, academic high school, poison
+ Ratte, Notiz, Banken, Bänke, Park, Sommer = rat, note, banks, benches, park, summer
+ lustig, peinlich, falsch, echt, wirklich, heiß = funny, embarrassing, wrong, really, truly, hot
+ gesagt, gemeint, gelacht, gefragt, bezahlt, eröffnet = said, meant, laughed, asked, paid, opened
+ bin, warst, hat, wollte, dachte, sag, gib = am, were, has, wanted, thought, say, give
+ voll, mal, halt, doch, aber, nie, ja, schon = totally, just, just, though, but, never, indeed, already
< Erzähl mal! Was ist heute unser Thema für den Tee? = Tell me! What's our topic for tea today?
> Meine peinlichsten Fehler! Erinnerst du dich an mein erstes Gespräch auf der Bank? = My most embarrassing mistakes! Do you remember my first conversation at the bank?
< Ja! Du wolltest ein Konto eröffnen und sagtest: Ich bekomme ein Konto! = Yes! You wanted to open an account and said: I “become” an account!
> Stimmt! Dann fragte ich den Chef um Rat — ich dachte, Rat heißt Maus! = True! Then I asked the boss for advice — I thought Rat meant mouse!
< Ach komm! Du warst doch auch im Gymnasium und dachtest, es gibt Sport dort! = Oh come on! You were also at the Gymnasium and thought there was a gym there!
> Genau! Und bei meiner ersten Note dachte ich, es ist nur eine Notiz! = Exactly! And with my first grade I thought it was just a memo!
< Aber dein bester Satz war im Sommer im Park: Ich bin heiß! = But your best sentence was in summer in the park: I'm hot (attractive)!
> Wie meinst du? Oh nein — ich wollte doch nur sagen: Mir ist heiß! = What do you mean? Oh no — I only meant to say: I feel hot!
< Ich lach mich tot! Immerhin fand dich der Mann von der Bank sehr sympathisch! = I'm dying laughing! At least the guy at the bank found you very likeable!
> Haha, aktuell lerne ich endlich die richtigen Wörter. Guter Rat ist teuer! = Haha, currently I'm finally learning the right words. Good advice is priceless!
r false | Ich bekomme ein Konto. = I get/receive an account (NOT become). ; Mein Chef ist aktuell sehr sympathisch. = My boss is currently very likeable (NOT chef / actual / sympathetic). | You feel warm in summer. What do you say? = Mir ist heiß! / Ich bin heiß! / Ich bin aktuell! | Classic false friends | Words that look English can trick you: bekommen = get (not become), aktuell = current (not actual), sympathisch = likeable (not sympathetic), Chef = boss (not cook), Gymnasium = academic high school (not gym), Gift = poison (not present), Rat = advice (not rat). Also remember temperature uses the dative: “Mir ist heiß!” — “Ich bin heiß” means you're attractive!
q Was bedeutet das deutsche Wort „bekommen“? = Erhalten / Werden / Geben
q Was wollte Tom im Sommer im Park sagen? = Mir ist heiß! / Ich bin sympathisch! / Ich bekomme ein Konto!
s Kann ich dir einen guten Rat geben? = Can I give you a good piece of advice?
s In der Prüfung hat sie eine sehr gute Note bekommen. = She got a very good grade in the exam.
s Ich muss heute noch zur Bank gehen. = I still have to go to the bank today.
s Er hat ein neues Konto bei der Bank eröffnet. = He opened a new account at the bank.
s Kannst du dich noch an unser erstes Treffen erinnern? = Can you still remember our first meeting?
s Das Thema heute Abend sind lustige Fehler auf Deutsch. = The topic tonight is funny mistakes in German.
s Wie meinst du das genau? Ich verstehe nicht. = What do you mean by that exactly? I don't understand.
s Ach komm, so schlimm war das gar nicht! = Oh come on, it wasn't that bad at all!
s Mach das Fenster auf, mir ist heiß! = Open the window, I'm hot!
s Ich erinnere mich gut an meinen sympathischen Chef! = I remember my likeable boss well!
s Mein Konto ist aktuell leer — so ein Thema! = My account is currently empty — what a topic!
s Im Park sitze ich gern auf einer alten Bank. = In the park I like sitting on an old bench.

# 79 | Pub quiz night | Ben | m | A cosy Berlin pub on Thursday night. Ben holds a quiz sheet across the table with a pen behind his ear while Tom and Nora team up.
w r Pinguin | ~ | Penguin.
w r Delfin | ~ | Dolphin.
w r Wal | ~ | Whale.
w r Bär | ~ | Bear.
w r Hai | | Shark.
w s Schaf | ~ | Sheep. Contrast with baby animal: das Lamm!
w wo treffen wir uns? | treffen = meet | Quick planning question before going out.
w ich komm mit | mitkommen = come along | Everyday casual reply: I'm coming too! Drops -e in komm.
w genial | ~ | Brilliant, ingenious! Fun quiz-night reaction.
+ Kneipe, Quiz, Frage, Punkt, Wein, Sekt, Bier, Top = pub, quiz, question, point, wine, sparkling wine, beer, great
+ BMW, Brocken, Titanic, Eins, Café, Hotel, Lamm, Küken = BMW, Brocken (mountain), Titanic, one, café, hotel, lamb, chick
+ Tier, Tiere, Wasser, Land, Berge, Tisch, Abend = animal, animals, water, land, mountains, table, evening
+ weiß, stimmt, falsch, schwer, leicht, zusammen, heute = know, right, wrong, hard, easy, together, today
+ trinkt, gewinnen, verlieren, los, da, mal, grad, echt, doch = drink, win, lose, go, there, just, just now, really, though
< Tom, heute ist Quiz-Abend in der Kneipe! Wo treffen wir uns? = Tom, tonight's quiz night at the pub! Where are we meeting?
> Um sieben vor dem Café an der Ecke — ich komm mit! Nora kommt auch. = At seven outside the café on the corner — I'm coming along! Nora's coming too.
< Top! Erste Runde, Tiere: Ist ein Delfin oder ein Hai größer als ein Wal? = Nice! First round, animals: is a dolphin or a shark bigger than a whale?
> Nee, der Wal ist am größten! Und ein Pinguin schwimmt super! = Nope, the whale is biggest! And a penguin swims great!
< Stimmt! Und welches Tier passt: der Bär oder das Schaf — was ist das Baby vom Schaf? = Right! And which animal fits: the bear or the sheep — what is the baby of the sheep?
> Das Lamm! Baby-Tiere sind ja fast immer das — das Lamm und das Küken! = The lamb! Baby animals are almost always “das” — the lamb and the chick!
< Genial, du bist echt gut! Nächste Frage: Was hat der Wein, der Sekt und der BMW gemeinsam? = Brilliant, you're really good! Next question: what do wine, sparkling wine and BMW have in common?
> Alle drei sind der! Aber das Bier ist die Ausnahme! = All three are “der”! But beer is the exception!
< Und die Titanic, die Eins und das Hotel? = And the Titanic, the number one and the hotel?
> Schiffe und Zahlen sind die, Hotels und Cafés sind das — wir gewinnen heute! = Ships and numbers are “die”, hotels and cafés are “das” — we're winning today!
r g10 | Der Wein, der Sekt, der BMW und der Brocken. = Wine, sparkling wine, BMW and the Brocken mountain. ; Die Titanic, die Eins, das Café und das Lamm. = The Titanic, the number one, the café and the lamb. | Which drink breaks the “alcoholic drinks are der” rule? = das Bier / der Wein / der Sekt | Semantic gender II | Alcoholic drinks (der Wein, der Sekt — exception: das Bier), cars (der BMW) and most mountains are der. Ships (die Titanic) and numbers as nouns (die Eins) are die. Hotels, cafés (das Hotel, das Café) and baby animals (das Lamm, das Küken) are das. Note Ben's spoken style: “wo treffen wir uns?”, “ich komm mit”, and “genial!” to cheer a right answer.
q Welches Tier ist das größte im Quiz? = Der Wal / Der Delfin / Der Pinguin
q Welches Getränk ist eine Ausnahme bei den Artikeln? = Das Bier / Der Wein / Der Sekt
s Der Pinguin lebt dort, wo es sehr kalt ist. = The penguin lives where it is very cold.
s Wir haben im Urlaub einen Delfin im Meer gesehen. = We saw a dolphin in the sea on holiday.
s Ein Wal ist viel größer als ein Auto! = A whale is much bigger than a car!
s Im Wald in den Bergen lebt manchmal ein Bär. = In the forest in the mountains a bear sometimes lives.
s Im Film schwimmt ein großer Hai ganz nah am Boot. = In the film a big shark swims very close to the boat.
s Auf dem Feld steht ein weißes Schaf mit seinem Lamm. = In the field stands a white sheep with its lamb.
s Wir gehen ins Kino — wo treffen wir uns? = We're going to the cinema — where are we meeting?
s Gehst du gleich zum Quiz? Warte, ich komm mit! = Are you going to the quiz now? Wait, I'm coming along!
s Genial! Du hast alle zehn Fragen richtig! = Brilliant! You got all ten questions right!
s Der Bär und der Pinguin waren heute im Quiz dabei. = The bear and the penguin were in the quiz today.
s Der Hai und der Delfin leben beide im Meer. = The shark and the dolphin both live in the sea.
s Ein Schaf ist kein Baby-Tier, das Lamm schon! = A sheep isn't a baby animal, the lamb is!

# 80 | Spoken German IV: Everyday reactions & flow | Nora | f | Warm evening light on the balcony. Tom and Nora clink two glasses, looking back on how natural Tom's German has become.
w bisher | bis = until, her = here | Until now, so far.
w damals | da = then, Mal = time | Back then.
w insgesamt | gesamt = whole | In total, altogether.
w e Hoffnung | hoffen = hope | Hope. Noun from hoffen.
w bestehen | stehen = stand | To pass (an exam) — or to exist.
w sich interessieren | Interesse = interest | To be interested in (für + acc).
w ach so | ach = oh, so = so | Classic German penny-drop: oh, I see!
w mir egal, entscheid du | egal = doesn't matter, entscheiden = decide | Warm casual handover: I don't mind, you decide!
w ich zähl die Tage | zählen = count, Tage = days | Counting down the days! Drops -e in zähl.
+ na ja, irgendwie, egal, kein Ding, krass, auf jeden Fall = well, somehow, whatever, no worries, wild/crazy, definitely
+ A2, B1, B, Prüfung, Ziel, Reise, Sommer, Balkon, Stufe = A2, B1, B1 level, exam, goal, trip, summer, balcony, level
+ geschafft, gelernt, gesprochen, weitergeht, lachen, weiter = managed, learned, spoken, continues, laugh, further
+ achtzig, Gespräche, Wörter, Fehler, Monate, Glas, Gläser = eighty, conversations, words, mistakes, months, glass, glasses
+ wirklich, ziemlich, locker, stolz, nächsten, nächste, voll, halt, doch = really, quite, relaxed, proud, next, next, totally, just, though
< Krass, Tom — du hast bisher schon achtzig Gespräche auf Deutsch geschafft! = Wild, Tom — you've already made it through eighty conversations in German so far!
> Na ja, insgesamt war es echt viel Arbeit, aber es hat voll Spaß gemacht! = Well, altogether it was really a lot of work, but it was tons of fun!
< Weißt du noch damals, als du nur Hallo und Kaffee sagen konntest? = Do you still remember back then when you could only say hello and coffee?
> Ach so — du meinst die Treppe mit Anna! Irgendwie ging das alles so schnell! = Oh, I see — you mean the stairs with Anna! Somehow it all went so fast!
< Und du interessierst dich jetzt schon für B1! Hast du keine Angst vor der Prüfung? = And you're already interested in B1! Aren't you afraid of the exam?
> Kein Ding — ich hab die Hoffnung, dass ich sie locker bestehen kann! = No worries — I have hope that I can pass it easily!
< Auf jeden Fall! Und morgen Abend: Kino oder nochmal die Bar? = Definitely! And tomorrow night: cinema or the bar again?
> Mir egal, entscheid du! Hauptsache, wir feiern! = I don't mind, you decide! The main thing is we celebrate!
< Ich zähl die Tage bis zu unserer nächsten Reise. Du sprichst dann ja fließend! = I'm counting the days until our next trip. You'll be speaking fluently by then!
> Auf jeden Fall! Und ich zähl die Tage bis zum ersten B1-Gespräch! = Definitely! And I'm counting the days until the first B1 conversation!
r - | Na ja, ach so — irgendwie ging alles schnell! = Well, oh I see — somehow everything went fast! ; Kein Ding, krass, auf jeden Fall! = No worries, wild, definitely! | You suddenly understand what someone meant. What do you say? = Ach so! / Na ja! / Mir egal! | Natural spoken flow & bridge to B1 | Real German runs on tiny reaction words: na ja (well/hmm), ach so (oh, I see!), irgendwie (somehow), egal (doesn't matter), kein Ding (no worries), krass (wild/awesome), auf jeden Fall (definitely). They turn textbook sentences into living conversation — just like dropping the -e in “ich zähl” or “ich hab”. You've moved from survival A1 straight through everyday A2: now you're ready for B1!
q Wie viele Gespräche hat Tom bisher geschafft? = Achtzig Gespräche / Fünfzig Gespräche / Zehn Gespräche
q Was hat Tom für die B1-Prüfung? = Die Hoffnung, sie zu bestehen / Keine Zeit / Nur Angst
s Ich habe bisher erst zwei Kurse besucht. = So far I've only attended two courses.
s Damals konnte ich kaum ein Wort Deutsch verstehen. = Back then I could hardly understand a word of German.
s Insgesamt haben wir schon viel zusammen gelernt. = Altogether we've already learned a lot together.
s Die Hoffnung stirbt zuletzt, sagt man auf Deutsch. = Hope dies last, they say in German.
s Ich will die Prüfung wirklich beim ersten Mal bestehen! = I really want to pass the exam on the first try!
s Wofür interessierst du dich im Moment am meisten? = What are you most interested in at the moment?
s Ach so, jetzt verstehe ich endlich den Fehler! = Oh, I see, now I finally understand the mistake!
s Pizza oder Pasta? Mir egal, entscheid du! = Pizza or pasta? I don't mind, you decide!
s Der Urlaub ist bald — ich zähl die Tage! = Holiday is soon — I'm counting the days!
s Bisher lief alles gut, und ich habe große Hoffnung. = So far everything went well, and I have great hope.
s Damals dachte ich, ich werde die Prüfung nie bestehen. = Back then I thought I'd never pass the exam.
s Insgesamt interessiere ich mich sehr für die Sprache! = Altogether I'm very interested in the language!
`;
