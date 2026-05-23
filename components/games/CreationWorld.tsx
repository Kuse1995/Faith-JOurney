
import React, { useState, useRef, useEffect } from 'react';
import { 
  Sun, Moon, Cloud, Star, Droplets, Trash2, Camera, RefreshCw, 
  Move, Maximize, RotateCw, GripHorizontal, Check, ArrowLeft, ArrowRight,
  Plus, Minus, X, Play, Wand2
} from 'lucide-react';
import { audioService } from '../../services/audioService';

// --- DATA & CONFIG ---

type AnimType = 'float' | 'swim' | 'sway' | 'pulse' | 'none';

interface Sticker {
  id: number;
  emoji: string;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  scale: number;
  rotation: number;
  flip: boolean;
  anim: AnimType;
}

interface DayConfig {
  id: number;
  title: string;
  verse: string;
  bg: string;
  // Colors for Canvas Snapshot generation
  canvasColors: string[]; 
  canvasGradientType: 'linear' | 'radial';
  tools: { emoji: string; anim: string }[];
}

const DAYS: DayConfig[] = [
  { 
    id: 1, 
    title: 'Day 1: Light', 
    verse: "God said, 'Let there be light,' and there was light.", 
    bg: 'bg-gradient-to-b from-slate-900 to-amber-200', 
    canvasColors: ['#0f172a', '#fde68a'],
    canvasGradientType: 'linear',
    tools: [
      { emoji: '☀️', anim: 'pulse' }, { emoji: '🌕', anim: 'float' }, { emoji: '✨', anim: 'pulse' }, 
      { emoji: '⚡', anim: 'pulse' }, { emoji: '☁️', anim: 'float' }
    ] 
  },
  { 
    id: 2, 
    title: 'Day 2: Sky & Water', 
    verse: "God made the vault and separated the water under the vault from the water above it.", 
    bg: 'bg-gradient-to-b from-sky-300 via-blue-300 to-blue-600',
    canvasColors: ['#7dd3fc', '#93c5fd', '#2563eb'], 
    canvasGradientType: 'linear',
    tools: [
      { emoji: '☁️', anim: 'float' }, { emoji: '🌧️', anim: 'float' }, { emoji: '🌊', anim: 'sway' }, 
      { emoji: '💨', anim: 'float' }, { emoji: '💧', anim: 'float' }
    ] 
  },
  { 
    id: 3, 
    title: 'Day 3: Land & Plants', 
    verse: "Let the water under the sky be gathered to one place, and let dry ground appear.", 
    bg: 'bg-gradient-to-b from-sky-200 via-green-200 to-green-700', 
    canvasColors: ['#bae6fd', '#bbf7d0', '#15803d'],
    canvasGradientType: 'linear',
    tools: [
      { emoji: '🌳', anim: 'sway' }, { emoji: '🌲', anim: 'sway' }, { emoji: '🌵', anim: 'none' }, 
      { emoji: '🌻', anim: 'sway' }, { emoji: '🌹', anim: 'none' }, { emoji: '🍄', anim: 'none' }, 
      { emoji: '🪨', anim: 'none' }, { emoji: '🏔️', anim: 'none' }
    ] 
  },
  { 
    id: 4, 
    title: 'Day 4: Sun, Moon, Stars', 
    verse: "God made two great lights—the greater light to govern the day and the lesser light to govern the night.", 
    bg: 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-purple-900 to-slate-900', 
    canvasColors: ['#0f172a', '#581c87', '#0f172a'],
    canvasGradientType: 'radial',
    tools: [
      { emoji: '☀️', anim: 'pulse' }, { emoji: '🌙', anim: 'float' }, { emoji: '⭐', anim: 'pulse' }, 
      { emoji: '🌟', anim: 'pulse' }, { emoji: '☄️', anim: 'float' }, { emoji: '🪐', anim: 'float' }
    ] 
  },
  { 
    id: 5, 
    title: 'Day 5: Birds & Fish', 
    verse: "Let the water teem with living creatures, and let birds fly above the earth.", 
    bg: 'bg-gradient-to-b from-sky-300 via-teal-200 to-blue-800', 
    canvasColors: ['#7dd3fc', '#99f6e4', '#1e40af'],
    canvasGradientType: 'linear',
    tools: [
      { emoji: '🦅', anim: 'float' }, { emoji: '🦜', anim: 'float' }, { emoji: '🦉', anim: 'none' },
      { emoji: '🐟', anim: 'swim' }, { emoji: '🐬', anim: 'swim' }, { emoji: '🐳', anim: 'swim' }, 
      { emoji: '🐙', anim: 'sway' }, { emoji: '🦀', anim: 'none' }
    ] 
  },
  { 
    id: 6, 
    title: 'Day 6: Animals & Man', 
    verse: "God made the wild animals... and God created mankind in his own image.", 
    bg: 'bg-gradient-to-b from-green-300 via-amber-100 to-amber-700', 
    canvasColors: ['#86efac', '#fef3c7', '#b45309'],
    canvasGradientType: 'linear',
    tools: [
      { emoji: '🦁', anim: 'none' }, { emoji: '🐘', anim: 'none' }, { emoji: '🦒', anim: 'none' }, 
      { emoji: '🦓', anim: 'swim' }, { emoji: '🐒', anim: 'sway' }, { emoji: '🐇', anim: 'none' },
      { emoji: '👨', anim: 'none' }, { emoji: '👩', anim: 'none' }, { emoji: '👶', anim: 'none' }
    ] 
  },
  { 
    id: 7, 
    title: 'Day 7: Rest', 
    verse: "By the seventh day God had finished the work he had been doing; so on the seventh day he rested.", 
    bg: 'bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200', 
    canvasColors: ['#c7d2fe', '#e9d5ff', '#fbcfe8'],
    canvasGradientType: 'linear',
    tools: [
      { emoji: '💤', anim: 'float' }, { emoji: '🛌', anim: 'none' }, { emoji: '😌', anim: 'none' }, 
      { emoji: '⛪', anim: 'none' }, { emoji: '🙏', anim: 'none' }
    ] 
  },
];

