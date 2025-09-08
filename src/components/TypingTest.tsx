import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, RotateCcw, Pause, Play } from 'lucide-react';
import TextDisplay from './TextDisplay';
import LiveStats from './LiveStats';
import Results from './Results';
import { textSamples } from '../data/textSamples';

interface TypingTestProps {
  onComplete: (results: any) => void;
  onBack: () => void;
}

const TypingTest: React.FC<TypingTestProps> = ({ onComplete, onBack }) => {
  const [currentText, setCurrentText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [currentPosition, setCurrentPosition] = useState(0);
  const [errors, setErrors] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [testResults, setTestResults] = useState<any>(null);
  
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load test settings
  useEffect(() => {
    const settings = JSON.parse(localStorage.getItem('testSettings') || '{}');
    const duration = settings.duration || 60;
    const difficulty = settings.difficulty || 'medium';
    
    setTimeLeft(duration);
    
    // Select appropriate text based on difficulty
    const texts = textSamples[difficulty] || textSamples.medium;
    const randomText = texts[Math.floor(Math.random() * texts.length)];
    setCurrentText(randomText);
  }, []);

  const calculateStats = useCallback(() => {
    if (!startTime) return;

    const timeElapsed = (Date.now() - startTime) / 1000 / 60; // in minutes
    const wordsTyped = userInput.trim().split(' ').length;
    const currentWpm = timeElapsed > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
    
    // Calculate errors
    let errorCount = 0;
    for (let i = 0; i < userInput.length; i++) {
      if (userInput[i] !== currentText[i]) {
        errorCount++;
      }
    }
    
    const currentAccuracy = userInput.length > 0 ? Math.round(((userInput.length - errorCount) / userInput.length) * 100) : 100;
    
    setWpm(currentWpm);
    setErrors(errorCount);
    setAccuracy(currentAccuracy);
  }, [startTime, userInput, currentText]);

  useEffect(() => {
    calculateStats();
  }, [calculateStats]);

  useEffect(() => {
    if (isActive && !isPaused && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((time) => {
          if (time <= 1) {
            completeTest();
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, isPaused, timeLeft]);

  const completeTest = () => {
    setIsActive(false);
    setIsCompleted(true);
    
    const finalResults = {
      wpm,
      accuracy,
      errors,
      charactersTyped: userInput.length,
      timeSpent: JSON.parse(localStorage.getItem('testSettings') || '{}').duration || 60,
      difficulty: JSON.parse(localStorage.getItem('testSettings') || '{}').difficulty || 'medium'
    };
    
    setTestResults(finalResults);
    onComplete(finalResults);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    
    if (!isActive && value.length > 0) {
      setIsActive(true);
      setStartTime(Date.now());
    }
    
    // Prevent typing beyond the text length
    if (value.length > currentText.length) {
      return;
    }
    
    setUserInput(value);
    setCurrentPosition(value.length);
    
    // Auto-complete when user finishes the text
    if (value.length === currentText.length) {
      completeTest();
    }
  };

  const resetTest = () => {
    setUserInput('');
    setCurrentPosition(0);
    setIsActive(false);
    setIsPaused(false);
    setIsCompleted(false);
    setStartTime(null);
    setTimeLeft(JSON.parse(localStorage.getItem('testSettings') || '{}').duration || 60);
    setWpm(0);
    setAccuracy(100);
    setErrors(0);
    
    // Generate new text
    const settings = JSON.parse(localStorage.getItem('testSettings') || '{}');
    const difficulty = settings.difficulty || 'medium';
    const texts = textSamples[difficulty] || textSamples.medium;
    const randomText = texts[Math.floor(Math.random() * texts.length)];
    setCurrentText(randomText);
    
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  if (isCompleted && testResults) {
    return <Results results={testResults} onRestart={resetTest} onBack={onBack} />;
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Menu
        </button>
        
        <div className="flex items-center gap-4">
          <button
            onClick={togglePause}
            disabled={!isActive}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            {isPaused ? 'Resume' : 'Pause'}
          </button>
          
          <button
            onClick={resetTest}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Live Stats */}
      <LiveStats 
        wpm={wpm}
        accuracy={accuracy}
        timeLeft={timeLeft}
        errors={errors}
        progress={(currentPosition / currentText.length) * 100}
      />

      {/* Main Typing Area */}
      <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
        <TextDisplay 
          text={currentText}
          userInput={userInput}
          currentPosition={currentPosition}
        />
        
        <div className="mt-6">
          <textarea
            ref={inputRef}
            value={userInput}
            onChange={handleInputChange}
            disabled={isPaused || isCompleted}
            placeholder={isActive ? "Keep typing..." : "Start typing to begin the test..."}
            className="w-full h-32 p-4 border-2 border-gray-300 rounded-lg resize-none focus:border-blue-500 focus:outline-none text-lg font-mono"
            autoFocus
          />
        </div>
        
        {isPaused && (
          <div className="absolute inset-0 bg-black/50 rounded-2xl flex items-center justify-center">
            <div className="bg-white rounded-lg p-8 text-center">
              <Pause className="h-16 w-16 text-blue-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Test Paused</h3>
              <p className="text-gray-600 mb-4">Click Resume to continue</p>
              <button
                onClick={togglePause}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Resume Test
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="bg-white/10 rounded-lg p-4 text-center">
        <p className="text-blue-200">
          Type the text above as accurately and quickly as possible. The test will automatically end when time runs out or when you complete the text.
        </p>
      </div>
    </div>
  );
};

export default TypingTest;