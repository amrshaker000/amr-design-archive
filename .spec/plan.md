# Pipeline Plan — End-to-End Visual Identity Discovery, Drive Sync & Site Upgrade

## Stages (Complexity <= 7 per atomic task)
1. **Phase 1 — Discovery & Audit (Read-Only):**
   - Exhaustively index `F:\dddd` (strictly read-only), scan Canva designs/brand kits/folders, and check target Google Drive (`1HThY9zI4h805DCaU-dWWAg3jjkhQumnx`).
   - Score candidates (1–10 Art-Director Rubric), deduplicate across Canva/`F:\dddd`, and map clean editorial filenames.
2. **Phase 2 — Checkpoint (`DISCOVERY_AND_UPLOAD_PLAN.md`):**
   - Present complete scan log, 5 mandatory events status, additional brands/events, proposed Drive upload tree, and Kept vs. Dropped summary.
   - **PAUSE** for Amr's explicit `"Approved — upload & build"` + Drive write authorization.
3. **Phase 3 — Structured Upload to Google Drive:**
   - Stage curated assets into `d:\Amr-OS\amr-design-archive\.staging\` (optimizing & renaming cleanly; `F:\dddd` untouched).
   - Non-destructively create structured identity folders inside `1HThY9zI4h805DCaU-dWWAg3jjkhQumnx` and verify every upload (`DRIVE_SYNC_REPORT.md`).
4. **Phase 4 — Rebuild & Elevate `amr-design-archive`:**
   - Strategic Tier 1 (Brand & Event Identities) + Tier 2 (Institutional Media & Campaigns) manifest.
   - **Fix SSR / Static Pre-rendering:** Emit full semantic HTML on first byte + `1200x630` OG preview image + `metadata`.
   - Convert displayed images to optimized local WebP (`public/assets/`, `CLS = 0`), purge orphans, enforce strict Bidi & zero-cliché copy.
5. **Phase 5 — Verification & Redeploy:**
   - Run `tsc --noEmit`, ESLint, `npm run build`, HTML first-byte check, Playwright/live QA across `375px`/`768px`/`1280px+`, and push to GitHub -> Vercel `READY`.
