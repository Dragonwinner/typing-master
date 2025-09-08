import React from 'react';

interface TextDisplayProps {
  text: string;
  userInput: string;
  currentPosition: number;
}

const TextDisplay: React.FC<TextDisplayProps> = ({ text, userInput, currentPosition }) => {
  const renderText = () => {
    return text.split('').map((char, index) => {
      let className = 'text-2xl ';
      
      if (index < userInput.length) {
        // Character has been typed
        if (userInput[index] === char) {
          className += 'bg-green-200 text-green-800'; // Correct
        } else {
          className += 'bg-red-200 text-red-800'; // Incorrect
        }
      } else if (index === currentPosition) {
        // Current cursor position
        className += 'bg-blue-300 text-blue-900 animate-pulse'; // Current
      } else {
        // Not yet typed
        className += 'text-gray-600'; // Untyped
      }
      
      return (
        <span key={index} className={className}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      );
    });
  };

  return (
    <div className="bg-gray-50 rounded-lg p-6 font-mono leading-loose min-h-[200px] overflow-hidden">
      <div className="whitespace-pre-wrap">
        {renderText()}
      </div>
    </div>
  );
};

export default TextDisplay;