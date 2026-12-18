
"use client";

import { Button } from "@/components/ui/button";
import { LockIcon } from "./icons";

export type VisibilityType = "private" | "public";

export function VisibilitySelector({
  className,
  ...buttonProps
}: {
  chatId: string;
  selectedVisibilityType: VisibilityType;
} & React.ComponentProps<typeof Button>) {
  return (
    <Button
      {...buttonProps}
      className={className}
      data-testid="visibility-selector"
      size="sm"
      variant="outline"
      disabled
      aria-label="Private chat"
      title="Only you can access this chat"
    >
      <LockIcon />
      <span className="md:sr-only">Private</span>
    </Button>
  );
}
