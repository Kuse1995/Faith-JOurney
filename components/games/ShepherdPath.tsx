
import React, { useState, useEffect, useRef } from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, RefreshCw, Trophy, Lightbulb } from 'lucide-react';
import { audioService } from '../../services/audioService';

// 0: Empty, 1: Wall, 2: Bush (Soft obstacle), 3: Start (Sheep), 4: End (Shepherd), 9: Path (visual)
const LEVELS = [
  // Level 1: Simple
  [
    [1, 1, 1, 1, 1, 1, 1, 1],
    [1, 3, 0, 0, 0, 1, 4, 1],
    [1, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1],
  ],
  // Level 2: Winding
  [
    [1, 1, 1, 1, 1, 1, 1, 1],
    [1, 3, 0, 1, 0, 0, 0, 1],
    [1, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 2, 1, 0, 1],
    [1, 0, 1, 4, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1],
  ],
   // Level 3: The Long Way Home (Fixed)
  [
    [1, 1, 1, 1, 1, 1, 1, 1],
    [1, 3, 0, 0, 2, 0, 0, 1], // Start top-left
    [1, 1, 1, 0, 1, 1, 0, 1], // Gap in middle
    [1, 4, 2, 0, 0, 0, 0, 1], // Goal middle-left, blocked by bush
    [1, 0, 1, 1, 0, 1, 1, 1], // Must go down here
    [1, 0, 0, 0, 0, 0, 0, 1], // Loop around bottom
    [1, 1, 1, 1, 1, 1, 1, 1],
  ]
];

const CELL_SIZE = 40; // px

