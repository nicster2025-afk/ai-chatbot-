"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useActionState, useEffect, useState } from "react";

import { AuthForm } from "@/components/chat/auth-form";
import { SubmitButton } from "@/components/chat/submit-button";
import { toast } from "@/components/chat/toast";
import { type RegisterActionState, register } from "../actions";

export default function Page() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isSuccessful, setIsSuccessful] = useState(false);

  const [state, formAction] = useActionState<RegisterActionState, FormData>(
    register,
    { status: "idle" }
  );

  const { update: updateSession } = useSession();

  useEffect(() => {
    if (state.status === "user_exists") {
      toast({
        description: "An account with this email already exists.",
        type: "error",
      });
    } else if (state.status === "failed") {
      toast({
        description: "We couldn't create your account. Please try again.",
        type: "error",
      });
    } else if (state.status === "invalid_data") {
      toast({
        description: "Enter a valid email and a password of at least 6 characters.",
        type: "error",
      });
    } else if (state.status === "success") {
      toast({ description: "Welcome to ARCH!", type: "success" });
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
          Start creating
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#302a20] sm:text-4xl">
          Create your account
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#817765]">
          Your ideas, projects and conversations begin here.
        </p>
      </div>

      <div className="rounded-3xl border border-[#e8dfce] bg-white p-6 shadow-[0_15px_45px_rgba(80,62,31,0.06)] sm:p-8">
        <AuthForm action={handleSubmit} defaultEmail={email}>
          <div className="pt-2">
            <SubmitButton isSuccessful={isSuccessful}>
              Create my ARCH account
            </SubmitButton>
          </div>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#eee7da]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-xs text-[#a09480]">
                ALREADY REGISTERED?
              </span>
            </div>
          </div>

          <p className="text-center text-sm text-[#817765]">
            Already have an account?{" "}
            <Link
              className="font-semibold text-[#9b762f] hover:underline"
              href="/login"
            >
              Sign in
            </Link>
          </p>
        </AuthForm>
      </div>

      <p className="text-center text-xs leading-5 text-[#a09480]">
        By creating an account, you acknowledge our{" "}
        <Link href="/terms" className="underline hover:text-[#9b762f]">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline hover:text-[#9b762f]">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}