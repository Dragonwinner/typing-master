import React, { useState } from 'react';
import { Clock, Target, Zap, BookOpen } from 'lucide-react';

interface MenuProps {
  onStartTest: () => void;
  onViewStats: () => void;
}

const Menu: React.FC<MenuProps> = ({ onStartTest }) => {
  const [selectedDuration, setSelectedDuration] = useState(60);
  const [selectedDifficulty, setSelectedDifficulty] = useState('medium');

  const durations = [30, 60, 120, 300];
  const difficulties = [
    { id: 'easy', name: 'Easy', desc: 'Common words and simple sentences' },
    { id: 'medium', name: 'Medium', desc: 'Mixed content with punctuation' },
    { id: 'hard', name: 'Hard', desc: 'Complex text with numbers and symbols' },
    { id: 'code', name: 'Code', desc: 'Programming syntax and keywords' }
  ];

  const handleStart = () => {
    localStorage.setItem('testSettings', JSON.stringify({
      duration: selectedDuration,
      difficulty: selectedDifficulty
    }));
    onStartTest();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <Target className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-2">Choose Your Challenge</h2>
          <p className="text-blue-200">Customize your typing test to match your skill level</p>
        </div>

        {/* Duration Selection */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Test Duration
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {durations.map((duration) => (
              <button
                key={duration}
                onClick={() => setSelectedDuration(duration)}
                className={`p-4 rounded-xl transition-all ${
                  selectedDuration === duration
                    ? 'bg-yellow-400 text-gray-900 shadow-lg transform scale-105'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <div className="text-2xl font-bold">{duration}s</div>
                <div className="text-sm opacity-75">
                  {duration < 60 ? 'Quick' : duration === 60 ? 'Standard' : duration === 120 ? 'Extended' : 'Marathon'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty Selection */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Difficulty Level
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {difficulties.map((diff) => (
              <button
                key={diff.id}
                onClick={() => setSelectedDifficulty(diff.id)}
                className={`p-4 rounded-xl text-left transition-all ${
                  selectedDifficulty === diff.id
                    ? 'bg-green-400 text-gray-900 shadow-lg transform scale-105'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <div className="font-bold text-lg">{diff.name}</div>
                <div className="text-sm opacity-75 mt-1">{diff.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Start Button */}
        <div className="text-center">
          <button
            onClick={handleStart}
            className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-12 py-4 rounded-xl text-xl font-bold hover:from-green-500 hover:to-blue-600 transform hover:scale-105 transition-all shadow-lg flex items-center gap-3 mx-auto"
          >
            <BookOpen className="h-6 w-6" />
            Start Typing Test
          </button>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="bg-white/5 rounded-lg p-4">
            <div className="text-2xl font-bold text-yellow-400">
              {JSON.parse(localStorage.getItem('typingResults') || '[]').length}
            </div>
            <div className="text-blue-200 text-sm">Tests Completed</div>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-400">
              {(() => {
                const results = JSON.parse(localStorage.getItem('typingResults') || '[]');
                if (results.length === 0) return 0;
                const avgWpm = results.reduce((acc: number, result: any) => acc + result.wpm, 0) / results.length;
                return Math.round(avgWpm);
              })()}
            </div>
            <div className="text-blue-200 text-sm">Average WPM</div>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-400">
              {(() => {
                const results = JSON.parse(localStorage.getItem('typingResults') || '[]');
                if (results.length === 0) return 0;
                const avgAcc = results.reduce((acc: number, result: any) => acc + result.accuracy, 0) / results.length;
                return Math.round(avgAcc);
              })()}%
            </div>
            <div className="text-blue-200 text-sm">Average Accuracy</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;