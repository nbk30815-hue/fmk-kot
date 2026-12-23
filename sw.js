// ============================================================
// Web Push通知を受信して表示するための Service Worker (sw.js)
// ============================================================

// プッシュ通知を受信したときの処理
self.addEventListener('push', (event) => {
  // サーバーから送られてきたJSONデータを解析（無い場合はデフォルト値を使用）
  let data = {
    title: 'Web Push通知',
    body: '新しいお知らせが届いています。'
  };

  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      // JSON形式でないテキストが送られてきた場合のフォールバック
      data.body = event.data.text();
    }
  }

  // 通知を画面に表示
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      requireInteraction: true,
      vibrate: [200, 100, 200]
    })
  );
});

// 通知をタップ（クリック）したときにアプリを開く・前面に表示する処理
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // すでにアプリが開いている場合はそのタブにフォーカス
      for (const client of clientList) {
        if ('focus' in client) {
          return client.focus();
        }
      }
      // 開いていない場合はトップページを新規で開く
      if (clients.openWindow) {
        return clients.openWindow('./');
      }
    })
  );
});