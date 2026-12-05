// 100 new entries; stable IDs 401–500. European Spanish, manual editorial review.
const WORDS_V06=`
1|🧷|el imperdible|l’épingle de sûreté
1|🧺|el cesto|le panier
1|🛏️|el colchón|le matelas
1|🛏️|la sábana|le drap
1|🧦|los calcetines|les chaussettes
1|👟|las zapatillas|les baskets / chaussons
1|🧵|el hilo|le fil
1|🪡|la aguja|l’aiguille
1|🧴|el desodorante|le déodorant
1|🪥|la pasta de dientes|le dentifrice
1|🧴|el acondicionador|l’après-shampoing
1|🧽|la esponja|l’éponge
1|📏|la regla|la règle (instrument)
1|✂️|las tijeras|les ciseaux
1|🔦|la linterna|la lampe torche
1|🤲|doblar|plier
1|🪑|abrocharse|se boutonner
1|🛏️|acostarse|se coucher
1|⏰|despertarse|se réveiller
1|💬|¿Me ayudas?|Tu m’aides ?
2|🍽️|el mantel|la nappe
2|🍽️|la servilleta|la serviette de table
2|🫙|el tarro|le bocal
2|🧂|la pimienta|le poivre
2|🌿|el perejil|le persil
2|🥦|el brócoli|le brocoli
2|🥬|la acelga|la blette
2|🌶️|la guindilla|le piment fort
2|🥔|el boniato|la patate douce
2|🫒|la aceituna|l’olive
2|🍇|la pasa|le raisin sec
2|🍋|la lima|le citron vert
2|🫙|la mermelada|la confiture
2|🥄|el cucharón|la louche
2|🧊|el congelador|le congélateur
2|🔪|pelar|éplucher
2|🍴|escurrir|égoutter
2|🍳|freír|faire frire
2|🍲|hervir|faire bouillir
2|💬|¿Qué cocinamos hoy?|Que cuisinons-nous aujourd’hui ?
3|👋|la despedida|les adieux
3|🤗|el abrazo|l’étreinte
3|💬|el consejo|le conseil
3|🎟️|la entrada|le billet d’entrée
3|🎭|el teatro|le théâtre
3|🎨|la exposición|l’exposition
3|🏊|la piscina|la piscine
3|🏟️|el estadio|le stade
3|🧑‍🍳|el cocinero|le cuisinier
3|🧑‍🏫|la profesora|la professeure
3|🕰️|la medianoche|minuit
3|🗓️|el fin de semana|le week-end
3|🤝|compartir|partager
3|💬|invitar|inviter
3|🗓️|quedar|se donner rendez-vous
3|🤔|elegir|choisir
3|🎉|celebrar|fêter
3|💬|¿Te apetece?|Ça te dit ?
3|💬|¡Hasta pronto!|À bientôt !
3|💬|Estoy de acuerdo.|Je suis d’accord.
4|🛣️|la autopista|l’autoroute
4|🛣️|el peaje|le péage
4|🚦|el carril|la voie de circulation
4|🛞|el neumático|le pneu
4|🛠️|el presupuesto|le devis / le budget
4|🚗|el retrovisor|le rétroviseur
4|🔋|el alternador|l’alternateur
4|🚘|el parabrisas|le pare-brise
4|🧾|la garantía|la garantie
4|💳|el descuento|la réduction
4|🏧|el cajero automático|le distributeur automatique
4|🏥|la sala de espera|la salle d’attente
4|🩹|el vendaje|le bandage
4|🌡️|el termómetro|le thermomètre
4|🗣️|explicar|expliquer
4|🛠️|reparar|réparer
4|⏳|tardar|mettre du temps
4|💬|¿Aceptan tarjetas?|Acceptez-vous les cartes ?
4|💬|¿Cuánto tiempo tarda?|Combien de temps cela prend-il ?
4|💬|Necesito un presupuesto.|J’ai besoin d’un devis.
5|🏕️|la parcela|l’emplacement / la parcelle
5|🚿|la manguera|le tuyau d’arrosage
5|🔌|el enchufe|la prise électrique
5|💧|el grifo|le robinet
5|🚰|el agua potable|l’eau potable
5|🧴|el depósito|le réservoir
5|🗑️|la basura|les déchets
5|🌲|el refugio|le refuge
5|⛰️|la cima|le sommet
5|🌊|la marea|la marée
5|🌬️|la brisa|la brise
5|🌧️|la tormenta|l’orage / la tempête
5|🧭|la brújula|la boussole
5|🐾|la huella|l’empreinte
5|🦮|el arnés|le harnais
5|🐕|soltar|lâcher
5|🧳|recoger|ramasser / ranger
5|🚐|acampar|camper
5|💬|¿Se admiten perros?|Les chiens sont-ils acceptés ?
5|💬|¿Hay agua potable aquí?|Y a-t-il de l’eau potable ici ?
`.trim().split('\n').map((line,i)=>{const [zone,emoji,es,fr]=line.split('|');return {id:401+i,zone:Number(zone),emoji,es,fr}});
if(typeof module!=='undefined')module.exports=WORDS_V06;
