'use strict';
const Game20=(()=>{
 const rooms=[['Chambre','la cama','la puerta','la ventana'],['Salon','la mesa','la silla','la lámpara']];
 const terms=rooms.flatMap(r=>r.slice(1));
 const valid=g=>g===undefined||!!g&&Object.getPrototypeOf(g)===Object.prototype&&Object.keys(g).every(k=>terms.includes(k)&&Array.isArray(g[k])&&g[k].length<=2&&new Set(g[k]).size===g[k].length&&g[k].every(x=>x==='recognize'||x==='reverse'))&&(!rooms[1].slice(1).some(k=>g[k])||rooms[0].slice(1).every(k=>g[k]?.length===2));
 const unlocked=p=>rooms[0].slice(1).every(k=>p.game20?.[k]?.length===2)?1:0;
 function record(p,room,term,mode,correct){if(!Number.isInteger(room)||room<0||room>unlocked(p)||!rooms[room].slice(1).includes(term)||!['recognize','reverse'].includes(mode)||!correct)return false;p.game20??={};p.game20[term]??=[];if(!p.game20[term].includes(mode))p.game20[term].push(mode);return true;}
 return {rooms,valid,unlocked,record};
})();
if(typeof module!=='undefined')module.exports=Game20;
