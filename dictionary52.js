/* Sequential dictionary pipeline. Preserve source precedence and exact sorting. */
const Dictionary52=(()=>{
function build(catalog,dictionary,select,auditors){let rows=catalog();const reports=[select(rows)];rows=dictionary(rows,reports[0].added);for(const audit of auditors){const r=audit(rows);reports.push(r);rows=dictionary(rows,r.accepted);}return {rows,reports};}
return {build};})();
if(typeof module!=='undefined')module.exports=Dictionary52;
