import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB3iaEInZjFmktYPcFsWeuSSF_rNxWqFp4",
  authDomain: "city-abe7d.firebaseapp.com",
  projectId: "city-abe7d",
  storageBucket: "city-abe7d.firebasestorage.app",
  messagingSenderId: "733426452637",
  appId: "1:733426452637:web:9a92969ce80f42b4812c74"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;