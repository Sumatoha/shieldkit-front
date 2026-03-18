"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { setToken } from "@/lib/auth";
import { Shield, Loader2 } from "lucide-react";

function CallbackContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = searchParams.get("code");
    if (!code) {
      setError("No authorization code received from GitHub.");
      return;
    }

    let cancelled = false;

    async function exchange() {
      try {
        const { token } = await api.exchangeCode(code!);
        if (cancelled) return;
        setToken(token);
        router.replace("/dashboard");
      } catch (err) {
        if (cancelled) return;
        setError(
          err instanceof Error
            ? err.message
            : "Failed to authenticate. Please try again."
        );
      }
    }

    exchange();
    return () => { cancelled = true; };
  }, [searchParams, router]);

  return (
    <div className="text-center">
      <Shield size={32} className="text-brand-500 mx-auto mb-4" />
      {error ? (
        <>
          <h1 className="text-lg font-semibold text-ink mb-2">
            Authentication failed
          </h1>
          <p className="text-sm text-ink2 mb-6">{error}</p>
          <a
            href="/auth/login"
            className="text-sm font-medium text-brand-500 hover:text-brand-600"
          >
            Try again →
          </a>
        </>
      ) : (
        <>
          <Loader2 size={24} className="animate-spin text-brand-500 mx-auto mb-4" />
          <p className="text-sm text-ink2">Signing you in...</p>
        </>
      )}
    </div>
  );
}

function LoadingFallback() {
  return (
    <div className="text-center">
      <Shield size={32} className="text-brand-500 mx-auto mb-4" />
      <Loader2 size={24} className="animate-spin text-brand-500 mx-auto mb-4" />
      <p className="text-sm text-ink2">Signing you in...</p>
    </div>
  );
}

export default function CallbackPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-bg">
      <Suspense fallback={<LoadingFallback />}>
        <CallbackContent />
      </Suspense>
    </div>
  );
}
