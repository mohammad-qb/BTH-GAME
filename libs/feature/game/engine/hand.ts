import { Tile } from "../types/tile.type";

const HAND_SIZE = 5;

export function drawHand(drawPile: Tile[]): {
  hand: Tile[];
  remainingPile: Tile[];
} {
  return {
    hand: drawPile.slice(0, HAND_SIZE),
    remainingPile: drawPile.slice(HAND_SIZE),
  };
}
