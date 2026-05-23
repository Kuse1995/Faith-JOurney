
import React, { useState, useRef, useEffect } from 'react';
import { Book, CheckCircle, XCircle, ArrowRight, Star, HelpCircle, Trophy, RefreshCw, MousePointer2, ZoomIn, Volume2 } from 'lucide-react';
import { audioService } from '../../services/audioService';

interface SceneItem {
  emoji: string;
  x: number;
  y: number;
  z: number;
  scale: number;
  rotate?: number;
}

interface Question {
  id: number;
  book: string;
  options: string[];
  scene: SceneItem[];
  clue: string;
  verse: string;
  fact: string;
  color: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    book: "Jonah",
    options: ["Matthew", "Jonah", "Genesis", "Psalms"],
    color: "bg-blue-600",
    scene: [
      { emoji: '🐋', x: 0, y: 10, z: 60, scale: 4, rotate: 10 },
      { emoji: '🌊', x: -60, y: 60, z: 80, scale: 3 },
      { emoji: '🌊', x: 60, y: 50, z: 90, scale: 3 },
      { emoji: '⛈️', x: -40, y: -60, z: -40, scale: 2.5 },
      { emoji: '🚢', x: 40, y: -20, z: 0, scale: 2, rotate: -15 },
      { emoji: '🫧', x: 20, y: 40, z: 100, scale: 1 },
    ],
    clue: "A big storm, a big fish, and a man who tried to run away from God.",
    verse: "Jonah 1:17",
    fact: "Jonah spent three days inside the fish before he decided to obey God!"
  },
  {
    id: 2,
    book: "Daniel",
    options: ["Kings", "Daniel", "Exodus", "Acts"],
    color: "bg-amber-600",
    scene: [
      { emoji: '🦁', x: -40, y: 20, z: 60, scale: 3.5, rotate: 15 },
      { emoji: '🦁', x: 40, y: 20, z: 60, scale: 3.5, rotate: -15 },
      { emoji: '🧱', x: 0, y: 60, z: 20, scale: 5 },
      { emoji: '👼', x: 0, y: -40, z: -20, scale: 3 },
      { emoji: '🦴', x: 0, y: 80, z: 80, scale: 1.5 },
    ],
    clue: "Lions, dreams, and a den. This man prayed three times a day no matter what.",
    verse: "Daniel 6:22",
    fact: "God sent an angel to shut the lions' mouths because Daniel trusted in Him."
  },
  {
    id: 3,
    book: "Genesis",
    options: ["Revelation", "Genesis", "Luke", "Proverbs"],
    color: "bg-emerald-600",
    scene: [
      { emoji: '🌍', x: 0, y: 0, z: 0, scale: 4 },
      { emoji: '🌳', x: -60, y: 10, z: 50, scale: 3 },
      { emoji: '🐍', x: -50, y: 50, z: 70, scale: 2, rotate: 20 },
      { emoji: '☀️', x: 60, y: -60, z: -50, scale: 3 },
      { emoji: '🌸', x: 60, y: 40, z: 60, scale: 2 },
      { emoji: '🍎', x: -40, y: 0, z: 60, scale: 1.5 },
    ],
    clue: "The very beginning! Gardens, the first people, and a beautiful creation.",
    verse: "Genesis 1:1",
    fact: "Genesis means 'Origin' or 'Beginning'. It tells us how God made everything."
  },
  {
    id: 4,
    book: "Exodus",
    options: ["Exodus", "Numbers", "Mark", "Romans"],
    color: "bg-cyan-600",
    scene: [
      { emoji: '🔥', x: 0, y: -30, z: 0, scale: 3.5 },
      { emoji: '🌊', x: -70, y: 0, z: 60, scale: 4, rotate: 90 },
      { emoji: '🌊', x: 70, y: 0, z: 60, scale: 4, rotate: -90 },
      { emoji: '👣', x: 0, y: 50, z: 30, scale: 2 },
      { emoji: '🥖', x: 40, y: -60, z: -20, scale: 2 },
    ],
    clue: "A burning bush, a parted sea, and a great escape from Egypt.",
    verse: "Exodus 14:21",
    fact: "Moses led the people, but God was the real hero who made a path through the sea."
  },
  {
    id: 5,
    book: "Matthew",
    options: ["Esther", "Job", "Matthew", "Judges"],
    color: "bg-indigo-600",
    scene: [
      { emoji: '🌟', x: 0, y: -60, z: -40, scale: 4 },
      { emoji: '👶', x: 0, y: 10, z: 40, scale: 3 },
      { emoji: '🎁', x: -50, y: 40, z: 60, scale: 2.5 },
      { emoji: '🐫', x: 60, y: 20, z: 20, scale: 3, rotate: -15 },
      { emoji: '🛖', x: 0, y: -10, z: -10, scale: 5 },
    ],
    clue: "The first book of the New Testament. It tells the story of Jesus, the wise men, and the star.",
    verse: "Matthew 2:10",
    fact: "Matthew was a tax collector before he left everything to follow Jesus."
  },
  {
    id: 6,
    book: "Revelation",
    options: ["Genesis", "Revelation", "Daniel", "Isaiah"],
    color: "bg-purple-600",
    scene: [
      { emoji: '🏰', x: 0, y: -20, z: 0, scale: 5 },
      { emoji: '💎', x: -60, y: 40, z: 60, scale: 3, rotate: 45 },
      { emoji: '🌈', x: 0, y: -80, z: -50, scale: 6 },
      { emoji: '🦁', x: 60, y: 60, z: 40, scale: 3.5, rotate: -20 },
      { emoji: '🗝️', x: -40, y: 0, z: 80, scale: 2 },
    ],
    clue: "A city of gold, a final battle, and a promise that there will be no more tears.",
    verse: "Revelation 21:4",
    fact: "It is the last book of the Bible and tells us about the beautiful future God has planned."
  },
  {
    id: 7,
    book: "1 Samuel",
    options: ["2 Kings", "1 Samuel", "Ezra", "Job"],
    color: "bg-yellow-600",
    scene: [
      { emoji: '👑', x: 0, y: -50, z: 0, scale: 4 },
      { emoji: '🫗', x: -50, y: 0, z: 50, scale: 3, rotate: 30 },
      { emoji: '🐑', x: 50, y: 40, z: 30, scale: 3 },
      { emoji: '🎵', x: 0, y: 20, z: 80, scale: 2.5 },
      { emoji: '🎸', x: 60, y: -30, z: -20, scale: 3, rotate: -15 }, 
    ],
    clue: "A boy hears God calling his name at night, and later anoints a shepherd as king.",
    verse: "1 Samuel 3:10",
    fact: "Samuel was the last judge and the first major prophet who anointed King David."
  },
  {
    id: 8,
    book: "Acts",
    options: ["Luke", "Acts", "John", "Romans"],
    color: "bg-red-600",
    scene: [
      { emoji: '🔥', x: 0, y: -20, z: 50, scale: 4 },
      { emoji: '🕊️', x: 0, y: -70, z: -30, scale: 4 },
      { emoji: '🌬️', x: -60, y: 20, z: 20, scale: 3.5 },
      { emoji: '🗣️', x: 60, y: 20, z: 20, scale: 3.5 },
      { emoji: '🏘️', x: 0, y: 60, z: 0, scale: 4 },
    ],
    clue: "A rushing wind, tongues of fire, and the church begins to grow everywhere.",
    verse: "Acts 2:4",
    fact: "Written by Luke, this book tells the exciting adventures of the first Christians."
  },
  {
    id: 9,
    book: "Ruth",
    options: ["Esther", "Ruth", "Judges", "Mary"],
    color: "bg-orange-400",
    scene: [
      { emoji: '🌾', x: -30, y: 20, z: 40, scale: 4, rotate: -10 },
      { emoji: '🌾', x: 30, y: 20, z: 40, scale: 4, rotate: 10 },
      { emoji: '🧺', x: 0, y: 60, z: 80, scale: 3 },
      { emoji: '👠', x: 50, y: -40, z: 0, scale: 2.5 },
      { emoji: '💍', x: -50, y: -40, z: 20, scale: 2.5 },
    ],
    clue: "A story of loyalty in the grain fields. 'Where you go, I will go.'",
    verse: "Ruth 1:16",
    fact: "Ruth was the great-grandmother of King David and is in the family line of Jesus!"
  },
  {
    id: 10,
    book: "Proverbs",
    options: ["Psalms", "Ecclesiastes", "Proverbs", "Song of Solomon"],
    color: "bg-teal-600",
    scene: [
      { emoji: '🦉', x: 0, y: -40, z: 0, scale: 4.5 },
      { emoji: '🐜', x: -50, y: 40, z: 60, scale: 2 },
      { emoji: '🍯', x: 50, y: 40, z: 50, scale: 2.5 },
      { emoji: '💎', x: 0, y: 70, z: 90, scale: 2 },
      { emoji: '⚖️', x: 60, y: -50, z: -30, scale: 3 },
    ],
    clue: "Short wise sayings about ants, honey, friends, and how to live a good life.",
    verse: "Proverbs 3:5",
    fact: "King Solomon wrote most of this book because he asked God for wisdom above everything else."
  },
  {
    id: 11,
    book: "Esther",
    options: ["Esther", "Ruth", "Judith", "Mary"],
    color: "bg-pink-600",
    scene: [
      { emoji: '👑', x: 0, y: -20, z: 0, scale: 5 },
      { emoji: '💍', x: -50, y: 20, z: 60, scale: 3 },
      { emoji: '🍷', x: 50, y: 20, z: 50, scale: 3.5 },
      { emoji: '🏰', x: 0, y: -80, z: -50, scale: 4 },
      { emoji: '📜', x: 0, y: 60, z: 40, scale: 2.5 },
    ],
    clue: "A queen who saved her people by being brave enough to speak to the king.",
    verse: "Esther 4:14",
    fact: "The word 'God' is not explicitly mentioned in this book, but His hand is seen everywhere!"
  },
  {
    id: 12,
    book: "Job",
    options: ["Job", "Proverbs", "James", "Psalms"],
    color: "bg-gray-600",
    scene: [
      { emoji: '🤕', x: -30, y: 20, z: 40, scale: 3 },
      { emoji: '🌪️', x: 0, y: -50, z: -20, scale: 5 },
      { emoji: '🐫', x: 50, y: 40, z: 50, scale: 3.5 },
      { emoji: '🔥', x: 0, y: 60, z: 20, scale: 3 },
      { emoji: '🙏', x: -50, y: -30, z: 60, scale: 2.5 },
    ],
    clue: "He lost everything but never stopped trusting God. God spoke to him from a whirlwind.",
    verse: "Job 19:25",
    fact: "Job is likely the oldest book written in the Bible!"
  },
  {
    id: 13,
    book: "Psalms",
    options: ["Psalms", "Song of Solomon", "Lamentations", "Isaiah"],
    color: "bg-violet-600",
    scene: [
      { emoji: '🎸', x: 0, y: -20, z: 20, scale: 4.5, rotate: -15 },
      { emoji: '🎵', x: -60, y: -50, z: -30, scale: 3 },
      { emoji: '🐑', x: 60, y: 30, z: 40, scale: 3.5 },
      { emoji: '❤️', x: 0, y: 50, z: 60, scale: 3 },
      { emoji: '🎼', x: -40, y: 30, z: 80, scale: 2 },
    ],
    clue: "A collection of songs and poems. Some are happy, some are sad, but all praise God.",
    verse: "Psalm 23:1",
    fact: "It is the longest book in the Bible and is right in the middle!"
  },
  {
    id: 14,
    book: "Luke",
    options: ["Mark", "Luke", "John", "Acts"],
    color: "bg-blue-500",
    scene: [
      { emoji: '🩺', x: -40, y: 0, z: 50, scale: 4 },
      { emoji: '👶', x: 40, y: 0, z: 50, scale: 4 },
      { emoji: '👼', x: 0, y: -50, z: -20, scale: 4 },
      { emoji: '📜', x: 0, y: 50, z: 20, scale: 3 },
    ],
    clue: "Written by a doctor who investigated everything carefully. It tells about Jesus' birth in a manger.",
    verse: "Luke 2:11",
    fact: "Luke wrote two books: The Gospel of Luke and Acts!"
  },
  {
    id: 15,
    book: "Joshua",
    options: ["Joshua", "Judges", "Deuteronomy", "Numbers"],
    color: "bg-orange-700",
    scene: [
      { emoji: '🎺', x: -50, y: 0, z: 40, scale: 4, rotate: 30 },
      { emoji: '🧱', x: 50, y: 0, z: 40, scale: 4 },
      { emoji: '☀️', x: 0, y: -60, z: -40, scale: 5 },
      { emoji: '⚔️', x: 0, y: 50, z: 60, scale: 3 },
    ],
    clue: "Walls came tumbling down after marching and shouting! The sun stood still during a battle.",
    verse: "Joshua 1:9",
    fact: "Joshua was Moses' assistant before becoming the leader of Israel."
  },
  {
    id: 16,
    book: "Judges",
    options: ["Kings", "Judges", "Chronicles", "Samuel"],
    color: "bg-stone-600",
    scene: [
      { emoji: '💪', x: -40, y: 10, z: 50, scale: 4 },
      { emoji: '🔥', x: 40, y: 10, z: 50, scale: 4 },
      { emoji: '💇', x: 0, y: 60, z: 20, scale: 3 },
      { emoji: '🌴', x: 0, y: -50, z: -30, scale: 5 },
    ],
    clue: "Heroes like Samson and Gideon saved Israel, but people kept forgetting God.",
    verse: "Judges 21:25",
    fact: "Samson was a judge who was super strong as long as he didn't cut his hair!"
  },
  {
    id: 17,
    book: "Ecclesiastes",
    options: ["Proverbs", "Job", "Ecclesiastes", "Jeremiah"],
    color: "bg-yellow-700",
    scene: [
      { emoji: '☀️', x: 0, y: -50, z: -40, scale: 5 },
      { emoji: '⏳', x: -50, y: 20, z: 50, scale: 4 },
      { emoji: '⚖️', x: 50, y: 20, z: 50, scale: 4 },
      { emoji: '👑', x: 0, y: 60, z: 20, scale: 3 },
    ],
    clue: "'There is a time for everything.' A wise king searches for the meaning of life.",
    verse: "Ecclesiastes 3:1",
    fact: "The author calls himself 'The Teacher' and finds that fearing God is what matters most."
  },
  {
    id: 18,
    book: "Isaiah",
    options: ["Jeremiah", "Isaiah", "Ezekiel", "Daniel"],
    color: "bg-red-800",
    scene: [
      { emoji: '🔥', x: 0, y: 20, z: 60, scale: 4 },
      { emoji: '👄', x: 0, y: -40, z: 20, scale: 4 },
      { emoji: '📜', x: -50, y: 0, z: 40, scale: 3, rotate: 20 },
      { emoji: '🦅', x: 50, y: -20, z: -30, scale: 4 },
    ],
    clue: "A major prophet who saw the Lord on a throne and predicted the coming of the Messiah.",
    verse: "Isaiah 9:6",
    fact: "Isaiah is often called the 'Fifth Gospel' because it says so much about Jesus."
  },
  {
    id: 19,
    book: "Mark",
    options: ["Matthew", "Mark", "Luke", "John"],
    color: "bg-rose-500",
    scene: [
      { emoji: '🦁', x: 0, y: -20, z: 20, scale: 5 },
      { emoji: '🚤', x: -50, y: 30, z: 60, scale: 3.5 },
      { emoji: '🐟', x: 50, y: 30, z: 50, scale: 3 },
      { emoji: '👣', x: 0, y: 60, z: 80, scale: 2 },
    ],
    clue: "A short, fast-moving story of Jesus. It uses the word 'Immediately' a lot!",
    verse: "Mark 10:45",
    fact: "Mark was a young man who likely learned the stories from Peter."
  },
  {
    id: 20,
    book: "John",
    options: ["John", "James", "Peter", "Jude"],
    color: "bg-sky-500",
    scene: [
      { emoji: '💡', x: 0, y: -40, z: 0, scale: 5 },
      { emoji: '🥖', x: -50, y: 20, z: 50, scale: 3.5 },
      { emoji: '💧', x: 50, y: 20, z: 50, scale: 3.5 },
      { emoji: '🕊️', x: 0, y: 60, z: 30, scale: 3 },
    ],
    clue: "'I am the Light of the World.' It focuses on who Jesus really is: God's Son.",
    verse: "John 3:16",
    fact: "It contains the most famous verse in the Bible about God's love for the world."
  },
  {
    id: 21,
    book: "Nehemiah",
    options: ["Ezra", "Nehemiah", "Esther", "Haggai"],
    color: "bg-stone-500",
    scene: [
      { emoji: '🧱', x: 0, y: 0, z: 20, scale: 5 },
      { emoji: '🗡️', x: -50, y: 20, z: 60, scale: 3, rotate: 45 },
      { emoji: '🍷', x: 50, y: 20, z: 60, scale: 3 },
      { emoji: '🛠️', x: 0, y: 60, z: 80, scale: 2 },
      { emoji: '👷', x: 0, y: -50, z: -30, scale: 4 },
    ],
    clue: "A cupbearer to the king who returned to Jerusalem to rebuild its broken walls.",
    verse: "Nehemiah 6:3",
    fact: "Despite opposition, the people worked with a tool in one hand and a weapon in the other!"
  },
  {
    id: 22,
    book: "Romans",
    options: ["Romans", "Corinthians", "Galatians", "Ephesians"],
    color: "bg-red-700",
    scene: [
      { emoji: '🏛️', x: 0, y: -30, z: -20, scale: 5 },
      { emoji: '📜', x: 0, y: 40, z: 40, scale: 3 },
      { emoji: '⚖️', x: -60, y: 0, z: 60, scale: 3 },
      { emoji: '❤️', x: 60, y: 0, z: 60, scale: 3 },
      { emoji: '🌍', x: 0, y: -70, z: -60, scale: 4 },
    ],
    clue: "A masterclass letter explaining that 'all have sinned' but are justified freely by grace.",
    verse: "Romans 8:28",
    fact: "It contains the 'Roman Road' to salvation, explaining how anyone can be saved."
  },
  {
    id: 23,
    book: "Hebrews",
    options: ["Hebrews", "James", "Peter", "Jude"],
    color: "bg-indigo-500",
    scene: [
      { emoji: '⚓', x: 0, y: 20, z: 50, scale: 4 },
      { emoji: '☁️', x: -60, y: -40, z: -20, scale: 4 },
      { emoji: '🐑', x: 60, y: 30, z: 40, scale: 3 },
      { emoji: '⛺', x: 0, y: -50, z: -40, scale: 4 },
      { emoji: '🏃', x: 0, y: 60, z: 60, scale: 2 },
    ],
    clue: "It talks about a 'Hall of Faith' and how Jesus is greater than angels and Moses.",
    verse: "Hebrews 11:1",
    fact: "The author is unknown, but they knew the Old Testament ceremonies perfectly."
  },
  {
    id: 24,
    book: "Galatians",
    options: ["Ephesians", "Philippians", "Colossians", "Galatians"],
    color: "bg-green-600",
    scene: [
      { emoji: '🕊️', x: 0, y: -40, z: 0, scale: 5 },
      { emoji: '🍇', x: 0, y: 40, z: 50, scale: 4 },
      { emoji: '🔓', x: -60, y: 0, z: 40, scale: 3 },
      { emoji: '✝️', x: 60, y: 0, z: 40, scale: 3 },
      { emoji: '📜', x: 0, y: -80, z: -50, scale: 3 },
    ],
    clue: "Freedom! This letter warns against following strict laws to be saved. It lists the Fruit of the Spirit.",
    verse: "Galatians 5:22-23",
    fact: "Paul wrote this to correct people who thought they had to become Jewish to be Christians."
  },
  {
    id: 25,
    book: "1 Kings",
    options: ["1 Samuel", "2 Samuel", "1 Kings", "1 Chronicles"],
    color: "bg-amber-700",
    scene: [
      { emoji: '🕍', x: 0, y: -20, z: -20, scale: 5 },
      { emoji: '🔥', x: 0, y: 50, z: 50, scale: 4 },
      { emoji: '👑', x: -60, y: -30, z: 20, scale: 3 },
      { emoji: '🌧️', x: 60, y: -30, z: 20, scale: 3 },
      { emoji: '📜', x: 0, y: 80, z: 80, scale: 2 },
    ],
    clue: "Solomon builds a glorious temple, but the kingdom eventually splits in two.",
    verse: "1 Kings 8:27",
    fact: "It includes the showdown on Mount Carmel where Elijah calls down fire from heaven."
  }
];

