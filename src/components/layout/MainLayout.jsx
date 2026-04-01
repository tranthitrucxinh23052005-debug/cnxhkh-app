import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { auth } from '../../services/firebase/config';
import useAuthStore from '../../store/useAuthStore';
import { 
  Sparkles, 
  Map, 
  LibraryBig, 
  Flower2, 
  Coffee, 
  LogOut, 
  Leaf, 
  Layers,
  TreePine,
  Sword,
  MessageCircle,
  BookOpen,
  Users
} from 'lucide-react';
import ThemeToggle from '../ThemeToggle'; // Nhúng nút chuyển Sáng/Tối

const MainLayout = () => {
  const user = useAuthStore((state) => state.user);
  const location = useLocation();

  const navItems = [
    { path: '/', name: 'Ký Ức Tiên Cảnh', icon: <LibraryBig size={20} /> },
    { path: '/mindmap', name: 'Vườn Tâm Thức', icon: <Map size={20} /> },
    { path: '/flashcards', name: 'Ngọc Giản', icon: <Layers size={20} /> },
    { path: '/knowledge-tree', name: 'Thần Thụ ', icon: <TreePine size={20} /> },
    { path: '/exam-setup', name: 'Đài Khảo Hạch', icon: <Sparkles size={20} /> },
    { path: '/quiz', name: 'Luyện Tâm ', icon: <Leaf size={20} /> },
    { path: '/pvp', name: 'Tiên Võ ', icon: <Sword size={20} /> },
    { path: '/forum', name: 'Luận Đạo ', icon: <MessageCircle size={20} /> },
    { path: '/documents', name: 'Kinh Nang ', icon: <BookOpen size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-immortal-sky dark:bg-[#0f172a] text-immortal-text dark:text-gray-200 font-serif flex overflow-hidden transition-all duration-700">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white/70 dark:bg-[#1e293b]/80 backdrop-blur-md border-r border-immortal-border dark:border-gray-700 flex flex-col z-20 shadow-immortal-glow dark:shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-colors duration-500">
        <div className="p-8 border-b border-immortal-border dark:border-gray-700 text-center bg-white/40 dark:bg-black/20">
          <h1 className="text-3xl font-bold text-zen-teal dark:text-immortal-peach tracking-tighter uppercase italic">CNXHKH</h1>
          <p className="text-xs mt-2 font-medium text-immortal-text/60 dark:text-gray-400 italic">Tên: <span className="text-zen-teal dark:text-immortal-peach">{user?.displayName || 'Bạn học'}</span></p>
          <div className="mt-3 text-[10px] bg-immortal-peach dark:bg-gray-800 text-immortal-text dark:text-immortal-peach rounded-full py-1 px-4 inline-block font-bold tracking-widest uppercase shadow-sm">
            Cảnh giới: Sơ nhập
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-3 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all duration-500 ${
                  isActive 
                  ? 'bg-zen-teal dark:bg-immortal-peach text-white dark:text-[#1e293b] shadow-md transform -translate-y-1' 
                  : 'text-immortal-text/50 dark:text-gray-400 hover:bg-immortal-mint dark:hover:bg-gray-800 hover:text-zen-teal dark:hover:text-immortal-peach hover:translate-x-1'
                }`}
              >
                {item.icon}
                <span className="text-sm tracking-tight">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-6 border-t border-immortal-border dark:border-gray-700 flex flex-col gap-3">
          <ThemeToggle />
          <button 
            onClick={() => {
              const audio = new Audio('/assets/audio-9.m4a');
              audio.play().catch(() => {});
              setTimeout(() => {
                auth.signOut();
              }, 3500);
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/50 dark:bg-black/30 text-immortal-text/40 dark:text-gray-400 border border-immortal-border dark:border-gray-700 rounded-2xl font-bold text-xs hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-500 transition-all duration-300"
          >
            <LogOut size={16} />
            Rời Khỏi Tiên Cảnh
          </button>
        </div>
      </aside>

      {/* Khu vực nội dung chính: Bồng bềnh mây trôi */}
<main className="flex-1 relative overflow-y-auto">
    
    {/* 🌌 LỚP NỀN THAY ĐỔI THEO CẢNH GIỚI (Light/Dark) */}
    <div className="absolute inset-0 z-0 transition-all duration-1000">
      {/* Ảnh nền Ban Ngày (Light Mode) */}
      <div className="absolute inset-0 bg-[url('/assets/lightmode.jpg')] bg-cover bg-center opacity-40 dark:opacity-0 transition-opacity duration-1000"></div>
      
      {/* Ảnh nền Ban Đêm (Dark Mode) */}
      <div className="absolute inset-0 bg-[url('/assets/darkmode.jpg')] bg-cover bg-center opacity-0 dark:opacity-60 transition-opacity duration-1000"></div>
      
      {/* Lớp phủ sương mù (Overlay) để chữ luôn rõ nét */}
      <div className="absolute inset-0 bg-white/20 dark:bg-[#0f172a]/40 backdrop-blur-[1px]"></div>
    </div>

    {/* Nội dung thực tế */}
    <div className="relative z-10 p-8 min-h-full">
        <Outlet /> 
    </div>
</main>
    </div>
  );
};

export default MainLayout;