"use client";

import { cn } from "@/lib/utils";
import { Check, Copy } from "lucide-react";
import { useCallback, useState } from "react";
import { useToast } from "./Toast";

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
  variant?: "icon" | "button";
}

export default function CopyButton({
  text,
  label = "Copy",
  className,
  variant = "icon",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast("Copied!", "success");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast("Failed to copy", "error");
    }
  }, [text, toast]);

  if (variant === "button") {
    return (
      <button
        onClick={handleCopy}
        className={cn(
          "inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg border border-border",
          "text-ink2 hover:text-ink hover:bg-bg transition-colors",
          copied && "text-brand-500 border-brand-200",
          className
        )}
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? "Copied!" : label}
      </button>
    );
  }

  return (
    <button
      onClick={handleCopy}
      className={cn(
        "p-1.5 rounded-md text-ink3 hover:text-ink hover:bg-bg transition-colors",
        copied && "text-brand-500",
        className
      )}
      aria-label={copied ? "Copied" : label}
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
    </button>
  );
}
