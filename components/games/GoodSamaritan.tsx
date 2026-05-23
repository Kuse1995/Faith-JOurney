
import React, { useState, useEffect } from 'react';
import { ArrowRight, Heart, HandHeart, Sparkles, RefreshCw, Volume2 } from 'lucide-react';
import { audioService } from '../../services/audioService';

interface Scene {
  id: number;
  text: string;
  subText?: string;
  visual: React.ReactNode;
  action: string;
  type: 'story' | 'interaction';
}

const GoodSamaritan: React.FC = () => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [healedCount, setHealedCount] = useState(0); // For the mini-game
  const [coinsGiven, setCoinsGiven] = useState(0);

  const totalHealsNeeded = 3;

  // Auto-speak scene text
  useEffect(() => {
    const scene = SCENES[sceneIdx];
    // Small delay to allow transition
    const timer = setTimeout(() => {
        audioService.speak(`${scene.text} ${scene.subText || ''}`);
    }, 500);
    return () => {
        clearTimeout(timer);
        audioService.stopSpeaking();
    };
  }, [sceneIdx]);

  const handleNext = () => {
    if (sceneIdx < SCENES.length - 1) {
      setSceneIdx(prev => prev + 1);
    }
  };

  const handleHeal = () => {
    audioService.playInteractionSound();
    setHealedCount(prev => prev + 1);
    if (healedCount + 1 >= totalHealsNeeded) {
        audioService.playWinSound();
        setTimeout(handleNext, 1000);
    }
  };

  const handleGiveCoin = () => {
    audioService.playInteractionSound();
    setCoinsGiven(prev => prev + 1);
    if (coinsGiven + 1 >= 2) {
        audioService.playWinSound();
        setTimeout(handleNext, 1000);
    }
  };

  const restart = () => {
    setSceneIdx(0);
    setHealedCount(0);
    setCoinsGiven(0);
  };

  // --- SCENE DEFINITIONS (Inside component to access state functions) ---
  const SCENES: Scene[] = [
    {
      id: 1,
      text: "A Jewish man was walking on a long, dusty road from Jerusalem to Jericho.",
      visual: (
        <div className="relative w-full h-64 flex items-center justify-center">
           <div className="absolute bottom-0 w-full h-4 bg-amber-700/20 rounded-full blur-md"></div>
           <div className="text-[120px] animate-[walk_4s_linear_infinite]">🚶‍♂️</div>
           <div className="absolute top-10 right-10 text-6xl opacity-50 animate-pulse">☀️</div>
        </div>
      ),
      action: "Start Journey",
      type: 'story'
    },
    {
      id: 2,
      text: "Suddenly, robbers attacked him! They took his clothes and hurt him, leaving him half dead.",
      visual: (
        <div className="relative w-full h-64 flex items-center justify-center">
           <div className="text-[100px] animate-bounce">🥷</div>
           <div className="text-[80px] absolute bottom-0 rotate-90 opacity-50 grayscale">🚶‍♂️</div>
           <div className="absolute top-0 right-20 text-6xl animate-ping">💥</div>
        </div>
      ),
      action: "Oh no!",
      type: 'story'
    },
    {
      id: 3,
      text: "A priest came down the road. He saw the man...",
      subText: "But he passed by on the other side.",
      visual: (
        <div className="relative w-full h-64">
           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[80px] rotate-90 grayscale opacity-70">🤕</div>
           {/* Priest walking away */}
           <div className="absolute bottom-10 left-10 text-[100px] animate-[walk-past_4s_linear_forwards]">👲</div>
        </div>
      ),
      action: "He didn't stop.",
      type: 'story'
    },
    {
      id: 4,
      text: "Then a Levite came to the place. He looked at him...",
      subText: "But he also passed by on the other side.",
      visual: (
        <div className="relative w-full h-64">
           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[80px] rotate-90 grayscale opacity-70">🤕</div>
           {/* Levite walking away faster */}
           <div className="absolute bottom-10 left-0 text-[100px] animate-[walk-past_3s_linear_forwards]">👳‍♂️</div>
        </div>
      ),
      action: "He didn't help either.",
      type: 'story'
    },
    {
      id: 5,
      text: "But a Samaritan came. When he saw the man, he felt deep compassion.",
      visual: (
        <div className="relative w-full h-64 flex items-center justify-center gap-8">
           <div className="text-[80px] rotate-90 grayscale opacity-70">🤕</div>
           <div className="flex flex-col items-center animate-in zoom-in slide-in-from-right duration-700">
              <div className="text-[100px]">👳🏽</div>
              <div className="text-[80px] -mt-4">🦓</div> {/* Donkey placeholder */}
           </div>
           <Heart className="absolute top-1/4 text-pink-500 animate-beat" size={64} fill="currentColor" />
        </div>
      ),
      action: "Help Him",
      type: 'story'
    },
    {
      id: 6,
      text: "The Samaritan bandaged his wounds, pouring on oil and wine.",
      subText: "Tap the items to heal the man.",
      visual: (
        <div className="relative w-full h-64 flex flex-col items-center justify-center">
           <div className="text-[100px] mb-8 transition-all duration-300" style={{ filter: healedCount === 3 ? 'none' : 'grayscale(100%)' }}>
             {healedCount === 3 ? '🤕' : '🤕'}
           </div>
           {healedCount < 3 ? (
             <div className="flex gap-4">
                <button onClick={handleHeal} className="bg-white p-4 rounded-full text-4xl shadow-lg hover:scale-110 transition animate-bounce delay-0">🧴</button>
                <button onClick={handleHeal} className="bg-white p-4 rounded-full text-4xl shadow-lg hover:scale-110 transition animate-bounce delay-100">🍷</button>
                <button onClick={handleHeal} className="bg-white p-4 rounded-full text-4xl shadow-lg hover:scale-110 transition animate-bounce delay-200">🩹</button>
             </div>
           ) : (
             <div className="text-green-600 font-bold text-2xl animate-in zoom-in">All Better!</div>
           )}
        </div>
      ),
      action: "Continue",
      type: 'interaction'
    },
    {
      id: 7,
      text: "He put the man on his own donkey, brought him to an inn and took care of him.",
      visual: (
        <div className="relative w-full h-64 flex items-center justify-center">
           <div className="text-[120px] animate-[rock_2s_infinite_ease-in-out]">🦓</div>
           <div className="absolute top-0 text-[60px] translate-y-4">🤕</div>
           <div className="text-[60px] ml-[-20px] self-end">👳🏽</div>
           <div className="absolute right-0 top-10 text-[80px]">🏨</div>
        </div>
      ),
      action: "Go to Inn",
      type: 'story'
    },
    {
      id: 8,
      text: "The next day he took out two coins and gave them to the innkeeper.",
      subText: "Tap to pay the innkeeper.",
      visual: (
        <div className="relative w-full h-64 flex items-center justify-center gap-10">
           <div className="text-[100px]">👳🏽</div>
           <div className="text-[100px]">👨‍🍳</div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-4">
              {coinsGiven < 1 && <button onClick={handleGiveCoin} className="text-5xl animate-bounce shadow-xl rounded-full bg-yellow-100 p-2">🪙</button>}
              {coinsGiven < 2 && <button onClick={handleGiveCoin} className="text-5xl animate-bounce delay-100 shadow-xl rounded-full bg-yellow-100 p-2">🪙</button>}
           </div>
        </div>
      ),
      action: "Pay",
      type: 'interaction'
    },
    {
      id: 9,
      text: "Jesus asked: 'Which of these three do you think was a neighbor to the man?'",
      subText: "The one who had mercy on him.",
      visual: (
        <div className="relative w-full h-64 flex flex-col items-center justify-center text-center">
           <div className="flex gap-4 mb-6">
             <div className="opacity-30 grayscale text-6xl">👲</div>
             <div className="opacity-30 grayscale text-6xl">👳‍♂️</div>
             <div className="scale-125 text-8xl drop-shadow-2xl animate-pulse">👳🏽</div>
           </div>
           <div className="bg-yellow-100 px-6 py-4 rounded-2xl border-2 border-yellow-300">
             <p className="text-2xl font-bold text-amber-800">"Go and do likewise."</p>
             <p className="text-sm text-amber-600 font-serif italic mt-1">- Luke 10:37</p>
           </div>
        </div>
      ),
      action: "Play Again",
      type: 'story'
    }
  ];

  const currentScene = SCENES[sceneIdx];
  const isInteraction = currentScene.type === 'interaction';
  const interactionComplete = (sceneIdx === 5 && healedCount >= 3) || (sceneIdx === 7 && coinsGiven >= 2);

  return (
    <div className="w-full h-full bg-amber-50 flex flex-col items-center relative overflow-hidden font-fredoka">
      {/* Background Decor */}
      <div className="absolute top-0 w-full h-1/2 bg-sky-200 -z-10"></div>
      <div className="absolute bottom-0 w-full h-1/2 bg-[#e6cfa3] -z-10 border-t-8 border-[#d4b483]"></div>
      
      {/* Clouds */}
      <div className="absolute top-10 left-10 text-white opacity-80 text-6xl animate-[float_20s_linear_infinite]">☁️</div>
      <div className="absolute top-20 right-20 text-white opacity-60 text-4xl animate-[float_25s_linear_infinite_reverse]">☁️</div>

      <div className="w-full max-w-4xl flex-grow flex flex-col p-6 relative z-10">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
           <div className="bg-white/80 backdrop-blur px-4 py-2 rounded-full text-amber-800 font-bold border border-amber-200">
             Scene {sceneIdx + 1} / {SCENES.length}
           </div>
           <button 
             onClick={() => audioService.speak(`${currentScene.text} ${currentScene.subText || ''}`)}
             className="bg-white/80 p-2 rounded-full hover:bg-white text-amber-600 transition"
           >
             <Volume2 />
           </button>
        </div>

        {/* Visual Stage */}
        <div className="bg-white/40 backdrop-blur-sm rounded-[40px] border-4 border-white shadow-xl flex-grow flex items-center justify-center p-8 mb-8 relative overflow-hidden">
           {currentScene.visual}
        </div>

        {/* Text & Controls */}
        <div className="bg-white rounded-[32px] p-8 shadow-2xl border-b-8 border-slate-100 text-center relative">
           <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2 leading-relaxed">
             {currentScene.text}
           </h2>
           {currentScene.subText && (
             <p className="text-xl text-amber-600 font-medium mb-6 animate-pulse">
               {currentScene.subText}
             </p>
           )}

           <div className="mt-8 flex justify-center">
             {sceneIdx === SCENES.length - 1 ? (
               <button 
                 onClick={restart}
                 className="bg-green-500 hover:bg-green-600 text-white text-xl font-bold px-10 py-4 rounded-full shadow-lg transition transform hover:scale-105 active:scale-95 flex items-center gap-2"
               >
                 <RefreshCw /> Play Again
               </button>
             ) : (
               !isInteraction || interactionComplete ? (
                 <button 
                   onClick={handleNext}
                   className="bg-amber-500 hover:bg-amber-600 text-white text-xl font-bold px-12 py-4 rounded-full shadow-lg transition transform hover:scale-105 active:scale-95 flex items-center gap-3 animate-bounce-short"
                 >
                   {currentScene.action} <ArrowRight />
                 </button>
               ) : (
                 <div className="text-slate-400 font-bold uppercase tracking-widest text-sm animate-pulse">
                   Complete the action above
                 </div>
               )
             )}
           </div>
        </div>
      </div>

      <style>{`
        @keyframes walk {
          0% { transform: translateX(-100px) rotate(-5deg); }
          50% { transform: translateX(0px) rotate(5deg); }
          100% { transform: translateX(100px) rotate(-5deg); }
        }
        @keyframes walk-past {
          0% { transform: translateX(0); }
          100% { transform: translateX(400px); opacity: 0; }
        }
        @keyframes beat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.3); }
        }
        @keyframes float {
          0% { transform: translateX(-50px); }
          100% { transform: translateX(50px); }
        }
        @keyframes rock {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
      `}</style>
    </div>
  );
};

export default GoodSamaritan;
