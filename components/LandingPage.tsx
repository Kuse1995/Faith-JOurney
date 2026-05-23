
import React from 'react';
import { BookOpen, Gamepad2, Heart, Sparkles } from 'lucide-react';

interface Props {
  onGetStarted: () => void;
}

const LandingPage: React.FC<Props> = ({ onGetStarted }) => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-amber-400 px-6 py-20 text-center text-white">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
          </svg>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-md">
            The Fun Way to <br /> Explore Faith!
          </h1>
          <p className="text-xl md:text-2xl mb-10 opacity-90 max-w-2xl mx-auto">
            Interactive Bible games, animated stories, and our AI Bible Buddy - designed specifically for growing hearts.
          </p>
          <button 
            onClick={onGetStarted}
            className="bg-white text-amber-600 text-2xl font-bold px-12 py-4 rounded-full shadow-2xl hover:bg-amber-50 transform transition active:scale-95"
          >
            Start Exploring Now!
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <FeatureCard 
          icon={<Gamepad2 size={40} />}
          title="Faith-Based Games"
          desc="Play through the story of Noah's Ark, David vs Goliath, and more!"
          color="bg-blue-400"
        />
        <FeatureCard 
          icon={<BookOpen size={40} />}
          title="Digital Library"
          desc="Beautifully illustrated Bible stories that come to life."
          color="bg-green-400"
        />
        <FeatureCard 
          icon={<Heart size={40} />}
          title="Safe & Nurturing"
          desc="A controlled environment where kids learn core Christian values."
          color="bg-pink-400"
        />
      </section>

      {/* Social Proof Section */}
      <section className="bg-amber-50 py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-6 text-amber-400">
            {[...Array(5)].map((_, i) => <Sparkles key={i} className="fill-current" />)}
          </div>
          <h2 className="text-3xl font-bold text-amber-900 mb-8 italic">
            "My kids love the Bible Buddy! It makes learning scripture feel like talking to a friend."
          </h2>
          <p className="text-amber-700 font-semibold">— Sarah, Parent of two</p>
        </div>
      </section>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, desc: string, color: string }> = ({ icon, title, desc, color }) => (
  <div className="bg-white p-8 rounded-3xl shadow-lg text-center transform hover:-translate-y-2 transition cursor-default">
    <div className={`${color} w-20 h-20 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg`}>
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>
    <p className="text-gray-600">{desc}</p>
  </div>
);

export default LandingPage;
