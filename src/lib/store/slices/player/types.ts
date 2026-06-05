import { Player, Skill } from "@/types";

export interface PlayerSlice {
  player: Player;
  applyDamage: (amount: number) => void;
  heal: (amount: number) => void;
  addGold: (amount: number) => void;
  spendGold: (amount: number) => void;
  levelUp: (chosenSkill: Skill) => void;
}
