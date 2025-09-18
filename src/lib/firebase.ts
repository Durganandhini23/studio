import { initializeApp, getApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: 'studio-5553423543-475ed',
  appId: '1:738744079651:web:22d16f707dc16a7a1f6896',
  storageBucket: 'studio-5553423543-475ed.firebasestorage.app',
  apiKey: 'AIzaSyCkDix0EFtkuG5xYWGmOjwG1R8iEZE7h7Q',
  authDomain: 'studio-5553423543-475ed.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '738744079651',
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { app, db };
