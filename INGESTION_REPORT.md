# INGESTION REPORT — Amr Shaker Design Archive

> **Phase 2 Checkpoint Report** — Generated `2026-12-30`  
> **Scope:** Live inventory of real design assets from **Canva** and **local `d:\Amr-OS\projects\`**, plus status of **Google Drive**.  
> **Zero Fake Content Rule:** Every HEX code, font family, title, and page count below is verified directly from Canva API metadata or local project specs. Items not yet verified from source are explicitly marked `"Pending source confirmation"`.

---

## 1. Source Access Status

| Source | Status | Summary |
| :--- | :--- | :--- |
| **Canva (MCP)** | `[x] Connected` | Found **3 Brand Kits** (`RTC`, `Rafeeqi`, `Ronaq`), **1 Brand Template** (`Square Logo`), **50+ folders**, and **100+ designs**. |
| **Local Workspace (`d:\Amr-OS\projects\rtc-2027`)** | `[x] Found & Verified` | Complete `RTC_2027_Brand_Identity` package already exported locally (transparent logos, color palette MD, typography MD, guidelines HTML/PDF, 3 preview PNGs, intro PPTX). |
| **Google Drive (`amrshaker842@gmail.com`)** | `[!] BLOCKED — Token Expired` | Local OAuth token at `accounts/credentials/personal/tokens/token.json` returned `invalid_grant: Token has been expired or revoked.` Unable to scan `بورتفوليو عمرو`, `الكيانات الشبابية`, or `فريق إنقاذ حياة` on Drive yet. |

---

## 2. Included Design Projects & Proposed Archive Hierarchy

> Only sub-folders that actually contain real assets will be created in the manifest. Never empty placeholder folders.

### A. Major Nested Folder Projects (`FolderNode`)

#### 1. **RTC 2027 — Resala Training Center** *(Strongest Corporate Guidelines Match)*
- **Slug:** `rtc-2027` | **Tab Color (Verified):** `#17375E` (Deep Navy)
- **Filter Categories:** `Brand Identity`, `Brand Guidelines`, `Canva Templates`, `Print & Cards`
- **Verified Palette (`RTC_2027_Color_Palette.md`):**
  - Primary: `#17375E` (Deep Navy), Support: `#366092` (Royal Blue), Surface: `#F8FAFC`, Card: `#FFFFFF`, Border: `#E2E8F0`, Muted: `#475569`
  - Functional Pills: `#15803D`/`#DCFCE7` (Online), `#92400E`/`#FEF3C7` (CMA/Hybrid), `#B91C1C`/`#FEE2E2` (Urgent)
- **Verified Typography (`RTC_2027_Typography_Spec.md`):** `LT Zeyn 29` (Canva AR/EN), `Cairo` (Arabic web/print), `Montserrat` (Latin/numeric web/print)
- **Proposed Sub-folders:**
  - `01_Brand_Guidelines` — `DAHeWeURW8Q` *RTC 2027 Brand Guidelines* (12 pages, 1920×1080) + local `RTC_2027_Brand_Guidelines.pdf`
  - `02_Colors_&_Palette` — Verified 60-30-10 swatches & WCAG 2.1 matrix from `RTC_2027_Color_Palette.md`
  - `03_Typography` — Verified typographic scale from `RTC_2027_Typography_Spec.md`
  - `04_Logos_&_Marks` — Local transparent lockups (`Light`, `Dark`, `AR`, `EN`, `Bilingual`, `Navy`, `White`, `Slogan`) + `DAHeRMX3l_E` (11 pages) + `DAHZze_4b6Y` *Logo Sketches* (9 pages)
  - `05_Canva_Templates_&_Decks` — `DAHeTS9g4Cc` *Territory 2: Soft-UI Pathways* (3 slides), `DAHeTa_k_o0` *Instagram Story Template* (2 pages), `DAHeTek2FgQ` *RTC 2027 Intro* (7 slides), `DAHeTQigFxA` *Territory 1* (3 slides), `DAHeTdeWAmg` *Territory 3* (3 slides), `DAHVXWJqOVE` *Marketing Strategy Overview* (11 slides)
  - `06_Print_&_Business_Cards` — `DAHelSuJm24` *Media printed cards* (10 pages), `DAHeoO-4H38` *My media card* (1 page), `DAHedeK0hZs` *Media certificates* (12 pages), `DAHUvnRFn58` *Host card* (selected pages), `DAHUzYy0l3A` *Elm76a ticket* (2 pages)
  - `07_Final_Deliverables` — Local `Preview_01_CMA_Campaign_1080x1350.png`, `Preview_02_Course_Schedule_1080x1350.png`, `Preview_03_General_Course_1080x1350.png`

