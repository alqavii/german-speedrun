/* Dialogues for the speaking part of the daily run. You play one side.
   First you hear your line and say it after them, then you say it from the English. When the dialogue comes back, there is only the English.
   # id | level | title | who you talk to | f or m, their voice | where you are
   < what they say = English
   > what you say / another way to say it = English
   Everyday spoken German. Loaded before drills.js. */
const DIALOG_TEXT = `
# baecker | A1 | Beim Bäcker | Verkäuferin | f | At the bakery
< Guten Morgen! Was darf's sein? = Good morning! What can I get you?
> Guten Morgen! Ich hätte gern drei Brötchen. / Guten Morgen! Ich möchte drei Brötchen. = Good morning! I'd like three rolls.
< Gern. Sonst noch etwas? = Sure. Anything else?
> Ja, ein Stück Apfelkuchen, bitte. / Ja, bitte ein Stück Apfelkuchen. = Yes, a piece of apple cake, please.
< Zum Mitnehmen? = To take away?
> Ja, zum Mitnehmen. Was kostet das? / Ja, zum Mitnehmen. Was macht das? = Yes, to take away. How much is that?
< Das macht vier Euro achtzig. = That's four euros eighty.
> Hier sind fünf Euro. Stimmt so. = Here's five euros. Keep the change.

# kennen | A1 | Auf der Party | Tim | m | You meet someone at a party
< Hi, ich bin Tim. Und du? = Hi, I'm Tim. And you?
> Hallo, ich bin Sam. Freut mich! = Hello, I'm Sam. Nice to meet you!
< Kommst du aus Deutschland? = Are you from Germany?
> Nein, ich komme aus England. = No, I'm from England.
< Dein Deutsch ist echt gut! = Your German is really good!
> Danke! Ich lerne erst seit drei Monaten. = Thanks! I've only been learning for three months.
< Willst du was trinken? = Do you want something to drink?
> Ja, gern. Ein Wasser, bitte. = Yes, please. A water, please.

# weg | A1 | Wo ist der Bahnhof? | Passantin | f | You ask for the way
> Entschuldigung, wo ist der Bahnhof? = Excuse me, where is the station?
< Der Bahnhof? Gehen Sie hier geradeaus. = The station? Go straight on here.
> Ist das weit? = Is it far?
< Nein, nur fünf Minuten zu Fuß. = No, only five minutes on foot.
> Und dann links oder rechts? = And then left or right?
< An der Ampel links. = Left at the traffic lights.
> Vielen Dank! Schönen Tag noch! = Thank you very much! Have a nice day!

# cafe2 | A1 | Zahlen, bitte | Kellner | m | At a café with a friend
< Hat es geschmeckt? = Did you enjoy it?
> Ja, es war sehr lecker. = Yes, it was delicious.
< Möchten Sie noch etwas? = Would you like anything else?
> Nein, danke. Wir möchten zahlen. / Nein, danke. Wir möchten bezahlen. = No, thank you. We'd like to pay.
< Zusammen oder getrennt? = Together or separately?
> Zusammen, bitte. Kann ich mit Karte zahlen? / Zusammen, bitte. Kann ich mit Karte bezahlen? = Together, please. Can I pay by card?
< Natürlich, einen Moment. = Of course, one moment.
> Kein Problem, wir haben Zeit. = No problem, we have time.

# wochenende | A1 | Was machst du am Wochenende? | Lena | f | On the phone with a friend
< Hey, was machst du am Wochenende? = Hey, what are you doing at the weekend?
> Ich hab noch keine Pläne. Und du? = I don't have any plans yet. And you?
< Ich will ins Kino. Kommst du mit? = I want to go to the cinema. Are you coming?
> Ja, gern! Wann fängt der Film an? = Yes, I'd love to! When does the film start?
< Um acht. Treffen wir uns um halb acht? = At eight. Shall we meet at half past seven?
> Halb acht ist gut. Wo treffen wir uns? = Half past seven is good. Where shall we meet?
< Direkt vor dem Kino. = Right in front of the cinema.
> Super, ich freu mich! Bis Samstag! = Great, I'm looking forward to it! See you on Saturday!

# hotel | A1 | Im Hotel | Rezeption | f | You arrive at a hotel
< Guten Abend, willkommen! = Good evening, welcome!
> Guten Abend! Ich habe ein Zimmer reserviert. = Good evening! I have booked a room.
< Auf welchen Namen? = Under what name?
> Auf den Namen Miller. = Under the name Miller.
< Zimmer zwölf, im zweiten Stock. Hier ist der Schlüssel. = Room twelve, on the second floor. Here is the key.
> Danke. Wann gibt es Frühstück? / Danke. Wann gibt's Frühstück? = Thanks. When is breakfast?
< Von sieben bis zehn Uhr. = From seven to ten.
> Und wie ist das Passwort für das WLAN? = And what's the password for the wifi?

# familie | A1 | Hast du Geschwister? | Jonas | m | Small talk at lunch
< Hast du Geschwister? = Do you have any brothers or sisters?
> Ja, ich habe eine Schwester und einen Bruder. / Ja, ich habe einen Bruder und eine Schwester. = Yes, I have a sister and a brother.
< Sind sie älter als du? = Are they older than you?
> Meine Schwester ist älter, mein Bruder ist jünger. = My sister is older, my brother is younger.
< Seht ihr euch oft? = Do you see each other often?
> Leider nicht. Sie wohnen in London. = Unfortunately not. They live in London.
< Vermisst du sie? = Do you miss them?
> Ja, sehr. Aber wir telefonieren jede Woche. = Yes, a lot. But we talk on the phone every week.

# krank | A1 | Ich bin krank | Chefin | f | You call your boss in the morning
< Guten Morgen! Was gibt's? = Good morning! What's up?
> Guten Morgen! Ich bin leider krank. = Good morning! Unfortunately I'm ill.
< Oh nein! Was haben Sie denn? = Oh no! What's wrong?
> Ich habe Fieber und mein Kopf tut weh. = I have a fever and my head hurts.
< Dann bleiben Sie bitte zu Hause. = Then please stay at home.
> Danke. Ich gehe heute noch zum Arzt. / Danke. Ich gehe noch heute zum Arzt. = Thank you. I'm going to the doctor today.
< Gute Besserung! = Get well soon!
> Vielen Dank! Bis bald! = Thank you very much! See you soon!

# arzt2 | A2 | Beim Arzt | Arzt | m | At the doctor
< Was kann ich für Sie tun? = What can I do for you?
> Ich habe seit drei Tagen Halsschmerzen. / Seit drei Tagen habe ich Halsschmerzen. = I've had a sore throat for three days.
< Haben Sie auch Fieber? = Do you have a fever as well?
> Gestern hatte ich Fieber, aber heute nicht mehr. = Yesterday I had a fever, but not any more today.
< Nehmen Sie irgendwelche Medikamente? = Are you taking any medication?
> Nein, ich habe nur Tee getrunken. = No, I've only been drinking tea.
< Ich schreibe Ihnen etwas auf. Dreimal am Tag eine Tablette. = I'll prescribe you something. One tablet three times a day.
> Vor dem Essen oder nach dem Essen? / Vor oder nach dem Essen? = Before eating or after eating?

# zug | A2 | Zug verpasst | Mitarbeiter | m | At the information desk
> Entschuldigung, ich habe meinen Zug verpasst. = Excuse me, I've missed my train.
< Wohin wollten Sie denn? = Where did you want to go?
> Nach Hamburg. Wann fährt der nächste Zug? = To Hamburg. When does the next train leave?
< In vierzig Minuten von Gleis sieben. = In forty minutes from platform seven.
> Muss ich umsteigen? = Do I have to change?
< Ja, einmal in Hannover. = Yes, once in Hanover.
> Ist meine Fahrkarte noch gültig? = Is my ticket still valid?
< Ja, mit Ihrer Fahrkarte ist das kein Problem. = Yes, with your ticket that's no problem.

# wohnung2 | A2 | Die Wohnung ansehen | Vermieterin | f | You look at a flat
< So, das ist die Wohnung. Wie gefällt sie Ihnen? = So, this is the flat. How do you like it?
> Sie ist sehr schön und hell. = It's very nice and bright.
< Haben Sie noch Fragen? = Do you have any questions?
> Ja. Wie hoch ist die Miete? = Yes. How much is the rent?
< Siebenhundert Euro warm. = Seven hundred euros including heating.
> Darf ich einen Hund haben? = Am I allowed to have a dog?
< Ein kleiner Hund ist kein Problem. = A small dog is no problem.
> Und ab wann ist die Wohnung frei? = And from when is the flat available?

# umtausch | A2 | Etwas umtauschen | Verkäufer | m | Back at the shop
< Kann ich Ihnen helfen? = Can I help you?
> Ja, ich möchte diese Jacke umtauschen. = Yes, I'd like to exchange this jacket.
< Was stimmt denn nicht mit der Jacke? = What's wrong with the jacket?
> Sie ist mir zu klein. = It's too small for me.
< Haben Sie den Kassenbon dabei? = Do you have the receipt with you?
> Ja, hier. Haben Sie die Jacke eine Nummer größer? = Yes, here. Do you have the jacket one size bigger?
< Leider nur noch in Blau. = Unfortunately only in blue.
> Blau gefällt mir auch. Kann ich sie anprobieren? = I like blue too. Can I try it on?

# einladung | A2 | Zum Essen einladen | Nina | f | You invite a colleague
> Hast du am Freitag schon was vor? / Hast du Freitag schon was vor? = Do you have plans for Friday yet?
< Nein, noch nichts. Warum? = No, nothing yet. Why?
> Ich koche und ich würde dich gern einladen. = I'm cooking and I'd like to invite you.
< Oh, wie nett! Soll ich was mitbringen? = Oh, how nice! Should I bring something?
> Du musst nichts mitbringen, nur Hunger. = You don't have to bring anything, just your appetite.
< Ich esse aber kein Fleisch. = I don't eat meat, though.
> Kein Problem, dann mache ich was mit Gemüse. / Kein Problem, dann koche ich was mit Gemüse. = No problem, then I'll make something with vegetables.
< Perfekt! Wann soll ich kommen? = Perfect! When should I come?
> Komm einfach so gegen sieben. = Just come at around seven.

# urlaub2 | A2 | Wie war der Urlaub? | Ben | m | Back at work
< Na, wie war der Urlaub? = So, how was your holiday?
> Super! Wir waren zwei Wochen in Italien. = Great! We were in Italy for two weeks.
< Und das Wetter? = And the weather?
> Die erste Woche hat es nur geregnet. = It did nothing but rain the first week.
< Oh nein! Was habt ihr dann gemacht? = Oh no! What did you do then?
> Wir sind ins Museum gegangen und haben viel gegessen. = We went to the museum and ate a lot.
< Klingt trotzdem gut. = Sounds good all the same.
> Ja, ich wäre gern länger geblieben. = Yes, I would have liked to stay longer.

# hilfe | A2 | Kannst du mir helfen? | Mia | f | You are moving house
> Kannst du mir am Samstag beim Umzug helfen? = Can you help me with the move on Saturday?
< Klar! Um wie viel Uhr? = Sure! At what time?
> Wir fangen um neun an. Ist das zu früh? = We're starting at nine. Is that too early?
< Neun ist okay. Hast du viele Möbel? = Nine is okay. Do you have a lot of furniture?
> Nicht so viele, aber das Sofa ist ziemlich schwer. = Not that much, but the sofa is pretty heavy.
< Dann bringe ich meinen Bruder mit. = Then I'll bring my brother along.
> Das wäre toll! Danach gibt es Pizza für alle. / Das wäre toll! Danach gibt's Pizza für alle. = That would be great! Afterwards there's pizza for everyone.

# termin | A2 | Einen Termin machen | Praxis | f | You call the dentist
< Zahnarztpraxis Weber, guten Tag. = Weber dental practice, hello.
> Guten Tag, ich brauche einen Termin. = Hello, I need an appointment.
< Haben Sie Schmerzen? = Are you in pain?
> Ja, ein Zahn tut mir seit gestern weh. / Ja, seit gestern tut mir ein Zahn weh. = Yes, one of my teeth has been hurting since yesterday.
< Können Sie morgen um zehn kommen? = Can you come tomorrow at ten?
> Morgen muss ich arbeiten. Geht es auch am Nachmittag? = I have to work tomorrow. Would the afternoon work too?
< Um halb fünf wäre noch etwas frei. = There would be something free at half past four.
> Das passt mir gut. Vielen Dank! = That suits me well. Thank you very much!

# streit | A2 | Die Küche | Mitbewohner | m | A word with your flatmate
> Können wir kurz über die Küche reden? = Can we talk about the kitchen for a moment?
< Oh je. Was ist denn los? = Oh dear. What's up?
> Du hast seit einer Woche nicht mehr abgewaschen. = You haven't done the dishes for a week.
< Echt? Ich hatte so viel Stress. = Really? I was so stressed.
> Das verstehe ich, aber es stört mich. = I understand that, but it bothers me.
< Du hast recht, tut mir leid. = You're right, I'm sorry.
> Machen wir einen Plan für jede Woche? = Shall we make a plan for every week?
< Gute Idee. Heute bin ich dran. = Good idea. Today it's my turn.

# interview | B1 | Das Vorstellungsgespräch | Personalerin | f | A job interview
< Erzählen Sie mir etwas über sich. = Tell me something about yourself.
> Ich habe drei Jahre in einem Café gearbeitet. = I worked in a café for three years.
< Und warum möchten Sie wechseln? = And why would you like to change?
> Ich suche eine Stelle, in der ich mehr Verantwortung habe. = I'm looking for a job where I have more responsibility.
< Was sind Ihre Stärken? = What are your strengths?
> Ich bleibe ruhig, auch wenn es stressig wird. = I stay calm, even when it gets stressful.
< Und eine Schwäche? = And a weakness?
> Manchmal will ich alles selbst machen. = Sometimes I want to do everything myself.
< Wann könnten Sie anfangen? = When could you start?
> Ich könnte ab dem ersten März anfangen. = I could start from the first of March.

# reklamation | B1 | Das ist kaputt | Kundendienst | m | You call customer service
< Kundendienst, wie kann ich Ihnen helfen? = Customer service, how can I help you?
> Meine neue Waschmaschine funktioniert nicht mehr. = My new washing machine has stopped working.
< Seit wann haben Sie das Problem? = Since when have you had the problem?
> Seit gestern. Sie geht an, aber sie wäscht nicht. = Since yesterday. It turns on, but it doesn't wash.
< Haben Sie den Stecker schon überprüft? = Have you checked the plug already?
> Ja, das habe ich alles schon ausprobiert. / Ja, das habe ich schon alles ausprobiert. = Yes, I've already tried all that.
< Dann schicken wir jemanden vorbei. = Then we'll send someone round.
> Muss ich die Reparatur selbst bezahlen? = Do I have to pay for the repair myself?
< Nein, Sie haben noch Garantie. = No, you still have a guarantee.
> Gut, das beruhigt mich. = Good, that puts my mind at rest.

# meinung | B1 | Stadt oder Land? | Clara | f | A friend is thinking of moving
< Ich überlege, ob ich aufs Land ziehen soll. = I'm thinking about whether I should move to the country.
> Echt? Das könnte ich mir nicht vorstellen. = Really? I couldn't imagine that.
< Warum nicht? Es ist ruhig und günstig. = Why not? It's quiet and cheap.
> Stimmt, aber ohne Auto kommt man nirgends hin. = True, but without a car you can't get anywhere.
< Ich könnte von zu Hause arbeiten. = I could work from home.
> Und was machst du, wenn dir langweilig wird? = And what will you do when you get bored?
< Dann komme ich dich besuchen! = Then I'll come and visit you!
> Von mir aus gern. Ich finde trotzdem, du solltest erst mal zur Probe wohnen. = Fine by me. I still think you should try living there first.

# trost | B1 | Durchgefallen | Emre | m | Your friend has failed an exam
< Ich bin durch die Prüfung gefallen. = I failed the exam.
> Oh nein, das tut mir so leid! = Oh no, I'm so sorry!
< Ich hab wochenlang gelernt. = I studied for weeks.
> Ich weiß, wie viel du gearbeitet hast. = I know how hard you worked.
< Vielleicht bin ich einfach zu dumm. = Maybe I'm just too stupid.
> Quatsch! Das kann jedem mal passieren. = Nonsense! That can happen to anyone.
< Und was mach ich jetzt? = And what do I do now?
> Jetzt gehen wir was essen, und morgen machen wir einen Plan. = Now we'll go and eat something, and tomorrow we'll make a plan.
< Danke, dass du da bist. = Thanks for being there.
> Ist doch klar. Beim nächsten Mal schaffst du es. = Of course. You'll make it next time.

# bank | B1 | Ein Konto eröffnen | Beraterin | f | At the bank
> Guten Tag, ich möchte ein Konto eröffnen. = Hello, I'd like to open an account.
< Gern. Haben Sie Ihren Ausweis dabei? = Certainly. Do you have your ID with you?
> Ja, und auch die Anmeldung von der Stadt. = Yes, and the registration from the city too.
< Sehr gut. Bekommen Sie ein festes Gehalt? = Very good. Do you get a fixed salary?
> Ja, ich habe seit Januar einen festen Vertrag. = Yes, I've had a permanent contract since January.
< Dann ist das Konto für Sie kostenlos. = Then the account is free for you.
> Kann ich damit auch im Ausland Geld abheben? = Can I also withdraw money abroad with it?
< Ja, in ganz Europa ohne Gebühren. = Yes, all over Europe without fees.
> Wie lange dauert es, bis die Karte kommt? = How long does it take until the card arrives?

# date | B1 | Das zweite Date | Laura | f | Walking home after dinner
< Der Abend war echt schön. = It was a really lovely evening.
> Fand ich auch. Ich hab lange nicht mehr so gelacht. = I thought so too. I haven't laughed like that in a long time.
< Sehen wir uns wieder? = Will we see each other again?
> Ich hab gehofft, dass du das fragst. = I was hoping you'd ask that.
< Und was machen wir beim nächsten Mal? = And what do we do next time?
> Du suchst das Restaurant aus und ich lade dich ein. = You choose the restaurant and I'm paying.
< Abgemacht. Schreibst du mir, wenn du zu Hause bist? = Deal. Will you text me when you're home?
> Mach ich. Komm gut nach Hause! / Mache ich. Komm gut nach Hause! = I will. Get home safely!

# gehalt | B2 | Mehr Gehalt | Chef | m | You ask for a raise
< Sie wollten mit mir sprechen? = You wanted to talk to me?
> Ja, es geht um mein Gehalt. = Yes, it's about my salary.
< Aha. Woran haben Sie gedacht? = I see. What did you have in mind?
> Ich habe letztes Jahr zwei große Projekte geleitet. = I led two big projects last year.
< Das stimmt, und wir waren sehr zufrieden. = That's true, and we were very satisfied.
> Deshalb fände ich zehn Prozent mehr angemessen. = That's why I'd consider ten percent more appropriate.
< Zehn Prozent sind im Moment schwierig. = Ten percent is difficult at the moment.
> Dann könnten wir uns vielleicht in der Mitte treffen. = Then perhaps we could meet in the middle.
< Ich rede mit der Geschäftsführung. = I'll talk to the management.
> Bis wann kann ich mit einer Antwort rechnen? = By when can I expect an answer?

# diskussion | B2 | Homeoffice für alle? | Kollege | m | A debate over coffee
< Homeoffice macht die Leute doch nur faul. = Working from home just makes people lazy.
> Das sehe ich anders. Ich schaffe zu Hause mehr. / Das sehe ich anders. Zu Hause schaffe ich mehr. = I see that differently. I get more done at home.
< Aber der Kontakt fehlt. = But the contact is missing.
> Da gebe ich dir recht, aber dafür reichen zwei Tage im Büro. = I agree with you there, but two days in the office are enough for that.
< Und wer kontrolliert, ob gearbeitet wird? = And who checks whether any work gets done?
> Entscheidend ist doch, was am Ende dabei herauskommt. = What counts is what comes out of it in the end.
< Na ja, nicht jeder hat so viel Disziplin wie du. = Well, not everyone has as much discipline as you.
> Mag sein, aber deswegen sollte man es nicht allen verbieten. = Maybe, but that's no reason to forbid it for everyone.

# nachbarn | B2 | Zu laut | Nachbar | m | At your neighbour's door, late at night
> Entschuldigen Sie die Störung, aber die Musik ist ziemlich laut. = Sorry to disturb you, but the music is pretty loud.
< Wir feiern nur ein bisschen. = We're only having a little party.
> Das gönne ich Ihnen ja, aber ich muss um fünf aufstehen. = I don't begrudge you that, but I have to get up at five.
< Es ist doch erst elf! = But it's only eleven!
> Ab zehn soll es im Haus eigentlich ruhig sein. = It's actually supposed to be quiet in the building from ten.
< Na gut, wir machen die Fenster zu. = All right, we'll close the windows.
> Es würde schon helfen, wenn Sie den Bass leiser drehen. = It would help if you turned the bass down.
< Einverstanden. Nichts für ungut. = Agreed. No offence.
> Danke für Ihr Verständnis, und noch viel Spaß! = Thank you for understanding, and have fun!

# rat | B2 | Soll ich kündigen? | Sophie | f | A friend asks for advice
< Ich bin kurz davor, einfach zu kündigen. = I'm close to just quitting.
> Was ist denn passiert? = What happened?
< Mein Chef hat meine Idee als seine ausgegeben. = My boss passed my idea off as his own.
> Das ist ja unverschämt! Hast du ihn darauf angesprochen? = That's outrageous! Did you confront him about it?
< Noch nicht. Ich war zu wütend. = Not yet. I was too angry.
> An deiner Stelle würde ich erst mal eine Nacht darüber schlafen. / An deiner Stelle würde ich erst mal eine Nacht drüber schlafen. = If I were you, I'd sleep on it first.
< Und wenn sich nichts ändert? = And if nothing changes?
> Dann such dir etwas Neues, bevor du kündigst. = Then look for something new before you quit.
< Du hast recht. Danke fürs Zuhören. = You're right. Thanks for listening.
> Dafür sind Freunde doch da. = That's what friends are for.

# film | B2 | Der Film | Marie | f | Coming out of the cinema
< Und, wie fandest du ihn? = So, what did you think of it?
> Ehrlich gesagt hatte ich mir mehr davon versprochen. = To be honest, I'd expected more from it.
< Was hat dich denn gestört? = What bothered you?
> Die Geschichte war spannend, aber das Ende kam viel zu plötzlich. = The story was exciting, but the ending came far too suddenly.
< Ich fand das Ende genial! = I thought the ending was brilliant!
> Dann musst du es mir erklären, ich hab es nicht verstanden. / Dann musst du es mir erklären, ich hab's nicht verstanden. = Then you'll have to explain it to me, I didn't get it.
< Der Bruder war die ganze Zeit tot. = The brother was dead the whole time.
> Moment, das ändert natürlich alles! = Wait, that changes everything, of course!

# market2 | A2 | In der Markthalle | Verkäuferin | f | Shopping at a market hall stall
< Guten Tag! Was darf es heute sein? = Hello! What can I get you today?
> Guten Tag! Sind die Erdbeeren heute frisch? / Guten Tag! Sind die Erdbeeren frisch? = Hello! Are the strawberries fresh today?
< Ja, die kommen direkt vom Feld. Möchten Sie mal probieren? = Yes, they come straight from the field. Would you like to try one?
> Gern! Mmm, die sind richtig süß. Ich nehme ein Pfund. = Gladly! Mmm, they're really sweet. I'll take half a kilo.
< Alles klar, fünfhundert Gramm. Und sonst noch etwas? = All right, five hundred grams. And anything else?
> Ja, bitte noch ein Kilo Kartoffeln und zwei reife Tomaten. = Yes, another kilo of potatoes and two ripe tomatoes, please.
< Diese Tomaten sind super. Die Kartoffeln kosten zwei Euro pro Kilo. = These tomatoes are great. The potatoes cost two euros per kilo.
> Gut, das nehme ich. Wie viel macht alles zusammen? / Gut, das nehme ich. Was kostet alles zusammen? = Good, I'll take that. How much is everything together?
< Das sind sieben Euro vierzig. Brauchen Sie eine Tüte? = That's seven euros forty. Do you need a bag?
> Nein, danke, ich habe einen Beutel dabei. Hier sind zehn Euro. = No, thanks, I have a tote bag with me. Here are ten euros.

# market3 | B1 | Ein Rezept tauschen | Bäcker | m | Exchanging a recipe at the market
> Ihr Bauernbrot riecht fantastisch! Ich versuche oft, selbst eins zu backen. = Your farmhouse bread smells fantastic! I often try to bake one myself.
< Oh, wie schön! Backen Sie denn mit Hefe oder mit Sauerteig? = Oh, how lovely! Do you bake with yeast or with sourdough?
> Meistens mit Sauerteig, weil das Brot dann länger frisch bleibt. = Mostly with sourdough, because the bread stays fresh longer that way.
< Das stimmt. Ich nehme dazu immer etwas Honig, damit die Kruste knusprig wird. = That's true. I always add a little honey so that the crust gets crispy.
> Darauf wäre ich nie gekommen! Wie oft kochen Sie selbst? = I'd never have thought of that! How often do you cook yourself?
< Am Wochenende koche ich gern für meine Familie, unter der Woche selten. = At the weekend I like cooking for my family, rarely during the week.
> Bei mir ist es ähnlich. Ich koche vor, damit es schneller geht. = It's similar for me. I cook ahead so that it's quicker.
< Wenn Sie möchten, schreibe ich Ihnen mein Rezept für Kürbisbrot auf. = If you like, I'll write down my recipe for pumpkin bread for you.
> Das wäre toll! Dafür bringe ich Ihnen mein Suppenrezept mit. = That would be great! In return I'll bring you my soup recipe.

# club1 | B1 | Im Kellerclub | Türsteher / Leo | m | Getting past the bouncer and chatting inside
< Guten Abend. Wie viele seid ihr und wer legt heute auf? = Good evening. How many are you and who's DJing tonight?
> Wir sind zu zweit. Soweit ich weiß, legt heute DJ Kaya auf. / Wir sind zu zweit. Ich glaube, heute legt DJ Kaya auf. = There are two of us. As far as I know, DJ Kaya is playing tonight.
< Habt ihr euren Ausweis dabei? Ohne Ausweis kommt ihr nicht rein. = Do you have your ID with you? Without ID you can't get in.
> Klar, hier bitte. Wir möchten nur tanzen und keinen Ärger machen. = Sure, here you go. We just want to dance and not cause any trouble.
< Alles gut, ihr steht sowieso auf der Liste. Viel Spaß unten im Keller! = All good, you're on the list anyway. Have fun down in the cellar!
> Danke! Weißt du, wo die Garderobe ist? = Thanks! Do you know where the cloakroom is?
< Direkt links neben der Bar. Und drinnen triffst du bestimmt Leo. = Right on the left next to the bar. And inside you're sure to meet Leo.
> Hey Leo, wir haben es reingeschafft! Die Musik klingt echt stark. = Hey Leo, we made it inside! The music sounds really great.
< Mega, oder? Ich bin froh, dass der Türsteher heute entspannt war. = Awesome, right? I'm glad the bouncer was relaxed today.
> Ich auch! Komm, ich hole uns etwas zu trinken. / Ich auch! Komm, ich hol uns was zu trinken. = Me too! Come on, I'll get us something to drink.

# church1 | B1 | Stille und Traditionen | Frau Berger | f | Quiet interfaith talk and condolences inside the church
< Danke, dass Sie sich heute einen Moment Zeit genommen haben. = Thank you for taking a moment today.
> Natürlich. Mein herzliches Beileid zu Ihrem Verlust. / Natürlich. Mein aufrichtiges Beileid zu Ihrem Verlust. = Of course. My sincere condolences for your loss.
< Vielen Dank, das bedeutet mir sehr viel. Diese Kerze brennt für meinen Großvater. = Thank you very much, that means a great deal to me. This candle is burning for my grandfather.
> Ein schönes Zeichen. Darf ich fragen, wie Ihre Familie trauert? = A lovely gesture. May I ask how your family mourns?
< In unserer Familie treffen verschiedene Glaubensrichtungen und Menschen ohne Religion aufeinander. = In our family different faiths and people without religion come together.
> Das finde ich bewundernswert. Jede Tradition hat ihre eigene Art, sich zu erinnern. = I find that admirable. Every tradition has its own way of remembering.
< Ob man betet, eine Kerze anzündet, gemeinsam isst oder einfach still sitzt, alles zählt. = Whether one prays, lights a candle, eats together or simply sits in silence, everything counts.
> Ich möchte gern eine Kerze anzünden, wenn Ihnen das recht ist. = I'd like to light a candle, if that's alright with you.
< Sehr gern. Es tut gut zu wissen, dass Menschen aus verschiedenen Traditionen zusammenhalten. = Please do. It feels good to know that people from different traditions stand together.
> Ich bin in Gedanken bei Ihnen. Ich bleibe noch kurz in Stille hier. = My thoughts are with you. I'll stay here quietly for a moment longer.

# hair1 | A2 | Beim Friseur | Friseurin | f | Asking for a haircut and describing length
< Hallo! Nehmen Sie bitte Platz. Was wollen wir heute machen? = Hello! Please take a seat. What shall we do today?
> Hallo! Ich möchte mir heute die Haare schneiden lassen. / Hallo! Ich möchte meine Haare schneiden lassen. = Hello! I'd like to have my hair cut today.
< Gern. Wie kurz sollen sie denn werden? = Gladly. How short should it be?
> Bitte nicht zu kurz. Nur die Spitzen, etwa drei Zentimeter. = Not too short, please. Just the ends, about three centimetres.
< Sollen wir auch einen Pony schneiden? = Should we cut a fringe as well?
> Nein, keinen Pony. Meine Haare sind etwas lockig und oft trocken. = No, no fringe. My hair is a bit curly and often dry.
< Dann wasche ich sie zuerst mit einem milden Shampoo. = Then I'll wash it first with a gentle shampoo.
> Danke, das klingt gut. Und bitte an den Seiten etwas stufig. = Thanks, that sounds good. And a bit layered on the sides, please.
< Alles klar! Soll ich die Haare am Ende föhnen? = All right! Shall I blow-dry your hair at the end?
> Ja, gern. Aber bitte nicht zu heiß. = Yes, please. But not too hot, please.

# hair2 | B1 | Neuigkeiten im Salon | Friseur | m | Friendly salon chat passing on light gossip
< Hast du schon gehört, was es Neues im Viertel gibt? = Have you heard the latest news in the neighbourhood yet?
> Nein, erzähl mal! Geht es um das alte Café? = No, tell me! Is it about the old café?
< Ja! Eine Kundin hat erzählt, dass eine neue Buchhandlung einzieht. = Yes! A client told me that a new bookshop is moving in.
> Ehrlich? Ich habe gehört, dass daraus eine Pizzeria werden soll. = Really? I heard that it's supposed to become a pizzeria.
< Das dachte ich zuerst auch, aber angeblich hat der Vermieter abgesagt. = I thought that at first too, but supposedly the landlord cancelled.
> Na so was! Und stimmt es, dass Lena wegziehen will? = Well I never! And is it true that Lena wants to move away?
< Soweit ich weiß, zieht sie nur zwei Straßen weiter mit ihrem Freund. = As far as I know, she's only moving two streets over with her boyfriend.
> Ach, wie schön! Dann bleibt sie uns wenigstens erhalten. / Ach, wie schön! Dann bleibt sie uns zum Glück erhalten. = Oh, how nice! Then at least we keep her around.
< Genau! Und weißt du, wer neulich hier war? Der Schauspieler aus der Serie. = Exactly! And do you know who was in here recently? The actor from the series.
> Nein, echt? Ich habe gedacht, dass der gar nicht hier wohnt. = No, really? I thought he didn't even live here.

# party1 | A2 | Geburtstag planen | Paula | f | Inviting a friend and planning food and toasts
> Hey Paula! Ich feiere am Samstag meinen Geburtstag. Hast du Zeit? / Hey Paula! Am Samstag feiere ich meinen Geburtstag. Hast du Zeit? = Hey Paula! I'm celebrating my birthday on Saturday. Are you free?
< Oh, wie schön! Ja, ich komme sehr gern. Was kann ich mitbringen? = Oh, how lovely! Yes, I'd love to come. What can I bring?
> Vielleicht einen Salat? Ich mache schon Pasta und einen Schokokuchen. = Maybe a salad? I'm already making pasta and a chocolate cake.
< Super, dann mache ich einen Nudelsalat. Und was gibt es zu trinken? = Great, then I'll make a pasta salad. And what is there to drink?
> Oh, warte: zweimal Nudeln ist zu viel! Lieber Kartoffelsalat, okay? = Oh, wait: pasta twice is too much! Potato salad instead, okay?
< Stimmt, gute Idee! Ich bringe auch Sekt und Orangensaft zum Anstoßen mit. = Right, good idea! I'll also bring sparkling wine and orange juice for a toast.
> Das ist total lieb! Wir stoßen um acht auf das neue Jahr an. = That's really sweet! We'll toast the new year at eight.
< Wieso neues Jahr? Ist doch erst dein Geburtstag! = Why new year? It's only your birthday!
> Ich meine mein neues Lebensjahr! Prost dann am Samstag! = I mean my new year of life! Cheers then on Saturday!

# cafe3 | B1 | Etwas stimmt nicht | Kellnerin | f | Politely reporting a problem with a dish
> Entschuldigung, hätten Sie einen kurzen Moment für mich? = Excuse me, would you have a quick moment for me?
< Natürlich! Hat alles geschmeckt, oder stimmt etwas nicht? = Of course! Did everything taste good, or is something wrong?
> Es tut mir leid, aber meine Suppe ist leider lauwarm und sehr salzig. = I'm sorry, but my soup is unfortunately lukewarm and very salty.
< Oh, das tut mir sehr leid! Ich bringe Ihnen sofort eine neue. = Oh, I'm very sorry about that! I'll bring you a new one straight away.
> Das ist nett, aber ich würde lieber etwas anderes bestellen. = That's kind, but I'd rather order something else.
< Gern, das ist gar kein Problem. Woran haben Sie gedacht? = Gladly, that's no problem at all. What did you have in mind?
> Könnten Sie mir ein leichtes Gericht ohne Fleisch empfehlen? / Könnten Sie mir etwas Leichtes ohne Fleisch empfehlen? = Could you recommend a light dish without meat?
< Sehr gern. Unsere gebratenen Pilze mit Polenta sind heute wirklich fantastisch. = With pleasure. Our fried mushrooms with polenta are really fantastic today.
> Das klingt super! Sie berechnen die Suppe aber nicht, oder? = That sounds great! You won't charge for the soup though, will you?
< Selbstverständlich nicht. Sie geht aufs Haus, und das neue Gericht kommt gleich. = Of course not. It's on the house, and the new dish is coming right away.

# cafe4 | B2 | Eine Restaurantkritik | Fabian | m | Discussing a restaurant review, flavour and texture
< Hast du die Kritik über das neue Bistro am Fluss gelesen? = Have you read the review about the new bistro by the river?
> Ja, darin wurde vor allem die kreative Küche in höchsten Tönen gelobt. = Yes, in it the creative cooking above all was praised to the skies.
< Genau, obwohl die Kritikerin den Service als ziemlich chaotisch bezeichnet hat. = Exactly, although the critic described the service as fairly chaotic.
> Das nehme ich in Kauf, solange Geschmack und Konsistenz stimmen. = I can live with that, as long as flavour and texture are right.
< Sie schrieb, das Risotto sei wunderbar cremig, aber leider etwas fade gewesen. = She wrote that the risotto was wonderfully creamy, yet unfortunately somewhat bland.
> Schade! Dafür soll die Kruste vom Fisch extrem knusprig sein. = A pity! On the other hand the fish's crust is said to be extremely crispy.
< Und die Soße wird angeblich mit frischer Zitrone abgeschmeckt, was schön säuerlich klingt. = And the sauce is supposedly seasoned with fresh lemon, which sounds nicely tangy.
> Zwar finde ich säuerliche Noten spannend, aber es darf nicht zu sauer werden. = Admittedly I find tangy notes exciting, yet it mustn't become too sour.
< Da hast du recht. Wenn ein Gericht überwürzt ist, verliert es seine Feinheit. = You're right there. When a dish is over-seasoned, it loses its subtlety.
> Wollen wir es trotzdem testen und uns selbst ein Bild machen? / Testen wir es trotzdem und machen uns selbst ein Bild? = Shall we test it anyway and judge for ourselves?

# townhall1 | B1 | Anmeldung im Bürgeramt | Sachbearbeiterin | f | Registering a flat and checking missing documents
< Guten Tag! Sie möchten Ihre neue Wohnung anmelden, richtig? = Good day! You'd like to register your new flat, right?
> Ja, genau. Ich bin vor zehn Tagen eingezogen und habe meinen Pass dabei. = Yes, exactly. I moved in ten days ago and have my passport with me.
< Sehr gut. Darf ich bitte auch Ihren Mietvertrag und die Wohnungsgeberbestätigung sehen? = Very good. May I also see your rental contract and landlord confirmation, please?
> Den Mietvertrag habe ich hier, aber die Bestätigung fehlt mir leider noch. = I have the rental contract here, but unfortunately I'm still missing the confirmation.
< Oh, ohne die Wohnungsgeberbestätigung kann ich die Anmeldung noch nicht abschließen. = Oh, without the landlord confirmation I can't complete the registration yet.
> Kann ich sie nachreichen, oder verfällt dann meine Frist von zwei Wochen? = Can I submit it later, or does my two-week deadline expire then?
< Sie haben ja noch vier Tage. Wir pausieren den Vorgang, damit Sie Zeit haben. = You still have four days. We'll pause the case so that you have time.
> Das beruhigt mich! Reicht es, wenn ich sie per E-Mail schicke? = That puts my mind at rest! Is it enough if I send it by email?
< Leider nicht, aber Sie dürfen das unterschriebene Formular einfach unten am Empfang abgeben. = Unfortunately not, but you may simply hand in the signed form downstairs at reception.
> Verstanden. Ich rufe meinen Vermieter gleich an, damit er es heute unterschreibt. = Understood. I'll call my landlord right away so that he signs it today.

# airport1 | A2 | Am Check-in | Mitarbeiter | m | Check-in, passport, luggage and flight delay
< Guten Tag! Wohin fliegen Sie heute? = Hello! Where are you flying today?
> Guten Tag! Ich fliege nach Wien. Hier ist mein Reisepass. = Hello! I'm flying to Vienna. Here is my passport.
< Danke schön. Haben Sie Gepäck zum Aufgeben? = Thank you. Do you have luggage to check in?
> Ja, diesen großen Koffer. Mein Rucksack ist nur Handgepäck. = Yes, this big suitcase. My rucksack is just hand luggage.
< Bitte stellen Sie den Koffer auf das Band. Möchten Sie am Fenster sitzen? = Please put the suitcase on the belt. Would you like to sit by the window?
> Ja, ein Fensterplatz wäre super! Hat mein Flug Verspätung? = Yes, a window seat would be great! Is my flight delayed?
< Leider ja, ungefähr vierzig Minuten. Das neue Gate steht auf Ihrer Bordkarte. = Unfortunately yes, about forty minutes. The new gate is on your boarding pass.
> Oh, schade. Wann beginnt dann das Boarding? / Oh, schade. Wann fängt das Boarding an? = Oh, what a pity. When does boarding start then?
< Um fünfzehn Uhr zehn an Gate B zwölf. Gute Reise! = At ten past three at gate B twelve. Have a good trip!
> Vielen Dank! Ich gehe jetzt zur Sicherheitskontrolle. = Thank you very much! I'm going to security now.

# airport2 | B1 | Zwischen drei Ländern | Hannah | f | Living abroad and comparing DACH habits
< Hallo! Ist der Platz neben dir noch frei? Fliegst du nach Zürich? = Hello! Is the seat next to you still free? Are you flying to Zurich?
> Ja, setz dich gern! Ich lebe seit zwei Jahren in der Schweiz. = Yes, please sit down! I've been living in Switzerland for two years.
< Spannend! Ich habe früher in Wien gewohnt und bin jetzt oft in Berlin. = Exciting! I used to live in Vienna and now I'm often in Berlin.
> Dann kennst du alle drei Länder gut. Was fällt dir am meisten auf? = Then you know all three countries well. What strikes you most?
< Vor allem die Sprache im Alltag. In Österreich sagt man Semmel, in der Schweiz Weggli. = Above all the everyday language. In Austria people say Semmel, in Switzerland Weggli.
> Und in Deutschland heißt es Brötchen! Ich finde diese Vielfalt wirklich charmant. = And in Germany it's called Brötchen! I find this variety really charming.
< Stimmt, auch die Begrüßungen sind anders: Grüezi, Servus oder einfach Hallo. = True, the greetings are different too: Grüezi, Servus or simply Hallo.
> Mir gefällt, dass es in Wien so gemütliche Kaffeehäuser gibt. = I like that there are such cosy coffee houses in Vienna.
< Und in der Schweiz mag ich, wie zuverlässig die Züge fahren. = And in Switzerland I like how reliably the trains run.
> Und in Deutschland schätze ich die große Kulturszene. Alle drei Länder sind besonders. = And in Germany I appreciate the large cultural scene. All three countries are special.

# nature1 | A2 | Im Stadtpark | Herr Schulz | m | Walk in the park and chatting about the allotment garden
< Guten Tag! Das ist heute ein schöner Spaziergang, oder? = Hello! This is a lovely walk today, isn't it?
> Ja, die Luft im Park ist so frisch und alles ist grün. = Yes, the air in the park is so fresh and everything is green.
< Schauen Sie mal links, dort fangen die Schrebergärten an. = Look to the left, the allotment gardens start over there.
> Die sehen toll aus! Haben Sie selbst auch einen Garten? = They look great! Do you have a garden yourself too?
< Ja, einen kleinen. Dort wachsen Tomaten, Gurken und viele Blumen. = Yes, a small one. Tomatoes, cucumbers and lots of flowers grow there.
> Wie schön! Gehen Sie jeden Tag in den Garten? = How lovely! Do you go to the garden every day?
< Im Sommer fast jeden Tag, weil ich die Pflanzen gießen muss. = In summer almost every day, because I have to water the plants.
> Haben Sie auch ein kleines Häuschen und Bäume dort? = Do you also have a little hut and trees there?
< Klar, einen alten Apfelbaum und eine Bank unter den Ästen. = Of course, an old apple tree and a bench under the branches.
> Das klingt sehr ruhig! Vielleicht miete ich auch einmal einen Garten. / Das klingt sehr ruhig! Vielleicht pachte ich auch mal einen Garten. = That sounds very peaceful! Maybe I'll rent a garden one day too.

# zoo1 | A2 | Im Zoo | Maja | f | Visiting the zoo and talking about wild animals
< Schau mal, da drüben sind die Elefanten! = Look, over there are the elephants!
> Oh, die sind so groß! Sie essen gerade Blätter von den Bäumen. = Oh, they're so big! They're eating leaves from the trees right now.
< Hast du schon die Giraffen nebenan gesehen? = Have you seen the giraffes next door yet?
> Ja, ihre Hälse sind höher als die kleinen Bäume dort! = Yes, their necks are higher than the little trees there!
< Haha, stimmt. Zu welchen Tieren willst du jetzt gehen? = Haha, true. Which animals do you want to go to now?
> Zu den Löwen, bitte. Ich möchte sie endlich mal wach sehen. = To the lions, please. I'd finally like to see them awake.
< Meistens schlafen sie doch den ganzen Tag in der Sonne. = Mostly they just sleep in the sun all day, though.
> Na gut, dann gehen wir zuerst zu den Pinguinen. = All right, then let's go to the penguins first.
< Gute Idee! Um vier Uhr werden sie gefüttert. = Good idea! At four o'clock they get fed.
> Super! Ich mache schon mal meine Kamera bereit. / Super! Ich halte meine Kamera schon mal bereit. = Great! I'll get my camera ready.

# weather1 | A2 | Was ziehe ich an? | Tom | m | Checking the forecast and picking clothes for the weather
< Hast du heute schon den Wetterbericht gesehen? = Have you seen the weather forecast today yet?
> Nein, noch nicht. Wie wird das Wetter am Nachmittag? = No, not yet. What will the weather be like this afternoon?
< Erst scheint die Sonne, aber ab vier Uhr soll es regnen. = First the sun shines, but from four o'clock it's supposed to rain.
> Oh, gut, dass du das sagst! Wie kalt wird es? = Oh, good thing you say that! How cold will it get?
< Nur elf Grad, und es wird ziemlich windig. = Only eleven degrees, and it's going to get quite windy.
> Dann ziehe ich meinen warmen Pullover und einen Schal an. = Then I'll put on my warm jumper and a scarf.
< Nimm auch feste Schuhe mit, es gibt bestimmt Pfützen. = Take sturdy shoes too, there are bound to be puddles.
> Stimmt. Und ich stecke meinen Regenschirm in die Tasche. = True. And I'll put my umbrella in my bag.
< Bei dem Wind geht der Schirm vielleicht kaputt. = With that wind the umbrella might break.
> Dann nehme ich lieber meine Regenjacke mit Kapuze! / Dann nehme ich lieber die Regenjacke mit Kapuze! = Then I'd rather take my rain jacket with a hood!

# school2 | A2 | Der Stundenplan | Frau Berger | f | Talking to Mia's teacher about school
< Guten Tag! Haben Sie kurz Zeit für den Stundenplan? = Good afternoon! Do you have a moment for the timetable?
> Guten Tag, Frau Berger! Ja, gern. Was gibt es? = Good afternoon, Ms Berger! Yes, gladly. What is it?
< Wir haben dienstags jetzt Deutsch und Englisch hintereinander. = On Tuesdays we now have German and English back to back.
> Das passt gut. Wie sind Mias Noten in Deutsch? = That works well. How are Mia's marks in German?
< Sehr gut! Nur die Grammatik übt sie noch zu Hause. = Very good! She's just still practising grammar at home.
> Und wie viele Hausaufgaben bekommt sie pro Tag? = And how much homework does she get per day?
< Meistens eine halbe Stunde. Lesen hilft besonders beim Lernen. = Usually half an hour. Reading helps especially with learning.
> Danke für den Tipp! Sie liest schon kleine Geschichten. / Danke für den Tipp! Sie liest bereits kleine Geschichten. = Thanks for the tip! She already reads short stories.
< Prima, dann macht sie bald große Fortschritte. = Great, then she'll soon make big progress.
> Das freut mich sehr. Vielen Dank, Frau Berger! = I'm very glad to hear that. Thank you very much, Ms Berger!

# school3 | B1 | Ausbildung oder Studium? | Herr Weber | m | Discussing options after school with a teacher
< Haben Sie sich schon überlegt, was nach der Schule kommt? = Have you thought yet about what comes after school?
> Ehrlich gesagt bin ich noch unsicher, ob ich studieren möchte. = To be honest, I'm still unsure whether I'd like to go to university.
< Viele wissen das vor den Abschlussprüfungen noch nicht. = Many people don't know that yet before the final exams.
> Wie groß ist der Unterschied zwischen Ausbildung und Studium? = How big is the difference between an apprenticeship and university?
< Bei der Ausbildung arbeiten Sie praktisch und gehen zur Berufsschule. = In an apprenticeship you work practically and go to vocational school.
> Das klingt gut, weil ich lieber praktisch als theoretisch lerne. = That sounds good, because I prefer learning practically rather than theoretically.
< Mit dem Abitur können Sie später immer noch studieren. = With the Abitur you can still go to university later.
> Stimmt, mit der Mittleren Reife könnte ich sofort anfangen. = True, with the Mittlere Reife I could start straight away.
< Genau. Möchten Sie mal ein Praktikum in einem Betrieb machen? = Exactly. Would you like to do a work placement at a company sometime?
> Ja, das wäre super! Wann muss ich mich bewerben? / Ja, das fände ich super! Wann muss ich mich bewerben? = Yes, that would be great! When do I have to apply?

# uni2 | B2 | Im Seminar | Dozentin | f | Discussing your presentation and chart after a seminar
< Danke für das Referat. Die Grafik war wirklich aufschlussreich. = Thank you for the presentation. The chart was really illuminating.
> Vielen Dank. Leider konnte ich nicht alle Zahlen ausführlich erläutern. = Thank you very much. Unfortunately I couldn't explain all the figures in detail.
< Mir ist aufgefallen, dass die Achse erst bei fünfzig Prozent beginnt. = I noticed that the axis only starts at fifty percent.
> Ein berechtigter Einwand. Sonst wäre der Anstieg kaum sichtbar geworden. / Ein berechtigter Punkt. Sonst wäre der Anstieg kaum sichtbar geworden. = A fair objection. Otherwise the rise would hardly have been visible.
< Verstehe, allerdings könnte das beim Publikum einen falschen Eindruck erwecken. = I see, though that could give the audience a false impression.
> Daran hatte ich nicht gedacht. Beim nächsten Mal wird das korrigiert. = I hadn't thought of that. Next time that will be corrected.
< Und wie bewerten Sie die These in der zweiten Studie? = And how do you assess the thesis in the second study?
> Die Autorin behauptet, der Effekt sei ausschließlich auf das Einkommen zurückzuführen. = The author claims the effect can be traced solely to income.
< Klingt das für Sie überzeugend? = Does that sound convincing to you?
> Nicht ganz, denn weitere Faktoren wurden dabei völlig außer Acht gelassen. = Not quite, because other factors were completely disregarded in it.

# hospital2 | B2 | Auf der Visite | Dr. Keller | m | Ward round comparing medical and plain language
< Guten Morgen! In der Akte steht, Sie hatten gestern noch Abdominalschmerzen. = Good morning! The file says you still had abdominal pain yesterday.
> Entschuldigung, was bedeutet das in einfacher Sprache? = Excuse me, what does that mean in plain language?
< Natürlich, damit sind einfach Bauchschmerzen gemeint. Haben Sie noch welche? = Of course, that just means stomach ache. Do you still have any?
> Nur noch leicht. In meinem Befund steht außerdem Ödem. = Only slightly. My report also says oedema.
< Das bedeutet, dass sich etwas Flüssigkeit im Gewebe angesammelt hat. = That means some fluid has collected in the tissue.
> Verstehe, mein Knöchel ist ja auch noch leicht geschwollen. = I see, my ankle is still slightly swollen after all.
< Genau. Die Entzündung klingt ab, deshalb wird die Infusion morgen abgesetzt. = Exactly. The inflammation is subsiding, so the drip will be stopped tomorrow.
> Heißt das, dass ich ab morgen wieder Tabletten bekomme? / Bedeutet das, dass ich ab morgen wieder Tabletten bekomme? = Does that mean I'll get tablets again from tomorrow?
< Richtig, die Schwellung wird aber weiterhin regelmäßig kontrolliert. = Right, though the swelling will continue to be checked regularly.
> Vielen Dank, dass Sie alles so verständlich erklärt haben! = Thank you very much for explaining everything so clearly!

# mind2 | B2 | Wenn der Kopf nicht abschaltet | Therapeutin | f | Calm talk about stress, sleep and habits
< Wie haben Sie in den letzten Wochen geschlafen? = How have you been sleeping over the past few weeks?
> Leider eher schlecht. Sobald ich liege, kreisen meine Gedanken. = Unfortunately rather poorly. As soon as I lie down, my thoughts race.
< Das ist anstrengend, vor allem wenn der Tag ohnehin voll war. = That's exhausting, especially when the day was already full anyway.
> Stimmt. Oft habe ich abends das Gefühl, kaum abschalten zu können. = True. In the evenings I often feel I can hardly switch off.
< Was hilft Ihnen normalerweise dabei, ein wenig zur Ruhe zu kommen? = What usually helps you calm down a little?
> Ein kurzer Spaziergang hilft, obwohl ich ihn manchmal einfach auslasse. = A short walk helps, even though I sometimes just skip it.
< Es geht nicht darum, alles perfekt zu machen. Kleine Gewohnheiten reichen oft. = It's not about doing everything perfectly. Small habits are often enough.
> Vielleicht sollte ich das Handy abends früher aus dem Zimmer legen. = Maybe I should take my phone out of the room earlier at night.
< Das wäre ein guter Versuch, ganz ohne Druck. Beobachten Sie einfach, wie es sich anfühlt. = That would be a good try, completely without pressure. Just notice how it feels.
> Danke. Allein das ruhige Gespräch hat mir schon gutgetan. / Danke. Allein darüber zu reden hat mir schon gutgetan. = Thank you. Just having this calm conversation has already done me good.

# hobby2 | A2 | Im Vereinsheim | Ben | m | Chatting with Ben about hobbies and clubs
< Hallo! Bist du neu hier im Verein? = Hello! Are you new here at the club?
> Ja, ich komme heute zum ersten Mal. = Yes, I'm coming for the first time today.
< Super! Welche Hobbys hast du denn? = Great! What hobbies do you have?
> Ich spiele gern Brettspiele und fotografiere viel. / Ich spiele gern Brettspiele und mache viele Fotos. = I like playing board games and take lots of photos.
< Cool! Wir treffen uns jeden Donnerstag zum Spielen. = Cool! We meet every Thursday to play games.
> Wie viele Mitglieder seid ihr hier? = How many members are you here?
< Ungefähr dreißig. Am Samstag haben wir unser kleines Sommerfest. = Around thirty. On Saturday we have our little summer party.
> Das klingt nett! Muss man hier einen Beitrag bezahlen? = That sounds nice! Do you have to pay a fee here?
< Nur fünf Euro im Monat. Möchtest du gleich eine Runde mitspielen? = Only five euros a month. Would you like to join a round straight away?
> Ja, sehr gern! Erklärst du mir die Regeln? = Yes, I'd love to! Will you explain the rules to me?

# diy1 | B1 | Der tropfende Wasserhahn | Herr Krause | m | Asking Herr Krause how to fix a dripping tap
< Guten Tag! Kann ich Ihnen weiterhelfen? = Good afternoon! Can I help you with anything?
> Guten Tag! Mein Wasserhahn tropft, obwohl ich ihn fest zudrehe. = Good afternoon! My tap is dripping even though I turn it off tightly.
< Dann ist meistens die Dichtung kaputt. Das können Sie selbst reparieren. = Then the seal is usually broken. You can repair that yourself.
> Super! Was brauche ich dafür, und wie gehe ich vor? = Great! What do I need for it, and how do I go about it?
< Zuerst müssen Sie das Wasser abstellen, bevor Sie etwas abschrauben. = First you have to turn off the water before you unscrew anything.
> Klar. Danach schraube ich den Griff ab und tausche die Dichtung? = Clear. After that I unscrew the handle and swap the seal?
< Genau. Bringen Sie am besten ein Muster mit, damit die Größe stimmt. = Exactly. It's best to bring a sample along so the size is right.
> Soll ich das alte Teil einfach ausbauen und messen? = Should I just take out the old part and measure it?
< Ja, und vergessen Sie nicht, eine Schüssel unterzustellen. = Yes, and don't forget to put a bowl underneath.
> Danke, Herr Krause! Das traue ich mir jetzt zu. / Vielen Dank, Herr Krause! Das schaffe ich jetzt bestimmt. = Thanks, Mr Krause! I feel up to doing that now.

# build2 | B2 | Das Stadtmodell | Architektin | f | Touring a city model with an architect
< Hier sehen Sie den Entwurf für das neue Viertel rund um den Marktplatz. = Here you can see the draft for the new quarter around the market square.
> Beeindruckend! Mir fällt auf, dass deutlich mehr Grünflächen eingeplant wurden. = Impressive! I notice that significantly more green spaces have been planned in.
< Ja, wir wollten den öffentlichen Raum für alle nutzbar machen. = Yes, we wanted to make the public space usable for everyone.
> Grundsätzlich überzeugt mich das, allerdings wirkt der Platz etwas schmal. = In principle that convinces me, though the square looks a bit narrow.
< Auf dem Modell täuscht das leicht. Die Fassaden sind bewusst niedriger gehalten. = On the model that's easily misleading. The façades are deliberately kept lower.
> Dadurch wirkt es offener. Wie wird der Verkehr dort künftig geregelt? = That makes it feel more open. How will traffic be managed there in future?
< Die Hauptstraße wird verkehrsberuhigt, damit Fußgänger und Radfahrer Vorrang haben. = The main street is being traffic-calmed so that pedestrians and cyclists have priority.
> Ein kluger Schritt, solange die Geschäfte weiterhin gut erreichbar bleiben. = A clever step, as long as the shops remain easily accessible.
< Genau dafür wurden Ladezonen und ein kleiner Parkplatz am Rand vorgesehen. = Loading zones and a small car park on the edge were provided specifically for that.
> Dann wirkt das Konzept wirklich durchdacht. Wo kann man die Pläne nachlesen? / Dann wirkt das Konzept sehr durchdacht. Wo kann man die Pläne einsehen? = Then the concept seems really well thought out. Where can you view the plans?

# car1 | B1 | Panne auf der Landstraße | Ben | m | Calling Ben's garage after a car breakdown
< Autowerkstatt, hier ist Ben. Was kann ich für dich tun? = Garage, Ben speaking. What can I do for you?
> Hey Ben, ich habe eine Panne auf der Landstraße. = Hey Ben, I've broken down on the country road.
< Oh je! Bist du in Sicherheit und steht das Warndreieck? = Oh dear! Are you safe and is the warning triangle up?
> Ja, ich stehe am Rand, weil der Motor plötzlich ausging. = Yes, I'm parked on the verge because the engine suddenly cut out.
< Hat vorher eine Lampe geblinkt oder hat es verbrannt gerochen? = Did a warning light flash beforehand or did it smell burnt?
> Erst hat es komisch gerattert, dann ging nichts mehr. = First it rattled strangely, then nothing worked any more.
< Klingt nach der Batterie oder der Lichtmaschine. Wo genau stehst du? = Sounds like the battery or the alternator. Where exactly are you?
> Etwa zwei Kilometer vor der Kreuzung, direkt neben der Tankstelle. = About two kilometres before the junction, right next to the petrol station.
< Alles klar, ich schicke den Abschleppwagen los. Zieh bitte die Warnweste an! = All right, I'll send the breakdown truck out. Please put your hi-vis vest on!
> Mach ich, danke! Wie lange dauert es ungefähr? / Mache ich, danke! Wie lange dauert es etwa? = Will do, thanks! Roughly how long will it take?

# phone1 | B1 | Hilfe beim Handy | Mitarbeiterin | f | Tech support for group chats and phone settings
< Guten Tag! Was genau funktioniert an Ihrem Handy nicht? = Good afternoon! What exactly isn't working on your phone?
> Ich bekomme keine Nachrichten mehr in meinem Gruppenchat. = I'm not getting any more messages in my group chat.
< Sehen wir uns erst die Einstellungen an. Haben Sie noch genug Speicher? = Let's look at the settings first. Do you still have enough storage?
> Ja, ich glaube schon, weil ich gestern Fotos gelöscht habe. = Yes, I think so, because I deleted photos yesterday.
< Tatsächlich, die Benachrichtigungen für diese App sind stummgeschaltet. = Indeed, notifications for this app are muted.
> Oh, das erklärt alles! Wo kann ich das wieder aktivieren? / Oh, das erklärt einiges! Wo kann ich das wieder einschalten? = Oh, that explains everything! Where can I turn that back on?
< Tippen Sie hier auf den Schalter, dann bekommen Sie wieder Mitteilungen. = Tap the switch here, then you'll get alerts again.
> Und wie schalte ich die einzelnen Gruppen nachts auf lautlos? = And how do I put individual groups on silent at night?
< Dafür gibt es den Modus Nicht stören im Menü. = For that there's the Do Not Disturb mode in the menu.
> Perfekt! Können Sie mir noch zeigen, wie man ein Update macht? = Perfect! Can you also show me how to do an update?

# startup2 | B2 | Der Pitch | Jonas | m | Practising an app pitch and avoiding silly business English
< Also, wie willst du unsere App vor den Investoren pitchen? = So, how do you want to pitch our app to the investors?
> Ich dachte an einen kurzen Pitch mit Fokus auf dem Kundennutzen. = I was thinking of a short pitch focusing on customer benefit.
< Klingt gut. Sollen wir sagen, die App sei ein echter Gamechanger? = Sounds good. Should we say the app is a real gamechanger?
> Bitte nicht. Das klingt aufgeblasen und schreckt die meisten eher ab. = Please don't. That sounds inflated and tends to put most people off.
< Stimmt, aber manche englischen Begriffe wie Feedback oder Launch sind doch üblich. = True, but some English terms like feedback or launch are common, aren't they?
> Ja, die wirken natürlich, solange man nicht jeden Satz damit vollstopft. / Ja, die sind völlig normal, solange man es damit nicht übertreibt. = Yes, they sound natural as long as you don't cram every sentence with them.
< Einverstanden. Was ist mit unserem Motto, wir challengen das Mindset? = Agreed. What about our motto, we challenge the mindset?
> Das würde ich komplett streichen. Lass uns lieber zeigen, welches Problem wir lösen. = I'd cut that completely. Let's rather show which problem we solve.
< Und wie schließen wir ab, damit wir verbindlich wirken? = And how do we wrap up so that we come across as committed?
> Wir fragen schlicht nach einem zweiten Termin statt nach einem Follow-up-Call. = We simply ask for a second meeting instead of a follow-up call.

# police1 | A2 | Mein Fahrrad ist weg | Polizistin | f | Calling the police to report a missing bike and location
< Polizei, Notruf 110. Ist jemand verletzt? = Police, emergency 110. Is anyone injured?
> Nein, zum Glück nicht. Es ist kein Fall für die 112. = No, thankfully not. It's not a case for 112.
< Gut, bei Feuer oder Unfall wäre es die 112. Worum geht es? = Good, for fire or an accident it would be 112. What's it about?
> Mein Fahrrad ist weg. Ich finde es nicht mehr. = My bike is gone. I can't find it any more.
< Wo sind Sie gerade genau? = Where exactly are you right now?
> Ich stehe vor dem Bahnhof, neben dem großen Brunnen. = I'm standing in front of the station, next to the big fountain.
< Welche Farbe hat Ihr Fahrrad? = What colour is your bike?
> Es ist blau und hat einen kleinen Korb hinten. / Es ist blau und hat hinten einen kleinen Korb. = It's blue and has a small basket at the back.
< Danke. Bitte kommen Sie für die Anzeige kurz zur Wache. = Thanks. Please come briefly to the station for the report.
> Gut, ich komme gleich vorbei. Vielen Dank! = Good, I'll come by right away. Thank you very much!

# police2 | B1 | Anzeige wegen Diebstahl | Polizist | m | Reporting a stolen bag and witness details at the station
< Guten Tag, was kann ich für Sie tun? = Good afternoon, what can I do for you?
> Ich möchte eine Anzeige erstatten, weil meine Tasche gestohlen wurde. = I'd like to file a report because my bag was stolen.
< Wann und wo ist das genau passiert? = When and where exactly did that happen?
> Vor etwa zwanzig Minuten im Café direkt neben dem Park. = About twenty minutes ago in the café right next to the park.
< Haben Sie jemanden gesehen, oder gibt es eine Zeugin? = Did you see anyone, or is there a witness?
> Ein Mann hat kurz gewartet und dann meine Tasche genommen. = A man waited briefly and then took my bag.
< Können Sie den Mann etwas genauer beschreiben? = Can you describe the man in a bit more detail?
> Er trug eine dunkle Jacke, eine Brille und war ziemlich groß. / Er hatte eine dunkle Jacke an, trug eine Brille und war ziemlich groß. = He was wearing a dark jacket and glasses and was fairly tall.
< Wissen Sie noch, in welche Richtung er gelaufen ist? = Do you remember which direction he ran in?
> Ja, nach links zur Haltestelle. Die Kellnerin hat es gesehen. = Yes, left to the stop. The waitress saw it.

# cases1 | A2 | Bei der Post | Postbote | m | Sending a parcel and a letter at the post office
< Guten Tag! Was möchten Sie heute verschicken? = Good afternoon! What would you like to send today?
> Guten Tag! Ich schicke meinem Bruder ein Paket nach Wien. = Good afternoon! I'm sending my brother a parcel to Vienna.
< Gern. Steht der Absender schon oben links? = Certainly. Is the sender already written at the top left?
> Ja, ich habe meinen Namen und meine Adresse geschrieben. = Yes, I've written my name and address.
< Prima, und der Empfänger steht deutlich in der Mitte? = Great, and the recipient is clearly in the middle?
> Ja, er wohnt in der Bergstraße. Ich habe auch einen Brief. = Yes, he lives in Bergstraße. I also have a letter.
< Dafür brauchen Sie noch eine Briefmarke. Hier ist sie. = You still need a stamp for that. Here it is.
> Danke! Werfe ich den Brief dann in den Briefkasten? / Danke! Kann ich den Brief gleich in den Briefkasten werfen? = Thanks! Do I then put the letter in the letterbox?
< Ja, der Briefkasten hängt direkt draußen neben der Tür. = Yes, the letterbox is right outside next to the door.
> Super, vielen Dank! Wann kommt das Paket bei meinem Bruder an? = Great, thank you very much! When will the parcel arrive at my brother's?

# train1 | B1 | Anschluss verpasst | Schaffner | m | Asking the conductor about a missed connection, refund and night trains
< Guten Tag, die Fahrkarten bitte! Ist alles in Ordnung? = Good afternoon, tickets please! Is everything all right?
> Leider nicht, weil wir Verspätung haben. Erreiche ich meinen Anschluss noch? = Unfortunately not, because we're delayed. Will I still make my connection?
< Nach München? Nein, den Zug schaffen wir leider nicht mehr. = To Munich? No, unfortunately we won't make that train any more.
> Mist! Bekomme ich eine Entschädigung, wenn ich später ankomme? = Blast! Do I get a refund if I arrive later?
< Ab sechzig Minuten bekommen Sie einen Teil vom Geld zurück. = From sixty minutes you get part of the money back.
> Gut zu wissen. Kann ich einfach den nächsten Zug nehmen? / Gut zu wissen. Darf ich einfach den nächsten Zug nehmen? = Good to know. Can I just take the next train?
< Ja, Ihre Zugbindung ist aufgehoben. Fahren Sie oft diese Strecke? = Yes, your train-specific booking is lifted. Do you travel this route often?
> Meistens ja, aber das nächste Mal buche ich den Nachtzug. = Usually yes, but next time I'll book the night train.
< Der Nachtzug ist bequem, allerdings sind die Liegewagen schnell voll. = The night train is comfortable, though the couchette cars fill up quickly.
> Dann reserviere ich früh genug, damit es stressfreier wird. = Then I'll reserve early enough so that it's less stressful.

# farm1 | A2 | Auf dem Bauernhof | Bäuerin | f | Visiting a farm in the countryside
< Willkommen auf unserem Hof! Schauen Sie sich ruhig um. = Welcome to our farm! Feel free to look around.
> Vielen Dank! Wie viele Tiere haben Sie hier? / Vielen Dank! Wie viele Tiere leben hier? = Thank you very much! How many animals do you have here?
< Wir haben zwanzig Kühe, dreißig Hühner und zwei Pferde. = We have twenty cows, thirty chickens and two horses.
> Sind die Kühe im Sommer auf dem Feld? = Are the cows in the field in summer?
< Nein, sie sind auf der Wiese. Auf dem Feld wachsen Kartoffeln. = No, they're in the meadow. Potatoes grow in the field.
> Auf dem Dorf ist alles so grün und ruhig. = In the village everything is so green and quiet.
< Stimmt, aber die nächste Stadt ist weit weg. = True, but the nearest town is far away.
> Fahren Sie oft in die Stadt zum Einkaufen? = Do you often drive into town to shop?
< Nur einmal pro Woche. Milch und Honig haben wir selbst. = Only once a week. We have milk and honey ourselves.
> Kann ich hier frische Eier und Äpfel kaufen? = Can I buy fresh eggs and apples here?

# recycle1 | B1 | Müll trennen und Strom sparen | Mitbewohnerin | f | Sorting rubbish and saving energy at home
< Sag mal, hast du den Joghurtbecher in den Restmüll geworfen? = Tell me, did you throw the yoghurt pot in the general waste?
> Oh, tut mir leid! Wohin gehört der denn? = Oh, I'm sorry! Where does it belong then?
< Plastikverpackungen gehören in die gelbe Tonne, Papier in die blaue. = Plastic packaging belongs in the yellow bin, paper in the blue one.
> Und Essensreste kommen in die Biotonne, oder? / Und Essensreste gehören in die Biotonne, oder? = And food scraps go in the organic waste bin, right?
< Genau, und nur schmutzige Sachen kommen in den Restmüll. = Exactly, and only dirty things go in the general waste.
> Gut zu wissen, dass es hier vier verschiedene Tonnen gibt. = Good to know that there are four different bins here.
< Außerdem sollten wir zu Hause mehr Strom sparen. = Besides, we should save more electricity at home.
> Ich schalte immer das Licht aus, weil Strom teuer ist. = I always switch off the light because electricity is expensive.
< Und mach den Fernseher bitte ganz aus, nicht auf Standby. = And please turn the TV off completely, not on standby.
> Klar, das mache ich. Wollen wir auch die Heizung herunterdrehen? / Klar, das mache ich. Wollen wir auch die Heizung runterdrehen? = Sure, I'll do that. Shall we turn the heating down too?

# sport1 | A2 | Im Schwimmbad | Lukas | m | At the swimming pool after training
< Hallo! Bist du heute wieder beim Training? = Hello! Are you at training again today?
> Ja, ich schwimme jetzt zweimal pro Woche. / Ja, ich schwimme jetzt zweimal in der Woche. = Yes, I swim twice a week now.
< Toll! Wie viele Bahnen schaffst du schon? = Great! How many lengths can you do already?
> Heute habe ich zwanzig Bahnen geschafft. Ich bin ziemlich müde. = Today I managed twenty lengths. I'm pretty tired.
< Hast du am Samstag den Wettkampf gesehen? = Did you see the competition on Saturday?
> Ja, unser Team hat leider knapp verloren. = Yes, unfortunately our team lost narrowly.
< Schade! Wer hat diesmal gewonnen? = What a pity! Who won this time?
> Die Mannschaft aus Köln war einfach schneller. = The team from Cologne was simply faster.
< Nächstes Mal gewinnt ihr bestimmt! = Next time you'll definitely win!
> Danke! Wir trainieren weiter und geben nicht auf. = Thanks! We'll keep training and won't give up.

# sport2 | B1 | Nach dem Fußballspiel | Tobias | m | Talking about football, injuries and being a fan
< Hast du gestern das Spiel im Stadion gesehen? = Did you see the match at the stadium yesterday?
> Ja, ich bin seit Jahren ein großer Fan vom Verein. = Yes, I've been a big fan of the club for years.
< Ich fand es schade, dass sich der Stürmer verletzt hat. = I thought it was a shame that the striker got injured.
> Stimmt, das war Pech. Ohne ihn hat die Mannschaft schlechter gespielt. = True, that was bad luck. Without him the team played worse.
< Weißt du schon, wie schlimm seine Verletzung ist? = Do you already know how bad his injury is?
> Der Trainer hat gesagt, dass er eine Knieverletzung hat. = The coach said that he has a knee injury.
< Dann fällt er wahrscheinlich mehrere Wochen aus. = Then he'll probably be out for several weeks.
> Ja, ich hoffe, dass er bald wieder fit wird. = Yes, I hope he'll be fit again soon.
< Trotzdem war die Stimmung bei den Fans unglaublich. = All the same, the atmosphere among the fans was incredible.
> Deshalb gehe ich gern ins Stadion, weil man dort zusammen jubelt. = That's why I like going to the stadium, because you cheer together there.

# music1 | A2 | Karten für das Konzert | Kartenverkäufer | m | Buying concert tickets and talking about instruments
< Guten Tag! Wie kann ich Ihnen helfen? = Hello! How can I help you?
> Ich möchte zwei Karten für das Konzert am Freitag kaufen. / Ich hätte gern zwei Karten für das Konzert am Freitag. = I'd like to buy two tickets for the concert on Friday.
< Möchten Sie Sitzplätze oder Stehplätze? = Would you like seats or standing tickets?
> Zwei Sitzplätze, bitte. Haben Sie noch Plätze vorne? / Zwei Sitzplätze, bitte. Haben Sie noch Plätze vorn? = Two seats, please. Do you still have seats near the front?
< Ja, in der dritten Reihe. Eine Karte kostet dreißig Euro. = Yes, in the third row. One ticket costs thirty euros.
> Super, die nehme ich! Welche Instrumente spielt die Band? = Great, I'll take those! Which instruments does the band play?
< Sie spielen Gitarre, Schlagzeug, Bass und Klavier. = They play guitar, drums, bass and piano.
> Schön! Ich spiele selbst ein bisschen Gitarre. / Schön! Ich spiele selber ein bisschen Gitarre. = Lovely! I play a little guitar myself.
< Dann wird Ihnen das Konzert bestimmt gefallen. Hier sind Ihre Karten. = Then you're sure to enjoy the concert. Here are your tickets.
> Vielen Dank! Ich freue mich schon sehr auf Freitag! = Thank you very much! I'm really looking forward to Friday!

# music2 | B1 | Bei der Bandprobe | Maja | f | Rehearsing with your band and writing lyrics
< Sollen wir den neuen Song noch einmal von vorn spielen? = Shall we play the new song from the beginning again?
> Ja, gern. Ich finde, der Refrain klingt schon ziemlich gut. = Yes, please. I think the chorus sounds pretty good already.
< Aber im zweiten Teil war das Tempo noch zu schnell. = But in the second part the tempo was still too fast.
> Das stimmt, wir sollten die Stelle noch ein paar Mal üben. = That's true, we should practise that bit a few more times.
< Hast du den Text für die dritte Strophe schon geschrieben? = Have you written the lyrics for the third verse yet?
> Fast! Mir fehlt nur noch ein guter Reim am Ende. = Almost! I just need one good rhyme at the end.
< Wenn du möchtest, können wir nach der Probe zusammen überlegen. = If you like, we can think it over together after the rehearsal.
> Das wäre super, weil zwei Köpfe oft bessere Ideen haben. = That would be great, because two heads often have better ideas.
< Gut, dann nehmen wir es jetzt einfach mal auf. = Right, then let's just record it now.
> Einverstanden. Ich zähle bis vier, und dann legen wir los! = Agreed. I'll count to four, and then we'll get started!

# art1 | B1 | Im Kunstmuseum | Katrin | f | Visiting a museum and describing a landscape painting
< Wie gefällt dir dieses Gemälde hier? = How do you like this painting here?
> Es beeindruckt mich sehr, besonders das Licht über dem See. = It impresses me a lot, especially the light over the lake.
< Der Maler hat vor allem dunkle Farben benutzt. = The painter mostly used dark colours.
> Ja, aber im Vordergrund sieht man trotzdem viele helle Blumen. = Yes, but in the foreground you can still see many bright flowers.
< Und im Hintergrund liegen hohe Berge unter den Wolken. = And in the background there are high mountains beneath the clouds.
> Ich finde, dass die Landschaft sehr ruhig und friedlich wirkt. = I think the landscape looks very calm and peaceful.
< Hast du gesehen, aus welchem Jahr das Bild stammt? = Did you see what year the picture is from?
> Auf dem Schild steht, dass er es neunzehnhundertzehn gemalt hat. = On the sign it says he painted it in nineteen ten.
< Sollen wir gleich noch in die nächste Ausstellung gehen? = Shall we go into the next exhibition right after this?
> Gern! Aber lass uns erst noch einen Moment hier bleiben. = Gladly! But let's stay here for another moment first.

# books1 | A2 | In der Bibliothek | Bibliothekar | m | Joining the library and getting a book recommendation
< Guten Tag! Kann ich Ihnen helfen? = Hello! Can I help you?
> Guten Tag! Ich möchte gern einen Bibliotheksausweis machen. / Guten Tag! Ich hätte gern einen Bibliotheksausweis. = Hello! I'd like to get a library card.
< Sehr gern. Haben Sie Ihren Personalausweis dabei? = Very gladly. Do you have your ID card with you?
> Ja, hier ist er. Kostet der Ausweis etwas? = Yes, here it is. Does the card cost anything?
< Er kostet zehn Euro im Jahr. Sie dürfen Bücher vier Wochen lang ausleihen. = It costs ten euros a year. You may borrow books for four weeks.
> Danke! Können Sie mir ein gutes Buch empfehlen? = Thanks! Can you recommend a good book to me?
< Lesen Sie gern Krimis oder lieber Romane? = Do you like reading crime novels or rather novels?
> Ich lese gern einfache Krimis auf Deutsch. = I like reading simple crime novels in German.
< Dann empfehle ich Ihnen diesen kurzen Krimi aus München. = Then I recommend this short crime novel from Munich to you.
> Klingt super! Darf ich das Buch gleich mitnehmen? = Sounds great! May I take the book with me straight away?

# books2 | B1 | Über einen Roman | Florian | m | Retelling a novel plot and borrowing comics or newspapers
< Du hast das Buch schon durch? Worum geht es denn? = You've finished the book already? What's it about?
> Es geht um eine Ärztin, die in einem kleinen Bergdorf arbeitet. = It's about a doctor who works in a small mountain village.
< Klingt ruhig. Passiert denn etwas Spannendes? = Sounds quiet. Does anything exciting happen?
> Ja, plötzlich findet sie einen alten Brief von ihrem verschwundenen Bruder. = Yes, suddenly she finds an old letter from her missing brother.
< Oh, interessant! Und wie geht die Geschichte aus? = Oh, interesting! And how does the story end?
> Das verrate ich nicht, weil du es selbst lesen solltest. = I won't give that away, because you should read it yourself.
< Fair genug! Leihst du es mir, oder ist es aus der Bücherei? = Fair enough! Will you lend it to me, or is it from the library?
> Es ist aus der Bücherei, aber du kannst es dir vormerken lassen. = It's from the library, but you can reserve it.
< Gute Idee. Gibt es dort eigentlich auch Comics und Zeitungen? = Good idea. Are there actually comics and newspapers there too?
> Ja, Zeitungen liegen zum Lesen da, und Comics darf man ausleihen. = Yes, newspapers are there to read, and you can borrow comics.

# news1 | B1 | Eine Nachricht im Radio | Hannah | f | Talking about a news report, sources and media
< Hast du heute Morgen den Bericht über den neuen Bahnhof gehört? = Did you hear the report about the new station this morning?
> Nein, ich habe noch keine Nachrichten gehört. Was ist passiert? = No, I haven't heard any news yet. What happened?
< Im Radio sagten sie, dass die Arbeiten wieder verschoben werden. = On the radio they said the works are being delayed again.
> Typisch! Aber stimmt das wirklich, oder ist es nur ein Gerücht? = Typical! But is that really true, or is it just a rumour?
< Das weiß ich nicht. Ich hab es nur kurz mitbekommen. = I don't know. I only caught it briefly.
> Ich überprüfe solche Meldungen lieber in einer zweiten Quelle. = I prefer to check reports like that in a second source.
< Das ist vernünftig. Wo informierst du dich normalerweise? = That's sensible. Where do you usually get your news?
> Meistens lese ich Zeitungen online und schaue abends die Tagesschau. / Meistens lese ich Zeitungen online und schaue abends die Nachrichten. = Usually I read newspapers online and watch the Tagesschau in the evening.
< So bekommt man auf jeden Fall verschiedene Perspektiven mit. = That way you definitely get different perspectives.
> Genau. In sozialen Medien weiß man oft nicht, was stimmt. = Exactly. On social media you often don't know what's true.

# feelings1 | A2 | Alles okay bei dir? | Sara | f | Cheering a friend up and talking about moods
< Du siehst heute ein bisschen traurig aus. Alles okay? = You look a bit sad today. Is everything okay?
> Nein, nicht wirklich. Ich habe heute schlechte Laune. = No, not really. I'm in a bad mood today.
< Oh, tut mir leid. Was ist denn los? = Oh, I'm sorry. What's wrong?
> Der Tag war lang und alles ist schiefgegangen. = The day was long and everything went wrong.
< Das kenne ich. Solche Tage hat jeder mal. = I know that feeling. Everyone has days like that.
> Manchmal bin ich dann einfach müde und wütend. = Sometimes I'm just tired and angry then.
< Komm, ich lade dich auf einen Kaffee ein. = Come on, I'll treat you to a coffee.
> Danke, das ist lieb von dir! Jetzt fühle ich mich schon besser. = Thank you, that's kind of you! I feel better already.
< Und danach gehen wir noch kurz in den Park? = And afterwards shall we go to the park for a bit?
> Gute Idee! Frische Luft macht immer gute Laune. = Good idea! Fresh air always puts you in a good mood.

# feelings2 | B1 | Gemischte Gefühle | Philipp | m | Mixed feelings, personality and unexpected news
< Du glaubst nicht, was mir heute passiert ist! = You won't believe what happened to me today!
> Jetzt machst du mich neugierig. Erzähl schon! = Now you're making me curious. Tell me!
< Ich habe das Stipendium für ein Jahr in Wien bekommen! = I got the scholarship for a year in Vienna!
> Wie bitte? Das ist ja unglaublich! Herzlichen Glückwunsch! = Excuse me? That's unbelievable! Congratulations!
< Danke! Aber ich habe total gemischte Gefühle. = Thanks! But I have completely mixed feelings.
> Das verstehe ich. Du freust dich, aber du bist auch nervös, oder? = I understand that. You're happy, but you're also nervous, right?
< Genau, ich bin eigentlich eher schüchtern und bleibe gern zu Hause. = Exactly, I'm actually rather shy and like staying at home.
> Trotzdem bist du mutig und neugierig, wenn es darauf ankommt. = Still, you're brave and curious when it counts.
< Hoffentlich hast du recht. Ich will diese Chance jedenfalls nutzen. = I hope you're right. In any case I want to take this chance.
> Ich bin stolz auf dich, weil du dich das traust! = I'm proud of you for daring to do it!

# tales1 | B1 | Es war einmal | Oma | f | Grandma starts a fairy tale in the simple past
< Es war einmal ein Müller, der am Rand eines Waldes lebte. = Once upon a time there was a miller who lived at the edge of a forest.
> Und wohnte er ganz allein in dem Haus? = And did he live all alone in the house?
< Nein, er hatte eine kluge Tochter, die jeden Morgen hinausging. = No, he had a clever daughter who went out every morning.
> Warum ging sie denn so früh in den Wald? = Why did she go into the forest so early?
< Weil sie nach einem silbernen Schlüssel suchte, den niemand finden konnte. = Because she was looking for a silver key that nobody could find.
> Hat sie den Schlüssel jemals gefunden? / Fand sie den Schlüssel jemals? = Did she ever find the key?
< Eines Tages sah sie eine kleine Tür unter einer alten Eiche. = One day she saw a little door under an old oak tree.
> Und was passierte, als sie die Tür öffnete? = And what happened when she opened the door?
< Dahinter saß ein sprechender Fuchs und lächelte sie freundlich an. = Behind it sat a talking fox and smiled at her kindly.
> Oh, Oma, bitte erzähl weiter! Was sagte der Fuchs? = Oh, Grandma, please carry on! What did the fox say?

# sayings1 | B2 | Deutsche Redewendungen | Miriam | f | Using two German idioms and explaining their images
< Warum hast du dich eigentlich für diesen Kochkurs angemeldet? = Why did you actually sign up for this cooking course?
> So schlage ich zwei Fliegen mit einer Klappe. = That way I kill two birds with one stone.
< Das habe ich schon gehört. Woher kommt das Bild? = I've heard that before. Where does the image come from?
> Wörtlich erwischt man zwei Fliegen gleichzeitig mit einer einzigen Fliegenklatsche. = Literally you catch two flies at once with a single flyswatter.
< Klar, man kocht gut und übt nebenbei noch Deutsch. = Of course, you cook well and practise German on the side.
> Genau. Dafür musste ich aber erst über meinen Schatten springen. = Exactly. For that, though, I first had to overcome my hesitation.
< Was bedeutet diese Redewendung denn genau? = What does that idiom mean exactly?
> Man überwindet sich selbst, denn seinen Schatten wird man sonst nicht los. = You overcome yourself, because otherwise you can't shake off your shadow.
< Obwohl das physikalisch unmöglich ist, ergibt das Bild sofort Sinn. = Although that's physically impossible, the image makes sense straight away.
> Deshalb wird die Wendung im Alltag auch so häufig verwendet. = That's why the expression is used so often in everyday life too.

# dialect1 | B2 | Brötchen oder Semmel? | Stefan | m | Comparing regional words across Germany, Austria and Switzerland
< Ich war letztes Wochenende in Wien und habe Brötchen bestellt. = Last weekend I was in Vienna and ordered rolls.
> Und hat man dich verstanden? Dort heißt es doch Semmel. = And did they understand you? It's called Semmel there, after all.
< Ja, zum Glück, denn in Bayern und Österreich sagt man Semmel. = Yes, luckily, because in Bavaria and Austria people say Semmel.
> In der Schweiz heißt es sogar Weggli, wurde mir erzählt. = In Switzerland it's even called Weggli, I was told.
< Das stimmt, obwohl ich anfangs ziemlich verwirrt war. = That's true, although I was pretty confused at first.
> Auch beim Tag gibt es Unterschiede zwischen Sonnabend und Samstag. = There are also differences with the day between Sonnabend and Samstag.
< Richtig, im Norden sagt man oft Sonnabend, im Süden, in Österreich und der Schweiz Samstag. = Right, in the north people often say Sonnabend, in the south, Austria and Switzerland Samstag.
> Selbst bei der Begrüßung hört man überall etwas anderes. = Even for greetings you hear something different everywhere.
< Im Norden sagt man Moin, in Bayern und Österreich Servus oder Grüß Gott. = In the north people say Moin, in Bavaria and Austria Servus or Grüß Gott.
> Und in der Schweiz begrüßt man sich höflich mit Grüezi. = And in Switzerland people greet each other politely with Grüezi.

# castle1 | B2 | Die Führung auf der Burg | Burgführerin | f | On a guided tour of the castle
< Willkommen auf der Burg! Diese Anlage wurde gebaut, um die Handelsstraße zu sichern. = Welcome to the castle! This complex was built to secure the trade route.
> Wann genau wurde der Bergfried gebaut, und wie lange dauerte das? = When exactly was the keep built, and how long did it take?
< Im dreizehnten Jahrhundert, und die Bauarbeiten zogen sich fast vierzig Jahre hin. = In the thirteenth century, and the construction dragged on for almost forty years.
> Und wurde die Burg im Laufe der Geschichte einmal zerstört? / Und wurde sie im Laufe der Geschichte einmal zerstört? = And was the castle ever destroyed in the course of history?
< Ja, die Burg wurde zerstört, als sie im Dreißigjährigen Krieg belagert wurde. = Yes, the castle was destroyed when it was besieged in the Thirty Years' War.
> Wurde sie danach direkt restauriert oder blieb sie lange eine Ruine? = Was it restored right afterwards or did it stay a ruin for long?
< Sie blieb erst eine Ruine und wurde schließlich im neunzehnten Jahrhundert wiederaufgebaut. = It remained a ruin at first and was finally rebuilt in the nineteenth century.
> Stimmt die Sage, dass die Burg damals nie erobert wurde? / Stimmt die Legende, dass die Burg damals nie erobert wurde? = Is the legend true that the castle was never conquered back then?
< Das wird oft erzählt, obwohl es dafür keine sicheren Belege gibt. = That is often told, although there is no reliable evidence for it.
> Gerade diese Verbindung von Geschichte und Sage finde ich faszinierend. = I find precisely this combination of history and legend fascinating.

# poet1 | B2 | In der Dichterhütte | Dichter | m | In a poet's hut, talking about verse
< Sehen Sie sich dieses kurze Gedicht von Goethe an: Es wirkt schlicht und doch musikalisch. = Take a look at this short poem by Goethe: it seems simple and yet musical.
> Mir fällt sofort auf, dass die Zeilen sehr unterschiedlich lang sind. = I immediately notice that the lines are very different in length.
< Genau, der freie Rhythmus klingt fast wie ruhiges Atmen am Abend. = Exactly, the free rhythm sounds almost like calm breathing in the evening.
> Am Anfang wechselt der Reim, das nennt man Kreuzreim, oder? = At the beginning the rhyme alternates, that's called cross rhyme, isn't it?
< Richtig, hier reimen sich zum Beispiel Gipfeln und Wipfeln sowie Ruh und du. = Right, here for example Gipfeln and Wipfeln as well as Ruh and du rhyme.
> Warum stehen dort eigentlich spürest und Ruh statt spürst und Ruhe? = Why does it actually say spürest and Ruh instead of spürst and Ruhe?
< Früher ließ man ein E weg oder fügte eins ein, damit der Rhythmus stimmt. = In the past people dropped an E or added one so that the rhythm would fit.
> Wie geht man beim Lesen mit so alten Formen am besten um? = What is the best way to handle such old forms when reading?
< Lesen Sie es laut vor, dann erschließt sich der Klang oft ganz von selbst. = Read it aloud, then the sound often reveals itself quite on its own.
> Das probiere ich bei Eichendorff und Heine auch einmal aus. = I'll try that out with Eichendorff and Heine too.

# philosophy1 | C1 | Auf dem Philosophenweg | Spaziergängerin | f | Walking on Philosophenweg discussing ethics
< Bei dieser Aussicht fragt man sich leicht, ob Freiheit einfach bedeutet, tun zu dürfen, was man will. = With this view it is easy to wonder whether freedom simply means being allowed to do what one wants.
> Reicht das nicht aus, solange niemand dadurch Schaden erleidet? = Isn't that enough as long as nobody suffers harm as a result?
< Kant würde entgegnen, dass wahre Freiheit erst dort beginnt, wo wir uns aus Einsicht eine Pflicht auferlegen. = Kant would object that true freedom only begins where we impose a duty on ourselves out of insight.
> Aber verliert eine Handlung ihren moralischen Wert, sobald sie uns Freude macht? = But does an action lose its moral value as soon as it brings us joy?
< Genau diesen Streitpunkt greift ein berühmtes Gedankenexperiment auf: Stellen Sie sich eine führerlose Straßenbahn vor. = That exact point of contention is taken up by a famous thought experiment: imagine a driverless tram.
> Sie meinen das Dilemma, ob man eine Weiche umlegen darf? = You mean the dilemma of whether one may throw a switch?
< Ja, denn dort prallen bloße Folgenabwägung und unbedingte Pflicht unmittelbar aufeinander. = Yes, because there mere weighing of consequences and unconditional duty collide directly.
> Zeigt so ein Experiment nicht eher unsere Intuitionen als eine allgemeingültige Wahrheit? = Doesn't such an experiment reveal our intuitions rather than a universally valid truth?
< Durchaus, es schärft weniger die Antwort als die Präzision unserer eigenen Begriffe. = Certainly, it sharpens the answer less than the precision of our own concepts.
> Dann dient der Zweifel hier wohl als zuverlässigster Maßstab. = Then doubt probably serves here as the most reliable yardstick.

# dock1 | B2 | Rundgang über die Werft | Ingenieur | m | Touring the shipyard
< Hier sehen Sie die Montagehalle, in der derzeit unser neues Forschungsschiff entsteht. = Here you can see the assembly hall where our new research ship is currently being built.
> Wie läuft der Bau eines solchen Rumpfes Schritt für Schritt ab? = How does the construction of such a hull proceed step by step?
< Zuerst wird der Stahl zugeschnitten, dann wird geschweißt und anschließend wird geprüft, ob jede Naht dicht ist. = First the steel is cut, then it is welded, and afterwards it is checked whether every seam is tight.
> Und was passiert, falls bei der Kontrolle ein Fehler entdeckt wird? = And what happens if a defect is discovered during the inspection?
< Dann wird die betroffene Stelle markiert, wieder geöffnet und erneut sauber verschweißt. = Then the affected spot is marked, opened again, and cleanly welded once more.
> Wie wird anschließend verhindert, dass der Stahl im Salzwasser rostet? = How is it prevented afterwards that the steel rusts in salt water?
< Bevor das Schiff gestrichen wird, wird die Oberfläche gestrahlt und sorgfältig beschichtet. = Before the ship is painted, the surface is blasted and carefully coated.
> Wann wird das Schiff schließlich ins Wasser gelassen? / Wann wird es schließlich ins Wasser gelassen? = When is the ship finally launched into the water?
< Erst wenn alle Motoren eingebaut und sämtliche Sicherheitsventile getestet worden sind. = Only once all engines have been installed and all safety valves have been tested.
> Beeindruckend, wie genau jeder einzelne Arbeitsschritt hier abgestimmt wird. = Impressive how precisely every single step of the work is coordinated here.

# data1 | B2 | Probleme im Rechenzentrum | Programmiererin | f | A colleague explains a technical issue simply
< Keine Sorge, die Daten sind nicht weg. Es gab nur einen Bug im letzten Update. = Don't worry, the data isn't gone. There was just a bug in the latest update.
> Sagt man im Deutschen wirklich Bug oder eher Programmfehler? = Do people really say Bug in German, or rather Programmfehler?
< Im Alltag sagen wir meistens Bug, genau wie Backup für die Datensicherung. = In everyday work we mostly say Bug, just like Backup for the data backup.
> Und wieso ist unsere Seite dann im ganzen Netzwerk nicht erreichbar? = And why is our site then unreachable across the entire network?
< Der Fehler hat den Server überlastet, sodass die Verbindung ständig unterbrochen wurde. = The error overloaded the server, so the connection kept dropping.
> Können wir einfach das Backup von gestern wieder einspielen? / Können wir einfach das Backup von gestern wiederherstellen? = Can we simply restore yesterday's backup?
< Ja, das machen wir gleich. Allerdings gehen dadurch die Änderungen von heute Morgen verloren. = Yes, we'll do that right away. However, this morning's changes will be lost as a result.
> Gibt es keinen Weg, den Fehler vorher sicher zu testen? = Is there no way to test the error safely beforehand?
< Doch, auf einem Testsystem. Diesmal wurde die Änderung leider zu schnell freigegeben. = Yes, on a test system. This time the change was unfortunately released too quickly.
> Danke für die einfache Erklärung, jetzt verstehe ich das Problem viel besser. = Thanks for the simple explanation, now I understand the problem much better.

# energy1 | B2 | Besuch im Windpark | Techniker | m | Talking with a wind farm technician
< Heute weht ein kräftiger Wind, deshalb laufen alle Anlagen fast unter Volllast. = Today a strong wind is blowing, so all turbines are running at nearly full load.
> Und was passiert an Tagen, an denen es völlig windstill ist? / Und was passiert an völlig windstillen Tagen? = And what happens on days when there is no wind at all?
< Dann müssen andere Kraftwerke oder gut gefüllte Speicher die Lücke im Stromnetz ausgleichen. = Then other power stations or well-filled storage systems have to bridge the gap in the power grid.
> Sind die heutigen Speicher denn schon groß genug für ganze Städte? = Are today's storage systems already large enough for entire cities?
< Noch nicht überall, denn große Batteriespeicher und Pumpspeicherkraftwerke kosten viel Geld und Platz. = Not everywhere yet, because large battery storage units and pumped-storage power plants cost a lot of money and space.
> Wie gelangt der Strom eigentlich von der Küste in den Süden? = How does the electricity actually get from the coast to the south?
< Über Hochspannungsleitungen, aber das Stromnetz ist dafür längst noch nicht ausreichend ausgebaut. = Via high-voltage lines, but the power grid is far from sufficiently expanded for that yet.
> Müssen Windräder manchmal abgeschaltet werden, obwohl der Wind stark weht? = Do wind turbines sometimes have to be switched off even though the wind blows strongly?
< Leider ja, wenn das Netz die erzeugte Energie gerade nicht abtransportieren kann. = Unfortunately yes, when the grid cannot currently transport away the energy being generated.
> Dann sind Netzausbau und Speicher wohl genauso wichtig wie die Windräder selbst. = Then grid expansion and storage are probably just as important as the wind turbines themselves.

# lab1 | B2 | Ein Versuch im Labor | Chemikerin | f | Walking through a safe lab experiment
< Bevor wir beginnen, setzen Sie bitte die Schutzbrille auf und schließen Sie den Kittel. = Before we begin, please put on your safety goggles and fasten your lab coat.
> Brauche ich auch Handschuhe, obwohl der Versuch völlig ungefährlich ist? = Do I need gloves too, even though the experiment is completely harmless?
< Ja, das gehört im Labor grundsätzlich zur Sicherheit. Jetzt gießen wir Rotkohlsaft in zwei Bechergläser. = Yes, in the lab that is a basic part of safety. Now we pour red cabbage juice into two beakers.
> Die Flüssigkeit ist dunkelviolett. Was gebe ich als Nächstes hinein? = The liquid is dark purple. What do I put in next?
< Geben Sie links etwas Zitronensaft dazu und beobachten Sie die Farbänderung. = Add a little lemon juice on the left and observe the colour change.
> Das Becherglas färbt sich sofort rot! Liegt das an der Säure? / Das Glas färbt sich sofort rot! Liegt das an der Säure? = The beaker turns red straight away! Is that because of the acid?
< Genau, der Farbstoff reagiert auf Säuren. Geben Sie nun rechts etwas Natronlösung hinzu. = Exactly, the dye reacts to acids. Now add a little baking soda solution on the right.
> Hier wird es blaugrün, weil die Lösung basisch ist, stimmt das? = Here it turns blue-green because the solution is alkaline, is that right?
< Völlig richtig. Durch diesen einfachen Indikator können wir den pH-Wert sofort erkennen. = Completely right. With this simple indicator we can recognise the pH value immediately.
> Zum Schluss spülen wir die Bechergläser aus und notieren die Ergebnisse. = At the end we rinse out the beakers and note down the results.

# physics1 | B2 | Eine Formel am Institut | Forscher | m | Reading a formula aloud at the institute
< An der Tafel stehen zwei Grundformeln: F gleich m mal a und v gleich s durch t. = On the board are two basic formulas: F equals m times a and v equals s over t.
> Moment, wie liest man den Bruch und die Einheit für Geschwindigkeit genau? = Wait, how exactly do you read the fraction and the unit for speed?
< Man sagt v gleich s durch t, und die Einheit heißt Meter pro Sekunde. = You say v equals s over t, and the unit is called metres per second.
> Und wofür stehen die Buchstaben F, m und a in der ersten Formel? = And what do the letters F, m and a stand for in the first formula?
< F steht für die Kraft, m für die Masse und a für die Beschleunigung. = F stands for force, m for mass and a for acceleration.
> Wenn die Masse gleich bleibt, braucht größere Beschleunigung also mehr Kraft? = If the mass stays the same, greater acceleration therefore needs more force?
< Genau, denn Kraft und Beschleunigung sind direkt proportional zueinander. = Exactly, because force and acceleration are directly proportional to each other.
> Und wie spricht man die Einheit der Beschleunigung richtig aus? = And how do you pronounce the unit of acceleration correctly?
< Man sagt Meter pro Sekunde zum Quadrat oder auch Meter pro Quadratsekunde. = You say metres per second squared or also metres per square second.
> Danke, jetzt kann ich die Gleichung auch endlich laut vorrechnen. = Thanks, now I can finally work through the equation out loud too.

# ocean1 | B2 | An der Meeresstation | Meeresbiologin | f | Talking about tides and coastal life
< Zweimal am Tag prägen Ebbe und Flut diesen gesamten Küstenstreifen. = Twice a day low tide and high tide shape this entire stretch of coast.
> Wie überleben die Tiere hier eigentlich, wenn das Wasser weg ist? = How do the animals here actually survive when the water is gone?
< Viele Arten vergraben sich im Schlick oder verschließen ihre Schalen gegen die Trockenheit. = Many species bury themselves in the mudflat silt or seal their shells against the dryness.
> Das Wattenmeer wirkt leer, ist aber eigentlich ein wichtiger Lebensraum, oder? / Das Wattenmeer sieht leer aus, ist aber eigentlich ein wichtiger Lebensraum, oder? = The Wadden Sea looks empty, yet it is actually an important habitat, right?
< Absolut, es bietet Millionen von Zugvögeln und jungen Fischen reichlich Nahrung und Schutz. = Absolutely, it offers millions of migratory birds and young fish plenty of food and shelter.
> Wie hat die Evolution die Arten an die Gezeiten angepasst? = How has evolution adapted the species to the tides?
< Über lange Zeiträume setzten sich genau die Merkmale durch, die diesen Wechsel besser aushalten. = Over long periods precisely those traits prevailed that withstand this change better.
> Werden die Lebensräume durch den Anstieg des Meeresspiegels stärker bedroht? = Are the habitats increasingly threatened by the rise in sea level?
< Leider ja, denn zwischen Deich und Meer bleibt den Tieren immer weniger Raum. = Unfortunately yes, because between dyke and sea there is less and less space left for the animals.
> Umso wichtiger ist es, solche empfindlichen Küstenökosysteme konsequent zu schützen. = It is all the more important to consistently protect such sensitive coastal ecosystems.

# space1 | C1 | Gespräch am Startplatz | Astronaut | m | An astronaut discusses orbits and life in space
< Sobald die Rakete die Atmosphäre verlässt, zählt jedes Gramm, um eine stabile Umlaufbahn zu erreichen. = Once the rocket leaves the atmosphere, every gram counts to reach a stable orbit.
> Wie lange dauert eine typische Mission, bis die Besatzung zurückkehrt? = How long does a typical mission last before the crew returns?
< Meist rund sechs Monate. Auf einer höheren Umlaufbahn wären Strahlung und Versorgungsaufwand deutlich größer. = Usually around six months. In a higher orbit, radiation and supply effort would be significantly greater.
> Verändert die Schwerelosigkeit auf Dauer nicht vor allem Muskeln und Knochen? = Doesn't weightlessness primarily alter muscles and bones in the long run?
< Allerdings, weshalb wir täglich über zwei Stunden trainieren, um den Abbau möglichst zu bremsen. = Indeed, which is why we train for over two hours daily to slow the loss as much as possible.
> Und was fällt Ihnen nach der Rückkehr im Alltag am schwersten? / Und was ist nach der Rückkehr im Alltag am schwersten? = And what do you find hardest in everyday life after returning?
< Paradoxerweise die Schwerkraft selbst: Schon eine Kaffeetasse wirkt plötzlich unerwartet schwer. = Paradoxically, gravity itself: even a coffee mug suddenly feels unexpectedly heavy.
> Rechtfertigen die wissenschaftlichen Ergebnisse Ihrer Meinung nach die enormen Kosten? = Do the scientific results justify the enormous costs in your opinion?
< Langfristig ja, sofern Forschungsmissionen international getragen werden und konkreten Nutzen für die Erde liefern. = In the long term yes, provided research missions are borne internationally and deliver concrete benefits for Earth.
> Die Perspektive von oben scheint also auch unseren Blick zu verändern. = So the perspective from above seems to change our outlook as well.

# parliament1 | B2 | Im Bundestag | Abgeordnete | f | An MP explains the legislative process neutrally
< Bei der Bundestagswahl vergeben die Bürger zwei Stimmen, die über die Verteilung der Sitze entscheiden. = In the federal election citizens cast two votes, which decide how the seats are distributed.
> Und wie entsteht danach eine handlungsfähige Regierung im Parlament? = And how does a functioning government emerge in parliament afterwards?
< Erreicht keine Partei allein die Mehrheit, verhandeln mehrere Fraktionen über eine Koalition. = If no party achieves a majority on its own, several parliamentary groups negotiate a coalition.
> Können Gesetze dann einfach von der Regierung allein beschlossen werden? = Can laws then simply be passed by the government alone?
< Nein, ein Gesetzentwurf wird mehrfach beraten, in Ausschüssen geprüft und schließlich wird darüber abgestimmt. = No, a bill is debated several times, examined in committees, and finally voted on.
> Welche Rolle spielt der Bundesrat bei einem neuen Gesetz? / Was für eine Rolle spielt der Bundesrat bei einem neuen Gesetz? = What role does the Bundesrat play in a new law?
< Er vertritt die Bundesländer und muss bei vielen Gesetzen ebenfalls zustimmen oder kann Einspruch einlegen. = It represents the federal states and must also consent to many laws or can raise an objection.
> Wann tritt das Gesetz am Ende tatsächlich in Kraft? = When does the law actually come into force in the end?
< Erst nachdem es vom Bundespräsidenten unterzeichnet und im Bundesgesetzblatt veröffentlicht wurde. = Only after it has been signed by the Federal President and published in the Federal Law Gazette.
> So soll verhindert werden, dass Entscheidungen vorschnell getroffen werden. = That is meant to prevent decisions from being made hastily.

# court1 | B2 | Vor der Verhandlung | Richter | m | A judge explains trial roles in plain German
< Guten Tag. Haben Sie noch Fragen, bevor die Verhandlung im Saal beginnt? = Good day. Do you still have questions before the hearing begins in the courtroom?
> Ja, welche genaue Aufgabe hat der Richter während des Prozesses? = Yes, what exact role does the judge have during the trial?
< Der Richter leitet die Verhandlung neutral, achtet auf faire Regeln und verkündet am Ende das Urteil. = The judge conducts the hearing neutrally, ensures fair rules, and announces the verdict at the end.
> Und worin liegt der Unterschied zwischen Staatsanwalt und Anwalt? / Und was ist der Unterschied zwischen Staatsanwalt und Anwalt? = And what is the difference between prosecutor and lawyer?
< Die Staatsanwaltschaft klagt im Namen des Staates an, während der Anwalt die angeklagte Person verteidigt. = The prosecution brings charges on behalf of the state, while the lawyer defends the accused person.
> Welche Pflicht hat ein Zeuge, wenn er aufgerufen wird? = What duty does a witness have when he or she is called?
< Jeder Zeuge muss wahrheitsgemäß schildern, was er selbst gesehen oder gehört hat. = Every witness must truthfully describe what he or she personally saw or heard.
> Muss man das Urteil sofort akzeptieren, wenn man es ungerecht findet? = Do you have to accept the verdict immediately if you find it unfair?
< Nicht immer. Oft kann man dagegen Rechtsmittel einlegen, damit ein höheres Gericht den Fall prüft. = Not always. Often you can lodge an appeal against it so that a higher court reviews the case.
> Danke für die klare Erklärung, so wirkt das Verfahren weniger unübersichtlich. = Thanks for the clear explanation, that makes the process seem less confusing.

# economy1 | B2 | Wirtschaft einfach erklärt | Analystin | f | An analyst explains inflation and supply and demand
< Viele Begriffe aus der Wirtschaft klingen kompliziert, obwohl die Grundidee oft einfach ist. = Many terms from economics sound complicated, even though the basic idea is often simple.
> Wie erklären Sie Inflation, ohne zu viele Fachwörter zu benutzen? = How do you explain inflation without using too many technical terms?
< Wenn die Preise allgemein steigen, kann man sich für denselben Euro weniger kaufen als früher. = When prices rise across the board, you can buy less with the same euro than before.
> Hängt das immer mit Angebot und Nachfrage zusammen? / Hat das immer mit Angebot und Nachfrage zu tun? = Is that always connected with supply and demand?
< Nicht nur, aber oft: Wollen viele etwas kaufen, das knapp ist, steigt der Preis. = Not only, but often: if many people want to buy something that is scarce, the price rises.
> Und wenn die Nachfrage wieder sinkt, fallen die Preise automatisch? = And when demand drops again, do prices fall automatically?
< Manchmal ja, doch Löhne und Energiekosten bremsen Preissenkungen häufig ab. = Sometimes yes, yet wages and energy costs frequently slow price reductions down.
> Was kann eine Zentralbank gegen eine zu hohe Inflation tun? = What can a central bank do against overly high inflation?
< Sie kann die Zinsen anheben, damit Kredite teurer werden und sich die Nachfrage abkühlt. = It can raise interest rates so that loans become more expensive and demand cools down.
> Allerdings trifft das vermutlich auch Menschen, die ein Haus finanzieren wollen. = However, that probably also affects people who want to finance a house.

# society1 | B2 | Generationen und Pflege | Referent | m | A calm discussion on generations and care
< Immer mehr Menschen werden älter, deshalb verändert sich das Zusammenspiel der Generationen spürbar. = More and more people are living longer, so the interplay between the generations is noticeably changing.
> Sollte die Pflege älterer Angehöriger eher Aufgabe der Familie bleiben? = Should the care of older relatives remain more the family's task?
< Die einen betonen die Nähe innerhalb der Familie, andere verweisen auf die hohe Belastung im Alltag. = Some stress the closeness within the family, while others point to the heavy burden in everyday life.
> Gerade wer Vollzeit arbeitet, schafft das kaum allein, finde ich. = Especially someone who works full-time can hardly manage that alone, I think.
< Deshalb fordern viele bessere Unterstützung durch ambulante Dienste und bezahlbare Pflegeplätze. = That is why many call for better support through outpatient services and affordable care places.
> Aber tragen die jüngeren Generationen dann nicht immer höhere Kosten? = But don't the younger generations then bear ever higher costs?
< Genau das ist der Konflikt: Zwischen finanzieller Tragfähigkeit und guter Betreuung gibt es keine einfache Lösung. = That is precisely the conflict: between financial sustainability and good care there is no simple solution.
> Vielleicht braucht es eine faire Mischung aus Familie, Staat und Ehrenamt. = Perhaps what is needed is a fair mix of family, state and volunteering.
< Diesen Ansatz befürworten viele Fachleute, auch wenn die Finanzierung weiterhin umstritten bleibt. = Many experts support this approach, even if the funding remains controversial.
> Auf jeden Fall lohnt es sich, beide Perspektiven ernst zu nehmen. / Auf jeden Fall sollte man beide Perspektiven ernst nehmen. = In any case it is worth taking both perspectives seriously.

# history1 | B2 | Im Haus der Geschichte | Historikerin | f | A solemn museum visit about 1989
< An diesem Originalstück der Mauer wird spürbar, wie tief die Teilung den Alltag prägte. = On this original section of the Wall you can sense how deeply the division shaped everyday life.
> Viele Familien waren damals über Jahrzehnte voneinander getrennt, nicht wahr? = Many families were separated from one another for decades back then, weren't they?
< Ja, und jeder Versuch zu fliehen war mit höchster Lebensgefahr verbunden. = Yes, and every attempt to flee carried the highest danger to life.
> Was führte im Herbst neunzehnhundertneunundachtzig schließlich zu den großen Veränderungen? = What finally led to the major changes in autumn 1989?
< Vor allem die mutigen Menschen, die trotz großer Angst wochenlang friedlich auf die Straße gingen. = Above all the courageous people who, despite great fear, took to the streets peacefully for weeks.
> Die Erinnerungen dieser Zeitzeugen machen die Geschichte hier besonders greifbar. = The memories of these eyewitnesses make history here especially tangible.
< Deshalb sammeln wir ihre Berichte sorgfältig, damit dieses Wissen nicht verloren geht. = That is why we collect their accounts carefully, so that this knowledge is not lost.
> Als die Mauer am neunten November fiel, war das ein historischer Moment. = When the Wall fell on the ninth of November, that was a historic moment.
< Ein Moment großer Erleichterung, der zugleich die Verantwortung für Freiheit und Demokratie in Erinnerung ruft. = A moment of great relief that at the same time recalls the responsibility for freedom and democracy.
> Vielen Dank für die Führung. Man sollte diesen Ort in Ruhe wirken lassen. = Thank you very much for the tour. One should let this place sink in quietly.

# embassy1 | C1 | Empfang in der Botschaft | Diplomat | m | A diplomat discusses EU cooperation cautiously
< Wir betrachten die jüngsten Gespräche innerhalb der Europäischen Union als durchaus ermutigenden Schritt. = We regard the recent talks within the European Union as a thoroughly encouraging step.
> Heißt das, die Mitgliedstaaten haben sich in allen Streitpunkten bereits geeinigt? = Does that mean the member states have already agreed on all points of contention?
< Von einer endgültigen Einigung zu sprechen, wäre verfrüht; in einigen Kernfragen besteht noch Abstimmungsbedarf. = It would be premature to speak of a final agreement; on several core issues coordination is still needed.
> Wo liegen derzeit die größten Vorbehalte gegenüber dem gemeinsamen Vorschlag? / Wo liegen aktuell die größten Vorbehalte gegenüber dem gemeinsamen Vorschlag? = Where do the greatest reservations toward the joint proposal currently lie?
< Manche Partner äußern verständliche Bedenken hinsichtlich der Umsetzung, doch wir begegnen einander auf Augenhöhe. = Some partners voice understandable concerns regarding implementation, yet we meet one another on equal footing.
> Halten Sie einen Kompromiss bis zum nächsten Gipfel trotzdem für realistisch? = Do you still consider a compromise before the next summit realistic?
< Wir schließen einen tragfähigen Kompromiss nicht aus, sofern alle Seiten ein gewisses Maß an Flexibilität zeigen. = We do not rule out a viable compromise, provided all sides show a certain degree of flexibility.
> Wird Ihr Land dafür auch eigene Positionen spürbar zurückstellen müssen? = Will your country also have to noticeably scale back its own positions for that?
< In der Diplomatie geht es nicht um Zugeständnisse um jeden Preis, sondern um langfristige Verlässlichkeit. = In diplomacy it is not about concessions at any price, but about long-term reliability.
> Ich verstehe: Sie deuten Annäherung an, legen sich aber bewusst nicht fest. = I understand: you hint at rapprochement, yet deliberately do not commit yourself.
`;
const DIALOGS = DIALOG_TEXT.trim().split(/\n\s*\n/).map(b => {
  const [head, ...rest] = b.trim().split('\n').map(l => l.trim()).filter(Boolean), [id, level, title, who, sex, scene] = head.slice(2).split('|').map(s => s.trim());
  const lines = rest.map(l => { const [de, en] = l.slice(2).split(' = ').map(s => s.trim()), [first, ...also] = de.split(' / '); return { me: l[0] === '>', de: first, also, en }; });
  return { id, level, title, who, sex, scene, lines, mine: lines.map((l, i) => l.me ? i : -1).filter(i => i >= 0) };
});
