/* The sentence forge: one thing you can do (buy bread, cancel an appointment), bent through the grammar of every level.
   Each seed gives up to six families of five sentences, in the shape of the hand-written BENDS, and joins them. Loaded after engine.js, before drills.js.
   A seed:  level | verb, er-form, past, participle (· where it splits, sein if it needs it) | what follows it | English: do, does, did, done, doing | the rest in English | for the passive: German subject, s or p, English subject, s or p
   Only tasks that make sense in every frame below: something you can forget, feel like, should have done. */
const SEED_TEXT = `
A1 | kaufen kauft kaufte gekauft | Brot | buy,buys,bought,bought,buying | bread | das Brot,s,the bread,s
A1 | kochen kocht kochte gekocht | eine Suppe | make,makes,made,made,making | a soup | die Suppe,s,the soup,s
A1 | lesen liest las gelesen | das Buch | read,reads,read,read,reading | the book | das Buch,s,the book,s
A1 | machen macht machte gemacht | die Hausaufgaben | do,does,did,done,doing | the homework | die Hausaufgaben,p,the homework,s
A1 | schreiben schreibt schrieb geschrieben | einen Brief | write,writes,wrote,written,writing | a letter | der Brief,s,the letter,s
A1 | putzen putzt putzte geputzt | das Bad | clean,cleans,cleaned,cleaned,cleaning | the bathroom | das Bad,s,the bathroom,s
A1 | waschen wäscht wusch gewaschen | das Auto | wash,washes,washed,washed,washing | the car | das Auto,s,the car,s
A1 | bezahlen bezahlt bezahlte bezahlt | die Rechnung | pay,pays,paid,paid,paying | the bill | die Rechnung,s,the bill,s
A1 | gehen geht ging gegangen sein | zum Arzt | go,goes,went,gone,going | to the doctor |
A1 | gehen geht ging gegangen sein | auf den Markt | go,goes,went,gone,going | to the market |
A1 | fahren fährt fuhr gefahren sein | in die Stadt | drive,drives,drove,driven,driving | into town |
A1 | holen holt holte geholt | Milch | get,gets,got,got,getting | milk | die Milch,s,the milk,s
A1 | schneiden schneidet schnitt geschnitten | das Gemüse | cut,cuts,cut,cut,cutting | the vegetables | das Gemüse,s,the vegetables,p
A1 | backen backt backte gebacken | einen Kuchen | bake,bakes,baked,baked,baking | a cake | der Kuchen,s,the cake,s
A1 | lernen lernt lernte gelernt | die Wörter | learn,learns,learned,learned,learning | the words | die Wörter,p,the words,p
A2 | auf·räumen räumt räumte geräumt | das Zimmer | tidy up,tidies up,tidied up,tidied up,tidying up | the room | das Zimmer,s,the room,s
A2 | an·rufen ruft rief gerufen | den Vermieter | call,calls,called,called,calling | the landlord | der Vermieter,s,the landlord,s
A2 | reparieren repariert reparierte repariert | das Fahrrad | repair,repairs,repaired,repaired,repairing | the bike | das Fahrrad,s,the bike,s
A2 | verkaufen verkauft verkaufte verkauft | das Sofa | sell,sells,sold,sold,selling | the sofa | das Sofa,s,the sofa,s
A2 | bestellen bestellt bestellte bestellt | eine Pizza | order,orders,ordered,ordered,ordering | a pizza | die Pizza,s,the pizza,s
A2 | buchen bucht buchte gebucht | das Hotel | book,books,booked,booked,booking | the hotel | das Hotel,s,the hotel,s
A2 | packen packt packte gepackt | den Koffer | pack,packs,packed,packed,packing | the suitcase | der Koffer,s,the suitcase,s
A2 | ab·holen holt holte geholt | das Paket | pick up,picks up,picked up,picked up,picking up | the parcel | das Paket,s,the parcel,s
A2 | zu·machen macht machte gemacht | die Fenster | close,closes,closed,closed,closing | the windows | die Fenster,p,the windows,p
A2 | aus·machen macht machte gemacht | das Licht | turn off,turns off,turned off,turned off,turning off | the light | das Licht,s,the light,s
A2 | an·machen macht machte gemacht | die Heizung | turn on,turns on,turned on,turned on,turning on | the heating | die Heizung,s,the heating,s
A2 | ein·packen packt packte gepackt | die Geschenke | wrap,wraps,wrapped,wrapped,wrapping | the presents | die Geschenke,p,the presents,p
A2 | decken deckt deckte gedeckt | den Tisch | set,sets,set,set,setting | the table | der Tisch,s,the table,s
A2 | ein·laden lädt lud geladen | die Nachbarn | invite,invites,invited,invited,inviting | the neighbours | die Nachbarn,p,the neighbours,p
A2 | schicken schickt schickte geschickt | die Fotos | send,sends,sent,sent,sending | the photos | die Fotos,p,the photos,p
A2 | übersetzen übersetzt übersetzte übersetzt | den Text | translate,translates,translated,translated,translating | the text | der Text,s,the text,s
A2 | gießen gießt goss gegossen | die Blumen | water,waters,watered,watered,watering | the flowers | die Blumen,p,the flowers,p
A2 | füttern füttert fütterte gefüttert | die Katze | feed,feeds,fed,fed,feeding | the cat | die Katze,s,the cat,s
A2 | ändern ändert änderte geändert | das Passwort | change,changes,changed,changed,changing | the password | das Passwort,s,the password,s
A2 | weg·bringen bringt brachte gebracht | den Müll | take out,takes out,took out,taken out,taking out | the rubbish | der Müll,s,the rubbish,s
A2 | besuchen besucht besuchte besucht | die Großeltern | visit,visits,visited,visited,visiting | the grandparents | die Großeltern,p,the grandparents,p
A2 | aus·füllen füllt füllte gefüllt | das Formular | fill in,fills in,filled in,filled in,filling in | the form | das Formular,s,the form,s
A2 | planen plant plante geplant | die Reise | plan,plans,planned,planned,planning | the trip | die Reise,s,the trip,s
A2 | vor·bereiten bereitet bereitete bereitet | das Essen | prepare,prepares,prepared,prepared,preparing | the food | das Essen,s,the food,s
A2 | unterschreiben unterschreibt unterschrieb unterschrieben | den Vertrag | sign,signs,signed,signed,signing | the contract | der Vertrag,s,the contract,s
B1 | renovieren renoviert renovierte renoviert | die Küche | renovate,renovates,renovated,renovated,renovating | the kitchen | die Küche,s,the kitchen,s
B1 | ab·sagen sagt sagte gesagt | den Termin | cancel,cancels,cancelled,cancelled,cancelling | the appointment | der Termin,s,the appointment,s
B1 | verschieben verschiebt verschob verschoben | die Party | postpone,postpones,postponed,postponed,postponing | the party | die Party,s,the party,s
B1 | beantragen beantragt beantragte beantragt | einen neuen Pass | apply for,applies for,applied for,applied for,applying for | a new passport | der neue Pass,s,the new passport,s
B1 | vergleichen vergleicht verglich verglichen | die Preise | compare,compares,compared,compared,comparing | the prices | die Preise,p,the prices,p
B1 | überprüfen überprüft überprüfte überprüft | die Adresse | check,checks,checked,checked,checking | the address | die Adresse,s,the address,s
B1 | lösen löst löste gelöst | das Problem | solve,solves,solved,solved,solving | the problem | das Problem,s,the problem,s
B1 | um·tauschen tauscht tauschte getauscht | die Schuhe | exchange,exchanges,exchanged,exchanged,exchanging | the shoes | die Schuhe,p,the shoes,p
B1 | überweisen überweist überwies überwiesen | das Geld | transfer,transfers,transferred,transferred,transferring | the money | das Geld,s,the money,s
B1 | herunter·laden lädt lud geladen | die App | download,downloads,downloaded,downloaded,downloading | the app | die App,s,the app,s
B2 | ein·reichen reicht reichte gereicht | den Antrag | submit,submits,submitted,submitted,submitting | the application | der Antrag,s,the application,s
B2 | um·setzen setzt setzte gesetzt | den Plan | carry out,carries out,carried out,carried out,carrying out | the plan | der Plan,s,the plan,s
B2 | ab·lehnen lehnt lehnte gelehnt | das Angebot | turn down,turns down,turned down,turned down,turning down | the offer | das Angebot,s,the offer,s
B2 | an·nehmen nimmt nahm genommen | den Vorschlag | accept,accepts,accepted,accepted,accepting | the proposal | der Vorschlag,s,the proposal,s
B2 | veröffentlichen veröffentlicht veröffentlichte veröffentlicht | den Artikel | publish,publishes,published,published,publishing | the article | der Artikel,s,the article,s
B2 | aus·werten wertet wertete gewertet | die Daten | analyse,analyses,analysed,analysed,analysing | the data | die Daten,p,the data,s
`;
const FORGE_WHO = [['Anna', 'sie', 'she'], ['Paul', 'er', 'he'], ['Lena', 'sie', 'she'], ['Jonas', 'er', 'he']];
const FORGE_BUSY = [['hat keine Zeit', 'has no time'], ['kann nicht kommen', "can't come"], ['kommt später', 'is coming later']];
const FORGED = (() => {
  const big = s => s[0].toUpperCase() + s.slice(1), out = [];
  SEED_TEXT.trim().split('\n').forEach((line, i) => {
    const [level, verb, mid, forms, rest, pass] = line.split('|').map(s => s.trim()), [v0, v3, vp, vd, ving] = forms.split(',').map(s => `${s.trim()} ${rest}`), done = forms.split(',')[3].trim();
    const [base, erForm, past, pp, helper] = verb.split(' '), [, pre = '', core] = base.match(/^(?:(.+)·)?(.+)$/), inf = pre + core, part = pre + pp, sein = helper === 'sein', end = pre ? ' ' + pre : '';
    const form = c => ({ core: c, whole: pre + c }), p = { 0: form(core.replace(/(e?)n$/, 'e')), 2: form(erForm) };
    const zu = pre ? `${pre}zu${core}` : `zu ${inf}`, [who, pron, he] = FORGE_WHO[i % 4], [who2, , he2] = FORGE_WHO[(i + 1) % 4], pron2 = FORGE_WHO[(i + 1) % 4][1], [busy, busyEn] = FORGE_BUSY[sein ? 0 : i % 3];
    const ich = sein ? 'bin' : 'hab', er = sein ? 'ist' : 'hat', haette = sein ? 'wäre' : 'hätte', hatte = sein ? 'war' : 'hatte', habe = sein ? 'sei' : 'habe', definite = /^(das|die|den|der) /.test(mid);
    const auxWhy = sein ? `${inf} is going somewhere, so the past is built with sein.` : 'The past takes two parts.', later = (a, t, b) => definite ? [`${a} ${mid} ${t} ${b}`] : []; // "die Küche heute" is as right as "heute die Küche"
    const fam = (kind, lv, stage, name, steps) => out.push({ id: `g-${kind}-${inf.replace(/[^a-z]/g, x => ({ ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' })[x] || '')}${i}`, level: lv, title: `${big(inf)}: ${name}`, stage, forged: i, steps: steps.map(([de, en, why, also = []]) => ({ de, en: big(en), why: why || '', also })) });
    const at = l => LEVEL_ORDER[Math.max(LEVEL_IDX[l], LEVEL_IDX[level])];
    fam('zeit', level, 3, 'now, yesterday, tomorrow', [
      [`Ich ${p[0].core} heute ${mid}${end}.`, `I'm ${ving} today.`, '', later(`Ich ${p[0].core}`, 'heute', end.trim()).map(s => s.trim() + '.')],
      [`Ich ${ich} gestern ${mid} ${part}.`, `I ${vp} yesterday.`, `${auxWhy} ${part} waits at the very end.`, [...later(`Ich ${ich}`, 'gestern', part + '.'), `Ich ${past} gestern ${mid}${end}.`]],
      [`${sein ? 'Bist' : 'Hast'} du schon ${mid} ${part}?`, `Have you ${vd} yet?`, 'A yes-or-no question starts with the verb. schon in a question is yet.', later(`${sein ? 'Bist' : 'Hast'} du`, 'schon', part + '?')],
      [`Ich muss morgen ${mid} ${inf}.`, `I have to ${v0} tomorrow.`, `muss stands second and sends ${inf} to the end, unchanged.${pre ? ` ${pre} is back on the front of its verb.` : ''}`, later('Ich muss', 'morgen', inf + '.')],
      [`Morgen ${p[2].core} ${who} ${mid}${end}.`, `Tomorrow ${who} is ${ving}.`, `Morgen has the first place, so the verb comes before ${who}.`, [`${who} ${p[2].core} morgen ${mid}${end}.`]],
    ]);
    fam('satz', at('A2'), 5, 'because, that, whether', [
      [`${who} will heute ${mid} ${inf}.`, `${who} wants to ${v0} today.`, '', later(`${who} will`, 'heute', inf + '.')],
      [`${who} ${busy}, weil ${pron} ${mid} ${p[2].whole}.`, `${who} ${busyEn} because ${he}'s ${ving}.`, `weil sends the verb to the end.${pre ? ` There ${pre} grows back on: ${p[2].whole}.` : ''}`],
      [`Ich glaub, dass ${who} gerade ${mid} ${p[2].whole}.`, `I think ${who} is ${ving} right now.`, 'dass works like weil: verb last.', later(`Ich glaub, dass ${who}`, 'gerade', p[2].whole + '.')],
      [`Weißt du, ob ${who} schon ${mid} ${part} ${er}?`, `Do you know if ${who} has ${vd} yet?`, `ob is if in the sense of whether. With two verb parts, ${er} comes last of all.`, later(`Weißt du, ob ${who}`, 'schon', `${part} ${er}?`)],
      [`Wenn ${who} ${mid} ${p[2].whole}, hab ich meine Ruhe.`, `When ${who} is ${ving}, I get some peace.`, 'The whole wenn part counts as the first place, so hab follows right after the comma.'],
    ]);
    fam('wunsch', at('B1'), 4, 'would like, forgot, instead', [
      [`Ich würde gern ${mid} ${inf}.`, `I'd like to ${v0}.`, '', [`Ich möchte gern ${mid} ${inf}.`, `Ich möchte ${mid} ${inf}.`]],
      [`Hast du Lust, ${mid} ${zu}?`, `Do you feel like ${ving}?`, `Lust haben is to feel like it. The second verb takes zu${pre ? `, and zu slips in after ${pre}` : ''}.`],
      [`Ich hab leider vergessen, ${mid} ${zu}.`, `Unfortunately I forgot to ${v0}.`, 'vergessen is finished first, then comes the part with zu.', [`Leider hab ich vergessen, ${mid} ${zu}.`]],
      [`Wenn ich mehr Zeit hätte, würde ich ${mid} ${inf}.`, `If I had more time, I'd ${v0}.`, 'Not real, only imagined: hätte in the first half, würde in the second.', [`Ich würde ${mid} ${inf}, wenn ich mehr Zeit hätte.`]],
      [`Statt ${mid} ${zu}, hab ich geschlafen.`, `Instead of ${ving}, I slept.`, 'statt … zu is instead of doing. It fills the first place, so hab comes next.', [`Ich hab geschlafen, statt ${mid} ${zu}.`, `Anstatt ${mid} ${zu}, hab ich geschlafen.`]],
    ]);
    if (pass) {
      const [np, n, npEn, nEn] = pass.split(',').map(s => s.trim()), pl = n === 'p', be = nEn === 'p' ? ['are', 'were', 'have'] : ['is', 'was', 'has'];
      fam('passiv', at('B1'), 4, 'who does it does not matter', [
        [`${big(np)} ${pl ? 'werden' : 'wird'} heute ${part}.`, `${npEn} ${be[0]} being ${done} today.`, '', [`Heute ${pl ? 'werden' : 'wird'} ${np} ${part}.`]],
        [`${big(np)} ${pl ? 'wurden' : 'wurde'} gestern ${part}.`, `${npEn} ${be[1]} ${done} yesterday.`, 'werden in the past: wurde. The rest stays.', [`Gestern ${pl ? 'wurden' : 'wurde'} ${np} ${part}.`]],
        [`${big(np)} ${pl ? 'müssen' : 'muss'} noch ${part} werden.`, `${npEn} still ${be[2]} to be ${done}.`, 'With a modal, werden goes to the end as it is.'],
        [`${big(np)} ${pl ? 'sind' : 'ist'} schon ${part} worden.`, `${npEn} ${be[2]} already been ${done}.`, 'Been in the passive is worden, without ge-.'],
        [`Weißt du, wann ${np} ${part} ${pl ? 'werden' : 'wird'}?`, `Do you know when ${npEn} ${be[0]} being ${done}?`, `A question inside a question: ${pl ? 'werden' : 'wird'} goes to the end.`],
      ]);
    }
    fam('rueck', at('B2'), 6, 'looking back', [
      [`Ich hätte gestern ${mid} ${inf} sollen.`, `I should have ${vd} yesterday.`, '', later('Ich hätte', 'gestern', `${inf} sollen.`)],
      [`Wenn ich Zeit gehabt hätte, ${haette} ich ${mid} ${part}.`, `If I'd had time, I would have ${vd}.`, `Too late now: ${sein ? 'hätte and wäre' : 'hätte twice'}, each with a past participle.`, [`Hätte ich Zeit gehabt, ${haette} ich ${mid} ${part}.`, `Ich ${haette} ${mid} ${part}, wenn ich Zeit gehabt hätte.`]],
      [`Nachdem ${who} ${mid} ${part} ${hatte}, rief ${pron} mich an.`, `After ${who} had ${vd}, ${he} called me.`, `nachdem steps one further back in time: ${part} ${hatte}.`],
      [`${who2} behauptet, ${pron2} ${habe} schon ${mid} ${part}.`, `${who2} claims ${he2} has already ${vd}.`, `${habe} instead of ${er}: you only pass on what someone said.`, [`${who2} behauptet, dass ${pron2} schon ${mid} ${part} ${habe}.`, `${who2} behauptet, dass ${pron2} schon ${mid} ${part} ${er}.`, `${who2} behauptet, ${pron2} ${er} schon ${mid} ${part}.`, `${who2} behauptet, schon ${mid} ${part} zu ${sein ? 'sein' : 'haben'}.`]],
      [`${who2} tut so, als ${haette} ${pron2} ${mid} ${part}.`, `${who2} is acting as if ${he2} had ${vd}.`, `als plus the verb right behind it is as if. With als ob the verb goes to the end.`, [`${who2} tut so, als ob ${pron2} ${mid} ${part} ${haette}.`]],
    ]);
    fam('kaum', 'C1', 6, 'hardly, without, is said to', [
      [`Kaum ${hatte} ${who} ${mid} ${part}, klingelte das Telefon.`, `${who} had hardly ${vd} when the phone rang.`, ''],
      [`${who} ist eingeschlafen, ohne ${mid} ${part} zu ${sein ? 'sein' : 'haben'}.`, `${who} fell asleep without having ${vd}.`, `Without having done it: the participle, then zu ${sein ? 'sein' : 'haben'}.`],
      [`${who} soll ${mid} ${part} ${sein ? 'sein' : 'haben'}.`, `${who} is said to have ${vd}.`, 'sollen can mean people say so. You have not checked it yourself.'],
      [`Je länger ich warte, desto schwerer wird es, ${mid} ${zu}.`, `The longer I wait, the harder it gets to ${v0}.`, 'je sends its verb to the end. desto takes the verb right after its comparison.', [`Je länger ich warte, umso schwerer wird es, ${mid} ${zu}.`]],
      [`Es wird höchste Zeit, ${mid} ${zu}.`, `It's high time to ${v0}.`, 'höchste Zeit is high time, with zu like any other plan.', [`Es ist höchste Zeit, ${mid} ${zu}.`]],
    ]);
  });
  return out;
})();
BENDS.push(...FORGED);
