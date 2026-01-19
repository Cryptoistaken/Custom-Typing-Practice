import { motion } from 'motion/react';
import { Trophy, Target, Clock, Zap, CheckCircle, XCircle, RotateCcw, FileText } from 'lucide-react';
import type { TypingStats } from '../App';

interface ResultsModalProps {
  stats: TypingStats;
  onTryAgain: () => void;
  onNewText: () => void;
}

export function ResultsModal({ stats, onTryAgain, onNewText }: ResultsModalProps) {
  const getPerformanceMessage = () => {
    if (stats.wpm >= 80 && stats.accuracy >= 95) return 'Outstanding Performance!';
    if (stats.wpm >= 60 && stats.accuracy >= 90) return 'Great Job!';
    if (stats.wpm >= 40 && stats.accuracy >= 85) return 'Well Done!';
    if (stats.wpm >= 20 && stats.accuracy >= 80) return 'Keep Practicing!';
    return 'Good Start!';
  };

  const getDetailedFeedback = () => {
    const messages = [];
    
    if (stats.wpm >= 80) {
      messages.push('Your typing speed is exceptional');
    } else if (stats.wpm >= 60) {
      messages.push('Great typing speed! Keep it up');
    } else if (stats.wpm >= 40) {
      messages.push('Good speed. Practice more to improve');
    } else {
      messages.push('Focus on building your speed gradually');
    }
    
    if (stats.accuracy >= 98) {
      messages.push('Perfect accuracy');
    } else if (stats.accuracy >= 95) {
      messages.push('Excellent accuracy');
    } else if (stats.accuracy >= 90) {
      messages.push('Good accuracy. Slow down slightly for better precision');
    } else if (stats.accuracy >= 85) {
      messages.push('Try to improve accuracy by typing slower');
    } else {
      messages.push('Focus on accuracy before speed');
    }
    
    if (stats.errors === 0) {
      messages.push('Flawless! Zero errors');
    } else if (stats.errors <= 3) {
      messages.push('Almost perfect! Just a few mistakes');
    }
    
    return messages;
  };

  const getGrade = () => {
    const score = (stats.wpm * 0.6) + (stats.accuracy * 0.4);
    if (score >= 90) return 'S';
    if (score >= 80) return 'A';
    if (score >= 70) return 'B';
    if (score >= 60) return 'C';
    return 'D';
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm z-50"
    >
      <motion.div
        initial={{ scale: 0.8, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: 'spring', duration: 0.6 }}
        className="w-full max-w-2xl bg-white rounded-3xl border-2 border-gray-200 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-8 text-center border-b-2 border-gray-200">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <Trophy className="w-16 h-16 mx-auto mb-4 text-gray-900" />
          </motion.div>
          <h2 className="text-4xl font-bold mb-2 text-gray-900">
            {getPerformanceMessage()}
          </h2>
          <p className="text-gray-600">You've completed the typing test</p>
        </div>

        {/* Stats Grid */}
        <div className="p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {/* WPM */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-4 border-2 border-gray-900 text-center shadow-lg"
            >
              <Zap className="w-6 h-6 text-gray-900 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gray-900 mb-1">{stats.wpm}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">WPM</p>
            </motion.div>

            {/* Accuracy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-4 border-2 border-red-600 text-center shadow-lg"
            >
              <Target className="w-6 h-6 text-red-600 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gray-900 mb-1">{stats.accuracy}%</p>
              <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Accuracy</p>
            </motion.div>

            {/* Time */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl p-4 border-2 border-gray-400 text-center shadow-lg"
            >
              <Clock className="w-6 h-6 text-gray-600 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gray-900 mb-1">
                {Math.round(stats.timeElapsed)}s
              </p>
              <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Time</p>
            </motion.div>

            {/* Grade */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-2xl p-4 border-2 border-gray-900 text-center shadow-lg"
            >
              <Trophy className="w-6 h-6 text-gray-900 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gray-900 mb-1">{getGrade()}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Grade</p>
            </motion.div>
          </div>

          {/* Detailed Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="bg-gray-50 rounded-2xl p-6 mb-6 border border-gray-200"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-gray-900" />
                <div>
                  <p className="text-gray-500">Correct</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {stats.correctCharacters}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <XCircle className="w-5 h-5 text-red-600" />
                <div>
                  <p className="text-gray-500">Errors</p>
                  <p className="text-lg font-semibold text-gray-900">{stats.errors}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gray-900" />
                <div>
                  <p className="text-gray-500">Total</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {stats.totalCharacters}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Personalized Feedback */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200"
          >
            <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">
              Performance Analysis
            </h3>
            <div className="space-y-2">
              {getDetailedFeedback().map((message, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + (index * 0.1) }}
                  className="text-sm text-gray-700"
                >
                  • {message}
                </motion.p>
              ))}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onTryAgain}
              className="flex items-center justify-center gap-2 py-4 bg-red-600 hover:bg-red-700 rounded-xl font-semibold text-white shadow-lg transition-all"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Try Again</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onNewText}
              className="flex items-center justify-center gap-2 py-4 bg-gray-200 hover:bg-gray-300 rounded-xl font-semibold text-gray-900 shadow-lg transition-all"
            >
              <FileText className="w-5 h-5" />
              <span>New Text</span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}