import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Zap, Trophy, BookOpen, Star, 
  ChevronRight, Flame, Target, 
  ArrowUpRight, Award, Sword, Users, Map,
  Clock, Calendar, Sparkles, TrendingUp
} from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';

const Dashboard = () => {
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  // Dữ liệu giả lập cho Bảng Vàng (Sau này kết nối Firebase)
  const leaderboard = [
    { name: 'Vanh Đại Hiệp', exp: 12500, rank: 'Đại Thừa' },
    { name: 'TS (Bản thân)', exp: 8450, rank: 'Luyện Khí' },
    { name: 'Linh Nhi', exp: 7200, rank: 'Trúc Cơ' },
  ];

  return (
    <div className="max-w-7xl mx-auto pb-24 space-y-10">
      
      {/* 1. KHUNG CHÀO ĐẠO HỮU (Cải tiến với Gradient) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-gradient-to-br from-white/80 to-[#F0FDF4]/50 dark:from-[#1e293b]/80 dark:to-[#0f172a]/50 p-10 rounded-[50px] border border-white/50 dark:border-gray-700 shadow-2xl backdrop-blur-2xl"
      >
        <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
          <div className="relative">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-dashed border-[#2DD4BF] rounded-full scale-125 opacity-30"
            ></motion.div>
            <div className="w-36 h-36 rounded-full border-4 border-[#2DD4BF] p-1.5 shadow-[0_0_30px_rgba(45,212,191,0.4)]">
              <img 
                src={user?.photoURL || "https://api.dicebear.com/7.x/adventurer/svg?seed=Lucky"} 
                className="w-full h-full rounded-full object-cover bg-white"
                alt="avatar"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-yellow-400 p-2 rounded-full border-4 border-white dark:border-[#1e293b] shadow-lg">
              <Trophy size={18} className="text-white" />
            </div>
          </div>

          <div className="text-center md:text-left space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif font-black text-[#334155] dark:text-white uppercase tracking-tight">
              Chào <span className="text-[#2DD4BF]">{user?.displayName || 'Đạo Hữu'}</span>!
            </h2>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <div className="flex items-center gap-2 px-4 py-1.5 bg-[#FFEDD5] text-[#334155] rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                <Star size={14} fill="currentColor" /> Cảnh giới: Luyện Khí Kỳ
              </div>
              <div className="flex items-center gap-2 px-4 py-1.5 bg-[#2DD4BF]/10 text-[#2DD4BF] border border-[#2DD4BF]/20 rounded-full text-[10px] font-black uppercase tracking-widest">
                <TrendingUp size={14} /> Tu vi: 8,450 EXP
              </div>
            </div>
          </div>
        </div>
        
        <img src="/assets/bird.png" className="absolute top-[-20px] right-[-20px] w-48 h-48 opacity-10 pointer-events-none" alt="deco" />
      </motion.div>

      {/* 2. KHU VỰC CHÍNH (Gồm 2 cột) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* CỘT TRÁI: NHIỆM VỤ & TIẾN ĐỘ */}
        <div className="lg:col-span-2 space-y-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Thẻ Vườn Tâm Thức */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              onClick={() => navigate('/mindmap')}
              className="group cursor-pointer bg-white/70 dark:bg-[#1e293b]/70 p-8 rounded-[40px] border-2 border-transparent hover:border-[#2DD4BF] shadow-lg transition-all"
            >
              <div className="flex items-center gap-5">
                <div className="p-4 bg-[#F0FDF4] text-[#2DD4BF] rounded-3xl group-hover:bg-[#2DD4BF] group-hover:text-white transition-all">
                  <Map size={32} />
                </div>
                <div>
                  <h4 className="font-serif font-black text-lg text-[#334155] dark:text-white uppercase">Vườn Tâm Thức</h4>
                  <p className="text-xs text-gray-400 italic">4/8 chương đã đắc đạo</p>
                </div>
              </div>
            </motion.div>

            {/* Thẻ Tiên Võ PvP */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              onClick={() => navigate('/pvp')}
              className="group cursor-pointer bg-white/70 dark:bg-[#1e293b]/70 p-8 rounded-[40px] border-2 border-transparent hover:border-orange-400 shadow-lg transition-all"
            >
              <div className="flex items-center gap-5">
                <div className="p-4 bg-orange-50 text-orange-500 rounded-3xl group-hover:bg-orange-500 group-hover:text-white transition-all">
                  <Sword size={32} />
                </div>
                <div>
                  <h4 className="font-serif font-black text-lg text-[#334155] dark:text-white uppercase">Đại Hội Tiên Võ</h4>
                  <p className="text-xs text-gray-400 italic">Hạng #12 toàn học viện</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* LỊCH TRÌNH KHẢO HẠCH */}
          <div className="bg-white/50 dark:bg-[#1e293b]/50 p-10 rounded-[50px] border border-white/50 dark:border-gray-700 shadow-inner backdrop-blur-md">
            <h3 className="text-xl font-serif font-black text-[#334155] dark:text-white uppercase tracking-widest flex items-center gap-3 mb-8">
              <Calendar className="text-[#2DD4BF]" /> Lịch Trình Khảo Hạch
            </h3>
            <div className="space-y-6">
              {[
                { time: '14:00 - Hôm nay', task: 'Ôn tập Chương 3: Thời kỳ quá độ', status: 'Sắp tới' },
                { time: '09:00 - Ngày mai', task: 'Thi thử 50 câu (Lần 1)', status: 'Chưa mở' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 p-5 bg-white/80 dark:bg-gray-800/80 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
                  <div className="bg-[#2DD4BF]/10 p-3 rounded-2xl text-[#2DD4BF]">
                    <Clock size={20} />
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-sm text-[#334155] dark:text-gray-200">{item.task}</h5>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">{item.time}</p>
                  </div>
                  <span className="text-[10px] font-black text-[#2DD4BF] uppercase tracking-tighter bg-[#F0FDF4] px-3 py-1 rounded-full">{item.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CỘT PHẢI: BẢNG VÀNG & ĐẠO HỮU */}
        <div className="space-y-10">
          {/* BẢNG VÀNG TIÊN HỮU */}
          <div className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-8 rounded-[50px] text-white shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-lg font-serif font-black uppercase tracking-widest flex items-center gap-3 mb-8">
                <Sparkles className="text-yellow-400" /> Bảng Vàng
              </h3>
              <div className="space-y-6">
                {leaderboard.map((rank, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <span className={`font-black italic text-xl ${i === 0 ? 'text-yellow-400' : 'text-gray-500'}`}>#{i + 1}</span>
                      <div>
                        <h5 className="text-xs font-bold group-hover:text-[#2DD4BF] transition-colors">{rank.name}</h5>
                        <p className="text-[9px] text-gray-400 uppercase">{rank.rank}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-black text-[#2DD4BF]">{rank.exp.toLocaleString()} EXP</span>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 bg-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#2DD4BF] transition-all">
                Xem toàn bộ bảng vàng
              </button>
            </div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#2DD4BF] rounded-full blur-[80px] opacity-20"></div>
          </div>

          {/* ĐẠO HỮU ONLINE */}
          <div className="bg-white/80 dark:bg-[#1e293b]/80 p-8 rounded-[50px] border border-white dark:border-gray-700 shadow-xl backdrop-blur-md">
            <h3 className="text-lg font-serif font-black text-[#334155] dark:text-white uppercase tracking-widest flex items-center gap-3 mb-6">
              <Users className="text-orange-400" /> Đạo Hữu Online
            </h3>
            <div className="space-y-6">
              {[
                { name: 'Sơn Tiên Tử', action: 'Đang đấu PvP' },
                { name: 'Hồng Đạo Cô', action: 'Đang luyện Flashcard' },
              ].map((f, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#2DD4BF] to-blue-400 border-2 border-white"></div>
                  <div>
                    <h5 className="text-xs font-bold text-[#334155] dark:text-white">{f.name}</h5>
                    <p className="text-[10px] text-gray-400 italic">{f.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;