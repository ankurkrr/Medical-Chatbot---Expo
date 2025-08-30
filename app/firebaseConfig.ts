// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBQd4pcuhZCabYY33qAqPbVXHU2RZopImM",
  authDomain: "healthcare-d24ba.firebaseapp.com",
  projectId: "healthcare-d24ba",
  storageBucket: "healthcare-d24ba.firebasestorage.app",
  messagingSenderId: "724117791542",
  appId: "1:724117791542:web:cb10e19cb53e658c2cc997",
  measurementId: "G-VDN87DBH0K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const analytics = getAnalytics(app);

export { db, auth };
export default app;