#### 2. **RESTART Event — Visual Language System**
- **Slug:** `restart-event` | **Tab Color:** `Pending source confirmation` *(will extract from `Color Palette - RESTART.jpg` `MAHb4K12jx8` during export)*
- **Filter Categories:** `Brand Identity`, `Brand Guidelines`, `Canva Templates`, `Campaigns & NGOs`
- **Verified Typography (`DAHbx-PqY_4`):** English: `Forever Freedom` / `Verela`, Arabic: `ماداني` / `اهلاً`
- **Proposed Sub-folders:**
  - `01_Brand_Guidelines` — `DAHb2o3tpkE` *Art Direction - RESTART* (1 whiteboard)
  - `02_Colors_&_Palette` — `MAHb4K12jx8` *Color Palette - RESTART.jpg* (exact HEX pending visual/source extraction)
  - `03_Typography` — `DAHbx-PqY_4` *Typography - RESTART* (5 pages)
  - `04_Logos_&_Marks` — `DAHb2n-2mgc` *Logo - RESTART* (6 pages), `DAHcAyC8RCI` *Group Icons* (7 pages), `DAHb3_daCVs` *Icons* (1 page)
  - `05_Canva_Templates_&_Decks` — `DAHcGtwpD0s` *REstart Deck* (7 slides), `DAHb3-ZMmP8` *Post Template* (1 page)
  - `07_Final_Deliverables` — `DAHb3tWlmcQ` *Visual Elements* (13 pages), `DAHcTQgf1vo` *main poster 3* (1 page), selected frames from `Photos Frame 1–3`

#### 3. **رفيقي (Rafeeqi) — Home Healthcare Brand Identity**
- **Slug:** `rafeeqi` | **Tab Color:** `Pending source confirmation` *(will extract from `DAHW98OE3KA` Color palette during export)*
- **Filter Categories:** `Brand Identity`, `Canva Templates`
- **Verified Brand Kit:** `kAHXQZhHXrE`
- **Typography:** `Pending source confirmation`
- **Proposed Sub-folders:**
  - `02_Colors_&_Palette` — `DAHW98OE3KA` *Color palette* (2 pages — no text layer returned; inspect exported PNG for exact HEX)
  - `04_Logos_&_Marks` — `DAHW9gQ5v34` *Banner Logo* (4 pages), `DAHW9sUzaZ4` *Square Logo* (4 pages)
  - `05_Canva_Templates_&_Decks` — `DAHZR7Flxvs` *Rafeeqi Pitch Deck (10-Slide v3)* (12 slides), `DAHZRzdnT7A` *Home Healthcare Operating Layer* (12 pages)
  - `07_Final_Deliverables` — `DAHWASvMaho` *رفيقي Whiteboard* (1 page)

#### 4. **4B — Elegant Bags Brand Identity**
- **Slug:** `4b-bags` | **Tab Color (Verified):** `#422B1C` (Deep Brown)
- **Filter Categories:** `Brand Identity`, `Brand Guidelines`, `Canva Templates`
- **Verified Palette (`DAHWZeMOznY`):**
  - Primary: `#422B1C` (Brown), `#E8B7B1` (Pink), `#F9F1E8` (Cream), `#FFFFFF` (White)
  - Secondary: `#C9A24D` (Gold), `#C58AAE` (Purple), `#A94B4B` (Red), `#B89A85` (Light Brown)
