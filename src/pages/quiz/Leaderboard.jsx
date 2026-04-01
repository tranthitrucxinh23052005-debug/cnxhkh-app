import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getGlobalLeaderboard } from '../../services/firebase/database';
import { Sparkles, Flower2, User } from 'lucide-react';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaders = async () => {
      const data = await getGlobalLeaderboard();
      setLeaders(data);
      setLoading(false);
    };
    fetchLeaders();
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-10 font-serif text-immortal-text">
      {/* Tiêu đề thanh khiết */}
      <div className="text-center mb-12">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }} 
          className="inline-block p-4 bg-immortal-peach/50 rounded-full mb-4 shadow-immortal-glow"
        >
          <Flower2 size={48} className="text-zen-teal" />
        </motion.div>
        <h2 className="text-4xl font-bold text-zen-teal tracking-tight uppercase">
          Đại Hội Tiên Võ
        </h2>
        <p className="text-immortal-text/60 italic font-medium mt-2">
          Nơi lưu giữ dấu ấn của những tâm hồn tinh tấn
        </p>
      </div>

      <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-immortal-border shadow-immortal-glow overflow-hidden">
        {loading ? (
          <div className="p-20 text-center italic text-zen-teal animate-pulse font-medium">
            Đang mở cuốn sổ duyên lành...
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="bg-immortal-sky/50 text-zen-teal uppercase text-[12px] font-bold tracking-widest border-b border-immortal-border">
              <tr>
                <th className="p-5 text-center">Hạng</th>
                <th className="p-5">Bạn học</th>
                <th className="p-5 text-center">Tu vi</th>
                <th className="p-5 text-center">Ngày đắc đạo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-immortal-border">
              {leaders.map((person, index) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={index} 
                  className={`group transition-all duration-300 ${index < 3 ? 'bg-immortal-gold/20' : 'hover:bg-immortal-mint/50'}`}
                >
                  <td className="p-5 text-center font-bold text-lg">
                    {index === 0 && <span className="text-2xl">🥇</span>}
                    {index === 1 && <span className="text-2xl">🥈</span>}
                    {index === 2 && <span className="text-2xl">🥉</span>}
                    {index > 2 && <span className="text-immortal-text/40">{index + 1}</span>}
                  </td>
                  
                  <td className="p-5">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm ${
                        index === 0 ? 'bg-zen-teal text-white' : 'bg-immortal-sky text-zen-teal'
                      }`}>
                        {person.displayName ? person.displayName.charAt(0).toUpperCase() : 'P'}
                      </div>
                      <div className="flex flex-col">
                        <span className={`font-bold tracking-tight ${index === 0 ? 'text-zen-teal' : 'text-immortal-text'}`}>
                          {person.displayName || "Bạn học ẩn danh"}
                        </span>
                        <span className="text-[10px] text-immortal-text/50 font-medium uppercase italic">
                          {index === 0 ? "Tiên phong" : "Bạn đồng hành"}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="p-5 text-center">
                    <span className={`text-xl font-bold ${index === 0 ? 'text-zen-teal' : 'text-immortal-text'}`}>
                      {person.score}<span className="text-[12px] font-normal opacity-40">/{person.totalQuestions}</span>
                    </span>
                  </td>

                  <td className="p-5 text-center text-[12px] font-medium text-immortal-text/50">
                    {person.createdAt?.toDate().toLocaleDateString('vi-VN')}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="mt-8 text-center text-[11px] text-immortal-text/40 font-medium tracking-widest italic">
        Mọi cố gắng của bạn đều tỏa ngát hương thơm.
      </div>
    </div>
  );
};

export default Leaderboard;