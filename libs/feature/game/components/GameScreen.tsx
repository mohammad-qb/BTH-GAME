"use client";

import { motion } from "framer-motion";
import { calculateHandTotal } from "../engine/scoring";
import { GameEventType } from "../types/event.type";
import type { useGame } from "../hooks/useGame";
import { CurrentHand } from "./CurrentHand";
import { GameActions } from "./GameActions";
import { GameHeader } from "./GameHeader";
import { GameStats } from "./GameStats";
import { HistoryPanel } from "./HistoryPanel";
import { RoundResult } from "./RoundResult";
import { TOTAL_RESHUFFLES } from "../machine/game.context";

type GameScreenProps = ReturnType<typeof useGame>;

export function GameScreen({
  context,
  send,
  isPlaying,
  isRoundResult,
  isShuffling,
}: GameScreenProps) {
  const currentTotal = calculateHandTotal(
    context.currentHand,
    context.specialTileValues,
  );

  const handKey = context.currentHand.map((t) => t.id).join("-");

  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4 }}
      className="flex min-h-full flex-1 justify-center px-4 py-8 sm:py-12"
    >
      <div className="w-full max-w-6xl">
        <GameHeader
          score={context.score}
          onExit={() => send({ type: GameEventType.EXIT })}
        />

        {isShuffling && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-4 rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-4 py-2 text-center text-sm text-[#F59E0B]"
          >
            Reshuffling deck…
          </motion.p>
        )}

        <div className="">
          <GameStats
            drawPileCount={context.drawPile.length}
            discardPileCount={context.discardPile.length}
            reshuffleRemaining={context.reshuffleRemaining}
            totalReshuffles={TOTAL_RESHUFFLES}
          />
          <div className="space-y-6">
            <CurrentHand
              hand={context.currentHand}
              specialTileValues={context.specialTileValues}
              handKey={handKey}
            />

            <RoundResult result={context.lastResult} visible={isRoundResult} />

            <GameActions
              isPlaying={isPlaying}
              currentTotal={currentTotal}
              onSend={send}
            />

            <HistoryPanel history={context.history} />
          </div>
        </div>
      </div>
    </motion.main>
  );
}