const ShepherdPath: React.FC = () => {
  const [levelIdx, setLevelIdx] = useState(0);
  const [grid, setGrid] = useState<number[][]>([]);
  const [playerPos, setPlayerPos] = useState({ r: 0, c: 0 });
  const [isWon, setIsWon] = useState(false);
  const [allClear, setAllClear] = useState(false);
  const [hintsLeft, setHintsLeft] = useState(3);
  const [hintPath, setHintPath] = useState<{r: number, c: number}[]>([]);

  // Use refs to track state for the event listener without re-binding
  const stateRef = useRef({
    grid,
    playerPos,
    isWon,
    allClear
  });

  // Keep refs in sync
  useEffect(() => {
    stateRef.current = { grid, playerPos, isWon, allClear };
  }, [grid, playerPos, isWon, allClear]);

  // Initialize Level
  useEffect(() => {
    if (levelIdx >= LEVELS.length) {
      setAllClear(true);
      return;
    }
    
    const layout = JSON.parse(JSON.stringify(LEVELS[levelIdx]));
    let start = { r: 1, c: 1 };
    
    // Find start position
    for(let r=0; r<layout.length; r++) {
      for(let c=0; c<layout[r].length; c++) {
        if(layout[r][c] === 3) start = { r, c };
      }
    }
    
    setGrid(layout);
    setPlayerPos(start);
    setIsWon(false);
    setHintPath([]);
  }, [levelIdx]);

  // BFS for Hint System
  const calculatePath = () => {
    const startNode = playerPos;
    const q = [{ pos: startNode, path: [startNode] }];
    const visited = new Set<string>();
    visited.add(`${startNode.r},${startNode.c}`);

    while (q.length > 0) {
      const { pos, path } = q.shift()!;
      // Target is 4
      if (grid[pos.r][pos.c] === 4) return path;

      const dirs = [[0,1], [0,-1], [1,0], [-1,0]];
      for (const [dr, dc] of dirs) {
        const nr = pos.r + dr;
        const nc = pos.c + dc;
        if (nr >= 0 && nr < grid.length && nc >= 0 && nc < grid[0].length) {
          const val = grid[nr][nc];
          // Can walk on 0 (empty), 3 (start), 4 (end). Cannot walk on 1 (wall), 2 (bush).
          if (val !== 1 && val !== 2 && !visited.has(`${nr},${nc}`)) {
            visited.add(`${nr},${nc}`);
            q.push({ pos: { r: nr, c: nc }, path: [...path, { r: nr, c: nc }] });
          }
        }
      }
    }
    return [];
  };

  const useHint = () => {
    if (hintsLeft > 0 && hintPath.length === 0 && !isWon) {
      const path = calculatePath();
      if (path.length > 0) {
        setHintsLeft(h => h - 1);
        setHintPath(path);
        audioService.playInteractionSound();
        // Hide hint after 2 seconds
        setTimeout(() => setHintPath([]), 2000);
      } else {
        audioService.playWrongSound(); // No path found?
      }
    }
  };

  // Movement Logic
  const performMove = (dr: number, dc: number) => {
    // Read from Ref to ensure we always have latest state inside closures (like keydown listener)
    const { grid, playerPos, isWon, allClear } = stateRef.current;

    if (isWon || allClear || grid.length === 0) return;
    
    const nr = playerPos.r + dr;
    const nc = playerPos.c + dc;

    // Boundary check
    if (nr < 0 || nr >= grid.length || nc < 0 || nc >= grid[0].length) return;

    const cell = grid[nr][nc];
    
    // Wall Check
    if (cell === 1) { 
      audioService.playWrongSound();
      return;
    }
    
    // Bush Check (Obstacle)
    if (cell === 2) { 
       audioService.playWrongSound(); 
       return; 
    }

    setPlayerPos({ r: nr, c: nc });
    setHintPath([]); // Clear hint on move
    audioService.playInteractionSound();

    // Goal Check
    if (cell === 4) {
      audioService.playWinSound();
      setIsWon(true);
      setTimeout(() => {
        setLevelIdx(prev => prev + 1);
      }, 1500);
    }
  };

  // Wrapper for onClick events (which are already safe with closures, but consistency is good)
  const manualMove = (dr: number, dc: number) => {
    performMove(dr, dc);
  };

  // Keyboard Event Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }

      switch(e.key) {
        case 'ArrowUp': performMove(-1, 0); break;
        case 'ArrowDown': performMove(1, 0); break;
        case 'ArrowLeft': performMove(0, -1); break;
        case 'ArrowRight': performMove(0, 1); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []); // Bind ONCE. Relies on stateRef for data.

  const restartGame = () => {
    setAllClear(false);
    setLevelIdx(0);
    setHintsLeft(3);
  };

  return (
    <div className="w-full h-full bg-green-100 flex flex-col items-center justify-center p-6 outline-none">
      <div className="text-center mb-6 w-full max-w-sm flex items-center justify-between">
        <div className="text-left">
          <h2 className="text-2xl font-bold text-green-900 mb-1">Shepherd's Path</h2>
          {!allClear && <div className="text-xs font-bold bg-green-200 inline-block px-3 py-1 rounded-full text-green-800">Level {levelIdx + 1}</div>}
        </div>
        
        {!allClear && (
          <button 
            onClick={useHint} 
            disabled={hintsLeft === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold shadow-md transition-all active:scale-95 ${hintsLeft > 0 ? 'bg-yellow-400 text-green-900 hover:bg-yellow-300' : 'bg-gray-300 text-gray-500'}`}
          >
            <Lightbulb size={18} fill={hintsLeft > 0 ? "currentColor" : "none"} />
            Hint ({hintsLeft})
          </button>
        )}
      </div>

      {!allClear && grid.length > 0 ? (
        <div className="relative bg-green-800 p-2 rounded-lg shadow-2xl border-4 border-green-900 overflow-hidden">
           {/* Grid Layer */}
           <div className="relative">
             {grid.map((row, r) => (
               <div key={r} className="flex">
                 {row.map((cell, c) => {
                   // Check if this cell is part of the hint path
                   const isHint = hintPath.some(p => p.r === r && p.c === c);
                   
                   return (
                     <div 
                       key={c} 
                       className="flex items-center justify-center text-2xl relative"
                       style={{ width: CELL_SIZE, height: CELL_SIZE }}
                     >
                       {cell === 1 && <div className="w-full h-full bg-stone-500 rounded-sm border border-stone-600 shadow-inner" />}
                       {cell === 2 && <div className="text-2xl scale-125">🌳</div>}
                       {cell === 4 && <div className="text-3xl animate-bounce relative z-10">🧖‍♂️</div>} {/* Jesus/Shepherd */}
                       {cell === 3 && <div className="w-2 h-2 bg-white/20 rounded-full" />} {/* Start Marker */}
                       
                       {/* Hint Dot Overlay */}
                       {isHint && cell !== 4 && (
                         <div className="absolute inset-0 flex items-center justify-center animate-pulse z-0">
                           <div className="w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_yellow]"></div>
                         </div>
                       )}
                     </div>
                   );
                 })}
               </div>
             ))}
             
             {/* Player Layer (Animated) */}
             <div 
               className="absolute top-0 left-0 flex items-center justify-center transition-all duration-200 ease-out z-10"
               style={{ 
                 width: CELL_SIZE, 
                 height: CELL_SIZE,
                 transform: `translate(${playerPos.c * CELL_SIZE}px, ${playerPos.r * CELL_SIZE}px)`
               }}
             >
               <div className="text-3xl drop-shadow-lg filter brightness-110 -scale-x-100">🐑</div>
             </div>
           </div>
        </div>
      ) : allClear ? (
        <div className="text-center animate-bounce">
          <Trophy size={80} className="mx-auto text-yellow-500 mb-4" />
          <h2 className="text-4xl font-bold text-green-900 mb-4">Found!</h2>
          <p className="text-xl text-green-700 mb-8">"I am the good shepherd; I know my sheep and my sheep know me."</p>
          <button 
             onClick={restartGame}
             className="bg-green-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-green-700 transition flex items-center gap-2 mx-auto"
          >
            <RefreshCw size={20} /> Play Again
          </button>
        </div>
      ) : (
        <div className="text-green-800">Loading Path...</div>
      )}

      {/* Touch/Mouse Controls (Visible on all screens now) */}
      {!allClear && (
        <div className="mt-8 grid grid-cols-3 gap-2">
          <div></div>
          <button onClick={() => manualMove(-1, 0)} className="bg-white p-4 rounded-xl shadow-md active:bg-green-200 touch-manipulation hover:bg-green-50 transition-colors"><ArrowUp className="text-green-800" /></button>
          <div></div>
          <button onClick={() => manualMove(0, -1)} className="bg-white p-4 rounded-xl shadow-md active:bg-green-200 touch-manipulation hover:bg-green-50 transition-colors"><ArrowLeft className="text-green-800" /></button>
          <button onClick={() => manualMove(1, 0)} className="bg-white p-4 rounded-xl shadow-md active:bg-green-200 touch-manipulation hover:bg-green-50 transition-colors"><ArrowDown className="text-green-800" /></button>
          <button onClick={() => manualMove(0, 1)} className="bg-white p-4 rounded-xl shadow-md active:bg-green-200 touch-manipulation hover:bg-green-50 transition-colors"><ArrowRight className="text-green-800" /></button>
        </div>
      )}

      <p className="mt-6 text-green-600/50 text-sm">Use Arrow Keys or Buttons to Move</p>
    </div>
  );
};

export default ShepherdPath;
