# Constitution — Amr Shaker Design Archive (`amr-design-archive`)

## Core Purpose
Build a **textbook Graphic Design & Visual Identity Portfolio Exhibition** ("بورتفوليو كما قال الكتاب — حرفياً معرض أعمال") for **Amr Shaker (عمرو شاكر)**, specifically enabling hiring managers and creative directors — starting with **Premiere Group** via Geeg — to inspect real visual design craft, brand systems, color palettes, typography, Canva templates, and print-ready deliverables from the very first pixel.

## Non-Negotiable Principles
1. **Design Work Is the Hero:** No developer portfolio framing, no CV bio wall, no marketing hero banner blocking the archive grid.
2. **Zero Fake Content:** No stock photos, AI placeholders, dummy mockups, guessed HEX codes, or guessed font names. Anything unverified is explicitly marked `"Pending source confirmation"`.
3. **Local Optimized Assets Only:** Render from local exported assets under `public/assets/<project-slug>/<subfolder>/` (WebP/PNG/SVG). Never rely on expiring Canva or Google Drive signed CDN URLs.
4. **Adaptive Folder-and-File Hierarchy:** Multi-asset projects open into nested folders containing *only* sub-folders that hold real assets (zero empty folders). Single-asset pieces sit directly as Standalone File Cards opening the Lightbox immediately.
5. **Security & Link Hygiene:** Never expose private Canva edit URLs, OAuth tokens, API keys, or personal docs/IDs/CVs. Only link verified view-only URLs after confirmation.
6. **Tactile Printmaker's Flat-File Aesthetic:** Warm archival cotton rag (`#F4F0E8`), unbleached paper stock (`#EAE3D5`), raised proof sheets (`#FCF9F4`), carbon printer's ink (`#171614`), Cobalt Press Blue (`#1638E8`), Safety Vermilion (`#D94423`), and project-specific verified brand-color folder tabs.
7. **Strict Bidi & Accessibility:** `Bricolage Grotesque` (Latin display), `IBM Plex Sans Arabic` (Arabic UI/titles), `JetBrains Mono` (`tabular-nums` specs). `dir="auto"` / `dir="rtl"` for prose, strictly `dir="ltr"` for HEX codes, emails, phone numbers, URLs, slugs, and dimensions. WCAG AA >= 4.5:1 everywhere.
8. **Evidence-Only Delivery:** Verify with `tsc --noEmit`, lint, `npm run build`, and live browser inspection across `375px`, `768px`, and `1280px+`.
