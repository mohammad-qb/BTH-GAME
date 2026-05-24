import { Hand } from "./hand.type";
import { Tile } from "./tile.type";

export enum GameResult {
  WIN = "WIN",
  LOSE = "LOSE",
}

export enum GameBet {
  HIGHER = "HIGHER",
  LOWER = "LOWER",
}

export type HistoryItem = {
  hand: Tile[];
  total: number;
  bet: GameBet;
  result: GameResult;
};

export type SpecialTileValues = Record<string, number>;

export type GameContext = {
  currentHand: Tile[];

  nextHand: Tile[];

  drawPile: Tile[];

  discardPile: Tile[];

  history: HistoryItem[];

  score: number;

  reshuffleRemaining: number;

  specialTileValues: SpecialTileValues;

  lastResult: GameResult | null;
};
