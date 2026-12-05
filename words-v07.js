const WORDS_V07=`
1|🪟|el visillo|le voilage
1|🧺|el tendedero|l’étendoir
1|🧼|el jabón líquido|le savon liquide
1|🪮|el cepillo de pelo|la brosse à cheveux
1|🧣|el pañuelo|le foulard
1|🧤|las manoplas|les moufles
1|🧥|el chubasquero|l’imperméable
1|👔|la corbata|la cravate
1|🧳|la cremallera|la fermeture éclair
1|🧵|el botón|le bouton
1|🪞|afeitarse|se raser
1|🧴|secarse|se sécher
1|🧹|desabrochar|déboutonner
1|🧥|quitarse|enlever (un vêtement)
1|🪑|arrodillarse|s’agenouiller
1|💤|descansar|se reposer
1|🕰️|de madrugada|au petit matin
1|🌙|anoche|hier soir
1|💬|Tengo sueño.|J’ai sommeil.
1|💬|Ya estoy listo.|Je suis déjà prêt.
2|🍽️|la bandeja|le plateau
2|🥣|la ensaladera|le saladier
2|🫙|la tapa|le couvercle
2|🍳|el colador|la passoire
2|🧂|el vinagre|le vinaigre
2|🌰|la almendra|l’amande
2|🥜|el cacahuete|la cacahuète
2|🍑|el albaricoque|l’abricot
2|🍒|la cereza|la cerise
2|🍈|el melón|le melon
2|🥣|la avena|l’avoine
2|🐟|la merluza|le merlu
2|🍖|el cordero|l’agneau
2|🧀|el requesón|le fromage frais de lactosérum
2|🍴|amasar|pétrir
2|🍴|rallar|râper
2|🍴|añadir|ajouter
2|🍴|servir|servir
2|💬|Está muy rico.|C’est délicieux.
2|💬|Sin gluten, por favor.|Sans gluten, s’il vous plaît.
3|🎶|el escenario|la scène
3|🎤|el micrófono|le microphone
3|🎸|la guitarra|la guitare
3|🖼️|el retrato|le portrait
3|📖|la novela|le roman
3|📰|el periódico|le journal
3|💬|la noticia|la nouvelle / information
3|💬|el recuerdo|le souvenir
3|😊|la alegría|la joie
3|😮|la sorpresa|la surprise
3|🤝|la confianza|la confiance
3|💬|la opinión|l’avis
3|💬|relatar|relater
3|💬|reconocer|reconnaître
3|💬|dudar|douter
3|💬|preferir|préférer
3|💬|prometer|promettre
3|💬|No pasa nada.|Ce n’est pas grave.
3|💬|¡Qué casualidad!|Quelle coïncidence !
3|💬|¿Qué opinas?|Qu’en penses-tu ?
4|🏢|la oficina|le bureau (lieu)
4|📋|el formulario|le formulaire
4|📄|el documento|le document
4|🪪|el permiso|le permis / l’autorisation
4|🧾|el justificante|le justificatif
4|📦|el envío|l’envoi
4|🏦|la cuenta bancaria|le compte bancaire
4|🚸|el paso de peatones|le passage piéton
4|🚗|el atasco|l’embouteillage
4|🅿️|la rotonda|le rond-point
4|🚌|la parada|l’arrêt
4|🏥|la receta médica|l’ordonnance
4|🩺|el síntoma|le symptôme
4|🔧|el embrague|l’embrayage
4|💬|firmar|signer
4|💬|rellenar|remplir
4|💬|devolver|rendre
4|💬|aplazar|reporter
4|💬|¿Me lo puede explicar?|Pouvez-vous me l’expliquer ?
4|💬|No funciona bien.|Cela ne fonctionne pas bien.
5|🏔️|la cordillera|la chaîne de montagnes
5|🏞️|el valle|la vallée
5|🌲|el pinar|la pinède
5|🌋|el volcán|le volcan
5|🏝️|la isla|l’île
5|🌊|el acantilado|la falaise
5|🏖️|la arena|le sable
5|🐚|la concha|le coquillage
5|🌅|el rocío|la rosée
5|🌄|el crepúsculo|le crépuscule
5|🦅|el águila|l’aigle
5|🐦|la golondrina|l’hirondelle
5|🦎|la lagartija|le petit lézard
5|🌿|el romero|le romarin
5|🗺️|la frontera|la frontière
5|🚶|atravesar|traverser
5|🚶|rodear|contourner
5|🧭|orientarse|s’orienter
5|💬|¿Cuánto queda?|Combien reste-t-il ?
5|💬|Vale la pena.|Cela vaut la peine.
`.trim().split('\n').map((line,i)=>{const [zone,emoji,es,fr]=line.split('|');return {id:501+i,zone:Number(zone),emoji,es,fr}});
if(typeof module!=='undefined')module.exports=WORDS_V07;
