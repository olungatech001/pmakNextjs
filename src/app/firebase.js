// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCri7FY1oTYG3wAlRi61gb1XcTHk0tG4hc",
  authDomain: "pmak-f443f.firebaseapp.com",
  projectId: "pmak-f443f",
  storageBucket: "pmak-f443f.firebasestorage.app",
  messagingSenderId: "55984170803",
  appId: "1:55984170803:web:a8cfdfd4caa802ec494046"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc };
