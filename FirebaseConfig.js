import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBSXoKcZYRp6133z2axUXNWL_x3GKfEyog",
  authDomain: "todoapp-cadb9.firebaseapp.com",
  projectId: "todoapp-cadb9",
  storageBucket: "todoapp-cadb9.appspot.com",
  messagingSenderId: "1041616370864",
  appId: "1:1041616370864:web:2ac31207f9197692eb4f75"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);
