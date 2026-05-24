"use client";

import { AnimatePresence, motion } from "framer-motion";

type GameOverScreenProps = {
  score: number;
  visible: boolean;
  onPlayAgain: () => void;
  onExit: () => void;
};

export function GameOverScreen({
  score,
  visible,
  onPlayAgain,
  onExit,
}: GameOverScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1020]/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="w-full max-w-md rounded-2xl border border-white/8 bg-[#111827] p-8 shadow-2xl"
          >
            <p className="text-center text-xs font-medium uppercase tracking-[0.25em] text-[#F59E0B]">
              Game over
            </p>
            <h2 className="mt-2 text-center font-display text-3xl font-semibold text-[#F9FAFB]">
              Final score
            </h2>
            <p className="mt-4 text-center font-mono text-5xl font-bold tabular-nums text-[#10B981]">
              {score}
            </p>
            <p className="mt-3 text-center text-sm text-[#9CA3AF]">
              Honor tiles reached their limits or reshuffles are exhausted.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onPlayAgain}
                className="w-full rounded-2xl bg-[#10B981] py-3.5 text-sm font-semibold text-white hover:bg-[#059669]"
              >
                Play again
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onExit}
                className="w-full rounded-2xl border border-white/8 bg-[#1F2937] py-3.5 text-sm font-semibold text-[#9CA3AF] hover:text-[#F9FAFB]"
              >
                Back to home
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
