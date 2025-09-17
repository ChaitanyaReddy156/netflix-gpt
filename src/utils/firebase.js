// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA3xy49WDANEKg_EgN4C4ZgaqggC74qaw8",
  authDomain: "netflixgpt-bda80.firebaseapp.com",
  projectId: "netflixgpt-bda80",
  storageBucket: "netflixgpt-bda80.firebasestorage.app",
  messagingSenderId: "208077251932",
  appId: "1:208077251932:web:477a5e2e4ee463fe548d99",
  measurementId: "G-PRNWP7JDT7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();