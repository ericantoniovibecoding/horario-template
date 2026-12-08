'use strict';
// Reutiliza dayOff y localParts del motor del horario; no duplica fechas.
function calendarCountdown(todayStamp, selectedStamp, data={}) {
  const day=86400000;
  const keyOf=stamp=>new Date(stamp).toISOString().slice(0,10);
  const key=keyOf(selectedStamp);
  const parse=date=>Date.parse(date+'T00:00:00Z');
  const until=stamp=>Math.round((stamp-todayStamp)/day);
  const label=n=>n===1?'1 día':`${n} días`;
  const single=stamp=>{const n=until(stamp);return n>0?(n===1?'Falta 1 día':`Faltan ${n} días`):'';};
  const range=(first,last)=>{
    const start=until(first),end=until(last);
    if(start>0)return `Empiezan en ${label(start)}`;
    if(end<0)return '';
    if(start===0&&end>0)return 'Empiezan hoy';
    return end===0?'Terminan hoy':`Terminan en ${label(end)}`;
  };
  if((data.sourceStart&&key<data.sourceStart)||(data.sourceEnd&&key>data.sourceEnd)||data.unconfirmedDays?.[key])return '';
  const periods=data.breaks||[];
  const period=periods.find(p=>p.start<=key&&key<=p.end);
  if(period){
    // Solo se agrupa la cuenta atrás; los días sin confirmar siguen sin clasificarse como vacaciones.
    const group=period.countdownGroup?periods.filter(p=>p.countdownGroup===period.countdownGroup):[period];
    const first=Math.min(...group.map(p=>parse(p.start)));
    const last=Math.max(...group.map(p=>parse(p.end)));
    return first===last?single(first):range(first,last);
  }
  const events=[...new Set(data.events?.[key]||[])];
  if(events.length){
    const results=events.map(name=>{
      let first=selectedStamp,last=selectedStamp;
      const matches=stamp=>{
        const date=keyOf(stamp);
        return (!data.sourceStart||date>=data.sourceStart)&&(!data.sourceEnd||date<=data.sourceEnd)&&!data.unconfirmedDays?.[date]&&(data.events?.[date]||[]).includes(name);
      };
      while(matches(first-day))first-=day;
      while(matches(last+day))last+=day;
      return {name,text:first===last?single(selectedStamp):range(first,last)};
    });
    if(results.every(r=>r.text===results[0].text))return results[0].text;
    return results.filter(r=>r.text).map(r=>`${r.name}: ${r.text}`).join('\n');
  }
  return single(selectedStamp);
}

