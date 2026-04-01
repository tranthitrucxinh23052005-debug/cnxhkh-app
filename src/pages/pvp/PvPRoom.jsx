import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sword, Shield, Zap, Trophy, User, Ghost, Loader2 } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';
import { updatePlayerExp } from '../../services/firebase/database';
import { getRankByExp } from '../../utils/cultivation';

const PvPRoom = () => {
  const user = useAuthStore((state) => state.user);
  const [gameState, setGameState] = useState('idle'); // idle, matching, battle, result
  const [playerHP, setPlayerHP] = useState(100);
  const [opponentHP, setOpponentHP] = useState(100);
  const [opponent, setOpponent] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [battleLog, setBattleLog] = useState("Vận công chuẩn bị...");

  // 1. TÌM ĐỐI THỦ (HOẶC TRIỆU HỒI TÂM MA)
  const startMatching = () => {
    setGameState('matching');
    setTimeout(() => {
      // Giả lập tìm thấy Tâm Ma sau 3s
      const bot = {
        displayName: `Tâm Ma của ${user?.displayName || 'Đạo Hữu'}`,
        rank: 'Trúc Cơ Kỳ',
        isBot: true
      };
      setOpponent(bot);
      setGameState('battle');
      generateQuestion();
    }, 3000);
  };

  // 2. TẠO CÂU HỎI (GIẢ LẬP)
  const generateQuestion = () => {
    const questions = [
      { q: "Đối tượng nghiên cứu của CNXHKH là gì?", a: "Quy luật chính trị - xã hội", options: ["Quy luật kinh tế", "Quy luật chính trị - xã hội", "Quy luật tự nhiên"] },
      { q: "Giai cấp nào là nòng cốt của CM?", a: "Giai cấp công nhân", options: ["Giai cấp nông dân", "Giai cấp công nhân", "Tầng lớp trí thức"] }
    ];
    const randomQ = questions[Math.floor(Math.random() * questions.length)];
    setCurrentQuestion(randomQ);
    
    // Nếu là Bot, nó sẽ trả lời sau 4-6 giây
    if (opponent?.isBot) {
      setTimeout(() => botAttack(), 5000);
    }
  };

  // 3. TÂM MA TẤN CÔNG
  const botAttack = () => {
    if (gameState !== 'battle') return;
    const isHit = Math.random() > 0.3; // Bot có 70% tỉ lệ đúng
    if (isHit) {
      setPlayerHP(prev => Math.max(0, prev - 20));
      setBattleLog("Tâm Ma tung chiêu 'Ám Ảnh', bạn mất 20 HP!");
    } else {
      setBattleLog("Tâm Ma tẩu hỏa nhập ma, chiêu thức bị hụt!");
    }
  };

  // 4. TS PHẢN CÔNG (CHỌN ĐÁP ÁN)
  const handleAnswer = (choice) => {
    if (choice === currentQuestion.a) {
      setOpponentHP(prev => Math.max(0, prev - 25));
      setBattleLog(`Tuyệt kỹ chính xác! Đối thủ mất 25 HP!`);
    } else {
      setPlayerHP(prev => Math.max(0, prev - 20));
      setBattleLog(`Linh khí loạn xạ! Bạn chọn sai và bị phản phệ 20 HP!`);
    }
    generateQuestion();
  };

  // 5. KẾT THÚC TRẬN ĐẤU & CẬP NHẬT TU VI
  useEffect(() => {
    if (gameState === 'battle') {
      if (playerHP <= 0) endGame('lose');
      else if (opponentHP <= 0) endGame('win');
    }
  }, [playerHP, opponentHP]);

  const endGame = async (result) => {
    setGameState('result');
    const expGain = result === 'win' ? 500 : 50;
    await updatePlayerExp(user.uid, expGain, user.displayName);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 min-h-[80vh] flex flex-col items-center justify-center">
      
      {/* TRẠNG THÁI CHỜ */}
      {gameState === 'idle' && (
        <motion.div className="text-center space-y-8">
          <div className="relative inline-block">
             <Sword size={100} className="text-[#2DD4BF] animate-pulse" />
             <Shield size={60} className="absolute -bottom-4 -right-4 text-orange-400" />
          </div>
          <h2 className="text-4xl font-serif font-black text-[#334155] dark:text-white uppercase tracking-widest">Đại Hội Tiên Võ</h2>
          <button 
            onClick={startMatching}
            className="px-12 py-4 bg-[#2DD4BF] text-white font-black rounded-2xl shadow-xl hover:scale-105 transition-all uppercase tracking-[0.2em]"
          >
            Tìm Đối Thủ
          </button>
        </motion.div>
      )}

      {/* TRẠNG THÁI TÌM TRẬN */}
      {gameState === 'matching' && (
        <div className="flex flex-col items-center gap-6">
           <Loader2 size={60} className="animate-spin text-[#2DD4BF]" />
           <p className="font-bold italic animate-pulse text-gray-500">Đang dùng thiên nhãn tìm đạo hữu...</p>
        </div>
      )}

      {/* TRẠNG THÁI GIAO TRANH */}
      {gameState === 'battle' && (
        <div className="w-full space-y-12">
          {/* Thanh Máu 2 Bên */}
          <div className="flex justify-between items-center gap-10">
            <div className="flex-1 space-y-2">
              <div className="flex justify-between font-black text-[10px] uppercase text-[#2DD4BF]">
                <span>{user?.displayName}</span>
                <span>{playerHP} HP</span>
              </div>
              <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded-full border-2 border-white shadow-inner">
                <motion.div animate={{ width: `${playerHP}%` }} className="h-full bg-gradient-to-r from-green-400 to-[#2DD4BF]" />
              </div>
            </div>
            <div className="text-2xl font-black italic text-red-500">VS</div>
            <div className="flex-1 space-y-2 text-right">
              <div className="flex justify-between font-black text-[10px] uppercase text-orange-500">
                <span>{opponentHP} HP</span>
                <span>{opponent?.displayName}</span>
              </div>
              <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded-full border-2 border-white shadow-inner">
                <motion.div animate={{ width: `${opponentHP}%` }} className="h-full bg-gradient-to-l from-red-400 to-orange-500" />
              </div>
            </div>
          </div>

          {/* Câu Hỏi Đạo Pháp */}
          <div className="bg-white/80 dark:bg-gray-900/80 p-10 rounded-[40px] shadow-2xl border-2 border-[#2DD4BF]/20 backdrop-blur-md text-center space-y-8">
            <h3 className="text-xl font-bold text-[#334155] dark:text-white italic">"{currentQuestion?.q}"</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion?.options.map((opt, i) => (
                <button 
                  key={i}
                  onClick={() => handleAnswer(opt)}
                  className="py-4 px-6 bg-gray-50 dark:bg-gray-800 hover:bg-[#2DD4BF] hover:text-white rounded-2xl font-bold transition-all border border-gray-100 dark:border-gray-700 active:scale-95"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="text-center font-bold text-sm italic text-orange-400 animate-bounce">
             {battleLog}
          </div>
        </div>
      )}

      {/* KẾT QUẢ */}
      {gameState === 'result' && (
        <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="text-center space-y-6">
           <Trophy size={100} className={playerHP > 0 ? "text-yellow-400 mx-auto" : "text-gray-400 mx-auto"} />
           <h2 className="text-4xl font-black uppercase">{playerHP > 0 ? "Đắc Đạo Thắng Lợi!" : "Uất Hận Thất Bại!"}</h2>
           <p className="font-bold text-[#2DD4BF]">Bạn nhận được {playerHP > 0 ? "+500" : "+50"} Linh Thạch EXP</p>
           <button 
             onClick={() => setGameState('idle')}
             className="px-8 py-3 bg-[#334155] text-white rounded-xl font-bold"
           >
             Trở về Tiên Các
           </button>
        </motion.div>
      )}

    </div>
  );
};

export default PvPRoom;