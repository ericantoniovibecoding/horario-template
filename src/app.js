'use strict';
const config = typeof SCHEDULE !== 'undefined' ? SCHEDULE : require('../data/schedule.js');
const calendar = typeof SCHOOL_CALENDAR !== 'undefined' ? SCHOOL_CALENDAR : require('../data/calendar.js');
const DAYS = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const SHORT = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
const activeDays = config.activeDays || [0,1,2,3,4];
const effectiveZone=typeof selectedZone!=='undefined'?selectedZone:(config.timezone==='auto'?Intl.DateTimeFormat().resolvedOptions().timeZone:config.timezone);
const fmt = new Intl.DateTimeFormat('en-GB',{timeZone:effectiveZone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const dateFmt = new Intl.DateTimeFormat('es-ES',{timeZone:effectiveZone,weekday:'long',day:'numeric',month:'long',year:'numeric'});
const seconds = t => {const [h,m]=t.split(':').map(Number);return h*3600+m*60;};
function localParts(date){const p=Object.fromEntries(fmt.formatToParts(date).map(x=>[x.type,x.value]));const dayStamp=Date.UTC(+p.year,+p.month-1,+p.day);return {dayStamp,day:(new Date(dayStamp).getUTCDay()+6)%7,sec:+p.hour*3600 + +p.minute*60 + +p.second,clock:`${p.hour}:${p.minute}:${p.second}`};}
function localInstant(dayStamp, sec){const target=dayStamp+sec*1000;let guess=target;for(let i=0;i<4;i++){const p=localParts(new Date(guess));const delta=target-(p.dayStamp+p.sec*1000);guess+=delta;if(!delta)break;}return guess;}
const dateKey=stamp=>new Date(stamp).toISOString().slice(0,10);
function dayOff(stamp){const key=dateKey(stamp);if((calendar.sourceStart&&key<calendar.sourceStart)||(calendar.sourceEnd&&key>calendar.sourceEnd))return {name:'Sin datos del calendario',message:'Esta fecha queda fuera del calendario configurado.',kind:'pending'};if(calendar.unconfirmedDays?.[key])return {name:'',message:'',kind:'pending'};if(calendar.courseStart&&key<calendar.courseStart)return {name:'Antes del inicio del curso',message:'Aún no han empezado las clases.',kind:'free'};if(calendar.courseEnd&&key>calendar.courseEnd)return {name:'Actividades lectivas finalizadas',message:'El curso ha terminado.',kind:'free'};const period=calendar.breaks.find(b=>key>=b.start&&key<=b.end);if(period)return {...period,kind:'vacation'};if(calendar.summerStart&&key>=calendar.summerStart&&(!calendar.returnDate||key<calendar.returnDate)&&(!calendar.summerDisplayUntil||key<calendar.summerDisplayUntil))return {name:'Vacaciones de verano',message:'¡Estás de vacaciones de verano!',kind:'vacation'};if(calendar.holidays[key])return {name:calendar.holidays[key],message:'¡Hoy tienes el día libre! No hay clases.',kind:'holiday'};if(calendar.summerStart&&key>=calendar.summerStart&&(!calendar.returnDate||key<calendar.returnDate))return {name:'Sin próximas clases registradas',message:'No hay datos del próximo curso.',kind:'pending'};return null;}
function stateAt(date){const p=localParts(date);const slots=config.slots;const off=dayOff(p.dayStamp);const today=activeDays.includes(p.day)&&!off?slots.map((slot,i)=>({...slot,index:i,code:slot.days[p.day]})).filter(s=>s.code):[];const current=today.find(s=>p.sec>=seconds(s.start)&&p.sec<seconds(s.end))||null;let next=null;for(let offset=0;offset<=366&&!next;offset++){const day=(p.day+offset)%7;if(!activeDays.includes(day)||dayOff(p.dayStamp+offset*86400000))continue;for(let i=0;i<slots.length;i++){const s=slots[i],code=s.days[day];if(!code||(!offset&&seconds(s.start)<=p.sec))continue;const instant=localInstant(p.dayStamp+offset*86400000,seconds(s.start));next={...s,index:i,code,day,offset,remaining:Math.max(0,Math.ceil((instant-date.getTime())/1000))};break;}}const mode=off?off.kind:current?(current.code==='REC'?'break':'class'):!activeDays.includes(p.day)&&p.day>=5?'weekend':!today.length?'free':p.sec<seconds(today[0].start)?'before':p.sec>=seconds(today[today.length-1].end)?'after':'gap';const remaining=current?seconds(current.end)-p.sec:null;const elapsed=current?Math.max(0,p.sec-seconds(current.start)):null;const progress=current?(p.sec-seconds(current.start))/(seconds(current.end)-seconds(current.start))*100:0;return {...p,current,next,mode,remaining,elapsed,progress,off};}
function duration(n){n=Math.max(0,Math.ceil(n));const d=Math.floor(n/86400),h=Math.floor(n%86400/3600),m=Math.floor(n%3600/60),s=n%60;const pad=x=>String(x).padStart(2,'0');return (d?`${d}d `:'')+(d||h?`${pad(h)}:`:'')+`${pad(m)}:${pad(s)}`;}
function shortcutAction(event,page,view='day'){
  if(event.defaultPrevented||event.isComposing||event.repeat||event.ctrlKey||event.altKey||event.metaKey)return null;
  const target=event.target;
  if(target?.isContentEditable||target?.closest?.('input,textarea,select,[role="textbox"],[contenteditable="true"]'))return null;
  const key=typeof event.key==='string'?event.key.toLowerCase():'';
  const lookup=map=>Object.prototype.hasOwnProperty.call(map,key)?map[key]:null;
  if(page==='calendar'){
    if(event.shiftKey&&key!=='h')return key==='arrowleft'?'day-prev':key==='arrowright'?'day-next':null;
    return lookup({arrowleft:'month-prev',arrowright:'month-next',arrowup:'week-prev',arrowdown:'week-next',h:'today',home:'month-first',end:'month-last'});
  }
  if(event.shiftKey&&!['d','s','h','r','c'].includes(key))return null;
  if(/^[1-7]$/.test(key))return 'day-'+key;
  if(key==='arrowleft'||key==='arrowright'){
    if(view!=='day')return null;
    return key==='arrowleft'?'day-prev':'day-next';
  }
  return lookup({d:'day-view',s:'week-view',h:'today',r:'rest',c:'calendar'});
}

let simulationClock=null;
// El reloj virtual no modifica la hora del dispositivo ni los datos del horario.
function simulationStart(code,reference=new Date()){
  if(!Object.prototype.hasOwnProperty.call(config.subjects,code))return null;
  const DAY=86400000,today=localParts(reference).dayStamp;
  const first=calendar.courseStart||calendar.sourceStart;
  const last=calendar.courseEnd||calendar.sourceEnd;
  const start=first?Date.parse(first+'T00:00:00Z'):today-366*DAY;
  const end=last?Date.parse(last+'T00:00:00Z'):today+366*DAY;
  const anchor=Math.max(start,Math.min(end,today));
  function occurrence(t){
    if(dayOff(t))return null;
    const day=(new Date(t).getUTCDay()+6)%7;
    if(!activeDays.includes(day))return null;
    const slot=config.slots.find(s=>s.days[day]===code);
    if(!slot)return null;
    // Empezar a mitad de una franja permite ver el progreso desde el principio.
    return new Date(localInstant(t,Math.floor((seconds(slot.start)+seconds(slot.end))/2)));
  }
  for(let t=anchor;t<=end;t+=DAY){const date=occurrence(t);if(date)return date;}
  for(let t=anchor-DAY;t>=start;t-=DAY){const date=occurrence(t);if(date)return date;}
  return null;
}
function simulatedDate(clock,real=new Date()){
  return clock?new Date(clock.virtualStart+Math.max(0,real.getTime()-clock.realStart)*clock.speed):real;
}
function scheduleNow(real=new Date()){return simulatedDate(simulationClock,real);}

if(typeof module!=='undefined')module.exports={stateAt,duration,localParts,dayOff,shortcutAction,simulationStart,simulatedDate,scheduleNow};
if(typeof document!=='undefined'&&document.getElementById('clock')){
const $=id=>document.getElementById(id);let state,selected=null,view=new URLSearchParams(location.search).get('view')==='week'?'week':'day',lastRender='',lastPicker='',lastStatus='',lastNext='',lastSelection='',installEvent=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function motion(el,frames,options){if(!reduced.matches&&el?.animate){el.getAnimations().filter(a=>a.id==='ui-motion').forEach(a=>a.cancel());const animation=el.animate(frames,options);animation.id='ui-motion';}}
const fade=el=>motion(el,[{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'ease-out'});
const titleButton=$('title-button');
const clockButton=$('clock-button');
function animateTitle(){motion(titleButton,[{transform:'scale(1)',textShadow:'0 0 0 transparent'},{transform:'scale(.96)',textShadow:'0 0 12px #d3d3d366',offset:.22},{transform:'scale(1.055)',textShadow:'0 0 32px #d3d3d3bb',offset:.55},{transform:'scale(1)',textShadow:'0 0 0 transparent'}],{duration:650,easing:'cubic-bezier(.2,.8,.2,1)'});motion(titleButton.querySelector('.terminal-mark'),[{transform:'translateY(0)'},{transform:'translateY(-9px)',offset:.45},{transform:'translateY(0)'}],{duration:580,easing:'ease-in-out'});}
function animateClock(){motion(clockButton,[{transform:'scale(1)',boxShadow:'0 8px 24px #00000030, 0 0 0 rgba(211,211,211,0)'},{transform:'scale(.975)',boxShadow:'0 8px 24px #00000030, 0 0 0 rgba(211,211,211,0.12)',offset:.2},{transform:'scale(1.045)',boxShadow:'0 8px 24px #00000030, 0 0 26px rgba(211,211,211,0.30)',offset:.58},{transform:'scale(1)',boxShadow:'0 8px 24px #00000030, 0 0 0 rgba(211,211,211,0)'}],{duration:700,easing:'cubic-bezier(.2,.8,.2,1)'});motion(clockButton.querySelector('#clock'),[{letterSpacing:'0px',transform:'translateY(0)'},{letterSpacing:'0.3px',transform:'translateY(-2px)',offset:.42},{letterSpacing:'0px',transform:'translateY(0)'}],{duration:620,easing:'ease-in-out'});}
if(titleButton) titleButton.addEventListener('click',animateTitle);
if(clockButton) clockButton.addEventListener('click',animateClock);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b!==titleButton&&b!==clockButton)motion(b,[{transform:'scale(.94)'},{transform:'scale(1)'}],{duration:190,easing:'ease-out'});});
const idleModes={weekend:['Fin de semana','No hay clases hoy'],after:['Clases terminadas','Has terminado por hoy'],before:['Antes de clase','Aún no han empezado las clases'],gap:['Tiempo libre','No hay clase en esta franja'],free:['Día libre','No hay clases programadas']};
function put(id,v){const el=$(id);if(el&&el.textContent!==String(v))el.textContent=String(v);}
function node(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;}
function lesson(code,isCurrent){const el=node('div','lesson'+(isCurrent?' current':''));if(!code){el.textContent='—';return el;}const s=config.subjects[code];el.dataset.subject=code;el.title=s.name;const desc=node('div','lesson-text');desc.append(node('div','lesson-name',s.name));desc.append(node('div','lesson-code',code));el.append(desc);if(isCurrent){el.append(node('span','active-label','Ahora'));el.setAttribute('aria-current','true');}return el;}
function timecell(slot){const el=node('div','timecell');el.append(node('strong','',slot.start),node('span','',slot.end));return el;}
function renderSchedule(){const stamp=selected??state.dayStamp;const day=(new Date(stamp).getUTCDay()+6)%7;const weekStart=stamp-day*86400000;const thisWeek=weekStart===state.dayStamp-state.day*86400000;const selectedOff=dayOff(stamp);const isToday=stamp===state.dayStamp;const key=[view,stamp,state.dayStamp,state.current?.index??-1].join(':');if(key===lastRender)return;lastRender=key;
const picker=$('day-picker');picker.hidden=view==='week';const pickerKey=weekStart+':'+state.dayStamp;if(lastPicker!==pickerKey){lastPicker=pickerKey;picker.replaceChildren();DAYS.forEach((name,i)=>{const targetStamp=weekStart+i*86400000;const isCurrentDay=targetStamp===state.dayStamp;const b=node('button',isCurrentDay?'today':'',SHORT[i]);b.setAttribute('aria-label',name+(isCurrentDay?' (hoy)':''));b.addEventListener('click',()=>{selected=targetStamp===state.dayStamp?null:targetStamp;renderSchedule();});picker.append(b);});}Array.from(picker.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(day===i)));
$('day-view').setAttribute('aria-pressed',String(view==='day'));$('week-view').setAttribute('aria-pressed',String(view==='week'));
const target=$('schedule');const previousWeek=view==='week'?target.querySelector('.week-wrap'):null;const previousScroll=previousWeek?.scrollLeft??0;const weekHadFocus=previousWeek===document.activeElement;target.replaceChildren();const selection=view+':'+stamp;if(lastSelection&&lastSelection!==selection)fade(target);lastSelection=selection;$('legend').hidden=view!=='week';
if(view==='day'){const count=activeDays.includes(day)&&!selectedOff?config.slots.filter(s=>s.days[day]&&s.days[day]!=='REC').length:0;put('schedule-caption',`${DAYS[day]}${isToday?' · Hoy':!thisWeek?' · '+new Intl.DateTimeFormat('es-ES',{timeZone:'UTC',day:'numeric',month:'short'}).format(new Date(stamp)):''}${selectedOff?.name===''?'':' · '+count+' clases'}`);if(selectedOff||!activeDays.includes(day)||!config.slots.some(s=>s.days[day])){const el=node('div','empty');el.append(node('strong','',selectedOff?.name??'No hay clases'),node('div','',selectedOff?.kind==='holiday'&&!isToday?'No hay clases.':selectedOff?.message??'Sin clases programadas.'));target.append(el);return;}config.slots.forEach((s,i)=>{const row=node('div','slot');row.append(timecell(s),lesson(s.days[day],isToday&&state.current?.index===i));target.append(row);});}
else{const weekFmt=new Intl.DateTimeFormat('es-ES',{timeZone:'UTC',day:'numeric',month:'short'});put('schedule-caption',thisWeek?'Semana':`Semana · ${weekFmt.format(new Date(weekStart))} – ${weekFmt.format(new Date(weekStart+6*86400000))}`);const wrap=node('div','week-wrap');wrap.tabIndex=0;wrap.setAttribute('aria-label','Horario semanal, desplazable horizontalmente');const table=node('table','week-table');const head=node('thead'),hr=node('tr');hr.append(node('th','','Hora'));activeDays.forEach(i=>{const th=node('th',thisWeek&&state.day===i?'today-head':'',SHORT[i]);th.scope='col';th.title=DAYS[i]+(thisWeek&&state.day===i?' · Hoy':'');th.setAttribute('aria-label',th.title);hr.append(th);});head.append(hr);table.append(head);const body=node('tbody');config.slots.forEach((s,i)=>{const tr=node('tr');const th=node('th');th.scope='row';th.append(timecell(s));tr.append(th);activeDays.forEach(j=>{const c=s.days[j];const td=node('td');const off=dayOff(weekStart+j*86400000);if(off){if(i===0){const el=node('div','lesson');el.append(node('div','lesson-name',off.name));td.append(el);}else td.append(lesson(null,false));}else td.append(lesson(c,thisWeek&&state.day===j&&state.current?.index===i));tr.append(td);});body.append(tr);});table.append(body);wrap.append(table);target.append(wrap);if(weekHadFocus)wrap.focus({preventScroll:true});wrap.scrollLeft=previousScroll;const legend=$('legend');legend.replaceChildren();Object.entries(config.subjects).forEach(([code,s])=>{const el=node('span','legend-item',`${code==='REC'?'':code+' · '}${s.name}`);legend.append(el);});}}
function tick(date=scheduleNow()){state=stateAt(date);if(selected===state.dayStamp)selected=null;put('clock',state.clock);put('date',dateFmt.format(date).replace(/^./,x=>x.toUpperCase()));put('greeting',state.off?state.off.kind==='pending'?'Próximo curso':state.off.kind==='vacation'?'Tiempo de descanso':'Tu día libre':!activeDays.includes(state.day)&&state.day>=5?'Tu fin de semana':'Tu horario de hoy');const c=state.current,n=state.next;const statusKey=[state.mode,state.dayStamp,c?.index,state.off?.name].join(':');const nextKey=[n?.code,n?.index,n?state.dayStamp+n.offset*86400000:null].join(':');if(lastStatus&&lastStatus!==statusKey){fade(document.querySelector('.now-content'));motion($('now-card'),[{borderColor:'transparent',boxShadow:'0 0 18px #d3d3d333'},{borderColor:'transparent',boxShadow:'0 8px 24px #00000030'}],{duration:650,easing:'ease-out'});}if(lastNext&&lastNext!==nextKey)fade(document.querySelector('.next-content'));lastStatus=statusKey;lastNext=nextKey;put('status',c?(state.mode==='break'?'Recreo':'En clase'):state.off?.kind==='vacation'?'Vacaciones':state.off?.kind==='holiday'?'Día libre':state.off?.kind==='pending'?(state.off.name?'Sin datos':''):'Sin clase');put('period',c?`Franja ${c.index+1} de ${config.slots.length}`:'');put('now-label','Ahora');put('now-name',c?config.subjects[c.code].name:(state.off?.name??idleModes[state.mode]?.[0]??''));put('now-time',c?`${c.start} – ${c.end}${c.code==='REC'?'':' · '+c.code}`:(state.off?.message??idleModes[state.mode]?.[1]??''));
$('progress').hidden=!c;$('progress-label').hidden=!c;$('percent').hidden=!c;$('elapsed-label').parentElement.hidden=!c;const percent=Math.max(0,Math.min(100,Math.floor(state.progress)));const bar=$('bar');const newPeriod=bar.dataset.period!==statusKey;if(newPeriod){bar.style.transition='none';bar.style.width=`${state.progress}%`;bar.dataset.period=statusKey;void bar.offsetWidth;bar.style.removeProperty('transition');}else{bar.style.width=`${state.progress}%`;}$('progress').setAttribute('aria-valuenow',String(percent));put('percent',`${percent}%`);put('progress-label',state.mode==='break'?'Progreso':'Progreso');put('elapsed-label',state.mode==='break'?'Transcurrido':'Transcurrido');put('elapsed',c?duration(state.elapsed):'—');put('count-label',c?(state.mode==='break'?'Restante':'Restante'):'Próxima clase en');put('countdown',c?duration(state.remaining):n?duration(n.remaining):'—');
put('next-label',n?.code==='REC'?'Próximo recreo':'Próxima clase');put('next-name',n?config.subjects[n.code].name:'Sin próximas clases registradas');put('next-time',n?`${n.offset===0?'Hoy':n.offset===1?'Mañana':DAYS[n.day]+' '+new Intl.DateTimeFormat('es-ES',{timeZone:'UTC',day:'numeric',month:'long'}).format(new Date(state.dayStamp+n.offset*86400000))} · ${n.start} – ${n.end}${n.code==='REC'?'':' · '+n.code}`:'Sin fecha registrada');put('next-count',n?duration(n.remaining):'—');renderSchedule();}
$('day-view').addEventListener('click',()=>{view='day';renderSchedule();});$('week-view').addEventListener('click',()=>{view='week';renderSchedule();});
document.addEventListener('keydown',event=>{
  // Los diálogos conservan sus propios atajos S/N y Escape.
  if($('rest-warning')?.open||$('rest-screen')?.open||$('simulation-dialog')?.open)return;
  const action=shortcutAction(event,'schedule',view);
  if(!action)return;
  event.preventDefault();
  if(action==='day-view'||action==='week-view'){$(action).click();return;}
  if(action==='rest'){$('rest-button').click();return;}
  if(action==='calendar'){document.querySelector('.calendar-link')?.click();return;}
  if(action==='today'){selected=null;view='day';renderSchedule();return;}
  const stamp=selected??state.dayStamp;
  const day=(new Date(stamp).getUTCDay()+6)%7;
  const next=action==='day-prev'?stamp-86400000:action==='day-next'?stamp+86400000:stamp+(Number(action.slice(4))-1-day)*86400000;
  selected=next===state.dayStamp?null:next;view='day';renderSchedule();
});

