import 'bootstrap/dist/css/bootstrap.min.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'


const app = createApp(App)
app.use(PrimeVue, { theme: { preset: Aura } })
app.use(router)

app.mount('#app')

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCuOTHz7u_yYRPSrzO5YmeHU-NAA0z30ak",
  authDomain: "nomonash-library-tengouyang.firebaseapp.com",
  projectId: "nomonash-library-tengouyang",
  storageBucket: "nomonash-library-tengouyang.firebasestorage.app",
  messagingSenderId: "1042211020187",
  appId: "1:1042211020187:web:65314c1c5e278db2d4953e"
};

// Initialize Firebase
initializeApp(firebaseConfig);
