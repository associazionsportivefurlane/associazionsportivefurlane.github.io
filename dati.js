/* ============================================================
   ASF · DATI DEL SITO
   Per aggiornare il sito di solito basta questo file.

   APPUNTAMENTI -> APONTAMENTS
   GIOCATORI    -> ROSE.m / ROSE.f : [numero, 'Nome', 'Cognome', 'foto/zuiadors/cognome-nome.webp']
                   Un 1 alla fine mette il numero davanti alla foto (vedi Lascala).
                   La foto e' facoltativa: senza foto la figurina mostra solo numero e nome.
   STAFF        -> STAFF
   PARTITE      -> EUROPEADA (2024) e PARTIDIS (amichevoli)
   GALLERIE     -> FOTOS : [file, didascalia friulano, italiano, inglese]
   PREMI        -> PREMIS
   ============================================================ */

/* Prossimi appuntamenti: la home mostra da sola il primo non ancora passato.
   data, pagina, [titolo], [descrizione], [testo del bottone] - sempre friulano, italiano, inglese */
const APONTAMENTS = [
  {d:'2027-02-01', p:'premis',
   t:['dîs ai Premi Acuile','giorni ai Premi Acuile','days to the Premi Acuile'],
   s:['Lunis 1 di Fevrâr 2027, aes 18:00, te sede di CrediFriuli a Udin','Lunedì 1 febbraio 2027, ore 18:00, nella sede di CrediFriuli a Udine','Monday 1 February 2027, 6 pm, at the CrediFriuli headquarters in Udin'],
   b:['Viôt il premi','Vai al premio','About the awards']},
  {d:'2027-04-11', p:'furl-run',
   t:['dîs ae FURL-RUN','giorni alla FURL-RUN','days to FURL-RUN'],
   s:['Domenie ai 11 di Avrîl 2027, di Glemone a Aquilee, pai 950 agns de Patrie dal Friûl','Domenica 11 aprile 2027, da Gemona ad Aquileia, per i 950 anni della Patria del Friuli','Sunday 11 April 2027, from Glemone to Aquilee, for the 950 years of the Patrie dal Friûl'],
   b:['Cor cun nô','Corri con noi','Run with us']}
];

