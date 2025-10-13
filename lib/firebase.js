// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBMB8SgHPpx2LYlDAgd9pUwMag2s_jhrug",
  authDomain: "aanganmitra.firebaseapp.com",
  projectId: "aanganmitra",
  storageBucket: "aanganmitra.firebasestorage.app",
  messagingSenderId: "717262859399",
  appId: "1:717262859399:web:10292de8e40921e40b9c22"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export Firestore and Storage
export const db = getFirestore(app);
export const storage = getStorage(app);