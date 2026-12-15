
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
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b border-white/[0.07] bg-[#09090b]/95 px-3 backdrop-blur-xl md:px-5">
      <Button
        className="size-9 rounded-xl text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-100 md:hidden"
        onClick={toggleSidebar}
        size="icon"
        variant="ghost"
      >
        <PanelLeftIcon className="size-5" />
      </Button>

      <div className="flex items-center gap-3">
        <div className="flex size-9 items-center justify-center overflow-hidden rounded-xl border border-white/[0.09] bg-[#17171b] shadow-sm">
          <img
            src="/arch/arch-app-icon.webp"
            alt="ARCH"
            className="size-full object-contain"
          />
        </div>

        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-[0.14em] text-zinc-100">
            ARCH
          </span>
          <span className="text-[9px] font-medium tracking-[0.18em] text-zinc-500">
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
