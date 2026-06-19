// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCPwy2WXUwL4YF76CbQiWsJMA7VdsUMP-I",
  authDomain: "dragon-news-924f2.firebaseapp.com",
  projectId: "dragon-news-924f2",
  storageBucket: "dragon-news-924f2.firebasestorage.app",
  messagingSenderId: "362449332591",
  appId: "1:362449332591:web:3936ae52e209fd883a609a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)