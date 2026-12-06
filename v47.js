/* V4.7 append-only curriculum, contextual verb practice. */
const Peq47=(()=>{
const raw=[['Au garage','Acabar de + infinitif : une action qui vient de se produire.',`Acabamos de llegar al taller|Nous venons d’arriver au garage
El motor hace un ruido extraño al arrancar|Le moteur fait un bruit étrange au démarrage
Se ha encendido una luz en el salpicadero|Un voyant s’est allumé sur le tableau de bord
¿Puede comprobar el nivel de aceite?|Pouvez-vous vérifier le niveau d’huile ?
La batería parece estar descargada|La batterie semble déchargée
Necesito revisar la presión de los neumáticos|Je dois contrôler la pression des pneus
La rueda delantera pierde aire lentamente|La roue avant perd de l’air lentement
¿Dónde podemos conseguir una rueda de repuesto?|Où pouvons-nous trouver une roue de secours ?
El limpiaparabrisas no funciona correctamente|L’essuie-glace ne fonctionne pas correctement
¿Puede identificar la causa de la avería?|Pouvez-vous identifier la cause de la panne ?
El vehículo se detuvo en mitad del camino|Le véhicule s’est arrêté en cours de route
Tuvimos que llamar a una grúa|Nous avons dû appeler une dépanneuse
¿Puedo dejar el vehículo aquí hasta mañana?|Puis-je laisser le véhicule ici jusqu’à demain ?
Necesitamos un presupuesto antes de autorizar la reparación|Nous avons besoin d’un devis avant d’autoriser la réparation
¿Qué piezas hay que sustituir?|Quelles pièces faut-il remplacer ?
¿Tiene esa pieza disponible en el taller?|Avez-vous cette pièce en stock au garage ?
¿Cuánto tardarán en recibir el recambio?|Combien de temps faudra-t-il pour recevoir la pièce de rechange ?
Prefiero que me avisen antes de cambiar nada|Je préfère que l’on me prévienne avant de changer quoi que ce soit
¿La mano de obra está incluida en el presupuesto?|La main-d’œuvre est-elle comprise dans le devis ?
No autorizo trabajos adicionales sin consultarme|Je n’autorise pas de travaux supplémentaires sans me consulter
¿Podemos aplazar la reparación hasta el lunes?|Pouvons-nous reporter la réparation à lundi ?
Necesito recuperar el vehículo esta tarde|Je dois récupérer le véhicule cet après-midi
¿Han comprobado los frenos después de la reparación?|Avez-vous contrôlé les freins après la réparation ?
Quisiera conservar las piezas sustituidas|Je voudrais conserver les pièces remplacées
¿Pueden detallar cada trabajo en la factura?|Pouvez-vous détailler chaque intervention sur la facture ?
Voy a guardar una copia del presupuesto|Je vais conserver une copie du devis
El ruido ha desaparecido después de la revisión|Le bruit a disparu après le contrôle
¿A quién debo contactar si vuelve a fallar?|Qui dois-je contacter si la panne se reproduit ?
Quiero concertar una cita para la próxima revisión|Je veux prendre rendez-vous pour le prochain entretien
Muchas gracias por explicarnos la avería|Merci beaucoup de nous avoir expliqué la panne`],['À la poste','Para que + subjonctif : le but d’une action.',`Quisiera enviar este paquete a Francia|Je voudrais envoyer ce colis en France
¿Cuánto pesa el paquete con el embalaje?|Combien pèse le colis avec l’emballage ?
¿Hay algún límite de tamaño para este envío?|Y a-t-il une limite de taille pour cet envoi ?
Necesito una caja un poco más resistente|J’ai besoin d’un carton un peu plus solide
Voy a envolver el contenido con cuidado|Je vais emballer le contenu avec soin
¿Dónde debo escribir la dirección del destinatario?|Où dois-je écrire l’adresse du destinataire ?
Falta el código postal en la etiqueta|Il manque le code postal sur l’étiquette
He anotado mi dirección como remitente|J’ai noté mon adresse comme expéditeur
¿Puedo imprimir la etiqueta en esta oficina?|Puis-je imprimer l’étiquette dans ce bureau ?
¿Qué opciones de envío están disponibles?|Quelles options d’expédition sont disponibles ?
Prefiero un envío con número de seguimiento|Je préfère un envoi avec un numéro de suivi
¿Cuánto cuesta el servicio urgente?|Combien coûte le service express ?
No necesito que llegue antes del viernes|Je n’ai pas besoin qu’il arrive avant vendredi
Quisiera comparar los plazos de entrega|Je voudrais comparer les délais de livraison
¿Puede el destinatario recogerlo en una oficina?|Le destinataire peut-il le récupérer dans un bureau ?
¿Hace falta una firma para recibir el paquete?|Faut-il une signature pour recevoir le colis ?
Me gustaría contratar un seguro para el envío|J’aimerais souscrire une assurance pour l’envoi
¿Debo declarar el contenido del paquete?|Dois-je déclarer le contenu du colis ?
Guarde este recibo para que pueda reclamar|Conservez ce reçu pour pouvoir faire une réclamation
El seguimiento no se ha actualizado desde ayer|Le suivi n’a pas été actualisé depuis hier
¿En qué oficina se encuentra ahora mi paquete?|Dans quel bureau se trouve actuellement mon colis ?
He recibido un aviso de intento de entrega|J’ai reçu un avis de tentative de livraison
¿Puedo modificar la dirección de entrega?|Puis-je modifier l’adresse de livraison ?
Necesito presentar un documento de identidad|Je dois présenter une pièce d’identité
¿Puede recogerlo otra persona con mi autorización?|Une autre personne peut-elle le récupérer avec mon autorisation ?
El paquete ha llegado con el embalaje dañado|Le colis est arrivé avec un emballage endommagé
Quisiera registrar una reclamación por escrito|Je voudrais enregistrer une réclamation écrite
¿Me dará una copia de la reclamación?|Me donnerez-vous une copie de la réclamation ?
Voy a adjuntar una foto del embalaje|Je vais joindre une photo de l’emballage
Les avisaré cuando reciba una respuesta|Je vous préviendrai quand je recevrai une réponse`],['Voisins et vie collective','¿Le importaría + infinitif? : demande polie.',`Nos acabamos de instalar en el barrio|Nous venons de nous installer dans le quartier
Quería presentarme a los nuevos vecinos|Je voulais me présenter aux nouveaux voisins
¿Hay algún grupo de comunicación del edificio?|Y a-t-il un groupe de communication de l’immeuble ?
¿Dónde se depositan los residuos reciclables?|Où dépose-t-on les déchets recyclables ?
El contenedor de vidrio está al final de la calle|Le conteneur à verre est au bout de la rue
¿A qué hora suelen recoger la basura?|À quelle heure ramasse-t-on habituellement les poubelles ?
Voy a recoger lo que ha caído al suelo|Je vais ramasser ce qui est tombé par terre
¿Le importaría bajar un poco el volumen?|Cela vous dérangerait-il de baisser un peu le volume ?
Perdone las molestias de esta mañana|Excusez-nous pour la gêne de ce matin
Estamos organizando una reunión de vecinos|Nous organisons une réunion de voisins
¿Podría asistir el próximo miércoles?|Pourriez-vous y assister mercredi prochain ?
Quisiera plantear una cuestión en la reunión|Je voudrais soulever une question à la réunion
Tenemos que ponernos de acuerdo sobre los horarios|Nous devons nous mettre d’accord sur les horaires
Podemos buscar una solución entre todos|Nous pouvons chercher une solution ensemble
¿Alguien tiene una propuesta diferente?|Quelqu’un a-t-il une proposition différente ?
Me parece razonable compartir los gastos|Il me semble raisonnable de partager les frais
Prefiero que lo discutamos con tranquilidad|Je préfère que nous en discutions calmement
No estoy de acuerdo con esa decisión|Je ne suis pas d’accord avec cette décision
Entiendo su punto de vista aunque discrepe|Je comprends votre point de vue même si je ne suis pas d’accord
Vamos a anotar las propuestas antes de votar|Nous allons noter les propositions avant de voter
¿Quién se encargará de comunicar el resultado?|Qui se chargera de communiquer le résultat ?
Conviene respetar las zonas comunes|Il convient de respecter les espaces communs
¿Puede sujetarme la puerta un momento?|Pouvez-vous me tenir la porte un instant ?
He encontrado estas llaves en la entrada|J’ai trouvé ces clés à l’entrée
¿Sabe a quién pertenecen estas llaves?|Savez-vous à qui appartiennent ces clés ?
Me gustaría devolverle la herramienta que me prestó|J’aimerais vous rendre l’outil que vous m’avez prêté
Si necesita algo, no dude en avisarme|Si vous avez besoin de quelque chose, n’hésitez pas à me prévenir
Vamos a organizar una comida en el patio|Nous allons organiser un repas dans la cour
Gracias por ayudarnos a conocer el barrio|Merci de nous aider à découvrir le quartier
Nos alegra tener vecinos tan amables|Nous sommes heureux d’avoir des voisins aussi aimables`],['Sport et loisirs','Soler + infinitif : une habitude.',`Me gustaría apuntarme a una actividad deportiva|J’aimerais m’inscrire à une activité sportive
¿Tienen clases para principiantes los martes?|Avez-vous des cours pour débutants le mardi ?
Suelo practicar deporte por la mañana|J’ai l’habitude de faire du sport le matin
¿Cuántas personas participan en cada clase?|Combien de personnes participent à chaque cours ?
¿Puedo asistir a una clase de prueba?|Puis-je assister à un cours d’essai ?
¿Es necesario traer nuestro propio material?|Faut-il apporter notre propre matériel ?
Prefiero una actividad al aire libre|Je préfère une activité en plein air
Vamos a calentar antes de empezar|Nous allons nous échauffer avant de commencer
¿Puede demostrarme cómo se hace este movimiento?|Pouvez-vous me montrer comment effectuer ce mouvement ?
Necesito descansar antes de continuar|Je dois me reposer avant de continuer
Prefiero adaptar el ejercicio a mi nivel|Je préfère adapter l’exercice à mon niveau
¿Podemos repetir el movimiento más despacio?|Pouvons-nous répéter le mouvement plus lentement ?
No quiero forzar más de lo necesario|Je ne veux pas forcer plus que nécessaire
Voy a beber agua durante la pausa|Je vais boire de l’eau pendant la pause
¿Dónde podemos guardar nuestras mochilas?|Où pouvons-nous ranger nos sacs à dos ?
Quisiera reservar una pista para dos personas|Je voudrais réserver un terrain pour deux personnes
¿Hay que alquilar las raquetas por separado?|Faut-il louer les raquettes séparément ?
Nos gustaría aprender las reglas del juego|Nous aimerions apprendre les règles du jeu
¿Quién empieza la siguiente ronda?|Qui commence la manche suivante ?
Podemos intercambiar los equipos después|Nous pouvons échanger les équipes ensuite
¿Qué hacemos si empieza a llover?|Que faisons-nous s’il se met à pleuvoir ?
¿Podemos trasladar la actividad a una sala cubierta?|Pouvons-nous déplacer l’activité dans une salle couverte ?
Hoy hemos mejorado nuestro resultado|Aujourd’hui nous avons amélioré notre résultat
No importa perder mientras aprendamos|Peu importe de perdre tant que nous apprenons
Quisiera participar en el próximo encuentro|Je voudrais participer à la prochaine rencontre
¿Con qué frecuencia se reúne el grupo?|À quelle fréquence le groupe se réunit-il ?
Voy a consultar el calendario de actividades|Je vais consulter le calendrier des activités
¿Podemos cancelar la reserva si no asistimos?|Pouvons-nous annuler la réservation si nous ne venons pas ?
Me gustaría seguir practicando cada semana|J’aimerais continuer à pratiquer chaque semaine
Ha sido un placer entrenar con vosotros|Cela a été un plaisir de m’entraîner avec vous`]];
const lessons=raw.map(([title,note,txt],i)=>({title,note,age:7,items:txt.split('\n').map((line,j)=>{const [es,fr]=line.split('|');return {id:1080+i*30+j,es,fr};})}));
const verbs=[['Ayer yo ___ el presupuesto.','Hier j’ai autorisé le devis.','autoricé','autorizó','autorizamos','autorizaré','Passé simple : yo autoricé (z devient c devant e).'],['Mañana nosotros ___ el paquete.','Demain nous enverrons le colis.','enviaremos','enviarán','enviáis','enviamos','Futur : nosotros enviaremos.'],['Espero que usted ___ a la reunión.','J’espère que vous assisterez à la réunion.','asista','asiste','asistes','asistimos','Subjonctif présent après espero que : usted asista.'],['Ellos ___ deporte cada sábado.','Ils ont l’habitude de faire du sport chaque samedi.','suelen practicar','suelo practicar','solemos practicar','soléis practicar','Soler au présent : ellos suelen + infinitif.']];
function space(qs,recent=[]){const blocked=q=>recent.some(r=>r.id===q.w.id&&r.mode!==q.mode);return [...qs.filter(q=>!blocked(q)),...qs.filter(blocked)];}
function activity(q,i){if(q.mode===1)return i%4===0||i%4===3?'listen':'choice';return q.w.es.trim().split(/\s+/).length>=3&&i%4<2?'order':'write';}
function review(q,entry){if(!entry)return undefined;if(entry.streak===0)return 'choice';if(entry.mask===3&&entry.streak>=3)return q.mode===1?'listen':'write';return undefined;}
return {lessons,verbs,space,activity,review};})();
if(typeof module!=='undefined')module.exports=Peq47;
