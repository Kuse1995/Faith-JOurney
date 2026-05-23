
import React, { useState, useEffect, useRef } from 'react';
import { Target, Trophy, RefreshCw, Crosshair } from 'lucide-react';
import { audioService } from '../../services/audioService';

const DavidGoliath: React.FC = () => {
  const [score, setScore] = useState(0);
  const [goliathPos, setGoliathPos] = useState({ x: 50, y: 20 }); // Percentages
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameEnded, setGameEnded] = useState(false);
  const [stones, setStones] = useState<{id: number, x: number, y: number}[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const stoneIdCounter = useRef(0);

  // Move Goliath to a random spot within the "battle zone" (upper 70% of screen)
  const moveGoliath = () => {
    // Keep him away from the very edges (10% padding) and strictly in the top area
    const newX = 10 + Math.random() * 80; 
    const newY = 10 + Math.random() * 60;
    setGoliathPos({ x: newX, y: newY });
  };

  useEffect(() => {
    let timer: any;
    if (isPlaying && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(t => t - 1);
        // Goliath moves every second slightly to make it harder? 
        // Or just stays still until hit? Let's make him taunt/move occasionally.
        if (Math.random() > 0.7) moveGoliath();
      }, 1000);
    } else if (timeLeft === 0) {
      setIsPlaying(false);
      setGameEnded(true);
      if (score > 0) audioService.playWinSound();
    }
    return () => clearInterval(timer);
  }, [isPlaying, timeLeft, score]);

  const processShot = (clientX: number, clientY: number) => {
    if (!isPlaying || !containerRef.current) return;
    
    // Get coordinates relative to container
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;

    // Add visual stone
    const id = stoneIdCounter.current++;
    setStones(prev => [...prev, { id, x, y }]);
    audioService.playInteractionSound(); // Whoosh sound

    // Remove stone after animation
    setTimeout(() => {
      setStones(prev => prev.filter(s => s.id !== id));
    }, 500);

    // Check hit
    // Goliath is roughly 15% width/height centered at goliathPos
    // Simple hitbox logic
    const hitBoxSize = 15; // percentage (slightly larger for mobile)
    const dx = Math.abs(x - goliathPos.x);
    const dy = Math.abs(y - goliathPos.y);

    if (dx < hitBoxSize / 1.5 && dy < hitBoxSize / 1.5) {
      setTimeout(() => {
        audioService.playHitSound(); // Clank!
        setScore(s => s + 100);
        moveGoliath();
      }, 150); // Slight delay for stone to travel
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    processShot(e.clientX, e.clientY);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    // Prevent default to avoid scrolling/zooming while playing
    // e.preventDefault(); // Commented out to allow some gestures if needed, usually best to prevent in games
    if (e.touches.length > 0) {
        processShot(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsPlaying(true);
    setGameEnded(false);
    moveGoliath();
  };

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden bg-sky-300 cursor-crosshair select-none font-fredoka touch-none"
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      {/* Background - Valley of Elah */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Sky Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400 to-sky-100" />
        
        {/* Distant Mountains */}
        <div className="absolute bottom-1/3 left-0 right-0 h-1/3 bg-[#8b9bb4] rounded-t-[50%] opacity-80" style={{ transform: 'scaleX(1.5)' }} />
        <div className="absolute bottom-1/3 left-1/4 right-0 h-2/3 bg-[#7a8a9f] rounded-t-[100%] opacity-70" />

        {/* Grassy Hills */}
        <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-green-700 to-green-500 rounded-t-[50px] transform scale-110" />
        
        {/* Sun */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-yellow-300 rounded-full shadow-[0_0_40px_rgba(253,224,71,0.6)] animate-pulse" />
      </div>

      {!isPlaying && !gameEnded ? (
        <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-2xl text-center max-w-lg border-4 border-amber-400 animate-in zoom-in w-full">
            <h2 className="text-3xl md:text-5xl font-black text-amber-600 mb-4 drop-shadow-md">David vs Goliath</h2>
            <p className="text-slate-600 text-base md:text-lg mb-8 leading-relaxed font-medium">
              The giant is mocking the armies of Israel! <br/>
              Use your sling to strike him down. <br/>
              <span className="text-sm text-slate-400 italic mt-2 block">(Tap anywhere to shoot stones!)</span>
            </p>
            <button 
              onClick={(e) => { e.stopPropagation(); startGame(); }}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 md:px-12 md:py-4 rounded-full text-xl md:text-2xl font-bold shadow-xl transition transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3 mx-auto w-full md:w-auto"
            >
              <Target /> Start Battle
            </button>
          </div>
        </div>
      ) : isPlaying ? (
        <>
          {/* HUD */}
          <div className="absolute top-4 left-4 right-4 flex justify-between z-30 pointer-events-none">
            <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full font-black text-lg md:text-2xl text-amber-600 shadow-lg border-2 border-amber-200">
              SCORE: {score}
            </div>
            <div className={`px-4 py-2 rounded-full font-black text-lg md:text-2xl shadow-lg border-2 ${timeLeft < 10 ? 'bg-red-100 text-red-600 border-red-300 animate-pulse' : 'bg-white/90 text-slate-700 border-slate-200'}`}>
              TIME: {timeLeft}s
            </div>
          </div>
          
          {/* Goliath */}
          <div 
            className="absolute transition-all duration-700 ease-in-out transform -translate-x-1/2 -translate-y-1/2 z-10"
            style={{ left: `${goliathPos.x}%`, top: `${goliathPos.y}%` }}
          >
            <div className="relative group">
               {/* Hitbox Target */}
               <div className="absolute -inset-12 bg-red-500/0 rounded-full group-hover:bg-red-500/10 transition-colors" />
               
               {/* Character */}
               <div className="text-[100px] md:text-[140px] leading-none filter drop-shadow-2xl animate-[float_3s_ease-in-out_infinite]">
                 👹
               </div>
               
               {/* Health/Anger Indicator */}
               <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                 Hit Me!
               </div>
            </div>
          </div>

          {/* Flying Stones */}
          {stones.map(stone => (
            <div 
              key={stone.id}
              className="absolute w-4 h-4 md:w-6 md:h-6 bg-slate-400 rounded-full shadow-lg z-20 animate-ping"
              style={{ 
                left: `${stone.x}%`, 
                top: `${stone.y}%`,
                transform: 'translate(-50%, -50%)',
                animationDuration: '0.3s'
              }}
            />
          ))}

          {/* David (Player) */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
             <div className="relative">
                <div className="text-[100px] md:text-[120px] transform scale-x-[-1] drop-shadow-2xl">
                  👦
                </div>
                {/* Biblical Sling (Strap & Pouch) */}
                <div className="absolute top-20 right-4 w-32 md:w-40 h-10 origin-[20px_center] animate-[spin_0.25s_linear_infinite]">
                    {/* Upper Cord */}
                    <div className="absolute top-1/2 left-0 w-full h-[2px] bg-amber-900 origin-left -rotate-3"></div>
                    {/* Lower Cord */}
                    <div className="absolute top-1/2 left-0 w-full h-[2px] bg-amber-900 origin-left rotate-3"></div>
                    
                    {/* Pouch */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-8 bg-amber-800 rounded-[40%] border-2 border-amber-950 flex items-center justify-center shadow-sm">
                      {/* The Stone Loaded */}
                      <div className="w-6 h-6 bg-stone-300 rounded-full border border-stone-400"></div>
                    </div>

                    {/* Motion Blur Trail */}
                    <div className="absolute right-[-20px] top-1/2 -translate-y-1/2 w-16 h-2 bg-white/20 blur-md rounded-full -z-10"></div>
                </div>
             </div>
          </div>
          
          {/* Instruction Hint */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 font-bold text-xs md:text-sm bg-black/20 px-4 py-1 rounded-full pointer-events-none backdrop-blur-sm whitespace-nowrap">
            Tap the Giant to Shoot!
          </div>
        </>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-lg border-4 border-green-400 animate-bounce-in w-full">
            <Trophy size={80} className="mx-auto text-yellow-400 mb-6 drop-shadow-lg" />
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-2">Victory!</h2>
            <p className="text-xl md:text-2xl text-slate-600 mb-8 font-bold">Score: <span className="text-amber-500">{score}</span></p>
            <div className="bg-slate-50 p-4 rounded-xl mb-8 text-sm italic text-slate-500">
              "The battle is the Lord's!" <br/> - 1 Samuel 17:47
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); startGame(); }}
              className="bg-amber-500 hover:bg-amber-600 text-white px-10 py-4 rounded-full text-xl font-bold shadow-xl transition flex items-center justify-center gap-2 mx-auto w-full md:w-auto"
            >
              <RefreshCw /> Play Again
            </button>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
};

export default DavidGoliath;
