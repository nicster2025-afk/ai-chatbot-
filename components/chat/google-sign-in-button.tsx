"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export function GoogleSignInButton() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn("google", { redirectTo: "/" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      className="flex h-11 w-full items-center justify-center gap-3 rounded-xl border border-[#e8dfce] bg-white px-4 text-sm font-medium text-[#493f30] shadow-sm transition-colors hover:bg-[#fbf8f1] disabled:cursor-wait disabled:opacity-60"
      disabled={isLoading}
      onClick={handleSignIn}
      type="button"
    >
      <span
        aria-hidden="true"
        className="flex size-5 items-center justify-center rounded-full border border-[#eee7da] text-sm font-bold text-[#4285f4]"
      >
        G
      </span>
      {isLoading ? "Connecting to Google..." : "Continue with Google"}
    </button>
  );
}