const ROSE = {
  m: [
    [1,'Carlo','Alessio','foto/zuiadors/alessio-carlo.webp'],[2,'Luca','Trevisan','foto/zuiadors/trevisan-luca.webp'],[3,'Matteo','Almberger','foto/zuiadors/almberger-matteo.webp'],[4,'Simone','Lizzi','foto/zuiadors/lizzi-simone.webp'],[5,'Davide','Tosolini','foto/zuiadors/tosolini-davide.webp'],
    [6,'Luca','Vettoretto','foto/zuiadors/vettoretto-luca.webp'],[7,'Antonio','Cucchiaro','foto/zuiadors/cucchiaro-antonio.webp'],[8,'Andrea','Osso Armellino','foto/zuiadors/osso-armellino-andrea.webp'],
    [9,'Francesco','Costa','foto/zuiadors/costa-francesco.webp'],[10,'Luca','Lascala','foto/zuiadors/lascala-luca.webp',1],[11,'Morris','Nagostinis','foto/zuiadors/nagostinis-morris.webp'],
    [12,'Manuel','Lizzi','foto/zuiadors/lizzi-manuel.webp',1],[13,'Leonardo','Campana','foto/zuiadors/campana-leonardo.webp'],[14,'Federico','Nadalini','foto/zuiadors/nadalini-federico.webp'],
    [15,'Mattia','Solari','foto/zuiadors/solari-mattia.webp'],[16,'Mattia','Durat','foto/zuiadors/durat-mattia.webp',1],[17,'Omar','Clarini D’Angelo','foto/zuiadors/clarini-dangelo-omar.webp'],[18,'Mattia','Specogna','foto/zuiadors/specogna-mattia.webp'],
    [19,'Nicola','Tonizzo','foto/zuiadors/tonizzo-nicola.webp'],[20,'Enrico','Ruffo','foto/zuiadors/ruffo-enrico.webp']
  ],
  /* masculine, amichevulis 2025-2026: par rûl, [non, cognon] */
  a: [
    [['Portîrs', 'Portieri', 'Goalkeepers'], [['Carlo','Alessio'],['Stefano','De Monte'],['Eric','Spollero'],['Alex','Vidizzoni']]],
    [['Difensôrs', 'Difensori', 'Defenders'], [['Matteo','Almberger'],['Antonio','Cucchiaro'],['Simone','Duca'],['Alessandro','Gabrieucig'],['Luca','Iuri'],['Filippo','Lavia'],['Cristian','Libri'],['Federico','Mocchiutti'],['Federico','Nadalini'],['Luca','Trevisan'],['Luca','Vettoretto'],['Filippo','Zuliani']]],
    [['Centricjampiscj', 'Centrocampisti', 'Midfielders'], [['Daniele','Beltrame'],['Igor','Cargnelutti'],['Kevin','Dalla Bona'],['Davide','Del Piero'],['Alessandro','Fabris'],['Manuel','Grillo'],['Luca','Lascala'],['Simone','Lizzi'],['Marco','Michelutto'],['Mattia','Solari'],['Mattia','Specogna'],['Mattia','Strussiat'],['Lorenzo','Venturini']]],
    [['Atacants', 'Attaccanti', 'Forwards'], [['Riccardo','Comisso'],['Nicola','Corradin'],['Francesco','Costa'],['Tommaso','Del Fabbro'],['Davide','Fiorenzo'],['Giacomo','Lavia'],['Morris','Nagostinis'],['Sebastiano','Sicco'],['Cristian','Zucchiatti']]]
  ],
  /* feminine: par rûl, [non, cognon] */
  f: [
    [['Portieris', 'Portieri', 'Goalkeepers'], [['Valentina','Dorbolò'],['Serena','Ferroli'],['Naike','Turchet']]],
    [['Difensoris', 'Difensori', 'Defenders'], [['Martina','Comello'],['Elisa','Donda'],['Chiara','Durigon'],['Nicole','Fava'],['Elisa','Gori'],['Giada','Molaro'],['Francesca','Moroso'],['Debora','Piovesan'],['Ambra','Pochero'],['Eleonora','Pozzecco'],['Chiara','Valenti']]],
    [['Centricjampistis', 'Centrocampiste', 'Midfielders'], [['Sara','Bottaccin'],['Victoria','Codarin'],['Elisabetta','Desiati'],['Nice','Matiz'],['Maria Grazia','Narduzzi'],['Emily','Pian'],['Emma','Sialino'],['Serena','Sperandio'],['Alessia','Tuttino']]],
    [['Atacantis', 'Attaccanti', 'Forwards'], [['Alice','Biancuzzi'],['Elena','Govetto'],['Alice','Guizzo'],['Gaia','Lorenzini'],['Matilda','Loschi'],['Gaia','Milan'],['Ingrid','Traverso'],['Sara','Veritti'],['Michela','Zanetti'],['Maria','Zuliani']]]
  ]
};

const STAFF = [
  [['Mister','Mister','Head coach'],'Mauro Lizzi'],
  [['Vice alenadôr','Vice allenatore','Assistant coach'],'Devid Trangoni'],
  [['Preparadôr dai portîrs','Preparatore dei portieri','Goalkeeping coach'],'Franco Toso'],
  [['Fisioterapist','Fisioterapista','Physiotherapist'],'Alessandro Galasso'],
  [['Dirigjents','Dirigenti','Team managers'],'Rizzardo Piani, Simone Specogna'],
  [['Coordenadôr gjenerâl','Coordinatore generale','General coordinator'],'Gabriele Violino'],
  [['President','Presidente','President'],'Daniele Puntel']
];

const STAFF_F = [
  [['Mister','Mister','Head coach'],'Marco Rossi'],
  [['Vice alenadôr','Vice allenatore','Assistant coach'],'Alessandro Campi'],
  [['Preparadôr des portieris','Preparatore delle portiere','Goalkeeping coach'],'Franco Toso'],
  [['Dirigjent','Dirigente','Team manager'],'Domenico Desiati'],
  [['Coordenadôr gjenerâl','Coordinatore generale','General coordinator'],'Gabriele Violino'],
  [['President','Presidente','President'],'Daniele Puntel']
];

/* Stemis des nazionâls: s:'non' tes partidis */
const STEMIS = {
  ocitanie:'foto/stemis/ocitanie.webp',
  groenlande:'foto/stemis/groenlande.webp',
  oberschlesien:'foto/stemis/oberschlesien.webp',
  sudtirol:'foto/stemis/sudtirol.webp',
  zile:'foto/stemis/zile.webp',
  ladins:'foto/stemis/ladins.webp',
  triestina:'foto/stemis/triestina.webp',
  sydslesvig:'foto/stemis/sydslesvig.webp',
  ongjarie:'foto/stemis/ongjarie.webp',
  rumanie:'foto/stemis/rumanie.webp',
  serps:'foto/stemis/serps.webp'
};

