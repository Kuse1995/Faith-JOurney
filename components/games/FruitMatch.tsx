
import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, RefreshCw, ArrowRight, Star, Frown, Meh, Smile, CloudRain, Zap, AlertTriangle, Volume2 } from 'lucide-react';
import { audioService } from '../../services/audioService';

// --- DATA ---

type ItemType = 'fruit' | 'flesh';
type ItemId = 'love' | 'joy' | 'peace' | 'patience' | 'kindness' | 'goodness' | 'faithfulness' | 'gentleness' | 'self-control' | 
              'anger' | 'fear' | 'selfishness' | 'pride' | 'laziness';

interface GameItem {
  id: ItemId;
  name: string;
  emoji: string;
  color: string;
  desc: string;
  type: ItemType;
}

const ITEMS: Record<ItemId, GameItem> = {
  // FRUITS
  'love': { id: 'love', name: 'Love', emoji: '❤️', color: 'bg-red-500', desc: 'Loving others like God loves us.', type: 'fruit' },
  'joy': { id: 'joy', name: 'Joy', emoji: '😁', color: 'bg-yellow-400', desc: 'Being happy deep down.', type: 'fruit' },
  'peace': { id: 'peace', name: 'Peace', emoji: '🕊️', color: 'bg-sky-400', desc: 'Feeling calm and safe.', type: 'fruit' },
  'patience': { id: 'patience', name: 'Patience', emoji: '⏳', color: 'bg-orange-400', desc: 'Waiting without complaining.', type: 'fruit' },
  'kindness': { id: 'kindness', name: 'Kindness', emoji: '🤲', color: 'bg-pink-400', desc: 'Thinking about how others feel.', type: 'fruit' },
  'goodness': { id: 'goodness', name: 'Goodness', emoji: '🌟', color: 'bg-purple-400', desc: 'Doing the right thing.', type: 'fruit' },
  'faithfulness': { id: 'faithfulness', name: 'Faithfulness', emoji: '🤝', color: 'bg-blue-600', desc: 'Keeping your promises.', type: 'fruit' },
  'gentleness': { id: 'gentleness', name: 'Gentleness', emoji: '🪶', color: 'bg-teal-400', desc: 'Speaking softly and carefully.', type: 'fruit' },
  'self-control': { id: 'self-control', name: 'Self-Control', emoji: '🛑', color: 'bg-indigo-500', desc: 'Stopping yourself from doing wrong.', type: 'fruit' },

  // WORKS OF FLESH (Distractors)
  'anger': { id: 'anger', name: 'Anger', emoji: '💥', color: 'bg-red-800', desc: 'Losing your temper.', type: 'flesh' },
  'fear': { id: 'fear', name: 'Fear', emoji: '😨', color: 'bg-slate-600', desc: 'Forgetting God is with you.', type: 'flesh' },
  'selfishness': { id: 'selfishness', name: 'Selfishness', emoji: '😤', color: 'bg-stone-500', desc: 'Only caring about yourself.', type: 'flesh' },
  'pride': { id: 'pride', name: 'Pride', emoji: '🦚', color: 'bg-violet-900', desc: 'Thinking you are best.', type: 'flesh' },
  'laziness': { id: 'laziness', name: 'Laziness', emoji: '💤', color: 'bg-gray-500', desc: 'Not doing your work.', type: 'flesh' },
};

interface Level {
  id: number;
  emotion: 'angry' | 'sad' | 'scared' | 'greedy' | 'tired' | 'mean';
  situation: string;
  correctItem: ItemId;
  options: ItemId[]; // Mix of fruit and flesh
  successMsg: string;
}

