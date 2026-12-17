// Tsarinna portaal — tabid, profiilid ja uudistevoog.
// Uuenev sisu: PROFILES ja NEWS täienevad heainfo uuringukäikudest.

const PROFILES = [
  {name:"Elizabeth Petrovna Romanov", region:"Venemaa · keskne kuju", years:"1741–1762", text:"Peeter Suure tütar. Ülikool, teater, kunstiakadeemia, barokk, hukkamisteta 20 aastat, Berliini hõivamine 1760 ja visiit Kadriorgu 1746."},
  {name:"Katariina I", region:"Venemaa · ema", years:"1725–1727", text:"Elizabethi ema, kelle nime kannab Kadriorg. Lähtepunkt, kust tütar edasi arendas."},
  {name:"Maria Theresia", region:"Austria · kaasaegne liitlane", years:"1740–1780", text:"Kõige sarnasem kaasaegne: reformid, koolikohustus ja haldus — Elizabethi liitlane Seitsmeaastases sõjas."},
  {name:"Elizabeth I", region:"Inglismaa · nimekaim", years:"1558–1603", text:"Neitsikuninganna, usu- ja rahukompromiss ning kultuuri kuldajastu."},
  {name:"Katariina Suur", region:"Venemaa · pärija", years:"1762–1796", text:"Jätkas ja muutis Elizabethi tööd: Nakaz, koolid, Ermitaaž — koos pärisorjuse varjuküljega."},
  {name:"Olga Kiievist", region:"Kiievi-Vene", years:"945–960", text:"Maksureform ja diplomaatia. Põlevate tuvide lugu on kroonikalugu, mitte fakt."},
  {name:"Tamar", region:"Gruusia", years:"1184–1213", text:"Kuldajastu ja eepose kuninganna."},
  {name:"Margaret I", region:"Skandinaavia", years:"1387–1412", text:"Kolme riigi uniooni looja."},
  {name:"Jadwiga", region:"Poola", years:"1384–1399", text:"Kahe rahva liit ja ülikooli toetamine."},
  {name:"Isabella I", region:"Hispaania", years:"1474–1504", text:"Riigi ühendamine — koos ausa varjuküljega."},
  {name:"Victoria", region:"Suurbritannia", years:"1837–1901", text:"Kuninganna, kes andis nime tervele ajastule."},
  {name:"Wu Zetian", region:"Hiina", years:"690–705", text:"Hiina ainus naiskeisrinna oma nime all; eksamisüsteemi avamine."},
  {name:"Hatshepsut", region:"Egiptus", years:"u 1479–1458 eKr", text:"Kaubandusretk Punti maale ja suured ehitised."},
  {name:"Makeda", region:"Seeba · Etioopia", years:"legend + ajalugu", text:"Seeba kuninganna — ajaloo ja rahvaloo piiril."},
  {name:"Amanirenas", region:"Nuubia", years:"u 40–10 eKr", text:"Peatas Rooma pealetungi."},
  {name:"Kleopatra VII", region:"Egiptus", years:"51–30 eKr", text:"Keeled, diplomaatia ja Aleksandria õukond."},
  {name:"Zenobia", region:"Palmyra", years:"267–272", text:"Kõrbeimpeeriumi valitsejanna."},
  {name:"Nzinga", region:"Angola", years:"1624–1663", text:"Diplomaatia ja vastupanu Portugali survele."},
  {name:"Yaa Asantewaa", region:"Asante · Ghana", years:"1900–1901", text:"Juhtis vastupanu Briti võimule."},
  {name:"Tomyris", region:"Massageedid · Kesk-Aasia", years:"6. saj eKr", text:"Herodotose loos võitis Kyrose — fakt ja legend eristatud."},
  {name:"Trưngi õed", region:"Vietnam", years:"40–43", text:"Ülestõus Hiina võimu vastu."},
  {name:"Seondeok", region:"Silla · Korea", years:"632–647", text:"Astronoomia ja Cheomseongdae torn."},
  {name:"Razia Sultan", region:"Delhi", years:"1236–1240", text:"Delhi sultanaadi naisvalitseja."},
  {name:"Ahilyabai Holkar", region:"India", years:"1767–1795", text:"Templite ja teede ehitaja, rahva ema."},
  {name:"Leedi Kuus Taevast", region:"Maya · Ameerika", years:"682–741", text:"Naranjo valitsejanna ja dünastia taastaja."},
  {name:"Wilma Mankiller", region:"Cherokee · Ameerika", years:"1985–1995", text:"Cherokee rahva esimene naispealik uuemal ajal."},
  {name:"Liliʻuokalani", region:"Hawaii · Okeaania", years:"1891–1893", text:"Hawaii viimane monarh, helilooja ja rahva hoidja."},
  {name:"Æthelflæd", region:"Mercia · Inglismaa", years:"911–918", text:"Mertslaste leedi — lühike valitsus, suur jälg."},
  {name:"Sālote Tupou III", region:"Tonga · Okeaania", years:"1918–1965", text:"47 aastat troonil — pikk valitsustsükkel Elizabethi 20 kõrval."},
  {name:"Sorghaghtani Beki", region:"Mongoolite impeerium", years:"u 1232–1252", text:"Nelja valitseja ema ja oskuslik haldaja — võim ilma troonita, pojad jagasid Euraasia."},
  {name:"Mandukhai", region:"Mongoolia", years:"u 1479–1510", text:"Tark kuninganna, kes ühendas idamongolid uuesti ja päästis Tšingis-khaani liini."},
  {name:"Nur Jahan", region:"Mogulite impeerium · India", years:"1611–1627", text:"„Maailma valgus“ — kaasvalitseja, kelle nimi löödi müntidele ja käsud kandsid tema pitsatit."},
  {name:"Dihya (al-Kahina)", region:"Amazighid · Põhja-Aafrika", years:"u 698–703", text:"Ühendas berberi hõimud ja lõi Meskiana lahingus Umaijaadide väge. „Al-Kahina“ — ennustaja — on vaenlaste antud hüüdnimi; lindudega rääkimine on legend."},
  {name:"Arwa al-Sulayhi", region:"Jeemen", years:"1067–1138", text:"71 aastat võimul, esialgu kaasvalitsejana. Tema nime kuulutati mošeedes reedesel jutlusel; ehitas koole, teid ja veevarustust."},
  {name:"Amina Zazzau", region:"Hausa · Nigeeria", years:"pärimus: 1576–1610", text:"Sõdalaskuninganna ja „Amina müüride“ ehitaja. Aastad ja täpne seisus on vaieldavad; armukeste lugu on rahvalugu, mitte fakt."},
  {name:"Printsess Eréndira", region:"Purépecha · Mehhiko", years:"legend: u 1503–1529", text:"Vastupanu sümbol hispaania vallutusele. Kaasaegseid ülestähendusi temast ei ole — ilus legend, ausalt legendina märgitud."},
  {name:"Te Puea Hērangi", region:"Maoorid · Aotearoa", years:"1911–1952", text:"Kīngitanga liikumise korraldaja: kaitses sundvärbamise eest, võttis hoole alla umbes 100 orvuks jäänud last ja rajas Tūrangawaewae marae — keskus ehitati lauluga."},
  {name:"Whina Cooper", region:"Te Rarawa · Aotearoa", years:"1895–1994", text:"„Rahvuse ema“: 79-aastasena juhtis 1100 km maamarssi parlamenti, kuhu jõudis umbes 5000 inimest ja 60 000 allkirjaga petitsioon."},
  {name:"Shajar al-Durr", region:"Egiptus · mamlukid", years:"1250", text:"„Pärlipuu“ — Egiptuse sultan 80 päeva. Varjas sultani surma ristisõja ajal, et vägi ei laguneks; tema nime kuulutati reedesel jutlusel ja vermiti müntidele. Bagdadi kaliif keeldus naist tunnustamast."},
  {name:"Hürrem Sultan", region:"Osmanite impeerium", years:"u 1502–1558", text:"Roxelana — esimene haseki sultan ja Suleiman Toreda lähim nõuandja. Kirjutas diplomaatilisi kirju, rajas mošee, kooli, supiköögi ja haigla; Jeruusalemma supiköök jagab toitu tänaseni. Nõidumissüüdistused on õukonnajutud."},
  {name:"Leedi K'abel", region:"Maya · Waka'", years:"u 672–692", text:"Calakmuli printsess ja Waka' sõjaline valitseja tiitliga Ix Kaloomte' — raidkirjades abikaasast kõrgem. 692. aastal püstitas ta steela, mis oli abikaasa omast suurejoonelisem. Rikkaliku haua omistamine temale on vaieldav."},
  {name:"Malintzin", region:"Nahua · Mehhiko", years:"u 1500–1529", text:"La Malinche — ei olnud valitseja, vaid lapsena orjusse müüdud naine, kelle keeleoskusest sai poliitiline jõud. Tõlkis nahuatli, maya ja hispaania keelt. Aus lugemine ei tee temast ei kangelannat ega reeturit."},
  {name:"Sacagawea", region:"Lemhi šošoonid · Ameerika", years:"u 1788–1812", text:"Lewisi ja Clarki ekspeditsiooni tõlk ja vahendaja, laps seljas. Päästis ümber läinud paadist instrumendid ja dokumendid. Lugu temast kui kogu tee ainsast teejuhtist on hilisem liialdus — legend."},
  {name:"Inanna", region:"Sumer · mütoloogia", years:"legend", text:"Taeva ja maa kuninganna, kes laskus allmaailma: seitsme värava juures võeti temalt kroon, ehted ja rõivad. Üks vanimaid säilinud surma ja taassünni lugusid — legend, mitte ajalugu."},
  {name:"Louhi", region:"Pohjola · rahvalugu", years:"mütoloogia", text:"Pohjola emand Kalevalas — rahvaloo valitsejanna."},
  {name:"Jekaterina Daškova", region:"Venemaa · Jelizaveta ristitytar", years:"1743–1810", text:"Keisrinna ristitytar ja au neiu, kes osales 1762. aasta paleepöördes ja sai hiljem Vene keele akadeemia asutajaks ja presidendiks. Tema mälestused (1840) on naise käega kirjutatud õukonnalugu."},
  {name:"Linda ja Salme", region:"Eesti · rahvalugu", years:"mütoloogia", text:"Eesti rahvalugude naiskujud, Kalevipoja ema ja õde."}
];

