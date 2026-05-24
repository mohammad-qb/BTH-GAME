"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  loadLeaderboard,
  toRankedList,
  type RankedLeaderboardEntry,
} from "@/libs/game/leaderboard";
import { MahjongTile } from "./MahjongTile";
import { TileCategory, DragonType, WindType } from "../types/tile.type";

const rankStyles: Record<number, string> = {
  1: "bg-[#F59E0B]/25 text-[#F59E0B] ring-1 ring-[#F59E0B]/40",
  2: "bg-white/10 text-[#F9FAFB]",
  3: "bg-[#10B981]/15 text-[#10B981]",
};

const demoTiles = [
  {
    id: "demo-dragon",
    label: "Red Dragon",
    category: TileCategory.DRAGON,
    dragonType: DragonType.RED,
  },
  {
    id: "demo-wind",
    label: "East Wind",
    category: TileCategory.WIND,
    windType: WindType.EAST,
  },
  {
    id: "demo-7",
    label: "7",
    category: TileCategory.NUMBER,
    value: 7,
  },
  {
    id: "demo-5",
    label: "5",
    category: TileCategory.NUMBER,
    value: 5,
  },
] as const;

type LandingPageProps = {
  onStartGame: () => void;
};

export function LandingPage({ onStartGame }: LandingPageProps) {
  const [leaderboard, setLeaderboard] = useState<RankedLeaderboardEntry[]>([]);

  useEffect(() => {
    const refresh = () => setLeaderboard(toRankedList(loadLeaderboard()));
    refresh();
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, []);
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex min-h-full flex-1 items-center justify-center px-4 py-12 sm:py-20"
    >
      <div className="w-full max-w-lg">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center sm:text-left"
        >
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#10B981]">
            Premium mahjong betting
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#F9FAFB] sm:text-5xl">
            Hand Betting Game
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF]">
            Bet higher or lower on each five-tile hand. Dragon and wind tiles
            shift in value as you win or lose — climb the leaderboard before
            reshuffles run out.
          </p>
          <div className="mt-8 flex justify-center gap-2 sm:justify-start">
            {demoTiles.map((tile, i) => (
              <MahjongTile key={tile.id} tile={tile} index={i} size="md" />
            ))}
          </div>
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.45 }}
          className="overflow-hidden rounded-2xl border border-white/8 bg-[#111827]/80 shadow-xl backdrop-blur-md"
        >
          <div className="border-b border-white/8 p-6">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onStartGame}
              className="w-full rounded-2xl bg-[#10B981] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/30 hover:bg-[#059669]"
            >
              New game
            </motion.button>
            <p className="mt-3 text-center text-xs text-[#9CA3AF]">
              Draw hands, place your bet, and climb the ranks.
            </p>
          </div>

          <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-[#F9FAFB]">
                Leaderboard
              </h2>
              <span className="text-xs text-[#9CA3AF]">Top 5</span>
            </div>

            {leaderboard.length > 0 ? (
              <ol className="space-y-2">
                {leaderboard.map((entry, index) => (
                  <motion.li
                    key={`${entry.rank}-${entry.name}-${entry.score}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.06, duration: 0.3 }}
                    className="flex items-center gap-3 rounded-xl border border-white/6 bg-[#1F2937]/60 px-3.5 py-2.5"
                  >
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                        rankStyles[entry.rank] ?? "bg-white/5 text-[#9CA3AF]"
                      }`}
                    >
                      {entry.rank}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-medium text-[#F9FAFB]">
                      {entry.name}
                    </span>
                    <span className="shrink-0 font-mono text-sm tabular-nums text-[#F59E0B]">
                      {entry.score.toLocaleString()}
                    </span>
                  </motion.li>
                ))}
              </ol>
            ) : (
              <p className="py-8 text-center text-sm text-[#9CA3AF]">
                No scores yet. Finish a game to appear here.
              </p>
            )}
          </div>
        </motion.section>
      </div>
    </motion.main>
  );
}
