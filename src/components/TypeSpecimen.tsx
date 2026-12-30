"use client";

import type { TypeSpecimenItem } from "@/types/archive";

interface TypeSpecimenProps {
  items: TypeSpecimenItem[];
}

export function TypeSpecimen({ items }: TypeSpecimenProps) {
  if (!items.length) return null;

  return (
    <section aria-label="Typography System" className="mb-8">
      <div className="mb-3 border-b border-ink/15 pb-2">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-ink">
          03_Typography — Verified Type Families
        </h2>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between border border-ink/20 bg-proof p-4 shadow-proof"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span
                  dir="auto"
                  className="font-display text-xl font-bold text-ink"
                >
                  {item.family}
                </span>
                <span
                  dir="ltr"
                  className="shrink-0 border border-ink/15 bg-paper px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-graphite"
                >
                  {item.weights}
                </span>
              </div>
              <p dir="auto" className="mt-1 text-xs text-graphite">
                {item.role}
              </p>

              <div className="mt-4 space-y-2 border-t border-ink/10 pt-3">
                {item.sampleEn && (
                  <p dir="ltr" className="font-display text-lg font-semibold tracking-tight text-ink">
                    {item.sampleEn}
                  </p>
                )}
                {item.sampleAr && (
                  <p dir="rtl" className="font-arabic text-lg font-semibold text-ink">
                    {item.sampleAr}
                  </p>
                )}
              </div>
            </div>

            {item.licenseNote && (
              <p
                dir="auto"
                className="mt-3 font-mono text-[10px] text-graphite"
              >
                {item.licenseNote}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
