import { initializeApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";

// Configuração única do seu projeto Firebase (retirada do seu console)
const firebaseConfig = {
  apiKey: "AIzaSyC2Kcpjg-mOMGCuPqzxH_whBCHBVEAQLbs",
  authDomain: "aula3atividade4.firebaseapp.com",
  projectId: "aula3atividade4",
  storageBucket: "aula3atividade4.firebasestorage.app",
  messagingSenderId: "964511216103",
  appId: "1:964511216103:web:377b1a6051d8aceb9d4d42",
  measurementId: "G-JSHKVVXZ04"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Inicializa e exporta os serviços com tipagem para usar no restante do projeto
export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);