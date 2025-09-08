// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
    apiKey: "AIzaSyD-iKAkOVl1REqgbkNSVhLoWtCgUR1Hne4",
    authDomain: "cursortest-5c90f.firebaseapp.com",
    projectId: "cursortest-5c90f",
    storageBucket: "cursortest-5c90f.firebasestorage.app",
    messagingSenderId: "975377116951",
    appId: "1:975377116951:web:447b72212988df724cd152"
  };

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };

