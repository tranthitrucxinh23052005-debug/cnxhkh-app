import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "./config";

// lấy câu hỏi
export const fetchQuestions = async () => {
  const snapshot = await getDocs(collection(db, "questions"));

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// lưu kết quả
export const saveResult = async (data) => {
  await addDoc(collection(db, "quiz_results"), data);
};