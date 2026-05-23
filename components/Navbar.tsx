
import React from 'react';
import { User, AppState, UserMode } from '../types';
import { Gamepad2, User as UserIcon, RefreshCw } from 'lucide-react';

interface Props {
  user: User | null;
  userMode: UserMode;
  onLogout: () => void;
  setView: (v: AppState) => void;
  onSwitchMode: () => void;
}

const Navbar: React.FC<Props> = ({ user, userMode, setView, onSwitchMode }) => {
  const isAdult = userMode === 'adult';

  return (
    <nav className={`${isAdult ? 'bg-slate-900 border-slate-800' : 'bg-white border-amber-100'} border-b px-6 py-4 flex items-center justify-between sticky top-0 z-50 transition-colors duration-500`}>
      <div 
        className="flex items-center gap-2 cursor-pointer" 
        onClick={() => setView(AppState.LANDING)}
      >
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg ${isAdult ? 'bg-blue-600 font-serif' : 'bg-amber-400 font-fredoka'}`}>
          F
        </div>
        <span className={`text-2xl font-bold bg-clip-text text-transparent ${isAdult ? 'bg-gradient-to-r from-blue-400 to-indigo-300 font-serif' : 'bg-gradient-to-r from-amber-600 to-orange-500 font-fredoka'}`}>
          FaithJourney
        </span>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        {/* Mode Switcher */}
        <button 
          onClick={onSwitchMode}
          className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full transition ${isAdult ? 'bg-slate-800 text-slate-300 hover:text-white' : 'bg-amber-50 text-amber-700 hover:bg-amber-100'}`}
        >
          <RefreshCw size={14} />
          <span className="hidden sm:inline">{isAdult ? 'Adult Mode' : 'Kids Mode'}</span>
        </button>

        <button 
          onClick={() => setView(AppState.DASHBOARD)}
          className={`flex items-center gap-2 font-medium transition-colors ${isAdult ? 'text-slate-300 hover:text-white' : 'text-amber-700 hover:text-amber-500'}`}
        >
          <Gamepad2 size={20} /> <span className="hidden sm:inline">Library</span>
        </button>
        
        <div className={`flex items-center gap-3 px-4 py-2 rounded-full ${isAdult ? 'bg-slate-800' : 'bg-amber-50'}`}>
          <UserIcon size={18} className={isAdult ? 'text-blue-400' : 'text-amber-600'} />
          <span className={`font-medium hidden sm:inline ${isAdult ? 'text-slate-200' : 'text-amber-900'}`}>
            {user?.name || 'Explorer'}
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
