'use strict';
// Count entries and possible single-token headwords; never claim lemmatization.
const normalize=s=>s.normalize('NFC').toLowerCase().trim().replace(/^[¿¡]+|[?!.,;:]+$/g,'').trim().replace(/\s+/g,' ');
function inventory(historical,core){
 const validate=rows=>{if(!Array.isArray(rows)||rows.some(w=>typeof w?.es!=='string'||!normalize(w.es)))throw Error('Invalid Spanish catalog');return new Set(rows.map(w=>normalize(w.es)));};
 const h=validate(historical),c=validate(core),union=new Set([...h,...c]);
 const candidates=new Set([...union].map(s=>s.replace(/^(el|la|los|las|un|una|unos|unas) /,'')).filter(s=>/^[\p{L}]+$/u.test(s)));
 return {historicalEntries:historical.length,historicalDistinct:h.size,coreEntries:core.length,coreDistinct:c.size,overlap:[...c].filter(s=>h.has(s)).length,distinctExpressions:union.size,singleTokenCandidates:candidates.size,validatedLemmas:null};
}
function readCatalogs(){const paths=['words.js','extra-words.js','words-v04.js','words-v05.js','words-v06.js','words-v07.js','words-v08.js'];return {historical:paths.flatMap(p=>require('../'+p)),core:require('../v30.js').items};}
if(require.main===module){const {historical,core}=readCatalogs();console.log(JSON.stringify(inventory(historical,core),null,2));}
module.exports={inventory,normalize,readCatalogs};
