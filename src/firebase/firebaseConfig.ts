
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Configuração do seu projeto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAGINa0D5W7aRATuXTDep00lWPOUJhIUaM",
  authDomain: "lembretmed.firebaseapp.com",
  projectId: "lembretmed",
  storageBucket: "lembretmed.appspot.com",
  messagingSenderId: "902871215410",
  appId: "1:902871215410:web:c62c3b06b19ef97c6d7b2b"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app)
export const auth = getAuth(app);
