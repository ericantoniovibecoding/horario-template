'use strict';
// Modo reposo: reutiliza el motor del horario y su zona horaria.
function restSnapshot(state, subjects) {
  const idle={weekend:'Fin de semana',after:'Clases terminadas',before:'Antes de clase',gap:'Tiempo libre',free:'Día libre',pending:'Sin datos',holiday:'Día libre',vacation:'Vacaciones'};
  const c=state.current;
  return {clock:state.clock,name:c?subjects[c.code].name:state.off?.name??idle[state.mode]??'Sin clase',
    progress:c?Math.max(0,Math.min(100,state.progress||0)):0,
    start:c?c.start:'',end:c?c.end:'',active:!!c};
}

function initRestSchedule() {
  const $=id=>document.getElementById(id);
  const button=$('rest-button'),warning=$('rest-warning'),screen=$('rest-screen');
  if(!button||!warning||!screen)return;
  const clock=$('rest-clock'),name=$('rest-name'),bar=$('rest-bar'),track=$('rest-track'),start=$('rest-start'),end=$('rest-end');
  let timer=null;
  function refresh(){
    const snapshot=restSnapshot(stateAt(scheduleNow()),config.subjects);
    const simulation=$('rest-simulation');if(simulation)simulation.hidden=!simulationClock;
    clock.textContent=snapshot.clock;
    if(name.textContent!==snapshot.name)name.textContent=snapshot.name;
    bar.style.width=snapshot.progress+'%';
    track.setAttribute('aria-valuenow',String(Math.floor(snapshot.progress)));
    track.setAttribute('aria-label',snapshot.active?'Progreso de la franja actual':'Sin clase en curso');
    start.textContent=snapshot.start;
    end.textContent=snapshot.end;
  }
  function stop(){
    if(timer!==null){clearInterval(timer);timer=null;}
    button.setAttribute('aria-pressed','false');
    document.body.classList.remove('rest-active');
  }
  button.addEventListener('click',()=>{if(!warning.open&&!screen.open)warning.showModal();});
  $('rest-cancel').addEventListener('click',()=>warning.close());
  $('rest-confirm').addEventListener('click',()=>{
    warning.close();
    refresh();
    screen.showModal();
    button.setAttribute('aria-pressed','true');
    document.body.classList.add('rest-active');
    if(timer!==null)clearInterval(timer);
    timer=setInterval(refresh,1000);
  });
  // Atajos de teclado únicamente mientras el aviso está abierto.
  warning.addEventListener('keydown',event=>{
    if(!warning.open||event.repeat||event.isComposing||event.ctrlKey||event.altKey||event.metaKey)return;
    const key=event.key.toLowerCase();
    if(key!=='s'&&key!=='n')return;
    event.preventDefault();
    $(key==='s'?'rest-confirm':'rest-cancel').click();
  });
  $('rest-exit').addEventListener('click',()=>screen.close());
  screen.addEventListener('close',()=>{if(!screen.open){stop();button.focus();}});
  document.addEventListener('visibilitychange',()=>{if(screen.open&&!document.hidden)refresh();});
}

if(typeof module!=='undefined')module.exports={restSnapshot};
if(typeof document!=='undefined')initRestSchedule();
