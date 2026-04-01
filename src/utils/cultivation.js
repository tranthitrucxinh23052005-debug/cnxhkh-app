export const CULTIVATION_RANKS = [
  { level: 1, name: "Luyện Khí", minExp: 0, color: "#2DD4BF", icon: "🌱" },
  { level: 2, name: "Trúc Cơ", minExp: 1000, color: "#3B82F6", icon: "🌿" },
  { level: 3, name: "Kết Đan", minExp: 5000, color: "#A855F7", icon: "💧" },
  { level: 4, name: "Nguyên Anh", minExp: 15000, color: "#EC4899", icon: "🌸" },
  { level: 5, name: "Hóa Thần", minExp: 50000, color: "#EAB308", icon: "✨" },
  { level: 6, name: "Luyện Hư", minExp: 30000, color: "#8B5CF6", icon: "🎐" },
  { level: 7, name: "Hợp Thể", minExp: 60000, color: "#312E81", icon: "🌙" },
  { level: 8, name: "Đại Thừa", minExp: 120000, color: "#EF4444", icon: "☀️" },
  { level: 9, name: "Độ Kiếp", minExp: 250000, color: "#F8FAFC", icon: "☁️" }
];

export const getRankByExp = (exp) => {
  return [...CULTIVATION_RANKS].reverse().find(rank => exp >= rank.minExp) || CULTIVATION_RANKS[0];
};