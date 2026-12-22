"use client";

import { useEffect, useState } from "react";

type Status = "idle" | "copied" | "failed";

/**
 * Icon button that copies the email address, for visitors whose mailto: link
 * opens nothing (webmail users without a mail app). The result is announced
 * in a live region; a failure is also shown, so the visitor copies it by hand.
 */
export function CopyEmailButton({
  email,
  labels,
  className = "",
}: {
  email: string;
  labels: { copy: string; copied: string; failed: string };
  /** Extra classes for the button, e.g. to position it over a card. */
  className?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");

  // Go back to the copy icon a moment after copying.
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      // No clipboard access (old browser or insecure context).
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={labels.copy}
        title={labels.copy}
        className={`inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-line-strong text-ink-soft hover:bg-surface-sunken hover:text-ink motion-safe:transition-colors ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {status === "copied" ? (
            <path d="M20 6 9 17l-5-5" />
          ) : (
            <>
              <rect x="9" y="9" width="12" height="12" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h10" />
            </>
          )}
        </svg>
      </button>
      <span
        role="status"
        className={
          status === "failed"
            ? "mt-2 text-caption text-ink-soft"
            : "sr-only"
        }
      >
        {status === "copied" ? labels.copied : null}
        {status === "failed" ? labels.failed : null}
      </span>
    </>
  );
}
