const Lexicon49=(()=>{
const raw=`abierto|ouvert
acogedor|accueillant
agotado|épuisé
ajustado|ajusté, serré
alegre|joyeux
alérgico|allergique
amplificado|amplifié
ancho|large
anónimo|anonyme
apasionante|passionnant
apetecible|appétissant
arriesgado|risqué
artificial|artificiel
asombroso|étonnant
asustado|effrayé
atrasado|en retard
atrevido|audacieux
auténtico|authentique
averiado|en panne
barato|bon marché
blando|mou, tendre
borroso|flou
brusco|brusque
caluroso|chaud (temps)
caprichoso|capricieux
cariñoso|affectueux
casero|fait maison
cauteloso|prudent
cómodo|confortable
complicado|compliqué
consciente|conscient
contagioso|contagieux
contento|content
contrario|contraire
convencido|convaincu
creativo|créatif
cuidadoso|soigneux
culpable|coupable
dañado|endommagé
debido|dû, approprié
decente|décent
delicioso|délicieux
denso|dense
deportivo|sportif
desagradable|désagréable
descalzo|pieds nus
descansado|reposé
descartable|jetable
descontento|mécontent
desierto|désert
desigual|inégal
desordenado|désordonné
despejado|dégagé
despreciable|méprisable
destacado|remarquable
detallado|détaillé
detenido|arrêté
discreto|discret
disponible|disponible
distraído|distrait
divertido|amusant
doloroso|douloureux
duradero|durable
económico|économique
educado|poli
elevado|élevé
emocionante|émouvant, palpitant
encantador|charmant
encendido|allumé
enfadado|fâché
enrollado|enroulé
entusiasmado|enthousiaste
equilibrado|équilibré
equivocado|qui se trompe
escaso|rare, insuffisant
escolar|scolaire
escondido|caché
esencial|essentiel
esférico|sphérique
espectacular|spectaculaire
espeso|épais
estancado|stagnant
estable|stable
estupendo|formidable
evidente|évident
exagerado|exagéré
exigente|exigeant
exitoso|qui réussit
expresivo|expressif
externo|externe
extraordinario|extraordinaire
familiar|familier, familial
fantástico|fantastique
fiel|fidèle
financiero|financier
flojo|lâche, peu serré
frágil|fragile
frecuente|fréquent
frío|froid
furioso|furieux
gastado|usé
general|général
gigantesco|gigantesque
gratuito|gratuit
grisáceo|grisâtre
halagador|flatteur
helado|glacé
hermoso|beau
horrible|horrible
hospitalario|hospitalier
humano|humain
idéntico|identique
iluminado|éclairé
imaginativo|imaginatif
imparcial|impartial
impaciente|impatient
impecable|impeccable
imprescindible|indispensable
imprevisto|imprévu
inagotable|inépuisable
incapaz|incapable
incompleto|incomplet
increíble|incroyable
indebido|indu
indeciso|indécis
inesperado|inattendu
infantil|enfantin
inferior|inférieur
infinito|infini
informal|informel
inmenso|immense
innecesario|inutile
inolvidable|inoubliable
insólito|insolite
insuficiente|insuffisant
intacto|intact
intenso|intense
interno|interne
invisible|invisible
irregular|irrégulier
irrelevante|sans pertinence
laboral|professionnel, du travail
legal|légal
llamativo|voyant, frappant
lleno|plein
lógico|logique
luminoso|lumineux
manual|manuel
maravilloso|merveilleux
mediocre|médiocre
mensual|mensuel
metálico|métallique
misterioso|mystérieux
móvil|mobile
multicolor|multicolore
mundial|mondial
musical|musical
mutuo|mutuel
nacional|national
nítido|net
nocturno|nocturne
notable|notable
novedoso|novateur
nublado|nuageux
nulo|nul
obvio|évident
ocupado|occupé
oloroso|odorant
opuesto|opposé
ordenado|rangé, ordonné
orgánico|organique, biologique
orgulloso|fier
original|original
palpable|palpable
parcial|partiel, partial
pasajero|passager, temporaire
patético|pathétique
peculiar|particulier
pegajoso|collant
permanente|permanent
personal|personnel
pintoresco|pittoresque
plano|plat
plástico|plastique
pleno|plein, entier
portátil|portable
posterior|postérieur
práctico|pratique
previo|préalable
prohibido|interdit
provisional|provisoire
prudente|prudent
quebradizo|cassant
quemado|brûlé
racional|rationnel
recíproco|réciproque
recomendable|recommandable
reducido|réduit
refinado|raffiné
reforzado|renforcé
regional|régional
relajado|détendu
relevante|pertinent
remoto|lointain
renovable|renouvelable
rentable|rentable
repetido|répété
resbaladizo|glissant
resistente|résistant
respetuoso|respectueux
reutilizable|réutilisable
robusto|robuste
romántico|romantique
rugoso|rugueux
sabroso|savoureux
salado|salé
saludable|bon pour la santé
satisfecho|satisfait
seguro|sûr
semanal|hebdomadaire
separado|séparé
severo|sévère
sobrante|excédentaire
social|social
sólido|solide
solitario|solitaire
sospechoso|suspect
subterráneo|souterrain
superficial|superficiel
superior|supérieur
suspendido|suspendu
técnico|technique
tenso|tendu
tierno|tendre
torpe|maladroit
tóxico|toxique
tradicional|traditionnel
trágico|tragique
trimestral|trimestriel
turístico|touristique
uniforme|uniforme
universal|universel
urbano|urbain
usado|usagé
vacío|vide
valioso|précieux
veloz|rapide
verbal|verbal
vertical|vertical
veterinario|vétérinaire
vigente|en vigueur
vigoroso|vigoureux
virtual|virtuel
voluminoso|volumineux
vulnerable|vulnérable`;
const items=raw.split('\n').map(l=>{const [es,fr]=l.split('|');return {es,fr,pos:'adjectif'};});
const aliases={comportarse:'comportar',dedicarse:'dedicar',mudarse:'mudar',reunirse:'reunir'};
function audit(rows,baseKey){const key=es=>{const k=baseKey(es);return Object.hasOwn(aliases,k)?aliases[k]:k;};const known=new Set(rows.map(w=>key(w.es)).filter(Boolean)),initial=known.size,accepted=[],excluded=[];const tokens=new Set(rows.flatMap(w=>String(w.es).normalize('NFC').toLowerCase().match(/\p{L}+/gu)||[]));for(const row of items){const k=key(row.es);if(!k||known.has(k)){excluded.push(row.es);continue;}known.add(k);accepted.push({...row,literalTokenAlreadyInCatalog:tokens.has(k)});}return {initialCanonical:initial,accepted,excluded,finalCanonical:known.size,certifiedLemmas:null};}
return {items,audit};})();
if(typeof module!=='undefined')module.exports=Lexicon49;
