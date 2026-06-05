import { ActivePanel } from "@/types";

export interface UiSlice {
  activePanel: ActivePanel | null;
  turnsPlayed: number;
  setActivePanel: (name: string, props: unknown) => void;
  incrementTurns: () => void;
}
