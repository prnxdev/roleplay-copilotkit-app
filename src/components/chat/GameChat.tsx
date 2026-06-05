"use client";

import { CopilotChat, useCopilotChatSuggestions } from "@copilotkit/react-ui";
import { useCopilotGameActions } from "@/lib/copilot-actions";
import { useT } from "@/lib/i18n";

function GameChatInner() {
  useCopilotGameActions();
  const t = useT();

  useCopilotChatSuggestions({
    suggestions: t.prompts,
  } as any);

  return (
    <CopilotChat
      className="h-full flex flex-col"
      labels={{
        title: "Game Console",
        initial: t.chatInitial,
      }}
      instructions={`${t.chatInstructions} ${t.aiLanguage}`}
    />
  );
}

export default function GameChat() {
  return (
    <div className="h-full flex flex-col">
      <GameChatInner />
    </div>
  );
}
