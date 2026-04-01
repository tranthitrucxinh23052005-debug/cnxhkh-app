import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, Leaf, RotateCcw, Send, Wind, Timer } from 'lucide-react';
import { questionBank } from '../../data/questionBank'; // Nhớ đảm bảo đường dẫn này đúng nhé

const ExamCore = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Nhận dữ liệu từ trang Setup (Mặc định 20 câu, PLO1 nếu truy cập trực tiếp)
  const setupData = location.state || { numQuestions: 20, ploLevel: 'PLO1', selectedChapter: 'Toàn bộ bí tịch' };
  
  const [examQuestions, setExamQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  // Thời gian: 1.5 phút / câu
  const [timeLeft, setTimeLeft] = useState(setupData.numQuestions * 90); 
  const [isFinished, setIsFinished] = useState(false);

  // Âm thanh khi chọn đáp án
  const playClickSound = () => {
    const audio = new Audio('/assets/audio/audio-dap-an.mp3');
    audio.volume = 0.6; // Âm lượng vừa phải cho dịu tai
    audio.play().catch(() => {});
  };

  useEffect(() => {
    generateExam();
    // Đếm ngược thời gian (Hương trầm đang cháy)
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Thuật toán trích xuất câu hỏi theo chuẩn PLO
  const generateExam = () => {
    // Lọc theo chương (nếu có)
    let filteredBank = questionBank;
    if (setupData.selectedChapter !== 'Toàn bộ bí tịch') {
      filteredBank = filteredBank.filter(q => q.chapter === setupData.selectedChapter);
    }

    // Lọc theo PLO (Giả sử trong questionBank của bạn có trường 'plo')
    // Nếu chưa có, đoạn này sẽ lấy ngẫu nhiên để demo.
    let ploFiltered = filteredBank.filter(q => q.plo === setupData.ploLevel);
    if (ploFiltered.length < setupData.numQuestions) {
      ploFiltered = filteredBank; // Fallback nếu kho không đủ câu hỏi
    }

    // Trộn và cắt đúng số lượng câu hỏi
    const shuffled = [...ploFiltered].sort(() => 0.5 - Math.random());
    setExamQuestions(shuffled.slice(0, setupData.numQuestions));
  };

  const handleSelectAnswer = (questionId, optionIndex) => {
    playClickSound(); // Phát âm thanh "ting"
    setUserAnswers({...userAnswers, [questionId]: optionIndex});
  };

  const handleFinish = () => {
    if (window.confirm("Hương trầm chưa tàn, bạn đã chắc chắn muốn gửi lại thành quả chiêm nghiệm chưa?")) {
      setIsFinished(true);
    }
  };

  if (examQuestions.length === 0) return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center text-[#2DD4BF] font-bold text-xl"
         style={{ backgroundImage: `url('/assets/lightmode.jpg')` }}>
      <div className="bg-white/70 p-10 rounded-3xl backdrop-blur-md shadow-lg flex flex-col items-center gap-4">
        <Flower2 className="animate-spin" size={40} />
        <span>Đang hội tụ linh khí, tạo Ảo Cảnh Khảo Hạch...</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cover bg-center p-4 md:p-8 font-sans text-[#334155]"
         style={{ backgroundImage: `url('/assets/lightmode.jpg')` }}>
         
      <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] z-0"></div>

      {/* Thanh trạng thái thanh khiết */}
      <div className="max-w-6xl mx-auto sticky top-4 z-50 bg-white/85 backdrop-blur-md border-b-4 border-[#FFEDD5] p-4 md:p-5 mb-8 shadow-[0_10px_30px_rgba(45,212,191,0.15)] flex justify-between items-center rounded-2xl">
        <div className="text-xl md:text-2xl font-bold text-[#2DD4BF] flex items-center gap-2 bg-[#F0FDF4] px-4 py-2 rounded-xl border border-[#2DD4BF]/20">
          <Timer size={24} className="animate-pulse" /> 
          {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
        </div>
        
        <div className="hidden md:flex flex-col items-center">
          <span className="font-bold text-[#334155] text-sm uppercase tracking-widest">{setupData.selectedChapter}</span>
          <span className="text-[11px] font-medium text-[#2DD4BF] uppercase tracking-widest bg-[#FFEDD5]/50 px-3 py-1 rounded-full mt-1">
             Cảnh giới: {setupData.ploLevel}
          </span>
        </div>

        <button onClick={handleFinish} className="bg-[#2DD4BF] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#FFEDD5] hover:text-[#334155] transition-all shadow-md flex items-center gap-2">
          <Send size={18} /> <span className="hidden md:inline">ĐỘ KIẾP (GỬI BÀI)</span>
        </button>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
        {/* Khu vực chiêm nghiệm tri thức */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div 
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white/90 p-6 md:p-10 rounded-3xl shadow-xl border border-white backdrop-blur-md"
              >
                <div className="flex justify-between items-center mb-6">
                  <div className="text-[#2DD4BF] font-bold flex items-center gap-2 bg-[#F0FDF4] px-4 py-1.5 rounded-full text-sm">
                    <Sparkles size={16} /> CÂU HỎI {currentIndex + 1} / {setupData.numQuestions}
                  </div>
                  <div className="text-xs font-bold text-[#334155]/40 italic">Đã giải: {Object.keys(userAnswers).length} / {setupData.numQuestions}</div>
                </div>

                <h2 className="text-xl md:text-2xl font-bold text-[#334155] mb-10 leading-relaxed border-l-4 border-[#2DD4BF] pl-5">
                  {examQuestions[currentIndex].text}
                </h2>

                <div className="grid grid-cols-1 gap-4">
                  {examQuestions[currentIndex].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectAnswer(examQuestions[currentIndex].id, idx)}
                      className={`p-5 text-left rounded-2xl border-2 transition-all duration-300 flex items-center gap-4 font-bold ${
                        userAnswers[examQuestions[currentIndex].id] === idx 
                        ? 'border-[#2DD4BF] bg-[#F0FDF4] text-[#2DD4BF] shadow-md transform translate-x-2' 
                        : 'border-[#E2E8F0] bg-white/50 text-[#334155]/70 hover:border-[#FFEDD5] hover:bg-white'
                      }`}
                    >
                      <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold transition-colors ${
                        userAnswers[examQuestions[currentIndex].id] === idx ? 'bg-[#2DD4BF] text-white border-[#2DD4BF]' : 'border-[#E2E8F0] text-[#334155]/40'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      {opt}
                    </button>
                  ))}
                </div>
                
                <div className="flex justify-between mt-12 pt-6 border-t border-[#E2E8F0]">
                  <button 
  disabled={currentIndex === setupData.numQuestions - 1}
  onClick={() => {
    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    // Kích hoạt Audio-5 khi đến câu cuối cùng
    if (nextIndex === setupData.numQuestions - 1) {
      const audio = new Audio('/assets/audio-5.m4a');
      audio.play().catch(() => {});
    }
  }}
  className="text-[#2DD4BF] font-bold disabled:opacity-0 hover:text-[#FFEDD5] transition-colors flex items-center gap-2 px-4 py-2 bg-[#2DD4BF]/10 rounded-full"
>
  CÂU TIẾP →
</button>
                </div>
              </motion.div>
            ) : (
              <ResultView questions={examQuestions} answers={userAnswers} navigate={navigate} ploLevel={setupData.ploLevel} />
            )}
          </AnimatePresence>
        </div>

        {/* Lưới câu hỏi (Tiên Cảnh Navigation) */}
        {!isFinished && (
          <div className="bg-white/85 p-6 rounded-3xl shadow-xl border border-white h-fit sticky top-32 backdrop-blur-md">
            <div className="text-center text-xs font-bold text-[#2DD4BF] mb-5 tracking-widest uppercase flex items-center justify-center gap-2">
              <Wind size={16}/> Mạng lưới tri thức
            </div>
            <div className="grid grid-cols-5 gap-2 md:gap-3">
              {examQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-10 md:h-12 rounded-xl text-xs md:text-sm font-bold transition-all ${
                    currentIndex === i ? 'ring-2 ring-[#2DD4BF] ring-offset-2 scale-110 shadow-md' : ''
                  } ${
                    userAnswers[q.id] !== undefined ? 'bg-[#2DD4BF] text-white' : 'bg-white border-2 border-[#E2E8F0] text-[#334155]/40 hover:border-[#FFEDD5]'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-col items-center gap-2 text-[11px] text-[#334155]/40 italic font-medium">
              <Leaf size={16} className="text-[#2DD4BF]/50" />
              <span>Tâm tĩnh trí sẽ sáng</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- MÀN HÌNH KẾT QUẢ ---
const ResultView = ({ questions, answers, navigate, ploLevel }) => {
  const score = questions.reduce((acc, q) => (answers[q.id] === q.correct ? acc + 1 : acc), 0);
  const finalScore = ((score / questions.length) * 10).toFixed(1);
  const isPass = finalScore >= 8.0;
  useEffect(() => {
    // Phát âm thanh đánh giá kết quả
    const audioSrc = isPass ? '/assets/audio-6.m4a' : '/assets/audio-4.m4a';
    const audio = new Audio(audioSrc);
    audio.play().catch(() => {});
  }, [isPass]);
  return (
    <div className="bg-white/90 p-12 rounded-3xl shadow-[0_20px_50px_rgba(45,212,191,0.2)] text-center border-t-8 border-[#FFEDD5] backdrop-blur-md relative overflow-hidden">
      {/* Hiệu ứng lá bay chìm ở background kết quả */}
      <div className="absolute inset-0 bg-[url('/assets/leaves.png')] opacity-10 bg-cover pointer-events-none"></div>

      <h2 className="text-3xl font-serif font-bold text-[#334155] mb-2 tracking-tight uppercase relative z-10">Kết Quả Độ Kiếp</h2>
      <p className="text-sm font-bold text-[#2DD4BF] uppercase tracking-widest mb-8 relative z-10">Cảnh giới thử thách: {ploLevel}</p>
      
      <div className="text-[120px] font-black text-[#2DD4BF] mb-4 drop-shadow-sm leading-none relative z-10">
        {finalScore}
      </div>
      
      <div className="text-lg font-bold text-[#334155]/60 mb-10 relative z-10">
        Đúng <span className="text-[#2DD4BF]">{score}</span> / {questions.length} đóa hoa tri thức
      </div>

      <p className="text-xl text-[#334155] mb-12 italic font-medium bg-[#F0FDF4] p-4 rounded-2xl border border-[#2DD4BF]/20 inline-block relative z-10">
        {isPass ? "Tâm trí bạn sáng suốt tựa ánh ban mai. Cảnh giới này đã được củng cố!" : "Mây mờ đôi khi che lối, hãy thong thả nhìn lại để tâm thêm sáng nhé."}
      </p>

      <div className="flex justify-center gap-4 relative z-10">
        <button onClick={() => navigate('/mindmap')} className="bg-white border-2 border-[#E2E8F0] text-[#334155]/60 px-8 py-4 rounded-2xl font-bold hover:border-[#2DD4BF] hover:text-[#2DD4BF] transition-all">
          VỀ VƯỜN TÂM THỨC
        </button>
        <button onClick={() => window.location.reload()} className="bg-[#2DD4BF] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#FFEDD5] hover:text-[#334155] transition-all shadow-[0_10px_20px_rgba(45,212,191,0.3)] flex items-center gap-3">
          <RotateCcw size={20} /> CHIÊM NGHIỆM LẠI
        </button>
      </div>
    </div>
  );
};

export default ExamCore;