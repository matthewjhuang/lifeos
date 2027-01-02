/* Shows reminders that arrive while Life OS is closed. Loaded by the service worker. */
self.addEventListener('push', (e) => {
  let p = {}; try { p = e.data.json() } catch { /* still has to show something */ }
  e.waitUntil(self.registration.showNotification(p.title || 'Life OS', { body: p.body || '', tag: p.id, icon: 'icon-192.png', data: { href: p.href || '/' } }))
})
self.addEventListener('notificationclick', (e) => {
  const href = e.notification.data && e.notification.data.href; if (!href) return
  e.notification.close(); const base = self.registration.scope.replace(/\/$/, ''); const url = base + (href[0] === '/' ? href : '/')
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (all) => {
    const open = all.find((c) => c.url.startsWith(base)); if (!open) return self.clients.openWindow(url)
    open.postMessage({ type: 'open', href }); return open.focus()
  }))
})
