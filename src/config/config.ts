// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";



const firebaseConfig = {
  apiKey: "AIzaSyAQ1ciKyPChkXH2g2ADXGgrL_Pig6dNsxw",
  authDomain: "app-03-d41d9.firebaseapp.com",
  databaseURL: "https://app-03-d41d9-default-rtdb.firebaseio.com",
  projectId: "app-03-d41d9",
  storageBucket: "app-03-d41d9.firebasestorage.app",
  messagingSenderId: "570202989372",
  appId: "1:570202989372:web:70b99dbccb28677bd83439"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app)
export const auth = getAuth(app)


