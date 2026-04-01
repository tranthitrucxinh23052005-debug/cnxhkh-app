import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ReactFlow, { 
  Handle, Position, ReactFlowProvider, useReactFlow, 
  Background, Controls, MiniMap,
  useNodesState, useEdgesState 
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Leaf, X, Sparkles, Zap } from 'lucide-react';

import { getBestScoreByChapter } from '../../services/firebase/database'; 
import useAuthStore from '../../store/useAuthStore';

// --- Cấu hình Cảnh Giới ---
const RANKS = [
  { min: 0, title: "Luyện Khí Kỳ", icon: "🌱" },
  { min: 15, title: "Trúc Cơ Kỳ", icon: "🌿" },
  { min: 30, title: "Kết Đan Kỳ", icon: "💧" },
  { min: 45, title: "Nguyên Anh Kỳ", icon: "🌸" },
  { min: 60, title: "Hóa Thần Kỳ", icon: "✨" },
  { min: 75, title: "Luyện Hư Kỳ", icon: "🎐" },
  { min: 85, title: "Hợp Thể Kỳ", icon: "🌙" },
  { min: 95, title: "Đại Thừa", icon: "☀️" },
  { min: 100, title: "Độ Kiếp", icon: "☁️" },
];

const SPIRIT_DIALOGS = [
  { id: 2, text: "Chào bạn. Mừng bạn bước vào Vườn Tâm Thức.", audio: "assets/audio-2.m4a" },
  { id: 3, text: "Chương này chứa linh khí mạnh, hãy cẩn trọng.", audio: "assets/audio-3.m4a" },
];

// --- 1. GIAO DIỆN NỐT CHƯƠNG (ĐÃ VÁ LỖI ĐÓNG THẺ) ---
const SecretNode = ({ data, selected }) => {
  return (
    <motion.div 
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className={`relative px-10 py-8 min-w-[350px] rounded-[40px] border-4 transition-all duration-500 backdrop-blur-xl cursor-pointer flex flex-col items-center text-center shadow-xl ${
        selected 
          ? 'bg-[#2DD4BF] text-white border-white scale-105 shadow-[0_0_50px_rgba(45,212,191,0.5)] z-50' 
          : 'bg-white/90 dark:bg-[#1e293b]/90 text-[#334155] dark:text-gray-200 border-[#2DD4BF]/30 hover:border-[#2DD4BF]'
      }`}
    >
      {data.isCompleted && (
        <div className="absolute -top-8 -right-8 text-4xl animate-bounce drop-shadow-md">🌸</div>
      )}

      <Handle type="target" position={Position.Top} className="!w-3 !h-3 !bg-[#2DD4BF] border-2 border-white" />
      <Sparkles size={24} className={`mb-2 ${selected ? 'text-white' : 'text-[#2DD4BF]'}`} />
      <div className="text-xl font-black uppercase tracking-wider leading-tight font-serif">{data.label}</div>
      <Handle type="source" position={Position.Bottom} className="!w-3 !h-3 !bg-[#2DD4BF] border-2 border-white" />
    </motion.div>
  );
};

const nodeTypes = { secret: SecretNode };

// --- 2. QUY HOẠCH TỌA ĐỘ (DỌC TẬP TRUNG) ---
const initialNodes = [
  { id: '1', type: 'secret', position: { x: 450, y: 100 }, data: { label: 'CNXH Khoa học' } },
  { id: '2', type: 'secret', position: { x: 500, y: 550 }, data: { label: 'Chương 1: Nhập môn' } },
  { id: '3', type: 'secret', position: { x: 400, y: 1000 }, data: { label: 'Chương 2: Sứ mệnh' } },
  { id: '4', type: 'secret', position: { x: 500, y: 1450 }, data: { label: 'Chương 3: Quá độ' } },
  { id: '5', type: 'secret', position: { x: 400, y: 1900 }, data: { label: 'Chương 4: Nhà nước' } },
  { id: '6', type: 'secret', position: { x: 500, y: 2350 }, data: { label: 'Chương 5: Cơ cấu' } },
  { id: '7', type: 'secret', position: { x: 400, y: 2800 }, data: { label: 'Chương 6: Dân tộc' } },
  { id: '8', type: 'secret', position: { x: 500, y: 3250 }, data: { label: 'Chương 7: Gia đình' } },
];

const initialEdges = initialNodes.slice(0, -1).map((node, i) => ({
  id: `e${node.id}`,
  source: node.id,
  target: initialNodes[i+1].id,
  animated: true,
  style: { stroke: '#2DD4BF', strokeWidth: 6, strokeDasharray: '12 8', opacity: 0.5 },
}));

