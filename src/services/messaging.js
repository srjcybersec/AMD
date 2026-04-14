import { getToken, onMessage } from "firebase/messaging";
import { getMessagingInstance } from "./firebase.js";

export async function registerForegroundMessaging(onPayload) {
  const messaging = await getMessagingInstance();
  if (!messaging) return null;

  const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY;
  if (Notification.permission !== "granted") {
    await Notification.requestPermission();
  }

  if (Notification.permission === "granted" && vapidKey) {
    await getToken(messaging, { vapidKey });
  }

  return onMessage(messaging, onPayload);
}
