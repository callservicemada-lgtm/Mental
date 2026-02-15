const chapters = [
    { id: 1, title: "SYNCHRO", body: "<h2>01. Synchronisation (Rapport)</h2><p>Ny dingana voalohany dia ny fampifanarahana ny onjan'ny vatanao amin'ny an'ny hafa. Raha vao mitovy ny onja (vibration), dia mora aminao ny mamily ny sainy.</p><ul><li><b>Postural:</b> Alao tahaka kely ny fomba fipetrany.</li><li><b>Gestuel:</b> Raha mikasika ny saokany izy, afaka 10 segondra dia mikasika ny anao koa ianao.</li><li><b>Vocal:</b> Ampitovio ny hafainganam-pitenenana.</li></ul>" },
    
    { id: 2, title: "YES-SET", body: "<h2>02. Yes-Set Logic</h2><p>Teknika mampiditra ny saina ao anatin'ny lalan'ny fanekena foana. Rehefa miteny 'Eny' imbetsaka ny saina, dia sarotra aminy ny hiteny 'Tsia' avy eo.</p><p><b>Lojika:</b> Mametraha fanontaniana 3 na 5 izay fantatrao fa 'Eny' ny valiny alohan'ny hametrahana ny tena soso-kevitrao.</p>" },
    
    { id: 3, title: "TRUISME", body: "<h2>03. Truisme (Fahamarinana)</h2><p>Fehezanteny tsy azo lavina satria efa hita maso na re ny sofina. Mampatory ny 'esprit critique' izany.</p><p><b>Ohatra:</b> 'Eo am-pamakiana ity lesona ity ianao izao, ary mahatsapa ny hazavan'ny findainao... ary rehefa mihalalina ny saina dia vao mainka ianao te hahafantatra bebe kokoa.'</p>" },
    
    { id: 4, title: "ANCHORING", body: "<h2>04. Anchoring (Ancre)</h2><p>Fampifandraisana fihetseham-po iray amin'ny stimuli ivelany (fingotra, feo, na fikasihana).</p><p><b>Fampiharana:</b> Mikasika ny soroky ny olona iray amin'ny fotoana itovianareo hevitra tanteraka. Isaky ny hikasika ny sorony ianao avy eo, dia hiverina ho azy ilay fihetseham-po miara-manaiky.</p>" },
    
    { id: 5, title: "INFLUENCE", body: "<h2>05. Influence Subliminale</h2><p>Fampidirana teny na hevitra ao anaty resaka nefa tsy mampiahiahy. Ampiasao ny teny hoe 'Mazava ho azy', 'Mazàna', 'Tsy maintsy'.</p>" },
    
    { id: 6, title: "MICRO-EXP", body: "<h2>06. Micro-Expressions</h2><p>Ny fihetseham-po dia mipoitra eo amin'ny tarehy mandritra ny 1/25 segondra alohan'ny hanafihan'ny olona azy.</p><ul><li><b>Inona no ho hita?</b> Ny fihetsiky ny vava, ny maso, ary ny orona rehefa misy zavatra tsy tiany na tiany.</li></ul>" },
    
    { id: 7, title: "COLD READING", body: "<h2>07. Cold Reading</h2><p>Famakiana ny momba ny olona iray amin'ny alalan'ny fijerena ny antsipiriany (akanjo, peratra, fomba fijery) nefa tsy fantatrao izy teo aloha.</p>" },
    
    { id: 8, title: "BARNUM EFFECT", body: "<h2>08. Effet Barnum</h2><p>Fampiasana fehezanteny manjavozavo izay toa miantefa amin'ny olona manokana nefa mety amin'ny olona rehetra (toy ny amin'ny horoscope).</p>" },
    
    { id: 9, title: "EYE ACCESS", body: "<h2>09. Eye Accessing Cues</h2><p>Ny fihetsiky ny maso dia manambara raha mahatadidy sary ny olona iray (Ankavia) sa mamorona lainga (Ankavanana).</p>" },
    
    { id: 10, title: "SUGGESTION", body: "<h2>10. Suggestion Indirecte</h2><p>Ny fampiasana ny teny hoe 'Aza' dia matetika tsy raisin'ny saina lalina (Ohatra: 'Aza mieritreritra elefanta mavokely').</p>" },
    
    { id: 11, title: "NON-VERBAL", body: "<h2>11. Ny Tenin'ny Vatana</h2><p>Ny 93% amin'ny fifandraisana dia tsy mampiasa teny (Non-verbal). Ianaro ny dikan'ny tanana mifampiditra, ny tongotra mitodika any am-baravarana, sns.</p>" },
    
    { id: 12, title: "RAPPORT LALINA", body: "<h2>12. Rapport Lalina</h2><p>Fidirana ao anatin'ny tontolon'ny hafa. Ampiasao ny fomba fiteniny (auditif, visuel, na kine-sthésique).</p>" },
    
    { id: 13, title: "DOUBLE BIND", body: "<h2>13. Double Bind (Safidy sandoka)</h2><p>Fanomezana safidy roa izay samy mitondra mankany amin'ny tanjonao. Ohatra: 'Hanao ny lesona ve ianao izao sa afaka 10 minitra?' (Ny tanjona dia ny hanaovany lesona).</p>" },
    
    { id: 14, title: "SILENCE HERY", body: "<h2>14. Ny Herin'ny Mangina</h2><p>Ny fahanginana dia miteraka tsindry (pression). Raha mametraka fanontaniana ianao, dia aza miteny intsony mandra-pamalin'ny hafa.</p>" },
    
    { id: 15, title: "FRACTION", body: "<h2>15. Fractionnement</h2><p>Fampitomboana ny fitokisan'ny olona amin'ny alalan'ny fampiakarana sy fampidinana ny fihetseham-pony (toby mafana sy toby mangatsiaka).</p>" },
    
    { id: 16, title: "LECTURE CHAUDE", body: "<h2>16. Hot Reading</h2><p>Fikarohana vaovao momba ny olona iray mialoha ny fihaonana (Social media, namana) nefa mody tsy fantatrao eo anatrehany.</p>" },
    
    { id: 17, title: "EMPATHIE", body: "<h2>17. Empathie Cognitive</h2><p>Tsy fahatsapana fotsiny ny fihetseham-pony, fa fahazoana tsara ny fomba fisainany mba hahafahanao maminany ny dingana manaraka hataony.</p>" },
    
    { id: 18, title: "STORYTELLING", body: "<h2>18. Metaphore & Storytelling</h2><p>Ny saina lalina (subconscient) dia tia tantara. Ampiasao ny tantara mba hampitana hevitra tsy mivantana.</p>" },
    
    { id: 19, title: "MANIPULATION", body: "<h2>19. Ethique & Fiarovana</h2><p>Ianaro ny fomba hamantarana raha misy manipule anao. Aza mampiasa ny fahaizanao hanimbana olona.</p>" },
    
    { id: 20, title: "MAESTRO", body: "<h2>20. Ny Tompon'ny Saina (MAESTRO)</h2><p>Ity no ambaratonga farany. Ny tena Maestro dia tsy mampiseho teknika intsony, fa lasa <b>'Naturel'</b> ny heriny.</p><ul><li><b>Torohevitra:</b> Atambaro ny Synchro, ny Truisme, ary ny Suggestion ho lasa resaka tsotra.</li><li><b>Tanjona:</b> Lasa mahay mamaky ny eritreritry ny hafa alohan'ny hitenenany ianao.</li><li><b>Fampiharana:</b> Mitsara ny olona tsy amin'ny fankahalana fa amin'ny fahalalana.</li></ul><p><b>Mirary soa! Vita ny fiofananao.</b></p>" }
];
