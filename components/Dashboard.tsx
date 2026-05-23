
import React, { useState } from 'react';
import { ContentItem, UserMode } from '../types';
import { Search, Play, Book as BookIcon, Star, Brain, Scroll, Users, CloudRain, Sun, Moon, Shield, Sword, Music, Heart, Crown, anchor, Ship, Waves, Target, Apple, Zap, Flag, BookOpen, HelpCircle, Leaf, Globe, Smile, X } from 'lucide-react';
import BibleBuddy from './BibleBuddy';

// KIDS CONTENT - Reordered: Action/High-Interaction games first
const KIDS_CONTENT: ContentItem[] = [
  { 
    id: '3', 
    title: 'David & Goliath', 
    description: 'Use your sling to defeat the giant!', 
    type: 'game', 
    category: 'Bravery', 
    image: '' 
  },
  { 
    id: '11', 
    title: "Daniel's Den", 
    description: "The lions are waking up! Soothe them to sleep.", 
    type: 'game', 
    category: 'Action', 
    image: '' 
  },
  { 
    id: '10', 
    title: "Creation World", 
    description: "Build your own world with stickers and life!", 
    type: 'game', 
    category: 'Creativity', 
    image: '' 
  },
  { 
    id: '1', 
    title: 'Noah\'s Ark Race', 
    description: 'Match the animals before the rain comes!', 
    type: 'game', 
    category: 'Memory', 
    image: '' 
  },
  { 
    id: '12', 
    title: "Shepherd's Path", 
    description: "Guide the lost sheep through the maze to Jesus.", 
    type: 'game', 
    category: 'Puzzle', 
    image: '' 
  },
  { 
    id: '7', 
    title: 'Mission: Armor Up!', 
    description: 'Equip the full Armor of God by making wise choices.', 
    type: 'game', 
    category: 'Adventure', 
    image: '' 
  },
  { 
    id: '5', 
    title: 'Fruit of the Spirit', 
    description: 'Catch the good fruit and avoid the bad!', 
    type: 'game', 
    category: 'Arcade', 
    image: '' 
  },
  { 
    id: '9', 
    title: "Guess the Book", 
    description: "Look at the 3D scene and guess the Bible story.", 
    type: 'game', 
    category: 'Quiz', 
    image: '' 
  },
  { 
    id: '8', 
    title: "ABC's for Christians", 
    description: "Trace letters and learn Bible words.", 
    type: 'game', 
    category: 'Learning', 
    image: '' 
  },
  { 
    id: '4', 
    title: 'The Good Samaritan', 
    description: 'Make choices to help the stranger on the road.', 
    type: 'video', 
    category: 'Story Game', 
    image: '' 
  },
  { 
    id: '6', 
    title: 'Jonah\'s Journey', 
    description: 'A big fish and a big lesson in obedience.', 
    type: 'book', 
    category: 'Prophets', 
    image: '' 
  },
  { 
    id: '2', 
    title: 'The Creation Story', 
    description: 'Watch the sunrise over the earth in this interactive book.', 
    type: 'book', 
    category: 'Genesis', 
    image: '' 
  },
];

// ADULT CONTENT
const ADULT_CONTENT: ContentItem[] = [
  { 
    id: 'a1', 
    title: "Bible Scholar Trivia", 
    description: "Test your theological depth with advanced questions.", 
    type: 'game', 
    category: 'Theology', 
    image: '' 
  },
  { 
    id: 'a4', 
    title: "Cultivating Character", 
    description: "Navigate complex modern ethical dilemmas.", 
    type: 'game', 
    category: 'Ethics', 
    image: '' 
  },
  { 
    id: 'a5', 
    title: "Biblical 30 Seconds", 
    description: "The fast-paced party game! Describe biblical terms quickly.", 
    type: 'game', 
    category: 'Group Game', 
    image: '' 
  },
  { 
    id: 'a6', 
    title: "Who Am I?", 
    description: "Heads-up style guessing game for groups.", 
    type: 'game', 
    category: 'Group Game', 
    image: '' 
  },
  { 
    id: 'a2', 
    title: "Verse Mapping Guide", 
    description: "Interactive tool for deconstructing scripture.", 
    type: 'study', 
    category: 'Study Tool', 
    image: '' 
  },
  { 
    id: 'a3', 
    title: "Historical Context: Paul", 
    description: "Explore the geographical context of the early church.", 
    type: 'book', 
    category: 'History', 
    image: '' 
  },
];

