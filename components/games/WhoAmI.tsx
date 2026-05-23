
import React, { useState, useEffect } from 'react';
import { User, ThumbsUp, ThumbsDown, Clock, RotateCcw, Play, HelpCircle, Check, X } from 'lucide-react';
import { audioService } from '../../services/audioService';

const CHARACTERS = [
  "Moses", "Eve", "Noah", "David", "Goliath", "Jonah", "Daniel", "Samson", "Mary (Mother of Jesus)", 
  "Peter", "Paul", "Judas", "Adam", "Abraham", "Sarah", "Isaac", "Jacob", "Joseph", "Pharaoh", 
  "Miriam", "Aaron", "Joshua", "Rahab", "Samuel", "Saul", "Solomon", "Elijah", "Elisha", "Esther", 
  "Job", "Ruth", "Naomi", "Boaz", "Jezebel", "Isaiah", "Jeremiah", "Ezekiel", "Shadrach", "Meshach", 
  "Abednego", "Gabriel", "John the Baptist", "Mary Magdalene", "Lazarus", "Martha", "Thomas", 
  "Stephen", "Philip", "Barnabas", "Timothy", "Zacchaeus", "Pontius Pilate"
];

const WhoAmI: React.FC = () => {
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'summary'>('menu');
  const [deck, setDeck] = useState<string[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [passCount, setPassCount] = useState(0);
  const [history, setHistory] = useState<{name: string, result: 'correct' | 'pass'}[]>([]);

  useEffect(() => {
    let interval: any;
    if (gameState === 'playing' && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 5 && t > 0) audioService.playInteractionSound();
          return t - 1;
        });
      }, 1000);
    } else if (gameState === 'playing' && timeLeft === 0) {
      setGameState('summary');
      audioService.playWinSound();
    }
    return () => clearInterval(interval);
  }, [gameState, timeLeft]);

  const startGame = () => {
    // Shuffle
    const shuffled = [...CHARACTERS].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentIdx(0);
    setScore(0);
    setPassCount(0);
    setHistory([]);
    setTimeLeft(60);
    setGameState('playing');
  };

  const handleCorrect = () => {
    setScore(s => s + 1);
    setHistory(prev => [...prev, { name: deck[currentIdx], result: 'correct' }]);
    audioService.playCorrectSound();
    nextCard();
  };

  const handlePass = () => {
    setPassCount(c => c + 1);
    setHistory(prev => [...prev, { name: deck[currentIdx], result: 'pass' }]);
    audioService.playWrongSound();
    nextCard();
  };

  const nextCard = () => {
    if (currentIdx < deck.length - 1) {
      setCurrentIdx(c => c + 1);
    } else {
      setGameState('summary');
    }
  };

  if (gameState === 'menu') {
    return (
      <div className="w-full h-full bg-purple-900 flex flex-col items-center justify-center p-8 text-white">
        <div className="max-w-md w-full text-center space-y-8 animate-in zoom-in duration-500">
           <div className="w-24 h-24 bg-purple-500 rounded-full flex items-center justify-center mx-auto shadow-2xl border-4 border-purple-300">
             <HelpCircle size={48} className="text-white" />
           </div>
           <h1 className="text-5xl font-black">Who Am I?</h1>
           <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10 text-left space-y-4">
             <div className="flex items-start gap-4">
               <div className="bg-purple-500 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">1</div>
               <p>One person (the Guesser) sits in the "Hot Seat" facing away from the screen.</p>
             </div>
             <div className="flex items-start gap-4">
               <div className="bg-purple-500 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">2</div>
               <p>The group gives clues about the character shown on screen.</p>
             </div>
             <div className="flex items-start gap-4">
               <div className="bg-purple-500 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">3</div>
               <p>A Moderator taps <span className="text-green-400 font-bold">Correct</span> or <span className="text-red-400 font-bold">Pass</span>.</p>
             </div>
           </div>
           
           <button 
             onClick={startGame}
             className="w-full bg-yellow-400 hover:bg-yellow-300 text-purple-900 font-black text-2xl py-5 rounded-full shadow-xl transition transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
           >
             <Play fill="currentColor" /> START ROUND
           </button>
        </div>
      </div>
    );
  }

  if (gameState === 'summary') {
    return (
      <div className="w-full h-full bg-slate-900 flex flex-col p-8 text-white overflow-y-auto">
         <div className="max-w-2xl mx-auto w-full text-center">
            <h2 className="text-3xl font-bold mb-2 text-purple-400">Time's Up!</h2>
            <div className="text-6xl font-black mb-8">{score} <span className="text-2xl font-medium text-slate-500">Points</span></div>
            
            <div className="bg-slate-800 rounded-2xl overflow-hidden mb-8 text-left">
              <div className="p-4 bg-slate-700 font-bold text-slate-300 uppercase tracking-widest text-sm">History</div>
              {history.map((item, i) => (
                <div key={i} className="p-4 border-b border-slate-700 flex justify-between items-center">
                   <span className="font-bold text-lg">{item.name}</span>
                   {item.result === 'correct' ? (
                     <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold uppercase flex items-center gap-1"><Check size={12} /> Correct</span>
                   ) : (
                     <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-xs font-bold uppercase flex items-center gap-1"><X size={12} /> Pass</span>
                   )}
                </div>
              ))}
            </div>

            <button 
             onClick={() => setGameState('menu')}
             className="bg-purple-600 hover:bg-purple-500 text-white px-10 py-4 rounded-full font-bold text-xl flex items-center gap-2 mx-auto"
           >
             <RotateCcw /> New Round
           </button>
         </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-slate-100 flex flex-col relative overflow-hidden">
      {/* Timer Bar */}
      <div className="h-4 bg-slate-200 w-full">
         <div 
           className="h-full bg-purple-600 transition-all duration-1000 ease-linear"
           style={{ width: `${(timeLeft / 60) * 100}%` }}
         />
      </div>

      <div className="flex-grow flex flex-col items-center justify-center p-8 relative">
        <div className="absolute top-8 right-8 flex items-center gap-2 font-mono text-2xl font-bold text-slate-400">
           <Clock /> {timeLeft}s
        </div>
        
        <div className="text-center w-full max-w-4xl z-10 animate-in zoom-in duration-300">
           <div className="text-sm font-bold text-purple-600 uppercase tracking-[0.3em] mb-4">The Character Is</div>
           <div className="text-6xl md:text-8xl font-black text-slate-900 leading-tight mb-8 break-words drop-shadow-sm">
             {deck[currentIdx]}
           </div>
           <p className="text-slate-400 text-lg">Group: Give clues! No saying the name!</p>
        </div>
      </div>

      {/* Controls Area (Bottom) */}
      <div className="h-48 md:h-64 flex w-full">
        <button 
          onClick={handlePass}
          className="flex-1 bg-red-100 hover:bg-red-200 active:bg-red-300 text-red-600 flex flex-col items-center justify-center transition-colors border-t-8 border-red-200"
        >
          <ThumbsDown size={48} className="mb-2" />
          <span className="text-2xl font-black uppercase tracking-widest">PASS</span>
        </button>
        <button 
          onClick={handleCorrect}
          className="flex-1 bg-green-100 hover:bg-green-200 active:bg-green-300 text-green-600 flex flex-col items-center justify-center transition-colors border-t-8 border-green-200"
        >
          <ThumbsUp size={48} className="mb-2" />
          <span className="text-2xl font-black uppercase tracking-widest">CORRECT</span>
        </button>
      </div>
    </div>
  );
};

export default WhoAmI;
