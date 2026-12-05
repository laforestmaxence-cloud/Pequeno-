// 100 entrées originales, regroupées par situation ; articles inclus quand utiles.
const WORDS = `
1|👋|hola|bonjour
1|👋|adiós|au revoir
1|🙏|gracias|merci
1|🙏|por favor|s'il te plaît
1|✅|sí|oui
1|❌|no|non
1|🙂|bien|bien
1|😕|mal|mal
1|🤝|perdón|pardon
1|👤|yo|je
1|👉|tú|tu
1|👀|mirar|regarder
1|👂|escuchar|écouter
1|🗣️|hablar|parler
1|💡|entender|comprendre
1|🛏️|la cama|le lit
1|🚪|la puerta|la porte
1|🪟|la ventana|la fenêtre
1|🪑|la silla|la chaise
1|🔴|rojo|rouge
2|💧|el agua|l'eau
2|🍞|el pan|le pain
2|🥛|la leche|le lait
2|🍎|la manzana|la pomme
2|🍊|la naranja|l'orange
2|🥚|el huevo|l'œuf
2|🍚|el arroz|le riz
2|🧀|el queso|le fromage
2|🍅|el tomate|la tomate
2|☕|el café|le café
2|🏠|la casa|la maison
2|🐕|el perro|le chien
2|🐈|el gato|le chat
2|🍽️|comer|manger
2|🥤|beber|boire
2|😴|dormir|dormir
2|❤️|querer|vouloir
2|🤲|tener|avoir
2|🛁|el baño|la salle de bains
2|🔑|la llave|la clé
3|☀️|el sol|le soleil
3|🌙|la luna|la lune
3|🛣️|la calle|la rue
3|🏪|la tienda|le magasin
3|🧺|el mercado|le marché
3|💶|el dinero|l'argent
3|💳|la tarjeta|la carte bancaire
3|🧾|el precio|le prix
3|🤝|comprar|acheter
3|💰|pagar|payer
3|📍|aquí|ici
3|📍|allí|là-bas
3|⬅️|la izquierda|la gauche
3|➡️|la derecha|la droite
3|❓|dónde|où
3|❓|cuánto|combien
3|❓|qué|quoi
3|❓|cómo|comment
3|❓|cuándo|quand
3|❓|quién|qui
4|🚌|el autobús|le bus
4|🚆|el tren|le train
4|🚗|el coche|la voiture
4|🎫|el billete|le billet
4|🚉|la estación|la gare
4|🏥|el hospital|l'hôpital
4|💊|la farmacia|la pharmacie
4|🍴|el restaurante|le restaurant
4|📋|la carta|le menu
4|🧾|la cuenta|l'addition
4|🍺|la cerveza|la bière
4|🧊|frío|froid
4|🔥|caliente|chaud
4|🚶|ir|aller
4|🏁|llegar|arriver
4|🧭|buscar|chercher
4|🆘|ayudar|aider
4|🤔|necesitar|avoir besoin de
4|⏰|ahora|maintenant
4|📅|hoy|aujourd'hui
5|📆|mañana|demain
5|📅|ayer|hier
5|🌅|la mañana|le matin
5|🌆|la tarde|l'après-midi
5|🌃|la noche|la nuit
5|🧑‍🤝‍🧑|el amigo|l'ami
5|👪|la familia|la famille
5|😊|feliz|heureux
5|😢|triste|triste
5|😴|cansado|fatigué
5|🏖️|la playa|la plage
5|⛰️|la montaña|la montagne
5|🗺️|el viaje|le voyage
5|🚐|la autocaravana|le camping-car
5|🧭|el camino|le chemin
5|🔢|uno|un
5|🔢|dos|deux
5|🔢|tres|trois
5|🧠|saber|savoir
5|💬|decir|dire
`.trim().split('\n').map((line,i)=>{const [zone,emoji,es,fr]=line.split('|');return {id:i+1,zone:Number(zone),emoji,es,fr}});
if(typeof module!=='undefined')module.exports=WORDS;
