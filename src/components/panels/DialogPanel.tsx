"use client";

import { DialogProps } from "@/types";
import { useCopilotChat } from "@copilotkit/react-core";
import { Role, TextMessage } from "@copilotkit/runtime-client-gql";
import { useT } from "@/lib/i18n";

export default function DialogPanel({ npcName, npcDescription, lines, choices }: DialogProps) {
  const { appendMessage } = useCopilotChat();
  const t = useT();

  const handleChoice = (choice: string) => {
    appendMessage(new TextMessage({ content: choice, role: Role.User }));
  };

  return (
    <div className="h-full flex flex-col gap-4 p-6 animate-panel">
      <div className="flex items-center gap-4 border-b border-amber-500/30 pb-4">
        <div className="w-16 h-16 rounded-full border-2 border-amber-600/50 bg-black/40 flex items-center justify-center text-2xl flex-shrink-0">
          🧙
        </div>
        <div>
          <h2 className="text-xl font-bold text-amber-400 tracking-widest">{npcName}</h2>
          <p className="text-xs text-amber-500/60 mt-0.5">{npcDescription}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 min-h-0">
        {lines.map((line, i) => (
          <div key={i} className="flex gap-3">
            <div className="w-1.5 flex-shrink-0 bg-amber-600/40 rounded-full" />
            <div className="bg-amber-950/40 border border-amber-800/30 rounded-lg rounded-tl-none px-4 py-2 text-sm text-amber-200/90 leading-relaxed">
              {line}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-amber-900/30 pt-4">
        <div className="text-xs text-amber-500/60 uppercase tracking-widest mb-2">{t.yourResponse}</div>
        <div className="space-y-2">
          {choices.map((choice, i) => (
            <button
              key={i}
              onClick={() => handleChoice(choice)}
              className="w-full text-left px-4 py-2 rounded border border-amber-700/40 text-amber-300/80 text-sm hover:border-amber-500 hover:text-amber-100 hover:bg-amber-900/20 hover:shadow-[0_0_8px_rgba(245,158,11,0.15)] transition-all duration-150"
            >
              <span className="text-amber-600 mr-2">{i + 1}.</span>
              {choice}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
