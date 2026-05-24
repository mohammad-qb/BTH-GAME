import { useEffect } from "react";
import { useMachine } from "@xstate/react";
import { gameMachine } from "../machine/game.machine";

export function useGame() {
  const [state, send] = useMachine(gameMachine);

  useEffect(() => {
    console.log(state.value, state.context);
  }, [state]);

  return {
    state,
    context: state.context,
    send,
    isIdle: state.matches("idle"),
    isPlaying: state.matches("playing"),
    isRoundResult: state.matches("roundResult"),
    isShuffling: state.matches("shuffling"),
    isGameOver: state.matches("gameOver"),
  };
}
