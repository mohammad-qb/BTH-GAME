"use client";

import { AnimatePresence, motion } from "framer-motion";
import { GameResult } from "../types/game.type";

type RoundResultProps = {
  result: GameResult | null;
  visible: boolean;
};

export function RoundResult({ result, visible }: RoundResultProps) {
  const isWin = result === GameResult.WIN;

  return (
    <AnimatePresence>
      {visible && result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 8 }}
          transition={{ duration: 0.35 }}
          className={`rounded-2xl border px-5 py-4 text-center ${
            isWin
              ? "border-[#10B981]/40 bg-[#10B981]/15"
              : "border-[#EF4444]/40 bg-[#EF4444]/15"
          }`}
        >
          <p
            className={`text-lg font-semibold ${
              isWin ? "text-[#10B981]" : "text-[#EF4444]"
            }`}
          >
            {isWin ? "You won this round!" : "You lost this round"}
          </p>
          <p className="mt-1 text-sm text-[#9CA3AF]">
            {isWin
              ? "Score increased. Honor tile values adjusted."
              : "No score change. Honor tile values decreased."}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
