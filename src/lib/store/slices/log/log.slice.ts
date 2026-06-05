import { StateCreator } from "zustand";
import { GameState } from "../../types";
import { LogSlice } from "./types";

export const createLogSlice: StateCreator<GameState, [], [], LogSlice> = (set) => ({
  eventLog: ["You awaken at the Village Outskirts. Your adventure begins."],

  logEvent: (text) =>
    set((state) => ({
      eventLog: [...state.eventLog.slice(-49), text],
    })),
});
