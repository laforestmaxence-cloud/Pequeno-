/* V4.4: append-only bilingual content; no storage or network. */
const Peq44=(()=>{
const raw=[['Téléphone et Internet','Para + infinitif indique le but.',`Mi móvil se ha quedado sin batería|Mon téléphone est déchargé
¿Dónde puedo cargar el móvil?|Où puis-je charger mon téléphone ?
Necesito un cable USB|J’ai besoin d’un câble USB
¿Hay wifi gratuito aquí?|Y a-t-il du wifi gratuit ici ?
¿Cuál es la contraseña de la red?|Quel est le mot de passe du réseau ?
No consigo conectarme a internet|Je n’arrive pas à me connecter à Internet
La conexión es muy lenta|La connexion est très lente
No tengo cobertura en esta zona|Je n’ai pas de réseau dans cette zone
Quiero comprar una tarjeta SIM|Je veux acheter une carte SIM
¿Cuántos gigas incluye la tarifa?|Combien de gigas comprend le forfait ?
¿Puedo conservar mi número?|Puis-je conserver mon numéro ?
Necesito activar los datos móviles|Je dois activer les données mobiles
¿La tarifa incluye llamadas?|Le forfait comprend-il les appels ?
No quiero un contrato anual|Je ne veux pas de contrat annuel
Prefiero una tarjeta de prepago|Je préfère une carte prépayée
¿Puede ayudarme a configurar el móvil?|Pouvez-vous m’aider à configurer le téléphone ?
He olvidado el código PIN|J’ai oublié le code PIN
La pantalla está rota|L’écran est cassé
El cargador no funciona bien|Le chargeur ne fonctionne pas bien
¿Puedo enviarle un mensaje?|Puis-je vous envoyer un message ?
Te mando mi ubicación|Je t’envoie ma position
No he recibido tu mensaje|Je n’ai pas reçu ton message
Voy a guardar tu contacto|Je vais enregistrer ton contact
¿Me oyes bien?|Tu m’entends bien ?
Se ha cortado la llamada|L’appel a été interrompu
Te llamo dentro de diez minutos|Je t’appelle dans dix minutes
¿Puedes repetir el número más despacio?|Peux-tu répéter le numéro plus lentement ?
Voy a descargar el mapa|Je vais télécharger la carte
El archivo es demasiado grande|Le fichier est trop volumineux
Ya tengo conexión otra vez|J’ai de nouveau Internet`],['Se déplacer en ville','Hasta indique une destination ou une limite.',`¿Qué línea va al centro?|Quelle ligne va au centre-ville ?
¿Dónde se compra el abono?|Où achète-t-on l’abonnement ?
Quiero un billete sencillo|Je veux un ticket simple
¿Este autobús pasa por el hospital?|Ce bus passe-t-il par l’hôpital ?
Tengo que hacer transbordo|Je dois changer de transport
¿En qué parada me bajo?|À quel arrêt dois-je descendre ?
Bájese en la próxima parada|Descendez au prochain arrêt
¿Cuánto falta para llegar?|Combien de temps reste-t-il avant d’arriver ?
El autobús lleva retraso|Le bus a du retard
¿Hay servicio los domingos?|Y a-t-il un service le dimanche ?
La parada está enfrente del banco|L’arrêt est en face de la banque
Cruce por el paso de peatones|Traversez au passage piéton
Siga todo recto hasta la plaza|Continuez tout droit jusqu’à la place
Gire en la segunda calle|Tournez dans la deuxième rue
¿Puedo ir andando desde aquí?|Puis-je y aller à pied depuis ici ?
Está a diez minutos a pie|C’est à dix minutes à pied
¿Hay un carril bici?|Y a-t-il une piste cyclable ?
Quiero alquilar una bicicleta|Je veux louer un vélo
¿Dónde devuelvo la bicicleta?|Où dois-je rendre le vélo ?
Necesito un casco de mi talla|J’ai besoin d’un casque à ma taille
El freno no responde|Le frein ne répond pas
¿Puede pedirnos un taxi?|Pouvez-vous nous appeler un taxi ?
Llévenos a esta dirección|Emmenez-nous à cette adresse
¿Puede parar junto a la entrada?|Pouvez-vous vous arrêter près de l’entrée ?
¿Cuál es el precio aproximado del trayecto?|Quel est le prix approximatif du trajet ?
¿Está incluido el equipaje?|Les bagages sont-ils compris ?
El metro está cerrado por obras|Le métro est fermé pour travaux
Tenemos que buscar otra ruta|Nous devons chercher un autre itinéraire
Nos hemos equivocado de parada|Nous nous sommes trompés d’arrêt
Hemos llegado sin problemas|Nous sommes arrivés sans problème`],['Se loger','Nos gustaría + infinitif exprime un souhait poli.',`Buscamos alojamiento para esta noche|Nous cherchons un hébergement pour cette nuit
¿Tiene una habitación doble disponible?|Avez-vous une chambre double disponible ?
Nos gustaría quedarnos tres noches|Nous aimerions rester trois nuits
¿El desayuno está incluido en el precio?|Le petit-déjeuner est-il compris dans le prix ?
¿Podemos ver la habitación primero?|Pouvons-nous voir la chambre d’abord ?
Preferimos una habitación tranquila|Nous préférons une chambre calme
¿La habitación tiene aire acondicionado?|La chambre a-t-elle la climatisation ?
¿Hay un baño privado?|Y a-t-il une salle de bains privée ?
Necesitamos dos toallas limpias|Nous avons besoin de deux serviettes propres
¿Dónde dejamos el equipaje?|Où laissons-nous les bagages ?
¿Se admiten mascotas?|Les animaux de compagnie sont-ils acceptés ?
¿Hay un suplemento por mascota?|Y a-t-il un supplément par animal ?
¿Cuándo podemos entrar en la habitación?|Quand pouvons-nous entrer dans la chambre ?
He reservado por internet a mi nombre|J’ai réservé sur Internet à mon nom
Aquí está el correo de confirmación|Voici le courriel de confirmation
¿Hay que dejar una fianza?|Faut-il laisser une caution ?
¿Dónde está la llave de la habitación?|Où est la clé de la chambre ?
La calefacción hace mucho ruido|Le chauffage fait beaucoup de bruit
No sale agua caliente de la ducha|L’eau chaude ne sort pas de la douche
¿Podría cambiar de habitación?|Pourrais-je changer de chambre ?
La almohada es demasiado dura|L’oreiller est trop dur
¿Puede traer otra manta?|Pouvez-vous apporter une autre couverture ?
¿A qué hora sirven el desayuno?|À quelle heure servez-vous le petit-déjeuner ?
¿Hay un aparcamiento cubierto?|Y a-t-il un parking couvert ?
¿Podemos salir un poco más tarde?|Pouvons-nous partir un peu plus tard ?
Quisiera prolongar la estancia|Je voudrais prolonger le séjour
¿Hay gastos de cancelación?|Y a-t-il des frais d’annulation ?
Necesito una factura a mi nombre|J’ai besoin d’une facture à mon nom
Dejaremos las llaves en recepción|Nous laisserons les clés à la réception
Hemos estado muy a gusto|Nous avons passé un séjour très agréable`],['Météo et promenade','Si + présent permet de proposer un plan conditionnel.',`¿Qué tiempo hará esta tarde?|Quel temps fera-t-il cet après-midi ?
Parece que va a llover|On dirait qu’il va pleuvoir
Hace un viento bastante fuerte|Il y a un vent assez fort
El cielo se está despejando|Le ciel se dégage
Mañana bajarán las temperaturas|Demain les températures baisseront
Hace demasiado calor para caminar|Il fait trop chaud pour marcher
Si llueve, nos quedamos en casa|S’il pleut, nous restons à la maison
Lleva una chaqueta impermeable|Emporte une veste imperméable
No olvides la crema solar|N’oublie pas la crème solaire
Vamos a llevar suficiente agua|Nous allons emporter assez d’eau
¿Hay sombra en este camino?|Y a-t-il de l’ombre sur ce chemin ?
¿Cuánto mide el recorrido?|Quelle est la longueur du parcours ?
El sendero empieza detrás del pueblo|Le sentier commence derrière le village
¿Está bien señalizada la ruta?|L’itinéraire est-il bien balisé ?
Prefiero evitar las pendientes fuertes|Je préfère éviter les fortes pentes
Hay piedras sueltas en el suelo|Il y a des pierres instables au sol
No salgas del sendero marcado|Ne quitte pas le sentier balisé
Vamos a descansar bajo ese árbol|Nous allons nous reposer sous cet arbre
¿Queda mucho para el mirador?|Reste-t-il beaucoup de chemin jusqu’au belvédère ?
Desde aquí se ve todo el valle|D’ici on voit toute la vallée
La niebla cubre la cima|Le brouillard couvre le sommet
Hay que volver antes de que oscurezca|Il faut rentrer avant la nuit
El camino está resbaladizo|Le chemin est glissant
Se acerca una tormenta|Un orage approche
Busquemos un lugar cubierto|Cherchons un endroit couvert
¿Dónde podemos rellenar las botellas?|Où pouvons-nous remplir les bouteilles ?
Llevamos la basura de vuelta|Nous rapportons nos déchets
Los perros deben ir atados|Les chiens doivent être tenus en laisse
Hemos recorrido cinco kilómetros|Nous avons parcouru cinq kilomètres
Me gustaría repetir esta ruta|J’aimerais refaire cet itinéraire`]];
const lessons=raw.map(([title,note,txt],i)=>({title,note,age:7,items:txt.split('\n').map((line,j)=>{const [es,fr]=line.split('|');return {id:720+i*30+j,es,fr};})}));
const verbs=[['Yo ___ el mapa mañana.','Je téléchargerai la carte demain.','descargaré','descargarás','descargaremos','descargaron','Futur : yo descargaré.'],['Nosotros ___ en la próxima parada.','Nous descendons au prochain arrêt.','bajamos','bajo','bajan','bajáis','Présent : nosotros bajamos.'],['Ella ___ una habitación ayer.','Elle a réservé une chambre hier.','reservó','reservé','reservaron','reservarás','Passé simple : ella reservó.'],['Si llueve, nosotros ___ en casa.','S’il pleut, nous restons à la maison.','nos quedamos','me quedo','se quedan','os quedáis','Présent réfléchi : nosotros nos quedamos.']];
function space(qs,last){if(qs.length>1&&last&&qs[0].w.id===last.id&&qs[0].mode!==last.mode)return [...qs.slice(1),qs[0]];return qs;}
return {lessons,verbs,space};})();
if(typeof module!=='undefined')module.exports=Peq44;