/* Europeada 2024, in ordine di gioco: f = fase, b = avversario, n = chi sono, m = marcatori */
const EUROPEADA = [
  {f:['Gjirons','Gironi','Group stage'], s:'zile', b:'Zile', n:['Slovens in Italie','Sloveni in Italia','Slovenes in Italy'], r:[4,2], m:'Tonizzo, Osso Armellino, Costa, Ruffo (r.)'},
  {f:['Gjirons','Gironi','Group stage'], s:'rumanie', b:['Ongjarês di Rumanie','Ungheresi di Romania','Hungarians of Romania'], r:[4,1], m:'Ruffo, Costa, Specogna, Costa'},
  {f:['Gjirons','Gironi','Group stage'], s:'ongjarie', b:['Todescs di Ongjarie','Tedeschi d’Ungheria','Germans of Hungary'], r:[8,3], m:'Costa, S. Lizzi, Costa, Costa, Tosolini, Costa, Solari, Campana'},
  {f:['Cuarts di finâl','Quarti di finale','Quarter-final'], s:'oberschlesien', b:'Oberschlesien', n:['Todescs di Polonie','Tedeschi di Polonia','Germans of Poland'], r:[2,1], m:'Clarini, Nagostinis'},
  {f:['Semifinâl','Semifinale','Semi-final'], s:'sydslesvig', b:'Sydslesvig', n:['Danês di Gjermanie','Danesi di Germania','Danes of Germany'], r:[3,0], m:'Lascala, Campana, Ruffo'},
  {f:['Finâl · Flensburg, 6 di Lui','Finale · Flensburg, 6 luglio','Final · Flensburg, 6 July'], s:'ocitanie', b:['Ocitanie','Occitania','Occitania'], r:[2,0], m:'Tonizzo, Costa'}
];

/* Amichevoli, dalla piu' recente. g = m/f, m = marcatori. Con r:null la partita resta nascosta */
const PARTIDIS = [
  {d:'2026-06-13', g:'m', s:'sudtirol', b:'Südtirol', r:[1,2], l:['Glemone, stadi Simonetti','Gemona, stadio Simonetti','Glemone, Simonetti stadium'], m:'Corradin'},
  {d:'2026-05-31', g:'m', s:'groenlande', b:['Groenlande','Groenlandia','Greenland'], r:[5,0], l:['Manzan, stadi Giuseppe Morigi','Manzano, stadio Giuseppe Morigi','Manzan, Giuseppe Morigi stadium'], m:['Lizzi, Del Fabbro, Costa, autogol, Cucchiaro','Lizzi, Del Fabbro, Costa, autogol, Cucchiaro','Lizzi, Del Fabbro, Costa, own goal, Cucchiaro']},
  {d:'2025-06-21', g:'m', s:'ocitanie', b:['Ocitanie','Occitania','Occitania'], r:[4,0], l:['Sante Marie la Lungje','Santa Maria la Longa','Sante Marie la Lungje'], m:'Del Fabbro, Cucchiaro, Comisso, Trevisan'},
  {d:'2025-06-14', g:'m', b:'Nova Gorica', r:[1,1], l:['Gurize, Sant’Andrea','Gorizia, Sant’Andrea','Gurize, Sant’Andrea'], m:'Comisso'},
  {d:'2025-06-08', g:'m', s:'serps', b:['Serps di Cravuazie','Serbi di Croazia','Serbs of Croatia'], r:[4,1], l:['Flaiban, stadi Remigio Picco','Flaibano, stadio Remigio Picco','Flaiban, Remigio Picco stadium'], m:'Cucchiaro, Nagostinis, Del Fabbro, Del Piero'},
  {d:'2026-06-13', g:'f', s:'sudtirol', b:'Südtirol', r:[0,3], l:['Glemone, stadi Simonetti','Gemona, stadio Simonetti','Glemone, Simonetti stadium']},
  {d:'2025-06-21', g:'f', s:'ocitanie', b:['Ocitanie','Occitania','Occitania'], r:[2,0], l:['Sante Marie la Lungje','Santa Maria la Longa','Sante Marie la Lungje']},
  {d:'2025-06-14', g:'f', s:'ladins', b:['Ladinis','Ladine','Ladins'], r:[9,0], l:['Gurize, stadi Enzo Bearzot','Gorizia, stadio Enzo Bearzot','Gurize, Enzo Bearzot stadium']},
  {d:'2025-06-05', g:'f', s:'triestina', b:'Triestina', r:[0,2], l:['Martignà, cjase de Selezion dal Friûl','Martignacco, casa della Selezione friulana','Martignà, home of the Friûl team']}
];

