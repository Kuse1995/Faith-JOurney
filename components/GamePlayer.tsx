
import React, { useState } from 'react';
import { ChevronLeft, Maximize2, RotateCcw, Volume2, BookOpen } from 'lucide-react';
import { UserMode } from '../types';

// Child Games
import NoahArk from './games/NoahArk';
import DavidGoliath from './games/DavidGoliath';
import FruitMatch from './games/FruitMatch';
import ArmorUp from './games/ArmorUp';
import AbcsChristian from './games/AbcsChristian';
import GuessTheBook from './games/GuessTheBook';
import CreationWorld from './games/CreationWorld';
import DanielDen from './games/DanielDen';
import ShepherdPath from './games/ShepherdPath';
import GoodSamaritan from './games/GoodSamaritan';

// Adult Games
import BibleScholarTrivia from './games/BibleScholarTrivia';
import FruitSpiritChallenge from './games/FruitSpiritChallenge';
import VerseMapper from './games/VerseMapper';
import Biblical30Seconds from './games/Biblical30Seconds';
import WhoAmI from './games/WhoAmI';

interface Props {
  contentId: string;
  onBack: () => void;
  userMode: UserMode;
}

const GamePlayer: React.FC<Props> = ({ contentId, onBack, userMode }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const isAdult = userMode === 'adult';

  const renderGame = () => {
    switch (contentId) {
      // Child Games
      case '1': return <NoahArk />;
      case '3': return <DavidGoliath />;
      case '4': return <GoodSamaritan />;
      case '5': return <FruitMatch />;
      case '7': return <ArmorUp />;
      case '8': return <AbcsChristian />;
      case '9': return <GuessTheBook />;
      case '10': return <CreationWorld />;
      case '11': return <DanielDen />;
      case '12': return <ShepherdPath />;
      
      // Adult Games
      case 'a1': return <BibleScholarTrivia />;
      case 'a2': return <VerseMapper />;
      case 'a4': return <FruitSpiritChallenge />;
      case 'a5': return <Biblical30Seconds />;
      case 'a6': return <WhoAmI />;
      
      default: return (
        <div className="text-center">
          <p className="text-8xl mb-8 opacity-50">{isAdult ? '📜' : '📖'}</p>
          <p className="text-2xl font-bold mb-4">Content Loading</p>
          <p className="text-gray-400">This module is under development.</p>
        </div>
      );
    }
  };

  const getContentTitle = () => {
    const titles: Record<string, string> = {
      '1': "Noah's Ark Race",
      '2': "The Creation Story",
      '3': "David & Goliath",
      '4': "The Good Samaritan",
      '5': "Fruit of the Spirit",
      '6': "Jonah's Journey",
      '7': "Mission: Armor Up!",
      '8': "ABC's for Christians",
      '9': "Guess the Book",
      '10': "Creation World",
      '11': "Daniel's Den",
      '12': "Shepherd's Path",
      'a1': "Bible Scholar Trivia",
      'a2': "Verse Mapping Guide",
      'a3': "Paul's Journeys",
      'a4': "Cultivating Character",
      'a5': "Biblical 30 Seconds",
      'a6': "Who Am I?"
    };
    return titles[contentId] || "Faith Adventure";
  };

  return (
    <div className={`max-w-6xl mx-auto p-2 md:p-6 ${isAdult ? 'font-sans' : 'font-fredoka'}`}>
      <button 
        onClick={onBack}
        className={`mb-4 md:mb-6 flex items-center gap-2 font-bold transition ${isAdult ? 'text-slate-600 hover:text-slate-900' : 'text-amber-700 hover:text-amber-500'}`}
      >
        <ChevronLeft /> Back to {isAdult ? 'Library' : 'Journey'}
      </button>

      <div className={`${isAdult ? 'bg-slate-900' : 'bg-gray-900'} rounded-xl md:rounded-3xl overflow-hidden shadow-2xl relative min-h-[70vh] md:min-h-[500px] flex flex-col items-center justify-center text-white`}>
        {!isPlaying ? (
          <div className="text-center space-y-6 px-6 py-12 md:px-12 md:py-20">
            <div className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center mx-auto shadow-lg animate-pulse ${isAdult ? 'bg-blue-600' : 'bg-amber-400'}`}>
              {isAdult ? <BookOpen size={32} className="md:w-10 md:h-10" /> : <Volume2 size={32} className="md:w-10 md:h-10" />}
            </div>
            <h2 className={`text-3xl md:text-4xl font-bold ${isAdult ? 'font-serif' : ''}`}>{getContentTitle()}</h2>
            <p className="text-gray-400 max-w-md mx-auto text-sm md:text-base">
              {isAdult 
                ? "Prepare your mind for challenge and reflection." 
                : "Get ready for an amazing adventure! Make sure your sound is on."}
            </p>
            <button 
              onClick={() => setIsPlaying(true)}
              className={`px-8 py-3 md:px-12 md:py-4 rounded-full text-xl md:text-2xl font-bold shadow-xl transition transform active:scale-95 ${
                isAdult 
                  ? 'bg-blue-600 hover:bg-blue-700 text-white font-serif tracking-widest text-lg' 
                  : 'bg-amber-500 hover:bg-amber-600'
              }`}
            >
              {isAdult ? 'Begin Session' : 'Play Now'}
            </button>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col flex-grow">
             <div className={`flex-grow flex items-center justify-center relative overflow-hidden ${isAdult ? 'bg-slate-100' : 'bg-gray-900'}`}>
               {renderGame()}
             </div>
             
             <div className="bg-black/80 p-3 md:p-4 flex justify-between items-center shrink-0 backdrop-blur-sm z-50">
               <span className={`${isAdult ? 'text-blue-400' : 'text-amber-400'} font-bold uppercase tracking-widest text-xs md:text-sm`}>{getContentTitle()}</span>
               <button 
                 onClick={() => setIsPlaying(false)}
                 className="text-gray-400 hover:text-white underline font-medium text-xs md:text-sm"
               >
                 {isAdult ? 'Exit Session' : 'Quit Adventure'}
               </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 pb-20">
        <div className="space-y-4">
          <h3 className={`text-xl md:text-2xl font-bold ${isAdult ? 'text-slate-900 font-serif' : 'text-amber-900'}`}>
            {isAdult ? 'Learning Objectives' : "What You'll Learn"}
          </h3>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            {isAdult 
              ? "Deepen your scriptural knowledge through rigorous testing and interactive study. Identify gaps in your understanding of biblical history and theology."
              : "Every game at FaithJourney is designed to help you grow in wisdom and character."
            }
          </p>
          <ul className="space-y-2 list-disc list-inside text-gray-600 text-sm md:text-base">
            {isAdult ? (
              <>
                <li>Analyze context and authorship of key books.</li>
                <li>Connect Old Testament prophecies to New Testament fulfillment.</li>
                <li>Recall specific doctrines and historical timelines.</li>
              </>
            ) : (
              <>
                <li>Discover key Bible stories and their moral lessons.</li>
                <li>Practice patience, kindness, and faith while playing.</li>
                <li>Unlock new achievements as you complete levels.</li>
              </>
            )}
          </ul>
        </div>
        
        {!isAdult && (
          <div className="bg-amber-100 p-6 md:p-8 rounded-3xl space-y-4 border-2 border-amber-200">
            <h3 className="text-xl md:text-2xl font-bold text-amber-900">Parent Corner</h3>
            <p className="text-amber-800 text-sm italic">
              "Interactive play is one of the most effective ways for children to retain complex moral concepts. Use the themes in this game as a starting point for today's bedtime prayer."
            </p>
            <button className="bg-white text-amber-700 px-6 py-2 rounded-full font-bold shadow-sm hover:shadow-md transition text-sm">
              Download Discussion Guide
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GamePlayer;
