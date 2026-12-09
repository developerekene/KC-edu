import { getApp, getApps, initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getFirestore, initializeFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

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
      experimentalLongPollingOptions: { timeoutSeconds: 15 },
      ignoreUndefinedProperties: true,
    });
  } catch {
    return getFirestore(app);
  }
};

const db = createDb();
const storage = getStorage(app);
const auth = getAuth(app);

export { storage, auth, db, app };
