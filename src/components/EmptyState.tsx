"use client";

import { FolderSearch, RotateCcw } from "lucide-react";

interface EmptyStateProps {
  query?: string;
  category?: string;
  onReset: () => void;
}

export function EmptyState({ query, category, onReset }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-ink/25 bg-proof px-6 py-16 text-center">
      <FolderSearch className="h-8 w-8 text-graphite/60" />
      <h3 className="mt-3 font-display text-lg font-bold text-ink">
        No matching archive items
      </h3>
      <p className="mt-1 max-w-sm text-xs text-graphite">
        No folders or files matched{" "}
        {query ? <strong className="text-ink">&ldquo;{query}&rdquo;</strong> : null}
        {query && category && category !== "All" ? " inside " : null}
        {category && category !== "All" ? (
          <strong className="text-ink">{category}</strong>
        ) : null}
        .
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 inline-flex items-center gap-1.5 bg-cobalt px-4 py-2 font-mono text-xs uppercase tracking-wider text-white transition hover:bg-ink"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset Filters
      </button>
    </div>
  );
}
