// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAgqqP_w6WSzfFb_HlW1lLePLkImUbhdng",
  authDomain: "my-chat-87ff2.firebaseapp.com",
  projectId: "my-chat-87ff2",
  storageBucket: "my-chat-87ff2.firebasestorage.app",
  messagingSenderId: "573446941176",
  appId: "1:573446941176:web:710134474d9053561fce0d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Services
const auth = getAuth(app);
const db = getFirestore(app);

// Export
export { auth, db };