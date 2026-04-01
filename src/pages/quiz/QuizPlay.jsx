import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Flower2, RotateCcw, Leaf } from 'lucide-react';
import { saveQuizResult } from '../../services/firebase/database';
import useAuthStore from '../../store/useAuthStore';

// Kho dữ liệu chiêm nghiệm (Những đóa hoa tri thức)
const mockQuestions = [
  {
    id: 1,
    question: "Tác phẩm nào đánh dấu sự ra đời của chủ nghĩa xã hội khoa học?",
    options: ["Tuyên ngôn của Đảng Cộng sản", "Hệ tư tưởng Đức", "Tình cảnh giai cấp công nhân Anh", "Bản thảo kinh tế - triết học 1844"],
    correctAnswer: 0
  },
  {
    id: 2,
    question: "Ai là người có công vĩ đại nhất biến chủ nghĩa xã hội từ không tưởng thành khoa học?",
    options: ["V.I.Lênin", "C.Mác và Ph.Ăngghen", "Hồ Chí Minh", "Xanh Ximông"],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "Giai cấp nào là lực lượng nòng cốt để xây dựng chủ nghĩa xã hội?",
    options: ["Giai cấp nông dân", "Tầng lớp trí thức", "Giai cấp công nhân", "Tầng lớp doanh nhân"],
    correctAnswer: 2
  }
];

const QuizPlay = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  // Trong PvPRoom.jsx hoặc QuizPlay.jsx
const handleWinMatch = async () => {
  const winExp = 500; // Thắng nhận 500 Linh Thạch
  const success = await updatePlayerExp(user.uid, winExp);
  
  if (success) {
    // Hiển thị thông báo chúc mừng đột phá
    alert(`Chúc mừng TS đã nhận được ${winExp} Linh Thạch!`);
  }
};

  const handleAnswerClick = (index) => {
    setSelectedAnswer(index);
  };

  const handleNextQuestion = async () => {
    const finalScore = selectedAnswer === mockQuestions[currentQuestion].correctAnswer ? score + 1 : score;
    
    if (currentQuestion + 1 < mockQuestions.length) {
      setScore(finalScore);
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setScore(finalScore);
      // Lưu lại dấu ấn tu vi của bạn
      await saveQuizResult(user.uid, user.displayName, finalScore, mockQuestions.length, 'Tiên Cảnh'); 
      setShowResult(true);
    }
  };

  // Màn hình Kết Quả Chiêm Nghiệm
  if (showResult) {
    return (
      <div className="max-w-2xl mx-auto mt-10 text-center font-serif text-immortal-text">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white/80 backdrop-blur-md p-12 rounded-3xl border-t-8 border-zen-teal shadow-immortal-glow"
        >
          <Flower2 size={64} className="mx-auto text-zen-teal mb-6 animate-pulse" />
          <h2 className="text-4xl font-bold text-immortal-text mb-4">Tu Vi Tấn Tới</h2>
          <p className="text-immortal-text/70 text-lg mb-8 italic">
            Bạn đã hái được: <span className="text-zen-teal font-bold text-4xl">{score} / {mockQuestions.length}</span> đóa hoa tri thức.
          </p>
          
          <div className="flex justify-center gap-6">
            <button 
              onClick={() => window.location.reload()}
              className="flex items-center gap-3 px-10 py-4 bg-immortal-peach text-immortal-text rounded-2xl font-bold hover:bg-zen-teal hover:text-white transition-all shadow-md"
            >
              <RotateCcw size={18} /> Thử Lại
            </button>
            <button 
              onClick={() => navigate('/mindmap')}
              className="flex items-center gap-3 px-10 py-4 bg-white border border-immortal-border text-immortal-text/60 rounded-2xl font-bold hover:border-zen-teal transition-all"
            >
              Về Tiên Cảnh
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const question = mockQuestions[currentQuestion];

  return (
    <div className="max-w-3xl mx-auto mt-6 font-serif text-immortal-text">
      {/* Thanh thong thả tiến độ */}
      <div className="mb-6 flex justify-between items-center text-sm font-medium italic text-immortal-text/60 tracking-wide">
        <span className="flex items-center gap-2"><Leaf size={14}/> Câu hỏi: {currentQuestion + 1} / {mockQuestions.length}</span>
        <span>Tu vi hiện tại: {score}</span>
      </div>
      
      <div className="w-full bg-white/30 rounded-full h-2 mb-10 overflow-hidden shadow-inner">
        <motion.div 
          className="bg-zen-teal h-full" 
          animate={{ width: `${((currentQuestion + 1) / mockQuestions.length) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          className="bg-white/70 backdrop-blur-sm p-10 rounded-3xl border-l-8 border-immortal-peach shadow-immortal-glow"
        >
          <h3 className="text-2xl font-bold text-immortal-text mb-10 leading-relaxed italic border-b border-immortal-border pb-6">
            {question.question}
          </h3>

          <div className="space-y-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerClick(index)}
                className={`w-full text-left p-5 rounded-2xl border-2 font-bold transition-all duration-300 flex items-center gap-4 ${
                  selectedAnswer === index
                    ? 'border-zen-teal bg-immortal-mint text-zen-teal shadow-md transform -translate-y-1'
                    : 'border-immortal-border bg-white/50 text-immortal-text/60 hover:border-immortal-peach'
                }`}
              >
                <span className={`inline-block w-8 h-8 text-center leading-7 rounded-full border font-bold text-xs ${
                  selectedAnswer === index ? 'bg-zen-teal border-zen-teal text-white' : 'border-immortal-border bg-immortal-sky/30 text-immortal-text/40'
                }`}>
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
              </button>
            ))}
          </div>

          <div className="mt-12 flex justify-end">
            <button
              onClick={handleNextQuestion}
              disabled={selectedAnswer === null}
              className={`flex items-center gap-3 px-12 py-4 rounded-2xl font-bold transition-all ${
                selectedAnswer !== null
                  ? 'bg-zen-teal text-white hover:bg-immortal-peach hover:text-immortal-text shadow-lg'
                  : 'bg-immortal-sky/50 text-immortal-text/20 cursor-not-allowed border border-immortal-border'
              }`}
            >
              {currentQuestion === mockQuestions.length - 1 ? 'Gửi bài' : 'Tiếp tục'}
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
      
      <div className="mt-8 text-center text-xs font-medium italic tracking-widest text-immortal-text/30">
        Hít một hơi thật sâu, tâm trí bạn luôn sáng suốt.
      </div>
    </div>
  );
};

export default QuizPlay;