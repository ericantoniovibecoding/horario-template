'use strict';
function resolveZone(configured='auto',stored=null,detected='UTC'){
 const valid=z=>{try{if(typeof z!=='string'||!z||z==='auto')return false;new Intl.DateTimeFormat('en',{timeZone:z});return true;}catch{return false;}};
 if(valid(stored))return stored;
 if(stored!=='auto'&&valid(configured))return configured;
 return valid(detected)?detected:'UTC';
}
function zoneChoices(zone){
 let all=[];try{all=Intl.supportedValuesOf('timeZone')}catch{}
 return [...new Set([zone,'UTC','Atlantic/Canary','Europe/Madrid','Europe/London','America/Mexico_City','America/New_York','America/Argentina/Buenos_Aires','Asia/Tokyo','Asia/Kolkata','Australia/Sydney',...all])].filter(Boolean).sort((a,b)=>a.localeCompare(b));
}
function readZonePreference(){try{return localStorage.getItem('horario-template-zone')}catch{return null}}
const detectedZone=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
const selectedZone=resolveZone(typeof SCHEDULE!=='undefined'?SCHEDULE.timezone:'auto',readZonePreference(),detectedZone);
if(typeof module!=='undefined')module.exports={resolveZone,zoneChoices};
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>{
 const select=document.getElementById('timezone-select');if(!select)return;
 const preference=readZonePreference(),auto=document.createElement('option');
 auto.value='auto';auto.textContent='Automática · '+detectedZone;select.append(auto);
 for(const zone of zoneChoices(selectedZone)){const option=document.createElement('option');option.value=zone;option.textContent=zone.replaceAll('_',' ');select.append(option);}
 select.value=(preference==='auto'||(!preference&&selectedZone===detectedZone))?'auto':selectedZone;
 select.addEventListener('change',()=>{try{localStorage.setItem('horario-template-zone',select.value);location.reload();}catch{select.value=preference||'auto';alert('No se puede guardar la zona horaria en este navegador.');}});
 window.addEventListener('storage',e=>{if(e.key==='horario-template-zone')location.reload();});
});
