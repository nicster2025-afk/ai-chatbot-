
"use client";

import { PanelLeftIcon, Sparkles } from "lucide-react";
import { memo } from "react";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import { VisibilitySelector, type VisibilityType } from "./visibility-selector";

function PureChatHeader({
  chatId,
  selectedVisibilityType,
  isReadonly,
}: {
  chatId: string;
  selectedVisibilityType: VisibilityType;
  isReadonly: boolean;
}) {
  const { state, toggleSidebar, isMobile } = useSidebar();

  if (state === "collapsed" && !isMobile) {
    return null;
  }

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b border-white/5 bg-[#0b1220] px-3 md:px-5">
      <Button
        className="size-9 rounded-xl text-slate-400 hover:bg-blue-500/10 hover:text-blue-400 md:hidden"
        onClick={toggleSidebar}
        size="icon"
        variant="ghost"
      >
        <PanelLeftIcon className="size-5" />
      </Button>

      <div className="flex items-center gap-2.5">
        <div className="flex size-9 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10">
          <Sparkles className="size-5 text-blue-400" />
        </div>

        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-tight text-slate-100">
            AI Assistant
          </span>
          <span className="text-[10px] font-medium tracking-wider text-slate-500">
            INTELLIGENCE, REIMAGINED
          </span>
        </div>
      </div>

      <div className="ml-auto">
        {!isReadonly && (
          <VisibilitySelector
            chatId={chatId}
            selectedVisibilityType={selectedVisibilityType}
          />
        )}
      </div>
    </header>
  );
}

export const ChatHeader = memo(
  PureChatHeader,
  (prevProps, nextProps) =>
    prevProps.chatId === nextProps.chatId &&
    prevProps.selectedVisibilityType === nextProps.selectedVisibilityType &&
    prevProps.isReadonly === nextProps.isReadonly
);
