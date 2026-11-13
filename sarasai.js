// ETC gidas – VAIDMENYS, KONTROLINIAI SĄRAŠAI, ESCAPE PLANAI, MOKYMOSI TEMOS
// Šaltiniai: ETC vertinimo lapas (A, B, C, Escape, komandos darbas, gydymo kokybė), ETC įgūdžių lapas
// (darbo vietos schema, vaistų lentelės, kraujo suderinamumas), ETC vadovas 5.0 (2026), TCCC vaistų vadovas,
// kuopos pirminio ištyrimo tvarka: A – komandos vadas; B – visa apžiūra iki 2 min; C – iškart PVK/IO, kraujo grupė, gliukozė.
// Sąrašo punktas: { t: tekstas, s: [papunkčiai], g: kam skirta, k: true – svarbiausias, i: paaiškinimas mokymosi režimui }
// { h: 'Antraštė' } – skyriaus antraštė sąraše (nežymima).
// Sąrašo nebūtini laukai (rodomi po sąrašu): pastaba, vaizdai [{src, cap, salt, orig, origLb}], saltinis.
window.ETC = window.ETC || {};

(function () {
const E = window.ETC;
const KOMP = 'Pagal kompetenciją', MED = 'Medicinos personalui', GYD = 'Gydytojui', INT = 'Intubuojantiems gydytojams';
const link = (href, t, s) => `<a class="row" href="${href}"><div>${t}${s ? '<small>' + s + '</small>' : ''}</div><span class="ar">›</span></a>`;

E.versija = '2026-11-13 v57 (patikros pataisos: 9-Line koordinačių tikrinimas ir DTG, sąrašų žymėjimai po atnaujinimo, laiko juosta per vidurnaktį, 10 s triažas, pranešimo apie klaidą langas)';
// Pranešimų priėmimo adresas: Google Apps Script žiniatinklio programos /exec URL (žr. tools/atsiliepimai.gs)
E.atsiliepimai = { url: 'https://script.google.com/macros/s/AKfycbyUpzDmAClJ40FMltkHi21Ozc4PpItRr3u6yy4rU0DKNGe7JkRBnOr0y42wLwpJcBau/exec' };

// ───────── VAIDMENYS ─────────
E.vaidmenys = [
  { id: 'A', cls: 'rA', pav: 'A komandos narys – kvėpavimo takai, komandos vadas', sub: 'Kvėpavimo takai · vadas', lists: ['a-pas', 'atmist', 'a-pir', 'a-plan', 'a-ant'], vadovas: true,
    aprasymas: '<b>Vieta:</b> prie paciento galvūgalio. A narys yra ir komandos vadas: veda instruktažą, atlieka 5 s apžiūrą ir garsiai paskelbia Planą A arba Escape planą, nusprendžia, kaip priimamas ATMISTER perdavimas (stabilus – klauso visa komanda, nestabilus – A garsiai perduoda svarbiausius faktus), užtikrina kvėpavimo takus ir deguonį, vertina neurologiją, renka B ir C radinius, perskirsto darbą, po pirminės apžiūros atlieka „10 už 10“ ir planuoja tolesnį kelią. Antrinėje apžiūroje – galva, veidas, anamnezė (AMPLE) ir radinių apibendrinimas.' },
  { id: 'B', cls: 'rB', pav: 'B komandos narys – kvėpavimas', sub: 'Kvėpavimas', lists: ['b-pas', 'b-pir', 'b-ant'],
    aprasymas: '<b>Vieta:</b> vienoje paciento pusėje, šalia echoskopo. Visiškai atidengia pacientą, uždeda EKG ir SpO₂, apžiūri kaklą ir krūtinės ląstą, taip pat pilvą, dubenį, tarpvietę ir galūnes dėl kraujavimo. Visą apžiūrą stetoskopu ir rankomis atlieka ne ilgiau nei per 2 min ir <b>tik tada</b> praneša radinius A nariui. <b>Išimtis</b> – gyvybei pavojinga būklė: apie ją praneša iškart. Radęs nestabilų dubenį ar kraujo tarpvietėje, dubens diržą uždeda kartu su C. Kartu su C apverčia pacientą ir apžiūri nugarą – <b>prieš e-FAST</b>. Drenavimas ir e-FAST – pagal kompetenciją. Antrinėje apžiūroje atlieka A nario nurodytas procedūras ir padeda C nariui.' },
  { id: 'C', cls: 'rC', pav: 'C komandos narys – kraujotaka', sub: 'Kraujotaka', lists: ['c-pas', 'c-pir', 'c-ant'],
    aprasymas: '<b>Vieta:</b> kitoje paciento pusėje, prie stovo skysčiams ir infuzomatams. <b>Nelaukdamas A nurodymo</b> (nestabiliam – iškart atvykus, stabiliam – išklausęs ATMISTER) įveda PVK arba intrakaulinę (IO) adatą ir visiems pacientams nustato kraujo grupę ir gliukozę. Uždeda AKS manžetę, vertina šoko požymius ir aiškiai pasako, ar pacientas yra hemoraginiame šoke. Kartu su B uždeda dubens diržą ir verčia pacientą ant šono. Ruošia vaistus ir kraujo komponentus, rūpinasi hipotermijos prevencija.' }
];

// ───────── ESCAPE PLANAI ─────────
E.escape = ['esc-kraujas', 'esc-kt', 'esc-tss'];

E.sarasai = {
  'esc-kraujas': {
    title: 'Masyvus kraujavimas', short: 'Kraujavimas',
    intro: 'Komandos vadas (A) aiškiai paskelbia prioritetinę problemą. Pirminė apžiūra netęsiama, kol kraujavimas nesustabdytas.',
    items: [
      { t: 'A (komandos vadas) aiškiai paskelbė: masyvus kraujavimas', k: true },
      { t: 'B ir C nariams nurodyta stabdyti kraujavimą', k: true },
      { t: 'Taikytas tiesioginis spaudimas' },
      { t: 'Uždėtas turniketas, pažymėtas laikas', k: true, i: 'Pradžios ekrane spauskite kortelę „Turniketas“ → „Dabar“.' },
      { t: 'Žaizda tamponuota hemostatine marle' },
      { t: 'Įtariant kraujavimą iš dubens – uždėtas dubens diržas' },
      { t: 'Skirta traneksamo rūgštis (kuo anksčiau, geriausia per 90 min, ne vėliau kaip per 3 val.)', g: MED },
      { t: 'Skirti kraujo komponentai / aktyvuotas masinio kraujavimo protokolas', g: MED },
      { t: 'Esant kraujo transfuzijai – užtikrintas kalcio kiekis', g: MED },
      { t: 'Kraujavimą sustabdžius – grįžtama prie Plano A' }
    ]
  },
  'esc-kt': {
    title: 'Kvėpavimo takų obstrukcija', short: 'Kvėpavimo takai',
    intro: 'Komandos vadas (A) aiškiai paskelbia prioritetinę problemą ir paskirsto užduotis.',
    items: [
      { t: 'A (komandos vadas) aiškiai paskelbė: kvėpavimo takų obstrukcija', k: true },
      { t: 'B nariui nurodyta ruošti kriko rinkinį', g: KOMP, k: true },
      { t: 'Pakviesta ekspertinė pagalba', k: true },
      { t: 'Atsiurbti kvėpavimo takai' },
      { t: 'Pabandyta atverti kvėpavimo takus', k: true },
      { t: 'Nesąmoningam – įdėtas orofaringinis vamzdelis, jei dar neįdėtas' },
      { t: 'Įdėta laringinė kaukė', g: KOMP },
      { t: 'Ventiliuojama ambu maišu' },
      { t: 'Padidintas deguonies srautas' }
    ]
  },
  'esc-tss': {
    title: 'Trauminis širdies sustojimas', short: 'Širdies sustojimas',
    intro: 'ETC vertinimo lapo elementai (paskelbtas TCA, pradėtas TCA algoritmas, sprendimas nutraukti) išskleisti pagal ERC / RCUK 2025 ir ETC vadovo 5.0 6a skyrių: C, A ir B grįžtamas priežastis šalina vienu metu, prieš krūtinės paspaudimus; adrenalinas – tik pašalinus priežastis ir pradėjus perpilti kraują (#39).',
    items: [
      { t: 'A (komandos vadas) – paskelbta: trauminis širdies sustojimas, pažymėtas laikas', k: true },
      { t: 'C – išorinio kraujavimo kontrolė (turniketas, tamponavimas), dubens diržas', k: true },
      { t: 'C – kraujas / skysčiai per IO – masyvaus kraujavimo protokolas', g: MED },
      { t: 'A – kvėpavimo takai ir oksigenacija – ventiliacija su O₂', k: true },
      { t: 'B – abipusė torakostomija (pirštinė / adata)', g: KOMP, k: true },
      { t: 'A (komandos vadas) – grįžtamos priežastys gydomos pirmiau nei paspaudimai: hipovolemija, hipoksija, įtampos pneumotoraksas, tamponada', k: true },
      { t: 'Kiaurinis krūtinės sužeidimas – galima tamponada: skubi evakuacija chirurgui' },
      { t: 'A (komandos vadas) – kraujotaka neatsistato pašalinus priežastis: sprendimas nutraukti, laikas užrašytas' }
    ],
    pastaba: 'Mūšio lauke (TCCC) sprogimo ar kiaurinės traumos sužeistajam be gyvybės ženklų CPR nedaroma – prieš tai atlikus abipusę adatinę dekompresiją, jei liemens trauma (#39).',
    vaizdai: [{ src: 'img/etc5/etc5-p117-tca-erc2025.webp', cap: 'ERC TCA 2025 algoritmas', salt: 'ETC vadovas 5.0 (2026), lietuviškas vertimas (2026-10-20), PDF 121 psl., 1 pav.', orig: 'https://publications.europeantraumacourse.com/view/242042611/117/', origLb: 'Originalas (EN), 117 psl.' }],
    saltinis: 'ERC / RCUK 2025 (trauminis širdies sustojimas); ETC 5.0'
  },

  // ───────── A – komandos vadas ─────────
  'a-pas': {
    title: 'A – instruktažas ir pasiruošimas', short: 'Pasiruošimas',
    intro: 'A narys – komandos vadas. Vieta – prie paciento galvūgalio. Šalia: kvėpavimo takų priemonės ir drenai, atsiurbėjas, DPV ir deguonis.',
    items: [
      { h: 'Komandos instruktažas' },
      { t: 'Komandos nariai prisistatė vieni kitiems' },
      { t: 'Pasidalinta informacija prieš atvykimą (ATMISTER)' },
      { t: 'Patikrintos narių kompetencijos, jaunesniems paskirta vyresniųjų parama' },
      { t: 'Paskirstyti vaidmenys: A, B, C, rašytojas', k: true },
      { t: 'Suformuluotas Planas A', k: true },
      { t: 'Aptartas Planas B ir Escape planai', s: ['Skubus perkėlimas į operacinę', 'Netikėtas širdies sustojimas', 'Masyvus kraujavimas, kvėpavimo takų obstrukcija'] },
      { t: 'Įvertintas papildomų išteklių poreikis', s: ['Personalas (pvz., vyresnis kolega)', 'Įranga: masinio kraujo perpylimo sistema, sudėtingų kvėpavimo takų rinkinys'] },
      { t: 'Informuoti: kraujo bankas, radiologija, operacinė, intensyvioji terapija' },
      { t: 'Vartojant antikoaguliantų – iš anksto paruoštas jų poveikio panaikinimas', g: MED },
      { t: 'Laikomasi standartinių atsargumo priemonių' },
      { t: 'Kiekvienas narys patikrino savo įrangą, visi žino, kaip kviesti pagalbą' },
      { t: 'Patalpa ir skysčiai pašildyti' },
      { t: 'Nariai galėjo užduoti klausimus ir išsakyti abejones' },
      { h: 'A įranga' },
      { t: 'Paruošta visa bazinė ir pažangi kvėpavimo takų įranga', k: true },
      { t: 'Atsiurbėjas paruoštas ir veikia' },
      { t: 'DPV patikrintas ir paruoštas' },
      { t: 'Paruoštas deguonies šaltinis: koncentratorius / balionai' },
      { t: 'Paruošti kaklo įtvaras, galvos fiksatoriai ir juostos' },
      { t: 'Escape planas: laringinė kaukė, kriko rinkinys, paskirtas kriko atlikėjas', k: true },
      { t: 'Paruošta analgezija', g: MED },
      { t: 'RSI kontrolinis sąrašas, jei planuojama bendroji anestezija', g: INT }
    ]
  },
  'atmist': {
    title: 'ATMISTER perdavimas', short: 'ATMISTER',
    intro: 'Vienoda perdavimo struktūra padeda neprarasti informacijos. Po 5 s apžiūros A nusprendžia: stabilus pacientas – visa komanda trumpai išklauso ATMISTER ir tik tada pradeda; nestabilus – perdavimą priima A, B ir C iškart pradeda pirminę apžiūrą (C – PVK / IO), A garsiai perduoda svarbiausius faktus. Esant Escape – perdavimas sutrumpinamas.',
    items: [
      { t: 'A – amžius, lytis, svarbi anamnezė', s: ['Pvz., nėštumas, antikoaguliantai (varfarinas)'] },
      { t: 'T – traumos laikas', k: true, i: 'Pažymėkite paciento faile (kortelė „Trauma“) – kortelė „TXA iki“ parodys terminą.' },
      { t: 'M – mechanizmas', s: ['Bendras mechanizmas: eismo įvykis, dūris ir kt.', 'Rizikos veiksniai: įstrigimas, apvirtimas, išmetimas iš transporto priemonės, kritimas iš aukščio'] },
      { t: 'I – įtariami sužalojimai' },
      { t: 'S – požymiai ir simptomai', s: ['Kvėpavimo dažnis, SpO₂', 'Širdies susitraukimų dažnis, kraujospūdis', 'GKS, židininis neurologinis deficitas', 'Skausmas', 'Gyvybinių funkcijų tendencijos'] },
      { t: 'T – taikytas gydymas ir kas numatoma atvykus', k: true, s: ['Turniketai ir jų uždėjimo laikas', 'Kitos intervencijos', 'Skirti vaistai', 'Kas numatoma (pvz., masinė transfuzija)'] },
      { t: 'E – numatomas atvykimo laikas; perduodant – svarbūs radiniai (pvz., e-FAST, gliukozė)' },
      { t: 'R – ko reikia iš anksto: kraujas, specialistai, operacinė, KT' }
    ]
  },
  'a-pir': {
    title: 'A – pirminė apžiūra', short: 'Pirminė',
    intro: 'Nestabilus pacientas – C narys iškart pats įveda PVK / IO ir nustato kraujo grupę bei gliukozę, nurodymo nereikia; stabilus – pirmiau visa komanda išklauso ATMISTER. B narys radinius praneša baigęs visą apžiūrą (iki 2 min), gyvybei pavojingą būklę – iškart.',
    items: [
      { h: '5 sekundžių apžiūra' },
      { t: 'Atlikta 5 s apžiūra – vertinimo trikampis', k: true, s: ['Socialinė sąveika: ramus / susijaudinęs / nėra', 'Kvėpavimo pastangos: normalios / padidėjusios / nėra', 'Odos perfuzija: rožinė / blyški, marmuruota / nėra'],
        i: 'Plačiau – tema „ETC eiga“.' },
      { t: 'Atmesta: masyvus kraujavimas, kvėpavimo takų obstrukcija, trauminis širdies sustojimas', k: true },
      { t: 'Garsiai paskelbta: tęsiamas Planas A arba aktyvuojamas Escape planas', k: true },
      { t: 'Perimtas ATMISTER perdavimas (skirtukas ATMISTER)', s: ['Stabilus – išklauso visa komanda, tada pradedama', 'Nestabilus – priima A, B ir C pradeda apžiūrą', 'Escape – perdavimas sutrumpinamas'] },
      { h: 'Kvėpavimo takai ir neurologija' },
      { t: 'Įvertintas kvėpavimo takų praeinamumas', k: true, s: ['Laisvi', 'Obstrukcija – užkritęs liežuvis / skystis / tinimas'], i: 'Įgūdžiai #2, #3.' },
      { t: 'Apžiūrėta burnos ertmė', s: ['Atsiurbti: nereikia / reikia'] },
      { t: 'Įvertintas orofaringinio vamzdelio poreikis (koma / obstrukcija)', i: 'Įgūdis #6.' },
      { t: 'Įvertintas kvėpavimo nepakankamumas ir deguonies poreikis', s: ['Deguonies nereikia', 'Nosies kaniulės, deguonis < 6 l/min', 'Deguonies kaukė, deguonis > 6 l/min'], i: 'Įgūdžiai #4, #5.' },
      { t: 'Įvertinta, ar gerai ventiliuojasi plaučiai', s: ['Ventiliacija ambu maišu: nereikia / reikia'], i: 'Įgūdis #7.' },
      { t: 'Įvertinta, ar pakankamai deguonies patenka į plaučius', s: ['Pakankamai / nepakankamai'] },
      { t: 'Įvertinta, ar nereikia eskaluoti kvėpavimo takų valdymo', k: true,
        s: ['Paskelbta didelės rizikos kriko situacija', 'Pakviesta ekspertinė pagalba dėl intubacijos', 'Pabandyta atsiurbti',
            'Orofaringinis vamzdelis (nesąmoningam)', 'Ventiliacija dviese su OPA / NPA, ~500 ml, 10/min', 'Orofaringinis vamzdelis pakeistas laringine kauke',
            'Padidintas deguonies srautas'],
        i: 'Įgūdis #8. Kvėpavimo takų planai A–D ir Vortex principas – tema „Kvėpavimo takai ir krūtinė“.' },
      { t: 'Įvertinta neurologija', s: ['AVPU', 'Vyzdžių dydis ir reakcija į šviesą', 'Galūnių motorika – simetriška / nesimetriška', 'Sąmoningam – trumpa AMPLE (alergijos, antikoaguliantai)'], i: 'Įgūdis #12.' },
      { h: 'Komandos valdymas' },
      { t: 'Gauti B nario radiniai: po visos apžiūros ir po e-FAST', k: true, i: 'Uždaro ciklo (closed-loop) komunikacija: pakartokite, ką išgirdote.' },
      { t: 'Gauti C nario duomenys: prieiga, kraujo grupė, gliukozė, šoko požymiai' },
      { t: 'Darbas perskirstytas pagal klinikinę situaciją' },
      { t: 'Prireikus aktyvuotas masinio kraujavimo protokolas' },
      { t: 'Iškilus netikėtai problemai – paskelbtas STOP (10 už 10)' }
    ]
  },
  'a-plan': {
    title: 'A – po pirminės apžiūros', short: 'Planavimas',
    intro: 'Apibendrinimas ir planavimas – ne ilgiau nei 5 min.',
    items: [
      { t: 'Atlikta „10 už 10“ – radiniai peržiūrėti pagal algoritmą', k: true },
      { t: 'Su komanda aptartas pirminis gydymas / planas', k: true },
      { t: 'Įvertintas atsakas į gydymą' },
      { t: 'Įvertintas skausmas (0–10), skirta titruojama analgezija', g: MED, i: 'Žr. temą „Skausmo malšinimas“.' },
      { t: 'Visi komandos nariai žino paciento problemas ir ištyrimo / gydymo etapą' },
      { t: 'Patikrinti gydymo tikslai (sąrašas „Gydymo tikslai ir kokybė“)' },
      { t: 'Nuspręsta dėl tolesnio kelio: vaizdiniai tyrimai, operacinė, intensyvioji terapija, pervežimas', i: 'Nestabilus – tik e-FAST ir rentgenograma salėje, KT neatidėlioja gydymo; ribinis – anksti svarstyti viso kūno KT; stabilus – viso kūno KT su stebėsena (ETC 5.0).' },
      { t: 'Informuoti priimantys skyriai, dokumentai perduoti su pacientu' },
      { t: 'Atlikta arba suplanuota antrinė apžiūra, neatlikti elementai įrašyti' }
    ]
  },
  'a-ant': {
    title: 'A – antrinė apžiūra', short: 'Antrinė',
    intro: 'Visa apžiūra nuo galvos iki kojų – sąrašas „Antrinė apžiūra nuo galvos iki kojų“.',
    items: [
      { h: 'Galva ir veidas' },
      { t: 'Patikrintos nosies landos ir veido kaulų stabilumas' },
      { t: 'Įtariant veido kaulų nestabilumą – uždėtas kaklo įtvaras ir dantų blokeliai (A nurodo, atlieka B)' },
      { t: 'Įvertinta, ar nėra nosies pertvaros hematomos' },
      { t: 'Kraujuojant – užtamponuotos priekinė ir užpakalinė nosies ertmės abipus (A nurodo, atlieka B)', g: KOMP, i: 'Įgūdis #29.' },
      { t: 'Apžiūrėti akių obuoliai, įvertinta, ar nėra retrobulbarinės hematomos' },
      { t: 'Esant įtarimui – atlikta lateralinė kantotomija', g: KOMP, i: 'Įgūdis #28.' },
      { t: 'Apžiūrėtos ausų landos dėl kraujavimo' },
      { t: 'Apžiūrėtas kaukolės skliautas' },
      { t: 'Įvertinta, ar nėra kaukolės pamato lūžio ir galvos smegenų pažeidimo požymių' },
      { t: 'Apžiūrėta, ar nėra nudegimų' },
      { h: 'Anamnezė (AMPLE)' },
      { t: 'A – alergijos' },
      { t: 'M – vartojami vaistai (pvz., antikoaguliantai)' },
      { t: 'P – ankstesnės ligos' },
      { t: 'L – paskutinis valgis / gėrimas' },
      { t: 'E – įvykiai, susiję su trauma' },
      { t: 'Patikslintas skiepijimo nuo stabligės statusas' },
      { t: 'Patikrinti drabužiai dėl vaistų ar alergijos požymių' },
      { h: 'Apibendrinimas' },
      { t: 'Antrinės apžiūros radiniai apibendrinti ir pasakyti komandai', k: true },
      { t: 'Neatlikti elementai įrašyti į problemų sąrašą' }
    ]
  },

  // ───────── B ─────────
  'b-pas': {
    title: 'B – pasiruošimas', short: 'Pasiruošimas',
    intro: 'Vieta – vienoje paciento pusėje, šalia echoskopo.',
    items: [
      { t: 'Monitorius veikia: EKG, SpO₂, AKS', k: true },
      { t: 'Paruoštos žirklės drabužiams nukirpti' },
      { t: 'Paruošta pleuros drenavimo įranga – abiem pusėms', g: KOMP },
      { t: 'Paruošti okliuziniai tvarsčiai' },
      { t: 'Paruoštas echoskopas e-FAST tyrimui', g: KOMP },
      { t: 'Paruoštas kriko rinkinys, jei paskirta atlikti', g: KOMP },
      { t: 'Escape planas: veiksmai trauminio širdies sustojimo atveju', k: true }
    ]
  },
  'b-pir': {
    title: 'B – pirminė apžiūra', short: 'Pirminė',
    intro: 'Visa apžiūra stetoskopu ir rankomis – ne ilgiau nei 2 min. Radinius A nariui praneškite baigę visą apžiūrą. Išimtis – gyvybei pavojinga būklė (pvz., įtampos pneumotoraksas, masyvus kraujavimas): apie ją pranešama iškart. Nugara apžiūrima prieš e-FAST.',
    items: [
      { t: 'Krūtinė ir pilvas visiškai atidengti (įtariant traumą – drabužiai nukirpti)' },
      { t: 'Uždėtas monitoringas: EKG, SpO₂', i: 'Įgūdis #15. AKS manžetę uždeda C.' },
      { t: 'Patikrintas kaklas, jei neuždėtas kaklo įtvaras', s: ['Trachėjos pasislinkimas', 'Žaizdos, hematomos', 'Kraujas ir skausmingumas po kaklu', 'Esant poreikiui – kaklo imobilizacija'] },
      { t: 'Įvertinta krūtinės ląsta', k: true, s: ['Kraujosruvos ir žaizdos', 'Simetriškas krūtinės ląstos kilnojimasis', 'Poodinė emfizema', 'Kvėpavimo dažnis', 'Respiracinis distresas', 'Auskultacija 3 taškuose kairėje ir dešinėje'],
        i: 'B atmeta 6 gyvybei pavojingas būkles: kvėpavimo takų obstrukciją, įtampos pneumotoraksą, atvirą pneumotoraksą, masyvų hemotoraksą, nestabilią krūtinės ląstą, širdies tamponadą. Įgūdis #13.' },
      { t: 'Įvertinta, ar nėra įtampos (hemo)pneumotorakso', k: true, s: ['Mažai tikėtinas – drenuoti nereikia', 'Labai tikėtinas – iškart pranešta A; drenuota, įvertinta, kiek išbėgo kraujo'], i: 'Įgūdis #14 – pleuros drenavimas (pagal kompetenciją).' },
      { t: 'Ant krūtinės ląstos žaizdos uždėtas okliuzinis tvarstis' },
      { t: 'Apžiūrėtas ir palpuotas pilvas: žaizdos, evisceracija, skausmingumas, įtempimas' },
      { t: 'Patikrintas dubens stabilumas', k: true, s: ['Stabilus', 'Nestabilus – dubens diržą uždeda B kartu su C'], i: 'Įgūdis #20.' },
      { t: 'Nuimti batai, nukirpti (įtariant traumą) apatiniai drabužiai' },
      { t: 'Patikrinta tarpvietė ir lytiniai organai dėl kraujavimo', s: ['Kraujo nėra', 'Kraujas yra – dubens diržą uždeda B kartu su C'] },
      { t: 'Apžiūrėtos galūnės ir jungiamosios sritys (kirkšnys, pažastys, kaklas) dėl kraujavimo', k: true, s: ['Kraujavimo nėra', 'Kraujavimas yra – stabdomas; masyvus – iškart pranešta A'] },
      { t: 'Radiniai pranešti A – po visos apžiūros (iki 2 min)', k: true },
      { t: 'Kartu su C pacientas paverstas ant šono, apžiūrėta nugara – prieš e-FAST', k: true, s: ['Sužalojimai ir kraujavimas', 'Okliuzinis tvarstis, jei krūtinėje yra žaizda', 'Stuburo vidurio linijos palpacija dėl skausmingumo (jei sąmoningas)'], i: 'Įgūdis #17. Išimtis – hemodinamiškai nestabilus pacientas, įtariamas dubens ar stuburo sužalojimas arba netrukus KT: vertimą atideda A.' },
      { t: 'Atliktas e-FAST', g: KOMP, s: ['Morisono kišenė', 'Splenorenalinė kišenė', 'Šlapimo pūslė', 'Perikardas', 'Pleura abipus (pneumotoraksas)'], i: 'Įgūdis #16.' },
      { t: 'Nugaros ir e-FAST radiniai pranešti A' }
    ]
  },
  'b-ant': {
    title: 'B – antrinė apžiūra', short: 'Antrinė',
    items: [
      { t: 'Apžiūrėti ir sutvarkyti krūtinės nudegimai' },
      { t: 'Atliktos A nario nurodytos procedūros', s: ['Kaklo imobilizacija', 'Dantų blokeliai (bite blocks)', 'Nosies tamponavimas', 'Nosies pertvaros hematomos drenavimas', 'Galvos tvarstymas'] },
      { t: 'Padėta C nariui', s: ['Turniketo konversija', 'Galūnių imobilizacija'] },
      { t: 'Įvestas ŠPK, įvertinta šlapimo spalva / drumstumas', g: KOMP, i: 'Įgūdis #34.' }
    ]
  },

  // ───────── C ─────────
  'c-pas': {
    title: 'C – pasiruošimas', short: 'Pasiruošimas',
    intro: 'Vieta – kitoje paciento pusėje, prie stovo skysčiams ir infuzomatams.',
    items: [
      { t: 'Paruošti 16–18 G PVK ir intrakaulinė (IO) adata – naudoti iškart', g: MED, k: true },
      { t: 'Paruoštos kraujo grupės nustatymo priemonės ir gliukometras', g: MED, k: true },
      { t: 'Paruošti tvarsčiai, hemostatinė marlė ir turniketai', k: true },
      { t: 'Paruoštas dubens diržas' },
      { t: 'Paruošta greito infuzavimo / masinio kraujo perpylimo sistema, kraujo komponentai', g: MED },
      { t: 'Pašildyti skysčiai' },
      { t: 'Paruošti vaistai (žr. „Vaistų skiedimo lentelės“)', g: MED },
      { t: 'Escape planas: masyvus kraujavimas', k: true }
    ]
  },
  'c-pir': {
    title: 'C – pirminė apžiūra', short: 'Pirminė',
    intro: 'Nestabilus pacientas – iškart kraujagyslių prieiga, kraujo grupė ir gliukozė, nelaukiant A nario nurodymo; stabilus – pirmiau visa komanda išklauso ATMISTER.',
    items: [
      { t: 'Įvestas 16–18 G PVK – iškart, be A nurodymo', g: MED, k: true, s: ['Negalint įvesti PVK – IO adata', 'Tikslas – 2 didelio kalibro PVK arba IO adata', 'Pirmenybė prieigai virš diafragmos (rankos, žastikaulio IO)'], i: 'Įgūdžiai #21, #22.' },
      { t: 'Nustatyta kraujo grupė ir gliukozė – visiems, iškart, be A nurodymo', g: MED, k: true, i: 'Įgūdis #23. Žr. temą „Kraujo suderinamumas“.' },
      { t: 'Uždėta AKS manžetė, stebimi ŠSD, AKS ir kapiliarų prisipildymo laikas', i: 'Įgūdis #15. EKG ir SpO₂ uždeda B.' },
      { t: 'Įvertinti šoko požymiai', s: ['Monitoriaus rodmenys', 'Galūnių šaltumas (spazmuota periferija)', 'Oda – marmuruotumas / prakaitas', 'A. radialis ir a. femoralis pulsai'] },
      { t: 'Aiškiai pasakyta, ar pacientas yra hemoraginiame šoke', k: true },
      { t: 'Kartu su B uždėtas dubens diržas, jei B rado nestabilų dubenį ar kraujo tarpvietėje' },
      { t: 'Kartu su B pacientas paverstas ant šono – prieš e-FAST (nugarą apžiūri B)', i: 'Įgūdis #17. Išimtis – hemodinamiškai nestabilus pacientas, įtariamas dubens ar stuburo sužalojimas arba netrukus KT: vertimą atideda A.' },
      { t: 'Paruošti ir suleisti paskirti vaistai', g: MED, s: ['Traneksamo rūgštis – kuo anksčiau, geriausia per 90 min (ne vėliau kaip per 3 val.)', 'Kalcis – esant kraujo transfuzijai', 'Analgezija – titruojant'], i: 'Įgūdis #24.' },
      { t: 'Paruošti kraujo komponentai transfuzijai', g: MED },
      { t: 'Atlikta hipotermijos prevencija', i: 'Įgūdis #19.' }
    ]
  },
  'c-ant': {
    title: 'C – antrinė apžiūra', short: 'Antrinė',
    items: [
      { t: 'Esant evisceracijai – suteikta pirmoji pagalba' },
      { t: 'Atlikta turniketo konversija, jei galima', g: MED, i: 'Įgūdis #26.' },
      { t: 'Įvertintos galūnės dėl galimų lūžių, įtariamos vietos imobilizuotos', i: 'Įgūdis #33.' },
      { t: 'Tęsiama hipotermijos prevencija' }
    ]
  },

  // ───────── BENDRI ─────────
  'antrine': {
    title: 'Antrinė apžiūra nuo galvos iki kojų', short: 'Nuo galvos iki kojų',
    intro: 'Sistemingai, iš priekio ir nugaros. Stabiliam pacientui – iškart po pirminės apžiūros, nestabiliam – etapais, kai leidžia gaivinimas. Radinius A narys (komandos vadas) apibendrina komandai.',
    items: [
      { t: 'Neurologija', s: ['GKS – pakartotinai', 'Vyzdžiai, akių judesiai', 'Lateralizacijos požymiai'] },
      { t: 'Galva', s: ['Žaizdos, mėlynės, įdubimai, kaukolės nelygumai', 'Mėlynės už ausų (Battle požymis) – kaukolės pamato lūžis'] },
      { t: 'Veidas', s: ['Burna: žaizdos, laisvi / trūkstami / lūžę dantys', 'Nosis: kraujavimas, pertvaros hematoma, likvorėja', 'Ausys: kraujavimas, kraujas už būgnelio', 'Akys: svetimkūnis, akies obuolio trauma, kontaktiniai lęšiai', 'Žandikaulis: skausmas, netaisyklingas sąkandis'] },
      { t: 'Kaklas', s: ['Slanksteliai: skausmas, jautrumas, deformacija', 'Minkštieji audiniai: mėlynės, patinimas, poodinė emfizema', 'Trachėjos nukrypimas', 'Kaklo venų prisipildymas'] },
      { t: 'Krūtinė', s: ['Mėlynės, žaizdos, jautrumas, nestabilus segmentas', 'Plaučiai: perkusija, kvėpavimo garsai, krepitacija', 'Širdies tonai'] },
      { t: 'Pilvas', s: ['Mėlynės, žaizdos, jautrumas', 'Žarnyno garsai'] },
      { t: 'Dubuo, tarpvietė, kūno angos', s: ['Dubens pakartotinai nespausti – įtariant lūžį, vaizdinis tyrimas', 'Tarpvietė, lytiniai organai, šlaplė, išangė'] },
      { t: 'Galūnės', s: ['Mėlynės, žaizdos, deformacijos, atviri lūžiai', 'Sąnarių stabilumas ir judrumas', 'Jutimai, jėga, pulsai'] },
      { t: 'Nugara ir stuburas', s: ['Visa nugara ir sėdmenys', 'Stuburo palpacija: jautrumas, tarpai tarp slankstelių'] },
      { t: 'Pakartotinai įvertintos gyvybinės funkcijos, peržiūrėti tyrimų rezultatai' },
      { t: 'Įvertintas ir gydomas skausmas' },
      { t: 'Surinkta anamnezė (AMPLE), patikslintas stabligės skiepijimo statusas' },
      { t: 'Neatlikti elementai įrašyti į problemų sąrašą', k: true },
      { t: 'Radiniai apibendrinti ir pasakyti komandai', k: true }
    ]
  },
  'stop': {
    title: 'STOP · 10 už 10', short: 'STOP',
    intro: '10 sekundžių pauzė gali sutaupyti 10 minučių bevaisio darbo. Komandos vadas (A) skelbia STOP diagnostikos pradžioje, planuojant gydymo prioritetus, būklei netikėtai pablogėjus arba kai komanda jaučiasi „įstrigusi“.',
    items: [
      { t: 'Problema? – kokia pagrindinė problema dabar', k: true },
      { t: 'Komanda? – visi sustoja ir klauso' },
      { t: 'Faktai? – vadas apibendrina radinius (cABCDE)' },
      { t: 'Nuomonės? – kiekvienas narys sako pastebėjimus, abejones, pasiūlymus', k: true },
      { t: 'Planas! – darbinė diagnozė ir tolesni veiksmai', k: true },
      { t: 'Paskirstykite! – kas ką daro' },
      { t: 'Patikrinkite! – po veiksmų įvertinkite iš naujo' }
    ]
  },
  'komanda': {
    title: 'Komandos darbas', short: 'Komanda',
    items: [
      { t: 'Naudojama uždaro ciklo (closed-loop) komunikacija', k: true },
      { t: 'Plokščia hierarchija – kiekvienas drįsta išsakyti abejonę', i: 'Vertinimo lape – „Horizontalūs darbo santykiai“. Žr. temą „Komunikacija komandoje“ – autoriteto gradientas.' },
      { t: 'Komandos nariai aiškiai praneša komandos vadui apie radinius / problemas' },
      { t: 'Komandos vadas aiškiai perduoda komandai paciento ikihospitalinę būklę' },
      { t: 'Komandos vadas perskirsto darbą pagal klinikinę situaciją' },
      { t: 'Laikomasi algoritmo' },
      { t: 'Po pirminės apžiūros komandos vadas atlieka „10 už 10“: radiniai, gydymas, planas', k: true },
      { t: 'Po pirminės apžiūros įvertinamas atsakas į gydymą' },
      { t: 'Nėra nereikalingos komunikacijos ir pašalinių kalbų' },
      { t: 'Laikomasi kokybės ir aseptikos standartų' },
      { t: 'Visi žino paciento problemas ir ištyrimo / gydymo etapą' },
      { t: 'Po perdavimo – aptarimas: „Kaip sekėsi?“ → kas pavyko, ką keisti → kalba visi → svarbiausios pamokos' }
    ]
  },
  'kokybe': {
    title: 'Gydymo tikslai ir kokybė', short: 'Kokybė',
    items: [
      { t: 'Audiniai pakankamai aprūpinami deguonimi', k: true },
      { t: 'Sustabdytas kraujo netekimas (netaikoma kraujavimui į pilvo ertmę)', k: true },
      { t: 'Atkuriamas cirkuliuojančio kraujo tūris' },
      { t: 'Pacientas pakankamai nuskausmintas (ketaminu / opioidais)' },
      { t: 'Laikomasi AKS tikslų', k: true, s: ['Kraujavimo šokas – sAKS ≈ 100 mm Hg (90–110), kai gaivinama krauju; 80–90 mm Hg, jei kraujo nėra (JTS DCR); ETC vertinimo lape – VAKS 65 mm Hg', 'Galvos smegenų trauma – sAKS ≥ 110 mm Hg (JTS DCR; ETC 5.0 – arba VAKS > 80 mm Hg); su nesustabdytu kraujavimu kitur – sAKS ~100–110 mm Hg (ETC 5.0)', 'Lauke (TCCC 2026, March gidas) galvos traumai – > 100 mm Hg'], i: 'Tikslai galioja iki chirurginės kraujavimo kontrolės. Per didelis AKS gali suardyti krešulį. Permisinė hipotenzija netaikoma galvos ar nugaros smegenų traumai, vaikams ir nėščiosioms (įgūdis #40).' },
      { t: 'Taikoma hipotermijos prevencija' },
      { t: 'Skirta traneksamo rūgštis', i: 'Kuo greičiau – geriausia per 90 min, ne vėliau kaip per 3 val. nuo traumos. Dozė – Vaistai: TXA.' },
      { t: 'Esant kraujo transfuzijai užtikrinamas kalcio kiekis', i: 'Po pirmojo perpilto kraujo vieneto. Dozė – Vaistai: Kalcis.' },
      { t: 'Esant galvos smegenų traumai', s: ['Manitolis arba 3 % NaCl', 'Galvūgalis pakeltas 30°'] },
      { t: 'Bent 2 didelio kalibro PVK arba IO adata' },
      { t: 'Imobilizuoti lūžgaliai ir kaklas (jei įtariama)' },
      { t: 'Sutvarstytos žaizdos ir (ar) nudegimai' },
      { t: 'Atlikta turniketo konversija, kai tai saugu' },
      { t: 'Aptarta, kaip mažinti hiperkalemijos ir inkstų nepakankamumo riziką po turniketo konversijos' },
      { h: 'Intubuotas pacientas' },
      { t: 'Pakankamai seduojamas ir nuskausminamas', g: GYD },
      { t: 'Optimalūs DPV parametrai', g: GYD },
      { t: 'ETV virš bifurkacijos, nustatytas ETV gylis', g: GYD }
    ]
  }
};

// ───────── MOKYMOSI TEMOS ─────────
const tri = '<table><tr><th>Socialinė sąveika</th><th>Kvėpavimo pastangos</th><th>Odos perfuzija</th></tr>' +
  '<tr><td>Ramus, susikaupęs</td><td>Normalios</td><td>Rožinė</td></tr>' +
  '<tr><td>Susijaudinęs</td><td>Padidėjusios</td><td>Blyški, marmuruota</td></tr>' +
  '<tr><td>Nėra</td><td>Nėra</td><td>Nėra</td></tr></table>';

const schema = `<svg viewBox="0 0 360 462" role="img" aria-label="Darbo vietos schema" style="width:100%;max-width:440px;display:block;margin:10px auto;font:11px system-ui,-apple-system,sans-serif">
<defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" style="fill:var(--tx2)"/></marker></defs>
<g style="fill:none;stroke:var(--tx);stroke-width:2">
<rect x="112" y="6" width="136" height="36" rx="4"/><rect x="12" y="60" width="76" height="48" rx="4"/>
<rect x="262" y="54" width="92" height="112" rx="4"/><rect x="130" y="118" width="100" height="200" rx="6"/>
<circle cx="121" cy="112" r="6"/><circle cx="244" cy="196" r="6"/><rect x="95" y="392" width="170" height="44" rx="4"/></g>
<g style="fill:none;stroke:var(--tx2);stroke-width:2;stroke-dasharray:6 5">
<line x1="40" y1="160" x2="40" y2="330" marker-start="url(#ah)" marker-end="url(#ah)"/>
<line x1="24" y1="368" x2="336" y2="368" marker-start="url(#ah)" marker-end="url(#ah)"/></g>
<g style="fill:var(--tx2)"><circle cx="180" cy="146" r="15"/><rect x="160" y="164" width="40" height="70" rx="10"/>
<rect x="147" y="168" width="11" height="58" rx="5"/><rect x="202" y="168" width="11" height="58" rx="5"/>
<rect x="163" y="230" width="15" height="72" rx="6"/><rect x="182" y="230" width="15" height="72" rx="6"/></g>
<circle cx="180" cy="82" r="22" fill="#0C447C"/><text x="180" y="90" text-anchor="middle" style="fill:#B5D4F4;font-size:22px;font-weight:700">A</text>
<circle cx="96" cy="200" r="22" fill="#085041"/><text x="96" y="208" text-anchor="middle" style="fill:#9FE1CB;font-size:22px;font-weight:700">B</text>
<circle cx="270" cy="240" r="22" fill="#712B13"/><text x="270" y="248" text-anchor="middle" style="fill:#F5C4B3;font-size:22px;font-weight:700">C</text>
<g style="fill:var(--tx)">
<text x="180" y="21" text-anchor="middle">Drenai ir kvėpavimo</text><text x="180" y="35" text-anchor="middle">takų valdymo priemonės</text>
<text x="50" y="88" text-anchor="middle" style="font-size:12px;font-weight:600">Echoskopas</text>
<text x="116" y="132" text-anchor="end">Atsiurbėjas</text>
<text x="308" y="74" text-anchor="middle" style="font-weight:600">DPV</text><text x="308" y="90" text-anchor="middle">Deguonies</text>
<text x="308" y="103" text-anchor="middle">koncentratorius</text><text x="308" y="116" text-anchor="middle">ar balionai</text>
<text x="308" y="148" text-anchor="middle" style="font-weight:600">Telemetrija</text>
<text x="255" y="193">Stovas skysčiams</text><text x="255" y="206">ir infuzomatams</text>
<text transform="translate(28 245) rotate(-90)" text-anchor="middle">Privažiavimas / iškrovimas</text>
<text x="180" y="360" text-anchor="middle">Praėjimas / pravažiavimas</text>
<text x="180" y="410" text-anchor="middle">Vaistai, PVK, tvarsliava,</text><text x="180" y="425" text-anchor="middle">kitos priemonės</text>
<text x="180" y="454" text-anchor="middle" style="fill:var(--tx2)">Gali būti su ratukais – privežti prie paciento</text></g></svg>`;

const kr = (r, e, p, t, c) => `<tr><td><b>${r}</b></td><td>${e}</td><td>${p}</td><td>${t}</td><td>${c}</td></tr>`;
const kraujas = '<div class="tw"><table><tr><th>Recipientas</th><th>Eritrocitai iš</th><th>Plazma iš</th><th>Trombocitai (pageidautina)</th><th>Krio&shy;precipitatas</th></tr>' +
  kr('O−', 'O−', 'O, A, B, AB', 'O (jei reikia – bet kuri)', 'Bet kuri (pageidautina O)') +
  kr('O+', 'O−, O+', 'O, A, B, AB', 'O (jei reikia – bet kuri)', 'Bet kuri (pageidautina O)') +
  kr('A−', 'O−, A−', 'A, AB', 'A (tinka AB)', 'Bet kuri (pageidautina A)') +
  kr('A+', 'O−, O+, A−, A+', 'A, AB', 'A (tinka AB)', 'Bet kuri (pageidautina A)') +
  kr('B−', 'O−, B−', 'B, AB', 'B (tinka AB)', 'Bet kuri (pageidautina B)') +
  kr('B+', 'O−, O+, B−, B+', 'B, AB', 'B (tinka AB)', 'Bet kuri (pageidautina B)') +
  kr('AB−', 'O−, A−, B−, AB−', 'AB', 'AB (jei reikia – bet kuri)', 'Bet kuri (pageidautina AB)') +
  kr('AB+', 'Visos grupės', 'AB', 'AB (jei reikia – bet kuri)', 'Bet kuri (pageidautina AB)') +
  '</table></div>';

const V = (id, title, note) => ({ url: 'https://www.youtube.com/watch?v=' + id, title, ch: 'Cliff Reid', note });
const sk = (n, prep, dose) => `<div class="card"><b>${n}</b><div>${prep}</div><div class="muted">${dose}</div></div>`;

E.puslapiai = {
  eiga: {
    title: 'ETC eiga: nuo pranešimo iki antrinės apžiūros', sub: 'Planas A, 5 s apžiūra, Escape, cABCDE',
    html: '<h3>Prioritetai: cABC</h3><p>Seka nukreipia dėmesį į dažniausias išvengiamas mirties priežastis: <b>c</b> – masyvus kraujavimas, <b>A</b> – kvėpavimo takų obstrukcija, <b>B</b> – krūtinės ląstos sužalojimai, <b>C</b> – kraujotakos šokas. Toliau – D (neurologija) ir E (atidengimas, temperatūra).</p>' +
      '<p><b>Komandos vadas – A narys.</b> Atskiro lyderio nėra.</p>' +
      '<h3>1. Prieš atvykstant</h3><p>Gavęs išankstinį pranešimą (geriausia ATMISTER formatu), A narys surenka komandą: pristato narius, paskirsto vaidmenis A, B, C ir rašytoją, patikrina kompetencijas, suformuluoja <b>Planą A</b> (standartinė pirminė apžiūra) ir aptaria <b>Planą B</b> (pvz., skubiai į operacinę, netikėtas širdies sustojimas). Kiekvienas narys patikrina savo įrangą, patalpa ir skysčiai pašildomi.</p>' +
      link('#/v/A?f=0', 'A – instruktažas ir pasiruošimas') +
      '<h3>2. Atvykus – 5 sekundžių apžiūra</h3><p>Prieš perdavimą A narys per kelias sekundes įvertina pacientą pagal <b>vertinimo trikampį</b>. Tikslas – atmesti tris gyvybei pavojingas būkles: masyvų kraujavimą, kvėpavimo takų obstrukciją ir trauminį širdies sustojimą, ir patvirtinti, kad Planas A vis dar tinka.</p>' + tri +
      '<p class="muted">Ramus, normaliai kvėpuojantis, rožinės odos pacientas greičiausiai skubios intervencijos nereikalauja. Susijaudinusiam, sunkiai kvėpuojančiam, marmuruotos odos pacientui greičiausiai nedelsiant reikia gyvybę gelbstinčių veiksmų.</p>' +
      '<h3>3. Sprendimas garsiai</h3><p>A narys aiškiai paskelbia rezultatą. Dažniausiai tęsiamas Planas A. Radus gyvybei pavojingą būklę, komanda iškart nukreipiama ją spręsti – aktyvuojamas Escape planas.</p>' +
      link('#/s/esc-kraujas', 'Escape: masyvus kraujavimas') + link('#/s/esc-kt', 'Escape: kvėpavimo takų obstrukcija') + link('#/s/esc-tss', 'Escape: trauminis širdies sustojimas') +
      '<h3>4. Perdavimas (ATMISTER)</h3><p>Po 5 s apžiūros A nusprendžia: <b>stabilus</b> pacientas – visa komanda trumpai išklauso ATMISTER ir tik tada pradeda; <b>nestabilus</b> – perdavimą priima A, B ir C iškart pradeda pirminę apžiūrą (C – PVK / IO), A garsiai perduoda svarbiausius faktus. Esant Escape – perdavimas sutrumpinamas.</p>' + link('#/v/A?f=1', 'ATMISTER perdavimas') +
      '<h3>5. Horizontali pirminė apžiūra</h3><p>A, B ir C dirba <b>vienu metu</b> ir prireikus padeda vieni kitiems. Pacientas saugomas nuo hipotermijos.</p><ul>' +
      '<li><b>C</b> – nelaukdamas A nurodymo (nestabiliam – iškart atvykus) įveda PVK arba IO adatą ir visiems pacientams nustato kraujo grupę ir gliukozę. Toliau – AKS, šoko požymiai, vaistai, kraujo komponentai.</li>' +
      '<li><b>B</b> – visiškai atidengia pacientą ir atlieka visą apžiūrą stetoskopu ir rankomis: kaklas, krūtinė, pilvas, dubuo, tarpvietė, galūnės (dėl kraujavimo) – ne ilgiau nei 2 min. Radinius A nariui praneša <b>baigęs</b> visą apžiūrą; gyvybei pavojingą būklę – <b>iškart</b>. Dubens diržą uždeda kartu su C. Nugara apžiūrima <b>prieš e-FAST</b>.</li>' +
      '<li><b>A</b> – kvėpavimo takai, deguonis, neurologija; renka B ir C radinius ir perskirsto darbą.</li></ul>' +
      link('#/v/A?f=2', 'A – pirminė apžiūra') + link('#/v/B?f=1', 'B – pirminė apžiūra') + link('#/v/C?f=1', 'C – pirminė apžiūra') +
      '<h3>6. Planavimas – 10 už 10</h3><p>Po pirminės apžiūros A narys sustabdo komandą: radinių apžvalga, kiekvieno nario nuomonė, darbinė diagnozė, atsakas į gydymą, skausmas, tolesnis kelias (vaizdiniai tyrimai, operacinė, intensyvioji terapija, pervežimas). Šis etapas turėtų trukti ne ilgiau nei 5 min.</p>' +
      link('#/v/A?f=3', 'A – po pirminės apžiūros') + link('#/s/stop', 'STOP · 10 už 10') + link('#/s/kokybe', 'Gydymo tikslai ir kokybė') +
      '<h3>7. Antrinė apžiūra</h3><p>Sistemingai nuo galvos iki kojų, iš priekio ir nugaros, pakartotinai vertinant gyvybines funkcijas ir GKS, peržiūrint tyrimų rezultatus. Stabiliam pacientui – iškart po pirminės apžiūros, nestabiliam – etapais, kai leidžia gaivinimas. Surenkama anamnezė (AMPLE). Neatlikti elementai įrašomi į problemų sąrašą, kad nebūtų pamiršti.</p>' +
      link('#/s/antrine', 'Antrinė apžiūra nuo galvos iki kojų') + link('#/v/A?f=4', 'A – antrinė apžiūra ir AMPLE') +
      '<p class="muted">Būklei bet kada pablogėjus – vėl pirminė apžiūra.</p>',
    saltinis: 'ETC vadovas 5.0 (2026), 1 sk. „Priėmimas ir gaivinimas“; ETC vertinimo lapas; kuopos pirminio ištyrimo tvarka (2026-10-07)',
    video: [V('P2-cSPTPBHU', 'Environment Control & Zero Point Survey', 'Komanda, aplinka ir savęs patikra prieš atvykstant pacientui')]
  },
  kvepavimas: {
    title: 'Kvėpavimo takai ir krūtinė', sub: 'Planai A–D, Vortex, 6 krūtinės grėsmės',
    html: '<h3>Sunkios intubacijos planas</h3><ul><li><b>Planas A</b> – greitosios sekos indukcija ir intubacija (RSI)</li><li><b>Planas B</b> – ventiliacija kauke su ambu maišu</li><li><b>Planas C</b> – supraglotinė priemonė (laringinė kaukė)</li><li><b>Planas D</b> – priekinė kaklo prieiga (krikotiroidotomija)</li></ul><p class="muted">ETC 5.0 remiasi DAS 2025: B – supraglotinė priemonė, C – ventiliacija kauke.</p>' +
      '<h3>Vortex principas</h3><p>Deguonį galima užtikrinti trimis būdais: kauke su ambu maišu, supraglotine priemone arba intubacija. Kiekvienam būdui – ne daugiau kaip trys bandymai ir „geriausios pastangos“. Jei geriausios pastangos nepavyko, to paties būdo nebekartokite – pereikite prie kito. Nepavykus visiems trims, situacija tampa „neįmanoma intubuoti, neįmanoma oksigenuoti“ (CICO) – reikia skubios krikotiroidotomijos.</p>' +
      link('#/s/esc-kt', 'Escape: kvėpavimo takų obstrukcija') + link('#/v/A?f=2', 'A – pirminė apžiūra (eskalavimas)') +
      '<h3>6 gyvybei pavojingos krūtinės būklės</h3><p>Jas B narys turi atmesti pirminės apžiūros metu:</p><ol><li>Kvėpavimo takų obstrukcija / pažeidimas</li><li>Įtampos pneumotoraksas</li><li>Atvira krūtinės žaizda (atviras pneumotoraksas)</li><li>Masyvus hemotoraksas</li><li>Nestabili krūtinės ląsta (flail chest)</li><li>Širdies tamponada</li></ol>' +
      '<p class="muted">Pneumotoraksą, hemotoraksą ir tamponadą ultragarsu nustatyti tiksliau nei rentgenu.</p>' +
      '<h3>Įtampos pneumotoraksas</h3><p>Oras patenka į pleuros ertmę, bet neišeina: plautis subliūkšta, tarpuplautis pasislenka, mažėja veninis grįžimas į širdį. Iš pradžių – dažnas kvėpavimas, tachikardija, vėliau hipotenzija ir sustojimas. Ventiliuojamam pacientui būklė blogėja labai greitai. Požymiai panašūs į širdies tamponados.</p><p>Gydymas – nedelsiant dekompresija: šoninė torakostomija, po to drenas. Adatinė dekompresija – tik jei nėra kompetentingo gydytojo ar įrangos, ir tik laikinai: 14–16 G, ≥ 8 cm kanulė; suaugusiam pirmiausia 4–5 tarpšonkaulis tarp priekinės ir vidurinės pažasties linijų, alternatyva – 2 tarpšonkaulis vidurinėje raktikaulio linijoje. Nesėkmė – 40–50 % (ETC 5.0): nepagerėjus – pirštinė torakostomija; po adatos visada drenas.</p>' +
      '<h3>Atvira krūtinės žaizda</h3><p>Sandariai uždengus žaizdą, gali susidaryti įtampos pneumotoraksas. Uždedamas vienkryptis (vožtuvinis) okliuzinis tvarstis, vėliau įvedamas drenas.</p>' +
      '<h3>Masyvus hemotoraksas</h3><p>Daugiau nei 1500 ml kraujo pleuros ertmėje. Požymiai: hipovoleminis šokas, duslus perkusijos garsas ir susilpnėjęs kvėpavimas pažeistoje pusėje. Gydymas: deguonis, torakostomija ir drenas, kraujagyslių prieiga, kraujo komponentai pagal masinio kraujavimo protokolą. Iš dreno iškart > 1500 ml arba > 200 ml/val. 3 val. iš eilės – skubiai chirurgas (torakotomija).</p>' +
      '<h3>Nestabili krūtinės ląsta</h3><p>≥ 3 gretimi šonkauliai lūžę ≥ 2 vietose (ETC 5.0). Jauniems pacientams paradoksalus krūtinės judesys iš pradžių gali būti nematomas – lūžusius šonkaulius prilaiko raumenys. Išryškėja pacientui pavargus. Gydymas: analgezija (regioninė blokada), šildytas drėkintas O₂, atsargūs skysčiai; intubuoti tik blogėjant.</p>' +
      '<h3>Širdies tamponada</h3><p>Penetruojanti žaizda pavojaus zonoje, šokas, išsiplėtusios kaklo venos (ne visada). Patvirtina e-FAST. Indukcija ir DPV gali sukelti sustojimą – A įspėja. Gydymas – chirurginis; perikardiocentezė netinka; sustojimo atveju – reanimacinė torakotomija (#39).</p>' +
      link('#/v/B?f=1', 'B – pirminė apžiūra') + link('#/igudis/14', 'Įgūdis #14 – pleuros drenavimas') + link('#/igudis/18', 'Įgūdis #18 – krikotiroidotomija'),
    saltinis: 'ETC vadovas 5.0 (2026), 4 sk. „Kvėpavimo takai“ ir 5 sk. „Krūtinė“'
  },
  komunikacija: {
    title: 'Komunikacija komandoje', sub: 'Closed loop, SBAR, PACE, CRM principai',
    html: '<h3>Uždaro ciklo (closed-loop) komunikacija</h3><p>Nurodymas adresuojamas konkrečiam žmogui vardu → gavėjas pakartoja → atlikęs praneša „atlikta“. Taip niekas neprarandama ir komandos vadas žino, kas padaryta.</p>' +
      '<h3>SBAR – kai reikia komandos vado dėmesio</h3><ul><li><b>S – situacija:</b> kas vyksta dabar.</li><li><b>B – aplinkybės:</b> kas žinoma apie pacientą ir sužalojimą.</li><li><b>A – vertinimas:</b> ką, mano manymu, tai reiškia.</li><li><b>R – rekomendacija:</b> ko man reikia / ką siūlau daryti.</li></ul>' +
      '<h3>PACE – kai nerimauji dėl saugumo</h3><p>Kiekvienas komandos narys privalo pasakyti, jei mato pavojų pacientui. Laipsniškai:</p><ul><li><b>P – paklausk:</b> „Ar esi tikras dėl…?“</li><li><b>A – įspėk:</b> „Ar nemanai, kad tai sukels…?“</li><li><b>C – paprieštarauk:</b> „Bijau, kad tai pakenks pacientui.“</li><li><b>E – skubūs veiksmai:</b> „Sustok! Kviečiu pagalbą.“</li></ul>' +
      '<h3>Autoriteto gradientas</h3><p>Geras komandos vadas sukuria aplinką, kurioje jaunesni nariai nebijo išsakyti nuomonės, ir pats priima patarimus. Svarbu, kas teisinga, o ne kas teisus.</p>' +
      '<h3>Fiksacijos klaidos</h3><ul><li><b>„Tai ir tik tai“</b> – tunelinis mąstymas, kitos galimybės nesvarstomos.</li><li><b>„Viskas, išskyrus tai“</b> – ieškoma smulkmenų, ignoruojant pavojingiausią priežastį.</li><li><b>„Viskas gerai“</b> – pavojaus ženklai nurašomi artefaktams.</li></ul><p>Padeda: antra nuomonė, „10 už 10“, žvilgsnis tarsi įėjus į kambarį pirmą kartą.</p>' +
      '<h3>15 CRM principų</h3><ol><li>Pažink aplinką</li><li>Numatyk ir planuok</li><li>Laiku kviesk pagalbą</li><li>Būk lyderis ir sekėjas, būk ryžtingas</li><li>Paskirstyk darbo krūvį (10 už 10)</li><li>Mobilizuok visus išteklius</li><li>Bendrauk efektyviai – kalbėk</li><li>Naudok visą turimą informaciją</li><li>Užkirsk kelią fiksacijos klaidoms</li><li>Tikrink ir dar kartą tikrink</li><li>Naudok kognityvines pagalbos priemones</li><li>Pakartotinai vertink (10 už 10)</li><li>Dirbk komandoje, koordinuok ir remk kitus</li><li>Išmintingai paskirstyk dėmesį</li><li>Dinamiškai nustatyk prioritetus</li></ol>' +
      link('#/s/komanda', 'Komandos darbo sąrašas') + link('#/s/stop', 'STOP · 10 už 10'),
    saltinis: 'ETC vadovas 5.0 (2026), 2 sk. „Žmogiškieji veiksniai“; ETC vertinimo lapas',
    video: [V('Qi-TxP-Uhxg', 'Making Things Happen - The Art of Leading Resuscitation', 'Kaip vadovauti gaivinimo komandai'),
      V('LzPnro0xlwA', 'How to challenge authority in Resus', 'Kaip saugiai paprieštarauti vadovui (PACE)'),
      V('-ZfVcbxVkNY', 'The Resuscitationist Mindset', 'Mąstysena ir darbas esant stresui')]
  },
  isdestymas: {
    title: 'Darbo vietos išdėstymas', sub: 'Kur stovi A, B, C ir kur kokia įranga',
    html: schema +
      '<ul><li><b>A</b> – komandos vadas, prie galvūgalio: kvėpavimo takų priemonės ir drenai, atsiurbėjas, DPV, deguonis, telemetrija.</li><li><b>B</b> – vienoje pusėje, šalia echoskopo. Iš šios pusės – privažiavimas ir paciento iškrovimas.</li><li><b>C</b> – kitoje pusėje, prie stovo skysčiams ir infuzomatams.</li><li>Vaistai, PVK, tvarsliava – atskirai, už praėjimo; gali būti su ratukais.</li></ul>' +
      link('#/v/A?f=0', 'A – instruktažas ir pasiruošimas') + link('#/v/B?f=0', 'B – pasiruošimas') + link('#/v/C?f=0', 'C – pasiruošimas'),
    saltinis: 'ETC įgūdžių lapas (darbo vietos schema)'
  },
  kraujas: {
    title: 'Kraujo suderinamumas', sub: 'Eritrocitai, plazma, trombocitai, krioprecipitatas',
    html: kraujas +
      '<p class="muted">Eritrocitų universalus donoras – O−, plazmos – AB. Lentelę slinkite į šoną, jei netelpa ekrane.</p>' +
      '<h3>Trombocitai ir RhD</h3><p>RhD neigiamoms vaisingo amžiaus moterims – RhD neigiami trombocitai; jei skirta RhD teigiamų – rekomenduojama skirti anti-D imunoglobuliną (250 TV pakanka 5 suaugusiųjų dozėms per 6 sav.). O grupės trombocitai ne O grupės recipientui – tik kraštutiniu atveju ir tik mažo anti-A / anti-B titro.</p>' +
      '<h3>Ką perpilti hemoraginio šoko atveju (pirmenybės tvarka)</h3><ol><li>Šaltai laikytas mažo titro O grupės pilnas kraujas</li><li>Iš anksto ištirtų donorų mažo titro O grupės šviežias pilnas kraujas</li><li>Plazma, eritrocitai ir trombocitai santykiu 1:1:1</li><li>Plazma ir eritrocitai santykiu 1:1</li><li>Tik plazma arba tik eritrocitai</li></ol>' +
      '<p>AKS tikslai iki chirurginės kraujavimo kontrolės: kraujavimo šokas be galvos ar nugaros smegenų traumos – sAKS ≈ 100 mm Hg (90–110), kai gaivinama krauju; 80–90 mm Hg, jei kraujo nėra (JTS DCR; ETC vertinimo lape – VAKS 65 mm Hg); galvos smegenų trauma – sAKS ≥ 110 mm Hg (JTS DCR; ETC 5.0 – arba VAKS > 80 mm Hg), su nesustabdytu kraujavimu kitur – sAKS ~100–110 mm Hg (ETC 5.0); lauke (TCCC 2026, March gidas) – > 100 mm Hg. Permisinė hipotenzija netaikoma galvos ar nugaros smegenų traumai, vaikams ir nėščiosioms (įgūdis #40). Po pirmojo perpilto kraujo vieneto – kalcis (dozė – Vaistai: Kalcis).</p>' +
      link('#/vaistas/kalcis', 'Kalcio gliukonatas') + link('#/igudis/23', 'Įgūdis #23 – kraujo grupė ir transfuzija'),
    saltinis: 'ETC įgūdžių lapas (Combined Blood Compatibility Table), išversta; TCCC gairės 2026-05-01; JTS CPG Damage Control Resuscitation (AKS tikslai); NHS Scotland trombocitų parinkimo tvarka'
  },
  skiedimas: {
    title: 'Vaistų skiedimo lentelės', sub: 'IV boliusai ir infuzomatai (ETC)',
    html: '<div class="warn">Medicinos personalui. Tai paruošimo atmintinė pagal ETC įgūdžių lenteles – vaistą ir dozę skiria gydytojas. Pastabos „PCS“ – iš gamintojo preparato charakteristikų santraukos. Dozės – tokios pat kaip vaistų puslapiuose.</div>' +
      '<h3>IV boliusu</h3>' +
      sk('Ketaminas – sedacija', '10 ml švirkštas: 250 mg (5 ml × 50 mg/ml) + 5 ml NaCl = 25 mg/ml', '1–2 mg/kg, lėtai. Esant šokui – dozė mažinama 50 %. Jei ampulė 100 mg/ml – koncentracija bus kita.') +
      sk('Fentanilis', '2 ml švirkštas: 100 mcg, neskiestas = 50 mcg/ml', '50 mcg (1 ml) lėtai; į nosį 100 mcg (2 ml – po 1 ml į kiekvieną šnervę); kartoti kas 30 min pagal poreikį.') +
      sk('Morfinas', '10 ml švirkštas: 10 mg + 9 ml NaCl = 1 mg/ml', '5 mg (2,5–10 mg) = 5 ml lėtai; kartoti kas 5 min, kol skausmas sumažėja arba KD &lt; 10 (JTS PFC). Šoke – pradėti nuo 2,5 mg.') +
      sk('Traneksamo rūgštis', '2000 mg į 100 ml arba 250 ml NaCl', '2 g infuzija. PCS – ne greičiau kaip 1 ml/min 100 mg/ml tirpalo (100 mg/min; 2 g – ne trumpiau kaip 20 min). TCCC 2026 – 2 g lėta IV / IO injekcija.') +
      sk('Kalcio gliukonatas', '30 ml 10 % (3 g), neskiestas (arba 10 ml 10 % kalcio chlorido)', 'IV / IO per 5–10 min, stebint EKG – po kraujo vieneto ir hiperkalemijai ta pati dozė; hiperkalemijai – kartoti po 5–10 min, jei EKG pokyčiai išlieka (ERC 2025; UK KA 2020). Ne per tą pačią liniją su krauju; nemaišyti su bikarbonatu, fosfatais, ceftriaksonu (PCS).') +
      sk('Ondansetronas', '20 ml švirkštas: 8 mg + 16 ml NaCl = 0,4 mg/ml', 'Suleisti lėtai IV – ne greičiau kaip per 30 s (PCS).') +
      sk('Metoklopramidas', '10 ml švirkštas: 10 mg + 8 ml NaCl = 1 mg/ml', 'Suleisti lėtai IV – ne trumpiau kaip per 3 min (PCS).') +
      sk('Rokuroniumas', '10 ml švirkštas: 100 mg, neskiestas = 10 mg/ml', '1 mg/kg greitosios sekos indukcijai (80 kg – 8 ml); palaikomoji 0,15 mg/kg (PCS).') +
      sk('Atropinas', '10 ml švirkštas: 1 mg (ampulė 1 mg / 1 ml) + 9 ml NaCl = 0,1 mg/ml', '0,5 mg (5 ml), kartoti kas 3–5 min iki 3 mg (ERC / RCUK 2025).') +
      sk('Naloksonas', '10 ml švirkštas: 0,4 mg (1 ml) + 9 ml 0,9 % NaCl = 40 mcg/ml', 'Po 1 ml (40 mcg) lėtai kas 2–3 min, kol KD > 10 k./min – kvėpavimas atsistato, nuskausminimas išlieka. Iš viso ne daugiau kaip 10 mg (JTS PFC).') +
      '<h3>IV per infuzomatą</h3>' +
      sk('Ketaminas', '50 ml švirkštas: 500 mg + 40 ml NaCl = 10 mg/ml', '1 mg/kg/val. neintubuotam, 1–2 intubuotam (80 kg – 8 ml/val. už 1 mg/kg/val.)') +
      sk('Fentanilis', '50 ml švirkštas: 1000 mcg + 30 ml NaCl = 20 mcg/ml', '1–3 mcg/kg/val. (~100 kg pacientui – maždaug nuo 5 ml/val.)') +
      sk('Morfinas', '10 ml švirkštas: 10 mg + 9 ml NaCl = 1 mg/ml', 'Pradinis 1–2 mg/val. (1–2 ml/val.)') +
      sk('Noradrenalinas', '50 ml švirkštas: 4 mg (4 ml) + 46 ml 5 % gliukozės = 80 mcg/ml', '0,1–0,4 mcg/kg/min, pradėti nuo 0,1 ir titruoti pagal sAKS; didesnė dozė – gydytojo sprendimu. ml/val. = mcg/kg/min × kg × 60 ÷ 80; 80 kg: 0,1 = 6 ml/val., 0,4 = 24 ml/val. Per centrinę veną.') +
      '<p class="muted">Dozės suderintos su vaistų puslapiais (TCCC 2026 / JTS / PCS / ERC) – pagrindinė dozė visada vaisto puslapyje. Kiti šaltiniai – ETC lentelė: fentanilis 0,5–1 mcg/kg lėtai; morfinas boliusas 2,5–5 mg; rokuroniumas 0,5–1,5 mg/kg (PCS: intubacijai 0,6 mg/kg); atropinas po 0,5 mg kas 1–2 min.</p>' +
      link('#/vaistai', 'Visi vaistai') + link('#/igudis/24', 'Įgūdis #24 – IV vaistų paruošimas') + link('#/igudis/25', 'Įgūdis #25 – infuzomatas'),
    saltinis: 'ETC įgūdžių lapas (Vaistai IV boliusu, Vaistai IV per infuzomatą); JTS CPG Analgesia and Sedation Management during PFC (2023) – naloksonas, morfinas, ketamino infuzija; ankstesnės TCCC gairės (Deployed Medicine) – fentanilis; RCUK / ERC 2025 – atropinas; JTS PCC ID 91 – noradrenalinas; ERC 2025, UK KA 2020 – kalcis hiperkalemijai; gamintojų PCS (JK eMC) – rokuroniumas ir kt.; TCCC gairės 2026-05-01'
  },
  skausmas: {
    title: 'Skausmo malšinimas', sub: 'Vertinimas, titravimas, nemedikamentinės priemonės',
    html: '<h3>Įvertinkite</h3><p>Paprašykite pacientą įvertinti skausmą nuo 0 (nėra) iki 10 (stipriausias įsivaizduojamas). Prieš analgeziją užrašykite sąmonę (AVPU). Kartokite po kiekvienos dozės.</p>' +
      '<h3>Parinkite pagal skausmą ir būklę</h3><p><b>Lengvas–vidutinis skausmas, gali gerti</b> – paracetamolis 1000 mg per burną kas 8 val. ir meloksikamas 15 mg per burną kartą per parą (negalinčiam gerti – paracetamolis IV).</p>' +
      '<p><b>Vidutinis–stiprus skausmas</b> – ketaminas 25 mg (0,2–0,3 mg/kg) IV / IO lėtai per 1 min, arba 100 mg IM, arba 50 mg į nosį (50 mg/ml – 1 ml, po 0,5 ml į šnervę); kartoti kas 30 min, tikslas – sumažėjęs skausmas arba atsiradęs nistagmas. Ir (ar) titruojami IV opioidai – morfinas, fentanilis (dozės – vaisto puslapyje). Skirtingų grupių analgetikų derinys didina veiksmingumą ir mažina šalutinį poveikį (ETC 5.0). Pykinant – ondansetronas.</p>' +
      '<ul><li>Šokas ar kvėpavimo sutrikimas – saugesnis ketaminas; opioidų dozes mažinkite, poveikis šoke vėluoja.</li><li>Stebėkite kvėpavimo takus, kvėpavimą ir kraujotaką; po ketamino – seilėtekis, turėkite atsiurbimą.</li><li>Benzodiazepinų rutiniškai nederinkite nei su ketaminu, nei su opioidais (kvėpavimo slopinimas); iš dalies disocijavusiam – saugiau papildyti ketamino. Išimtis – ryški ažitacija: gydytojo sprendimu, maža dozė, stebint kvėpavimą.</li><li>Pykinimui – ondansetronas 4 mg ODT / IV / IO / IM kas 8 val.</li><li>Tikslas – toleruojamas skausmas, ne visiškas jo pašalinimas.</li></ul>' +
      '<p class="muted">Morfino ir naloksono dozės – pagal JTS PFC, fentanilio – pagal ankstesnes TCCC gaires (žr. vaisto puslapį); skiria medikas. Pakankama analgezija tik slopinant sąmonę, kvėpavimą ar AKS – reikia bendrosios nejautros (patyręs anesteziologas, ETC).</p>' +
      '<h3>Titruokite</h3><p>Geriau kelios mažesnės dozės nedideliais intervalais nei viena didelė. Norimas efektas – skausmas sumažėja bent 3 balais (pvz., buvo 8/10, tapo 5/10); siekiant 3/10 ar mažiau reikės didelių dozių ir atsiras komplikacijų. Registruokite visas skirtas dozes (vaistas, dozė, būdas, laikas).</p>' +
      '<h3>Kur sustoti</h3><ul><li><b>Ketaminas:</b> sumažėjęs skausmas arba atsiradęs nistagmas.</li><li><b>Opioidai:</b> skyrimas nutraukiamas, kai kvėpavimo dažnis &lt; 10 k./min (kuopos kortelė).</li><li><b>Naloksonas:</b> IV / IO po 40 mcg (1 ml 40 mcg/ml tirpalo) lėtai kas 2–3 min, kol kvėpavimo dažnis &gt; 10 k./min – nuskausminimas išlieka; be IV – 0,4 mg IM arba Nyxoid 1,8 mg į nosį; iš viso ne daugiau kaip 10 mg (JTS PFC).</li></ul>' +
      '<h3>Ypač atsargiai, kai yra</h3><ul><li>sumažėjęs sąmonės lygis</li><li>kvėpavimo sutrikimas</li><li>šokas – vaisto poveikis gali gerokai vėluoti; opioidų dozes mažinti</li><li>hipotermija</li><li>apsinuodijimas (alkoholis, narkotikai)</li><li>senyvas amžius</li></ul>' +
      '<h3>Be vaistų</h3><ul><li>Palaikykite akių ir fizinį kontaktą, paaiškinkite, kas vyksta, įspėkite prieš skausmingą procedūrą, saugokite orumą.</li><li>Kuo anksčiau imobilizuokite lūžius.</li><li>Uždenkite nudegimus.</li><li>Kuo anksčiau nukelkite nuo kietų neštuvų / lentų.</li><li>Šildykite – drebulys stiprina skausmą.</li><li>Procedūroms (drenas, lūžių manipuliacijos) – vietinė ar regioninė nejautra pagal kompetenciją.</li></ul>' +
      link('#/vaistas/ketaminas', 'Ketaminas') + link('#/vaistas/fentanilis', 'Fentanilis') + link('#/vaistas/morfinas', 'Morfinas') + link('#/vaistas/paracetamolis', 'Paracetamolis') + link('#/vaistas/meloksikamas', 'Meloksikamas') + link('#/vaistas/ondansetronas', 'Ondansetronas') + link('#/vaistas/naloksonas', 'Naloksonas') + link('#/igudis/43', 'Įgūdis #43: skausmo vertinimas ir malšinimas'),
    saltinis: 'ETC vadovas 5.0 (2026), 1 sk. „Priėmimas ir gaivinimas“ (7 lentelė – analgezija); TCCC gairės 2026-05-01 (Deployed Medicine) ir gamintojų PCS – dozės; JTS CPG Analgesia and Sedation Management during PFC (2023) – morfinas, naloksonas; kuopos vaistų kortelės'
  }
};

// ───────── MOKYMOSI TEMOS (centrai) ─────────
// Kiekviena tema sujungia mokymosi puslapius, kontrolinius sąrašus, įgūdžius ir vaistus.
E.temos = [
  { id: 'pagrindai', zenklas: '1', pav: 'Pagrindai ir komanda', sub: 'ETC eiga, vaidmenys, komunikacija, darbo vieta',
    apie: 'Kaip dirba traumos komanda: pasiruošimas, 5 s apžiūra, horizontali pirminė apžiūra, „10 už 10“ ir antrinė apžiūra. A narys – komandos vadas.',
    puslapiai: ['eiga', 'isdestymas', 'komunikacija'], sarasai: ['a-pas', 'atmist', 'stop', 'komanda', 'kokybe'], igudziai: [1, 41, 46], vaistai: [] },
  { id: 'a', zenklas: 'A', cls: 'rA', pav: 'A – kvėpavimo takai ir neurologija', sub: 'Kvėpavimo takai, deguonis, intubacija, sąmonė',
    apie: 'A narys užtikrina kvėpavimo takus saugodamas kaklą, deguonį ir ventiliaciją, vertina neurologiją (D) ir vadovauja komandai.',
    puslapiai: ['kvepavimas'], sarasai: ['esc-kt', 'a-pir', 'a-plan'], igudziai: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 18], vaistai: ['ketaminas', 'rokuroniumas', 'midazolamas'] },
  { id: 'b', zenklas: 'B', cls: 'rB', pav: 'B – kvėpavimas ir apžiūra', sub: 'Krūtinė, drenavimas, e-FAST, dubuo, hipotermija',
    apie: 'B narys per ≤ 2 min apžiūri kaklą, krūtinę, pilvą, dubenį, tarpvietę ir galūnes, atmeta 6 gyvybei pavojingas krūtinės būkles, su C apverčia pacientą ir apžiūri nugarą prieš e-FAST.',
    puslapiai: ['kvepavimas'], sarasai: ['b-pir'], igudziai: [13, 37, 38, 14, 15, 16, 17, 20, 19], vaistai: [] },
  { id: 'c', zenklas: 'C', cls: 'rC', pav: 'C – kraujotaka ir šokas', sub: 'PVK / IO, kraujas, vaistai, infuzijos',
    apie: 'C narys iškart įveda PVK ar IO, nustato kraujo grupę ir gliukozę, vertina šoką, ruošia vaistus ir kraujo komponentus.',
    puslapiai: ['kraujas', 'skiedimas'], sarasai: ['esc-kraujas', 'esc-tss', 'c-pir'], igudziai: [35, 36, 40, 21, 22, 23, 26, 27, 39], vaistai: ['txa', 'kalcis', 'nacl-hipert', 'noradrenalinas'] },
  { id: 'antrine', zenklas: 'D/E', pav: 'Antrinė apžiūra', sub: 'Nuo galvos iki kojų: veidas, akys, kaklas, žaizdos, galūnės',
    apie: 'Sistemingai nuo galvos iki kojų, iš priekio ir nugaros; anamnezė AMPLE; neatlikti elementai įrašomi į problemų sąrašą.',
    puslapiai: [], sarasai: ['antrine', 'a-ant', 'b-ant', 'c-ant'], igudziai: [42, 44, 45, 28, 29, 30, 31, 32, 33, 48, 34], vaistai: ['ceftriaksonas', 'cefadroksilis'] },
  { id: 'vaistai', zenklas: 'Rx', pav: 'Vaistai ir skausmas', sub: 'Dozės, skausmo malšinimas, skiedimas',
    apie: 'Viena dozavimo schema – pagal TCCC 2026 gaires, JTS CPG, gamintojo PCS ir ERC.',
    puslapiai: ['skausmas', 'skiedimas'], sarasai: [], igudziai: [43, 47, 24, 25, 27], vaistai: ['ketaminas', 'paracetamolis', 'meloksikamas', 'txa', 'ceftriaksonas', 'ondansetronas'] }
];
})();

