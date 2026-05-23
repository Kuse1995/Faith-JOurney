
import React, { useState, useEffect, useRef } from 'react';
import { Shield, ShieldAlert, Trophy, ArrowRight, RotateCcw, Award, Zap, Target, Star, Monitor, Info, BookOpen, Sun, Cloud, Palette, Quote, Volume2, Lightbulb } from 'lucide-react';
import { audioService } from '../../services/audioService';
import { GoogleGenAI } from "@google/genai";

interface Option {
  text: string;
  isCorrect: boolean;
  reflection: string;
  verse: string;
}

interface Scenario {
  text: string;
  options: Option[];
  imagePrompt: string;
}

interface Level {
  name: string;
  piece: string;
  icon: string;
  scenarios: Scenario[];
  color: string;
  stats: string[];
}

const LEVELS: Level[] = [
  {
    name: "The Belt of Truth",
    piece: "Belt of Truth",
    icon: "🎫",
    color: "#fbbf24",
    stats: ["Strong Heart", "True Words", "Always Honest"],
    scenarios: [
      {
        text: "Kofi is playing a fun game on his tablet when he sees a way to get extra points he didn't really earn. His friends are watching and waiting to see his high score. What should Kofi do?",
        imagePrompt: "Vibrant 3D cartoon, young African boy looking at a glowing tablet, shocked expression, playroom background, simple shapes, bright lighting.",
        options: [
          { 
            text: "Tell them about the glitch and reset the score.", 
            isCorrect: true, 
            reflection: "Honesty is the glue that holds your character together. The Belt of Truth stays tight!",
            verse: "Proverbs 12:22 - 'The Lord detests lying lips, but he delights in people who are trustworthy.'"
          },
          { 
            text: "Keep the high score and let everyone think he is a pro.", 
            isCorrect: false, 
            reflection: "A lie is like a loose belt—eventually, the truth comes out and things fall apart.",
            verse: "Psalm 34:13 - 'Keep your tongue from evil and your lips from telling lies.'"
          }
        ]
      },
      {
        text: "Amara was supposed to clean the kitchen, but she forgot. When her mama comes home and sees the kitchen is already clean because her brother helped, mama says 'Good job, Amara!'. What should Amara say?",
        imagePrompt: "Vibrant 3D cartoon, young African girl in a bright kitchen with her smiling mother, simple shapes, warm colors.",
        options: [
          { 
            text: "Tell Mama her brother actually did the cleaning.", 
            isCorrect: true, 
            reflection: "Truth builds trust at home. You've strengthened your belt!",
            verse: "Ephesians 4:25 - 'Therefore each of you must put off falsehood and speak truthfully to your neighbor.'"
          },
          { 
            text: "Just say 'Thank you, Mama' and keep playing.", 
            isCorrect: false, 
            reflection: "Taking credit for something you didn't do is a small lie that grows big. Truth first!",
            verse: "Colossians 3:9 - 'Do not lie to each other, since you have taken off your old self with its practices.'"
          }
        ]
      }
    ]
  },
  {
    name: "Breastplate of Righteousness",
    piece: "Breastplate of Righteousness",
    icon: "🛡️",
    color: "#f472b6",
    stats: ["Kind Heart", "Good Choices", "Strong Spirit"],
    scenarios: [
      {
        text: "Zola sees her friends whispering and pointing at a new girl at school who looks lonely. They want Zola to join in. What should Zola do?",
        imagePrompt: "Vibrant 3D cartoon, young African girl noticing a lonely student in a school hallway, bright colors, friendly style.",
        options: [
          { 
            text: "Go over and say 'Hello' to the new girl instead.", 
            isCorrect: true, 
            reflection: "Righteousness protects your heart and others! You stood for what's good.",
            verse: "Micah 6:8 - 'And what does the Lord require of you? To act justly and to love mercy and to walk humbly with your God.'"
          },
          { 
            text: "Stay with her friends so they don't whisper about her too.", 
            isCorrect: false, 
            reflection: "Silence can feel safe, but righteousness requires us to stand up against what is wrong.",
            verse: "Proverbs 21:3 - 'To do what is right and just is more acceptable to the Lord than sacrifice.'"
          }
        ]
      }
    ]
  },
  {
    name: "Shoes of Peace",
    piece: "Shoes of Peace",
    icon: "👟",
    color: "#4ade80",
    stats: ["Gentle Walk", "Calm Steps", "Friendship Power"],
    scenarios: [
      {
        text: "Ebele's little sister accidentally spills water on Ebele's favorite drawing. Ebele feels very angry. How should she respond?",
        imagePrompt: "Vibrant 3D cartoon, young African girl and her toddler sister with a spilled cup of water, bright nursery, soft lighting.",
        options: [
          { 
            text: "Take a deep breath and tell her 'It's okay, accidents happen'.", 
            isCorrect: true, 
            reflection: "Soft words turn away anger. You're walking the path of peace!",
            verse: "Proverbs 15:1 - 'A gentle answer turns away wrath, but a harsh word stirs up anger.'"
          },
          { 
            text: "Scream and tell her she's mean.", 
            isCorrect: false, 
            reflection: "Fighting fire with fire only creates a bigger blaze. Put on your Shoes of Peace!",
            verse: "Matthew 5:9 - 'Blessed are the peacemakers, for they will be called children of God.'"
          }
        ]
      }
    ]
  },
  {
    name: "Shield of Faith",
    piece: "Shield of Faith",
    icon: "💠",
    color: "#60a5fa",
    stats: ["Big Trust", "Brave Heart", "Light Shield"],
    scenarios: [
      {
        text: "Femi is at a school talent show. He is standing behind the curtain, and his legs are shaking because he is nervous. What should he tell himself?",
        imagePrompt: "Vibrant 3D cartoon, young African boy peeking from behind a stage curtain, nervous face, spotlight in background.",
        options: [
          { 
            text: "God is with me, and He will help me do my best.", 
            isCorrect: true, 
            reflection: "Faith blocks the arrows of fear! You're trusting in a power greater than yourself.",
            verse: "Isaiah 41:10 - 'So do not fear, for I am with you; do not be dismayed, for I am your God.'"
          },
          { 
            text: "I'm going to fail and everyone will think I'm silly.", 
            isCorrect: false, 
            reflection: "Don't let doubt pierce your heart! Lift up your shield and trust God's presence.",
            verse: "Hebrews 11:1 - 'Now faith is confidence in what we hope for and assurance about what we do not see.'"
          }
        ]
      }
    ]
  },
  {
    name: "Helmet of Salvation",
    piece: "Helmet of Salvation",
    icon: "⛑️",
    color: "#a78bfa",
    stats: ["Safe Mind", "Happy Thoughts", "God's Child"],
    scenarios: [
      {
        text: "Dayo hears some kids saying that only 'cool' people can sit with them. Dayo starts to feel like she isn't special. How can she protect her mind?",
        imagePrompt: "Vibrant 3D cartoon, young African girl sitting on a park bench, happy and content, bright sky background.",
        options: [
          { 
            text: "Remember that she is God's child and is already loved.", 
            isCorrect: true, 
            reflection: "The Helmet of Salvation keeps your thoughts safe from lies about your value!",
            verse: "1 John 3:1 - 'See what great love the Father has lavished on us, that we should be called children of God!'"
          },
          { 
            text: "Try to change how she looks so the kids will like her.", 
            isCorrect: false, 
            reflection: "Lies are trying to enter your mind! Put on the helmet and remember you are loved by God.",
            verse: "Romans 12:2 - 'Do not conform to the pattern of this world, but be transformed by the renewing of your mind.'"
          }
        ]
      }
    ]
  },
  {
    name: "Sword of the Spirit",
    piece: "Sword of the Spirit",
    icon: "⚔️",
    color: "#f87171",
    stats: ["Kind Words", "Wise Heart", "Always Ready"],
    scenarios: [
      {
        text: "Kojo really wants to play with his tablet, but he already finished his time. He is tempted to sneak it into his room. What truth should he use?",
        imagePrompt: "Vibrant 3D cartoon, young African boy looking at a tablet on a table, thinking face, warm living room.",
        options: [
          { 
            text: "Remember that 'Children, obey your parents' is a good rule.", 
            isCorrect: true, 
            reflection: "Victory! You used the Word of God to defeat temptation. Sword strike!",
            verse: "Ephesians 6:1 - 'Children, obey your parents in the Lord, for this is right.'"
          },
          { 
            text: "Think 'Just 5 more minutes won't hurt anyone'.", 
            isCorrect: false, 
            reflection: "The sword is for cutting through excuses. Use the Spirit's power to choose truth.",
            verse: "Psalm 119:11 - 'I have hidden your word in my heart that I might not sin against you.'"
          }
        ]
      }
    ]
  }
];

