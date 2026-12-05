// 100 entrées contextuelles originales, relues manuellement.
const WORDS_V04=`
1|🧸|el juguete|le jouet
1|💡|la lámpara|la lampe
1|🛌|la almohada|l’oreiller
1|🧥|el abrigo|le manteau
1|🧢|la gorra|la casquette
1|🧴|el champú|le shampoing
1|🪥|el cepillo de dientes|la brosse à dents
1|🦷|el diente|la dent
1|👂|la oreja|l’oreille
1|🦵|la pierna|la jambe
1|💪|el brazo|le bras
1|🙂|la cara|le visage
1|📏|grande|grand
1|🐣|pequeño|petit
1|🆕|nuevo|nouveau
1|🕰️|viejo|vieux
1|🧍|sentarse|s’asseoir
1|🛏️|levantarse|se lever
1|🧼|lavarse|se laver
1|💬|¿Qué es esto?|Qu’est-ce que c’est ?
2|🍲|la sopa|la soupe
2|🥕|la zanahoria|la carotte
2|🍓|la fresa|la fraise
2|🍇|la uva|le raisin (grain)
2|🍋|el limón|le citron
2|🥒|el pepino|le concombre
2|🫑|el pimiento|le poivron
2|🫘|las lentejas|les lentilles
2|🫒|el aceite|l’huile
2|🍬|el azúcar|le sucre
2|🍯|la miel|le miel
2|🥣|el cuenco|le bol
2|🍳|la sartén|la poêle
2|🧊|la nevera|le réfrigérateur
2|🍴|la comida|le repas
2|🌙|la cena|le dîner
2|✂️|cortar|couper
2|🥣|mezclar|mélanger
2|🍴|Tengo hambre.|J’ai faim.
2|💧|Tengo sed.|J’ai soif.
3|👋|buenos días|bonjour (le matin)
3|🌆|buenas tardes|bonjour (l’après-midi)
3|🌙|buenas noches|bonsoir / bonne nuit
3|🤝|encantado|enchanté
3|👤|el nombre|le prénom / le nom
3|📅|la semana|la semaine
3|📆|el mes|le mois
3|🗓️|el año|l’année
3|🕐|la hora|l’heure
3|💶|el cambio|la monnaie rendue
3|🪙|la moneda|la pièce de monnaie
3|🛍️|la bolsa|le sac
3|⚖️|el kilo|le kilo
3|📏|medio|demi
3|🔢|cuatro|quatre
3|🔢|cinco|cinq
3|🔢|diez|dix
3|✅|de acuerdo|d’accord
3|🤔|No lo sé.|Je ne sais pas.
3|💬|¿Puedes repetir?|Peux-tu répéter ?
4|🚦|el cruce|le carrefour
4|🚶|la acera|le trottoir
4|📍|la dirección|l’adresse
4|🗺️|el mapa|la carte géographique
4|🛞|la rueda|la roue
4|🔧|el taller|le garage (atelier)
4|⛽|el gasóleo|le gazole
4|🔋|la batería|la batterie
4|🚿|la ducha|la douche
4|🚽|el aseo|les toilettes
4|🛎️|la reserva|la réservation
4|🛏️|la habitación|la chambre
4|🩹|la herida|la plaie
4|🦴|la espalda|le dos
4|🤧|la tos|la toux
4|🧾|la factura|la facture
4|🛠️|arreglar|réparer
4|🧭|girar|tourner
4|🚉|¿A qué hora sale?|À quelle heure part-il ?
4|🆘|¿Me puede ayudar?|Pouvez-vous m’aider ?
5|🏔️|el paisaje|le paysage
5|🥾|el sendero|le sentier
5|🌲|el bosque|la forêt
5|🌻|la flor|la fleur
5|🌡️|el calor|la chaleur
5|❄️|el frío|le froid (nom)
5|🌤️|el tiempo|le temps (météo ou durée)
5|🌊|la ola|la vague
5|🐾|la pata|la patte
5|🐕|el cachorro|le chiot
5|🦮|pasear|se promener
5|📷|la foto|la photo
5|💭|recordar|se souvenir
5|📖|aprender|apprendre
5|📝|escribir|écrire
5|📚|leer|lire
5|💬|contar|raconter / compter
5|🤗|juntos|ensemble
5|⏳|todavía|encore (toujours)
5|✨|¡Hasta luego!|À plus tard !
`.trim().split('\n').map((line,i)=>{const [zone,emoji,es,fr]=line.split('|');return {id:201+i,zone:Number(zone),emoji,es,fr}});
if(typeof module!=='undefined')module.exports=WORDS_V04;
