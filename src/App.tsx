import { useState, useEffect } from 'react';
import { LandingScreen } from './components/LandingScreen';
import { TypingArena } from './components/TypingArena';
import { ResultsModal } from './components/ResultsModal';

type AppMode = 'landing' | 'typing' | 'completed';

export interface TypingStats {
  wpm: number;
  accuracy: number;
  timeElapsed: number;
  totalCharacters: number;
  correctCharacters: number;
  errors: number;
}

export default function App() {
  const [mode, setMode] = useState<AppMode>('landing');
  const [sourceText, setSourceText] = useState('');
  const [finalStats, setFinalStats] = useState<TypingStats | null>(null);

  const handleStartTyping = (text: string) => {
    setSourceText(text);
    setMode('typing');
  };

  const handleComplete = (stats: TypingStats) => {
    setFinalStats(stats);
    setMode('completed');
  };

  const handleTryAgain = () => {
    setMode('typing');
    setFinalStats(null);
  };

  const handleNewText = () => {
    setMode('landing');
    setSourceText('');
    setFinalStats(null);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {mode === 'landing' && <LandingScreen onStart={handleStartTyping} />}
      
      {mode === 'typing' && (
        <TypingArena
          sourceText={sourceText}
          onComplete={handleComplete}
          onBack={handleNewText}
        />
      )}

      {mode === 'completed' && finalStats && (
        <ResultsModal
          stats={finalStats}
          onTryAgain={handleTryAgain}
          onNewText={handleNewText}
        />
      )}
    </div>
  );
}