const CreationWorld: React.FC = () => {
  const [currentDayIdx, setCurrentDayIdx] = useState(0);
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isSnapshot, setIsSnapshot] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const dragInfo = useRef<{ id: number; startX: number; startY: number; initX: number; initY: number } | null>(null);

  const currentDay = DAYS[currentDayIdx];

  // --- ACTIONS ---

  const addSticker = (emoji: string, anim: string) => {
    const newSticker: Sticker = {
      id: Date.now() + Math.random(), 
      emoji,
      x: 50 + (Math.random() * 10 - 5), // Center-ish
      y: 50 + (Math.random() * 10 - 5),
      scale: 1,
      rotation: 0,
      flip: false,
      anim: anim as AnimType,
    };
    setStickers(prev => [...prev, newSticker]);
    setSelectedId(newSticker.id);
    audioService.playInteractionSound();
  };

  const updateSticker = (id: number, updates: Partial<Sticker>) => {
    setStickers(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const removeSticker = (id: number) => {
    setStickers(prev => prev.filter(s => s.id !== id));
    if (selectedId === id) setSelectedId(null);
    audioService.playInteractionSound();
  };

  const clearCanvas = () => {
    if (confirm("Start over on this day?")) {
      setStickers([]);
      setSelectedId(null);
      audioService.playWrongSound();
    }
  };

  const handleNextDay = () => {
    if (currentDayIdx < DAYS.length - 1) {
      setShowLevelUp(true);
      audioService.playWinSound();
      
      setTimeout(() => {
        setCurrentDayIdx(prev => prev + 1);
        setShowLevelUp(false);
        // Optional: Keep stickers or clear them? Keeping them allows building a complex world.
        // Let's keep them to allow cumulative creation if desired, or users can clear.
      }, 2000);
    }
  };

  // --- SNAPSHOT GENERATION ---

  const downloadSnapshot = () => {
    if (!containerRef.current) return;
    
    // Create a temporary canvas
    const canvas = document.createElement('canvas');
    const width = 1200; 
    const height = 800; 
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Draw Background
    let gradient;
    if (currentDay.canvasGradientType === 'radial') {
       gradient = ctx.createRadialGradient(width/2, 0, width/10, width/2, height/2, height);
    } else {
       gradient = ctx.createLinearGradient(0, 0, 0, height);
    }
    
    const colors = currentDay.canvasColors;
    colors.forEach((c, i) => {
      gradient.addColorStop(i / (colors.length - 1), c);
    });
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 2. Draw Verse (Watermark style)
    ctx.font = 'italic 24px serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.textAlign = 'center';
    ctx.fillText(`"${currentDay.verse}"`, width / 2, 50);
    
    // 3. Draw Stickers
    stickers.forEach(s => {
      ctx.save();
      const x = (s.x / 100) * width;
      const y = (s.y / 100) * height;
      ctx.translate(x, y);
      
      // Apply transforms
      ctx.rotate((s.rotation * Math.PI) / 180);
      ctx.scale(s.flip ? -1 : 1, 1);
      
      const fontSize = 100 * s.scale; 
      ctx.font = `${fontSize}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(s.emoji, 0, 0);
      
      ctx.restore();
    });

    // 4. Logo / Footer
    ctx.font = 'bold 20px sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.textAlign = 'right';
    ctx.fillText("Created with FaithJourney Kids", width - 30, height - 30);

    const link = document.createElement('a');
    link.download = `my-creation-day-${currentDay.id}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const takeSnapshot = () => {
    setIsSnapshot(true);
    setSelectedId(null);
    audioService.playCorrectSound();
    
    setTimeout(() => {
        downloadSnapshot();
        setTimeout(() => setIsSnapshot(false), 500);
    }, 200);
  };

  // --- POINTER EVENTS (Robust Dragging) ---

  const handlePointerDown = (e: React.PointerEvent, id: number) => {
    e.preventDefault(); 
    e.stopPropagation();

    const sticker = stickers.find(s => s.id === id);
    if (!sticker || !containerRef.current) return;

    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);

    setSelectedId(id);
    setIsDragging(true);

    dragInfo.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      initX: sticker.x,
      initY: sticker.y
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragInfo.current || !containerRef.current) return;
    
    e.preventDefault();
    const { startX, startY, initX, initY, id } = dragInfo.current;
    
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const deltaX = ((e.clientX - startX) / rect.width) * 100;
    const deltaY = ((e.clientY - startY) / rect.height) * 100;

    const newX = Math.max(0, Math.min(100, initX + deltaX));
    const newY = Math.max(0, Math.min(100, initY + deltaY));

    updateSticker(id, {
      x: newX,
      y: newY
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!dragInfo.current) return;
    
    const { id } = dragInfo.current;
    
    const container = containerRef.current;
    if (container) {
       const rect = container.getBoundingClientRect();
       const x = (e.clientX - rect.left) / rect.width;
       const y = (e.clientY - rect.top) / rect.height;
       
       if (x > 0.85 && y > 0.85) {
         removeSticker(id);
         audioService.playWrongSound(); 
       }
    }

    dragInfo.current = null;
    setIsDragging(false);
  };

  // --- RENDER HELPERS ---
  
  const getAnimationClass = (anim: AnimType) => {
    switch(anim) {
      case 'float': return 'animate-float';
      case 'swim': return 'animate-swim';
      case 'sway': return 'animate-sway';
      case 'pulse': return 'animate-pulse-slow';
      default: return '';
    }
  };

  const selectedSticker = stickers.find(s => s.id === selectedId);

  return (
    <div className="w-full h-full bg-slate-50 flex flex-col font-fredoka select-none overflow-hidden touch-none">
      
      {/* Navigation Bar */}
      <div className="bg-white p-2 md:p-3 shadow-sm border-b border-slate-200 flex items-center justify-between z-30 shrink-0">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setCurrentDayIdx(prev => Math.max(0, prev - 1))}
            disabled={currentDayIdx === 0}
            className="p-2 rounded-full hover:bg-slate-100 disabled:opacity-30 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          
          <div className="text-center">
            <h2 className="text-sm md:text-lg font-bold text-slate-800 leading-none">{currentDay.title}</h2>
            <div className="flex gap-1 justify-center mt-1">
              {DAYS.map((_, i) => (
                <div key={i} className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full transition-colors ${i === currentDayIdx ? 'bg-amber-500' : 'bg-slate-200'}`} />
              ))}
            </div>
          </div>

          <button 
            onClick={() => setCurrentDayIdx(prev => Math.min(DAYS.length - 1, prev + 1))}
            disabled={currentDayIdx === DAYS.length - 1}
            className="p-2 rounded-full hover:bg-slate-100 disabled:opacity-30 transition-colors"
          >
            <ArrowRight size={20} />
          </button>
        </div>

        <div className="flex gap-2">
           <button 
             onClick={takeSnapshot}
             className="bg-blue-100 text-blue-600 p-2 rounded-full hover:bg-blue-200 transition" 
             title="Save Image"
           >
             <Camera size={20} />
           </button>
           <button 
             onClick={clearCanvas}
             className="bg-red-100 text-red-600 p-2 rounded-full hover:bg-red-200 transition"
             title="Clear All"
           >
             <RefreshCw size={20} />
           </button>
        </div>
      </div>

      {/* Main Workspace Layout - Column reverse for mobile (tools at bottom), Row for desktop */}
      <div className="flex-grow flex flex-col-reverse md:flex-row relative overflow-hidden">
        
        {/* Tools Sidebar - Bottom on Mobile, Left on Desktop */}
        <div className="bg-white border-t md:border-t-0 md:border-r border-slate-200 w-full md:w-24 h-20 md:h-full flex md:flex-col items-center p-2 md:py-6 gap-2 md:gap-4 z-30 shadow-2xl overflow-x-auto md:overflow-y-auto shrink-0 justify-center md:justify-start">
           {currentDay.tools.map((tool, i) => (
             <button
               key={i}
               onClick={() => addSticker(tool.emoji, tool.anim)}
               className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-slate-50 border-2 border-slate-100 hover:border-amber-400 hover:bg-amber-50 text-3xl md:text-4xl flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 shadow-sm shrink-0"
               title="Add Sticker"
             >
               {tool.emoji}
             </button>
           ))}
        </div>

        {/* The World Canvas Container */}
        <div className="flex-grow relative overflow-hidden cursor-crosshair bg-slate-100 touch-none">
            
            {/* CANVAS BACKGROUND & CONTENT */}
            <div 
              ref={containerRef}
              className={`absolute inset-0 ${currentDay.bg} transition-colors duration-1000 overflow-hidden`}
              onPointerDown={() => setSelectedId(null)}
            >
              {/* Trash Zone Indicator (Bottom Right of Canvas) */}
              <div className={`absolute bottom-0 right-0 p-4 md:p-8 transition-all duration-300 pointer-events-none z-40 ${isDragging ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                  <div className="w-16 h-16 md:w-24 md:h-24 bg-red-500/80 rounded-full flex items-center justify-center text-white border-4 border-white/50 shadow-2xl animate-pulse">
                    <Trash2 size={32} />
                  </div>
              </div>

              {/* Verse Overlay (Centered Top) */}
              {!isSnapshot && (
                <div className="absolute top-4 md:top-6 left-0 right-0 flex justify-center pointer-events-none z-10 px-4">
                  <div className="bg-black/20 backdrop-blur-md px-4 py-2 md:px-6 md:py-3 rounded-2xl md:rounded-3xl max-w-4xl shadow-sm border border-white/10">
                      <p className="text-white font-medium text-sm md:text-2xl drop-shadow-md italic font-serif text-center leading-relaxed whitespace-normal">
                        "{currentDay.verse}"
                      </p>
                  </div>
                </div>
              )}

              {/* Stickers Layer */}
              {stickers.map((s) => {
                const isBeingDragged = isDragging && selectedId === s.id;
                
                return (
                  <div
                    key={s.id}
                    onPointerDown={(e) => handlePointerDown(e, s.id)}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    // LAYER 1: Anchor & Positioning (The Fix)
                    // Using translate3d centered to ensure animations don't offset the drag handle
                    className="absolute w-24 h-24 flex items-center justify-center cursor-move touch-none select-none"
                    style={{ 
                      left: `${s.x}%`, 
                      top: `${s.y}%`, 
                      transform: 'translate3d(-50%, -50%, 0)', 
                      zIndex: selectedId === s.id ? 50 : 20,
                    }}
                  >
                    {/* LAYER 2: Animation (Float, Sway, etc) */}
                    <div className={`w-full h-full flex items-center justify-center ${isBeingDragged ? '' : getAnimationClass(s.anim)}`}>
                        
                        {/* LAYER 3: Content Transforms (Rotate, Scale, Flip) */}
                        <div 
                            className="relative flex items-center justify-center"
                            style={{
                              fontSize: `${4 * s.scale}rem`,
                              transform: `rotate(${s.rotation}deg) scaleX(${s.flip ? -1 : 1})`,
                              filter: selectedId === s.id ? 'drop-shadow(0 0 15px rgba(255,255,255,0.6))' : 'none',
                              lineHeight: 1,
                              transition: isBeingDragged ? 'none' : 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)'
                            }}
                        >
                          <span className="block">{s.emoji}</span>
                          
                          {/* Selection Border */}
                          {selectedId === s.id && !isSnapshot && (
                            <div className="absolute inset-0 -m-2 border-2 border-dashed border-white/60 rounded-xl pointer-events-none animate-pulse"></div>
                          )}
                        </div>
                    </div>
                  </div>
                );
              })}

              {/* Flash Effect for Snapshot */}
              {isSnapshot && (
                <div className="absolute inset-0 bg-white animate-[flash_0.5s_ease-out_forwards] z-50 pointer-events-none" />
              )}

              {/* Level Up Celebration Overlay */}
              {showLevelUp && (
                <div className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center animate-in fade-in">
                  <div className="bg-white p-8 rounded-[32px] text-center max-w-sm mx-4 animate-in zoom-in slide-in-from-bottom-10 duration-500 shadow-2xl border-4 border-amber-300">
                    <div className="text-8xl mb-4 animate-bounce">🌟</div>
                    <h2 className="text-4xl font-black text-amber-500 mb-2">Day Complete!</h2>
                    <p className="text-slate-600 text-xl font-medium">Great job! Let's see what God made next...</p>
                    <div className="mt-6 flex justify-center gap-2">
                      <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce delay-0"></div>
                      <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce delay-100"></div>
                      <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Floating Controls for Selected Item */}
            {selectedSticker && !isSnapshot && (
              <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-xl px-2 py-2 md:px-4 md:py-3 rounded-2xl shadow-2xl border border-slate-200 flex items-center gap-2 md:gap-4 z-40 animate-in slide-in-from-bottom-10 whitespace-nowrap overflow-x-auto max-w-[95%]">
                
                <div className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider hidden md:block">Size</span>
                  <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                    <button onClick={() => updateSticker(selectedSticker.id, { scale: Math.max(0.3, selectedSticker.scale - 0.1) })} className="p-2 hover:bg-white rounded shadow-sm text-slate-600"><Minus size={16} /></button>
                    <span className="w-6 md:w-8 text-center text-xs font-bold text-slate-700">{Math.round(selectedSticker.scale * 10)}</span>
                    <button onClick={() => updateSticker(selectedSticker.id, { scale: Math.min(4, selectedSticker.scale + 0.1) })} className="p-2 hover:bg-white rounded shadow-sm text-slate-600"><Plus size={16} /></button>
                  </div>
                </div>

                <div className="w-px h-8 bg-slate-200"></div>

                <div className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider hidden md:block">Turn</span>
                  <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                    <button onClick={() => updateSticker(selectedSticker.id, { rotation: selectedSticker.rotation - 45 })} className="p-2 hover:bg-white rounded shadow-sm text-slate-600"><RotateCw size={16} className="-scale-x-100" /></button>
                    <button onClick={() => updateSticker(selectedSticker.id, { rotation: selectedSticker.rotation + 45 })} className="p-2 hover:bg-white rounded shadow-sm text-slate-600"><RotateCw size={16} /></button>
                  </div>
                </div>

                <div className="w-px h-8 bg-slate-200"></div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => updateSticker(selectedSticker.id, { flip: !selectedSticker.flip })}
                    className={`p-2 md:p-3 rounded-xl transition ${selectedSticker.flip ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                    title="Flip Horizontal"
                  >
                    <GripHorizontal size={20} />
                  </button>
                  <button 
                    onClick={() => removeSticker(selectedSticker.id)}
                    className="p-2 md:p-3 rounded-xl bg-red-100 text-red-600 hover:bg-red-200 transition"
                    title="Delete"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
                
                <button 
                  onClick={() => setSelectedId(null)} 
                  className="ml-2 bg-green-500 hover:bg-green-600 text-white rounded-xl p-2 md:p-3 shadow-lg transition"
                >
                  <Check size={20} />
                </button>
              </div>
            )}

            {/* PROGRESSION BUTTON (Next Day) */}
            {!isSnapshot && !selectedSticker && currentDayIdx < DAYS.length - 1 && (
              <button
                onClick={handleNextDay}
                className="absolute bottom-4 right-4 md:bottom-6 md:left-6 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white px-4 py-2 md:px-8 md:py-4 rounded-full font-black shadow-xl transition transform hover:scale-105 active:scale-95 flex items-center gap-2 md:gap-3 z-40 border-4 border-white/20"
              >
                <span className="text-sm md:text-lg">Next Day</span> <ArrowRight size={20} strokeWidth={3} className="md:w-6 md:h-6" />
              </button>
            )}
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes swim {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(10px); }
        }
        @keyframes sway {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
        @keyframes flash {
          0% { opacity: 1; }
          100% { opacity: 0; }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-swim { animation: swim 2s ease-in-out infinite; }
        .animate-sway { animation: sway 3s ease-in-out infinite; transform-origin: bottom center; }
        .animate-pulse-slow { animation: pulse 3s infinite; }
        @keyframes pulse {
           0%, 100% { transform: scale(1); }
           50% { transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
};

export default CreationWorld;
