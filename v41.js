/* V4.1: appended bilingual lessons and in-lesson practice; no new saved scores. */
const Peq41=(()=>{
const rows=[['Un problème à résoudre','Hay + nom annonce un problème ; necesitar + infinitif exprime un besoin.',`Se ha roto la cremallera|La fermeture éclair s’est cassée
La puerta no se abre|La porte ne s’ouvre pas
La rueda está pinchada|Le pneu est crevé
Se ha agotado la batería|La batterie est déchargée
No sale agua del grifo|L’eau ne sort pas du robinet
Hay una fuga de agua|Il y a une fuite d’eau
El enchufe no funciona|La prise ne fonctionne pas
Necesito una herramienta|J’ai besoin d’un outil
¿Tiene un destornillador?|Avez-vous un tournevis ?
Busco un taller mecánico|Je cherche un garage automobile
¿Puede echarme una mano?|Pouvez-vous me donner un coup de main ?
No consigo arrancar|Je n’arrive pas à démarrer
El motor hace un ruido extraño|Le moteur fait un bruit étrange
¿Dónde puedo comprar un fusible?|Où puis-je acheter un fusible ?
Hay que cambiar la pieza|Il faut changer la pièce
¿Tiene una pieza de repuesto?|Avez-vous une pièce de rechange ?
¿Cuánto cuesta la reparación?|Combien coûte la réparation ?
¿Puede darme un presupuesto?|Pouvez-vous me donner un devis ?
¿Cuánto tiempo tardará?|Combien de temps cela prendra-t-il ?
¿Podría revisarlo hoy?|Pourriez-vous le vérifier aujourd’hui ?
Prefiero esperar aquí|Je préfère attendre ici
Avíseme cuando esté listo|Prévenez-moi quand ce sera prêt
El problema sigue igual|Le problème persiste
Ya vuelve a funcionar|Ça fonctionne de nouveau
Me falta una llave inglesa|Il me manque une clé à molette
¿Puedo probarlo antes de pagar?|Puis-je l’essayer avant de payer ?
Guarde la factura, por favor|Gardez la facture, s’il vous plaît
¿Está incluida la mano de obra?|La main-d’œuvre est-elle comprise ?
No hace falta cambiarlo todo|Il n’est pas nécessaire de tout changer
Gracias por arreglarlo|Merci de l’avoir réparé`],['Prendre et modifier un rendez-vous','El lunes désigne le lundi ; a las + heure précise un rendez-vous.',`Quisiera pedir una cita|Je voudrais prendre rendez-vous
¿Tiene algún hueco esta semana?|Avez-vous un créneau cette semaine ?
Me viene mejor por la mañana|Le matin m’arrange mieux
Por la tarde estoy ocupado|Je suis occupé l’après-midi
¿Le queda algún hueco el jueves?|Vous reste-t-il un créneau jeudi ?
A primera hora, si es posible|À la première heure, si possible
¿Podemos quedar un poco más tarde?|Pouvons-nous nous retrouver un peu plus tard ?
Tengo que cambiar la cita|Je dois modifier le rendez-vous
No podré acudir mañana|Je ne pourrai pas venir demain
Me ha surgido un imprevisto|J’ai eu un imprévu
¿Podemos aplazarlo hasta el viernes?|Pouvons-nous reporter cela à vendredi ?
Me gustaría confirmar la hora|J’aimerais confirmer l’heure
¿Necesito llevar algún documento?|Dois-je apporter un document ?
Llevaré mi documento de identidad|J’apporterai ma pièce d’identité
¿Dónde está la entrada principal?|Où est l’entrée principale ?
Voy con diez minutos de retraso|J’ai dix minutes de retard
Estoy de camino al centro|Je suis en route vers le centre
¿Me puede esperar un momento?|Pouvez-vous m’attendre un instant ?
Acabo de llegar|Je viens d’arriver
¿A quién tengo que preguntar?|À qui dois-je m’adresser ?
Tengo una cita a mi nombre|J’ai un rendez-vous à mon nom
¿Hay que rellenar este formulario?|Faut-il remplir ce formulaire ?
¿Dónde tengo que firmar?|Où dois-je signer ?
¿Me envía la confirmación por correo?|M’envoyez-vous la confirmation par courriel ?
Apunte mi número de teléfono|Notez mon numéro de téléphone
¿Puedo cancelar sin coste?|Puis-je annuler sans frais ?
La cita queda confirmada|Le rendez-vous est confirmé
Nos vemos el próximo martes|On se voit mardi prochain
Le agradezco su comprensión|Je vous remercie de votre compréhension
Que tenga una buena tarde|Passez un bon après-midi`]];
rows.push(...[["À la poste","Quisiera + infinitif : demande polie.","Quisiera enviar un paquete|Je voudrais envoyer un colis\n¿Cuánto pesa el paquete?|Combien pèse le colis ?\nNecesito un sobre acolchado|J’ai besoin d’une enveloppe matelassée\n¿Dónde escribo el remitente?|Où dois-je écrire l’expéditeur ?\n¿Tiene sellos internacionales?|Avez-vous des timbres internationaux ?\nQuiero enviarlo por correo certificado|Je veux l’envoyer en recommandé\n¿Puedo seguir el envío?|Puis-je suivre l’envoi ?\n¿Cuál es el código postal?|Quel est le code postal ?\nFalta el número de la calle|Il manque le numéro de la rue\n¿Tengo que rellenar una declaración?|Dois-je remplir une déclaration ?\nEl destinatario vive en Francia|Le destinataire habite en France\n¿Cuándo llegará el paquete?|Quand le colis arrivera-t-il ?\nNecesito un justificante de envío|J’ai besoin d’une preuve d’envoi\n¿Puedo recogerlo aquí?|Puis-je le récupérer ici ?\nEl paquete todavía no ha llegado|Le colis n’est pas encore arrivé\n¿Cuánto cuesta el envío urgente?|Combien coûte l’envoi express ?\nQuiero asegurar el paquete|Je veux assurer le colis\nEl contenido es frágil|Le contenu est fragile\n¿Puede pesar este sobre?|Pouvez-vous peser cette enveloppe ?\nNecesito una caja más grande|J’ai besoin d’une boîte plus grande\n¿Dónde se pega el sello?|Où colle-t-on le timbre ?\nLa dirección está incompleta|L’adresse est incomplète\n¿Se puede enviar al extranjero?|Peut-on envoyer à l’étranger ?\nNo tengo el número de seguimiento|Je n’ai pas le numéro de suivi\nEl envío ha sido devuelto|L’envoi a été retourné\n¿Hay que firmar al recibirlo?|Faut-il signer à la réception ?\nQuiero cambiar la dirección de entrega|Je veux modifier l’adresse de livraison\n¿Hasta qué hora abre la oficina?|Jusqu’à quelle heure le bureau est-il ouvert ?\nMe gustaría presentar una reclamación|Je voudrais déposer une réclamation\nConserve este resguardo|Conservez ce récépissé"],["À la bibliothèque","Poder + infinitif : demander une permission.","Quisiera hacerme socio de la biblioteca|Je voudrais m’inscrire à la bibliothèque\n¿Dónde están las novelas?|Où sont les romans ?\nBusco un libro de aventuras|Je cherche un livre d’aventures\n¿Puedo llevarme este libro?|Puis-je emprunter ce livre ?\n¿Cuántos libros puedo sacar?|Combien de livres puis-je emprunter ?\n¿Cuándo tengo que devolverlo?|Quand dois-je le rendre ?\nQuisiera renovar el préstamo|Je voudrais prolonger le prêt\n¿Hay una sala de lectura?|Y a-t-il une salle de lecture ?\nNecesito consultar un diccionario|J’ai besoin de consulter un dictionnaire\n¿Está disponible esta revista?|Cette revue est-elle disponible ?\nEl libro está reservado|Le livre est réservé\n¿Puedo usar un ordenador?|Puis-je utiliser un ordinateur ?\nHay que guardar silencio|Il faut garder le silence\nHe perdido mi carné de lector|J’ai perdu ma carte de lecteur\nMe gustaría leer en español|J’aimerais lire en espagnol\n¿La inscripción es gratuita?|L’inscription est-elle gratuite ?\n¿Dónde puedo dejar la mochila?|Où puis-je laisser mon sac à dos ?\nBusco un libro de historia|Je cherche un livre d’histoire\n¿Tiene una edición bilingüe?|Avez-vous une édition bilingue ?\n¿Puedo reservar un ejemplar?|Puis-je réserver un exemplaire ?\nEl plazo de préstamo ha terminado|La durée du prêt est écoulée\nQuiero devolver estos libros|Je veux rendre ces livres\n¿Hay que pagar una multa?|Faut-il payer une amende ?\n¿Dónde está la sección infantil?|Où est le rayon jeunesse ?\n¿Puedo consultar el catálogo?|Puis-je consulter le catalogue ?\nLa impresora está ocupada|L’imprimante est occupée\nNecesito una mesa para estudiar|J’ai besoin d’une table pour étudier\n¿Organizan talleres de lectura?|Organisez-vous des ateliers de lecture ?\nEste libro tiene muchas ilustraciones|Ce livre contient beaucoup d’illustrations\nVolveré la semana que viene|Je reviendrai la semaine prochaine"]]);
function extend(base){if(base.length!==16||base.some(l=>l.items.length!==30))throw Error('Catalogue historique incompatible');return [...base,...rows.map(([title,note,txt],i)=>({title,note,age:7,items:txt.split('\n').map((line,j)=>{const [es,fr]=line.split('|');return {id:480+30*i+j,es,fr};})}))];}
const verbs=[['Yo ___ hambre.','J’ai faim.','tengo','tienes','tiene','tenemos','Tener : yo tengo.'],['Tú ___ agua.','Tu bois de l’eau.','bebes','bebo','bebe','bebemos','Beber : tú bebes.'],['Ella ___ dormir.','Elle veut dormir.','quiere','quiero','quieres','queremos','Querer : ella quiere.'],['Nosotros ___ en casa.','Nous sommes à la maison.','estamos','estoy','están','estáis','Estar : nosotros estamos.'],['Yo ___ pan.','Je mange du pain.','como','comes','come','comen','Comer : yo como.'],['Tú ___ a la escuela.','Tu vas à l’école.','vas','voy','va','vamos','Ir : tú vas.'],['Ellos ___ amigos.','Ils sont amis.','son','somos','sois','es','Ser : ellos son.'],['Nosotros ___ español.','Nous parlons espagnol.','hablamos','hablo','hablan','habláis','Hablar : nosotros hablamos.'],['Ella ___ una pregunta.','Elle pose une question.','hace','hago','haces','hacen','Hacer : ella hace.'],['Yo ___ la cuenta.','Je demande l’addition.','pido','pides','pide','pedimos','Pedir : yo pido.'],['¿Tú ___ pagar?','Peux-tu payer ?','puedes','puedo','puede','podemos','Poder : tú puedes.'],['Nosotros ___ en tren.','Nous voyageons en train.','viajamos','viajo','viajan','viajáis','Viajar : nosotros viajamos.'],['Ella ___ en Málaga.','Elle vit à Málaga.','vive','vivo','vives','vivimos','Vivir : ella vive.'],['Ayer yo ___ al mercado.','Hier, je suis allé au marché.','fui','fue','iba','iré','Ayer : ici une action terminée, fui.'],['Mañana nosotros ___ temprano.','Demain, nous partirons tôt.','saldremos','saldrán','salimos ayer','saldréis','Futur : nosotros saldremos.'],['Antes ellos ___ cerca del mar.','Avant, ils vivaient près de la mer.','vivían','vivía','vivirán','vivieron','Imparfait : ellos vivían.'],['Yo no ___ arrancar.','Je n’arrive pas à démarrer.','consigo','consigues','consigue','conseguimos','Conseguir : yo consigo.'],['Mañana yo ___ mi documento.','Demain, j’apporterai mon document.','llevaré','llevarás','llevará','llevé','Futur : yo llevaré.']];
verbs.push(['Yo ___ enviar un paquete.','Je voudrais envoyer un colis.','quisiera','quisieras','quisiéramos','quisieran','Querer : yo quisiera.'],['Nosotros ___ consultar el catálogo.','Nous pouvons consulter le catalogue.','podemos','puedo','pueden','podéis','Poder : nosotros podemos.']);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function start(kind,lesson,index){if(!lesson?.items||!Number.isInteger(index)||index<0||index>=verbs.length)return null;if(kind==='match'){const pairs=lesson.items.slice(5,8);if(pairs.length!==3||new Set(pairs.map(w=>w.fr)).size!==3)return null;return {kind,pairs,selected:null,done:[],feedback:'',errors:0};}if(kind==='verb'){const [prompt,fr,answer,...rest]=verbs[index],why=rest.pop(),choices=[answer,...rest];return {kind,prompt,fr,answer,choices:choices.slice(index%4).concat(choices.slice(0,index%4)),why,ok:false,feedback:'',errors:0};}return null;}
function act(s,action,id){if(!s)return false;if(s.kind==='match'){if(s.done.length===s.pairs.length)return false;if(action==='bonusleft'&&s.pairs.some(w=>w.id===id)&&!s.done.includes(id)){s.selected=id;s.feedback='';return true;}if(action==='bonusright'&&s.selected!==null&&s.pairs.some(w=>w.id===id)&&!s.done.includes(id)){if(id===s.selected){s.done.push(id);s.feedback='¡Perfecto!';}else{s.errors++;s.feedback='Essaie encore : retrouve la traduction exacte.';}s.selected=null;return true;}}if(s.kind==='verb'&&!s.ok&&action==='bonusverb'&&Number.isInteger(id)&&id>=0&&id<s.choices.length){s.ok=s.choices[id]===s.answer;if(!s.ok)s.errors++;s.feedback=(s.ok?'¡Perfecto! ':'Essaie encore. ')+s.why;return true;}return false;}
function finished(s){return s?.kind==='match'?s.done.length===s.pairs.length:!!s?.ok;}
function view(s){const button=(a,t,disabled=false,selected=false)=>`<button data-p30="${a}" ${disabled?'disabled':''} ${selected?'aria-pressed="true"':''}>${esc(t)}</button>`;return `<section class="card exercise v41bonus"><p class="eyebrow">PETIT DÉFI · SANS XP</p><h1>${s.kind==='match'?'Associe les expressions':'Conjugue le verbe'}</h1>${s.kind==='match'?`<p>Touche une expression espagnole puis sa traduction.</p><div class="v41pairs"><div>${s.pairs.map(w=>button('bonusleft:'+w.id,w.es,s.done.includes(w.id),s.selected===w.id)).join('')}</div><div>${[...s.pairs].reverse().map(w=>button('bonusright:'+w.id,w.fr,s.done.includes(w.id))).join('')}</div></div>`:`<h2>${esc(s.prompt)}</h2><p>${esc(s.fr)}</p><div class="choices">${s.choices.map((v,i)=>button('bonusverb:'+i,v,s.ok)).join('')}</div>`}${s.feedback?`<p role="status" class="${finished(s)?'costa-ok':'costa-feedback'}">${esc(s.feedback)}</p>`:''}${button('bonusclose',finished(s)?'Continuer':'Revenir à la leçon')}</section>`;}
return {rows,extend,verbs,start,act,finished,view};})();
if(typeof module!=='undefined')module.exports=Peq41;
