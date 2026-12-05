// Each scenario has two valid initial routes and a context-specific second exchange.
// Route format: [reply ES, FR, next prompt ES, FR, correct reply ES, FR, distractor ES].
const CONVERSATIONS_V04=[
['☕','Au café','Lucía','¿Qué quieres tomar?','Que veux-tu boire ?',
['Un café, por favor.','Un café, s’il te plaît.','¿Solo o con leche?','Noir ou avec du lait ?','Con leche, gracias.','Avec du lait, merci.','En la estación.'],['Un té, por favor.','Un thé, s’il te plaît.','¿Con limón?','Avec du citron ?','Sí, con limón.','Oui, avec du citron.','Tengo un perro.'],'¿Dónde está el tren?'],
['🧺','Au marché','Pablo','¿Qué necesitas hoy?','De quoi as-tu besoin aujourd’hui ?',
['Un kilo de tomates.','Un kilo de tomates.','¿Algo más?','Autre chose ?','Nada más, gracias.','Rien d’autre, merci.','Ayer dormí.'],['Medio kilo de fresas.','Un demi-kilo de fraises.','¿Quieres una bolsa?','Veux-tu un sac ?','Sí, por favor.','Oui, s’il te plaît.','Está lejos.'],'Me duele la espalda.'],
['🧭','Demander son chemin','Ana','¿Adónde vas?','Où vas-tu ?',
['Busco la farmacia.','Je cherche la pharmacie.','Está al lado del banco.','Elle est à côté de la banque.','Muchas gracias.','Merci beaucoup.','Quiero comer sopa.'],['Busco la plaza.','Je cherche la place.','Sigue recto hasta el cruce.','Continue tout droit jusqu’au carrefour.','De acuerdo, gracias.','D’accord, merci.','Tengo dos euros.'],'El queso está frío.'],
['🥖','À la boulangerie','Carmen','¿Qué te pongo?','Qu’est-ce que je te sers ?',
['Una barra de pan.','Une baguette de pain.','¿La quieres cortada?','La veux-tu coupée ?','No, entera, gracias.','Non, entière, merci.','Me llamo Ana.'],['Dos cruasanes.','Deux croissants.','¿Para llevar?','À emporter ?','Sí, para llevar.','Oui, à emporter.','Está a la izquierda.'],'El autobús sale mañana.'],
['🚆','À la gare','Diego','¿Qué billete quieres?','Quel billet veux-tu ?',
['Un billete a Málaga.','Un billet pour Málaga.','¿Solo ida?','Aller simple ?','Sí, solo ida.','Oui, aller simple.','Quiero leche.'],['Un billete a Sevilla.','Un billet pour Séville.','¿Ida y vuelta?','Aller-retour ?','Sí, ida y vuelta.','Oui, aller-retour.','Es mi perro.'],'La manzana es roja.'],
['🏨','À la réception','María','Buenas tardes, ¿en qué puedo ayudarle?','Bonjour, en quoi puis-je vous aider ?',
['Tengo una reserva.','J’ai une réservation.','¿A nombre de quién?','À quel nom ?','A nombre de Martín.','Au nom de Martín.','El tren es azul.'],['Busco una habitación.','Je cherche une chambre.','¿Para una o dos personas?','Pour une ou deux personnes ?','Para dos personas.','Pour deux personnes.','Tengo mucha sed.'],'Quiero comprar un perro.'],
['🍽️','Au restaurant','Javier','¿Qué vais a comer?','Qu’allez-vous manger ?',
['Queremos pollo.','Nous voulons du poulet.','¿Con patatas o ensalada?','Avec des pommes de terre ou de la salade ?','Con ensalada, por favor.','Avec de la salade, s’il vous plaît.','La puerta está abierta.'],['Queremos pescado.','Nous voulons du poisson.','¿Qué queréis beber?','Que voulez-vous boire ?','Agua, por favor.','De l’eau, s’il vous plaît.','Voy a la montaña.'],'La estación está lejos.'],
['⛽','À la station-service','Rosa','¿Qué combustible necesita?','De quel carburant avez-vous besoin ?',
['Gasóleo, por favor.','Du gazole, s’il vous plaît.','¿Cuánto quiere poner?','Combien voulez-vous mettre ?','Treinta euros, por favor.','Trente euros, s’il vous plaît.','Tengo frío.'],['Gasolina, por favor.','De l’essence, s’il vous plaît.','¿Va a pagar con tarjeta?','Allez-vous payer par carte ?','Sí, con tarjeta.','Oui, par carte.','Es muy bonito.'],'Quiero una sopa.'],
['🔧','Au garage','Miguel','¿Qué problema tiene el vehículo?','Quel problème a le véhicule ?',
['No arranca.','Il ne démarre pas.','¿Podemos revisar la batería?','Pouvons-nous vérifier la batterie ?','Sí, gracias.','Oui, merci.','Una taza de té.'],['Hace un ruido extraño.','Il fait un bruit étrange.','¿Cuándo empezó?','Quand cela a-t-il commencé ?','Empezó ayer.','Cela a commencé hier.','Con leche.'],'Me gusta la playa.'],
['💊','À la pharmacie','Elena','¿En qué puedo ayudarle?','En quoi puis-je vous aider ?',
['Busco un termómetro.','Je cherche un thermomètre.','Tenemos uno digital.','Nous en avons un numérique.','¿Cuánto cuesta?','Combien coûte-t-il ?','Voy en tren.'],['Tengo una receta.','J’ai une ordonnance.','¿Me la puede enseñar?','Pouvez-vous me la montrer ?','Sí, aquí la tiene.','Oui, la voici.','El cielo es azul.'],'Quiero dos billetes.'],
['🏕️','Au camping','Álvaro','¿Venís con tienda o autocaravana?','Venez-vous avec une tente ou un camping-car ?',
['Con autocaravana.','En camping-car.','¿Necesitáis electricidad?','Avez-vous besoin d’électricité ?','Sí, por favor.','Oui, s’il vous plaît.','Quiero pan.'],['Con tienda.','Avec une tente.','¿Cuántas noches os quedáis?','Combien de nuits restez-vous ?','Dos noches.','Deux nuits.','Me duele el pie.'],'Tengo una cita médica.'],
['🐕','Rencontre en promenade','Sofía','¡Qué perro tan bonito! ¿Cómo se llama?','Quel joli chien ! Comment s’appelle-t-il ?',
['Se llama Luna.','Il/elle s’appelle Luna.','¿Es una perra?','Est-ce une femelle ?','Sí, es una perra.','Oui, c’est une femelle.','Quiero pagar.'],['Se llama Sol.','Il/elle s’appelle Sol.','¿Cuántos años tiene?','Quel âge a-t-il/elle ?','Tiene tres años.','Il/elle a trois ans.','La tienda está cerrada.'],'Necesito un billete.'],
['🏖️','À la plage','Isabel','¿Qué os apetece hacer?','Qu’avez-vous envie de faire ?',
['Queremos pasear.','Nous voulons nous promener.','Hay un sendero junto al mar.','Il y a un sentier au bord de la mer.','¿Dónde empieza?','Où commence-t-il ?','Quiero azúcar.'],['Queremos descansar.','Nous voulons nous reposer.','Podéis sentaros a la sombra.','Vous pouvez vous asseoir à l’ombre.','Buena idea, gracias.','Bonne idée, merci.','Tengo una reserva.'],'El taller está abierto.'],
['🤝','Faire connaissance','Mateo','Hola, ¿de dónde eres?','Salut, d’où viens-tu ?',
['Soy de Francia.','Je viens de France.','¿Estás de vacaciones?','Es-tu en vacances ?','Sí, estoy viajando.','Oui, je voyage.','El pan es barato.'],['Vivo en Francia.','Je vis en France.','¿Estás aprendiendo español?','Apprends-tu l’espagnol ?','Sí, poco a poco.','Oui, petit à petit.','Quiero patatas.'],'El billete cuesta diez euros.'],
['📅','Organiser une sortie','Nuria','¿Qué hacemos mañana?','Que faisons-nous demain ?',
['Podemos ir al mercado.','Nous pouvons aller au marché.','¿A qué hora quedamos?','À quelle heure nous retrouvons-nous ?','A las diez.','À dix heures.','No arranca.'],['Podemos ir a la playa.','Nous pouvons aller à la plage.','¿Vamos por la mañana?','On y va le matin ?','Sí, por la mañana.','Oui, le matin.','Con tarjeta.'],'Tengo una receta.']
].map(([emoji,title,person,es,fr,a,b,wrong],i)=>({id:i+1,emoji,title,person,es,fr,routes:[a,b].map(([es,fr,next,nextFr,reply,replyFr,wrong])=>({es,fr,next,nextFr,reply,replyFr,wrong})),wrong}));
const GRAMMAR_V04=[
['Articles','___ casa es blanca.','La','El','Un','La casa : le nom est féminin.','La maison est blanche.'],
['Querer','Quiero ___ agua.','beber','bebo','bebes','Après quiero, le verbe reste à l’infinitif.','Je veux boire de l’eau.'],
['Ser / estar','La farmacia ___ cerca.','está','es','son','Estar situe un lieu.','La pharmacie est proche.'],
['Questions','¿___ cuesta el pan?','Cuánto','Dónde','Quién','Cuánto sert à demander une quantité ou un prix.','Combien coûte le pain ?'],
['Hay','___ una tienda aquí.','Hay','Está','Son','Hay introduit l’existence d’une chose.','Il y a un magasin ici.'],
['Gustar','Me ___ las fresas.','gustan','gusta','gusto','Le verbe s’accorde avec las fresas, pluriel.','J’aime les fraises.'],
['Tener','Yo ___ hambre.','tengo','tiene','tienes','Tengo est la forme de tener à la première personne.','J’ai faim.'],
['Futur proche','Voy a ___ mañana.','viajar','viajo','viajas','Ir a + infinitif exprime un projet proche.','Je vais voyager demain.']
];
if(typeof module!=='undefined')module.exports={CONVERSATIONS_V04,GRAMMAR_V04};
