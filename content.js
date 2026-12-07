/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE TRADING & DISTRIBUTION — SKEDARI JUAJ
   =====================================================================
   Ky është i vetmi skedar që duhet ta ndryshoni rregullisht.
   Këtu ndodhen: kontakti, kategoritë e produkteve, hapat e procesit
   dhe të gjitha fjalët e ndërfaqes.

   Nëse ndryshoni tekstin e një butoni ose etikete, ndryshojeni vetëm
   këtu — ai përditësohet në tërë faqen.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. KONTAKTI
   DISPLAY_PHONE  — numri ashtu si e sheh vizitori
   CALL_PHONE     — numri që thirret: kodi i shtetit + shifrat, pa hapësira
   --------------------------------------------------------------------- */
const DISPLAY_PHONE = "+383 49 588 211";
const CALL_PHONE    = "+38349588211";
const EMAIL         = "info@zonegroup-ks.com";

const CITY          = "Prishtinë & Mitrovicë";
const COUNTRY       = "Kosovë";
const LAST_UPDATED  = "Gusht 2026";

/* ---------------------------------------------------------------------
   2. FJALËT E NDËRFAQES
   Ndryshoni këtu nëse doni formulim tjetër në tërë faqen.
   KUJDES: fjalët e segmenteve ("Teknologji", "Industri", "Furnizim")
   përdoren edhe te butonat e filtrit në index.html. Nëse i ndryshoni
   këtu, ndryshojini edhe atje — përndryshe filtri nuk gjen asgjë.
   --------------------------------------------------------------------- */
const TEXT = {
  /* Butonat */
  butoniOferte:      "Kërko ofertë",
  butoniDetajet:     "Detajet",
  butoniTelefono:    "Telefono",
  butoniOfertaKateg: "Kërko ofertë për këtë kategori",

  /* Etiketat e kartelës dhe panelit */
  specKodi:          "Kodi",
  specSegmenti:      "Segmenti",
  specModeli:        "Modeli",
  specGrupet:        "Grupe produktesh",
  njesiaGrupe:       "grupe produktesh",   /* përdoret brenda fjalisë: "6 grupe produktesh" */
  grupetProduktesh:  "Çfarë përfshin kjo kategori",
  perdoretNga:       "Përdoret zakonisht nga",
  shikoDetajet:      "Shiko detajet për",

  /* Numërimi te shiriti i filtrit */
  kategori:          "kategori",
  kategoriNjejes:    "kategori",
  bosh:              "Asnjë kategori në këtë segment. Telefononi",
  boshFund:          "dhe pyesni për çfarë kërkoni.",

  /* Shënimi nën butonin e telefonit në panel */
  shenimiThirrjes:   "Përmendni kategorinë kur telefononi —",

  /* Formulari */
  formTitull:        "Kërko ofertë",
  formZgjidh:        "Zgjidhni çfarë ju nevojitet",
  formGabimEmri:     "Shkruani emrin dhe mbiemrin.",
  formGabimKontakt:  "Shkruani një email ose numër telefoni ku t’ju kontaktojmë.",
  formGabimEmail:    "Kontrolloni adresën e email-it.",
  formGabimKategori: "Zgjidhni së paku një kategori.",
  formGabimMesazhi:  "Shkruani shkurt çfarë ju nevojitet.",
  formSukses:        "Kërkesa u përgatit. Programi juaj i email-it do të hapet me të dhënat e plotësuara — dërgojeni mesazhin për ta finalizuar.",
  formSukses2:       "Nëse email-i nuk hapet, telefononi ose na shkruani në",

  /* Foto që mungon */
  shtoFoto:          "SHTO FOTO"
};

/* ---------------------------------------------------------------------
   3. KATEGORITË
   Për të shtuar një kategori: kopjoni një bllok nga { deri te }, bashkë
   me presjen pas tij, ngjiteni dhe ndryshoni vlerat.
   Për të hequr një kategori: fshini tërë bllokun dhe presjen e tij.

   segment  — duhet të jetë "Teknologji", "Industri" ose "Furnizim"
   modes    — "Shumicë", "Pakicë", "Projekt" (sa të doni prej tyre)
   image    — emri i skedarit në dosjen images, pa shkronja shqipe
   --------------------------------------------------------------------- */
