"use client";

import { CombatProps } from "@/types";
import { useCopilotChat } from "@copilotkit/react-core";
import { Role, TextMessage } from "@copilotkit/runtime-client-gql";
import { useT } from "@/lib/i18n";

export default function CombatPanel({
  enemy,
  enemyHP,
  enemyMaxHP,
  playerHP,
  playerMaxHP,
  log,
  actions,
  enemyArt,
}: CombatProps) {
  const { appendMessage } = useCopilotChat();
  const t = useT();

  const handleAction = (action: string) => {
    appendMessage(new TextMessage({ content: action, role: Role.User }));
  };

  const defaultArt = enemyArt ?? [
    "  (>_<)  ",
    " /|   |\\",
    "  |___|  ",
    " /     \\",
  ];

  const enemyPct = Math.max(0, (enemyHP / enemyMaxHP) * 100);
  const playerPct = Math.max(0, (playerHP / playerMaxHP) * 100);

  const hpColor = (pct: number) =>
    pct > 60 ? "bg-green-500" : pct > 30 ? "bg-yellow-500" : "bg-red-600";

  return (
    <div className="h-full flex flex-col gap-4 p-6 animate-panel">
      <div className="flex gap-6 items-start">
        <pre className="font-mono text-amber-500 text-sm leading-tight bg-black/40 p-4 rounded border border-red-900/40 min-w-[140px] text-center">
          {defaultArt.join("\n")}
        </pre>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-red-400 tracking-widest uppercase mb-3">{enemy}</h2>
          <div className="mb-1 flex justify-between text-xs text-amber-500/70">
            <span>{t.enemyHp}</span>
            <span>{enemyHP} / {enemyMaxHP}</span>
          </div>
          <div className="h-3 bg-gray-900 rounded-full border border-red-900/40 overflow-hidden">
            <div className={`h-full ${hpColor(enemyPct)} transition-all duration-700 rounded-full`} style={{ width: `${enemyPct}%` }} />
          </div>
        </div>
      </div>

      <div className="border border-amber-900/30 rounded p-3 bg-black/20">
        <div className="flex justify-between text-xs text-amber-500/70 mb-1">
          <span>{t.yourHp}</span>
          <span>{playerHP} / {playerMaxHP}</span>
        </div>
        <div className="h-3 bg-gray-900 rounded-full border border-amber-900/40 overflow-hidden">
          <div className={`h-full ${hpColor(playerPct)} transition-all duration-700 rounded-full`} style={{ width: `${playerPct}%` }} />
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <div className="text-xs text-amber-500/60 uppercase tracking-widest mb-1">{t.combatLog}</div>
        <div className="h-full overflow-y-auto bg-black/40 rounded border border-amber-900/30 p-3 font-mono text-xs text-amber-300/80 space-y-1">
          {log.map((entry, i) => (
            <div key={i} className="leading-snug">
              <span className="text-amber-600/50 mr-2">›</span>
              {entry}
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-amber-900/30 pt-3">
        <div className="flex flex-wrap gap-2">
          {actions.map((action, i) => (
            <button
              key={i}
              onClick={() => handleAction(action)}
              className="px-4 py-2 rounded border border-amber-600/50 text-amber-300 text-sm hover:border-amber-400 hover:text-amber-100 hover:bg-amber-900/30 hover:shadow-[0_0_12px_rgba(245,158,11,0.2)] transition-all duration-150"
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
