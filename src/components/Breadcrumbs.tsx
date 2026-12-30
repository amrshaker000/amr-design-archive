"use client";

import { ChevronRight, Home } from "lucide-react";
import type { FolderNode } from "@/types/archive";

interface BreadcrumbsProps {
  trail: FolderNode[];
  onNavigate: (slugPath: string) => void;
}

export function Breadcrumbs({ trail, onNavigate }: BreadcrumbsProps) {
  if (trail.length === 0) return null;

  return (
    <nav
      aria-label="Archive breadcrumbs"
      className="mb-5 flex flex-wrap items-center gap-1.5 border border-ink/15 bg-proof px-3 py-2 text-xs shadow-sm"
    >
      <button
        type="button"
        onClick={() => onNavigate("")}
        className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-graphite transition hover:text-cobalt"
      >
        <Home className="h-3.5 w-3.5" />
        <span>Archive</span>
      </button>

      {trail.map((folder, idx) => {
        const pathSoFar = trail
          .slice(0, idx + 1)
          .map((f) => f.slug)
          .join("/");
        const isLast = idx === trail.length - 1;

        return (
          <span key={folder.id} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-ink/30" aria-hidden="true" />
            {isLast ? (
              <span
                dir="auto"
                className="inline-flex items-center gap-1.5 font-semibold text-ink"
                aria-current="page"
              >
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: folder.tabColor || "#1638E8" }}
                  aria-hidden="true"
                />
                {folder.title}
              </span>
            ) : (
              <button
                type="button"
                dir="auto"
                onClick={() => onNavigate(pathSoFar)}
                className="text-graphite transition hover:text-cobalt"
              >
                {folder.title}
              </button>
            )}
          </span>
        );
      })}
    </nav>
  );
}
