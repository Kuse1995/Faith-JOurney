
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { audioService } from '../../services/audioService';
import { Sparkles, ArrowRight, RotateCcw, BookOpen, Star, Fingerprint, Heart, Check, Volume2 } from 'lucide-react';

interface Waypoint {
  x: number;
  y: number;
}

interface BibleWord {
  letter: string;
  word: string;
  meaning: string;
  emoji: string;
  waypoints: Waypoint[];
}

// Waypoints are tuned for a 500x500 canvas with ~320px font
// Updated with more granular points for smoother tracing
const BIBLE_ALPHABET: BibleWord[] = [
  { 
    letter: 'A', word: 'Ark', meaning: 'The large boat Noah built to save his family and the animals.', emoji: '🚢',
    waypoints: [
      {x: 250, y: 100}, {x: 200, y: 250}, {x: 150, y: 400}, // Left stroke
      {x: 250, y: 100}, {x: 300, y: 250}, {x: 350, y: 400}, // Right stroke
      {x: 170, y: 300}, {x: 250, y: 300}, {x: 330, y: 300}  // Bar
    ]
  },
  { 
    letter: 'B', word: 'Bible', meaning: "God's holy word written for us to know Him and His love.", emoji: '📖',
    waypoints: [
      {x: 180, y: 100}, {x: 180, y: 250}, {x: 180, y: 400}, // Spine
      {x: 180, y: 100}, {x: 260, y: 100}, {x: 320, y: 170}, {x: 260, y: 240}, {x: 180, y: 240}, // Top loop
      {x: 260, y: 260}, {x: 330, y: 330}, {x: 260, y: 400}, {x: 180, y: 400} // Bot loop
    ]
  },
  { 
    letter: 'C', word: 'Christ', meaning: 'Another name for Jesus, our King and Savior.', emoji: '👑',
    waypoints: [{x: 350, y: 140}, {x: 250, y: 100}, {x: 150, y: 200}, {x: 150, y: 300}, {x: 250, y: 400}, {x: 350, y: 360}]
  },
  { 
    letter: 'D', word: 'David', meaning: 'The brave young shepherd who became a great king.', emoji: '⚔️',
    waypoints: [{x: 180, y: 100}, {x: 180, y: 250}, {x: 180, y: 400}, {x: 180, y: 100}, {x: 300, y: 120}, {x: 360, y: 250}, {x: 300, y: 380}, {x: 180, y: 400}]
  },
  { 
    letter: 'E', word: 'Eden', meaning: 'The beautiful garden where God placed the first people.', emoji: '🌳',
    waypoints: [
        {x: 330, y: 100}, {x: 180, y: 100}, // Top
        {x: 180, y: 250}, {x: 280, y: 250}, {x: 180, y: 250}, // Mid
        {x: 180, y: 400}, {x: 330, y: 400}  // Bot
    ]
  },
  { 
    letter: 'F', word: 'Faith', meaning: 'Trusting in God even when we cannot see Him.', emoji: '✨',
    waypoints: [
        {x: 330, y: 100}, {x: 180, y: 100}, // Top
        {x: 180, y: 250}, {x: 280, y: 250}, {x: 180, y: 250}, // Mid
        {x: 180, y: 400} // Stem
    ]
  },
  { 
    letter: 'G', word: 'God', meaning: 'The Creator of the whole universe and our Heavenly Father.', emoji: '🌌',
    waypoints: [{x: 350, y: 140}, {x: 250, y: 100}, {x: 150, y: 200}, {x: 150, y: 300}, {x: 250, y: 400}, {x: 350, y: 350}, {x: 350, y: 250}, {x: 280, y: 250}]
  },
  { 
    letter: 'H', word: 'Heaven', meaning: "God's wonderful home where there is only joy and love.", emoji: '☁️',
    waypoints: [{x: 150, y: 100}, {x: 150, y: 250}, {x: 150, y: 400}, {x: 350, y: 100}, {x: 350, y: 250}, {x: 350, y: 400}, {x: 150, y: 250}, {x: 350, y: 250}]
  },
  { 
    letter: 'I', word: 'Israel', meaning: 'The family God chose to bring His blessing to the world.', emoji: '⛺',
    waypoints: [{x: 250, y: 100}, {x: 250, y: 250}, {x: 250, y: 400}]
  },
  { 
    letter: 'J', word: 'Jesus', meaning: 'God\'s Son who loves us and saves us from sin.', emoji: '✝️',
    waypoints: [{x: 150, y: 100}, {x: 350, y: 100}, {x: 250, y: 100}, {x: 250, y: 300}, {x: 200, y: 400}, {x: 150, y: 350}] 
  },
  { 
    letter: 'K', word: 'King', meaning: 'Jesus is the King of all kings who rules with kindness.', emoji: '🤴',
    waypoints: [{x: 150, y: 100}, {x: 150, y: 250}, {x: 150, y: 400}, {x: 350, y: 100}, {x: 250, y: 200}, {x: 180, y: 250}, {x: 250, y: 300}, {x: 350, y: 400}]
  },
  { 
    letter: 'L', word: 'Love', meaning: 'The greatest gift from God that we share with everyone.', emoji: '❤️',
    waypoints: [{x: 180, y: 100}, {x: 180, y: 250}, {x: 180, y: 400}, {x: 260, y: 400}, {x: 350, y: 400}]
  },
  { 
    letter: 'M', word: 'Miracle', meaning: 'Amazing things that only God can do.', emoji: '✨',
    waypoints: [{x: 120, y: 400}, {x: 120, y: 120}, {x: 200, y: 250}, {x: 250, y: 300}, {x: 300, y: 250}, {x: 380, y: 120}, {x: 380, y: 400}]
  },
  { 
    letter: 'N', word: 'Noah', meaning: 'The faithful man who built the ark when God asked.', emoji: '🔨',
    waypoints: [{x: 150, y: 400}, {x: 150, y: 120}, {x: 200, y: 200}, {x: 300, y: 300}, {x: 350, y: 400}, {x: 350, y: 120}]
  },
  { 
    letter: 'O', word: 'Obey', meaning: 'Listening to God and parents brings blessings.', emoji: '✅',
    waypoints: [{x: 250, y: 100}, {x: 350, y: 180}, {x: 350, y: 320}, {x: 250, y: 400}, {x: 150, y: 320}, {x: 150, y: 180}, {x: 240, y: 110}] 
  },
  { 
    letter: 'P', word: 'Prayer', meaning: 'Talking and listening to God anytime, anywhere.', emoji: '🙏',
    waypoints: [{x: 180, y: 400}, {x: 180, y: 100}, {x: 280, y: 100}, {x: 330, y: 180}, {x: 280, y: 260}, {x: 180, y: 260}]
  },
  { 
    letter: 'R', word: 'Rejoice', meaning: 'To be full of joy because God loves us!', emoji: '🙌',
    waypoints: [{x: 180, y: 400}, {x: 180, y: 100}, {x: 280, y: 100}, {x: 330, y: 170}, {x: 280, y: 240}, {x: 180, y: 240}, {x: 260, y: 320}, {x: 350, y: 400}]
  },
  { 
    letter: 'S', word: 'Savior', meaning: 'Jesus is our Savior who rescues us.', emoji: '🦸',
    waypoints: [{x: 350, y: 130}, {x: 250, y: 100}, {x: 180, y: 150}, {x: 250, y: 250}, {x: 320, y: 350}, {x: 250, y: 400}, {x: 150, y: 370}]
  },
  { 
    letter: 'T', word: 'Truth', meaning: 'Everything God says is always true.', emoji: '📜',
    waypoints: [{x: 120, y: 100}, {x: 250, y: 100}, {x: 380, y: 100}, {x: 250, y: 100}, {x: 250, y: 250}, {x: 250, y: 400}]
  },
  { 
    letter: 'W', word: 'Worship', meaning: 'Singing, praying, and giving thanks to God.', emoji: '🎶',
    waypoints: [{x: 100, y: 100}, {x: 130, y: 400}, {x: 200, y: 250}, {x: 250, y: 150}, {x: 300, y: 250}, {x: 370, y: 400}, {x: 400, y: 100}]
  },
  // NEW ADDITIONS
  { 
    letter: 'Q', word: 'Queen', meaning: 'Queen Esther was brave and saved her people.', emoji: '👸',
    waypoints: [{x: 250, y: 100}, {x: 350, y: 200}, {x: 250, y: 350}, {x: 150, y: 200}, {x: 250, y: 100}, {x: 250, y: 250}, {x: 350, y: 400}]
  },
  { 
    letter: 'U', word: 'Unity', meaning: 'Living together in peace and harmony.', emoji: '🤝',
    waypoints: [{x: 150, y: 100}, {x: 150, y: 300}, {x: 250, y: 400}, {x: 350, y: 300}, {x: 350, y: 100}]
  },
  { 
    letter: 'V', word: 'Vine', meaning: 'Jesus is the Vine and we are the branches.', emoji: '🍇',
    waypoints: [{x: 150, y: 100}, {x: 250, y: 400}, {x: 350, y: 100}]
  },
  { 
    letter: 'X', word: 'eXalt', meaning: 'We lift God\'s name high above everything else!', emoji: '🙌',
    waypoints: [{x: 150, y: 100}, {x: 350, y: 400}, {x: 350, y: 100}, {x: 150, y: 400}]
  },
  { 
    letter: 'Y', word: 'Yahweh', meaning: 'The special Hebrew name for God.', emoji: '🕍',
    waypoints: [{x: 150, y: 100}, {x: 250, y: 250}, {x: 350, y: 100}, {x: 250, y: 250}, {x: 250, y: 400}]
  },
  { 
    letter: 'Z', word: 'Zion', meaning: 'The holy city of God.', emoji: '⛰️',
    waypoints: [{x: 150, y: 100}, {x: 350, y: 100}, {x: 150, y: 400}, {x: 350, y: 400}]
  },
  { 
    letter: '1', word: 'One God', meaning: 'The Lord our God, the Lord is One.', emoji: '☝️',
    waypoints: [{x: 200, y: 150}, {x: 250, y: 100}, {x: 250, y: 400}, {x: 180, y: 400}, {x: 320, y: 400}]
  },
  { 
    letter: '3', word: 'Three Days', meaning: 'Jesus rose from the grave after three days!', emoji: '🌅',
    waypoints: [{x: 180, y: 120}, {x: 250, y: 100}, {x: 320, y: 120}, {x: 250, y: 230}, {x: 320, y: 320}, {x: 250, y: 400}, {x: 180, y: 380}]
  },
  { 
    letter: '7', word: 'Seven Days', meaning: 'God created the beautiful world in six days and rested on the seventh.', emoji: '🌍',
    waypoints: [{x: 150, y: 100}, {x: 350, y: 100}, {x: 200, y: 400}]
  },
  { 
    letter: 'G', word: 'Grace', meaning: 'God giving us good things we don\'t deserve.', emoji: '🎁',
    waypoints: [{x: 350, y: 140}, {x: 250, y: 100}, {x: 150, y: 200}, {x: 150, y: 300}, {x: 250, y: 400}, {x: 350, y: 350}, {x: 350, y: 250}, {x: 280, y: 250}]
  }
];

