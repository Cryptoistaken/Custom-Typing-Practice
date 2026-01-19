import { motion, AnimatePresence } from 'motion/react';
import { Gauge, Target } from 'lucide-react';

interface LiveMetricsProps {
  wpm: number;
  accuracy: number;
  isVisible: boolean;
}

export function LiveMetrics({ wpm, accuracy, isVisible }: LiveMetricsProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-center gap-8 mb-8"
        >
          {/* WPM */}
          <motion.div
            className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl border-2 border-gray-900 shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            <Gauge className="w-5 h-5 text-gray-900" />
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">WPM</p>
              <motion.p
                key={wpm}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                className="text-2xl font-bold text-gray-900"
              >
                {wpm}
              </motion.p>
            </div>
          </motion.div>

          {/* Accuracy */}
          <motion.div
            className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl border-2 border-red-600 shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            <Target className="w-5 h-5 text-red-600" />
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Accuracy</p>
              <motion.p
                key={accuracy}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                className="text-2xl font-bold text-gray-900"
              >
                {accuracy}%
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}