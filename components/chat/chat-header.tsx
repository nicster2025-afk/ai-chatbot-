"use client";

import { PanelLeftIcon } from "lucide-react";
import { memo } from "react";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import {
  VisibilitySelector,
  type VisibilityType,
} from "./visibility-selector";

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
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b border-purple-500/10 bg-[#08060d]/95 px-3 backdrop-blur-xl md:px-5">
      <Button
        className="size-9 rounded-xl text-purple-300/70 hover:bg-purple-500/10 hover:text-purple-300 md:hidden"
        onClick={toggleSidebar}
        size="icon"
        variant="ghost"
      >
        <PanelLeftIcon className="size-5" />
      </Button>

<div className="flex items-center gap-3">
     <div className="flex size-10 items-center justify-center overflow-hidden rounded-xl border border-purple-400/25 bg-purple-500/10 shadow-lg shadow-purple-500/10">
  <img
    src="/arch/arch-app-icon.webp"
    alt="ARCH"
    className="size-full object-contain"
  />
</div>

        <div className="flex flex-col">
          <span className="bg-gradient-to-r from-purple-200 via-fuchsia-300 to-purple-400 bg-clip-text text-sm font-bold tracking-[0.16em] text-transparent">
            ARCH
          </span>
          <span className="text-[9px] font-medium tracking-[0.2em] text-purple-300/45">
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
    prevProps.selectedVisibilityType ===
      nextProps.selectedVisibilityType &&
    prevProps.isReadonly === nextProps.isReadonly
);