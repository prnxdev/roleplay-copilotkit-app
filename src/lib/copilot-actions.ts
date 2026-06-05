"use client";

import { useCopilotAction, useCopilotReadable } from "@copilotkit/react-core";
import { useGameStore } from "./store";
import {
  ExplorationProps,
  CombatProps,
  DialogProps,
  InventoryProps,
  LevelUpProps,
  GameOverProps,
} from "@/types";

export function useCopilotGameActions() {
  const store = useGameStore();

  // Expose full game state to AI
  useCopilotReadable({
    description: "Current game state and player information",
    value: {
      player: {
        name: store.player.name,
        class: store.player.class,
        hp: store.player.hp,
        maxHp: store.player.maxHp,
        level: store.player.level,
        xp: store.player.xp,
        gold: store.player.gold,
        skills: store.player.skills.map((s) => s.name),
      },
      inventory: store.inventory.map((i) => ({ name: i.name, type: i.type, value: i.value })),
      currentLocation: store.location,
      locationHistory: store.locationHistory.slice(-3),
      isInCombat: store.isInCombat,
      recentEvents: store.eventLog.slice(-5),
    },
  });

  // renderExploration
  useCopilotAction({
    name: "renderExploration",
    description:
      "Render an exploration scene at a location. Use whenever the player moves, explores, or needs to see their surroundings.",
    parameters: [
      { name: "location", type: "string", description: "Name of the current location" },
      { name: "description", type: "string", description: "Atmospheric description of the scene (2-3 sentences)" },
      { name: "exits", type: "string[]", description: "List of available exits/directions (3-5)" },
      { name: "npcs", type: "string[]", description: "Visible NPCs or creatures" },
      { name: "actions", type: "string[]", description: "Available player actions (3-5)" },
      { name: "mapGrid", type: "string", description: "Optional ASCII map representation", required: false },
    ],
    handler: ({ location, description, exits, npcs, actions, mapGrid }: ExplorationProps) => {
      store.setLocation(location);
      store.setInCombat(false);
      store.logEvent(`Arrived at ${location}.`);
      store.setActivePanel("exploration", { location, description, exits, npcs, actions, mapGrid });
      return `Rendered exploration panel for ${location}.`;
    },
  });

  // renderCombat
  useCopilotAction({
    name: "renderCombat",
    description:
      "Render a combat encounter. Use when the player engages an enemy or is attacked.",
    parameters: [
      { name: "enemy", type: "string", description: "Enemy name" },
      { name: "enemyHP", type: "number", description: "Current enemy HP" },
      { name: "enemyMaxHP", type: "number", description: "Max enemy HP" },
      { name: "playerHP", type: "number", description: "Current player HP after this action" },
      { name: "playerMaxHP", type: "number", description: "Player max HP" },
      { name: "log", type: "string[]", description: "Combat log entries (last 5)" },
      { name: "actions", type: "string[]", description: "Available combat actions" },
      { name: "enemyArt", type: "string[]", description: "ASCII art lines for the enemy (3-5 lines)", required: false },
    ],
    handler: ({ enemy, enemyHP, enemyMaxHP, playerHP, playerMaxHP, log, actions, enemyArt }: CombatProps) => {
      store.setInCombat(true);
      store.applyDamage(store.player.hp - playerHP);
      log.forEach((entry) => store.logEvent(entry));
      store.setActivePanel("combat", { enemy, enemyHP, enemyMaxHP, playerHP, playerMaxHP, log, actions, enemyArt });
      return `Rendered combat panel against ${enemy}.`;
    },
  });

  // renderDialog
  useCopilotAction({
    name: "renderDialog",
    description:
      "Render an NPC dialogue scene. Use when the player talks to a character.",
    parameters: [
      { name: "npcName", type: "string", description: "NPC name" },
      { name: "npcDescription", type: "string", description: "Brief NPC description" },
      { name: "lines", type: "string[]", description: "NPC dialogue lines" },
      { name: "choices", type: "string[]", description: "Player response choices (2-4)" },
    ],
    handler: ({ npcName, npcDescription, lines, choices }: DialogProps) => {
      store.setInCombat(false);
      store.logEvent(`Talking to ${npcName}.`);
      store.setActivePanel("dialog", { npcName, npcDescription, lines, choices });
      return `Rendered dialog panel with ${npcName}.`;
    },
  });

  // renderInventory
  useCopilotAction({
    name: "renderInventory",
    description: "Render the player inventory and stats screen.",
    parameters: [
      { name: "items", type: "object[]", description: "List of items in inventory" },
      { name: "gold", type: "number", description: "Current gold" },
      { name: "stats", type: "object", description: "Player stats object with hp, maxHp, level, xp, xpToNext" },
    ],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    handler: (args: any) => {
      store.setActivePanel("inventory", { items: store.inventory, gold: store.player.gold, stats: args.stats });
      return "Rendered inventory panel.";
    },
  });

  // addItemToInventory
  useCopilotAction({
    name: "addItemToInventory",
    description: "Add an item to the player's inventory. Call this whenever the player picks up, finds, buys, or receives an item.",
    parameters: [
      { name: "name", type: "string", description: "Item name" },
      { name: "type", type: "string", description: "Item type: weapon | armor | consumable | misc" },
      { name: "value", type: "number", description: "Item gold value" },
      { name: "description", type: "string", description: "Short item description" },
    ],
    handler: ({ name, type, value, description }: { name: string; type: string; value: number; description: string }) => {
      const id = Date.now();
      store.addItem({ id, name, type: type as any, value, description });
      store.logEvent(`Obtained: ${name}.`);
      return `Added ${name} to inventory.`;
    },
  });

  // removeItemFromInventory
  useCopilotAction({
    name: "removeItemFromInventory",
    description: "Remove an item from the player's inventory by name. Call this when the player uses, drops, sells, or consumes an item.",
    parameters: [
      { name: "name", type: "string", description: "Exact name of the item to remove" },
    ],
    handler: ({ name }: { name: string }) => {
      const item = store.inventory.find((i) => i.name.toLowerCase() === name.toLowerCase());
      if (item) {
        store.removeItem(item.id);
        store.logEvent(`Used/removed: ${item.name}.`);
        return `Removed ${item.name} from inventory.`;
      }
      return `Item "${name}" not found in inventory.`;
    },
  });

  // updateGold
  useCopilotAction({
    name: "updateGold",
    description: "Add or subtract gold from the player. Use positive amount for gaining gold, negative for spending.",
    parameters: [
      { name: "amount", type: "number", description: "Amount to add (positive) or spend (negative)" },
      { name: "reason", type: "string", description: "Reason for the gold change" },
    ],
    handler: ({ amount, reason }: { amount: number; reason: string }) => {
      if (amount >= 0) store.addGold(amount);
      else store.spendGold(Math.abs(amount));
      store.logEvent(`Gold ${amount >= 0 ? "+" : ""}${amount}: ${reason}`);
      return `Gold updated by ${amount}. Reason: ${reason}`;
    },
  });

  // renderLevelUp
  useCopilotAction({
    name: "renderLevelUp",
    description: "Render a level-up skill selection screen. Use when the player has enough XP to level up.",
    parameters: [
      { name: "level", type: "number", description: "New level reached" },
      {
        name: "availableSkills",
        type: "object[]",
        description: "Array of 3 skill objects with name, description, effect",
      },
    ],
    handler: ({ level, availableSkills }: LevelUpProps) => {
      store.logEvent(`Level ${level} reached!`);
      store.setActivePanel("levelup", { level, availableSkills });
      return `Rendered level-up panel for level ${level}.`;
    },
  });

  // renderGameOver
  useCopilotAction({
    name: "renderGameOver",
    description: "Render the game over screen. Use when the player's HP reaches 0.",
    parameters: [
      { name: "cause", type: "string", description: "Cause of death" },
      { name: "summary", type: "string", description: "Brief summary of the run" },
      { name: "turnsPlayed", type: "number", description: "Number of turns played" },
      { name: "locationsVisited", type: "number", description: "Number of locations visited" },
      { name: "goldEarned", type: "number", description: "Total gold earned" },
    ],
    handler: ({ cause, summary, turnsPlayed, locationsVisited, goldEarned }: GameOverProps) => {
      store.setInCombat(false);
      store.setActivePanel("gameover", {
        cause,
        summary,
        turnsPlayed,
        locationsVisited,
        goldEarned,
        playerName: store.player.name,
        playerClass: store.player.class,
      });
      return "Rendered game over panel.";
    },
  });
}
