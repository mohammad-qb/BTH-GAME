"use client";

import { motion } from "framer-motion";

type GameStatsProps = {
  drawPileCount: number;
  discardPileCount: number;
  reshuffleRemaining: number;
  totalReshuffles: number;
};

function KpiItem({
  label,
  value,
  delay,
}: {
  label: string;
  value: number | string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="flex min-w-0 flex-1 flex-col items-center justify-center px-3 py-4 text-center sm:px-4"
    >
      <p className="font-mono text-2xl font-bold tabular-nums text-[#F9FAFB] sm:text-3xl">
        {value}
      </p>
      <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-[#9CA3AF] sm:text-xs">
        {label}
      </p>
    </motion.div>
  );
}

export function GameStats({
  drawPileCount,
  discardPileCount,
  reshuffleRemaining,
  totalReshuffles,
}: GameStatsProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mb-6 overflow-hidden rounded-2xl border border-white/8 bg-[#111827]/80 backdrop-blur-md"
      aria-label="Deck statistics"
    >
      <div className="grid grid-cols-3 divide-x divide-white/8">
        <KpiItem label="Draw pile" value={drawPileCount} delay={0.05} />
        <KpiItem label="Discard pile" value={discardPileCount} delay={0.1} />
        <KpiItem
          label="Reshuffles"
          value={`${reshuffleRemaining}/${totalReshuffles}`}
          delay={0.15}
        />
      </div>
    </motion.section>
  );
}
