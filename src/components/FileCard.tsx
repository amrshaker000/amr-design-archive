"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Maximize2, ImageOff } from "lucide-react";
import type { FileNode } from "@/types/archive";

interface FileCardProps {
  file: FileNode;
  index: number;
  onOpen: (file: FileNode) => void;
}

export function FileCard({ file, index, onOpen }: FileCardProps) {
  const [imgError, setImgError] = useState(false);

  const aspectClass =
    file.aspect === "portrait"
      ? "aspect-[4/5]"
      : file.aspect === "square"
      ? "aspect-square"
      : file.aspect === "wide"
      ? "aspect-[21/9]"
      : "aspect-[16/10]";

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.2) }}
      className="group flex flex-col"
    >
      <button
        type="button"
        onClick={() => onOpen(file)}
        className="flex h-full flex-col border border-ink/15 bg-proof p-2 text-left shadow-proof transition-all duration-200 hover:-translate-y-1 hover:border-cobalt focus-visible:outline-cobalt"
      >
        {/* Header strip */}
        <div className="mb-1.5 flex items-center justify-between gap-2 px-0.5">
          <span
            dir="ltr"
            className="border border-ink/15 bg-paper px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-widest text-ink"
          >
            {file.formatLabel}
          </span>
          <span
            dir="ltr"
            className="font-mono text-[10px] text-graphite tabular-nums"
          >
            {file.year}
          </span>
        </div>

        {/* Proof sheet visual */}
        <div
          className={`relative w-full overflow-hidden border border-ink/10 ${
            file.isLogo ? "bg-[#F8F6F1] p-4" : "bg-paper"
          } ${aspectClass}`}
        >
          {!imgError ? (
            <img
              src={file.src}
              alt={file.title}
              width={file.width}
              height={file.height}
              loading={index < 4 ? "eager" : "lazy"}
              onError={() => setImgError(true)}
              className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                file.isLogo ? "object-contain" : "object-cover"
              }`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-graphite/60">
              <ImageOff className="h-5 w-5" />
              <span className="font-mono text-[10px] uppercase tracking-wider">
                Asset unavailable
              </span>
            </div>
          )}

          <span
            className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center border border-ink/20 bg-proof/95 text-ink opacity-0 shadow-sm transition group-hover:opacity-100"
            aria-hidden="true"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </div>

        {/* Caption */}
        <div className="mt-2.5 flex flex-1 flex-col justify-between gap-1 px-0.5 pb-0.5">
          <h3
            dir="auto"
            className="font-display text-sm font-bold leading-snug text-ink transition group-hover:text-cobalt"
          >
            {file.title}
          </h3>
          <p
            dir="auto"
            className="line-clamp-2 text-xs leading-relaxed text-graphite"
          >
            {file.description}
          </p>
        </div>
      </button>
    </motion.article>
  );
}