// --- ANIMATED COVERS COMPONENT ---
const GameCover: React.FC<{ id: string; type: string; category: string; isAdult: boolean }> = ({ id, type, category, isAdult }) => {
  
  if (isAdult) {
    // Abstract/Minimalist Covers for Adults
    const getAdultIcon = () => {
      switch(id) {
        case 'a1': return <Brain size={60} className="text-white/80" />;
        case 'a2': return <Search size={60} className="text-white/80" />;
        case 'a3': return <Globe size={60} className="text-white/80" />;
        case 'a4': return <Leaf size={60} className="text-white/80" />;
        case 'a5': return <Zap size={60} className="text-white/80" />;
        case 'a6': return <HelpCircle size={60} className="text-white/80" />;
        default: return <BookOpen size={60} className="text-white/80" />;
      }
    };

    const getAdultGradient = () => {
      switch(id) {
        case 'a1': return 'bg-gradient-to-br from-blue-900 to-slate-800';
        case 'a2': return 'bg-gradient-to-br from-emerald-900 to-teal-800';
        case 'a3': return 'bg-gradient-to-br from-amber-900 to-orange-900';
        case 'a4': return 'bg-gradient-to-br from-indigo-900 to-purple-900';
        case 'a5': return 'bg-gradient-to-br from-red-900 to-rose-900';
        case 'a6': return 'bg-gradient-to-br from-violet-900 to-fuchsia-900';
        default: return 'bg-slate-800';
      }
    };

    return (
      <div className={`w-full h-full ${getAdultGradient()} flex items-center justify-center relative overflow-hidden group`}>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
          {getAdultIcon()}
        </div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
      </div>
    );
  }

  // Playful Animated Covers for Kids
  switch (id) {
    case '1': // Noah's Ark
      return (
        <div className="w-full h-full bg-sky-400 relative overflow-hidden group">
          <div className="absolute bottom-0 w-full h-1/3 bg-blue-600 animate-[wave_3s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-2 w-full h-1/3 bg-blue-500 opacity-70 animate-[wave_4s_ease-in-out_infinite_reverse]"></div>
          <CloudRain className="absolute top-4 left-10 text-white animate-bounce" size={32} />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 transition-transform duration-500 group-hover:rotate-6">
             <Ship size={64} className="text-amber-900 drop-shadow-lg animate-[rock_3s_ease-in-out_infinite]" fill="currentColor" />
          </div>
        </div>
      );
    case '3': // David & Goliath
      return (
        <div className="w-full h-full bg-emerald-500 relative overflow-hidden group">
          <Target className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/20 group-hover:text-white/40 transition-colors" size={120} />
          <div className="absolute bottom-4 left-4">
             <div className="w-3 h-3 bg-slate-200 rounded-full animate-[spin_1s_linear_infinite_reverse] shadow-sm"></div>
          </div>
          <Sword className="absolute bottom-4 right-4 text-white rotate-45" size={40} />
        </div>
      );
    case '5': // Fruit of the Spirit
      return (
        <div className="w-full h-full bg-gradient-to-b from-sky-300 to-green-400 relative overflow-hidden">
           <Apple className="absolute top-12 left-1/3 text-red-500 animate-[bounce_3s_infinite] drop-shadow-md" fill="currentColor" size={32} />
           <Heart className="absolute top-16 right-1/3 text-pink-500 animate-[bounce_4s_infinite] drop-shadow-md" fill="currentColor" size={28} />
           <div className="absolute top-8 right-10 text-yellow-400 animate-spin-slow"><Sun size={40} fill="currentColor" /></div>
        </div>
      );
    case '7': // Armor Up
      return (
        <div className="w-full h-full bg-orange-400 relative overflow-hidden group">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-300/50 to-transparent"></div>
          <Shield className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-xl group-hover:scale-110 transition-transform duration-300" size={80} fill="currentColor" fillOpacity={0.2} />
        </div>
      );
    case '10': // Creation World
      return (
        <div className="w-full h-full bg-slate-900 relative overflow-hidden group">
           <Sun className="absolute top-4 left-4 text-yellow-400 animate-[spin_10s_linear_infinite]" size={40} />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-blue-500 rounded-full shadow-[0_0_30px_rgba(59,130,246,0.5)] group-hover:scale-110 transition-transform">
              <div className="absolute top-2 left-4 w-8 h-4 bg-green-500 rounded-full opacity-80"></div>
              <div className="absolute bottom-4 right-4 w-10 h-6 bg-green-500 rounded-full opacity-80"></div>
           </div>
           <Star className="absolute top-10 right-10 text-white animate-pulse" size={12} />
        </div>
      );
    case '11': // Daniel's Den
      return (
        <div className="w-full h-full bg-indigo-950 relative overflow-hidden">
           <div className="absolute inset-0 bg-black/40"></div>
           {/* Eyes in the dark */}
           <div className="absolute top-1/3 left-1/4 flex gap-1 animate-pulse delay-75">
             <div className="w-2 h-2 bg-yellow-400 rounded-full shadow-[0_0_5px_yellow]"></div>
             <div className="w-2 h-2 bg-yellow-400 rounded-full shadow-[0_0_5px_yellow]"></div>
           </div>
           <div className="absolute bottom-1/3 right-1/4 flex gap-1 animate-pulse delay-500">
             <div className="w-2 h-2 bg-yellow-400 rounded-full shadow-[0_0_5px_yellow]"></div>
             <div className="w-2 h-2 bg-yellow-400 rounded-full shadow-[0_0_5px_yellow]"></div>
           </div>
           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-blue-300 font-bold text-xl animate-[float-up_3s_infinite]">Zzz</div>
        </div>
      );
    case '8': // ABCs
      return (
        <div className="w-full h-full bg-pink-300 relative overflow-hidden flex items-center justify-center">
           <span className="text-6xl font-black text-white drop-shadow-md animate-[bounce_2s_infinite]">A</span>
           <span className="text-6xl font-black text-yellow-300 drop-shadow-md animate-[bounce_2s_infinite_0.2s] mx-2">B</span>
           <span className="text-6xl font-black text-blue-400 drop-shadow-md animate-[bounce_2s_infinite_0.4s]">C</span>
        </div>
      );
    case '12': // Shepherd
      return (
         <div className="w-full h-full bg-green-600 relative overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-green-400 to-green-700"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-2xl group-hover:translate-x-4 transition-transform duration-1000">🐑</div>
         </div>
      );
    case '9': // Guess Book
      return (
        <div className="w-full h-full bg-purple-500 relative overflow-hidden flex items-center justify-center">
           <HelpCircle className="text-white/20 absolute top-[-10px] left-[-10px]" size={80} />
           <BookOpen className="text-white drop-shadow-xl animate-[pulse_3s_infinite]" size={64} />
        </div>
      );
    default:
      return (
        <div className="w-full h-full bg-slate-200 flex items-center justify-center relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
           {type === 'game' ? <Brain size={48} className="text-slate-400" /> : <BookOpen size={48} className="text-slate-400" />}
        </div>
      );
  }
};

