/* V4.5: 216 proposals from the preparation archive. */
const Lexicon45=(()=>{
const rows=`actuar|agir, jouer un rôle|verbe
adaptar|adapter|verbe
admitir|admettre, accepter|verbe
alcanzar|atteindre|verbe
alquilar|louer|verbe
aplicar|appliquer|verbe
apoyar|soutenir, appuyer|verbe
aprovechar|profiter de|verbe
asistir|assister à|verbe
asustar|effrayer|verbe
atender|s'occuper de, recevoir|verbe
aumentar|augmenter|verbe
avisar|prévenir|verbe
bastar|suffire|verbe
borrar|effacer|verbe
caber|tenir dans un espace|verbe
caer|tomber|verbe
calcular|calculer|verbe
comenzar|commencer|verbe
comprobar|vérifier|verbe
comprender|comprendre|verbe
comunicar|communiquer|verbe
conectar|connecter|verbe
considerar|considérer|verbe
consultar|consulter|verbe
continuar|continuer|verbe
controlar|contrôler|verbe
copiar|copier|verbe
corregir|corriger|verbe
correr|courir|verbe
crear|créer|verbe
crecer|grandir, croître|verbe
cruzar|traverser|verbe
decidir|décider|verbe
descargar|télécharger, décharger|verbe
descubrir|découvrir|verbe
desear|désirer|verbe
describir|décrire|verbe
despejar|dégager|verbe
detener|arrêter|verbe
disfrutar|profiter de|verbe
distinguir|distinguer|verbe
durar|durer|verbe
empujar|pousser|verbe
enseñar|enseigner, montrer|verbe
equivocar|induire en erreur|verbe
escoger|choisir|verbe
esconder|cacher|verbe
evitar|éviter|verbe
existir|exister|verbe
expresar|exprimer|verbe
fallar|échouer, tomber en panne|verbe
fijar|fixer|verbe
ganar|gagner|verbe
gastar|dépenser, user|verbe
gritar|crier|verbe
guardar|garder, ranger|verbe
imaginar|imaginer|verbe
impedir|empêcher|verbe
indicar|indiquer|verbe
informar|informer|verbe
introducir|introduire|verbe
juntar|réunir|verbe
lanzar|lancer|verbe
lograr|réussir à, obtenir|verbe
luchar|lutter|verbe
mantener|maintenir, conserver|verbe
mejorar|améliorer|verbe
mentir|mentir|verbe
merecer|mériter|verbe
molestar|déranger|verbe
montar|monter, assembler|verbe
mover|bouger|verbe
nacer|naître|verbe
nadar|nager|verbe
notar|remarquer, ressentir|verbe
obedecer|obéir|verbe
obligar|obliger|verbe
obtener|obtenir|verbe
ocultar|dissimuler|verbe
odiar|détester|verbe
organizar|organiser|verbe
participar|participer|verbe
perdonar|pardonner|verbe
pertenecer|appartenir|verbe
presentar|présenter|verbe
prestar|prêter|verbe
proteger|protéger|verbe
publicar|publier|verbe
realizar|réaliser|verbe
reducir|réduire|verbe
regresar|revenir|verbe
relajar|détendre|verbe
repartir|distribuer|verbe
resolver|résoudre|verbe
respetar|respecter|verbe
resultar|s'avérer|verbe
retirar|retirer|verbe
reunir|réunir|verbe
revisar|vérifier, réviser|verbe
saltar|sauter|verbe
saludar|saluer|verbe
satisfacer|satisfaire|verbe
señalar|indiquer, signaler|verbe
separar|séparer|verbe
significar|signifier|verbe
sonar|sonner|verbe
soñar|rêver|verbe
sostener|soutenir, tenir|verbe
sufrir|souffrir|verbe
sugerir|suggérer|verbe
suponer|supposer|verbe
surgir|surgir|verbe
transferir|transférer|verbe
tratar|traiter, essayer|verbe
unir|unir|verbe
valer|valoir|verbe
vencer|vaincre, arriver à échéance|verbe
vigilar|surveiller|verbe
visitar|visiter|verbe
votar|voter|verbe
acción|action|nom
actividad|activité|nom
adulto|adulte|nom
ayuda|aide|nom
beneficio|bénéfice, avantage|nom
calidad|qualité|nom
cantidad|quantité|nom
causa|cause|nom
centro|centre|nom
cliente|client|nom
comercio|commerce|nom
compañía|compagnie, entreprise|nom
comunidad|communauté|nom
condición|condition|nom
conocimiento|connaissance|nom
contacto|contact|nom
costumbre|habitude, coutume|nom
cuestión|question, sujet|nom
curso|cours|nom
decisión|décision|nom
derecho|droit|nom
detalle|détail|nom
diferencia|différence|nom
dificultad|difficulté|nom
duda|doute|nom
edad|âge|nom
ejemplo|exemple|nom
empleo|emploi|nom
empresa|entreprise|nom
energía|énergie|nom
equipo|équipe, équipement|nom
espacio|espace|nom
estado|état|nom
éxito|succès|nom
experiencia|expérience|nom
forma|forme, manière|nom
fuerza|force|nom
función|fonction|nom
grupo|groupe|nom
habilidad|compétence|nom
historia|histoire|nom
idea|idée|nom
información|information|nom
interés|intérêt|nom
jefe|chef, responsable|nom
jornada|journée de travail|nom
lugar|lieu|nom
luz|lumière|nom
manera|manière|nom
medida|mesure|nom
mensaje|message|nom
meta|objectif|nom
motivo|motif|nom
mundo|monde|nom
necesidad|besoin|nom
nivel|niveau|nom
objetivo|objectif|nom
opción|option|nom
orden|ordre|nom
organización|organisation|nom
origen|origine|nom
parte|partie|nom
paso|pas, étape|nom
peligro|danger|nom
pérdida|perte|nom
plan|plan|nom
plazo|délai|nom
población|population|nom
posibilidad|possibilité|nom
pregunta|question|nom
problema|problème|nom
proceso|processus|nom
producto|produit|nom
profesión|profession|nom
propuesta|proposition|nom
proyecto|projet|nom
punto|point|nom
razón|raison|nom
región|région|nom
relación|relation|nom
respuesta|réponse|nom
resultado|résultat|nom
riesgo|risque|nom
servicio|service|nom
situación|situation|nom
solución|solution|nom
tarea|tâche|nom
tema|thème|nom
trabajo|travail|nom
trato|traitement, relation|nom
uso|usage|nom
valor|valeur|nom
ventaja|avantage|nom
vida|vie|nom
zona|zone|nom`;
const items=rows.split('\n').map(l=>{const [es,fr,pos]=l.split('|');return {es,fr,pos};});
function audit(rows,key){const existing=new Set(rows.map(w=>key(w.es)).filter(Boolean)),known=new Set(existing),accepted=[],excluded=[];const tokens=new Set(rows.flatMap(w=>String(w.es).normalize('NFC').toLowerCase().match(/\p{L}+/gu)||[]));for(const row of items){const k=key(row.es);if(!k||known.has(k)){excluded.push(row.es);continue;}known.add(k);accepted.push({...row,literalTokenAlreadyInCatalog:tokens.has(row.es)});}return {existingStandaloneCanonicalForms:existing.size,accepted,excluded,acceptedStandaloneForms:accepted.length,literalTokenAlreadyInCatalog:accepted.filter(w=>w.literalTokenAlreadyInCatalog).length,certifiedLemmas:null};}
return {items,audit};})();
if(typeof module!=='undefined')module.exports=Lexicon45;
