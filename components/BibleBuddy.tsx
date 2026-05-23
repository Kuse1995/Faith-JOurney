
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { askBibleBuddy, getBibleBuddyVoice } from '../services/geminiService';
import { Send, Smile, Volume2, VolumeX, Loader2 } from 'lucide-react';

// Audio Helpers as per Gemini API guidelines
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const BibleBuddy: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hi! I'm your Bible Buddy! Do you have a question about God, Jesus, or a Bible story?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const stopAudio = () => {
    if (sourceRef.current) {
      sourceRef.current.stop();
      sourceRef.current = null;
    }
    setIsSpeaking(false);
  };

  const playResponse = async (text: string) => {
    if (!autoPlay) return;
    
    stopAudio(); // Stop any previous
    try {
      const base64Audio = await getBibleBuddyVoice(text);
      if (base64Audio) {
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
        }
        const ctx = audioContextRef.current;
        if (ctx.state === 'suspended') await ctx.resume();

        const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
        
        const source = ctx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(ctx.destination);
        source.onended = () => setIsSpeaking(false);
        sourceRef.current = source;
        
        setIsSpeaking(true);
        source.start();
      }
    } catch (e) {
      console.error("Audio playback error", e);
      setIsSpeaking(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    stopAudio();

    try {
      const responseText = await askBibleBuddy(input);
      const aiMsg: Message = { role: 'model', text: responseText };
      setMessages(prev => [...prev, aiMsg]);
      playResponse(responseText);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Oops! I couldn't hear you properly. Try again?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-sky-50 font-fredoka">
      {/* Header */}
      <div className="bg-sky-400 p-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-full shadow-md">
            <Smile className="text-sky-500" size={24} />
          </div>
          <h2 className="text-white font-bold text-xl">Bible Buddy</h2>
        </div>
        <button 
          onClick={() => {
            if (isSpeaking) stopAudio();
            setAutoPlay(!autoPlay);
          }}
          className="text-white hover:bg-white/20 p-2 rounded-full transition"
        >
          {autoPlay ? <Volume2 /> : <VolumeX />}
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-grow overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[85%] px-4 py-3 rounded-2xl shadow-sm text-sm md:text-base ${
                msg.role === 'user' 
                  ? 'bg-amber-400 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 rounded-tl-none border border-sky-100'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none border border-sky-100 flex gap-2 items-center">
              <div className="w-2 h-2 bg-sky-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-sky-400 rounded-full animate-bounce delay-75"></div>
              <div className="w-2 h-2 bg-sky-400 rounded-full animate-bounce delay-150"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-white border-t border-sky-100 shrink-0">
        <div className="flex items-center gap-2 bg-slate-50 rounded-full px-2 py-1 border border-slate-200 focus-within:border-sky-400 focus-within:ring-2 focus-within:ring-sky-100 transition-all">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask anything..."
            disabled={isLoading}
            className="flex-grow bg-transparent px-3 py-2 outline-none text-slate-700 placeholder-slate-400"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="bg-sky-400 hover:bg-sky-500 disabled:bg-slate-300 text-white p-2 rounded-full transition shadow-sm transform active:scale-95 flex items-center justify-center w-10 h-10 shrink-0"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Send size={18} className="translate-x-0.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BibleBuddy;
