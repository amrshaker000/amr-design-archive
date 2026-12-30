"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { SEED_MANIFEST } from "@/data/archive.manifest";
import {
  deleteNodeInTree,
  insertNodeInTree,
  updateNodeInTree,
} from "@/lib/archive-utils";
import type { ArchiveManifest, ArchiveNode } from "@/types/archive";

const STORAGE_KEY = "amr_design_archive_manifest_v1";

interface ArchiveStoreContextValue {
  manifest: ArchiveManifest;
  hydrated: boolean;
  isCustom: boolean;
  addNode: (parentId: string | null, node: ArchiveNode) => void;
  updateNode: (id: string, patch: Partial<ArchiveNode>) => void;
  deleteNode: (id: string) => void;
  toggleHidden: (id: string) => void;
  moveNode: (id: string, direction: "up" | "down") => void;
  replaceManifest: (next: ArchiveManifest) => void;
  resetToSeed: () => void;
  exportJson: () => string;
  exportTypeScript: () => string;
}

const ArchiveStoreContext = createContext<ArchiveStoreContextValue | null>(null);

function moveInRoot(nodes: ArchiveNode[], id: string, dir: "up" | "down"): ArchiveNode[] {
  const idx = nodes.findIndex((n) => n.id === id);
  if (idx !== -1) {
    const target = dir === "up" ? idx - 1 : idx + 1;
    if (target < 0 || target >= nodes.length) return nodes;
    const copy = [...nodes];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    return copy;
  }
  return nodes.map((n) =>
    n.kind === "folder" ? { ...n, children: moveInRoot(n.children, id, dir) } : n
  );
}

export function ArchiveStoreProvider({ children }: { children: React.ReactNode }) {
  const [manifest, setManifest] = useState<ArchiveManifest>(SEED_MANIFEST);
  const [hydrated, setHydrated] = useState(false);
  const [isCustom, setIsCustom] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ArchiveManifest;
        if (parsed && Array.isArray(parsed.nodes)) {
          setManifest(parsed);
          setIsCustom(true);
        }
      }
    } catch {
      // Ignore corrupt localStorage and stay on seed manifest
    } finally {
      setHydrated(true);
    }
  }, []);

  const persist = useCallback((nextNodes: ArchiveNode[]) => {
    const next: ArchiveManifest = {
      version: SEED_MANIFEST.version,
      updatedAt: new Date().toISOString(),
      nodes: nextNodes,
    };
    setManifest(next);
    setIsCustom(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Quota exceeded fallback (state still updates for session)
    }
  }, []);

  const addNode = useCallback(
    (parentId: string | null, node: ArchiveNode) => {
      persist(insertNodeInTree(manifest.nodes, parentId, node));
    },
    [manifest.nodes, persist]
  );

  const updateNode = useCallback(
    (id: string, patch: Partial<ArchiveNode>) => {
      persist(
        updateNodeInTree(manifest.nodes, id, (node) => ({
          ...node,
          ...patch,
          kind: node.kind,
        }) as ArchiveNode)
      );
    },
    [manifest.nodes, persist]
  );

  const deleteNode = useCallback(
    (id: string) => {
      persist(deleteNodeInTree(manifest.nodes, id));
    },
    [manifest.nodes, persist]
  );

  const toggleHidden = useCallback(
    (id: string) => {
      persist(
        updateNodeInTree(manifest.nodes, id, (node) => ({
          ...node,
          hidden: !node.hidden,
        }))
      );
    },
    [manifest.nodes, persist]
  );

  const moveNode = useCallback(
    (id: string, direction: "up" | "down") => {
      persist(moveInRoot(manifest.nodes, id, direction));
    },
    [manifest.nodes, persist]
  );

  const replaceManifest = useCallback((next: ArchiveManifest) => {
    setManifest(next);
    setIsCustom(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // noop
    }
  }, []);

  const resetToSeed = useCallback(() => {
    setManifest(SEED_MANIFEST);
    setIsCustom(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // noop
    }
  }, []);

  const exportJson = useCallback(() => JSON.stringify(manifest, null, 2), [manifest]);

  const exportTypeScript = useCallback(() => {
    return `import type { ArchiveManifest } from "@/types/archive";\n\nexport const SEED_MANIFEST: ArchiveManifest = ${JSON.stringify(
      manifest,
      null,
      2
    )};\n`;
  }, [manifest]);

  return (
    <ArchiveStoreContext.Provider
      value={{
        manifest,
        hydrated,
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
      }}
    >
      {children}
    </ArchiveStoreContext.Provider>
  );
}

export function useArchiveStore() {
  const ctx = useContext(ArchiveStoreContext);
  if (!ctx) {
    throw new Error("useArchiveStore must be used inside ArchiveStoreProvider");
  }
  return ctx;
}
