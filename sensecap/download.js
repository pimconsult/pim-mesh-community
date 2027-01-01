// SPDX-License-Identifier: MIT
'use strict';
(() => {
  const button = document.querySelector('#build-uf2');
  const message = document.querySelector('#progress');
  const save = document.querySelector('#save-uf2');
  const labels = message.dataset;
  let fileUrl;
  function show(text) { message.textContent = text; }
  async function read(name) {
    const url = name.startsWith('https://') ? name : button.dataset.files + name;
    const controller = new AbortController();
    const clock = setTimeout(() => controller.abort(), 45000);
    try {
      const response = await fetch(url, {signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});
      if (!response.ok) throw Error('HTTP ' + response.status);
      return new Uint8Array(await response.arrayBuffer());
    } finally { clearTimeout(clock); }
  }
  if (!globalThis.crypto?.subtle || typeof RC6Link === 'undefined') {
    show(labels.unsupported);
    return;
  }
  button.disabled = false;
  button.addEventListener('click', async () => {
    button.disabled = true;
    save.hidden = true;
    if (fileUrl) URL.revokeObjectURL(fileUrl);
    show(labels.checking);
    try {
      const bytes = await RC6Link.create(read, () => show(labels.building));
      fileUrl = URL.createObjectURL(new Blob([bytes], {type:'application/octet-stream'}));
      save.href = fileUrl;
      save.download = RC6Link.filename;
      save.hidden = false;
      show(labels.ready);
      save.click();
    } catch (e) {
      show(e.message.includes('intégrité') ?
        labels.invalid :
        labels.unavailable);
    } finally { button.disabled = false; }
  });
})();
