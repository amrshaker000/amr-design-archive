# Technical Plan — Amr Shaker Design Archive

## Stack
- **Framework:** Next.js (App Router, `output: 'export'`) + TypeScript
- **Styling:** Tailwind CSS v4 + custom CSS variables for Tactile Printmaker palette
- **Fonts (`next/font/google`):** `Bricolage Grotesque`, `IBM Plex Sans Arabic`, `JetBrains Mono`
- **Motion:** Framer Motion (subtle spring folder-tab peeks, lightbox/folder transitions, `MotionConfig reducedMotion="user"`)
- **Icons:** `lucide-react`

## Architecture & Directory Layout
```text
d:\Amr-OS\amr-design-archive\
├── .spec/                    # constitution, spec, plan, tasks
├── INGESTION_REPORT.md       # Phase 2 checkpoint inventory
├── public/assets/            # Local optimized WebP/PNG/SVG exports (no hotlinks)
│   └── <project-slug>/<subfolder>/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Fonts, archival canvas, metadata
│   │   ├── globals.css       # Tokens, registration marks, focus-visible
│   │   ├── error.tsx         # Error boundary
│   │   └── page.tsx          # Server shell rendering ArchiveExplorer
│   ├── components/
│   │   ├── TopBar.tsx        # Minimal sticky header + filter chips + Contact trigger
│   │   ├── ArchiveExplorer.tsx # Client state synced to URL params
│   │   ├── FolderCard.tsx    # Tactile folder with verified brand-color tab strip
│   │   ├── FileCard.tsx      # Standalone proof-sheet file card
│   │   ├── IndexList.tsx     # Compact archival list view
│   │   ├── Breadcrumbs.tsx   # Clickable folder navigation
│   │   ├── ColorSwatchGrid.tsx # Interactive HEX/RGB copy swatches + contrast
│   │   ├── TypeSpecimen.tsx  # Live verified typography scale specimen
│   │   ├── LogoToggleCard.tsx # Logo lockup with Light/Dark bg toggle
│   │   ├── LightboxModal.tsx # Dynamic-imported keyboard-navigable viewer
│   │   ├── ContactDrawer.tsx # Verified contact info + one-click email copy
│   │   └── EmptyState.tsx    # Zero-match reset state
│   ├── data/
│   │   └── archive.manifest.ts # Single recursive typed manifest
│   └── lib/
│       └── archive-utils.ts  # Pure tree lookup, breadcrumbs, filtering helpers
```

## Risk-First Execution Sequence
1. **Canva + Drive Discovery** (DONE for Canva & local RTC 2027; Drive blocked by expired OAuth token)
2. **Checkpoint Sign-off** (`INGESTION_REPORT.md` — pause here once)
3. **Asset Export & Optimization** (export verified Canva designs + copy local RTC 2027 assets into `public/assets/`)
4. **Typed Archive Manifest** (`src/data/archive.manifest.ts` with verified HEX/fonts/metadata only)
5. **Visual System & Shell** (Next.js scaffold, fonts, Tactile Printmaker CSS tokens, TopBar, ContactDrawer)
6. **Nested Folder/File UI & Lightbox** (Grid/Index, Breadcrumbs, Swatches, Type Specimens, Logo Toggle, Lightbox, URL sync)
7. **Verification & QA** (`tsc --noEmit`, lint, `npm run build`, live Playwright check at `375px`, `768px`, `1280px+`)
