'use strict';
function markdownToHtml(markdown){
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const inline=s=>{let out='',at=0;for(const m of s.matchAll(/`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g)){out+=esc(s.slice(at,m.index));if(m[1])out+='<code>'+esc(m[1])+'</code>';else if(m[2]){let dest=m[3];const links={"SOLO_HORARIO.md":"#solo-horario","HORARIO.md":"#horario","CALENDARIO.md":"#calendario","PERSONALIZACION.md":"#personalizacion","CONTROLES.md":"#controles","VERCEL.md":"#vercel","IA.md":"#ia","INSTALACION.md":"#instalacion","../README.md":"#inicio","../data/schedule.js":"data/schedule.js","../data/calendar.js":"data/calendar.js","../descargas/horario-personal.zip":"descargas/horario-personal.zip"};if(Object.prototype.hasOwnProperty.call(links,dest))dest=links[dest];const safe=/^(?:#[A-Za-z0-9_-]+|https:\/\/[^\s]+|[A-Za-z0-9_./-]+)$/.test(dest)&&!dest.startsWith('//');out+=safe?'<a href="'+esc(dest)+'"'+(dest==='descargas/horario-personal.zip'?' download':'')+'>'+esc(m[2])+'</a>':esc(m[2]);}else out+='<strong>'+esc(m[4])+'</strong>';at=m.index+m[0].length;}return out+esc(s.slice(at));};
 const lines=markdown.replace(/\r/g,'').split('\n');let i=0,out=[];const row=s=>s.trim().replace(/^\||\|$/g,'').split('|').map(x=>x.trim());
 while(i<lines.length){const line=lines[i];if(!line.trim()){i++;continue;}if(line.startsWith('```')){i++;let code=[];while(i<lines.length&&!lines[i].startsWith('```'))code.push(lines[i++]);i++;out.push('<pre><code>'+esc(code.join('\n'))+'</code></pre>');continue;}
 const image=line.match(/^!\[([^\]]+)\]\((capturas\/[a-z0-9-]+\.png)\)$/);
 if(image){const alt=esc(image[1]),src=esc('docs/'+image[2]);out.push('<figure class="doc-shot"><a href="'+src+'" target="_blank" rel="noopener noreferrer"><img src="'+src+'" alt="'+alt+'" loading="lazy"></a><figcaption>'+alt+'</figcaption><p class="shot-fallback" hidden>Captura no disponible. Puedes comprobar esta parte en la demostración.</p></figure>');i++;continue;}
 const h=line.match(/^(#{1,4}) (.+)$/);if(h){out.push('<h'+h[1].length+'>'+inline(h[2])+'</h'+h[1].length+'>');i++;continue;}
 if(line.startsWith('|')&&/^\s*\|[\s:|-]+\|\s*$/.test(lines[i+1]||'')){const headers=row(line);i+=2;let html='<div class="table-wrap"><table><thead><tr>'+headers.map(c=>'<th scope="col">'+inline(c)+'</th>').join('')+'</tr></thead><tbody>';while(i<lines.length&&lines[i].startsWith('|'))html+='<tr>'+row(lines[i++]).map(c=>'<td>'+inline(c)+'</td>').join('')+'</tr>';out.push(html+'</tbody></table></div>');continue;}
 if(/^[-*] /.test(line)){let list=[];while(i<lines.length&&/^[-*] /.test(lines[i]))list.push('<li>'+inline(lines[i++].slice(2))+'</li>');out.push('<ul>'+list.join('')+'</ul>');continue;}
 out.push('<p>'+inline(line)+'</p>');i++;
 }return out.join('\n');
}
const guides=[{"id":"solo-horario","n":"01","title":"Prepara tu horario","desc":"Archivos necesarios y descarga del horario.","path":"docs/SOLO_HORARIO.md"},{"id":"horario","n":"02","title":"Asignaturas y horas","desc":"Asigna las materias a cada día y hora.","path":"docs/HORARIO.md"},{"id":"calendario","n":"03","title":"Calendario escolar","desc":"Vacaciones, festivos y eventos.","path":"docs/CALENDARIO.md"},{"id":"personalizacion","n":"04","title":"Personalización","desc":"Nombre, diseño y zona horaria.","path":"docs/PERSONALIZACION.md"},{"id":"controles","n":"05","title":"Controles","desc":"Atajos, modo reposo y simulación.","path":"docs/CONTROLES.md"},{"id":"vercel","n":"06","title":"Publicación privada","desc":"Aloja tu horario en Vercel con acceso restringido.","path":"docs/VERCEL.md"},{"id":"ia","n":"07","title":"Personalizar con IA","desc":"Archivos, prompts y conexión con GitHub.","path":"docs/IA.md"},{"id":"instalacion","n":"08","title":"Pruebas en local","desc":"Comprueba los cambios antes de publicarlos.","path":"docs/INSTALACION.md"}];
if(typeof module!=='undefined')module.exports={markdownToHtml};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id);let request=0;const sidebar=$('sidebar'),toggle=$('nav-toggle');
 function closeMenu(){sidebar.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
 toggle.addEventListener('click',()=>{const open=sidebar.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
 document.querySelectorAll('.nav-link,.brand').forEach(el=>el.addEventListener('click',closeMenu));
 async function render(){const current=++request;const id=location.hash.slice(1)||'inicio';const guide=guides.find(g=>g.id===id);const active=guide?.id||'inicio';
 document.querySelectorAll('[data-page]').forEach(a=>{if(a.dataset.page===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 $('home').hidden=!!guide;$('article').hidden=!guide;$('crumb').textContent=guide?.title||'Inicio';document.title=(guide?.title||'Documentación')+' · Horario Template';closeMenu();
 if(guide){$('article-number').textContent='GUÍA '+guide.n;$('raw-link').href=guide.path;$('article-body').classList.remove('article-enter');$('article-body').textContent='Cargando…';$('article-nav').replaceChildren();
 try{const res=await fetch(guide.path);if(!res.ok)throw Error('HTTP '+res.status);const md=await res.text();if(current!==request)return;$('article-body').innerHTML=markdownToHtml(md);$('article-body').classList.add('article-enter');$('article-body').querySelectorAll('.doc-shot img').forEach(img=>{const failed=()=>{img.parentElement.hidden=true;img.closest('figure').querySelector('.shot-fallback').hidden=false;};img.addEventListener('error',failed,{once:true});if(img.complete&&!img.naturalWidth)failed();});}catch{if(current!==request)return;$('article-body').textContent='No se ha podido cargar la guía. Abre el documento Markdown o utiliza un servidor local.';}
 const index=guides.indexOf(guide);for(const [g,prefix] of [[guides[index-1],'← '],[guides[index+1],'']])if(g){const a=document.createElement('a');a.href='#'+g.id;a.textContent=prefix+g.title+(prefix?'':' →');$('article-nav').append(a);}
 }
 window.scrollTo(0,0);
 }
 window.addEventListener('hashchange',()=>{render();$('content').focus({preventScroll:true});});render();
 if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}