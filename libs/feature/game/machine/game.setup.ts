import { setup } from "xstate";
import type { GameContext } from "../types/game.type";
import { GameEventType } from "../types/event.type";

export type GameEvent =
  | { type: GameEventType.START_GAME }
  | { type: GameEventType.BET_HIGHER }
  | { type: GameEventType.BET_LOWER }
  | { type: GameEventType.NEXT_ROUND }
  | { type: GameEventType.EXIT };

export const gameSetup = setup({
  types: {
    context: {} as GameContext,
    events: {} as GameEvent,
  },
});
