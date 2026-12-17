
"use client";

import { Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";
import { Button } from "../ui/button";

export function SubmitButton({
  children,
  isSuccessful,
}: {
  children: React.ReactNode;
  isSuccessful: boolean;
}) {
  const { pending } = useFormStatus();
  const loading = pending || isSuccessful;

  return (
    <Button
      aria-disabled={loading}
      className="h-12 w-full justify-center gap-3 whitespace-nowrap rounded-full bg-[#a9823d] px-5 text-sm font-semibold text-white hover:bg-[#89672e]"
      disabled={loading}
      type={pending ? "button" : "submit"}
    >
      <span>{children}</span>

      {loading && (
        <Loader2
          className="size-4 shrink-0 animate-spin"
          aria-hidden="true"
        />
      )}

      <output aria-live="polite" className="sr-only">
        {loading ? "Loading" : "Submit form"}
      </output>
    </Button>
  );
}
