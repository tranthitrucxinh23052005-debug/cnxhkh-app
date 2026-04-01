import {
  doc,
  setDoc,
  getDoc,
  addDoc,
  collection,
  getDocs,
  query,
  orderBy,
  limit,
} from "firebase/firestore";
import { db } from "./config";

// USERS
export const createUserProfile = async (user) => {
  await setDoc(doc(db, "users", user.uid), {
    name: user.email,
    avatar: "",
    rank: "Luyện Khí Kỳ",
    score: 0,
    progress: {},
  });
};

export const getUserProfile = async (uid) => {
  const docRef = doc(db, "users", uid);
  const snapshot = await getDoc(docRef);
  return snapshot.data();
};

// QUESTIONS RANDOM
export const getRandomQuestions = async (limitCount = 10) => {
  const q = query(collection(db, "questions"), limit(limitCount));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// LEADERBOARD
export const getLeaderboard = async () => {
  const q = query(collection(db, "users"), orderBy("score", "desc"), limit(10));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => doc.data());
};