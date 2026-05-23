
import React, { useState, useEffect } from 'react';
import { Timer, Users, CheckCircle2, XCircle, RotateCcw, Trophy, ArrowRight, Play, CheckSquare, Square } from 'lucide-react';
import { audioService } from '../../services/audioService';

const CARDS = [
  { category: "Exodus", words: ["Moses", "Golden Calf", "Red Sea", "Manna", "Burning Bush"] },
  { category: "Disciples", words: ["Peter", "Judas", "Fisherman", "John", "Thomas"] },
  { category: "Creation", words: ["Adam", "Rib", "Serpent", "Garden of Eden", "Fruit"] },
  { category: "The Nativity", words: ["Manger", "Wise Men", "Star", "Bethlehem", "Gold"] },
  { category: "Noah", words: ["Ark", "Dove", "Rainbow", "Flood", "Olive Branch"] },
  { category: "David", words: ["Goliath", "Slingshot", "Harp", "Sheep", "Bathsheba"] },
  { category: "Daniel", words: ["Lions", "Den", "Dreams", "King Darius", "Angel"] },
  { category: "Jonah", words: ["Whale/Fish", "Nineveh", "Storm", "Boat", "Worm"] },
  { category: "Passover", words: ["Lamb", "Blood", "Doorpost", "Unleavened Bread", "Angel of Death"] },
  { category: "Parables", words: ["Prodigal Son", "Mustard Seed", "Good Samaritan", "Lost Coin", "Sower"] },
  { category: "Plagues", words: ["Frogs", "Locusts", "Darkness", "Boils", "River of Blood"] },
  { category: "Fruits of Spirit", words: ["Love", "Joy", "Peace", "Patience", "Self-Control"] },
  { category: "Samson", words: ["Hair", "Strength", "Delilah", "Lion", "Pillars"] },
  { category: "Joseph", words: ["Coat", "Dreams", "Egypt", "Brothers", "Famine"] },
  { category: "Easter", words: ["Cross", "Tomb", "Resurrection", "Thorns", "Stone"] },
];

