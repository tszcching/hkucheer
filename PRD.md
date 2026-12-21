# HKU Cheerleading Society (HKU ACE) — Portal & Internal Ops PRD

## 1. Product Vision & Principles
- **External-Facing Public Website (Mandatory)**: Keep `Home`, `News` (with scrollable `@hkucheerleading` IG feed), `Store`, `ACE History` (2023–2026), and `Join` live for recruitment, sponsors, and campus presence.
- **Simple Teammate Login**: Auto-generated on sign-up (**Username = First Name**, **Initial Password = HKU UID**). Members can change their password anytime in `Profile & Password`.
- **No Enterprise Bloat**: Cut `Leads`, `Retention Check-Ins`, `2-Person Refunds`, `Database Viewer`, and `Bank CSV Auto-Match`. Generally **no refunds** (special cases handled case-by-case by P/Fin).

## 2. Roles & Permissions
| Role | Access |
|---|---|
| **Member (Teammate Hub)** | Community Dashboard (Comp Countdown, New Skill Alert!, Iron Squad Attendance), Rules & T&C, Schedule & Sensing, Easy Pay & Receipts, Buy Gear (bundles & size guides), Shared Video Album, Profile/Forms/Password. |
| **Coach** | 30s Attendance (Base/Flyer/Back Spot counts), People & Teammates, Coach-Only Roster. **NO CCSO / Finance visibility.** |
| **ExCo (Pub / TeamCo / Gen)** | DDL & Ops Calendar, LCSD Court Bookings, Attendance & CCSO Export/Checklist, Locker & Stock (`+/-`, store edits pending P approval), People, **Growth & Retention** (Pub numbers/leads + TeamCo nudging & event sensing), **Public Site & News Editor** (Pub/P/Admin), Broadcast & Newsletter, ExCo History & Process/Remarks Log. **NO Finance.** |
| **P / Fin (President & FinSec)** | Full ExCo access **PLUS** Finance (`Payments & Reimb.`, Visual Approve, Custom Invoice Generator, Bookings + Coach Payouts CSV, Store Item P-Approval). |
| **Admin / Webmaster** | Full visibility across all tabs, layout/code maintenance, overrides, and annual June handover ("過莊"). |

> **Note:** ExCo/Admin roles are **independent of active training status** — an ExCo member (e.g. Welfare on hiatus or non-training) can hold ExCo Ops access without being counted in active training attendance or charged seasonal training fees, while still having the optional `Teammate` view if they do train.

## 3. Core Operational Workflows
1. **Onboarding, Forms & Mandatory Athlete Info**
   - Sign-up collects **Full Name, HKU UID, Email, Height (cm), Weight (kg)** (mandatory for safe stunt grouping), **Indemnity / Health Declaration**, and **Under-18 Parental Consent** (if applicable).
2. **General Season Sensing → Auto-Prefill Final Confirm**
   - Members set their general weekly availability once per season (e.g., Thu nights OK, Sun afternoons OK, Tue not OK).
   - When ExCo confirms a court booking, each member's final attendance confirmation auto-prefills from their season sensing (they only tap if their plan changed).
3. **LCSD Court Booking Pipeline (7-Day 7:00 AM Rotation)**
   - **7-day-ahead 7:00 AM reminder** + **3-Booker Commit (搶場)** (ExCo + future **Court Helper** role).
   - **Upload LCSD Slip → AI Auto-Check**: AI extracts formatted details (e.g. `17/12 (THU) 2100-2300 @Shek Tong Tsui Sports Centre (Small Activity Room #3)`) into an editable poll preview.
   - ExCo clicks **Approve & Publish** → pushes to Teammate Sensing, links to 30s Attendance, and drafts LCSD Reimbursement.
   - Manual status overrides are **guarded with a warning** and logged to **ExCo History & Flags**.
4. **Payments, Direct Upload Links, Proofs & Receipts**
   - Automated **direct payment upload links** per invoice (e.g. `#pay/INV-101`, 1-click copy for WhatsApp).
   - **Upload Proof Modal**: Real file upload + image preview box so both Member and P/Fin can view the uploaded PayMe/FPS/Cash proof.
   - **Visual Approve → In-App & Email Receipt**: After P/Fin approves, member receives an in-app receipt modal + email receipt.
   - **Custom Invoice Generator**: P/Fin and Admin can generate ad-hoc invoices for special requests/non-standard items.
5. **Locker & Stock Tracker (`+/-`) & Member Store UX**
   - Organized by physical storage location: **`Locker — Top`**, **`Locker — Middle`**, **`Locker — Bottom`**, and **`Char's Home`** (replaces messy shared note).
   - 1-tap `−` / `+` stock adjustment + **`Hand Out (IOU)`** (decrements stock and adds directly to member's balance).
   - **Rentals (e.g. Copter Shoes $100 + $30 deposit)**: **Internal-only by default**; ExCo can enable visibility case-by-case for specific members.
   - **Member Store UX**: Clicking an item opens a **Product Modal** with photo, size options, size guide/reference chart, and **Bundles** (e.g., Starter Kit Bundle).
6. **Shared Video Album (Class / Team)**
   - Teammate Hub links directly to the Class/Team shared video album (currently Apple/Google Shared Album owned by Char) with a **"Request to Join Album"** button.
7. **CCSO / CEDARS Export & ExCo History**
   - 1-click **Export CCSO Attendance CSV** (HKU UID, Name, Membership Type, Session, Venue) + Checklist bridging to `hkucheer@gmail.com` Drive.
   - **ExCo History & Flag Log** + **DDL & Ops Calendar** with category filters and 1-tap `🚩 Flag` for follow-up.

## 4. Future Roadmap (Post-MVP)
- **Coach-Assigned Fitness Plans (Specific Teammates)**: Coaches can assign tailored conditioning/flexibility/strength plans to specific athletes (not a general fitness check-in tracker for now).
- **Court Helper Role**: Dedicated lightweight role for non-ExCo teammates who help commit to 7:00 AM LCSD court bookings.
- **Season Cloud Video Storage**: Optional migration from personal Shared Album to society-owned cloud video storage per season.
