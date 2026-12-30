"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Pencil,
  Eye,
  EyeOff,
  ChevronUp,
  ChevronDown,
  Download,
  Upload,
  RotateCcw,
  FolderPlus,
  FilePlus2,
  Check,
  X,
  Code2,
} from "lucide-react";
import { useArchiveStore } from "@/components/ArchiveStoreProvider";
import {
  countAssets,
  flattenFolders,
  isFolder,
  slugify,
} from "@/lib/archive-utils";
import { ARCHIVE_CATEGORIES } from "@/lib/constants";
import type {
  ArchiveCategory,
  ArchiveNode,
  ColorSwatch,
  FileNode,
  FolderNode,
} from "@/types/archive";

const SELECTABLE_CATEGORIES = ARCHIVE_CATEGORIES.filter(
  (c): c is Exclude<ArchiveCategory, "All"> => c !== "All"
);

type FormMode =
  | { kind: "closed" }
  | { kind: "create-folder"; parentId: string | null }
  | { kind: "create-file"; parentId: string | null }
  | { kind: "edit"; node: ArchiveNode };

function downloadText(filename: string, content: string, mime = "application/json") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function AdminDashboard() {
  const {
    manifest,
    isCustom,
    addNode,
    updateNode,
    deleteNode,
    toggleHidden,
    moveNode,
    replaceManifest,
    resetToSeed,
    exportJson,
    exportTypeScript,
  } = useArchiveStore();

  const [formMode, setFormMode] = useState<FormMode>({ kind: "closed" });
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Form fields
  const [parentId, setParentId] = useState<string>("");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [year, setYear] = useState("2026");
  const [categories, setCategories] = useState<Exclude<ArchiveCategory, "All">[]>([
    "Brand Identity",
  ]);
  const [tabColor, setTabColor] = useState("#1638E8");
  const [tabLabel, setTabLabel] = useState("");
  const [formatLabel, setFormatLabel] = useState("POSTER");
  const [imageSrc, setImageSrc] = useState("");
  const [aspect, setAspect] = useState<"landscape" | "portrait" | "square" | "wide">(
    "landscape"
  );
  const [isLogo, setIsLogo] = useState(false);
  const [viewUrl, setViewUrl] = useState("");
  const [swatches, setSwatches] = useState<ColorSwatch[]>([]);

  const [newSwatchName, setNewSwatchName] = useState("");
  const [newSwatchHex, setNewSwatchHex] = useState("#1638E8");
  const [newSwatchRole, setNewSwatchRole] = useState("Primary");

  const folderOptions = useMemo(() => flattenFolders(manifest.nodes), [manifest.nodes]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const resetForm = () => {
    setTitle("");
    setSubtitle("");
    setDescription("");
    setYear("2026");
    setCategories(["Brand Identity"]);
    setTabColor("#1638E8");
    setTabLabel("");
    setFormatLabel("POSTER");
    setImageSrc("");
    setAspect("landscape");
    setIsLogo(false);
    setViewUrl("");
    setSwatches([]);
    setParentId("");
  };

  const openCreateFolder = (targetParent: string | null = null) => {
    resetForm();
    setParentId(targetParent ?? "");
    setFormMode({ kind: "create-folder", parentId: targetParent });
  };

  const openCreateFile = (targetParent: string | null = null) => {
    resetForm();
    setParentId(targetParent ?? "");
    setFormMode({ kind: "create-file", parentId: targetParent });
  };

  const openEdit = (node: ArchiveNode) => {
    setTitle(node.title);
    setDescription(node.description);
    setYear(node.year);
    setCategories(node.categories);
    setViewUrl(node.viewUrl ?? "");
    if (isFolder(node)) {
      setSubtitle(node.subtitle ?? "");
      setTabColor(node.tabColor);
      setTabLabel(node.tabLabel ?? "");
      setImageSrc(node.coverSrc);
      setSwatches(node.swatches ?? []);
    } else {
      setFormatLabel(node.formatLabel);
      setImageSrc(node.src);
      setAspect(node.aspect ?? "landscape");
      setIsLogo(Boolean(node.isLogo));
    }
    setFormMode({ kind: "edit", node });
  };

  const toggleCategory = (cat: Exclude<ArchiveCategory, "All">) => {
    setCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleImageUpload = (file: File | undefined) => {
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      showToast("Image must be under 2.5 MB for browser storage");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageSrc(reader.result);
        showToast("Image attached");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddSwatch = () => {
    if (!newSwatchHex.match(/^#[0-9a-fA-F]{6}$/)) {
      showToast("Enter valid 6-digit HEX (e.g. #17375E)");
      return;
    }
    const hex = newSwatchHex.toUpperCase();
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    setSwatches((prev) => [
      ...prev,
      {
        id: `sw-${Date.now()}-${prev.length}`,
        name: newSwatchName.trim() || hex,
        hex,
        rgb: `${r}, ${g}, ${b}`,
        role: newSwatchRole.trim() || "Brand Color",
        textOnSwatch: lum > 0.62 ? "#171614" : "#FFFFFF",
      },
    ]);
    setNewSwatchName("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast("Title is required");
      return;
    }
    const safeCategories =
      categories.length > 0 ? categories : (["Brand Identity"] as Exclude<ArchiveCategory, "All">[]);

    if (formMode.kind === "create-folder") {
      const folder: FolderNode = {
        kind: "folder",
        id: `folder-${Date.now()}`,
        slug: slugify(title),
        title: title.trim(),
        subtitle: subtitle.trim() || undefined,
        description: description.trim() || "Curated design project folder.",
        categories: safeCategories,
        year: year.trim() || "2026",
        tabColor: tabColor || "#1638E8",
        tabLabel: tabLabel.trim() || "NEW",
        coverSrc: imageSrc.trim() || "/assets/rtc-2027/01_Brand_Guidelines/guide-01.png",
        coverWidth: 1280,
        coverHeight: 720,
        viewUrl: viewUrl.trim() || undefined,
        swatches: swatches.length > 0 ? swatches : undefined,
        children: [],
      };
      addNode(parentId || null, folder);
      showToast("Project folder created");
      setFormMode({ kind: "closed" });
      return;
    }

    if (formMode.kind === "create-file") {
      const file: FileNode = {
        kind: "file",
        id: `file-${Date.now()}`,
        slug: slugify(title),
        title: title.trim(),
        description: description.trim() || "Design deliverable.",
        formatLabel: formatLabel.trim().toUpperCase() || "ASSET",
        categories: safeCategories,
        year: year.trim() || "2026",
        src: imageSrc.trim() || "/assets/standalone/main-poster.png",
        width: 1080,
        height: aspect === "portrait" ? 1350 : 720,
        aspect,
        isLogo,
        viewUrl: viewUrl.trim() || undefined,
      };
      addNode(parentId || null, file);
      showToast("File added to archive");
      setFormMode({ kind: "closed" });
      return;
    }

    if (formMode.kind === "edit") {
      const existing = formMode.node;
      if (isFolder(existing)) {
        updateNode(existing.id, {
          title: title.trim(),
          subtitle: subtitle.trim() || undefined,
          description: description.trim(),
          year: year.trim(),
          categories: safeCategories,
          tabColor,
          tabLabel: tabLabel.trim() || undefined,
          coverSrc: imageSrc.trim() || existing.coverSrc,
          viewUrl: viewUrl.trim() || undefined,
          swatches: swatches.length > 0 ? swatches : undefined,
        });
      } else {
        updateNode(existing.id, {
          title: title.trim(),
          description: description.trim(),
          year: year.trim(),
          categories: safeCategories,
          formatLabel: formatLabel.trim().toUpperCase() || existing.formatLabel,
          src: imageSrc.trim() || existing.src,
          aspect,
          isLogo,
          viewUrl: viewUrl.trim() || undefined,
        });
      }
      showToast("Changes saved");
      setFormMode({ kind: "closed" });
    }
  };

  const handleImportJson = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && Array.isArray(parsed.nodes)) {
          replaceManifest(parsed);
          showToast("Manifest imported successfully");
        } else {
          showToast("Invalid manifest JSON format");
        }
      } catch {
        showToast("Failed to parse JSON file");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-canvas">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-ink/15 bg-canvas/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex h-8 items-center gap-1.5 border border-ink/20 bg-proof px-2.5 font-mono text-[11px] uppercase tracking-wider text-ink transition hover:border-cobalt hover:text-cobalt"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Archive
            </Link>
            <div>
              <h1 className="font-display text-sm font-extrabold text-ink sm:text-base">
                Archive Manager — CRUD Dashboard
              </h1>
              <p className="font-mono text-[10px] uppercase tracking-wider text-graphite">
                {isCustom ? "Local edits active (saved in browser)" : "Viewing default seed archive"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openCreateFolder(null)}
              className="inline-flex h-8 items-center gap-1.5 bg-ink px-3 font-mono text-[11px] uppercase tracking-wider text-proof transition hover:bg-cobalt"
            >
              <FolderPlus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">New Project</span>
            </button>
            <button
              type="button"
              onClick={() => openCreateFile(null)}
              className="inline-flex h-8 items-center gap-1.5 bg-cobalt px-3 font-mono text-[11px] uppercase tracking-wider text-white transition hover:bg-ink"
            >
              <FilePlus2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">New File</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6">
        {/* Toast notification */}
        {toast && (
          <div className="mb-4 flex items-center justify-between border border-cobalt bg-proof px-4 py-2 font-mono text-xs text-cobalt shadow-proof">
            <span className="inline-flex items-center gap-2">
              <Check className="h-3.5 w-3.5" />
              {toast}
            </span>
            <button type="button" onClick={() => setToast(null)} aria-label="Dismiss">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Sync / Export Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-ink/20 bg-paper p-3">
          <p className="text-xs text-graphite">
            Changes save immediately to your browser so you can preview them live on{" "}
            <Link href="/" className="font-semibold text-cobalt underline">
              the exhibition
            </Link>
            . Export <code className="font-mono text-[11px]">archive.manifest.ts</code> anytime to commit permanently to Git / Vercel.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                downloadText("archive.manifest.json", exportJson());
                showToast("Exported archive.manifest.json");
              }}
              className="inline-flex h-8 items-center gap-1.5 border border-ink/20 bg-proof px-2.5 font-mono text-[10px] uppercase tracking-wider text-ink hover:border-cobalt hover:text-cobalt"
            >
              <Download className="h-3 w-3" />
              JSON
            </button>
            <button
              type="button"
              onClick={() => {
                downloadText("archive.manifest.ts", exportTypeScript(), "text/plain");
                showToast("Exported archive.manifest.ts");
              }}
              className="inline-flex h-8 items-center gap-1.5 border border-ink/20 bg-proof px-2.5 font-mono text-[10px] uppercase tracking-wider text-ink hover:border-cobalt hover:text-cobalt"
            >
              <Code2 className="h-3 w-3" />
              TS Manifest
            </button>
            <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 border border-ink/20 bg-proof px-2.5 font-mono text-[10px] uppercase tracking-wider text-ink hover:border-cobalt hover:text-cobalt">
              <Upload className="h-3 w-3" />
              Import
              <input
                type="file"
                accept=".json"
                className="hidden"
                onChange={(e) => handleImportJson(e.target.files?.[0])}
              />
            </label>
            <button
              type="button"
              onClick={() => {
                resetToSeed();
                showToast("Reset to default curated archive");
              }}
              className="inline-flex h-8 items-center gap-1.5 border border-ink/20 bg-proof px-2.5 font-mono text-[10px] uppercase tracking-wider text-vermilion hover:border-vermilion"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>

        {/* CRUD Form Drawer/Panel */}
        {formMode.kind !== "closed" && (
          <form
            onSubmit={handleSubmit}
            className="mb-8 border-2 border-cobalt bg-proof p-5 shadow-proof"
          >
            <div className="mb-4 flex items-center justify-between border-b border-ink/15 pb-3">
              <h2 className="font-display text-lg font-bold text-ink">
                {formMode.kind === "create-folder"
                  ? "Create New Project Folder"
                  : formMode.kind === "create-file"
                  ? "Add New File / Deliverable"
                  : `Edit: ${formMode.node.title}`}
              </h2>
              <button
                type="button"
                onClick={() => setFormMode({ kind: "closed" })}
                className="flex h-7 w-7 items-center justify-center border border-ink/20 text-graphite hover:text-ink"
                aria-label="Close form"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {formMode.kind !== "edit" && (
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-graphite">
                    Parent Location
                  </label>
                  <select
                    value={parentId}
                    onChange={(e) => setParentId(e.target.value)}
                    className="h-9 w-full border border-ink/25 bg-canvas px-2.5 text-sm text-ink focus:border-cobalt focus:outline-none"
                  >
                    <option value="">Root Exhibition (/)</option>
                    {folderOptions.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-graphite">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Premiere Group — 2027 Identity"
                  className="h-9 w-full border border-ink/25 bg-canvas px-2.5 text-sm text-ink focus:border-cobalt focus:outline-none"
                />
              </div>

              {(formMode.kind === "create-folder" ||
                (formMode.kind === "edit" && isFolder(formMode.node))) && (
                <div>
                  <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-graphite">
                    Subtitle (optional)
                  </label>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="e.g. Corporate Branding & Canva System"
                    className="h-9 w-full border border-ink/25 bg-canvas px-2.5 text-sm text-ink focus:border-cobalt focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-graphite">
                  Year
                </label>
                <input
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="h-9 w-full border border-ink/25 bg-canvas px-2.5 font-mono text-sm text-ink focus:border-cobalt focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-graphite">
                  Description (1-2 factual lines)
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Who/context, what was designed, format/deliverables."
                  className="w-full border border-ink/25 bg-canvas p-2.5 text-sm text-ink focus:border-cobalt focus:outline-none"
                />
              </div>

              {/* Categories */}
              <div className="md:col-span-2">
                <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-graphite">
                  Categories
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SELECTABLE_CATEGORIES.map((cat) => {
                    const active = categories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleCategory(cat)}
                        className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition ${
                          active
                            ? "border-cobalt bg-cobalt text-white"
                            : "border-ink/20 bg-canvas text-graphite hover:border-ink"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Image URL or Upload */}
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-graphite">
                  Image / Cover Path or Upload
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={imageSrc}
                    onChange={(e) => setImageSrc(e.target.value)}
                    placeholder="/assets/project/cover.png"
                    dir="ltr"
                    className="h-9 flex-1 border border-ink/25 bg-canvas px-2.5 font-mono text-xs text-ink focus:border-cobalt focus:outline-none"
                  />
                  <label className="inline-flex h-9 cursor-pointer items-center border border-ink/25 bg-paper px-3 font-mono text-[10px] uppercase tracking-wider text-ink hover:border-cobalt">
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageUpload(e.target.files?.[0])}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-graphite">
                  Public View-Only Canva URL (optional)
                </label>
                <input
                  type="url"
                  value={viewUrl}
                  onChange={(e) => setViewUrl(e.target.value)}
                  placeholder="https://www.canva.com/..."
                  dir="ltr"
                  className="h-9 w-full border border-ink/25 bg-canvas px-2.5 font-mono text-xs text-ink focus:border-cobalt focus:outline-none"
                />
              </div>

              {/* Folder-specific fields */}
              {(formMode.kind === "create-folder" ||
                (formMode.kind === "edit" && isFolder(formMode.node))) && (
                <>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-graphite">
                      Tab Brand Color (HEX)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={tabColor}
                        onChange={(e) => setTabColor(e.target.value)}
                        className="h-9 w-12 cursor-pointer border border-ink/25 bg-canvas p-0.5"
                      />
                      <input
                        type="text"
                        value={tabColor}
                        onChange={(e) => setTabColor(e.target.value)}
                        dir="ltr"
                        className="h-9 flex-1 border border-ink/25 bg-canvas px-2.5 font-mono text-xs text-ink"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-graphite">
                      Folder Tab Label
                    </label>
                    <input
                      type="text"
                      value={tabLabel}
                      onChange={(e) => setTabLabel(e.target.value)}
                      placeholder="e.g. 01 or IDENTITY"
                      dir="ltr"
                      className="h-9 w-full border border-ink/25 bg-canvas px-2.5 font-mono text-xs text-ink"
                    />
                  </div>

                  {/* Color Swatches Editor */}
                  <div className="border-t border-ink/15 pt-4 md:col-span-2">
                    <span className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
                      Verified Color Swatches ({swatches.length})
                    </span>
                    <div className="mb-2 flex flex-wrap gap-2">
                      {swatches.map((s) => (
                        <span
                          key={s.id}
                          className="inline-flex items-center gap-1.5 border border-ink/20 bg-canvas px-2 py-1 font-mono text-[10px]"
                        >
                          <span
                            className="h-3 w-3 border border-black/15"
                            style={{ backgroundColor: s.hex }}
                          />
                          {s.name} ({s.hex})
                          <button
                            type="button"
                            onClick={() =>
                              setSwatches((prev) => prev.filter((x) => x.id !== s.id))
                            }
                            aria-label="Remove swatch"
                            className="text-graphite hover:text-vermilion"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="color"
                        value={newSwatchHex}
                        onChange={(e) => setNewSwatchHex(e.target.value)}
                        className="h-8 w-10 border border-ink/25 bg-canvas"
                      />
                      <input
                        type="text"
                        value={newSwatchHex}
                        onChange={(e) => setNewSwatchHex(e.target.value)}
                        placeholder="#17375E"
                        dir="ltr"
                        className="h-8 w-24 border border-ink/25 bg-canvas px-2 font-mono text-xs"
                      />
                      <input
                        type="text"
                        value={newSwatchName}
                        onChange={(e) => setNewSwatchName(e.target.value)}
                        placeholder="Color name"
                        className="h-8 w-36 border border-ink/25 bg-canvas px-2 text-xs"
                      />
                      <input
                        type="text"
                        value={newSwatchRole}
                        onChange={(e) => setNewSwatchRole(e.target.value)}
                        placeholder="Role (Primary...)"
                        className="h-8 w-32 border border-ink/25 bg-canvas px-2 text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleAddSwatch}
                        className="inline-flex h-8 items-center gap-1 border border-ink/25 bg-paper px-2.5 font-mono text-[10px] uppercase tracking-wider hover:border-cobalt hover:text-cobalt"
                      >
                        <Plus className="h-3 w-3" />
                        Add Swatch
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* File-specific fields */}
              {(formMode.kind === "create-file" ||
                (formMode.kind === "edit" && !isFolder(formMode.node))) && (
                <>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-graphite">
                      Format Label
                    </label>
                    <input
                      type="text"
                      value={formatLabel}
                      onChange={(e) => setFormatLabel(e.target.value)}
                      placeholder="POSTER / CARD / SLIDE"
                      dir="ltr"
                      className="h-9 w-full border border-ink/25 bg-canvas px-2.5 font-mono text-xs text-ink"
                    />
                  </div>
                  <div className="flex items-end gap-4">
                    <div className="flex-1">
                      <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-graphite">
                        Aspect Ratio
                      </label>
                      <select
                        value={aspect}
                        onChange={(e) =>
                          setAspect(
                            e.target.value as "landscape" | "portrait" | "square" | "wide"
                          )
                        }
                        className="h-9 w-full border border-ink/25 bg-canvas px-2.5 text-xs text-ink"
                      >
                        <option value="landscape">Landscape (16:10)</option>
                        <option value="portrait">Portrait (4:5)</option>
                        <option value="square">Square (1:1)</option>
                        <option value="wide">Wide (21:9)</option>
                      </select>
                    </div>
                    <label className="mb-2 inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-ink">
                      <input
                        type="checkbox"
                        checked={isLogo}
                        onChange={(e) => setIsLogo(e.target.checked)}
                      />
                      Logo Toggle
                    </label>
                  </div>
                </>
              )}
            </div>

            <div className="mt-5 flex justify-end gap-2 border-t border-ink/15 pt-4">
              <button
                type="button"
                onClick={() => setFormMode({ kind: "closed" })}
                className="h-9 border border-ink/25 bg-paper px-4 font-mono text-xs uppercase tracking-wider text-ink"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-9 bg-cobalt px-5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-ink"
              >
                {formMode.kind === "edit" ? "Save Changes" : "Create Item"}
              </button>
            </div>
          </form>
        )}

        {/* Archive Nodes Table */}
        <div className="overflow-x-auto border border-ink/20 bg-proof shadow-proof">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-ink/20 bg-paper font-mono text-[10px] uppercase tracking-widest text-graphite">
                <th className="py-2.5 pl-4 pr-3">Order</th>
                <th className="px-3 py-2.5">Project / Standalone File</th>
                <th className="px-3 py-2.5">Type</th>
                <th className="px-3 py-2.5">Assets</th>
                <th className="px-3 py-2.5">Status</th>
                <th className="py-2.5 pl-3 pr-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {manifest.nodes.map((node, idx) => {
                const folder = isFolder(node);
                const deleting = confirmDeleteId === node.id;
                return (
                  <tr
                    key={node.id}
                    className={`border-b border-ink/10 last:border-b-0 ${
                      node.hidden ? "opacity-55" : ""
                    }`}
                  >
                    <td className="py-3 pl-4 pr-3">
                      <div className="flex items-center gap-0.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveNode(node.id, "up")}
                          aria-label="Move up"
                          className="p-1 text-graphite hover:text-ink disabled:opacity-25"
                        >
                          <ChevronUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === manifest.nodes.length - 1}
                          onClick={() => moveNode(node.id, "down")}
                          aria-label="Move down"
                          className="p-1 text-graphite hover:text-ink disabled:opacity-25"
                        >
                          <ChevronDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-3 w-3 shrink-0 border border-black/15"
                          style={{
                            backgroundColor: folder ? node.tabColor : "#EAE3D5",
                          }}
                        />
                        <div>
                          <p dir="auto" className="font-display text-sm font-bold text-ink">
                            {node.title}
                          </p>
                          <p dir="ltr" className="font-mono text-[10px] text-graphite">
                            /{node.slug} · {node.year}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 font-mono text-[10px] uppercase tracking-wider text-graphite">
                      {folder ? "Folder" : node.formatLabel}
                    </td>
                    <td className="px-3 py-3 font-mono text-xs text-ink tabular-nums">
                      {folder ? countAssets(node) : 1}
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-block border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
                          node.hidden
                            ? "border-ink/20 bg-paper text-graphite"
                            : "border-cobalt/30 bg-cobalt/10 text-cobalt"
                        }`}
                      >
                        {node.hidden ? "Hidden" : "Visible"}
                      </span>
                    </td>
                    <td className="py-3 pl-3 pr-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        {folder && (
                          <button
                            type="button"
                            onClick={() => openCreateFile(node.id)}
                            title="Add file inside folder"
                            className="inline-flex h-7 items-center gap-1 border border-ink/20 bg-canvas px-2 font-mono text-[10px] text-ink hover:border-cobalt hover:text-cobalt"
                          >
                            <Plus className="h-3 w-3" />
                            File
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openEdit(node)}
                          title="Edit"
                          className="flex h-7 w-7 items-center justify-center border border-ink/20 bg-canvas text-ink hover:border-cobalt hover:text-cobalt"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            toggleHidden(node.id);
                            showToast(node.hidden ? "Item shown" : "Item hidden");
                          }}
                          title={node.hidden ? "Show" : "Hide"}
                          className="flex h-7 w-7 items-center justify-center border border-ink/20 bg-canvas text-ink hover:border-cobalt hover:text-cobalt"
                        >
                          {node.hidden ? (
                            <Eye className="h-3.5 w-3.5" />
                          ) : (
                            <EyeOff className="h-3.5 w-3.5" />
                          )}
                        </button>
                        {deleting ? (
                          <button
                            type="button"
                            onClick={() => {
                              deleteNode(node.id);
                              setConfirmDeleteId(null);
                              showToast("Deleted");
                            }}
                            className="h-7 bg-vermilion px-2 font-mono text-[10px] uppercase text-white"
                          >
                            Confirm
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(node.id)}
                            title="Delete"
                            className="flex h-7 w-7 items-center justify-center border border-ink/20 bg-canvas text-vermilion hover:border-vermilion"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
