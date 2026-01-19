import { useState } from 'react';
import { motion } from 'motion/react';
import { Keyboard, Sparkles } from 'lucide-react';

interface LandingScreenProps {
  onStart: (text: string) => void;
}

const SAMPLE_TEXTS = [
  "The quick brown fox jumps over the lazy dog. This pangram contains every letter of the alphabet at least once.",
  "In the midst of chaos, there is also opportunity. Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "Technology is best when it brings people together. The advance of technology is based on making it fit in so that you don't really even notice it.",
];

const normalizeText = (input: string): string => {
  return input
    .replace(/[\u2018\u2019]/g, "'") // Smart single quotes
    .replace(/[\u201C\u201D]/g, '"') // Smart double quotes
    .replace(/[\u2013\u2014]/g, '-') // En-dash and Em-dash
    .replace(/\u2026/g, '...');      // Ellipsis
};

export function LandingScreen({ onStart }: LandingScreenProps) {
  const [text, setText] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  const handleStart = () => {
    const trimmedText = text.trim();
    if (trimmedText.length > 0) {
      onStart(normalizeText(trimmedText));
    }
  };

  const handleUseSample = (sampleText: string) => {
    setText(sampleText);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-50 via-white to-gray-100"
    >
      <div className="w-full max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Keyboard className="w-12 h-12 text-red-600" strokeWidth={1.5} />
            <h1 className="text-5xl font-bold text-gray-900">
              TypeFlow
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Master your typing speed with custom text practice
          </p>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-white rounded-3xl shadow-2xl border border-gray-200 p-8"
        >
          <label className="block mb-4">
            <span className="text-gray-700 text-sm font-medium mb-2 block">
              Paste your text here to begin
            </span>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste any text you'd like to practice with..."
              className="w-full h-48 bg-gray-50 border border-gray-300 rounded-2xl p-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all resize-none font-mono text-sm"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.ctrlKey) {
                  handleStart();
                }
              }}
            />
          </label>

          {/* Sample Texts */}
          <div className="mb-6">
            <p className="text-gray-500 text-xs mb-3 uppercase tracking-wide font-semibold">
              Quick Start Samples
            </p>
            <div className="grid grid-cols-1 gap-2">
              {SAMPLE_TEXTS.map((sample, index) => (
                <button
                  key={index}
                  onClick={() => handleUseSample(sample)}
                  className="text-left p-3 bg-gray-50 hover:bg-gray-100 border border-gray-200 hover:border-red-500 rounded-xl transition-all text-xs text-gray-600 hover:text-gray-900 truncate"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>

          {/* Start Button */}
          <motion.button
            onClick={handleStart}
            disabled={text.trim().length === 0}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-red-600 hover:bg-red-700 rounded-xl font-semibold text-white shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all relative overflow-hidden"
          >
            <span className="relative z-10">
              {text.trim().length === 0 ? 'Enter text to start' : 'Start Typing →'}
            </span>
          </motion.button>

          <p className="text-center text-gray-500 text-xs mt-4">
            Press <kbd className="px-2 py-1 bg-gray-200 rounded text-red-600 font-semibold">Ctrl</kbd> +{' '}
            <kbd className="px-2 py-1 bg-gray-200 rounded text-red-600 font-semibold">Enter</kbd> to start
          </p>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center text-gray-500 text-sm mt-8"
        >
          No ads. No bloat. Just pure typing practice.
        </motion.p>
      </div>
    </motion.div>
  );
}