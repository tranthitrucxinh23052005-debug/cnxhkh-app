import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Book, ExternalLink, ShieldCheck } from 'lucide-react';

const Documents = () => {
  const docs = [
    { id: 1, title: "Giáo trình CNXHKH (Chuẩn)", size: "2.4 MB", type: "PDF" },
    { id: 2, title: "Đề cương ôn tập 7 chương", size: "1.1 MB", type: "DOCX" },
    { id: 3, title: "Tài liệu tham khảo PLO2", size: "850 KB", type: "PDF" },
  ];

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-3xl font-serif font-black text-[#2DD4BF] uppercase tracking-widest">Kinh Nang Tri Thức</h2>
        <p className="text-xs italic text-gray-400 font-bold uppercase tracking-tighter">— Lưu trữ mật tịch tu luyện —</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {docs.map((doc) => (
          <motion.div 
            key={doc.id}
            whileHover={{ scale: 1.02 }}
            className="bg-white/80 dark:bg-gray-800 p-6 rounded-[30px] border-2 border-transparent hover:border-[#2DD4BF] shadow-sm flex items-center justify-between backdrop-blur-md transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="p-4 bg-[#F0FDF4] dark:bg-gray-700 rounded-2xl text-[#2DD4BF]">
                <FileText size={28} />
              </div>
              <div>
                <h4 className="font-bold text-immortal-text dark:text-white text-sm">{doc.title}</h4>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{doc.type} • {doc.size}</p>
              </div>
            </div>
            <button className="p-3 hover:bg-[#2DD4BF] hover:text-white text-[#2DD4BF] rounded-xl transition-all border border-[#2DD4BF]/20">
              <Download size={20} />
            </button>
          </motion.div>
        ))}

        {/* Thẻ liên kết ngoài */}
        <motion.div className="md:col-span-2 bg-[#FFEDD5]/30 p-8 rounded-[40px] border-2 border-dashed border-[#FFEDD5] flex flex-col items-center text-center space-y-4">
           <ShieldCheck className="text-[#FFEDD5]" size={40} />
           <h4 className="font-serif font-bold text-immortal-text uppercase">Thư Viện Pháp Bảo Trực Tuyến</h4>
           <p className="text-xs text-gray-500 max-w-md">Truy cập vào kho lưu trữ của Học viện để xem thêm các bài giảng điện tử và video thực tế.</p>
           <button className="flex items-center gap-2 text-xs font-black text-[#2DD4BF] uppercase tracking-widest hover:underline">
             Khám phá ngay <ExternalLink size={14} />
           </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Documents;