"use strict";
// Simulations séparées de l'inventaire : une action par ligne d'activité.
(() => {
 const root=document.getElementById("scenario"), fmt=(n,d=2)=>new Intl.NumberFormat("fr-FR",{maximumFractionDigits:d}).format(n);
 const el=(tag,text)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;return x};
 const create=(tag,parent,text)=>{const x=el(tag,text);parent.append(x);return x};
 const controls=create("div",root); controls.className="tools";
 const refresh=create("button",controls,"Actualiser les postes depuis l’inventaire");
 const exportBtn=create("button",controls,"Exporter le scénario CSV");
 const note=create("p",root,"Hypothèse : réduction de quantité à facteur constant. Le CAPEX et les économies nettes d’OPEX sont saisis manuellement. Les émissions évitées ne sont jamais déduites de l’inventaire historique.");
 const table=create("table",create("div",root));table.parentNode.className="scroll";
 const head=create("tr",create("thead",table));["Poste","Référence (tCO₂e/an)","Réduction (%)","CAPEX (€)","Économie OPEX nette (€/an)","Réduction simulée (t/an)"].forEach(t=>create("th",head,t));
 const body=create("tbody",table), summary=create("div",root);summary.className="kpis";let entries=[];
 const numeric=(parent,max)=>{const inp=create("input",parent);inp.type="number";inp.min="0";inp.step="any";if(max!==undefined)inp.max=String(max);inp.value="0";return inp};
 const val=(inp,max=Infinity)=>Math.min(max,Math.max(0,Number(inp.value)||0));
 const compute=()=>entries.map(e=>({label:e.label,base:e.base,pct:val(e.pct,100),capex:val(e.capex),saving:val(e.saving),avoided:e.base*val(e.pct,100)/100}));
 function updateScenario(){const data=compute();let base=0,avoided=0,capex=0,saving=0;data.forEach((r,i)=>{base+=r.base;avoided+=r.avoided;capex+=r.capex;saving+=r.saving;entries[i].out.textContent=fmt(r.avoided)});summary.replaceChildren();for(const [k,v] of [["Référence calculée",fmt(base)+" t"],["Réduction simulée",fmt(avoided)+" t/an"],["Résiduel simulé",fmt(base-avoided)+" t/an"],["CAPEX",fmt(capex,0)+" €"],["Économies nettes",fmt(saving,0)+" €/an"],["Retour simple",saving>0?fmt(capex/saving,1)+" ans":"—"]]){const card=create("div",summary);create("small",card,k);create("strong",card,v)}}
 function sync(){body.replaceChildren();entries=[];rows.filter(valid).forEach(r=>{const tr=create("tr",body);create("td",tr,r.label);const base=tonnes(r);create("td",tr,fmt(base));const pct=numeric(create("td",tr),100),capex=numeric(create("td",tr)),saving=numeric(create("td",tr)),out=create("td",tr);[pct,capex,saving].forEach(x=>x.oninput=updateScenario);entries.push({label:r.label,base,pct,capex,saving,out})});updateScenario()}
 refresh.onclick=()=>{if(confirm("Actualiser la référence et réinitialiser les actions ?"))sync()};
 exportBtn.onclick=()=>{const fields=["label","base","pct","capex","saving","avoided"];download("scenario-carbone.csv",[fields.join(","),...compute().map(r=>fields.map(k=>cell(r[k])).join(","))].join("\n"),"text/csv;charset=utf-8")};
 sync();
})();