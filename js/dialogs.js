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
`;
const DIALOGS = DIALOG_TEXT.trim().split(/\n\s*\n/).map(b => {
  const [head, ...rest] = b.trim().split('\n').map(l => l.trim()).filter(Boolean), [id, level, title, who, sex, scene] = head.slice(2).split('|').map(s => s.trim());
  const lines = rest.map(l => { const [de, en] = l.slice(2).split(' = ').map(s => s.trim()), [first, ...also] = de.split(' / '); return { me: l[0] === '>', de: first, also, en }; });
  return { id, level, title, who, sex, scene, lines, mine: lines.map((l, i) => l.me ? i : -1).filter(i => i >= 0) };
});