interface Props {
  onSelectItem: (id: string) => void;
  userMode: UserMode;
}

const Dashboard: React.FC<Props> = ({ onSelectItem, userMode }) => {
  const [filter, setFilter] = useState<'all' | 'game' | 'book' | 'video' | 'study'>('all');
  const [search, setSearch] = useState('');
  const [showBuddy, setShowBuddy] = useState(false);

  const isAdult = userMode === 'adult';
  const data = isAdult ? ADULT_CONTENT : KIDS_CONTENT;

  const filteredData = data.filter(item => {
    const matchesFilter = filter === 'all' || item.type === filter;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className={`max-w-7xl mx-auto px-6 py-10 flex flex-col relative ${isAdult ? 'font-sans' : 'font-fredoka'}`}>
      
      {/* Main Content Area */}
      <div className="flex-grow">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className={`text-3xl font-bold ${isAdult ? 'text-slate-900 font-serif' : 'text-amber-900'}`}>
              {isAdult ? 'Study & Challenge' : 'Your Adventure'}
            </h1>
            {isAdult && <p className="text-slate-500 mt-1">Deepen your understanding and test your knowledge.</p>}
          </div>
          
          <div className="flex gap-4">
            <div className="relative">
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${isAdult ? 'text-slate-400' : 'text-amber-400'}`} size={18} />
              <input 
                type="text" 
                placeholder={isAdult ? "Search library..." : "Find a game..."}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`pl-10 pr-4 py-2 rounded-full border shadow-sm focus:outline-none focus:ring-2 ${
                  isAdult 
                    ? 'bg-white border-slate-200 focus:ring-blue-500 text-slate-800' 
                    : 'bg-white border-amber-100 focus:ring-amber-400'
                }`}
              />
            </div>
            
            <div className={`flex rounded-full p-1 shadow-sm border ${isAdult ? 'bg-slate-100 border-slate-200' : 'bg-white border-amber-100'}`}>
              {(isAdult ? ['all', 'game', 'study'] : ['all', 'game', 'book']).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type as any)}
                  className={`px-4 py-1 rounded-full text-sm font-medium transition capitalize ${
                    filter === type 
                      ? (isAdult ? 'bg-white text-slate-900 shadow-sm' : 'bg-amber-400 text-white')
                      : (isAdult ? 'text-slate-500 hover:text-slate-900' : 'text-amber-700 hover:bg-amber-50')
                  }`}
                >
                  {type}s
                </button>
              ))}
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((item) => (
            <div 
              key={item.id}
              onClick={() => onSelectItem(item.id)}
              className={`group rounded-3xl overflow-hidden shadow-lg border-2 transition-all duration-300 cursor-pointer transform hover:-translate-y-2 hover:shadow-2xl ${
                isAdult 
                  ? 'bg-white border-slate-100 hover:border-blue-500/50' 
                  : 'bg-white border-transparent hover:border-amber-400 hover:scale-105'
              }`}
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <GameCover id={item.id} type={item.type} category={item.category} isAdult={isAdult} />
                
                {/* Overlay on Hover */}
                <div className={`absolute inset-0 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 ${
                  isAdult ? 'bg-slate-900/20' : 'bg-black/10'
                }`}>
                  <div className={`p-3 rounded-full shadow-xl transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-100 ${
                    isAdult ? 'bg-white text-blue-600' : 'bg-white text-amber-500'
                  }`}>
                    {item.category === 'Group Game' ? <Users fill="currentColor" /> : item.type === 'game' ? <Brain fill="currentColor" /> : item.type === 'study' ? <Scroll /> : <BookIcon />}
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm shadow-sm ${
                    isAdult 
                      ? 'bg-slate-900/80 text-white' 
                      : 'bg-white/90 text-amber-700'
                  }`}>
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className={`text-xl font-bold mb-2 ${isAdult ? 'text-slate-800 font-serif' : 'text-gray-800'}`}>{item.title}</h3>
                <p className={`text-sm line-clamp-2 ${isAdult ? 'text-slate-500 font-sans' : 'text-gray-600'}`}>{item.description}</p>
                
                {!isAdult && (
                  <div className="mt-4 flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_,i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                )}

                {isAdult && (
                  <div className="mt-4 flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                     Start {item.category === 'Group Game' ? 'Session' : 'Challenge'} <Play size={12} fill="currentColor" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Buddy Button (Kids Only) */}
      {!isAdult && (
        <>
          <button
            onClick={() => setShowBuddy(!showBuddy)}
            className="fixed bottom-6 right-6 z-50 bg-amber-400 hover:bg-amber-500 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center gap-2 border-4 border-white animate-bounce-short"
          >
            <Smile size={32} />
            <span className="font-bold text-lg hidden md:inline">Ask Buddy</span>
          </button>

          {/* Buddy Overlay */}
          {showBuddy && (
            <div className="fixed bottom-24 right-6 z-50 w-[90vw] md:w-[400px] h-[500px] animate-in slide-in-from-bottom-10 fade-in duration-300">
               <div className="relative h-full shadow-2xl rounded-3xl overflow-hidden bg-white border-4 border-amber-200 flex flex-col">
                  <button
                    onClick={() => setShowBuddy(false)}
                    className="absolute top-2 right-2 z-10 bg-slate-100 hover:bg-slate-200 p-2 rounded-full text-slate-500"
                  >
                    <X size={20} />
                  </button>
                  <BibleBuddy />
               </div>
            </div>
          )}
        </>
      )}
      
      {/* Animation Styles */}
      <style>{`
        @keyframes wave {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes rock {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes shine {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        @keyframes float-up {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(-20px); opacity: 0; }
        }
        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-short { animation: bounce-short 2s infinite; }
      `}</style>
    </div>
  );
};

export default Dashboard;
