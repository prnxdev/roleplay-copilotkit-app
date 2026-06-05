export interface Item {
  id: number;
  name: string;
  type: "weapon" | "armor" | "consumable" | "misc";
  value: number;
  description?: string;
  equipped?: boolean;
}

export interface Skill {
  name: string;
  description: string;
  effect: string;
}

export interface Player {
  name: string;
  class: string;
  hp: number;
  maxHp: number;
  level: number;
  xp: number;
  gold: number;
  skills: Skill[];
}

export interface ActivePanel {
  name: string;
  props: unknown;
}

// Panel prop types
export interface ExplorationProps {
  location: string;
  description: string;
  exits: string[];
  npcs: string[];
  actions: string[];
  mapGrid?: string;
}

export interface CombatProps {
  enemy: string;
  enemyHP: number;
  enemyMaxHP: number;
  playerHP: number;
  playerMaxHP: number;
  log: string[];
  actions: string[];
  enemyArt?: string[];
}

export interface DialogProps {
  npcName: string;
  npcDescription: string;
  lines: string[];
  choices: string[];
}

export interface InventoryProps {
  items: Item[];
  gold: number;
  stats: {
    hp: number;
    maxHp: number;
    level: number;
    xp: number;
    xpToNext: number;
  };
}

export interface LevelUpProps {
  level: number;
  availableSkills: Skill[];
}

export interface GameOverProps {
  cause: string;
  summary: string;
  turnsPlayed: number;
  locationsVisited: number;
  goldEarned: number;
}
