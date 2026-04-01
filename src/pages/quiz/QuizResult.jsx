import { useLocation, useNavigate } from "react-router-dom";
import { saveResult } from "../../services/firebase/quiz";
import { useEffect } from "react";
import { auth } from "../../services/firebase/config";
import { motion } from "framer-motion";
import { Sun, CloudRain, RotateCcw, Home } from "lucide-react";

export default function QuizResult() {
  const { state } = useLocation();
  const navigate = useNavigate();
  
  if (!state || !state.questions) {
    return (
      <div className="min-h-screen bg-immortal-sky flex items-center justify-center">
        <button 
          onClick={() => navigate('/')} 
          className="text-zen-teal font-bold uppercase tracking-widest border-2 border-zen-teal px-8 py-3 rounded-2xl hover:bg-white transition-all"
        >
          Quay về Vườn Tâm Thức
        </button>
      </div>
    );
  }

  const { questions, answers } = state;
  let score = 0;

  questions.forEach((q) => {
    if (answers[q.id] === q.correctAnswer) score++;
  });

  const percentage = Math.round((score / questions.length) * 100);

  useEffect(() => {
    const recordResult = async () => {
      try {
        await saveResult({
          userId: auth.currentUser.uid,
          score,
          total: questions.length,
          percentage,
          createdAt: new Date(),
        });
      } catch (error) {
        console.error("Lỗi ghi nhận tu vi:", error);
      }
    };
    recordResult();
  }, []);

  return (
    <div className="min-h-screen bg-immortal-sky flex items-center justify-center p-6 font-serif text-immortal-text">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full bg-white/80 backdrop-blur-md border-t-8 border-immortal-peach p-10 shadow-immortal-glow rounded-3xl text-center"
      >
        {/* Biểu tượng trạng thái nhẹ nhàng */}
        <div className="mb-8 flex justify-center">
          {percentage >= 80 ? (
            <div className="p-6 bg-immortal-gold rounded-full text-zen-teal shadow-md animate-pulse">
              <Sun size={64} />
            </div>
          ) : (
            <div className="p-6 bg-immortal-sky rounded-full text-immortal-text/40 shadow-inner">
              <CloudRain size={64} />
            </div>
          )}
        </div>

        <h1 className="text-3xl font-bold text-immortal-text tracking-tight mb-2">
          KẾT QUẢ CHIÊM NGHIỆM
        </h1>
        <p className="text-immortal-text/50 text-xs font-medium uppercase tracking-[0.2em] mb-10">
          Tu vi của bạn đã được ghi lại trong Ký Ức Tiên Cảnh
        </p>

        <div className="relative inline-block mb-10">
          <div className="text-8xl font-bold text-zen-teal">
            {score}<span className="text-2xl text-immortal-text/30 font-normal">/{questions.length}</span>
          </div>
          <div className="mt-2 text-sm font-bold text-immortal-text opacity-60 uppercase tracking-widest">
            Đạt được: {percentage}%
          </div>
        </div>

        <div className="bg-immortal-mint/50 p-6 mb-10 border border-immortal-border rounded-2xl italic text-sm text-immortal-text/70 leading-relaxed">
          {percentage >= 80 
            ? "Tâm trí bạn sáng suốt tựa ánh ban mai. Hãy tiếp tục phát huy nhé!" 
            : "Đôi khi mây mờ che khuất lối đi, hãy thong thả ôn tập lại để tâm thêm sáng bạn nhé."}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => navigate('/exam-room')} 
            className="flex items-center justify-center gap-2 py-4 bg-zen-teal text-white font-bold rounded-2xl hover:bg-immortal-peach hover:text-immortal-text transition-all shadow-md"
          >
            <RotateCcw size={18} /> Chiêm nghiệm lại
          </button>
          <button 
            onClick={() => navigate('/')} 
            className="flex items-center justify-center gap-2 py-4 bg-white border border-immortal-border text-immortal-text/60 font-bold rounded-2xl hover:border-zen-teal transition-all"
          >
            <Home size={18} /> Về vườn tâm
          </button>
        </div>
      </motion.div>
    </div>
  );
}