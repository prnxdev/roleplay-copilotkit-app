"use client";

import { create } from "zustand";
import { GameState } from "./types";
import { createPlayerSlice, initialPlayer, createInventorySlice, initialInventory, createWorldSlice, createUiSlice, createLogSlice } from "./slices";

export const useGameStore = create<GameState>()((...args) => ({
  ...createPlayerSlice(...args),
  ...createInventorySlice(...args),
  ...createWorldSlice(...args),
  ...createUiSlice(...args),
  ...createLogSlice(...args),

  resetGame: () => {
    const [set] = args;
    set({
      player: initialPlayer,
      inventory: initialInventory,
      location: "Village Outskirts",
      locationHistory: [],
      eventLog: ["You awaken at the Village Outskirts. Your adventure begins."],
      isInCombat: false,
      turnsPlayed: 0,
      activePanel: null,
    });
  },
}));

export type { GameState } from "./types";
