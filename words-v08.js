const WORDS_V08=`
1|🧺|la funda|la housse
1|🛏️|el edredón|la couette
1|🧵|el dobladillo|l’ourlet
1|🧦|el puño|la manchette
1|👞|el cordón|le lacet
1|🪡|el dedal|le dé à coudre
1|🧵|el carrete|la bobine
1|🧴|la colonia|l’eau de Cologne
1|🪞|el reflejo|le reflet
1|🧽|la bayeta|la lavette
1|🧹|el recogedor|la pelle à poussière
1|🧹|el plumero|le plumeau
1|🪑|el respaldo|le dossier (siège)
1|🛋️|el reposabrazos|l’accoudoir
1|💡|la bombilla|l’ampoule
1|🧥|abrigarse|se couvrir chaudement
1|🧵|coser|coudre
1|🧺|remendar|raccommoder
1|💬|Me queda bien.|Cela me va bien.
1|💬|Se me ha perdido.|Je l’ai perdu.
2|🍲|la espumadera|l’écumoire
2|🍳|la espátula|la spatule
2|🍴|el rallador|la râpe
2|🍽️|el mantel individual|le set de table
2|🥣|la salsera|la saucière
2|🍇|el membrillo|le coing
2|🥬|la endibia|l’endive
2|🥦|la coliflor|le chou-fleur
2|🧅|el puerro|le poireau
2|🫘|la lenteja|la lentille
2|🫘|el garbanzo|le pois chiche
2|🐟|la sardina|la sardine
2|🐟|el bacalao|la morue
2|🍯|el almíbar|le sirop
2|🥖|la miga|la mie
2|🍴|deshuesar|dénoyauter
2|🍴|saltear|faire sauter
2|🍴|tostar|griller
2|💬|Está recién hecho.|C’est tout juste préparé.
2|💬|¿Lleva frutos secos?|Cela contient-il des fruits à coque ?
3|🎭|el ensayo|la répétition (spectacle)
3|🎭|el guion|le scénario
3|🎵|la letra|les paroles (chanson)
3|🎵|el estribillo|le refrain
3|🎨|el pincel|le pinceau
3|🎨|el lienzo|la toile
3|📖|el capítulo|le chapitre
3|📖|la portada|la couverture (livre)
3|🤝|la disculpa|les excuses
3|💬|el cumplido|le compliment
3|💬|la sugerencia|la suggestion
3|💬|el acuerdo|l’accord
3|😊|el alivio|le soulagement
3|😮|la vergüenza|la honte
3|💬|aconsejar|conseiller
3|💬|agradecer|remercier
3|💬|atreverse|oser
3|💬|Me da igual.|Cela m’est égal.
3|💬|Tienes razón.|Tu as raison.
3|💬|Cuenta conmigo.|Compte sur moi.
4|🏢|la ventanilla|le guichet
4|📋|el trámite|la démarche administrative
4|📄|el certificado|le certificat
4|🧾|el recibo de alquiler|la quittance de loyer
4|📦|el embalaje|l’emballage
4|🏦|el ingreso|le versement
4|🏦|la transferencia|le virement
4|🚗|la calzada|la chaussée
4|🚗|el arcén|l’accotement
4|🚗|el desvío|la déviation
4|🚌|el andén|le quai
4|🏥|la cita previa|le rendez-vous préalable
4|🩺|el mareo|le vertige
4|🔧|el repuesto|la pièce de rechange
4|🔧|el fusible|le fusible
4|💬|solicitar|demander officiellement
4|💬|tramitar|traiter une démarche
4|💬|averiguar|se renseigner
4|💬|¿Hay que pedir cita?|Faut-il prendre rendez-vous ?
4|💬|Me he equivocado.|Je me suis trompé.
5|🏔️|la ladera|le versant
5|🏞️|el barranco|le ravin
5|🌲|el encinar|la chênaie de chênes verts
5|🌊|la desembocadura|l’embouchure
5|🌊|la resaca del mar|le ressac
5|🌊|el oleaje|la houle
5|🏖️|la duna|la dune
5|🐚|el erizo de mar|l’oursin
5|🌅|la niebla|le brouillard
5|🌦️|el chaparrón|l’averse
5|🐦|la cigüeña|la cigogne
5|🐦|el gorrión|le moineau
5|🦊|el zorro|le renard
5|🌿|el tomillo|le thym
5|🌿|la jara|le ciste
5|🚶|ascender|monter
5|🚶|descender|descendre
5|🧭|extraviarse|s’égarer
5|💬|Se está nublando.|Le ciel se couvre.
5|💬|¿Por dónde se llega?|Par où y arrive-t-on ?
`.trim().split('\n').map((line,i)=>{const [zone,emoji,es,fr]=line.split('|');return {id:601+i,zone:Number(zone),emoji,es,fr}});
if(typeof module!=='undefined')module.exports=WORDS_V08;
