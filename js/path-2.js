/* The second half of the story and the reader for both halves. The format is explained in js/path.js. */
const PATH_TEXT_2 = `
# 26 | The heavy table | Herr Krause | m | Something is stuck on the stairs. Behind it is Herr Krause.
w helfen | schlafen = sleep, offen = open | f is often an English p.
w geben | haben = have, sieben = seven |
w für | ~ |
w schwer | |
w tragen | trinken = drink, Tag = day | It is related to drag: to carry, and also to wear.
w stark | ~ | The same word as stark, once strong and stiff.
+ mir, Ihnen = (to) me, (to) you
+ mich, dich, uns = me, you, us
+ gib! = give!
+ trägt = carries
< Tom! Können Sie mir helfen? = Tom! Can you help me?
> Ja, ich helfe Ihnen. Was ist das? = Yes, I'll help you. What's that?
< Ein Tisch. Er ist sehr schwer. = A table. It's very heavy.
> Geben Sie mir den Tisch. Ich bin stark! = Give me the table. I'm strong!
< Gut. Und? = All right. And?
> Oh! Er ist zu schwer für mich! = Oh! It's too heavy for me!
< Ja, weil Mia auf dem Tisch sitzt! = Yes, because Mia is sitting on the table!
> Mia! Und wo tragen wir den Tisch hin? = Mia! And where are we carrying the table?
+ hin = to (wo ... hin: where to)
< Das sage ich nicht. = I'm not telling.
r c2 | Können Sie mir helfen? Geben Sie mir den Tisch. = Can you help me? Give me the table. ; Er ist zu schwer für mich. = It's too heavy for me. | Can you help me? = Kannst du mir helfen? / Kannst du mich helfen? / Kannst du ich helfen? | mir is “to me” | You give help to somebody and a table to somebody: that is mir, dir, Ihnen, all “to me, to you”. For the rest it is mich and dich: Er sieht mich.
t Gib mir den Schlüssel! = Give me the key! | to a friend
t Ist der Kaffee für mich? = Is the coffee for me?
t Das ist für dich, nicht für mich. = That's for you, not for me.
t Können Sie mir das Brot geben, Herr Krause? = Can you give me the bread, Herr Krause?
q Wie ist der Tisch? = Sehr schwer / Sehr klein / Sehr alt
q Wer sitzt auf dem Tisch? = Mia / Herr Krause / Die Katze
s Kannst du mir bitte helfen? = Can you help me, please?
s Gib mir bitte das Brot! = Give me the bread, please!
s Das Brötchen ist für mich. = The roll is for me.
s Anna trägt den Topf in die Küche. = Anna is carrying the pot into the kitchen.
+ in die Küche = into the kitchen
s Mein Bruder ist sehr stark. = My brother is very strong.
s Deutsch ist nicht so schwer! = German isn't so hard!
s Hast du mal Zeit für mich? = Do you have a moment for me?
s Kannst du mir mal helfen? = Can you help me for a second?
s Gib mir bitte den Apfel! = Give me the apple, please!
s Ich liebe dich. = I love you.
s Der Kaffee ist sehr stark. = The coffee is very strong.

# 27 | Snow | Anna | f | You open the curtains. Everything is white.
w r Winter | ~ |
w r Schnee | Schwester = sister, schwimmen = swim | English s before a consonant is often a German sch.
w draußen | dr- = there, aus = out | out there: outside.
w schön | | An old relative of sheen.
w r Baum | | It is the English beam, which was once a whole tree.
w weiß | groß = great, heiß = hot |
+ dir, ihm = (to) you, (to) him
+ mir ist kalt = I am cold
< Tom! Komm raus! Es gibt Schnee! = Tom! Come out! There's snow!
> Schnee? Jetzt schon? = Snow? Already?
< Ja, alles ist weiß! Der Baum, das Auto, der Weg! = Yes, everything is white! The tree, the car, the path!
+ der Weg = the path
> Es ist schön, aber mir ist kalt! = It's beautiful, but I'm cold!
< Dir ist immer kalt. Es ist Winter! = You're always cold. It's winter!
> Und wo ist Herr Krause? Ist er draußen? = And where is Herr Krause? Is he outside?
< Ja. Er steht unter dem Baum. = Yes. He's standing under the tree.
> Ist ihm nicht kalt? = Isn't he cold?
< Nein! Er spielt mit Mia im Schnee! = No! He's playing in the snow with Mia!
r c19 | Mir ist kalt. = I'm cold. ; Ist ihm nicht kalt? Dir ist immer kalt. = Isn't he cold? You're always cold. | I'm hot. = Mir ist heiß. / Ich bin heiß. / Mich ist heiß. | You are not cold, it is cold to you | Word for word: to-me is cold. The cold comes from outside, so it happens to you. Ich bin kalt would mean that you are a cold person.
t Ist dir zu warm? = Are you too warm?
t Ihm ist immer heiß. = He's always hot.
t Mir ist heute sehr kalt. = I'm very cold today.
t Mir ist nicht kalt, mir ist warm. = I'm not cold, I'm warm.
q Was ist weiß? = Alles / Nur der Baum / Nichts
q Wer spielt mit Mia? = Herr Krause / Anna / Tom
s Im Winter ist es kalt. = In winter it's cold.
s Der Schnee ist schön, aber kalt. = The snow is beautiful, but cold.
s Das Kind spielt draußen im Schnee. = The child is playing outside in the snow.
s Unter dem Baum sitzt eine Katze. = A cat is sitting under the tree.
s Mir ist heiß. Kannst du das Fenster aufmachen? = I'm hot. Can you open the window?
s Ist dir kalt? = Are you cold?
s Das Haus ist alt und weiß. = The house is old and white.
s Unter dem Baum liegt ein Apfel. = There's an apple under the tree.
s Mia liebt den Schnee. = Mia loves the snow.
s Der Hund wartet draußen. = The dog is waiting outside.
s Wer steht da draußen? = Who is standing out there?
s Hier ist es schön warm. = It's nice and warm here.
s Kann ich mit dir sprechen? = Can I talk to you?
s Der Bus ist schon weg! = The bus has already gone!
s Das Auto steht draußen im Schnee. = The car is outside in the snow.
s Schön, dass du da bist! = It's nice that you're here!
s Geh weg! = Go away!

# 28 | The race | Ben | m | Ben jumps up and down in the snow. He wants to win something.
w als | | than, when you compare. It is the same as English as.
w jung | ~ |
w besser | Wasser = water, essen = eat |
w mehr | | more, and in nicht mehr: no longer.
w eins | | one, when you count. In front of a thing it is just ein.
w bis | | until, as far as. You know it from bis dann.
+ stärker, schneller, jünger, kleiner = stronger, faster, younger, smaller
< Ich bin stärker als du, Tom! = I'm stronger than you, Tom!
> Vielleicht. Aber ich bin schneller als du! = Maybe. But I'm faster than you!
< Nein! Ich bin jünger, und ich esse mehr! = No! I'm younger, and I eat more!
> Mehr essen ist nicht besser! = Eating more isn't better!
< Gut, dann laufen wir bis zum Baum. Eins, zwei, drei! = Fine, then we'll run as far as the tree. One, two, three!
> Ben! Wer läuft da? Er ist schneller als wir! = Ben! Who's running there? He's faster than us!
< Das ist Herr Krause! Aber er ist alt! = That's Herr Krause! But he's old!
> Ja, aber er sieht seinen Bus! = Yes, but he can see his bus!
+ seinen = his (for der-words that something happens to)
r x4 | schnell, schneller = fast, faster ; stark, stärker = strong, stronger ; jung, jünger = young, younger | old, older = alt, älter / alt, mehr alt / alt, alter | -er for more, as in English | fast, faster: schnell, schneller. Many short words change their vowel too, like English old and elder. There is never a “more” in front: not mehr klein, but kleiner.
t Heute ist es wärmer. = It's warmer today.
t Du bist lauter als Bruno! = You're louder than Bruno!
t Das Auto ist kleiner als der Bus. = The car is smaller than the bus.
t Meine Schwester ist älter als ich. = My sister is older than me.
q Wer ist schneller? = Herr Krause / Ben / Tom
q Was sieht Herr Krause? = Den Bus / Den Schnee / Das Geld
s Der Hund ist kleiner als die Katze. = The dog is smaller than the cat.
s Ich schlafe mehr als du. = I sleep more than you.
s Mein Bruder ist jünger als ich. = My brother is younger than me.
s Die Suppe ist besser als das Brot. = The soup is better than the bread.
s Ich will nicht mehr warten. = I don't want to wait any longer.
s Wir fahren bis zum Haus. = We drive as far as the house.
s Eins und zwei ist drei. = One and two is three.
s Du bist noch zu jung. = You're still too young.
s Der Bus ist schneller als das Auto. = The bus is faster than the car.
s Ist Tee besser als Kaffee? = Is tea better than coffee?

# 29 | The house in the forest | Oma | f | A small house between the trees. An old woman opens the door.
w r Wald | | English has it in the Cotswolds.
w wohnen | |
w allein | alles = all, ein = one | all one: alone.
w r Weg | sagen = say, liegen = lie |
w weit | gut = good, Bett = bed | wide, and so: far.
w durch | du = thou, danke = thank |
+ Annas Freund = Anna's friend
< Hallo! Bist du Annas Freund? = Hello! Are you Anna's friend?
> Ja, ich bin Tom. Wohnen Sie hier allein? = Yes, I'm Tom. Do you live here alone?
< Ja, ich wohne allein im Wald. = Yes, I live alone in the forest.
> Der Weg durch den Wald ist sehr weit! = It's a very long way through the forest!
< Ja, aber er ist schön. Hast du Hunger? = Yes, but it's beautiful. Are you hungry?
> Immer! Was gibt es? = Always! What is there?
< Suppe. Herr Krause kocht sie für mich. = Soup. Herr Krause makes it for me.
> Herr Krause? Kommt er durch den Wald? = Herr Krause? Does he come through the forest?
< Ja! Mit einem Topf, und heute auch mit einem Tisch! = Yes! With a pot, and today with a table too!
r c5 | durch den Wald = through the forest ; für mich = for me | for my brother = für meinen Bruder / für mein Bruder / für meinem Bruder | durch and für turn der into den | A few little words always do this: durch, für, ohne, gegen, um. mit does the other thing: mit dem Topf. You learn them in two small families.
t Das ist für deinen Vater. = That's for your father.
t Ich koche für meinen Freund. = I'm cooking for my friend.
t Fährst du durch die Stadt? = Are you driving through the city?
t Der Hund läuft allein durch den Wald. = The dog is running through the forest alone.
q Wo wohnt Oma? = Im Wald / In der Stadt / Bei Anna
+ bei = at (somebody's home)
q Wer kocht für Oma? = Herr Krause / Tom / Anna
s Wohnst du allein? = Do you live alone?
s Wir laufen durch den Schnee. = We're walking through the snow.
s Ist es noch weit? = Is it still far?
s Der Weg ist schön, aber weit. = It's a beautiful way, but long.
s Meine Schwester wohnt in der Stadt. = My sister lives in the city.
s Das Kind kann nicht allein fahren. = The child can't travel alone.
s Der Hund läuft in den Wald. = The dog is running into the forest.
s Die Stadt ist nicht weit. = The town isn't far.
s Wie weit ist es bis zum Wald? = How far is it to the forest?
s Mein Freund wohnt im Wald. = My friend lives in the forest.
s Wo wohnen Sie? = Where do you live?
s Die Katze kommt durch das Fenster. = The cat comes in through the window.

# 30 | Half past seven | Lena | f | It is dark. The phone rings and rings.
w um | | around, and for the clock: at.
w e Uhr | | It is the English hour. So: clock, o'clock.
w spät | |
w früh | |
w r Tag | trinken = drink, sagen = say |
w e Nacht | Licht = light, lachen = laugh | An English gh is often a German ch.
w anfangen | an = on, fangen = catch | to catch on to something: to begin.
+ acht, halb = eight, half
+ Sonntag = Sunday (Sonne = sun, Tag = day)
< Tom, wo bist du? Wir warten! = Tom, where are you? We're waiting!
> Lena? Das ist kein Tag, das ist Nacht! Wie spät ist es? = Lena? This isn't day, this is night! What time is it?
< Es ist acht Uhr! Wir fangen um halb acht an! = It's eight o'clock! We start at half past seven!
> Halb acht? Das ist zu früh für mich! = Half past seven? That's too early for me!
< Aber wir müssen heute arbeiten! = But we have to work today!
> Lena, heute ist Sonntag. = Lena, today is Sunday.
< Sonntag? Oh! Es tut mir leid! Dann kannst du noch schlafen. = Sunday? Oh! I'm sorry! Then you can sleep some more.
> Jetzt kann ich nicht mehr schlafen! = Now I can't sleep any more!
r n3 | Es ist acht Uhr. = It's eight o'clock. ; Wir fangen um halb acht an. = We start at half past seven. | Halb vier is = 3:30 / 4:30 / 4:15 | halb looks ahead | halb acht is half of the eighth hour: seven are over, and the eighth is half done. So it is half past seven, never half past eight.
t Es ist halb drei. = It's half past two.
t Der Bus kommt um halb zwei. = The bus is coming at half past one.
t Um drei Uhr essen wir. = We're eating at three o'clock.
t Es ist halb acht. Fangen wir an? = It's half past seven. Shall we start?
q Wie spät ist es? = Acht Uhr / Halb acht / Zwei Uhr
q Muss Tom heute arbeiten? = Nein / Ja / Nur am Tag
+ am = in the, on the (an dem)
s Wie spät ist es jetzt? = What time is it now?
s Du kommst immer zu spät! = You always come too late!
s Wir fangen um acht Uhr an. = We start at eight o'clock.
s In der Nacht ist es sehr kalt. = At night it's very cold.
s Der Tag fängt gut an! = The day is starting well!
+ fängt an = begins
s Es ist noch zu früh. = It's still too early.
s Es ist schon halb eins! = It's already half past twelve!
s Der Bus kommt um acht Uhr. = The bus comes at eight o'clock.
s Um wie viel Uhr fangen wir an? = What time do we start?
s Du bist heute sehr früh da! = You're here very early today!
s Fangen wir an? = Shall we start?
s Er wartet schon seit acht Uhr. = He's been waiting since eight o'clock.
s Es tut mir leid, ich bin zu spät. = I'm sorry, I'm late.
s Ich arbeite bis acht Uhr. = I'm working until eight o'clock.

# 31 | The letter | Herr Krause | m | Herr Krause holds a letter far away from his eyes. Then very close.
w r Brief | | It is related to brief: a short note. So: letter.
w lesen | | It once meant to gather: you gather letters like berries.
w schreiben | | Its English relatives: scribe, script, describe. To write.
w s Wort | alt = old, gut = good |
w lang | ~ |
w verstehen | stehen = stand | You already say “ich verstehe nicht”.
+ da steht = it says (there stands)
+ liest, schreibt = reads, writes
+ Lenas = Lena's
< Tom, können Sie das lesen? = Tom, can you read this?
> Was ist das? Ein Brief? = What is it? A letter?
< Ja, aber ein Wort verstehe ich nicht. = Yes, but there's one word I don't understand.
> Wer schreibt Ihnen? = Who is writing to you?
< Das sage ich nicht. Hier, das Wort ist sehr lang! = I'm not telling. Here, the word is very long!
> Da steht: Schlüsselsuppe! = It says: key soup!
< Schlüsselsuppe? Was ist das? = Key soup? What's that?
> Das ist Lenas Suppe. Da liegt ein Schlüssel im Topf. = That's Lena's soup. There's a key in the pot.
< Oh! Und sie will, dass ich das koche! = Oh! And she wants me to cook that!
> Wer ist “sie”, Herr Krause? = Who is “she”, Herr Krause?
< Guten Abend, Tom! = Good evening, Tom!
r - | Lenas Suppe = Lena's soup ; Annas Freund = Anna's friend ; Omas Haus = Grandma's house | Bruno's bed = Brunos Bett / Bruno Bett / Brunoes Bett | Whose is it? Add an -s | It is the English 's without the apostrophe. It works for names and for family words you use as names: Mutters Auto, Omas Suppe.
t Wo ist Omas Brief? = Where is Grandma's letter?
t Das ist Toms Schlüssel. = That's Tom's key.
t Ich verstehe Bens Brief nicht. = I don't understand Ben's letter.
t Liest du Lenas Brief? = Are you reading Lena's letter?
q Was versteht Herr Krause nicht? = Ein Wort / Den Hund / Alles
q Was steht da? = Schlüsselsuppe / Guten Abend / Annas Freund
s Ich lese den Brief noch einmal. = I'm reading the letter once more.
s Verstehst du das Wort? = Do you understand the word?
s Sie schreibt einen Brief. = She's writing a letter.
s Der Weg ist sehr lang. = The way is very long.
s Kannst du das lesen? = Can you read that?
s Ich verstehe alles! = I understand everything!
s Mia lernt lesen. = Mia is learning to read.
s Der Brief ist von Oma. = The letter is from Grandma.
s Der Winter ist lang und kalt. = The winter is long and cold.
s Schreibst du mir einen Brief? = Will you write me a letter?

# 32 | If it rains | Mia | f | Mia stands at the door in her socks. Dark clouds hang over the house.
w wenn | ~ | One word for both. When it rains, if it rains: wenn.
w regnen | sagen = say, Weg = way | The rain itself is der Regen.
w nass | |
w werden | | to become, to get. English weird once meant fate: what will become of you.
w r Schuh | | It is almost the English shoe, with a sound English has dropped.
w brauchen | |
+ wird, wirst = becomes, become (du)
+ Schuhe = shoes
+ Regen = rain
< Tom, gehen wir in den Wald? = Tom, shall we go to the forest?
> Wenn es nicht regnet, gehen wir. = If it doesn't rain, we'll go.
< Und wenn es regnet? = And if it rains?
> Dann bleiben wir hier, weil du nass wirst. = Then we stay here, because you'll get wet.
< Ich will nass werden! = I want to get wet!
> Und deine Schuhe? Du brauchst Schuhe! = And your shoes? You need shoes!
< Nein! Die Katze hat auch keine Schuhe! = No! The cat has no shoes either!
> Mia, es regnet schon! = Mia, it's already raining!
< Super! Komm, Tom, wir werden nass! = Great! Come on, Tom, we're getting wet!
r w4 | Wenn es nicht regnet, gehen wir. = If it doesn't rain, we'll go. ; Wenn es regnet, bleiben wir hier. = If it rains, we'll stay here. | If you're hungry, we'll eat. = Wenn du Hunger hast, essen wir. / Wenn du Hunger hast, wir essen. / Wenn du hast Hunger, essen wir. | Verb, comma, verb | The whole wenn-part counts as the first thing in the sentence. So the main verb comes right after the comma, in second place as always. Two verbs meet at the comma.
t Wenn du willst, kochen wir. = If you want, we'll cook. | start with wenn
t Wenn es kalt ist, trinke ich Tee. = When it's cold, I drink tea. | start with wenn
t Wenn der Bus kommt, fahren wir. = When the bus comes, we'll go. | start with wenn
t Wenn ich Zeit habe, helfe ich dir. = If I have time, I'll help you. | start with wenn
q Was will Mia? = Nass werden / Hier bleiben / Schuhe kaufen
+ kaufen = to buy
q Wer hat keine Schuhe? = Mia und die Katze / Tom / Anna
s Wenn du müde bist, musst du schlafen. = If you're tired, you have to sleep.
s Meine Schuhe sind nass. = My shoes are wet.
s Morgen regnet es wieder. = It's going to rain again tomorrow.
s Ich brauche einen Kaffee! = I need a coffee!
s Es wird kalt. = It's getting cold.
s Was machst du, wenn es regnet? = What do you do when it rains?
s Sind die Schuhe neu? = Are the shoes new?
s Wir brauchen noch einen Stuhl. = We need one more chair.
s Regnet es noch? = Is it still raining?
s Der Hund ist nass, und er liegt auf dem Bett! = The dog is wet, and he's lying on the bed!
s Wo sind meine Schuhe? = Where are my shoes?
s Unter dem Tisch liegt ein Schuh. = There's a shoe under the table.
s Was brauchst du noch? = What else do you need?
s Wir brauchen Milch und Brot. = We need milk and bread.
s Brauchst du heute das Auto? = Do you need the car today?
s Mein Bruder will Arzt werden. = My brother wants to become a doctor.

# 33 | The present | Anna | f | Paper and string everywhere, and Anna in the middle.
w r Geburtstag | Geburt = birth, Tag = day |
w s Jahr | ja = yes, jung = young | A German j sounds like an English y, and is often written y there.
w s Geschenk | | It belongs to schenken, to give.
w schenken | | To give as a present. Long ago it meant to pour somebody a drink.
w mögen | | It is related to might. Mostly you need: ich mag, du magst.
w jeder | | On its own it means everybody.
+ mag, magst = like (ich, er), like (du)
+ achtzig, Jahre = eighty, years
+ schönes = beautiful (das-words)
+ jeden Tag = every day
+ ihn = him
< Tom! Herr Krause hat heute Geburtstag! = Tom! It's Herr Krause's birthday today!
> Heute? Wie alt wird er? = Today? How old is he going to be?
< Achtzig Jahre! Hast du ein Geschenk für ihn? = Eighty! Do you have a present for him?
> Nein! Was mag er? Er mag nichts! = No! What does he like? He doesn't like anything!
< Doch! Er mag Suppe, und er mag Oma! = Yes, he does! He likes soup, and he likes Grandma!
> Dann schenke ich ihm einen Schlüssel. = Then I'll give him a key.
< Einen Schlüssel? Warum? = A key? Why?
> Er ist für meine Tür. Dann kann er jeden Tag kommen. = It's for my door. Then he can come every day.
< Oh, Tom! Das ist ein schönes Geschenk! = Oh, Tom! That's a beautiful present!
r a2 | ein schönes Geschenk (das) = a lovely present ; ein kleiner Hund (der) = a small dog ; eine alte Stadt (die) = an old town | a big house (das Haus) = ein großes Haus / ein großer Haus / ein große Haus | The last letter of der, die, das moves on | ein doesn't show whether a word is der or das. So the next word does it: der, kleiner. die, kleine. das, kleines. You know these letters already, from er, sie and es.
t Das ist ein großer Hund. = That's a big dog.
t Ist das ein neues Auto? = Is that a new car?
t Das ist eine schöne Stadt. = That's a beautiful city.
t Ein alter Hund schläft hier. = An old dog is sleeping here.
q Wer hat Geburtstag? = Herr Krause / Anna / Oma
q Was schenkt Tom? = Einen Schlüssel / Einen Topf / Ein Buch
+ Buch = book
s Meine Oma hat morgen Geburtstag. = It's my grandma's birthday tomorrow.
s Was schenkst du mir? = What are you giving me?
s Magst du Suppe? = Do you like soup?
s Jeder mag Oma! = Everybody likes Grandma!
s Das Geschenk ist für meine Mutter. = The present is for my mother.
s Das Kind ist drei Jahre alt. = The child is three years old.
s Wenn es regnet, lese ich ein Buch. = When it rains, I read a book.
s Oma schenkt mir ein Buch. = Grandma is giving me a book.
s Was schenken wir Anna? = What shall we give Anna?
s Die Katze mag den Hund nicht. = The cat doesn't like the dog.
s Magst du das Buch? = Do you like the book?
s Das Haus ist achtzig Jahre alt. = The house is eighty years old.
s Das Geschenk liegt unter dem Baum. = The present is under the tree.

# 34 | Who is that? | Ben | m | Herr Krause's birthday. His flat has never been so full.
w kennen | | to know a person or a place. It is the ken in “beyond my ken”.
w p Leute | | There is no word for just one of them.
w r Mann | ~ |
w e Frau | | Also wife, and Mrs in front of a name: Frau Krause.
w r Hut | gut = good, alt = old | It is the English hood, and means hat.
w alle | ~ |
w r Kuchen | machen = make, Milch = milk |
+ heißt = is called
+ viele = many
< Tom, kennst du die Leute hier? = Tom, do you know the people here?
> Nicht alle. Wer ist der Mann da? = Not all of them. Who's that man there?
< Das ist mein Freund. Er fährt den Bus! = That's my friend. He drives the bus!
> Und die Frau mit dem Hut? Weißt du, wie sie heißt? = And the woman with the hat? Do you know what she's called?
< Nein, die Frau kenne ich nicht. = No, I don't know that woman.
> Sie ist sehr klein, und sie isst den Kuchen allein! = She's very small, and she's eating the cake all alone!
< Tom, das ist keine Frau. Das ist Bruno mit einem Hut! = Tom, that isn't a woman. That's Bruno in a hat!
> Bruno! Der Kuchen ist für alle! = Bruno! The cake is for everybody!
r x8 | Kennst du die Leute hier? = Do you know the people here? ; Weißt du, wie sie heißt? = Do you know what she's called? | I know Anna. = Ich kenne Anna. / Ich weiß Anna. / Ich kann Anna. | Two kinds of knowing | You kennst people, places and books: you have met them. You weißt facts: that something is so, or how, or why. And a language you can: Ich kann Deutsch.
t Kennst du meine Schwester? = Do you know my sister?
t Weißt du, wer das ist? = Do you know who that is?
t Ich kenne die Stadt nicht. = I don't know the city.
t Ich weiß, wie der Mann heißt. = I know what the man is called.
q Wer ist die “Frau” mit dem Hut? = Bruno / Oma / Lena
q Für wen ist der Kuchen? = Für alle / Für Bruno / Für die Katze
+ wen = whom
s Kennen Sie meinen Bruder? = Do you know my brother?
s Alle warten schon. = Everybody is waiting already.
s Der Mann trägt einen Hut. = The man is wearing a hat.
s Die Frau da ist meine Mutter. = That woman there is my mother.
s Der Kuchen ist zu süß. = The cake is too sweet.
s Die Leute sind heute sehr laut. = The people are very loud today.
s Der Kuchen ist leider schon weg. = Unfortunately the cake is already gone.
s Die Frau ist jung und sehr stark. = The woman is young and very strong.
s Eins verstehe ich nicht: Wo ist mein Hut? = One thing I don't understand: where is my hat?
s Es ist früh, und alle schlafen noch. = It's early, and everybody is still asleep.
s Es regnet, und mein Hut ist weg! = It's raining, and my hat is gone!
s Warum ist dein Hut nass? = Why is your hat wet?
s Der Hut ist zu groß für meinen Kopf. = The hat is too big for my head.
s Kennst du den Weg? = Do you know the way?
s Der Mann mit dem Hut ist mein Vater. = The man with the hat is my father.

# 35 | Bruno is gone | Anna | f | Evening. The lead is on its hook, but there is no dog.
w weg | | English away is the same idea: on way.
w überall | über = over, all = all | all over: everywhere.
w rufen | |
w fragen | |
w niemand | nie = never, Mann = man | never a man: nobody.
w e Straße | groß = great, süß = sweet |
w zusammen | zu = to, -samm- = same | to the same place: together.
< Tom! Bruno ist weg! = Tom! Bruno is gone!
> Weg? Liegt er nicht unter dem Bett? = Gone? Isn't he under the bed?
< Nein! Ich suche ihn überall. Niemand weiß, wo er ist! = No! I'm looking for him everywhere. Nobody knows where he is!
> Hast du Herrn Krause schon gefragt? = Have you asked Herr Krause yet?
+ Herrn Krause = Herr Krause (when something happens to him)
+ gefragt = asked
< Er ist auch weg! Und Bruno kommt nicht, wenn ich rufe! = He's gone too! And Bruno doesn't come when I call!
> Komm, wir suchen zusammen auf der Straße. = Come on, we'll look in the street together.
< Bruno! Bruno! = Bruno! Bruno!
> Anna, warte! Da im Schnee liegt sein Hut! = Anna, wait! His hat is lying there in the snow!
< Ja! Und der Weg geht in den Wald! = Yes! And the path goes into the forest!
r w12 | Niemand weiß, wo er ist. = Nobody knows where he is. ; Weißt du, wie sie heißt? = Do you know what she's called? | I know where the dog is. = Ich weiß, wo der Hund ist. / Ich weiß, wo ist der Hund. / Ich weiß, wo der ist Hund. | A question inside a sentence: verb last | Wo ist er? is a real question. After ich weiß it is only a part of the sentence, and like after weil the verb goes to the end: wo er ist. English does nearly the same: where he is.
t Weißt du, wo mein Schuh ist? = Do you know where my shoe is?
t Ich weiß nicht, wer da ruft. = I don't know who is calling there.
t Niemand weiß, warum sie nicht kommt. = Nobody knows why she isn't coming.
t Fragst du ihn, wie alt er ist? = Will you ask him how old he is?
q Wer ist weg? = Bruno und Herr Krause / Nur die Katze / Anna und Tom
q Was liegt im Schnee? = Ein Hut / Ein Schuh / Der Schlüssel
s Mein Schlüssel ist weg! = My key is gone!
s Überall liegt Schnee. = There's snow everywhere.
s Wer ruft da? = Who's calling there?
s Wir fragen die Frau auf der Straße. = We'll ask the woman in the street.
s Heute kochen wir zusammen. = Today we're cooking together.
s Ich weiß nicht, wo mein Hut ist. = I don't know where my hat is.
s Niemand versteht mich! = Nobody understands me!
s Auf der Straße sind viele Leute. = There are a lot of people in the street.
s Zusammen sind wir stark! = Together we are strong!
s Wir fahren zusammen in die Stadt. = We're going into town together.
s Hast du noch Fragen? = Do you have any more questions?
s Wir lernen zusammen Deutsch. = We're learning German together.
s Guten Abend, alle zusammen! = Good evening, everybody!
s Die Frage ist sehr schwer. = The question is very hard.
s Oma ruft, weil die Suppe fertig ist. = Grandma is calling because the soup is ready.
s Das Kind spielt auf der Straße. = The child is playing in the street.

# 36 | A light in the forest | Anna | f | The forest at night. The snow creaks under your shoes.
w dunkel | |
w e Angst | ~ | You don't are afraid, you have fear.
w s Licht | Nacht = night, lachen = laugh |
w hören | |
w hinter | | English has it in hinterland, the land behind the coast.
w endlich | Ende = end, -lich = -ly | end-ly: at last.
w etwas | was = what | some-what: something.
+ Omas Haus = Grandma's house
< Es ist so dunkel! Hast du auch Angst? = It's so dark! Are you afraid too?
> Nein. Doch, ein bisschen. = No. Well, yes, a little.
< Warte! Ich höre etwas hinter dem Baum! = Wait! I can hear something behind the tree!
> Bruno? Bist du das? = Bruno? Is that you?
< Nein, da ist nichts. Aber ich sehe ein Licht! = No, there's nothing there. But I can see a light!
> Das ist Omas Haus! Komm schnell! = That's Grandma's house! Come quickly!
< Oma! Ist Bruno hier? = Grandma! Is Bruno here?
> Ja! Er sitzt da, und Herr Krause gibt ihm Suppe! = Yes! He's sitting there, and Herr Krause is giving him soup!
+ gibt = gives
< Endlich! Aber warum ist Herr Krause hier? = At last! But why is Herr Krause here?
r ghch | das Licht: light ; die Nacht: night | acht = eight / each / ache | English gh is German ch | The gh in light and night was once a real sound, the same one as in Licht. English stopped saying it and only kept the letters. German still says it.
t In der Nacht habe ich Angst. = At night I'm afraid.
t Siehst du das Licht im Wald? = Can you see the light in the forest?
t Ich höre etwas hinter der Tür. = I can hear something behind the door.
t Um acht Uhr ist es schon Nacht. = At eight o'clock it's already night.
q Wo ist Bruno? = In Omas Haus / Hinter dem Baum / Auf der Straße
q Was sieht Anna im Wald? = Ein Licht / Eine Katze / Einen Mann
s Hörst du etwas? = Can you hear something?
s Im Wald ist es dunkel. = It's dark in the forest.
s Der Hund sitzt hinter der Tür. = The dog is sitting behind the door.
s Ich habe keine Angst! = I'm not afraid!
s Endlich ist die Suppe fertig! = At last the soup is ready!
s Willst du etwas trinken? = Do you want something to drink?
s In der Küche ist noch Licht. = The light is still on in the kitchen.
s Draußen ist es schon dunkel. = It's already dark outside.
s Das Licht ist an, aber niemand ist da. = The light is on, but nobody is there.
s Ich sehe Licht unter der Tür. = I can see light under the door.
s Hinter dem Haus steht ein Baum. = There's a tree behind the house.
s Das Auto steht hinter dem Haus. = The car is behind the house.
s Wer steht da hinter dir? = Who is standing there behind you?
s Es wird schon dunkel. = It's getting dark already.
s Endlich bist du da! = You're here at last!

# 37 | The girl with the dog | Oma | f | Midnight in Oma's kitchen. You have a few questions.
w früher | früh = early, -er = more | earlier: in the old days.
w r Junge | jung = young | a young one: boy.
w s Mädchen | Mädel = maid, -chen = little | A little maid: girl.
w s Dorf | | English has it as -thorpe in names like Scunthorpe.
w nie | |
w leise | |
w seit | | since, for: something that began then and still goes on.
+ war, hatte = was, had
+ Jahren = years (after seit)
+ siebzig = seventy
> Oma, kennen Sie Herrn Krause schon lange? = Oma, have you known Herr Krause for long?
< Ja, seit siebzig Jahren! Früher war er ein Junge im Dorf. = Yes, for seventy years! In the old days he was a boy in the village.
> Und Sie? = And you?
< Ich war das Mädchen mit dem Hund. = I was the girl with the dog.
> War er früher auch so laut? = Was he so loud in the old days too?
< Nein, nie! Er war sehr leise. = No, never! He was very quiet.
> Hatte Ihr Hund auch immer Hunger? = Was your dog always hungry too?
+ Ihr = your (to a stranger)
< Ja! Er war klein, und er hatte immer Hunger. Und jetzt ist es spät! = Yes! He was small, and he was always hungry. And now it's late!
r t6 | Er war ein Junge. = He was a boy. ; Der Hund hatte immer Hunger. = The dog was always hungry. | I was tired. = Ich war müde. / Ich bin müde. / Ich hatte müde. | war and hatte: was and had | The two past words you need most. ich and er are twins again: ich war, er war, ich hatte, er hatte. In war you can hear the English were.
t Warst du krank? = Were you ill?
t Ich hatte keine Zeit. = I had no time.
t Das Wasser war sehr kalt. = The water was very cold.
t Der Junge hatte früher einen Hund. = The boy used to have a dog. | use früher
q Wer war das Mädchen mit dem Hund? = Oma / Anna / Mia
q Wie war Herr Krause früher? = Leise / Laut / Müde
s Früher hatten wir eine Katze. = We used to have a cat.
+ hatten, warst = had (wir), were (du)
s Wo warst du? = Where were you?
s Das Mädchen ist sehr leise. = The girl is very quiet.
s Der Junge hat nie Zeit. = The boy never has time.
s Ich wohne seit drei Jahren hier. = I've been living here for three years.
s Das Dorf war früher sehr klein. = The village used to be very small.
s Es war dunkel, und ich hatte Angst. = It was dark, and I was afraid.
s Herr Krause liebt Oma seit siebzig Jahren. = Herr Krause has loved Grandma for seventy years.
s Herr Krause war auch einmal jung. = Herr Krause was young once too.
s Die Leute im Dorf kennen Oma. = The people in the village know Grandma.
s Früher war hier ein Wald. = There used to be a forest here.
s Früher hatte ich keinen Hund. = I didn't use to have a dog.
s Der Junge sucht seinen Schuh. = The boy is looking for his shoe.
s Der Junge hat Angst. = The boy is afraid.
s Es war einmal ein Junge. = Once upon a time there was a boy.
s Ich war einmal in England. = I was in England once.
s Er ist nie da, wenn ich ihn brauche. = He's never there when I need him.

# 38 | Herr Krause dances | Lena | f | Monday. Lena wants to know everything.
w gestern | Garten = garden, Weg = way | yesterday, without the day.
w tanzen | trinken = drink, Tag = day |
w e Musik | ~ |
w bei | | It is the English by: near, or at somebody's home.
w lachen | Nacht = night, Licht = light |
w kaufen | | Its English relative is cheap, which once meant a good buy.
+ gemacht, gearbeitet, gekauft = done, worked, bought
+ getanzt, gelacht, gesucht = danced, laughed, looked for
< Tom! Was hast du gestern gemacht? = Tom! What did you do yesterday?
> Ich habe Brot gekauft, und dann habe ich Bruno gesucht. = I bought bread, and then I looked for Bruno.
< Schon wieder? Wo war er? = Again? Where was he?
> Er war bei Oma. Und Herr Krause hat getanzt! = He was at Grandma's. And Herr Krause danced!
< Herr Krause? Getanzt? Mit Oma? = Herr Krause? Danced? With Grandma?
> Ja! Die Musik war laut, und sie hat viel gelacht. = Yes! The music was loud, and she laughed a lot.
< Und was hast du dann gemacht? = And what did you do then?
> Ich habe auch getanzt, mit Anna! = I danced too, with Anna!
r t1 | machen: Was hast du gemacht? = to do: What did you do? ; tanzen: Er hat getanzt. = to dance: He danced. | spielen: Ich habe ___. = gespielt / gespielen / spielgt | habe + ge-…-t: how you talk about yesterday | It looks like English I have danced, but it is also the normal way to say I danced. ge- goes in front, -t at the end, and the word waits at the end of the sentence.
t Wir haben lange gewartet. = We waited for a long time.
t Was hast du gestern gekocht? = What did you cook yesterday?
t Ich habe meinen Hut gesucht. = I was looking for my hat.
t Das Kind hat draußen gespielt. = The child was playing outside.
q Wo war Bruno gestern? = Bei Oma / Bei Lena / In der Stadt
q Wer hat gelacht? = Oma / Lena / Herr Krause
s Gestern haben wir getanzt. = We danced yesterday.
s Ich habe Brot und Milch gekauft. = I bought bread and milk.
s Warum lachst du? = Why are you laughing?
s Die Musik ist zu laut! = The music is too loud!
s Ich wohne bei meiner Oma. = I live at my grandma's.
+ meiner = my (die-words after mit, bei, in)
s Was hast du gesagt? = What did you say?
+ gesagt = said
s Überall im Haus ist Musik. = There's music everywhere in the house.
s Ich habe dich überall gesucht! = I've looked for you everywhere!
s Seit gestern bin ich krank. = I've been ill since yesterday.
s Warum lachen alle? = Why is everybody laughing?
s Oma lacht, wenn Bruno tanzt. = Grandma laughs when Bruno dances.
s Ich habe einen Kuchen gemacht. = I made a cake.
s Gestern war ich krank. = Yesterday I was ill.
s Er hört Musik und liest ein Buch. = He's listening to music and reading a book.
s Ich war gestern bei Lena. = I was at Lena's yesterday.

# 39 | Three questions | Mia | f | Mia has a pencil behind her ear and looks very serious.
w e Frage | | It belongs to fragen.
w e Antwort | Ant- = against, Wort = word | the word that comes back: answer.
w wann | dann = then | when, in questions.
w nach Hause gehen | nach = to, Haus = house |
w e Polizei | ~ |
w r Zug | | It comes from ziehen, to pull, and is the English tug.
+ Fragen = questions
+ gefahren, gekommen, gelaufen, gegangen = gone (by train), come, walked, gone
+ gegessen = eaten
< Ich habe drei Fragen. Wo warst du gestern? = I have three questions. Where were you yesterday?
> Ich bin mit dem Zug in die Stadt gefahren. = I went into town by train.
< Wann bist du nach Hause gekommen? = When did you come home?
> Sehr spät. Ich bin durch den Wald gelaufen. = Very late. I walked through the forest.
< Durch den Wald? Warum? = Through the forest? Why?
> Weil der Zug schon weg war. Und ich habe nichts gegessen! = Because the train had already gone. And I didn't eat anything!

< Hm. Das ist eine gute Antwort. = Hm. That's a good answer.
+ gute = good (die-words)
> Warum fragst du, Mia? = Why are you asking, Mia?
< Ich bin jetzt bei der Polizei! = I'm with the police now!
r t4 | Ich bin in die Stadt gefahren. = I went into town. ; Ich habe nichts gegessen. = I didn't eat anything. | I came late. = Ich bin spät gekommen. / Ich habe spät gekommen. / Ich war spät gekommen. | Going somewhere takes bin, not habe | When the verb takes you from one place to another, the helper is sein: ich bin gefahren, gegangen, gekommen. Old English did it as well: “The Lord is come.”
t Wann bist du gekommen? = When did you come?
t Wir sind mit dem Bus gefahren. = We went by bus.
t Wir haben Kuchen gegessen. = We ate cake.
t Er ist allein nach Hause gegangen. = He went home alone.
q Wann ist Tom nach Hause gekommen? = Sehr spät / Sehr früh / Nie
q Wer ist jetzt bei der Polizei? = Mia / Tom / Anna
+ ruf! = call!
s Ich habe eine Frage. = I have a question.
s Wann kommt der Zug? = When is the train coming?
s Ich weiß die Antwort nicht. = I don't know the answer.
s Wir sind nach Hause gegangen. = We went home.
s Ruf die Polizei! = Call the police!
s Anna ist mit dem Zug gefahren. = Anna went by train.
s Entschuldigung, wann kommt der Zug? = Excuse me, when is the train coming?
s Wer hat meinen Apfel gegessen? = Who has eaten my apple?
s Der Zug fährt sehr weit. = The train goes a very long way.
s Um zwei Uhr gehe ich nach Hause. = I'm going home at two o'clock.
s Wann fängt die Musik an? = When does the music start?
s Viele Leute fahren mit dem Zug. = A lot of people go by train.
s Niemand ist zu Hause. = Nobody is at home.
s Seit wann lernst du Deutsch? = Since when have you been learning German?
s Das ist eine gute Frage! = That's a good question!
s Niemand weiß die Antwort. = Nobody knows the answer.
s Die Antwort steht im Buch. = The answer is in the book.
s Die Polizei war gestern im Haus. = The police were in the house yesterday.
s Wir nehmen den Zug. = We're taking the train.
s Wann hört der Regen auf? = When will the rain stop?
s Es ist schon spät. Gute Nacht! = It's late already. Good night!
s Wir bleiben heute zu Hause. = We're staying at home today.
s Wann hast du Geburtstag? = When is your birthday?
s Wir müssen jetzt nach Hause gehen. = We have to go home now.

# 40 | Who ate the cheese? | Herr Krause | m | Herr Krause's kitchen. There is an empty plate on the table.
w jemand | je = ever, Mann = man | any man: somebody.
w r Käse | Kinn = chin, Kirche = church | A German k before e and i is often an English ch.
w s Haar | ~ |
w kurz | | It is the English curt.
w schwarz | | An old relative of swarthy.
w braun | ~ |
+ getrunken, genommen, gefunden, gesehen = drunk, taken, found, seen
< Jemand hat meinen Käse gegessen! = Somebody has eaten my cheese!
> Ich habe ihn nicht genommen! = I didn't take it!
< Und jemand hat meine Milch getrunken! = And somebody has drunk my milk!
> Haben Sie etwas gesehen? = Did you see anything?
< Nein, aber ich habe ein Haar gefunden! = No, but I've found a hair!
> Ist es lang oder kurz? = Is it long or short?
< Es ist kurz und schwarz. = It's short and black.
> Dann war ich es nicht. Mein Haar ist braun! = Then it wasn't me. My hair is brown!
< Schwarz ist nur die Katze! = Only the cat is black!
r s3 | trinken: getrunken = drink: drunk ; finden: gefunden = find: found | singen: Ich habe ___. = gesungen / gesingt / gesangen | drink, drunk: trinken, getrunken | The oldest verbs change their vowel instead of adding -t, and they do it in both languages: sing, sang, sung is singen, sang, gesungen. They end in -en: gegessen, genommen, gesehen.
t Wir haben den Zug genommen. = We took the train.
t Ich habe Anna nicht gesehen. = I haven't seen Anna.
t Hast du mein Geld gefunden? = Have you found my money?
t Jemand hat meinen Kaffee getrunken! = Somebody has drunk my coffee!
q Wer hat den Käse gegessen? = Die Katze / Oma / Tom
q Wie ist das Haar? = Kurz und schwarz / Lang und braun / Lang und schwarz
s Ist da jemand? = Is anybody there?
s Ist dein Haar braun oder schwarz? = Is your hair brown or black?
s Ich trinke den Kaffee schwarz. = I drink my coffee black.
s Der Brief ist sehr kurz. = The letter is very short.
s Ich habe den Schlüssel gefunden! = I've found the key!
s Wer hat mein Wasser getrunken? = Who has drunk my water?
s Käse ist besser als Kuchen. = Cheese is better than cake.
s Mia hat meinen Schuh gefunden. = Mia has found my shoe.
s Magst du Käse? = Do you like cheese?
s Niemand hat die Katze gesehen. = Nobody has seen the cat.
s Hat jemand meinen Hut gesehen? = Has anybody seen my hat?
s Kann mir jemand helfen? = Can anybody help me?
s Ich nehme Brot mit Käse. = I'll have bread with cheese.
s Dein Haar ist sehr schön. = Your hair is very beautiful.
s In der Suppe ist ein Haar! = There's a hair in the soup!
s Hast du kurz Zeit? = Do you have a minute?
s Der Weg ist nur kurz. = It's only a short way.
s Meine Schuhe sind schwarz. = My shoes are black.
s Der Hund ist klein und braun. = The dog is small and brown.
s Sein Haar ist schon weiß. = His hair is white already.

# 41 | Once upon a time | Oma | f | Snow outside, a fire inside. Everybody sits on the floor, even Herr Krause.
w erzählen | | It is the English tell. Both once meant to count things up.
w e Geschichte | | It comes from geschehen, to happen: what happened.
w s Märchen | Mär = old tale, -chen = little | A little tale: fairy tale.
w einmal | ein = one, Mal = time | one time: once.
w arm | | The arm on your body has the same name, but that is chance.
w ohne | |
+ es war einmal = once upon a time there was
+ euch = you all, to you all
+ geschlafen = slept
+ einem Baum = a tree (after unter)
< Kommt alle! Ich erzähle euch eine Geschichte. = Come, everybody! I'll tell you a story.
> Ist es ein Märchen? = Is it a fairy tale?
< Ja. Es war einmal ein Mädchen. Es war arm und allein. = Yes. Once upon a time there was a girl. She was poor and alone.
> Hatte es keine Mutter? = Didn't she have a mother?
< Nein, es war ohne Mutter und ohne Vater. Es hatte nur ein Brot. = No, she was without a mother and without a father. She only had a loaf of bread.
> Und wo hat es geschlafen? = And where did she sleep?
< Im Wald, unter einem Baum. = In the forest, under a tree.
> Im Winter? Das glaube ich nicht! = In winter? I don't believe that!
< Tom! Willst du das Märchen hören oder nicht? = Tom! Do you want to hear the tale or not?
> Doch! Erzählen Sie! = I do! Tell it!
r g1 | das Mädchen, das Märchen, das Brötchen = the girl, the fairy tale, the bread roll ; Es war einmal ein Mädchen. Es war arm. = Once upon a time there was a girl. She was poor. | little cat = das Kätzchen / die Kätzchen / der Kätzchen | -chen makes it small, and das | The ending decides, not the meaning. So a girl is das and es in German, simply because Mädchen is a “little maid”. Every word with -chen is das.
t Das Kätzchen ist so süß! = The little cat is so sweet! | little cat: one word
t Siehst du das Häuschen im Wald? = Can you see the little house in the forest? | little house: one word
t Das Mädchen hat ein Brötchen. = The girl has a roll.
t Ein Hündchen sitzt unter dem Baum. = A little dog is sitting under the tree. | little dog: one word
q Wie war das Mädchen? = Arm und allein / Alt und müde / Klein und laut
q Wo hat es geschlafen? = Im Wald / Bei Oma / Auf der Straße
s Kennst du das Märchen? = Do you know the fairy tale?
s Erzähl mir alles! = Tell me everything!
+ erzähl! = tell!
s Ich trinke Kaffee ohne Milch. = I drink coffee without milk.
s Die Geschichte ist sehr lang. = The story is very long.
s Der Mann war arm und allein. = The man was poor and alone.
s Können wir das noch einmal hören? = Can we hear that once more?
s Oma liebt Märchen. = Grandma loves fairy tales.
s Die Geschichte fängt gut an. = The story starts well.
s Erzählst du mir eine Geschichte? = Will you tell me a story?
s Oma hat mir alles erzählt. = Grandma has told me everything.
s Mia will ein Märchen hören. = Mia wants to hear a fairy tale.
s Ist das Märchen schon fertig? = Is the fairy tale finished already?
s Das Dorf war sehr arm. = The village was very poor.
s Ohne Geld kann ich nichts kaufen. = Without money I can't buy anything.
s Guten Morgen! Hast du gut geschlafen? = Good morning! Did you sleep well?

# 42 | The stars | Oma | f | The fire is low. Nobody wants to go to bed.
w r Himmel | | A relative of heaven, and also simply the sky.
w r Stern | ~ |
w fallen | ~ |
w s Kleid | | It is the English cloth.
w plötzlich | | It comes from Plotz, an old word for a thud.
w reich | ~ |
+ kam, gab, fielen = came, gave, fell
+ Sterne = stars
+ vom = from the (von dem)
+ gegeben = given
< Da kam ein Mann. Er war alt und hatte Hunger. = Then a man came. He was old and hungry.
> Hat das Mädchen ihm Brot gegeben? = Did the girl give him bread?
< Ja, alles! Und dann kam ein Kind ohne Kleid. = Yes, all of it! And then came a child without a dress.
> Nein! Das Mädchen gab ihm sein Kleid? = No! The girl gave it her dress?
< Ja. Jetzt hatte das Mädchen nichts mehr. Und es war Nacht. = Yes. Now the girl had nothing left. And it was night.
> Und dann? = And then?
< Plötzlich fielen die Sterne vom Himmel! = Suddenly the stars fell from the sky!
> Die Sterne? Auf den Kopf? = The stars? On her head?
< Ja, und jeder Stern war aus Geld! = Yes, and every star was made of money!
> Dann war das Mädchen reich! Und wann fallen die Sterne wieder? = Then the girl was rich! And when are the stars falling again?
r t9 | kommen: Da kam ein Mann. = come: Then a man came. ; geben: Das Mädchen gab ihm das Kleid. = give: The girl gave him the dress. | Then a dog came. = Dann kam ein Hund. / Dann kommte ein Hund. / Dann gekommen ein Hund. | Stories use one short word | When you chat, you say ist gekommen. A story says kam, just like English came. Your old friends war and hatte are such words too, and so are gab (gave) and fielen (fell).
t Plötzlich kam der Bus. = Suddenly the bus came. | tell it as a story
t Er gab mir einen Brief. = He gave me a letter. | tell it as a story
t Ein Stern fiel vom Himmel. = A star fell from the sky. | tell it as a story
t Dann kam meine Mutter nach Hause. = Then my mother came home. | tell it as a story
q Was gab das Mädchen dem Kind? = Das Kleid / Das Brot / Den Stern
q Was war am Himmel? = Die Sterne / Das Kleid / Der Hund
s Der Himmel ist dunkel. = The sky is dark.
s Ich sehe einen Stern. = I can see a star.
s Das Kleid ist schön, aber zu lang. = The dress is beautiful, but too long.
s Plötzlich war alles dunkel. = Suddenly everything was dark.
+ fällt = falls
s Im Winter fällt viel Schnee. = In winter a lot of snow falls.
s Er ist reich, aber er ist allein. = He's rich, but he's alone.
s Plötzlich kam ein Hund. = Suddenly a dog came.
s Ist dein Kleid neu? = Is your dress new?
s Das Kleid ist schön! Was kostet das? = The dress is beautiful! How much is it?
s Das Kleid ist zu kurz. = The dress is too short.
s Ist das Kleid braun oder schwarz? = Is the dress brown or black?
s Am Himmel sind heute keine Sterne. = There are no stars in the sky today.
s Der Himmel ist dunkel, und es regnet. = The sky is dark, and it's raining.
s Siehst du den Stern da? = Can you see that star there?
s Bruno fällt in den Schnee. = Bruno falls into the snow.
s Die Äpfel fallen vom Baum. = The apples are falling from the tree.
s Plötzlich war das Licht weg. = Suddenly the light was gone.
s Plötzlich regnet es. = Suddenly it's raining.
s Wenn ich reich bin, kaufe ich ein Haus. = When I'm rich, I'll buy a house.

# 43 | House rules | Herr Krause | m | A new sign hangs in the hall. Somebody has used a ruler.
w man | r Mann = man | one, people. It isn't der Mann, it is anybody.
w dürfen | | to be allowed to: ich darf, du darfst.
w sollen | wollen = will | It is the English shall.
w vor | | It is the English fore, as in before: in front of.
w natürlich | -lich = -ly | natural-ly: of course.
w genau | |
+ darf, darfst, soll = may, may (du), should
+ anmachen, an = to turn on, on
< Lesen Sie das, Tom! = Read this, Tom!
> “Man darf hier nicht laut sein.” = “You mustn't be loud here.”
< Genau. Und man soll die Tür zumachen. = Exactly. And you should shut the door.
> Darf man hier tanzen? = Are you allowed to dance here?
< Tanzen? Natürlich nicht! = Dance? Of course not!
> Aber Sie tanzen jeden Tag mit Oma! = But you dance with Grandma every day!
< Ja. Aber wir tanzen sehr leise! = Yes. But we dance very quietly!
> Und wer steht da vor der Tür? = And who's that standing at the door?
< Oma! Tom, machen Sie die Musik an! = Grandma! Tom, turn the music on!
r v4 | Man darf hier nicht laut sein. = You mustn't be loud here. ; Man soll die Tür zumachen. = You're supposed to shut the door. | You're not allowed to sleep here. = Hier darf man nicht schlafen. / Hier darft man nicht schlafen. / Hier man darf nicht schlafen. | man means everybody and nobody | man is the “one” in “one doesn't do that”, but in German it is quite normal. It takes the er-form: man darf, man soll, man sagt.
t Man muss leise sein. = You have to be quiet. | use man
t Darf man hier spielen? = Are you allowed to play here? | use man
t Was kann man da machen? = What can you do there? | use man
t Du darfst heute lange lesen. = You may read for a long time today.
q Was darf man hier nicht? = Laut sein / Lesen / Warten
q Wer tanzt jeden Tag? = Herr Krause und Oma / Tom und Bruno / Niemand
s Darf ich das Fenster aufmachen? = May I open the window?
s Was soll ich machen? = What should I do?
s Das sagt man nicht. = You don't say that.
s Natürlich helfe ich dir! = Of course I'll help you!
s Vor dem Haus steht ein Baum. = There's a tree in front of the house.
s Genau, so macht man das! = Exactly, that's how you do it!
s Kannst du das Licht anmachen? = Can you turn on the light?
s Soll ich die Polizei rufen? = Should I call the police?
s Jemand steht vor der Tür. = Somebody is standing at the door.
s Darf ich etwas fragen? = May I ask something?
s Dürfen Hunde in den Bus? = Are dogs allowed on the bus?
s Mia darf heute lange spielen. = Mia is allowed to play for a long time today.
s Soll ich dir helfen? = Shall I help you?
s Wann sollen wir kommen? = When should we come?
s Das Auto steht vor dem Haus. = The car is in front of the house.
s Ich warte vor der Tür. = I'm waiting in front of the door.
s Hast du Angst vor dem Hund? = Are you afraid of the dog?
s Natürlich habe ich Hunger! = Of course I'm hungry!
s Natürlich darfst du kommen. = Of course you may come.
s Genau, das ist mein Hut! = Exactly, that's my hat!
s Es ist genau acht Uhr. = It's exactly eight o'clock.
s Wo kann man hier Brot kaufen? = Where can you buy bread here?

# 44 | A thin old book | Herr Krause | m | A thin old book lies next to the soup. Herr Krause turns the pages very carefully.
w s Buch | machen = make, Kuchen = cake |
w r Mensch | | English borrowed it from Yiddish: a real mensch.
w denken | danke = thank, dann = then |
w r Boden | | It is the English bottom: ground, floor.
w denn | dann = then | then, but as a reason: because.
w fest | | It is the English fast in “hold fast”: firm.
+ Bäume, Menschen = trees, people
+ Kafka = a writer from Prague
> Was lesen Sie da? = What are you reading there?
< Ein Buch von Kafka. Hören Sie: Wir sind wie Bäume im Schnee. = A book by Kafka. Listen: We are like trees in the snow.
> Menschen sind wie Bäume? Das verstehe ich nicht. = People are like trees? I don't understand that.
< Man denkt: Sie liegen nur auf dem Boden, und man kann sie tragen. = You think: they are only lying on the ground, and you can carry them.
> Und? Kann man sie tragen? = And? Can you carry them?
< Nein, denn sie sind fest. = No, because they are fixed firmly.
> Dann sind wir alle stark? = Then we are all strong?
< Vielleicht. Vielleicht denkt man das auch nur. = Maybe. Or maybe you only think so.
> Kann man Kafka verstehen? = Can one understand Kafka?
< Nie ganz! = Never completely!
+ ganz = completely
r w10 | Man kann sie nicht tragen, denn sie sind fest. = You can't carry them, because they're fixed firmly. ; Man kann sie nicht tragen, weil sie fest sind. = The same, said with weil. | because he's hungry = denn er hat Hunger / denn er Hunger hat / denn hat er Hunger | denn leaves the verb in peace | weil and denn both mean because. weil sends the verb to the end, denn changes nothing. und, aber and oder are just as easy-going. You meet denn more in books.
t Wir warten, denn es regnet. = We're waiting because it's raining. | use denn
t Ich bleibe hier, denn ich bin müde. = I'm staying here because I'm tired. | use denn
t Sie kauft nichts, denn sie hat kein Geld. = She isn't buying anything because she has no money. | use denn
t Sie kauft nichts, weil sie kein Geld hat. = She isn't buying anything because she has no money. | use weil
q Was liest Herr Krause? = Ein Buch / Einen Brief / Nichts
q Wo liegen die Bäume? = Im Schnee / Auf dem Tisch / Im Bett
s Das Buch liegt auf dem Boden. = The book is lying on the floor.
s Was denkst du? = What do you think?
s Ich esse nichts, denn ich bin krank. = I'm not eating anything, because I'm ill.
s Kein Mensch weiß das. = Nobody knows that.
s Die Tür ist fest zu. = The door is shut tight.
s Er denkt, dass ich schlafe. = He thinks I'm asleep.
s Der Boden ist noch nass. = The floor is still wet.
s Der Käse liegt auf dem Boden! = The cheese is on the floor!
s Der Himmel ist ganz schwarz. = The sky is completely black.
s Jeder Mensch braucht Zeit. = Every human being needs time.
s Kein Mensch mag das. = Nobody likes that.
s Ich denke, dass es heute noch regnet. = I think it will rain today.
s Denkst du, dass sie kommt? = Do you think she's coming?
s Der Hund schläft auf dem Boden. = The dog is sleeping on the floor.
s Der Boden ist sehr kalt. = The floor is very cold.
s Ich bleibe zu Hause, denn es regnet. = I'm staying at home, because it's raining.
s Wir müssen warten, denn der Bus ist weg. = We have to wait, because the bus has gone.
s Alle lachen, denn Bruno hat einen Hut. = Everybody is laughing, because Bruno has a hat.
s Das Kind schläft fest. = The child is fast asleep.
s Ich bin ganz allein. = I'm all alone.
s Ich verstehe dich ganz gut. = I understand you quite well.

# 45 | The forgotten birthday | Anna | f | Anna walks past you on the stairs. She doesn't say hello.
w vergessen | besser = better, essen = eat |
w traurig | trinken = drink, -ig = -y | It is the English dreary: sad.
w falsch | ~ | false: wrong.
w richtig | Licht = light, Nacht = night |
w böse | | angry, and in fairy tales: evil.
w schlecht | | It is the English slight, and once meant simple. Today: bad.
+ wollte, konnte, musste = wanted to, could, had to
+ schlechter = bad (der-words)
> Anna, bist du böse? = Anna, are you angry?
< Ja! Du hast gestern meinen Geburtstag vergessen! = Yes! You forgot my birthday yesterday!
> Oh nein! Das war falsch von mir. Es tut mir leid! = Oh no! That was wrong of me. I'm sorry!
< Ich war sehr traurig. Es war ein schlechter Tag. = I was very sad. It was a bad day.
> Ich wollte kommen, aber ich konnte nicht. = I wanted to come, but I couldn't.
< Und warum nicht? = And why not?
> Ich musste noch dein Geschenk machen. Es war nicht fertig! = I still had to make your present. It wasn't ready!
< Ein Geschenk? Für mich? Was ist es? = A present? For me? What is it?
> Eine Geschichte. Ich habe sie auf Deutsch geschrieben. = A story. I wrote it in German.
+ auf Deutsch geschrieben = written in German
< Oh, Tom! Und jedes Wort ist richtig! = Oh, Tom! And every word is right!
+ jedes = every (das-words)
r t6 | ich will: Ich wollte kommen. = I want: I wanted to come. ; ich kann: Ich konnte nicht. = I can: I couldn't. | I had to wait. = Ich musste warten. / Ich muss warten. / Ich musst warten. | -te is the English -ed | wollte, konnte, musste, durfte, sollte: add -te and take the dots away. These short words are used in everyday talk too, not only in stories.
t Er musste gestern arbeiten. = He had to work yesterday.
t Sie wollte nach Hause gehen. = She wanted to go home.
t Ich konnte dich nicht hören. = I couldn't hear you.
t Wir mussten lange warten. = We had to wait for a long time.
q Was hat Tom vergessen? = Den Geburtstag / Den Schlüssel / Das Geld
q Was schenkt Tom? = Eine Geschichte / Ein Kleid / Einen Kuchen
s Ich habe mein Geld vergessen! = I've forgotten my money!
s Warum bist du traurig? = Why are you sad?
s Ist das richtig oder falsch? = Is that right or wrong?
s Die Suppe war nicht schlecht. = The soup wasn't bad.
s Ich wollte nur helfen. = I only wanted to help.
s Er konnte nicht schlafen. = He couldn't sleep.
s Bist du noch böse? = Are you still angry?
s Deine Antwort ist richtig. = Your answer is right.
s Die Frau ist reich, aber traurig. = The woman is rich, but sad.
s Ich habe das Wort vergessen. = I've forgotten the word.
s Hast du mich vergessen? = Have you forgotten me?
s Die Geschichte ist sehr traurig. = The story is very sad.
s Ich bin traurig, weil du gehst. = I'm sad because you're leaving.
s Habe ich etwas falsch gemacht? = Have I done something wrong?
s Nein, das ist falsch. = No, that's wrong.
s Das hast du richtig gemacht! = You did that right!
s Der Hund ist laut, aber nicht böse. = The dog is loud, but not angry.
s Bist du böse, weil ich zu spät bin? = Are you angry because I'm late?
s Mir ist schlecht. = I feel sick.
s Ich habe schlecht geschlafen. = I slept badly.
s Jedes Mal isst er mein Brot! = Every time he eats my bread!

# 46 | The big question | Herr Krause | m | Herr Krause wears a tie. He has walked past your door eleven times.
w heiraten | |
w s Herz | zwei = two, zehn = ten |
w e Hand | ~ |
w s Leben | lieben = love, geben = give |
w ob | | It is the English if, but only where you could also say whether.
w glücklich | Glück = luck, -lich = -ly | Glück is both luck and happiness.
+ ihre = her
+ nein sagt = says no
< Tom, Sie müssen mir helfen! = Tom, you have to help me!
> Was haben Sie? Sind Sie krank? = What's the matter? Are you ill?
< Nein. Aber mein Herz ist zu laut. = No. But my heart is too loud.
> Warum? Was wollen Sie machen? = Why? What do you want to do?
< Ich will Oma fragen, ob sie mich heiraten will! = I want to ask Grandma if she wants to marry me!
> Endlich! Sie müssen nur ihre Hand nehmen und fragen. = At last! You only have to take her hand and ask.
< Und wenn sie nein sagt? = And if she says no?
> Sie sagt ja! Sie hat schon ein Kleid gekauft! = She'll say yes! She has already bought a dress!
< Ein Kleid? Dann bin ich glücklich, mein Leben lang! = A dress? Then I'm happy, all my life long!
r w12 | Ich will sie fragen, ob sie mich heiraten will. = I want to ask her if she wants to marry me. ; Ich weiß nicht, ob sie kommt. = I don't know if she's coming. | I don't know if she's here. = Ich weiß nicht, ob sie hier ist. / Ich weiß nicht, wenn sie hier ist. / Ich weiß nicht, ob sie ist hier. | Two words for “if” | If you could also say whether, it is ob. If it is a condition, it is wenn: Wenn es regnet, bleibe ich hier. Both send the verb to the end.
t Ich frage Anna, ob sie Zeit hat. = I'll ask Anna if she has time.
t Weißt du, ob er Kinder hat? = Do you know if he has children?
t Ich weiß nicht, ob das richtig ist. = I don't know if that's right.
t Wenn du willst, heiraten wir. = If you want, we'll get married. | start with wenn
q Wer will heiraten? = Herr Krause / Tom / Ben
q Was hat Oma gekauft? = Ein Kleid / Einen Hut / Ein Haus
s Gib mir deine Hand! = Give me your hand!
s Mein Herz ist schwer. = My heart is heavy.
s Das Leben ist schön! = Life is beautiful!
s Bist du glücklich? = Are you happy?
s Ich weiß nicht, ob er kommt. = I don't know if he's coming.
s Willst du mich heiraten? = Will you marry me?
s Meine Hand tut weh. = My hand hurts.
s Ich kann ohne Kaffee nicht leben! = I can't live without coffee!
s Sie heiraten morgen. = They're getting married tomorrow.
s Anna will nicht heiraten. = Anna doesn't want to get married.
s Mein Herz tut weh. = My heart hurts.
s Herr Krause hat ein Herz für Hunde. = Herr Krause has a soft spot for dogs.
s Was hast du da in der Hand? = What do you have there in your hand?
s Deine Hand ist kalt! = Your hand is cold!
s So ist das Leben! = That's life!
s Das Leben im Dorf ist schön. = Life in the village is beautiful.
s Weißt du, ob der Bus noch fährt? = Do you know if the bus is still running?
s Ich frage sie, ob sie Tee trinken will. = I'll ask her if she wants to drink tea.
s Mit dir bin ich glücklich. = With you I'm happy.
s Von Kaffee kann man nicht leben. = You can't live on coffee.

# 47 | The pot | Oma | f | The evening before the wedding. Oma stands at the stove and tells one more tale.
w leben | lieben = love, geben = give |
w satt | | It is the English sad, which once meant: had enough. So: full.
w bringen | ~ |
w aufhören | auf = up, hören = hear | You prick up your ears, and so you stop what you are doing.
w genug | sagen = say, Tag = day | English wrote gh here: enough.
+ lebte, sagte, kochte = lived, said, cooked
+ mit seiner Mutter = with her mother
+ nichts zu essen = nothing to eat
+ eine alte Frau = an old woman
+ Brei = porridge
< Es war einmal ein Mädchen. Es lebte mit seiner Mutter, und sie hatten nichts zu essen. = Once upon a time there was a girl. She lived with her mother, and they had nothing to eat.
> Waren sie sehr arm? = Were they very poor?
+ waren = were
< Ja. Da kam im Wald eine alte Frau und gab dem Mädchen einen Topf. = Yes. Then in the forest an old woman came and gave the girl a pot.
> Und was war im Topf? = And what was in the pot?
< Nichts. Aber wenn man sagte: Topf, koche! Dann kochte er süßen Brei. = Nothing. But if you said: pot, cook! Then it cooked sweet porridge.
+ süßen = sweet (for der-words that something happens to)
> Und wann hörte er auf? = And when did it stop?
+ hörte auf, hör auf! = stopped, stop it!
< Man musste sagen: Topf, steh! Das Mädchen brachte ihn nach Hause. = You had to say: pot, stop! The girl brought it home.
+ brachte = brought
> Dann hatten sie immer genug und waren satt! = Then they always had enough and were full!
< Ja. Bis die Mutter ein Wort vergessen hat! = Yes. Until the mother forgot one word!
r t6 | sagen: Man sagte: Topf, koche! = say: You said: Pot, cook! ; kochen: Dann kochte er. = cook: Then it cooked. | kaufen: She bought bread. = Sie kaufte Brot. / Sie kauft Brot. / Sie gekauft Brot. | In tales: -te for the ordinary verbs | kochte is cooked, lebte is lived: the -te is the English -ed. Only the old, much used verbs have their own short form instead: kam, gab, ging.
t Sie lachte und tanzte. = She laughed and danced. | tell it as a story
t Er suchte seinen Hut. = He looked for his hat. | tell it as a story
t Der Junge fragte seine Mutter. = The boy asked his mother. | tell it as a story
t Das Mädchen wohnte allein im Wald. / Das Mädchen lebte allein im Wald. = The girl lived alone in the forest. | tell it as a story
q Was kochte der Topf? = Brei / Suppe / Kuchen
q Wer gab dem Mädchen den Topf? = Eine alte Frau / Die Mutter / Ein Mann
s Danke, ich bin satt. = Thank you, I'm full.
s Sie leben im Dorf. = They live in the village.
s Bringst du mir bitte ein Buch? = Will you bring me a book, please?
s Ich habe genug Geld. = I have enough money.
s Der Regen hört nicht auf. = The rain won't stop.
s Kannst du bitte aufhören? = Can you stop that, please?
s Haben wir genug Stühle? = Do we have enough chairs?
s Früher waren wir arm. = We used to be poor.
s Alle waren glücklich. = Everybody was happy.
s Meine Oma lebt noch. = My grandma is still alive.
s Mein Bruder ist nie satt. = My brother is never full.
s Bist du schon satt? = Are you full already?
s Ich bringe den Kuchen. = I'm bringing the cake.
s Der Zug bringt uns in die Stadt. = The train takes us into town.
s Hör auf, Bruno! = Stop it, Bruno!
s Das ist genug! = That's enough!

# 48 | Porridge everywhere | Oma | f | Oma stirs and goes on. It smells sweet in the kitchen.
w voll | ~ |
w leer | |
w ganz | | whole, completely.
w fast | | It is the same as fest, firm: so close that it touches.
w zurück | zu = to, Rücken = back | to the back: back.
+ wusste, ging = knew, went
+ ganze = whole
+ hörte nicht auf = didn't stop
+ der Brei = the porridge
< Das Mädchen war weg, und die Mutter hatte Hunger. Sie sagte: Topf, koche! = The girl was out, and the mother was hungry. She said: pot, cook!
> Und der Topf kochte Brei? = And the pot cooked porridge?
< Ja. Die Mutter war satt, aber der Topf hörte nicht auf! = Yes. The mother was full, but the pot didn't stop!
> Wusste sie das Wort nicht mehr? = Didn't she know the word any more?
< Nein! Die Küche war voll, das Haus war voll, die ganze Straße war voll! = No! The kitchen was full, the house was full, the whole street was full!
> War die ganze Stadt voll Brei? = Was the whole town full of porridge?
< Fast! Nur ein Haus war noch leer. = Almost! Only one house was still empty.
> Und dann kam das Mädchen zurück! = And then the girl came back!
< Ja! Es sagte nur: Topf, steh! Und wer in die Stadt wollte, musste viel essen! = Yes! All she said was: pot, stop! And anyone who wanted to get into town had to eat a lot!
r - | Die Küche war voll. Das Haus war voll. Die ganze Straße war voll. = The kitchen was full. The house was full. The whole street was full. ; Topf, koche! Topf, steh! = Pot, cook! Pot, stop! | Which tale have you just read in German? = The Sweet Porridge, by the Brothers Grimm / Little Red Riding Hood / The Star Money | You can read Grimm now | The tale is number 103 in the collection of the Brothers Grimm. The original is only a little longer than Oma's. You will find it under Read: Der süße Brei.
t Plötzlich ging sie zurück. = Suddenly she went back. | tell it as a story
t Niemand wusste die Antwort. = Nobody knew the answer. | tell it as a story
t Die ganze Küche war nass. = The whole kitchen was wet.
t Der Topf war leer, und alle waren satt. = The pot was empty and everyone was full.
q Was hat die Mutter vergessen? = Das Wort / Den Topf / Das Kind
q Was war noch leer? = Nur ein Haus / Die Küche / Die ganze Stadt
s Der Topf ist voll. = The pot is full.
s Das Haus ist leer. = The house is empty.
s Ich bin fast fertig. = I'm almost finished.
s Er kommt morgen zurück. = He's coming back tomorrow.
s Das ist nicht ganz richtig. = That's not quite right.
s Ich habe den ganzen Kuchen gegessen. = I ate the whole cake.
+ den ganzen Kuchen = the whole cake
s Der Zug ist sehr voll. = The train is very full.
s Mein Kopf ist voll! = My head is full!
s Der Topf ist schon wieder leer. = The pot is empty yet again.
s In der Nacht ist die Straße leer. = At night the street is empty.
s Es ist fast acht Uhr. = It's almost eight o'clock.
s Fast alle sind da. = Almost everybody is here.
s Ich habe fast kein Geld mehr. = I have almost no money left.
s Wann kommst du zurück? = When are you coming back?
s Gib mir mein Geld zurück! = Give me my money back!

# 49 | The ring | Anna | f | The wedding. Everybody is waiting, and something is missing.
w r Ring | ~ |
w neben | |
w r Mund | | It is the English mouth, which lost its n on the way. For a dog you would really say Maul, but Bruno is family.
w erste | | It is hidden in erst, as in erstwhile.
w s Mal | | time, as in one time, two times. einmal is made of it.
w schauen | |
+ zum ersten Mal = for the first time
+ lag = lay
+ schau! = look!
+ gelernt = learnt
< Tom! Wo ist der Ring? = Tom! Where is the ring?
> Er lag auf dem Tisch! = It was lying on the table!
< Auf dem Tisch? Und wo ist Bruno? = On the table? And where is Bruno?
> Er sitzt neben Oma. Und er isst etwas! = He's sitting next to Grandma. And he's eating something!
< Nein! Hat er den Ring gegessen? = No! Has he eaten the ring?
> Schau, Anna! Er hat ihn im Mund, und er bringt ihn Herrn Krause! = Look, Anna! He has it in his mouth, and he's bringing it to Herr Krause!
< Zum ersten Mal bringt er etwas zurück! = For the first time he's bringing something back!
> Er hat etwas gelernt! = He's learnt something!
< Und du auch, Tom. Du sprichst Deutsch! = And so have you, Tom. You speak German!
r c6 | Er sitzt neben Oma. Der Ring lag auf dem Tisch. = He's sitting next to Grandma. The ring was on the table. ; Wir fahren in die Stadt. = We're going into town. | der Stuhl: Sit down next to the chair! It moves. = neben den Stuhl / neben dem Stuhl / neben der Stuhl | Rest is dem, movement is den | in, auf, unter, neben, hinter, vor: the same words do both. Where is it? dem. Where to? den. Bruno liegt auf dem Bett, but he jumps auf das Bett.
t Ich bin in der Küche. = I'm in the kitchen.
t Ich gehe in die Küche. = I'm going into the kitchen.
t Der Hund sitzt neben dem Stuhl. = The dog is sitting next to the chair.
t Der Hund läuft unter den Tisch. = The dog runs under the table. | it wasn't there before
q Wo hat Bruno den Ring? = Im Mund / Unter dem Tisch / Im Topf
q Was macht Bruno zum ersten Mal? = Er bringt etwas zurück / Er schläft / Er tanzt
s Ich sitze neben meiner Schwester. = I'm sitting next to my sister.
s Das ist mein erstes Buch. = That's my first book.
+ erstes = first (das-words)
s Mach den Mund auf! = Open your mouth!
s Ich bin zum ersten Mal hier. = I'm here for the first time.
s Der Ring ist sehr alt. = The ring is very old.
s Schau, da ist ein Stern! = Look, there's a star!
s Der erste Zug fährt um acht Uhr. = The first train leaves at eight o'clock.
s Der Ring ist für Oma. = The ring is for Grandma.
s Wo hast du den Ring gekauft? = Where did you buy the ring?
s Neben dem Bett steht ein Stuhl. = There's a chair next to the bed.
s Wer sitzt da neben dir? = Who is sitting next to you?
s Bruno hat immer etwas im Mund. = Bruno always has something in his mouth.
s Das ist die erste Frage. = That's the first question.
s Schau mal, es gibt Schnee! = Look, there's snow!
s Wir schauen aus dem Fenster. = We're looking out of the window.
s Wer ist die Frau neben Anna? = Who is the woman next to Anna?

# 50 | You tell the story | Mia | f | Late in the evening. Everybody is dancing. Mia leans against you and can hardly keep her eyes open.
w s Ende | ~ |
w sterben | | English narrowed it to starve.
w gute Nacht | gut = good, Nacht = night |
w e Welt | gut = good, Wort = word | It lost its r.
w selbst | halb = half, lieben = love | self: yourself.
+ gestorben = died
+ schlaf gut = sleep well
< Tom, erzähl mir eine Geschichte! Aber selbst, ohne Buch! = Tom, tell me a story! But by yourself, without a book!
> Es war einmal ein Mädchen. Es war arm und hatte Hunger. = Once upon a time there was a girl. She was poor and hungry.
< Und dann? = And then?
> Da kam eine alte Frau und gab ihm einen Topf. = Then an old woman came and gave her a pot.
< Und der Topf kochte Brei! = And the pot cooked porridge!
> Ja. Aber die Mutter hat das Wort vergessen, und die ganze Welt war voll Brei! = Yes. But the mother forgot the word, and the whole world was full of porridge!
< Und das Ende? = And the end?
> Das Mädchen kam nach Hause und sagte: Topf, steh! = The girl came home and said: pot, stop!
< Und wenn sie nicht gestorben sind, dann leben sie noch heute! = And if they haven't died, they are still alive today!
> Genau. Gute Nacht, Mia. Schlaf gut! = Exactly. Good night, Mia. Sleep well!
r - | Und wenn sie nicht gestorben sind, dann leben sie noch heute. = And if they haven't died, they are still alive today. ; Es war einmal ein Mädchen. = Once upon a time there was a girl. | Which rule sends “sind” to the comma and “leben” right behind it? = wenn: verb, comma, verb / -chen is always das / mit takes dem | The last sentence of every German tale | Word for word: and if they not died are, then live they still today. English says “happily ever after”. German is more careful: only if they haven't died. You know every single word and every rule in it.
t Ich weiß, warum du traurig bist. = I know why you're sad.
t Am Ende waren alle glücklich. = In the end everyone was happy.
t Jetzt kann ich selbst ein Märchen erzählen. = Now I can tell a fairy tale myself.
t Wenn ich nicht zu müde bin, lese ich noch ein Buch. = If I'm not too tired, I'll read another book. | start with wenn
q Wer erzählt das Märchen? = Tom / Oma / Mia
q Wie fängt ein Märchen an? = Es war einmal / Gute Nacht / Topf, steh
s Das ist das Ende der Geschichte. = That's the end of the story.
+ der Geschichte = of the story
s Gute Nacht, bis morgen! = Good night, see you tomorrow!
s Ich habe das Brot selbst gemacht. = I made the bread myself.
s Die Welt ist groß und schön. = The world is big and beautiful.
s Mein Hund ist gestorben. = My dog has died.
s Mach es selbst! = Do it yourself!
s Am Ende war alles gut. = In the end everything was fine.
s Das Ende ist sehr schön. = The end is very beautiful.
s Alle Menschen sterben. = All people die.
s Die Welt ist klein! = It's a small world!
s Oma kennt die ganze Welt. = Grandma knows the whole world.
s Das weiß ich selbst! = I know that myself!
s Hast du das selbst geschrieben? = Did you write that yourself?
`;
