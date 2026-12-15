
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
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b border-[#e5dac4] bg-[#fffdf8]/95 px-3 backdrop-blur-xl md:px-5">
      <Button
        className="size-9 rounded-xl text-[#80602a] transition-colors hover:bg-[#eee7d8] hover:text-[#493a24] md:hidden"
        onClick={toggleSidebar}
        size="icon"
        variant="ghost"
      >
        <PanelLeftIcon className="size-5" />
      </Button>

      <div className="flex items-center gap-3">
        <div className="flex size-9 items-center justify-center overflow-hidden rounded-xl border border-[#dfd0b1] bg-white shadow-sm">
          <img
            src="/arch/arch-app-icon.webp"
            alt="ARCH"
            className="size-full object-contain"
          />
        </div>

        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-[0.14em] text-[#302719]">
            ARCH
          </span>
          <span className="text-[9px] font-semibold tracking-[0.16em] text-[#9a8052]">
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
