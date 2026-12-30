export type ArchiveCategory =
  | "All"
  | "Brand Identity"
  | "Brand Guidelines"
  | "Canva Templates"
  | "Print & Cards"
  | "Campaigns & NGOs";

export type SubfolderSlug =
  | "01_Brand_Guidelines"
  | "02_Colors_&_Palette"
  | "03_Typography"
  | "04_Logos_&_Marks"
  | "05_Canva_Templates_&_Decks"
  | "06_Print_&_Business_Cards"
  | "07_Final_Deliverables";

export interface ColorSwatch {
  id: string;
  name: string;
  hex: string;
  rgb?: string;
  cmyk?: string;
  role: string;
  textOnSwatch: "#FFFFFF" | "#171614";
  contrastNote?: string;
}

export interface TypeSpecimenItem {
  id: string;
  family: string;
  role: string;
  weights: string;
  sampleAr?: string;
  sampleEn?: string;
  licenseNote?: string;
}

export interface FileNode {
  kind: "file";
  id: string;
  slug: string;
  title: string;
  description: string;
  formatLabel: string; // e.g., "POSTER", "BUSINESS CARD", "SLIDE 1/3", "LOGO MARK"
  categories: Exclude<ArchiveCategory, "All">[];
  year: string;
  src: string;
  width: number;
  height: number;
  aspect?: "landscape" | "portrait" | "square" | "wide";
  isLogo?: boolean;
  viewUrl?: string; // ONLY verified view-only / preview links
  tags?: string[];
  hidden?: boolean;
}

export interface FolderNode {
  kind: "folder";
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  categories: Exclude<ArchiveCategory, "All">[];
  year: string;
  tabColor: string; // Verified dominant brand color from the project itself
  tabLabel?: string; // e.g. "01", "BRAND SYSTEM"
  coverSrc: string;
  coverWidth: number;
  coverHeight: number;
  featured?: boolean;
  viewUrl?: string;
  swatches?: ColorSwatch[];
  typography?: TypeSpecimenItem[];
  children: ArchiveNode[];
  hidden?: boolean;
}

export type ArchiveNode = FolderNode | FileNode;

export interface ArchiveManifest {
  version: number;
  updatedAt: string;
  nodes: ArchiveNode[];
}
