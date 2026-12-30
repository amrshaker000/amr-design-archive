"use client";

import { RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <div className="max-w-md border border-ink/20 bg-proof p-8 shadow-proof">
        <p className="font-mono text-xs uppercase tracking-widest text-vermilion">
          Archive Load Error
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-ink">
          Unable to render this sheet
        </h2>
        <p className="mt-2 text-sm text-graphite">
          {error.message || "An unexpected error occurred while displaying the archive."}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 inline-flex items-center gap-2 bg-ink px-4 py-2 font-mono text-xs uppercase tracking-wider text-proof transition hover:bg-cobalt"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Retry
        </button>
      </div>
    </div>
  );
}
