import { Item } from "@/types";

export interface InventorySlice {
  inventory: Item[];
  addItem: (item: Item) => void;
  removeItem: (id: number) => void;
}
