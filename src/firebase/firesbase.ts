// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBgbt-HSy7NYgXxhtB3HAlkiWVxX9nPK1c",
  authDomain: "adminbilling-de03c.firebaseapp.com",
  projectId: "adminbilling-de03c",
  storageBucket: "adminbilling-de03c.firebasestorage.app",
  messagingSenderId: "465097835398",
  appId: "1:465097835398:web:6b5a7e73864bf9dd9b6207",
  measurementId: "G-VK0ZLS8B38"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth=getAuth(app);
export const db=getFirestore(app);
export const storage= getStorage(app)