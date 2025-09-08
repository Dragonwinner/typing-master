import React from 'react';
import { Trophy, TrendingUp, Target, Clock, RotateCcw, ArrowLeft } from 'lucide-react';

interface ResultsProps {
  results: {
    wpm: number;
    accuracy: number;
    errors: number;
    charactersTyped: number;
    timeSpent: number;
    difficulty: string;
  };
  onRestart: () => void;
  onBack: () => void;
}

const Results: React.FC<ResultsProps> = ({ results, onRestart, onBack }) => {
  const getPerformanceRating = () => {
    if (results.wpm >= 80 && results.accuracy >= 95) return { rating: 'Excellent!', color: 'text-green-400', icon: '🏆' };
    if (results.wpm >= 60 && results.accuracy >= 90) return { rating: 'Great!', color: 'text-blue-400', icon: '🎯' };
    if (results.wpm >= 40 && results.accuracy >= 85) return { rating: 'Good!', color: 'text-yellow-400', icon: '👍' };
    if (results.wpm >= 25 && results.accuracy >= 80) return { rating: 'Fair', color: 'text-orange-400', icon: '📈' };
    return { rating: 'Keep Practicing!', color: 'text-red-400', icon: '💪' };
  };

  const performance = getPerformanceRating();

  const getWpmCategory = () => {
    if (results.wpm >= 80) return 'Professional';
    if (results.wpm >= 60) return 'Advanced';
    if (results.wpm >= 40) return 'Intermediate';
    if (results.wpm >= 25) return 'Beginner';
    return 'Learning';
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <Trophy className="h-20 w-20 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-4xl font-bold text-white mb-2">Test Complete!</h2>
          <div className="flex items-center justify-center gap-2">
            <span className="text-2xl">{performance.icon}</span>
            <p className={`text-2xl font-semibold ${performance.color}`}>{performance.rating}</p>
          </div>
        </div>

        {/* Main Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 rounded-xl p-6 text-center">
            <TrendingUp className="h-12 w-12 text-green-400 mx-auto mb-3" />
            <div className="text-4xl font-bold text-white mb-1">{results.wpm}</div>
            <div className="text-green-200 text-sm">Words Per Minute</div>
            <div className="text-white/60 text-xs mt-1">{getWpmCategory()}</div>
          </div>

          <div className="bg-white/10 rounded-xl p-6 text-center">
            <Target className="h-12 w-12 text-blue-400 mx-auto mb-3" />
            <div className="text-4xl font-bold text-white mb-1">{results.accuracy}%</div>
            <div className="text-blue-200 text-sm">Accuracy</div>
            <div className="text-white/60 text-xs mt-1">
              {results.accuracy >= 95 ? 'Excellent' : results.accuracy >= 90 ? 'Great' : results.accuracy >= 85 ? 'Good' : 'Needs Work'}
            </div>
          </div>

          <div className="bg-white/10 rounded-xl p-6 text-center">
            <Clock className="h-12 w-12 text-yellow-400 mx-auto mb-3" />
            <div className="text-4xl font-bold text-white mb-1">{results.timeSpent}s</div>
            <div className="text-yellow-200 text-sm">Duration</div>
            <div className="text-white/60 text-xs mt-1">
              {results.difficulty.charAt(0).toUpperCase() + results.difficulty.slice(1)} Level
            </div>
          </div>

          <div className="bg-white/10 rounded-xl p-6 text-center">
            <div className="text-4xl mb-3">📊</div>
            <div className="text-4xl font-bold text-white mb-1">{results.charactersTyped}</div>
            <div className="text-white/70 text-sm">Characters</div>
            <div className="text-red-400 text-xs mt-1">{results.errors} errors</div>
          </div>
        </div>

        {/* Detailed Analysis */}
        <div className="bg-white/5 rounded-xl p-6 mb-8">
          <h3 className="text-xl font-semibold text-white mb-4">Performance Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-white/80 font-medium mb-2">Speed Analysis</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-white/60">Typing Speed:</span>
                  <span className="text-white">{results.wpm} WPM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Characters/Min:</span>
                  <span className="text-white">{Math.round((results.charactersTyped / results.timeSpent) * 60)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Error Rate:</span>
                  <span className="text-white">{((results.errors / results.charactersTyped) * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-white/80 font-medium mb-2">Skill Level</h4>
              <div className="space-y-2">
                <div className="text-white/60 text-sm">
                  Based on your performance:
                </div>
                <div className={`font-semibold ${performance.color}`}>
                  {getWpmCategory()} Typist
                </div>
                <div className="text-white/60 text-sm mt-2">
                  {results.wpm < 25 ? 'Focus on accuracy first, then build speed gradually.' :
                   results.wpm < 40 ? 'Good progress! Practice regularly to improve speed.' :
                   results.wpm < 60 ? 'Excellent typing skills! Work on consistency.' :
                   'Outstanding! You type faster than most people.'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onRestart}
            className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:from-green-500 hover:to-blue-600 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <RotateCcw className="h-5 w-5" />
            Try Again
          </button>
          <button
            onClick={onBack}
            className="bg-white/10 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white/20 transition-all flex items-center justify-center gap-2"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;