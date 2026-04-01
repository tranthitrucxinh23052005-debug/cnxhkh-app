import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Gọi các "chìa khóa" từ file .env
const firebaseConfig = {

  apiKey: "AIzaSyCH35_cxWtv2s1MDPBxaiuMDjJICtrOWsA",

  authDomain: "cnxhkh-app.firebaseapp.com",

  projectId: "cnxhkh-app",

  storageBucket: "cnxhkh-app.firebasestorage.app",

  messagingSenderId: "701458366037",

  appId: "1:701458366037:web:2902f3773cf773819e5edc"

};


// Khởi tạo ứng dụng
const app = initializeApp(firebaseConfig);

// Xuất các dịch vụ ra để xài ở mọi nơi trong dự án
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);