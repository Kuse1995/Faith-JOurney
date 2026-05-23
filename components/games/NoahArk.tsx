
import React, { useState, useEffect } from 'react';
import { Trophy, RefreshCw, Lightbulb } from 'lucide-react';
import { audioService } from '../../services/audioService';

const ANIMALS = ['🦁', '🦒', '🐘', '🦓', '🐢', '🐒', '🦜', '🦘'];

const NoahArk: React.FC = () => {
  const [cards, setCards] = useState<{ id: number; emoji: string; flipped: boolean; matched: boolean }[]>([]);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const [hintsLeft, setHintsLeft] = useState(3);
  const [isPeeking, setIsPeeking] = useState(false);

  const initGame = () => {
    const deck = [...ANIMALS, ...ANIMALS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji, flipped: false, matched: false }));
    setCards(deck);
    setFlippedIds([]);
    setMoves(0);
    setWon(false);
    setHintsLeft(3);
    setIsPeeking(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (id: number) => {
    if (flippedIds.length === 2 || cards[id].flipped || cards[id].matched || isPeeking) return;

    const newCards = [...cards];
    newCards[id].flipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIds, id];
    setFlippedIds(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [firstId, secondId] = newFlipped;
      if (cards[firstId].emoji === cards[secondId].emoji) {
        audioService.playCorrectSound();
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[firstId].matched = true;
          matchedCards[secondId].matched = true;
          setCards(matchedCards);
          setFlippedIds([]);
          if (matchedCards.every(c => c.matched)) {
            setWon(true);
            audioService.playWinSound();
          }
        }, 500);
      } else {
        setTimeout(() => {
          audioService.playWrongSound();
          const resetCards = [...cards];
          resetCards[firstId].flipped = false;
          resetCards[secondId].flipped = false;
          setCards(resetCards);
          setFlippedIds([]);
        }, 1000);
      }
    }
  };

  const useHint = () => {
    if (hintsLeft > 0 && !isPeeking && !won) {
      audioService.playInteractionSound();
      setHintsLeft(h => h - 1);
      setIsPeeking(true);
      setTimeout(() => {
        setIsPeeking(false);
      }, 1500);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-blue-900 overflow-y-auto">
      {!won ? (
        <>
          <div className="mb-6 w-full max-w-md flex items-center justify-between text-white">
            <div className="flex items-center gap-4">
               <h2 className="text-xl md:text-2xl font-bold">Noah's Pairs</h2>
               <div className="bg-blue-800 px-3 py-1 rounded-full text-sm font-mono border border-blue-700">Moves: {moves}</div>
            </div>
            
            <button 
              onClick={useHint}
              disabled={hintsLeft === 0 || isPeeking}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-all shadow-lg ${
                hintsLeft > 0 
                  ? 'bg-yellow-400 text-blue-900 hover:bg-yellow-300 hover:scale-105 active:scale-95' 
                  : 'bg-slate-700 text-slate-400 opacity-50 cursor-not-allowed'
              }`}
            >
              <Lightbulb size={20} fill={hintsLeft > 0 ? "currentColor" : "none"} />
              <span>Peek ({hintsLeft})</span>
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2 md:gap-4 max-w-md w-full">
            {cards.map((card) => (
              <div
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className={`aspect-square rounded-xl md:rounded-2xl cursor-pointer transition-all duration-500 transform preserve-3d flex items-center justify-center text-3xl md:text-4xl shadow-lg border-2 relative ${
                  card.flipped || card.matched || isPeeking
                    ? 'bg-white border-amber-400 rotate-y-180' 
                    : 'bg-amber-500 border-amber-600 hover:scale-105 hover:bg-amber-400'
                }`}
              >
                {/* Front (Hidden) */}
                <div className="absolute inset-0 backface-hidden flex items-center justify-center text-amber-800 opacity-50 text-xl font-bold">
                   ?
                </div>
                
                {/* Back (Revealed) */}
                {(card.flipped || card.matched || isPeeking) && (
                   <div className="animate-in fade-in zoom-in duration-300">
                     {card.emoji}
                   </div>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center animate-bounce">
          <Trophy size={80} className="mx-auto text-amber-400 mb-4" />
          <h2 className="text-4xl font-bold text-white mb-4">Well Done!</h2>
          <p className="text-amber-200 mb-8">All animals are safe on the Ark!</p>
          <button 
            onClick={initGame}
            className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 mx-auto shadow-xl transition transform hover:scale-105"
          >
            <RefreshCw size={20} /> Play Again
          </button>
        </div>
      )}
    </div>
  );
};

export default NoahArk;
