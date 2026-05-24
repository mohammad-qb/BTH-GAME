"use client";

import { motion } from "framer-motion";
import type { HistoryItem } from "../types/game.type";
import { GameBet, GameResult } from "../types/game.type";
import { MahjongTile } from "./MahjongTile";

type HistoryPanelProps = {
  history: HistoryItem[];
};

export function HistoryPanel({ history }: HistoryPanelProps) {
  return (
    <div className="rounded-2xl border border-white/8 bg-[#111827]/70 backdrop-blur-md">
      <div className="border-b border-white/8 px-5 py-4">
        <h3 className="text-sm font-semibold text-[#F9FAFB]">Hand history</h3>
      </div>

      {history.length === 0 ? (
        <p className="px-5 py-8 text-center text-sm text-[#9CA3AF]">
          No rounds yet. Place your first bet to build history.
        </p>
      ) : (
        <ul className="max-h-80 space-y-2 overflow-y-auto p-3 sm:p-4">
          {[...history].reverse().map((entry, index) => (
            <motion.li
              key={`${index}-${entry.total}-${entry.bet}`}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04, duration: 0.3 }}
              className="flex items-center gap-3 rounded-xl border border-white/6 bg-[#1F2937]/50 px-3 py-2.5"
            >
              <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
                {entry.hand.map((tile, tileIndex) => (
                  <MahjongTile
                    key={tile.id}
                    tile={tile}
                    index={tileIndex}
                    reveal={false}
                    size="sm"
                  />
                ))}
              </div>
              <div className="shrink-0 text-right">
                <p className="font-mono text-sm font-semibold tabular-nums text-[#F9FAFB]">
                  {entry.total}
                </p>
                <p className="text-[10px] uppercase tracking-wide text-[#9CA3AF]">
                  {entry.bet === GameBet.HIGHER ? "Higher" : "Lower"}
                </p>
                <p
                  className={`text-[10px] font-medium uppercase ${
                    entry.result === GameResult.WIN
                      ? "text-[#10B981]"
                      : "text-[#EF4444]"
                  }`}
                >
                  {entry.result === GameResult.WIN ? "Win" : "Loss"}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
}
