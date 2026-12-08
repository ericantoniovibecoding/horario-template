'use strict';
const assert=require('node:assert/strict');
const {simulationStart,simulatedDate,stateAt,localParts}=require('../src/app.js');
const schedule=require('../data/schedule.js');
for(const code of Object.keys(schedule.subjects)){
  for(const when of ['2026-12-25T18:00:00Z','2027-08-01T10:00:00Z','2026-08-01T10:00:00Z']){
    const date=simulationStart(code,new Date(when));
    const s=stateAt(date);
    assert.equal(s.current.code,code);
    assert.equal(s.progress,50);
  }
}
assert.equal(simulationStart('INVALID'),null);
assert.equal(simulationStart('__proto__'),null);
const real=new Date('2026-12-08T12:00:00Z');
const start=simulationStart('MAT',real);
const clock={realStart:real.getTime(),virtualStart:start.getTime(),speed:60};
assert.equal(simulatedDate(clock,new Date(real.getTime()+1000)).getTime(),start.getTime()+60000);
assert.equal(simulatedDate(clock,new Date(real.getTime()-1000)).getTime(),start.getTime());
assert.equal(simulatedDate(null,real),real);
assert.equal(stateAt(simulatedDate(clock,real)).current.code,'MAT');
assert.equal(stateAt(simulatedDate(clock,new Date(real.getTime()+1000))).remaining,stateAt(start).remaining-60);
assert.equal(stateAt(simulatedDate(clock,new Date(real.getTime()+30*1000))).current.code=== 'MAT',false);
console.log('56 comprobaciones de simulación superadas.');