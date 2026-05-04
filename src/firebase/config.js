import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// 🔥 apne firebase console se values daal
const firebaseConfig = {
   apiKey: "AIzaSyDPHKvppn-Ob4PwXYp4At_ApVfRAcdUNsg",
  authDomain: "careercompass-ai-fcb2f.firebaseapp.com",
  projectId: "careercompass-ai-fcb2f",
  storageBucket: "careercompass-ai-fcb2f.firebasestorage.app",
  messagingSenderId: "922848112042",
  appId: "1:922848112042:web:0348290a0b9cc3e8ef8fd3",
  measurementId: "G-4RCLKJGK3S"
};

// initialize app
const app = initializeApp(firebaseConfig);

// 🔥 THIS IS THE IMPORTANT LINE
export const auth = getAuth(app)