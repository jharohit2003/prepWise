/// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDPQmVqivIXZ4zp1qzrEDiQiYGnt_n9Gx0",
  authDomain: "webapp-41e2f.firebaseapp.com",
  projectId: "webapp-41e2f",
  storageBucket: "webapp-41e2f.firebasestorage.app",
  messagingSenderId: "695826939622",
  appId: "1:695826939622:web:32b31d095bfedda48cc527",
  measurementId: "G-1Z2LL1R5FF"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);