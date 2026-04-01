import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Flower2, Sparkles, Wind, Leaf } from 'lucide-react';

const QuizSetup = () => {
  const [numQuestions, setNumQuestions] = useState(20);
  const [ploLevel, setPloLevel] = useState('PLO1');
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedChapter, setSelectedChapter] = useState(location.state?.chapter || "Toàn bộ bí tịch");

  const handleStart = (e) => {
    e.preventDefault();
    // Chuyển sang trang làm bài kèm theo các thông số đã thiết lập
    navigate('/quiz/play', { state: { numQuestions, ploLevel, selectedChapter } }); 
  };

  const ploDescriptions = {
    'PLO1': 'Tụ Khí (Nhận biết): Gợi nhớ lại những kiến thức căn bản nhất.',
    'PLO2': 'Luyện Thần (Thông hiểu): Hiểu rõ bản chất và diễn đạt lại tri thức.',
    'PLO3': 'Đột Phá (Vận dụng): Áp dụng lý thuyết vào các tình huống thực tế.',
    'PLO4': 'Độ Kiếp (Vận dụng cao): Phân tích sâu và giải quyết vấn đề phức tạp.'
  };

  return (
    <div className="min-h-screen bg-cover bg-center p-4 md:p-10 font-sans text-[#334155] flex justify-center items-center"
         style={{ backgroundImage: `url('/assets/lightmode.jpg')` }}>
         
      {/* Lớp mờ dịu mắt */}
      <div className="absolute inset-0 bg-white/40 backdrop-blur-sm z-0"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl bg-white/85 backdrop-blur-md p-10 rounded-[40px] border-t-8 border-[#FFEDD5] shadow-[0_15px_40px_rgba(45,212,191,0.2)] relative z-10"
      >
        <div className="flex justify-center mb-6 text-[#2DD4BF]">
          <Flower2 size={56} className="animate-[spin_10s_linear_infinite]" />
        </div>
        
        <h2 className="text-4xl text-[#2DD4BF] text-center mb-2 font-serif font-bold tracking-tight uppercase">
          Chuẩn Bị Chiêm Nghiệm
        </h2>
        <p className="text-center text-[#334155]/60 font-medium mb-10 text-sm">
          Phạm vi: <span className="text-[#2DD4BF] font-bold border-b border-[#2DD4BF]">{selectedChapter}</span>
        </p>

        <form onSubmit={handleStart} className="space-y-10">
          {/* Lựa chọn số lượng câu hỏi */}
          <div>
            <label className="flex items-center gap-2 text-[#2DD4BF] mb-4 font-bold uppercase tracking-widest text-xs border-l-4 border-[#FFEDD5] pl-3">
              <Leaf size={16} /> Định mức tu vi (Số câu):
            </label>
            <div className="grid grid-cols-3 gap-4">
              {[20, 30, 50].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setNumQuestions(num)}
                  className={`py-4 font-bold transition-all duration-300 border-2 rounded-2xl text-lg ${
                    numQuestions === num 
                    ? 'bg-[#2DD4BF] text-white border-[#2DD4BF] shadow-lg transform -translate-y-1' 
                    : 'bg-white/50 border-[#E2E8F0] text-[#334155]/60 hover:border-[#2DD4BF]/50 hover:bg-[#F0FDF4]'
                  }`}
                >
                  {num} Câu
                </button>
              ))}
            </div>
          </div>

          {/* Lựa chọn độ khó theo chuẩn PLO */}
          <div>
            <label className="flex items-center gap-2 text-[#2DD4BF] mb-4 font-bold uppercase tracking-widest text-xs border-l-4 border-[#FFEDD5] pl-3">
              <Wind size={16} /> Cảnh giới chiêm nghiệm (Chuẩn PLO):
            </label>
            <div className="grid grid-cols-2 gap-4">
              {['PLO1', 'PLO2', 'PLO3', 'PLO4'].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setPloLevel(level)}
                  className={`py-4 px-2 font-bold transition-all duration-300 border-2 rounded-2xl flex flex-col items-center justify-center gap-1 ${
                    ploLevel === level 
                    ? 'bg-[#FFEDD5] text-[#334155] border-[#FFEDD5] shadow-md transform -translate-y-1' 
                    : 'bg-white/50 border-[#E2E8F0] text-[#334155]/60 hover:border-[#FFEDD5]'
                  }`}
                >
                  <span className="text-lg">{level}</span>
                </button>
              ))}
            </div>
            
            {/* Giải thích mức độ PLO để dễ hiểu hơn */}
            <motion.div 
              key={ploLevel}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mt-4 p-4 bg-[#F0FDF4] border border-[#2DD4BF]/30 rounded-2xl text-sm text-[#334155]/80 italic flex items-start gap-3"
            >
              <Sparkles size={18} className="text-[#2DD4BF] shrink-0 mt-0.5" />
              <span>{ploDescriptions[ploLevel]}</span>
            </motion.div>
          </div>

          <button 
            type="submit" 
            className="w-full flex justify-center items-center gap-3 py-5 mt-10 bg-[#2DD4BF] text-white font-bold text-lg rounded-3xl shadow-[0_10px_20px_rgba(45,212,191,0.3)] hover:bg-[#FFEDD5] hover:text-[#334155] transition-all active:scale-95 border-2 border-transparent hover:border-white"
          >
            <Flower2 size={22} />
            Bắt đầu tiến vào Ảo Cảnh
          </button>
        </form>
        
        <div className="mt-8 text-center text-xs text-[#334155]/40 font-medium italic tracking-widest">
          Mây trắng dẫn lối, chúc bạn gặt hái được nhiều tri thức.
        </div>
      </motion.div>
    </div>
  );
};

export default QuizSetup;