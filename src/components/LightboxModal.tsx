"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Sun, Moon, ExternalLink } from "lucide-react";
import type { FileNode } from "@/types/archive";

interface LightboxModalProps {
  files: FileNode[];
  activeId: string | null;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export function LightboxModal({
  files,
  activeId,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const [darkCanvas, setDarkCanvas] = useState(false);

  const index = files.findIndex((f) => f.id === activeId);
  const file = index >= 0 ? files[index] : null;

  useEffect(() => {
    if (!file) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && files.length > 1) {
        onNavigate(files[(index + 1) % files.length].id);
      }
      if (e.key === "ArrowLeft" && files.length > 1) {
        onNavigate(files[(index - 1 + files.length) % files.length].id);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [file, files, index, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {file && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={file.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex flex-col bg-ink/90 backdrop-blur-sm"
          onClick={onClose}
        >
          {/* Top toolbar */}
          <div
            className="flex h-14 shrink-0 items-center justify-between border-b border-white/15 bg-ink/95 px-4 text-proof sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0 pr-4">
              <div className="flex items-center gap-2">
                <span
                  dir="ltr"
                  className="border border-white/25 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-white/80"
                >
                  {file.formatLabel}
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-[11px] text-white/60 tabular-nums"
                >
                  {index + 1} / {files.length}
                </span>
              </div>
              <h2
                dir="auto"
                className="truncate font-display text-sm font-bold text-white sm:text-base"
              >
                {file.title}
              </h2>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {file.isLogo && (
                <button
                  type="button"
                  onClick={() => setDarkCanvas((v) => !v)}
                  className="inline-flex h-8 items-center gap-1.5 border border-white/25 px-2.5 font-mono text-[11px] uppercase tracking-wider text-white hover:bg-white/10"
                >
                  {darkCanvas ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                  {darkCanvas ? "Light" : "Dark"}
                </button>
              )}
              {file.viewUrl && (
                <a
                  href={file.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 border border-white/25 px-2.5 font-mono text-[11px] uppercase tracking-wider text-white hover:bg-cobalt hover:border-cobalt"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Preview</span>
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close viewer"
                className="flex h-8 w-8 items-center justify-center border border-white/25 text-white transition hover:bg-vermilion hover:border-vermilion"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Main Stage */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {files.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate(files[(index - 1 + files.length) % files.length].id)}
                aria-label="Previous item"
                className="absolute left-3 z-10 flex h-10 w-10 items-center justify-center border border-white/25 bg-ink/80 text-white transition hover:bg-cobalt hover:border-cobalt sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.div
              key={file.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.18 }}
              className={`flex max-h-full max-w-full items-center justify-center border border-white/15 p-3 shadow-2xl ${
                file.isLogo
                  ? darkCanvas
                    ? "bg-[#171614]"
                    : "bg-[#FCF9F4]"
                  : "bg-proof"
              }`}
            >
              <img
                src={file.src}
                alt={file.title}
                className="max-h-[72vh] max-w-[85vw] object-contain"
              />
            </motion.div>

            {files.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate(files[(index + 1) % files.length].id)}
                aria-label="Next item"
                className="absolute right-3 z-10 flex h-10 w-10 items-center justify-center border border-white/25 bg-ink/80 text-white transition hover:bg-cobalt hover:border-cobalt sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Caption bar */}
          <div
            className="shrink-0 border-t border-white/15 bg-ink/95 px-4 py-3 text-proof sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto flex max-w-4xl flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <p dir="auto" className="text-xs text-white/85 sm:text-sm">
                {file.description}
              </p>
              <span
                dir="ltr"
                className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-white/55 tabular-nums"
              >
                {file.width}×{file.height}px · {file.year} · Esc to close
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
