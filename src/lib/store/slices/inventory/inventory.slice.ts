import { StateCreator } from "zustand";
import { Item } from "@/types";
import { GameState } from "../../types";
import { InventorySlice } from "./types";

export const initialInventory: Item[] = [
  { id: 1, name: "Rusty Sword", type: "weapon", value: 5, description: "A worn blade, but it'll do.", equipped: true },
  { id: 2, name: "Health Potion", type: "consumable", value: 10, description: "Restores 15 HP when consumed." },
];

export const createInventorySlice: StateCreator<GameState, [], [], InventorySlice> = (set) => ({
  inventory: initialInventory,

  addItem: (item: Item) =>
    set((state) => ({ inventory: [...state.inventory, item] })),

  removeItem: (id: number) =>
    set((state) => ({ inventory: state.inventory.filter((i) => i.id !== id) })),
});