if(typeof module!=='undefined')module.exports={calendarCountdown};
if(typeof document!=='undefined')(function(){
  const $=id=>document.getElementById(id);
  const DAY=86400000;
  const fullDate=new Intl.DateTimeFormat('es-ES',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const monthDate=new Intl.DateTimeFormat('es-ES',{timeZone:'UTC',month:'long',year:'numeric'});
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const today=()=>localParts(new Date()).dayStamp;
  const monthOf=t=>{const d=new Date(t);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),1);};
  const moveMonth=(t,delta)=>{const d=new Date(t);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+delta,1);};
  let lastToday=today(), selected=lastToday, month=monthOf(selected), followToday=true;
  function node(tag,cls,value){
    const el=document.createElement(tag);if(cls)el.className=cls;if(value!==undefined)el.textContent=value;return el;
  }
  function info(t){
    const key=dateKey(t), off=dayOff(t), holiday=SCHOOL_CALENDAR.holidays[key];
    if(SCHOOL_CALENDAR.unconfirmedDays?.[key])return {kind:'pending',name:'',note:'',events:[]};
    const weekday=(new Date(t).getUTCDay()+6)%7;
    const events=SCHOOL_CALENDAR.events?.[key]||[];
    const warning=SCHOOL_CALENDAR.notes?.[key];
    const kind=off?.kind||(!activeDays.includes(weekday)?'weekend':events.length?'event':'normal');
    const name=off?.name||(kind==='weekend'?'Fin de semana':kind==='event'?'Evento académico':'Sin eventos especiales');
    const notes=[kind==='holiday'?'No hay clases.':off?.message,kind==='normal'&&!warning?'Día lectivo habitual.':null,kind==='weekend'?'No hay clases.':null,kind==='event'?'Evento del centro; no implica suspensión de clases.':null,holiday&&holiday!==name?'Festivo: '+holiday:null,warning].filter(Boolean);
    return {kind,name,note:notes.join(' · '),events,warning};
  }
  function renderSelected(animate=false){
    const data=info(selected), content=$('cal-selected-content');
    $('cal-selected-date').textContent=cap(fullDate.format(selected));
    const title=$('cal-selected-info');
    title.textContent=data.name;
    title.hidden=!data.name;
    title.dataset.kind=data.kind;
    const note=$('cal-selected-note');
    note.textContent=data.note;
    note.hidden=!data.note;
    const list=$('cal-selected-events');
    list.replaceChildren(...data.events.map(event=>node('li','',event)));
    list.hidden=!data.events.length;
    renderCountdown();
    if(animate&&content.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      content.getAnimations().forEach(a=>a.cancel());
      content.animate([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'ease-out'});
    }
  }
  function selectDay(t,button){
    selected=t;followToday=t===today();
    for(const day of $('cal-days').querySelectorAll('button'))day.setAttribute('aria-pressed',String(day===button));
    renderSelected(true);
    if(button.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      button.getAnimations().forEach(a=>a.cancel());
      button.animate([{transform:'scale(.94)'},{transform:'scale(1.035)'},{transform:'scale(1)'}],{duration:230,easing:'ease-out'});
    }
  }
  function renderCountdown(){
    const el=$('cal-selected-countdown');
    const text=calendarCountdown(today(),selected,SCHOOL_CALENDAR);
    if(el.textContent!==text)el.textContent=text;
    el.hidden=!text;
  }
  function render(animate=false){
    $('cal-month-label').textContent=cap(monthDate.format(month));
    const first=(new Date(month).getUTCDay()+6)%7;
    const count=Math.round((moveMonth(month,1)-month)/DAY);
    const total=Math.ceil((first+count)/7)*7;
    const grid=$('cal-days'), now=today();grid.replaceChildren();
    for(let i=0;i<total;i++){
      const n=i-first+1;
      if(n<1||n>count){const empty=node('div','calendar-empty');empty.setAttribute('aria-hidden','true');grid.append(empty);continue;}
      const t=month+(n-1)*DAY, data=info(t), button=node('button','calendar-day '+data.kind,String(n));
      button.type='button';
      button.setAttribute('aria-pressed',String(t===selected));
      button.setAttribute('aria-label',[fullDate.format(t),data.name,...data.events].filter(Boolean).join(' · '));
      if(data.events.length)button.classList.add('has-event');
      if(t===now)button.setAttribute('aria-current','date');
      button.addEventListener('click',()=>selectDay(t,button));
      grid.append(button);
    }
    renderSelected(animate);
  }
  function changeMonth(delta){followToday=false;month=moveMonth(month,delta);selected=month;render(true);}
  function syncDate(){
    const now=today();
    if(now!==lastToday){
      const focusWasDay=$('cal-days').contains(document.activeElement);
      lastToday=now;
      if(followToday){selected=now;month=monthOf(now);}
      render();
      if(focusWasDay)$('cal-days').querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
    }else renderCountdown();
  }
  $('cal-prev').addEventListener('click',()=>changeMonth(-1));
  $('cal-next').addEventListener('click',()=>changeMonth(1));
  // Las flechas horizontales mantienen la navegación mensual original.
  document.addEventListener('keydown',event=>{
    const action=shortcutAction(event,'calendar');
    if(!action)return;
    event.preventDefault();
    const focusWasDay=$('cal-days').contains(document.activeElement);
    if(action==='month-prev'||action==='month-next')changeMonth(action==='month-prev'?-1:1);
    else if(action==='today')$('cal-today').click();
    else{
      const offsets={'day-prev':-1,'day-next':1,'week-prev':-7,'week-next':7};
      const next=action==='month-first'?month:action==='month-last'?moveMonth(month,1)-DAY:selected+offsets[action]*DAY;
      selected=next;month=monthOf(next);followToday=next===today();render(true);
    }
    if(focusWasDay)$('cal-days').querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
  });
  $('cal-today').addEventListener('click',()=>{lastToday=today();selected=lastToday;month=monthOf(selected);followToday=true;render(true);});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncDate();});
  if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('Modo sin conexión no disponible',e)));
  render();
  setInterval(syncDate,1000);
})();