const ArmorModel3D: React.FC<{ icon: string; color: string; stats: string[] }> = ({ icon, color, stats }) => {
  const [rotation, setRotation] = useState({ x: -10, y: 0 });
  const [autoRotate, setAutoRotate] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let frame: number;
    const rotate = () => {
      if (autoRotate) {
        setRotation(r => ({ ...r, y: r.y + 0.8 })); // Faster rotation for energetic feel
      }
      frame = requestAnimationFrame(rotate);
    };
    frame = requestAnimationFrame(rotate);
    return () => cancelAnimationFrame(frame);
  }, [autoRotate]);

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    setAutoRotate(false);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    lastPos.current = { x: clientX, y: clientY };
    
    const moveHandler = (moveEvent: MouseEvent | TouchEvent) => {
      const cx = 'touches' in moveEvent ? moveEvent.touches[0].clientX : moveEvent.clientX;
      const cy = 'touches' in moveEvent ? moveEvent.touches[0].clientY : moveEvent.clientY;
      const dx = cx - lastPos.current.x;
      const dy = cy - lastPos.current.y;
      setRotation(r => ({ x: r.x - dy * 0.5, y: r.y + dx * 0.5 }));
      lastPos.current = { x: cx, y: cy };
    };

    const upHandler = () => {
      window.removeEventListener('mousemove', moveHandler);
      window.removeEventListener('mouseup', upHandler);
      window.removeEventListener('touchmove', moveHandler);
      window.removeEventListener('touchend', upHandler);
      setTimeout(() => setAutoRotate(true), 2000);
    };

    window.addEventListener('mousemove', moveHandler);
    window.addEventListener('mouseup', upHandler);
    window.addEventListener('touchmove', moveHandler);
    window.addEventListener('touchend', upHandler);
  };

  return (
    <div 
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onTouchStart={handleMouseDown}
      className="relative w-full max-w-lg h-80 mx-auto perspective-[1200px] cursor-grab active:cursor-grabbing select-none"
    >
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-64 h-16 bg-white/20 rounded-full blur-xl transform rotate-x-[80deg]"></div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-48 h-48 border-4 border-dashed border-white/30 rounded-full transform rotate-x-[75deg] animate-[spin_20s_linear_infinite]"></div>
      
      <div 
        className="w-full h-full transform-preserve-3d transition-transform duration-100 flex items-center justify-center"
        style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}
      >
        <div className="relative transform-preserve-3d">
          {[...Array(8)].map((_, i) => (
            <div 
              key={i}
              className="absolute inset-0 flex items-center justify-center text-[140px] select-none pointer-events-none"
              style={{ 
                transform: `translateZ(${(i - 4) * 6}px)`,
                color: i === 4 ? 'white' : color,
                opacity: i === 4 ? 1 : 0.4,
                filter: i === 4 ? `drop-shadow(0 0 20px ${color})` : 'none'
              }}
            >
              {icon}
            </div>
          ))}
          
          {stats.map((stat, i) => (
            <div 
              key={i}
              className="absolute whitespace-nowrap bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-slate-700 shadow-lg transform-preserve-3d"
              style={{ 
                transform: `rotateY(${-rotation.y}deg) rotateX(${-rotation.x}deg) translate3d(${Math.cos(i * 2.1) * 160}px, ${Math.sin(i * 2.1) * 100}px, 60px)`,
              }}
            >
              <div className="flex items-center gap-2">
                <Star size={14} fill={color} className="text-transparent" />
                {stat}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ArmorUp: React.FC = () => {
  const [level, setLevel] = useState(0);
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [gameState, setGameState] = useState<'briefing' | 'scenario' | 'reflection' | 'success' | 'completion'>('briefing');
  const [lastChoice, setLastChoice] = useState<Option | null>(null);
  const [inventory, setInventory] = useState<string[]>([]);
  const [sceneImage, setSceneImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hintsLeft, setHintsLeft] = useState(3);
  const [eliminatedOptionIdx, setEliminatedOptionIdx] = useState<number | null>(null);
  const imageCache = useRef<Record<string, string>>({});

  const currentLevel = LEVELS[level];
  const currentScenario = currentLevel.scenarios[scenarioIdx % currentLevel.scenarios.length];

  // Stop any lingering audio when component unmounts
  useEffect(() => {
    return () => audioService.stopSpeaking();
  }, []);

  const generateScenarioImage = async (prompt: string) => {
    if (imageCache.current[prompt]) {
      setSceneImage(imageCache.current[prompt]);
      return;
    }

    setIsGenerating(true);
    setSceneImage(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: prompt }] },
        config: {
          imageConfig: {
            aspectRatio: "1:1"
          }
        }
      });
      
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const data = `data:image/png;base64,${part.inlineData.data}`;
          imageCache.current[prompt] = data;
          setSceneImage(data);
          break;
        }
      }
    } catch (error) {
      console.error("Image Generation Error:", error);
      setSceneImage("https://images.unsplash.com/photo-1544717297-fa154da09f9b?auto=format&fit=crop&q=80&w=800");
    } finally {
      setIsGenerating(false);
    }
  };

  // Auto-speak Scenario when it loads
  useEffect(() => {
    if (gameState === 'scenario') {
      audioService.stopSpeaking();
      generateScenarioImage(currentScenario.imagePrompt);
      setEliminatedOptionIdx(null); // Reset hint for new scenario
      setTimeout(() => audioService.speak(currentScenario.text), 500);
    }
  }, [gameState, level, scenarioIdx]);

  // Auto-speak Feedback
  useEffect(() => {
    if ((gameState === 'success' || gameState === 'reflection') && lastChoice) {
       setTimeout(() => {
         audioService.speak(`${lastChoice.reflection} ${lastChoice.verse}`);
       }, 500);
    }
  }, [gameState, lastChoice]);

  const handleChoice = (option: Option) => {
    audioService.stopSpeaking();
    setLastChoice(option);
    if (option.isCorrect) {
      audioService.playCorrectSound();
      setGameState('success');
      if (!inventory.includes(currentLevel.piece)) {
        setInventory([...inventory, currentLevel.piece]);
      }
    } else {
      audioService.playWrongSound();
      setGameState('reflection');
    }
  };

  const useHint = () => {
    if (hintsLeft > 0 && eliminatedOptionIdx === null) {
      // Find index of a wrong option
      const wrongIndices = currentScenario.options
        .map((opt, i) => opt.isCorrect ? -1 : i)
        .filter(i => i !== -1);
      
      if (wrongIndices.length > 0) {
        // Pick one randomly if there are multiple (though here mostly 2 options)
        const idxToRemove = wrongIndices[Math.floor(Math.random() * wrongIndices.length)];
        setEliminatedOptionIdx(idxToRemove);
        setHintsLeft(h => h - 1);
        audioService.playInteractionSound();
      }
    }
  };

  const nextLevel = () => {
    audioService.stopSpeaking();
    if (level < LEVELS.length - 1) {
      setLevel(level + 1);
      setScenarioIdx(0);
      setGameState('briefing');
    } else {
      setGameState('completion');
      audioService.playWinSound();
    }
  };

  return (
    <div className="w-full h-full bg-gradient-to-b from-sky-400 to-blue-500 text-white flex flex-col p-4 md:p-8 overflow-hidden relative font-sans">
      <div className="absolute top-10 left-10 opacity-30 animate-pulse"><Cloud size={100} /></div>
      <div className="absolute top-40 right-20 opacity-20"><Cloud size={140} /></div>

      <div className="relative z-10 mb-6 flex flex-col md:flex-row items-center justify-between gap-6 bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-[32px] shadow-xl">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-white/80">
            <BookOpen size={20} />
            <span className="text-sm font-bold uppercase tracking-wider">Quest Journal</span>
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">Armor of God</h1>
        </div>

        <div className="flex gap-2">
          {LEVELS.map((l, i) => (
            <div 
              key={i}
              className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all border-2 ${
                inventory.includes(l.piece) 
                  ? 'bg-yellow-400 border-white shadow-lg scale-110' 
                  : 'bg-white/10 border-white/20 opacity-50'
              }`}
            >
              {l.icon}
            </div>
          ))}
        </div>
      </div>

      <div className="flex-grow flex items-center justify-center relative z-10 overflow-visible">
        
        {gameState === 'briefing' && (
          <div className="w-full max-w-xl text-center space-y-8 animate-in zoom-in-90 duration-700">
             <div className="bg-white/95 border-4 border-yellow-200 p-10 rounded-[48px] shadow-2xl">
                <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Star className="text-yellow-500 animate-pulse" size={48} fill="currentColor" />
                </div>
                <h2 className="text-4xl font-black text-slate-800 mb-4 uppercase italic">{currentLevel.name}</h2>
                <p className="text-slate-600 text-lg mb-10 leading-relaxed font-medium">Equip the <span className="text-blue-500 font-bold">{currentLevel.piece}</span> by choosing the path of truth!</p>
                <button 
                    onClick={() => setGameState('scenario')}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-black py-5 rounded-[24px] text-xl transition-all shadow-xl flex items-center justify-center gap-3 active:scale-95"
                >
                    LET'S GO <ArrowRight size={24} />
                </button>
             </div>
          </div>
        )}

        {gameState === 'scenario' && (
          <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-10 animate-in slide-in-from-right-20 duration-500 items-center">
            <div className="relative rounded-[48px] overflow-hidden border-8 border-white shadow-2xl aspect-square bg-sky-100 flex items-center justify-center">
               {isGenerating ? (
                 <div className="text-center space-y-4 animate-pulse">
                    <Palette size={48} className="text-blue-500 mx-auto animate-bounce" />
                    <p className="text-blue-600 font-black tracking-widest text-sm">PAINTING...</p>
                 </div>
               ) : sceneImage ? (
                 <img src={sceneImage} alt="Story Scene" className="w-full h-full object-cover animate-in fade-in duration-500" />
               ) : (
                 <div className="text-blue-300">Wait...</div>
               )}
            </div>

            <div className="space-y-6">
                <div className="bg-white p-10 rounded-[48px] shadow-2xl relative border-b-8 border-blue-200">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-sm font-black text-blue-500 uppercase tracking-widest">Choose Wisely:</h3>
                    <div className="flex gap-2">
                      <button 
                        onClick={useHint}
                        disabled={hintsLeft === 0 || eliminatedOptionIdx !== null}
                        className={`text-sm font-bold flex items-center gap-1 px-3 py-1 rounded-full transition-all ${hintsLeft > 0 && eliminatedOptionIdx === null ? 'bg-yellow-400 text-blue-900 hover:bg-yellow-300 shadow-md' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                      >
                        <Lightbulb size={16} fill={hintsLeft > 0 && eliminatedOptionIdx === null ? "currentColor" : "none"} />
                        Hint ({hintsLeft})
                      </button>
                      <button 
                        onClick={() => audioService.speak(currentScenario.text)}
                        className="text-blue-400 hover:text-blue-600 p-2 rounded-full hover:bg-blue-50 transition-colors"
                      >
                        <Volume2 size={24} />
                      </button>
                    </div>
                  </div>
                  <p className="text-2xl font-bold leading-relaxed text-slate-800">{currentScenario.text}</p>
                </div>
                
                <div className="grid grid-cols-1 gap-4">
                  {currentScenario.options.map((opt, i) => {
                    const isDisabled = eliminatedOptionIdx === i;
                    return (
                      <button
                        key={i}
                        disabled={isDisabled}
                        onClick={() => handleChoice(opt)}
                        className={`p-6 rounded-[32px] text-left transition-all text-xl font-bold shadow-xl flex items-center gap-6 group 
                          ${isDisabled 
                            ? 'bg-slate-100 text-slate-300 border-4 border-slate-100 cursor-not-allowed opacity-60' 
                            : 'bg-white hover:bg-yellow-50 border-4 border-white hover:border-yellow-400 text-slate-700'
                          }`}
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black shrink-0 ${isDisabled ? 'bg-slate-200 text-slate-400' : 'bg-blue-100 text-blue-600'}`}>{i + 1}</div>
                        <span className="flex-grow">{opt.text}</span>
                        {isDisabled && <span className="text-xs font-bold uppercase tracking-widest text-red-400">Removed</span>}
                      </button>
                    );
                  })}
                </div>
            </div>
          </div>
        )}

        {(gameState === 'reflection' || gameState === 'success') && lastChoice && (
          <div className="w-full max-w-3xl text-center space-y-6 animate-in zoom-in-110 duration-700">
            {gameState === 'success' ? (
               <div className="relative">
                  <ArmorModel3D icon={currentLevel.icon} color={currentLevel.color} stats={currentLevel.stats} />
                  <div className="absolute top-0 right-0 animate-bounce">
                    <Award className="text-yellow-300" size={64} />
                  </div>
               </div>
            ) : (
               <div className="w-24 h-24 bg-white text-red-500 rounded-full flex items-center justify-center mx-auto border-4 border-red-200 shadow-xl">
                 <ShieldAlert size={48} className="animate-bounce" />
               </div>
            )}
            
            <div className="bg-white/95 p-8 rounded-[40px] shadow-2xl max-w-2xl mx-auto border-b-8 border-yellow-200 text-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <div></div>
                  <h2 className={`text-3xl font-black uppercase ${gameState === 'success' ? 'text-green-600' : 'text-red-500'}`}>
                    {gameState === 'success' ? 'Success!' : 'Try Again'}
                  </h2>
                  <button 
                    onClick={() => audioService.speak(`${lastChoice.reflection} ${lastChoice.verse}`)}
                    className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100 transition-colors"
                  >
                    <Volume2 size={24} />
                  </button>
                </div>

                <p className="text-lg font-medium mb-6">"{lastChoice.reflection}"</p>
                
                <div className="bg-blue-50 p-6 rounded-3xl border-2 border-blue-100 relative overflow-hidden text-left">
                    <Quote className="absolute -top-2 -left-2 text-blue-200 opacity-50" size={60} />
                    <p className="text-blue-900 font-bold italic relative z-10 leading-relaxed text-center">
                      {lastChoice.verse}
                    </p>
                </div>
            </div>

            <button 
              onClick={gameState === 'success' ? nextLevel : () => setGameState('scenario')}
              className="bg-yellow-400 text-slate-900 px-16 py-6 rounded-[24px] font-black text-2xl hover:bg-white transition-all flex items-center gap-4 mx-auto shadow-2xl active:scale-95"
            >
              {gameState === 'success' ? 'CONTINUE' : 'BACK TO STORY'} <ArrowRight size={28} />
            </button>
          </div>
        )}

        {gameState === 'completion' && (
          <div className="w-full max-w-4xl text-center space-y-12 animate-in fade-in duration-1000">
            <Trophy size={180} className="text-yellow-300 drop-shadow-[0_0_40px_rgba(253,224,71,0.8)] mx-auto animate-bounce" fill="currentColor" />
            <h2 className="text-7xl font-black text-white italic tracking-widest uppercase">FAITH HERO!</h2>
            <div className="bg-white p-12 rounded-[44px] text-slate-800 shadow-2xl max-w-2xl mx-auto">
                <p className="text-slate-600 font-bold leading-relaxed text-2xl tracking-wide mb-8">You've Acquired the Full Armor of God</p>
                <div className="text-blue-600 font-black text-xl italic uppercase border-y-4 border-blue-100 py-4 italic">Ephesians 6:11 - "Put on the full armor of God..."</div>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="bg-slate-900 text-white px-12 py-5 rounded-full font-black text-2xl mx-auto transition-all shadow-2xl hover:bg-blue-600"
            >
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArmorUp;
