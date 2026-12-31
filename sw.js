// 알림이 오면 화면에 띄움. 아이폰은 받은 알림을 꼭 보여 줘야 해서, 내용을 못 읽어도 띄움
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let n = {}, join = false;
  try { const x = e.data.json(); n = x.notification || {}; join = !!x.data && x.data.go === "join"; } catch { }   // join: 관리 앱의 가입 신청 알림
  e.waitUntil(self.registration.showNotification(n.title || "태양메모", { body: n.body || "새 알림이 있어요.", icon: join ? "admin-icon-192.png" : "icon-192.png", data: { join } }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const join = !!(e.notification.data && e.notification.data.join);
  // 이 파일은 태양메모와 관리 페이지가 같이 씀. 알림에 맞는 쪽만 앞으로 가져옴
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => {
    const w = l.find(c => new URL(c.url).pathname.endsWith("/admin.html") === join);
    if (!w) return self.clients.openWindow(join ? "admin.html" : "./");
    if (join) w.postMessage("join");
    return w.focus();
  }));
});
