import React, { useState } from 'react';
import TypingTest from './components/TypingTest';
import Menu from './components/Menu';
import Stats from './components/Stats';
import { Keyboard, BarChart3, Trophy } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState<'menu' | 'test' | 'stats'>('menu');
  const [testResults, setTestResults] = useState<any>(null);

  const handleTestComplete = (results: any) => {
    setTestResults(results);
    // Store results in localStorage for persistence
    const existingResults = JSON.parse(localStorage.getItem('typingResults') || '[]');
    existingResults.push({ ...results, date: new Date().toISOString() });
    localStorage.setItem('typingResults', JSON.stringify(existingResults));
    setCurrentView('stats');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'menu':
        return <Menu onStartTest={() => setCurrentView('test')} onViewStats={() => setCurrentView('stats')} />;
      case 'test':
        return <TypingTest onComplete={handleTestComplete} onBack={() => setCurrentView('menu')} />;
      case 'stats':
        return <Stats results={testResults} onBack={() => setCurrentView('menu')} />;
      default:
        return <Menu onStartTest={() => setCurrentView('test')} onViewStats={() => setCurrentView('stats')} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Keyboard className="h-10 w-10 text-white" />
            <h1 className="text-4xl font-bold text-white">TypingMaster Pro</h1>
          </div>
          <p className="text-blue-200 text-lg">Master your typing skills with professional practice tools</p>
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setCurrentView('menu')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
              currentView === 'menu'
                ? 'bg-white text-blue-900 shadow-lg'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Keyboard className="h-5 w-5" />
            Practice
          </button>
          <button
            onClick={() => setCurrentView('stats')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
              currentView === 'stats'
                ? 'bg-white text-blue-900 shadow-lg'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <BarChart3 className="h-5 w-5" />
            Statistics
          </button>
        </div>

        {/* Main Content */}
        {renderCurrentView()}
      </div>
    </div>
  );
}

export default App;