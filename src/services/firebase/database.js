import { db } from './config';
import { 
  collection, 
  addDoc, 
  serverTimestamp, 
  query, 
  where, 
  getDocs, 
  orderBy, 
  limit,
  doc, 
  updateDoc, 
  increment, 
  getDoc, 
  setDoc 
} from 'firebase/firestore';

// 1. Hàm lưu kết quả thi (Cập nhật: đã thêm displayName vào tham số)
export const saveQuizResult = async (userId, displayName, score, totalQuestions, difficulty) => {
  try {
    await addDoc(collection(db, 'quiz_results'), {
      userId: userId,
      displayName: displayName || "Người bí ẩn",
      score: Number(score),
      totalQuestions: Number(totalQuestions),
      difficulty: difficulty,
      percentage: (Number(score) / Number(totalQuestions)) * 100,
      createdAt: serverTimestamp(),
    });
    console.log("Đã lưu danh vào sổ sách!");
  } catch (error) {
    console.error("Lỗi ghi sổ: ", error);
  }
};

// 2. Hàm lấy lịch sử thi gần nhất
export const getUserHistory = async (userId) => {
  try {
    const q = query(
      collection(db, 'quiz_results'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(10)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Lỗi đọc sổ:", error);
    return [];
  }
};

// 3. Hàm lấy Top 10 Sĩ phu
export const getGlobalLeaderboard = async () => {
  try {
    const q = query(
      collection(db, 'quiz_results'),
      orderBy('score', 'desc'),
      orderBy('createdAt', 'asc'),
      limit(10)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Tuyển sinh thất bại:", error);
    return [];
  }
};

// 4. Hàm lấy thành tích cao nhất theo chương (Dùng cho Vườn Tâm Thức)
export const getBestScoreByChapter = async (userId, chapterName) => {
  if (!userId || !chapterName) return null;
  try {
    const q = query(
      collection(db, 'quiz_results'),
      where('userId', '==', userId),
      where('difficulty', '==', chapterName),
      orderBy('score', 'desc'),
      limit(1)
    );
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      return querySnapshot.docs[0].data();
    }
    return null;
  } catch (error) {
    console.error("Lỗi lấy thành tích chương:", error);
    return null;
  }
};

// 5. Hàm cập nhật Linh Thạch (EXP) - Cốt lõi của hệ thống 9 Level
export const updatePlayerExp = async (uid, amount, displayName) => {
  try {
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await setDoc(userRef, { 
        exp: amount,
        totalMatches: 1,
        displayName: displayName || "Đạo Hữu Mới",
        updatedAt: serverTimestamp()
      });
    } else {
      await updateDoc(userRef, {
        exp: increment(amount),
        updatedAt: serverTimestamp()
      });
    }
    return true;
  } catch (error) {
    console.error("Linh khí bị nghẽn khi cập nhật tu vi:", error);
    return false;
  }
};