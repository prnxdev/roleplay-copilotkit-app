import { StateCreator } from "zustand";
import { Player, Skill } from "@/types";
import { GameState } from "../../types";
import { PlayerSlice } from "./types";

export const initialPlayer: Player = {
  name: "Adventurer",
  class: "Wanderer",
  hp: 30,
  maxHp: 30,
  level: 1,
  xp: 0,
  gold: 15,
  skills: [],
};

export const createPlayerSlice: StateCreator<GameState, [], [], PlayerSlice> = (set) => ({
  player: initialPlayer,

  applyDamage: (amount) =>
    set((state) => ({
      player: { ...state.player, hp: Math.max(0, state.player.hp - amount) },
    })),

  heal: (amount) =>
    set((state) => ({
      player: { ...state.player, hp: Math.min(state.player.maxHp, state.player.hp + amount) },
    })),

  addGold: (amount) =>
    set((state) => ({
      player: { ...state.player, gold: state.player.gold + amount },
    })),

  spendGold: (amount) =>
    set((state) => ({
      player: { ...state.player, gold: Math.max(0, state.player.gold - amount) },
    })),

  levelUp: (chosenSkill: Skill) =>
    set((state) => ({
      player: {
        ...state.player,
        level: state.player.level + 1,
        maxHp: state.player.maxHp + 10,
        hp: state.player.maxHp + 10,
        xp: 0,
        skills: [...state.player.skills, chosenSkill],
      },
    })),
});
