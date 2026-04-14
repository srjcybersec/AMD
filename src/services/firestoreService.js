import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase.js";

export async function saveOnboardingData(uid, data) {
  const onboardingRef = collection(db, "users", uid, "onboarding");
  return addDoc(onboardingRef, { ...data, createdAt: serverTimestamp() });
}

export async function createMealLog(uid, mealData) {
  const logsRef = collection(db, "users", uid, "mealLogs");
  return addDoc(logsRef, { ...mealData, createdAt: serverTimestamp() });
}

export async function getMealLogsByDate(uid, date) {
  const logsRef = collection(db, "users", uid, "mealLogs");
  const q = query(logsRef, where("date", "==", date));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }));
}

export async function updateMealLog(uid, logId, updates) {
  const ref = doc(db, "users", uid, "mealLogs", logId);
  return updateDoc(ref, updates);
}

export async function deleteMealLog(uid, logId) {
  const ref = doc(db, "users", uid, "mealLogs", logId);
  return deleteDoc(ref);
}
