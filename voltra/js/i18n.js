/* =====================================================================
   VOLTRA — words (English + Romanian) and the language toggle
   ---------------------------------------------------------------------
   HOW TEXT WORKS
   • English page text is written straight in the HTML files.
   • Each translatable element has data-i18n="some.key".
   • The Romanian version of that element is RO["some.key"] below.
   • Quote-flow words (built by JavaScript) are in UI.en and UI.ro.
     {n}, {date} etc. are filled in automatically.

   To change English text: edit the HTML.
   To change Romanian text: edit RO below (same key).
   ===================================================================== */
(function () {
  "use strict";

  var UI = {
    en: {
      stepCount: "Step {n} of 4",
      stepDone: "Request ready",
      errProduct: "Choose what you'd like installed.",
      errStep2: "Still needed:",
      errProperty: "property type",
      errParking: "where you park",
      errRoof: "roof direction",
      errFuse: "distance to the fuse box",
      errSlot: "Pick a survey slot.",
      errName: "Add your name.",
      errContact: "Add a phone number or an email so we can confirm the date.",
      errPhone: "That phone number looks too short.",
      errEmail: "That email address doesn't look complete.",
      priceLabel: "Estimated price, fully installed",
      yearlySavings: "Yearly savings",
      payback: "Pays for itself in",
      paybackYears: "~{n} years",
      paybackMonths: "~{n} months",
      timelineLabel: "Timeline",
      timeline: "Survey within {survey} days · installed in {weeks} weeks · {install} on site",
      systemSize: "{kwp} kWp system",
      perYear: "/yr",
      miniExample: "Example: yearly savings",
      miniYours: "Your yearly savings",
      firstSlot: "First free slot: {date}",
      noteStreet: "Home chargers usually need off-street parking. The surveyor will check if a cable route is allowed where you park.",
      noteFlatCharger: "Flats need the building owner's permission. We can send them a summary of the work.",
      noteFlatSolar: "Solar on a shared roof needs agreement from the building owner, so this price is a rough guide.",
      noteNorth: "A north-facing roof makes about 40% less power, so the savings shown are lower.",
      assumptions_charger: "Savings compare charging at home overnight with public chargers, for about 7,500 miles a year. Placeholder prices for a concept site.",
      assumptions_solar: "Savings assume half the solar power is used at home and half is exported. Placeholder prices for a concept site.",
      assumptions_both: "Savings combine solar and home charging, with more solar used because the car charges in the day. Placeholder prices for a concept site.",
      product_charger: "EV charger", product_solar: "Solar panels", product_both: "Solar + EV charger",
      property_detached: "Detached", property_semi: "Semi-detached", property_terraced: "Terraced", property_bungalow: "Bungalow", property_flat: "Flat",
      parking_driveway: "driveway", parking_garage: "garage", parking_street: "street parking",
      roof_south: "south roof", roof_eastwest: "east/west roof", roof_north: "north roof", roof_flat: "flat roof",
      fuse_near: "fuse box under 5 m", fuse_mid: "fuse box 5–15 m", fuse_far: "fuse box over 15 m",
      slot_weekdayMorning: "Weekday morning", slot_weekdayAfternoon: "Weekday afternoon", slot_weekend: "Weekend",
      doneTitle: "Your survey request is ready",
      doneHint: "This is what the installer would receive, with your price attached.",
      ref: "Reference", doneProduct: "Install", donePrice: "Price range", doneSlot: "Survey", doneName: "Name", doneContact: "Contact",
      demoFlag: "Demo only: nothing was sent. On a live site this request would go straight to the installer's inbox.",
      restart: "Start a new quote",
      per_month: "/mo",
      contactMissing: "Please fill in your name, how to reach you and a message.",
      contactDone: "Demo only: your message was not sent anywhere. On a live site it would reach the team's inbox."
    },
    ro: {
      stepCount: "Pasul {n} din 4",
      stepDone: "Cerere pregătită",
      errProduct: "Alegeți ce doriți să instalăm.",
      errStep2: "Mai lipsește:",
      errProperty: "tipul locuinței",
      errParking: "unde parcați",
      errRoof: "orientarea acoperișului",
      errFuse: "distanța până la tabloul electric",
      errSlot: "Alegeți un interval pentru vizită.",
      errName: "Scrieți-vă numele.",
      errContact: "Lăsați un telefon sau un email ca să confirmăm data.",
      errPhone: "Numărul de telefon pare prea scurt.",
      errEmail: "Adresa de email nu pare completă.",
      priceLabel: "Preț estimat, cu instalare inclusă",
      yearlySavings: "Economie pe an",
      payback: "Se amortizează în",
      paybackYears: "~{n} ani",
      paybackMonths: "~{n} luni",
      timelineLabel: "Termene",
      timeline: "Vizită în {survey} zile · instalare în {weeks} săptămâni · {install} de lucru la fața locului",
      systemSize: "sistem de {kwp} kWp",
      perYear: "/an",
      miniExample: "Exemplu: economie pe an",
      miniYours: "Economia dvs. pe an",
      firstSlot: "Primul interval liber: {date}",
      noteStreet: "De obicei, o stație de acasă cere un loc de parcare propriu. La vizită verificăm dacă se poate trage cablul până unde parcați.",
      noteFlatCharger: "Pentru apartamente e nevoie de acordul administrației blocului. Le putem trimite o descriere a lucrării.",
      noteFlatSolar: "Panourile pe un acoperiș comun cer acordul administrației, așa că prețul e doar orientativ.",
      noteNorth: "Un acoperiș orientat spre nord produce cu aproximativ 40% mai puțin, deci economia afișată e mai mică.",
      assumptions_charger: "Economia compară încărcarea acasă, noaptea, cu stațiile publice, pentru aproximativ 12.000 km pe an. Prețuri orientative pentru un site concept.",
      assumptions_solar: "Economia presupune că jumătate din energie e folosită acasă și jumătate e livrată în rețea. Prețuri orientative pentru un site concept.",
      assumptions_both: "Economia adună panourile și încărcarea acasă; mașina folosește mai multă energie solară, pentru că se încarcă ziua. Prețuri orientative pentru un site concept.",
      product_charger: "Stație de încărcare", product_solar: "Panouri solare", product_both: "Panouri + stație de încărcare",
      property_detached: "Casă individuală", property_semi: "Casă cuplată", property_terraced: "Casă înșiruită", property_bungalow: "Casă pe un nivel", property_flat: "Apartament",
      parking_driveway: "curte", parking_garage: "garaj", parking_street: "parcare în stradă",
      roof_south: "acoperiș spre sud", roof_eastwest: "acoperiș est/vest", roof_north: "acoperiș spre nord", roof_flat: "acoperiș plat",
      fuse_near: "tablou sub 5 m", fuse_mid: "tablou la 5–15 m", fuse_far: "tablou peste 15 m",
      slot_weekdayMorning: "Dimineața, în zilele lucrătoare", slot_weekdayAfternoon: "După-amiaza, în zilele lucrătoare", slot_weekend: "Weekend",
      doneTitle: "Cererea de vizită e pregătită",
      doneHint: "Asta ar primi instalatorul, împreună cu prețul calculat.",
      ref: "Referință", doneProduct: "Lucrare", donePrice: "Interval de preț", doneSlot: "Vizită", doneName: "Nume", doneContact: "Contact",
      demoFlag: "Doar demo: nu s-a trimis nimic. Pe un site real, cererea ar ajunge direct în inboxul instalatorului.",
      restart: "Începeți o ofertă nouă",
      per_month: "/lună",
      contactMissing: "Completați numele, cum vă putem contacta și mesajul.",
      contactDone: "Doar demo: mesajul nu a fost trimis nicăieri. Pe un site real ar ajunge în inboxul echipei."
    }
  };

  /* Romanian page text, by data-i18n key. English is in the HTML. */
  var RO = {
    "t.home": "Voltra (concept): stații de încărcare și panouri solare, cu prețul într-un minut",
    "t.how": "Cum funcționează · Voltra (concept)",
    "t.projects": "Proiecte · Voltra (concept)",
    "t.faq": "Întrebări frecvente · Voltra (concept)",
    "t.contact": "Contact · Voltra (concept)",

    "c.skip": "Sari la conținut",
    "c.concept": "<b>Site concept</b> · Voltra este o firmă inventată, creată de CleanQuote Works pentru portofoliu. Prețurile sunt orientative și nimic din ce scrieți nu se trimite.",
    "c.portfolio": "Vezi portofoliul CleanQuote Works ↗",
    "c.navLabel": "Meniu principal",
    "c.langLabel": "Limba",
    "c.nav.how": "Cum funcționează",
    "c.nav.projects": "Proiecte",
    "c.nav.faq": "Întrebări",
    "c.nav.contact": "Contact",
    "c.getPrice": "Vreau prețul",
    "c.menu": "Meniu",
    "c.conceptProject": "Proiect concept",
    "c.footer.about": "Stații de încărcare pentru mașini electrice și panouri solare, cu preț afișat online înainte de orice vizită. Un concept de CleanQuote Works.",
    "c.footer.site": "Site",
    "c.footer.about2": "Despre acest demo",
    "c.footer.d1": "Firmă inventată, prețuri inventate",
    "c.footer.d2": "Formularele sunt demo și nu trimit nimic",
    "c.footer.d3": "Fotografii: Unsplash (sursele sunt în README)",
    "c.footer.built": "Design și programare: CleanQuote Works · Proiect concept, nu lucrare pentru un client",
    "c.footer.top": "Înapoi sus ↑",

    "h.eyebrow": "Stații de încărcare și panouri solare",
    "h.title1": "Încarci acasă,",
    "h.title2": "mergi cu soare.",
    "h.lede": "Voltra instalează stații de încărcare pentru mașini electrice și panouri solare. Răspundeți la trei întrebări și vedeți în mai puțin de un minut prețul, economia și data instalării. <strong>Un preț, nu un apel de vânzări.</strong>",
    "h.how": "Vezi cum funcționează",
    "h.s1": "Preț online",
    "h.s2": "Vizită gratuită",
    "h.s3": "Ziua instalării",
    "h.tag": "Proiect concept",
    "h.miniLabel": "Exemplu: economie pe an",
    "h.miniFoot": "Total cumulat, anii 1–6",

    "q.title": "Oferta dvs. pe loc",
    "q.s1.legend": "Pasul 1: alegeți produsul",
    "q.s1.title": "Ce să instalăm?",
    "q.s1.hint": "Alegeți una. O puteți schimba oricând.",
    "q.p.charger": "Stație de încărcare",
    "q.p.chargerSub": "Stație inteligentă de perete, 7 kW",
    "q.p.solar": "Panouri solare",
    "q.p.solarSub": "Sistem pe acoperiș, pe măsura casei",
    "q.p.both": "Ambele",
    "q.p.bothSub": "O singură vizită, iar mașina merge cu soarele dvs.",
    "q.next1": "Mai departe: casa",
    "q.s2.legend": "Pasul 2: despre casa dvs.",
    "q.s2.title": "Spuneți-ne despre casă",
    "q.s2.hint": "E bine și cu aproximație. La vizită verificăm detaliile.",
    "q.prop.legend": "Tipul locuinței",
    "q.prop.detached": "Casă individuală",
    "q.prop.semi": "Casă cuplată",
    "q.prop.terraced": "Casă înșiruită",
    "q.prop.bungalow": "Casă pe un nivel",
    "q.prop.flat": "Apartament",
    "q.park.legend": "Unde parcați?",
    "q.park.driveway": "În curte",
    "q.park.garage": "În garaj",
    "q.park.street": "În stradă",
    "q.roof.legend": "Încotro e orientat acoperișul?",
    "q.roof.south": "Sud",
    "q.roof.eastwest": "Est sau vest",
    "q.roof.north": "Nord",
    "q.roof.flat": "Acoperiș plat",
    "q.fuse.legend": "Distanța până la tabloul electric",
    "q.fuse.near": "Sub 5 m",
    "q.fuse.mid": "5–15 m",
    "q.fuse.far": "Peste 15 m",
    "q.back": "← Înapoi",
    "q.next2": "Vezi prețul",
    "q.s3.legend": "Pasul 3: prețul dvs.",
    "q.s3.title": "Intervalul de preț",
    "q.next3": "Programează vizita gratuită",
    "q.s4.legend": "Pasul 4: programați vizita",
    "q.s4.title": "Alegeți un interval",
    "q.s4.hint": "Un specialist verifică locuința și confirmă prețul. Vizita e gratuită.",
    "q.slot.legend": "Când vă convine?",
    "q.slot.am": "Dimineața, L–V",
    "q.slot.pm": "După-amiaza, L–V",
    "q.slot.we": "Weekend",
    "q.name": "Numele dvs.",
    "q.phone": "Telefon",
    "q.email": "Email",
    "q.contactHelp": "Telefon sau email, e suficient unul. Prețul calculat se atașează la cerere.",
    "q.submit": "Trimite cererea",

    "w.title1": "Trei moduri de a reduce",
    "w.title2": "factura la energie.",
    "w.lede": "Fiecare preț de mai jos vine din același calculator ca oferta de sus, deci cifra pe care o vedeți e cea de la care pornim.",
    "w.c1.t": "Stație de încărcare acasă",
    "w.c1.p": "O stație inteligentă de 7 kW pe perete. Încărcați noaptea, la tariful mic, și dimineața bateria e plină.",
    "w.from": "De la",
    "w.c2.t": "Panouri solare",
    "w.c2.p": "Panouri pe măsura acoperișului și a consumului, iar actele pentru rețea le facem noi.",
    "w.c3.badge": "Economisiți cu o singură vizită",
    "w.c3.t": "Panouri + stație",
    "w.c3.p": "O vizită, un electrician, o instalare. Stația poate încărca mașina din surplusul panourilor.",

    "p.eyebrow": "Ce include prețul",
    "p.title1": "Fără surprize",
    "p.title2": "în ziua instalării.",
    "p.lede": "Intervalul online acoperă o instalare standard. Dacă la vizită apare ceva în plus, îl vedeți în scris înainte să acceptați ceva.",
    "p.in": "Inclus",
    "p.i1": "Vizita la domiciliu și o ofertă fixă, în scris",
    "p.i2": "Echipamentul, cablurile și instalarea",
    "p.i3": "Testele de siguranță și actele necesare",
    "p.i4": "Configurarea aplicației și o explicație înainte să plecăm",
    "p.out": "Se calculează separat",
    "p.o1": "Săpături sub alei sau curte",
    "p.o2": "Înlocuirea unui tablou electric vechi",

    "pr.title1": "Trei case,",
    "pr.title2": "înainte și după.",
    "pr.lede": "Proiecte concept care arată cum se schimbă cifrele după instalare.",
    "pr.c1": "O stație la capătul unei curți lungi",
    "pr.c1p": "Costul încărcării a scăzut cu aproximativ patru cincimi.",
    "pr.c2": "Panouri pe un acoperiș est–vest",
    "pr.c2p": "Factura lunară s-a redus cam la jumătate.",
    "pr.c3": "Panouri și stație într-o singură vizită",
    "pr.c3p": "În zilele cu soare, mașina se încarcă de pe acoperiș.",

    "cta.t1": "Prețul dvs. e la",
    "cta.t2": "un minut distanță.",
    "cta.p": "Nu e nevoie de email ca să-l vedeți. Programați vizita doar dacă cifrele vă convin.",

    "how.eyebrow": "Cum funcționează",
    "how.t1": "De la preț la curent",
    "how.t2": "în patru pași.",
    "how.lede": "Vedeți prețul înainte de orice vizită. La vizită primiți o ofertă fixă, și nu se programează nimic până nu spuneți da.",
    "how.s1.t": "Prețul, online",
    "how.s1.when": "1 minut",
    "how.s1.p": "Răspundeți la trei întrebări despre casă. Calculatorul arată un interval de preț, economia pe an și cât de repede putem instala.",
    "how.s2.t": "Vizită gratuită",
    "how.s2.when": "Circa 45 de minute",
    "how.s2.p": "Un specialist vine în intervalul ales și verifică:",
    "how.s2.l1": "tabloul electric și branșamentul",
    "how.s2.l2": "traseul cablului până la stație sau invertor",
    "how.s2.l3": "starea acoperișului, umbra și spațiul pentru panouri",
    "how.s2.p2": "Primiți oferta fixă, în scris, în aceeași zi.",
    "how.s3.t": "Ziua instalării",
    "how.s3.when": "De la o jumătate de zi la 2 zile",
    "how.s3.p": "O singură echipă calificată face totul: montaj, cabluri, teste de siguranță și acte. Curentul se oprește cam o oră, și vă anunțăm dinainte.",
    "how.s4.t": "După instalare",
    "how.s4.when": "Timp de 5 ani",
    "how.s4.p": "Configurăm aplicația împreună, vă arătăm orele cele mai ieftine pentru încărcare și garantăm lucrarea 5 ani. Dacă ceva nu merge, răspundem în două zile lucrătoare.",
    "how.why.t1": "De ce un interval,",
    "how.why.t2": "nu o singură cifră?",
    "how.why.p": "Două case cu aceleași răspunsuri pot fi diferite: un tablou vechi, un traseu de cablu complicat, un colț de acoperiș în umbră. Intervalul acoperă o instalare standard. După vizită, îl înlocuim cu un singur preț fix.",
    "how.time.t": "Termene obișnuite",
    "how.time.c": "1–2 săptămâni",
    "how.time.s": "3–6 săptămâni",
    "how.time.b": "4–6 săptămâni, instalare în 2 zile",
    "how.time.note": "Panourile durează mai mult, pentru că operatorul rețelei trebuie anunțat înainte să fie pornite.",

    "pj.eyebrow": "Proiecte",
    "pj.t1": "Trei case,",
    "pj.t2": "înainte și după.",
    "pj.lede": "Sunt proiecte concept, făcute pentru acest demo. Casele și cifrele sunt inventate, ca să arate cum ar putea arăta o pagină reală cu studii de caz, iar fotografiile sunt exemple de pe Unsplash.",
    "pj.photoNote": "Fotografie de exemplu de pe Unsplash, nu casa descrisă.",
    "pj.c1.alt": "Un cablu de încărcare conectat la o mașină electrică argintie",
    "pj.c1.t1": "O stație la capătul",
    "pj.c1.t2": "unei curți lungi.",
    "pj.c1.meta": "Casă cuplată · stație inteligentă de 7 kW · la 14 m de tabloul electric",
    "pj.before": "Înainte",
    "pj.after": "După",
    "pj.c1.k1": "Costul încărcării",
    "pj.c1.k2": "Unde",
    "pj.c1.b2": "Stații publice, de 3 ori pe săptămână",
    "pj.c1.a2": "Acasă, peste noapte",
    "pj.c1.p": "Cablul lung e exact detaliul pe care calculatorul îl include când alegeți „5–15 m” sau „peste 15 m”. Instalarea a durat o dimineață.",
    "pj.c2.alt": "Panouri solare pe acoperișul cu țiglă al unei case de culoare crem",
    "pj.c2.t1": "Panouri pe un",
    "pj.c2.t2": "acoperiș est–vest.",
    "pj.c2.meta": "Casă pe un nivel · sistem solar de 4,0 kWp · panouri pe ambele pante",
    "pj.c2.k1": "Factura la curent",
    "pj.c2.k2": "Produs acasă",
    "pj.c2.b2": "Nimic",
    "pj.c2.a2": "Circa 4.250 kWh pe an",
    "pj.c2.p": "Panourile spre est și vest produc mai puțin la amiază, dar mai mult dimineața și seara, exact când familia consumă.",
    "pj.c3.alt": "O casă cu panouri solare pe acoperiș, deasupra unui garaj dublu",
    "pj.c3.t1": "Panouri și stație",
    "pj.c3.t2": "într-o singură vizită.",
    "pj.c3.meta": "Casă individuală · panouri de 5,2 kWp + stație de 7 kW în garaj",
    "pj.c3.k1": "Factură + încărcare",
    "pj.c3.k2": "Vizite necesare",
    "pj.c3.b2": "2 firme diferite",
    "pj.c3.a2": "O echipă, 2 zile",
    "pj.c3.p": "Modul solar al stației încarcă mașina din surplusul de peste zi, așa că mai multă energie de pe acoperiș e folosită acasă, nu vândută ieftin în rețea.",
    "pj.cta1": "Cum ar arăta",
    "pj.cta2": "„după”-ul dvs.?",

    "faq.eyebrow": "Întrebări frecvente",
    "faq.t1": "Răspunsuri clare",
    "faq.t2": "înainte să programați.",
    "faq.lede": "Subvenții, garanție și termene, cele trei lucruri despre care întreabă oamenii cel mai des.",
    "faq.g1": "Subvenții",
    "faq.q1": "Pot primi o subvenție?",
    "faq.a1": "Se poate. Programele se schimbă des și depind de localitate și de cine deține casa. La vizită verificăm pentru ce vă calificați în acea săptămână și vă ajutăm cu actele.",
    "faq.q2": "Subvenția e inclusă în prețul online?",
    "faq.a2": "Nu. Intervalul online este prețul întreg, fără subvenții. Scădem subvenția doar după ce e confirmată în scris, așa că prețul nu crește dacă subvenția nu se aprobă.",
    "faq.q3": "Locuiesc cu chirie. Pot avea totuși o stație?",
    "faq.a3": "Da, cu acordul scris al proprietarului. Îi putem trimite o scurtă descriere a lucrării, ca să fie mai ușor.",
    "faq.g2": "Garanție",
    "faq.q4": "Ce garanție primesc?",
    "faq.a4": "Cinci ani pentru manopera noastră. Echipamentul are și garanția producătorului: de obicei 3 ani pentru stații, circa 10 pentru invertoare, iar multe panouri au garanție de producție de 25 de ani. Oferta arată condițiile exacte pentru produsele montate.",
    "faq.q5": "Ce se întâmplă dacă ceva nu mai funcționează?",
    "faq.a5": "Ne anunțați și răspundem în două zile lucrătoare. Dacă e în garanție, vizita și reparația nu costă nimic.",
    "faq.g3": "Termene",
    "faq.q6": "Cât durează de la ofertă la instalare?",
    "faq.a6": "Circa 1–2 săptămâni pentru o stație, 3–6 săptămâni pentru panouri și 4–6 săptămâni pentru ambele. Panourile durează mai mult, pentru că operatorul rețelei trebuie anunțat.",
    "faq.q7": "Cât durează ziua instalării?",
    "faq.a7": "O stație durează cam o jumătate de zi. Panourile, 1–2 zile, plus montarea și demontarea schelei.",
    "faq.q8": "Trebuie să fiu acasă?",
    "faq.a8": "La vizită și la începutul și sfârșitul zilei de instalare, ca să vă arătăm cum funcționează totul.",
    "faq.q9": "Mașina mea merge cu stația?",
    "faq.a9": "Aproape sigur. Majoritatea mașinilor electrice și hibride plug-in vândute în Europa folosesc aceeași mufă, Type 2. Spuneți-ne modelul la vizită și confirmăm.",
    "faq.more": "Mai aveți o întrebare?",
    "faq.ask": "Întrebați-ne direct",

    "ct.eyebrow": "Contact",
    "ct.t1": "Vorbiți cu un om,",
    "ct.t2": "nu cu un call center.",
    "ct.lede": "Pentru preț, calculatorul e cel mai rapid. Pentru orice altceva, scrieți-ne și răspundem într-o zi lucrătoare.",
    "ct.email": "Email",
    "ct.phone": "Telefon",
    "ct.phoneV": "Fără telefon: acesta e un demo",
    "ct.hours": "Program",
    "ct.hoursV": "L–V 8:00–18:00, sâmbătă 9:00–13:00",
    "ct.area": "Zonă",
    "ct.areaV": "Firmă inventată, deci fără adresă reală",
    "ct.formT": "Trimiteți un mesaj",
    "ct.reach": "Telefon sau email",
    "ct.topic": "Subiect",
    "ct.o1": "O întrebare înainte să programez",
    "ct.o2": "O instalare existentă",
    "ct.o3": "Altceva",
    "ct.msg": "Mesaj",
    "ct.send": "Trimite mesajul"
  };

  /* ---------------- toggle logic (no need to edit) ---------------- */
  var KEY = "voltra-lang";
  var listeners = [];
  var originals = new Map();

  function pickInitial() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "ro" || q === "en") return q;
    try { var s = localStorage.getItem(KEY); if (s === "ro" || s === "en") return s; } catch (e) {}
    return (navigator.language || "").toLowerCase().indexOf("ro") === 0 ? "ro" : "en";
  }
  var lang = pickInitial();

  function fill(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) { return vars && vars[k] != null ? vars[k] : ""; });
  }

  function t(key, vars) {
    var s = (UI[lang] && UI[lang][key] != null) ? UI[lang][key] : UI.en[key];
    return fill(s == null ? key : s, vars);
  }

  function money(n) {
    var m = window.VOLTRA_CONFIG.markets[lang] || window.VOLTRA_CONFIG.markets.en;
    var num = new Intl.NumberFormat(m.locale, { maximumFractionDigits: 0 }).format(Math.round(n));
    return m.symbolBefore ? m.symbol + num : num + "\u00a0" + m.symbol;
  }

  function apply() {
    document.documentElement.lang = lang === "ro" ? "ro" : "en-GB";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (!originals.has(el)) originals.set(el, el.innerHTML);
      var key = el.getAttribute("data-i18n");
      el.innerHTML = lang === "ro" && RO[key] != null ? RO[key] : originals.get(el);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":"), attr = p[0], key = p[1];
        var store = "data-en-" + attr;
        if (!el.hasAttribute(store)) el.setAttribute(store, el.getAttribute(attr) || "");
        el.setAttribute(attr, lang === "ro" && RO[key] != null ? RO[key] : el.getAttribute(store));
      });
    });
    document.querySelectorAll(".lang [data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
  }

  function setLang(l) {
    if (l !== "en" && l !== "ro") return;
    lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    apply();
    listeners.forEach(function (fn) { fn(lang); });
  }

  window.VoltraI18n = {
    get lang() { return lang; },
    t: t, money: money, setLang: setLang,
    onChange: function (fn) { listeners.push(fn); }
  };

  apply();
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".lang [data-lang]");
    if (b) setLang(b.getAttribute("data-lang"));
  });
})();
