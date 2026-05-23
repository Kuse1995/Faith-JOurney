
import React, { useState } from 'react';
import { User, AppState, UserMode } from './types';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import GamePlayer from './components/GamePlayer';
import Navbar from './components/Navbar';
import ModeSelection from './components/ModeSelection';

const App: React.FC = () => {
  // Hardcoded guest user for the sandbox experience
  const [user] = useState<User>({
    id: 'guest',
    name: 'Faith Explorer',
    email: 'guest@faithjourney.kids',
    isSubscribed: true // Everything unlocked for now
  });
  
  const [view, setView] = useState<AppState>(AppState.LANDING);
  const [userMode, setUserMode] = useState<UserMode>('child'); // Default to child, but resets on Landing
  const [selectedContentId, setSelectedContentId] = useState<string | null>(null);

  const handleGetStarted = () => {
    setView(AppState.MODE_SELECTION);
  };

  const handleModeSelect = (mode: UserMode) => {
    setUserMode(mode);
    setView(AppState.DASHBOARD);
  };

  const handleSwitchMode = () => {
    setView(AppState.MODE_SELECTION);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${userMode === 'adult' && view !== AppState.LANDING ? 'bg-slate-50 font-sans' : 'bg-[#fefce8] font-fredoka'}`}>
      <Navbar 
        user={user} 
        userMode={userMode}
        onLogout={() => {}} 
        setView={setView} 
        onSwitchMode={handleSwitchMode}
      />
      
      <main className="flex-grow">
        {view === AppState.LANDING && (
          <LandingPage onGetStarted={handleGetStarted} />
        )}

        {view === AppState.MODE_SELECTION && (
          <ModeSelection onSelectMode={handleModeSelect} />
        )}
        
        {view === AppState.DASHBOARD && (
          <Dashboard 
            userMode={userMode}
            onSelectItem={(id) => {
              setSelectedContentId(id);
              setView(AppState.GAME_VIEW);
            }} 
          />
        )}

        {view === AppState.GAME_VIEW && selectedContentId && (
          <GamePlayer 
            contentId={selectedContentId} 
            userMode={userMode}
            onBack={() => setView(AppState.DASHBOARD)} 
          />
        )}
      </main>

      <footer className={`${userMode === 'adult' ? 'bg-slate-900 text-slate-400' : 'bg-amber-100 text-amber-800'} py-8 text-center transition-colors duration-500`}>
        <p>© 2024 FaithJourney. {userMode === 'child' ? 'Teaching hearts, growing minds.' : 'Deepening faith through technology.'}</p>
      </footer>
    </div>
  );
};

export default App;
