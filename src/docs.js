'use strict';
function markdownToHtml(markdown){
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const inline=s=>{let out='',at=0;for(const m of s.matchAll(/`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g)){out+=esc(s.slice(at,m.index));if(m[1])out+='<code>'+esc(m[1])+'</code>';else if(m[2]){let dest=m[3];const links={"GUIA_CHATGPT.md":"#guia-chatgpt","MANUAL.md":"#manual","CHATGPT_GITHUB.md":"#chatgpt-github","CHATGPT_ARCHIVOS.md":"#chatgpt-archivos","SOLO_HORARIO.md":"#solo-horario","HORARIO.md":"#horario","CALENDARIO.md":"#calendario","PERSONALIZACION.md":"#personalizacion","CONTROLES.md":"#controles","VERCEL.md":"#vercel","IA.md":"#ia","INSTALACION.md":"#instalacion","ACCESO_RAPIDO.md":"#acceso-rapido","../README.md":"#inicio","../data/schedule.js":"data/schedule.js","../data/calendar.js":"data/calendar.js","../descargas/horario-personal.zip":"descargas/horario-personal.zip"};if(Object.prototype.hasOwnProperty.call(links,dest))dest=links[dest];const safe=/^(?:#[A-Za-z0-9_-]+|https:\/\/[^\s]+|[A-Za-z0-9_./-]+)$/.test(dest)&&!dest.startsWith('//');out+=safe?'<a href="'+esc(dest)+'"'+(dest==='descargas/horario-personal.zip'?' download':'')+'>'+esc(m[2])+'</a>':esc(m[2]);}else out+='<strong>'+esc(m[4])+'</strong>';at=m.index+m[0].length;}return out+esc(s.slice(at));};
 const lines=markdown.replace(/\r/g,'').split('\n');let i=0,out=[];const row=s=>s.trim().replace(/^\||\|$/g,'').split('|').map(x=>x.trim());
 while(i<lines.length){const line=lines[i];if(!line.trim()){i++;continue;}if(line.startsWith('```')){const lang=line.slice(3).trim().toLowerCase();const attr=/^[a-z0-9_+-]{1,24}$/.test(lang)?' data-language="'+esc(lang)+'"':'';i++;let code=[];while(i<lines.length&&!lines[i].startsWith('```'))code.push(lines[i++]);i++;out.push('<pre'+attr+'><code>'+esc(code.join('\n'))+'</code></pre>');continue;}
 const image=line.match(/^!\[([^\]]+)\]\((capturas\/[a-z0-9-]+\.(?:png|svg))\)$/);
 if(image){const alt=esc(image[1]),src=esc('docs/'+image[2]);out.push('<figure class="doc-shot"><a href="'+src+'" target="_blank" rel="noopener noreferrer"><img src="'+src+'" alt="'+alt+'" loading="lazy"'+(image[2].endsWith('.png')?' width="1440" height="900"':image[2].startsWith('capturas/chrome-')?' width="1000" height="420"':'')+'></a><figcaption>'+alt+'</figcaption><p class="shot-fallback" hidden>Captura no disponible. Puedes comprobar esta parte en la demostración.</p></figure>');i++;continue;}
 const h=line.match(/^(#{1,4}) (.+)$/);if(h){out.push('<h'+h[1].length+'>'+inline(h[2])+'</h'+h[1].length+'>');i++;continue;}
 if(line.startsWith('|')&&/^\s*\|[\s:|-]+\|\s*$/.test(lines[i+1]||'')){const headers=row(line);i+=2;let html='<div class="table-wrap"><table><thead><tr>'+headers.map(c=>'<th scope="col">'+inline(c)+'</th>').join('')+'</tr></thead><tbody>';while(i<lines.length&&lines[i].startsWith('|'))html+='<tr>'+row(lines[i++]).map(c=>'<td>'+inline(c)+'</td>').join('')+'</tr>';out.push(html+'</tbody></table></div>');continue;}
 if(/^[-*] /.test(line)){let list=[];while(i<lines.length&&/^[-*] /.test(lines[i]))list.push('<li>'+inline(lines[i++].slice(2))+'</li>');out.push('<ul>'+list.join('')+'</ul>');continue;}
 out.push('<p>'+inline(line)+'</p>');i++;
 }return out.join('\n');
}
const guides=[{"id":"guia-chatgpt","n":"00","title":"Guía general","desc":"Información, fotos y mensaje inicial.","path":"docs/GUIA_CHATGPT.md"},{"id":"solo-horario","n":"01","title":"Prepara tu horario","desc":"Archivos necesarios y descarga del horario.","path":"docs/SOLO_HORARIO.md"},{"id":"horario","n":"02","title":"Asignaturas y horas","desc":"Asigna las materias a cada día y hora.","path":"docs/HORARIO.md"},{"id":"calendario","n":"03","title":"Calendario escolar","desc":"Vacaciones, festivos y eventos.","path":"docs/CALENDARIO.md"},{"id":"personalizacion","n":"04","title":"Personalización","desc":"Nombre, diseño y zona horaria.","path":"docs/PERSONALIZACION.md"},{"id":"controles","n":"05","title":"Controles","desc":"Atajos, modo reposo y simulación.","path":"docs/CONTROLES.md"},{"id":"vercel","n":"06","title":"Publicación privada","desc":"Aloja tu horario en Vercel con acceso restringido.","path":"docs/VERCEL.md"},{"id":"ia","n":"07","title":"Prompts de referencia","desc":"Archivos, prompts y conexión con GitHub.","path":"docs/IA.md"},{"id":"instalacion","n":"08","title":"Pruebas en local","desc":"Comprueba los cambios antes de publicarlos.","path":"docs/INSTALACION.md"},{"id":"acceso-rapido","n":"09","title":"Acceso rápido","desc":"Abre tu horario desde los marcadores de Chrome.","path":"docs/ACCESO_RAPIDO.md"}];
const routes=[{"id":"chatgpt-archivos","n":"01","title":"Crea tu horario con ChatGPT","desc":"Personaliza el ZIP y publica tu horario en privado en seis pasos.","path":"docs/CHATGPT_ARCHIVOS.md"}];
const pages=[...routes,...guides];
function splitSteps(html){
 const parts=html.split(/(?=<h2>)/);
 const intro=parts[0]?.startsWith('<h2>')?'':parts.shift()||'';
 return {intro,steps:parts.map((part,i)=>{
   const m=part.match(/^<h2>([\s\S]*?)<\/h2>/);
   return {id:'paso-'+(i+1),title:m?m[1]:'Paso '+(i+1),body:m?part.slice(m[0].length):part};
 })};
}
// Keep the method and its current step when opening a reference guide.
function positiveStep(value){return /^[1-9]\d{0,5}$/.test(value||'')?Number(value):1;}
function routeView(hash){
 const [rawId,rawContext,origin,detail]=hash.replace(/^#/,'').split('~');
 const legacy=['manual','chatgpt-github','tutorial'];
 const id=legacy.includes(rawId)?'chatgpt-archivos':rawId;
 const chapterAliases={'guia-chatgpt':1,'solo-horario':1,'horario':2,'calendario':2,'personalizacion':3,'controles':3,'ia':3,'instalacion':4,'vercel':5,'acceso-rapido':6};
 if(Object.prototype.hasOwnProperty.call(chapterAliases,rawId)){const page=routes[0];return {page,route:page,step:chapterAliases[rawId],routeStep:chapterAliases[rawId]};}
 const context=legacy.includes(rawId)?undefined:legacy.includes(rawContext)?'chatgpt-archivos':rawContext;
 const page=pages.find(p=>p.id===id);
 const main=routes.includes(page);
 const route=main?page:routes.find(p=>p.id===context);
 const step=positiveStep(main?context:route?detail:context);
 const routeStep=main?step:positiveStep(origin);
 return {page,route,step,routeStep};
}
function stepHref(page,route,routeStep,step=1){
 if(routes.includes(page)||!route)return '#'+page.id+(step>1?'~'+step:'');
 return '#'+page.id+'~'+route.id+'~'+routeStep+(step>1?'~'+step:'');
}
function introModel(intro){
 const heading=intro.match(/<h1>[\s\S]*?<\/h1>/)?.[0]||'';
 const rest=intro.replace(heading,'').trim();
 const requirements=rest.match(/<p><strong>Qué necesitas:<\/strong>[\s\S]*?<\/p>/)?.[0]||'';
 const description=rest.replace(requirements,'').trim();
 return {heading,requirements,description};
}
function layoutStep(body){
 // The Markdown renderer produces these top-level blocks. Pair each illustration
 // with nearby preceding prose, preserving every block and the reading order.
 const pattern=/<figure class="doc-shot">[\s\S]*?<\/figure>|<pre(?: [^>]*)?>[\s\S]*?<\/pre>|<div class="table-wrap">[\s\S]*?<\/div>|<h[1-4]>[\s\S]*?<\/h[1-4]>|<p>[\s\S]*?<\/p>|<ul>[\s\S]*?<\/ul>/g;
 const matches=[...body.matchAll(pattern)];
 let cursor=0;
 for(const match of matches){
  if(body.slice(cursor,match.index).trim())return body;
  cursor=match.index+match[0].length;
 }
 if(body.slice(cursor).trim())return body;
 const out=[];
 for(const [block] of matches){
  if(!block.startsWith('<figure class="doc-shot">')){out.push(block);continue;}
  let count=0,length=0;
  while(count<3&&out.length>count){
   const previous=out[out.length-1-count];
   if(!/^<(?:p|ul)>/.test(previous))break;
   const size=previous.replace(/<[^>]+>/g,'').trim().length;
   if(length+size>1600)break;
   length+=size;count++;
  }
  if(count){
   const prose=out.splice(out.length-count,count).join('\n');
   out.push('<div class="step-illustrated"><div class="step-instructions">'+prose+'</div>'+block+'</div>');
  }else out.push(block);
 }
 return out.join('\n');
}
function stepModel(html,requested){
 const {intro,steps}=splitSteps(html);
 if(!steps.length)return {intro,steps:[{id:'paso-1',title:'Información',body:''}],step:1,total:1};
 return {intro,steps,step:Math.max(1,Math.min(steps.length,requested)),total:steps.length};
}
// Native modal keeps keyboard focus inside; plain links still work without JS.
function initLicenseDialog(doc,fetchFile){
 const modal=doc.getElementById('license-dialog');
 if(!modal||typeof modal.showModal!=='function')return null;
 const output=doc.getElementById('license-text'),status=doc.getElementById('license-status');
 const close=doc.getElementById('license-close'),done=doc.getElementById('license-done');
 const content=doc.getElementById('license-content');
 let request=0,opener=null;
 async function open(event,trigger){
  if(event.defaultPrevented||event.button>0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  if(modal.open)return;
  opener=trigger;modal.showModal();close.focus();content.scrollTop=0;
  const current=++request;
  status.hidden=false;status.textContent='Comprobando el archivo original…';
  try{
   const response=await fetchFile('./LICENSE',{cache:'no-cache'});
   if(!response.ok)throw Error('HTTP '+response.status);
   const license=await response.text();
   if(!license.trim().startsWith('MIT License'))throw Error('Archivo inesperado');
   if(current!==request||!modal.open)return;
   output.textContent=license;status.hidden=true;
  }catch{
   if(current!==request||!modal.open)return;
   status.textContent='No se pudo actualizar el archivo. Se muestra la última copia disponible. Puedes consultar el original en GitHub.';
  }
 }
 doc.querySelectorAll('[data-license]').forEach(trigger=>trigger.addEventListener('click',event=>open(event,trigger)));
 close.addEventListener('click',()=>modal.close());
 done.addEventListener('click',()=>modal.close());
 // Escape is handled by the browser's native dialog cancel action.
 modal.addEventListener('close',()=>{request++;status.hidden=true;if(opener?.isConnected)opener.focus({preventScroll:true});opener=null;});
 return modal;
}

function spanishVoice(voices){
 const es=voices.filter(v=>/^es(?:[-_]|$)/i.test(v.lang));
 return es.find(v=>/^es[-_]ES$/i.test(v.lang)&&v.localService)||es.find(v=>/^es[-_]ES$/i.test(v.lang))||es.find(v=>v.localService)||es[0];
}
function speechChunks(text){
 const words=text.trim().split(/\s+/).filter(Boolean),chunks=[];let current='';
 for(const word of words){
  if(current&&current.length+word.length+1>180){chunks.push(current);current='';}
  current+=(current?' ':'')+word;
  if(/[.!?;:]$/.test(word)&&current.length>=70){chunks.push(current);current='';}
 }
 if(current)chunks.push(current);
 return chunks;
}
function initStepSpeech(doc,win){
 const synth=win.speechSynthesis;
 const supported=!!synth&&typeof win.SpeechSynthesisUtterance==='function';
 let active=null;
 function stop(){
  if(!active)return;
  const previous=active;active=null;
  previous.button.setAttribute('aria-pressed','false');
  previous.label.textContent=previous.startLabel;
  previous.status.textContent='';
  synth.cancel();
 }
 if(supported)synth.getVoices();
 function mount(root,full=false){
  const header=root.querySelector(full?'.reader-heading':'.step-heading');
  const tag=header?.querySelector('.step-tag');
  const content=full?root:root.querySelector('.step-content');
  if(!header||!content||(!full&&!tag))return;
  const copy=content.cloneNode(true);
  copy.querySelectorAll('nav,button,svg,.reader-kicker,.step-tag,.code-toolbar,[hidden]').forEach(node=>node.remove());
  if(!full)copy.querySelectorAll('pre,figure').forEach(node=>node.remove());
  const selector='h1,h2,h3,h4,p,li,th,td,pre,figcaption';
  const blocks=Array.from(copy.querySelectorAll(selector)).filter(node=>!node.querySelector(selector)).map(node=>node.textContent.trim()).filter(Boolean);
  const title=full?'':header.querySelector('h2')?.textContent.trim()||'';
  const chunks=[...speechChunks(title),...(blocks.length?blocks:[copy.textContent]).flatMap(speechChunks)];
  if(!chunks.length)return;
  const row=doc.createElement('div');row.className=full?'blog-listen-tools':'step-heading-tools';
  if(full)header.append(row);else{tag.replaceWith(row);row.append(tag);}
  const button=doc.createElement('button');button.type='button';button.className='step-listen';button.setAttribute('aria-pressed','false');
  button.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg>';
  const startLabel=full?'Escuchar todo el tutorial':'Escuchar';
  const label=doc.createElement('span');label.textContent=startLabel;button.append(label);
  const status=doc.createElement('span');status.className='step-listen-status';status.setAttribute('role','status');
  row.append(button,status);
  if(!supported){button.disabled=true;status.textContent='Tu navegador no admite la lectura en voz alta.';return;}
  button.addEventListener('click',()=>{
   status.textContent='';
   if(active?.button===button){stop();return;}
   stop();
   const voices=synth.getVoices(),voice=spanishVoice(voices);
   
   const session={button,label,status,startLabel,utterance:null,index:0};active=session;
   button.setAttribute('aria-pressed','true');label.textContent='Detener lectura';
   status.textContent='Leyendo el tutorial…';
   function next(){
    if(active!==session)return;
    if(session.index>=chunks.length){active=null;button.setAttribute('aria-pressed','false');label.textContent=startLabel;status.textContent='Lectura terminada.';return;}
    const utterance=new win.SpeechSynthesisUtterance(chunks[session.index++]);
    session.utterance=utterance;
    utterance.lang=voice?.lang||'es-ES';
    if(voice)utterance.voice=voice;
    utterance.rate=1;
    utterance.onend=next;
    utterance.onerror=()=>{if(active!==session)return;stop();status.textContent='No se ha podido reproducir el audio.';};
    try{synth.speak(utterance);}catch{stop();status.textContent='No se ha podido reproducir el audio.';}
   }
   next();
  });
 }
 win.addEventListener('pagehide',stop);
 return {mount,stop};
}

function initDocsTheme(doc,win){
 const root=doc.documentElement,button=doc.getElementById('theme-toggle');
 if(!button)return;
 const key='horario-docs-theme';
 function apply(theme){
  const dark=theme==='dark';
  root.dataset.docsTheme=dark?'dark':'light';
  button.textContent=dark?'Modo claro':'Modo oscuro';
  button.setAttribute('aria-label',dark?'Cambiar a modo claro':'Cambiar a modo oscuro');
  button.setAttribute('aria-pressed',String(dark));
  doc.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#151e1a':'#f6f4ee');
 }
 let saved=root.dataset.docsTheme;
 try{saved=win.localStorage.getItem(key)||saved;}catch{}
 apply(saved);
 button.addEventListener('click',()=>{
  const next=root.dataset.docsTheme==='dark'?'light':'dark';
  apply(next);
  try{win.localStorage.setItem(key,next);}catch{}
 });
}

if(typeof module!=='undefined')module.exports={spanishVoice,speechChunks,markdownToHtml,pages,splitSteps,routeView,stepHref,stepModel,introModel,initLicenseDialog,layoutStep};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id);let request=0;let previousProgress=null;const resourceMenu=$('resource-menu'),toggle=$('nav-toggle');
 function closeMenu(restoreFocus=false){resourceMenu.hidden=true;toggle.setAttribute('aria-expanded','false');if(restoreFocus)toggle.focus({preventScroll:true});}
 toggle.addEventListener('click',()=>{const open=resourceMenu.hidden;resourceMenu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));});
 $('menu-close')?.addEventListener('click',()=>closeMenu(true));
 const licenseDialog=initLicenseDialog(document,(...args)=>fetch(...args));
 initDocsTheme(document,window);
 const stepSpeech=initStepSpeech(document,window);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!licenseDialog?.open&&!resourceMenu.hidden){e.preventDefault();closeMenu(true);}});
 document.addEventListener('click',e=>{if(!resourceMenu.hidden&&!licenseDialog?.open&&!resourceMenu.contains(e.target)&&!toggle.contains(e.target))closeMenu();});
 resourceMenu.addEventListener('focusout',e=>{if(!licenseDialog?.open&&e.relatedTarget&&!resourceMenu.contains(e.relatedTarget)&&!toggle.contains(e.relatedTarget))closeMenu();});
 resourceMenu.querySelectorAll('.nav-link').forEach(el=>el.addEventListener('click',()=>closeMenu(true)));
 document.querySelector('.topbar .brand').addEventListener('click',()=>closeMenu());
 document.querySelector('.skip')?.addEventListener('click',e=>{e.preventDefault();$('content').focus();});
 async function readGuide(path){
  const res=await fetch(path+'?v=template-79',{cache:'no-cache'});
  if(!res.ok)throw Error('HTTP '+res.status);
  return res.text();
 }
 function addCopyButtons(root,guide){
  const promptGuide=['ia','chatgpt-github','chatgpt-archivos','guia-chatgpt'].includes(guide?.id);
  root.querySelectorAll('pre').forEach(pre=>{
   if(pre.parentElement?.classList.contains('code-block'))return;
   const code=pre.querySelector('code');if(!code)return;
   const original=code.textContent,lang=pre.dataset.language;
   const isPrompt=promptGuide&&lang==='text';
   const wrapper=document.createElement('div');wrapper.className='code-block'+(isPrompt?' prompt-block':' technical-block');
   const toolbar=document.createElement('div');toolbar.className='code-toolbar';
   const label=document.createElement('span');label.className='copy-label';
   label.textContent=isPrompt?'Prompt para ChatGPT':({js:'JavaScript',html:'HTML',css:'CSS',bash:'Terminal',json:'JSON'}[lang]||'Texto para copiar');
   const button=document.createElement('button');button.type='button';button.className='copy-button';
   const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
   icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('fill','none');icon.setAttribute('stroke','currentColor');icon.setAttribute('stroke-width','1.7');icon.setAttribute('stroke-linecap','round');icon.setAttribute('stroke-linejoin','round');icon.setAttribute('aria-hidden','true');
   const rect=document.createElementNS('http://www.w3.org/2000/svg','rect');rect.setAttribute('x','8');rect.setAttribute('y','8');rect.setAttribute('width','12');rect.setAttribute('height','12');rect.setAttribute('rx','2');
   const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2');
   icon.append(rect,path);
   const buttonLabel=document.createElement('span');const copyText=isPrompt?'Copiar prompt':'Copiar';buttonLabel.textContent=copyText;
   button.append(icon,buttonLabel);
   const status=document.createElement('span');status.className='copy-status';status.setAttribute('role','status');
   button.addEventListener('click',async()=>{
    buttonLabel.textContent=copyText;button.classList.remove('is-copied');status.textContent='';status.classList.remove('copy-error');
    try{
     if(!navigator.clipboard?.writeText)throw Error('clipboard');
     await navigator.clipboard.writeText(original);
     buttonLabel.textContent='Copiado';button.classList.add('is-copied');status.textContent=isPrompt?'Prompt copiado al portapapeles.':'Texto copiado al portapapeles.';
    }catch{
     status.classList.add('copy-error');status.textContent='Selecciona el texto y cópialo manualmente.';
     const range=document.createRange();range.selectNodeContents(code);const selection=window.getSelection();selection?.removeAllRanges();selection?.addRange(range);code.scrollIntoView({block:'nearest'});
    }
   });
   toolbar.append(label,button,status);pre.replaceWith(wrapper);wrapper.append(toolbar,pre);
  });
 }
 function makeLink(text,href,kind){
  const a=document.createElement('a');a.textContent=text;a.href=href;if(kind)a.className=kind;return a;
 }
 async function render(){
  stepSpeech.stop();
  const current=++request,{page:guide,route,step:requested,routeStep}=routeView(location.hash);
  const active=route?.id||guide?.id||'inicio';
  document.querySelectorAll('[data-page]').forEach(a=>{
   const id=a.dataset.page;a.hidden=false;a.href='#'+id;
   if(id===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  $('method-label').textContent='TUTORIAL';
  const body=$('article-body'),nav=$('article-nav');
  body.classList.remove('blog-reader','guided-reader');$('raw-link').hidden=false;
  nav.replaceChildren();
  document.querySelectorAll('[data-help]').forEach(a=>{a.href='#'+a.dataset.help;if(a.dataset.help===guide?.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  $('home').hidden=!!guide;$('article').hidden=!guide;
  document.body.classList.toggle('view-home',!guide);
  body.setAttribute('aria-busy',String(!!guide));
  $('crumb').textContent=guide?.title||'Inicio';document.title=(guide?.title||'Documentación')+' · Horario Template';closeMenu();
  window.scrollTo(0,0);
  if(!guide){body.replaceChildren();previousProgress=null;const resume=$('resume-tutorial');if(resume){let last=1;try{last=positiveStep(localStorage.getItem('horario-tutorial-last'));}catch{}resume.hidden=last<=1||last>6;resume.href=stepHref(routes[0],routes[0],last,last);}enterHome();return;}
  finishHomeMotion();
  const isRoute=routes.includes(guide);
  const back=route&&!isRoute?stepHref(route,route,routeStep,routeStep):'#inicio';
  $('back-method').href=back;
  $('back-method').textContent=route&&!isRoute?'← Volver a mi paso':'← Volver al inicio';
  $('article-number').textContent='CARGANDO';
  $('raw-link').href=guide.path;
  body.classList.remove('article-enter');body.textContent='Cargando…';
  try{
   const md=await readGuide(guide.path);if(current!==request)return;
   const {intro,steps,step,total}=stepModel(markdownToHtml(md),requested);
   if(isRoute){
    const {heading,requirements,description}=introModel(intro);
    const selected=steps[step-1], href=n=>stepHref(guide,route,n,n);
    if(requested!==step)history.replaceState(null,'',href(step));
    $('article-number').textContent='Paso '+step+' de '+total;
    body.classList.add('blog-reader','guided-reader');
    body.innerHTML='<header class="reader-heading">'+(heading||'<h1>'+guide.title+'</h1>')+'</header><div class="guided-layout"><aside class="guided-sidebar"><nav class="blog-index" aria-label="Pasos del tutorial"><h2>Tu recorrido</h2><p class="guided-count" role="status"></p><progress class="guided-progress" aria-label="Pasos completados" max="'+total+'" value="0"></progress><ol></ol><button type="button" class="guided-reset">Reiniciar progreso</button></nav></aside><div class="guided-main">'+(step===1?'<div class="step-content blog-intro">'+description+requirements+'</div>':'')+'<section class="tutorial-step blog-chapter" id="'+selected.id+'" tabindex="-1"><header class="step-heading"><span class="step-tag">Paso '+step+' de '+total+'</span><h2>'+selected.title.replace(/^\d+\.\s*/,'')+'</h2></header><div class="step-content">'+selected.body+'</div><label class="guided-check"><input type="checkbox"> He terminado este paso</label></section></div></div>';
    let completed=new Set();
    try{const saved=JSON.parse(localStorage.getItem('horario-tutorial-completed')||'[]');if(Array.isArray(saved))completed=new Set(saved.filter(n=>Number.isInteger(n)&&n>=1&&n<=total));}catch{}
    try{localStorage.setItem('horario-tutorial-last',String(step));}catch{}
    const list=body.querySelector('.blog-index ol');
    const check=body.querySelector('.guided-check input');
    const items=[];
    steps.forEach((s,i)=>{
     const li=document.createElement('li'),plain=document.createElement('span');
     plain.innerHTML=s.title;
     const a=makeLink(plain.textContent.replace(/^\d+\.\s*/,''),href(i+1));
     if(i+1===step)a.setAttribute('aria-current','step');
     const mark=document.createElement('span');mark.className='guided-mark';mark.setAttribute('aria-hidden','true');
     a.prepend(mark);li.append(a);list.append(li);items.push({a,mark});
    });
    function updateProgress(){
     check.checked=completed.has(step);
     body.querySelector('.guided-count').textContent=completed.size+' de '+total+' completados';
     body.querySelector('.guided-progress').value=completed.size;
     items.forEach(({a,mark},i)=>{
      const done=completed.has(i+1);mark.textContent=done?'✓':String(i+1);
      const label=a.textContent.slice(mark.textContent.length);
      a.setAttribute('aria-label',(i+1)+'. '+label+(done?', completado':''));
     });
     try{localStorage.setItem('horario-tutorial-completed',JSON.stringify([...completed]));}catch{}
    }
    check.addEventListener('change',()=>{if(check.checked)completed.add(step);else completed.delete(step);updateProgress();});
    body.querySelector('.guided-reset').addEventListener('click',()=>{completed.clear();updateProgress();});
    updateProgress();
    stepSpeech.mount(body);
    addCopyButtons(body,guide);
    body.querySelectorAll('.doc-shot img').forEach(img=>{
     const failed=()=>{img.parentElement.hidden=true;const fallback=img.closest('figure')?.querySelector('.shot-fallback');if(fallback)fallback.hidden=false;};
     img.addEventListener('error',failed,{once:true});if(img.complete&&!img.naturalWidth)failed();
    });
    body.setAttribute('aria-busy','false');
    nav.append(makeLink(step>1?'← Anterior':'← Inicio',step>1?href(step-1):'#inicio','step-prev'));
    const position=document.createElement('span');position.className='nav-position';position.textContent=step+' / '+total;nav.append(position);
    const next=makeLink(step<total?'Siguiente →':'Terminar →',step<total?href(step+1):'#inicio','step-next');
    nav.append(next);
    return;
   }
   const selected=steps[step-1];
   const parentStep=isRoute?step:routeStep;
   const href=n=>stepHref(guide,route,parentStep,n);
   if(requested!==step)history.replaceState(null,'',href(step));
   $('article-number').textContent='PASO '+step+' DE '+total;
   const {heading,requirements,description}=introModel(intro);
   const percent=step/total*100;
   const from=previousProgress?.id===guide.id?previousProgress.percent:0;
   previousProgress={id:guide.id,percent};
   const introPanel=step===1&&(description||requirements)?'<details class="intro-panel"><summary>Antes de empezar <span>Información y requisitos</span></summary><div class="intro-content">'+(requirements?'<section class="requirements"><h2>Requisitos</h2>'+requirements+'</section>':'')+(description?'<section class="intro-description"><h2>Sobre este tutorial</h2>'+description+'</section>':'')+'</div></details>':'';
   body.innerHTML='<header class="reader-heading"><div class="reader-kicker">DOCUMENTACIÓN / GUÍA PASO A PASO</div>'+ (heading||'<h1>'+guide.title+'</h1>')+'<div id="step-menu" class="inline-step-menu"></div></header>'+introPanel+'<section class="tutorial-step" id="'+selected.id+'" tabindex="-1"><header class="step-heading"><span class="step-tag">PASO '+String(step)+'</span><h2>'+selected.title.replace(/^\d+\.\s*/,'')+'</h2></header><div class="step-content">'+layoutStep(selected.body)+'</div></section>';
   const menu=$('step-menu');
   const panel=document.createElement('div');panel.className='step-selector-panel';
   const progressRow=document.createElement('div');progressRow.className='step-selector-progress-row';
   const progressLabel=document.createElement('span');progressLabel.textContent='Paso '+step+' de '+total;
   const count=document.createElement('strong');count.textContent=Math.round(percent)+'%';
   progressRow.append(progressLabel,count);panel.append(progressRow);
   const track=document.createElement('div');track.className='step-selector-track';track.setAttribute('role','progressbar');track.setAttribute('aria-label','Posición en el tutorial');track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax',String(total));track.setAttribute('aria-valuenow',String(step));track.setAttribute('aria-valuetext','Paso '+step+' de '+total);
   const fill=document.createElement('span');fill.style.width=percent+'%';fill.style.setProperty('--step-from',from+'%');track.append(fill);panel.append(track);
   const selectLabel=document.createElement('label');selectLabel.className='step-selector-label';selectLabel.htmlFor='tutorial-step-select';selectLabel.textContent='Seleccionar paso';panel.append(selectLabel);
   const select=document.createElement('select');select.id='tutorial-step-select';select.className='step-selector-select';
   steps.forEach((s,i)=>{
    const plain=document.createElement('span');plain.innerHTML=s.title;
    const name=(plain.textContent||('Paso '+(i+1))).replace(/^\d+\.\s*/,'');
    const option=document.createElement('option');option.value=String(i+1);option.textContent=String(i+1)+' · '+name;option.title=name;select.append(option);
   });
   select.value=String(step);select.title=select.options[step-1].title;
   select.addEventListener('change',()=>{location.hash=href(Number(select.value));});
   panel.append(select);
   const controls=document.createElement('div');controls.className='step-selector-controls';
   const prev=document.createElement('button');prev.type='button';prev.className='step-selector-prev';prev.textContent='←';prev.setAttribute('aria-label','Paso anterior');prev.title='Paso anterior';prev.disabled=step===1;
   prev.addEventListener('click',()=>{if(step>1)location.hash=href(step-1);});
   const next=document.createElement('button');next.type='button';next.className='step-selector-next';next.textContent='Siguiente →';next.setAttribute('aria-label','Paso siguiente');next.disabled=step===total;
   next.addEventListener('click',()=>{if(step<total)location.hash=href(step+1);});
   controls.append(prev,next);panel.append(controls);menu.append(panel);
   const currentMethod=route||guide;
   const methodLink=resourceMenu.querySelector('[data-page="'+currentMethod.id+'"]');
   if(methodLink&&routes.includes(currentMethod))methodLink.href=stepHref(currentMethod,currentMethod,parentStep,parentStep);
   body.querySelectorAll('a[href^="#"]').forEach(a=>{
    const target=pages.find(p=>'#'+p.id===a.getAttribute('href'));
    if(target&&guides.includes(target)&&route)a.setAttribute('href',stepHref(target,route,parentStep));
    if(a.getAttribute('href')==='#inicio'&&route&&!isRoute){a.setAttribute('href',back);a.textContent='Volver a mi paso';}
   });
   document.querySelectorAll('[data-help]').forEach(a=>{const target=pages.find(p=>p.id===a.dataset.help);if(target)a.href=stepHref(target,route,parentStep);});
   stepSpeech.mount(body);
   addCopyButtons(body,guide);
   body.classList.add('article-enter');
   body.setAttribute('aria-busy','false');
   body.querySelectorAll('.doc-shot img').forEach(img=>{
    const failed=()=>{img.parentElement.hidden=true;const fallback=img.closest('figure')?.querySelector('.shot-fallback');if(fallback)fallback.hidden=false;};
    img.addEventListener('error',failed,{once:true});if(img.complete&&!img.naturalWidth)failed();
   });
   if(step>1)nav.append(makeLink('← Anterior',href(step-1),'step-prev'));
   else nav.append(makeLink(route&&!isRoute?'← Volver a mi paso':'← Volver al inicio',back,'step-prev'));
   const position=document.createElement('span');position.className='nav-position';position.textContent=step+' / '+total;nav.append(position);
   if(step<total)nav.append(makeLink('Siguiente →',href(step+1),'step-next'));
   else nav.append(makeLink(route&&!isRoute?'Volver a mi paso →':'Finalizar →',back,'step-next'));
  }catch{if(current!==request)return;body.setAttribute('aria-busy','false');body.textContent='No se ha podido abrir el tutorial.';$('article-number').textContent='NO DISPONIBLE';$('raw-link').hidden=false;const retry=document.createElement('button');retry.type='button';retry.className='tutorial-retry';retry.textContent='Volver a intentar';retry.addEventListener('click',render);body.append(retry);nav.append(makeLink('← Volver',back,'step-prev'));}
  window.scrollTo(0,0);
 }
 // Home only: one finite CMD entrance per document visit. Full title is always in the DOM.
 const heroTitle=$('start-title'),homeSection=$('home');
 const homeMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let homePlayed=false,homeMotionTimer;
 function finishHomeMotion(){
  clearTimeout(homeMotionTimer);
  heroTitle?.classList.remove('is-typing');
  homeSection?.classList.remove('is-entering');
 }
 function enterHome(){
  if(homePlayed)return;
  homePlayed=true;
  if(homeMotion.matches)return;
  heroTitle?.classList.add('is-typing');
  homeSection?.classList.add('is-entering');
  homeMotionTimer=setTimeout(finishHomeMotion,1120);
 }
 homeMotion.addEventListener?.('change',e=>{if(e.matches)finishHomeMotion();});
 addCopyButtons($('home'));
 window.addEventListener('hashchange',()=>{
  render();$('content').focus({preventScroll:true});
 });render();
 if('serviceWorker'in navigator&&location.protocol!=='file:'){
  const sw=navigator.serviceWorker;
  let previous=sw.controller,refreshing=false;
  sw.addEventListener('controllerchange',()=>{
   const next=sw.controller;
   if(previous&&next&&previous!==next&&!refreshing){refreshing=true;location.reload();}
   previous=next;
  });
  const register=()=>sw.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{});
  if(document.readyState==='complete')register();else window.addEventListener('load',register,{once:true});
 }
}