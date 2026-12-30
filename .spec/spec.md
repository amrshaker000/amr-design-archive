# Specification — Amr Shaker Design Archive

## Target Audience & Context
Primary reviewer: **Premiere Group** (Geeg Freelance Graphic Designer scope: Company Profile Rearrangement, Business Cards Design, Services Hierarchy Page, 2027 Pricing List Design, Partnership Invitation Card Design, Our Performance in Numbers, and 3-Slide Canva Template).

## Information Architecture (One Recursive Typed Manifest)
Single source of truth: `src/data/archive.manifest.ts` defining `FolderNode` and `FileNode`.

### Filter Categories
- `All`
- `Brand Identity`
- `Brand Guidelines`
- `Canva Templates`
- `Print & Cards`
- `Campaigns & NGOs`

### View Modes
- **Archive Grid** (default): Visual thumbnails inside tactile folder/proof-sheet cards with color-coded project tab strips.
- **Compact Index List**: High-density archival table listing Title, Type, Category, Year/Date, and Asset Count.

### Sub-folder Taxonomy (Created Dynamically Only When Non-Empty)
- `01_Brand_Guidelines`
- `02_Colors_&_Palette`
- `03_Typography`
- `04_Logos_&_Marks` (with Light / Dark background toggle)
- `05_Canva_Templates_&_Decks`
- `06_Print_&_Business_Cards`
- `07_Final_Deliverables`

## Key Interactions
- Above-the-fold archive grid immediately below a minimal sticky top bar (`AMR SHAKER / DESIGN ARCHIVE`, compact filters, `Contact` drawer trigger).
- Clickable breadcrumbs inside nested folders (`Archive / RTC 2027 / Brand Guidelines`).
- One-click HEX copy swatch cards with instant visual confirmation.
- Logo preview cards with Light / Dark background toggle.
- Lightbox viewer for standalone files and individual assets with keyboard controls (`ArrowLeft`, `ArrowRight`, `Escape`, `Enter`).
- URL-synced search params (`?view=`, `?filter=`, `?path=`, `?item=`) for Browser Back/Forward and shareable deep links.
- Verified Contact Drawer/Footer (`amrshaker842@gmail.com` copy button, `(+20) 01207571028`, LinkedIn, Ronaq venture). Zero link to `amr-shaker.vercel.app`.

## Non-Functional Requirements
- Static-export ready Next.js App Router (`output: 'export'`), TypeScript, Tailwind CSS, Framer Motion (`prefers-reduced-motion` honored).
- Server Components by default; `'use client'` strictly on leaf interactive components.
- Explicit `width`/`height` or `aspect-*` containers (`CLS = 0`).
- Full UI states: loading skeleton, empty filter reset, broken-image fallback, error boundary.
- 0 console errors, 0 broken/404 images, 0 leaked secrets.