const categories = [

  {
    code: "EL-01",
    title: "Elektronikë",
    segment: "Teknologji",
    tagline: "Pajisje elektronike për shtëpi, zyrë dhe biznes.",
    summary: "Pajisje elektronike dhe aksesorë për përdorim shtëpiak, profesional dhe komercial, të furnizuara me shumicë ose me pakicë.",
    details: "Kategoria e elektronikës mbulon pajisje për përdorim të përditshëm dhe pajisje profesionale për ambiente pune. Portofoli përshtatet sipas kërkesës: për një porosi individuale, për pajisjen e një zyre të re, ose për furnizim të vazhdueshëm të një rrjeti objektesh. Për sasi më të mëdha përgatitet ofertë e veçantë sipas listës që na dërgoni.",
    items: [
      "Pajisje elektronike për shtëpi",
      "Pajisje elektronike për zyre dhe biznes",
      "Aksesorë dhe pjesë shtesë",
      "Pajisje teknike për përdorim profesional",
      "Pajisje mbështetëse dhe furnizim me rrymë"
    ],
    clients: ["Zyra", "Hotele", "Restorante", "Objekte komerciale", "Klientë individualë"],
    modes: ["Shumicë", "Pakicë", "Projekt"],
    image: "images/elektronike.svg"
  },

  {
    code: "TK-02",
    title: "Pajisje telekomunikuese",
    segment: "Teknologji",
    tagline: "Pajisje profesionale për lidhje dhe komunikim.",
    summary: "Pajisje telekomunikuese dhe komponentë për infrastrukturë lidhjeje, të furnizuara për operatorë, kontraktorë dhe projekte teknike.",
    details: "Furnizojmë pajisje telekomunikuese për ndërtim, zgjerim dhe mirëmbajtje të infrastrukturës së lidhjes. Kjo kategori punon më së shpeshti sipas specifikimit teknik: na dërgoni listën ose specifikimin e projektit dhe ne përgatisim ofertën me pajisjet përkatëse. Për pjesë që nuk mbahen në gjendje të rregullt, aktivizohet procesi i sourcing-ut.",
    items: [
      "Telecom equipment",
      "Fiber equipment dhe komponentë",
      "Rack accessories",
      "Pajisje komunikimi",
      "Aksesorë dhe pjesë lidhëse"
    ],
    clients: ["Operatorë", "Kontraktorë", "Integratorë teknikë", "Institucione"],
    modes: ["Shumicë", "Projekt"],
    image: "images/telekom.svg"
  },

  {
    code: "IT-03",
    title: "Kompjuterë & IT",
    segment: "Teknologji",
    tagline: "Nga një pajisje deri te pajisja e tërë zyrës.",
    summary: "Kompjuterë, laptopë, monitorë, serverë dhe pajisje mbështetëse IT për blerje individuale dhe për furnizim biznesi.",
    details: "Kjo kategori mbulon si blerjen individuale ashtu edhe furnizimin e organizuar të bizneseve. Për një zyre të re ose për zëvendësim të pajisjeve ekzistuese, punojmë sipas listës: numri i vendeve të punës, specifikimi i kërkuar dhe afati. Përgatitja e ofertës bëhet sipas konfigurimit që ju nevojitet, jo sipas një pakete të gatshme.",
    items: [
      "Desktop computers dhe workstations",
      "Laptops",
      "Monitorë",
      "Servers dhe storage",
      "UPS dhe pajisje mbrojtëse",
      "Peripherals dhe aksesorë"
    ],
    clients: ["Zyra dhe kompani", "Institucione", "Shkolla", "Klientë individualë"],
    modes: ["Shumicë", "Pakicë", "Projekt"],
    image: "images/kompjutere-it.svg"
  },

  {
    code: "NW-04",
    title: "Networking",
    segment: "Teknologji",
    tagline: "Infrastrukturë rrjeti për zyra, objekte dhe projekte.",
    summary: "Routers, switches, access points dhe aksesorë rrjeti për ndërtim dhe zgjerim të infrastrukturës.",
    details: "Furnizojmë pajisje rrjeti për zyra, objekte komerciale dhe projekte teknike — nga një zyre e vetme deri te objekte me disa kate ose disa lokacione. Punojmë me specifikim: sipërfaqja, numri i pikave, kërkesat e lidhjes. Kur projekti ka edhe pjesë telekomunikuese ose pajisje IT, të gjitha koordinohen si një furnizim i vetëm.",
    items: [
      "Routers",
      "Switches",
      "Access Points",
      "Network accessories",
      "Kabllo dhe komponentë lidhjeje",
      "Rack dhe pajisje mbështetëse"
    ],
    clients: ["Zyra", "Hotele", "Integratorë", "Kontraktorë", "Institucione"],
    modes: ["Shumicë", "Pakicë", "Projekt"],
    image: "images/networking.svg"
  },

  {
    code: "IN-05",
    title: "Pajisje industriale",
    segment: "Industri",
    tagline: "Pajisje profesionale për kërkesa profesionale.",
    summary: "Pajisje elektrike, komponentë industrialë dhe sisteme për instalime e projekte teknike.",
    details: "Kategoria industriale punon gjithmonë sipas specifikimit. Kërkesat këtu janë teknike dhe konkrete, prandaj procesi fillon me listën ose specifikimin tuaj dhe vazhdon me verifikimin e disponueshmërisë para se të konfirmohet oferta. Për komponentë të veçantë ose sasi më të mëdha, furnizimi organizohet në faza sipas ecurisë së punimeve.",
    items: [
      "Pajisje elektrike",
      "Komponentë industrialë",
      "Pajisje për instalime",
      "Sisteme për projekte teknike",
      "Pajisje mbështetëse për punishte"
    ],
    clients: ["Fabrika", "Kontraktorë", "Kompani ndërtimore", "Inxhinierë", "Investitorë"],
    modes: ["Shumicë", "Projekt"],
    image: "images/industriale.svg"
  },

  {
    code: "TE-06",
    title: "Pajisje teknike",
    segment: "Industri",
    tagline: "Pajisje matëse, vegla dhe aksesorë profesionalë.",
    summary: "Pajisje matëse, vegla profesionale dhe aksesorë teknikë për punë instalimi, mirëmbajtjeje dhe kontrolli.",
    details: "Pajisje teknike për ekipe që punojnë në terren dhe në punishte: matje, kontroll, instalim dhe mirëmbajtje. Furnizohen individualisht ose si set i plotë për një ekip. Për kompanitë që kanë nevojë për plotësim të rregullt të veglave dhe materialit harxhues, organizohet furnizim periodik sipas listës së dakorduar.",
    items: [
      "Pajisje matëse",
      "Vegla profesionale",
      "Aksesorë teknikë",
      "Pajisje kontrolli dhe testimi",
      "Material mbështetës për instalime"
    ],
    clients: ["Ekipe instalimi", "Mirëmbajtje", "Kontraktorë", "Punishte teknike"],
    modes: ["Shumicë", "Pakicë", "Projekt"],
    image: "images/teknike.svg"
  },

  {
    code: "AK-07",
    title: "Aksesorë & komponentë",
    segment: "Furnizim",
    tagline: "Pjesët e vogla që e mbajnë punën në ecje.",
    summary: "Kabllo, lidhëse, komponentë dhe material mbështetës — pjesa e furnizimit që kërkohet më shpesh dhe përsëritet.",
    details: "Aksesorët dhe komponentët janë kategoria që përsëritet: kabllo, lidhëse, pjesë rezervë dhe material mbështetës që nevojiten vazhdimisht. Për këtë arsye kjo kategori punon më mirë me furnizim periodik — një listë e dakorduar që plotësohet në intervale të rregullta, pa pasur nevojë të kërkohet çdo herë nga fillimi.",
    items: [
      "Kabllo dhe lidhëse",
      "Komponentë dhe pjesë rezervë",
      "Aksesorë për pajisje IT dhe rrjeti",
      "Material harxhues teknik",
      "Pjesë mbështetëse për instalime"
    ],
    clients: ["Biznese", "Ekipe teknike", "Resellerë", "Partnerë furnizimi"],
    modes: ["Shumicë", "Pakicë"],
    image: "images/aksesore.svg"
  },

  {
    code: "PR-08",
    title: "Furnizim projektesh",
    segment: "Furnizim",
    tagline: "Një partner për furnizimin e gjithë projektit.",
    summary: "Furnizim i koordinuar i një projekti të tërë — disa kategori, një listë, një pikë kontakti.",
    details: "Kur një projekt kërkon pajisje nga disa kategori njëkohësisht, koordinimi kushton më shumë kohë se vetë blerja. Kjo kategori ekziston pikërisht për atë: ju dërgoni specifikimin ose listën e pajisjeve, ne e kthejmë si një ofertë të vetme dhe e organizojmë furnizimin sipas fazave të projektit, me një pikë kontakti nga fillimi deri te dorëzimi.",
    items: [
      "Pajisje IT dhe kompjuterike",
      "Pajisje telekomunikuese",
      "Pajisje rrjeti",
      "Elektronikë dhe pajisje teknike",
      "Pajisje industriale dhe komponentë",
      "Materiale sipas specifikimit"
    ],
    clients: ["Kontraktorë", "Integratorë", "Inxhinierë", "Kompani ndërtimore", "Investitorë", "Institucione"],
    modes: ["Projekt", "Shumicë"],
    image: "images/projekte.svg"
  }

];

