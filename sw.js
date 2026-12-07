// ホーム画面への追加（インストール）用の最小限のサービスワーカー。データは保存しません。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
