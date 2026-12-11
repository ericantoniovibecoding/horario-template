'use strict';
document.querySelectorAll('button[data-copy]').forEach(button => {
  const promptText = document.getElementById(button.dataset.copy);
  const status = button.parentElement.querySelector('[role="status"]');
  if (!promptText || !status) return;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(promptText.textContent);
      button.textContent = 'Copiado';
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
  let delay = 100;
  let last = null;
  for (const target of targets) {
    const original = target.textContent;
    const fragment = document.createDocumentFragment();
    for (const char of original) {
      if (/\s/u.test(char)) { fragment.append(document.createTextNode(char)); continue; }
      const span = document.createElement('span');
      span.className = 'type-character';
      span.textContent = char;
      span.style.setProperty('--type-delay', delay + 'ms');
      fragment.append(span);
      last = span;
      delay += 19;
    }
    target.replaceChildren(fragment);
    delay += 120;
  }
  if (!last) return;
  document.body.classList.add('terminal-playing');
  function finish() {
    document.body.classList.remove('terminal-playing');
    for (const target of targets) target.textContent = target.textContent;
  }
  last.addEventListener('animationend', finish, { once: true });
  // Recuperación si la animación se cancela o no se reproduce.
  setTimeout(finish, delay + 250);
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
