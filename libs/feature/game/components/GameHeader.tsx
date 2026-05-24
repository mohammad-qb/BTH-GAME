"use client";

import { motion } from "framer-motion";

type GameHeaderProps = {
  score: number;
  onExit: () => void;
  showExit?: boolean;
};

export function GameHeader({
  score,
  onExit,
  showExit = true,
}: GameHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mb-6 flex items-center justify-between gap-4"
    >
      {showExit ? (
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onExit}
          className="rounded-xl border border-white/8 bg-[#1F2937]/80 px-4 py-2 text-sm font-medium text-[#9CA3AF] transition hover:border-white/15 hover:text-[#F9FAFB]"
        >
          Exit
        </motion.button>
      ) : (
        <div className="w-[72px]" />
      )}

      <div className="text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9CA3AF]">
          Mahjong Hand Betting
        </p>
      </div>

      <div className="rounded-2xl border border-[#10B981]/30 bg-[#10B981]/10 px-4 py-2 text-right">
        <p className="text-[10px] font-medium uppercase tracking-wider text-[#10B981]">
          Score
        </p>
        <p className="font-mono text-xl font-bold tabular-nums text-[#F9FAFB]">
          {score}
        </p>
      </div>
    </motion.header>
  );
}