const FOTOS = {
  selezion: [
    ['foto/trofeu.jpg','Il capitani al alce il trofeu, Flensburg 2024','Il capitano alza il trofeo, Flensburg 2024','The captain lifts the trophy, Flensburg 2024'],
    ['foto/bandiere.jpg','Lascala cu la bandiere dal Friûl, Flensburg 2024','Lascala con la bandiera del Friuli, Flensburg 2024','Lascala with the flag of Friûl, Flensburg 2024'],
    ['foto/scivolade.jpg','Osso Armellino e Clarini D’Angelo cuintri Ocitanie','Osso Armellino e Clarini D’Angelo contro l’Occitania','Osso Armellino and Clarini D’Angelo against Occitania'],
    ['foto/tir.jpg','Friûl cuintri Ocitanie, Europeada 2024','Friuli contro Occitania, Europeada 2024','Friûl against Occitania, Europeada 2024'],
    ['foto/friul-sudtirol.jpg','Friûl–Südtirol feminine, Glemone 2026','Friuli–Südtirol femminile, Gemona 2026','Friûl–Südtirol women, Glemone 2026'],
    ['foto/selezion-identitat.jpg','Identitât, autonomie, dirits. Foto: FotoMatch','Identità, autonomia, diritti. Foto: FotoMatch','Identity, autonomy, rights. Photo: FotoMatch'],
    ['foto/scuele-furlane.jpg','Scuele furlane, un nestri dirit','Scuola friulana, un nostro diritto','Friulian schooling, our right']
  ],
  /* FURL-RUN: [file, 1 se la foto e' larga]. Ogni riga riempie 4 posti: larga = 2, alta = 1.
     L'ultimo posto e' il riquadro giallo con la data, aggiunto dalla pagina */
  furlrun: [
    ['foto/fr-1.jpg'],['foto/fr-8.jpg',1],['foto/fr-6.jpg'],
    ['foto/fr-7.jpg',1],['foto/fr-3.jpg'],['foto/corse-4.jpg'],
    ['foto/fr-2.jpg'],['foto/fr-14.jpg',1],['foto/fr-12.jpg'],
    ['foto/fr-13.jpg'],['foto/corse-2.jpg'],['foto/corse-3.jpg']
  ]
};

const PREMIS = [
  {n:3, d:'2026-01-29', v:[
    ['Tara Dragaš','Acuile assolude · gjinastiche ritmiche','Aquila assoluta · ginnastica ritmica','Eagle of the year · rhythmic gymnastics'],
    ['Josef Marvucic','Zovine acuile · canotaç','Giovane aquila · canottaggio','Young eagle · rowing'],
    ['Luca Da Prato','Atlete paralimpic · nadâ','Atleta paralimpico · nuoto','Paralympic athlete · swimming'],
    ['Marina Paveglio','Master · corse in mont','Master · corsa in montagna','Masters · mountain running'],
    ['Atletica 2000','Societât sportive','Società sportiva','Sports club'],
    ['Francesco Tonizzo','Gjornalist sportîf','Giornalista sportivo','Sports journalist'],
    ['Andrea Marcon','Dirigjent','Dirigente','Sports executive'],
    ['Brigata Rualis','Premi speciâl','Premio speciale','Special award']]},
  {n:2, d:'2025-01-30', v:[
    ['Sintayehu Vissa','Acuile assolude · atletiche','Aquila assoluta · atletica','Eagle of the year · athletics'],
    ['Davide Stella','Zovine acuile · ciclisim','Giovane aquila · ciclismo','Young eagle · cycling'],
    ['Giada Rossi','Atlete paralimpiche · tenis di taule','Atleta paralimpica · tennistavolo','Paralympic athlete · table tennis'],
    ['Mara Navarria','Premi ae cariere · scherme','Premio alla carriera · scherma','Career award · fencing'],
    ['SMaL','Societât sportive · gjinastiche artistiche','Società sportiva · ginnastica artistica','Sports club · artistic gymnastics'],
    ['Francesca Spangaro','Gjornaliste sportive','Giornalista sportiva','Sports journalist'],
    ['Gianni De Paoli','Dirigjent · CDA Talmassons','Dirigente · CDA Talmassons','Sports executive · CDA Talmassons'],
    ['Pinte e Spalti','Premi speciâl','Premio speciale','Special award']]},
  {n:1, d:'2024-02-01', v:[
    ['Jonathan Milan','Acuile assolude · ciclisim','Aquila assoluta · ciclismo','Eagle of the year · cycling'],
    ['Asya Tavano','Zovine acuile · judo','Giovane aquila · judo','Young eagle · judo'],
    ['Katia Aere','Atlete paralimpiche · handbike','Atleta paralimpica · handbike','Paralympic athlete · handbike'],
    ['Bruno Pizzul','Premi ae cariere','Premio alla carriera','Career award'],
    ['Canoa San Giorgio','Societât sportive · canoe','Società sportiva · canoa','Sports club · canoeing'],
    ['Renato Damiani','Gjornalist sportîf','Giornalista sportivo','Sports journalist'],
    ['Davide Micalich','Dirigjent · UEB Cividât','Dirigente · UEB Cividale','Sports executive · UEB Cividât']]}
];

