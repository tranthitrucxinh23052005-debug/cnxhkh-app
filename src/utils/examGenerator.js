// src/utils/examGenerator.js

// Hàm xáo trộn mảng (Fisher-Yates Shuffle)
const shuffle = (array) => {
  return array.sort(() => Math.random() - 0.5);
};

export const generateExam = (bank, config) => {
  // config mẫu: { level1: 20, level2: 15, level3: 10, level4: 5 }
  let examQuestions = [];

  for (let i = 1; i <= 4; i++) {
    // 1. Lọc câu hỏi theo mức độ
    const levelPool = bank.filter(q => q.level === i);
    
    // 2. Xáo trộn nội bộ mức độ đó
    const shuffledPool = shuffle(levelPool);
    
    // 3. Lấy số lượng theo cấu hình
    const count = config[`level${i}`];
    examQuestions = [...examQuestions, ...shuffledPool.slice(0, count)];
  }

  // 4. Xáo trộn toàn bộ 50 câu lần cuối để mức độ khó dễ đan xen
  return shuffle(examQuestions);
};