const LEVELS: Level[] = [
  {
    id: 1,
    emotion: 'angry',
    situation: "My little brother broke my tower! I want to yell!",
    correctItem: 'patience',
    options: ['patience', 'anger', 'joy'],
    successMsg: "Patience helps us take a deep breath instead of acting in anger."
  },
  {
    id: 2,
    emotion: 'scared',
    situation: "It's dark and there is a loud thunderstorm outside.",
    correctItem: 'peace',
    options: ['fear', 'peace', 'kindness'],
    successMsg: "Peace reminds us that God is with us, so we don't need to fear."
  },
  {
    id: 3,
    emotion: 'sad',
    situation: "A new kid at school is sitting all alone and looks lonely.",
    correctItem: 'kindness',
    options: ['selfishness', 'kindness', 'faithfulness'],
    successMsg: "Kindness sees when others are sad and helps them feel loved."
  },
  {
    id: 4,
    emotion: 'greedy',
    situation: "I want to eat ALL the cookies in the jar right now!",
    correctItem: 'self-control',
    options: ['joy', 'self-control', 'selfishness'],
    successMsg: "Self-Control helps us say 'stop' even when we want more."
  },
  {
    id: 5,
    emotion: 'mean',
    situation: "Someone was mean to me. I want to be mean back.",
    correctItem: 'love',
    options: ['love', 'anger', 'goodness'],
    successMsg: "Love helps us forgive others, just like Jesus forgives us."
  },
  {
    id: 6,
    emotion: 'tired',
    situation: "I promised Mom I would clean my room, but I want to play.",
    correctItem: 'faithfulness',
    options: ['laziness', 'faithfulness', 'gentleness'],
    successMsg: "Faithfulness means keeping our promises, even when we are tired."
  }
];