- **Verified Typography (`DAHWZeMOznY`):** `Lost in South` (Logo), `The Seasons Bold` (Heading), `Source Sans 3` (Descriptor)
- **Proposed Sub-folders:**
  - `01_Brand_Guidelines` — `DAHWZeMOznY` *Brand Guidelines_4B* (21 pages)
  - `05_Canva_Templates_&_Decks` — `DAHYAuuwPw0` *4B Website* (1 page), `DAHXorBWjkw` *Order form* (1 page), `DAHXEOlqM0I` *Instagram Carousel* (6 pages)
  - `07_Final_Deliverables` — Social cover/profile/story suite (`DAHXDuxMdnI`, `DAHW-qtkR1c`, `DAHW-7BS8iM`, `DAHW-4Wqo28`)

#### 5. **Smarfy Bags — Brand Identity & Social System**
- **Slug:** `smarfy-bags` | **Tab Color (Verified):** `#4D3D32` (Dark Brown)
- **Filter Categories:** `Brand Identity`, `Brand Guidelines`
- **Verified Palette (`DAHWfFWkeTs`):** `#4D3D32`, `#785D4D`, `#E7D5BF`, `#F8F2E5` (plus extended system palette)
- **Verified Typography (`DAHWfFWkeTs`):** `Moon Time` (Script), `Glacial Indifference` (Sans-Serif)
- **Proposed Sub-folders:**
  - `01_Brand_Guidelines` — `DAHWfFWkeTs` *Smarfy bags brand guidelines* (14 pages)
  - `07_Final_Deliverables` — `DAHXL48jpLs` *Facebook cover* (2 pages), `DAHXQ0iMBjI` *سر الاناقة اليومية* (6 pages), `DAHXPCVwvKg` *Carry Elegance, Everyday.* (1 page), `DAHXK2txu4E` *buy now* (3 pages)

#### 6. **Chill & Bliss — Ice Cream Brand Identity**
- **Slug:** `chill-and-bliss` | **Tab Color (Verified):** `#663231` (Rich Cocoa)
- **Filter Categories:** `Brand Identity`, `Brand Guidelines`
- **Verified Palette (`DAHWUpasA5k`):** `#663231`, `#D6307F`, `#FDD1DF`, `#EDDDD8`, `#FFFFFF`
- **Verified Typography (`DAHWUpasA5k`):** `Garamond` & `Montserrat`
- **Proposed Sub-folders:**
  - `01_Brand_Guidelines` — `DAHWUpasA5k` *Visual Identity Manual* (14 pages)
  - `04_Logos_&_Marks` — `FAHXPT4IUBk` *logo folder*
  - `07_Final_Deliverables` — `FAHW3l4harE` *colors folder*, selected social assets

#### 7. **وزارة الشباب والرياضة والكيانات الشبابية + حملة إنقاذ حياة (Canva Found)**
- **Slug:** `youth-campaigns` | **Tab Color:** `Pending source confirmation`
- **Filter Categories:** `Campaigns & NGOs`, `Canva Templates`
- **Note:** Google Drive `بورتفوليو عمرو` is currently blocked by expired OAuth token. The items below were verified directly in **Canva**:
  - `DAHA_PM-Mkk` — *شكر وتقدير د. أشرف صبحي وزير الشباب والرياضة* + **حملة التبرع بالدم / ثلاسيميا ("إدي دم… تنقذ روح")** (9 pages)
  - `DAHFtcJlBOs` — *احتفالية ومسرحية إدخال سرور* (68-slide Arabic event deck — sample slides)
  - `DAHFCkWFnpw` — *إدخال سرور — لوجو* (4 pages)
  - `DAHGLKz-JM8` — *المتحدثون الرسميون* (14 pages) & `DAHGK1ljr7o` — *الرعاة الرسميون* (11 pages)
  - `DAHFpQipwHU` — *Backdrop 5×3* (1 page print stage backdrop)
  - `DAHDROUKqgM` — *Presentation - لجنة الميديا* (9 slides)

