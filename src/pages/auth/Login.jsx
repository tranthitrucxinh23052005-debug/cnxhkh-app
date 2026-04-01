import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigate } from 'react-router-dom'; 
import { loginWithGoogle, loginWithEmail, registerWithEmail } from '../../services/firebase/auth';
import useAuthStore from '../../store/useAuthStore';
import { Flower2, Leaf } from 'lucide-react';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const setUser = useAuthStore((state) => state.setUser);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  // Nhẹ bước vào Vườn Tâm Thức khi đã đắc đạo
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      let user;
      if (isLogin) {
        user = await loginWithEmail(email, password);
      } else {
        user = await registerWithEmail(email, password, name);
      }
      setUser(user);
    } catch (err) {
      if (err.code === 'auth/invalid-credential') {
        setError('Dường như có chút nhầm lẫn, bạn kiểm tra lại thông tin nhé.');
      } else if (err.code === 'auth/email-already-in-use') {
        setError('Hòm thư này đã được đăng ký mất rồi.');
      } else {
        setError('Mây mù che lối, có lỗi xảy ra: ' + err.message);
      }
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setError('');
      const user = await loginWithGoogle();
      setUser(user);
    } catch (err) {
      setError('Kết nối Google đang gặp chút gián đoạn: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center p-4 relative overflow-hidden font-sans text-[#334155]"
         style={{ backgroundImage: `url('/assets/lightmode.jpg')` }}>
      {/* Lớp màng mờ ảo thanh khiết */}
      <div className="absolute inset-0 bg-white/30 backdrop-blur-sm pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/80 p-8 rounded-[40px] border-t-8 border-[#FFEDD5] shadow-[0_15px_40px_rgba(45,212,191,0.2)] max-w-md w-full relative z-10 backdrop-blur-md"
      >
        <div className="flex justify-center mb-4 text-[#2DD4BF]">
          <Flower2 size={48} className="animate-[spin_10s_linear_infinite]" />
        </div>

        <h2 className="text-3xl font-serif text-[#2DD4BF] text-center mb-2 font-bold tracking-tight">
          {isLogin ? 'ĐÔNG A TIÊN CẢNH' : 'KHỞI TẠO TÂM THỨC'}
        </h2>
        <p className="text-center text-[#334155]/60 mb-6 text-xs font-medium uppercase tracking-widest italic">
          {isLogin ? 'Nhẹ bước vào vườn tri thức' : 'Bắt đầu hành trình chiêm nghiệm'}
        </p>
        
        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#FFEDD5]/50 border border-[#FFEDD5] text-[#334155]/80 text-center text-xs mb-4 p-3 rounded-xl font-medium italic">
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence>
            {!isLogin && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <label className="block text-[#2DD4BF] mb-1 text-xs font-bold uppercase tracking-widest flex items-center gap-1"><Leaf size={14}/> Danh Xưng</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-white/50 border-2 border-[#E2E8F0] rounded-2xl focus:border-[#2DD4BF] focus:bg-[#F0FDF4] outline-none text-[#334155] transition-all"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={!isLogin}
                  placeholder="Tiên hữu muốn được gọi là gì?"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="block text-[#2DD4BF] mb-1 text-xs font-bold uppercase tracking-widest flex items-center gap-1"><Leaf size={14}/> Thư Truyền Tin</label>
            <input 
              type="email" 
              className="w-full px-4 py-3 bg-white/50 border-2 border-[#E2E8F0] rounded-2xl focus:border-[#2DD4BF] focus:bg-[#F0FDF4] outline-none text-[#334155] transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Địa chỉ email của bạn"
            />
          </div>
          <div>
            <label className="block text-[#2DD4BF] mb-1 text-xs font-bold uppercase tracking-widest flex items-center gap-1"><Leaf size={14}/> Mật Ngữ</label>
            <input 
              type="password" 
              className="w-full px-4 py-3 bg-white/50 border-2 border-[#E2E8F0] rounded-2xl focus:border-[#2DD4BF] focus:bg-[#F0FDF4] outline-none text-[#334155] transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength="6"
              placeholder="Gìn giữ cẩn thận nhé"
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full py-4 mt-2 bg-[#2DD4BF] text-white rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-[#FFEDD5] hover:text-[#334155] transition-all duration-300 shadow-[0_10px_20px_rgba(45,212,191,0.2)]"
          >
            {isLogin ? 'Đăng Nhập' : 'Gia Nhập'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            className="text-[#334155]/50 hover:text-[#2DD4BF] text-xs font-bold uppercase tracking-widest transition-colors border-b border-transparent hover:border-[#2DD4BF] pb-1"
          >
            {isLogin ? 'Chưa có danh xưng? Đăng ký tại đây' : 'Đã là người quen? Nhẹ bước vào trong'}
          </button>
        </div>

        <div className="mt-8 border-t border-[#E2E8F0] pt-6">
          <button 
            onClick={handleGoogleLogin}
            type="button"
            className="w-full flex items-center justify-center gap-3 py-3 bg-white/50 border-2 border-[#E2E8F0] text-[#334155]/60 rounded-2xl hover:border-[#2DD4BF] hover:bg-[#F0FDF4] hover:text-[#2DD4BF] transition-all font-bold"
          >
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5 opacity-70" />
            <span className="text-xs uppercase tracking-widest">Đăng nhập với Google</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;