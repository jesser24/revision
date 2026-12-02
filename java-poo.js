
(function(){
"use strict";
const D=window.JavaPOOData;
if(!D)return;
const $=id=>document.getElementById(id);
const esc=t=>String(t==null?"":t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const key="revision_java_poo_v1";
let progress={code:{},results:{},quiz:{},completed:{}},storeOK=true;
try{const p=JSON.parse(localStorage.getItem(key)||"null");if(p&&typeof p==="object")progress={...progress,...p};}catch(e){storeOK=false;}
function save(){try{localStorage.setItem(key,JSON.stringify(progress));}catch(e){storeOK=false;}}
let quizPacket=0;
let area="home",current=0,mode="info",hintIndex=0,checks=null;
const view=$("view"),sidebar=$("side");
const exId=i=>"exam"+D.exercises[i].exam+"-exercise"+(i%5+1);
const exNum=i=>i%5+1;
function render(html){
  view.innerHTML=html;nav();
  sidebar.classList.remove("open");
  window.scrollTo({top:0,behavior:"instant"});
}
function nav(){
  const pages=[["home","⌂","Tableau de bord"],["lessons","▤","Résumé du cours"],["exams","◷","Examens d'entraînement"],["quiz","☑","Questions de cours"],["progress","▥","Ma progression"]];
  let h='<div class="navlabel">Java · Programmation orientée objet</div>';
  for(const [p,icon,title] of pages){
    const active=area===p||(p==="exams"&&area==="exercise");
    h+='<button type="button" class="navbtn '+(active?'active':'')+'" data-java-page="'+p+'"><span class="ico">'+esc(icon)+'</span><span>'+esc(title)+'</span></button>';
  }
  h+='<div class="navlabel">Examens · 3 séries</div>';
  for(let exam=1;exam<=3;exam++){
    const n=D.exercises.filter((e,i)=>e.exam===exam&&progress.completed[exId(i)]).length;
    h+='<button type="button" class="navbtn '+(area==="exercise"&&D.exercises[current].exam===exam?'active':'')+'" data-java-exam="'+exam+'"><span class="num">0'+exam+'</span><span>Examen '+exam+'</span><span class="count">'+n+'/5</span></button>';
  }
  h+='<div class="sidebarfoot">Java POO · 15 exercices<br>Code et réponses mémorisés localement'+(!storeOK?"<br>Attention : stockage local indisponible":"")+'</div>';
  $("nav").innerHTML=h;
  document.querySelectorAll("[data-java-page]").forEach(b=>b.onclick=()=>go(b.dataset.javaPage));
  document.querySelectorAll("[data-java-exam]").forEach(b=>b.onclick=()=>examPage(Number(b.dataset.javaExam)));
}
function go(p){
  area=p;
  if(p==="home")home();
  if(p==="lessons")lessons();
  if(p==="exams")examPage(0);
  if(p==="quiz")quiz();
  if(p==="progress")stats();
}
function home(){
  area="home";
  const solved=Object.values(progress.completed).filter(Boolean).length;
  const quizzes=Object.keys(progress.quiz||{}).length;
  render('<section class="java-hero"><div class="eyebrow" style="color:#c4b5fd">Parcours de révision</div><h1>Java : Programmation orientée objet</h1><p>Comprendre les notions, écrire tes classes et progresser sur des examens pratiques. Les exercices mélangent encapsulation, héritage, interfaces, collections et exceptions.</p><div class="actions"><button class="btn primary" id="javaBegin">Continuer les exercices →</button><button class="btn" id="javaCourse">Revoir le cours</button></div></section><div class="java-statgrid"><div class="java-stat"><span class="muted">Exercices validés</span><strong>'+solved+'/15</strong></div><div class="java-stat"><span class="muted">Notions illustrées</span><strong>'+D.lessons.length+'</strong></div><div class="java-stat"><span class="muted">Questions de cours abordées</span><strong>'+quizzes+'/'+D.quiz.length+'</strong></div></div><div class="java-grid"><button class="java-tile" data-target="lessons"><span class="java-chip">Apprendre</span><h3>Fiches POO</h3><p>Constructeurs, getters/setters, List, extends, implements, exceptions, UML et plus.</p>Voir les fiches →</button><button class="java-tile" data-target="exams"><span class="java-chip">S’entraîner</span><h3>3 examens · 15 exercices</h3><p>Énoncé à gauche, éditeur à droite, indices et code corrigé.</p>Choisir un examen →</button><button class="java-tile" data-target="quiz"><span class="java-chip">Connaissances</span><h3>Questions de cours</h3><p>Mini-QCM avec explications immédiates.</p>Tester mes connaissances →</button><button class="java-tile" data-target="progress"><span class="java-chip">Suivi</span><h3>Ma progression</h3><p>Retrouve tes tentatives et continue là où tu t\'es arrêté.</p>Voir le bilan →</button></div>');
  $("javaBegin").onclick=()=>openExercise(D.exercises.findIndex((e,i)=>!progress.completed[exId(i)])<0?0:D.exercises.findIndex((e,i)=>!progress.completed[exId(i)]));
  $("javaCourse").onclick=lessons;
  document.querySelectorAll("[data-target]").forEach(b=>b.onclick=()=>go(b.dataset.target));
}
function lessons(){
  area="lessons";
  render('<div class="eyebrow">Cours essentiels</div><h1>Fiches Java POO</h1><p class="muted">Chaque fiche explique une notion et fournit un exemple indépendant. Ouvre celles dont tu as besoin, ou lis-les dans l’ordre.</p><div class="java-course">'+D.lessons.map(([title,desc,example],i)=>'<details '+(i===0?"open":"")+'><summary><span class="java-chip" style="margin-right:12px">'+String(i+1).padStart(2,"0")+'</span>'+esc(title)+'</summary><p>'+esc(desc)+'</p><pre><code>'+esc(example)+'</code></pre></details>').join("")+'</div><div class="actions"><button class="btn primary" id="courseExams">Passer aux examens →</button></div>');
  $("courseExams").onclick=()=>examPage(0);
}
function examPage(exam){
  area="exams";
  const exams=exam?[exam]:[1,2,3];
  render('<div class="eyebrow">Pratique & programmation</div><h1>'+ (exam?"Examen "+exam:"Examens d'entraînement")+'</h1><p class="muted">Chaque épreuve comprend 5 exercices progressifs. Un écran d’informations précède chaque énoncé. La vérification locale détecte des éléments de structure, sans compiler du Java : consulte les résultats et la correction complète.</p><div class="java-exams">'+exams.map(e=>{let done=D.exercises.filter((x,i)=>x.exam===e&&progress.completed[exId(i)]).length;return '<div class="java-exam-card"><span class="java-chip">Examen '+e+'</span><h3>5 exercices</h3><p class="muted">Niveau : '+(e===1?"bases → synthèse":e===2?"application": "synthèse et approfondissement")+'</p><div class="track"><span style="width:'+(done*20)+'%"></span></div><p class="mini">'+done+' / 5 validés</p><div class="actions"><button class="btn primary" data-exam-start="'+e+'">Commencer →</button></div></div>'}).join("")+'</div>'+(exam?'<h2>Parcours détaillé</h2><div class="java-grid">'+D.exercises.map((e,i)=>e.exam===exam?'<button class="java-tile" data-java-open="'+i+'"><span class="java-chip">Exercice '+exNum(i)+'</span><h3>'+esc(e.title)+'</h3><p>'+esc(e.intro)+'</p><span class="mini">'+(progress.completed[exId(i)]?"✓ Étapes vérifiées":"À pratiquer")+'</span></button>':"").join("")+'</div>':""));
  document.querySelectorAll("[data-exam-start]").forEach(b=>b.onclick=()=>openExercise((+b.dataset.examStart-1)*5));
  document.querySelectorAll("[data-java-open]").forEach(b=>b.onclick=()=>openExercise(+b.dataset.javaOpen));
}
function openExercise(i,showStatement=false){
  if(i<0||i>=D.exercises.length)return;
  area="exercise";current=i;mode=showStatement?"statement":"info";hintIndex=0;checks=null;
  exercise();
}
function exNav(){
  const exam=D.exercises[current].exam,first=(exam-1)*5;
  return '<div class="java-exam-nav" aria-label="Navigation entre exercices">'+Array.from({length:5},(_,k)=>'<button type="button" data-java-switch="'+(first+k)+'" class="btn sm '+(current===first+k?"selected":"")+'" aria-label="Exercice '+(k+1)+'">'+(k+1)+(progress.completed[exId(first+k)]?' ✓':'')+'</button>').join("")+'</div>';
}

function umlDiagram(e){
  const nodes=e.classes||[],rels=e.rels||[];
  if(!nodes.length)return "";
  const targets=new Set(rels.map(r=>r[1])),top=nodes.filter(n=>targets.has(n[0])),bottom=nodes.filter(n=>!targets.has(n[0]));
  const rows=top.length&&bottom.length?[top,bottom]:[nodes];
  const positions=new Map(), gap=25, margin=16;
  const measure=n=>({w:Math.max(230,...[n[0],...n[1],...n[2]].map(t=>t.length*7.4+24)),h:36+Math.max(1,n[1].length)*21+12+Math.max(1,n[2].length)*21+12});
  const widths=rows.map(row=>row.reduce((a,n)=>a+measure(n).w,0)+(row.length-1)*gap);
  const W=Math.max(...widths)+2*margin;
  let y=margin;
  rows.forEach((row,ri)=>{let x=(W-widths[ri])/2;let maxH=0;row.forEach(n=>{const m=measure(n);positions.set(n[0],{x,y,...m,row:ri});x+=m.w+gap;maxH=Math.max(maxH,m.h);});y+=maxH+(ri<rows.length-1?112:margin);});
  const H=y;
  const edges=rels.map(([from,to,type,mult],i)=>{
    const a=positions.get(from),b=positions.get(to);if(!a||!b)return "";
    const ax=a.x+a.w/2,bx=b.x+b.w/2,ay=a.y,by=b.y+b.h;
    const mid=by+16+i*13;
    const line=type==="inherit"||type==="realize"?"triangle":type==="depend"?"arrow":"";
    return '<path d="M'+ax+' '+ay+' V'+mid+' H'+bx+' V'+(by+(line==="triangle"?1:0))+'" fill="none" stroke="#64748b" stroke-width="1.5" '+(type==="realize"||type==="depend"?'stroke-dasharray="6 4" ':'')+(line?'marker-end="url(#uml-'+line+')"':'')+'/>'+(mult?'<text x="'+(bx+8)+'" y="'+(by+16)+'" fill="#475569" font-size="12">'+esc(mult)+'</text>':'');
  }).join("");
  const boxes=nodes.map(n=>{const p=positions.get(n[0]),at=p.y+36,mt=at+Math.max(1,n[1].length)*21+12;
    const lines=(items,y)=>items.map((t,i)=>'<text x="'+(p.x+12)+'" y="'+(y+19+i*21)+'" font-size="12.5" font-family="monospace" fill="#172033">'+esc(t)+'</text>').join("");
    return '<g><rect x="'+p.x+'" y="'+p.y+'" width="'+p.w+'" height="'+p.h+'" rx="5" fill="#fff" stroke="#64748b" stroke-width="1.2"/><rect x="'+(p.x+1)+'" y="'+(p.y+1)+'" width="'+(p.w-2)+'" height="34" rx="4" fill="#ede9fe"/><text x="'+(p.x+p.w/2)+'" y="'+(p.y+23)+'" text-anchor="middle" font-size="14" font-weight="700" fill="#442286">'+esc(n[0])+'</text><path d="M'+p.x+' '+at+' h'+p.w+' M'+p.x+' '+mt+' h'+p.w+'" stroke="#64748b"/>'+lines(n[1],at)+lines(n[2],mt)+'</g>';
  }).join("");
  const relNames={inherit:"hérite de",realize:"implémente",assoc:"est associé à",depend:"utilise"};
  return '<details class="java-uml" open><summary>Diagramme UML complet</summary><p class="mini">+ public · − private · # protected · ~ package. Les types et signatures sont à respecter.</p><div class="java-uml-scroll" tabindex="0" aria-label="Diagramme UML défilant"><svg role="img" aria-label="Diagramme de classes" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg"><defs><marker id="uml-triangle" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto" markerUnits="userSpaceOnUse"><path d="M1 1L11 6L1 11Z" fill="#fff" stroke="#64748b"/></marker><marker id="uml-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#64748b"/></marker></defs>'+edges+boxes+'</svg></div>'+(rels.length?'<div class="java-uml-relations">'+rels.map(([a,b,t,m])=>'<div><b>'+esc(a)+'</b> '+relNames[t]+' <b>'+esc(b)+'</b>'+(m?' ('+esc(m)+')':'')+'</div>').join("")+'</div>':'')+'</details>';
}
function detailedStatement(e){
  return umlDiagram(e)+(e.formulas&&e.formulas.length?'<section class="java-formulas"><h3>Formules à utiliser</h3>'+e.formulas.map(f=>'<div>'+esc(f)+'</div>').join("")+'</section>':'')+'<h3>Travail demandé</h3>'+ (e.parts||e.steps.map(t=>["Consigne",t])).map(([title,desc],i)=>'<section class="java-ex-part"><h4>Partie '+String.fromCharCode(65+i)+' — '+esc(title)+'</h4><p>'+esc(desc)+'</p></section>').join("");
}

function exercise(){
  const e=D.exercises[current],id=exId(current),saved=progress.code[id]??e.starter;
  const head='<div class="eyebrow">Examen '+e.exam+' · Exercice '+exNum(current)+' sur 5</div><h1>'+esc(e.title)+'</h1>'+exNav();
  if(mode==="info"){
    render(head+'<div class="panel java-info"><span class="java-chip">ⓘ Informations</span><h2>Avant de commencer</h2><p class="java-context">'+esc(e.context||e.intro)+'</p><div class="info"><strong>Fonctionnement :</strong> passe à l’énoncé, écris ton code dans l’éditeur, utilise les indices si besoin, puis clique sur « Vérifier ». Les contrôles sont des indices de structure Java et ne remplacent pas une compilation.</div><div class="actions"><button class="btn primary" id="javaNext">Suivant : ouvrir l’énoncé →</button><button class="btn" id="javaBack">Retour aux examens</button></div></div>');
    $("javaNext").onclick=()=>{mode="statement";exercise();};
    $("javaBack").onclick=()=>examPage(e.exam);
  }else{
    const rows=e.expected.map(([test,output])=>'<tr><td>'+esc(test)+'</td><td><code>'+esc(output)+'</code></td></tr>').join("");
    render(head+'<div class="java-workspace"><section class="java-left" aria-label="Énoncé de l’exercice"><span class="java-chip">Énoncé</span><h2>'+esc(e.title)+'</h2><p>'+esc(e.intro)+'</p>'+detailedStatement(e)+'<h3>Tableau des réponses attendues</h3><div class="tablewrap"><table class="java-results"><thead><tr><th>Scénario</th><th>Résultat attendu</th></tr></thead><tbody>'+rows+'</tbody></table></div><p class="mini">Ces valeurs correspondent à des scénarios de référence. Le bouton Vérifier inspecte la structure du code localement, sans exécuter ces scénarios.</p></section><section class="java-right" aria-label="Éditeur Java"><div class="java-editor-header"><span>● Main.java</span><span>Java · code sauvegardé</span></div><div class="java-editor-wrap"><div class="java-line-numbers" id="javaLines" aria-hidden="true"><div class="java-line-number-inner" id="javaLineInner">1</div></div><textarea class="java-editor" wrap="off" id="javaCode" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="Écrire le code Java">'+esc(saved)+'</textarea></div><div class="java-editor-actions"><button class="btn primary" id="javaCheck">✓ Vérifier</button><button class="btn" id="javaHint">Indice</button><button class="btn" id="javaReset">Réinitialiser</button></div></section></div><div class="actions"><button class="btn" id="javaInfoBack">← Informations</button></div><div id="javaHintBox"></div><div id="javaCheckBox"></div><details class="java-solution" id="javaSolution"><summary>Afficher le code corrigé complet (à consulter après l’essai)</summary><p class="mini">Une solution de référence possible. D’autres implémentations correctes existent.</p><pre><code>'+esc(e.solution)+'</code></pre><div class="actions"><button class="btn" id="javaCopySolution">Copier la correction</button></div></details><div class="actions"><button class="btn" id="javaPrevious">← Exercice précédent</button><button class="btn primary" id="javaFollowing">Exercice suivant →</button><button class="btn" id="javaExamBack">Revenir à l’examen '+e.exam+'</button></div>');
    const editor=$("javaCode");
    editor.setAttribute("wrap","off");
    const lines=$("javaLineInner");const syncScroll=()=>{lines.style.transform="translateY("+(-editor.scrollTop)+"px)";};const syncLines=()=>{lines.textContent=Array.from({length:editor.value.split("\n").length},(_,i)=>i+1).join("\n");syncScroll();};syncLines();editor.addEventListener("input",syncLines);editor.addEventListener("scroll",syncScroll,{passive:true});
    editor.addEventListener("input",()=>{progress.code[id]=editor.value;delete progress.completed[id];delete progress.results[id];$("javaCheckBox").innerHTML="";save();}); // never rerender on typing: cursor position remains stable
    editor.addEventListener("keydown",ev=>{
      if(ev.key!=="Tab")return;
      ev.preventDefault();
      const start=editor.selectionStart,end=editor.selectionEnd;
      editor.setRangeText("    ",start,end,"end");syncLines();
      progress.code[id]=editor.value;save();
    });
    $("javaInfoBack").onclick=()=>{mode="info";exercise();};
    $("javaHint").onclick=()=>{hintIndex=Math.min(e.hints.length,hintIndex+1);$("javaHintBox").innerHTML='<div class="java-hint"><strong>Indice '+hintIndex+'/'+e.hints.length+'</strong><p>'+esc(e.hints[hintIndex-1])+'</p>'+(hintIndex<e.hints.length?'<span class="mini">Clique encore sur Indice pour le suivant.</span>':'')+'</div>';};
    $("javaCheck").onclick=()=>checkCurrent();
    $("javaReset").onclick=()=>{if(confirm("Effacer le code écrit pour cet exercice ?")){editor.value=e.starter;syncLines();progress.code[id]=e.starter;delete progress.completed[id];delete progress.results[id];save();$("javaCheckBox").innerHTML="";nav();}};
    $("javaPrevious").onclick=()=>current%5===0?examPage(e.exam):openExercise(current-1);
    $("javaFollowing").onclick=()=>current%5===4?examPage(e.exam):openExercise(current+1);
    $("javaExamBack").onclick=()=>examPage(e.exam);
    $("javaSolution").addEventListener("toggle",()=>{
      const b=$("javaCopySolution");
      if(b)b.onclick=()=>navigator.clipboard?.writeText(e.solution).then(()=>{b.textContent="✓ Copié";}).catch(()=>{b.textContent="Copie non disponible";});
    });
    const old=progress.results[id];if(old)showFeedback(old,false);
  }
  document.querySelectorAll("[data-java-switch]").forEach(b=>b.onclick=()=>openExercise(+b.dataset.javaSwitch));
}
function stripped(code){
  // Remove comments and literals so keywords in comments cannot pass structural checks.
  return code.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,'""').replace(/\/\*[\s\S]*?\*\//g," ").replace(/\/\/[^\n]*/g," ");
}
function delimiters(src){
  let stack=[];
  const pairs={")":"(","]":"[","}":"{"};
  for(let i=0;i<src.length;i++){
    const c=src[i];
    if("([{".includes(c))stack.push(c);
    else if(")]}".includes(c)&&stack.pop()!==pairs[c])return false;
  }
  return stack.length===0;
}
function checkCurrent(){
  const e=D.exercises[current],code=$("javaCode").value,id=exId(current);
  const clean=stripped(code);
  const results=e.checks.map(([name,pattern])=>({name,pass:new RegExp(pattern,"m").test(clean)}));
  const blockers=[];
  if(!delimiters(clean))blockers.push("Parenthèses, accolades ou crochets non équilibrés.");
  if(/for\s*\(\s*[A-Za-z_$][\w$<>]*\s*:\s*[^)]*\)/.test(clean))blockers.push("Syntaxe for-each incorrecte : il manque un nom de variable après son type.");
  if(/private\s+(?:int|double|String|boolean)\s+\w+\s*(?:\n|public\s|private\s|protected\s)/.test(clean))blockers.push("Vérifie les points-virgules après les déclarations d'attributs.");
  if(/\bvoid\s+\w+\s*\([^)]*\)\s*\{\s*return\s+[^;]+;/.test(clean))blockers.push("Une méthode void ne peut pas renvoyer une valeur.");
  if(/=\s*(?:new\s+)?\w+\s*\.\s*\w+\s*;/.test(clean)&&/applyDiscount\.price/.test(clean))blockers.push("applyDiscount.price n'est pas une expression valide ici.");
  const passed=results.filter(r=>r.pass).length;
  const all=passed===results.length&&blockers.length===0;
  const report={results,blockers,passed,total:results.length,all,at:Date.now()};
  progress.results[id]=report;progress.completed[id]=all;save();
  showFeedback(report,true);nav();
}
function showFeedback(report,focus){
  const box=$("javaCheckBox");if(!box)return;
  const status=report.all?"Structure conforme aux contrôles de cet exercice":"Des éléments sont à corriger";
  const body='<div class="java-feedback" role="status"><h3>'+esc(status)+'</h3><p><strong>'+report.passed+'/'+report.total+' contrôles structurels satisfaits.</strong> '+(report.all?"Tu as passé les vérifications locales.":"Corrige les points ci-dessous puis relance la vérification.")+'</p><ul>'+report.results.map(r=>'<li class="'+(r.pass?"passed":"failed")+'">'+(r.pass?"✓ ":"✕ ")+esc(r.name)+'</li>').join("")+'</ul>'+(report.blockers.length?'<p class="failed"><strong>Problèmes détectés :</strong> '+report.blockers.map(esc).join(" ")+'</p>':"")+'<p class="mini"><strong>Important :</strong> cette vérification est statique : elle ne compile pas le programme et ne peut pas certifier que les résultats du tableau sont obtenus. Compare aussi ton raisonnement à la solution.</p></div>';
  box.innerHTML=body;
  if(focus)box.scrollIntoView({block:"nearest",behavior:"smooth"});
}
function quiz(){
  area="quiz";
  render('<div class="eyebrow">Questionnaire</div><h1>Questions de cours Java</h1><p class="muted">Choisis une réponse pour obtenir une correction immédiate et comprendre la notion.</p><div class="java-quiz-packets">'+Array.from({length:Math.ceil(D.quiz.length/20)},(_,i)=>'<button class="btn '+(i===quizPacket?'active':'')+'" data-quiz-packet="'+i+'">Série '+(i+1)+' · 20 questions</button>').join("")+'</div><div class="java-stat" id="quizStats"></div>'+D.quiz.map(([q,options],i)=>Math.floor(i/20)!==quizPacket?"":'<div class="java-quiz-question"><span class="java-chip">Question '+(i+1)+'</span><h3>'+esc(q)+'</h3>'+options.map((opt,j)=>'<label><input type="radio" name="javaQuiz'+i+'" data-jq="'+i+'" value="'+j+'" '+(String(progress.quiz[i])===String(j)?"checked":"")+'> '+esc(opt)+'</label>').join("")+'<div id="jqResult'+i+'" class="java-quiz-feedback"></div></div>').join("")+'<div class="actions"><button class="btn" id="quizReset">Recommencer les questions</button></div>');
  document.querySelectorAll("[data-jq]").forEach(r=>r.onchange=()=>{progress.quiz[r.dataset.jq]=+r.value;save();quizResult(+r.dataset.jq);quizSummary();});
  document.querySelectorAll("[data-quiz-packet]").forEach(b=>b.onclick=()=>{quizPacket=+b.dataset.quizPacket;quiz();});
  for(let i=quizPacket*20;i<Math.min(D.quiz.length,(quizPacket+1)*20);i++)quizResult(i);
  quizSummary();
  $("quizReset").onclick=()=>{if(confirm("Réinitialiser les réponses au QCM ?")){for(const i of Object.keys(progress.quiz))if(Math.floor(+i/20)===quizPacket)delete progress.quiz[i];save();quiz();}};
}
function quizResult(i){
  if(!Object.prototype.hasOwnProperty.call(progress.quiz,i))return;
  const [,options,answer,explain]=D.quiz[i],correct=progress.quiz[i]===answer;
  const el=$("jqResult"+i);
  el.className="java-quiz-feedback "+(correct?"good":"bad");
  el.textContent=(correct?"✓ Bonne réponse. ":"✕ Réponse attendue : "+options[answer]+". ")+explain;
}
function quizSummary(){
  const entries=Object.entries(progress.quiz).filter(([i])=>Math.floor(+i/20)===quizPacket);const answered=entries.length,good=entries.filter(([i,a])=>D.quiz[+i]&&D.quiz[+i][2]===a).length;
  $("quizStats").innerHTML="<strong>"+good+" / "+Math.min(20,D.quiz.length-quizPacket*20)+"</strong><span>Bonnes réponses · "+answered+" questions abordées</span>";
}
function stats(){
  area="progress";
  const completed=D.exercises.filter((e,i)=>progress.completed[exId(i)]).length;
  render('<div class="eyebrow">Suivi personnel</div><h1>Ma progression</h1><div class="java-statgrid"><div class="java-stat"><span>Exercices validés (structure)</span><strong>'+completed+'/15</strong></div><div class="java-stat"><span>Questions QCM réalisées</span><strong>'+Object.keys(progress.quiz).length+'/'+D.quiz.length+'</strong></div><div class="java-stat"><span>Taux de réussite structurelle</span><strong>'+Math.round(completed/15*100)+' %</strong></div></div><div class="panel"><h2>Parcours des exercices</h2><div class="java-grid">'+D.exercises.map((e,i)=>'<button class="java-tile" data-java-open="'+i+'"><span class="java-chip">Examen '+e.exam+' · '+exNum(i)+'</span><h3>'+esc(e.title)+'</h3><p>'+(progress.completed[exId(i)]?"✓ Critères locaux validés":progress.code[exId(i)]?"En cours · code sauvegardé":"Pas commencé")+'</p></button>').join("")+'</div></div>');
  document.querySelectorAll("[data-java-open]").forEach(b=>b.onclick=()=>openExercise(+b.dataset.javaOpen));
}
function startJava(){
  $("networkTab").classList.remove("active");
  $("systemTab").classList.remove("active");
  $("networkTab").setAttribute("aria-pressed","false");
  $("systemTab").setAttribute("aria-pressed","false");
  $("javaTab").classList.add("active");
  $("javaTab").setAttribute("aria-pressed","true");
  document.body.dataset.domain="java";
  $("domainEyebrow").textContent="Java · Programmation orientée objet";
  $("domainTag").textContent="Hors ligne · 3 examens";
  home();
}
$("javaTab").addEventListener("click",startJava);
// The original network/system handlers remain unchanged; remove only Java's selected style on leaving it.
for(const id of ["networkTab","systemTab"]){
  $(id).addEventListener("click",()=>{
    $("javaTab").classList.remove("active");
    $("javaTab").setAttribute("aria-pressed","false");
  });
}
})();
