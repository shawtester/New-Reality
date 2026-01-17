import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC08jacV4Bq44-Hp7fKVeWRWaFwd1kGtQs",
  authDomain: "new-reality-84a92.firebaseapp.com",
  projectId: "new-reality-84a92",
  storageBucket: "new-reality-84a92.firebasestorage.app",
  messagingSenderId: "41196594086",
  appId: "1:41196594086:web:31a2b1c8ce45d88cc66567",
};

// 🔹 Prevent re-initialization (Next.js safe)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// 🔹 Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
