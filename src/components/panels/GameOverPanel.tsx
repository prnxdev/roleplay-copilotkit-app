"use client";

import { useGameStore } from "@/lib/store";
import { useT } from "@/lib/i18n";

interface GameOverPanelProps {
  cause: string;
  summary: string;
  turnsPlayed: number;
  locationsVisited: number;
  goldEarned: number;
  playerName?: string;
  playerClass?: string;
}

export default function GameOverPanel({
  cause,
  summary,
  turnsPlayed,
  locationsVisited,
  goldEarned,
  playerName = "Adventurer",
  playerClass = "Wanderer",
}: GameOverPanelProps) {
  const { resetGame } = useGameStore();
  const t = useT();

  return (
    <div className="h-full flex flex-col items-center justify-center gap-6 p-6 animate-panel">
      <div className="text-6xl">💀</div>

      <div className="text-center border border-amber-900/40 rounded p-6 bg-black/30 max-w-md w-full">
        <div className="text-xs text-amber-600/50 uppercase tracking-widest mb-2">{t.hereLies}</div>
        <div className="text-2xl font-bold text-amber-400 mb-1">{playerName}</div>
        <div className="text-amber-500/70 text-sm mb-4 italic">{playerClass}</div>
        <div className="text-red-400/80 text-sm border-t border-amber-900/30 pt-3">
          <span className="text-amber-600/60 mr-2">{t.slainBy}</span>
          {cause}
        </div>
      </div>

      <p className="text-amber-300/70 text-sm italic text-center max-w-sm">{summary}</p>

      <div className="flex gap-8 text-center">
        {[
          { label: t.turns, value: turnsPlayed },
          { label: t.locations, value: locationsVisited },
          { label: t.gold, value: `${goldEarned}g` },
        ].map(({ label, value }) => (
          <div key={label}>
            <div className="text-xl font-bold text-amber-400">{value}</div>
            <div className="text-xs text-amber-600/60 uppercase tracking-wider">{label}</div>
          </div>
        ))}
      </div>

      <button
        onClick={resetGame}
        className="px-8 py-3 rounded border border-amber-500/60 text-amber-300 hover:border-amber-400 hover:text-amber-100 hover:bg-amber-900/30 hover:shadow-[0_0_16px_rgba(245,158,11,0.3)] transition-all duration-200 tracking-widest uppercase text-sm"
      >
        {t.startNewGame}
      </button>
    </div>
  );
}