const StoryScene3D: React.FC<{
  items: SceneItem[];
  bgColor: string;
  isCelebrating: boolean;
  onInteractionChange: (isActive: boolean) => void;
}> = ({ items, bgColor, isCelebrating, onInteractionChange }) => {
  // We use refs for physics state to decouple high-frequency updates from React renders
  const targetRotation = useRef({ x: -10, y: 0 });
  const currentRotation = useRef({ x: -10, y: 0 });
  const zoom = useRef(1);
  const isDragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const lastSoundTime = useRef(0);
  
  // DOM Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  // Generate random particles once
  const [particles] = useState(() => Array.from({ length: 20 }).map(() => ({
    x: (Math.random() - 0.5) * 300,
    y: (Math.random() - 0.5) * 300,
    z: (Math.random() - 0.5) * 300,
    size: Math.random() * 4 + 1,
    opacity: Math.random() * 0.5 + 0.1
  })));

  useEffect(() => {
    let frameId: number;
    let particleTime = 0;

    const loop = () => {
      // 1. Auto-rotation logic
      if (!isDragging.current && !isCelebrating) {
        targetRotation.current.y += 0.2; // Slow spin
      }
      
      // 2. Celebration logic
      if (isCelebrating) {
        targetRotation.current.y += 8; // Fast spin
        targetRotation.current.x = -10 + Math.sin(Date.now() / 150) * 15; // Bounce
      }

      // 3. Physics Interpolation (Smoothing)
      // Lerp factor: 0.1 for smooth, heavy feel
      const ease = 0.1;
      currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * ease;
      currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * ease;

      // 4. Render Updates (Direct DOM manipulation for performance)
      if (sceneRef.current) {
        sceneRef.current.style.transform = `
          scale(${zoom.current})
          rotateX(${currentRotation.current.x}deg) 
          rotateY(${currentRotation.current.y}deg)
        `;
      }

      // 5. Particle Animation
      if (particlesRef.current) {
        particleTime += 0.005;
        // Subtle drift for particles container to simulate atmosphere
        particlesRef.current.style.transform = `rotateY(${particleTime * 10}deg)`;
      }

      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, [isCelebrating]);

  const handleStart = (clientX: number, clientY: number) => {
    isDragging.current = true;
    lastPos.current = { x: clientX, y: clientY };
    onInteractionChange(true);
    audioService.playInteractionSound();
  };

  const handleMove = (clientX: number, clientY: number) => {
    if (!isDragging.current) return;
    const dx = clientX - lastPos.current.x;
    const dy = clientY - lastPos.current.y;
    
    // Update target rotation
    targetRotation.current.y += dx * 0.5;
    targetRotation.current.x = Math.max(-60, Math.min(60, targetRotation.current.x - dy * 0.5));
    
    lastPos.current = { x: clientX, y: clientY };
  };

  const handleEnd = () => {
    isDragging.current = false;
    onInteractionChange(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.stopPropagation();
    // Zoom limits: 0.5x to 2.5x
    zoom.current = Math.max(0.5, Math.min(2.5, zoom.current - e.deltaY * 0.002));
    
    // Throttled sound effect
    const now = Date.now();
    if (now - lastSoundTime.current > 100) {
      audioService.playZoomSound();
      lastSoundTime.current = now;
    }
  };

  // Bind window events for smoother drag even if mouse leaves container
  useEffect(() => {
    const onMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onUp = () => handleEnd();
    const onTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX, e.touches[0].clientY);
    
    if (isDragging.current) {
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('touchend', onUp);
    }
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [isDragging.current]);

  return (
    <div 
      ref={containerRef}
      onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
      onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
      onWheel={handleWheel}
      className={`relative w-full h-full cursor-grab active:cursor-grabbing perspective-1000 overflow-hidden ${bgColor} transition-colors duration-500`}
    >
      {/* Background Atmosphere - Lighting Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-black/20 pointer-events-none" />
      {/* Spotlight Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.4),transparent_60%)] pointer-events-none mix-blend-overlay" />
      
      {/* Interaction Hint */}
      {!isDragging.current && !isCelebrating && (
        <div className="absolute top-4 right-4 flex gap-2 pointer-events-none z-20 opacity-80">
          <div className="bg-black/20 backdrop-blur-md p-2 rounded-full text-white animate-pulse">
             <MousePointer2 size={16} />
          </div>
          <div className="bg-black/20 backdrop-blur-md p-2 rounded-full text-white animate-pulse delay-100">
             <ZoomIn size={16} />
          </div>
        </div>
      )}

      {/* 3D Scene Pivot */}
      <div 
        ref={sceneRef}
        className="w-full h-full flex items-center justify-center transform-preserve-3d will-change-transform"
      >
        {/* Floor Plane (Generic ambient occlusion) - with Color Bleed */}
        <div 
            className="absolute w-[400px] h-[400px] bg-black/20 rounded-full blur-3xl pointer-events-none mix-blend-multiply"
            style={{ 
                transform: `translate3d(0, 160px, 0) rotateX(90deg)`,
                backgroundColor: 'rgba(0,0,0,0.3)' // Darker base for floor
            }}
        />

        {/* Ambient Particles */}
        <div ref={particlesRef} className="absolute inset-0 pointer-events-none transform-preserve-3d">
            {particles.map((p, i) => (
                <div 
                    key={i}
                    className="absolute bg-white rounded-full opacity-60"
                    style={{
                        width: p.size,
                        height: p.size,
                        transform: `translate3d(${p.x}px, ${p.y}px, ${p.z}px)`,
                        opacity: p.opacity,
                        boxShadow: `0 0 ${p.size * 2}px white`
                    }}
                />
            ))}
        </div>

        {/* Scene Items with Grounding Shadows */}
        {items.map((item, i) => {
            const floorY = 140; 
            const distanceToFloor = floorY - item.y;
            
            // Dynamic physics-based shadow logic
            
            // 1. Ambient Shadow (Soft, wide, diffuse - light blockage)
            const ambientOpacity = Math.max(0, 0.4 - (distanceToFloor * 0.0015));
            const ambientScale = 1.2 + (distanceToFloor * 0.015);
            const ambientBlur = Math.max(12, distanceToFloor * 0.25);
            
            // 2. Contact Shadow (Sharp, dark, grounding - occlusion)
            // Only visible when close to floor
            const contactOpacity = Math.max(0, 0.6 - (distanceToFloor * 0.01));
            const contactScale = 0.8 + (distanceToFloor * 0.002);
            const contactBlur = 4 + (distanceToFloor * 0.05);

            return (
              <React.Fragment key={i}>
                {/* Multi-Layered Ground Shadow Projector */}
                <div 
                    className="absolute flex items-center justify-center pointer-events-none mix-blend-multiply"
                    style={{
                        transform: `translate3d(${item.x}px, ${floorY}px, ${item.z}px) rotateX(90deg)`,
                    }}
                >
                    {/* Layer 1: Soft Ambient Shadow */}
                    <div 
                        className="absolute bg-black/30 rounded-full"
                        style={{
                            width: `${item.scale * 10}px`,
                            height: `${item.scale * 10}px`,
                            opacity: ambientOpacity,
                            filter: `blur(${ambientBlur}px) scale(${ambientScale})`,
                        }}
                    />
                    
                    {/* Layer 2: Sharp Contact Shadow */}
                    <div 
                        className="absolute bg-black/60 rounded-full"
                        style={{
                            width: `${item.scale * 10}px`,
                            height: `${item.scale * 10}px`,
                            opacity: contactOpacity,
                            filter: `blur(${contactBlur}px) scale(${contactScale})`,
                        }}
                    />
                </div>

                {/* The Object with Volumetric Lighting */}
                <div
                    className={`absolute flex items-center justify-center select-none text-4xl backface-visible ${isCelebrating ? 'animate-bounce' : ''}`}
                    style={{
                        transform: `translate3d(${item.x}px, ${item.y}px, ${item.z}px) rotate(${item.rotate || 0}deg) scale(${item.scale})`,
                        // Enhanced lighting on the emoji itself
                        filter: `drop-shadow(0 8px 16px rgba(0,0,0,0.25)) brightness(1.1) contrast(1.15)`,
                        // Subtle textual shading for 3D feel
                        textShadow: '1px 1px 2px rgba(0,0,0,0.1), inset 1px 1px 4px rgba(255,255,255,0.4)'
                    }}
                >
                    {item.emoji}
                </div>
              </React.Fragment>
            );
        })}
      </div>

      {/* Foreground Overlay for Cinematic Depth */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/50 via-transparent to-black/10 z-10" />
    </div>
  );
};

const GuessTheBook: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'answered' | 'finished'>('playing');
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [wrongGuesses, setWrongGuesses] = useState<string[]>([]);
  
  // 3D Tilt State for the CARD
  const [cardRotation, setCardRotation] = useState({ x: 0, y: 0 });
  const [isInteractingWithModel, setIsInteractingWithModel] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const currentQuestion = QUESTIONS[currentIdx];

  // Stop previous speech on index change or unmount
  useEffect(() => {
    return () => audioService.stopSpeaking();
  }, [currentIdx]);

  // Auto-speak clue when playing starts
  useEffect(() => {
    if (gameState === 'playing') {
       // Wait for slide-in animation
       const timer = setTimeout(() => audioService.speak(currentQuestion.clue), 800);
       return () => clearTimeout(timer);
    }
  }, [currentIdx, gameState]);

  // Auto-speak fact when flipped
  useEffect(() => {
    if (isFlipped) {
       // Wait for flip animation
       const timer = setTimeout(() => audioService.speak(`${currentQuestion.fact} The verse says: ${currentQuestion.verse}`), 800);
       return () => clearTimeout(timer);
    }
  }, [isFlipped]);

  const handleMouseMove = (e: React.MouseEvent) => {
    // If user is rotating the 3D model or if card is flipped, don't tilt the card
    if (isFlipped || !cardRef.current || isInteractingWithModel) {
      if (isInteractingWithModel) setCardRotation({ x: 0, y: 0 }); // Reset tilt when interacting
      return;
    }
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Subtle tilt
    const rotateX = ((y - centerY) / centerY) * -5; 
    const rotateY = ((x - centerX) / centerX) * 5;
    
    setCardRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setCardRotation({ x: 0, y: 0 });
  };

  const handleGuess = (option: string) => {
    if (gameState !== 'playing') return;
    if (wrongGuesses.includes(option)) return; // Already guessed wrong

    audioService.stopSpeaking();
    
    const correct = option === currentQuestion.book;
    
    if (correct) {
      setSelectedOption(option);
      setIsCorrect(true);
      setGameState('answered');
      
      // Calculate score based on attempts (optional, but nice)
      const points = Math.max(20, 100 - (wrongGuesses.length * 20));
      setScore(s => s + points);
      
      audioService.playCorrectSound();
      // Delay flip to show celebration animation
      setTimeout(() => {
        setIsFlipped(true);
        setCardRotation({ x: 0, y: 0 });
      }, 1500);
    } else {
      audioService.playWrongSound();
      setWrongGuesses(prev => [...prev, option]);
      // Don't flip, let them try again
    }
  };

  const nextQuestion = () => {
    audioService.stopSpeaking();
    setIsFlipped(false);
    setTimeout(() => {
      if (currentIdx < QUESTIONS.length - 1) {
        setCurrentIdx(curr => curr + 1);
        setGameState('playing');
        setSelectedOption(null);
        setWrongGuesses([]); 
        setIsCorrect(false); 
      } else {
        setGameState('finished');
        audioService.playWinSound();
      }
    }, 300); // Wait for half the flip back
  };

  const restartGame = () => {
    audioService.stopSpeaking();
    setIsFlipped(false);
    setTimeout(() => {
        setCurrentIdx(0);
        setScore(0);
        setGameState('playing');
        setSelectedOption(null);
        setWrongGuesses([]); 
        setIsCorrect(false); 
    }, 300);
  };

  if (gameState === 'finished' && !isFlipped) {
    return (
      <div className="w-full h-full bg-indigo-900 flex flex-col items-center justify-center p-8 text-center text-white">
        <div className="mb-8 animate-bounce">
          <Trophy size={100} className="text-yellow-400 mx-auto drop-shadow-lg" />
        </div>
        <h2 className="text-5xl font-black mb-4">Bible Scholar!</h2>
        <p className="text-2xl mb-8 text-indigo-200">You scored <span className="text-yellow-400 font-bold">{score}</span> points!</p>
        
        <div className="bg-white/10 p-6 rounded-3xl mb-8 max-w-md backdrop-blur-sm border border-white/20">
          <p className="text-lg italic">"Your word is a lamp for my feet, a light on my path."</p>
          <p className="text-sm font-bold mt-2 text-yellow-300">- Psalm 119:105</p>
        </div>

        <button 
          onClick={restartGame}
          className="bg-yellow-400 hover:bg-yellow-500 text-indigo-900 px-10 py-4 rounded-full font-bold text-xl shadow-xl transition transform hover:scale-105 active:scale-95 flex items-center gap-2"
        >
          <RefreshCw /> Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-slate-100 flex flex-col md:flex-row overflow-hidden relative">
      {/* Sidebar / Progress */}
      <div className="bg-white p-6 md:w-80 flex flex-col border-r border-slate-200 z-10 shadow-lg shrink-0">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-indigo-600 mb-2">
            <Book size={24} />
            <h2 className="font-bold text-xl">Bible Library</h2>
          </div>
          <p className="text-slate-500 text-sm">Rotate the scene to find clues!</p>
        </div>

        <div className="space-y-6 flex-grow">
          <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
            <div className="text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">Current Score</div>
            <div className="text-4xl font-black text-indigo-600">{score}</div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm font-bold text-slate-400">
              <span>Progress</span>
              <span>{currentIdx + 1} / {QUESTIONS.length}</span>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-500 transition-all duration-500"
                style={{ width: `${((currentIdx + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="flex-grow p-6 md:p-10 flex flex-col items-center justify-center relative perspective-1000">
        
        {/* The 3D Card Container */}
        <div 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full max-w-2xl aspect-[3/4] md:aspect-[4/3] relative cursor-default"
            style={{ 
              transformStyle: 'preserve-3d',
              transition: isFlipped ? 'transform 0.8s cubic-bezier(0.4, 0.0, 0.2, 1)' : 'transform 0.2s ease-out',
              transform: isFlipped ? 'rotateY(180deg)' : `rotateX(${cardRotation.x}deg) rotateY(${cardRotation.y}deg)`
            }}
        >
            {/* FRONT FACE */}
            <div 
                className="absolute inset-0 bg-white rounded-[40px] shadow-2xl border-4 border-white overflow-hidden backface-hidden flex flex-col"
                style={{ backfaceVisibility: 'hidden' }}
            >
                {/* 3D Scene Section */}
                <div className="relative h-2/3 group bg-slate-900">
                  <StoryScene3D 
                    items={currentQuestion.scene}
                    bgColor={currentQuestion.color}
                    isCelebrating={isCorrect && gameState === 'answered'}
                    onInteractionChange={setIsInteractingWithModel}
                  />
                  
                  {/* Clue Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 z-20 pointer-events-none">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                          <HelpCircle size={18} className="text-yellow-400 drop-shadow-md" />
                          <span className="font-bold tracking-wider text-sm uppercase text-yellow-400 drop-shadow-md">The Mystery Clue</span>
                      </div>
                      <button 
                         onClick={() => audioService.speak(currentQuestion.clue)}
                         className="pointer-events-auto bg-black/40 text-white p-2 rounded-full hover:bg-black/60 transition"
                      >
                         <Volume2 size={20} />
                      </button>
                    </div>
                    <p className="text-2xl font-bold leading-relaxed text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">"{currentQuestion.clue}"</p>
                  </div>
                </div>

                {/* Options Section */}
                <div className="flex-grow p-6 bg-slate-50 grid grid-cols-2 gap-4 items-center">
                    {currentQuestion.options.map((option) => {
                      const isWrong = wrongGuesses.includes(option);
                      const isSelectedCorrect = gameState === 'answered' && option === currentQuestion.book;
                      
                      let styleClass = "bg-white border-slate-200 text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95 active:border-b-0 active:mt-1";
                      
                      if (isWrong) {
                          styleClass = "bg-red-100 border-red-500 text-red-700 opacity-60 cursor-not-allowed transform scale-95";
                      } else if (isSelectedCorrect) {
                          styleClass = "bg-green-100 border-green-500 text-green-700 shadow-inner transform scale-105";
                      }

                      return (
                        <button
                            key={option}
                            onClick={(e) => { e.stopPropagation(); handleGuess(option); }}
                            disabled={gameState !== 'playing' || isWrong}
                            className={`h-full py-4 px-6 border-b-4 rounded-2xl text-lg font-bold transition-all shadow-sm ${styleClass}`}
                        >
                            {option}
                        </button>
                      );
                    })}
                </div>
            </div>

            {/* BACK FACE */}
            <div 
                className="absolute inset-0 bg-white rounded-[40px] shadow-2xl border-4 border-white overflow-hidden backface-hidden flex flex-col"
                style={{ 
                    transform: 'rotateY(180deg)',
                    backfaceVisibility: 'hidden'
                }}
            >
                <div className="h-1/3 flex items-center justify-center relative bg-green-500">
                    <div className="text-white text-center animate-in zoom-in duration-500 delay-150">
                        <CheckCircle size={80} className="mx-auto mb-4 drop-shadow-lg" />
                        <h3 className="text-4xl font-black uppercase tracking-widest">Correct!</h3>
                    </div>
                    {/* Confetti */}
                    <div className="absolute top-10 left-10 text-4xl animate-bounce">🎉</div>
                    <div className="absolute top-20 right-20 text-4xl animate-spin">✨</div>
                </div>

                <div className="flex-grow p-8 flex flex-col justify-between bg-slate-50">
                    <div className="text-center">
                        <p className="text-slate-500 uppercase tracking-widest font-bold text-sm mb-2">The Book Was</p>
                        <h2 className="text-4xl font-black text-slate-800 mb-6">{currentQuestion.book}</h2>
                        
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-xl text-left">
                            <div className="flex items-center justify-between mb-2 text-yellow-700 font-bold text-sm uppercase">
                                <div className="flex items-center gap-2"><Star size={16} /> Did you know?</div>
                                <button 
                                  onClick={() => audioService.speak(`${currentQuestion.fact} The verse says: ${currentQuestion.verse}`)}
                                  className="text-yellow-600 hover:text-yellow-800"
                                >
                                  <Volume2 size={20} />
                                </button>
                            </div>
                            <p className="text-slate-700 text-lg mb-4">{currentQuestion.fact}</p>
                            <div className="text-slate-500 text-sm font-serif italic text-right border-t border-yellow-200 pt-2">
                                "{currentQuestion.verse}"
                            </div>
                        </div>
                    </div>

                    <button 
                        onClick={(e) => { e.stopPropagation(); nextQuestion(); }}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-5 rounded-2xl font-bold text-xl shadow-lg flex items-center justify-center gap-3 transition transform active:scale-95"
                    >
                        {currentIdx < QUESTIONS.length - 1 ? 'Next Challenge' : 'See Final Score'} <ArrowRight />
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default GuessTheBook;