const Biblical30Seconds: React.FC = () => {
  const [gameState, setGameState] = useState<'setup' | 'ready' | 'playing' | 'scoring' | 'winner'>('setup');
  const [teamAScore, setTeamAScore] = useState(0);
  const [teamBScore, setTeamBScore] = useState(0);
  const [currentTeam, setCurrentTeam] = useState<'A' | 'B'>('A');
  const [timeLeft, setTimeLeft] = useState(30);
  const [currentCardIdx, setCurrentCardIdx] = useState(0);
  const [checks, setChecks] = useState<boolean[]>([false, false, false, false, false]);
  const [rounds, setRounds] = useState(0);
  const [shuffledDeck, setShuffledDeck] = useState<typeof CARDS>([]);

  useEffect(() => {
    setShuffledDeck([...CARDS].sort(() => Math.random() - 0.5));
  }, []);

  useEffect(() => {
    let interval: any;
    if (gameState === 'playing' && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 5 && t > 0) audioService.playInteractionSound(); // Ticking
          return t - 1;
        });
      }, 1000);
    } else if (gameState === 'playing' && timeLeft === 0) {
      handleRoundEnd();
    }
    return () => clearInterval(interval);
  }, [gameState, timeLeft]);

  const startTurn = () => {
    setGameState('playing');
    setTimeLeft(30);
    setChecks([false, false, false, false, false]);
  };

  const handleCheck = (idx: number) => {
    if (gameState !== 'playing') return;
    const newChecks = [...checks];
    newChecks[idx] = !newChecks[idx];
    setChecks(newChecks);
    audioService.playInteractionSound();
  };

  const handleRoundEnd = () => {
    setGameState('scoring');
    audioService.playWrongSound(); // Buzzer
    
    // Calculate points for this card
    const points = checks.filter(c => c).length;
    if (currentTeam === 'A') setTeamAScore(s => s + points);
    else setTeamBScore(s => s + points);
  };

  const nextTeam = () => {
    if (rounds >= 10) { // Game over after 5 rounds each approx
      setGameState('winner');
      audioService.playWinSound();
    } else {
      setCurrentTeam(prev => prev === 'A' ? 'B' : 'A');
      setCurrentCardIdx(prev => (prev + 1) % shuffledDeck.length);
      setGameState('ready');
      setRounds(r => r + 1);
    }
  };

  const resetGame = () => {
    setTeamAScore(0);
    setTeamBScore(0);
    setCurrentTeam('A');
    setRounds(0);
    setShuffledDeck([...CARDS].sort(() => Math.random() - 0.5));
    setGameState('setup');
  };

  if (gameState === 'setup') {
    return (
      <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center p-8 text-white">
        <div className="text-center max-w-lg space-y-8 animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-amber-500 rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(245,158,11,0.5)]">
            <Timer size={48} className="text-slate-900" />
          </div>
          <h1 className="text-5xl font-black tracking-tight">Biblical 30 Seconds</h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            Divide into two teams. One player describes the 5 biblical terms on the card to their team without saying the actual words.
          </p>
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-blue-600/20 p-4 rounded-xl border border-blue-500/50">
               <h3 className="font-bold text-blue-400 mb-1">Team A</h3>
               <p className="text-sm opacity-70">Starts First</p>
             </div>
             <div className="bg-red-600/20 p-4 rounded-xl border border-red-500/50">
               <h3 className="font-bold text-red-400 mb-1">Team B</h3>
               <p className="text-sm opacity-70">Goes Second</p>
             </div>
          </div>
          <button 
            onClick={() => setGameState('ready')}
            className="w-full bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-xl py-4 rounded-full shadow-xl transition transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
          >
            Start Game <ArrowRight />
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'winner') {
    return (
      <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center p-8 text-center">
        <Trophy size={100} className="text-yellow-500 mb-6 animate-bounce" />
        <h2 className="text-4xl font-black text-slate-800 mb-2">Game Over!</h2>
        <div className="flex gap-12 my-8">
            <div className="text-center">
                <div className="text-6xl font-black text-blue-600">{teamAScore}</div>
                <div className="font-bold text-slate-500 uppercase tracking-widest mt-2">Team A</div>
            </div>
            <div className="text-center">
                <div className="text-6xl font-black text-red-600">{teamBScore}</div>
                <div className="font-bold text-slate-500 uppercase tracking-widest mt-2">Team B</div>
            </div>
        </div>
        <div className="text-2xl font-bold text-slate-700 mb-8">
          {teamAScore > teamBScore ? 'Team A Wins!' : teamAScore < teamBScore ? 'Team B Wins!' : 'It\'s a Tie!'}
        </div>
        <button onClick={resetGame} className="bg-slate-900 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-slate-800">
           <RotateCcw size={18} /> Play Again
        </button>
      </div>
    );
  }

  const currentCard = shuffledDeck[currentCardIdx];

  return (
    <div className={`w-full h-full flex flex-col transition-colors duration-500 ${currentTeam === 'A' ? 'bg-blue-950' : 'bg-red-950'} text-white`}>
      {/* Header / Scoreboard */}
      <div className="p-6 flex justify-between items-center bg-black/20 backdrop-blur-md">
        <div className={`flex flex-col items-center p-3 rounded-xl min-w-[100px] transition-all ${currentTeam === 'A' ? 'bg-blue-600 shadow-lg scale-110' : 'opacity-50'}`}>
           <span className="text-xs font-bold uppercase tracking-widest opacity-80">Team A</span>
           <span className="text-3xl font-black">{teamAScore}</span>
        </div>
        
        <div className="flex flex-col items-center">
           <div className={`text-5xl font-black font-mono tracking-widest ${timeLeft <= 5 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
             {timeLeft}
           </div>
           <div className="text-xs font-bold uppercase tracking-widest opacity-50">Seconds</div>
        </div>

        <div className={`flex flex-col items-center p-3 rounded-xl min-w-[100px] transition-all ${currentTeam === 'B' ? 'bg-red-600 shadow-lg scale-110' : 'opacity-50'}`}>
           <span className="text-xs font-bold uppercase tracking-widest opacity-80">Team B</span>
           <span className="text-3xl font-black">{teamBScore}</span>
        </div>
      </div>

      {/* Game Area */}
      <div className="flex-grow flex items-center justify-center p-6 relative overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <div className="absolute top-10 left-10 text-9xl">⏳</div>
           <div className="absolute bottom-10 right-10 text-9xl">📜</div>
        </div>

        {gameState === 'ready' && (
           <div className="text-center z-10 animate-in zoom-in">
              <h2 className="text-3xl font-bold mb-6">
                <span className={currentTeam === 'A' ? 'text-blue-400' : 'text-red-400'}>Team {currentTeam}</span>, you're up!
              </h2>
              <div className="bg-white/10 p-8 rounded-3xl border border-white/20 backdrop-blur-md mb-8 max-w-md mx-auto">
                 <p className="text-lg text-slate-200">Pass the device to the <span className="font-bold text-white">Describer</span>.</p>
                 <p className="text-sm text-slate-400 mt-2">When ready, hit start. The timer begins immediately!</p>
              </div>
              <button 
                onClick={startTurn}
                className="bg-white text-slate-900 px-12 py-5 rounded-full font-black text-2xl shadow-xl hover:bg-slate-200 transition active:scale-95 flex items-center gap-3 mx-auto"
              >
                <Play fill="currentColor" /> GO!
              </button>
           </div>
        )}

        {(gameState === 'playing' || gameState === 'scoring') && (
           <div className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl z-10 text-slate-900 animate-in slide-in-from-bottom-10">
              <div className={`p-4 text-center font-bold text-white uppercase tracking-widest ${currentTeam === 'A' ? 'bg-blue-600' : 'bg-red-600'}`}>
                 {currentCard.category}
              </div>
              <div className="p-6 space-y-3">
                 {currentCard.words.map((word, i) => (
                    <button
                      key={i}
                      disabled={gameState === 'scoring'}
                      onClick={() => handleCheck(i)}
                      className={`w-full p-4 rounded-xl flex items-center justify-between transition-all border-2 ${
                        checks[i] 
                          ? 'bg-green-100 border-green-500' 
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                       <span className={`text-xl font-bold ${checks[i] ? 'text-green-800 line-through decoration-2 opacity-50' : 'text-slate-800'}`}>
                         {word}
                       </span>
                       {checks[i] ? <CheckSquare className="text-green-600" size={28} /> : <Square className="text-slate-300" size={28} />}
                    </button>
                 ))}
              </div>
              
              {gameState === 'scoring' && (
                <div className="p-6 bg-slate-50 border-t border-slate-200 text-center animate-in fade-in">
                   <div className="text-sm font-bold text-slate-500 uppercase mb-2">Round Complete</div>
                   <div className="text-3xl font-black text-slate-800 mb-6">
                     +{checks.filter(c => c).length} Points
                   </div>
                   <button 
                     onClick={nextTeam}
                     className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition ${currentTeam === 'A' ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'}`}
                   >
                     Next Team's Turn
                   </button>
                </div>
              )}
           </div>
        )}
      </div>
    </div>
  );
};

export default Biblical30Seconds;
