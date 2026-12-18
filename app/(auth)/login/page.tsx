
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useActionState, useEffect, useState } from "react";

import { AuthForm } from "@/components/chat/auth-form";
import { SubmitButton } from "@/components/chat/submit-button";
import { toast } from "@/components/chat/toast";
import {
  type LoginActionState,
  continueAsGuest,
  login,
} from "../actions";

export default function Page() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isSuccessful, setIsSuccessful] = useState(false);

  const [state, formAction] = useActionState<LoginActionState, FormData>(
    login,
    { status: "idle" }
  );

  const { update: updateSession } = useSession();

  useEffect(() => {
    if (state.status === "failed") {
      toast({ description: "Invalid email or password.", type: "error" });
    } else if (state.status === "invalid_data") {
      toast({
        description: "Please enter a valid email and password.",
        type: "error",
      });
    } else if (state.status === "success") {
      setIsSuccessful(true);
      updateSession();
      router.refresh();
    }
  }, [state.status, updateSession, router]);

  const handleSubmit = (formData: FormData) => {
    setEmail(formData.get("email") as string);
    formAction(formData);
  };

  return (
    <div className="flex flex-col gap-7">
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#a17b39]">
          Welcome back
        </p>

        <h1 className="text-3xl font-semibold tracking-tight text-[#302a20] sm:text-4xl">
          Sign in to ARCH
        </h1>

        <p className="mt-3 text-sm leading-7 text-[#817765] sm:text-base">
          Pick up where you left off. Your workspace is waiting.
        </p>
      </div>

      <div className="rounded-3xl border border-[#e8dfce] bg-white p-5 shadow-[0_15px_45px_rgba(80,62,31,0.06)] sm:p-8">
        <AuthForm action={handleSubmit} defaultEmail={email}>
          <div className="pt-2">
            <SubmitButton isSuccessful={isSuccessful}>
              Sign in to your account
            </SubmitButton>
          </div>

          <div className="relative py-3">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#eee7da]" />
            </div>

            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-xs text-[#a09480]">
                OR
              </span>
            </div>
          </div>

          <form action={continueAsGuest}>
            <button
              type="submit"
              className="min-h-12 w-full rounded-xl border border-[#d8c69f] bg-[#f8f3e9] px-4 py-3 text-sm font-semibold text-[#80602a] transition hover:bg-[#eee3ca]"
            >
              Continue as guest
            </button>
          </form>

          <p className="pt-3 text-center text-sm leading-6 text-[#817765]">
            Don't have an account?{" "}
            <Link
              className="font-semibold text-[#9b762f] hover:underline"
              href="/register"
            >
              Create one
            </Link>
          </p>
        </AuthForm>
      </div>

      <p className="text-center text-xs leading-6 text-[#a09480]">
        By signing in, you agree to use ARCH responsibly and follow our{" "}
        <Link href="/terms" className="underline hover:text-[#9b762f]">
          Terms
        </Link>
        .
      </p>
    </div>
  );
}