const CANVAS_SIZE = 500;
const GRID_SIZE = 10;
const FONT_SIZE = '320px';

// TUNING CONSTANTS
const COMPLETION_THRESHOLD = 0.85; 
const WAYPOINT_HIT_RADIUS = 35; 

// VISUALS vs LOGIC
const STROKE_WIDTH_VISUAL_BOUNDARY = 95; 
const STROKE_WIDTH_LOGIC_MASK = 170; 
const STROKE_WIDTH_PATH = 55; 
const INK_WIDTH = 50; 

const AbcsChristian: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [gameState, setGameState] = useState<'tracing' | 'reveal'>('tracing');
  const [isDrawing, setIsDrawing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentWaypoint, setCurrentWaypoint] = useState(0);
  const [confetti, setConfetti] = useState<{ id: number; emoji: string; x: number; delay: number }[]>([]);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingCanvasRef = useRef<HTMLCanvasElement>(null);
  const strokeStartRef = useRef<{x: number, y: number} | null>(null);
  const currentWaypointRef = useRef(0);
  
  // Offscreen data for hit detection
  const imageDataRef = useRef<Uint8ClampedArray | null>(null);
  const hitGridRef = useRef<boolean[][]>([]);
  const allowedGridRef = useRef<boolean[][]>([]);
  const totalLetterCellsRef = useRef(0);
  const filledCellsRef = useRef(0);
  
  // Drawing Physics Refs
  const lastPos = useRef<{x: number, y: number} | null>(null);
  const drawPosRef = useRef<{x: number, y: number} | null>(null);
  const lastTimeRef = useRef<number>(0);
  const currentWidthRef = useRef<number>(INK_WIDTH);
  
  const isCompleteRef = useRef(false);
  
  const currentItem = BIBLE_ALPHABET[index % BIBLE_ALPHABET.length];

  // Stop speaking when moving to next letter or unmounting
  useEffect(() => {
    return () => audioService.stopSpeaking();
  }, [index, gameState]);

  // 1. Initialize the Detection Mask
  const initHitDetection = useCallback(() => {
    const canvas = document.createElement('canvas');
    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // --- A. Generate WIDE Mask (Where you CAN draw) ---
    ctx.fillStyle = 'black'; 
    ctx.fillRect(0,0, CANVAS_SIZE, CANVAS_SIZE);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'white'; 
    ctx.lineWidth = STROKE_WIDTH_LOGIC_MASK; 
    ctx.font = `bold ${FONT_SIZE} Fredoka`; 
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeText(currentItem.letter, CANVAS_SIZE / 2, CANVAS_SIZE / 2);
    
    // Save wide mask data for isPointAllowed check
    const wideData = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    imageDataRef.current = wideData.data;

    // Build the Allowed Grid (boolean map)
    const gridRows = Math.ceil(CANVAS_SIZE / GRID_SIZE);
    const gridCols = Math.ceil(CANVAS_SIZE / GRID_SIZE);
    
    const allowedGrid = Array(gridRows).fill(0).map(() => Array(gridCols).fill(false));
    
    for (let r = 0; r < gridRows; r++) {
      for (let c = 0; c < gridCols; c++) {
        const x = (c * GRID_SIZE + GRID_SIZE / 2) | 0;
        const y = (r * GRID_SIZE + GRID_SIZE / 2) | 0;
        const idx = (y * CANVAS_SIZE + x) * 4;
        if (wideData.data[idx] > 100) {
           allowedGrid[r][c] = true;
        }
      }
    }
    allowedGridRef.current = allowedGrid;

    // --- B. Generate NARROW Mask (For progress target) ---
    // We calculate the goal based on a perfect trace of the "ideal" line width.
    ctx.fillStyle = 'black'; 
    ctx.fillRect(0,0, CANVAS_SIZE, CANVAS_SIZE);
    ctx.lineWidth = STROKE_WIDTH_PATH; // The visual path width (55px)
    ctx.strokeText(currentItem.letter, CANVAS_SIZE / 2, CANVAS_SIZE / 2);
    
    const narrowData = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    
    let idealPixelCount = 0;
    for (let r = 0; r < gridRows; r++) {
      for (let c = 0; c < gridCols; c++) {
        const x = (c * GRID_SIZE + GRID_SIZE / 2) | 0;
        const y = (r * GRID_SIZE + GRID_SIZE / 2) | 0;
        const idx = (y * CANVAS_SIZE + x) * 4;
        // Count cell if it is part of the narrow path
        if (narrowData.data[idx] > 100) {
           idealPixelCount++;
        }
      }
    }
    
    totalLetterCellsRef.current = idealPixelCount;
    
    // Reset Progress Grid
    hitGridRef.current = Array(gridRows).fill(0).map(() => Array(gridCols).fill(false));
    filledCellsRef.current = 0;
    
    // Reset State
    currentWaypointRef.current = 0;
    setCurrentWaypoint(0);
    setProgress(0);
    isCompleteRef.current = false;
  }, [currentItem]);

  // 2. Draw the Visual "Worksheet"
  const drawLetterBackground = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = `bold ${FONT_SIZE} Fredoka`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    // A. Visual Boundary (Yellow)
    ctx.shadowColor = 'rgba(251, 191, 36, 0.4)'; // Amber shadow
    ctx.shadowBlur = 20;
    ctx.strokeStyle = '#fcd34d'; // Amber-300
    ctx.lineWidth = STROKE_WIDTH_VISUAL_BOUNDARY; 
    ctx.strokeText(currentItem.letter, CANVAS_SIZE / 2, CANVAS_SIZE / 2);
    ctx.shadowBlur = 0;

    // B. Inner Road (White)
    ctx.strokeStyle = '#ffffff'; 
    ctx.lineWidth = STROKE_WIDTH_PATH;
    ctx.strokeText(currentItem.letter, CANVAS_SIZE / 2, CANVAS_SIZE / 2);

    // C. Dashed Guide
    ctx.setLineDash([15, 25]);
    ctx.strokeStyle = '#cbd5e1'; // Slate-300
    ctx.lineWidth = 6;
    ctx.strokeText(currentItem.letter, CANVAS_SIZE / 2, CANVAS_SIZE / 2);
    ctx.setLineDash([]); 
  }, [currentItem]);

  // Lifecycle
  useEffect(() => {
    if (gameState === 'tracing') {
      drawLetterBackground();
      const drawingCanvas = drawingCanvasRef.current;
      if (drawingCanvas) {
        const ctx = drawingCanvas.getContext('2d');
        ctx?.clearRect(0, 0, drawingCanvas.width, drawingCanvas.height);
      }
      initHitDetection();
      setConfetti([]);
    } else {
      const items = ['✨', '🌟', '💖', '🎈', currentItem.emoji, '🎉'];
      const newConfetti = Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        emoji: items[Math.floor(Math.random() * items.length)],
        x: Math.random() * 100,
        delay: Math.random() * 1.2
      }));
      setConfetti(newConfetti);
      // Auto-speak on reveal
      setTimeout(() => {
        audioService.speak(`${currentItem.letter} is for ${currentItem.word}. ${currentItem.meaning}`);
      }, 500);
    }
  }, [index, gameState, drawLetterBackground, initHitDetection, currentItem.emoji]);

  // Helpers
  const isPointAllowed = (x: number, y: number) => {
    const data = imageDataRef.current;
    if (!data) return true; 

    const px = x | 0;
    const py = y | 0;
    if (px < 0 || px >= CANVAS_SIZE || py < 0 || py >= CANVAS_SIZE) return false;
    
    // Check pixel value in the wide mask
    const idx = (py * CANVAS_SIZE + px) * 4;
    return data[idx] > 50; 
  };

  const processHitLogic = (x: number, y: number) => {
    if (isCompleteRef.current) return;

    // --- 1. Waypoint Logic ---
    const wpIdx = currentWaypointRef.current;
    if (wpIdx < currentItem.waypoints.length) {
        const wp = currentItem.waypoints[wpIdx];
        const dist = Math.sqrt(Math.pow(x - wp.x, 2) + Math.pow(y - wp.y, 2));
        
        if (dist < WAYPOINT_HIT_RADIUS) {
            // Anti-tap check: requires dragging if not the first point
            let validHit = true;
            if (wpIdx > 0) {
               const start = strokeStartRef.current;
               if (start) {
                  const dragDist = Math.sqrt(Math.pow(x - start.x, 2) + Math.pow(y - start.y, 2));
                  if (dragDist < 30) validHit = false;
               }
            }
            
            if (validHit) {
               const nextStep = wpIdx + 1;
               currentWaypointRef.current = nextStep;
               setCurrentWaypoint(nextStep); // Triggers render
               
               if (nextStep < currentItem.waypoints.length) {
                   audioService.playCorrectSound();
               }
            }
        }
    }

    // --- 2. Ink Coverage Logic ---
    // Only check grid every few calls? No, need precision.
    const clearR = 25; 
    for (let dx = -clearR; dx <= clearR; dx += 10) {
      for (let dy = -clearR; dy <= clearR; dy += 10) {
        const nx = (x + dx) | 0;
        const ny = (y + dy) | 0;
        if (nx < 0 || nx >= CANVAS_SIZE || ny < 0 || ny >= CANVAS_SIZE) continue;
        
        const gr = (ny / GRID_SIZE) | 0;
        const gc = (nx / GRID_SIZE) | 0;
        
        // Only count if this specific cell is allowed (inside wide mask) and not yet filled
        if (allowedGridRef.current[gr] && allowedGridRef.current[gr][gc] && !hitGridRef.current[gr][gc]) {
          hitGridRef.current[gr][gc] = true;
          filledCellsRef.current++;
        }
      }
    }
    
    // NOTE: Removed setProgress from here to avoid thrashing React state during move loop
  };

  const getCanvasCoords = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = drawingCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    
    const scaleX = CANVAS_SIZE / rect.width;
    const scaleY = CANVAS_SIZE / rect.height;
    
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    if ('touches' in e) e.preventDefault();
    if (gameState !== 'tracing') return;
    
    const { x, y } = getCanvasCoords(e);
    
    // SMART START ZONES
    const prevWp = currentWaypoint > 0 ? currentItem.waypoints[currentWaypoint - 1] : null;
    const distToPrev = prevWp ? Math.sqrt(Math.pow(x - prevWp.x, 2) + Math.pow(y - prevWp.y, 2)) : Infinity;
    const isNearPrev = distToPrev < WAYPOINT_HIT_RADIUS;

    const firstWp = currentItem.waypoints[0];
    const distToFirst = firstWp ? Math.sqrt(Math.pow(x - firstWp.x, 2) + Math.pow(y - firstWp.y, 2)) : Infinity;
    const isNearFirst = currentWaypoint === 0 && distToFirst < WAYPOINT_HIT_RADIUS;

    if (isPointAllowed(x, y) || isNearPrev || isNearFirst) {
      setIsDrawing(true);
      
      const now = Date.now();
      strokeStartRef.current = { x, y };
      lastPos.current = { x, y };
      drawPosRef.current = { x, y };
      lastTimeRef.current = now;
      currentWidthRef.current = INK_WIDTH;

      // Draw initial dot for responsiveness
      const ctx = drawingCanvasRef.current?.getContext('2d');
      if (ctx) {
         ctx.beginPath();
         ctx.arc(x, y, INK_WIDTH / 2, 0, Math.PI * 2);
         ctx.fillStyle = '#fbbf24';
         ctx.fill();
      }

      processHitLogic(x, y);
    }
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    if ('touches' in e) e.preventDefault();
    
    const { x, y } = getCanvasCoords(e);

    const prevWp = currentWaypoint > 0 ? currentItem.waypoints[currentWaypoint - 1] : null;
    const distToPrev = prevWp ? Math.sqrt(Math.pow(x - prevWp.x, 2) + Math.pow(y - prevWp.y, 2)) : Infinity;
    const isNearPrev = distToPrev < WAYPOINT_HIT_RADIUS;

    if (!isPointAllowed(x, y) && !isNearPrev) {
      setIsDrawing(false); 
      lastPos.current = null;
      drawPosRef.current = null;
      return;
    }

    if (lastPos.current && drawPosRef.current) {
        const now = Date.now();
        const dt = now - lastTimeRef.current;
        const dist = Math.sqrt(Math.pow(x - lastPos.current.x, 2) + Math.pow(y - lastPos.current.y, 2));
        
        // Velocity (pixels per ms)
        const velocity = dist / (dt || 1); 
        
        // Dynamic Width Logic: Fast = Thinner, Slow = Thicker
        const baseWidth = INK_WIDTH; 
        const velocityFactor = Math.min(velocity, 2.5) / 2.5; 
        const targetWidth = baseWidth - (velocityFactor * 25); // Range approx 50 down to 25
        
        // Smooth width update
        currentWidthRef.current = currentWidthRef.current + (targetWidth - currentWidthRef.current) * 0.2;

        const ctx = drawingCanvasRef.current?.getContext('2d');
        if (ctx) {
            // Midpoint algorithm for quadratic bezier curves
            const midX = (lastPos.current.x + x) / 2;
            const midY = (lastPos.current.y + y) / 2;
            
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#fbbf24'; 
            ctx.beginPath();
            
            // Curve from previous midpoint to current midpoint, using actual point as control
            ctx.moveTo(drawPosRef.current.x, drawPosRef.current.y);
            ctx.quadraticCurveTo(lastPos.current.x, lastPos.current.y, midX, midY);
            
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = currentWidthRef.current;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.stroke();
            ctx.shadowBlur = 0; 
            
            // Particles
            if (Math.random() > 0.8) {
                 const ox = (Math.random() - 0.5) * currentWidthRef.current;
                 const oy = (Math.random() - 0.5) * currentWidthRef.current;
                 ctx.beginPath();
                 ctx.arc(midX + ox, midY + oy, Math.random() * 6 + 2, 0, Math.PI * 2);
                 ctx.fillStyle = Math.random() > 0.5 ? '#ffffff' : '#fef3c7';
                 ctx.fill();
            }

            drawPosRef.current = { x: midX, y: midY };
            lastPos.current = { x, y };
            lastTimeRef.current = now;
        }

        // Interpolate hit detection
        const steps = Math.ceil(dist / 10); 
        for (let i = 0; i <= steps; i++) {
          const ix = lastPos.current.x + (x - lastPos.current.x) * (i / steps);
          const iy = lastPos.current.y + (y - lastPos.current.y) * (i / steps);
          processHitLogic(ix, iy);
        }
    }

    // UPDATE PROGRESS STATE ONCE PER FRAME/EVENT to prevent freezing
    const prog = totalLetterCellsRef.current > 0 
      ? filledCellsRef.current / totalLetterCellsRef.current 
      : 0;
    
    // Only update state if it changes significantly or if needed, but definitely only once per move
    setProgress(Math.min(1, prog));

    // --- 3. Completion Check ---
    if (currentWaypointRef.current >= currentItem.waypoints.length && prog >= COMPLETION_THRESHOLD) {
        handleComplete();
    }
  };

  const handleEnd = () => {
    // Finish the stroke
    if (isDrawing && lastPos.current && drawPosRef.current) {
        const ctx = drawingCanvasRef.current?.getContext('2d');
        if (ctx) {
            ctx.beginPath();
            ctx.moveTo(drawPosRef.current.x, drawPosRef.current.y);
            ctx.lineTo(lastPos.current.x, lastPos.current.y);
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = currentWidthRef.current;
            ctx.lineCap = 'round';
            ctx.stroke();
        }
    }
    setIsDrawing(false);
    lastPos.current = null;
    drawPosRef.current = null;
  };

  const handleComplete = () => {
    if (isCompleteRef.current) return;
    isCompleteRef.current = true;
    
    setIsDrawing(false);
    setGameState('reveal');
    audioService.playWinSound();
  };

  const nextLetter = () => {
    audioService.stopSpeaking();
    setIndex(prev => (prev + 1) % BIBLE_ALPHABET.length);
    setGameState('tracing');
    setProgress(0);
    setCurrentWaypoint(0);
    isCompleteRef.current = false;
  };

  return (
    <div className="w-full h-full bg-slate-50 flex flex-col items-center p-2 md:p-8 relative overflow-y-auto overflow-x-hidden select-none">
      {/* Confetti Overlay */}
      {gameState === 'reveal' && confetti.map(c => (
        <div key={c.id} className="absolute bottom-0 text-3xl pointer-events-none animate-float-up z-50" style={{ left: `${c.x}%`, animationDelay: `${c.delay}s` }}>{c.emoji}</div>
      ))}

      {/* Top Bar Stats */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-4 md:mb-6 z-20 shrink-0">
         <div className="bg-white border-2 border-amber-100 px-3 md:px-6 py-2 md:py-3 rounded-2xl flex items-center gap-2 md:gap-3 shadow-lg">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-amber-500 rounded-xl flex items-center justify-center text-white shadow-md"><BookOpen size={18} className="md:w-5 md:h-5" /></div>
          <span className="font-black text-amber-900 uppercase text-xs md:text-base tracking-widest">{index + 1} / {BIBLE_ALPHABET.length}</span>
        </div>
        <div className="bg-white border-2 border-yellow-100 px-3 md:px-6 py-2 md:py-3 rounded-2xl flex items-center gap-2 md:gap-3 shadow-lg">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-white shadow-md"><Star size={18} fill="currentColor" className="md:w-5 md:h-5" /></div>
          <span className="font-black text-yellow-900 uppercase text-xs md:text-base tracking-widest">{index * 500} pts</span>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center flex-grow justify-start md:justify-center">
        {gameState === 'tracing' ? (
          <>
            <div className="text-center mb-4 md:mb-6 animate-pop shrink-0">
              <h2 className="text-xl md:text-4xl font-black text-amber-900 mb-1 md:mb-2 flex items-center justify-center gap-2 md:gap-3">
                <Fingerprint className="text-amber-500 animate-pulse w-6 h-6 md:w-8 md:h-8" /> Connect the Stars!
              </h2>
              <p className="text-amber-600 font-medium text-sm md:text-xl italic">
                Trace inside the <span className="text-amber-400 font-bold bg-amber-50 px-2 rounded-lg border border-amber-200">Yellow Lines</span>
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full max-w-md h-6 md:h-10 bg-slate-100 rounded-full mb-4 md:mb-10 border-4 border-white shadow-inner overflow-hidden flex items-center px-1 shrink-0">
               <div 
                 className="h-3 md:h-6 bg-gradient-to-r from-amber-300 to-orange-400 transition-all duration-300 rounded-full flex items-center justify-end px-2"
                 style={{ width: `${Math.min(100, (progress / COMPLETION_THRESHOLD) * 100)}%` }}
               >
                 {progress > 0.05 && <Sparkles size={16} className="text-white animate-spin-slow" />}
               </div>
            </div>
            
            {/* Drawing Area */}
            <div className="relative bg-white rounded-[30px] md:rounded-[60px] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] md:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)] p-2 md:p-6 border-[6px] md:border-[16px] border-slate-50/50 max-w-full aspect-square w-[340px] md:w-[500px] shrink-0">
              
              {/* 1. Background Visuals (The Road) */}
              <canvas ref={canvasRef} width={CANVAS_SIZE} height={CANVAS_SIZE} className="absolute inset-0 m-2 md:m-6 rounded-[20px] md:rounded-[40px] w-[calc(100%-1rem)] md:w-[calc(100%-3rem)] h-[calc(100%-1rem)] md:h-[calc(100%-3rem)]" />
              
              {/* 2. Drawing Layer (User Ink) */}
              <canvas
                ref={drawingCanvasRef}
                width={CANVAS_SIZE}
                height={CANVAS_SIZE}
                onMouseDown={handleStart}
                onMouseMove={handleMove}
                onMouseUp={handleEnd}
                onMouseLeave={handleEnd}
                onTouchStart={handleStart}
                onTouchMove={handleMove}
                onTouchEnd={handleEnd}
                className="cursor-pointer touch-none relative z-10 bg-transparent rounded-[20px] md:rounded-[40px] w-full h-full"
              />

              {/* 3. Waypoint Overlays */}
              <div className="absolute inset-0 m-2 md:m-6 pointer-events-none z-20 w-[calc(100%-1rem)] md:w-[calc(100%-3rem)] h-[calc(100%-1rem)] md:h-[calc(100%-3rem)]">
                {currentItem.waypoints.map((wp, i) => {
                  const isActive = i === currentWaypoint;
                  const isCompleted = i < currentWaypoint;
                  
                  return (
                    <div 
                      key={i}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
                      // Scale waypoints to percentage to fit responsive canvas
                      style={{ left: `${(wp.x / CANVAS_SIZE) * 100}%`, top: `${(wp.y / CANVAS_SIZE) * 100}%` }}
                    >
                      {isActive && (
                        <>
                           {/* Pulse Effect for current target */}
                           <div className="absolute inset-0 w-20 h-20 -ml-10 -mt-10 bg-amber-400/30 rounded-full animate-ping" />
                           <div className="absolute inset-0 w-16 h-16 -ml-8 -mt-8 border-2 border-amber-400 rounded-full animate-[spin_4s_linear_infinite] border-dashed" />
                        </>
                      )}
                      
                      {/* Star Circle */}
                      <div 
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-black shadow-lg transition-all duration-500 ${
                          isCompleted ? 'bg-green-500 text-white scale-90 shadow-none ring-2 ring-white' : 
                          isActive ? 'bg-amber-400 text-white scale-125 ring-2 ring-white shadow-amber-300/50 z-50' :
                          'bg-slate-200 text-slate-400 scale-90 opacity-60'
                        }`}
                      >
                        {isCompleted ? <Check size={20} strokeWidth={4} /> : 
                         isActive ? <Star size={20} fill="white" className="animate-spin-slow" /> : i + 1}
                      </div>

                      {/* Celebration Effect specifically when JUST completed */}
                      {isCompleted && i === currentWaypoint - 1 && (
                         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-16 h-16 bg-green-400 rounded-full animate-ping opacity-75"></div>
                         </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            
            <button onClick={handleComplete} className="mt-6 md:mt-12 text-slate-300 font-bold text-xs hover:text-amber-400 transition uppercase tracking-widest pb-8">
              Skip Tracing (Dev)
            </button>
          </>
        ) : (
          /* Reveal State */
          <div className="text-center w-full max-w-2xl animate-pop pb-10">
            <div className="flex justify-center mb-6 md:mb-8 relative">
              <div className="absolute inset-0 bg-amber-400 blur-[80px] md:blur-[100px] opacity-40 animate-pulse" />
              <div className="w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-gradient-to-br from-amber-300 to-amber-500 rounded-[40px] md:rounded-[70px] flex items-center justify-center text-[80px] sm:text-[100px] md:text-[140px] shadow-2xl animate-bounce border-[8px] md:border-[14px] border-white relative z-10">
                {currentItem.emoji}
              </div>
            </div>
            
            <div className="bg-white rounded-[30px] md:rounded-[60px] p-6 md:p-12 shadow-2xl border-b-[12px] md:border-b-[20px] border-amber-200 relative overflow-hidden">
              <Sparkles className="absolute -top-6 -left-6 text-amber-400 animate-pulse" size={60} />
              <Sparkles className="absolute -bottom-6 -right-6 text-amber-400 animate-pulse" size={60} />
              <div className="flex items-center justify-center gap-2 md:gap-4 mb-4 md:mb-6">
                <h2 className="text-4xl sm:text-5xl md:text-8xl font-black text-amber-900 tracking-tight">
                  {currentItem.letter} is for <span className="text-amber-500 underline decoration-amber-200 underline-offset-8 inline-block animate-[pulse_3s_ease-in-out_infinite] transform hover:scale-105 transition-transform duration-300">{currentItem.word}</span>
                </h2>
                <button 
                  onClick={() => audioService.speak(`${currentItem.letter} is for ${currentItem.word}. ${currentItem.meaning}`)}
                  className="bg-amber-100 p-2 md:p-3 rounded-full text-amber-600 hover:bg-amber-200 transition"
                >
                  <Volume2 size={24} className="md:w-8 md:h-8" />
                </button>
              </div>
              
              <div className="w-24 md:w-48 h-2 md:h-3 bg-amber-50 mx-auto mb-4 md:mb-10 rounded-full" />
              <div className="bg-amber-50 p-4 md:p-10 rounded-[20px] md:rounded-[45px] border-2 border-amber-100/50 shadow-inner relative">
                <Heart className="absolute -top-4 -right-4 md:-top-5 md:-right-5 text-pink-400 fill-current animate-bounce w-8 h-8 md:w-10 md:h-10" />
                <p className="text-lg md:text-3xl font-bold text-slate-700 leading-relaxed italic">"{currentItem.meaning}"</p>
              </div>
            </div>

            <div className="mt-8 md:mt-16 flex flex-col md:flex-row gap-4 md:gap-8 justify-center">
              <button onClick={() => setGameState('tracing')} className="bg-slate-100 text-slate-600 px-8 md:px-12 py-4 md:py-7 rounded-[35px] font-bold flex items-center justify-center gap-4 hover:bg-slate-200 transition text-lg md:text-2xl active:scale-95">
                <RotateCcw size={24} className="md:w-7 md:h-7" /> Try Again
              </button>
              <button onClick={nextLetter} className="bg-amber-400 text-white px-12 md:px-20 py-4 md:py-7 rounded-[35px] font-black text-xl md:text-4xl shadow-2xl flex items-center justify-center gap-5 hover:bg-amber-500 transition transform hover:scale-105 active:scale-95">
                NEXT <ArrowRight size={28} className="md:w-9 md:h-9" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AbcsChristian;
