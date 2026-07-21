"use client";

import { useState } from "react";
import { Check, Loader2, ShieldQuestion } from "lucide-react";

export default function RobotCheck({
  checked,
  onVerified,
}: {
  checked: boolean;
  onVerified: (v: boolean) => void;
}) {
  const [verifying, setVerifying] = useState(false);

  function handleClick() {
    if (checked || verifying) return;
    setVerifying(true);
    // simulate a short verification delay, like a real captcha widget
    setTimeout(() => {
      setVerifying(false);
      onVerified(true);
    }, 900);
  }

  return (
    <div
      onClick={handleClick}
      role="checkbox"
      aria-checked={checked}
      className={`flex cursor-pointer items-center justify-between gap-3 rounded-md border px-4 py-3 transition-colors ${
        checked ? "border-running/50 bg-running/10" : "border-border bg-bg hover:border-border-soft"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-5 w-5 flex-none items-center justify-center rounded border ${
            checked ? "border-running bg-running" : "border-text-muted"
          }`}
        >
          {verifying ? (
            <Loader2 size={13} className="animate-spin text-text-muted" />
          ) : checked ? (
            <Check size={13} className="text-bg" strokeWidth={3} />
          ) : null}
        </div>
        <span className="text-sm text-text">
          {checked ? "Vérifié — vous n'êtes pas un robot" : "Je ne suis pas un robot"}
        </span>
      </div>
      <ShieldQuestion size={20} className="text-text-muted" />
    </div>
  );
}
