# HKU Cheer Portal — Stage 4 Non-Production Prototype

> **WARNING: NON-PRODUCTION PROTOTYPE — FAKE DATA ONLY**
> This folder is a local clickable prototype built with 100% fake accounts and fake data. It is **not** connected to Google Drive, Google Sheets, Gmail, Cloudflare, or any real bank/FPS system.

## How to Open Locally
Open `index.html` directly in your browser, or run a local server from this folder:
```bash
python3 -m http.server 8080
```
Then visit `http://localhost:8080`.

## What Actually Works (in-browser fake state) vs. What Is a Visual Mockup

### Works interactively (resets on page reload)
- **Role Switcher:** Switch between 6 fake personas (`Public Visitor`, `Member (Class)`, `Under-18 Member`, `Coach`, `Committee`, `Finance`, `Admin`) to see role-gated tabs and data isolation.
- **Public Sign-Up Form:** Submitting creates a new fake lead/member (`Awaiting Payment`) with a unique FPS reference and adds it to the CRM Leads Queue and Audit Log.
- **Member Area:** One-tap session availability confirmation (`Going / Late / Can't make it`), simulated FPS proof upload (moves invoice to `Proof Submitted`, **never** auto-paid), and receipt viewing once Finance approves.
- **Finance Hub:** Simulated **Bank CSV Upload** that auto-suggests matches, human **"Approve & Issue Receipt"** button (updates invoice, generates receipt, appends to Audit Log), Refund Request with `proposer ≠ approver` check, and **Download Season Report (CSV)**.
- **30-Second Attendance:** Default = **Not Present**; tap athletes who *are* present and save. Shows today's **Stunt-Role Counts** (`Flyer / Base / Back Spot`).
- **Database Table Viewer:** Inspect the fake in-memory tables (like spreadsheet tabs) and append-only Audit Log.

### Visual mockups only (not connected to real services)
- **Authentication / Passwords:** Simulated via the Role Switcher (real version uses hashed passwords + Better Auth / Cloudflare Workers).
- **File Uploads (FPS proofs & LCSD receipts):** Simulated filename/preview only (real version streams to private Cloudflare R2).
- **Email Sending:** Simulated toast notification only (real version uses free-tier transactional email API).
- **Persistence:** In-memory only; refreshing the page resets to the initial fake dataset (real version uses Cloudflare D1 SQLite).
