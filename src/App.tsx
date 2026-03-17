import React, { useState, useRef } from 'react';
import { Settings, Plus, Home, Users, MessageCircle, User, LayoutGrid, List, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useGesture } from '@use-gesture/react';

// Mock data for the timeline
const timelineData = [
  {
    month: '10',
    items: [
      { day: '30', img: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=500&h=500&fit=crop' },
      { day: '28', img: null }, // No image record
      { day: '25', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=500&h=500&fit=crop' },
      { day: '24', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=500&h=500&fit=crop' },
      { day: '22', img: null },
      { day: '18', img: 'https://images.unsplash.com/photo-1503435980610-a51f3ddfee50?q=80&w=500&h=500&fit=crop' },
      { day: '15', img: null },
      { day: '12', img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=500&h=500&fit=crop' },
      { day: '10', img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=500&h=500&fit=crop' },
      { day: '8', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=500&h=500&fit=crop' },
      { day: '7', img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=500&h=500&fit=crop' },
      { day: '5', img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=500&h=500&fit=crop' },
    ]
  },
  {
    month: '9',
    items: [
      { day: '30', img: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=500&h=500&fit=crop' },
      { day: '28', img: null },
      { day: '25', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=500&h=500&fit=crop' },
      { day: '24', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=500&h=500&fit=crop' },
    ]
  },
  {
    month: '8',
    items: [
      { day: '24', img: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=500&h=500&fit=crop' },
      { day: '20', img: null },
      { day: '18', img: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?q=80&w=500&h=500&fit=crop' },
      { day: '16', img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=500&h=500&fit=crop' },
      { day: '15', img: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=500&h=500&fit=crop' },
      { day: '14', img: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=500&h=500&fit=crop' },
      { day: '13', img: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=500&h=500&fit=crop' },
    ]
  }
];

const tabs = ['作品', '日常', '推荐', '收藏', '喜欢'];

export default function App() {
  const [activeTab, setActiveTab] = useState('日常');
  const [viewMode, setViewMode] = useState<'list' | 'thumbnail'>('list');
  const [pinchScale, setPinchScale] = useState(1);
  const [selectedImage, setSelectedImage] = useState<{ img: string; month: string; day: string } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGesture(
    {
      onPinch: ({ active, movement: [ms], memo = { triggered: false } }) => {
        if (active) {
          setPinchScale(Math.max(0.7, Math.min(1.3, ms)));
          if (!memo.triggered) {
            if (ms > 1.2 && viewMode === 'thumbnail') {
              setViewMode('list');
              memo.triggered = true;
            } else if (ms < 0.8 && viewMode === 'list') {
              setViewMode('thumbnail');
              memo.triggered = true;
            }
          }
        } else {
          setPinchScale(1);
        }
        return memo;
      },
      onWheel: ({ active, ctrlKey, movement: [_, my] }) => {
        if (ctrlKey) {
          if (active) {
            const s = 1 - my / 100;
            setPinchScale(Math.max(0.7, Math.min(1.3, s)));
          } else {
            const s = 1 - my / 100;
            if (s > 1.15 && viewMode === 'thumbnail') {
              setViewMode('list');
            } else if (s < 0.85 && viewMode === 'list') {
              setViewMode('thumbnail');
            }
            setPinchScale(1);
          }
        }
      },
    },
    {
      target: containerRef,
      eventOptions: { passive: false },
    }
  );

  return (
    <div className="min-h-screen bg-[#F2F2F2] flex items-center justify-center py-10 font-sans antialiased">
      {/* iPhone 15 Pro Frame */}
      <div className="w-[393px] h-[852px] bg-white rounded-[48px] shadow-[0_0_0_12px_#1a1a1a,0_0_0_14px_#333,0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden relative flex flex-col">
        {/* Dynamic Island */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[120px] h-[35px] bg-black rounded-full z-[100]" />
        
        {/* Inner Content with Scroll */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth bg-white select-none touch-pan-y">
          {/* Status Bar Placeholder */}
          <div className="h-[44px] w-full bg-white sticky top-0 z-[60]" />

      {/* Top Navigation */}
      <nav className="sticky top-[44px] z-50 bg-white border-b border-gray-100">
        <div className="flex justify-between items-center h-[44px] px-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative h-full flex items-center text-[15px] transition-colors ${
                activeTab === tab ? 'text-black font-bold' : 'text-gray-400 font-medium'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-[-4px] right-[-4px] h-[3px] bg-black rounded-full"
                />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="pb-24">
        {activeTab === '日常' ? (
          <>
            {/* Recent 7 Days Section */}
            <div className="px-4 pt-4 pb-2">
              <div className="flex justify-between items-start mb-6">
                <div className="flex flex-col">
                  <h2 className="text-[13.6px] font-medium">最近 7 天</h2>
                </div>
                <div className="flex items-center gap-4 mt-0.5">
                  <button className="flex items-center gap-1 text-gray-400 text-[14px]">
                    <Settings size={16} strokeWidth={2} />
                    <span>权限设置</span>
                  </button>
                </div>
              </div>

              {/* Post Daily Card Stack */}
              <div className="relative w-[100px] h-[128px] mb-[-7px] ml-2 origin-top-left scale-90 -translate-y-2.5">
                <div className="absolute inset-0 bg-white border border-gray-100 rounded-2xl shadow-sm transform -rotate-6 translate-x-[-8px] translate-y-[-4px] opacity-30" />
                <div className="absolute inset-0 bg-white border border-gray-100 rounded-2xl shadow-sm transform -rotate-3 translate-x-[-4px] translate-y-[-2px] opacity-60" />
                
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  className="absolute inset-0 bg-[#F2F2F2] border border-gray-100 rounded-2xl flex flex-col items-center justify-center gap-2 shadow-sm"
                >
                  <div className="w-[20px] h-[20px] rounded-full bg-black flex items-center justify-center text-white">
                    <Plus size={12} strokeWidth={3} />
                  </div>
                  <span className="text-gray-500 text-[13px] font-medium">发日常</span>
                </motion.button>
              </div>
            </div>

            {/* View Switcher */}
            <motion.div
              ref={containerRef}
              animate={{ scale: pinchScale }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="touch-pan-y"
            >
              <AnimatePresence mode="wait">
                {viewMode === 'thumbnail' ? (
                  <motion.div
                    key="thumbnail"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-8"
                  >
                    {timelineData.map((section, sIdx) => (
                      <section key={section.month} className="px-4 flex gap-4">
                        {/* Left Column: Month + Dot Matrix */}
                        <motion.div 
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ 
                            type: 'spring', 
                            stiffness: 260, 
                            damping: 26,
                            delay: sIdx * 0.1 
                          }}
                          className="w-[76px] shrink-0 pt-1"
                        >
                          <motion.div 
                            layoutId={`month-${section.month}`}
                            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                            className="flex items-baseline gap-0.5 mb-3"
                          >
                            <span className="text-[23px] font-bold leading-none tracking-tight">{section.month}</span>
                            <span className="text-[12px] font-bold">月</span>
                          </motion.div>
                          
                          {/* Dot Matrix Visualization */}
                          <div className="bg-[#F9F9F9] p-2 rounded-[12px] border border-gray-50/50">
                            <div className="grid grid-cols-6 gap-[4px]">
                              {Array.from({ length: 30 }).map((_, i) => {
                                const dayNum = (i + 1).toString();
                                const dayRecord = section.items.find(item => item.day === dayNum);
                                const hasImage = dayRecord && dayRecord.img;
                                
                                return (
                                  <div 
                                    key={i} 
                                    className={`w-[5px] h-[5px] rounded-full transition-colors duration-300 ${
                                      hasImage ? 'bg-[#FF2D55]' : 'bg-[#E5E5E5]'
                                    }`}
                                  />
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>

                        {/* Right Column: Image Grid with vertical line */}
                        <div className="relative pl-4 flex-1">
                          {/* Vertical line */}
                          <div className="absolute left-0 top-2 bottom-0 w-[1.5px] bg-[#EDEDED]" />
                          
                          <div className="grid grid-cols-4 gap-x-2 gap-y-[13px]">
                            {section.items.filter(item => item.img).map((item, idx) => (
                              <div key={idx} className="flex flex-col items-center gap-1">
                                <span className="text-[11px] font-bold text-black opacity-90">{item.day}</span>
                                <motion.div
                                  layoutId={`img-${section.month}-${item.day}`}
                                  transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => setSelectedImage({ img: item.img!, month: section.month, day: item.day })}
                                  className="aspect-square w-full rounded-[12px] overflow-hidden bg-gray-50 shadow-sm cursor-pointer"
                                >
                                  <img
                                    src={item.img!}
                                    alt={`Moment ${item.day}`}
                                    className="w-full h-full object-cover"
                                    referrerPolicy="no-referrer"
                                  />
                                </motion.div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </section>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="list"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-8"
                  >
                    {timelineData.map((section) => (
                      <section key={section.month} className="flex px-4 gap-4">
                        {/* Month Label */}
                        <motion.div 
                          layoutId={`month-${section.month}`}
                          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                          className="w-10 pt-1 flex items-baseline gap-0.5 shrink-0"
                        >
                          <span className="text-[23px] font-bold leading-none">{section.month}</span>
                          <span className="text-[12px] font-bold">月</span>
                        </motion.div>

                        {/* 3-Column Grid */}
                        <div className="grid grid-cols-3 gap-[5px] flex-1">
                          {section.items.filter(item => item.img).map((item, idx) => (
                            <motion.div
                              key={idx}
                              layoutId={`img-${section.month}-${item.day}`}
                              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setSelectedImage({ img: item.img!, month: section.month, day: item.day })}
                              className="aspect-square bg-gray-50 overflow-hidden cursor-pointer"
                            >
                              <img
                                src={item.img!}
                                alt={`Moment ${item.day}`}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </motion.div>
                          ))}
                        </div>
                      </section>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </>
        ) : (
          <div className="min-h-[60vh]" />
        )}
      </main>

      {/* Image Viewer Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] flex flex-col bg-black overflow-hidden"
          >
            {/* Blurred Background */}
            <div 
              className="absolute inset-0 z-0 opacity-60 blur-3xl scale-110"
              style={{
                backgroundImage: `url(${selectedImage.img})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div className="absolute inset-0 z-0 bg-black/40" />

            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between px-4 pt-12 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20">
                  <img 
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&h=100&fit=crop" 
                    alt="Avatar" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-[15px]">设计小助手</span>
                  <span className="text-white/60 text-[12px]">{selectedImage.month}月{selectedImage.day}日</span>
                </div>
              </div>
              <button 
                onClick={() => setSelectedImage(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white border border-white/10"
              >
                <X size={20} />
              </button>
            </div>

            {/* Image Container (2:3 Aspect Ratio) */}
            <div className="relative z-10 flex-1 flex items-center justify-center px-0">
              <motion.div 
                layoutId={`img-${selectedImage.month}-${selectedImage.day}`}
                className="w-full aspect-[2/3] rounded-none overflow-hidden shadow-2xl bg-black/20"
              >
                <img 
                  src={selectedImage.img} 
                  alt="Full view" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
        </div>

        {/* Bottom Navigation Bar */}
        <nav className="absolute bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100">
          <div className="flex justify-around items-center h-[54px] px-1">
            <NavItem label="首页" />
            <NavItem label="朋友" />
            
            <div className="flex flex-col items-center justify-center">
              <motion.button 
                style={{ scale: 0.85 }}
                whileTap={{ scale: 0.8 }}
                className="w-[42px] h-[30px] bg-white border-[3px] border-black rounded-[8px] flex items-center justify-center"
              >
                <Plus size={22} strokeWidth={3} />
              </motion.button>
            </div>

            <NavItem label="消息" badge={4} />
            <NavItem label="我" active />
          </div>
          <div className="h-5 bg-white" />
        </nav>

        {/* Home Indicator */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-black rounded-full z-[100] opacity-20" />
      </div>
    </div>
  );
}

function NavItem({ label, badge, active }: { label: string; badge?: number; active?: boolean }) {
  return (
    <button className="relative flex items-center justify-center w-[70px] h-full">
      <div className="relative">
        <span className={`text-[16px] ${active ? 'text-black font-bold' : 'text-gray-500 font-medium'}`}>
          {label}
        </span>
        {badge && (
          <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 bg-[#FF2D55] text-white text-[10px] font-bold rounded-full flex items-center justify-center border-[1.5px] border-white">
            {badge}
          </span>
        )}
      </div>
    </button>
  );
}