/* ============================================================
   ASF · DATI DEL SITO
   Per aggiornare il sito di solito basta questo file.

   GIOCATORI  -> ROSE.m / ROSE.f : [numero, "Nome", "Cognome", "foto/zuiadors/cognome.webp"]
                 La foto e' facoltativa: senza foto la figurina mostra il numero.
   PARTITE    -> PARTIDIS, dalla piu' recente. Risultato mancante: null
   GALLERIE   -> FOTOS : [file, didascalia friulano, italiano, inglese]
   PREMI      -> PREMIS
   ============================================================ */

const FURL_RUN = '2027-04-11';

const ROSE = {
  m: [
    [1,'Francesco','Costa'],[2,'Omar','Clarini D’Angelo'],[3,'Mattia','Specogna'],[4,'Alessandro','Rigo'],
    [5,'Manuel','Lizzi'],[6,'Simone','Lizzi'],[7,'Antonio','Cucchiaro'],[8,'Luca','Vettoretto'],
    [9,'Enrico','Ruffo'],[10,'Matteo','Almberger'],[11,'Mattia','Solari'],[12,'Davide','Fiorenzo'],
    [13,'Andrea','Osso-Armellino'],[14,'Luca','Lascala'],[15,'Carlo','Alessio'],[16,'Nicola','Tonizzo'],
    [17,'Davide','Tosolini'],[18,'Luca','Trevisan'],[19,'Mattia','Alessio'],[20,'Mattia','Durat'],
    [24,'Morris','Nagostinis'],[24,'Gabriele','Violino'],[25,'Alessandro','Galasso'],[26,'Leonardo','Campana']
  ],
  f: []
};

const PARTIDIS = [
  {d:'2026-06-13', g:'m', a:'Friûl', b:'Südtirol', r:null, l:['Glemone','Gemona','Glemone']},
  {d:'2026-06-13', g:'f', a:'Friûl', b:'Südtirol', r:null, l:['Glemone','Gemona','Glemone']},
  {d:'2026-05-31', g:'m', a:'Friûl', b:['Groenlande','Groenlandia','Greenland'], r:[5,0], l:['Manzan','Manzano','Manzan']},
  {d:'2024-07-06', g:'m', a:['Ocitanie','Occitania','Occitania'], b:'Friûl', r:[0,2], l:['Flensburg · finâl Europeada','Flensburg · finale Europeada','Flensburg · Europeada final']}
];

const FOTOS = {
  selezion: [
    ['foto/trofeu.jpg','Il capitani al alce il trofeu, Flensburg 2024','Il capitano alza il trofeo, Flensburg 2024','The captain lifts the trophy, Flensburg 2024'],
    ['foto/tir.jpg','Friûl cuintri Ocitanie, Europeada 2024','Friuli contro Occitania, Europeada 2024','Friûl against Occitania, Europeada 2024'],
    ['foto/friul-sudtirol.jpg','Friûl–Südtirol feminine, Glemone 2026','Friuli–Südtirol femminile, Gemona 2026','Friûl–Südtirol women, Glemone 2026'],
    ['foto/selezion-identitat.jpg','Identitât, autonomie, dirits. Foto: FotoMatch','Identità, autonomia, diritti. Foto: FotoMatch','Identity, autonomy, rights. Photo: FotoMatch'],
    ['foto/scuele-furlane.jpg','Scuele furlane, un nestri dirit','Scuola friulana, un nostro diritto','Friulian schooling, our right']
  ],
  furlrun: [
    ['foto/corse-4.jpg','La tedofore cul testimoni','La tedofora con il testimone','A runner with the baton'],
    ['foto/corse-1.jpg','Di corse, adun','Di corsa, insieme','Running together'],
    ['foto/corse-3.jpg','Il testimoni al passe di man in man','Il testimone passa di mano in mano','The baton goes from hand to hand'],
    ['foto/corse-2.jpg','Su lis stradis dal Friûl','Sulle strade del Friuli','On the roads of Friûl']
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
    ['Mara Navarria','Premi ae cariere · scherme','Premio alla carriera · scherma','Career award · fencing'],
    ['Giada Rossi','Atlete paralimpiche','Atleta paralimpica','Paralympic athlete'],
    ['Gianni De Paoli','Premi speciâl · CDA Talmassons','Premio speciale · CDA Talmassons','Special award · CDA Talmassons']]},
  {n:1, d:'2024-02-01', v:[
    ['Davide Micalich','UEB Cividât','UEB Cividale','UEB Cividât'],
    ['Canoa San Giorgio','Societât sportive','Società sportiva','Sports club']]}
];
