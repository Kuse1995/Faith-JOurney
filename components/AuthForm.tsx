
import React, { useState } from 'react';
import { User } from '../types';

interface Props {
  onLogin: (u: User) => void;
}

const AuthForm: React.FC<Props> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation: Create a local user
    onLogin({
      id: Math.random().toString(36).substr(2, 9),
      name: name || 'Explorer',
      email: email,
      isSubscribed: false
    });
  };

  return (
    <div className="max-w-md mx-auto my-20 p-8 glass-card rounded-3xl shadow-xl border-4 border-amber-200">
      <h2 className="text-3xl font-bold text-amber-900 text-center mb-8">
        {isLogin ? 'Welcome Back!' : 'Join the Journey'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div>
            <label className="block text-amber-800 font-medium mb-1">Parent's Name</label>
            <input 
              required
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-amber-100 focus:border-amber-400 focus:outline-none"
              placeholder="Your Name"
            />
          </div>
        )}
        <div>
          <label className="block text-amber-800 font-medium mb-1">Email Address</label>
          <input 
            required
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-amber-100 focus:border-amber-400 focus:outline-none"
            placeholder="email@example.com"
          />
        </div>
        <div>
          <label className="block text-amber-800 font-medium mb-1">Password</label>
          <input 
            required
            type="password" 
            className="w-full px-4 py-3 rounded-xl border-2 border-amber-100 focus:border-amber-400 focus:outline-none"
            placeholder="••••••••"
          />
        </div>

        <button className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 rounded-xl shadow-lg transform active:scale-95 transition">
          {isLogin ? 'Log In' : 'Create Account'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button 
          onClick={() => setIsLogin(!isLogin)}
          className="text-amber-700 font-medium hover:underline"
        >
          {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Log In"}
        </button>
      </div>
    </div>
  );
};

export default AuthForm;