const Mindmap = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);
  const [rank, setRank] = useState(RANKS[0]);
  const [petDialog, setPetDialog] = useState(null);

  const { setCenter, fitView } = useReactFlow();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  const audioRef = useRef(new Audio());
  const cache = useRef(new Map());

  const speak = useCallback((id) => {
    const d = SPIRIT_DIALOGS.find(x => x.id === id);
    if (!d) return;
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setPetDialog(d.text);
    audioRef.current.src = `${window.location.origin}/${d.audio}`;
    audioRef.current.play().catch(()=>{});
    audioRef.current.onended = () => setPetDialog(null);
  }, []);

  const getScore = async (chapter) => {
    if (cache.current.has(chapter)) return cache.current.get(chapter);
    const res = await getBestScoreByChapter(user.uid, chapter);
    cache.current.set(chapter, res);
    return res;
  };

  useEffect(() => {
    if (!user?.uid) return;
    let mounted = true;
    const load = async () => {
      let done = 0;
      const updated = await Promise.all(initialNodes.map(async (n) => {
        const r = await getScore(n.data.label);
        const ok = r && (Number(r.score) / Number(r.totalQuestions) >= 0.8);
        if (ok) done++;
        return { ...n, data: { ...n.data, isCompleted: !!ok } };
      }));
      if (mounted) {
        setNodes(updated);
        const prog = Math.round((done / initialNodes.length) * 100);
        setRank([...RANKS].reverse().find(r => prog >= r.min) || RANKS[0]);
        setTimeout(() => {
          fitView({ padding: 0.8, duration: 1000 });
          speak(2);
        }, 500);
      }
    };
    load();
    return () => { mounted = false; audioRef.current.pause(); };
  }, [user?.uid, fitView]);

  return (
    <div className="w-full h-screen relative bg-[#F0FDFA] dark:bg-[#0f172a] overflow-hidden">
      
      <ReactFlow 
        nodes={nodes} edges={edges}
        onNodesChange={onNodesChange}
        nodeTypes={nodeTypes}
        onNodeClick={(e, n) => {
          setSelectedNode(n);
          setCenter(n.position.x + 175, n.position.y + 100, { zoom: 0.7, duration: 800 });
          if (Math.random() > 0.5) speak(3);
        }}
        onPaneClick={() => setSelectedNode(null)}
        
        panOnScroll={true} 
        zoomOnScroll={false}
        panOnDrag={[1, 2]}
        minZoom={0.3} maxZoom={1.2}
      >
        <Background variant="lines" gap={80} color="#2DD4BF" opacity={0.08} />
        <Controls position="bottom-left" className="!left-6 !bottom-6 scale-100 shadow-xl" />
        <MiniMap nodeColor={(n) => n.data?.isCompleted ? '#FBBF24' : '#2DD4BF'} className="!right-6 !bottom-40 rounded-xl" />
      </ReactFlow>

      {/* HUD GIAO DIỆN */}
      <div className="absolute top-8 left-10 pointer-events-none">
        <h1 className="text-4xl font-serif font-black text-[#2DD4BF] uppercase tracking-tighter opacity-80">Vườn Tâm Thức</h1>
        <div className="mt-2 flex items-center gap-2 bg-white/90 dark:bg-[#1e293b]/90 border-2 border-[#2DD4BF] px-4 py-2 rounded-full shadow-lg pointer-events-auto">
          <Zap size={16} className="text-[#2DD4BF] animate-pulse" />
          <span className="font-black text-[#2DD4BF] tracking-widest uppercase text-[10px]">
            Cảnh giới: {rank.icon} {rank.title}
          </span>
        </div>
      </div>

      {/* TINH LINH */}
      <div className="absolute bottom-8 right-10 flex flex-col items-end pointer-events-none">
        <AnimatePresence>
          {petDialog && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="bg-white/95 dark:bg-[#1e293b]/95 border-2 border-[#2DD4BF] p-5 shadow-xl mb-4 max-w-[280px] text-sm font-medium italic rounded-3xl pointer-events-auto"
            >
              "{petDialog}"
              <div className="absolute bottom-[-10px] right-12 w-5 h-5 bg-white dark:bg-[#1e293b] border-r-2 border-b-2 border-[#2DD4BF] rotate-45"></div>
            </motion.div>
          )}
        </AnimatePresence>
        <img src="/assets/tinhlinh.png" className="w-48 h-48 object-contain drop-shadow-xl" />
        <div className="mr-8 mt-1 px-4 py-1 bg-[#2DD4BF] text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-md">Thủy Tinh Linh</div>
      </div>

      {/* SIDEBAR TÓM TẮT */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            className="absolute right-0 top-0 h-full w-[450px] bg-white/95 dark:bg-[#0f172a]/95 border-l-[10px] border-[#2DD4BF] p-12 shadow-2xl flex flex-col justify-between backdrop-blur-2xl z-[100]"
          >
            <button onClick={() => setSelectedNode(null)} className="absolute top-8 right-8 p-3 bg-gray-100 rounded-full hover:bg-red-500 hover:text-white transition-all"><X size={24}/></button>
            <div className="mt-12 space-y-8">
              <h3 className="text-4xl font-serif font-black text-[#334155] dark:text-white leading-tight uppercase">{selectedNode.data.label}</h3>
              <div className="bg-[#F0FDFA] dark:bg-gray-800/50 p-8 rounded-[40px] text-lg italic text-gray-700 dark:text-gray-200 shadow-inner">
                Hào quang tri thức đang chờ TS khai phá tại chương này...
              </div>
            </div>
            <button onClick={() => navigate('/quiz', { state: { chapter: selectedNode.data.label } })} 
              className="w-full py-6 bg-[#2DD4BF] text-white text-xl font-black rounded-3xl shadow-xl flex items-center justify-center gap-3 uppercase active:scale-95 transition-all">
              <Leaf size={28} /> Khai mở tri thức
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MindmapWrapper = () => (
  <ReactFlowProvider>
    <Mindmap />
  </ReactFlowProvider>
);

export default MindmapWrapper;