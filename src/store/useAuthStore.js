import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: null, // Ban đầu chưa có ai đăng nhập
  isAuthenticated: false,
  isLoading: true, // Đang chờ load dữ liệu
  setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
  setLoading: (isLoading) => set({ isLoading }),
}));

export default useAuthStore;