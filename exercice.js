const exercises = [
    // CAP 1: SYNCHRO
    { q: "Raha te hifanaraka onja amin'ny olona ianao, inona no atao?", a: "Miteny mafy noho izy", b: "Ampitovio ny fofonainao aminy", v: "b", cap: 1 },
    { q: "Inona no dikan'ny hoe 'Mirroring'?", a: "Maka tahaka fihetsika kely", b: "Mijery fitaratra", v: "a", cap: 1 },
    { q: "Inona no tanjon'ny Synchronisation?", a: "Mampitahotra ny hafa", b: "Mamorona fitokisana (Rapport)", v: "b", cap: 1 },
    { q: "Raha miadana ny fofonain'ny olona, inona no tsara atao?", a: "Manaraka izany onja izany", b: "Miteny haingana be", v: "a", cap: 1 },
    { q: "Ny fihetsika postural dia...", a: "Fomba fipetrahana na fijoroana", b: "Fomba fihinanana", v: "a", cap: 1 },

    // CAP 2: YES-SET
    { q: "Firy ny fanontaniana 'Eny' ilaina farafahakeliny amin'ny Yes-Set?", a: "1 ihany", b: "3 na 5", v: "b", cap: 2 },
    { q: "Nahoana no ampiasaina ny Yes-Set?", a: "Mba hanamorana ny faneken'ny saina", b: "Mba hampahatezitra", v: "a", cap: 2 },
    { q: "Ny saina dia manana 'Inertie'. Inona izany?", a: "Fironana hanohy ny lalana efa nanomboka", b: "Fahaizana mandainga", v: "a", cap: 2 },
    { q: "Inona no fanontaniana tsara atomboka?", a: "Fanontaniana sarotra", b: "Fanontaniana mazava fa 'Eny' ny valiny", v: "b", cap: 2 },
    { q: "Ny Yes-Set dia fomba...", a: "Fandresen-dahatra an-kolaka", b: "Fanaovana an-tery", v: "a", cap: 2 },

    // CAP 3: TRUISME
    { q: "Ny Truisme dia fehezanteny izay...", a: "Tsy azo lavina satria hita maso", b: "Lainga tsara lahatra", v: "a", cap: 3 },
    { q: "Nahoana no ampiasaina ny Truisme?", a: "Mampatory ny saina mitsikera", b: "Mampiseho fa mahay ianao", v: "a", cap: 3 },
    { q: "Ohatra amin'ny Truisme:", a: "Mihaino ny feoko ianao izao", b: "Efa any an-danitra ianao izao", v: "a", cap: 3 },
    { q: "Ny Truisme dia manampy amin'ny...", a: "Fampidirana hypnosis", b: "Fandravana ny resaka", v: "a", cap: 3 },
    { q: "Inona no soa azo avy aminy?", a: "Mampihena ny fisalasalana", b: "Mampitombo ny tahotra", v: "a", cap: 3 },

    // CAP 4: ANCHORING
    { q: "Inona no dikan'ny hoe 'Ancre' (Anchor)?", a: "Fampifandraisana stimuli amin'ny fihetseham-po", b: "Sambo mijanona", v: "a", cap: 4 },
    { q: "Inona no fomba tsara indrindra hamoronana 'Ancre'?", a: "Mikasika amin'ny fotoana maha-ambony ny fihetseham-po", b: "Miteny mafy", v: "a", cap: 4 },
    { q: "Azo ampiasaina ve ny feo ho 'Ancre'?", a: "Eny, misy timbre manokana", b: "Tsia, fikasihana ihany", v: "a", cap: 4 },
    { q: "Inona no dingana faharoa amin'ny Anchoring?", a: "Fandravana ny ancre", b: "Famerenana ny stimuli (Declenchement)", v: "b", cap: 4 },
    { q: "Ny fikasihana ny soroka dia...", a: "Ohatra amin'ny stimuli", b: "Fomba fialan-tsiny", v: "a", cap: 4 },

    // CAP 5 - 10: INFLUENCE & MICRO-EXP
    { q: "Ny suggestion subliminale dia...", a: "Teny miditra an-tsokosoko amin'ny saina", b: "Lahateny ho an'ny besinimaro", v: "a", cap: 5 },
    { q: "Inona no fotoana maharitra ny Micro-expression?", a: "10 segondra", b: "1/25 segondra", v: "b", cap: 6 },
    { q: "Ny Cold Reading dia famakiana ny olona amin'ny...", a: "Antsipiriany hita maso", b: "Sary any amin'ny bokin'ny maty", v: "a", cap: 7 },
    { q: "Ny Effet Barnum dia ampiasain'ny...", a: "Horoscope", b: "Mpitsabo nify", v: "a", cap: 8 },
    { q: "Ny maso mitodika ambony ankavanana dia matetika...", a: "Mamorona sary (Creative)", b: "Mahatadidy ny taloha", v: "a", cap: 9 },
    { q: "Ny teny hoe 'Aza' dia...", a: "Tsy hitan'ny saina lalina matetika", b: "Teny mahery indrindra", v: "a", cap: 10 },

    // CAP 11 - 15: NON-VERBAL & DOUBLE BIND
    { q: "Firy isan-jato ny Non-verbal amin'ny resaka?", a: "93%", b: "10%", v: "a", cap: 11 },
    { q: "Ny tanana mifampiditra (croisés) dia manambara...", a: "Fiarovan-tena na fandavana", b: "Fitiavana be", v: "a", cap: 11 },
    { q: "Ny Double Bind dia...", a: "Safidy roa samy mankany amin'ny tanjonao", b: "Fisalasalana be", v: "a", cap: 13 },
    { q: "Nahoana no tsara ny mangina aorian'ny fanontaniana?", a: "Mba hisian'ny tsindry hisafidy", b: "Mba hatory", v: "a", cap: 14 },
    { q: "Ny Fractionnement dia mampitombo ny...", a: "Fitokisana sy fiankinan-doha", b: "Tahotra", v: "a", cap: 15 },

    // CAP 16 - 20: MASTER STEPS
    { q: "Inona no dikan'ny Hot Reading?", a: "Fikarohana vaovao mialoha ny fihaonana", b: "Famakiana amin'ny afo", v: "a", cap: 16 },
    { q: "Ny Empathie Cognitive dia...", a: "Fahazoana ny fomba fisainan'ny hafa", b: "Fitomaniana miaraka", v: "a", cap: 17 },
    { q: "Ny saina lalina (subconscient) dia tia...", a: "Tantara (Storytelling)", b: "Tarehimarika sarotra", v: "a", cap: 18 },
    { q: "Ny Maestro dia...", a: "Tsy mampiseho teknika intsony fa lasa naturel", b: "Mpitarika orkesitra ihany", v: "a", cap: 20 },
    { q: "Inona no fitaovam-piadiana farany an'ny Maestro?", a: "Ny fahaiza-mandinika tanteraka", b: "Ny fanerena mivantana", v: "a", cap: 20 },

    // FENOINA HATRAMIN'NY 100 (SANTIONANY FANAMPINY)
    { q: "Inona no famantarana ny lainga matetika?", a: "Fihenjanana eo amin'ny vava", b: "Fihomehezana be", v: "a", cap: 6 },
    { q: "Ny 'Pacing' dia...", a: "Fanarahana ny hafa", b: "Fihazakazahana", v: "a", cap: 12 },
    { q: "Ny 'Leading' dia...", a: "Fitarihana ny hafa avy eo", b: "Mampianatra azy handihy", v: "a", cap: 12 },
    { q: "Inona no dikan'ny VAK?", a: "Visuel, Auditif, Kinesthésique", b: "Vatana, Atidoha, Kibo", v: "a", cap: 12 },
    { q: "Raha te hampitony olona ianao, inona no atao voalohany?", a: "Manao Synchro amin'ny fihetseham-pony", b: "Miteny aminy hoe 'Mitonia'", v: "a", cap: 12 },
    { q: "Ny peratra amin'ny rantsan-tanana dia...", a: "Indice amin'ny Cold Reading", b: "Sary fotsiny", v: "a", cap: 7 },
    { q: "Ny ketrona eo amoron'ny maso rehefa mitsiky dia...", a: "Mariky ny tena hafaliana", b: "Mariky ny havizanana", v: "a", cap: 6 },
    { q: "Inona no dikan'ny maso midina ambany ankavanana?", a: "Fihetseham-po (Kinesthésique)", b: "Fahatsiarovana feo", v: "a", cap: 9 },
    { q: "Ny teny hoe 'Azo antoka' dia manamafy ny...", a: "Suggestion", b: "Truisme", v: "a", cap: 10 },
    { q: "Ny fijerena ny famantaranandro dia mariky ny...", a: "Fahasorenana na fahamaikana", b: "Fitiavana", v: "a", cap: 11 },
    { q: "Inona no tanjon'ny manipulation?", a: "Manova ny hevitry ny hafa nefa tsy tsikariny", b: "Mitory teny", v: "a", cap: 19 },
    { q: "Ny Maestro dia tokony hanana...", a: "Ethique (fahalalam-pomba)", b: "Fiavonavonana", v: "a", cap: 20 },
    { q: "Ny 'Pattern Interruption' dia...", a: "Fandravana ny fahazarana", b: "Fijanonana mitsangana", v: "a", cap: 15 },
    { q: "Inona no atao hoe Rapport?", a: "Fifandraisana am-po sy saina", b: "Taratasy ho an'ny sefo", v: "a", cap: 1 },
    { q: "Ny mentalisme dia...", a: "Fahaizana saina", b: "Hery miafina", v: "a", cap: 1 },
    { q: "Raha te hahazo 'Eny' ianao, firy ny 'Eny' mialoha?", a: "Farafahakeliny 3", b: "100", v: "a", cap: 2 },
    { q: "Ny Truisme dia mampiditra ny olona ho...", a: "Hypnose maivana", b: "Tahotra", v: "a", cap: 3 },
    { q: "Ny Ancre dia azo ovaina ve?", a: "Eny, azo soloina vaovao", b: "Tsia, mandrakizay izy", v: "a", cap: 4 },
    { q: "Ny Micro-expression dia hita amin'ny...", a: "Tarehy", b: "Tanana", v: "a", cap: 6 },
    { q: "Ny Cold Reading dia mila...", a: "Observation (fandinihana)", b: "Boky majika", v: "a", cap: 7 },
    { q: "Ny Effet Barnum dia mampiasa fehezanteny...", a: "Manjavozavo", b: "Mazava be", v: "a", cap: 8 },
    { q: "Ny maso mahatadidy feo dia mitodika...", a: "An-daniny (Lateral)", b: "Ambony", v: "a", cap: 9 },
    { q: "Ny saina lalina dia...", a: "Tsy mahay manavaka lainga sy marina", b: "Mahay lojika be", v: "a", cap: 10 },
    { q: "Ny tongotra mitodika any am-baravarana dia...", a: "Te hiala ny olona", b: "Te horesaka", v: "a", cap: 11 },
    { q: "Ny Rapport lalina dia...", a: "Fampiasana ny fomba fitenin'ny hafa", b: "Mihira miaraka", v: "a", cap: 12 },
    { q: "Ny Double Bind dia ampiasaina amin'ny...", a: "Varotra sy fitaizana", b: "Fatoriana", v: "a", cap: 13 },
    { q: "Ny mangina dia hery satria...", a: "Manery ny saina hiasa", b: "Mampitony ny tabataba", v: "a", cap: 14 },
    { q: "Ny Fractionnement dia ampiasaina amin'ny...", a: "Seduction sy fitarihana", b: "Fanaovana matematika", v: "a", cap: 15 },
    { q: "Ny Hot Reading dia mampiasa...", a: "Google sy Social Media", b: "Fitaratra mainty", v: "a", cap: 16 },
    { q: "Ny Empathie Cognitive dia...", a: "Mahazo ny antony itomaniany", b: "Mitomany miaraka aminy", v: "a", cap: 17 },
    { q: "Ny Metaphore dia...", a: "Tantara misy dika lalina", b: "Sary hosodoko", v: "a", cap: 18 },
    { q: "Ny Maestro dia mila...", a: "Fifehezana ny fihetseham-pony", b: "Volamena be", v: "a", cap: 20 },
    { q: "Raha te hahalala raha mandainga ny olona iray...", a: "Jereo ny tsy fifanarahan'ny teny sy ny vatana", b: "Anontanio ny namany", v: "a", cap: 19 },
    { q: "Ny mentalisme dia miankina amin'ny...", a: "Psychologie", b: "Hery maizina", v: "a", cap: 1 },
    { q: "Ny fiovan'ny pupil (maso) dia...", a: "Mariky ny fahalianana na tahotra", b: "Mariky ny hanoanana", v: "a", cap: 6 },
    { q: "Ny tanana am-paosy dia mety midika...", a: "Tsiambaratelo na tsy fahatokisana", b: "Fiavonavonana", v: "a", cap: 11 },
    { q: "Ny Maestro dia mahay...", a: "Maminany ny valin-teny", b: "Manova ny vola ho taratasy", v: "a", cap: 20 },
    { q: "Ny fofonaina haingana dia mariky ny...", a: "Stress na excite", b: "Fatoriana lalina", v: "a", cap: 11 },
    { q: "Inona no atao hoe 'Calibration'?", a: "Fandinihana ny toetry ny olona amin'ny mahazatra", b: "Fandanjana volamena", v: "a", cap: 12 },
    { q: "Ny soso-kevitra (Suggestion) dia mahomby rehefa...", a: "Milamina ny saina", b: "Mikorontana ny saina", v: "a", cap: 10 },
    { q: "Ny fijerena maso maharitra dia...", a: "Miteraka fifandraisana na fihantsiana", b: "Mampatory", v: "a", cap: 11 },
    { q: "Ny Maestro dia tsy mitsahatra...", a: "Mianatra sy mandinika", b: "Matory", v: "a", cap: 20 },
    { q: "Ny 'Subliminal' dia midika hoe...", a: "Ambany noho ny tokonam-pahatsiarovan-tena", b: "Ambonin'ny rahona", v: "a", cap: 5 },
    { q: "Ny 'Cold Reader' dia mampiasa...", a: "Statistique", b: "Majika", v: "a", cap: 7 },
    { q: "Ny mentaliste dia mampiasa ny...", a: "Intuition sy lojika", b: "Karatra sary", v: "a", cap: 1 },
    { q: "Ny fihetsiky ny loha mitanila dia mariky ny...", a: "Fihainoana sy fahalianana", b: "Fahatezerana", v: "a", cap: 11 },
    { q: "Ny Maestro dia mpitari-dalana amin'ny...", a: "Resaka", b: "Fandihizana", v: "a", cap: 20 },
    { q: "Ny 'Double Bind' dia teknika...", a: "Ericksonienne", b: "Einsteinienne", v: "a", cap: 13 },
    { q: "Ny saina lalina dia miasa amin'ny...", a: "Sary", b: "Teny sarotra", v: "a", cap: 18 },
    { q: "Ny Maestro dia mahalala ny...", a: "Herin'ny teny", b: "Lalan'ny kintana", v: "a", cap: 20 },
    { q: "Inona no atao hoe 'Rapport Breaking'?", a: "Fanalana ny fitokisana fanahy iniana", b: "Fanalana nify", v: "a", cap: 15 },
    { q: "Ny fahaiza-mihaino dia...", a: "50% amin'ny mentalisme", b: "Tsy ilaina", v: "a", cap: 1 },
    { q: "Ny fanontaniana misokatra dia...", a: "Mampiteny ny hafa bebe kokoa", b: "Mampitampina vava", v: "a", cap: 12 },
    { q: "Ny Maestro dia mahay...", a: "Mifehy ny tontolo manodidina", b: "Manidina", v: "a", cap: 20 },
    { q: "Ny Truisme dia azo ampiasaina amin'ny...", a: "Dokam-barotra", b: "Fanaovana kafe", v: "a", cap: 3 },
    { q: "Ny Ancre dia azo ovaina ho...", a: "Reflexe automatique", b: "Teny fotsiny", v: "a", cap: 4 },
    { q: "Ny Micro-expression dia sarotra...", a: "Afenina", b: "Atao", v: "a", cap: 6 },
    { q: "Ny Cold Reading dia miankina amin'ny...", a: "Probability", b: "Vintana", v: "a", cap: 7 },
    { q: "Ny Effet Barnum dia mampiasa...", a: "Validering personelle", b: "Teny henjana", v: "a", cap: 8 },
    { q: "Ny maso mitodika ambany ankavia dia...", a: "Dialogue interne (miresaka amin'ny tena)", b: "Mahita sary", v: "a", cap: 9 },
    { q: "Ny teny hoe 'Satria' dia...", a: "Manome hery ny fangatahanao", b: "Tsy misy dikany", v: "a", cap: 10 },
    { q: "Ny mentalisme pro dia...", a: "Fampiasana ny lojika sy saina lalina", b: "Fanaovana fety", v: "a", cap: 20 },
    { q: "Ny tanjona farany dia ny ho...", a: "Maestro", b: "Mpanankarena fotsiny", v: "a", cap: 20 }
];

