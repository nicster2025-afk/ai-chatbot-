
"use client";

import { updateChatVisibility } from "@/app/(chat)/actions";
import type { VisibilityType } from "@/components/chat/visibility-selector";

export function useChatVisibility({
  chatId,
}: {
  chatId: string;
  initialVisibilityType: VisibilityType;
}) {
  const setVisibilityType = async (
    _updatedVisibilityType: VisibilityType
  ) => {
    await updateChatVisibility({
      chatId,
      visibility: "private",
    });
  };

  return {
    setVisibilityType,
    visibilityType: "private" as const,
  };
}
