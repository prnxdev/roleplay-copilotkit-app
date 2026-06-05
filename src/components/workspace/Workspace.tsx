"use client";

import { useGameStore } from "@/lib/store";
import { useT } from "@/lib/i18n";
import ExplorationPanel from "@/components/panels/ExplorationPanel";
import CombatPanel from "@/components/panels/CombatPanel";
import DialogPanel from "@/components/panels/DialogPanel";
import InventoryPanel from "@/components/panels/InventoryPanel";
import LevelUpPanel from "@/components/panels/LevelUpPanel";
import GameOverPanel from "@/components/panels/GameOverPanel";
import {
  ExplorationProps,
  CombatProps,
  DialogProps,
  InventoryProps,
  LevelUpProps,
} from "@/types";

const panelMap: Record<string, React.ComponentType<any>> = {
  exploration: ExplorationPanel,
  combat: CombatPanel,
  dialog: DialogPanel,
  inventory: InventoryPanel,
  levelup: LevelUpPanel,
  gameover: GameOverPanel,
};

export default function Workspace() {
  const { activePanel, turnsPlayed } = useGameStore();
  const t = useT();

  if (!activePanel) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4 opacity-30">⚔️</div>
          <p className="text-amber-600/40 italic text-sm tracking-widest">
            {t.awaitingMove}
          </p>
        </div>
      </div>
    );
  }

  const Panel = panelMap[activePanel.name];

  if (!Panel) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-red-500/60 text-sm">Unknown panel: {activePanel.name}</p>
      </div>
    );
  }

  return (
    <div
      key={`${activePanel.name}-${turnsPlayed}`}
      className="h-full animate-panel"
    >
      <Panel {...(activePanel.props as object)} />
    </div>
  );
}
