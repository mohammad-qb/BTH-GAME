import type { GameContext } from "../types/game.type";
import type { GameEvent } from "./game.setup";

type GuardParams = { context: GameContext; event: GameEvent };

export const gameGuards = {
  needsShuffle: ({ context }: GuardParams) => {
    return context.drawPile.length < 3;
  },

  isGameOver: ({ context }: GuardParams) => {
    const values = Object.values(context.specialTileValues);

    const tileReachedLimit = values.some((value) => value <= 0 || value >= 10);

    return tileReachedLimit || context.reshuffleRemaining <= 0;
  },
};
