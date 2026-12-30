"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { ColorSwatch } from "@/types/archive";

interface ColorSwatchGridProps {
  swatches: ColorSwatch[];
}

export function ColorSwatchGrid({ swatches }: ColorSwatchGridProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (swatch: ColorSwatch) => {
    try {
      await navigator.clipboard.writeText(swatch.hex);
      setCopiedId(swatch.id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard blocked fallback
    }
  };

  if (!swatches.length) return null;

  return (
    <section aria-label="Color Palette" className="mb-8">
      <div className="mb-3 flex items-center justify-between border-b border-ink/15 pb-2">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-ink">
          02_Colors_&amp;_Palette — Verified Swatches
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-wider text-graphite">
          Click any card to copy HEX
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {swatches.map((s) => {
          const copied = copiedId === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => handleCopy(s)}
              className="group flex flex-col overflow-hidden border border-ink/20 bg-proof text-left shadow-proof transition hover:-translate-y-0.5 hover:border-cobalt focus-visible:outline-cobalt"
            >
              <div
                className="relative flex h-24 w-full items-end justify-between p-2.5"
                style={{ backgroundColor: s.hex, color: s.textOnSwatch }}
              >
                <span
                  dir="ltr"
                  className="font-mono text-xs font-semibold tracking-wider"
                >
                  {s.hex}
                </span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-black/15 backdrop-blur-xs">
                  {copied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 opacity-80 group-hover:opacity-100" />
                  )}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-0.5 p-2.5">
                <span dir="auto" className="font-display text-sm font-bold text-ink">
                  {copied ? "Copied!" : s.name}
                </span>
                <span dir="auto" className="text-[11px] text-graphite">
                  {s.role}
                </span>
                {s.rgb && (
                  <span
                    dir="ltr"
                    className="mt-1 font-mono text-[10px] text-graphite tabular-nums"
                  >
                    RGB {s.rgb}
                  </span>
                )}
                {s.contrastNote && (
                  <span
                    dir="ltr"
                    className="font-mono text-[10px] font-medium text-cobalt"
                  >
                    {s.contrastNote}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