const FruitMatch: React.FC = () => {
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'success' | 'completed'>('playing');
  const [animatingItem, setAnimatingItem] = useState<ItemId | null>(null);
  const [wrongShake, setWrongShake] = useState<ItemId | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const currentLevel = LEVELS[currentLevelIdx];

  // Stop speaking when level changes or component unmounts
  useEffect(() => {
    return () => audioService.stopSpeaking();
  }, [currentLevelIdx]);

  // Auto-speak situation
  useEffect(() => {
    if (gameState === 'playing') {
       // Small delay for transition
       const timer = setTimeout(() => audioService.speak(currentLevel.situation), 500);
       return () => clearTimeout(timer);
    }
  }, [currentLevelIdx, gameState]);

  // Auto-speak success message
  useEffect(() => {
    if (gameState === 'success') {
       const timer = setTimeout(() => audioService.speak(currentLevel.successMsg), 500);
       return () => clearTimeout(timer);
    }
  }, [gameState]);

  const handleSelect = (itemId: ItemId) => {
    if (gameState !== 'playing') return;

    audioService.stopSpeaking();

    if (itemId === currentLevel.correctItem) {
      // Correct
      try { audioService.playCorrectSound(); } catch (e) {}
      setAnimatingItem(itemId);
      setFeedback(null);
      setTimeout(() => {
        setGameState('success');
        setAnimatingItem(null);
        try { audioService.playWinSound(); } catch (e) {}
      }, 1000);
    } else {
      // Wrong
      try { audioService.playWrongSound(); } catch (e) {}
      setWrongShake(itemId);
      
      const selectedItem = ITEMS[itemId];
      const correctItem = ITEMS[currentLevel.correctItem];

      if (selectedItem.type === 'flesh') {
        const fleshAction = selectedItem.desc.replace(/\.$/, '').toLowerCase();
        const fruitAction = correctItem.desc.replace(/\.$/, '').toLowerCase();
        const msg = `Oh no! ${selectedItem.name} is ${fleshAction}. ${correctItem.name} is ${fruitAction}.`;
        setFeedback(msg);
        audioService.speak(msg);
        
        // Clear feedback after longer delay for reading
        setTimeout(() => {
          setWrongShake(null);
          setFeedback(null);
        }, 5500); // Extended time for audio to finish
      } else {
        setFeedback("Not quite right. Try again!");
        setTimeout(() => {
          setWrongShake(null);
          setFeedback(null);
        }, 1500);
      }
    }
  };

  const nextLevel = () => {
    audioService.stopSpeaking();
    if (currentLevelIdx < LEVELS.length - 1) {
      setCurrentLevelIdx(prev => prev + 1);
      setGameState('playing');
    } else {
      setGameState('completed');
    }
  };

  const restart = () => {
    audioService.stopSpeaking();
    setCurrentLevelIdx(0);
    setGameState('playing');
  };

  // --- RENDER HELPERS ---

  const renderHeartCharacter = () => {
    // Logic for face based on state
    let face = <Meh size={80} strokeWidth={2.5} />;
    let color = 'text-slate-400';
    let animation = '';

    if (gameState === 'playing') {
      if (currentLevel.emotion === 'angry') {
        face = <Frown size={80} strokeWidth={3} className="transform rotate-180" />; // Hacky angry face
        color = 'text-red-500';
        animation = 'animate-bounce';
      } else if (currentLevel.emotion === 'scared') {
        face = <div className="relative"><Meh size={80} /><Zap className="absolute -top-6 -right-6 text-yellow-400" size={40} /></div>;
        color = 'text-purple-500';
        animation = 'animate-pulse';
      } else if (currentLevel.emotion === 'sad') {
        face = <div className="relative"><Frown size={80} /><CloudRain className="absolute -top-8 left-0 text-blue-400" size={40} /></div>;
        color = 'text-blue-500';
      } else if (currentLevel.emotion === 'greedy') {
        face = <div className="relative"><Smile size={80} className="scale-x-150" /></div>;
        color = 'text-green-600';
      } else {
        face = <Frown size={80} />;
        color = 'text-slate-500';
      }
    } else if (gameState === 'success' || gameState === 'completed') {
      face = <Smile size={90} strokeWidth={3} />;
      color = 'text-pink-500';
      animation = 'animate-bounce';
    }

    return (
      <div className={`relative transition-all duration-500 ${animation}`}>
        {/* The Heart Body */}
        <Heart 
          size={240} 
          fill="currentColor" 
          className={`transition-colors duration-700 ${gameState === 'success' ? 'text-pink-200' : 'text-slate-100'} drop-shadow-xl`} 
          strokeWidth={1}
          stroke={gameState === 'success' ? '#f472b6' : '#94a3b8'}
        />
        {/* The Face Overlay */}
        <div className={`absolute inset-0 flex items-center justify-center ${color}`}>
          {face}
        </div>
        
        {/* Particle Effects on Success */}
        {gameState === 'success' && (
          <>
            <Sparkles className="absolute -top-4 -right-10 text-yellow-400 animate-spin-slow" size={48} />
            <Sparkles className="absolute bottom-4 -left-10 text-yellow-400 animate-pulse" size={32} />
          </>
        )}
      </div>
    );
  };

  if (gameState === 'completed') {
    return (
      <div className="w-full h-full bg-sky-100 flex flex-col items-center justify-center p-8 text-center animate-in zoom-in">
        <div className="bg-white p-10 rounded-3xl shadow-xl max-w-lg mx-auto border-4 border-white">
          <Heart size={100} className="text-pink-500 mx-auto mb-6 animate-beat" fill="currentColor" />
          <h2 className="text-4xl font-black text-slate-800 mb-4">Heart Full of Spirit!</h2>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed">
            Great job! You chose the Fruit of the Spirit instead of the works of the flesh.
          </p>
          <div className="flex justify-center gap-2 mb-8">
            {Object.values(ITEMS).filter(i => i.type === 'fruit').slice(0,5).map(f => (
              <span key={f.id} className="text-3xl animate-bounce" style={{ animationDelay: `${Math.random()}s` }}>{f.emoji}</span>
            ))}
          </div>
          <button 
            onClick={restart}
            className="bg-sky-500 hover:bg-sky-600 text-white px-10 py-4 rounded-full font-bold text-xl shadow-lg transition transform active:scale-95 flex items-center gap-2 mx-auto"
          >
            <RefreshCw /> Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-b from-sky-200 to-green-100 flex flex-col relative overflow-hidden font-fredoka select-none">
      {/* Top Bar */}
      <div className="p-4 flex justify-between items-center z-20">
        <div className="flex gap-1">
          {LEVELS.map((_, i) => (
            <div key={i} className={`w-3 h-3 rounded-full transition-colors ${i <= currentLevelIdx ? 'bg-green-500' : 'bg-white/50'}`} />
          ))}
        </div>
        <div className="bg-white/80 backdrop-blur px-4 py-1 rounded-full text-green-800 font-bold text-sm shadow-sm">
          The Heart Garden
        </div>
      </div>

      {/* Feedback Toast */}
      {feedback && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-full max-w-lg px-4 z-50">
          <div className="bg-white/95 backdrop-blur px-6 py-4 rounded-2xl shadow-xl border-2 border-red-200 animate-in slide-in-from-top-4 flex items-start gap-4">
            <AlertTriangle className="text-red-500 shrink-0 mt-1" />
            <span className="text-red-700 font-bold text-lg leading-tight">{feedback}</span>
          </div>
        </div>
      )}

      {/* Main Game Area */}
      <div className="flex-grow flex flex-col items-center justify-center relative z-10 -mt-10">
        
        {/* Situation Bubble */}
        <div className={`mb-8 max-w-md mx-4 bg-white p-6 rounded-[2rem] shadow-xl border-b-8 border-slate-100 relative transition-all duration-500 group ${gameState === 'success' ? 'opacity-0 translate-y-10' : 'opacity-100'}`}>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-white rotate-45 transform border-b-8 border-r-8 border-slate-100"></div> {/* Tail */}
          
          <button 
             onClick={() => audioService.speak(currentLevel.situation)}
             className="absolute top-4 right-4 text-slate-300 hover:text-slate-500 hover:bg-slate-100 p-2 rounded-full transition-colors"
          >
             <Volume2 size={24} />
          </button>

          <p className="text-xl md:text-2xl text-slate-700 text-center font-medium leading-relaxed mt-2">
            "{currentLevel.situation}"
          </p>
        </div>

        {/* Character */}
        <div className="mb-10 transform scale-90 md:scale-100 transition-transform">
          {renderHeartCharacter()}
        </div>

        {/* Success Message Overlay */}
        {gameState === 'success' && (
          <div className="absolute inset-0 flex items-center justify-center z-50 bg-white/60 backdrop-blur-sm animate-in fade-in duration-300">
             <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-md mx-4 text-center border-4 border-green-100 transform scale-110">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-5xl shadow-inner">
                  {ITEMS[currentLevel.correctItem].emoji}
                </div>
                <h3 className="text-2xl font-black text-green-600 mb-2">That's Right!</h3>
                <p className="text-lg text-slate-600 mb-6 font-medium">{currentLevel.successMsg}</p>
                <div className="flex justify-center gap-4">
                  <button 
                     onClick={() => audioService.speak(currentLevel.successMsg)}
                     className="bg-slate-100 text-slate-500 p-3 rounded-full hover:bg-slate-200 transition"
                  >
                     <Volume2 />
                  </button>
                  <button 
                    onClick={nextLevel}
                    className="bg-green-500 text-white px-8 py-3 rounded-full font-bold text-xl shadow-lg hover:bg-green-600 transition flex items-center gap-2 animate-bounce"
                  >
                    Next <ArrowRight />
                  </button>
                </div>
             </div>
          </div>
        )}

        {/* Fruit Options */}
        <div className={`grid grid-cols-3 gap-4 md:gap-8 px-4 w-full max-w-2xl transition-all duration-500 ${gameState === 'success' ? 'opacity-0 translate-y-20' : 'opacity-100'}`}>
          {currentLevel.options.map((itemId) => {
            const item = ITEMS[itemId];
            return (
              <button
                key={itemId}
                onClick={() => handleSelect(itemId)}
                className={`
                  group relative bg-white p-4 pb-8 rounded-3xl shadow-lg border-b-8 border-slate-200 
                  transition-all duration-200 active:scale-95 active:border-b-0 active:translate-y-2
                  flex flex-col items-center gap-2
                  ${wrongShake === itemId ? 'animate-shake bg-red-50 border-red-200' : 'hover:-translate-y-1 hover:shadow-xl'}
                  ${animatingItem === itemId ? 'scale-0 opacity-0 duration-500' : ''}
                `}
              >
                {/* Item Icon */}
                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full ${item.color} flex items-center justify-center text-4xl md:text-5xl shadow-inner mb-1`}>
                  {item.emoji}
                </div>
                <span className="text-slate-600 font-bold text-sm md:text-base">{item.name}</span>
                
                {/* Visual "Select Me" indicator on hover */}
                <div className="absolute inset-0 border-4 border-yellow-400 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px) rotate(-5deg); }
          75% { transform: translateX(8px) rotate(5deg); }
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
        @keyframes beat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        .animate-beat {
          animation: beat 1.5s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default FruitMatch;
