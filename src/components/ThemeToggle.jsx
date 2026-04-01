import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Ký ức hệ thống: Ghi nhớ xem bạn thích Sáng hay Tối
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center justify-center w-full gap-3 px-4 py-3 bg-white/50 dark:bg-black/40 text-zen-teal dark:text-immortal-peach border border-immortal-border dark:border-gray-700 rounded-2xl font-bold text-sm hover:bg-immortal-peach hover:text-immortal-text dark:hover:bg-gray-800 transition-all duration-300 backdrop-blur-sm"
    >
      {isDark ? (
        <>
          <Sun size={18} /> Về Tiên Cảnh (Sáng)
        </>
      ) : (
        <>
          <Moon size={18} /> Vào Huyền Cảnh (Tối)
        </>
      )}
    </button>
  );
};

export default ThemeToggle;