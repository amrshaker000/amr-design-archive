"use client";

import { useState } from "react";
import { Sun, Moon, Maximize2 } from "lucide-react";
import type { FileNode } from "@/types/archive";

interface LogoToggleCardProps {
  file: FileNode;
  onOpen: (file: FileNode) => void;
}

export function LogoToggleCard({ file, onOpen }: LogoToggleCardProps) {
  const [darkBg, setDarkBg] = useState(false);

  return (
    <div className="flex flex-col border border-ink/20 bg-proof p-2.5 shadow-proof">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span
          dir="ltr"
          className="font-mono text-[9px] font-semibold uppercase tracking-widest text-graphite"
        >
          {file.formatLabel}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setDarkBg((v) => !v)}
            aria-label={darkBg ? "Switch to light background" : "Switch to dark background"}
            className="inline-flex h-6 items-center gap-1 border border-ink/20 bg-paper px-1.5 font-mono text-[9px] uppercase tracking-wider text-ink transition hover:border-cobalt hover:text-cobalt"
          >
            {darkBg ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
            {darkBg ? "Light" : "Dark"}
          </button>
          <button
            type="button"
            onClick={() => onOpen(file)}
            aria-label={`Open ${file.title} in lightbox`}
            className="inline-flex h-6 w-6 items-center justify-center border border-ink/20 bg-paper text-ink transition hover:border-cobalt hover:text-cobalt"
          >
            <Maximize2 className="h-3 w-3" />
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onOpen(file)}
        className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border border-ink/10 p-6 transition-colors duration-200 ${
          darkBg ? "bg-[#171614]" : "bg-[#FCF9F4]"
        }`}
      >
        <img
          src={file.src}
          alt={file.title}
          width={file.width}
          height={file.height}
          className="max-h-full max-w-full object-contain"
        />
      </button>

      <div className="mt-2.5 px-0.5">
        <h3 dir="auto" className="font-display text-sm font-bold text-ink">
          {file.title}
        </h3>
        <p dir="auto" className="mt-0.5 line-clamp-1 text-xs text-graphite">
          {file.description}
        </p>
      </div>
    </div>
  );
}
