'use strict';
function markdownToHtml(markdown){
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const inline=s=>{let out='',at=0;for(const m of s.matchAll(/`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g)){out+=esc(s.slice(at,m.index));if(m[1])out+='<code>'+esc(m[1])+'</code>';else if(m[2]){let dest=m[3];const links={"MANUAL.md":"#manual","CHATGPT_GITHUB.md":"#chatgpt-github","CHATGPT_ARCHIVOS.md":"#chatgpt-archivos","SOLO_HORARIO.md":"#solo-horario","HORARIO.md":"#horario","CALENDARIO.md":"#calendario","PERSONALIZACION.md":"#personalizacion","CONTROLES.md":"#controles","VERCEL.md":"#vercel","IA.md":"#ia","INSTALACION.md":"#instalacion","ACCESO_RAPIDO.md":"#acceso-rapido","../README.md":"#inicio","../data/schedule.js":"data/schedule.js","../data/calendar.js":"data/calendar.js","../descargas/horario-personal.zip":"descargas/horario-personal.zip"};if(Object.prototype.hasOwnProperty.call(links,dest))dest=links[dest];const safe=/^(?:#[A-Za-z0-9_-]+|https:\/\/[^\s]+|[A-Za-z0-9_./-]+)$/.test(dest)&&!dest.startsWith('//');out+=safe?'<a href="'+esc(dest)+'"'+(dest==='descargas/horario-personal.zip'?' download':'')+'>'+esc(m[2])+'</a>':esc(m[2]);}else out+='<strong>'+esc(m[4])+'</strong>';at=m.index+m[0].length;}return out+esc(s.slice(at));};
 const lines=markdown.replace(/\r/g,'').split('\n');let i=0,out=[];const row=s=>s.trim().replace(/^\||\|$/g,'').split('|').map(x=>x.trim());
 while(i<lines.length){const line=lines[i];if(!line.trim()){i++;continue;}if(line.startsWith('```')){i++;let code=[];while(i<lines.length&&!lines[i].startsWith('```'))code.push(lines[i++]);i++;out.push('<pre><code>'+esc(code.join('\n'))+'</code></pre>');continue;}
 const image=line.match(/^!\[([^\]]+)\]\((capturas\/[a-z0-9-]+\.(?:png|svg))\)$/);
 if(image){const alt=esc(image[1]),src=esc('docs/'+image[2]);out.push('<figure class="doc-shot"><a href="'+src+'" target="_blank" rel="noopener noreferrer"><img src="'+src+'" alt="'+alt+'" loading="lazy"></a><figcaption>'+alt+'</figcaption><p class="shot-fallback" hidden>Captura no disponible. Puedes comprobar esta parte en la demostración.</p></figure>');i++;continue;}
 const h=line.match(/^(#{1,4}) (.+)$/);if(h){out.push('<h'+h[1].length+'>'+inline(h[2])+'</h'+h[1].length+'>');i++;continue;}
 if(line.startsWith('|')&&/^\s*\|[\s:|-]+\|\s*$/.test(lines[i+1]||'')){const headers=row(line);i+=2;let html='<div class="table-wrap"><table><thead><tr>'+headers.map(c=>'<th scope="col">'+inline(c)+'</th>').join('')+'</tr></thead><tbody>';while(i<lines.length&&lines[i].startsWith('|'))html+='<tr>'+row(lines[i++]).map(c=>'<td>'+inline(c)+'</td>').join('')+'</tr>';out.push(html+'</tbody></table></div>');continue;}
 if(/^[-*] /.test(line)){let list=[];while(i<lines.length&&/^[-*] /.test(lines[i]))list.push('<li>'+inline(lines[i++].slice(2))+'</li>');out.push('<ul>'+list.join('')+'</ul>');continue;}
 out.push('<p>'+inline(line)+'</p>');i++;
 }return out.join('\n');
}
const guides=[{"id":"solo-horario","n":"01","title":"Prepara tu horario","desc":"Archivos necesarios y descarga del horario.","path":"docs/SOLO_HORARIO.md"},{"id":"horario","n":"02","title":"Asignaturas y horas","desc":"Asigna las materias a cada día y hora.","path":"docs/HORARIO.md"},{"id":"calendario","n":"03","title":"Calendario escolar","desc":"Vacaciones, festivos y eventos.","path":"docs/CALENDARIO.md"},{"id":"personalizacion","n":"04","title":"Personalización","desc":"Nombre, diseño y zona horaria.","path":"docs/PERSONALIZACION.md"},{"id":"controles","n":"05","title":"Controles","desc":"Atajos, modo reposo y simulación.","path":"docs/CONTROLES.md"},{"id":"vercel","n":"06","title":"Publicación privada","desc":"Aloja tu horario en Vercel con acceso restringido.","path":"docs/VERCEL.md"},{"id":"ia","n":"07","title":"Prompts de referencia","desc":"Archivos, prompts y conexión con GitHub.","path":"docs/IA.md"},{"id":"instalacion","n":"08","title":"Pruebas en local","desc":"Comprueba los cambios antes de publicarlos.","path":"docs/INSTALACION.md"},{"id":"acceso-rapido","n":"09","title":"Acceso rápido","desc":"Abre tu horario desde los marcadores de Chrome.","path":"docs/ACCESO_RAPIDO.md"}];
const routes=[{"id":"manual","n":"A","title":"Por mi cuenta","desc":"Edita los archivos con tu editor. No necesitas usar IA.","path":"docs/MANUAL.md"},{"id":"chatgpt-github","n":"B","title":"ChatGPT con GitHub","desc":"Conecta tu repositorio privado para consultar el código y preparar cambios.","path":"docs/CHATGPT_GITHUB.md"},{"id":"chatgpt-archivos","n":"C","title":"ChatGPT sin GitHub","desc":"Adjunta los archivos que quieras modificar y guarda el resultado tú.","path":"docs/CHATGPT_ARCHIVOS.md"}];
const pages=[...routes,...guides];
function splitSteps(html){
 const parts=html.split(/(?=<h2>)/);
 return {intro:parts.shift()||'',steps:parts.map((part,i)=>{
   const m=part.match(/^<h2>([\s\S]*?)<\/h2>/);
   return {id:'paso-'+(i+1),title:m?m[1]:'Paso '+(i+1),body:m?part.slice(m[0].length):part};
 })};
}
function routeView(hash){
 const [id,context]=hash.replace(/^#/,'').split('~');
 const page=pages.find(p=>p.id===id);
 const route=routes.find(p=>p.id===(routes.includes(page)?id:context));
 return {page,route};
}
if(typeof module!=='undefined')module.exports={markdownToHtml,pages,splitSteps,routeView};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id);let request=0;const sidebar=$('sidebar'),toggle=$('nav-toggle');
 function closeMenu(){sidebar.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
 toggle.addEventListener('click',()=>{const open=sidebar.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
 document.querySelectorAll('.nav-link,.brand').forEach(el=>el.addEventListener('click',closeMenu));
 async function render(){
 const current=++request,{page:guide,route}=routeView(location.hash);
 const active=route?.id||guide?.id||'inicio';
 document.querySelectorAll('[data-page]').forEach(a=>{
  const id=a.dataset.page;a.hidden=id!=='inicio'&&!!route&&id!==route.id;
  if(id===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 $('method-label').textContent=route?'TU TUTORIAL':'ELIGE TU MÉTODO';
 const menu=$('step-menu');menu.hidden=true;menu.replaceChildren();
 $('home').hidden=!!guide;$('article').hidden=!guide;
 $('crumb').textContent=guide?.title||'Inicio';document.title=(guide?.title||'Documentación')+' · Horario Template';closeMenu();
 if(!guide){$('article-body').replaceChildren();window.scrollTo(0,0);return;}
 const isRoute=routes.includes(guide);
 $('back-method').href=route&&!isRoute?'#'+route.id:'#inicio';
 $('back-method').textContent=route&&!isRoute?'← Volver a mi tutorial':'← Cambiar método';
 $('article-number').textContent=isRoute?'PASO A PASO':'AYUDA DEL TUTORIAL';
 $('raw-link').href=guide.path;
 const body=$('article-body'),nav=$('article-nav');
 body.classList.remove('article-enter');body.textContent='Cargando…';nav.replaceChildren();
 try{
  const res=await fetch(guide.path);if(!res.ok)throw Error('HTTP '+res.status);
  const md=await res.text();if(current!==request)return;
  const html=markdownToHtml(md);
  if(isRoute){
   const {intro,steps}=splitSteps(html);
   body.innerHTML='<div class="route-intro">'+intro+'</div><div class="step-list">'+steps.map(s=>'<section class="tutorial-step" id="'+s.id+'"><h2>'+s.title+'</h2><div class="step-content">'+s.body+'</div></section>').join('')+'</div>';
   const label=document.createElement('p');label.className='nav-label';label.textContent='PASOS';menu.append(label);
   body.querySelectorAll('.tutorial-step').forEach(section=>{
    const a=document.createElement('a');a.className='nav-link step-link';a.href='#'+guide.id;
    a.textContent=section.querySelector('h2').textContent;
    a.addEventListener('click',e=>{e.preventDefault();closeMenu();section.scrollIntoView({block:'start'});section.setAttribute('tabindex','-1');section.focus({preventScroll:true});});
    menu.append(a);
   });
   menu.hidden=false;
  }else body.innerHTML=html;
  if(route)body.querySelectorAll('a[href^="#"]').forEach(a=>{const target=pages.find(p=>'#'+p.id===a.getAttribute('href'));if(target&&guides.includes(target))a.setAttribute('href','#'+target.id+'~'+route.id);});
  body.classList.add('article-enter');
  body.querySelectorAll('.doc-shot img').forEach(img=>{const failed=()=>{img.parentElement.hidden=true;img.closest('figure').querySelector('.shot-fallback').hidden=false;};img.addEventListener('error',failed,{once:true});if(img.complete&&!img.naturalWidth)failed();});
 }catch{if(current!==request)return;body.textContent='No se ha podido abrir el tutorial. Recarga la página o abre el archivo Markdown.';}
 const a=document.createElement('a');a.href=route&&!isRoute?'#'+route.id:'#inicio';a.textContent=route&&!isRoute?'← Volver a mi tutorial':'← Elegir otro método';nav.append(a);
 window.scrollTo(0,0);
 }
 window.addEventListener('hashchange',()=>{render();$('content').focus({preventScroll:true});});render();
 if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}