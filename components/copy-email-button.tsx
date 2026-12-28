"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * Interactive button that copies the contact email and shows brief feedback.
 */
export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-stone-200/90 bg-white/85 px-5 text-sm font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-white"
    >
      {copied ? (
        <>
          <Check
            className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
            aria-hidden="true"
          />
          <span>Copied email</span>
        </>
      ) : (
        <>
          <Copy
            className="h-4 w-4 text-stone-500 dark:text-zinc-400"
            aria-hidden="true"
          />
          <span>{email}</span>
        </>
      )}
    </button>
  );
}
