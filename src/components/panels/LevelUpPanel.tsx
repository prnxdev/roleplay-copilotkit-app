"use client";

import { LevelUpProps, Skill } from "@/types";
import { useGameStore } from "@/lib/store";
import { useCopilotChat } from "@copilotkit/react-core";
import { Role, TextMessage } from "@copilotkit/runtime-client-gql";
import { useT } from "@/lib/i18n";

export default function LevelUpPanel({ level, availableSkills }: LevelUpProps) {
  const { levelUp } = useGameStore();
  const { appendMessage } = useCopilotChat();
  const t = useT();

  const handleSkillChoice = (skill: Skill) => {
    levelUp(skill);
    appendMessage(new TextMessage({ content: t.choseSkill(skill.name), role: Role.User }));
  };

  return (
    <div className="h-full flex flex-col items-center justify-center gap-8 p-6 animate-panel">
      <div className="text-center">
        <div className="text-5xl font-black tracking-[0.3em] text-amber-400 animate-glow uppercase">
          {t.levelUp}
        </div>
        <div className="text-amber-500/70 mt-2 text-lg tracking-widest">
          {t.reachedLevel(level).replace(String(level), "")}
          <span className="text-amber-300 font-bold">{level}</span>
        </div>
        <div className="text-sm text-amber-600/50 mt-1">{t.choosePath}</div>
      </div>

      <div className="flex gap-4 w-full max-w-2xl">
        {availableSkills.map((skill, i) => (
          <button
            key={i}
            onClick={() => handleSkillChoice(skill)}
            className="flex-1 p-4 rounded border border-amber-700/40 bg-black/30 text-left hover:border-amber-400 hover:bg-amber-900/20 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all duration-200 group"
          >
            <div className="text-amber-400 font-bold group-hover:text-amber-200 transition-colors mb-2">{skill.name}</div>
            <div className="text-xs text-amber-300/70 mb-3 leading-relaxed">{skill.description}</div>
            <div className="text-xs text-amber-500/80 border-t border-amber-900/30 pt-2">
              <span className="text-amber-600">{t.effect} </span>
              {skill.effect}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
