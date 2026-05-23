
import React, { useState } from 'react';
import { BookOpen, Search, PenTool, ArrowRight, Check, RefreshCw, Bookmark, Sparkles, ArrowLeft, Info, GraduationCap, ChevronRight } from 'lucide-react';

interface Keyword {
  word: string;
  original: string;
  phonetic: string;
  definition: string;
  lang: 'Hebrew' | 'Greek';
}

interface VerseData {
  id: string;
  ref: string;
  text: string;
  keywords: Keyword[];
  context: string;
  audience: string;
}

const VERSES: VerseData[] = [
  {
    id: 'jer2911',
    ref: "Jeremiah 29:11",
    text: "For I know the plans I have for you,” declares the Lord, “plans to prosper you and not to harm you, plans to give you hope and a future.",
    keywords: [
      { word: "know", original: "Yada", phonetic: "yaw-dah'", lang: "Hebrew", definition: "To know relationally and intimately; not just intellectual knowledge, but experience." },
      { word: "plans", original: "Machashabah", phonetic: "makh-ash-aw-baw'", lang: "Hebrew", definition: "Thoughts, devices, plans, inventions. Implies intricate weaving of ideas." },
      { word: "prosper", original: "Shalom", phonetic: "shaw-lome'", lang: "Hebrew", definition: "Wholeness, completeness, soundness, health, safety, prosperity, peace." },
      { word: "hope", original: "Tiqvah", phonetic: "tik-vaw'", lang: "Hebrew", definition: "A cord (as an attachment); expectation; something longed for." }
    ],
    context: "Jeremiah wrote this letter from Jerusalem to the elders, priests, prophets, and people who had been exiled to Babylon by King Nebuchadnezzar.",
    audience: "Exiles who felt abandoned and believed their captivity would be short. God was telling them to settle in because He had a long-term plan despite their current suffering."
  },
  {
    id: 'rom122',
    ref: "Romans 12:2",
    text: "Do not conform to the pattern of this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what God’s will is.",
    keywords: [
      { word: "conform", original: "Suschematizo", phonetic: "soos-khem-at-id'-zo", lang: "Greek", definition: "To fashion alike, to conform to the same pattern (schema); to assume a similar outward form." },
      { word: "transformed", original: "Metamorphoo", phonetic: "met-am-or-fo'-o", lang: "Greek", definition: "To change into another form, to transfigure. The root of our word 'metamorphosis' (like a caterpillar to a butterfly)." },
      { word: "renewing", original: "Anakainosis", phonetic: "an-ak-ah'-ee-no-sis", lang: "Greek", definition: "A renovation, a complete change for the better." },
      { word: "test", original: "Dokimazo", phonetic: "dok-im-ad'-zo", lang: "Greek", definition: "To test, examine, prove, scrutinize (to see whether a thing is genuine or not)." }
    ],
    context: "Paul is writing to believers in Rome, urging them to offer their bodies as living sacrifices. This verse is the pivot point from theological doctrine (Ch 1-11) to practical living (Ch 12-16).",
    audience: "Christians living in the capital of the Empire, surrounded by pagan culture and pressure to fit in."
  },
  {
    id: 'phil413',
    ref: "Philippians 4:13",
    text: "I can do all this through him who gives me strength.",
    keywords: [
      { word: "do", original: "Ischuo", phonetic: "is-khoo'-o", lang: "Greek", definition: "To have power, to be strong, to be able. It implies prevailing force." },
      { word: "strength", original: "Endunamoo", phonetic: "en-doo-nam-o'-o", lang: "Greek", definition: "To acquire power, to empower, to enable, to make strong (inwardly)." }
    ],
    context: "Paul is writing from a Roman prison. He has just discussed being content in times of plenty and times of hunger.",
    audience: "The church in Philippi who were worried about Paul's imprisonment. He assures them that his contentment doesn't come from circumstances, but from Christ."
  },
  {
    id: 'psalm231',
    ref: "Psalm 23:1",
    text: "The Lord is my shepherd, I lack nothing.",
    keywords: [
      { word: "shepherd", original: "Ra'ah", phonetic: "raw-aw'", lang: "Hebrew", definition: "To tend a flock; to pasture it; to rule; to associate with (as a friend)." },
      { word: "lack", original: "Chacer", phonetic: "khaw-sare'", lang: "Hebrew", definition: "To fail, decrease, be bereft, have need. 'I lack nothing' implies total sufficiency." }
    ],
    context: "A Psalm of David. David was a shepherd boy before he was King, so he understood deeply the care, protection, and leadership a shepherd provides for helpless sheep.",
    audience: "Written as a personal declaration of trust in God, often used in corporate worship to remind Israel of God's provision."
  }
];

