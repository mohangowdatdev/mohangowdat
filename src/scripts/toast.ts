let timer: number | undefined;

/** A small, polite toast. One at a time. */
export function toast(message: string, ms = 3600) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('on');
  clearTimeout(timer);
  timer = window.setTimeout(() => el!.classList.remove('on'), ms);
}
