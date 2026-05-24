"use client";

import { motion } from "framer-motion";
import { calculateHandTotal } from "../engine/scoring";
import type { GameContext } from "../types/game.type";
import type { Tile } from "../types/tile.type";
import { MahjongTile } from "./MahjongTile";

type CurrentHandProps = {
  hand: Tile[];
  specialTileValues: GameContext["specialTileValues"];
  handKey?: string;
};

export function CurrentHand({
  hand,
  specialTileValues,
  handKey = "current",
}: CurrentHandProps) {
  const total = calculateHandTotal(hand, specialTileValues);

  return (
    <motion.section
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden rounded-2xl border border-white/8 bg-[#111827]/70 backdrop-blur-md"
    >
      <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
        <h2 className="font-display text-lg font-semibold text-[#F9FAFB]">
          Current hand
        </h2>
        <p className="text-sm text-[#9CA3AF]">
          Total{" "}
          <span className="font-mono text-lg font-bold tabular-nums text-[#F59E0B]">
            {total}
          </span>
        </p>
      </div>

      <div
        key={handKey}
        className="flex min-h-34 flex-wrap items-center justify-center gap-3 px-5 py-8"
      >
        {hand.length > 0 ? (
          hand.map((tile, index) => (
            <MahjongTile key={tile.id} tile={tile} index={index} size="lg" />
          ))
        ) : (
          <p className="py-4 text-sm text-[#9CA3AF]">No tiles in hand.</p>
        )}
      </div>
    </motion.section>
  );
}
