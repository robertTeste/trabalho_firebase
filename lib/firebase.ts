import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore"; 

// Sua configuração oficial e corrigida do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyC2Kcpjg-mOMGCuPqzxH_whBcHBVEAQlbs", // Chave 100% correta agora!
  authDomain: "aula3atividade4.firebaseapp.com",
  projectId: "aula3atividade4",
  storageBucket: "aula3atividade4.firebasestorage.app",
  messagingSenderId: "964511216103",
  appId: "1:964511216103:web:377b1a6051d8aceb9d4d42",
  measurementId: "G-JSHKVVXZ04"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Inicializa e exporta os serviços para o seu Login e Cadastro usarem
export const auth = getAuth(app);
export const db = getFirestore(app);