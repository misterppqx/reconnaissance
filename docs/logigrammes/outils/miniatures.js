/* Régénère les miniatures des écrans utilisés par les logigrammes.
   Usage, depuis la racine du dépôt : node docs/logigrammes/outils/miniatures.js
   Nécessite Playwright (npm i playwright). Les écrans viennent de docs/figma-urls.csv ;
   seuls ceux qui apparaissent dans docs/logigrammes/donnees.js sont capturés. */
const {chromium} = require('playwright');
const fs = require('fs'), path = require('path');
const racine = path.resolve(__dirname, '../../..');
global.window = {};
require(path.join(racine, 'docs/logigrammes/donnees.js'));
const utiles = new Set();
window.LOGIGRAMMES.forEach(c => c.noeuds.forEach(n => n.type === 'ecran' && utiles.add(n.route.split('?')[0])));
const lignes = fs.readFileSync(path.join(racine, 'docs/figma-urls.csv'), 'utf8').trim().split('\n').slice(1);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 1280, height: 800}, deviceScaleFactor: 0.25});
  for (const l of lignes) {
    const hash = l.split(',').pop().split('/reconnaissance/')[1];
    const id = hash.slice(1).split('?')[0];
    if (!utiles.has(id) || hash.includes('etat=')) continue;
    await p.goto('file://' + path.join(racine, 'index.html') + hash);
    await p.reload();
    await p.waitForTimeout(400);
    await p.screenshot({path: path.join(racine, 'docs/logigrammes/miniatures', id + '.jpg'), type: 'jpeg', quality: 70});
    console.log(id);
  }
  /* Vues d'un même écran avec une miniature propre (champ mini). */
  for (const c of window.LOGIGRAMMES) for (const n of c.noeuds) if (n.mini) {
    await p.goto('file://' + path.join(racine, 'index.html') + '#' + n.route + '&capture=1');
    await p.reload();
    await p.waitForTimeout(400);
    await p.screenshot({path: path.join(racine, 'docs/logigrammes/miniatures', n.mini + '.jpg'), type: 'jpeg', quality: 70});
    console.log(n.mini);
  }
  await b.close();
})();
