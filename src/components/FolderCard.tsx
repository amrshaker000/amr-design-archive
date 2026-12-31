"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FolderOpen, ArrowUpRight } from "lucide-react";
import { countAssets } from "@/lib/archive-utils";
import type { FolderNode } from "@/types/archive";

interface FolderCardProps {
  folder: FolderNode;
  index: number;
  onOpen: (slug: string) => void;
}

export function FolderCard({ folder, index, onOpen }: FolderCardProps) {
  const [imgError, setImgError] = useState(false);
  const total = countAssets(folder);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.04, 0.24) }}
      className="group relative flex flex-col"
    >
      <button
        type="button"
        onClick={() => onOpen(folder.slug)}
        className="flex h-full flex-col text-left focus-visible:outline-cobalt"
      >
        {/* Physical Folder Tab Strip */}
        <div className="flex items-end justify-between pl-0 pr-2">
          <span
            className="folder-tab inline-flex items-center gap-2 px-3 py-1.5 pr-6 font-mono text-[10px] font-semibold uppercase tracking-widest text-white shadow-tab transition-transform duration-200 group-hover:-translate-y-0.5"
            style={{ backgroundColor: folder.tabColor || "#171614" }}
          >
            <FolderOpen className="h-3 w-3 shrink-0 opacity-90" />
            <span dir="ltr">{folder.tabLabel || String(index + 1).padStart(2, "0")}</span>
          </span>
          <span
            dir="ltr"
            className="pb-1 font-mono text-[10px] uppercase tracking-wider text-graphite tabular-nums"
          >
            {folder.year} · {total} {total === 1 ? "file" : "files"}
          </span>
        </div>

        {/* Unbleached Paper Folder Body */}
        <div className="relative flex flex-1 flex-col overflow-hidden border border-ink/20 bg-paper p-2.5 shadow-proof transition-all duration-200 group-hover:-translate-y-1 group-hover:border-ink/50">
          {/* Top accent rule matching brand tab */}
          <div
            className="absolute inset-x-0 top-0 h-[3px]"
            style={{ backgroundColor: folder.tabColor || "#171614" }}
            aria-hidden="true"
          />

          {/* Raised Proof Sheet Thumbnail */}
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-ink/10 bg-proof p-1.5">
            {!imgError ? (
              <img
                src={folder.coverSrc}
                alt={folder.title}
                width={folder.coverWidth}
                height={folder.coverHeight}
                loading={index < 4 ? "eager" : "lazy"}
                onError={() => setImgError(true)}
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-proof p-4 text-center">
                <FolderOpen className="h-6 w-6 text-graphite/50" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-graphite">
                  Preview unavailable
                </span>
              </div>
            )}

            {/* Subtle swatch strip preview if verified swatches exist */}
            {folder.swatches && folder.swatches.length > 0 && (
              <div
                className="absolute bottom-2 right-2 flex overflow-hidden border border-white/80 shadow-sm"
                aria-hidden="true"
              >
                {folder.swatches.slice(0, 4).map((s) => (
                  <span
                    key={s.id}
                    className="h-3.5 w-3.5"
                    style={{ backgroundColor: s.hex }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Caption area */}
          <div className="mt-3 flex flex-1 flex-col justify-between gap-2 px-0.5 pb-0.5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <h2
                  dir="auto"
                  className="font-display text-base font-bold leading-snug text-ink transition group-hover:text-cobalt sm:text-lg"
                >
                  {folder.title}
                </h2>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-graphite opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-hover:text-cobalt" />
              </div>
              <p
                dir="auto"
                className="mt-1 line-clamp-2 text-xs leading-relaxed text-graphite"
              >
                {folder.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 pt-1">
              {folder.categories.slice(0, 3).map((cat) => (
                <span
                  key={cat}
                  className="border border-ink/10 bg-proof px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-graphite"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>
      </button>
    </motion.article>
  );
}
