import { initialGameContext } from "./game.context";
import { GameEventType } from "../types/event.type";
import { gameActions } from "./game.action";
import { gameGuards } from "./game.guard";
import { gameSetup } from "./game.setup";

export const gameMachine = gameSetup
  .extend({
    actions: gameActions,
    guards: gameGuards,
  })
  .createMachine({
    /** @xstate-layout N4IgpgJg5mDOIC5RQIYFswDpYAsCuAZgQDYCWAdlAMQDaADALqKgAOA9rKQC6lvnMgAHogBMAFgCMmMQHY6sgGwBOABwyRCmUpkAaEAE9EEgKxSJM48YUm6AZgUaJYgL7O9qDNnxEylWhKYkEHZOHj4BYQRxKVl5GWU1DS1dA0QlEUwFFRUTCXsFOgtbGVc3EHI2CDgBDzABEO5efiDIgFoFPUMEdtd3dCxSCGI6oIaw5tBIpSVMGS0lW2zzc3FO0TExTBURSzFVYxU6OjUXMtrMFmIUfQooeo5G8JbESQVMCQkRRctrSxUFYxrBBKOiYWxfA62Y55WwbXogc4AJzYeHIEAASnA8MQuPdQk0IogZFIRCI6OkRCZLOY7ECJP8wYsPhIFLZjEpNBJ4edcIQSLc8Y8JkIXiIgTl3jkVJZYUyRNpuf1MLUAPIANzAiMF40JCFe70+3ysVP+gNSCCcKi2EnJALyYlsSjEIhUpWcQA */
    id: "game",
    initial: "idle",
    context: initialGameContext,

    states: {
      idle: {
        on: {
          [GameEventType.START_GAME]: {
            target: "playing",
            actions: "startGame",
          },
        },
      },

      playing: {
        on: {
          [GameEventType.BET_HIGHER]: {
            target: "roundResult",
            actions: "betHigher",
          },

          [GameEventType.BET_LOWER]: {
            target: "roundResult",
            actions: "betLower",
          },

          [GameEventType.EXIT]: {
            target: "idle",
            actions: "resetGame",
          },
        },
      },

      roundResult: {
        always: [
          {
            target: "gameOver",
            guard: "isGameOver",
          },
          {
            target: "shuffling",
            guard: "needsShuffle",
          },
          {
            target: "playing",
          },
        ],

        on: {
          [GameEventType.EXIT]: {
            target: "idle",
            actions: "resetGame",
          },
        },
      },

      shuffling: {
        entry: "shuffleDeck",

        always: [
          {
            target: "gameOver",
            guard: "isGameOver",
          },
          {
            target: "playing",
          },
        ],
      },

      gameOver: {
        on: {
          [GameEventType.START_GAME]: {
            target: "playing",
            actions: "startGame",
          },

          [GameEventType.EXIT]: {
            target: "idle",
            actions: "resetGame",
          },
        },
      },
    },
  });