/* Cope Friûl 2026: [steme, scuadre par furlan, non uficiâl, Comun fur, Comun it] */
const COPE = [
  ["foto/cope-stemis/blessan.webp", "Blessan", "Blessanese", "Basilian", "Basiliano"],
  ["foto/cope-stemis/cicunins.webp", "Cicunins", "CAR Ciconicco", "Feagne", "Fagagna"],
  ["foto/cope-stemis/coloret.webp", "Colorêt di Montalban", "Colloredo M.A.", "Colorêt di Montalban", "Colloredo di Monte Albano"],
  ["foto/cope-stemis/fare.webp", "Fare", "Farra Calcio", "Fare", "Farra d'Isonzo"],
  ["foto/cope-stemis/flumignan.webp", "Flumignan", "Flumignano", "Talmassons", "Talmassons"],
  ["foto/cope-stemis/listize.webp", "Listize", "Comunale Lestizza", "Listize", "Lestizza"],
  ["foto/cope-stemis/majan.webp", "Maian", "Majanese", "Maian", "Majano"],
  ["foto/cope-stemis/mania.webp", "Manià", "Maniago", "Manià", "Maniago"],
  ["foto/cope-stemis/muimans.webp", "Muimans", "Moimacco", "Muimans", "Moimacco"],
  ["foto/cope-stemis/pagna.webp", "Pagnà", "Palmarket Pagnacco", "Pagnà", "Pagnacco"],
  ["foto/cope-stemis/pucui.webp", "Puçui", "Pozzuolo del Friuli", "Puçui", "Pozzuolo del Friuli"],
  ["foto/cope-stemis/santemarie.webp", "Sante Marie", "Santamaria", "Sante Marie la Lungje", "Santa Maria la Longa"],
  ["foto/cope-stemis/vivar.webp", "Vivâr", "Vivarina", "Vivâr", "Vivaro"]
];

/* tabelon de Cope Friûl 2026.  [turni, puest, 'date', [scuadre, gôi], [scuadre, gôi], cui che al passe (0/1), note ('r' rigôrs, 's' suplementârs), link]
   lis scuadris a son i nons dai files in foto/cope-stemis/ */
const TC = 'https://www.tuttocampo.it/', TG = TC + '2025-26/FriuliVeneziaGiulia/TerzaCategoria/GironeCopeFriul2026/Giornata';
const QF = 'https://www.calciofvg.live/cope-friul-trofeo-credifriuli-2026-ecco-le-final-four/';
const TABELON = [
  ['p','a1','2026-05-15',['vivar',6],['majan',0],0,'',TG+1],
  ['p','a2','2026-05-18',['flumignan',0],['pagna',3],1,'',TG+1],
  ['p','b1','2026-05-15',['fare',2],['listize',6],1,'',TG+1],
  ['p','b2','2026-05-15',['muimans',3],['blessan',1],0,'s',TG+1],
  ['p','b3','2026-05-15',['cicunins',2],['pucui',2],1,'r',TC+'FriuliVeneziaGiulia/TerzaCategoria/GironeCopeFriul2026/Partita/1.5'],
  ['c','a1','2026-05-22',['mania',6],['vivar',6],0,'r',QF],
  ['c','a2','2026-05-22',['pagna',0],['santemarie',2],1,'',QF],
  ['c','b1','2026-05-22',['listize',1],['muimans',0],0,'',QF],
  ['c','b2','2026-05-23',['pucui',1],['coloret',2],1,'',QF],
  ['s','a1','2026-05-29',['santemarie',0],['mania',1],1,'',TG+3],
  ['s','b1','2026-05-29',['coloret',2],['listize',0],0,'',TG+3],
  ['f','f','2026-06-02',['mania',1],['coloret',3],1,'s','https://www.friuligol.it/articolo/la-finale-comelli-da-favola-il-colloredo-alza-la-prima-cope-dal-friul']
];
