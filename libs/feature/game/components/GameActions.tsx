"use client";

import { motion } from "framer-motion";
import { GameEventType } from "../types/event.type";
import type { GameEvent } from "../machine/game.setup";

type GameActionsProps = {
  isPlaying: boolean;
  currentTotal: number;
  onSend: (event: GameEvent) => void;
};

const buttonBase =
  "w-full rounded-2xl px-4 py-3.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:min-w-[140px]";

export function GameActions({
  isPlaying,
  currentTotal,
  onSend,
}: GameActionsProps) {
  return (
    <div className="space-y-4">
      {isPlaying && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-sm text-[#9CA3AF]"
        >
          Will the <span className="font-medium text-[#F9FAFB]">next</span> hand
          total be higher or lower than{" "}
          <span className="font-mono font-semibold text-[#F59E0B]">
            {currentTotal}
          </span>
          ?
        </motion.p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <motion.button
          type="button"
          disabled={!isPlaying}
          whileHover={isPlaying ? { scale: 1.02 } : undefined}
          whileTap={isPlaying ? { scale: 0.98 } : undefined}
          onClick={() => onSend({ type: GameEventType.BET_LOWER })}
          className={`${buttonBase} border border-white/12 bg-[#1F2937] text-[#F9FAFB] hover:border-white/20 hover:bg-[#374151]`}
        >
          Bet lower
        </motion.button>

        <motion.button
          type="button"
          disabled={!isPlaying}
          whileHover={isPlaying ? { scale: 1.02 } : undefined}
          whileTap={isPlaying ? { scale: 0.98 } : undefined}
          onClick={() => onSend({ type: GameEventType.BET_HIGHER })}
          className={`${buttonBase} bg-[#10B981] text-white hover:bg-[#059669]`}
        >
          Bet higher
        </motion.button>
      </div>
    </div>
  );
}
