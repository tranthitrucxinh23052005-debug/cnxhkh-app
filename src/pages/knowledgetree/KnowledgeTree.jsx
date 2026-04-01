import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TreePine, Lock, CheckCircle2, Star, Target, Loader2 } from 'lucide-react';
import { getBestScoreByChapter } from '../../services/firebase/database';
import useAuthStore from '../../store/useAuthStore';

const KnowledgeTree = () => {
  const [levels, setLevels] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = useAuthStore((state) => state.user);

  const CHAPTER_LIST = [
    { id: 1, title: "Sơ Nhập Môn Phái", chapter: "Chương 1: Nhập môn", desc: "Nắm vững lược sử và đối tượng nghiên cứu." },
    { id: 2, title: "Lực Lượng Nòng Cốt", chapter: "Chương 2: Sứ mệnh Công nhân", desc: "Hiểu rõ vai trò lãnh đạo cách mạng." },
    { id: 3, title: "Chuyển Mình Tiên Cảnh", chapter: "Chương 3: Thời kỳ quá độ", desc: "Phân tích quy luật vận động lên CNXH." },
    { id: 4, title: "Quyền Lực Dân Chủ", chapter: "Chương 4: Dân chủ & Nhà nước", desc: "Bản chất và cấu trúc hệ thống chính trị." },
    { id: 5, title: "Giao Thoa Đất Trời", chapter: "Chương 6: Dân tộc & Tôn giáo", desc: "Đại hòa hợp trong sự đa dạng tâm linh." },
  ];

  useEffect(() => {
    const fetchProgress = async () => {
      if (!user) return;
      try {
        const updatedLevels = await Promise.all(CHAPTER_LIST.map(async (lvl) => {
          const record = await getBestScoreByChapter(user.uid, lvl.chapter);
          // Điều kiện đắc đạo: Điểm >= 8.0 (80%)
          const isDone = record && (record.score / record.totalQuestions) >= 0.8;
          return { ...lvl, status: isDone ? 'completed' : 'active' };
        }));

        // Logic khóa các tầng chưa tới: Nếu tầng trước chưa xong thì tầng sau bị 'locked'
        for (let i = 1; i < updatedLevels.length; i++) {
          if (updatedLevels[i-1].status !== 'completed') {
            updatedLevels[i].status = 'locked';
          }
        }
        setLevels(updatedLevels);
      } catch (error) {
        console.error("Linh khí gián đoạn:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProgress();
  }, [user]);

  if (loading) return (
    <div className="h-[60vh] flex flex-col items-center justify-center text-zen-teal gap-4">
      <Loader2 className="animate-spin" size={40} />
      <p className="font-bold uppercase tracking-widest text-xs">Đang triệu hồi Thần Thụ...</p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-6">
       <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl font-serif font-black text-[#2DD4BF] uppercase tracking-[0.3em]">Thần Thụ Ngộ Đạo</h2>
          <p className="text-sm text-gray-400 font-bold italic">— Cây tri thức dẫn lối đến đỉnh cao khảo hạch —</p>
       </div>
       
       <div className="relative flex flex-col items-center">
          <div className="absolute w-1.5 h-full bg-gradient-to-b from-[#2DD4BF]/30 via-[#FFEDD5] to-transparent top-0 z-0 rounded-full"></div>

          {levels.map((level, index) => (
            <motion.div 
              key={level.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              className={`relative z-10 flex items-center gap-12 mb-16 w-full ${index % 2 === 0 ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className="w-1/2 flex justify-center">
                <div className={`group p-8 rounded-[40px] shadow-xl border-4 w-full max-w-xs transition-all relative overflow-hidden backdrop-blur-md ${
                  level.status === 'completed' ? 'bg-white dark:bg-gray-800 border-[#2DD4BF]' : 
                  level.status === 'active' ? 'bg-[#FFEDD5]/30 border-[#2DD4BF] border-dashed animate-pulse' : 'bg-gray-100/50 border-gray-200 grayscale opacity-50'
                }`}>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Tầng {level.id}</span>
                    {level.status === 'completed' ? <CheckCircle2 className="text-[#2DD4BF]" size={20} /> : <Lock className="text-gray-300" size={20} />}
                  </div>
                  <h4 className="font-serif font-black text-lg text-[#334155] dark:text-white uppercase mb-1">{level.title}</h4>
                  <p className="text-[11px] font-bold text-[#2DD4BF] mb-4 uppercase">{level.chapter}</p>
                  <p className="text-xs text-gray-400 italic">"{level.desc}"</p>
                </div>
              </div>

              <div className={`w-14 h-14 rounded-full border-4 border-white dark:border-gray-900 shadow-2xl flex items-center justify-center z-20 transition-all ${
                 level.status === 'completed' ? 'bg-[#2DD4BF] scale-110' : 'bg-gray-200 text-gray-400'
              }`}>
                {level.status === 'completed' ? <Star size={20} className="text-white" fill="white" /> : <TreePine size={20} />}
              </div>
              <div className="w-1/2"></div>
            </motion.div>
          ))}
       </div>
    </div>
  );
};

export default KnowledgeTree;