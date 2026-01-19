import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import type { TypingStats } from '../App';
import { LiveMetrics } from './LiveMetrics';

interface TypingArenaProps {
  sourceText: string;
  onComplete: (stats: TypingStats) => void;
  onBack: () => void;
}

export function TypingArena({ sourceText, onComplete, onBack }: TypingArenaProps) {
  const [typedText, setTypedText] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [currentWPM, setCurrentWPM] = useState(0);
  const [currentAccuracy, setCurrentAccuracy] = useState(100);
  const [errors, setErrors] = useState(0);
  const [focusMode, setFocusMode] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ top: 0, left: 0 });
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const characterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const textContainerRef = useRef<HTMLDivElement>(null);

  // Get personalized feedback based on current performance
  const getPersonalizedFeedback = () => {
    const progress = (typedText.length / sourceText.length) * 100;
    
    if (!isTyping) return '';
    
    if (currentWPM >= 80 && currentAccuracy >= 98) {
      return 'Incredible! You\'re on fire!';
    } else if (currentWPM >= 60 && currentAccuracy >= 95) {
      return 'Excellent speed and accuracy!';
    } else if (currentWPM >= 40 && currentAccuracy >= 90) {
      return 'Great job! Keep it up!';
    } else if (currentAccuracy < 85) {
      return 'Focus on accuracy over speed';
    } else if (currentWPM < 30) {
      return 'Take your time, accuracy is key';
    } else if (progress > 75) {
      return 'Almost there! Stay focused!';
    } else if (progress > 50) {
      return 'You\'re doing great!';
    } else if (progress > 25) {
      return 'Keep going!';
    }
    return 'Find your rhythm...';
  };

  // Create beep sound
  const playBeep = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 400;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  };

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Update cursor position based on current character
  useEffect(() => {
    const currentIndex = typedText.length;
    const charElement = characterRefs.current[currentIndex];
    const container = textContainerRef.current;
    
    if (charElement && container) {
      const charRect = charElement.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      
      setCursorPosition({
        left: charRect.left - containerRect.left,
        top: charRect.top - containerRect.top,
      });
    } else if (currentIndex === 0 && characterRefs.current[0] && container) {
      // Position at the start
      const firstChar = characterRefs.current[0];
      const charRect = firstChar.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      
      setCursorPosition({
        left: charRect.left - containerRect.left,
        top: charRect.top - containerRect.top,
      });
    }
  }, [typedText]);

  // Calculate WPM and accuracy in real-time
  useEffect(() => {
    if (!startTime || typedText.length === 0) return;

    const timeElapsedMinutes = (Date.now() - startTime) / 60000;
    const wordsTyped = typedText.length / 5; // Standard: 5 characters = 1 word
    const wpm = Math.round(wordsTyped / timeElapsedMinutes) || 0;

    let correctChars = 0;
    let errorCount = 0;
    for (let i = 0; i < typedText.length; i++) {
      if (typedText[i] === sourceText[i]) {
        correctChars++;
      } else {
        errorCount++;
      }
    }

    const accuracy = typedText.length > 0
      ? Math.round((correctChars / typedText.length) * 100)
      : 100;

    setCurrentWPM(wpm);
    setCurrentAccuracy(accuracy);
    setErrors(errorCount);
  }, [typedText, startTime, sourceText]);

  // Check for completion
  useEffect(() => {
    if (typedText.length === sourceText.length && startTime) {
      const timeElapsed = (Date.now() - startTime) / 1000;
      let correctChars = 0;
      
      for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === sourceText[i]) {
          correctChars++;
        }
      }

      const stats: TypingStats = {
        wpm: currentWPM,
        accuracy: currentAccuracy,
        timeElapsed,
        totalCharacters: sourceText.length,
        correctCharacters: correctChars,
        errors,
      };

      setTimeout(() => onComplete(stats), 500);
    }
  }, [typedText, sourceText, startTime, currentWPM, currentAccuracy, errors, onComplete]);

  const handleTyping = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;

    // Start timer on first character
    if (!startTime && newText.length > 0) {
      setStartTime(Date.now());
      setIsTyping(true);
    }

    // Check if user is trying to type more when there's an error
    if (newText.length > typedText.length && hasError) {
      // Play beep and don't allow typing
      playBeep();
      return;
    }

    // If user deleted text, check if error is fixed
    if (newText.length < typedText.length) {
      const lastChar = newText[newText.length - 1];
      const expectedChar = sourceText[newText.length - 1];
      
      if (newText.length === 0 || lastChar === expectedChar || newText.length < typedText.length) {
        setHasError(false);
      }
      setTypedText(newText);
      return;
    }

    // Check if the new character is correct
    if (newText.length > typedText.length) {
      const lastTypedChar = newText[newText.length - 1];
      const expectedChar = sourceText[newText.length - 1];
      
      if (lastTypedChar !== expectedChar) {
        // Incorrect character - set error and play beep
        setHasError(true);
        playBeep();
        setTypedText(newText);
        return;
      } else {
        // Correct character
        setHasError(false);
      }
    }

    // Prevent typing beyond source text length
    if (newText.length <= sourceText.length) {
      setTypedText(newText);
    }
  };

  const handleFocus = () => {
    setFocusMode(true);
  };

  const handleBlur = () => {
    setFocusMode(false);
  };

  const getCharacterClass = (index: number) => {
    if (index >= typedText.length) {
      return 'text-gray-400'; // Untyped
    }
    if (typedText[index] === sourceText[index]) {
      return 'text-green-600'; // Correct
    }
    return 'text-red-600 bg-red-100 rounded px-0.5'; // Incorrect
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Header */}
      <AnimatePresence>
        {!focusMode && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="p-6 flex items-center justify-between"
          >
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors font-medium"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>New Text</span>
            </button>

            <button
              onClick={() => setFocusMode(!focusMode)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium"
            >
              {focusMode ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
              <span className="hidden sm:inline">Focus Mode</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Typing Area */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          {/* Live Metrics */}
          <LiveMetrics
            wpm={currentWPM}
            accuracy={currentAccuracy}
            isVisible={isTyping && !focusMode}
          />

          {/* Text Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative bg-white rounded-3xl p-8 md:p-12 border-2 border-gray-200 shadow-2xl mb-6"
          >
            {/* Invisible Textarea for Input */}
            <textarea
              ref={inputRef}
              value={typedText}
              onChange={handleTyping}
              onFocus={handleFocus}
              onBlur={handleBlur}
              className="absolute inset-0 w-full h-full opacity-0 cursor-default resize-none rounded-3xl"
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
            />

            <div
              ref={textContainerRef}
              className="font-mono text-base md:text-lg leading-relaxed tracking-wide select-none pointer-events-none break-words relative"
              style={{ wordBreak: 'break-word' }}
            >
              {sourceText.split('').map((char, index) => (
                <span
                  key={index}
                  className={`${getCharacterClass(index)} transition-colors duration-100`}
                  ref={(el) => characterRefs.current[index] = el}
                >
                  {char}
                </span>
              ))}
              
              {/* Cursor Indicator - inside text container */}
              <motion.div
                className="absolute w-0.5 h-6 md:h-7 bg-red-600 pointer-events-none"
                animate={{
                  opacity: [1, 0.3, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  left: `${cursorPosition.left}px`,
                  top: `${cursorPosition.top}px`,
                }}
              />
            </div>
          </motion.div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden mb-6 shadow-inner">
            <motion.div
              className="h-full bg-gradient-to-r from-red-500 to-red-600"
              initial={{ width: '0%' }}
              animate={{ width: `${(typedText.length / sourceText.length) * 100}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>

          {/* Personalized Feedback */}
          <AnimatePresence mode="wait">
            {isTyping && !focusMode && (
              <motion.div
                key={getPersonalizedFeedback()}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center"
              >
                <p className="text-gray-600 text-sm font-medium">{getPersonalizedFeedback()}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error Feedback */}
          <AnimatePresence>
            {hasError && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center mt-4"
              >
                <p className="text-red-600 text-sm font-semibold bg-red-50 inline-block px-4 py-2 rounded-lg">
                  Backspace to correct the error
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Helper Text */}
          {!isTyping && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-gray-500 text-sm mt-6"
            >
              Click anywhere and start typing to begin...
            </motion.p>
          )}
        </div>
      </div>
    </div>
  );
}