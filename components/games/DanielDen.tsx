
import React, { useState, useEffect, useRef } from 'react';
import { Heart, Trophy, RefreshCw, Zap } from 'lucide-react';
import { audioService } from '../../services/audioService';

interface Lion {
  id: number;
  state: 'sleep' | 'wake' | 'roar';
  wakeLevel: number; // 0 to 100
}

const DanielDen: React.FC = () => {
  const [lions, setLions] = useState<Lion[]>(Array.from({ length: 9 }).map((_, i) => ({ id: i, state: 'sleep', wakeLevel: 0 })));
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [prayerPower, setPrayerPower] = useState(3); // Special ability

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const gameLoopRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startGame = () => {
    setLions(Array.from({ length: 9 }).map((_, i) => ({ id: i, state: 'sleep', wakeLevel: 0 })));
    setScore(0);
    setTimeLeft(30);
    setPrayerPower(3);
    setIsPlaying(true);
    setGameOver(false);
  };

  useEffect(() => {
    if (isPlaying) {
      // Timer
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            endGame(true);
            return 0;
          }
          return t - 1;
        });
      }, 1000);

      // Game Loop (Lions waking up)
      gameLoopRef.current = setInterval(() => {
        setLions(prev => prev.map(lion => {
          // If roary, game over check happens elsewhere or just lose points? Let's say lose points.
          if (lion.state === 'roar') return lion;

          // Random chance to wake up
          if (lion.state === 'sleep' && Math.random() > 0.95) {
            return { ...lion, state: 'wake', wakeLevel: 10 };
          }

          if (lion.state === 'wake') {
            const newLevel = lion.wakeLevel + 5 + (score / 100); // Gets harder
            if (newLevel >= 100) {
              audioService.playWrongSound(); // Roar!
              return { ...lion, state: 'roar', wakeLevel: 100 };
            }
            return { ...lion, wakeLevel: newLevel };
          }

          return lion;
        }));
      }, 200);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPlaying, score]);

  const endGame = (win: boolean) => {
    setIsPlaying(false);
    setGameOver(true);
    if (timerRef.current) clearInterval(timerRef.current);
    if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    if (win) audioService.playWinSound();
  };

  const sootheLion = (id: number) => {
    if (!isPlaying) return;
    
    setLions(prev => prev.map(lion => {
      if (lion.id !== id) return lion;
      
      if (lion.state === 'wake') {
        audioService.playInteractionSound(); // Soothe sound
        setScore(s => s + 10);
        return { ...lion, state: 'sleep', wakeLevel: 0 };
      } else if (lion.state === 'roar') {
         // Takes more clicks or "Prayer Power" to fix a roar, but for simple MVP:
         // Tap resets roar but no points
         return { ...lion, state: 'sleep', wakeLevel: 0 };
      }
      return lion;
    }));
  };

  const usePrayerPower = () => {
    if (prayerPower > 0 && isPlaying) {
      audioService.playWinSound(); // Big sound
      setPrayerPower(p => p - 1);
      setLions(prev => prev.map(l => ({ ...l, state: 'sleep', wakeLevel: 0 })));
    }
  };

  return (
    <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center p-4 md:p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-900 to-black"></div>

      {!isPlaying && !gameOver && (
        <div className="text-center text-white z-10 max-w-md bg-slate-800/80 p-8 rounded-3xl border border-slate-700 backdrop-blur-md">
          <h2 className="text-4xl font-bold mb-4 text-amber-400">Daniel's Den</h2>
          <p className="mb-8 text-slate-300">The lions are getting restless! Tap them quickly to pray and soothe them back to sleep. Don't let them roar!</p>
          <button 
            onClick={startGame}
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 text-xl font-bold px-8 py-3 rounded-full transition-transform active:scale-95"
          >
            Start Praying
          </button>
        </div>
      )}

      {isPlaying && (
        <div className="w-full max-w-lg z-10">
          <div className="flex justify-between items-center mb-6 text-white bg-slate-800 p-4 rounded-2xl border border-slate-700 shadow-lg">
             <div className="font-bold text-xl text-amber-400">Score: {score}</div>
             <div className="font-mono text-2xl font-bold">{timeLeft}s</div>
             <button 
               onClick={usePrayerPower}
               disabled={prayerPower === 0}
               className={`flex items-center gap-1 px-3 py-1 rounded-lg font-bold transition ${prayerPower > 0 ? 'bg-blue-500 hover:bg-blue-400 cursor-pointer' : 'bg-slate-600 opacity-50'}`}
             >
               <Zap size={16} fill="white" /> {prayerPower}
             </button>
          </div>

          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {lions.map((lion) => (
              <div 
                key={lion.id}
                onClick={() => sootheLion(lion.id)}
                className={`aspect-square rounded-2xl relative cursor-pointer transition-all duration-200 transform active:scale-95 flex items-center justify-center text-4xl md:text-5xl border-b-8 shadow-xl select-none touch-manipulation
                  ${lion.state === 'sleep' ? 'bg-slate-700 border-slate-800 hover:bg-slate-600' : 
                    lion.state === 'wake' ? 'bg-amber-500 border-amber-700 animate-[wiggle_0.3s_infinite]' : 
                    'bg-red-500 border-red-700 animate-pulse'}
                `}
              >
                {lion.state === 'sleep' && <span className="opacity-50 grayscale">🦁</span>}
                {lion.state === 'sleep' && <span className="absolute top-2 right-2 text-xs md:text-sm text-blue-200 font-bold animate-pulse">Zzz</span>}
                
                {lion.state === 'wake' && (
                  <>
                    <span>🦁</span>
                    <div className="absolute bottom-2 left-2 right-2 h-2 bg-black/30 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 transition-all duration-200" style={{ width: `${lion.wakeLevel}%` }} />
                    </div>
                  </>
                )}

                {lion.state === 'roar' && <span>👺</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {gameOver && (
        <div className="text-center text-white z-10 animate-in zoom-in duration-300">
          <Trophy size={80} className="mx-auto text-yellow-400 mb-6 drop-shadow-glow" />
          <h2 className="text-5xl font-bold mb-2">Morning Has Come!</h2>
          <p className="text-2xl text-slate-300 mb-8">Daniel is safe. Final Score: <span className="text-amber-400 font-bold">{score}</span></p>
          <button 
            onClick={startGame}
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 text-xl font-bold px-10 py-4 rounded-full flex items-center gap-2 mx-auto transition-transform active:scale-95"
          >
            <RefreshCw /> Play Again
          </button>
        </div>
      )}

      {/* CSS for wiggle animation */}
      <style>{`
        @keyframes wiggle {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
      `}</style>
    </div>
  );
};

export default DanielDen;