const VerseMapper: React.FC = () => {
  const [selectedVerse, setSelectedVerse] = useState<VerseData | null>(null);
  const [step, setStep] = useState<number>(0); // 0: Select, 1: Highlight, 2: Define, 3: Context, 4: Synthesis
  const [highlightedWords, setHighlightedWords] = useState<string[]>([]);
  const [reflection, setReflection] = useState('');
  const [application, setApplication] = useState('');

  const handleHighlight = (word: string) => {
    // Clean word for matching
    const cleanWord = word.replace(/[.,”"“;]/g, '').toLowerCase();
    
    // Check if it's a keyword
    const keyword = selectedVerse?.keywords.find(k => k.word.toLowerCase() === cleanWord);
    
    if (keyword) {
       if (!highlightedWords.includes(cleanWord)) {
         setHighlightedWords([...highlightedWords, cleanWord]);
       } else {
         setHighlightedWords(highlightedWords.filter(w => w !== cleanWord));
       }
    }
  };

  const renderText = (interactive: boolean = false) => {
    if (!selectedVerse) return null;
    return selectedVerse.text.split(' ').map((word, i) => {
      const cleanWord = word.replace(/[.,”"“;]/g, '').toLowerCase();
      const isKeyword = selectedVerse.keywords.some(k => k.word.toLowerCase() === cleanWord);
      const isHighlighted = highlightedWords.includes(cleanWord);

      return (
        <span 
          key={i}
          onClick={() => interactive && isKeyword && handleHighlight(word)}
          className={`
            inline-block mr-1.5 px-1.5 py-0.5 rounded transition-all duration-300 relative
            ${interactive && isKeyword ? 'cursor-pointer hover:bg-blue-50' : ''}
            ${isHighlighted ? 'bg-yellow-200 text-yellow-900 font-bold scale-105 shadow-sm' : ''}
            ${interactive && isKeyword && !isHighlighted ? 'border-b-2 border-dotted border-blue-200' : ''}
          `}
        >
          {word}
          {interactive && isKeyword && !isHighlighted && step === 1 && (
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
          )}
        </span>
      );
    });
  };

  const reset = () => {
    setSelectedVerse(null);
    setStep(0);
    setHighlightedWords([]);
    setReflection('');
    setApplication('');
  };

  if (!selectedVerse) {
    return (
      <div className="w-full h-full bg-slate-50 flex flex-col items-center p-8 overflow-y-auto">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl text-white">
               <GraduationCap size={40} />
            </div>
            <h2 className="text-4xl font-serif font-bold text-slate-800 mb-4">Verse Mapping Guide</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Inductive Bible study method: Deconstruct verse by verse to unlock deeper meaning through original languages and historical context.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VERSES.map(v => (
              <button 
                key={v.id}
                onClick={() => { setSelectedVerse(v); setStep(1); }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 text-left hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Bookmark size={80} />
                </div>
                <div className="flex justify-between items-center mb-4">
                   <h3 className="text-2xl font-bold text-slate-800 font-serif group-hover:text-blue-700 transition-colors">{v.ref}</h3>
                   <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Start Study</span>
                </div>
                <p className="text-slate-500 font-serif italic leading-relaxed line-clamp-2">"{v.text}"</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-slate-50 flex flex-col md:flex-row overflow-hidden font-serif">
      {/* Sidebar Progress */}
      <div className="md:w-80 bg-white border-r border-slate-200 p-8 flex flex-col shrink-0 z-10 shadow-lg">
        <button 
          onClick={reset}
          className="text-slate-400 hover:text-slate-700 text-sm font-sans font-bold uppercase tracking-wider mb-10 flex items-center gap-2 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Library
        </button>

        <div className="space-y-8 relative">
           {/* Connecting Line */}
           <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-100 -z-10"></div>

           {[
             { title: "Keywords", icon: PenTool, desc: "Identify key terms" },
             { title: "Definitions", icon: Search, desc: "Hebrew & Greek meaning" },
             { title: "Context", icon: BookOpen, desc: "History & Audience" },
             { title: "Synthesis", icon: Sparkles, desc: "Apply the truth" }
           ].map((s, i) => {
             const isActive = step === i + 1;
             const isCompleted = step > i + 1;
             return (
               <div key={i} className={`flex items-start gap-4 transition-all duration-500 ${isActive || isCompleted ? 'opacity-100' : 'opacity-40'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-500 ${isActive ? 'bg-blue-600 text-white shadow-lg scale-110' : isCompleted ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                    {isCompleted ? <Check size={16} /> : <s.icon size={16} />}
                  </div>
                  <div>
                    <h4 className={`font-bold font-sans transition-colors ${isActive ? 'text-blue-800' : 'text-slate-700'}`}>{s.title}</h4>
                    <p className="text-xs text-slate-500">{s.desc}</p>
                  </div>
               </div>
             );
           })}
        </div>

        {step < 4 && (
          <div className="mt-auto">
            <button 
              onClick={() => setStep(s => s + 1)}
              disabled={step === 1 && highlightedWords.length === 0}
              className="w-full bg-slate-900 disabled:bg-slate-300 text-white py-4 rounded-xl font-sans font-bold hover:bg-slate-800 transition flex items-center justify-center gap-2 shadow-lg"
            >
              Next Step <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Main Workspace */}
      <div className="flex-grow p-6 md:p-12 overflow-y-auto bg-slate-50/50">
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* Verse Display (Always Visible) */}
          <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm border border-slate-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-slate-100 px-6 py-2 rounded-bl-2xl text-slate-500 font-sans text-sm font-bold tracking-widest uppercase">
              {selectedVerse.ref}
            </div>
            <p className={`text-2xl md:text-3xl leading-relaxed text-slate-800 ${step === 1 ? 'mt-4' : ''}`}>
              {renderText(step === 1)}
            </p>
            {step === 1 && (
               <div className="mt-6 flex items-center gap-2 text-blue-600 bg-blue-50 p-3 rounded-xl text-sm font-sans font-medium">
                 <Info size={16} />
                 <span>Click the dotted words to highlight keywords for study.</span>
               </div>
            )}
          </div>

          {/* Step 2: Definitions */}
          {step === 2 && (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-8 duration-500">
                {selectedVerse.keywords.filter(k => highlightedWords.includes(k.word.toLowerCase())).map((k, i) => (
                  <div key={i} className="bg-white p-8 rounded-[2rem] border-l-8 border-blue-500 shadow-sm hover:shadow-md transition-shadow">
                     <div className="flex justify-between items-start mb-4">
                       <h4 className="font-bold text-2xl capitalize text-slate-800">{k.word}</h4>
                       <span className="text-xs font-sans font-bold bg-slate-100 px-3 py-1 rounded-full text-slate-500 tracking-wider uppercase">{k.lang}</span>
                     </div>
                     <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-blue-600 font-bold text-xl">{k.original}</span>
                        <span className="text-slate-400 italic font-sans text-sm">({k.phonetic})</span>
                     </div>
                     <p className="text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                       {k.definition}
                     </p>
                  </div>
                ))}
                {highlightedWords.length === 0 && (
                   <div className="col-span-2 text-center p-10 text-slate-400 italic border-2 border-dashed border-slate-200 rounded-3xl">
                     Go back and highlight some words to see their definitions!
                   </div>
                )}
             </div>
          )}

          {/* Step 3: Context */}
          {step === 3 && (
             <div className="grid grid-cols-1 gap-6 animate-in slide-in-from-bottom-8 duration-500">
                <div className="bg-slate-800 p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
                   <BookOpen className="absolute -right-6 -bottom-6 text-slate-700 opacity-50" size={140} />
                   <h3 className="font-bold font-sans uppercase tracking-widest text-blue-300 mb-4 flex items-center gap-2">
                     <Bookmark size={18} /> Historical Context
                   </h3>
                   <p className="text-lg leading-relaxed text-slate-200 relative z-10">
                     {selectedVerse.context}
                   </p>
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
                   <h3 className="font-bold font-sans uppercase tracking-widest text-slate-400 mb-4">Original Audience</h3>
                   <p className="text-lg leading-relaxed text-slate-700 italic border-l-4 border-slate-200 pl-6">
                     "{selectedVerse.audience}"
                   </p>
                </div>
             </div>
          )}

          {/* Step 4: Synthesis */}
          {step === 4 && (
             <div className="space-y-6 animate-in slide-in-from-bottom-8 duration-700 pb-20">
                <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-lg">
                   <h3 className="flex items-center gap-2 font-bold text-slate-800 mb-6 text-xl">
                     <Sparkles size={24} className="text-yellow-500 fill-current" /> My Reflection
                   </h3>
                   
                   <div className="space-y-6">
                     <div>
                       <label className="block text-sm font-sans font-bold text-slate-400 uppercase tracking-wider mb-2">What does this mean to me?</label>
                       <textarea 
                         className="w-full h-24 p-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none font-sans text-slate-700 transition-all"
                         placeholder="Synthesize the keywords and context..."
                         value={reflection}
                         onChange={(e) => setReflection(e.target.value)}
                       />
                     </div>
                     <div>
                       <label className="block text-sm font-sans font-bold text-slate-400 uppercase tracking-wider mb-2">How will I apply this?</label>
                       <textarea 
                         className="w-full h-24 p-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none font-sans text-slate-700 transition-all"
                         placeholder="Actionable steps..."
                         value={application}
                         onChange={(e) => setApplication(e.target.value)}
                       />
                     </div>
                   </div>
                   
                   <div className="flex justify-end mt-8">
                      <button 
                         onClick={() => {
                           // In a real app, save to DB here
                           alert("Study saved to your journal!");
                           reset();
                         }}
                         className="bg-green-600 text-white px-8 py-3 rounded-xl font-sans font-bold hover:bg-green-700 transition flex items-center gap-2 shadow-lg shadow-green-600/20 transform active:scale-95"
                      >
                        <Check size={20} /> Complete Study
                      </button>
                   </div>
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerseMapper;
