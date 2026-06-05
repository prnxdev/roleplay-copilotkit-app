import { StateCreator } from "zustand";
import { GameState } from "../../types";
import { UiSlice } from "./types";

export const createUiSlice: StateCreator<GameState, [], [], UiSlice> = (set) => ({
  activePanel: null,
  turnsPlayed: 0,

  setActivePanel: (name, props) =>
    set((state) => ({
      activePanel: { name, props },
      turnsPlayed: state.turnsPlayed + 1,
    })),

  incrementTurns: () =>
    set((state) => ({ turnsPlayed: state.turnsPlayed + 1 })),
});