#### 8. **TEDxHITU — Brand Social Launch**
- **Slug:** `tedxhitu` | **Tab Color:** `Pending source confirmation`
- **Filter Categories:** `Campaigns & NGOs`, `Canva Templates`
- **Selected Items:** `DAHPYGV3kCA` *1st Post: TEDxHITU* (1 page), `DAHPX4feUlc` *2nd Post: What is TEDx?* (6 pages), `DAHPfVpwxeA` *2nd Post Arabic* (6 pages)

### B. Standalone File Cards (`FileNode` — Direct Lightbox on Click)
- **Beige Elegant Personal Business Card** (`DAGeBpSp7Zg`, 2 pages) — `Print & Cards` (`BUSINESS CARD`)
- **Ronaq Brand Kit Mark** (`kAHOA8qUrPU`) — `Brand Identity` (`BRAND KIT`) *(additional Ronaq assets pending Drive/confirmation)*
- **Backdrop 5×3 — إدخال سرور** (`DAHFpQipwHU`, 1 page) — `Print & Cards` (`STAGE BACKDROP`)

---

## 3. Excluded / Skipped Files (Privacy & Relevance Hygiene)
- **CVs & Personal Docs:** `WAFA CV`, `Cv Mai`, `Cv maii`, `Resume.docx`, `2025-cv in e docx.pdf`, `White Black and Blue Modern Professional Resume A4`, `السيرة الذاتية - شاهر محمد دسوقي.pdf`, `Recommendation Letter from Dr. Simon to Amr.pdf`, `TEDxHITU_Founding_Document.pdf`, `الدستور الأعظم - TEDxHITU.pdf`, `بروتوكول تعاون`.
- **Certificates & School Slides:** `front-end-certificate.pdf`, `Tedx Certificate.pdf`, `LEC 4`, AI/Cybersecurity certificates.
- **Third-Party Portfolios / Drafts:** `WAFA ABDELHALIM | GRAPHIC DESIGN PORTFOLIO`, `Sahar Mubarak Graphic Design Portfolio`, `Almouayd billh Portfolio`, unnamed `None` draft designs, `Bulk created` temporary folders.
- **Private Canva URLs:** We will **NOT** embed any `edit_url` links. Only verified public `view_url` / template links approved by you will be attached.

---

## 4. Checkpoint — Quick Sign-Off Before Export & Build

Please confirm the following so I can export the real images into `public/assets/` and build the full Next.js site:

1. **Google Drive Access (`بورتفوليو عمرو`):** Would you like to refresh the expired Google Drive OAuth token (`accounts/credentials/personal/tokens/token.json`) so I can pull `وزارة الشباب والرياضة`, `الكيانات الشبابية` (شباب قادرون), and `فريق إنقاذ حياة` from Drive too — OR should I **proceed immediately** with the rich Canva + local `rtc-2027` archive above and leave a clean slot to drop Drive files in later?
2. **Project Selection:** Do you approve including **`4B`**, **`Smarfy Bags`**, and **`Chill & Bliss`** alongside **`RTC 2027`**, **`RESTART`**, **`Rafeeqi`**, **`TEDxHITU`**, and **`Youth Campaigns`**? (Note: confirm they are your own/team portfolio pieces you want shown to Premiere Group — I can remove any you don't want featured!)
3. **Canva View Links:** Should I attach the Canva `view_url`s (read-only preview) on template/guideline folders, or keep everything 100% self-contained inside the website?
4. **Ronaq / Shola Store:** Any specific Canva design IDs for **Ronaq** (`رونق`) or **Shola Store** (`شعلة ستور`) you want included? (Only Ronaq's Brand Kit `kAHOA8qUrPU` appeared under that name in Canva search.)
