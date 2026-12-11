'use strict';
document.querySelectorAll('button[data-copy]').forEach(button => {
  const promptText = document.getElementById(button.dataset.copy);
  const status = button.parentElement.querySelector('[role="status"]');
  if (!promptText || !status) return;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(promptText.textContent);
      button.textContent = '[ Copiado ]';
      status.textContent = 'Mensaje copiado.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(promptText);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Selecciona y copia el mensaje manualmente.';
    }
  });
});

// La animación conserva el texto completo y su espacio, incluso sin JavaScript.
function startTerminalIntro() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || location.hash) return;
  const targets = [...document.querySelectorAll('[data-type]')];
  let delay = 70;
  for (const target of targets) {
    const fragment = document.createDocumentFragment();
    for (const char of target.textContent) {
      if (/\s/u.test(char)) { fragment.append(document.createTextNode(char)); continue; }
      const span = document.createElement('span');
      span.className = 'type-character';
      span.textContent = char;
      span.style.setProperty('--type-delay', delay + 'ms');
      fragment.append(span);
      delay += 13;
    }
    target.replaceChildren(fragment);
    delay += 75;
  }
  const output = [...document.querySelectorAll('main section, main footer, .terminal-end')];
  for (const block of output) {
    block.dataset.output = '';
    block.style.setProperty('--output-delay', delay + 'ms');
    delay += 100;
  }
  document.body.classList.add('terminal-playing');
  let finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    document.body.classList.remove('terminal-playing');
    for (const target of targets) target.textContent = target.textContent;
    for (const block of output) {
      delete block.dataset.output;
      block.style.removeProperty('--output-delay');
    }
    document.removeEventListener('keydown', finish);
    document.removeEventListener('pointerdown', finish);
  }
  setTimeout(finish, delay + 30);
  document.addEventListener('keydown', finish, { once: true });
  document.addEventListener('pointerdown', finish, { once: true });
  motion.addEventListener?.('change', event => { if (event.matches) finish(); }, { once: true });
}
startTerminalIntro();

if (location.hash.startsWith('#chatgpt-archivos~') || ['#tutorial','#manual','#chatgpt-github'].includes(location.hash)) {
  history.replaceState(null, '', '#chatgpt-archivos');
  document.getElementById('chatgpt-archivos').scrollIntoView();
}
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  let previous = navigator.serviceWorker.controller, refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    const next = navigator.serviceWorker.controller;
    if (previous && next && previous !== next && !refreshing) { refreshing = true; location.reload(); }
    previous = next;
  });
  navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).then(reg => reg.update()).catch(() => {});
}