const NEWS = [
  {date:"17.12.2026", title:"👩‍👧 Naised õukonnas ja ristitytar Daškova: artikkel 20 portaalis", text:"Õukond & folkloor tabis on neli uut kaarti naistest, kes hoidsid Jelizaveta õukonna uksi. Kõige huvitavam: keisrinna ristitytar Jekaterina Daškova kasvas õukonnas üles ja kirjutas hiljem kogu selle loo oma käega üles — mälestused ilmusid 1840. aastal, kolmkümmend aastat pärast tema surma. Kõrval Mavra Šuvalova, sõbranna enne trooni, kelle komöödia tekst on kadunud, Anna Vorontsova salong kui teine õukond ja Maria Tšoglokova aus varjukülg: usaldusalune, kes valvas Katariinat. Profiilidesse lisandus Daškova — nüüd 47 profiili — ja artiklite kaardil on 20 Elizabethi artiklit."},
  {date:"17.12.2026", title:"⚓ Meri, laevastik ja Tallinna reid: artikkel 19 portaalis", text:"Sõdade ja Eesti tabidesse lisandusid kaardid Jelizaveta merest. Kõige huvitavam: 1746. aasta juulis seisis Tallinna reidil 32 sõjalaeva ja keisrinna sõitis Rogerviki manöövreid vaatama — aga need jäid soodsa tuule puudusel ära; tuult ei käskinud isegi keisrinna. Lipulaev „Püha Peeter“ kandis isa nime, mille Jelizaveta pani laevale kohe pärast paleepööret 1741. Hollandi kipparite lugu „meister Peetri tütrest“ Kadrioru aias on ausalt anekdoodina märgitud ja laevastiku varjukülg — lagunenud laevad, meeskondade puudus ja Pikkuviha — on samuti juures. Artiklite kaardil on nüüd 19 Elizabethi artiklit."},
  {date:"17.12.2026", title:"🗺️ Artiklite kaart: kogu uuring ühes kohas", text:"Allikate tabis on nüüd täielik artiklite kaart — kõik 18 Elizabethi süvaartiklit ja kuus piirkondlikku osa, rühmitatuna nelja teema alla: elu ja õukond, riik ja raha, Eesti ja usk, ilu kui võim. Iga artikkel avaneb ühe klõpsuga ja kannab oma allikaid ning fakt/legend märgistusi. Kiire lugemistee viie artikliga algab elust ja võimuletousust, käib läbi Kadrioru ja õukonna ning lõpeb aedade ja allikate kaardiga."},
  {date:"17.12.2026", title:"🌳 Aiad, vesi ja jaht: artikkel 18 portaalis", text:"Õukond & folkloor tabis on neli uut kaarti loodusest kui Jelizaveta õukonnast. Kõige huvitavam: Tsarskoje Selo Hermitage'i kraavi ei pandud kunagi vett, sest seal oli veest pidev puudus — samal ajal kui Peterhofis voolas vesi 22 kilomeetri kauguselt ilma pumpadeta. Zverinetsi ümber ehitati 1751. aastal kivimüür tornidega nagu kindlus, keskel Monbijou 46 jahimaaliga, kus võeti vastu ka saadikuid. Varjukülg ausalt juures: ulukid aeti ette ja karusid õrritati. Aednik Lamberti ennustus ja hüäänilugu on legendina märgitud."},
  {date:"17.12.2026", title:"🪙 Nägu rahal: mündid, medalid ja „Jelizaveta kuld“ — artikkel 17 portaalis", text:"Elizabethi tabis on kuus uut kaarti müntidest ja medalitest ning Eesti tabis aus mündiniit. Kõige huvitavam: 1755. aasta proovimündil seisis „Jelizaveta kuld“ — sõna „kuld“ esimest korda Vene rahamärgil — ja seda 10-rublast on maailmas üksainus, Ermitaažis. Vaskkopikal oli kroonitud monogramm E ja P peeglis, Sestroretskis sulatati kahureid kopikateks ja medalid räägivad loo: arm 1741, kroon 1742, rahu 1743. Varjukülg ausalt juures: Ivan VI rublad löödi keisrinna näoga üle ja vana nimi kumab alt välja. Kaardiraha lugu on legendina märgitud."},
  {date:"17.12.2026", title:"🏛️ Arhitektuur kui valitsemine: artikkel 16 portaalis", text:"Õukond & folkloor tabis on neli uut kaarti Jelizaveta barokist ja Eesti tabis Balti niit. Kõige huvitavam: „Jelizaveta barokk“ on üks väheseid stiile Euroopas, mis kannab valitseva naise enda nime — 12 paleed 20 aastaga, taevasinine, valge ja kuld. Smolnõi kloostri umbes 140-meetrine kellatorn jäi ehitamata ja rahvalugu näeb selle siluetti udus siiani. Talvepalee kaardil on ausalt juures ka hind: 2,5 miljonit rubla soola- ja viinamaksudest, ehitaja rubla kuus. Rundāle ja Jelgava Lätis on lähim koht, kus seda barokki oma silmaga näha."},
  {date:"17.12.2026", title:"🎶 Muusika, ooper ja „laulude sajand“: artikkel 15 portaalis", text:"Õukond & folkloor tabis on kolm uut kaarti Jelizaveta muusikaelust ja Muusika tab sai ajaloolise silla. Kõige huvitavam: keisrinna laulis ise õukonnakapellis oma noodipuldi taga esimest diskandipartiid ja tema 16 hõbedast muusikaraamatut leiti uuesti üles alles 2018. aastal. 1755. aastal sündis tema õukonnas esimene venekeelne ooper „Kefal ja Prokris“ — Prokrist laulis Jelizaveta Belogradskaja. Sarveorkestri kaart räägib ausalt ka varjuküljest: üks inimene, üks noot, mängijad pärisorjad."},
  {date:"17.12.2026", title:"🎭👗 Garderoob ja metamorfoosiballid: artikkel 14 portaalis", text:"Õukond & folkloor tabis on neli uut kaarti rõivast kui võimust. Kõige huvitavam: metamorfoosiballidel alates umbes 1744 pidid mehed ja naised vahetama rõivaid ilma maskideta — Katariina Suure mälestuste järgi nägid kõik, kes on kes, ja keisrinna ise ilmus kasaka või madrus Mihhailovana. Kuulus „15 000 kleiti“ on ausalt legendina märgitud: arv tuleb memuaristidelt, mitte inventarinimestikust. Kadrioru audiogiidi lugu kleitidest kirikurüüdeks selgitab tõenäoliselt, miks kleite peaaegu ei säilinud — kallis siid lõigati ümber."},
  {date:"17.12.2026", title:"🇪🇪 Eesti tab süvenes: laemaal, mölder Jaan ja hernhuutlased", text:"Eesti ja Baltikumi ossa lisandus neli kaarti heainfo Eesti-artiklist. Kõige huvitavam: Kadrioru peasaali Diana ja Aktaioni laemaali ainsad kirjalikud dokumendid on 1746. aastast ja kunstnik Londicer noorem sai 25 rubla — kas maal jõudis keisrinna juulivisiidiks valmis, uuritakse tänaseni. Kõrval mölder Jaani lugu, kes sai vabaduse alles asumisele saatmise kaudu, hernhuutlaste poolsalajane jätkumine pärast 1743 keeldu ja kleidianekdoot ausalt legendina."},
  {date:"17.12.2026", title:"👑📕 Kroonimisalbum: artikkel 13 portaalis", text:"Portaali jõudis kroonimisalbumi ja Moskva pidustuste lugu. Kõige huvitavam: Jelizaveta pani 25. aprillil 1742 krooni ise endale pähe ja sellest sai keisrite tava kuni 1896. aastani; hiiglaslik album 49 tahvliga ilmus neljas keeles, et Euroopa näeks võimu jumalikku sanktsiooni. Punased väravad lammutati 1927, aga nimi elab metroojaamas edasi. Elizabethi tabis on kolm uut kaarti, õukonnas „kõigi venelaste ema“ kujund ja ajajoonel albumi aastad 1744–46."},
  {date:"17.12.2026", title:"🕵️👑 Salajane kanal ja pärilus: artiklid 11–12 portaalis", text:"Portaali jõudsid saladiplomaatia ja chevalier d'Éoni lugu ning pärilusartikkel Peeter III, Katariina ja Pauli kohta. Kõige huvitavam: d'Éon oli tõesti Secret du Roi agent ja salakirjade kuller, aga „Lia de Beaumont“ keisrinna ettelugejana on legend — Katariina II eitas seda juba 1778. aastal. Elizabethi tabis on kolm uut kaarti, ajajoonel viis uut punkti 1742–1762, sõdades diplomaatiline revolutsioon ja õukonnas kaks diplomaatiat."},
  {date:"17.12.2026", title:"🧡 Neli uut Elizabethi artiklit: Merevaigutoast seadusteni", text:"Portaali jõudsid heainfo artiklid 07–10: Razumovski ja salajane abielu (tõenäoline, tõendamata), kirik ja Jelizaveta Piibel 1751, seadused ja arm ning Merevaigutuba. Kõige huvitavam: Peeter I ei pannud merevaigupaneele kunagi üles — tütar äratas isa kingituse ellu ja 1755 kanti tuba kätel 24 kilomeetrit Tsarskoje Selosse. Elizabethi tabis on nüüd neli uut kaarti, õukonnas „öökeiser“ ja Tarakanova legend, ajajoonel 1754 komisjon ja 1761 revisjon."},
  {date:"17.12.2026", title:"🗣️ Keel kui võim: kuus uut profiili, kokku 46", text:"Profiilidesse lisandusid Shajar al-Durr, Hürrem Sultan, leedi K'abel, Malintzin, Sacagawea ja Inanna. Kõige huvitavam muster: Malintzin ja Sacagawea näitavad, et tõlk võib muuta ajaloo käiku ka ilma troonita. Inanna laskumine allmaailma on ausalt legendina märgitud — üks vanimaid surma ja taassünni lugusid."},
  {date:"17.12.2026", title:"🌍 Kuus uut profiili: Dihyast Whina Cooperini", text:"Profiilidesse lisandusid heainfo failidest Dihya (al-Kahina), Arwa al-Sulayhi, Amina Zazzau, printsess Eréndira, Te Puea Hērangi ja Whina Cooper — nüüd on portaalis 40 naisvalitseja profiili. Kõige pikem valitsus: Arwa 71 aastat Jeemenis; kõige ausam märge: Eréndira on legend, mitte tõestatud fakt."},
  {date:"17.12.2026", title:"✍️ Nime kirjutus parandatud: :maarja :hiiekivi", text:"Portaalis kirjutatakse nimi nüüd õigesti — :maarja :hiiekivi, väikeste tähtedega ja koolonitega, nii nagu elav naine ise oma nime kirjutab. Sellel kirjutusviisil on tema jaoks juriidiline tähendus. Ka üldmõisted ja allikate pealkirjad on portaalis nüüd samas vormis: :maarjamaa, :hiiekivi, :maarja (eesnimi)."},
  {date:"17.12.2026", title:"🖼️ Pildid lisatud: Jelizaveta portreed ja paleed", text:"Portaali esilehel on nüüd Erikseni portree ja uus Pildid tab kaheksa pildiga: lapsepõlv õega (1717), Groothi ratsaportree (1743), Caravaque'i riigiportree (1750), Tocqué (1756), Eriksen (1757), van Loo (1760) ning Kadrioru loss ja Katariina palee. Portreed on avalikus omandis, allikad Wikimedia Commonsist."},
  {date:"17.12.2026", title:"💰 Elizabethi majandus: üks turg, esimesed pangad, 56-karaadine teemant", text:"Kuues süvaartikkel on portaalis: sisetollide kaotamine 1753–54, Aadli- ja Kaupmeestepank, soola- ja viinamonopol — hea pool ja varjukülg koos. Kaupmeeste tänuteemanti lugu on ausalt legendina märgitud. Profiilidesse lisandusid Sorghaghtani Beki, Mandukhai ja Nur Jahan."},
  {date:"17.12.2026", title:"🎵 Muusikaosa lisatud: „Naine suudab ühendada looduse ja inimese“", text:"Portaali tuli uus Muusika tab. Esimene laul on albumi „naine“ kümnes lugu (6:18), mis mängib algallika mängijas ühe klõpsuga."},
  {date:"17.12.2026", title:"👑 Portaal sündis: Elizabeth Petrovna Romanov keskmes", text:"Tsarinna leht muutus suursuguseks portaaliks — tabid, profiilid, uudistevoog, ajaloomoodulid ja hea osa common law ning :maarja :hiiekivi nimedega. Sisu tuleb heainfo uuringust ja uuendatakse iga käiguga."},
  {date:"17.12.2026", title:"Viis Elizabethi süvaartiklit GitHubis", text:"Elu ja valitsustsükkel, sõjad, Eesti ja Baltikum, õukond ja folkloor, võrdlus ja allikate kaart — kokku umbes 25 000 sõna kaustas heainfo/elizabeth-petrovna-romanov."},
  {date:"17.12.2026", title:"Eesti leid: Kadriorg 1746 ja tollipiiri täpsustus", text:"Keisrinna visiit Kadriorgu kestis üle nädala. Sisetollide kaotamine ei kaotanud Balti tollipiiri — see jäi kuni 1782. aastani."},
  {date:"17.12.2026", title:"Neli piirkondlikku osa valmis", text:"Euroopa ja Vene tsarinnad, Aasia, Aafrika ja Lähis-Ida, Ameerika ja Okeaania koos rahvalugudega — fakt ja legend igal pool eristatud."},
  {date:"17.12.2026", title:"Uuring käib: iga 8 minuti tagant", text:"Intensiivne faas kestab täna kella 10-ni, seejärel tunniajase sammuga. Portaali uuendatakse uuringu tulemustega umbes iga 40 minuti tagant."}
];

