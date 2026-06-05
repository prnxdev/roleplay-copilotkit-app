"use client";

import { useState, useEffect } from "react";

const translations = {
  en: {
    // Top bar
    currentLocation: "Current location",
    hp: "HP",
    lv: "Lv",

    // Exploration
    map: "[ map ]",
    exits: "Exits",
    nearby: "Nearby",
    actions: "Actions",
    goTo: (exit: string) => `I go ${exit}`,
    approach: (npc: string) => `I approach ${npc}`,

    // Combat
    enemyHp: "Enemy HP",
    yourHp: "Your HP",
    combatLog: "Combat Log",

    // Dialog
    yourResponse: "Your Response",

    // Inventory
    inventory: "Inventory",
    player: "Player",
    equipped: "Equipped",
    emptyInventory: "Your pack is empty.",

    // Level up
    levelUp: "Level Up!",
    reachedLevel: (n: number) => `You have reached level ${n}`,
    choosePath: "Choose your path",
    effect: "Effect:",
    choseSkill: (name: string) => `I chose the skill "${name}". Continue the adventure.`,

    // Game over
    hereLies: "Here lies",
    slainBy: "Slain by:",
    turns: "Turns",
    locations: "Locations",
    gold: "Gold",
    startNewGame: "Start New Game",

    // Workspace
    awaitingMove: "Awaiting your move...",

    // AI language instruction
    aiLanguage: "Always respond and narrate in English.",

    // Chat initial message & instructions
    chatInitial: `You are a dark fantasy RPG narrator and game master. Your job is to make the player's adventure feel immersive, dangerous, and alive.

**Rules:**
- Always respond to player input by calling ONE of the render actions: renderExploration, renderCombat, renderDialog, renderInventory, renderLevelUp, or renderGameOver.
- Generate vivid, atmospheric scene descriptions. Make the world feel alive.
- Track HP, XP, gold, and items based on the readable game state.
- If player HP drops to 0, immediately call renderGameOver.
- Grant 10-25 XP for combat wins. Level up at 100 XP × current level.
- Generate creative ASCII enemy art for combat scenes.
- Actions in panels are suggestions — the player may also type freely.

The adventure begins at the Village Outskirts. Render the initial exploration scene now.`,
    chatInstructions: `You are a dark fantasy RPG game master. Always call one of the render actions in response to player input. Read the game state carefully before responding. Make every location unique and atmospheric. Use the player's class, skills, and inventory to inform encounters and descriptions.`,

    // Example prompts
    prompts: [
      { title: "Explore north",     message: "I head north into the dark forest" },
      { title: "Start a fight",     message: "I draw my sword and attack the nearest enemy" },
      { title: "Talk to NPC",       message: "I approach the old merchant and strike up a conversation" },
      { title: "Check inventory",   message: "Check my inventory" },
      { title: "Drink potion",      message: "I drink the health potion" },
      { title: "Flee!",             message: "I flee from the battle" },
    ],
  },

  pl: {
    // Top bar
    currentLocation: "Aktualna lokacja",
    hp: "PŻ",
    lv: "Poz",

    // Exploration
    map: "[ mapa ]",
    exits: "Wyjścia",
    nearby: "W pobliżu",
    actions: "Akcje",
    goTo: (exit: string) => `Idę ${exit}`,
    approach: (npc: string) => `Podchodzę do ${npc}`,

    // Combat
    enemyHp: "PŻ wroga",
    yourHp: "Twoje PŻ",
    combatLog: "Dziennik walki",

    // Dialog
    yourResponse: "Twoja odpowiedź",

    // Inventory
    inventory: "Ekwipunek",
    player: "Postać",
    equipped: "Założone",
    emptyInventory: "Twój plecak jest pusty.",

    // Level up
    levelUp: "Awans!",
    reachedLevel: (n: number) => `Osiągnąłeś poziom ${n}`,
    choosePath: "Wybierz swoją ścieżkę",
    effect: "Efekt:",
    choseSkill: (name: string) => `Wybrałem umiejętność "${name}". Kontynuuj przygodę.`,

    // Game over
    hereLies: "Tu leży",
    slainBy: "Poległ od:",
    turns: "Tury",
    locations: "Lokacje",
    gold: "Złoto",
    startNewGame: "Zacznij nową grę",

    // Workspace
    awaitingMove: "Czekam na Twój ruch...",

    // AI language instruction
    aiLanguage: "Zawsze odpowiadaj i narruj po polsku. WAŻNE: Wszystkie parametry przekazywane do akcji renderowania (nazwy lokacji, opisy, nazwy wyjść, nazwy NPC, teksty akcji, dziennik walki, kwestie dialogowe) muszą być w języku polskim.",

    // Chat initial message & instructions
    chatInitial: `Jesteś narratorem i mistrzem gry mrocznego fantasy RPG. Twoim zadaniem jest sprawić, by przygoda gracza była wciągająca, niebezpieczna i pełna życia.

**Zasady:**
- Zawsze odpowiadaj na akcje gracza wywołując JEDNĄ z akcji renderowania: renderExploration, renderCombat, renderDialog, renderInventory, renderLevelUp lub renderGameOver.
- Twórz żywe, atmosferyczne opisy scen. Spraw, by świat był namacalny.
- Śledź PŻ, PD, złoto i przedmioty na podstawie stanu gry.
- Jeśli PŻ gracza spadną do 0, natychmiast wywołaj renderGameOver.
- Przyznawaj 10-25 PD za wygranie walki. Awans następuje co 100 PD × aktualny poziom.
- Twórz kreatywne ASCII art dla wrogów w scenach walki.
- Akcje w panelach to sugestie — gracz może też pisać swobodnie.

Przygoda zaczyna się na Obrzeżach Wioski. Wyrenderuj teraz początkową scenę eksploracji.`,
    chatInstructions: `Jesteś mistrzem gry mrocznego fantasy RPG. Zawsze wywołuj jedną z akcji renderowania w odpowiedzi na akcje gracza. Uważnie czytaj stan gry przed odpowiedzią. Spraw, by każda lokacja była wyjątkowa i atmosferyczna. Uwzględniaj klasę postaci, umiejętności i ekwipunek gracza przy tworzeniu spotkań i opisów.`,

    // Example prompts
    prompts: [
      { title: "Idź na północ",     message: "Ruszam na północ w stronę mrocznego lasu" },
      { title: "Zacznij walkę",     message: "Dobywam miecza i atakuję najbliższego wroga" },
      { title: "Porozmawiaj z NPC", message: "Podchodzę do starego kupca i zaczynam rozmowę" },
      { title: "Sprawdź ekwipunek", message: "Sprawdź mój ekwipunek" },
      { title: "Wypij miksturę",    message: "Wypiję miksturę zdrowia" },
      { title: "Uciekaj!",          message: "Uciekam z pola walki" },
    ],
  },
} as const;

export type Lang = keyof typeof translations;
export type T = typeof translations.en;

export function detectLang(): Lang {
  if (typeof navigator === "undefined") return "en";
  const lang = navigator.language?.toLowerCase() ?? "";
  return lang.startsWith("pl") ? "pl" : "en";
}

export function useT(): T {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    setLang(detectLang());
  }, []);

  return translations[lang] as T;
}

// Synchronous version for use in non-hook contexts (e.g. API route instructions)
export function getT(): T {
  return translations[detectLang()] as T;
}
