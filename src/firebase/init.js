import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCuOTHz7u_yYRPSrzO5YmeHU-NAA0z30ak",
  authDomain: "nomonash-library-tengouyang.firebaseapp.com",
  projectId: "nomonash-library-tengouyang",
  storageBucket: "nomonash-library-tengouyang.firebasestorage.app",
  messagingSenderId: "1042211020187",
  appId: "1:1042211020187:web:65314c1c5e278db2d4953e"
};

initializeApp(firebaseConfig);

const db = getFirestore();

export default db;