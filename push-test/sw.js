// 알림이 오면 화면에 띄움. 아이폰은 받은 알림을 꼭 보여 줘야 해서, 내용을 못 읽어도 띄움
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let n = {};
  try { n = e.data.json().notification || {}; } catch { }
  e.waitUntil(self.registration.showNotification(n.title || "태양메모", { body: n.body || "새 알림이 있어요.", icon: "../icon-192.png" }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(l => l.length ? l[0].focus() : self.clients.openWindow("./")));
});
