import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Sparkles, RotateCw, Layers } from 'lucide-react';

// Dữ liệu mẫu (Có thể kết nối Firebase sau này)
const FLASHCARDS_DATA = [
  { id: 1, front: "Giai cấp công nhân là gì?", back: "Là tập đoàn xã hội ổn định, hình thành và phát triển cùng với quá trình phát triển của nền công nghiệp hiện đại." },
  { id: 2, front: "Sứ mệnh lịch sử của Giai cấp công nhân?", back: "Xóa bỏ CNTB, xây dựng CNXH và CNCS trên toàn thế giới." },
  { id: 3, front: "Đặc trưng cơ bản của Thời kỳ quá độ?", back: "Sự đan xen giữa những tàn dư của xã hội cũ và những nhân tố mới của xã hội mới trên mọi lĩnh vực." },
  { id: 4, front: "Bản chất của nền Dân chủ XHCN?", back: "Là nền dân chủ rộng rãi nhất cho giai cấp công nhân và nhân dân lao động." }
];

const Flashcard = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Phát âm thanh khi lật thẻ (Sử dụng audio-dap-an đã có trong assets)
  const playFlipSound = useCallback(() => {
    const audio = new Audio('/assets/audio-dap-an.mp3');
    audio.volume = 0.4;
    audio.play().catch(() => {});
  }, []);

  const toggleFlip = () => {
    setIsFlipped(!isFlipped);
    playFlipSound();
  };

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % FLASHCARDS_DATA.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === 0 ? FLASHCARDS_DATA.length - 1 : prev - 1));
    }, 150);
  };

  const progress = ((currentIndex + 1) / FLASHCARDS_DATA.length) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full max-w-4xl mx-auto p-4">
      
      {/* Tiêu đề & Tiến trình */}
      <div className="w-full mb-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-serif font-bold text-[#2DD4BF] tracking-widest uppercase flex items-center justify-center gap-3 mb-4"
        >
          <Layers size={28} /> Ngọc Giản Ký Ức
        </motion.h2>
        
        <div className="flex items-center justify-between w-full max-w-lg mx-auto text-sm font-bold text-[#334155]/60 dark:text-gray-400 uppercase tracking-widest px-2">
          <span>Khắc cốt: {currentIndex + 1} / {FLASHCARDS_DATA.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        
        <div className="w-full max-w-lg mx-auto h-2 bg-white/50 dark:bg-gray-800 rounded-full mt-2 overflow-hidden shadow-inner border border-white/20">
          <motion.div 
            initial={{ width: 0 }} 
            animate={{ width: `${progress}%` }} 
            className="h-full bg-gradient-to-r from-[#2DD4BF] to-[#FFEDD5] rounded-full"
          />
        </div>
      </div>

      {/* Khu vực Thẻ 3D */}
      <div className="relative w-full max-w-lg h-[350px] md:h-[400px] [perspective:1000px] group">
        <motion.div
          className="w-full h-full relative [transform-style:preserve-3d]"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
          onClick={toggleFlip}
        >
          {/* MẶT TRƯỚC */}
          <div className="absolute w-full h-full [backface-visibility:hidden] bg-white/90 dark:bg-[#1e293b]/90 border-2 border-[#E2E8F0] dark:border-gray-700 rounded-[40px] shadow-xl p-8 flex flex-col items-center justify-center text-center backdrop-blur-md hover:border-[#2DD4BF] transition-colors overflow-hidden">
            <div className="absolute top-6 left-6 text-[#2DD4BF] opacity-50"><Sparkles size={24} /></div>
            <span className="text-xs font-bold text-[#2DD4BF] uppercase tracking-widest mb-6 bg-[#F0FDF4] dark:bg-gray-800 px-4 py-1 rounded-full border border-[#2DD4BF]/20">Câu hỏi</span>
            <h3 className="text-2xl font-serif font-bold text-[#334155] dark:text-gray-200 leading-relaxed px-4">
              {FLASHCARDS_DATA[currentIndex].front}
            </h3>
            <div className="absolute bottom-8 flex items-center gap-2 text-[#334155]/40 dark:text-gray-500 text-xs italic font-medium animate-pulse">
              <RotateCw size={14} /> Chạm để khai mở
            </div>
          </div>

          {/* MẶT SAU (Đã fix lỗi ngược chữ) */}
          <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-[#F0FDF4]/95 dark:bg-[#0f172a]/95 border-2 border-[#2DD4BF] rounded-[40px] shadow-[0_15px_40px_rgba(45,212,191,0.3)] p-8 flex flex-col items-center justify-center text-center backdrop-blur-md">
             <div className="flex flex-col items-center justify-center h-full">
                <span className="text-xs font-bold text-white uppercase tracking-widest mb-6 bg-[#2DD4BF] px-6 py-1.5 rounded-full shadow-lg">
                  Chân Lý
                </span>
                <p className="text-xl font-medium text-[#334155] dark:text-gray-200 leading-relaxed">
                  {FLASHCARDS_DATA[currentIndex].back}
                </p>
             </div>
             <div className="absolute top-6 right-6 text-[#FFEDD5] opacity-40"><Sparkles size={24} /></div>
          </div>
        </motion.div>
      </div>

      {/* Nút Điều hướng */}
      <div className="flex items-center gap-6 mt-12 relative z-10">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handlePrev}
          className="p-4 rounded-full bg-white/70 dark:bg-gray-800 text-[#334155]/60 dark:text-gray-400 hover:bg-[#FFEDD5] hover:text-[#334155] transition-all shadow-md active:scale-95"
        >
          <ChevronLeft size={24} />
        </motion.button>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleFlip}
          className="px-10 py-4 bg-[#2DD4BF] text-white font-bold rounded-2xl shadow-[0_10px_20px_rgba(45,212,191,0.3)] hover:bg-[#FFEDD5] hover:text-[#334155] transition-all uppercase tracking-widest text-sm border-2 border-transparent hover:border-white"
        >
          {isFlipped ? "Úp Ngọc Giản" : "Mở Ngọc Giản"}
        </motion.button>
        
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleNext}
          className="p-4 rounded-full bg-white/70 dark:bg-gray-800 text-[#334155]/60 dark:text-gray-400 hover:bg-[#2DD4BF] hover:text-white transition-all shadow-md active:scale-95"
        >
          <ChevronRight size={24} />
        </motion.button>
      </div>

      {/* Trang trí nền */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
        <div className="absolute top-1/4 left-10 w-32 h-32 bg-[url('/assets/leaves.png')] bg-contain bg-no-repeat rotate-12"></div>
        <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-[url('/assets/mountain.png')] bg-contain bg-no-repeat opacity-40"></div>
      </div>
    </div>
  );
};

export default Flashcard;