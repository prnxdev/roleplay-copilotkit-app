"use client";

import { useMemo } from "react";
import { ExplorationProps } from "@/types";
import { useCopilotChat } from "@copilotkit/react-core";
import { Role, TextMessage } from "@copilotkit/runtime-client-gql";
import { useT } from "@/lib/i18n";

const DIRECTION_ICONS: Record<string, string> = {
  north: "↑", south: "↓", east: "→", west: "←",
  "north-east": "↗", "north-west": "↖", "south-east": "↘", "south-west": "↙",
  up: "↑", down: "↓", inside: "⤵", outside: "⤴",
};

const ACTION_ICONS = ["⚔", "🔍", "💬", "🏃", "🧪", "🗝", "📜", "🔥", "👁", "✋"];

const W = 11, H = 9;

type Cell = "wall" | "floor" | "player";

function generateGrid(): Cell[][] {
  return Array.from({ length: H }, (_, y) =>
    Array.from({ length: W }, (_, x) => {
      if (y === 0 || y === H - 1 || x === 0 || x === W - 1) return "wall";
      if (x === Math.floor(W / 2) && y === Math.floor(H / 2)) return "player";
      return Math.random() < 0.12 ? "wall" : "floor";
    })
  );
}

function MapGrid({ grid }: { grid: Cell[][] }) {
  return (
    <div
      className="rounded-md border border-amber-900/40 p-2 select-none"
      style={{ background: "rgba(0,0,0,0.55)" }}
    >
      {grid.map((row, y) => (
        <div key={y} className="flex">
          {row.map((cell, x) => (
            <div
              key={x}
              className="w-4 h-4 flex items-center justify-center text-[9px] leading-none"
            >
              {cell === "wall" && (
                <div className="w-3 h-3 rounded-sm bg-amber-900/60 border border-amber-800/40" />
              )}
              {cell === "floor" && (
                <div className="w-1 h-1 rounded-full bg-amber-900/25" />
              )}
              {cell === "player" && (
                <div
                  className="w-2.5 h-2.5 rounded-full bg-amber-400 border border-amber-300"
                  style={{ boxShadow: "0 0 6px rgba(245,158,11,0.8)" }}
                />
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function dirIcon(exit: string) {
  return DIRECTION_ICONS[exit.toLowerCase()] ?? "→";
}

export default function ExplorationPanel({
  location,
  description,
  exits,
  npcs,
  actions,
}: ExplorationProps) {
  const { appendMessage } = useCopilotChat();
  const t = useT();

  const send = (text: string) =>
    appendMessage(new TextMessage({ content: text, role: Role.User }));

  const grid = useMemo(() => generateGrid(), [location]);

  return (
    <div className="h-full flex flex-col bg-[#0d1117] animate-panel overflow-hidden">

      {/* ── Location banner ── */}
      <div className="relative px-6 pt-5 pb-4 border-b border-amber-900/40"
           style={{ background: "linear-gradient(135deg,#1a0e00 0%,#0d1117 60%)" }}>
        <span className="absolute top-3 left-3 text-amber-900/40 text-xs select-none">✦</span>
        <span className="absolute top-3 right-3 text-amber-900/40 text-xs select-none">✦</span>
        <p className="text-[10px] text-amber-600/50 uppercase tracking-[0.3em] mb-1">{t.currentLocation}</p>
        <h2 className="text-2xl font-black text-amber-400 tracking-widest uppercase"
            style={{ textShadow: "0 0 24px rgba(245,158,11,0.35)" }}>
          {location}
        </h2>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-1 min-h-0">

        {/* ── Left: map + exits ── */}
        <div className="flex flex-col gap-4 p-4 border-r border-amber-900/30 flex-shrink-0">
          <div>
            <p className="text-xs text-amber-700/60 uppercase tracking-widest mb-1.5">{t.map}</p>
            <MapGrid grid={grid} />
          </div>

          {exits?.length > 0 && (
            <div>
              <p className="text-xs text-amber-700/60 uppercase tracking-widest mb-2">{t.exits}</p>
              <div className="flex flex-col gap-1.5">
                {exits.map((exit, i) => (
                  <button
                    key={i}
                    onClick={() => send(t.goTo(exit))}
                    className="flex items-center gap-2 px-3 py-1.5 rounded border border-amber-900/40 text-amber-500/70 text-sm
                               hover:border-amber-500/60 hover:text-amber-300 hover:bg-amber-900/20
                               transition-all duration-150 text-left group"
                  >
                    <span className="text-amber-600 group-hover:text-amber-400 transition-colors w-4 text-center">
                      {dirIcon(exit)}
                    </span>
                    <span className="capitalize">{exit}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── Right: description + NPCs + actions ── */}
        <div className="flex flex-col flex-1 min-h-0 min-w-0 p-5 gap-5">

          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full"
                 style={{ background: "linear-gradient(to bottom, #92400e, transparent)" }} />
            <p className="pl-4 italic text-amber-200/80 text-base leading-relaxed">{description}</p>
          </div>

          {npcs?.length > 0 && (
            <div>
              <p className="text-xs text-amber-700/60 uppercase tracking-widest mb-2">{t.nearby}</p>
              <div className="flex flex-wrap gap-2">
                {npcs.map((npc, i) => (
                  <button
                    key={i}
                    onClick={() => send(t.approach(npc))}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-amber-800/40
                               text-sm text-amber-400/80 hover:border-amber-500/60 hover:text-amber-200
                               hover:bg-amber-900/20 transition-all duration-150"
                  >
                    <span className="text-amber-600 text-[10px]">◈</span>
                    {npc}
                  </button>
                ))}
              </div>
            </div>
          )}


          <div>
            <p className="text-xs text-amber-700/60 uppercase tracking-widest mb-2">{t.actions}</p>
            <div className="grid grid-cols-2 gap-2">
              {actions.map((action, i) => (
                <button
                  key={i}
                  onClick={() => send(action)}
                  className="flex items-center gap-2.5 px-4 py-3 rounded-md text-sm text-left
                             bg-amber-950/60 border border-amber-700/50 text-amber-200
                             hover:bg-amber-900/50 hover:border-amber-500 hover:text-white
                             hover:shadow-[0_0_18px_rgba(245,158,11,0.2)]
                             active:scale-[0.98] transition-all duration-150"
                >
                  <span className="text-amber-500 text-base leading-none flex-shrink-0">
                    {ACTION_ICONS[i % ACTION_ICONS.length]}
                  </span>
                  <span className="leading-snug font-medium">{action}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
