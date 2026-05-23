
import React, { useState, useEffect } from 'react';
import { Clock, Award, AlertCircle, CheckCircle2, XCircle, BrainCircuit, RefreshCw, ArrowRight } from 'lucide-react';
import { audioService } from '../../services/audioService';

interface Question {
  id: number;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    category: "Old Testament History",
    difficulty: "Medium",
    text: "Who was the father of Methuselah, the longest-living man in the Bible?",
    options: ["Noah", "Lamech", "Enoch", "Jared"],
    correctIndex: 2,
    explanation: "Enoch was the father of Methuselah. Enoch is famously known for walking faithfully with God and then being no more because God took him away (Genesis 5:21-24)."
  },
  {
    id: 2,
    category: "The Epistles",
    difficulty: "Hard",
    text: "In which epistle does Paul famously describe the 'Fruit of the Spirit'?",
    options: ["Ephesians", "Galatians", "Philippians", "Colossians"],
    correctIndex: 1,
    explanation: "The Fruit of the Spirit is described in Galatians 5:22-23, contrasting with the acts of the flesh."
  },
  {
    id: 3,
    category: "Prophecy",
    difficulty: "Expert",
    text: "Which prophet was told to marry a promiscuous woman to symbolize Israel's unfaithfulness to God?",
    options: ["Amos", "Hosea", "Jeremiah", "Malachi"],
    correctIndex: 1,
    explanation: "God commanded Hosea to marry Gomer, a promiscuous woman, to illustrate His relationship with unfaithful Israel (Hosea 1:2)."
  },
  {
    id: 4,
    category: "The Gospels",
    difficulty: "Medium",
    text: "Which is the only miracle of Jesus recorded in all four Gospels?",
    options: ["The Resurrection of Lazarus", "Walking on Water", "Turning Water into Wine", "Feeding the 5,000"],
    correctIndex: 3,
    explanation: "The Feeding of the 5,000 is the only miracle (besides the Resurrection) recorded by Matthew, Mark, Luke, and John."
  },
  {
    id: 5,
    category: "Theology",
    difficulty: "Hard",
    text: "What theological term describes the union of Jesus' divine and human natures in one person?",
    options: ["Hypostatic Union", "Transubstantiation", "Imputation", "Kenosis"],
    correctIndex: 0,
    explanation: "The Hypostatic Union describes the union of Christ's humanity and divinity in one hypostasis, or individual existence."
  },
  {
    id: 6,
    category: "Early Church",
    difficulty: "Medium",
    text: "Who was the first Christian martyr recorded in the Book of Acts?",
    options: ["James", "Stephen", "Peter", "Paul"],
    correctIndex: 1,
    explanation: "Stephen was stoned to death for his faith, becoming the first Christian martyr. As he died, he prayed for his executioners (Acts 7:54-60)."
  },
  {
    id: 7,
    category: "Wisdom Literature",
    difficulty: "Hard",
    text: "Ecclesiastes uses the Hebrew word 'Hevel' repeatedly (often translated 'meaningless' or 'vanity'). What is its literal meaning?",
    options: ["Darkness", "Vapor/Breath", "Dust", "Chaos"],
    correctIndex: 1,
    explanation: "The word 'Hevel' literally means vapor, breath, or smoke—emphasizing that life is fleeting, enigmatic, and difficult to grasp, like trying to catch smoke."
  },
  {
    id: 8,
    category: "Old Testament Law",
    difficulty: "Expert",
    text: "According to Leviticus, how often did the Year of Jubilee occur?",
    options: ["Every 7 years", "Every 12 years", "Every 50 years", "Every 70 years"],
    correctIndex: 2,
    explanation: "The Year of Jubilee occurred every 50th year (after seven cycles of seven sabbatical years), involving the return of ancestral property and the freeing of slaves (Leviticus 25:8-10)."
  },
  {
    id: 9,
    category: "Geography",
    difficulty: "Hard",
    text: "On which island was the Apostle Paul shipwrecked while on his way to Rome?",
    options: ["Crete", "Patmos", "Cyprus", "Malta"],
    correctIndex: 3,
    explanation: "Paul was shipwrecked on the island of Malta (Melita), where he was bitten by a viper but suffered no harm, leading the islanders to believe he was a god (Acts 28:1)."
  },
  {
    id: 10,
    category: "Gospels",
    difficulty: "Easy",
    text: "Who climbed a sycamore-fig tree to see Jesus passing by because he was short?",
    options: ["Nicodemus", "Bartimaeus", "Zacchaeus", "Lazarus"],
    correctIndex: 2,
    explanation: "Zacchaeus, a wealthy chief tax collector, climbed the tree in Jericho to get a better view of Jesus (Luke 19:1-4)."
  },
  {
    id: 11,
    category: "Figures",
    difficulty: "Medium",
    text: "What was the name of the Apostle Paul's teacher in Jerusalem?",
    options: ["Nicodemus", "Gamaliel", "Caiaphas", "Hillel"],
    correctIndex: 1,
    explanation: "Paul was educated under Gamaliel, a highly respected Pharisee and teacher of the law (Acts 22:3)."
  },
  {
    id: 12,
    category: "Kings",
    difficulty: "Expert",
    text: "Which King of Judah was stricken with leprosy for attempting to burn incense in the Temple?",
    options: ["Uzziah", "Hezekiah", "Josiah", "Ahaz"],
    correctIndex: 0,
    explanation: "King Uzziah became proud and entered the temple to burn incense. As he confronted the priests, leprosy broke out on his forehead (2 Chronicles 26:16-19)."
  },
  {
    id: 13,
    category: "Judges",
    difficulty: "Hard",
    text: "Which Judge of Israel was left-handed and used a double-edged sword to kill King Eglon?",
    options: ["Gideon", "Barak", "Ehud", "Shamgar"],
    correctIndex: 2,
    explanation: "Ehud the Benjamite was left-handed. He concealed a sword on his right thigh and killed Eglon, the obese king of Moab (Judges 3:15-21)."
  },
  {
    id: 14,
    category: "New Testament",
    difficulty: "Expert",
    text: "To whom is the second epistle of John addressed?",
    options: ["The Elect Lady", "Gaius", "The Church in Ephesus", "Timothy"],
    correctIndex: 0,
    explanation: "2 John is uniquely addressed to 'the chosen lady and her children', which scholars debate is either a specific prominent woman or a metaphor for a local church."
  },
  {
    id: 15,
    category: "Prophecy",
    difficulty: "Medium",
    text: "Who was the High Priest when Jesus was crucified?",
    options: ["Annas", "Caiaphas", "Gamaliel", "Pilate"],
    correctIndex: 1,
    explanation: "Caiaphas was the ruling High Priest who prophesied that it was better for one man to die for the people (John 11:49-50)."
  },
  {
    id: 16,
    category: "Genesis",
    difficulty: "Hard",
    text: "Melchizedek, who blessed Abraham, was the king of which city?",
    options: ["Sodom", "Hebron", "Salem", "Damascus"],
    correctIndex: 2,
    explanation: "Melchizedek was the King of Salem (which later became Jerusalem) and a priest of God Most High (Genesis 14:18)."
  },
  {
    id: 17,
    category: "Names",
    difficulty: "Medium",
    text: "What does the name 'Barnabas' mean?",
    options: ["Son of Thunder", "Son of Encouragement", "Son of the Father", "Son of Peace"],
    correctIndex: 1,
    explanation: "Joseph, a Levite from Cyprus, was called Barnabas by the apostles, which means 'Son of Encouragement' (Acts 4:36)."
  },
  {
    id: 18,
    category: "Revelation",
    difficulty: "Hard",
    text: "Which of the seven churches in Revelation was described as 'lukewarm'?",
    options: ["Ephesus", "Sardis", "Laodicea", "Smyrna"],
    correctIndex: 2,
    explanation: "The church in Laodicea was criticized for being neither cold nor hot, but lukewarm, and Jesus warned he would spit them out of his mouth (Revelation 3:16)."
  },
  {
    id: 19,
    category: "Tribes",
    difficulty: "Hard",
    text: "From which tribe of Israel was the Apostle Paul descended?",
    options: ["Judah", "Levi", "Benjamin", "Ephraim"],
    correctIndex: 2,
    explanation: "Paul identifies himself as 'of the people of Israel, of the tribe of Benjamin, a Hebrew of Hebrews' (Philippians 3:5)."
  },
  {
    id: 20,
    category: "Exodus",
    difficulty: "Medium",
    text: "For how many years did the Israelites eat manna in the wilderness?",
    options: ["7 years", "12 years", "40 years", "70 years"],
    correctIndex: 2,
    explanation: "The Israelites ate manna for forty years until they came to a land that was settled; they ate manna until they reached the border of Canaan (Exodus 16:35)."
  }
];

