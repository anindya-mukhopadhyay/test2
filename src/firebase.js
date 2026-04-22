import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCaKbHHxNw_lRLlMoN96qTIqXRqXNU6Nmw",
  authDomain: "test2-a4147.firebaseapp.com",
  projectId: "test2-a4147",
  storageBucket: "test2-a4147.firebasestorage.app",
  messagingSenderId: "333794880687",
  appId: "1:333794880687:web:5b2434279f3ca30d42b85a",
  measurementId: "G-NSNS4F1SYR"
};

const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
const db = getFirestore(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { db, analytics, auth, googleProvider };
