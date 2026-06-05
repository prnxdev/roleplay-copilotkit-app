import { StateCreator } from "zustand";
import { GameState } from "../../types";
import { WorldSlice } from "./types";

export const createWorldSlice: StateCreator<GameState, [], [], WorldSlice> = (set) => ({
  location: "Village Outskirts",
  locationHistory: [],
  isInCombat: false,

  setLocation: (location) =>
    set((state) => ({
      location,
      locationHistory: [...state.locationHistory.slice(-9), state.location],
    })),

  setInCombat: (value) => set({ isInCombat: value }),
});