const BibleScholarTrivia: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timer, setTimer] = useState(15);
  const [gameOver, setGameOver] = useState(false);
  
  const question = QUESTIONS[currentIdx];

  useEffect(() => {
    if (gameOver || isAnswered) return;
    
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentIdx, gameOver, isAnswered]);

  const handleTimeUp = () => {
    setIsAnswered(true);
    setSelectedOption(-1); // Indicator for time up
    audioService.playWrongSound();
  };

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    
    if (idx === question.correctIndex) {
      setScore(s => s + (100 + timer * 10)); // Bonus for speed
      audioService.playCorrectSound();
    } else {
      audioService.playWrongSound();
    }
  };

  const nextQuestion = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(c => c + 1);
      setIsAnswered(false);
      setSelectedOption(null);
      setTimer(15);
    } else {
      setGameOver(true);
      audioService.playWinSound();
    }
  };

  const restart = () => {
    setCurrentIdx(0);
    setScore(0);
    setIsAnswered(false);
    setSelectedOption(null);
    setTimer(15);
    setGameOver(false);
  };

  if (gameOver) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-slate-100 text-slate-800">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-10 text-center border border-slate-200">
          <BrainCircuit size={64} className="mx-auto text-blue-600 mb-6" />
          <h2 className="text-3xl font-serif font-bold mb-2">Session Complete</h2>
          <div className="text-sm text-slate-500 uppercase tracking-widest font-bold mb-8">Final Assessment</div>
          
          <div className="flex justify-center gap-12 mb-8">
            <div className="text-center">
               <div className="text-4xl font-black text-slate-800">{score}</div>
               <div className="text-xs text-slate-400 font-bold uppercase mt-1">Total Score</div>
            </div>
            <div className="text-center">
               <div className="text-4xl font-black text-slate-800">{Math.round((score / (QUESTIONS.length * 250)) * 100)}%</div>
               <div className="text-xs text-slate-400 font-bold uppercase mt-1">Accuracy</div>
            </div>
          </div>

          <button 
            onClick={restart}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition"
          >
            <RefreshCw size={18} /> Restart Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col md:flex-row bg-slate-50 text-slate-800 font-sans">
      {/* Sidebar Info */}
      <div className="md:w-72 bg-white border-r border-slate-200 p-6 flex flex-col gap-6">
        <div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Current Score</div>
          <div className="text-3xl font-black text-blue-600">{score}</div>
        </div>
        
        <div className="flex-grow">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Progress</div>
          <div className="flex flex-col gap-2 overflow-y-auto max-h-[60vh] pr-2">
            {QUESTIONS.map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border shrink-0 ${
                  i === currentIdx ? 'border-blue-500 text-blue-500' :
                  i < currentIdx ? 'bg-slate-100 border-slate-200 text-slate-400' : 'border-slate-200 text-slate-300'
                }`}>
                  {i + 1}
                </div>
                <div className={`h-1 flex-grow rounded-full ${i <= currentIdx ? 'bg-blue-100' : 'bg-slate-100'}`}>
                  {i === currentIdx && <div className="h-full bg-blue-500 rounded-full animate-pulse" style={{width: '100%'}}></div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`p-4 rounded-xl border flex items-center gap-3 ${timer < 5 ? 'bg-red-50 border-red-200 text-red-600' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
          <Clock size={20} className={timer < 5 ? 'animate-pulse' : ''} />
          <span className="font-mono font-bold text-xl">{timer}s</span>
        </div>
      </div>

      {/* Main Question Area */}
      <div className="flex-grow p-8 md:p-12 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              question.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
              question.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
              question.difficulty === 'Hard' ? 'bg-orange-100 text-orange-800' :
              'bg-purple-100 text-purple-800'
            }`}>
              {question.difficulty}
            </span>
            <span className="text-slate-400 font-bold text-sm tracking-widest uppercase">{question.category}</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-serif font-medium leading-relaxed mb-10 text-slate-800">
            {question.text}
          </h2>

          <div className="grid gap-4 mb-8">
            {question.options.map((opt, i) => {
              let stateStyle = "bg-white border-slate-200 hover:border-blue-400 hover:bg-slate-50";
              
              if (isAnswered) {
                if (i === question.correctIndex) {
                  stateStyle = "bg-green-50 border-green-500 text-green-800";
                } else if (i === selectedOption) {
                  stateStyle = "bg-red-50 border-red-500 text-red-800";
                } else {
                  stateStyle = "bg-slate-50 border-slate-200 opacity-50";
                }
              }

              return (
                <button
                  key={i}
                  disabled={isAnswered}
                  onClick={() => handleSelect(i)}
                  className={`w-full text-left p-5 rounded-xl border-2 transition-all font-medium text-lg flex items-center justify-between group ${stateStyle}`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                      isAnswered && i === question.correctIndex ? 'border-green-600 bg-green-200' : 'border-slate-300'
                    }`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    {opt}
                  </div>
                  {isAnswered && i === question.correctIndex && <CheckCircle2 className="text-green-600" />}
                  {isAnswered && i === selectedOption && i !== question.correctIndex && <XCircle className="text-red-500" />}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl animate-in fade-in slide-in-from-bottom-4">
              <div className="flex gap-3 mb-2">
                <AlertCircle className="text-blue-500 shrink-0" size={24} />
                <h4 className="font-bold text-blue-900">Scholar's Note</h4>
              </div>
              <p className="text-blue-800 leading-relaxed pl-9 mb-6">
                {question.explanation}
              </p>
              <div className="flex justify-end">
                <button 
                  onClick={nextQuestion}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:bg-blue-700 transition flex items-center gap-2"
                >
                  {currentIdx < QUESTIONS.length - 1 ? 'Next Question' : 'Finish Quiz'} <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BibleScholarTrivia;