const simButton=$('simulation-button'),simDialog=$('simulation-dialog');
if(simButton&&simDialog){
  const simSubject=$('simulation-subject'),simSpeed=$('simulation-speed'),simError=$('simulation-error'),simNotice=$('simulation-notice');
  for(const [code,subject] of Object.entries(config.subjects)){
    const option=node('option','',subject.name);option.value=code;simSubject.append(option);
  }
  function updateSimulation(){
    const active=!!simulationClock;
    simButton.textContent=active?'Salir de simulación':'Simulación';
    simButton.setAttribute('aria-pressed',String(active));
    simNotice.hidden=!active;
    simNotice.textContent=active?'SIMULACIÓN · '+simulationClock.speed+'× · Hora ficticia':'';
    selected=null;view='day';lastRender='';tick();
  }
  simButton.addEventListener('click',()=>{
    if(simulationClock){simulationClock=null;updateSimulation();return;}
    simError.hidden=true;simDialog.showModal();
  });
  $('simulation-cancel').addEventListener('click',()=>simDialog.close());
  $('simulation-start').addEventListener('click',()=>{
    const real=new Date(),date=simulationStart(simSubject.value,real);
    if(!date){simError.textContent='No hay franjas disponibles para esta asignatura.';simError.hidden=false;return;}
    simulationClock={realStart:real.getTime(),virtualStart:date.getTime(),speed:simSpeed.value==='60'?60:1};
    simDialog.close();updateSimulation();
  });
  simDialog.addEventListener('close',()=>simButton.focus({preventScroll:true}));
}
// Sin botón de instalación propio: se mantiene la instalación nativa del navegador.
if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('Modo sin conexión no disponible',e)));

tick();setInterval(()=>tick(),1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});
}
