import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, User, Calendar, PlusCircle, Search, Hash } from 'lucide-react';

const Forum = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const posts = [
    { id: 1, author: "Tiên hữu TX", title: "Làm sao để nhớ 7 đặc trưng của CNXH?", content: "Mình hay bị nhầm ở đặc trưng về dân tộc và tôn giáo, có bài vè nào dễ nhớ không các đạo hữu?", replies: 12, date: "01/04/2026", tag: "Mẹo học tập" },
    { id: 2, author: "Vanh Đại Hiệp", title: "Cảnh báo: Đề thi khảo hạch chương 3 rất khó!", content: "Mọi người nhớ ôn kỹ phần Thời kỳ quá độ nhé, có mấy câu lừa về bản chất kinh tế đó.", replies: 8, date: "31/03/2026", tag: "Cảnh báo" },
    { id: 3, author: "Linh Nhi", title: "Tìm đồng môn lập tổ đội PvP đêm nay", content: "Cần tìm 1 đạo hữu tu vi cao để cùng leo hạng Đại Hội Tiên Võ lúc 21h.", replies: 5, date: "30/03/2026", tag: "Tổ đội" },
  ];

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-10">
      {/* Header Luận Đạo */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-white/40 dark:bg-black/20 p-8 rounded-[40px] backdrop-blur-md border border-white/50">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-4xl font-serif font-black text-[#2DD4BF] uppercase tracking-widest">Luận Đạo Các</h2>
          <p className="text-xs italic text-gray-400 font-medium uppercase tracking-tighter">Nơi chia sẻ tâm pháp và kết giao đạo hữu</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Tìm tâm pháp..."
              className="w-full pl-12 pr-4 py-3 bg-white/90 dark:bg-gray-800 rounded-2xl border-2 border-transparent focus:border-[#2DD4BF] outline-none text-sm transition-all shadow-inner"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="bg-[#2DD4BF] text-white p-3 md:px-6 rounded-2xl font-bold shadow-lg flex items-center gap-2 hover:bg-[#FFEDD5] hover:text-[#334155] transition-all active:scale-95">
            <PlusCircle size={20} /> <span className="hidden md:inline text-xs uppercase tracking-widest">Khai Đạo</span>
          </button>
        </div>
      </div>

      {/* Danh sách các thẻ thảo luận */}
      <div className="grid grid-cols-1 gap-6">
        {posts.map((post, idx) => (
          <motion.div 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -5, shadow: "0 20px 40px rgba(0,0,0,0.05)" }}
            className="group bg-white/80 dark:bg-[#1e293b]/80 p-8 rounded-[35px] border-2 border-transparent hover:border-[#2DD4BF]/30 shadow-sm backdrop-blur-md cursor-pointer transition-all relative overflow-hidden"
          >
            {/* Tag góc phải */}
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
               <Hash size={60} className="text-[#2DD4BF]" />
            </div>

            <div className="flex justify-between items-start mb-4">
              <div className="space-y-2">
                <span className="text-[10px] bg-[#F0FDF4] dark:bg-gray-800 text-[#2DD4BF] px-3 py-1 rounded-full font-black uppercase tracking-widest border border-[#2DD4BF]/20">
                  {post.tag}
                </span>
                <h3 className="text-xl font-bold text-[#334155] dark:text-gray-100 group-hover:text-[#2DD4BF] transition-colors leading-tight">
                  {post.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-6 italic leading-relaxed">
              "{post.content}"
            </p>

            <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-6 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                <span className="flex items-center gap-2 text-[#2DD4BF]">
                   <div className="w-6 h-6 rounded-full bg-[#2DD4BF] flex items-center justify-center text-[10px] text-white">
                      {post.author[0]}
                   </div>
                   {post.author}
                </span>
                <span className="flex items-center gap-1.5"><MessageCircle size={14} /> {post.replies} Đàm đạo</span>
              </div>
              <span className="flex items-center gap-1.5 text-[10px] font-medium text-gray-300 uppercase tracking-tighter">
                <Calendar size={14} /> {post.date}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Forum;