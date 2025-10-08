// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC0Bbzg_HtXvU3WpOyfht7QlmuWb11py-Y",
  authDomain: "greencycle0705.firebaseapp.com",
  projectId: "greencycle0705",
  storageBucket: "greencycle0705.firebasestorage.app",
  messagingSenderId: "557131469433",
  appId: "1:557131469433:web:d810e08428ca307500baa8",
  measurementId: "G-VT79WHW2RE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);       
export default app;