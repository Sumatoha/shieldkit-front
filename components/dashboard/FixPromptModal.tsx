"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/shared/Modal";
import CopyButton from "@/components/shared/CopyButton";
import Badge from "@/components/shared/Badge";
import Skeleton from "@/components/shared/Skeleton";
import { SEVERITY_CONFIG } from "@/lib/constants";
import { api, ApiClientError } from "@/lib/api";
import { useToast } from "@/components/shared/Toast";
import type { Finding, FixPromptResponse } from "@/lib/types";

interface FixPromptModalProps {
  open: boolean;
  onClose: () => void;
  finding: Finding | null;
}

export default function FixPromptModal({
  open,
  onClose,
  finding,
}: FixPromptModalProps) {
  const [data, setData] = useState<FixPromptResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!open || !finding) {
      setData(null);
      setError(null);
      return;
    }

    // Use existing fix_prompt if available
    if (finding.fix_prompt) {
      setData({
        finding_id: finding.id,
        prompt: finding.fix_prompt,
        cursor_prompt: `<context>\nFile: ${finding.file_path}\nLine: ${finding.line_number}\nIssue: ${finding.title}\n</context>\n\n${finding.fix_prompt}`,
        claude_code_prompt: finding.fix_prompt,
        confidence: finding.confidence,
      });
      return;
    }

    let cancelled = false;
    setLoading(true);

    async function fetchFix() {
      try {
        const result = await api.generateFix(finding!.id);
        if (!cancelled) setData(result);
      } catch (err) {
        if (!cancelled) {
          if (err instanceof ApiClientError && err.status === 403) {
            setError("Upgrade to Pro for unlimited fix prompts.");
          } else {
            setError("Failed to generate fix prompt. Please try again.");
          }
          toast("Failed to generate fix prompt", "error");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchFix();
    return () => { cancelled = true; };
  }, [open, finding, toast]);

  if (!finding) return null;

  const sevConfig = SEVERITY_CONFIG[finding.severity];

  return (
    <Modal open={open} onClose={onClose} title={`Fix: ${finding.title}`} size="xl">
      <div className="space-y-4">
        {/* Meta */}
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="severity" color={sevConfig.color}>
            {sevConfig.label}
          </Badge>
          <span className="text-xs text-ink3 code-font">
            {finding.file_path}:{finding.line_number}
          </span>
        </div>

        {/* Code snippet */}
        {finding.code_snippet && (
          <div className="rounded-lg bg-[#1A1917] text-[#E8E6E1] p-4 overflow-x-auto">
            <pre className="text-xs code-font leading-relaxed">
              {finding.code_snippet}
            </pre>
          </div>
        )}

        <div className="h-px bg-border" />

        {/* Fix prompt */}
        <div>
          <label className="text-xs font-medium text-ink3 uppercase tracking-wide">
            AI Fix Prompt
          </label>

          {loading ? (
            <div className="mt-3 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          ) : error ? (
            <p className="mt-3 text-sm text-severity-critical">{error}</p>
          ) : data ? (
            <>
              <div className="mt-3 rounded-lg bg-bg border border-border p-4 max-h-60 overflow-y-auto">
                <pre className="text-sm code-font text-ink2 whitespace-pre-wrap leading-relaxed">
                  {data.prompt}
                </pre>
              </div>

              {/* Copy buttons */}
              <div className="mt-4 flex flex-wrap gap-2">
                <CopyButton
                  text={data.cursor_prompt}
                  label="Copy for Cursor"
                  variant="button"
                />
                <CopyButton
                  text={data.claude_code_prompt}
                  label="Copy for Claude Code"
                  variant="button"
                />
                <CopyButton
                  text={data.prompt}
                  label="Copy raw"
                  variant="button"
                />
              </div>

              {/* Confidence */}
              {data.confidence > 0 && (
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs text-ink3">Confidence:</span>
                  <div className="w-24 h-1.5 rounded-full bg-bg overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brand-500"
                      style={{ width: `${data.confidence * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-ink2">
                    {Math.round(data.confidence * 100)}%
                  </span>
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}
