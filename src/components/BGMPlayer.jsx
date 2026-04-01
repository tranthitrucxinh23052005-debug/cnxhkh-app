import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Music, Volume2, VolumeX } from 'lucide-react';

const BGMPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef(null);

  // Xử lý chính sách chặn Autoplay của trình duyệt
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!hasInteracted && audioRef.current) {
        audioRef.current.volume = 0.3; // Chỉnh âm lượng nhỏ dịu (30%)
        audioRef.current.play().then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        }).catch((err) => {
          console.log("Trình duyệt vẫn đang đợi tương tác rõ ràng hơn.", err);
        });
      }
    };

    // Lắng nghe cú click chuột đầu tiên của bạn vào bất cứ đâu trên web
    window.addEventListener('click', handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
    };
  }, [hasInteracted]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
      setHasInteracted(true);
    }
  };

  return (
    <div className="fixed bottom-10 left-10 z-[999999]">
      <audio 
        ref={audioRef} 
        src="/assets/audio/bgm.mp3" 
        loop 
        preload="auto"
      />
      
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleMusic}
        className={`relative w-14 h-14 rounded-full flex items-center justify-center shadow-[0_10px_20px_rgba(45,212,191,0.3)] transition-all duration-500 backdrop-blur-md border-2 ${
          isPlaying 
          ? 'bg-white/80 border-[#2DD4BF] text-[#2DD4BF]' 
          : 'bg-[#F0FDF4]/50 border-[#E2E8F0] text-[#334155]/40'
        }`}
      >
        {isPlaying ? (
          <>
            {/* Hiệu ứng nốt nhạc bay lên khi đang phát */}
            <motion.div 
              animate={{ y: [-5, -15], opacity: [1, 0] }} 
              transition={{ repeat: Infinity, duration: 2 }} 
              className="absolute -top-4 text-[#2DD4BF]"
            >
              <Music size={12} />
            </motion.div>
            <Volume2 size={24} />
          </>
        ) : (
          <VolumeX size={24} />
        )}
      </motion.button>
      
      {/* Tooltip nhỏ báo trạng thái */}
      <div className="absolute left-16 top-1/2 -translate-y-1/2 bg-white/90 border border-[#2DD4BF]/30 text-[#2DD4BF] text-[10px] font-bold px-3 py-1.5 rounded-2xl whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity pointer-events-none shadow-sm">
        {isPlaying ? 'Tiên Âm Đang Phát' : 'Đã Tắt Nhạc'}
      </div>
    </div>
  );
};

export default BGMPlayer;