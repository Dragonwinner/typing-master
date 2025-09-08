import React from 'react';
import { Timer, Target, TrendingUp, AlertTriangle } from 'lucide-react';

interface LiveStatsProps {
  wpm: number;
  accuracy: number;
  timeLeft: number;
  errors: number;
  progress: number;
}

const LiveStats: React.FC<LiveStatsProps> = ({ wpm, accuracy, timeLeft, errors, progress }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-white font-medium">Progress</span>
          <span className="text-white/80 text-sm">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="text-center">
          <div className="bg-white/10 rounded-xl p-4">
            <Timer className="h-8 w-8 text-blue-400 mx-auto mb-2" />
            <div className="text-3xl font-bold text-white">{formatTime(timeLeft)}</div>
            <div className="text-blue-200 text-sm">Time Left</div>
          </div>
        </div>
        
        <div className="text-center">
          <div className="bg-white/10 rounded-xl p-4">
            <TrendingUp className="h-8 w-8 text-green-400 mx-auto mb-2" />
            <div className="text-3xl font-bold text-white">{wpm}</div>
            <div className="text-blue-200 text-sm">WPM</div>
          </div>
        </div>
        
        <div className="text-center">
          <div className="bg-white/10 rounded-xl p-4">
            <Target className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
            <div className="text-3xl font-bold text-white">{accuracy}%</div>
            <div className="text-blue-200 text-sm">Accuracy</div>
          </div>
        </div>
        
        <div className="text-center">
          <div className="bg-white/10 rounded-xl p-4">
            <AlertTriangle className="h-8 w-8 text-red-400 mx-auto mb-2" />
            <div className="text-3xl font-bold text-white">{errors}</div>
            <div className="text-blue-200 text-sm">Errors</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveStats;