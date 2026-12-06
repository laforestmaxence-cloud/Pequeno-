/* V4.6 archive candidates: articles retained, conservative canonical deduplication. */
const Lexicon46=(()=>{
const rows=`abundante|abondant|adjectif
actual|actuel|adjectif
adecuado|adapté, adéquat|adjectif
agradable|agréable|adjectif
ajeno|appartenant à autrui|adjectif
amable|aimable|adjectif
amargo|amer|adjectif
amplio|spacieux, large|adjectif
antiguo|ancien|adjectif
apropiado|approprié|adjectif
atento|attentif|adjectif
auténtico|authentique|adjectif
bajo|bas|adjectif
básico|basique, essentiel|adjectif
breve|bref|adjectif
brillante|brillant|adjectif
capaz|capable|adjectif
casado|marié|adjectif
cercano|proche|adjectif
cierto|certain|adjectif
claro|clair|adjectif
completo|complet|adjectif
común|commun|adjectif
concreto|concret|adjectif
correcto|correct|adjectif
cotidiano|quotidien|adjectif
crudo|cru|adjectif
cuadrado|carré|adjectif
curioso|curieux|adjectif
delicado|délicat|adjectif
delgado|mince|adjectif
desconocido|inconnu|adjectif
despierto|éveillé|adjectif
distinto|différent|adjectif
divertido|amusant|adjectif
doble|double|adjectif
dulce|sucré, doux|adjectif
duro|dur|adjectif
eficaz|efficace|adjectif
elegante|élégant|adjectif
enfermo|malade|adjectif
enorme|énorme|adjectif
entero|entier|adjectif
especial|spécial|adjectif
estrecho|étroit|adjectif
extraño|étrange|adjectif
falso|faux|adjectif
famoso|célèbre|adjectif
fatal|terrible, fatal|adjectif
favorable|favorable|adjectif
firme|ferme|adjectif
flexible|flexible|adjectif
formal|formel|adjectif
fresco|frais|adjectif
fuerte|fort|adjectif
generoso|généreux|adjectif
gordo|gros|adjectif
grave|grave|adjectif
grueso|épais|adjectif
habitual|habituel|adjectif
hondo|profond|adjectif
honesto|honnête|adjectif
húmedo|humide|adjectif
ideal|idéal|adjectif
igual|égal, identique|adjectif
imaginario|imaginaire|adjectif
inmediato|immédiat|adjectif
independiente|indépendant|adjectif
injusto|injuste|adjectif
inquieto|inquiet, agité|adjectif
inteligente|intelligent|adjectif
interesante|intéressant|adjectif
joven|jeune|adjectif
justo|juste|adjectif
largo|long|adjectif
lejano|lointain|adjectif
ligero|léger|adjectif
limitado|limité|adjectif
liso|lisse|adjectif
local|local|adjectif
luminoso|lumineux|adjectif
maduro|mûr|adjectif
masculino|masculin|adjectif
máximo|maximal|adjectif
mínimo|minimal|adjectif
moderno|moderne|adjectif
mojado|mouillé|adjectif
natural|naturel|adjectif
necesario|nécessaire|adjectif
negativo|négatif|adjectif
nervioso|nerveux|adjectif
normal|normal|adjectif
numeroso|nombreux|adjectif
obligatorio|obligatoire|adjectif
oscuro|sombre|adjectif
paciente|patient|adjectif
parecido|ressemblant, similaire|adjectif
pendiente|en attente|adjectif
perfecto|parfait|adjectif
pesado|lourd|adjectif
pobre|pauvre|adjectif
popular|populaire|adjectif
positivo|positif|adjectif
precioso|magnifique, précieux|adjectif
preciso|précis|adjectif
principal|principal|adjectif
privado|privé|adjectif
profundo|profond|adjectif
propio|propre à soi|adjectif
público|public|adjectif
puntual|ponctuel|adjectif
quieto|immobile, tranquille|adjectif
raro|rare, bizarre|adjectif
real|réel|adjectif
reciente|récent|adjectif
rectangular|rectangulaire|adjectif
redondo|rond|adjectif
regular|régulier|adjectif
responsable|responsable|adjectif
rico|riche, savoureux|adjectif
rígido|rigide|adjectif
roto|cassé|adjectif
ruidoso|bruyant|adjectif
sano|sain|adjectif
seco|sec|adjectif
sencillo|simple|adjectif
sensible|sensible|adjectif
serio|sérieux|adjectif
silencioso|silencieux|adjectif
similar|similaire|adjectif
simple|simple|adjectif
sincero|sincère|adjectif
soltero|célibataire|adjectif
suave|doux|adjectif
suficiente|suffisant|adjectif
temporal|temporaire|adjectif
típico|typique|adjectif
total|total|adjectif
tranquilo|tranquille|adjectif
transparente|transparent|adjectif
único|unique|adjectif
urgente|urgent|adjectif
útil|utile|adjectif
vacante|vacant|adjectif
válido|valable|adjectif
valiente|courageux|adjectif
variado|varié|adjectif
verdadero|vrai|adjectif
visible|visible|adjectif
vivo|vivant|adjectif
voluntario|volontaire|adjectif
absolutamente|absolument|adverbe
actualmente|actuellement|adverbe
adentro|à l’intérieur|adverbe
adrede|exprès|adverbe
afuera|dehors|adverbe
apenas|à peine|adverbe
aproximadamente|approximativement|adverbe
claramente|clairement|adverbe
completamente|complètement|adverbe
continuamente|continuellement|adverbe
correctamente|correctement|adverbe
definitivamente|définitivement|adverbe
directamente|directement|adverbe
especialmente|particulièrement|adverbe
exactamente|exactement|adverbe
fácilmente|facilement|adverbe
finalmente|finalement|adverbe
frecuentemente|fréquemment|adverbe
generalmente|généralement|adverbe
igualmente|également|adverbe
incluso|même, y compris|adverbe
inmediatamente|immédiatement|adverbe
lentamente|lentement|adverbe
libremente|librement|adverbe
mientras|pendant que|conjonction
naturalmente|naturellement|adverbe
normalmente|normalement|adverbe
obviamente|évidemment|adverbe
perfectamente|parfaitement|adverbe
personalmente|personnellement|adverbe
principalmente|principalement|adverbe
probablemente|probablement|adverbe
rápidamente|rapidement|adverbe
raramente|rarement|adverbe
realmente|réellement|adverbe
recientemente|récemment|adverbe
seguramente|sûrement|adverbe
sencillamente|simplement|adverbe
solamente|seulement|adverbe
suficientemente|suffisamment|adverbe
totalmente|totalement|adverbe
últimamente|ces derniers temps|adverbe
verdaderamente|véritablement|adverbe
el accidente|l’accident|nom
el alquiler|la location, le loyer|nom
el ambiente|l’ambiance, le milieu|nom
la amenaza|la menace|nom
el anuncio|l’annonce|nom
la apertura|l’ouverture|nom
el aparato|l’appareil|nom
la aplicación|l’application|nom
el archivo|le fichier, l’archive|nom
el artículo|l’article|nom
el ascensor|l’ascenseur|nom
la asistencia|l’assistance, la présence|nom
la atención|l’attention, le service|nom
el aviso|l’avis, l’avertissement|nom
la barrera|la barrière|nom
la base|la base|nom
la belleza|la beauté|nom
la boda|le mariage (cérémonie)|nom
el bolsillo|la poche|nom
el borde|le bord|nom
la botella|la bouteille|nom
el cable|le câble|nom
la cadena|la chaîne|nom
el cajón|le tiroir|nom
el calendario|le calendrier|nom
la cámara|l’appareil photo, la caméra|nom
la campaña|la campagne|nom
el canal|le canal|nom
la capacidad|la capacité|nom
la carga|la charge|nom
la cartera|le portefeuille|nom
la categoría|la catégorie|nom
la celebración|la célébration|nom
la clase|la classe, le cours|nom
la clave|la clé, le code|nom
el código|le code|nom
el comentario|le commentaire|nom
la competencia|la compétence, la concurrence|nom
la conexión|la connexion|nom
la contraseña|le mot de passe|nom
el contrato|le contrat|nom
el correo|le courrier|nom
el costo|le coût|nom
la culpa|la faute|nom
el daño|le dommage|nom
el dato|la donnée|nom
el debate|le débat|nom
el deporte|le sport|nom
el desarrollo|le développement|nom
el deseo|le désir|nom
el dispositivo|le dispositif|nom
la distancia|la distance|nom
el domicilio|le domicile|nom
el dormitorio|la chambre à coucher|nom
la duración|la durée|nom
la edición|l’édition|nom
el edificio|l’immeuble|nom
el efecto|l’effet|nom
la elección|le choix, l’élection|nom
el encuentro|la rencontre|nom
la enseñanza|l’enseignement|nom
la entrega|la remise, la livraison|nom
el error|l’erreur|nom
la escalera|l’escalier|nom
el establecimiento|l’établissement|nom
el estudio|l’étude|nom
el evento|l’événement|nom
el examen|l’examen|nom
la existencia|l’existence|nom
el expediente|le dossier administratif|nom
el favor|la faveur|nom
la fecha|la date|nom
el fin|la fin, le but|nom
la firma|la signature|nom
la fuente|la source, la fontaine|nom
la gestión|la gestion|nom
la grabación|l’enregistrement|nom
el grado|le degré, le grade|nom
la guía|le guide|nom
el hogar|le foyer|nom
el horario|les horaires|nom
la imagen|l’image|nom
la importancia|l’importance|nom
el impuesto|l’impôt|nom
la indicación|l’indication|nom
la instalación|l’installation|nom
el instrumento|l’instrument|nom
el interior|l’intérieur|nom
el inventario|l’inventaire|nom
la inversión|l’investissement|nom
la libertad|la liberté|nom
la lista|la liste|nom
la llegada|l’arrivée|nom
la máquina|la machine|nom
el material|le matériel|nom
el modelo|le modèle|nom
la mudanza|le déménagement|nom
el nacimiento|la naissance|nom
la oferta|l’offre|nom
el operador|l’opérateur|nom
el pago|le paiement|nom
el papel|le papier, le rôle|nom
la pantalla|l’écran|nom
el paquete|le colis|nom
la participación|la participation|nom
la pausa|la pause|nom
la película|le film|nom
la persiana|le volet|nom
el piso|l’appartement, l’étage|nom
la posición|la position|nom
la práctica|la pratique|nom
el préstamo|le prêt|nom
el propietario|le propriétaire|nom
la prueba|le test, la preuve|nom
la receta|la recette, l’ordonnance|nom
la red|le réseau|nom
el registro|le registre, l’enregistrement|nom
la reunión|la réunion|nom
el ruido|le bruit|nom
la salida|la sortie|nom
el salario|le salaire|nom
el saldo|le solde|nom
la salud|la santé|nom
la sesión|la séance|nom
el sitio|le lieu, le site|nom
la solicitud|la demande|nom
el suelo|le sol|nom
el suministro|la fourniture|nom
la superficie|la surface|nom
la tasa|le taux, la redevance|nom
la temperatura|la température|nom
la temporada|la saison|nom
el terminal|le terminal|nom
el terreno|le terrain|nom
el título|le titre|nom
la traducción|la traduction|nom
el trayecto|le trajet|nom
el turno|le tour, le service|nom
el usuario|l’utilisateur|nom
la venta|la vente|nom
la versión|la version|nom
la visita|la visite|nom
la vivienda|le logement|nom
la voz|la voix|nom`;
const items=rows.split('\n').map(l=>{const [es,fr,pos]=l.split('|');return {es,fr,pos};});
function audit(rows,key){const known=new Set(rows.map(w=>key(w.es)).filter(Boolean)),initial=known.size,accepted=[],excluded=[];const tokens=new Set(rows.flatMap(w=>String(w.es).normalize('NFC').toLowerCase().match(/\p{L}+/gu)||[]));for(const row of items){const k=key(row.es);if(!k||known.has(k)){excluded.push(row.es);continue;}known.add(k);accepted.push({...row,literalTokenAlreadyInCatalog:tokens.has(k)});}return {initialCanonical:initial,accepted,excluded,finalCanonical:known.size,certifiedLemmas:null};}
return {items,audit};})();
if(typeof module!=='undefined')module.exports=Lexicon46;