function renderProfiles(filter=""){
  const box=document.getElementById("profiles");
  const q=filter.trim().toLowerCase();
  const list=PROFILES.filter(p=>!q||(p.name+" "+p.region+" "+p.text).toLowerCase().includes(q));
  box.innerHTML=list.length?list.map(p=>
    `<article class="card"><h3>${p.name}</h3><p class="meta">${p.region} · ${p.years}</p><p>${p.text}</p></article>`
  ).join(""):"<p>Ühtki profiili ei leitud — proovi teist sõna.</p>";
}
function renderNews(){
  document.getElementById("news").innerHTML=NEWS.map(n=>
    `<article class="news-item"><time>${n.date}</time><h3>${n.title}</h3><p>${n.text}</p></article>`
  ).join("");
}
function showTab(name){
  document.querySelectorAll(".tabs button").forEach(b=>{const on=b.dataset.tab===name;b.classList.toggle("active",on);if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});
  document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id==="tab-"+name));
  history.replaceState(null,"","#"+name);
}
document.querySelectorAll(".tabs button").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
document.getElementById("profile-search").addEventListener("input",e=>renderProfiles(e.target.value));
renderProfiles(); renderNews();
const start=(location.hash||"#avaleht").slice(1);
if(document.getElementById("tab-"+start)) showTab(start);
document.documentElement.classList.add("ready");
