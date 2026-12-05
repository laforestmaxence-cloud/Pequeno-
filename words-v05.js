// 100 entrées nouvelles, contextualisées et relues manuellement.
const WORDS_V05=`
1|🧣|la bufanda|l’écharpe
1|🧤|los guantes|les gants
1|👗|el vestido|la robe
1|🧥|la chaqueta|la veste
1|👒|el sombrero|le chapeau
1|🕶️|las gafas|les lunettes
1|🧶|el jersey|le pull
1|🩳|el pantalón corto|le short
1|🛋️|el sofá|le canapé
1|🧺|la manta|la couverture
1|🪟|la cortina|le rideau
1|🖼️|el cuadro|le tableau
1|🧸|el peluche|la peluche
1|🪮|el peine|le peigne
1|📦|la caja|la boîte
1|🧹|ordenar|ranger
1|👕|vestirse|s’habiller
1|🧴|secar|sécher
1|👀|encontrar|trouver
1|💬|¿De qué color es?|De quelle couleur est-ce ?
2|🏡|el jardín|le jardin
2|🏠|el techo|le plafond / le toit
2|🧱|la pared|le mur
2|🪴|la maceta|le pot de fleurs
2|🧹|la escoba|le balai
2|🧺|la lavadora|la machine à laver
2|🍲|la olla|la casserole
2|🔥|el horno|le four
2|🧁|el pastel|le gâteau
2|🍄|el champiñón|le champignon de Paris
2|🍆|la berenjena|l’aubergine
2|🥑|el aguacate|l’avocat (fruit)
2|🌰|la nuez|la noix
2|🍑|el melocotón|la pêche
2|🍉|la sandía|la pastèque
2|🍐|la pera|la poire
2|🫗|llenar|remplir
2|🧺|lavar|laver
2|🍴|probar|goûter / essayer
2|🍽️|¡Buen provecho!|Bon appétit !
3|🎈|la fiesta|la fête
3|🎁|el regalo|le cadeau
3|🎵|la música|la musique
3|🕺|bailar|danser
3|🎤|cantar|chanter
3|🏫|la escuela|l’école
3|📖|la biblioteca|la bibliothèque
3|🌳|el parque|le parc
3|⛪|la iglesia|l’église
3|🏠|el barrio|le quartier
3|👩|la gente|les gens
3|🗣️|la conversación|la conversation
3|😊|sonreír|sourire
3|😂|reír|rire
3|🤝|conocer|connaître / rencontrer
3|⏰|temprano|tôt
3|🧮|siete|sept
3|🧮|ocho|huit
3|💬|¿Cómo te llamas?|Comment t’appelles-tu ?
3|💬|¡Que tengas un buen día!|Passe une bonne journée !
4|🛑|la señal|le panneau / le signal
4|🚙|el motor|le moteur
4|🪛|el tornillo|la vis
4|🔨|el martillo|le marteau
4|🧰|la herramienta|l’outil
4|🛠️|la avería|la panne
4|🛡️|el seguro|l’assurance
4|🧾|el recibo|le reçu
4|📱|la llamada|l’appel téléphonique
4|🗓️|la cita|le rendez-vous
4|🪪|el pasaporte|le passeport
4|🧑‍⚕️|la enfermera|l’infirmière
4|💊|el medicamento|le médicament
4|🤧|el resfriado|le rhume
4|🧭|recto|tout droit
4|🚗|conducir|conduire
4|🅿️|aparcar|se garer
4|💬|¿Cuánto cuesta?|Combien ça coûte ?
4|💬|¿Está abierto?|Est-ce ouvert ?
4|💬|No funciona.|Ça ne fonctionne pas.
5|🐕|el perro salchicha|le teckel
5|🐶|el hocico|le museau
5|🐕|la cola|la queue (animal)
5|🦮|el collar|le collier
5|🦴|la golosina|la friandise
5|🐕|el veterinario|le vétérinaire
5|🐾|ladrar|aboyer
5|🐾|oler|sentir (une odeur)
5|🐾|cuidar|prendre soin de
5|🐾|jugar|jouer
5|🌲|la sombra|l’ombre
5|🪨|la piedra|la pierre
5|🌅|el amanecer|l’aube
5|🌇|el atardecer|la fin de journée / le crépuscule
5|🧭|el destino|la destination
5|🚐|viajar|voyager
5|🧳|preparar|préparer
5|💭|olvidar|oublier
5|💬|¡Vamos a pasear!|Allons nous promener !
5|💬|¿Dónde podemos dormir?|Où pouvons-nous dormir ?
`.trim().split('\n').map((line,i)=>{const [zone,emoji,es,fr]=line.split('|');return {id:301+i,zone:Number(zone),emoji,es,fr}});
if(typeof module!=='undefined')module.exports=WORDS_V05;
