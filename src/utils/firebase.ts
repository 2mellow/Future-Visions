// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCHM1Kmbpia2UPBULM2KHY-3jPFSRjjOj0",
  authDomain: "gymaionline.firebaseapp.com",
  projectId: "gymaionline",
  storageBucket: "gymaionline.firebasestorage.app",
  messagingSenderId: "892776797709",
  appId: "1:892776797709:web:038c55654e9360fad46744",
  measurementId: "G-TBRPP92GPS"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);