import { getApp, getApps, initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getFirestore, initializeFirestore } from "firebase/firestore";

// --- AUTHENTICATION IMPORTS FOR REACT NATIVE ---
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyCxSBa3szWJQq4XTljacDXNyV_fEcW5Ui4",
  authDomain: "d-roid-technologies.firebaseapp.com",
  projectId: "d-roid-technologies",
  storageBucket: "d-roid-technologies.firebasestorage.app",
  messagingSenderId: "1097060758359",
  appId: "1:1097060758359:web:c55593be543e1a68260412",
  measurementId: "G-P85PQM3KWH",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

const createDb = () => {
  try {
    return initializeFirestore(app, {
      experimentalForceLongPolling: true,
      ignoreUndefinedProperties: true,
    });
  } catch {
    return getFirestore(app);
  }
};

const createAuth = () => {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(ReactNativeAsyncStorage),
    });
  } catch {
    return getAuth(app);
  }
};

const db = createDb();
const storage = getStorage(app);
const auth = createAuth();

export { storage, auth, db, app };