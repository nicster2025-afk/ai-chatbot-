"use client";

import { PanelLeftIcon } from "lucide-react";
import { memo } from "react";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import {
  VisibilitySelector,
  type VisibilityType,
} from "./visibility-selector";

function ArchHeaderMark() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="size-9">
      <path
        d="M10 54V30C10 17.85 19.85 8 32 8s22 9.85 22 22v24"
        stroke="#AD8234"
        strokeWidth="5"
      />
      <path
        d="M19 54V31C19 23.82 24.82 18 32 18s13 5.82 13 13v23"
        stroke="#D2AD63"
        strokeWidth="3"
      />
      <path d="M6 54h52M6 59h52" stroke="#AD8234" strokeWidth="2" />
    </svg>
  );
}

function PureChatHeader({
  chatId,
  selectedVisibilityType,
  isReadonly,
}: {
  chatId: string;
  selectedVisibilityType: VisibilityType;
  isReadonly: boolean;
}) {
  const { toggleSidebar, isMobile } = useSidebar();

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b border-[#e5dac4] bg-[#fffdf8]/95 px-3 backdrop-blur-xl md:px-5">
      {isMobile && (
        <Button
          className="size-9 rounded-xl text-[#80602a] hover:bg-[#eee7d8]"
          onClick={toggleSidebar}
          size="icon"
          variant="ghost"
        >
          <PanelLeftIcon className="size-5" />
        </Button>
      )}

      <div className="flex items-center gap-2.5">
        <ArchHeaderMark />
        <div className="flex flex-col">
          <span className="font-serif text-base font-bold tracking-[0.16em] text-[#96702e]">
            ARCH
          </span>
          <span className="text-[9px] font-semibold tracking-[0.15em] text-[#9a8052]">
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