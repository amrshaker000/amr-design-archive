"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { ArrowLeft, ExternalLink, Layers } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { FolderCard } from "@/components/FolderCard";
import { FileCard } from "@/components/FileCard";
import { IndexList } from "@/components/IndexList";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ColorSwatchGrid } from "@/components/ColorSwatchGrid";
import { TypeSpecimen } from "@/components/TypeSpecimen";
import { LogoToggleCard } from "@/components/LogoToggleCard";
import { ContactDrawer } from "@/components/ContactDrawer";
import { EmptyState } from "@/components/EmptyState";
import { useArchiveStore } from "@/components/ArchiveStoreProvider";
import {
  countAllAssets,
  countAssets,
  filterNodes,
  getVisibleFiles,
  isFile,
  isFolder,
  resolvePath,
} from "@/lib/archive-utils";
import type { ArchiveCategory, FileNode } from "@/types/archive";
import { ARCHIVE_CATEGORIES, CONTACT_INFO } from "@/lib/constants";

const LightboxModal = dynamic(
  () => import("@/components/LightboxModal").then((m) => m.LightboxModal),
  { ssr: false }
);

export function ArchiveExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { manifest, hydrated } = useArchiveStore();

  const [contactOpen, setContactOpen] = useState(false);

  // URL-synced state (no redundant useState + useEffect!)
  const rawFilter = searchParams.get("filter") ?? "All";
  const activeCategory: ArchiveCategory = ARCHIVE_CATEGORIES.includes(
    rawFilter as ArchiveCategory
  )
    ? (rawFilter as ArchiveCategory)
    : "All";
  const viewMode: "grid" | "index" =
    searchParams.get("view") === "index" ? "index" : "grid";
  const slugPath = searchParams.get("path") ?? "";
  const activeItemId = searchParams.get("item");
  const searchQuery = searchParams.get("q") ?? "";

  const updateParams = useCallback(
    (patch: Record<string, string | null>) => {
      const next = new URLSearchParams(searchParams.toString());
      for (const [k, v] of Object.entries(patch)) {
        if (!v || (k === "filter" && v === "All") || (k === "view" && v === "grid")) {
          next.delete(k);
        } else {
          next.set(k, v);
        }
      }
      const qs = next.toString();
      router.push(qs ? `/?${qs}` : "/", { scroll: false });
    },
    [router, searchParams]
  );

  // Derived tree resolution (computed cleanly during render)
  const { trail, currentFolder, items } = useMemo(
    () => resolvePath(manifest.nodes, slugPath),
    [manifest.nodes, slugPath]
  );

  const visibleItems = useMemo(
    () =>
      currentFolder
        ? filterNodes(items, "All", searchQuery)
        : filterNodes(items, activeCategory, searchQuery),
    [items, currentFolder, activeCategory, searchQuery]
  );

  const folderNodes = visibleItems.filter(isFolder);
  const fileNodes = visibleItems.filter(isFile);
  const logoFiles = fileNodes.filter((f) => f.isLogo);
  const regularFiles = fileNodes.filter((f) => !f.isLogo);
  const lightboxFiles: FileNode[] = useMemo(
    () => getVisibleFiles(visibleItems),
    [visibleItems]
  );
  const totalCount = useMemo(
    () => countAllAssets(manifest.nodes),
    [manifest.nodes]
  );

  const handleOpenFolder = useCallback(
    (slug: string) => {
      const nextPath = slugPath ? `${slugPath}/${slug}` : slug;
      updateParams({ path: nextPath, item: null, q: null });
    },
    [slugPath, updateParams]
  );

  const handleOpenFile = useCallback(
    (file: FileNode) => {
      updateParams({ item: file.id });
    },
    [updateParams]
  );

  const handleNavigateBreadcrumb = useCallback(
    (nextPath: string) => {
      updateParams({ path: nextPath || null, item: null, q: null });
    },
    [updateParams]
  );

  const handleResetHome = useCallback(() => {
    router.push("/", { scroll: false });
  }, [router]);

  const handleResetFilters = useCallback(() => {
    updateParams({ filter: null, q: null });
  }, [updateParams]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <TopBar
          activeCategory={activeCategory}
          onCategoryChange={(cat) =>
            updateParams({ filter: cat, path: null, item: null })
          }
          viewMode={viewMode}
          onViewModeChange={(mode) => updateParams({ view: mode })}
          searchQuery={searchQuery}
          onSearchChange={(q) => updateParams({ q: q || null })}
          totalCount={totalCount}
          onOpenContact={() => setContactOpen(true)}
          onResetHome={handleResetHome}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {/* Breadcrumbs inside nested folders */}
          <Breadcrumbs trail={trail} onNavigate={handleNavigateBreadcrumb} />

          {/* Current Folder Header */}
          {currentFolder && (
            <section className="mb-6 border border-ink/20 bg-proof p-4 shadow-proof sm:p-6">
              <div
                className="mb-3 h-1 w-16"
                style={{ backgroundColor: currentFolder.tabColor }}
                aria-hidden="true"
              />
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const parent = trail.slice(0, -1).map((f) => f.slug).join("/");
                        handleNavigateBreadcrumb(parent);
                      }}
                      className="inline-flex items-center gap-1 border border-ink/20 bg-paper px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink transition hover:border-cobalt hover:text-cobalt"
                    >
                      <ArrowLeft className="h-3 w-3" />
                      Back
                    </button>
                    <span
                      dir="ltr"
                      className="font-mono text-[10px] uppercase tracking-widest text-graphite tabular-nums"
                    >
                      {currentFolder.year} · {countAssets(currentFolder)} files
                    </span>
                  </div>

                  <h1
                    dir="auto"
                    className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
                  >
                    {currentFolder.title}
                  </h1>
                  {currentFolder.subtitle && (
                    <p
                      dir="auto"
                      className="mt-0.5 font-mono text-xs uppercase tracking-wider text-cobalt"
                    >
                      {currentFolder.subtitle}
                    </p>
                  )}
                  <p
                    dir="auto"
                    className="mt-2 text-sm leading-relaxed text-graphite"
                  >
                    {currentFolder.description}
                  </p>
                </div>

                {currentFolder.viewUrl && (
                  <a
                    href={currentFolder.viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 border border-ink/25 bg-paper px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-ink transition hover:border-cobalt hover:bg-cobalt hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Canva Preview
                  </a>
                )}
              </div>
            </section>
          )}

          {/* Subtle root exhibition header bar (keeps designs above the fold!) */}
          {!currentFolder && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-2">
              <div className="flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-cobalt" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink">
                  {activeCategory === "All"
                    ? "Selected Exhibition — Brand Systems, Print & Templates"
                    : `Filter: ${activeCategory}`}
                </span>
              </div>
              <span
                dir="ltr"
                className="font-mono text-[10px] uppercase tracking-wider text-graphite tabular-nums"
              >
                {visibleItems.length} {visibleItems.length === 1 ? "entry" : "entries"} shown
              </span>
            </div>
          )}

          {/* Folder-level verified Color Swatches & Typography */}
          {currentFolder?.swatches && currentFolder.swatches.length > 0 && (
            <ColorSwatchGrid swatches={currentFolder.swatches} />
          )}
          {currentFolder?.typography && currentFolder.typography.length > 0 && (
            <TypeSpecimen items={currentFolder.typography} />
          )}

          {/* Loading Skeleton before client hydration */}
          {!hydrated ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-72 animate-pulse border border-ink/10 bg-paper/70"
                />
              ))}
            </div>
          ) : visibleItems.length === 0 ? (
            <EmptyState
              query={searchQuery}
              category={activeCategory}
              onReset={handleResetFilters}
            />
          ) : viewMode === "index" ? (
            <IndexList
              nodes={visibleItems}
              onOpenFolder={handleOpenFolder}
              onOpenFile={handleOpenFile}
            />
          ) : (
            <div className="space-y-8">
              {/* Folders grid */}
              {folderNodes.length > 0 && (
                <section aria-label="Project Folders">
                  {currentFolder && (
                    <h2 className="mb-3 border-b border-ink/15 pb-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-ink">
                      Sub-folders ({folderNodes.length})
                    </h2>
                  )}
                  <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
                    {folderNodes.map((folder, i) => (
                      <FolderCard
                        key={folder.id}
                        folder={folder}
                        index={i}
                        onOpen={handleOpenFolder}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Logo Toggle Grid (for 04_Logos_&_Marks) */}
              {logoFiles.length > 0 && (
                <section aria-label="Logos and Marks">
                  <div className="mb-3 flex items-center justify-between border-b border-ink/15 pb-1.5">
                    <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-ink">
                      Logos &amp; Lockups ({logoFiles.length})
                    </h2>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-graphite">
                      Toggle Light / Dark preview
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {logoFiles.map((file) => (
                      <LogoToggleCard
                        key={file.id}
                        file={file}
                        onOpen={handleOpenFile}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Regular Files / Standalone Deliverables */}
              {regularFiles.length > 0 && (
                <section aria-label="Design Deliverables">
                  {!currentFolder && folderNodes.length > 0 && (
                    <div className="mb-3 flex items-center justify-between border-b border-ink/15 pb-1.5">
                      <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-ink">
                        Standalone Print &amp; Campaign Sheets ({regularFiles.length})
                      </h2>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-graphite">
                        Click to inspect full-screen
                      </span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {regularFiles.map((file, i) => (
                      <FileCard
                        key={file.id}
                        file={file}
                        index={i}
                        onOpen={handleOpenFile}
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </main>

        {/* Minimal Archival Footer */}
        <footer className="mt-12 border-t border-ink/15 bg-paper/60">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 px-4 py-5 text-xs text-graphite sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="font-display font-bold text-ink">
                {CONTACT_INFO.nameEn} · {CONTACT_INFO.nameAr}
              </span>
              <span dir="ltr" className="font-mono text-[11px]">
                {CONTACT_INFO.email}
              </span>
              <span dir="ltr" className="font-mono text-[11px]">
                {CONTACT_INFO.phone}
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider">
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cobalt"
              >
                LinkedIn
              </a>
              <span>·</span>
              <a
                href={CONTACT_INFO.ronaqUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cobalt"
              >
                Ronaq
              </a>
              <span>·</span>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="text-cobalt hover:underline"
              >
                Contact
              </button>
            </div>
          </div>
        </footer>

        <LightboxModal
          files={lightboxFiles}
          activeId={activeItemId}
          onClose={() => updateParams({ item: null })}
          onNavigate={(id) => updateParams({ item: id })}
        />

        <ContactDrawer open={contactOpen} onClose={() => setContactOpen(false)} />
      </div>
    </MotionConfig>
  );
}
