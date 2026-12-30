import { Suspense } from "react";
import { ArchiveExplorer } from "@/components/ArchiveExplorer";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-6 h-14 animate-pulse border border-ink/10 bg-paper/70" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse border border-ink/10 bg-paper/70"
              />
            ))}
          </div>
        </div>
      }
    >
      <ArchiveExplorer />
    </Suspense>
  );
}
