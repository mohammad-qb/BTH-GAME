import {
  GameBet,
  GameContext,
  GameResult,
  SpecialTileValues,
} from "../types/game.type";
import { Tile, TileCategory } from "../types/tile.type";
import { drawHand } from "./hand";

export function calculateTileValue(
  tile: Tile,
  specialTileValues: SpecialTileValues,
): number {
  if (tile.category === TileCategory.NUMBER) {
    return tile.value;
  }

  return specialTileValues[tile.id] ?? 5;
}

export function calculateHandTotal(
  hand: Tile[],
  specialTileValues: SpecialTileValues,
): number {
  return hand.reduce((total, tile) => {
    return total + calculateTileValue(tile, specialTileValues);
  }, 0);
}

export function updateSpecialTileValues(params: {
  hand: Tile[];
  specialTileValues: SpecialTileValues;
  result: GameResult;
}): SpecialTileValues {
  const { hand, specialTileValues, result } = params;

  const updatedValues = { ...specialTileValues };

  for (const tile of hand) {
    if (tile.category === TileCategory.NUMBER) continue;

    const currentValue = updatedValues[tile.id] ?? 5;

    updatedValues[tile.id] =
      result === GameResult.WIN ? currentValue + 1 : currentValue - 1;
  }

  return updatedValues;
}

export function evaluateBet(
  context: GameContext,
  bet: GameBet,
): Partial<GameContext> {
  const { hand: nextHand, remainingPile } = drawHand(context.drawPile);

  const currentTotal = calculateHandTotal(
    context.currentHand,
    context.specialTileValues,
  );

  const nextTotal = calculateHandTotal(nextHand, context.specialTileValues);

  const isWin =
    bet === GameBet.HIGHER
      ? nextTotal > currentTotal
      : nextTotal < currentTotal;

  const result = isWin ? GameResult.WIN : GameResult.LOSE;

  const specialTileValues = updateSpecialTileValues({
    hand: nextHand,
    specialTileValues: context.specialTileValues,
    result,
  });

  return {
    nextHand,
    drawPile: remainingPile,

    score: isWin ? context.score + 1 : context.score,

    specialTileValues,

    history: [
      ...context.history,
      {
        hand: nextHand,
        total: nextTotal,
        bet,
        result,
      },
    ],

    discardPile: [...context.discardPile, ...context.currentHand],

    currentHand: nextHand,

    lastResult: result,
  };
}
