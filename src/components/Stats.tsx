import React from 'react';
import { ArrowLeft, TrendingUp, Calendar, Award, BarChart3 } from 'lucide-react';

interface StatsProps {
  results: any;
  onBack: () => void;
}

const Stats: React.FC<StatsProps> = ({ onBack }) => {
  const allResults = JSON.parse(localStorage.getItem('typingResults') || '[]');
  
  const getStats = () => {
    if (allResults.length === 0) {
      return {
        totalTests: 0,
        averageWpm: 0,
        averageAccuracy: 0,
        bestWpm: 0,
        bestAccuracy: 0,
        totalTime: 0,
        improvement: 0
      };
    }

    const totalTests = allResults.length;
    const averageWpm = Math.round(allResults.reduce((acc: number, result: any) => acc + result.wpm, 0) / totalTests);
    const averageAccuracy = Math.round(allResults.reduce((acc: number, result: any) => acc + result.accuracy, 0) / totalTests);
    const bestWpm = Math.max(...allResults.map((result: any) => result.wpm));
    const bestAccuracy = Math.max(...allResults.map((result: any) => result.accuracy));
    const totalTime = allResults.reduce((acc: number, result: any) => acc + result.timeSpent, 0);
    
    // Calculate improvement (compare first 5 tests with last 5 tests)
    let improvement = 0;
    if (totalTests >= 10) {
      const firstFive = allResults.slice(0, 5);
      const lastFive = allResults.slice(-5);
      const firstAvg = firstFive.reduce((acc: number, result: any) => acc + result.wpm, 0) / 5;
      const lastAvg = lastFive.reduce((acc: number, result: any) => acc + result.wpm, 0) / 5;
      improvement = Math.round(lastAvg - firstAvg);
    }

    return {
      totalTests,
      averageWpm,
      averageAccuracy,
      bestWpm,
      bestAccuracy,
      totalTime,
      improvement
    };
  };

  const stats = getStats();

  const getRecentTests = () => {
    return allResults
      .slice(-10)
      .reverse()
      .map((result: any, index: number) => ({
        ...result,
        date: new Date(result.date).toLocaleDateString(),
        time: new Date(result.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }));
  };

  const recentTests = getRecentTests();

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Menu
        </button>
        <h2 className="text-3xl font-bold text-white">Your Progress</h2>
        <div></div>
      </div>

      {allResults.length === 0 ? (
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 text-center">
          <BarChart3 className="h-20 w-20 text-white/50 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">No Data Yet</h3>
          <p className="text-blue-200 mb-6">Complete some typing tests to see your progress statistics here.</p>
          <button
            onClick={onBack}
            className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-green-500 hover:to-blue-600 transition-all"
          >
            Start Your First Test
          </button>
        </div>
      ) : (
        <>
          {/* Overall Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
              <Calendar className="h-12 w-12 text-blue-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">{stats.totalTests}</div>
              <div className="text-blue-200 text-sm">Tests Completed</div>
              <div className="text-white/60 text-xs mt-1">{formatTime(stats.totalTime)} practiced</div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
              <TrendingUp className="h-12 w-12 text-green-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">{stats.averageWpm}</div>
              <div className="text-green-200 text-sm">Average WPM</div>
              <div className="text-white/60 text-xs mt-1">Best: {stats.bestWpm} WPM</div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
              <Award className="h-12 w-12 text-yellow-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">{stats.averageAccuracy}%</div>
              <div className="text-yellow-200 text-sm">Average Accuracy</div>
              <div className="text-white/60 text-xs mt-1">Best: {stats.bestAccuracy}%</div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
              <div className="text-4xl mb-3">📈</div>
              <div className="text-3xl font-bold text-white mb-1">
                {stats.improvement > 0 ? '+' : ''}{stats.improvement}
              </div>
              <div className="text-white/70 text-sm">WPM Improvement</div>
              <div className="text-white/60 text-xs mt-1">
                {stats.totalTests < 10 ? 'Need 10+ tests' : 'Last 5 vs First 5'}
              </div>
            </div>
          </div>

          {/* Recent Tests */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <h3 className="text-2xl font-bold text-white mb-6">Recent Tests</h3>
            
            {recentTests.length === 0 ? (
              <p className="text-blue-200 text-center py-8">No recent tests to display</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/20">
                      <th className="text-left text-white/80 py-3 px-4">Date & Time</th>
                      <th className="text-left text-white/80 py-3 px-4">WPM</th>
                      <th className="text-left text-white/80 py-3 px-4">Accuracy</th>
                      <th className="text-left text-white/80 py-3 px-4">Errors</th>
                      <th className="text-left text-white/80 py-3 px-4">Difficulty</th>
                      <th className="text-left text-white/80 py-3 px-4">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentTests.map((test: any, index: number) => (
                      <tr key={index} className="border-b border-white/10 hover:bg-white/5">
                        <td className="py-3 px-4 text-white">
                          <div>{test.date}</div>
                          <div className="text-sm text-white/60">{test.time}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-green-400 font-semibold">{test.wpm}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-blue-400 font-semibold">{test.accuracy}%</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-red-400 font-semibold">{test.errors}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-white capitalize">{test.difficulty}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-white/70">{test.timeSpent}s</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Tips Section */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mt-8">
            <h3 className="text-2xl font-bold text-white mb-4">Tips to Improve</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-yellow-400 mb-2">🎯 Accuracy First</h4>
                <p className="text-blue-200 text-sm">
                  Focus on typing accurately before building speed. It's better to type slowly and correctly than fast with many errors.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-green-400 mb-2">⏱️ Practice Regularly</h4>
                <p className="text-blue-200 text-sm">
                  Consistent daily practice for 15-30 minutes is more effective than long, infrequent sessions.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-blue-400 mb-2">👀 Don't Look Down</h4>
                <p className="text-blue-200 text-sm">
                  Train yourself to type without looking at the keyboard. This builds muscle memory and increases speed.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-purple-400 mb-2">🖐️ Proper Technique</h4>
                <p className="text-blue-200 text-sm">
                  Use all ten fingers and maintain proper hand position. Each finger should be responsible for specific keys.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Stats;