"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";

export function CopyButton({
  text,
  className = "",
  idleLabel = "复制",
}: {
  text: string;
  className?: string;
  idleLabel?: string;
}) {
  const [feedback, setFeedback] = useState<{ text: string; state: "copied" | "failed" } | null>(null);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const current = feedback?.text === text ? feedback.state : null;

  useEffect(() => () => {
    if (timeout.current !== null) clearTimeout(timeout.current);
  }, []);

  async function handleCopy() {
    if (!text.trim()) return;
    if (timeout.current !== null) clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(text);
      setFeedback({ text, state: "copied" });
      timeout.current = setTimeout(() => setFeedback(null), 2000);
    } catch {
      setFeedback({ text, state: "failed" });
    }
  }

  return (
    <span className="inline-flex min-w-20 flex-col items-start">
      <Button type="button" variant="secondary" onClick={handleCopy} disabled={!text.trim()} className={`min-w-20 rounded-lg ${className}`}>
        {current === "copied" ? "已复制" : idleLabel}
      </Button>
      <span className="sr-only" role="status">{current === "copied" ? "已复制结果" : ""}</span>
      {current === "failed" && <span role="alert" className="mt-1 text-sm text-[#a02e26]">请手动复制</span>}
    </span>
  );
}
