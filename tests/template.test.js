'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {resolveZone}=require('../src/timezone.js');
const {stateAt,shortcutAction}=require('../src/app.js');
assert.equal(resolveZone('auto','auto','Asia/Tokyo'),'Asia/Tokyo');
assert.equal(resolveZone('auto','UTC','Asia/Tokyo'),'UTC');
assert.equal(resolveZone('auto','invalid','invalid'),'UTC');
assert.equal(shortcutAction({key:'ArrowRight'},'calendar'),'month-next');
assert.equal(stateAt(new Date('2026-12-25T12:00:00Z')).mode,'vacation');
const root=path.join(__dirname,'..');
const landing=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.ok(landing.includes('descargas/horario-personal.zip'));
assert.ok(landing.includes('download="horario-personal.zip"'));
assert.ok(landing.includes('Puedes modificar el código a tu gusto con'));
assert.ok(fs.existsSync(path.join(root,'descargas/horario-personal.zip')));
assert.ok(fs.existsSync(path.join(root,'LICENSE')));
assert.ok(!fs.existsSync(path.join(root,'docs')));
assert.ok(!/docs\/|tutorial-reader|docs-page/.test(fs.readFileSync(path.join(root,'sw.js'),'utf8')));
for (const image of ['assets/previews/horario.png','assets/previews/calendario.png']) {
  assert.ok(landing.includes('src="'+image+'"'));
  assert.ok(fs.existsSync(path.join(root,image)));
  assert.ok(fs.readFileSync(path.join(root,'sw.js'),'utf8').includes('./'+image));
}
assert.ok(landing.includes('href="demo.html"'));
assert.ok(landing.includes('href="calendar.html"'));
console.log('Comprobaciones de plantilla superadas.');
