"use strict";
(() => {
 const root=document.createElement("section");root.className="panel";document.querySelector("footer").before(root);
 const make=(tag,parent,txt)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;parent.append(e);return e},fmt=(n,d=2)=>Number.isFinite(n)?new Intl.NumberFormat("fr-FR",{maximumFractionDigits:d}).format(n):"—";
 make("h2",root,"KPI carbone — qualité et suivi de trajectoire");
 make("p",root,"Renseigner une référence annuelle comparable pour suivre un objectif de réduction. Les émissions calculées restent partielles tant que des catégories ne sont pas examinées. Aucune trajectoire ne peut être déclarée conforme avec cet outil seul.");
 const controls=make("div",root);controls.className="tools";
 const field=(title,value,min,max)=>{const x=make("input",make("label",controls,title));x.type="number";x.step="any";x.min=min;if(max!==null)x.max=max;x.value=value;return x};
 const baseline=field("Référence annuelle (tCO₂e)","",0,null),reduction=field("Objectif de réduction (%)",20,0,100),quality=field("Objectif de traçabilité (%)",100,0,100);
 const comparable=make("input",make("label",controls,"Périmètre et méthode comparables (déclaratif)"));comparable.type="checkbox";
 const cards=make("div",root);cards.className="kpis";const note=make("p",root),details=make("p",root);
 const documented=r=>valid(r)&&r.source.trim()&&!/hypothèse|pédagogique|non validée/i.test(r.source)&&r.year.trim()&&r.geo.trim()&&r.unit.trim();
 const n=e=>e.value.trim()===""?NaN:Number(e.value);
 function render(){const a=rows.filter(valid),t=calc(rows),total=t[1]+t[2]+t[3],covered=categories.filter(c=>rows.some(r=>r.code===c&&(valid(r)||(r.status==="excluded"&&r.note.trim())))).length,calculated=categories.filter(c=>a.some(r=>r.code===c)).length,doc=a.filter(documented).length,docRate=a.length?100*doc/a.length:null,coverage=100*covered/categories.length,base=n(baseline),target=n(reduction),usable=comparable.checked&&base>0&&target>=0&&target<=100&&covered===categories.length&&a.length>0&&doc===a.length&&rows.every(r=>r.status==="included"?valid(r):r.status==="excluded"&&r.note.trim()),actual=usable?100*(base-total)/base:null,ceiling=base>0&&target>=0&&target<=100?base*(1-target/100):null;
 cards.replaceChildren();for(const [k,v] of [["Catégories examinées",fmt(coverage)+" %"],["Catégories calculées",calculated+" / "+categories.length],["Facteurs renseignés",fmt(docRate)+" %"],["Objectif de traçabilité",fmt(n(quality))+" %"],["Plafond cible annuel",fmt(ceiling)+" tCO₂e"],["Réduction vs référence",fmt(actual)+" %"],["Écart à la cible",usable?fmt(actual-target)+" pts":"—"]]){const e=make("div",cards);make("small",e,k);make("strong",e,v)}
 note.textContent=usable?(actual>=target?"Objectif atteint selon les saisies déclaratives, à faire valider.":"Objectif non atteint selon les saisies déclaratives."):"Trajectoire non évaluable : référence comparable, couverture et traçabilité à compléter. Les facteurs renseignés ne sont pas automatiquement vérifiés.";
 details.textContent=docRate===null?"Aucun poste calculé.":(docRate>=n(quality)?"Cible documentaire atteinte selon les champs saisis.":"Cible documentaire non atteinte.")+" "+doc+" / "+a.length+" lignes calculées comportent une source non pédagogique, un millésime, une géographie et une unité.";
 }
 [baseline,reduction,quality,comparable].forEach(e=>e.addEventListener("input",render));new MutationObserver(render).observe(document.getElementById("coverage"),{childList:true,subtree:true,characterData:true});render();
})();