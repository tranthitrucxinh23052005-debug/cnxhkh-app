import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Leaf, ChevronRight } from 'lucide-react';
import { questionBank } from '../data/questionBank'; 
import { generateExam } from '../utils/examGenerator'; 

const ExamSetup = () => {
  const [selectedChapters, setSelectedChapters] = useState([1, 2, 3, 4, 5, 6, 7]);
  const navigate = useNavigate();

  const toggleChapter = (ch) => {
    if (selectedChapters.includes(ch)) {
      if (selectedChapters.length > 1) {
        setSelectedChapters(selectedChapters.filter(item => item !== ch));
      }
    } else {
      setSelectedChapters([...selectedChapters, ch]);
    }
  };

  const handleStart = () => {
    const filteredBank = questionBank.filter(q => selectedChapters.includes(q.chapter));
    const finalExam = generateExam(filteredBank, { 
      level1: 20, 
      level2: 15, 
      level3: 10, 
      level4: 5 
    });
    
    // Dạo bước vào Đài Khảo Hạch
    navigate('/exam-room', { state: { questions: finalExam } });
  };
  
  return (
    <div className="min-h-screen bg-immortal-sky p-4 md:p-10 font-serif text-immortal-text">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto bg-white/80 backdrop-blur-md border-t-8 border-zen-teal p-10 shadow-immortal-glow relative overflow-hidden rounded-2xl"
      >
        {/* Họa tiết mây bay nhẹ nhàng */}
        <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none text-zen-teal">
          <Sparkles size={180} />
        </div>

        <header className="mb-12 border-b border-immortal-border pb-8 relative z-10">
          <h2 className="text-4xl font-bold text-zen-teal flex items-center gap-4">
            <Leaf className="text-immortal-peach" size={32} /> ĐÀI KHẢO HẠCH
          </h2>
          <p className="text-immortal-text opacity-70 font-medium mt-4 italic">
            Hãy chọn những chương bạn muốn chiêm nghiệm. Mọi kiến thức đều là một đóa hoa trên con đường đắc đạo.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
          {/* Lựa chọn Chương */}
          <div>
            <label className="block text-zen-teal mb-6 font-bold uppercase tracking-widest text-sm border-l-4 border-immortal-peach pl-3">
              Chương muốn ôn tập (1 - 7):
            </label>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4, 5, 6, 7].map((ch) => (
                <button
                  key={ch}
                  onClick={() => toggleChapter(ch)}
                  className={`py-4 font-bold transition-all duration-300 border-2 rounded-xl text-sm ${
                    selectedChapters.includes(ch) 
                    ? 'bg-zen-teal text-white border-zen-teal shadow-md transform -translate-y-1' 
                    : 'bg-immortal-mint border-immortal-border text-immortal-text hover:border-zen-teal/50'
                  }`}
                >
                  Chương {ch}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-immortal-text opacity-60 mt-4 italic">* Bạn nên chọn tất cả để tâm trí được khai sáng trọn vẹn nhất.</p>
          </div>

          {/* Lời nhắn gửi */}
          <div className="bg-immortal-purple/50 p-6 border border-immortal-border rounded-2xl space-y-4">
            <div className="flex items-center gap-3 text-zen-teal font-bold text-sm uppercase tracking-widest">
              <Sparkles size={18} /> GHI CHÚ TIÊN CẢNH
            </div>
            <ul className="text-[13px] text-immortal-text space-y-3 leading-relaxed opacity-80">
              <li className="flex gap-2"><span>✨</span> Hệ thống sẽ gửi đến bạn 50 câu trắc nghiệm thanh tịnh.</li>
              <li className="flex gap-2"><span>✨</span> Thời gian thong thả trong 45 phút, đừng quá vội vàng.</li>
              <li className="flex gap-2"><span>✨</span> Kết quả sẽ được lưu giữ tại Ký Ức Tiên Cảnh.</li>
              <li className="flex gap-2"><span>✨</span> Hãy giữ tâm thế bình thản nhất khi làm bài bạn nhé.</li>
            </ul>
          </div>
        </div>

        <button 
          onClick={handleStart} 
          className="w-full mt-12 py-5 bg-immortal-peach text-immortal-text font-bold text-lg rounded-2xl hover:bg-zen-teal hover:text-white transition-all shadow-lg active:scale-[0.98] flex justify-center items-center gap-4 border-2 border-transparent hover:border-white"
        >
          BẮT ĐẦU CHIÊM NGHIỆM <ChevronRight size={24} />
        </button>
      </motion.div>

      <div className="mt-10 text-center text-xs text-immortal-text opacity-40 font-medium tracking-[0.2em]">
        Mây trắng vẫn bay, tri thức vẫn nảy mầm.
      </div>
    </div>
  );
};

export default ExamSetup;