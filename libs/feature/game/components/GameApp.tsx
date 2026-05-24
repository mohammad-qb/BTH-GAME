"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { saveScore } from "@/libs/game/leaderboard";
import { GameEventType } from "../types/event.type";
import { useGame } from "../hooks/useGame";
import { GameOverScreen } from "./GameOverScreen";
import { GameScreen } from "./GameScreen";
import { LandingPage } from "./LandingPage";

export function GameApp() {
  const game = useGame();
  const savedScoreRef = useRef(false);

  useEffect(() => {
    if (!game.isGameOver) {
      savedScoreRef.current = false;
      return;
    }
    if (savedScoreRef.current) return;
    savedScoreRef.current = true;
    saveScore(game.context.score);
  }, [game.isGameOver, game.context.score]);

  const startGame = () => {
    game.send({ type: GameEventType.START_GAME });
  };

  return (
    <div className="relative min-h-full flex-1 bg-[#0B1020]">
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12)_0%,transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(245,158,11,0.08)_0%,transparent_50%)]"
        aria-hidden
      />

      <AnimatePresence mode="wait">
        {game.isIdle ? (
          <LandingPage key="landing" onStartGame={startGame} />
        ) : (
          <GameScreen key="game" {...game} />
        )}
      </AnimatePresence>

      <GameOverScreen
        score={game.context.score}
        visible={game.isGameOver}
        onPlayAgain={() => game.send({ type: GameEventType.START_GAME })}
        onExit={() => game.send({ type: GameEventType.EXIT })}
      />
    </div>
  );
}
