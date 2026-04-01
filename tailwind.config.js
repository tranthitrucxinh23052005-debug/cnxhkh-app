/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', 
  theme: {
    extend: {
      colors: {
        // Bảng màu Tiên Cảnh Pastel - Dịu mắt & Bay bổng
        'immortal-sky': '#E0F2FE',   // Xanh mây nhạt thanh khiết
        'immortal-peach': '#FFEDD5', // Hồng tiên đào nhẹ nhàng
        'immortal-mint': '#F0FDF4',  // Xanh bạc hà tươi mát
        'immortal-purple': '#FAF5FF', // Tím oải hương thư thái
        'immortal-gold': '#FEF3C7',   // Vàng nắng ban mai
        'immortal-text': '#334155',   // Xám đá cuội (dễ nhìn, không gắt)
        'immortal-border': '#E2E8F0', // Đường viền mờ ảo
        'zen-teal': '#2DD4BF',        // Xanh ngọc lục bảo (điểm nhấn)
      },
      fontFamily: {
        // Font chữ tròn trịa, hiện đại và nhẹ nhàng
        serif: ['"Lora"', 'serif'], 
        sans: ['"Quicksand"', 'sans-serif'],
        accent: ['"Comfortaa"', 'cursive'], // Cho các chi tiết bay bổng
      },
      backgroundImage: {
        // Nền mây trời nhẹ nhàng thay cho họa tiết cũ
        'cloud-pattern': "url('/assets/images/clouds-soft.jpg')", 
      },
      boxShadow: {
        // Đổ bóng mềm mại như sương mù
        'immortal-glow': '0 10px 30px -5px rgba(45, 212, 191, 0.2)',
      }
    },
  },
  plugins: [],
}