// Šviežias pilnas kraujas („vaikščiojantis kraujo bankas“) – eiga žingsniais (tools.js KR). JTS Whole Blood Transfusion CPG, TCCC CMC 11 modulis, įgūdis #23; kuopos protokolas – viršesnis.
window.ETC.wbb = {
 "steps": [
  {
   "id": "ind",
   "pav": "Indikacija",
   "sub": "Hemoraginis šokas, sandėliuojamo kraujo nėra arba jo neužtenka – sprendžia gydytojas",
   "items": [
    "Hemoraginis šokas ar masyvus kraujavimas: silpnas / nečiuopiamas radialinis pulsas, sutrikusi sąmonė be galvos traumos",
    "Sandėliuojamo LTOWB ar kraujo komponentų nėra arba jų nepakanka",
    "Sprendimą priima ir šviežio kraujo paėmimą aktyvuoja gydytojas; neištirtas šviežias kraujas – tik mediko nurodymu",
    "Donoro pirmenybė: iš anksto ištirtas mažo titro O donoras; tos pačios ABO grupės – tik patikimai nustačius abiejų grupę, gydytojo sprendimu",
    "Išorinis kraujavimas sustabdytas, PVK (≥ 18 G) ar IO veikia, TXA skirta",
    "Recipiento grupė nustatyta EldonCard (#23); grupės nustatymas neturi vėlinti O kraujo"
   ],
   "warn": "Žetone nurodyta grupė – tik palyginimui, ne perpylimo pagrindas."
  },
  {
   "id": "don",
   "pav": "Donoro atranka",
   "sub": "Iš anksto ištirtų donorų sąrašas, tapatybė, grupė, sveikata",
   "items": [
    "Donoras iš kuopos iš anksto ištirtų donorų sąrašo; pirmenybė – mažo titro O, po to – tos pačios grupės",
    "Tapatybė – pagal du identifikatorius (vardas pavardė + asmens kodas / žetonas)",
    "Donoro ir recipiento ABO/Rh nustatomi vietoje EldonCard; neatitikus sąrašo – donoro nenaudoti",
    "Donoro klausimynas: sveikata, vaistai, ligos, nesena infekcija – pagal kuopos protokolą",
    "Donoras nesužeistas, ne kritinis užduočiai; vadas patvirtina, kad jį galima atitraukti",
    "Paskutinės donacijos intervalas – pagal kuopos protokolą (įprastai ne dažniau kaip kas 8 sav.)",
    "Greitieji infekcijų testai prieš perpylimą – jei yra ir leidžia laikas"
   ],
   "warn": "Grupė neaiški ar nesutampa – nepilti; informuokite gydytoją."
  },
  {
   "id": "pae",
   "pav": "Paėmimas",
   "sub": "Maišelis su antikoaguliantu, ~450 ml, nuolat maišyti",
   "items": [
    "Tik patvirtinta šviežio kraujo paėmimo įranga: maišelis su antikoaguliantu (CPD / CPDA-1) ir jo adata (16 G)",
    "Ant maišelio prieš pradedant: donoro ID, ABO/Rh, data ir paėmimo laikas",
    "Venos punkcija aseptiškai; maišelis žemiau donoro lygio",
    "Paėmimo metu maišelį nuolat švelniai vartykite – kraujas maišosi su antikoaguliantu",
    "Imkite ~450 ml ±10 % (iki žymos): per daug – antikoagulianto nepakanka (krešuliai), per mažai – citrato perteklius",
    "Paėmimo trukmė – pagal kuopos protokolą (paprastai ≤ 15 min); užspauskite vamzdelį, ištraukite adatą",
    "Donoras: spaudimas punkcijos vietai, gulėti, gerti skysčių, stebėti dėl alpimo – pagal protokolą"
   ],
   "warn": "Vienas donoras – vienas vienetas (~450 ml)."
  },
  {
   "id": "per",
   "pav": "Perpylimas",
   "sub": "Patikrinti prie paciento, filtras, šildymas, laikas",
   "items": [
    "Prie paciento du nariai sutikrina maišelio etiketę (ID, ABO/Rh) su recipientu",
    "Perpilkite kuo greičiau po paėmimo; nepanaudoto vieneto laikymas – pagal kuopos protokolą",
    "Kraujo perpylimo sistema su filtru per šildytuvą (38 °C); sterilumas",
    "Hemoraginiame šoke perpilkite greitai, pagal atsaką; pirmąsias 15 min atidžiai stebėkite dėl reakcijos",
    "Užrašykite perpylimo pradžios laiką",
    "Po pirmojo vieneto – kalcis (dozė – skiltyje Vaistai)",
    "TXA – jei dar neskirta ir nuo traumos praėjo ≤ 3 val. (skiltis Vaistai)"
   ],
   "warn": "Kraujas be filtro ir šildytuvo – ne; pamirštas kalcis – dažna klaida."
  },
  {
   "id": "ste",
   "pav": "Stebėjimas",
   "sub": "Gyvybės požymiai ir reakcijos požymiai",
   "items": [
    "Gyvybės požymiai (sąmonė, pulsas, AKS, KD, SpO₂, temp.): prieš pradedant",
    "Kartoti ~15 min po pradžios ir pabaigoje; dažniau – pagal būklę ir kuopos protokolą",
    "Po kiekvieno vieneto – pervertinti; pasiekus AKS tikslą (#40) – stabdyti",
    "Stebėkite reakcijos požymius (žr. Reakcija)",
    "Įtarus reakciją: perpylimą stabdyti, sistemą palikti atvirą (NaCl), pranešti A / gydytojui",
    "Šokas kartojasi – patikrinkite kraujavimo kontrolę, tęskite pagal gydytojo nurodymą"
   ],
   "warn": "Reakcija – nedelsiant stabdyti; maišelį ir sistemą pasilikti."
  },
  {
   "id": "ira",
   "pav": "Įrašai",
   "sub": "Donoras, vienetas, laikai, reakcijos",
   "items": [
    "Donoro ID, ABO/Rh, ar iš anksto ištirtas; recipiento ID ir ABO/Rh",
    "Maišelio numeris, paėmimo laikas ir tūris",
    "Perpylimo pradžia, pabaiga, perpiltas tūris; skirtas kalcis ir TXA",
    "Gyvybės požymiai ir reakcijos (jei buvo) bei veiksmai",
    "Neištirto kraujo naudojimo sprendimas ir Rh+ perpylimas Rh− vaisingo amžiaus moteriai – įrašyti",
    "Donoro ir recipiento mėginiai vėlesniam tyrimui – pagal kuopos protokolą"
   ],
   "warn": ""
  }
 ],
 "reakcija": "Požymiai: karščiavimas, šaltkrėtis, dilgėlinė, niežulys; dusulys, stridoras, švokštimas; hipotenzija, tachikardija; skausmas nugaroje, krūtinėje, rankoje ties infuzija; pykinimas; raudonas ar rudas šlapimas (hemoglobinurija); naujas kraujavimas iš žaizdų. Veiksmai: perpylimą nedelsiant stabdyti, sistemą palikti atvirą ir tęsti NaCl, pranešti A / gydytojui; anafilaksija – kvėpavimo takai ir adrenalinas į raumenis pagal kuopos anafilaksijos protokolą (gide dozės nėra), kitus vaistus skiria gydytojas; maišelį ir sistemą pasilikti, patikrinti etiketę ir tapatybę, viską dokumentuoti; nusistovėjus būklei – gydytojo sprendimu perpilti kitą suderinamą vienetą.",
 "saltiniai": [
  "Joint Trauma System CPG „Whole Blood Transfusion“ (CPG ID 21, 2018-05-15) – https://tccc.org.ua/files/downloads/whole-blood-transfusion-cpg-en.pdf",
  "Joint Trauma System CPG „Prehospital Blood Transfusion“ (2020-10-30), JSOM 21(4) – https://jsomonline.org/?p=12616",
  "JTS Damage Control Resuscitation Quick Reference Guide (Medics/Corpsmen, 2023) – https://jts.health.mil/assets/docs/damage_control/Damage_Control_Resus_Quick_Reference_Guide_Medics_Corpsmen_2023.pdf",
  "TCCC TFC CMC Module 11 „Hemorrhagic Shock Fluid Resuscitation“ – https://tccc.org.ua/en/guide/module-11-hemorrhagic-shock-fluid-resuscitation-in-tactical-field-care-tfc-cmc",
  "ETC gidas, įgūdis #23 „Kraujo grupės nustatymas ir kraujo transfuzija“ (kuopos medžiaga)"
 ]
};
