"use client";

import { FolderOpen, FileImage, ArrowUpRight } from "lucide-react";
import { countAssets, isFolder } from "@/lib/archive-utils";
import type { ArchiveNode, FileNode } from "@/types/archive";

interface IndexListProps {
  nodes: ArchiveNode[];
  onOpenFolder: (slug: string) => void;
  onOpenFile: (file: FileNode) => void;
}

export function IndexList({ nodes, onOpenFolder, onOpenFile }: IndexListProps) {
  return (
    <div className="overflow-x-auto border border-ink/20 bg-proof shadow-proof">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b border-ink/20 bg-paper font-mono text-[10px] uppercase tracking-widest text-graphite">
            <th className="py-2.5 pl-4 pr-3 font-medium">Type</th>
            <th className="px-3 py-2.5 font-medium">Project / File</th>
            <th className="px-3 py-2.5 font-medium">Categories</th>
            <th className="px-3 py-2.5 font-medium">Year</th>
            <th className="py-2.5 pl-3 pr-4 text-right font-medium">Count</th>
          </tr>
        </thead>
        <tbody>
          {nodes.map((node) => {
            const folder = isFolder(node);
            return (
              <tr
                key={node.id}
                onClick={() =>
                  folder ? onOpenFolder(node.slug) : onOpenFile(node)
                }
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    folder ? onOpenFolder(node.slug) : onOpenFile(node);
                  }
                }}
                className="group cursor-pointer border-b border-ink/10 transition last:border-b-0 hover:bg-paper/70 focus-visible:outline-cobalt"
              >
                <td className="py-3 pl-4 pr-3 align-middle">
                  {folder ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
                      <span
                        className="h-2.5 w-2.5 shrink-0"
                        style={{ backgroundColor: node.tabColor }}
                        aria-hidden="true"
                      />
                      <FolderOpen className="h-3.5 w-3.5 text-graphite" />
                      Folder
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-graphite">
                      <FileImage className="h-3.5 w-3.5" />
                      {node.formatLabel}
                    </span>
                  )}
                </td>
                <td className="px-3 py-3 align-middle">
                  <div className="flex items-center gap-2">
                    <span
                      dir="auto"
                      className="font-display text-sm font-bold text-ink group-hover:text-cobalt"
                    >
                      {node.title}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-graphite opacity-0 transition group-hover:opacity-100 group-hover:text-cobalt" />
                  </div>
                  <p dir="auto" className="mt-0.5 line-clamp-1 text-xs text-graphite">
                    {node.description}
                  </p>
                </td>
                <td className="px-3 py-3 align-middle">
                  <div className="flex flex-wrap gap-1">
                    {node.categories.map((c) => (
                      <span
                        key={c}
                        className="border border-ink/10 bg-canvas px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-graphite"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </td>
                <td
                  dir="ltr"
                  className="px-3 py-3 align-middle font-mono text-xs text-graphite tabular-nums"
                >
                  {node.year}
                </td>
                <td
                  dir="ltr"
                  className="py-3 pl-3 pr-4 text-right align-middle font-mono text-xs text-ink tabular-nums"
                >
                  {folder ? `${countAssets(node)} files` : "1 file"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
