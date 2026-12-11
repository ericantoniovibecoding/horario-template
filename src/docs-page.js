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
