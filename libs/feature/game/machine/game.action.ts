import { GameBet } from "../types/game.type";
import {
  createInitialSpecialTileValues,
  createShuffledDeck,
} from "../engine/deck";
import { drawHand } from "../engine/hand";
import { evaluateBet } from "../engine/scoring";
import { shuffle } from "../engine/shuffle";
import { initialGameContext } from "./game.context";
import { gameSetup } from "./game.setup";

export const gameActions = {
  startGame: gameSetup.assign(() => {
    const drawPile = createShuffledDeck();
    const { hand, remainingPile } = drawHand(drawPile);

    return {
      ...initialGameContext,
      currentHand: hand,
      drawPile: remainingPile,
      specialTileValues: createInitialSpecialTileValues(),
    };
  }),

  betHigher: gameSetup.assign(({ context }) => {
    return evaluateBet(context, GameBet.HIGHER);
  }),

  betLower: gameSetup.assign(({ context }) => {
    return evaluateBet(context, GameBet.LOWER);
  }),

  shuffleDeck: gameSetup.assign(({ context }) => {
    const freshDeck = createShuffledDeck();

    return {
      drawPile: shuffle([...freshDeck, ...context.discardPile]),
      discardPile: [],
      reshuffleRemaining: context.reshuffleRemaining - 1,
    };
  }),

  resetGame: gameSetup.assign(() => initialGameContext),
};