function loadQuestion() {
    let progression = parseInt(localStorage.getItem('m_prog') || 1);
    
    // Alaina ny fanontaniana mifanaraka amin'ny level
    let filtered = exercises.filter(ex => ex.cap <= progression);
    
    // Raha vao manomboka dia alaina ny avy amin'ny Cap 1
    if (filtered.length === 0) filtered = exercises.filter(ex => ex.cap === 1);

    // Maka iray kisendrasendra
    let q = filtered[Math.floor(Math.random() * filtered.length)];
    
    let timeLeft = 15;
    document.getElementById('chrono').innerText = timeLeft;
    
    // Diovina ny timer teo aloha raha nisy
    if(window.timer) clearInterval(window.timer);

    window.timer = setInterval(() => {
        timeLeft--;
        document.getElementById('chrono').innerText = timeLeft;
        if(timeLeft <= 0) { 
            clearInterval(window.timer); 
            showPopup("DISO ENAO! LANY FOTOANA", "wrong"); 
            setTimeout(() => location.reload(), 2000); 
        }
    }, 1000);

    document.getElementById('game-area').innerHTML = `
        <div class="q-box" style="color:white; font-weight:bold; font-size:1.1em; text-shadow: 0 0 5px var(--neon);">${q.q}</div>
        <button class="btn-cyber" onclick="checkAns('a', '${q.v}')">A. ${q.a}</button>
        <button class="btn-cyber" onclick="checkAns('b', '${q.v}')">B. ${q.b}</button>
    `;
}
