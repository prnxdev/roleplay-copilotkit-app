"use client";

import { InventoryProps, Item } from "@/types";
import { useGameStore } from "@/lib/store";
import { useT } from "@/lib/i18n";

const typeIcon: Record<string, string> = {
  weapon: "⚔️", armor: "🛡️", consumable: "🧪", misc: "📦",
};

function ItemCard({ item, equippedLabel }: { item: Item; equippedLabel: string }) {
  return (
    <div className={`p-3 rounded border text-xs flex flex-col gap-1 ${
      item.equipped
        ? "border-amber-500/70 bg-amber-900/20 shadow-[0_0_8px_rgba(245,158,11,0.15)]"
        : "border-amber-900/30 bg-black/20"
    }`}>
      <div className="text-lg text-center">{typeIcon[item.type] ?? "📦"}</div>
      <div className="text-amber-200 font-medium text-center leading-tight">{item.name}</div>
      <div className="text-amber-500/60 text-center">{item.value}g</div>
      {item.equipped && (
        <div className="text-amber-400/80 text-center text-[10px] uppercase tracking-wider">{equippedLabel}</div>
      )}
    </div>
  );
}

export default function InventoryPanel({ stats }: InventoryProps) {
  const { inventory, player } = useGameStore();
  const t = useT();

  const xpPct = stats.xpToNext > 0 ? (stats.xp / stats.xpToNext) * 100 : 0;
  const hpPct = (stats.hp / stats.maxHp) * 100;

  return (
    <div className="h-full flex gap-4 p-6 animate-panel">
      <div className="flex-1 min-h-0 flex flex-col">
        <div className="text-xs text-amber-500/60 uppercase tracking-widest mb-2">{t.inventory}</div>
        <div className="grid grid-cols-4 gap-2 overflow-y-auto">
          {inventory.map((item) => (
            <ItemCard key={item.id} item={item} equippedLabel={t.equipped} />
          ))}
          {inventory.length === 0 && (
            <div className="col-span-4 text-amber-600/40 text-sm italic text-center py-8">
              {t.emptyInventory}
            </div>
          )}
        </div>
      </div>

      <div className="w-48 flex-shrink-0 border-l border-amber-900/30 pl-4 space-y-4">
        <div>
          <div className="text-xs text-amber-500/60 uppercase tracking-widest mb-1">{t.player}</div>
          <div className="text-amber-300 font-bold">{player.name}</div>
          <div className="text-amber-500/70 text-xs">{player.class}</div>
        </div>

        <div>
          <div className="flex justify-between text-xs text-amber-500/60 mb-1">
            <span>{t.hp}</span>
            <span>{stats.hp}/{stats.maxHp}</span>
          </div>
          <div className="h-2 bg-gray-900 rounded-full overflow-hidden">
            <div className="h-full bg-red-500 transition-all duration-500 rounded-full" style={{ width: `${hpPct}%` }} />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs text-amber-500/60 mb-1">
            <span>XP</span>
            <span>{stats.xp}/{stats.xpToNext}</span>
          </div>
          <div className="h-2 bg-gray-900 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 transition-all duration-500 rounded-full" style={{ width: `${xpPct}%` }} />
          </div>
        </div>

        <div className="flex justify-between text-xs">
          <span className="text-amber-500/60">{t.lv}</span>
          <span className="text-amber-300 font-bold">{stats.level}</span>
        </div>

        <div className="flex justify-between text-xs">
          <span className="text-amber-500/60">{t.gold}</span>
          <span className="text-yellow-400 font-bold">💰 {player.gold}g</span>
        </div>
      </div>
    </div>
  );
}
