import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {

  apiKey: "AIzaSyC4ZVjAyazOCKIM5m0uF7Xx-5cldAzrqDA",

  authDomain: "ora-21870.firebaseapp.com",

  projectId: "ora-21870",

  storageBucket: "ora-21870.firebasestorage.app",

  messagingSenderId: "767401301114",

  appId: "1:767401301114:web:a46ccd3bb9e6b20e4097c3"

};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

export {

  auth,

  db,

  onAuthStateChanged,

  signInWithEmailAndPassword,

  signOut,

  collection,

  addDoc,

  getDocs,

  deleteDoc,

  doc

};