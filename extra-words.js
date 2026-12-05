// 100 entrées supplémentaires, espagnol d’Espagne, traductions contextuelles relues.
const EXTRA_WORDS = `
1|🟢|verde|vert
1|🔵|azul|bleu
1|🟡|amarillo|jaune
1|⚪|blanco|blanc
1|⚫|negro|noir
1|👕|la camiseta|le tee-shirt
1|👖|los pantalones|le pantalon
1|👞|el zapato|la chaussure
1|🧦|el calcetín|la chaussette
1|📚|el libro|le livre
1|✏️|el lápiz|le crayon
1|📱|el móvil|le téléphone portable
1|🪞|el espejo|le miroir
1|✋|la mano|la main
1|👁️|el ojo|l’œil
1|👄|la boca|la bouche
1|👃|la nariz|le nez
1|🦶|el pie|le pied
1|🔓|abrir|ouvrir
1|🔒|cerrar|fermer
2|🍽️|el plato|l’assiette
2|🥄|la cuchara|la cuillère
2|🍴|el tenedor|la fourchette
2|🔪|el cuchillo|le couteau
2|🥤|el vaso|le verre
2|🪑|la mesa|la table
2|🧼|el jabón|le savon
2|🧺|la ropa|les vêtements
2|🥔|la patata|la pomme de terre
2|🧅|la cebolla|l’oignon
2|🧄|el ajo|l’ail
2|🍌|el plátano|la banane
2|🐟|el pescado|le poisson (aliment)
2|🍗|el pollo|le poulet
2|🥩|la carne|la viande
2|🥬|la lechuga|la laitue
2|🧂|la sal|le sel
2|🍳|cocinar|cuisiner
2|🧽|limpiar|nettoyer
2|🥐|el desayuno|le petit-déjeuner
3|🥖|la panadería|la boulangerie
3|🏬|el supermercado|le supermarché
3|🏦|el banco|la banque
3|🏤|la oficina de correos|le bureau de poste
3|🏛️|el ayuntamiento|la mairie
3|⛲|la plaza|la place publique
3|🧑‍🌾|el vecino|le voisin
3|👩|la vecina|la voisine
3|🧍|la persona|la personne
3|🛍️|vender|vendre
3|🤲|dar|donner
3|📦|recibir|recevoir
3|💬|preguntar|poser une question
3|🗣️|responder|répondre
3|💸|barato|bon marché
3|💶|caro|cher
3|⬆️|cerca|près
3|↗️|lejos|loin
3|🕐|esperar|attendre
3|🚶|seguir|continuer / suivre
4|🚕|el taxi|le taxi
4|🛫|el aeropuerto|l’aéroport
4|🛣️|la carretera|la route
4|⛽|la gasolinera|la station-service
4|🅿️|el aparcamiento|le parking
4|🚦|el semáforo|le feu de circulation
4|🌉|el puente|le pont
4|🎒|la mochila|le sac à dos
4|🧳|la maleta|la valise
4|🏨|el hotel|l’hôtel
4|🧑‍⚕️|el médico|le médecin
4|🤒|la fiebre|la fièvre
4|🤕|el dolor|la douleur
4|📞|llamar|appeler
4|🚪|entrar|entrer
4|🚶|salir|sortir
4|🏃|caminar|marcher
4|🛑|parar|s’arrêter
4|🧭|perderse|se perdre
4|🕒|tarde|tard
5|🌧️|la lluvia|la pluie
5|💨|el viento|le vent
5|☁️|la nube|le nuage
5|🌳|el árbol|l’arbre
5|🌊|el mar|la mer
5|🏕️|el camping|le camping
5|🏞️|el río|la rivière
5|🐾|el animal|l’animal
5|🦴|el hueso|l’os
5|🪢|la correa|la laisse
5|❤️|amar|aimer (d’amour)
5|😊|gustar|plaire
5|🧠|pensar|penser
5|🤔|creer|croire
5|🙂|contento|content
5|😨|el miedo|la peur
5|💪|poder|pouvoir
5|🧰|hacer|faire
5|🗓️|siempre|toujours
5|🗓️|nunca|jamais
`.trim().split('\n').map((line,i)=>{const [zone,emoji,es,fr]=line.split('|');return {id:101+i,zone:Number(zone),emoji,es,fr}});
if(typeof module!=='undefined')module.exports=EXTRA_WORDS;
