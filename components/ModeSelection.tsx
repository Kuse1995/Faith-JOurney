
import React from 'react';
import { Sparkles, BookOpen, Baby, GraduationCap } from 'lucide-react';
import { UserMode } from '../types';

interface Props {
  onSelectMode: (mode: UserMode) => void;
}

const ModeSelection: React.FC<Props> = ({ onSelectMode }) => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 animate-in fade-in duration-700">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-4 tracking-tight">
          Choose Your Path
        </h1>
        <p className="text-xl text-slate-500 max-w-lg mx-auto">
          FaithJourney offers experiences for every age. How would you like to explore today?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        {/* Child Mode Card */}
        <button
          onClick={() => onSelectMode('child')}
          className="group relative overflow-hidden bg-gradient-to-br from-amber-300 to-orange-400 rounded-[40px] p-8 md:p-12 text-left transition-all hover:scale-105 hover:shadow-2xl shadow-lg border-8 border-white"
        >
          <div className="absolute top-0 right-0 p-8 opacity-20 transform group-hover:scale-125 transition-transform duration-700">
             <Sparkles size={150} fill="white" />
          </div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-amber-500 mb-6 shadow-md">
              <Baby size={40} />
            </div>
            <h2 className="text-4xl font-black text-white mb-2 drop-shadow-md font-fredoka">Kids Adventure</h2>
            <p className="text-white/90 text-lg font-bold">Games, Stories & Bible Buddy!</p>
            <div className="mt-auto pt-8">
              <span className="bg-white text-amber-600 px-6 py-3 rounded-full font-bold shadow-lg group-hover:px-8 transition-all">
                Let's Play! ➜
              </span>
            </div>
          </div>
        </button>

        {/* Adult Mode Card */}
        <button
          onClick={() => onSelectMode('adult')}
          className="group relative overflow-hidden bg-slate-800 rounded-[40px] p-8 md:p-12 text-left transition-all hover:scale-105 hover:shadow-2xl shadow-lg border-8 border-slate-200"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 transform group-hover:rotate-12 transition-transform duration-700">
             <BookOpen size={150} />
          </div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center text-blue-300 mb-6 border border-slate-600">
              <GraduationCap size={40} />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2 font-serif">Deep Dive</h2>
            <p className="text-slate-400 text-lg">Theology, Trivia & Reflection.</p>
            <div className="mt-auto pt-8">
              <span className="text-blue-300 font-medium group-hover:text-white transition-colors border-b border-blue-300/30 pb-1">
                Enter Study Mode &rarr;
              </span>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default ModeSelection;
