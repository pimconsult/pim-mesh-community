// SPDX-License-Identifier: MIT
'use strict';
(() => {
  const button = document.querySelector('#build-uf2');
  const message = document.querySelector('#progress');
  const save = document.querySelector('#save-uf2');
  let fileUrl;
  function show(text) { message.textContent = text; }
  async function read(name) {
    const url = name.startsWith('https://') ? name : 'uf2/' + name;
    const controller = new AbortController();
    const clock = setTimeout(() => controller.abort(), 45000);
    try {
      const response = await fetch(url, {signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});
      if (!response.ok) throw Error('HTTP ' + response.status);
      return new Uint8Array(await response.arrayBuffer());
    } finally { clearTimeout(clock); }
  }
  if (!globalThis.crypto?.subtle || typeof RC6Link === 'undefined') {
    show('Ce navigateur ne permet pas la vérification. Ouvrez cette page en HTTPS dans un navigateur récent ou utilisez le kit source.');
    return;
  }
  button.disabled = false;
  button.addEventListener('click', async () => {
    button.disabled = true;
    save.hidden = true;
    if (fileUrl) URL.revokeObjectURL(fileUrl);
    show('Vérification des composants PIM et Adafruit…');
    try {
      const bytes = await RC6Link.create(read,show);
      fileUrl = URL.createObjectURL(new Blob([bytes], {type:'application/octet-stream'}));
      save.href = fileUrl;
      save.download = RC6Link.filename;
      save.hidden = false;
      show('Fichier vérifié. Si le téléchargement ne démarre pas, utilisez le lien ci-dessous.');
      save.click();
    } catch (e) {
      show(e.message.includes('intégrité') ?
        'Empreinte incorrecte. Le téléchargement est bloqué. Actualisez la page avant de réessayer.' :
        'Un composant est indisponible. Vérifiez la connexion à GitHub et réessayez, ou utilisez le kit source.');
    } finally { button.disabled = false; }
  });
})();
