/* The first 300 words, as one running story in 50 small conversations. You are Tom, new in the house.
   Every line uses only words from its own unit and the ones before it. test/check.js proves that, word by word.
   Units 26 to 50 and the reader are in js/path-2.js.

   # number | title | who you talk to | f or m | where you are
   w the word as in js/words.js (nouns with r, e, s, p) | a clue, if you can work the meaning out from it (~ = it looks like English) | how to remember it, or why it is that way
   + small words and forms that come up in this conversation = what they mean
   < what they say = English
   > what you say / another way to say it = English
   r pattern id or - | what you just read ; what you just read | a question = right / wrong / wrong | the rule | why it is so
   q a question in German = right / wrong / wrong        Q the same in English
   s a sentence to practise from the next day on / another way to say it = English */
const PATH_TEXT_1 = `
# 1 | Coffee or tea? | Lisa | f | Your first morning in Germany. You're at a café counter.
w hallo | ~ |
w danke | Ding = thing, drei = three | English th is often a German d.
w bitte | | It has three jobs. Watch for them in the chat.
w ja | | Say it like yeah without the last bit: ya.
w nein | | It sounds exactly like the English number nine.
w hi | ~ |
+ Kaffee, Tee, Milch, Zucker = coffee, tea, milk, sugar
+ mit, oder = with, or
< Hallo! Kaffee oder Tee? = Hello! Coffee or tea?
> Hi! Kaffee, bitte. / Hallo! Kaffee, bitte. = Hi! Coffee, please.
< Mit Milch? = With milk?
> Ja, bitte! = Yes, please!
< Mit Zucker? = With sugar?
> Nein, danke. = No, thank you.
< Bitte! = Here you are!
> Danke! = Thank you!
< Bitte! = You're welcome!
r - | Kaffee, bitte. = Coffee, please. ; Bitte! = Here you are! ; Danke! Bitte! = Thank you! You're welcome! | Lisa hands you a cup and says “Bitte!” What does she mean? = Here you are! / Please! / Thank you! | One word, three jobs | bitte comes from the old word for asking, a relative of “bid”. You say it when you ask (please), when you give (here you are) and when you are thanked (you're welcome).
Q What do you order? = Coffee with milk, no sugar / Tea with sugar / Coffee with milk and sugar
s Hallo! Kaffee, bitte. / Hi! Kaffee, bitte. = Hello! Coffee, please.
s Hi! Tee, bitte. / Hallo! Tee, bitte. = Hi! Tea, please.
s Ja, bitte! = Yes, please!
s Nein, danke. = No, thank you.
s Danke, Lisa! = Thank you, Lisa!

# 2 | What's your name? | Anna | f | Your new flat. You're Tom. You meet your neighbour Anna on the stairs.
w ich heiße ... | | Word for word: I am-called.
w und | | It is “and” with a u.
w nicht | | The same old word as naught.
w ich | | Old English said ic. Later the end fell off, and I was left.
w du | Ding = thing, danke = thank | It is the old English thou.
w ein bisschen | Biss = bite, -chen = little | A little bite.
< Hallo! Ich heiße Anna. Und du? = Hello! My name is Anna. And you?
> Ich heiße Tom. = My name is Tom.
< Tim? = Tim?
> Nein, nicht Tim. Tom! = No, not Tim. Tom!
< Oh, Tom! Kaffee? = Oh, Tom! Coffee?
> Ja, bitte. Ein bisschen. = Yes, please. A little.
< Bitte! = Here you are!
> Danke, Anna! = Thank you, Anna!
r pron | Ich heiße Anna. = My name is Anna. ; Nein, nicht Tim. = No, not Tim. | How do you say “ein”? = like “line” without the l / like “seen” without the s / like “rain” without the r | ei sounds like “eye” | heiße, nein, ein: the two letters ei always sound like the English word eye. Turn them round, as in Sie, and you get ee.
Q What is his name? = Tom / Tim / Anna
s Ich heiße Anna, und du? = My name is Anna, and you?
s Nein, ich heiße nicht Tim. = No, my name isn't Tim.
s Ein bisschen Kaffee, bitte! = A little coffee, please!
s Du und ich, Anna! = You and I, Anna!

# 3 | A little coffee | Lena | f | The bell rings. You have never seen her before.
w sein | | It changes as wildly as “to be”: ich bin, du bist, er ist.
w haben | geben = give, sieben = seven | A German b between vowels is often an English v.
w auch | | A nickname was once an eke-name, an also-name. auch is that same eke.
w er | | Careful: er is he, not her.
w sie | | Say zee.
w mal | | Short for einmal, one time. It makes a request small and friendly.
+ bin, bist, ist = am, are, is
+ habe, hast, hat = have, have, has
< Hallo! Bist du Tom? = Hello! Are you Tom?
> Ja, ich bin Tom. Und du? = Yes, I'm Tom. And you?
< Ich heiße Lena. Hast du mal ein bisschen Kaffee? = My name is Lena. Do you have a little coffee for me?
> Nein. Du auch nicht? = No. You don't either?
< Nein! Und Anna? Hat sie Kaffee? = No! And Anna? Does she have coffee?
> Ja, sie hat Kaffee. Und Tim hat auch Kaffee! = Yes, she has coffee. And Tim has coffee too!
< Er auch? Danke, Tom! = He does too? Thank you, Tom!
> Bitte, Lena! = You're welcome, Lena!
r v2 | Bist du Tom? Ja, ich bin Tom. = Are you Tom? Yes, I am Tom. ; Hast du Kaffee? Sie hat Kaffee. = Do you have coffee? She has coffee. | He has coffee. = Er hat Kaffee. / Er habe Kaffee. / Er hast Kaffee. | ich, du, er: three forms | English does it too: I am, you are, he is. du likes an -st at the end: bist, hast. er and sie like a -t: ist, hat.
Q Who has coffee? = Anna and Tim / Lena / Tom
s Ich bin Tom, und du bist Anna. = I'm Tom and you're Anna.
s Hast du auch Kaffee? = Do you have coffee too?
s Sie hat Kaffee, er nicht. = She has coffee, he doesn't.
s Er ist nicht Tom. = He isn't Tom.
s Hast du mal ein bisschen Kaffee, bitte? = Do you have a little coffee for me, please?

# 4 | What have you got there? | Lena | f | Lena and Ben are sitting on the stairs. Something smells good.
w es | das = that, Wasser = water | A German s is often an English t.
w wir | | we, with an r.
w ihr | | you, when you talk to more than one friend. English once had ye.
w wie geht's? | wie = how, geht = goes, 's = it | How goes it?
w was | das = that, es = it | The s stands where English has a t.
w hey | ~ |
+ sind, seid, habt = are, are (you all), have (you all)
+ Pizza, super = pizza, great
> Hey, ihr! Wie geht's? = Hey, you two! How's it going?
< Hey, Tom! Danke, es geht. = Hey, Tom! Thanks, not too bad.
> Was habt ihr? Ist es Kaffee? = What have you got? Is it coffee?
< Nein, nicht Kaffee. Es ist Pizza! = No, not coffee. It's pizza!
> Pizza? Ich auch, bitte! = Pizza? Me too, please!
< Ja, du auch. Und Anna? = Yes, you too. And Anna?
> Ja, sie auch! Ihr seid super! = Yes, she does too! You're great!
< Ja, wir sind super! = Yes, we're great!
r v2 | Was habt ihr? = What have you two got? ; Ihr seid super! Wir sind super! = You two are great! We are great! | Do you two have coffee? = Habt ihr Kaffee? / Haben ihr Kaffee? / Hast ihr Kaffee? | ihr: you, when there are several of you | English says you to one friend and to ten. German counts: du is one, ihr is more than one. The ihr form ends in -t or -d: habt, seid, geht.
Q What do Lena and Ben have? = Pizza / Coffee / Nothing
s Wir sind Anna und Tom. = We are Anna and Tom.
s Seid ihr Lena und Ben? = Are you Lena and Ben?
s Habt ihr auch Pizza? = Do you two have pizza too?
s Hey, Anna! Wie geht's? = Hey, Anna! How's it going?
s Was ist es? Ist es Pizza? = What is it? Is it pizza?

# 5 | Where is my coffee? | Anna | f | You step out with your coffee. Anna has someone with her, on a lead.
w wo | | wo and wer look swapped: wo is where, wer is who.
w aber | | You will hear it all day long.
w gut | Tag = day, kalt = cold | A German t is often an English d.
w wer | | Don't let it fool you: it only sounds like where.
w wie | Wie geht's? = How goes it? | You already say it in “Wie geht's?”
w bis dann | bis = until, dann = then | Until then.
w r Kaffee | ~ |
+ das = that
+ mein = my
< Hey, Tom! Wie geht's? = Hey, Tom! How are you?
> Gut, danke! Und wer bist du? = Good, thanks! And who are you?
< Das ist Bruno. = That's Bruno.
> Hallo, Bruno! Wie geht's? = Hello, Bruno! How are you?
< Gut! Er ist super, aber ... = Good! He's great, but …
> Hey! Wo ist mein Kaffee? = Hey! Where is my coffee?
< Bruno! Nein! Das ist nicht gut! = Bruno! No! That's not good!
> Aber, Bruno! Wie ist mein Kaffee? Gut? = But, Bruno! How is my coffee? Good?
< Bis dann, Tom! = See you then, Tom!
> Bis dann, ihr! = See you then, you two!
r w5 | Wer bist du? Das ist Bruno. = Who are you? That is Bruno. ; Wo ist mein Kaffee? = Where is my coffee? | Who is that? = Wer ist das? / Wo ist das? / Was ist das? | wer is who, wo is where | German question words start with w where English has wh: was is what, wie is how. Only these two seem to have swapped places.
Q Who has the coffee now? = Bruno / Anna / Tom
s Ihr seid gut, aber wir sind auch gut. = You're good, but we're good too.
s Wo ist Lena? Ist sie auch gut? = Where is Lena? Is she good too?
s Wer hat Kaffee? = Who has coffee?
s Wie ist mein Kaffee? = How is my coffee?
s Das ist nicht mein Kaffee. = That isn't my coffee.
s Gut, bis dann, Anna! = Fine, see you then, Anna!
s Wer seid ihr? = Who are you two?

# 6 | Tea, water, milk | Anna | f | Anna's kitchen, morning.
w trinken | Tag = day, gut = good | A German t is often an English d.
w r Tee | ~ |
w s Wasser | was = what, das = that | s and ss are often an English t.
w e Milch | Buch = book, machen = make | A German ch is often an English k.
w warm | ~ |
w kalt | alt = old, halten = hold |
+ der, die, das = the
+ trinke, trinkst, trinkt = drink (ich), drink (du), drinks
< Hallo, Tom! Was trinkst du? Tee? Wasser? Milch? = Hello, Tom! What will you drink? Tea? Water? Milk?
> Ist der Tee warm? = Is the tea warm?
< Nein, er ist kalt. = No, it is cold.
> Ist das Wasser kalt? = Is the water cold?
< Nein, es ist warm. = No, it is warm.
> Und die Milch? = And the milk?
< Sie ist gut! = It's good!
> Gut, ich trinke Milch. Anna! Sie ist nicht gut! = Good, I'll drink milk. Anna! It's not good!
r - | Ist der Tee warm? Nein, er ist kalt. = Is the tea warm? No, it is cold. ; Ist das Wasser kalt? Nein, es ist warm. = Is the water cold? No, it is warm. | Wie ist die Milch? = Sie ist gut. / Er ist gut. / Es ist gut. | Three words for “it” | A thing is he, she or it, like its article. Look at the last letters: der and er, die and sie, das and es.
q Wie ist der Tee? = Kalt / Warm / Gut
q Was trinkt Tom? = Milch / Tee / Wasser
s Das Wasser ist kalt, aber der Tee ist warm. = The water is cold, but the tea is warm.
s Trinkst du auch Tee? = Do you drink tea too?
s Ich trinke ein bisschen Milch. = I'm drinking a little milk.
s Wo ist der Kaffee? = Where is the coffee?
s Der Kaffee? Er ist kalt, aber gut! = The coffee? It's cold, but good!
s Die Milch ist nicht warm. = The milk isn't warm.

# 7 | Big cat, small dog | Anna | f | Anna shows you round. Something large is asleep in the hall.
w r Hund | rund = round, Pfund = pound | It is the English hound.
w e Katze | sitzen = sit, setzen = set | tz is often an English t.
w s Haus | Maus = mouse, laut = loud | au is often an English ou.
w groß | | The same old word as great.
w klein | | It once meant neat and tidy. Its English twin is clean.
w alt | kalt = cold |
+ dein = your
< Das ist das Haus. Es ist alt, aber gut. = This is the house. It's old, but good.
> Ist das dein Hund? Er ist groß! = Is that your dog? He's big!
< Nein, das ist nicht mein Hund. Das ist die Katze! = No, that's not my dog. That's the cat!
> Die Katze? Sie ist groß! = The cat? She's big!
< Ja, sie ist groß, und Bruno ist klein. = Yes, she's big, and Bruno is small.
> Und wo ist Bruno? = And where is Bruno?
< Bruno? Wo bist du? = Bruno? Where are you?
> Hey! Wer trinkt mein Wasser? = Hey! Who is drinking my water?
< Das ist die Katze! = That's the cat!
r - | Das Haus ist alt. = The house is old. ; Bruno ist klein. Die Katze ist groß. = Bruno is small. The cat is big. | The house is big. = Das Haus ist groß. / Das Haus ist große. / Das Haus ist großes. | After “ist” the word stays as it is | der, die or das: behind ist, words like groß, alt and klein never change. It is just like English here.
q Wer ist groß? = Die Katze / Bruno / Anna
q Wer trinkt das Wasser? = Die Katze / Der Hund / Tom
s Mein Haus ist alt und klein. = My house is old and small.
s Wo ist dein Hund? = Where is your dog?
s Die Katze trinkt Milch. = The cat is drinking milk.
s Wie alt ist das Haus? = How old is the house?
s Der Hund ist klein, aber die Katze ist groß. = The dog is small, but the cat is big.
s Hallo, ich bin Bruno, und wer bist du? = Hello, I'm Bruno, and who are you?

# 8 | Where are you? | Anna | f | On the phone, in a street you don't know.
w können | | Learn it as a pair: ich kann, du kannst.
w hier | ~ |
w da | du = thou, danke = thank |
w kommen | ~ |
w gehen | | You know it from “Wie geht's?”, how goes it.
w jetzt | | Say yetst.
+ kann, kannst = can
+ ein = a, an
+ komme, kommt = come (ich), comes
+ gehe = go (ich)
> Hallo, Anna! Ich gehe jetzt. Wo bist du? = Hello, Anna! I'm leaving now. Where are you?
< Ich bin hier! = I'm here!
> Und wo ist hier? = And where is here?
< Hier ist ein Haus. Es ist groß und alt. Kannst du kommen? = There's a house here. It's big and old. Can you come?
> Ja, ich komme! Hey! Da ist ein Hund! = Yes, I'm coming! Hey! There's a dog!
< Ist er klein? = Is he small?
> Ja, er ist klein, und er kommt! = Yes, he's small, and he's coming!
< Das ist Bruno! = That's Bruno!
> Wer kommt da? Das bist du, Anna! = Who's coming there? That's you, Anna!
r v1 | Ich gehe jetzt. Ja, ich komme! = I'm leaving now. Yes, I'm coming! ; Wer kommt da? Er kommt! = Who's coming there? He's coming! | she goes = sie geht / sie gehe / sie gehst | -e, -st, -t: the ending says who | ich komme, du kommst, er kommt, wir kommen, ihr kommt, sie kommen. English kept only one of these endings: he comes. Nearly every German verb works like this.
q Wer ist klein? = Der Hund / Das Haus / Anna
q Wer kommt? = Anna und Bruno / Tom und Bruno / Die Katze
s Kannst du jetzt kommen? = Can you come now?
s Ich gehe jetzt. Bis dann! = I'm going now. See you then!
s Hier ist dein Kaffee. = Here is your coffee.
s Das Wasser ist da, aber wo ist die Milch? = The water is there, but where is the milk?
s Der Hund kann nicht kommen. = The dog can't come.
s Er geht, und sie kommt. = He goes and she comes.
s Kannst du mal kommen? = Can you come here for a second?

# 9 | Who is eating my bread? | Anna | f | Evening. Anna has set the table for two.
w essen | Wasser = water, was = what | ss is often an English t.
w s Brot | rot = red, tot = dead |
w r Hunger | ~ | You don't are hungry, you have hunger.
w kein | | It is ein, a, with a k in front: not a.
w mein | | It sounds like mine.
w dein | mein = mine, du = thou | It is the old English thine.
+ isst = eats, eat (du)
< Hast du Hunger, Tom? = Are you hungry, Tom?
> Ja, ich habe Hunger. Was essen wir? = Yes, I'm hungry. What are we eating?
< Wir essen Brot. Hier ist dein Brot. = We're having bread. Here is your bread.
> Danke! Und wo ist dein Brot? = Thank you! And where is your bread?
< Mein Brot? Es ist nicht da. Ich habe kein Brot! = My bread? It isn't there. I have no bread!
> Isst Bruno dein Brot? = Is Bruno eating your bread?
< Nein, Bruno ist nicht hier. = No, Bruno isn't here.
> Und die Katze? Was isst sie da? = And the cat? What is she eating there?
< Mein Brot! = My bread!
r w7 | Ich habe kein Brot. = I have no bread. ; Bruno ist nicht hier. = Bruno isn't here. | I have no water. = Ich habe kein Wasser. / Ich habe nicht Wasser. / Ich bin kein Wasser. | kein for things, nicht for the rest | kein is “not a” in one word. It stands before a thing: kein Brot, kein Hund. For everything else you use nicht: nicht hier, nicht gut.
q Was essen Anna und Tom? = Brot / Pizza / Kein Brot
q Wer isst Annas Brot? = Die Katze / Bruno / Tom
+ Annas = Anna's
s Hast du auch Hunger? = Are you hungry too?
s Die Katze isst kein Brot. = The cat doesn't eat bread.
s Mein Hund ist klein, dein Hund ist groß. = My dog is small, your dog is big.
s Ich habe kein Wasser. Hast du Wasser? = I have no water. Do you have water?
s Was isst du da? = What are you eating there?
s Das ist dein Brot, nicht mein Brot. = That's your bread, not my bread.

# 10 | I'm learning German | Ben | m | Ben comes down the stairs. He talks fast.
w machen | Milch = milk, Buch = book | to make, and also to do.
w heute | | It was once hiu tagu: on this day.
w lernen | ~ |
w Deutsch | | English took the same word and gave it to the neighbours: Dutch.
w sprechen | brechen = break, machen = make |
w ich verstehe nicht | | Word for word: I understand not.
w noch einmal, bitte | noch = still, einmal = one time | Still one time, please.
+ sprichst = speak (du)
+ verstehst, verstehe = understand
< Hi, Tom! Was machst du heute? = Hi, Tom! What are you doing today?
> Ich lerne Deutsch. = I'm learning German.
< Gut! Sprichst du gut Deutsch? = Good! Do you speak German well?
> Nein, aber ich lerne. Und was machst du? = No, but I'm learning. And what are you doing?
< Ich komme und ich gehe, ich trinke, aber ich esse nicht! = I come and I go, I drink, but I don't eat!
> Ich verstehe nicht. Noch einmal, bitte! = I don't understand. Once more, please!
< Ich habe kein Brot. Verstehst du jetzt? = I have no bread. Do you understand now?
> Ja, jetzt verstehe ich! Du hast Hunger! = Yes, now I understand! You're hungry!
< Ja! Hast du Brot? = Yes! Do you have bread?
> Nein. Heute isst Bruno mein Brot. = No. Today Bruno is eating my bread.
r w1 | Jetzt verstehe ich! = Now I understand! ; Heute isst Bruno mein Brot. = Today Bruno is eating my bread. | Today I'm learning German. = Heute lerne ich Deutsch. / Heute ich lerne Deutsch. / Heute Deutsch ich lerne. | The verb is always second | Whatever comes first, place number two belongs to the verb, and the rest has to wait. English still does it in “Here comes the bus”.
q Was lernt Tom? = Deutsch / Wasser / Kaffee
q Wer hat Hunger? = Ben / Tom / Anna
s Was machst du da? = What are you doing there?
s Noch einmal, bitte! Ich lerne Deutsch. = Once more, please! I'm learning German.
s Du sprichst gut, aber ich verstehe nicht. = You speak well, but I don't understand.
s Heute lernen wir Deutsch. = Today we're learning German.
s Ich spreche ein bisschen Deutsch. = I speak a little German.
s Sprichst du auch Deutsch? = Do you speak German too?
s Heute kommt Anna nicht. = Anna isn't coming today.
s Was macht ihr jetzt? = What are you two doing now?

# 11 | Bruno wants out | Anna | f | Sunday, seven o'clock. Anna is away and Bruno is with you. The phone rings.
w wollen | | Careful: ich will means I want. It is what you want, not what will be.
w müssen | ~ |
w schlafen | Schiff = ship, offen = open | f and ff are often an English p.
w müde | |
w noch | | noch einmal is still one time: once more.
w guten Morgen | gut = good | You wish somebody a good morning. The -en is there because it is something you give.
+ raus = out
+ will = want, wants
+ muss = must, has to
+ schläfst, schläft = sleep (du), sleeps
+ komm! = come!
< Guten Morgen, Tom! Schläfst du noch? = Good morning, Tom! Are you still asleep?
> Ja, ich schlafe noch. Ich bin müde! = Yes, I'm still asleep. I'm tired!
< Aber Bruno muss raus! = But Bruno has to go out!
> Muss er jetzt raus? Ich will schlafen! = Does he have to go out now? I want to sleep!
< Ja, jetzt! Kannst du bitte gehen? = Yes, now! Can you go, please?
> Gut. Komm, Bruno, wir gehen! = All right. Come on, Bruno, we're going!
< Und? Kommt er? = And? Is he coming?
> Nein! Jetzt schläft er! = No! Now he's asleep!
< Ist er müde? = Is he tired?
> Ja, er ist müde, aber ich bin nicht müde! = Yes, he's tired, but I'm not tired!
r v4 | Ich will schlafen. = I want to sleep. ; Bruno muss raus. = Bruno has to go out. | He can sleep here. = Er kann hier schlafen. / Er kannt hier schlafen. / Er kannst hier schlafen. | can, want, must: ich and er are twins | Normally er adds a -t: er kommt. These few verbs don't: ich kann, er kann, ich will, er will, ich muss, er muss. English has the same family: he comes, but he can and he must.
q Wer muss raus? = Bruno / Anna / Tom
q Wer schläft jetzt? = Bruno / Tom / Anna
s Ich will jetzt essen. = I want to eat now.
s Der Hund schläft noch. = The dog is still asleep.
s Guten Morgen! Trinkst du Kaffee? = Good morning! Do you drink coffee?
s Bist du müde, Anna? = Are you tired, Anna?
s Wir wollen heute Deutsch lernen. = We want to learn German today.
s Ich muss jetzt gehen. = I have to go now.

# 12 | Too loud! | Herr Krause | m | Ten in the evening. An old man you have never met stands at your door.
w Sie | | It is the word for they, with a capital. Talking to one person as if they were several keeps a polite distance.
w guten Abend | guten Morgen = good morning, Abend = eve |
w laut | Haus = house, alt = old |
w zu | zwei = two, zehn = ten | English split this one word in two: too and to.
w neu | ~ |
w Entschuldigung | ent- = away, Schuld = guilt, -ung = -ing | You ask to have the guilt taken away.
w es tut mir leid | | Word for word: it does me sorrow.
+ Herr = Mr
< Guten Abend. Ich bin Herr Krause. Sind Sie neu hier? = Good evening. I'm Mr Krause. Are you new here?
> Guten Abend! Ja, ich bin neu hier. Ich heiße Tom. = Good evening! Yes, I'm new here. My name is Tom.
< Sie sind zu laut! = You are too loud!
> Entschuldigung! Aber das bin ich nicht. = Sorry! But that isn't me.
< Nein? Wer ist es? = No? Who is it?
> Das ist Bruno. Er will raus. Es tut mir leid! = That's Bruno. He wants to go out. I'm sorry!
< Ein Hund! Er ist klein, aber laut. Hat er Hunger? = A dog! He's small, but loud. Is he hungry?
> Ja, er hat Hunger. Und ich auch! = Yes, he's hungry. And so am I!
< Gut. Ich habe Brot. Kommen Sie! = Good. I have bread. Come along!
r - | Sind Sie neu hier? Kommen Sie! = Are you new here? Come along! (Herr Krause to Tom) ; Bist du müde? Komm, Bruno! = Are you tired? Come, Bruno! (to a friend) | You ask Herr Krause: Can you come? = Können Sie kommen? / Kannst du kommen? / Kann Sie kommen? | du for friends, Sie for strangers | du is for friends, family, children and animals. Sie is for grown-ups you don't know well. It is really the word for they, so the verb ends in -en: Sie kommen, Sie haben. Only sein is special: Sie sind.
q Wer ist zu laut? = Bruno / Herr Krause / Anna
q Was hat Herr Krause? = Brot / Hunger / Kaffee
s Guten Abend! Trinken Sie Tee? = Good evening! Do you drink tea?
s Das Haus ist neu, aber klein. = The house is new, but small.
s Der Kaffee ist zu kalt! = The coffee is too cold!
s Es tut mir leid, ich habe kein Wasser. = I'm sorry, I have no water.
s Entschuldigung, wo ist die Katze? = Excuse me, where is the cat?
s Der Hund ist zu laut, ich kann nicht schlafen. = The dog is too loud, I can't sleep.
s Entschuldigung, ich verstehe nicht. Noch einmal, bitte! = Sorry, I don't understand. Once more, please!
s Entschuldigung, sind Sie Herr Krause? = Excuse me, are you Herr Krause?

# 13 | Three euros | The baker | f | The bakery on the corner. Bruno waits next to you, very politely.
w nehmen | | English numb comes from the same verb: taken by the cold.
w zwei | zu = to, zehn = ten | A German z is often an English t.
w drei | du = thou, danke = thank |
w s Brötchen | Brot = bread, -chen = little | A little bread.
w s Geld | | An old relative of yield: what you pay.
w was kostet das? | was = what, kostet = costs, das = that | What costs that?
+ nehme, nimmst = take (ich), take (du)
+ Euro = euros
< Guten Morgen! Was nehmen Sie? = Good morning! What will you have?
> Guten Morgen! Ich nehme zwei Brötchen, bitte. = Good morning! I'll take two rolls, please.
< Zwei Brötchen. Und ein Brot? = Two rolls. And a loaf of bread?
> Ja, gut. Was kostet das? = Yes, fine. How much is that?
< Drei Euro, bitte. = Three euros, please.
> Drei Euro. Wo ist mein Geld? = Three euros. Where is my money?
< Haben Sie kein Geld? = Don't you have any money?
> Nein! Bruno, hast du mein Geld? = No! Bruno, do you have my money?
< Isst der Hund Geld? = Does the dog eat money?
> Er isst Brot, er trinkt Kaffee, und jetzt isst er Geld! = He eats bread, he drinks coffee, and now he's eating money!
r v3 | ich esse, er isst = I eat, he eats ; ich spreche, du sprichst = I speak, you speak ; ich schlafe, er schläft = I sleep, he sleeps | ich nehme, er ___ = nimmt / nehmt / nehmet | Some verbs change their vowel for du and er | Only after du and er, sie, es: e turns into i, and a turns into ä. The other forms stay calm: ich esse, wir essen. It is an old habit of the most used verbs.
q Was kostet das? = Drei Euro / Zwei Euro / Kein Geld
q Wer hat das Geld? = Bruno / Tom / Anna
s Ich nehme zwei Kaffee, bitte. = I'll take two coffees, please.
s Nimmst du Milch? = Do you take milk?
s Wir haben kein Geld. = We have no money.
s Ich esse heute drei Brötchen! = I'm eating three rolls today!
s Entschuldigung, was kostet das? = Excuse me, how much is that?
s Das Brötchen ist noch warm. = The roll is still warm.
s Ich nehme das Brot. Was kostet das? = I'll take the bread. How much is that?

# 14 | The key | Herr Krause | m | Late evening. You are standing in front of your own door.
w suchen | Milch = milk, machen = make | It is seek: to look for.
w finden | ~ |
w sehen | ~ |
w r Schlüssel | schließen = to close, -el makes a tool out of it | A closer.
w e Tür | trinken = drink, Tag = day |
w vielleicht | viel = much, leicht = easily | Very easily so: maybe.
+ zu = shut (Die Tür ist zu.)
+ den, meinen, keinen, ihn = the, my, no, him or it (for der-words that something happens to)
+ siehst, sieht = see (du), sees
< Was machen Sie da? = What are you doing there?
> Die Tür ist zu, und ich finde meinen Schlüssel nicht. = The door is shut, and I can't find my key.
< Vielleicht hat der Hund den Schlüssel? = Maybe the dog has the key?
> Bruno, hast du ihn? = Bruno, do you have it?
< Ja! Da! Ich sehe ihn! = Yes! There! I can see it!
> Danke, Bruno! Aber das ist nicht mein Schlüssel. = Thank you, Bruno! But that isn't my key.
< Nein. Das ist mein Schlüssel. Ich suche ihn auch! = No. That's my key. I'm looking for it too!
> Und wo ist mein Schlüssel? = And where is my key?
< Vielleicht hat ihn die Katze. = Maybe the cat has it.
r c1 | Der Schlüssel ist hier. Ich suche den Schlüssel. = The key is here. I'm looking for the key. ; Da ist er! Ich sehe ihn! = There it is! I can see it! | I can see the dog. = Ich sehe den Hund. / Ich sehe der Hund. / Ich sehe das Hund. | der turns into den | When something is done to a der-word, its r becomes an n: der, den, and mein, meinen, and er, ihn. die and das never change here. English has kept it in he and him.
q Was sucht Tom? = Den Schlüssel / Den Hund / Das Geld
q Wer hat den Schlüssel? = Bruno / Die Katze / Anna
s Siehst du den Hund? = Can you see the dog?
s Ich suche mein Geld. = I'm looking for my money.
s Die Tür ist alt und groß. = The door is old and big.
s Entschuldigung, wo finde ich das Brot? = Excuse me, where do I find the bread?
s Vielleicht schläft er noch. = Maybe he's still asleep.
s Ich habe den Schlüssel nicht. = I don't have the key.

# 15 | Why? | Mia | f | A small girl sits on the stairs and looks at you.
w s Kind | Kindergarten = children's garden |
w warum | | Inside it are what and around: what is it all about?
w viel | | You met it in vielleicht.
w immer | | It grew out of ever more.
w spielen | ein Glockenspiel = bells that play |
w wissen | | Its English family: wit, wise, witness.
w aus | Haus = house, Maus = mouse | out of, and so: from.
+ woher = where from
+ England = England
+ weiß, weißt = know (ich, er), know (du)
< Ich bin Mia. Ich bin ein Kind. Woher kommst du? = I'm Mia. I'm a child. Where do you come from?
> Ich komme aus England. = I come from England.
< Warum bist du groß? = Why are you big?
> Ich esse viel Brot. = I eat a lot of bread.
< Bruno isst immer Brot. Warum ist er klein? = Bruno is always eating bread. Why is he small?
> Das weiß ich nicht. Willst du spielen? = I don't know. Do you want to play?
< Ja! Du bist der Hund, und ich bin die Katze! = Yes! You're the dog and I'm the cat!
> Warum bin ich der Hund? = Why am I the dog?
< Du isst viel Brot! = You eat a lot of bread!
+ willst = want (du)
r w5 | Warum ist er klein? = Why is he small? ; Willst du spielen? = Do you want to play? | Do you drink tea? = Trinkst du Tee? / Tust du trinken Tee? / Du trinkst Tee? | A question needs no “do” | English builds questions with do. German just puts the verb in front of the person: Trinkst du Tee? Kommt er? Shakespeare still asked that way: “Came he not home tonight?”
q Wer ist Mia? = Ein Kind / Ein Hund / Eine Katze
+ eine = a (die-words)
q Was will Tom? = Spielen / Schlafen / Trinken
s Warum schläfst du nicht? = Why aren't you asleep?
s Das Kind will spielen. = The child wants to play.
s Ich trinke immer viel Wasser. = I always drink a lot of water.
s Du weißt viel! = You know a lot!
s Kommen Sie auch aus England? = Do you come from England too?
s Warum spielt die Katze nicht? = Why isn't the cat playing?

# 16 | The photo | Anna | f | Coffee at Anna's. An old photo hangs on the wall.
w e Mutter | ~ |
w r Vater | ~ |
w r Bruder | du = thou, danke = thank |
w e Schwester | ~ |
w e Oma | | What small children make of Großmutter.
w sehr | | It is the old sore, as in “they were sore afraid”.
+ Foto = photo
+ meine, deine = my, your (die-words)
+ spricht = speaks
< Das Foto ist sehr alt. = The photo is very old.
> Ist das deine Schwester? = Is that your sister?
< Nein, das ist meine Mutter! Und da ist mein Vater. = No, that's my mother! And there's my father.
> Und wer ist das Kind? Bist du das? = And who is the child? Is that you?
< Ja, das bin ich. Und das ist mein Bruder. = Yes, that's me. And that's my brother.
> Und deine Oma? Ist sie auch da? = And your grandma? Is she there too?
< Ja, hier! Sie ist klein, aber sie spricht viel! = Yes, here! She's small, but she talks a lot!
> Und warum ist Herr Krause da? = And why is Herr Krause there?
< Herr Krause? Wo? Das weiß ich nicht! = Herr Krause? Where? I don't know!
r c9 | mein Vater, mein Bruder, mein Kind = my father, my brother, my child ; meine Mutter, meine Schwester = my mother, my sister | my grandma = meine Oma / mein Oma / meinen Oma | mein for der and das, meine for die | mein, dein and kein all behave like ein. A die-word pulls an -e onto them: eine Katze, meine Katze, keine Katze.
q Wer spricht viel? = Oma / Herr Krause / Annas Vater
q Wie ist das Foto? = Alt / Neu / Groß
s Meine Mutter ist sehr müde. = My mother is very tired.
s Mein Vater sucht den Schlüssel. = My father is looking for the key.
s Dein Bruder ist sehr laut. = Your brother is very loud.
s Oma isst immer zwei Brötchen. = Grandma always eats two rolls.
s Ist deine Schwester auch hier? = Is your sister here too?
s Wir suchen Oma. Sehen Sie sie? = We're looking for Grandma. Can you see her?
s Wie alt ist dein Vater? = How old is your father?
s Meine Schwester hat zwei Katzen. = My sister has two cats.

# 17 | The window | Herr Krause | m | On the stairs. You like fresh air. Somebody else does not.
w aufmachen | auf = open, machen = make | to make open.
w zumachen | zu = shut, machen = make | to make shut.
w s Fenster | | It comes from Latin. To defenestrate somebody is to throw them out of it.
w heiß | Wasser = water, groß = great |
w wieder | |
w schon | |
+ auf = open
+ mach! = do! make!
< Machen Sie das Fenster zu! = Shut the window!
> Warum? Es ist heiß hier! = Why? It's hot here!
< Heiß? Es ist kalt! = Hot? It's cold!
> Ich mache es wieder auf. = I'm opening it again.
< Und ich mache es wieder zu. = And I'm shutting it again.
> Jetzt ist es schon wieder zu! = Now it's shut yet again!
< Ja. Und jetzt trinken wir Tee. = Yes. And now we'll drink tea.
> Tee? Ist er auch heiß? = Tea? Is it hot too?
< Ja, sehr heiß. = Yes, very hot.
> Gut. Können wir dann das Fenster aufmachen? = Good. Can we open the window then?
+ dann = then
< Ein bisschen. = A little.
r v5 | Ich mache es wieder auf. = I'm opening it again. ; Machen Sie das Fenster zu! = Shut the window! | I'm shutting the door. = Ich mache die Tür zu. / Ich zumache die Tür. / Ich mache zu die Tür. | The small word jumps to the end | aufmachen is two words that only touch in the dictionary. In a sentence the verb takes its second place, and auf waits at the very end. English does it too: turn the light off.
q Wie ist der Tee? = Heiß / Kalt / Gut
q Wer macht das Fenster zu? = Herr Krause / Tom / Bruno
s Kannst du das Fenster aufmachen? = Can you open the window?
s Mach bitte die Tür zu! = Please shut the door!
s Der Kaffee ist noch zu heiß. = The coffee is still too hot.
s Bruno ist schon wieder müde. = Bruno is tired yet again.
s Ich mache die Tür nicht auf. = I'm not opening the door.
s Schläft das Kind schon? = Is the child asleep already?
s Mach das Fenster zu, mir ist kalt! = Shut the window, I'm cold!
s Ist Bruno wieder da? = Is Bruno back?

# 18 | No time | Lena | f | Lena wants to cook for everybody. She only needs a day.
w morgen | | The same word as Morgen, morning, just as English has the morrow.
w e Zeit | zwei = two, zu = to | It is the tide in “time and tide” and in Yuletide.
w arbeiten | | A distant relative of robot.
w dann | du = thou, danke = thank |
w leider | | It comes from Leid, sorrow, as in “es tut mir leid”: sadly.
w oder | |
+ einen = a, one (for der-words that something happens to)
+ musst = must (du)
< Hi, Tom! Hast du morgen Zeit? = Hi, Tom! Do you have time tomorrow?
> Nein, leider nicht. Ich muss morgen arbeiten. = No, unfortunately not. I have to work tomorrow.
< Musst du heute auch arbeiten? = Do you have to work today too?
> Nein, heute muss ich nicht arbeiten. = No, I don't have to work today.
< Gut, dann kommst du heute! = Good, then you're coming today!
> Kann Bruno auch kommen? = Can Bruno come too?
< Ja. Isst er Brot oder Brötchen? = Yes. Does he eat bread or rolls?
> Er isst Brot, Geld oder einen Schlüssel! = He eats bread, money or a key!
< Dann hat er heute leider keine Zeit! = Then sadly he has no time today!
+ keine = no, not a (die-words)
r w2 | Ich muss morgen arbeiten. = I have to work tomorrow. ; Kannst du das Fenster aufmachen? = Can you open the window? | I want to sleep now. = Ich will jetzt schlafen. / Ich will schlafen jetzt. / Ich jetzt will schlafen. | Two verbs hold the sentence like brackets | The first verb is second, as always. The other one goes to the very end, and everything else sits in between. So in German you wait for the last word.
q Wer muss morgen arbeiten? = Tom / Lena / Bruno
q Wer kommt heute? = Tom / Bruno / Herr Krause
s Ich habe heute leider keine Zeit. = I'm afraid I have no time today.
s Kommst du morgen, oder musst du arbeiten? = Are you coming tomorrow, or do you have to work?
s Wir essen, und dann spielen wir. = We eat, and then we play.
s Trinkst du Tee oder Kaffee? = Do you drink tea or coffee?
s Mein Bruder arbeitet immer. = My brother is always working.
s Morgen will ich lange schlafen. = Tomorrow I want to sleep late.
+ lange = long, for a long time
s Leider habe ich kein Geld. = Unfortunately I have no money.
s Wo arbeitet dein Bruder? = Where does your brother work?
s Ich arbeite heute nicht. = I'm not working today.

# 19 | Key soup | Lena | f | Lena's kitchen. Something is bubbling.
w kochen | machen = make, Milch = milk |
w e Suppe | ~ |
w r Topf | | pf is a sound German loves: Apfel, Topf, Kopf.
w e Küche | kochen = cook, Kuchen = cake |
w in | ~ |
w fertig | | It comes from Fahrt, a journey: ready to set off. So: ready, finished.
+ im = in the (in dem)
+ in der Küche, in der Suppe = in the kitchen, in the soup
+ Schlüsselsuppe = key soup
< Hallo, Tom! Ich bin in der Küche! = Hello, Tom! I'm in the kitchen!
> Hallo, Lena! Was kochst du? = Hello, Lena! What are you cooking?
< Ich koche Suppe. = I'm making soup.
> Gut, ich habe Hunger! Ist sie schon fertig? = Good, I'm hungry! Is it ready yet?
< Nein, noch nicht. Sie ist noch kalt. = No, not yet. It's still cold.
> Lena! Was macht mein Schlüssel im Topf? = Lena! What is my key doing in the pot?
< Dein Schlüssel? In der Suppe? = Your key? In the soup?
> Ja! Das macht Bruno immer! = Yes! Bruno always does that!
< Gut, dann essen wir heute Schlüsselsuppe! = Fine, then we're having key soup today!
r b1 | der Schlüssel + die Suppe = die Schlüsselsuppe ; das Haus + die Tür = die Haustür | What is eine Küchentür? = a kitchen door / a door key / a cooking pot | Read long words from the back | The last part says what it is: a Schlüsselsuppe is a soup, a Suppenschlüssel would be a key. The last part also brings the article. The parts before it only say which kind.
q Wo ist der Schlüssel? = Im Topf / In der Tür / Im Haus
q Wie ist die Suppe? = Noch kalt / Schon fertig / Sehr heiß
s Was kocht Oma heute? = What is Grandma cooking today?
s Die Katze schläft in der Küche. = The cat is sleeping in the kitchen.
s Heute koche ich, morgen kochst du. = I cook today, you cook tomorrow.
s Der Topf ist sehr heiß. = The pot is very hot.
s Bist du schon fertig? = Are you finished already?
s Ist noch Suppe im Topf? = Is there any soup left in the pot?
s Die Suppe ist noch warm. = The soup is still warm.
s Mein Vater kocht sehr gut. = My father cooks very well.

# 20 | Only one apple | Anna | f | Sunday. Your kitchen is empty, so you ring Anna's bell.
w es gibt | es = it, gibt = gives | It gives: there is.
w alles | ~ |
w nichts | nicht = not | not, with an s: nothing.
w nur | |
w r Apfel | Topf = pot, Pfund = pound | pf is often an English p.
w süß | groß = great, Wasser = water | A sweet dog is süß too.
> Hi, Anna! Was gibt es heute? = Hi, Anna! What is there to eat today?
< Heute gibt es nichts. Bruno isst alles. = There's nothing today. Bruno eats everything.
> Gibt es auch kein Brot? = Isn't there any bread either?
< Nein. Es gibt nur einen Apfel. = No. There's only one apple.
> Ist er süß? = Is it sweet?
< Ja, sehr süß. Willst du ihn essen? = Yes, very sweet. Do you want to eat it?
> Ja, bitte! Aber was isst du dann? = Yes, please! But what will you eat then?
< Ich gehe jetzt. Herr Krause kocht heute Suppe! = I'm going now. Herr Krause is making soup today!
> Suppe? Dann komme ich auch! = Soup? Then I'm coming too!
r v11 | Es gibt nur einen Apfel. = There's only one apple. ; Heute gibt es nichts. = There's nothing today. | There is a dog here. = Hier gibt es einen Hund. / Hier gibt es ein Hund. / Hier gibt es eine Hund. | es gibt: it gives | German says “it gives” where English says there is or there are, one form for both. What is given gets something done to it, so der turns into den and ein into einen.
q Was gibt es heute? = Nur einen Apfel / Viel Brot / Pizza
q Wer kocht Suppe? = Herr Krause / Anna / Tom
s Gibt es noch Kaffee? = Is there any coffee left?
s Mia will alles wissen. = Mia wants to know everything.
s Der Apfel ist klein, aber süß. = The apple is small, but sweet.
s Ich habe nur zwei Euro. = I only have two euros.
s In der Küche gibt es nichts. = There's nothing in the kitchen.
s Ich verstehe nichts! = I don't understand a thing!
s Kann ich einen Apfel nehmen? = Can I take an apple?

# 21 | Dog school | Herr Krause | m | Behind the house. Herr Krause says he knows about dogs.
w warten | Garten = garden, hart = hard | Its English relative is ward: to watch over.
w stehen | gehen = go |
w sitzen | Katze = cat, zwei = two |
w laufen | schlafen = sleep, offen = open | It is the English leap: to run, and also just to walk.
w schnell | |
w so | ~ |
+ läuft = runs
+ warte! lauf! steh! geh! = wait! run! stand! go!
< Der Hund läuft zu schnell! = The dog runs too fast!
> Ich weiß. Bruno, warte! = I know. Bruno, wait!
< Er wartet nicht. Nein, so geht das nicht! = He isn't waiting. No, that's not how you do it!
> Können Sie das? = Can you do it?
< Ja. Bruno. Komm. = Yes. Bruno. Come.
> Er kommt! Und jetzt sitzt er! = He's coming! And now he's sitting!
< Steh, Bruno! Und jetzt: Lauf! = Stand, Bruno! And now: run!
> Er steht, er läuft! Wie machen Sie das? = He's standing, he's running! How do you do that?
< Ich habe Brot. = I have bread.
r v6 | du kommst: Komm! = you come: Come! ; du wartest: Warte! = you wait: Wait! | Go! (to a friend) = Geh! / Gehst! / Gehen! | Cut off -st, and it is an order | Take the du-form, drop du and the -st: du machst, Mach! du trinkst, Trink! To a stranger you say Kommen Sie! Warten Sie! It sounds friendlier with mal or bitte.
q Wer läuft zu schnell? = Bruno / Herr Krause / Tom
q Was hat Herr Krause? = Brot / Geld / Den Schlüssel
s Warte, ich komme auch! = Wait, I'm coming too!
s Der Topf steht in der Küche. = The pot is in the kitchen.
s Wir sitzen hier und warten. = We're sitting here waiting.
s Geh nicht so schnell! = Don't walk so fast!
s Warum läuft das Kind? = Why is the child running?
s Die Suppe ist schnell fertig. = The soup is ready quickly.
s Warte mal! = Wait a second!
s Noch einmal, bitte, aber nicht so schnell! = Once more, please, but not so fast!
s Sprechen Sie bitte nicht so schnell! = Please don't speak so fast!
s Der Hund ist so süß! = The dog is so cute!

# 22 | Into town | Ben | m | At the bus stop. Ben has a plan.
w fahren | | It is the fare in farewell: travel well. To go by car, bus or train.
w mit | | A midwife is a with-woman.
w r Bus | ~ |
w e Stadt | | It is the stead in homestead: a place. So: town, city.
w r Freund | ~ |
w s Auto | ~ |
+ fährst, fährt = go, drive (du), goes, drives
+ in die Stadt = into town
+ dem, einem = the, a (after mit)
< Hey, Tom! Fährst du auch in die Stadt? = Hey, Tom! Are you going into town too?
> Ja, ich fahre mit dem Bus. Und du? = Yes, I'm going by bus. And you?
< Ich fahre mit einem Freund. Er hat ein Auto. = I'm going with a friend. He has a car.
> Ist das Auto groß? Kann ich auch mitfahren? = Is the car big? Can I ride along?
+ mitfahren = ride along
< Ja, es ist sehr groß! Aber wir müssen noch warten. = Yes, it's very big! But we still have to wait.
> Da kommt der Bus! Kommt dein Freund auch? = There's the bus! Is your friend coming too?
< Ja, da ist er! Er fährt den Bus! = Yes, there he is! He's driving the bus!
> Das ist sein Auto? = That's his car?
+ sein = his
< Ja! Ich sage doch: Es ist sehr groß! = Yes! Just as I said: it's very big!
+ ich sage doch = as I said
r c4 | der Bus: mit dem Bus = the bus: by bus ; das Auto: mit dem Auto = the car: by car ; die Katze: mit der Katze = the cat: with the cat | with the dog = mit dem Hund / mit den Hund / mit der Hund | After mit: dem, der, dem | mit always wants the with-form. der and das become dem, die becomes der. That -m is the same one as in him and whom.
q Wer fährt den Bus? = Bens Freund / Ben / Tom
+ Bens = Ben's
q Wie ist das Auto? = Sehr groß / Sehr klein / Sehr alt
s Fährst du mit dem Bus oder mit dem Auto? = Are you going by bus or by car?
s Mein Freund hat kein Auto. = My friend has no car.
s Das Kind spielt mit der Katze. = The child is playing with the cat.
s Wir fahren morgen in die Stadt. = We're going into town tomorrow.
s Kommst du mit? = Are you coming along?
s Die Stadt ist alt, aber nicht groß. = The town is old, but not big.
s Ist das Auto neu? = Is the car new?
s Entschuldigung, fährt der Bus in die Stadt? = Excuse me, does the bus go into town?
s Die Katze trinkt aus dem Topf! = The cat is drinking out of the pot!

# 23 | Where is the cat? | Mia | f | Mia stands in your doorway. The cat is gone.
w auf | | It is the English up.
w unter | du = thou, trinken = drink |
w r Tisch | | The same old word as dish: both were a round plate.
w s Bett | gut = good, Brot = bread |
w liegen | sagen = say, Weg = way | A German g often went soft in English and became y or i.
w r Stuhl | | It is the English stool: chair.
< Tom, wo ist die Katze? Ich finde sie nicht! = Tom, where is the cat? I can't find her!
> Vielleicht liegt sie im Bett? = Maybe she's lying in bed?
< Nein, im Bett liegt Bruno. = No, Bruno is lying in the bed.
> Ist sie unter dem Tisch? = Is she under the table?
< Nein, unter dem Tisch liegt ein Schlüssel. = No, there's a key under the table.
> Mein Schlüssel! Und auf dem Stuhl? = My key! And on the chair?
< Da steht ein Topf. = There's a pot there.
> Und was ist im Topf? = And what's in the pot?
< Die Katze! = The cat!
r c6 | der Tisch: Sie liegt unter dem Tisch. = the table: She is lying under the table. ; der Stuhl: Der Topf steht auf dem Stuhl. = the chair: The pot is on the chair. | das Bett: The dog is on the bed. = Der Hund ist auf dem Bett. / Der Hund ist auf das Bett. / Der Hund ist auf den Bett. | Where is it? Then it is dem or der. | in, auf and unter take the with-form when nothing moves: im Bett, auf dem Tisch, in der Küche. When something moves there, they don't: in die Stadt.
q Wo ist die Katze? = Im Topf / Im Bett / Unter dem Tisch
q Was liegt unter dem Tisch? = Ein Schlüssel / Bruno / Ein Brötchen
s Der Schlüssel liegt auf dem Tisch. = The key is on the table.
s Der Hund schläft unter dem Bett. = The dog is sleeping under the bed.
s Wer sitzt da auf dem Stuhl? = Who is sitting there on the chair?
s Ich liege noch im Bett. = I'm still in bed.
s Steht die Suppe schon auf dem Tisch? = Is the soup on the table yet?
s Mein Bett ist zu klein. = My bed is too small.
s Die Katze liegt schon wieder auf dem Stuhl! = The cat is on the chair yet again!

# 24 | Ill | Anna | f | You didn't come for coffee, so Anna rings.
w weil | | It is the English while, and once meant the same.
w krank | | Once it meant weak. Its English relative crank is something bent.
w bleiben | |
w r Kopf | Topf = pot, Apfel = apple | The same old word as cup. So: head.
w r Arzt | |
w wehtun | weh = woe, tun = do | to do woe: to hurt.
+ tut weh = hurts
+ zum = to the (zu dem)
< Tom, warum kommst du heute nicht? = Tom, why aren't you coming today?
> Ich komme nicht, weil ich krank bin. = I'm not coming because I'm ill.
< Oh! Tut der Kopf weh? = Oh! Does your head hurt?
> Ja, mein Kopf tut sehr weh. = Yes, my head hurts a lot.
< Dann musst du zum Arzt! = Then you have to go to the doctor!
> Nein, ich bleibe im Bett, weil ich müde bin. = No, I'm staying in bed because I'm tired.
< Gut. Dann koche ich Suppe. = All right. Then I'll make soup.
> Danke! Aber bitte keine Schlüsselsuppe! = Thank you! But no key soup, please!
< Nein! Bruno bleibt hier, weil ich koche! = No! Bruno is staying here, because I'm cooking!
r w3 | Ich komme nicht, weil ich krank bin. = I'm not coming because I'm ill. ; Ich bleibe im Bett, weil ich müde bin. = I'm staying in bed because I'm tired. | because I'm hungry = weil ich Hunger habe / weil ich habe Hunger / weil habe ich Hunger | weil sends the verb to the end | After weil you hear everything first and the verb last. It is a signal: this part belongs to the other one. Think of it as “because I ill am”.
q Warum kommt Tom nicht? = Weil er krank ist / Weil er arbeitet / Weil er kocht
q Was tut weh? = Der Kopf / Der Arzt / Das Bett
s Ich bleibe hier, weil ich müde bin. = I'm staying here because I'm tired.
s Er isst nichts, weil er krank ist. = He isn't eating anything because he's ill.
s Mein Kopf tut weh. = My head hurts.
s Der Arzt hat heute keine Zeit. = The doctor has no time today.
s Bleibst du noch ein bisschen? = Will you stay a little longer?
s Sie läuft, weil der Bus schon da ist. = She's running because the bus is already there.
s Leider ist der Arzt heute nicht da. = Unfortunately the doctor isn't here today.
s Gibt es hier einen Arzt? = Is there a doctor here?
s Ich muss heute zum Arzt. = I have to go to the doctor today.
s Tut das weh? = Does that hurt?
s Tut dein Kopf noch weh? = Does your head still hurt?
s Bist du krank oder nur müde? = Are you ill or just tired?

# 25 | Herr Krause's secret | Mia | f | Mia pulls you behind the door. She whispers.
w dass | das = that | that, between two halves of a sentence. It sounds the same as das.
w sagen | Tag = day, Weg = way | A German g often went soft in English and became a y.
w glauben | | It is the lieve in believe.
w lieben | haben = have, sieben = seven |
w doch | | the same old word as though. After a “no” it means: yes, it is so!
w von | |
< Tom, ich weiß, dass Herr Krause Oma liebt! = Tom, I know that Herr Krause loves Grandma!
> Herr Krause? Das glaube ich nicht. = Herr Krause? I don't believe that.
< Doch! Er hat ein Foto von Oma! = Yes, he does! He has a photo of Grandma!
> Wo hat er das Foto? = Where does he have the photo?
< Unter dem Bett! = Under the bed!
> Und warum weißt du das? = And why do you know that?
< Weil die Katze immer da schläft. = Because the cat always sleeps there.
> Und was sagt Herr Krause? = And what does Herr Krause say?
< Er sagt, dass das Foto alt ist. Und dann macht er das Fenster auf! = He says that the photo is old. And then he opens the window!
r - | Das glaube ich nicht. Doch! = I don't believe that. It's true! ; Das Foto ist nicht alt. Doch, es ist sehr alt! = The photo isn't old. Yes it is, it's very old! | “Bruno ist nicht süß.” You disagree: = Doch! / Ja! / Nein! | doch: the yes that wins an argument | After a sentence with not, a plain ja would be unclear. So German has a third answer: doch, yes, it is so! English would need “oh yes it is”.
q Wo ist das Foto? = Unter dem Bett / In der Küche / Auf dem Tisch
q Was sagt Mia? = Herr Krause liebt Oma / Oma liebt Bruno / Das Foto ist neu
s Ich glaube, dass er schläft. = I think he's asleep.
s Oma sagt, dass die Suppe fertig ist. = Grandma says the soup is ready.
s Ich liebe meinen Hund. = I love my dog.
s Das ist ein Foto von Anna. = That's a photo of Anna.
s Du hast keine Zeit? Doch! = You have no time? Yes, I do!
s Was sagst du da? = What are you saying?
s Der Arzt sagt, dass ich viel schlafen muss. = The doctor says I have to sleep a lot.
s Glaubst du mir? = Do you believe me?
`;
