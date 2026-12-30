import type { ArchiveCategory, ArchiveNode, FileNode, FolderNode } from "@/types/archive";

export function isFolder(node: ArchiveNode): node is FolderNode {
  return node.kind === "folder";
}

export function isFile(node: ArchiveNode): node is FileNode {
  return node.kind === "file";
}

/** Count all visible leaf files recursively inside a node */
export function countAssets(node: ArchiveNode): number {
  if (node.hidden) return 0;
  if (isFile(node)) return 1;
  return node.children.reduce((acc, child) => acc + countAssets(child), 0);
}

/** Count total visible files across an array of nodes */
export function countAllAssets(nodes: ArchiveNode[]): number {
  return nodes.reduce((acc, n) => acc + countAssets(n), 0);
}

/** Find a folder chain matching a slash-separated slug path */
export function resolvePath(
  nodes: ArchiveNode[],
  slugPath: string
): { trail: FolderNode[]; currentFolder: FolderNode | null; items: ArchiveNode[] } {
  const segments = slugPath
    .split("/")
    .map((s) => s.trim())
    .filter(Boolean);

  if (segments.length === 0) {
    return {
      trail: [],
      currentFolder: null,
      items: nodes.filter((n) => !n.hidden),
    };
  }

  const trail: FolderNode[] = [];
  let cursor: ArchiveNode[] = nodes;

  for (const seg of segments) {
    const found = cursor.find(
      (n): n is FolderNode => isFolder(n) && n.slug === seg && !n.hidden
    );
    if (!found) {
      return {
        trail: [],
        currentFolder: null,
        items: nodes.filter((n) => !n.hidden),
      };
    }
    trail.push(found);
    cursor = found.children;
  }

  const currentFolder = trail[trail.length - 1] ?? null;
  return {
    trail,
    currentFolder,
    items: cursor.filter((n) => !n.hidden),
  };
}

/** Filter nodes by category and search query */
export function filterNodes(
  nodes: ArchiveNode[],
  category: ArchiveCategory,
  query: string
): ArchiveNode[] {
  const q = query.trim().toLowerCase();
  return nodes.filter((node) => {
    if (node.hidden) return false;
    const catMatch =
      category === "All" || node.categories.includes(category);
    if (!catMatch) return false;
    if (!q) return true;
    const haystack = [
      node.title,
      node.description,
      node.slug,
      node.year,
      isFolder(node) ? node.subtitle ?? "" : node.formatLabel,
      ...(isFile(node) ? node.tags ?? [] : []),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

/** Flatten all visible files in a node list for Lightbox navigation */
export function getVisibleFiles(nodes: ArchiveNode[]): FileNode[] {
  return nodes.filter((n): n is FileNode => isFile(n) && !n.hidden);
}

/** Recursively find a node by ID */
export function findNodeById(
  nodes: ArchiveNode[],
  id: string
): ArchiveNode | null {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (isFolder(node)) {
      const found = findNodeById(node.children, id);
      if (found) return found;
    }
  }
  return null;
}

/** Recursively insert a child node into parentId (or root when parentId is null) */
export function insertNodeInTree(
  nodes: ArchiveNode[],
  parentId: string | null,
  newNode: ArchiveNode
): ArchiveNode[] {
  if (!parentId) {
    return [newNode, ...nodes];
  }
  return nodes.map((node) => {
    if (isFolder(node)) {
      if (node.id === parentId) {
        return { ...node, children: [newNode, ...node.children] };
      }
      return { ...node, children: insertNodeInTree(node.children, parentId, newNode) };
    }
    return node;
  });
}

/** Recursively update a node by ID */
export function updateNodeInTree(
  nodes: ArchiveNode[],
  id: string,
  updater: (node: ArchiveNode) => ArchiveNode
): ArchiveNode[] {
  return nodes.map((node) => {
    if (node.id === id) return updater(node);
    if (isFolder(node)) {
      return { ...node, children: updateNodeInTree(node.children, id, updater) };
    }
    return node;
  });
}

/** Recursively delete a node by ID */
export function deleteNodeInTree(
  nodes: ArchiveNode[],
  id: string
): ArchiveNode[] {
  return nodes
    .filter((node) => node.id !== id)
    .map((node) =>
      isFolder(node)
        ? { ...node, children: deleteNodeInTree(node.children, id) }
        : node
    );
}

/** Slugify Arabic or English titles cleanly */
export function slugify(value: string): string {
  const cleaned = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF\s-_]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || `item-${Date.now()}`;
}

/** List all folders recursively with path labels for Admin parent dropdown */
export function flattenFolders(
  nodes: ArchiveNode[],
  prefix = ""
): { id: string; label: string; slug: string }[] {
  const out: { id: string; label: string; slug: string }[] = [];
  for (const node of nodes) {
    if (isFolder(node)) {
      const label = prefix ? `${prefix} / ${node.title}` : node.title;
      out.push({ id: node.id, label, slug: node.slug });
      out.push(...flattenFolders(node.children, label));
    }
  }
  return out;
}
