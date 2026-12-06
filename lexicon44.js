/* Candidate V4.4: explicit dictionary headwords, not lesson items or XP. */
const Lexicon44=(()=>{
const rows=`ser|être (identité)|verbe
estar|être (état, lieu)|verbe
haber|avoir (auxiliaire), il y a|verbe
ver|voir|verbe
venir|venir|verbe
poner|mettre|verbe
llevar|porter, emporter|verbe
traer|apporter|verbe
dejar|laisser|verbe
tomar|prendre|verbe
pasar|passer|verbe
volver|revenir|verbe
parecer|sembler|verbe
vivir|vivre|verbe
trabajar|travailler|verbe
estudiar|étudier|verbe
usar|utiliser|verbe
cambiar|changer|verbe
empezar|commencer|verbe
terminar|terminer|verbe
acabar|finir|verbe
intentar|essayer|verbe
conseguir|obtenir, réussir à|verbe
permitir|permettre|verbe
aceptar|accepter|verbe
rechazar|refuser|verbe
ofrecer|offrir, proposer|verbe
pedir|demander, commander|verbe
mostrar|montrer|verbe
enviar|envoyer|verbe
subir|monter|verbe
bajar|descendre|verbe
quitar|enlever|verbe
quedarse|rester|verbe
ocurrir|se produire|verbe
importar|importer, avoir de l’importance|verbe
faltar|manquer|verbe
sobrar|être en trop|verbe
funcionar|fonctionner|verbe
romper|casser|verbe
encender|allumer|verbe
apagar|éteindre|verbe
sacar|sortir, retirer|verbe
meter|mettre à l’intérieur|verbe
cubrir|couvrir|verbe
medir|mesurer|verbe
pesar|peser|verbe
costar|coûter|verbe
tocar|toucher, jouer d’un instrument|verbe
sentir|ressentir|verbe
ocupar|occuper|verbe
reservar|réserver|verbe
cancelar|annuler|verbe
confirmar|confirmer|verbe
repetir|répéter|verbe
traducir|traduire|verbe
pronunciar|prononcer|verbe
llover|pleuvoir|verbe
nevar|neiger|verbe
llevarse|emporter, s’entendre|verbe
y|et|conjonction
o|ou|conjonction
pero|mais|conjonction
aunque|bien que, même si|conjonction
porque|parce que|conjonction
si|si (condition)|conjonction
ni|ni|conjonction
sino|mais plutôt|conjonction
a|à, vers|préposition
de|de|préposition
en|dans, en, sur|préposition
con|avec|préposition
sin|sans|préposition
por|par, pour (cause, moyen)|préposition
para|pour (but, destinataire)|préposition
desde|depuis|préposition
hasta|jusqu’à|préposition
entre|entre|préposition
sobre|sur, à propos de|préposition
contra|contre|préposition
según|selon|préposition
hacia|vers|préposition
durante|pendant|préposition
tras|après, derrière|préposition
ante|devant, face à|préposition
también|aussi|adverbe
tampoco|non plus|adverbe
quizá|peut-être|adverbe
casi|presque|adverbe
solo|seulement, seul|adverbe/adjectif
muy|très|adverbe
bastante|assez|adverbe
demasiado|trop|adverbe
más|plus|adverbe
menos|moins|adverbe
ya|déjà, maintenant|adverbe
aún|encore|adverbe
antes|avant|adverbe
después|après|adverbe
luego|ensuite|adverbe
pronto|bientôt|adverbe
despacio|lentement|adverbe
deprisa|vite|adverbe
así|ainsi, comme ça|adverbe
fuera|dehors|adverbe
dentro|dedans|adverbe
arriba|en haut|adverbe
abajo|en bas|adverbe
delante|devant|adverbe
detrás|derrière|adverbe
algo|quelque chose|pronom
nada|rien|pronom
alguien|quelqu’un|pronom
nadie|personne|pronom
esto|ceci|pronom
eso|cela|pronom
aquello|cela là-bas|pronom
él|il, lui|pronom
ella|elle|pronom
usted|vous (singulier de politesse)|pronom
nosotros|nous|pronom
vosotros|vous (pluriel familier)|pronom
ellos|ils, eux|pronom
mismo|même|adjectif
otro|autre|adjectif
cada|chaque|déterminant
alguno|un certain, quelques-uns|déterminant
ninguno|aucun|déterminant
todo|tout|déterminant
mucho|beaucoup|déterminant/adverbe
poco|peu|déterminant/adverbe
bueno|bon|adjectif
malo|mauvais|adjectif
fácil|facile|adjectif
difícil|difficile|adjectif
posible|possible|adjectif
imposible|impossible|adjectif
seguro|sûr|adjectif
libre|libre, disponible|adjectif
ocupado|occupé|adjectif
abierto|ouvert|adjectif
cerrado|fermé|adjectif
lleno|plein|adjectif
vacío|vide|adjectif
rápido|rapide|adjectif
lento|lent|adjectif
cómodo|confortable|adjectif
incómodo|inconfortable|adjectif
limpio|propre|adjectif
sucio|sale|adjectif`;
const items=rows.split('\n').map(l=>{const [es,fr,pos]=l.split('|');return {es,fr,pos};});
// Collapse known pronominal pairs for the conservative count, not the displayed entries.
const aliases=Object.freeze({pantalones:'pantalón',guantes:'guante',gafas:'gafa',lentejas:'lenteja',zapatillas:'zapatilla',tijeras:'tijera',vecina:'vecino',calcetines:'calcetín',enfermera:'enfermero',profesora:'profesor',perderse:'perder',sentarse:'sentar',levantarse:'levantar',lavarse:'lavar',vestirse:'vestir',abrocharse:'abrochar',acostarse:'acostar',despertarse:'despertar',afeitarse:'afeitar',quitarse:'quitar',orientarse:'orientar',abrigarse:'abrigar',extraviarse:'extraviar',secarse:'secar',llevarse:'llevar',quedarse:'quedar',sola:'solo',misma:'mismo',otra:'otro',alguna:'alguno',ninguna:'ninguno',toda:'todo',mucha:'mucho',poca:'poco',buena:'bueno',mala:'malo',segura:'seguro',ocupada:'ocupado',abierta:'abierto',cerrada:'cerrado',llena:'lleno',vacía:'vacío',rápida:'rápido',lenta:'lento',cómoda:'cómodo',incómoda:'incómodo',limpia:'limpio',sucia:'sucio'});
const lemma=es=>Object.hasOwn(aliases,es)?aliases[es]:es;
function key(es){const s=String(es).normalize('NFC').trim().toLowerCase().replace(/^[¿¡]+|[?!.,;:]+$/g,'').trim().replace(/^(el|la|los|las|un|una|unos|unas) /,'');return /^[\p{L}]+$/u.test(s)?lemma(s):null;}
function select(sources){const known=new Set(sources.flat().map(w=>key(w?.es)).filter(Boolean)),added=[],overlap=[];for(const w of items){const k=key(w.es);if(known.has(k))overlap.push(w.es);else{added.push(w);known.add(k);}}return {added,overlap};}
function validate(list=items){const seen=new Set();for(const w of list){if(!/^[\p{L}]+$/u.test(w.es)||!w.fr||!w.pos||seen.has(w.es))throw Error('Invalid or duplicate headword: '+w.es);seen.add(w.es);}return {entries:seen.size,lemmas:new Set([...seen].map(lemma)).size};}
return {items,lemma,key,select,validate};})();
if(typeof module!=='undefined')module.exports=Lexicon44;
