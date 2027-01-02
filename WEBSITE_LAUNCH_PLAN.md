# HKU Cheerleading Society Website — Launch Plan & Living Spec

**Repo:** `/Users/tszcching/Documents/GitHub/hkucheer`  
**Staging URL:** `https://hkucheer.tszcching.workers.dev/`  
**Target Custom Domain:** `https://hkucheer.com` (owned solo by Webmaster)

---

## 1. Practical Launch Timeline

- **Phase 1 — Public Website Soft Launch (Target: Early 2027)**
  - Public pages live for **Winter Intake (Dec–Jan)**, Partners/Showcases, News, Store, History, Our Team, and Tier 1 Public Q&A Chatbot.
  - **Pre-Launch Must-Dos:**
    - [x] Audit `@hkucheerleading` IG Highlights & past DMs → `/grill-me` outdated vs. current facts → updated Q&A Knowledge Base (`QA-01`–`QA-14`), Home, `/partners/`, and `/join/`.
    - [x] Fact-check **History (2023–2026)** entries via `/grill-me` (Option A 6-category split incl. Monthly Socials, exact 4 Comps / 5 Trophies, Nov 30 Merrier Together, cancelled Nov 2026 3A moved to internal CRM `auditLog`).
    - [x] **Create Free Google Cloud OAuth Client ID (Pre-Launch):** Free project `hkucheer-auth-519407` under `hkucheer@gmail.com` + `/privacy/` HK PDPO page live + `Continue with Google` wired on `/login/` and `/join/`. *(Workers Secret storage queued for Phase 2 backend.)*
    - [ ] Clean up stale IG Highlights on Instagram (`info💭` still mixes 2023–2025 O-Day fees/dates/Booth #6; `collab` only shows 2024 promos).
    - [ ] Remaining photo uploads (125+ curated photos live ✓ — all 3 Coaches portraits Fishball/Charlotte/Justin + Jacky DONE ✓, 2025 Comp CFHK Prize Giving HD DONE ✓, Oronine/Lucozade HD DONE ✓, Oct '25 Halloween DONE ✓):
      - **2 Event Gaps + 1 Top-Up:** 2026 HK Championships 🥉 (Mar 2026), Superpass Dinner 2025 (Nov 2025), and collect more **Oct 2025 Halloween** photos from teammates.
      - **1 Low-Res Comp Swap Left:** `comp_2025_ending_pose_pyramid.jpg` (indoor mat, 75 KB) *(+ optional 2024 RegDay `booth.jpg`)*.
      - **Remaining `/team/` Portraits:** ExCo Shanice, Mikail, Raymond, Nat (+ Sophia front) · Seasonal Captains (23–24 Henri, 25–26 Arthur — 24–25 Justin portrait is DONE ✓!).
      - **AI Studio Product Photos for `/store/`:** *(✓ Done in v41!)* Generated 8 cohesive `#f2f1ee` studio flat-lays (Comp Uniform, Training Tee, Training Shorts, Boys Tank, Event Skirt, Comp Bow, Crown Socks, Sports Tape) and wired as Slide 1 on `/store/`.
    - [x] **Unslop + Art Director Loop + UI/UX Motion Pass (✓ Done in v41!):** Installed `unslop` globally; fixed mobile Home `01–03` checkerboard overlap, mobile `/history/` headline clipping & tab scroll, `/team/` tap-to-flip & card-back contrast veil, Fitts `>=44px` mobile tap targets + touch Store carousel arrows, `Escape`-to-close modals, and added pulse-to-confirm, blur crossfade, rubber-band spring, smooth expand, and masked reveals.
    - [ ] Optional: Create remaining dedicated `/news/<slug>/` recap articles (7 live now w/ Merrier Together added; optional extras: 2025 Sai Kung, 2026 HK Champs, 2024 GZ Camp, Feb 2025 Bball).
    - [x] **Legal & Policy Pre-Launch Polish (Published v39 ✓):** Upgraded `/privacy/` with humanized Terms, Refund/Pro-Rata/Rental Deposit rule, Media Consent, Cookies/3rd-Party note, and HKU student-society disclaimer; added unchecked consent checkbox on `/join/` + 1-line notice on `/partners/` & `/contact/`; synced `/hub/rules/` + exported ExCo PDF review pack. *(Pending Jacky confirming PayMe/BOCHK numbers.)*
    - [ ] **Phase 1 Performance Pre-Launch:** Compress JPEGs > 400 KB safely with Python Pillow (NEVER `sips`!) + add Cloudflare `_headers` long-term `Cache-Control` for `/media/`.
    - [ ] **Upload Official HKU Appendix E Waiver PDF (Flagged Jan 2):** Upload the official society waiver PDF so we verify our auto-prefilled Appendix E waiver (1 signature box only) matches every word 100%.
    - [x] **Store Product Photo Style & Redo (✓ Done Jan 2):** Generated all 9 cohesive Dark Charcoal Slate (`#16161b`) studio flat-lay product photos (Comp Uniform, Training Tee, Training Shorts, Boys Tank, Event Skirt, Comp Bow, Crown Socks, Cheer Shoes, Sports Tape) and wired as Slide 1 on `/store/`.
    - [ ] **Fin Sec & Logistics Review Pack PDF (Not urgent — Flagged Jan 2):** Draft a separate ExCo review PDF for Fin Sec (Jacky) & Logistics covering CCSO governance/quorum/quotations, Two-Ledger Finance math (Official BOCHK vs. Internal Ops +5% LCSD helper bonus), 2-Stage Payment & Receipt logic, and Locker/Uniform inventory rules.
    - [ ] **Connect `hkucheer.com` Custom Domain (HIGH PRIORITY — Flagged Jan 2):** Move/connect `hkucheer.com` under `hkucheer@gmail.com` Cloudflare + enable **free zero-cookie Cloudflare Web Analytics** + wire `/crm/growth/` first-party D1 `analytics_events` funnel tracking.
    - [ ] Wire Google Sign-In, `/join/` (Step 1 lead capture), `/contact/`, and `/partners/` quote form to a live Cloudflare Worker + D1 endpoint so zero real Winter Intake leads are lost.
    - [ ] Keep `/hub/` and `/crm/` clearly marked as **ExCo/Member Preview** (or behind Phase 2) until real auth + DB are live — **NEVER put real member PII/waivers/payments into static `fake_data.js`**.

- **Phase 2 — Live Teammate Hub & ExCo Ops CRM (FLAGGED QUEUE — Target: Mid-Jan 2027, before Sem 2)**
  - [ ] **Auth:** Free Google Cloud Project OAuth 2.0 Client ID (`openid email profile`, **no paid Google Workspace Organization needed!**) + 6-digit Email OTP fallback on personal email (`login_email` in D1, survives graduation). Google Sign-In immediately captures verified `email + full_name` into D1 (`status: lead_google`), then asks new users only for missing fields (`HKU UID`, `DOB`, `WhatsApp`, `Appendix E Waiver`); signed `HttpOnly` session cookies + server-side RBAC.
  - [ ] **Database (Cloudflare D1) & 2-Stage Payment / Official Emails:** Unified schema for members, attendance, stunt groups, invoices, Q&A knowledge, and **Two-Ledger Finance Split** (`official_ledger` vs. `internal_ops_ledger` strictly `President + Fin Sec` only). **Strict 2-Stage Payment Rule (Audit-Safe):** (1) Proof upload runs AI pre-check (flags mismatches for Fin Sec) & emails *"Upload Received — Pending Verification"* (NEVER auto-issues a receipt from AI/screenshots); (2) ONLY after 1-tap Fin Sec/P approval does the system mark `Verified Paid`, auto-confirm registration & unlock LCSD venues, and send the **Official Numbered Receipt Email (`RCPT-2026-XXXX`)** + **Official Registration Confirmation Email** (via Resend / Cloudflare Email).
  - [ ] **Private Storage (Cloudflare R2):** Private bucket (no public URLs, 60-sec signed URLs only) for PayMe proofs, signed Appendix E health waivers, headshots, and locked CCSO submitted PDFs.
  - [ ] **Audit & Clean 28-Tab Google Sheet → 5-ID D1 Extraction (HIGH PRIORITY — Flagged Jan 2):** Pull & deduplicate existing member/form/response data from the 28-tab Drive sheet into clean 5-ID D1 tables (`EID / TID / AID / SID / PID`; keep inactive/past members as archive records with no login accounts; never move/delete Drive files).
  - [ ] **CCSO Working Docs:** Link `/crm/ccso/` to 1 shared `ExCo Governance` Google Drive folder for 1-step annual handover.
  - [ ] **Security & PDPO Audit:** Verify `403 Forbidden` on all `/api/crm/*` routes for non-ExCo, verify Tier 0 Chatbot guardrails, and test `Transfer President / Revoke Old ExCo` handover flow.
  - [ ] **Uniform Measurements (Phase 2 D1 Persistence):** CRM UI & CSV export are built (`/crm/people/` Edit modal + `/crm/locker/` CSV export); wire `uniform_measurements` columns to D1 + add optional direct member-submission link (`/hub/measurements/`) when an order window opens.
  - [ ] **Phase 2 Backend Performance (4-Point Speed Guardrails):** Use D1 `env.DB.batch()` for multi-row saves (attendance / sheet imports), `ctx.waitUntil()` for non-blocking receipt/alert emails, **Optimistic UI** on phone Sensing/Attendance taps, and Cloudflare Edge Caching (60–300s) for public reads (`news`, `qa_knowledge`).
  - [ ] **Future Backlog:** PWA install banner (`manifest.json`), S&C / Rugby 7s coaching plans & homework tracker, and **Seasonal Homepage Mode Toggle (`Intake Mode` vs `Off-Season Partners/Showcase Mode`)** — keeps Student Recruitment #1 during intake windows (Aug–Sep, Dec–Jan, Apr–Jul) and promotes Partners & Showcases higher on Home during off-recruitment months (Oct–Nov, Feb–Mar).

---

## 2. Responsive Layout Spec: Laptop vs. Phone

| Element | On Laptop (`> 860px` — Webmaster / Admin) | On Phone (`<= 860px` — 99% of ExCo & Members) |
|---|---|---|
| **Navigation** | Split-centered topbar (`About ▾ · News · Store \| 👑 LOGO \| Partners · Join · Unified Account Dropdown`) + full dark left Sidebar (bottom tab bar is completely hidden). | Clean 3-slot topbar (`☰` left · `👑 LOGO` dead-center · `Login` or 1-tap `Hub \| Ops` pill toggle right) + frosted-glass sticky bottom tab bar (`Hub`: Home · Schedule · Pay · Rules · Profile; `CRM`: Ops · Attend · People · Finance/Locker · More; `Coach (繁中/EN)`: 名單 · 分組 · 時間表 · 設定). |
| **CRM & Hub Tables** | Classic crisp multi-column tables (`> 760px`) for fast scanning and reconciliation. | Auto-stacks every row into a 1-thumb tap card (`<= 760px`) with left-aligned field labels and full-height action buttons — zero sideways scrolling. |
| **Chatbot Button** | Sits cleanly at bottom-right (`18px`). | Automatically lifts above the sticky bottom bar (`bottom: 78px`) so it never overlaps taps. |

---

## 3. Locked-In Architecture Decisions (From `/grill-me`)

1. **Auth:** Google OAuth + 6-digit Email OTP (personal email) + `HKU UID` / `@connect.hku.hk` collected for verification.
2. **Finance Separation:** Physically separate `official_ledger` (BOCHK/CCSO CSV) and `internal_ops_ledger` (President + Fin Sec only, excluded from CCSO exports, handover archive/purge).
3. **Chatbot Q&A:** Hybrid curated Q&A in D1 (ExCo-editable from phone) + mobile quick-reply chips + server-side tier isolation (`Tier 1 Public` / `Tier 2 Member` / `Tier 3 ExCo`) + `Tier 0` hard-blocked red lines → WhatsApp Us fallback.
4. **CCSO Docs:** Drive-Linked Index (1 shared ExCo Governance folder) + Private R2 for locked final records (signed Appendix E waivers, submitted CCSO PDFs, BOCHK statements).
5. **Mobile-First:** Sticky bottom tab bar + auto-stacked card tables for 99% phone ExCo usage, clean desktop tables for Webmaster.

---

## 4. Locked-In Privacy, Safety, Staging & 5-ID Architecture (Dec 31 `/grill-me`)

### A. 5-ID Data Model (Clean Separation — Zero Mixed Sheets)
- **`EID` (`E001`) — Enquiries / Leads:** IG DMs, Join form, O-Day/RegDay tasters (not teammates yet). Promotes to `TID` when they join (`source_eid` kept for conversion tracking).
- **`TID` (`T001`) — Teammates:** Permanent society record for active, hiatus, past alumni, and coaches — **with or without a login account** (UI shows `Google Linked ✓` or `No Account`).
- **`AID` (`A001`) — Accounts:** Separate Google login record (`google_sub` + `email` + optional link to `TID` or `PID`). Past teammates don't need an `AID`; grads can swap `@connect.hku.hk` → personal Gmail without losing `TID` history.
- **`SID` — HKU Student ID (UID):** Optional profile attribute on `TID` (used for CCSO exports & Full vs. Associate checks; blank for Coaches/Alumni/Associate).
- **`PID` (`P001`) — Partners / Brands / Sponsors:** Separate table for Commercial Radio, TeamHKU, Pocari Sweat, Lucozade, Havaianas, etc.

### B. Role-Based Privacy Matrix (HK PDPO)
- **Medical & Emergency Contact:** Coaches + ExCo + Admin.
- **Height & Weight (Stunt Grouping):** Coaches + Admin only (hidden from non-coach teammates and general ExCo).
- **HKID Numbers (Member / Guardian):** Collected only when required for official comp/insurance forms; ExCo + Admin access only (never shown to Coaches or normal members).

### C. Waivers, Media Consent & Under-18 Safety Gate
- **All-in-One Onboarding Acceptance:** Health Declaration & Injury Waiver (HKU O-Day Appendix E) + Media/Photo Consent + Society Rules & T&C bundled together at membership / first-event sign-up, with PDPO Data Privacy ticked right under account creation.
- **Under-18 Smart Gate (Auto-Calculated from `DD/MM/YYYY` DOB):** Under-18s **can register & create an account** (so no leads are lost), are immediately prompted to upload a signed Guardian Consent PDF, and trigger a **hard red alert (`⚠️ U18 — NO GUARDIAN CONSENT — DO NOT LET JOIN`)** for ExCo & Coaches on Attendance/Roster until verified.

### D. Access Control, Staging Security & Handover
- **Unknown Google Logins:** Create `AID` + `EID` and land on `Pending / Join Application` (zero venue/member data) until ExCo approves or links to a `TID`.
- **Annual ExCo Handover ("過莊"):** 1-click Admin action downgrades outgoing ExCo `AID` permissions to Alumni/Teammate while preserving their `TID` history.
- **Existing Member Launch Claim Email (`TID` ↔ `AID` Linking):** When Phase 2 launches with real D1 data, send every current active teammate (`T001`–`T0xx`) a 1-tap **"Activate Your HKU Cheer Account"** email with a signed claim link → they tap **Continue with Google** → automatically links their Google `AID` (even personal Gmail!) to their existing `TID` with zero duplicate profiles.
- **Separate Staging Environment (Flagged right before real-data launch):** Keep all work in `main` for now. Right before publishing with real member data, branch `staging` (`staging.hkucheer.com` + separate `staging` D1/R2) protected by **Cloudflare Zero Trust Access** (free up to 50 users — hard login gate before any HTML/JS loads so outsiders can never see staging or internal ops).

### E. Real 2026–27 ExCo Roster & Seasonal Captains
- **2026–27 ExCo:** P: Karen (`@_karen__liu_`) · VP: Shanice (`@shaniceksy`) · Gen Sec: Mikail (`@m5k62l`) · Fin Sec: Jacky (`@jacky1u`) · Pub Sec: Raymond (`@_w_h_y_0825_`) · Team Co: Sophia (`@sk_tttccc._`) · Wel Sec: Nat (`@christmas9876`)
- **Seasonal Team Captains (Portraits Flagged):** 2023–24 Henri · 2024–25 Justin · 2025–26 Arthur · 2026–27 TBA

---

## 5. Locked-In Legal (HK PDPO) & Speed Checklist (Jan 1 `/grill-me`)

- **Refund, Pro-Rata & Rental Deposit Rule (Phase 1 Pre-Launch → `/privacy/` & `/store/`):** Membership & 2-month training fees are non-refundable (mid-cycle pro-rata available); merch is non-refundable once collected (size swap if unworn); uniform/shoe rental deposits are refunded in full upon clean, undamaged return.
- **Form Consent (Phase 1 Pre-Launch):** Explicit unchecked PDPO & Terms checkbox on `/join/`; frictionless 1-line *"By submitting you agree to our Privacy Policy"* note on `/partners/` and `/contact/`.
- **Cookies & Third-Party Scripts (Phase 1 Pre-Launch → `/privacy/`):** No EU cookie popup needed under HK PDPO because we use zero-cookie Cloudflare Web Analytics + strictly necessary session cookies only; disclose Google Sign-In, Google Fonts, and HKU Sports Association (SAHKU) student-society non-official-university status in `/privacy/`.
- **Performance (Split by Phase):**
  - *Phase 1 Pre-Launch:* Pillow image compression for > 400 KB photos (never `sips`) + Cloudflare `_headers` immutable caching for `/media/`.
  - *Phase 2 Backend:* D1 `DB.batch()` writes, Workers `ctx.waitUntil()` non-blocking emails, Optimistic UI on phone taps, and Edge Caching for public reads.
