import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './services/firebase/config';
import useAuthStore from './store/useAuthStore';

// Không gian Tiên Cảnh - Các trang và layout
import Login from './pages/auth/Login';
import MainLayout from './components/layout/MainLayout';
import QuizSetup from './pages/quiz/QuizSetup';
import QuizPlay from './pages/quiz/QuizPlay';
import Dashboard from './pages/dashboard/Dashboard';
import Leaderboard from './pages/quiz/Leaderboard';
import Mindmap from './pages/mindmap/Mindmap';
import ExamSetup from './pages/ExamSetup';
import ExamCore from './components/Exam/ExamCore';
import Flashcard from './pages/flashcards/Flashcard';
import PvPRoom from './pages/pvp/PvPRoom';
import Forum from './pages/forum/Forum';
import KnowledgeTree from './pages/knowledgetree/KnowledgeTree';
import Documents from './pages/documents/Documents'; // 👈 Thêm dòng này

// Import Trình phát nhạc Tiên Cảnh
import BGMPlayer from './components/BGMPlayer';

// Lối vào được bảo vệ bởi linh khí
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const App = () => {
  const { setUser, isLoading, setLoading } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [setUser, setLoading]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-immortal-sky">
        {/* Hiệu ứng xoay nhẹ nhàng như mây bay */}
        <div className="w-12 h-12 border-4 border-zen-teal border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      {/* Giai điệu thanh khiết vang lên khắp mọi nơi */}
      <BGMPlayer />

      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Hành trình tu tiên của bạn bắt đầu từ đây */}
        <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="mindmap" element={<Mindmap />} />
          
          {/* Luyện tâm và trau dồi tu vi */}
          <Route path="quiz" element={<QuizSetup />} />
          <Route path="quiz/play" element={<QuizPlay />} />

          <Route path="flashcards" element={<Flashcard />} />
          <Route path="pvp" element={<PvPRoom />} />
          <Route path="forum" element={<Forum />} />
          <Route path="knowledge-tree" element={<KnowledgeTree />} />

          {/* Đại hội Tiên Võ - Nơi tôn vinh tri thức */}
          <Route path="pvp" element={<Leaderboard />} />
          <Route path="documents" element={<Documents />} />
          
          {/* Đài Khảo Hạch - Thử thách 50 câu */}
          <Route path="exam-setup" element={<ExamSetup />} />
          <Route path="exam-room" element={<ExamCore />} />
        </Route>

        {/* Nếu đi lạc, hãy quay về Vườn Tâm Thức */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

export default App;