"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutGrid, List, Mail, Settings2, Search, X } from "lucide-react";
import { ARCHIVE_CATEGORIES } from "@/lib/constants";
import type { ArchiveCategory } from "@/types/archive";

interface TopBarProps {
  activeCategory: ArchiveCategory;
  onCategoryChange: (cat: ArchiveCategory) => void;
  viewMode: "grid" | "index";
  onViewModeChange: (mode: "grid" | "index") => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  totalCount: number;
  onOpenContact: () => void;
  onResetHome: () => void;
}

export function TopBar({
  activeCategory,
  onCategoryChange,
  viewMode,
  onViewModeChange,
  searchQuery,
  onSearchChange,
  totalCount,
  onOpenContact,
  onResetHome,
}: TopBarProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top utility row */}
        <div className="flex h-14 items-center justify-between gap-3">
          <button
            type="button"
            onClick={onResetHome}
            className="group flex items-center gap-2.5 text-left focus-visible:outline-cobalt"
            aria-label="Return to archive root"
          >
            <span className="relative flex h-6 w-6 items-center justify-center border border-ink bg-ink text-[10px] font-mono font-semibold text-proof transition group-hover:bg-cobalt group-hover:border-cobalt">
              AS
              <span
                className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-vermilion"
                aria-hidden="true"
              />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-extrabold tracking-tight text-ink sm:text-base">
                AMR SHAKER
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-graphite tabular-nums">
                Design Archive · {totalCount} items
              </span>
            </div>
          </button>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {searchOpen ? (
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-graphite" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search archive..."
                  aria-label="Search archive"
                  className="h-8 w-40 border border-ink/25 bg-proof pl-8 pr-7 font-mono text-xs text-ink placeholder:text-graphite/70 focus:border-cobalt focus:outline-none sm:w-56"
                />
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange("");
                    setSearchOpen(false);
                  }}
                  aria-label="Close search"
                  className="absolute right-1.5 p-1 text-graphite hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search archive"
                className="flex h-8 w-8 items-center justify-center border border-ink/15 bg-proof text-ink transition hover:border-ink"
              >
                <Search className="h-3.5 w-3.5" />
              </button>
            )}

            {/* Grid / Index toggle */}
            <div
              className="hidden items-center border border-ink/15 bg-proof sm:flex"
              role="group"
              aria-label="View mode"
            >
              <button
                type="button"
                onClick={() => onViewModeChange("grid")}
                aria-pressed={viewMode === "grid"}
                aria-label="Archive Grid view"
                className={`flex h-8 w-8 items-center justify-center transition ${
                  viewMode === "grid"
                    ? "bg-ink text-proof"
                    : "text-graphite hover:text-ink"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange("index")}
                aria-pressed={viewMode === "index"}
                aria-label="Compact Index List view"
                className={`flex h-8 w-8 items-center justify-center transition ${
                  viewMode === "index"
                    ? "bg-ink text-proof"
                    : "text-graphite hover:text-ink"
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>

            <Link
              href="/admin"
              className="flex h-8 items-center gap-1.5 border border-ink/15 bg-proof px-2.5 font-mono text-[11px] uppercase tracking-wider text-ink transition hover:border-cobalt hover:text-cobalt"
              title="Manage Archive (CRUD Dashboard)"
            >
              <Settings2 className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Admin</span>
            </Link>

            <button
              type="button"
              onClick={onOpenContact}
              className="flex h-8 items-center gap-1.5 bg-cobalt px-3 font-mono text-[11px] uppercase tracking-wider text-white transition hover:bg-ink"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Contact</span>
            </button>
          </div>
        </div>

        {/* Filter chips strip */}
        <div className="flex items-center justify-between gap-2 border-t border-ink/10 py-2 overflow-x-auto no-scrollbar">
          <nav
            className="flex items-center gap-1.5"
            aria-label="Archive category filters"
          >
            {ARCHIVE_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onCategoryChange(cat)}
                  aria-pressed={active}
                  className={`shrink-0 border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide transition ${
                    active
                      ? "border-cobalt bg-cobalt text-white"
                      : "border-ink/15 bg-proof text-graphite hover:border-ink hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </nav>

          {/* Mobile view toggle */}
          <div className="flex shrink-0 items-center border border-ink/15 bg-proof sm:hidden">
            <button
              type="button"
              onClick={() => onViewModeChange("grid")}
              aria-pressed={viewMode === "grid"}
              aria-label="Grid view"
              className={`flex h-7 w-7 items-center justify-center ${
                viewMode === "grid" ? "bg-ink text-proof" : "text-graphite"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange("index")}
              aria-pressed={viewMode === "index"}
              aria-label="List view"
              className={`flex h-7 w-7 items-center justify-center ${
                viewMode === "index" ? "bg-ink text-proof" : "text-graphite"
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