/* ---------------------------------------------------------------------
   4. NGA POROSIA TE DORËZIMI
   Hapat e procesit. Numërimi bëhet automatikisht.
   --------------------------------------------------------------------- */
const processSteps = [
  { title: "Kërkesa",     note: "Na dërgoni listën, specifikimin ose vetëm përshkrimin e asaj që ju nevojitet." },
  { title: "Oferta",      note: "E analizojmë kërkesën, verifikojmë disponueshmërinë dhe përgatisim ofertën." },
  { title: "Konfirmimi",  note: "Konfirmoni pozicionet, sasitë dhe kushtet e furnizimit." },
  { title: "Përgatitja",  note: "Porosia mblidhet, kontrollohet dhe paketohet për dërgesë." },
  { title: "Logjistika",  note: "Koordinohet transporti dhe caktohet lokacioni i dorëzimit." },
  { title: "Dorëzimi",    note: "Porosia dorëzohet dhe mbetemi në dispozicion edhe pas furnizimit." }
];

/* ---------------------------------------------------------------------
   5. FURNIZIM PËR PROJEKTE — rrjedha teknike
   --------------------------------------------------------------------- */
const projectFlow = [
  "Specifikimi teknik",
  "Lista e pajisjeve",
  "Sourcing",
  "Oferta",
  "Furnizimi",
  "Dorëzimi në projekt"
];

