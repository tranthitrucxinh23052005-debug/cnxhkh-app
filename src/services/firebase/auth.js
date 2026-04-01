import { auth, db } from './config';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  GoogleAuthProvider, 
  signInWithPopup 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

// Hàm tự động ghi danh sĩ tử vào sổ Nam Tào (Firestore)
const saveUserToFirestore = async (user, additionalData = {}) => {
  if (!user) return;
  const userRef = doc(db, 'users', user.uid);
  const snapshot = await getDoc(userRef);

  // Nếu là người mới thì tạo hồ sơ
  if (!snapshot.exists()) {
    const { email, displayName, photoURL } = user;
    try {
      await setDoc(userRef, {
        displayName: displayName || 'Người bí ẩn',
        email,
        photoURL: photoURL || '',
        rank: 'Luyện Khí Kỳ', // Cấp bậc khởi điểm tạch tạch tạch
        totalScore: 0,
        treeProgress: [], // Cây tri thức chờ ngày nở hoa
        createdAt: new Date(),
        ...additionalData
      });
    } catch (error) {
      console.error('Thất bại khi độ thiên kiếp:', error);
    }
  }
};

// Các hàm đăng nhập, đăng ký
export const registerWithEmail = async (email, password, name) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  await saveUserToFirestore(userCredential.user, { displayName: name });
  return userCredential.user;
};

export const loginWithEmail = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

export const loginWithGoogle = async () => {
  const provider = new GoogleAuthProvider();
  const userCredential = await signInWithPopup(auth, provider);
  await saveUserToFirestore(userCredential.user);
  return userCredential.user;
};

export const logout = async () => {
  await signOut(auth);
};