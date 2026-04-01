import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchQuestions } from "../../services/firebase/quiz";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send } from "lucide-react";

const shuffle = (arr) => [...arr].sort(() => 0.5 - Math.random());

export default function QuizPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        let data = await fetchQuestions();

        if (state?.difficulty && state.difficulty !== "all") {
          data = data.filter((q) => q.difficulty === state.difficulty);
        }

        const selected = shuffle(data).slice(0, state?.count || 10);
        setQuestions(selected);
      } catch (error) {
        console.error("Lỗi trích xuất dữ liệu Tiên Cảnh:", error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [state]);

  const handleAnswer = (qid, ans) => {
    setAnswers({ ...answers, [qid]: ans });
  };

  const submit = () => {
    if (window.confirm("Bạn đã hoàn thành bài chiêm nghiệm và muốn gửi kết quả chứ?")) {
      navigate("/quiz/result", {
        state: { questions, answers },
      });
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-immortal-sky flex flex-col items-center justify-center text-zen-teal font-bold tracking-widest uppercase">
      <div className="w-12 h-12 border-4 border-zen-teal border-t-transparent rounded-full animate-spin mb-4"></div>
      Đang trải mây trắng dẫn lối...
    </div>
  );

  return (
    <div className="min-h-screen bg-immortal-sky p-4 md:p-10 font-serif text-immortal-text">
      <div className="max-w-4xl mx-auto">
        {/* Header Luyện Tâm */}
        <header className="flex justify-between items-center mb-12 border-b-2 border-immortal-border pb-6 bg-white/40 p-6 rounded-2xl backdrop-blur-sm shadow-immortal-glow">
          <div>
            <h1 className="text-3xl font-bold text-zen-teal tracking-tight">LUYỆN TÂM TRI THỨC</h1>
            <p className="text-[12px] text-immortal-text/60 font-medium italic mt-1">Dành cho bạn | Cảnh giới: Sơ nhập</p>
          </div>
          <button 
            onClick={submit}
            className="bg-zen-teal text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-immortal-peach hover:text-immortal-text transition-all shadow-md active:scale-95 flex items-center gap-2"
          >
            <Send size={18} /> Gửi bài
          </button>
        </header>

        {/* Danh sách câu hỏi */}
        <div className="space-y-10 mb-20">
          {questions.map((q, index) => (
            <motion.div 
              key={q.id} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/70 p-8 rounded-3xl border border-immortal-border hover:border-zen-teal/40 transition-all duration-500 shadow-immortal-glow group backdrop-blur-sm"
            >
              <h2 className="text-xl font-bold text-immortal-text mb-6 leading-relaxed">
                <span className="text-zen-teal mr-3 italic text-2xl font-accent">#{index + 1}</span> {q.content}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {q.answers.map((a, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(q.id, a)}
                    className={`block w-full text-left p-5 text-sm font-semibold border-2 transition-all duration-300 rounded-2xl ${
                      answers[q.id] === a
                      ? "bg-immortal-gold border-zen-teal text-immortal-text shadow-md"
                      : "bg-white/50 border-immortal-border text-immortal-text/70 hover:border-zen-teal/30 hover:bg-immortal-mint"
                    }`}
                  >
                    <span className="mr-3 opacity-40 font-accent">{String.fromCharCode(65 + i)}.</span> {a}
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center py-10 border-t border-immortal-border">
            <p className="text-[12px] text-immortal-text/40 font-medium italic tracking-widest flex items-center justify-center gap-2">
              <Sparkles size={14} /> Mây trắng vẫn trôi, tâm bạn vẫn sáng.
            </p>
        </div>
      </div>
    </div>
  );
}