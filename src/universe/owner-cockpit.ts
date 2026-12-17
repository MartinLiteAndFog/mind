import { tr } from '../core/i18n.ts';

export function installOwnerCockpit(go: (id: string) => void, refresh: () => void) {
  const entry = document.createElement('button');
  entry.type = 'button';
  entry.id = 'owner-cockpit-entry';
  entry.hidden = true;
  entry.textContent = tr('Cockpit', 'Cockpit');
  entry.setAttribute('aria-haspopup', 'dialog');
  document.getElementById('offline')!.before(entry);

  const dialog = document.createElement('dialog');
  dialog.id = 'owner-cockpit';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'owner-cockpit-close';
  close.textContent = tr('Schließen', 'Close');
  close.autofocus = true;
  const status = document.createElement('div');
  status.className = 'owner-cockpit-status';
  const message = document.createElement('p');
  message.setAttribute('role', 'status');
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.textContent = tr('Erneut versuchen', 'Try again');
  status.append(message, retry);
  const frame = document.createElement('iframe');
  frame.hidden = true;
  dialog.append(frame, status, close);
  document.body.append(dialog);

  let ready = false;
  const COCKPIT = '/?cockpit=universe';
  let src = COCKPIT;
  let timer = 0;
  function failed() {
    window.clearTimeout(timer);
    ready = false;
    frame.hidden = true;
    status.hidden = false;
    message.textContent = tr('Das Cockpit konnte nicht geladen werden.', 'The cockpit could not load.');
    retry.hidden = false;
  }
  function load() {
    window.clearTimeout(timer);
    status.hidden = false;
    retry.hidden = true;
    message.textContent = tr('Cockpit wird geladen …', 'Loading the cockpit …');
    frame.src = src;
    timer = window.setTimeout(failed, 12000);
  }
  function show() {
    if (dialog.open) return;
    if (src !== COCKPIT) { src = COCKPIT; ready = false; }
    dialog.showModal();
    if (!ready) load();
  }
  /** one node's full card from the map (OK, chat, details), in the same dialog */
  function showNode(id: string, title?: string, open?: { file?: string; files?: boolean }) {
    if (dialog.open) dialog.close();
    src = COCKPIT + '&node=' + encodeURIComponent(id) + (open?.file ? '&file=' + encodeURIComponent(open.file) : open?.files ? '&files=1' : ''); ready = false;
    if (title) { dialog.setAttribute('aria-label', title); frame.title = title; }
    dialog.showModal();
    load();
  }

  entry.onclick = show;
  close.onclick = () => dialog.close();
  retry.onclick = load;
  let backdropDown = false;
  dialog.addEventListener('pointerdown', (event) => {
    backdropDown = event.target === dialog;
  });
  dialog.addEventListener('click', (event) => {
    if (backdropDown && event.target === dialog) dialog.close();
    backdropDown = false;
  });
  dialog.addEventListener('close', () => {
    window.clearTimeout(timer);
    entry.focus({ preventScroll: true });
    refresh();
  });
  window.addEventListener('keydown', (event) => {
    if (!dialog.open || event.key !== 'Escape') return;
    event.preventDefault();
    event.stopImmediatePropagation();
    dialog.close();
  }, true);

  window.addEventListener('message', (event: MessageEvent) => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
    const data = event.data as { source?: string; action?: string; id?: unknown } | null;
    if (data?.source !== 'mind-owner-cockpit') return;
    if (data.action === 'ready') {
      window.clearTimeout(timer);
      ready = true;
      frame.hidden = false;
      status.hidden = true;
    } else if (data.action === 'error') {
      failed();
    } else if (dialog.open && data.action === 'close') {
      dialog.close();
    } else if (dialog.open && data.action === 'fly' && typeof data.id === 'string') {
      dialog.close();
      go(data.id);
    }
  });

  return {
    show,
    showNode,
    get open() { return dialog.open; },
    setOwner(title?: string) {
      entry.hidden = !title;
      const label = title ? `${title} · Cockpit` : 'Cockpit';
      entry.title = label;
      dialog.setAttribute('aria-label', label);
      frame.title = label;
    },
  };
}