/* ---------------------------------------------------------------------
   6. SOURCING — për produkte që nuk mbahen në gjendje të rregullt
   --------------------------------------------------------------------- */
const sourcingFlow = [
  "Kërkesa",
  "Specifikimi",
  "Sourcing",
  "Oferta",
  "Porosia",
  "Dërgesa"
];

/* ---------------------------------------------------------------------
   7. PSE ZONE TRADING & DISTRIBUTION
   --------------------------------------------------------------------- */
const reasons = [
  { title: "Portofol i gjerë",        note: "Disa kategori produktesh te një furnitor i vetëm, nga elektronika te pajisjet industriale." },
  { title: "Shumicë dhe pakicë",      note: "Punojmë me sasi të mëdha për biznese dhe me porosi individuale për klientë." },
  { title: "Furnizim për projekte",   note: "Lista e plotë e pajisjeve trajtohet si një furnizim i vetëm, sipas fazave të projektit." },
  { title: "Distribuim i organizuar", note: "Pranim, organizim, përgatitje të porosive dhe dërgesa të koordinuara." },
  { title: "Logjistikë",              note: "Dërgesa të planifikuara dhe furnizim në lokacione të ndryshme." },
  { title: "Sourcing sipas kërkesës", note: "Nëse produkti nuk mbahet në gjendje të rregullt, e kërkojmë sipas specifikimit." },
  { title: "Oferta të personalizuara", note: "Oferta përgatitet sipas listës, sasisë dhe kushteve tuaja." },
  { title: "Një pikë kontakti",       note: "I njëjti bashkëbisedues nga kërkesa e parë deri te dorëzimi." },
  { title: "Mbështetje profesionale", note: "Këshillim para blerjes dhe mbështetje edhe pas furnizimit." }
];

/* ---------------------------------------------------------------------
   8. SI FUNKSIONON
   --------------------------------------------------------------------- */
const howItWorks = [
  "Na dërgoni kërkesën",
  "Analizojmë produktet dhe sasitë",
  "Përgatisim ofertën",
  "Konfirmojmë disponueshmërinë dhe kushtet",
  "Organizojmë furnizimin",
  "Përgatisim porosinë",
  "Koordinojmë transportin dhe dorëzimin",
  "Ofrojmë mbështetje pas furnizimit"
];

/* ---------------------------------------------------------------------
   9. OPSIONET E FORMULARIT
   Këto shfaqen si zgjedhje te seksioni "Kërko ofertë".
   --------------------------------------------------------------------- */
const quoteOptions = [
  "Elektronikë",
  "Pajisje telekomunikuese",
  "Kompjuterë & IT",
  "Pajisje industriale",
  "Networking",
  "Pajisje teknike",
  "Furnizim me shumicë",
  "Furnizim projekti",
  "Sourcing",
  "Distribuim"
];

const clientTypes = ["Biznes", "Institucion", "Projekt / kontraktor", "Klient individual"];

const volumeOptions = [
  "Porosi e vetme",
  "Sasi të mesme",
  "Sasi të mëdha / shumicë",
  "Furnizim i vazhdueshëm"
];

window.ZONE_CONFIG = {
  DISPLAY_PHONE, CALL_PHONE, EMAIL, CITY, COUNTRY, LAST_UPDATED,
  TEXT, categories, processSteps, projectFlow, sourcingFlow,
  reasons, howItWorks, quoteOptions, clientTypes, volumeOptions
};
