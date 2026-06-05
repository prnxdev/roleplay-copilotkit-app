"use client";

import GameChat from "@/components/chat/GameChat";
import Workspace from "@/components/workspace/Workspace";
import { useGameStore } from "@/lib/store";
import { useT } from "@/lib/i18n";

export default function Home() {
  const { player } = useGameStore();
  const t = useT();

  return (
    <div className="h-screen flex flex-col bg-[#0d1117] text-amber-200 overflow-hidden">
      {/* Top bar */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-amber-900/30 bg-black/40 flex-shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-lg">⚔️</span>
          <h1 className="text-amber-400 font-bold tracking-[0.2em] uppercase text-sm">
            AI Dungeon Architect
          </h1>
        </div>
        <div className="flex items-center gap-6 text-xs text-amber-500/80">
          <span className="text-amber-300 font-medium">{player.name}</span>
          <span className="text-amber-600/60">·</span>
          <span>{player.class}</span>
          <span className="text-amber-600/60">·</span>
          <span>
            {t.hp}{" "}
            <span className={player.hp < player.maxHp * 0.3 ? "text-red-400 font-bold" : "text-amber-300"}>
              {player.hp}
            </span>
            /{player.maxHp}
          </span>
          <span className="text-amber-600/60">·</span>
          <span>
            {t.lv} <span className="text-amber-300 font-bold">{player.level}</span>
          </span>
          <span className="text-amber-600/60">·</span>
          <span>
            💰 <span className="text-yellow-400">{player.gold}g</span>
          </span>
        </div>
      </header>

      {/* Main layout */}
      <div className="flex flex-1 min-h-0">
        {/* Left: Chat sidebar */}
        <div className="w-[350px] flex-shrink-0 border-r border-amber-900/30 h-full overflow-hidden">
          <GameChat />
        </div>

        {/* Right: Workspace */}
        <div className="flex-1 h-full overflow-hidden">
          <Workspace />
        </div>
      </div>
    </div>
  );
}
