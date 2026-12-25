importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDKWorker.js");
// This worker takes over /caseboard/ once reminders are on, so it needs the hub's offline copy too.
try { importScripts("/sw.js"); } catch (e) { /* push still works without it */ }
