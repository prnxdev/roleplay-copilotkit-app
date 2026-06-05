import { PlayerSlice, InventorySlice, WorldSlice, UiSlice, LogSlice } from "./slices";

export type GameState = PlayerSlice & InventorySlice & WorldSlice & UiSlice & LogSlice & {
  resetGame: () => void;
};
