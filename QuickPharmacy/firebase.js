// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCM0BMtCOyBxdIu8gaK9Oyr1TB1T-121Uo",
  authDomain: "quickpharmacypro.firebaseapp.com",
  projectId: "quickpharmacypro",
  storageBucket: "quickpharmacypro.firebasestorage.app",
  messagingSenderId: "270381123217",
  appId: "1:270381123217:web:2882477dcaf640dd3e2130",
  measurementId: "G-14971HG2MP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);