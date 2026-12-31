import { Suspense } from "react";
import { ArchiveExplorer } from "@/components/ArchiveExplorer";
import { SEED_MANIFEST } from "@/data/archive.manifest";
import { countAssets, isFolder } from "@/lib/archive-utils";

function StaticArchiveFallback() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-ink/15 bg-canvas">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-extrabold tracking-tight text-ink sm:text-base">
              AMR SHAKER
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
              Design Archive
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-cobalt">
            amrshaker842@gmail.com
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="mb-4 border-b border-ink/15 pb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-ink">
          Selected Exhibition — Brand Systems &amp; Event Visual Identities
        </h1>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SEED_MANIFEST.nodes.map((node) => (
            <article
              key={node.id}
              className="border border-ink/20 bg-paper p-3 shadow-proof"
            >
              {isFolder(node) && (
                <div className="aspect-[4/3] w-full overflow-hidden border border-ink/10 bg-proof p-1.5">
                  <img
                    src={node.coverSrc}
                    alt={node.title}
                    width={node.coverWidth}
                    height={node.coverHeight}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
              <h2 dir="auto" className="mt-3 font-display text-base font-bold text-ink">
                {node.title}
              </h2>
              {isFolder(node) && node.subtitle && (
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-cobalt">
                  {node.subtitle} · {countAssets(node)} files
                </p>
              )}
              <p dir="auto" className="mt-1 text-xs text-graphite">
                {node.description}
              </p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<StaticArchiveFallback />}>
      <ArchiveExplorer />
    </Suspense>
  );
}
