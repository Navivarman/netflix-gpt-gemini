import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCw5uovs8RqCP3-w2sScTRa_lZUJ-gifwU",
  authDomain: "netflix-gpt-45522.firebaseapp.com",
  projectId: "netflix-gpt-45522",
  storageBucket: "netflix-gpt-45522.firebasestorage.app",
  messagingSenderId: "91252244300",
  appId: "1:91252244300:web:f1b52faa899abaf74c19e9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
