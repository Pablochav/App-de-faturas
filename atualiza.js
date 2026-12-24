// Até a versão 2.0.0, a tela só trocava na segunda abertura. Se o aparelho tem uma dessas guardada,
// recarrega assim que a nova termina de instalar. Da 2.0.1 em diante, a própria página cuida disso (main.jsx).
const OLD = /\/assets\/(Chart-|index-BNBcn60m)/;
let stuck = false;

self.addEventListener('install', (event) => event.waitUntil((async () => {
  for (const name of await caches.keys()) {
    const saved = await (await caches.open(name)).keys();
    if (saved.some((r) => OLD.test(r.url))) stuck = true;
  }
})()));

self.addEventListener('activate', (event) => event.waitUntil((async () => {
  if (!stuck) return;
  await self.clients.claim();
  const open = await self.clients.matchAll({ type: 'window' });
  // sem esperar a navegação: ela só anda depois que esta ativação termina
  open.forEach((c) => { if (c.navigate) c.navigate(c.url).catch(() => {}); });
})()));
