import { GameContext } from "../types/game.type";

export const TOTAL_RESHUFFLES = 3;

export const initialGameContext: GameContext = {
  currentHand: [],
  nextHand: [],
  drawPile: [],
  discardPile: [],
  history: [],
  score: 0,
  reshuffleRemaining: TOTAL_RESHUFFLES,
  specialTileValues: {},
  lastResult: null,
};
