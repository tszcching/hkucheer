const state = {
  role: "public",
  userName: null,
  excoMode: "ops", // "ops" | "member" so ExCo/P-Fin/Admin can switch between ExCo Ops and their own Teammate Hub
  tab: "public_home",
  calView: "upcoming",
  calFilter: "All",
  calSelectedDate: "2026-12-17",
  signupStep: 1,
  signupDraft: null,
  cart: [],
  ddlFilter: "All",
  auditFilter: "All",
  calMonth: 11, // Dec (0-indexed)
  calYear: 2026,
  peopleSearch: "",
  peopleFilter: "All",
  editPersonId: null,
  attMap: {}, // Default = NOT PRESENT (keyed by personId -> 'present'|'late'|'excused'|'absent')
  db: window.FAKE_DB
};

const DEMO_ACCOUNTS = [
  { role: "member", user: "alex", pass: "3035990001", name: "Alex Chan", tag: "Member", desc: "Teammate Hub: rules/T&C, schedule, easy pay, Media Vault & store" },
  { role: "coach", user: "fishball", pass: "COACH01", name: "Coach Fishball", tag: "Coach", desc: "30s Attendance (no CCSO), Stunt Board & Coach Roster" },
  { role: "exco", user: "chris", pass: "3035880002", name: "Chris Wong (ExCo)", tag: "ExCo", desc: "Dashboard, DDL, Bookings, Attendance, CCSO, Locker & News (no Finance)" },
  { role: "fin", user: "jacky", pass: "3035880003", name: "Jacky (Fin Sec)", tag: "Fin Sec", desc: "Payments, Visual Proof Review, +5% LCSD Reimbursements & Coach Payouts (no Roles edit)" },
  { role: "president", user: "karen", pass: "3035990010", name: "Karen (P · Demo)", tag: "President", desc: "Full ExCo Ops, Roles & Access management, Finance oversight & Dual-Control 2nd Check" },
  { role: "admin", user: "admin", pass: "ADMIN01", name: "Admin (Webmaster)", tag: "Admin", desc: "All access across every tab: Governance, Finance, Roles, Coach Roster & Dev" }
];

const ROLE_TABS = {
  member: [
    { id: "member_dash", label: "Teammate Hub", group: "Teammate Hub" },
    { id: "member_cal", label: "Schedule & Sensing", group: "Teammate Hub" },
    { id: "member_pay", label: "Easy Pay & Receipts", group: "Teammate Hub" },
    { id: "member_rules", label: "Rules & T&C", group: "Teammate Hub" },
    { id: "member_shop", label: "Buy / Rent Gear", group: "Teammate Hub" },
    { id: "member_profile", label: "Profile & Password", group: "Teammate Hub" }
  ],
  coach: [
    { id: "crm_coach", label: "隊員名單 Roster", group: "教練專區 Coach" },
    { id: "crm_coach_stunts", label: "托舉分組 Stunt Groups", group: "教練專區 Coach" },
    { id: "crm_comp", label: "比賽名單 Comp EOI", group: "教練專區 Coach" },
    { id: "crm_coach_cal", label: "訓練時間表 Schedule", group: "教練專區 Coach" },
    { id: "crm_coach_profile", label: "個人設定 Profile", group: "教練專區 Coach" }
  ],
  exco: [
    { id: "crm_dash", label: "ExCo Dashboard", group: "ExCo Ops" },
    { id: "crm_ddl", label: "DDL & Ops Calendar", group: "ExCo Ops" },
    { id: "crm_bookings", label: "LCSD Court Bookings", group: "ExCo Ops" },
    { id: "crm_attendance", label: "Attendance", group: "ExCo Ops" },
    { id: "crm_comp", label: "Comp EOI & Chaser", group: "ExCo Ops" },
    { id: "crm_shop_orders", label: "Locker & Stock (+/-)", group: "ExCo Ops" },
    { id: "crm_people", label: "People & Teammates", group: "ExCo Ops" },
    { id: "crm_growth", label: "Growth & Retention", group: "Pub / TeamCo" },
    { id: "crm_qa", label: "Q&A Bot & Guardrails", group: "Pub / P" },
    { id: "crm_broadcast", label: "Broadcast & Newsletter", group: "Pub / TeamCo" },
    { id: "crm_ccso", label: "CCSO & Governance (Gen Sec)", group: "Governance" },
    { id: "crm_audit", label: "ExCo History & Flags", group: "Governance" }
  ],
  fin: [
    { id: "crm_dash", label: "ExCo Dashboard", group: "Finance" },
    { id: "crm_finance", label: "Payments & Reimb.", group: "Finance" },
    { id: "crm_ddl", label: "DDL & Ops Calendar", group: "ExCo Ops" },
    { id: "crm_bookings", label: "LCSD Court Bookings", group: "ExCo Ops" },
    { id: "crm_attendance", label: "Attendance", group: "ExCo Ops" },
    { id: "crm_comp", label: "Comp EOI & Chaser", group: "ExCo Ops" },
    { id: "crm_shop_orders", label: "Locker & Stock (+/-)", group: "ExCo Ops" },
    { id: "crm_people", label: "People & Teammates", group: "ExCo Ops" },
    { id: "crm_ccso", label: "CCSO & Governance (Gen Sec)", group: "Governance" },
    { id: "crm_audit", label: "ExCo History & Flags", group: "Governance" }
  ],
  president: [
    { id: "crm_dash", label: "ExCo Dashboard", group: "President" },
    { id: "crm_finance", label: "Payments & Reimb. (Oversight)", group: "President" },
    { id: "crm_ddl", label: "DDL & Ops Calendar", group: "ExCo Ops" },
    { id: "crm_bookings", label: "LCSD Court Bookings", group: "ExCo Ops" },
    { id: "crm_attendance", label: "Attendance", group: "ExCo Ops" },
    { id: "crm_comp", label: "Comp EOI & Chaser", group: "ExCo Ops" },
    { id: "crm_shop_orders", label: "Locker & Stock (+/-)", group: "ExCo Ops" },
    { id: "crm_people", label: "People & Teammates", group: "ExCo Ops" },
    { id: "crm_growth", label: "Growth & Retention", group: "Pub / TeamCo" },
    { id: "crm_qa", label: "Q&A Bot & Guardrails", group: "Pub / P" },
    { id: "crm_broadcast", label: "Broadcast & Newsletter", group: "Pub / TeamCo" },
    { id: "crm_ccso", label: "CCSO & Governance (Gen Sec)", group: "Governance" },
    { id: "crm_roles", label: "Roles & Access (P Only)", group: "Governance" },
    { id: "crm_audit", label: "ExCo History & Flags", group: "Governance" }
  ],
  p_fin: [
    { id: "crm_dash", label: "ExCo Dashboard", group: "P / Finance" },
    { id: "crm_finance", label: "Payments & Reimb.", group: "P / Finance" },
    { id: "crm_ddl", label: "DDL & Ops Calendar", group: "ExCo Ops" },
    { id: "crm_bookings", label: "LCSD Court Bookings", group: "ExCo Ops" },
    { id: "crm_attendance", label: "Attendance", group: "ExCo Ops" },
    { id: "crm_comp", label: "Comp EOI & Chaser", group: "ExCo Ops" },
    { id: "crm_shop_orders", label: "Locker & Stock (+/-)", group: "ExCo Ops" },
    { id: "crm_people", label: "People & Teammates", group: "ExCo Ops" },
    { id: "crm_growth", label: "Growth & Retention", group: "Pub / TeamCo" },
    { id: "crm_qa", label: "Q&A Bot & Guardrails", group: "Pub / P" },
    { id: "crm_broadcast", label: "Broadcast & Newsletter", group: "Pub / TeamCo" },
    { id: "crm_ccso", label: "CCSO & Governance (Gen Sec)", group: "Governance" },
    { id: "crm_roles", label: "Roles & Access (P Only)", group: "Governance" },
    { id: "crm_audit", label: "ExCo History & Flags", group: "Governance" }
  ],
  admin: [
    { id: "crm_dash", label: "ExCo Dashboard", group: "All Ops" },
    { id: "crm_ddl", label: "DDL & Ops Calendar", group: "All Ops" },
    { id: "crm_ccso", label: "CCSO & Governance (Gen Sec)", group: "All Ops" },
    { id: "crm_roles", label: "Roles & Access", group: "All Ops" },
    { id: "crm_audit", label: "ExCo History & Flags", group: "All Ops" },
    { id: "crm_finance", label: "Payments & Reimb.", group: "All Ops" },
    { id: "crm_attendance", label: "Attendance", group: "All Ops" },
    { id: "crm_bookings", label: "LCSD Court Bookings", group: "All Ops" },
    { id: "crm_shop_orders", label: "Locker & Stock (+/-)", group: "All Ops" },
    { id: "crm_people", label: "People & Teammates", group: "All Ops" },
    { id: "crm_growth", label: "Growth & Retention", group: "All Ops" },
    { id: "crm_qa", label: "Q&A Bot & Guardrails", group: "All Ops" },
    { id: "crm_broadcast", label: "Broadcast & Newsletter", group: "All Ops" },
    { id: "crm_coach", label: "Coach-Only Roster", group: "All Ops" },
    { id: "crm_dev", label: "Webmaster Dev Hub (Charlotte Only)", group: "Webmaster Only" }
  ]
};

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  el.classList.remove("ux-confirm-pulse");
  void el.offsetWidth;
  el.classList.add("ux-confirm-pulse");
  const active = document.activeElement;
  if (active && active.matches && active.matches("button, .btn")) {
    active.classList.remove("ux-confirm-pulse");
    void active.offsetWidth;
    active.classList.add("ux-confirm-pulse");
  }
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
}
if (!window._uxGlobalListenersBound) {
  window._uxGlobalListenersBound = true;
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const m = document.getElementById("aceModal");
      if (m && !m.classList.contains("hidden") && typeof closeModal === "function") closeModal();
    }
  });
  document.addEventListener("click", (e) => {
    const card = e.target.closest && e.target.closest(".v28-flip-card");
    if (card && !e.target.closest("a")) {
      card.classList.toggle("is-flipped");
    }
  });
}

window.showModal = (html, opts = {}) => {
  let m = document.getElementById("aceModal");
  if (!m) {
    m = document.createElement("div");
    m.id = "aceModal";
    m.className = "modal-backdrop";
    document.body.appendChild(m);
  }
  m.onclick = (e) => {
    if (e.target === m && !opts.lockBackdrop) closeModal();
  };
  m.innerHTML = `<div class="modal-box">${html}</div>`;
  m.classList.remove("hidden");
};

window.closeModal = () => {
  const m = document.getElementById("aceModal");
  if (m) m.classList.add("hidden");
};

function logAudit(actor, action, category = "Ops") {
  const now = new Date().toISOString().slice(0, 16).replace("T", " ");
  state.db.auditLog.unshift({ id: "AUD-" + (state.db.auditLog.length + 1), ts: now, actor, category, action, flagged: false });
}

function currentMember() {
  if (state.role === "member_u18") return state.db.people.find(p => p.id === "P002") || state.db.people[1];
  if (state.userName) {
    const byName = state.db.people.find(p => p.name.toLowerCase() === state.userName.toLowerCase());
    if (byName) return byName;
  }
  return state.db.people.find(p => p.id === "P001") || state.db.people[0];
}

window.goHome = () => {
  state.tab = "public_home";
  window._openNavDd = null;
  syncUrlForTab("public_home");
  window.scrollTo({ top: 0, behavior: "instant" });
  render();
};

const ALL_ROUTES = {
  public_home: "/",
  public_news: "/news/",
  public_store: "/store/",
  public_history: "/history/",
  public_team: "/team/",
  public_partners: "/partners/",
  public_contact: "/contact/",
  public_signup: "/join/",
  login: "/login/",
  member_dash: "/hub/",
  member_rules: "/hub/rules/",
  member_cal: "/hub/schedule/",
  member_pay: "/hub/pay/",
  member_shop: "/hub/store/",
  member_media: "/hub/media/",
  member_profile: "/hub/profile/",
  crm_dash: "/crm/",
  crm_ddl: "/crm/ddl/",
  crm_bookings: "/crm/bookings/",
  crm_attendance: "/crm/attendance/",
  crm_comp: "/crm/comp/",
  crm_shop_orders: "/crm/locker/",
  crm_people: "/crm/people/",
  crm_growth: "/crm/growth/",
  crm_public_cms: "/crm/news/",
  crm_media: "/crm/media/",
  crm_qa: "/crm/qa/",
  crm_broadcast: "/crm/broadcast/",
  crm_ccso: "/crm/ccso/",
  crm_finance: "/crm/finance/",
  crm_roles: "/crm/roles/",
  crm_audit: "/crm/flags/",
  crm_coach: "/crm/coach/",
  crm_coach_stunts: "/crm/coach/stunts/",
  crm_coach_cal: "/crm/coach/schedule/",
  crm_coach_profile: "/crm/coach/profile/",
  crm_dev: "/crm/dev/"
};

function syncUrlForTab(id) {
  const path = ALL_ROUTES[id];
  if (path && history.pushState && location.pathname !== path) {
    history.pushState({ tab: id }, "", path);
  }
}

function persistSession() {
  try {
    sessionStorage.setItem("hkucheer_session", JSON.stringify({ role: state.role, userName: state.userName, excoMode: state.excoMode }));
  } catch (e) {}
}

window.setTab = (id) => {
  state.tab = id;
  syncUrlForTab(id);
  window.scrollTo({ top: 0, behavior: "instant" });
  render();
};

window.setExcoMode = (mode) => {
  state.excoMode = mode;
  const tabs = mode === "member" ? ROLE_TABS.member : ROLE_TABS[state.role];
  state.tab = tabs[0].id;
  persistSession();
  syncUrlForTab(state.tab);
  window.scrollTo({ top: 0, behavior: "instant" });
  render();
};

window.loginAs = (role, name) => {
  state.role = role;
  state.userName = name;
  state.excoMode = role === "member" ? "member" : "ops";
  const target = state.pendingTab || ROLE_TABS[role][0].id;
  state.pendingTab = null;
  if (target.startsWith("member_") && role !== "member") state.excoMode = "member";
  state.tab = target;
  persistSession();
  syncUrlForTab(state.tab);
  window.scrollTo({ top: 0, behavior: "instant" });
  toast(`Logged in as ${name}`);
  render();
};

window.logout = () => {
  state.role = "public";
  state.userName = null;
  state.tab = "public_home";
  try { sessionStorage.removeItem("hkucheer_session"); } catch (e) {}
  syncUrlForTab("public_home");
  window.scrollTo({ top: 0, behavior: "instant" });
  toast("Logged out");
  render();
};

window._openNavDd = null;
window._mobDrawerOpen = false;
window.toggleNavDd = (key, e) => {
  if (e) e.stopPropagation();
  window._openNavDd = window._openNavDd === key ? null : key;
  renderChrome();
};
window.toggleMobDrawer = (open) => {
  window._mobDrawerOpen = open;
  renderChrome();
};
document.addEventListener("click", () => {
  if (window._openNavDd) { window._openNavDd = null; renderChrome(); }
});

function renderChrome() {
  const sidebar = document.getElementById("sidebar");
  const isLoggedIn = state.role !== "public";
  const isStaff = ["exco", "fin", "president", "p_fin", "admin"].includes(state.role);
  const isCoach = state.role === "coach";
  const isPublicPage = state.tab.startsWith("public_") || state.tab === "login";
  const hubTabs = isCoach ? [] : ROLE_TABS.member.filter(t => t.id !== "member_shop");
  const opsTabs = isStaff ? ROLE_TABS[state.role] : (isCoach ? ROLE_TABS.coach : []);
  const inHub = state.tab.startsWith("member_");

  const aboutMenu = `
    <div class="nav-dd-wrap ${window._openNavDd === 'about' ? 'open' : ''}">
      <button class="nav-link ${['public_team','public_history'].includes(state.tab)?'active':''}" onclick="toggleNavDd('about',event)">About ▾</button>
      <div class="nav-dd-menu" onclick="event.stopPropagation()">
        <button class="nav-dd-item ${state.tab==='public_team'?'active':''}" onclick="window._openNavDd=null;setTab('public_team')">Our Team &amp; Leadership</button>
        <button class="nav-dd-item ${state.tab==='public_news'?'active':''}" onclick="window._openNavDd=null;setTab('public_news')">Latest News</button>
        <button class="nav-dd-item ${state.tab==='public_history'?'active':''}" onclick="window._openNavDd=null;setTab('public_history')">History (2023–2026)</button>
        <button class="nav-dd-item ${state.tab==='public_partners'?'active':''}" onclick="window._openNavDd=null;setTab('public_partners')">For Business &amp; Partners</button>
      </div>
    </div>`;

  // Unified Account Dropdown on Desktop (merges My Hub + ExCo Ops + Log Out cleanly)
  let lastOpsGrp = "";
  const unifiedAccountMenu = isLoggedIn ? `
    <div class="nav-dd-wrap hc-hide-sm ${window._openNavDd === 'account' ? 'open' : ''}">
      <button class="nav-link ${!isPublicPage ? 'active' : ''}" style="${isStaff || isCoach ? 'color:#fca5a5' : ''}" onclick="toggleNavDd('account',event)">
        ${isCoach ? '教練專區 Coach ▾' : isStaff ? 'My Hub &amp; Ops ▾' : 'My Hub ▾'}
      </button>
      <div class="nav-dd-menu" style="max-height:76vh;overflow-y:auto;min-width:230px" onclick="event.stopPropagation()">
        <div class="nav-dd-cat">${state.userName}</div>
        ${hubTabs.length ? `
          <div class="nav-dd-cat" style="color:#ffffff">Teammate Hub</div>
          ${hubTabs.map(t => `<button class="nav-dd-item ${state.tab===t.id?'active':''}" onclick="window._openNavDd=null;state.excoMode='member';persistSession();setTab('${t.id}')">${t.label}</button>`).join("")}
        ` : ""}
        ${opsTabs.length ? `
          <div class="nav-dd-cat" style="color:#fca5a5;margin-top:4px">${isCoach ? '教練專區 Coach Portal' : 'ExCo Ops CRM'}</div>
          ${opsTabs.map(t => {
            const g = !isCoach && t.group !== lastOpsGrp ? `<div class="nav-dd-cat">${t.group}</div>` : "";
            lastOpsGrp = t.group;
            return `${g}<button class="nav-dd-item ${state.tab===t.id?'active':''}" onclick="window._openNavDd=null;state.excoMode='ops';persistSession();setTab('${t.id}')">${t.label}</button>`;
          }).join("")}
        ` : ""}
        <div style="border-top:1px solid rgba(255,255,255,0.12);margin:6px 0"></div>
        <button class="nav-dd-item" onclick="window._openNavDd=null;setTab('login')">Switch Account / 切換帳戶</button>
        <button class="nav-dd-item" style="color:#fca5a5" onclick="window._openNavDd=null;logout()">Log Out / 登出</button>
      </div>
    </div>` : "";

  // Mobile right-slot control: Login (logged out) | 1-tap Hub/Ops pill (ExCo) | Profile shortcut (Member/Coach)
  const mobRightControl = !isLoggedIn
    ? `<button class="btn btn-primary btn-sm" style="border-radius:4px;padding:6px 13px" onclick="setTab('login')">Login</button>`
    : isStaff
    ? `<div class="hc-mob-mode-toggle">
         <button class="hc-mob-mode-btn ${inHub ? 'active' : ''}" onclick="setExcoMode('member')">Hub</button>
         <button class="hc-mob-mode-btn ${!inHub && !isPublicPage ? 'active' : ''}" onclick="setExcoMode('ops')">Ops</button>
       </div>`
    : isCoach
    ? `<button class="btn btn-sm" style="display:inline-flex;background:rgba(243,26,26,0.2);color:#fff;border:1px solid rgba(243,26,26,0.45);padding:5px 10px;font-size:11.5px" onclick="setTab('crm_coach_profile')">教練</button>`
    : `<button class="btn btn-sm" style="display:inline-flex;background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.22);padding:5px 10px;font-size:11.5px" onclick="setTab('${isPublicPage ? 'member_dash' : 'member_profile'}')">${isPublicPage ? 'My Hub' : '👤'}</button>`;

  const headerEl = document.querySelector(".ace-topbar");
  if (headerEl) {
    headerEl.innerHTML = `
      <div class="hc-nav-left-mob">
        <button class="mob-menu-btn" onclick="toggleMobDrawer(true)" aria-label="Menu">☰</button>
      </div>
      <div class="hc-nav-left">
        <button class="nav-link ${state.tab==='public_team'?'active':''}" onclick="setTab('public_team')">Team</button>
        <button class="nav-link ${state.tab==='public_news'?'active':''}" onclick="setTab('public_news')">News</button>
        <button class="nav-link ${state.tab==='public_history'?'active':''}" onclick="setTab('public_history')">History</button>
      </div>
      <div class="brand hc-nav-logo" onclick="goHome()" style="cursor:pointer">
        <img src="logo_crown.png" alt="HKU Cheerleading Society" />
      </div>
      <div id="topActions" class="hc-nav-right">
        <button class="nav-link hc-hide-sm ${state.tab==='public_store'||state.tab==='member_shop'?'active':''}" onclick="setTab('public_store')">Store</button>
        <button class="nav-link hc-hide-sm ${state.tab==='public_partners'?'active':''}" onclick="setTab('public_partners')">Partners</button>
        ${!isLoggedIn ? `<button class="btn btn-primary btn-sm hc-hide-sm" style="border-radius:4px;padding:6px 14px" onclick="setTab('login')">Join / Login</button>` : ""}
        ${unifiedAccountMenu}
        <span class="hc-mob-only">${mobRightControl}</span>
      </div>
    `;
  }

  // Mobile slide-out accordion drawer
  let drawerEl = document.getElementById("aceMobDrawer");
  if (!drawerEl) {
    drawerEl = document.createElement("div");
    drawerEl.id = "aceMobDrawer";
    document.body.appendChild(drawerEl);
  }
  if (window._mobDrawerOpen) {
    drawerEl.innerHTML = `
      <div class="mob-drawer-bg" onclick="if(event.target===this)toggleMobDrawer(false)">
        <div class="mob-drawer">
          <div class="row-actions" style="justify-content:space-between;margin-bottom:12px">
            <strong style="font-size:15px">HKU Cheerleading Society</strong>
            <button class="btn btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border:none" onclick="toggleMobDrawer(false)">✕</button>
          </div>
          <div class="mob-acc-head" onclick="toggleMobDrawer(false);goHome()">Home</div>
          <div class="mob-acc-head">About</div>
          <div class="mob-acc-body">
            <button class="nav-dd-item" onclick="toggleMobDrawer(false);setTab('public_team')">Our Team &amp; Leadership</button>
            <button class="nav-dd-item" onclick="toggleMobDrawer(false);setTab('public_news')">Latest News</button>
            <button class="nav-dd-item" onclick="toggleMobDrawer(false);setTab('public_history')">History (2023–2026)</button>
            <button class="nav-dd-item" onclick="toggleMobDrawer(false);setTab('public_partners')">For Business &amp; Partners</button>
          </div>
          <div class="mob-acc-head" onclick="toggleMobDrawer(false);setTab('public_store')">Store ${isLoggedIn ? '(Member Kits Unlocked)' : ''}</div>
          ${!isLoggedIn ? `<div class="mob-acc-head" onclick="toggleMobDrawer(false);setTab('public_signup')">Join HKU Cheer</div>` : ""}
          ${isLoggedIn ? `
            ${hubTabs.length ? `
              <div class="mob-acc-head" style="color:#fca5a5">My Hub (${state.userName})</div>
              <div class="mob-acc-body">
                ${hubTabs.map(t => `<button class="nav-dd-item ${state.tab===t.id?'active':''}" onclick="toggleMobDrawer(false);state.excoMode='member';persistSession();setTab('${t.id}')">${t.label}</button>`).join("")}
              </div>` : ""}
            ${opsTabs.length ? `
              <div class="mob-acc-head" style="color:var(--primary)">${isCoach ? '教練專區 Coach Portal' : 'ExCo Ops CRM'}</div>
              <div class="mob-acc-body">
                ${opsTabs.map(t => `<button class="nav-dd-item ${state.tab===t.id?'active':''}" onclick="toggleMobDrawer(false);state.excoMode='ops';persistSession();setTab('${t.id}')">${t.label}</button>`).join("")}
              </div>` : ""}
            <div class="row-actions" style="margin-top:16px;gap:8px">
              <button class="btn btn-sm" style="flex:1;background:rgba(255,255,255,0.1);color:#fff;border:none" onclick="toggleMobDrawer(false);setTab('login')">Switch / 切換</button>
              <button class="btn btn-primary btn-sm" style="flex:1" onclick="toggleMobDrawer(false);logout()">Log Out / 登出</button>
            </div>
          ` : `<button class="btn btn-primary" style="width:100%;margin-top:16px" onclick="toggleMobDrawer(false);setTab('login')">Member / ExCo Login</button>`}
        </div>
      </div>`;
  } else {
    drawerEl.innerHTML = "";
  }

  // Sidebar only shown on internal Hub / Ops pages on desktop (never on public pages!)
  if (isPublicPage || !isLoggedIn) {
    sidebar.classList.add("hidden");
  } else {
    const tabs = state.tab.startsWith("member_") ? hubTabs : opsTabs;
    let lastGroup = "";
    sidebar.innerHTML = tabs.map(t => {
      const hdr = t.group !== lastGroup ? `<div class="sidebar-section">${t.group}</div>` : "";
      lastGroup = t.group;
      return `${hdr}<button class="side-btn ${t.id === state.tab ? "active" : ""}" onclick="setTab('${t.id}')">${t.label}</button>`;
    }).join("");
    sidebar.classList.remove("hidden");
  }

  // Phone-first sticky bottom tab bar (visible <= 860px on Hub & CRM; hidden on desktop!)
  const showBottomBar = isLoggedIn && !isPublicPage;
  document.body.classList.toggle("has-bottom-bar", showBottomBar);
  let barEl = document.getElementById("aceMobBottomBar");
  if (!barEl) {
    barEl = document.createElement("nav");
    barEl.id = "aceMobBottomBar";
    barEl.className = "mob-bottom-bar";
    document.body.appendChild(barEl);
  }
  if (!showBottomBar) {
    barEl.innerHTML = "";
    barEl.style.display = "none";
  } else {
    barEl.style.display = "";
    const canFin = ["fin", "president", "p_fin", "admin"].includes(state.role);
    const SVG_ICONS = {
      home: `<svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>`,
      cal: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
      pay: `<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>`,
      rules: `<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>`,
      profile: `<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6"/></svg>`,
      ops: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
      attend: `<svg viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
      people: `<svg viewBox="0 0 24 24"><circle cx="9" cy="7" r="3.5"/><path d="M2 20c1-3.5 4-5.5 7-5.5s6 2 7 5.5"/><circle cx="17" cy="8" r="2.5"/><path d="M18 14.5c2 .5 3.5 2 4 4.5"/></svg>`,
      finance: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c0-1.1-1.1-2-2.5-2s-2.5.9-2.5 2 1.1 2 2.5 2 2.5.9 2.5 2-1.1 2-2.5 2-2.5-.9-2.5-2M12 6v12"/></svg>`,
      locker: `<svg viewBox="0 0 24 24"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3.3 7.2L12 12l8.7-4.8M12 22V12"/></svg>`,
      stunts: `<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.5"/><path d="M5 10l7 2 7-2M12 12v9M8 21l4-4 4 4"/></svg>`,
      more: `<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`
    };
    const items = inHub
      ? [
          { id: "member_dash", icon: SVG_ICONS.home, label: "Home" },
          { id: "member_cal", icon: SVG_ICONS.cal, label: "Schedule" },
          { id: "member_pay", icon: SVG_ICONS.pay, label: "Pay" },
          { id: "member_rules", icon: SVG_ICONS.rules, label: "Rules" },
          { id: "member_profile", icon: SVG_ICONS.profile, label: "Profile" }
        ]
      : isCoach
      ? [
          { id: "crm_coach", icon: SVG_ICONS.people, label: "名單 Roster" },
          { id: "crm_coach_stunts", icon: SVG_ICONS.stunts, label: "分組 Stunts" },
          { id: "crm_coach_cal", icon: SVG_ICONS.cal, label: "時間表" },
          { id: "crm_coach_profile", icon: SVG_ICONS.profile, label: "設定 Profile" }
        ]
      : [
          { id: "crm_dash", icon: SVG_ICONS.ops, label: "Ops" },
          { id: "crm_attendance", icon: SVG_ICONS.attend, label: "Attend" },
          { id: "crm_people", icon: SVG_ICONS.people, label: "People" },
          canFin ? { id: "crm_finance", icon: SVG_ICONS.finance, label: "Finance" } : { id: "crm_shop_orders", icon: SVG_ICONS.locker, label: "Locker" },
          { id: "_more", icon: SVG_ICONS.more, label: "More" }
        ];
    barEl.style.gridTemplateColumns = `repeat(${items.length}, 1fr)`;
    barEl.innerHTML = items.map(it =>
      it.id === "_more"
        ? `<button class="mob-bt-btn" onclick="toggleMobDrawer(true)"><span class="mob-bt-icon">${it.icon}</span><span>${it.label}</span></button>`
        : `<button class="mob-bt-btn ${state.tab === it.id ? "active" : ""}" onclick="setTab('${it.id}')"><span class="mob-bt-icon">${it.icon}</span><span>${it.label}</span></button>`
    ).join("");
  }
}

function render() {
  const isPublicPage = state.tab.startsWith("public_") || state.tab === "login";
  const isHubPage = state.tab.startsWith("member_");
  const isLightPubPage = ["public_news", "public_news_article", "public_store", "public_partners", "public_contact"].includes(state.tab);
  document.body.classList.toggle("is-public", isPublicPage);
  document.body.classList.toggle("is-light-pub", isLightPubPage);
  document.body.classList.toggle("is-hub", isHubPage);
  document.body.classList.toggle("is-crm", !isPublicPage && !isHubPage);
  const TAB_TITLES = {
    public_home: "HKU Cheerleading Society (港大競技啦啦隊學會)",
    public_team: "Our Team & Leadership | HKU Cheer",
    public_news: "Latest News & Journal | HKU Cheer",
    public_history: "Our History (2023–2026) | HKU Cheer",
    public_store: "HKU Cheer Store & Merch",
    public_partners: "Partner with HKU Cheer | Showcases & Collabs",
    public_contact: "Contact Us & Feedback | HKU Cheer",
    public_signup: "Join HKU Cheer | Intakes & Beginner Classes",
    login: "Member & ExCo Login | HKU Cheer",
    member_dash: "Teammate Hub | HKU Cheer",
    member_cal: "Schedule & Sensing | HKU Cheer Hub",
    member_pay: "Easy Pay & Receipts | HKU Cheer Hub",
    member_rules: "Rules & T&C | HKU Cheer Hub",
    member_shop: "Member Store | HKU Cheer Hub",
    member_profile: "Profile & Password | HKU Cheer Hub",
    crm_dash: "ExCo Ops Dashboard | HKU Cheer CRM",
    crm_attendance: "Attendance | HKU Cheer CRM",
    crm_comp: "Competition EOI & Missing Chaser | HKU Cheer CRM",
    crm_finance: "Finance & Ledger | HKU Cheer CRM",
    crm_growth: "Growth & CS Funnel | HKU Cheer CRM",
    crm_people: "People & Teammates | HKU Cheer CRM",
    crm_ccso: "CCSO & Governance | HKU Cheer CRM",
    crm_media: "Photo & Media Database | HKU Cheer CRM",
    crm_coach: "教練名單 Coach Roster | HKU Cheer",
    crm_coach_stunts: "托舉分組 Stunt Groups | HKU Cheer",
    crm_coach_cal: "訓練時間表 Coach Schedule | HKU Cheer",
    crm_dev: "Webmaster Dev Hub (GI) | HKU Cheer"
  };
  if (state.tab !== "public_news_article" && TAB_TITLES[state.tab]) {
    document.title = TAB_TITLES[state.tab];
  }
  renderChrome();
  const app = document.getElementById("app");
  const views = {
    public_home: viewPublicHome,
    public_news: viewPublicNews,
    public_news_article: viewPublicNewsArticle,
    public_store: viewPublicStore,
    public_history: viewPublicHistory,
    public_team: viewPublicTeam,
    public_partners: viewPublicPartners,
    public_contact: viewPublicContact,
    public_signup: viewPublicSignup,
    login: viewLogin,
    member_dash: viewMemberDash,
    member_rules: viewMemberRules,
    member_cal: viewMemberCal,
    member_pay: viewMemberPay,
    member_shop: viewMemberShop,
    member_media: viewMemberMedia,
    member_profile: viewMemberProfile,
    crm_dash: viewCrmDash,
    crm_people: viewCrmPeople,
    crm_ddl: viewCrmDdl,
    crm_roles: viewCrmRoles,
    crm_growth: viewCrmGrowth,
    crm_public_cms: viewCrmPublicCms,
    crm_media: viewCrmMedia,
    crm_qa: viewCrmQa,
    crm_broadcast: viewCrmBroadcast,
    crm_finance: viewCrmFinance,
    crm_bookings: viewCrmBookings,
    crm_attendance: viewCrmAttendance,
    crm_comp: viewCrmComp,
    crm_shop_orders: viewCrmShopOrders,
    crm_coach: viewCrmCoach,
    crm_coach_stunts: viewCrmCoachStunts,
    crm_coach_cal: viewCrmCoachCal,
    crm_coach_profile: viewCrmCoachProfile,
    crm_dev: viewCrmDev,
    crm_ccso: viewCrmCcso,
    crm_audit: viewCrmAudit
  };
  // Strict Route-Level Role Guards (v42 QA Fix: enforce PDPO & RBAC even on direct URL!)
  const isExcoRole = ["exco", "fin", "president", "p_fin", "admin"].includes(state.role);
  const isFinOrP = ["fin", "president", "p_fin", "admin"].includes(state.role);
  const isPOrAdmin = ["president", "p_fin", "admin"].includes(state.role);
  const isCoachOrAdmin = ["coach", "admin"].includes(state.role);
  const tab = state.tab;
  const blocked =
    (tab.startsWith("crm_coach") && !isCoachOrAdmin) ||
    (tab === "crm_roles" && !isPOrAdmin) ||
    (tab === "crm_finance" && !isFinOrP) ||
    (tab === "crm_dev" && state.role !== "admin") ||
    (tab.startsWith("crm_") && !tab.startsWith("crm_coach") && !isExcoRole);

  if (blocked) {
    app.innerHTML = `
      <div class="card" style="max-width:540px;margin:32px auto;border:1px solid #ef4444">
        <span class="pill pill-red">Restricted · PDPO Role Lock</span>
        <h2 style="margin:10px 0 6px">Access Restricted</h2>
        <p class="muted" style="line-height:1.6">Your current role (<strong>${state.role || "visitor"}</strong>) does not have permission to open <code>${tab}</code>. Sensitive records (Height/Weight, Medical, HKID, Finance, and Governance) are locked by role.</p>
        <div class="row-actions" style="margin-top:14px">
          <button class="btn btn-primary btn-sm" onclick="setTab('${isCoachOrAdmin ? "crm_coach" : isExcoRole ? "crm_dash" : "member_dash"}')">← Return to Your Dashboard</button>
          <button class="btn btn-sm" onclick="setTab('login')">Switch Account</button>
        </div>
      </div>`;
    return;
  }
  app.innerHTML = (views[state.tab] || viewPublicHome)();
}

function viewPublicHome() {
  return `
    <section class="hc-hero-stage has-video" id="hcHeroStage">
      <div class="hc-hero-sticky">
        <div class="hc-hero-bg"></div>
        <video class="hc-hero-video" autoplay muted playsinline webkit-playsinline preload="auto" onended="handleHeroVideoEnded(this)" onerror="handleHeroVideoFallback(this)">
          <source src="/media/2026_hk_champs/hkucheer_hero_intro_6s.mp4" type="video/mp4" />
        </video>
        <div class="hc-hero-scrim"></div>
        <div class="hc-scroll-cue" aria-hidden="true">Scroll ↓</div>

        <div class="hc-hero-content">
          <div class="hc-hero-grid">
            <div class="hc-hero-left">
              <div class="hc-hero-line"></div>
              <h1>HKU CHEER</h1>
              <div class="hc-hero-serif">The University of Hong Kong</div>
              <div class="hc-hero-details">
                <p>Competitive coed stunting, pyramids, and championship routines (港大競技啦啦隊學會). Train with us from day one — no experience needed.</p>
                <div class="row-actions" style="margin-top:20px">
                  <button class="btn btn-primary" style="border-radius:4px;padding:12px 24px" onclick="trackSiteEvent('cta','hero_join');setTab('public_signup')">Join HKU Cheer</button>
                  <button class="btn btn-dark" style="border-radius:4px;padding:12px 22px;border:1px solid rgba(255,255,255,0.35)" onclick="trackSiteEvent('cta','hero_login');setTab('login')">Member Login</button>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:14px;font-size:12px;letter-spacing:0.03em">
                  <a href="/partners/" onclick="trackSiteEvent('cta','hero_jump_partners');setTab('public_partners');return false" style="color:rgba(255,255,255,0.76);text-decoration:none;border-bottom:1px solid rgba(255,255,255,0.28);padding-bottom:2px">Book a Showcase / Partner →</a>
                  <a href="/history/" onclick="trackSiteEvent('cta','hero_jump_history');setTab('public_history');return false" style="color:rgba(255,255,255,0.76);text-decoration:none;border-bottom:1px solid rgba(255,255,255,0.28);padding-bottom:2px">History &amp; 5 Trophies →</a>
                  <a href="/team/" onclick="trackSiteEvent('cta','hero_jump_team');setTab('public_team');return false" style="color:rgba(255,255,255,0.76);text-decoration:none;border-bottom:1px solid rgba(255,255,255,0.28);padding-bottom:2px">Meet Our Team →</a>
                </div>
              </div>
            </div>
            <div class="hc-hero-card">
              <div class="hc-hero-card-eyebrow">Winter Intake Open (Dec – Jan)</div>
              <h3>Start With Zero Experience</h3>
              <p>3 intakes a year: <strong>Orientation (Aug–Sep)</strong>, <strong>Winter (Dec–Jan)</strong> &amp; <strong>Summer (Apr–Jul)</strong>. We train Thu &amp; Sun — generally 1–2×/week depending on season &amp; experience, with exam-period adjustments.</p>
              <div style="border-top:1px solid #e4e4e7;margin:14px 0;padding-top:12px;font-size:12.5px;color:#52525b">
                <strong>Annual Membership:</strong> HK$100/yr (HK$70 O-Peak)<br/>
                <strong>Training Fee:</strong> Billed every 2 months (announced per cycle)
              </div>
              <button class="btn btn-primary" style="width:100%;border-radius:4px" onclick="setTab('public_signup')">Register for Winter Intake</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="v4-marquee" onclick="setTab('public_signup')" style="cursor:pointer;background:#111116;border-top:1px solid rgba(220,38,38,0.45);border-bottom:1px solid rgba(220,38,38,0.45)" title="Join Winter Intake">
      <div class="v4-marquee-track">
        ${[
          "WINTER INTAKE OPEN (DEC–JAN)",
          "ACTIVELY RECRUITING COED BASES & BOYS",
          "ZERO EXPERIENCE NEEDED",
          "KEEP THE FAITH, BE THE ACE",
          "HKU CHEERLEADING SOCIETY · 港大競技啦啦隊學會",
          "WINTER INTAKE OPEN (DEC–JAN)",
          "ACTIVELY RECRUITING COED BASES & BOYS",
          "ZERO EXPERIENCE NEEDED",
          "KEEP THE FAITH, BE THE ACE",
          "HKU CHEERLEADING SOCIETY · 港大競技啦啦隊學會"
        ].map(t => `<span class="v4-marquee-item">${t}<span class="v4-marquee-dot">✦</span></span>`).join("")}
      </div>
    </div>

    <section class="hc-checker-wrap">
      <div class="hc-checker-head">
        <h2>HOW YOU GROW WITH US</h2>
        <div class="hc-serif-sub">From your very first stunt to Hong Kong championship mats.</div>
      </div>

      <div class="hc-checker">
        <div class="hc-checker-row">
          <div class="hc-checker-img"><img src="media/2025_regday/regday_2025_booth.jpg" alt="HKU Cheer Beginner Class &amp; Recruitment" style="object-position:50% 62%" /></div>
          <div class="hc-checker-card">
            <div class="hc-checker-tag"><span>01</span> CLASS</div>
            <h3>Everyone starts here.</h3>
            <p>Learn foundational coed stunting, spotting safety, and technique on Thursday nights. Zero gymnastics or cheer background needed — just bring energy and indoor shoes.</p>
            <button class="hc-btn-outline" onclick="setTab('public_signup')">Join Beginner Class</button>
          </div>
        </div>

        <div class="hc-checker-row reverse">
          <div class="hc-checker-card">
            <div class="hc-checker-tag"><span>02</span> TEAM</div>
            <h3>Build height &amp; showcase routines.</h3>
            <p>For members who have built solid safety fundamentals and are invited to step up into higher-level stunts, pyramids, and live campus or brand showcases.</p>
            <button class="hc-btn-outline" onclick="setTab('public_partners')">See Past Showcases</button>
          </div>
          <div class="hc-checker-img"><img src="media/2025_debut_comp/comp_2025_outdoor_ending_pyramid.jpg" alt="HKU Cheer Team Pyramid" style="object-position:50% 58%" /></div>
        </div>

        <div class="hc-checker-row">
          <div class="hc-checker-img"><img src="toss.jpg" alt="HKU Cheer Competition Squad" style="object-position:50% 32%" /></div>
          <div class="hc-checker-card">
            <div class="hc-checker-tag"><span>03</span> COMPETITION SQUAD</div>
            <h3>Represent HKU on the podium.</h3>
            <p>Members who submit an Expression of Interest and are selected by coaches to train full routines and compete at Hong Kong championships.</p>
            <button class="hc-btn-outline" onclick="setTab('public_history')">View Competition History</button>
          </div>
        </div>
      </div>
    </section>

    <section class="hc-watermark-wall">
      <div class="hc-watermark-bg" aria-hidden="true">
        HKU CHEER &nbsp; 港大競啦 &nbsp; 2025 DEBUT 2×🥈 &nbsp; 2026 HK CHAMPS 🥉 &nbsp; SAI KUNG 🥈 &nbsp; GIN LEE &nbsp; TEAMHKU EIM &nbsp; CEDARS × STARBUCKS &nbsp; HKU CHEERLEADING SOCIETY &nbsp; 港大競技啦啦隊學會 &nbsp; KEEP THE FAITH BE THE ACE
      </div>
      <div class="hc-watermark-fg">
        <h2>GOT BIG GOALS?</h2>
        <p class="hc-serif-sub" style="color:#d4d4d8;margin-bottom:22px">Coed stunts, overseas training, and 5 Hong Kong competition trophies since 2023.</p>
        <div class="row-actions" style="justify-content:center;gap:12px;flex-wrap:wrap">
          <button class="btn" style="background:#ffffff;color:#0a0a0d;border:none;border-radius:4px;padding:12px 24px;font-weight:800" onclick="trackSiteEvent('cta','wall_join');setTab('public_signup')">JOIN HKU CHEER</button>
          <button class="btn" style="background:transparent;color:#ffffff;border:1px solid rgba(255,255,255,0.45);border-radius:4px;padding:12px 22px;font-weight:700" onclick="trackSiteEvent('cta','wall_showcase');setTab('public_partners')">BOOK A SHOWCASE</button>
        </div>
      </div>
    </section>

    <div class="ace-public-wrap">
      <section style="margin-bottom:52px">
        <div class="ace-editorial-head" style="margin-bottom:24px">
          <h2>VIBES, COMMITMENT &amp; COMMUNITY</h2>
        </div>
        <div class="hc-vibe-grid">
          <div class="hc-vibe-item">
            <h3>Is it super chur?</h3>
            <p>Not unless you want it to be! We typically train <strong>Thursdays &amp; Sundays</strong> (generally 1–2×/week depending on season and experience, max 3×/week pre-comp), and <strong>intensity adjusts during HKU exam periods</strong> so you can focus on finals.</p>
          </div>
          <div class="hc-vibe-item">
            <h3>Socials &amp; squad family</h3>
            <p>More than just training — O-Day beach games, Superpass dinners, Joint HKU–HKUST boat parties, post-practice suppers, and teammates who literally have your back.</p>
          </div>
          <div class="hc-vibe-item">
            <h3>Guys &amp; complete beginners?</h3>
            <p>Yes! Strong boy bases are our #1 recruiting position, and most of our squad started with zero cheer or gymnastics background. Come try a class and see what you can lift.</p>
          </div>
        </div>
      </section>

      <section>
        <div class="ace-editorial-head">
          <h2>HKU CHEER IN ACTION</h2>
          <button class="btn btn-primary btn-sm" style="border-radius:4px" onclick="setTab('public_signup')">Join Winter Intake</button>
        </div>
        <div class="ace-mosaic">
          ${HOME_STORIES.slice(0, 5).map((g, idx) => `
            <div class="ace-mosaic-item ${idx === 0 ? "featured" : ""}" onclick="openStoryModal(${idx})">
              <img src="${g.img}" alt="${g.title}" />
              <div class="ace-mosaic-cap">${g.title}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <section style="margin-top:48px;padding:24px 0;border-top:1px solid rgba(255,255,255,0.10);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:18px">
        <div>
          <div style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#a1a1aa;margin-bottom:4px">Showcases &amp; Collaborations</div>
          <p style="margin:0;font-size:14px;color:#d4d4d8">Open to HKU campus events, media features, and brand collaborations.</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;font-size:13px;font-weight:600">
          <a href="/partners/" onclick="trackSiteEvent('cta','bottom_partner_collab');setTab('public_partners');return false" style="color:#f4f4f6;text-decoration:none;border-bottom:1px solid rgba(255,255,255,0.32);padding-bottom:2px">Partners &amp; Showcases →</a>
          <a href="/history/" onclick="trackSiteEvent('cta','bottom_history');setTab('public_history');return false" style="color:#a1a1aa;text-decoration:none">Our History →</a>
          <a href="/team/" onclick="trackSiteEvent('cta','bottom_team');setTab('public_team');return false" style="color:#a1a1aa;text-decoration:none">Our Team →</a>
        </div>
      </section>
    </div>
  `;
}

const HOME_STORIES = [
  { img: "media/2024_commercial_radio/radio_2024_small_group_toss.jpg", title: "Commercial Radio (商台) Showcase", date: "Nov 2024", story: "HKU Cheer small-group stunt showcase performed live on stage for Commercial Radio (商台 廣東歌關注組) — alongside our full-group stage performance with Gin Lee." },
  { img: "media/2025_sai_kung_comp/saikung_2025_kick_full_toss.jpg", title: "2025 Sai Kung Kick Full Toss", date: "2025", story: "High-flying kick full basket toss from our 2025 Sai Kung District competition performance." },
  { img: "media/2025_debut_comp/comp_2025_ending_pose_pyramid.jpg", title: "2025 Debut Competition Ending Pose", date: "Mar 2025", story: "Outdoor ending pose pyramid with medals from our 2025 debut competition — winning two 1st Runner-Up trophies (🥈🥈) and 4th Place." },
  { img: "media/2024_merrier_together/merrier_together_2024_podium_toss.jpg", title: "MERRIER TOGETHER (CEDARS × Starbucks)", date: "Nov 2024", story: "CEDARS × Starbucks 'MERRIER TOGETHER' live showcase right outside SU Canteen at Haking Wong Podium." },
  { img: "media/2025_oday/oday_2025_exco_beach.jpg", title: "2025 O-Day ExCo & Socials", date: "Aug 2025", story: "O-Day 2025 at Discovery Bay, Joint HKU–HKUST Boat Parties, and Superpass Dinners — cheer is family." },
  { img: "media/2025_pocari_sweat/pocari_2025_water_your_day_poster.jpg", title: "Pocari Sweat × HKU Cheer (2025 O-Day)", date: "Aug 2025", story: "'WATER YOUR DAY' — Pocari Sweat × HKU Cheerleading Society brand collaboration at 2025 O-Day." },
  { img: "media/2024_commercial_radio/radio_2024_gin_lee_full.jpg", title: "Commercial Radio × Gin Lee Showcase", date: "Nov 2024", story: "Full-group stage showcase performing alongside Gin Lee for Commercial Radio (商台 廣東歌關注組)!" }
];

window.openStoryModal = (idx) => {
  const g = HOME_STORIES[idx];
  if (!g) return;
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <span class="pill pill-red">HKU Cheer Story · ${g.date}</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <img src="${g.img}" alt="${g.title}" style="width:100%;max-height:260px;object-fit:cover;border-radius:10px;margin-bottom:12px" />
    <h2 style="margin:0 0 8px">${g.title}</h2>
    <p class="muted" style="line-height:1.6">${g.story}</p>
    <div class="row-actions" style="margin-top:14px">
      <a class="btn btn-primary btn-sm" href="https://www.instagram.com/hkucheerleading/" target="_blank" rel="noopener" style="text-decoration:none">See More on @hkucheerleading ↗</a>
      <button class="btn btn-sm" onclick="closeModal();setTab('public_signup')">Join Us</button>
    </div>
  `);
};

window._newsFilter = "All";
window.openNewsArticleModal = (idxOrSlug) => {
  const list = state.db.publicNews || [];
  const n = typeof idxOrSlug === "number"
    ? list[idxOrSlug]
    : list.find(x => x.slug === idxOrSlug || x.id === idxOrSlug);
  if (!n) return;
  const slug = n.slug || n.id.toLowerCase();
  state.newsSlug = slug;
  state.tab = "public_news_article";
  const path = `/news/${slug}/`;
  if (history.pushState && location.pathname !== path) {
    history.pushState({ tab: "public_news_article", newsSlug: slug }, "", path);
  }
  document.title = `${n.title} | HKU Cheer News`;
  window.scrollTo({ top: 0, behavior: "instant" });
  render();
};

window._lbState = null;
window.openCleanLightbox = (items, idx) => {
  if (!items || !items.length) return;
  const i = ((idx % items.length) + items.length) % items.length;
  window._lbState = { items, idx: i };
  let el = document.getElementById("hcLightbox");
  if (!el) {
    el = document.createElement("div");
    el.id = "hcLightbox";
    el.className = "hc-lb-backdrop";
    el.onclick = (e) => { if (e.target === el) closeCleanLightbox(); };
    document.body.appendChild(el);
  }
  const cur = items[i];
  const multi = items.length > 1;
  el.innerHTML = `
    <button class="hc-lb-close" aria-label="Close" onclick="closeCleanLightbox()">✕</button>
    ${multi ? `<div class="hc-lb-count">${i + 1} / ${items.length}</div>` : ""}
    ${multi ? `<button class="hc-lb-nav hc-lb-prev" aria-label="Previous photo" onclick="stepCleanLightbox(-1)">‹</button>` : ""}
    <div class="hc-lb-stage" onclick="event.stopPropagation()">
      <img src="${cur.src}" alt="${(cur.cap || '').replace(/"/g, '&quot;')}" class="hc-lb-img" />
      ${cur.cap ? `<div class="hc-lb-cap">${cur.cap}</div>` : ""}
    </div>
    ${multi ? `<button class="hc-lb-nav hc-lb-next" aria-label="Next photo" onclick="stepCleanLightbox(1)">›</button>` : ""}
  `;
  el.classList.add("is-open");
  document.body.style.overflow = "hidden";
};
window.stepCleanLightbox = (dir) => {
  if (!window._lbState) return;
  openCleanLightbox(window._lbState.items, window._lbState.idx + dir);
};
window.closeCleanLightbox = () => {
  const el = document.getElementById("hcLightbox");
  if (el) el.classList.remove("is-open");
  document.body.style.overflow = "";
  window._lbState = null;
};
if (!window._lbKeyBound) {
  window._lbKeyBound = true;
  window.addEventListener("keydown", (e) => {
    if (!window._lbState) return;
    if (e.key === "Escape") closeCleanLightbox();
    else if (e.key === "ArrowRight") stepCleanLightbox(1);
    else if (e.key === "ArrowLeft") stepCleanLightbox(-1);
  });
}

window.openNewsGalleryLightbox = (slug, idx) => {
  const list = state.db.publicNews || [];
  const n = list.find(x => x.slug === slug) || list[0];
  if (!n || !n.gallery || !n.gallery.length) return;
  openCleanLightbox(n.gallery, idx);
};

window.scrollNewsCarousel = (dir) => {
  const track = document.getElementById("newsIgTrack");
  if (!track) return;
  const step = Math.max(260, track.clientWidth * 0.72);
  if (dir > 0 && track.scrollLeft + track.clientWidth >= track.scrollWidth - 12) {
    track.scrollTo({ left: 0, behavior: "smooth" });
  } else {
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  }
};

function viewPublicNewsArticle() {
  const list = state.db.publicNews || [];
  const n = list.find(x => x.slug === state.newsSlug) || list[0];
  if (!n) return viewPublicNews();
  const others = list.filter(x => x.id !== n.id).slice(0, 3);
  const paras = n.paragraphs && n.paragraphs.length ? n.paragraphs : [n.body];
  const facts = n.facts || [];
  const highlights = n.highlights || [];
  const gallery = n.gallery || [];
  const slug = n.slug || n.id.toLowerCase();
  const shareUrl = `${location.origin}/news/${slug}/`;
  return `
    <div class="v10-paper-wrap" style="max-width:920px">
      <div class="row-actions" style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-bottom:16px;border-bottom:1px solid rgba(255,255,255,0.12);margin-bottom:28px">
        <button class="btn btn-sm v10-ink-btn" onclick="setTab('public_news')">← All News</button>
        <div class="row-actions" style="gap:8px">
          <button class="btn btn-sm v10-ink-btn" onclick="navigator.clipboard?.writeText('${shareUrl}');toast('Copied link: ${shareUrl}')">Copy Article Link</button>
          <a class="btn btn-sm v10-ink-btn" href="https://www.instagram.com/hkucheerleading/" target="_blank" rel="noopener" style="text-decoration:none">@hkucheerleading ↗</a>
        </div>
      </div>

      <article>
        <div class="v10-story-meta">${n.tag} &nbsp;/&nbsp; ${n.date}${n.readTime ? ` &nbsp;/&nbsp; ${n.readTime}` : ""}${gallery.length ? ` &nbsp;/&nbsp; ${gallery.length} Photos` : ""}</div>
        <h1 class="v10-lead-headline" style="font-size:clamp(30px,4.4vw,48px);margin-bottom:22px">${n.title}</h1>
        <div class="v10-lead-photo" style="aspect-ratio:16/9;margin-bottom:24px;cursor:${gallery.length ? 'pointer' : 'default'}" ${gallery.length ? `onclick="openNewsGalleryLightbox('${slug}', 0)"` : ""}>
          <img src="${n.img || 'media/2025_regday/regday_2025_booth.jpg'}" alt="${n.title}" style="object-position:50% 24%" />
        </div>

        ${facts.length ? `
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:16px;padding:16px 0;margin-bottom:26px;border-top:1px solid rgba(255,255,255,0.14);border-bottom:1px solid rgba(255,255,255,0.14)">
            ${facts.map(f => `
              <div>
                <div style="font-size:10.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#fca5a5;margin-bottom:4px">${f.k}</div>
                <div style="font-size:13.5px;color:#f4f4f6;line-height:1.45">${f.v}</div>
              </div>
            `).join("")}
          </div>
        ` : ""}

        <div style="max-width:68ch;font-size:16px;line-height:1.82;color:#d4d4d8">
          ${paras.map(p => `<p style="margin:0 0 18px">${p}</p>`).join("")}
        </div>

        ${highlights.length ? `
          <div style="max-width:68ch;margin:26px 0 32px;padding-left:18px;border-left:2px solid #dc2626">
            <div style="font-size:11px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#fca5a5;margin-bottom:10px">Event Highlights</div>
            <ul style="margin:0;padding-left:16px;color:#e4e4e7;font-size:14.5px;line-height:1.72">
              ${highlights.map(h => `<li style="margin-bottom:6px">${h}</li>`).join("")}
            </ul>
          </div>
        ` : ""}

        ${gallery.length > 1 ? `
          <section class="hc-news-carousel-sec">
            <div class="hc-news-carousel-head">
              <div>
                <div class="v10-col-label" style="margin:0">Photo Reel · ${gallery.length} Shots</div>
                <span style="font-size:12px;color:#a1a1aa">Swipe 4:5 frames or tap any photo to expand</span>
              </div>
              <div class="hc-news-carousel-arrows">
                <button type="button" class="hc-car-btn" aria-label="Scroll left" onclick="scrollNewsCarousel(-1)">‹</button>
                <button type="button" class="hc-car-btn" aria-label="Scroll right" onclick="scrollNewsCarousel(1)">›</button>
              </div>
            </div>
            <div class="hc-ig-45-track" id="newsIgTrack">
              ${gallery.map((g, gi) => (gi === 0 && g.src === n.img) ? "" : `
                <figure class="hc-ig-45-card" onclick="openNewsGalleryLightbox('${slug}', ${gi})">
                  <div class="hc-ig-45-frame">
                    <img src="${g.src}" alt="${g.cap || n.title}" loading="lazy" />
                    <span class="hc-ig-45-idx">${gi + 1}/${gallery.length}</span>
                  </div>
                  ${g.cap ? `<figcaption class="hc-ig-45-cap">${g.cap}</figcaption>` : ""}
                </figure>
              `).join("")}
            </div>
          </section>
        ` : ""}

        <div class="row-actions" style="gap:10px;margin-top:32px;padding-top:22px;border-top:1px solid rgba(255,255,255,0.12)">
          <button class="btn btn-primary btn-sm" onclick="setTab('public_signup')">Join HKU Cheer</button>
          <button class="btn btn-sm v10-ink-btn" onclick="setTab('public_history')">Explore Our History</button>
        </div>
      </article>

      ${others.length ? `
        <section style="margin-top:52px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.18)">
          <div class="v10-col-label">More Dispatches</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px">
            ${others.map(o => `
              <article class="v10-index-item" style="border-bottom:none;padding:0" onclick="openNewsArticleModal('${o.slug}')">
                <div class="v10-story-meta">${o.date} &nbsp;/&nbsp; ${o.tag}</div>
                <h3 class="v10-index-title" style="font-size:17px">${o.title}</h3>
                <p class="v10-index-excerpt">${o.body}</p>
              </article>
            `).join("")}
          </div>
        </section>
      ` : ""}
    </div>
  `;
}

function viewPublicNews() {
  const tags = ["All", ...Array.from(new Set(state.db.publicNews.map(n => n.tag)))];
  const f = window._newsFilter || "All";
  const list = state.db.publicNews.map((n, idx) => ({ ...n, origIdx: idx })).filter(n => f === "All" || n.tag === f);
  const [lead, ...rest] = list;
  return `
    <div class="v10-paper-wrap">
      <header class="v10-masthead">
        <div>
          <h1 class="v10-mast-title">The HKU Cheer Journal</h1>
          <p class="v10-mast-sub">Showcases, championship recaps, and squad dispatches from @hkucheerleading.</p>
        </div>
        <a class="btn btn-sm v10-ink-btn" href="https://www.instagram.com/hkucheerleading/" target="_blank" rel="noopener" style="text-decoration:none">Follow on Instagram</a>
      </header>

      <nav class="v10-paper-tabs" aria-label="Filter stories">
        ${tags.map(t => `<button class="v10-ptab ${f === t ? 'active' : ''}" onclick="window._newsFilter='${t}';render()">${t}</button>`).join("")}
      </nav>

      ${lead ? `
        <section class="v10-frontpage">
          <article class="v10-lead-story" onclick="openNewsArticleModal('${lead.slug || lead.origIdx}')">
            <div class="v10-lead-photo">
              <img src="${lead.img || 'media/2025_regday/regday_2025_booth.jpg'}" alt="${lead.title}" />
            </div>
            <div class="v10-story-meta">${lead.tag} &nbsp;/&nbsp; ${lead.date}</div>
            <h2 class="v10-lead-headline">${lead.title}</h2>
            <p class="v10-lead-deck">${lead.body}</p>
            <div class="row-actions" style="gap:10px;margin-top:16px">
              <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();openNewsArticleModal('${lead.slug || lead.origIdx}')">Read full story</button>
              <button class="btn btn-sm v10-ink-btn" onclick="event.stopPropagation();setTab('public_signup')">Join HKU Cheer</button>
            </div>
          </article>

          <aside class="v10-index-col">
            <div class="v10-col-label">Recent Dispatches</div>
            ${rest.length ? rest.map(n => `
              <article class="v10-index-item" onclick="openNewsArticleModal('${n.slug || n.origIdx}')">
                <div class="v10-story-meta">${n.date} &nbsp;/&nbsp; ${n.tag}</div>
                <h3 class="v10-index-title">${n.title}</h3>
                <p class="v10-index-excerpt">${n.body}</p>
              </article>
            `).join("") : `<p class="v10-index-excerpt">No other stories in this category yet.</p>`}
          </aside>
        </section>
      ` : ""}

      <section class="v10-contact-sheet">
        <div class="v10-sheet-head">
          <h2>From @hkucheerleading</h2>
          <a href="https://www.instagram.com/hkucheerleading/" target="_blank" rel="noopener">View Instagram</a>
        </div>
        <div class="v10-ig-grid">
          ${state.db.igPosts.slice(0, 4).map(p => `
            <a href="${p.url}" target="_blank" rel="noopener" class="v10-ig-tile">
              <div class="v10-ig-photo"><img src="${p.img}" alt="${p.tag}" /></div>
              <div class="v10-ig-date">${p.date}</div>
              <div class="v10-ig-cap">${p.caption}</div>
            </a>
          `).join("")}
        </div>
      </section>
    </div>
  `;
}

window.stepShopSlide = (e, trackId, dir) => {
  e.stopPropagation();
  const track = document.getElementById(trackId);
  if (!track) return;
  const w = track.clientWidth || 1;
  const realCount = Number(track.dataset.count) || track.children.length;
  if (realCount < 2) return;
  const cur = Math.round(track.scrollLeft / w);
  if (dir > 0) {
    if (cur >= realCount - 1) {
      track.scrollTo({ left: realCount * w, behavior: "smooth" });
      clearTimeout(track._loopT);
      track._loopT = setTimeout(() => {
        track.scrollTo({ left: 0, behavior: "instant" });
        syncShopDots(track);
      }, 380);
    } else {
      track.scrollTo({ left: (cur + 1) * w, behavior: "smooth" });
    }
  } else {
    if (cur <= 0) {
      track.scrollTo({ left: realCount * w, behavior: "instant" });
      requestAnimationFrame(() => track.scrollTo({ left: (realCount - 1) * w, behavior: "smooth" }));
    } else {
      track.scrollTo({ left: (cur - 1) * w, behavior: "smooth" });
    }
  }
};
window.jumpShopSlide = (e, trackId, idx) => {
  e.stopPropagation();
  const track = document.getElementById(trackId);
  if (!track) return;
  track.scrollTo({ left: idx * (track.clientWidth || 1), behavior: "smooth" });
};
window.syncShopDots = (track) => {
  const w = track.clientWidth || 1;
  const realCount = Number(track.dataset.count) || track.children.length;
  const rawIdx = Math.round(track.scrollLeft / w);
  const idx = rawIdx >= realCount ? 0 : rawIdx;
  const wrap = track.parentElement;
  if (!wrap) return;
  wrap.querySelectorAll(".v11-dot").forEach((d, i) => d.classList.toggle("active", i === idx));
  const lbl = wrap.querySelector(".v11-slide-lbl");
  const curSlide = track.children[idx];
  if (lbl && curSlide) lbl.textContent = curSlide.dataset.label || "";
};
function renderShopPhotoReel(trackId, slides, flagHtml) {
  const list = (slides && slides.length) ? slides : [{ src: "ace_kit_squad.jpg", label: "Product" }];
  const withLoop = list.length > 1 ? [...list, { ...list[0], isClone: true }] : list;
  return `
    <div class="v10-drop-photo v11-reel-wrap">
      <div class="v11-reel-track" id="${trackId}" data-count="${list.length}" onscroll="syncShopDots(this)">
        ${withLoop.map(s => `<div class="v11-reel-slide" data-label="${s.label || ''}"><img src="${s.src}" alt="${s.label || 'HKU Cheer Merch'}" loading="lazy" /></div>`).join("")}
      </div>
      ${flagHtml || ""}
      ${list.length > 1 ? `
        <button type="button" class="v11-reel-arrow prev" aria-label="Previous photo" onclick="stepShopSlide(event,'${trackId}',-1)">‹</button>
        <button type="button" class="v11-reel-arrow next" aria-label="Next photo" onclick="stepShopSlide(event,'${trackId}',1)">›</button>
        <div class="v11-reel-hud">
          <span class="v11-slide-lbl">${list[0].label || ""}</span>
          <div class="v11-reel-dots">
            ${list.map((_, i) => `<button type="button" class="v11-dot ${i === 0 ? 'active' : ''}" aria-label="Photo ${i + 1}" onclick="jumpShopSlide(event,'${trackId}',${i})"></button>`).join("")}
          </div>
        </div>
      ` : ""}
    </div>`;
}

window._storeFilter = "All";
function viewPublicStore() {
  if (state.role !== "public") {
    return `<div class="v10-paper-wrap">${viewMemberShop()}</div>`;
  }
  const sf = window._storeFilter || "All";
  const uniqueItems = [];
  state.db.shopItems.filter(i => !i.internalOnly && i.approvalStatus !== "pending_p").forEach(item => {
    if (!uniqueItems.some(x => x.name === item.name)) uniqueItems.push(item);
  });
  const showSticker = sf === "All" || sf === "Public";
  const filteredItems = sf === "Public" ? [] : sf === "All" ? uniqueItems : uniqueItems.filter(i => (i.tag || "").toLowerCase().includes(sf.toLowerCase()) || (sf === "Training" && !/comp|event/i.test(i.name)));

  return `
    <div class="v10-paper-wrap">
      <header class="v10-masthead">
        <div>
          <h1 class="v10-mast-title">HKU Cheer Store</h1>
          <p class="v10-mast-sub">Public merch open to everyone. Sign in for official training kits, bundles, and locker stock.</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="setTab('login')">Member Login</button>
      </header>

      <div class="v10-bundle-bar">
        <div>
          <strong>New Member Starter Bundle</strong> — Training Tee ($150) + Cheer Shorts ($180) for <strong style="color:#c81e1e">HK$300</strong> <span style="color:#78716c">(Save HK$30)</span>
        </div>
        <button class="btn btn-sm v10-ink-btn" onclick="setTab('login')">Unlock in Member Store</button>
      </div>

      <nav class="v10-paper-tabs" aria-label="Filter store">
        ${["All", "Public", "Training", "Uniform"].map(t => `<button class="v10-ptab ${sf === t ? 'active' : ''}" onclick="window._storeFilter='${t}';render()">${t === "All" ? "All Gear" : t === "Public" ? "Public Merch" : t === "Training" ? "Training Kits" : "Performance / Uniform"}</button>`).join("")}
      </nav>

      <div class="v10-drop-grid v12-balanced-grid" data-count="${(showSticker ? 1 : 0) + filteredItems.length}">
        ${showSticker ? `
        <article class="v10-drop-item" onclick="openGuestStickerOrderModal()">
          ${renderShopPhotoReel("pub-stk-reel", [
            { src: "media/2025_regday/regday_2025_booth.jpg", label: "Pack Preview" },
            { src: "media/2025_pocari_sweat/pocari_2025_water_your_day_poster.jpg", label: "On Squad" }
          ], `<span class="v10-drop-flag is-open">Order Online</span>`)}
          <div class="v10-drop-row">
            <h3>HKU Cheer Sticker Pack (4 Designs)</h3>
            <span class="v10-drop-price">HK$20</span>
          </div>
          <div class="v10-drop-note">Red Crown, HKU Cheer, Metal 港大競啦, Est. 2023</div>
        </article>` : ""}

        ${filteredItems.map((item, idx) => `
          <article class="v10-drop-item" onclick="setTab('login')">
            ${renderShopPhotoReel("pub-reel-" + idx, item.gallery || [{ src: item.img || "ace_kit_squad.jpg", label: "Product" }], `<span class="v10-drop-flag">Members Only</span>`)}
            <div class="v10-drop-row">
              <h3>${item.name}</h3>
              <span class="v10-drop-price is-muted">Login</span>
            </div>
            <div class="v10-drop-note">${item.tag}</div>
          </article>
        `).join("")}
      </div>
    </div>
  `;
}

window._histFilter = "All";
window.openGuestStickerOrderModal = () => {
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <span class="pill pill-red">PUBLIC STORE · GUEST ORDER</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <h2 style="margin:0 0 6px">HKU Cheer Sticker Pack (4 Designs)</h2>
    <p class="muted" style="font-size:13px;margin:0 0 12px">HK$20 per pack · Creates a proper invoice, tracks Locker stock, and issues an official receipt once verified by Fin Sec.</p>
    <form onsubmit="submitGuestStickerOrder(event)">
      <div class="form-group"><label>Full Name *</label><input id="gsName" required placeholder="e.g. Jordan Mak" /></div>
      <div class="grid grid-2">
        <div class="form-group"><label>Email *</label><input id="gsEmail" type="email" required placeholder="jordan@connect.hku.hk" /></div>
        <div class="form-group"><label>WhatsApp Phone *</label><input id="gsPhone" required placeholder="e.g. 9123 4567" /></div>
      </div>
      <div class="form-group">
        <label>Quantity (HK$20 each)</label>
        <select id="gsQty" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
          <option value="1">1 Pack (HK$20)</option><option value="2">2 Packs (HK$40)</option><option value="3">3 Packs (HK$60)</option><option value="5">5 Packs (HK$100)</option>
        </select>
      </div>
      <div class="row-actions" style="justify-content:flex-end;margin-top:12px">
        <button class="btn btn-sm" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" type="submit">Create Invoice &amp; Pay →</button>
      </div>
    </form>
  `, { lockBackdrop: true });
};

window.submitGuestStickerOrder = (e) => {
  e.preventDefault();
  const name = document.getElementById("gsName").value.trim();
  const qty = Number(document.getElementById("gsQty").value) || 1;
  const total = qty * 20;
  const invId = "INV-" + (101 + state.db.invoices.length);
  const ref = "STK-26-" + Math.floor(1000 + Math.random() * 9000);
  state.db.orders.unshift({
    id: "ORD-" + (200 + state.db.orders.length + 1), personName: name,
    item: `HKU Cheer Sticker Pack ×${qty}`, size: "4 Designs", location: "Locker — Top",
    amountHkd: total, status: "Guest Order (Awaiting Payment)"
  });
  state.db.invoices.unshift({
    id: invId, personId: "GUEST", personName: name, itemType: "Public Merch",
    feeType: `HKU Cheer Sticker Pack (×${qty})`, period: "2026–27",
    amountHkd: total, paidAmountHkd: 0, lateFeeHkd: 0, paymentMethod: "PayMe",
    uniqueRef: ref, dueDate: "2026-12-31", status: "unpaid", proofFile: null, receiptNo: null, verifiedBy: null, note: "Public Guest Online Order"
  });
  logAudit(name, `Public guest order: Sticker Pack ×${qty} (HK$${total}, ${ref})`, "Stock");
  closeModal();
  openUploadProofModal(invId);
};

function viewPublicHistory() {
  const filter = window._histFilter || "All";
  const years = (state.db.historyMilestones || []).map(y => ({
    ...y,
    items: (y.items || []).map((it, origIdx) => ({ ...it, origIdx })).filter(it => filter === "All" || it.cat === filter)
  })).filter(y => y.items.length > 0);
  const cats = ["All", "Competitions", "Showcases & Collabs", "Camps & Trainings", "Orientation", "Socials", "Milestones"];
  const catDot = {
    "Competitions": "#fbbf24",
    "Showcases & Collabs": "#f87171",
    "Camps & Trainings": "#2dd4bf",
    "Orientation": "#a78bfa",
    "Socials": "#f472b6",
    "Milestones": "#a1a1aa"
  };
  const catShort = {
    "Showcases & Collabs": "Showcases",
    "Camps & Trainings": "Camps"
  };

  return `
    <section class="hc-hero-stage" id="hcHeroStage" style="height:135vh">
      <div class="hc-hero-sticky">
        <div class="hc-hero-bg" style="background-image:url('/gin_lee.jpg')"></div>
        <div class="hc-hero-scrim"></div>
        <div class="hc-scroll-cue" aria-hidden="true">Scroll ↓</div>
        <div class="hc-hero-content">
          <div class="hc-hero-grid" style="grid-template-columns:1fr">
            <div class="hc-hero-left">
              <div class="hc-hero-line"></div>
              <h1>HKU CHEER HISTORY</h1>
              <div class="hc-hero-serif">Est. April 2023 · The University of Hong Kong.</div>
              <div class="hc-hero-details">
                <p>Coed stunting, monthly squad socials, overseas training camps, live showcases, and Hong Kong championship podiums since April 2023.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="ace-ed-section">
      <div class="v4-score-strip v4-reveal">
        <div class="v4-score-cell"><div class="v4-score-num">2</div><div class="v4-score-lbl">Competitive Seasons</div></div>
        <div class="v4-score-cell"><div class="v4-score-num">5</div><div class="v4-score-lbl">Comp Trophies (4 Comps)</div></div>
        <div class="v4-score-cell"><div class="v4-score-num">10+</div><div class="v4-score-lbl">Brand Collabs &amp; Shows</div></div>
        <div class="v4-score-cell"><div class="v4-score-num">2023</div><div class="v4-score-lbl">Founded at HKU</div></div>
      </div>

      <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:16px">
        <div class="flat-tabs" style="margin-bottom:0;flex-wrap:wrap">
          ${cats.map(c => `
            <button class="flat-tab ${filter === c ? "active" : ""}" onclick="window._histFilter='${c}';render()">${c}</button>
          `).join("")}
        </div>
        <div class="v4-year-jump" style="margin-bottom:0">
          ${years.map(y => `<button class="v4-year-pill" onclick="document.getElementById('hist-y-${y.year}')?.scrollIntoView({behavior:'smooth',block:'start'})">${y.year}</button>`).join("")}
        </div>
      </div>

      <div class="ed-timeline">
        ${years.map(y => `
          <div class="ed-tl-block v4-reveal" id="hist-y-${y.year}">
            <div class="ed-tl-dot"></div>
            <div class="ed-tl-year">${y.year}</div>
            <div class="ed-tl-headline">${y.headline}</div>
            <div>
              ${y.items.map((it) => {
                const evPhotos = (it.photos || []).slice(0, 4);
                const dotCol = catDot[it.cat] || "#a1a1aa";
                const lbl = catShort[it.cat] || it.cat;
                return `
                <div class="ed-tl-item v9-tl-clickable" onclick="openHistoryEventStory('${y.year}', ${it.origIdx})">
                  <div class="ed-tl-date">${it.date}<div style="margin-top:5px"><span style="display:inline-flex;align-items:center;gap:5px;white-space:nowrap;font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${dotCol}" title="${it.cat}"><span style="width:5px;height:5px;border-radius:999px;background:${dotCol};flex-shrink:0"></span>${lbl}</span></div></div>
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
                      <span>${it.text}</span>
                      <span class="v9-tl-link">Story ↗</span>
                    </div>
                    ${evPhotos.length ? `
                      <div class="v12-ev-photos">
                        ${evPhotos.map((src, pi) => `
                          <div class="v12-ev-photo" onclick="event.stopPropagation();openCleanLightbox(${JSON.stringify(evPhotos.map(s => ({ src: s, cap: it.date + ' · ' + it.cat }))).replace(/"/g, '&quot;')}, ${pi})">
                            <img src="${src}" alt="${it.cat}" loading="lazy" />
                          </div>
                        `).join("")}
                      </div>
                    ` : ""}
                  </div>
                </div>`;
              }).join("")}
            </div>
          </div>`).join("")}
      </div>

      <div class="ace-editorial-head" style="margin-bottom:18px">
        <h2>MOMENTS THROUGH THE YEARS</h2>
      </div>
      <div class="ace-mosaic">
        <div class="ace-mosaic-item featured" onclick="openStoryModal(6)"><img src="gin_lee.jpg" alt="Commercial Radio x Gin Lee" /><div class="ace-mosaic-cap">Commercial Radio × Gin Lee Showcase (Nov 2024)</div></div>
        <div class="ace-mosaic-item" onclick="openStoryModal(1)"><img src="stage_toss.jpg" alt="HKU Cheer Stage Showcase" /><div class="ace-mosaic-cap">Stage Performance</div></div>
        <div class="ace-mosaic-item" onclick="openStoryModal(2)"><img src="hku_podium.jpg" alt="HKU Campus Showcase" /><div class="ace-mosaic-cap">HKU Campus Showcase</div></div>
        <div class="ace-mosaic-item" onclick="openStoryModal(4)"><img src="social_beach.jpg" alt="Squad Socials" /><div class="ace-mosaic-cap">O-Day &amp; Squad Socials</div></div>
        <div class="ace-mosaic-item" onclick="openStoryModal(5)"><img src="ace_kit_squad.jpg" alt="HKU Cheerleading Squad" /><div class="ace-mosaic-cap">HKU Cheerleading Squad</div></div>
      </div>
    </div>
  `;
}

function evColorClass(type) {
  if (type === "Regular") return "ev-regular";
  if (type === "Special Training") return "ev-special";
  if (type === "Competition") return "ev-comp";
  return "ev-social";
}
function evPillClass(type) {
  if (type === "Regular") return "pill-blue";
  if (type === "Special Training") return "pill-purple";
  if (type === "Competition") return "pill-red";
  return "pill-green";
}

window.openHistoryEventStory = (yearStr, itemIdx) => {
  const y = (state.db.historyMilestones || []).find(x => String(x.year) === String(yearStr));
  if (!y || !y.items[itemIdx]) return;
  const it = y.items[itemIdx];
  const txt = (it.text || "").toLowerCase();
  const newsList = state.db.publicNews || [];
  const newsMatch = newsList.find(n => {
    const t = (n.title + " " + n.body).toLowerCase();
    return (txt.includes("2026 sai kung") && t.includes("2026 sai kung")) ||
      (txt.includes("gin lee") && t.includes("gin lee")) ||
      (txt.includes("merrier") && t.includes("merrier")) ||
      (txt.includes("debut") && t.includes("debut")) ||
      (txt.includes("10th") && t.includes("10th")) ||
      (txt.includes("o-day '26") && t.includes("orientation")) ||
      (txt.includes("winter") && t.includes("winter"));
  });
  if (newsMatch) {
    openNewsArticleModal(newsMatch.slug);
    return;
  }
  const yPhoto = (it.photos && it.photos[0]) ? { src: it.photos[0] } : (state.db.mediaLibrary || []).find(m => String(m.year) === String(yearStr) && m.type === "photo" && m.category !== "archive");
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <span class="pill pill-red">${it.cat} · ${it.date}</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    ${yPhoto ? `<img src="${yPhoto.src}" alt="${y.headline}" style="width:100%;max-height:260px;object-fit:cover;border-radius:8px;margin-bottom:14px" />` : ""}
    <h2 style="margin:0 0 8px">${y.year} — ${y.headline}</h2>
    <p style="font-size:15px;line-height:1.65;margin:0 0 18px">${it.text}</p>
    <div class="row-actions" style="justify-content:space-between;border-top:1px solid var(--border);padding-top:12px">
      <button class="btn btn-sm" onclick="closeModal();setTab('public_news')">Browse All News &amp; Blog Stories →</button>
      <button class="btn btn-primary btn-sm" onclick="closeModal()">Close</button>
    </div>
  `);
};

window.handleTeamCardMove = (e, card) => {
  if (window.matchMedia("(hover: none)").matches) return;
  const r = card.getBoundingClientRect();
  const nx = (e.clientX - r.left) / r.width;
  const ny = (e.clientY - r.top) / r.height;
  const inCenter = nx > 0.14 && nx < 0.86 && ny > 0.14 && ny < 0.86;
  card.classList.toggle("is-flipped", inCenter);
  card.classList.toggle("is-edge-zoom", !inCenter);
};
window.handleTeamCardLeave = (card) => {
  if (window.matchMedia("(hover: none)").matches) return;
  card.classList.remove("is-flipped", "is-edge-zoom");
};

window._teamFilter = "All";
window._teamSession = "2026-27";
function viewPublicTeam() {
  const tf = window._teamFilter || "All";
  const ts = window._teamSession || "2026-27";
  const coaches = [
    { role: "Head Coach", group: "Coaches", name: "Fishball", img: "media/portraits/fishball_portrait.jpg", bgImg: "media/2026_sai_kung_comp/saikung_2026_double_ext_hero.jpg", focus: "Competition Routine · Coed Stunts · Safety Progression · High-Level Technique", bio: "Leads competition routine choreography, coed stunt progression, high-level technique, and Hong Kong championship preparation." },
    { role: "Class Coach", group: "Coaches", name: "Charlotte", img: "media/portraits/charlotte_portrait.jpg", bgImg: "media/portraits/charlotte_arabesque_stunt.jpg", focus: "Beginner Fundamentals · Spotting · Stunt Technique · S&C · Routine", bio: "Leads beginner fundamentals, spotting, stunt technique, strength & conditioning programming, and routine readiness." },
    { role: "Assistant Coach", group: "Coaches", name: "Justin", img: "media/portraits/justin_portrait.jpg", bgImg: "media/2025_sai_kung_comp/saikung_2025_kick_full_toss.jpg", focus: "Athlete Conditioning · Drill Support · Stunt Technique & Progression · Coed Stunts", bio: "Supports athlete conditioning, drill execution, stunt technique progression, and coed stunt groups." }
  ];
  const exco = [
    { role: "President (P)", group: "ExCo", name: "Karen", ig: "_karen__liu_", img: "media/2025_lucozade/lucozade_2025_karen_soc_tee.jpg", bgImg: "media/2026_teamhku_10th_eim/teamhku_10th_eim_03.jpg", focus: "Strategy · External Partners · Society Governance", bio: "Chief executive representing HKU Cheerleading Society across HKU, CCSO, and external partners." },
    { role: "Vice-President (VP)", group: "ExCo", name: "Shanice", ig: "shaniceksy", img: "media/2026_sai_kung_comp/saikung_2026_opening_pose.jpg", bgImg: "media/2026_sai_kung_comp/saikung_2026_opening_pose.jpg", focus: "Internal Operations · Cross-Team Coordination · Events", bio: "Supports society leadership, internal operations, and cross-committee coordination." },
    { role: "General Secretary (Gen Sec)", group: "ExCo", name: "Mikail", ig: "m5k62l", img: "media/2025_debut_comp/comp_2025_ending_pose_pyramid.jpg", bgImg: "media/2025_debut_comp/comp_2025_ending_pose_pyramid.jpg", focus: "CCSO Compliance · AGM/EGM · Training Logistics", bio: "Oversees governance, CCSO compliance, AGM/EGM records, and regular training logistics." },
    { role: "Financial Secretary (Fin Sec)", group: "ExCo", name: "Jacky", ig: "jacky1u", img: "media/2025_lucozade/lucozade_2025_jacky.png", bgImg: "media/2026_sai_kung_comp/saikung_2026_squad_group.jpg", focus: "Budgeting · Sponsorships · Transparent Audits", bio: "Manages society budgeting, fee receipts, LCSD reimbursements, and annual financial auditing." },
    { role: "Publication Secretary (Pub Sec)", group: "ExCo", name: "Raymond", ig: "_w_h_y_0825_", img: "media/2025_pocari_sweat/pocari_2025_water_your_day_poster.jpg", bgImg: "media/2025_pocari_sweat/pocari_2025_water_your_day_poster.jpg", focus: "Brand Identity · @hkucheerleading · Reels & Campaigns", bio: "Leads photography, Reels, design identity, and recruitment campaigns across @hkucheerleading." },
    { role: "Team Coordinator (Team Co)", group: "ExCo", name: "Sophia", ig: "sk_tttccc._", img: "media/portraits/sophia_cupie_stunt.jpg", bgImg: "media/portraits/sophia_cupie_stunt.jpg", focus: "Training Ops · Court Bookings · Squad Readiness", bio: "Coordinates LCSD courts, equipment, uniforms, and communication between coaches and athletes." },
    { role: "Welfare Secretary (Wel Sec)", group: "ExCo", name: "Nat", ig: "christmas9876", img: "media/2025_oday/oday_2025_exco_beach.jpg", bgImg: "media/2025_oday/oday_2025_exco_beach.jpg", focus: "Member Welfare · Brand Giveaways · Squad Socials", bio: "Builds team culture, socials, O-Day experiences, and member welfare sponsorships." }
  ];
  const advisors = [
    { role: "Internal Advisor", group: "Advisor", name: "Charlotte", img: "media/portraits/charlotte_portrait.jpg", bgImg: "media/2026_sai_kung_comp/saikung_2026_lib_stunt.jpg", focus: "ExCo Operations · Governance Continuity · Alumni Bridge", bio: "Past ExCo alumni advisor supporting smooth session handovers, society governance, and operational continuity." }
  ];
  const pastSessions = {
    "2025-26": { title: "Session 2025–26 Executive Committee & Captain", note: "Led HKU Cheer to our 2026 HK Cheerleading Championships 🥉 Bronze (Big Group) & Sai Kung 🥈 Silver podiums, Pocari Sweat & Lucozade brand collabs, and expanded the 2-track Class & Team structure.", roles: ["President (P): Char", "General Secretary: Stephen", "Financial Secretary: Shanice", "Publication Secretary: Karen", "Team Coordinator: Sophia", "Welfare Secretary: Nat", "Team Captain: Arthur"] },
    "2024-25": { title: "Session 2024–25 Executive Committee & Captain", note: "Delivered HKU Cheer's 2025 Debut Championship (2× 🥈 Silver) & Sai Kung 4th Place, Commercial Radio × Gin Lee stage showcase, Merrier Together (CEDARS × Starbucks), and Guangzhou Summer Overseas Camp.", roles: ["President (P): Char", "Vice-President (VP): Henri", "General Secretary: Jefferson", "Financial Secretary: Iris", "Publication Secretary: Justin", "Team Coordinator: Masami", "Team Captain: Justin"] },
    "2023-24": { title: "Founding Committee & Captain (Session 2023–24 · Gen 0)", note: "Founded HKU Cheerleading Society in April 2023 and achieved official recognition on 7 September 2023 — building HKU's competitive coed cheerleading culture from scratch.", roles: ["Founding President (P): Char", "Founding Vice-President (VP): Henri", "Founding Financial Secretary (Fin Sec): Iris", "Team Captain: Henri"] }
  };
  const renderFlipCard = (c) => `
    <div class="team-card v4-flip-card v4-reveal" onmousemove="handleTeamCardMove(event, this)" onmouseleave="handleTeamCardLeave(this)" onclick="this.classList.toggle('is-flipped')">
      <div class="v4-flip-inner">
        <div class="v4-flip-front">
          <img src="${c.img}" alt="${c.name}" style="object-position:50% 18%" />
          <span class="v10-corner-peel" aria-hidden="true"></span>
        </div>
        <div class="v4-flip-back">
          ${c.bgImg ? `<img class="v28-back-bg" src="${c.bgImg}" alt="" aria-hidden="true" />` : ""}
          <div style="position:relative;z-index:2">
            <div class="team-card-role" style="color:#b91c1c">${c.role}</div>
            <h3 style="color:#141416;font-size:20px;margin:4px 0 10px">${c.name}</h3>
            <p style="color:#292524;font-size:13.5px;line-height:1.6;margin:0;font-weight:500">${c.bio}</p>
          </div>
          <div style="position:relative;z-index:2;border-top:1px solid rgba(168,162,158,0.45);padding-top:10px">
            <div style="font-size:10px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#b91c1c;margin-bottom:3px">Core Focus</div>
            <div style="font-size:12px;color:#141416;font-weight:600">${c.focus}</div>
            ${c.group === "ExCo" && c.ig ? `<a href="https://www.instagram.com/${c.ig}/" target="_blank" rel="noopener" onclick="event.stopPropagation()" style="display:inline-block;margin-top:10px;font-size:12px;font-weight:700;color:#b91c1c;text-decoration:none">@${c.ig} ↗</a>` : ""}
          </div>
        </div>
      </div>
      <div class="team-card-body">
        <div class="team-card-role">${c.role}</div>
        <h3>${c.name}</h3>
        <p>${c.focus}</p>
      </div>
    </div>`;

  const teamSlides = [
    { src: "media/2025_debut_comp/comp_2025_outdoor_ending_pyramid.jpg", pos: "50% 38%" },
    { src: "media/2025_oday/oday_2025_exco_beach.jpg", pos: "50% 62%" },
    { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_03.jpg", pos: "50% 35%" },
    { src: "media/2025_oday/oday_2025_db_beach_full_squad.jpg", pos: "50% 52%" },
    { src: "media/2025_debut_comp/comp_2025_uniform_exco.jpg", pos: "50% 35%" },
    { src: "media/2024_merrier_together/merrier_2024_double_ext_stage.jpg", pos: "50% 38%" },
    { src: "media/socials_and_events/hku_lower_uni_street_ace_kit.jpg", pos: "50% 32%" },
    { src: "media/socials_and_events/boat_party_2025_group.jpg", pos: "50% 42%" },
    { src: "media/socials_and_events/comp_backstage_uniform_selfie.jpg", pos: "50% 35%" },
    { src: "media/2026_sai_kung_comp/saikung_2026_squad_group.jpg", pos: "50% 38%" },
    { src: "media/socials_and_events/halloween_practice_snacks_selfie.jpg", pos: "50% 40%" }
  ];
  const ribbon = ["EST. APRIL 2023", "香港大學競技啦啦隊學會", "KEEP THE FAITH, BE THE ACE", "COED STUNTING & PYRAMIDS"];
  return `
    <section class="hc-hero-stage" id="hcHeroStage" style="height:128vh">
      <div class="hc-hero-sticky">
        <div class="hc-hero-slideshow" id="teamHeroSlideshow">
          ${teamSlides.map((sl, i) => `<div class="hc-hero-bg hc-hero-slide ${i === 0 ? 'is-active' : ''}" style="background-image:url('/${sl.src}');background-position:${sl.pos || '50% 40%'}"></div>`).join("")}
        </div>
        <div class="hc-hero-scrim"></div>
        <div class="hc-scroll-cue" aria-hidden="true">Scroll ↓</div>
        <div class="hc-hero-content">
          <div class="hc-hero-grid" style="grid-template-columns:1fr">
            <div class="hc-hero-left">
              <div class="hc-hero-line"></div>
              <h1>OUR TEAM</h1>
              <div class="hc-hero-serif">Coaches, Executive Committee &amp; Founding Heritage.</div>
              <div class="hc-hero-details">
                <p>Hover card edges to zoom, or move to the center (or tap on mobile) to flip for role focus.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="v4-marquee" aria-hidden="true">
      <div class="v4-marquee-track">
        ${[...ribbon, ...ribbon].map(t => `<span class="v4-marquee-item">${t}<span class="v4-marquee-dot">✦</span></span>`).join("")}
      </div>
    </div>

    <div class="ace-ed-section">
      <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:28px">
        <div class="flat-tabs" style="margin-bottom:0">
          ${["All", "Coaches", "ExCo", "Advisor", "Archive"].map(t => `<button class="flat-tab ${tf === t ? 'active' : ''}" onclick="window._teamFilter='${t}';render()">${t === "All" ? "All Leadership" : t === "Coaches" ? "Coaching Staff" : t === "ExCo" ? "ExCo (7)" : t === "Advisor" ? "Internal Advisor" : "Past Sessions & Founding"}</button>`).join("")}
        </div>
        <div class="v4-year-jump" style="margin-bottom:0">
          ${["2026-27", "2025-26", "2024-25", "2023-24"].map(s => `<button class="v4-year-pill ${ts === s ? 'active' : ''}" style="${ts === s ? 'background:var(--primary);border-color:var(--primary);color:#fff' : ''}" onclick="window._teamSession='${s}';window._teamFilter='${s === '2026-27' ? 'All' : 'Archive'}';render()">${s === '2023-24' ? '2023–24 Founding' : s}</button>`).join("")}
        </div>
      </div>

      ${tf === "All" || tf === "Coaches" ? `
        <div class="ace-editorial-head" style="margin-bottom:20px"><h2>COACHING STAFF</h2></div>
        <div class="team-grid v12-balanced-grid" data-count="${coaches.length}" style="margin-bottom:48px">${coaches.map(renderFlipCard).join("")}</div>
      ` : ""}

      ${tf === "All" || tf === "ExCo" ? `
        <div class="ace-editorial-head" style="margin-bottom:20px"><h2>EXECUTIVE COMMITTEE (SESSION 2026–27)</h2></div>
        <div class="team-grid v12-balanced-grid" data-count="${exco.length}" style="margin-bottom:20px">${exco.map(renderFlipCard).join("")}</div>
        <div style="border-top:1px solid rgba(255,255,255,0.12);padding:14px 0 38px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
          <p class="muted" style="font-size:13px;line-height:1.6;margin:0;max-width:740px">
            <strong style="color:#f4f4f5">How ExCo works:</strong> HKU Cheer is generally student-led by our Executive Committee alongside our coaching staff. Rather than open recruitment, each season's committee is nominated from active teammates and elected at our Annual General Meeting.
          </p>
        </div>
      ` : ""}

      ${tf === "All" || tf === "Advisor" ? `
        <div class="ace-editorial-head" style="margin-bottom:20px"><h2>INTERNAL ADVISOR</h2></div>
        <div class="team-grid v12-balanced-grid" data-count="${advisors.length}" style="margin-bottom:48px">${advisors.map(renderFlipCard).join("")}</div>
      ` : ""}

      ${tf === "All" || tf === "Archive" ? `
        <div class="ace-editorial-head" style="margin-bottom:16px"><h2>PAST SESSIONS &amp; FOUNDING HERITAGE</h2></div>
        <div class="v9-archive-grid">
          ${Object.entries(pastSessions).map(([sess, info]) => `
            <div class="v9-archive-col ${ts === sess ? 'is-focused' : ''}">
              <div style="font-size:11px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:var(--primary);margin-bottom:4px">${sess === '2023-24' ? 'GEN 0 · EST. APRIL 2023' : 'SESSION ' + sess}</div>
              <h3 style="color:#fff;font-size:19px;margin:0 0 8px">${info.title}</h3>
              <p class="muted" style="font-size:13.5px;line-height:1.6;margin:0 0 12px">${info.note}</p>
              <div style="font-size:12px;color:#a1a1aa;border-top:1px solid rgba(255,255,255,0.1);padding-top:10px">${info.roles.join(" · ")}</div>
            </div>
          `).join("")}
        </div>
      ` : ""}
    </div>
  `;
}

window._pfType = "Brand / Mall Activation";
window._pfCeil = "4–5m+ Ceiling";
window._pfLead = "3–4+ Weeks";
window.applyFitToQuote = () => {
  const vEl = document.getElementById("pqVenue");
  if (vEl) vEl.value = `${window._pfType} · ${window._pfCeil} (${window._pfLead})`;
  document.getElementById("partnerQuoteCard")?.scrollIntoView({ behavior: "smooth" });
  toast("Pre-filled your event specs into the Quote Form below!");
};

function viewPublicPartners() {
  const isLowCeil = window._pfCeil.includes("Under 4m");
  const isRush = window._pfLead.includes("Rush");
  const fitMsg = isLowCeil
    ? "Low ceiling detected — we adapt with partner stunts, low pyramids & crowd choreography (no high basket tosses)."
    : isRush
    ? "Short notice (< 3 weeks) — availability depends on HKU exam schedules & routine complexity. Submit your details so ExCo can check fast."
    : "Great fit — full coed stunts, pyramids & basket tosses unlocked (max ~3 min high-impact showcase).";

  return `
    <div class="v10-paper-wrap">
      <header class="v10-masthead">
        <div>
          <h1 class="v10-mast-title">Partner with HKU Cheer</h1>
          <p class="v10-mast-sub">Live coed stunt showcases, campus product sampling, and student-athlete campaigns at The University of Hong Kong.</p>
        </div>
        <div class="row-actions" style="gap:8px;flex-wrap:wrap">
          <a class="btn btn-sm v10-ink-btn" href="https://wa.me/85251854122?text=Hi%20HKU%20Cheer%20Partnership%20Team%2C%20we%27re%20inquiring%20from%20hkucheer.com%20about%20a%20showcase%20or%20brand%20collaboration!" target="_blank" rel="noopener" style="text-decoration:none">WhatsApp Partnership Team</a>
          <button type="button" class="btn btn-primary btn-sm" onclick="document.getElementById('partnerQuoteCard')?.scrollIntoView({behavior:'smooth'})">Request a Quote</button>
        </div>
      </header>

      <section class="v10-cap-grid">
        <div class="v10-cap-col">
          <h3>Live Stage &amp; Event Showcases</h3>
          <p>Custom <strong>~2–3 min stunt &amp; pyramid sets</strong> tailored to your venue (4–5m+ ceiling or adapted low-ceiling staging). Proven at <strong>Commercial Radio × Gin Lee</strong> and <strong>TeamHKU 10th Anniversary</strong>.</p>
        </div>
        <div class="v10-cap-col">
          <h3>Product &amp; Hydration Sampling</h3>
          <p>Direct student-athlete sampling at O-Day, RegDay, and squad sessions, plus member welfare discounts. Trusted by <strong>Pocari Sweat</strong>, <strong>Lucozade</strong>, <strong>Havaianas</strong>, and <strong>s/ash 5G</strong>.</p>
        </div>
        <div class="v10-cap-col">
          <h3>Campus &amp; Social Campaigns</h3>
          <p>High-retention stunt Reels, athlete-tagged coverage on <strong>@hkucheerleading</strong>, and live campus activations such as <strong>MERRIER TOGETHER (CEDARS × Starbucks)</strong>.</p>
        </div>
      </section>

      <section class="v10-showcase-band">
        <div class="v10-sheet-head">
          <h2>Selected Showcases &amp; Brand Collabs</h2>
          <span style="font-size:13px;color:#a1a1aa">30+ HKU Athletes &nbsp;/&nbsp; 3–4 Weeks Standard Notice</span>
        </div>
        <div class="ace-mosaic v10-sharp-mosaic" style="margin-bottom:18px">
          <div class="ace-mosaic-item featured" onclick="openStoryModal(6)"><img src="gin_lee.jpg" alt="Commercial Radio x Gin Lee" /><div class="ace-mosaic-cap">Commercial Radio × Gin Lee</div></div>
          <div class="ace-mosaic-item" onclick="openStoryModal(0)"><img src="stage_toss.jpg" alt="Commercial Radio Solo Set" /><div class="ace-mosaic-cap">Commercial Radio (商台) Set</div></div>
          <div class="ace-mosaic-item" onclick="openStoryModal(3)"><img src="hku_podium.jpg" alt="MERRIER TOGETHER" /><div class="ace-mosaic-cap">MERRIER TOGETHER (Starbucks)</div></div>
          <div class="ace-mosaic-item" onclick="openNewsArticleModal('202610-teamhku-10th-eim')"><img src="media/2026_teamhku_10th_eim/teamhku_10th_eim_03.jpg" alt="TeamHKU 10th Anniversary EIM" /><div class="ace-mosaic-cap">TeamHKU 10th Anniversary EIM</div></div>
          <div class="ace-mosaic-item" onclick="openStoryModal(5)"><img src="media/2025_pocari_sweat/pocari_2025_water_your_day_poster.jpg" alt="Pocari Sweat 2025 O-Day" style="object-position:center 68%" /><div class="ace-mosaic-cap">Pocari Sweat × HKU Cheer</div></div>
        </div>
        <div class="v10-partner-line">
          ${["Commercial Radio (商台) × Gin Lee", "CEDARS × Starbucks (MERRIER TOGETHER)", "Pocari Sweat HK", "Lucozade HK", "TeamHKU 10th Anniversary", "2025新春籃球賀歲盃", "Havaianas", "s/ash 5G", "@costs_official"].join(" &nbsp;/&nbsp; ")}
        </div>
      </section>

      <section class="v10-split-quote" id="partnerQuoteCard">
        <div class="v10-fit-col">
          <h2 style="margin:0 0 8px;font-size:24px;letter-spacing:-0.02em">Check Venue &amp; Timeline Fit</h2>
          <p style="color:#a1a1aa;font-size:14px;line-height:1.6;margin:0 0 18px">Select your event setup below to check stunt clearance and pre-fill the quote form.</p>
          <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:18px">
            <div>
              <div class="v10-field-lbl">Event Type</div>
              <div class="row-actions" style="flex-wrap:wrap;gap:6px;margin-top:6px">
                ${["Brand / Mall Activation", "Campus / Gala", "Sports Halftime", "Product / Welfare Collab"].map(v => `<button type="button" class="v10-pchip ${window._pfType === v ? 'active' : ''}" onclick="window._pfType='${v}';render()">${v}</button>`).join("")}
              </div>
            </div>
            <div>
              <div class="v10-field-lbl">Ceiling &amp; Floor</div>
              <div class="row-actions" style="flex-wrap:wrap;gap:6px;margin-top:6px">
                ${["4–5m+ Ceiling", "Outdoor Open Air", "Under 4m (Adapted)"].map(v => `<button type="button" class="v10-pchip ${window._pfCeil === v ? 'active' : ''}" onclick="window._pfCeil='${v}';render()">${v}</button>`).join("")}
              </div>
            </div>
            <div>
              <div class="v10-field-lbl">Notice Window</div>
              <div class="row-actions" style="flex-wrap:wrap;gap:6px;margin-top:6px">
                ${["3–4+ Weeks", "Rush (< 3 Weeks)"].map(v => `<button type="button" class="v10-pchip ${window._pfLead === v ? 'active' : ''}" onclick="window._pfLead='${v}';render()">${v}</button>`).join("")}
              </div>
            </div>
          </div>
          <div class="v10-fit-note">
            <div style="font-size:13.5px;line-height:1.55;margin-bottom:10px">${fitMsg}</div>
            <button type="button" class="btn btn-sm v10-ink-btn" onclick="applyFitToQuote()">Apply to quote form</button>
          </div>
        </div>

        <div class="v10-quote-col">
          <h2 style="margin:0 0 6px;font-size:24px;letter-spacing:-0.02em">Request a Quote</h2>
          <p style="color:#a1a1aa;font-size:13.5px;margin:0 0 16px">Notifies our President, Publicity, Finance &amp; Coach for venue safety and squad readiness review.</p>
          <form onsubmit="handlePartnerQuote(event)">
            <div class="grid grid-2">
              <div class="form-group"><label>Organization / Brand</label><input id="pqOrg" required placeholder="e.g. Brand / Event Agency / HKU Unit" /></div>
              <div class="form-group"><label>Contact Name &amp; Email / WhatsApp</label><input id="pqContact" required placeholder="e.g. Chris · chris@brand.com" /></div>
            </div>
            <div class="form-group">
              <label>Inquiry Type</label>
              <select id="pqType" style="width:100%;padding:9px;border-radius:4px;border:1px solid #d6d0c4;background:#fff">
                <option>Live Showcase (Stunts &amp; Pyramids)</option>
                <option>Brand / Social Media Collab</option>
                <option>Sponsorship / Product Partnership</option>
              </select>
            </div>
            <div class="grid grid-2">
              <div class="form-group"><label>Target Event Date</label><input id="pqDate" type="date" required /></div>
              <div class="form-group"><label>Target Time / Period</label><input id="pqTime" required placeholder="e.g. 14:00–16:00" /></div>
            </div>
            <div class="grid grid-2">
              <div class="form-group"><label>Venue &amp; Ceiling Height</label><input id="pqVenue" required placeholder="e.g. Indoor hall, ~4–5m ceiling" /></div>
              <div class="form-group"><label>Estimated Budget (Optional)</label><input id="pqBudget" placeholder="e.g. HK$5,000 – $10,000 or TBD" /></div>
            </div>
            <div class="form-group"><label>Brief Notes</label><textarea id="pqNotes" rows="3" style="width:100%;padding:10px;border-radius:4px;border:1px solid #d6d0c4;background:#fff;font-family:inherit" placeholder="Tell us about your event, audience, and theme..."></textarea></div>
            <button class="btn btn-primary" type="submit">Send Quote Request</button>
            <p class="muted" style="font-size:12px;margin:10px 0 0;line-height:1.5">By submitting, you agree to our <a href="/privacy/" style="color:inherit;text-decoration:underline">Privacy Policy</a>. We only use your details to respond to your enquiry.</p>
          </form>
          <div id="pqResult" style="margin-top:14px"></div>
        </div>
      </section>
    </div>
  `;
}

window.handlePartnerQuote = (e) => {
  e.preventDefault();
  const org = document.getElementById("pqOrg").value.trim();
  const type = document.getElementById("pqType").value;
  const date = document.getElementById("pqDate").value;
  const time = document.getElementById("pqTime")?.value.trim() || "";
  const venue = document.getElementById("pqVenue").value.trim();
  logAudit("Partners Form", `New ${type} inquiry from ${org} (${date}${time ? " " + time : ""} @ ${venue}) -> Notified P, Pub, Fin & Coach`, "Ops");
  document.getElementById("pqResult").innerHTML = `
    <div class="notice">
      <strong>Quote Request Received!</strong><br/>
      Thank you, <strong>${org}</strong>. Our <strong>President, Pub, Finance &amp; Coach</strong> have been notified (WhatsApp + <code>hkucheer@gmail.com</code>) and will review venue safety and reply with a custom quote shortly.
    </div>`;
  toast("Quote request submitted & routed to P, Pub, Fin & Coach!");
  e.target.reset();
};

function viewMemberCal() {
  const m = currentMember();
  const hasPaidSeason = state.db.invoices.some(i => i.personId === m.id && i.itemType === "Fee" && i.status === "verified_paid");
  const visibleEvents = state.db.events.filter(e => {
    const isTraining = e.type === "Regular" || e.type === "Special Training";
    return !isTraining || hasPaidSeason;
  });
  const views = ["upcoming", "list", "month"];
  const types = ["All", "Regular", "Special Training", "Competition", "Social"];
  let body = "";

  if (state.calView === "month") {
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();
    const firstDay = new Date(state.calYear, state.calMonth, 1).getDay();
    let cells = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => `<div class="cal-cell head">${d}</div>`).join("");
    for (let i = 0; i < firstDay; i++) cells += `<div class="cal-cell" style="opacity:0.4"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${state.calYear}-${String(state.calMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const evs = visibleEvents.filter(e => e.date === ds && (state.calFilter === "All" || e.type === state.calFilter));
      const isSel = state.calSelectedDate === ds;
      cells += `<div class="cal-cell ${evs.length ? "has-ev" : ""}" style="cursor:pointer;${isSel ? "outline:2px solid var(--primary);background:var(--primary-soft)" : ""}" onclick="selectCalDate('${ds}')"><strong>${d}</strong>${evs.map(e => `<span class="cal-tag ${evPillClass(e.type)}" title="${e.title}">${e.title}</span>`).join("")}</div>`;
    }
    const dayEvs = visibleEvents.filter(e => e.date === state.calSelectedDate);
    body = `
      <div class="row-actions" style="justify-content:space-between;margin-top:14px;flex-wrap:wrap">
        <div class="row-actions">
          <button class="btn btn-sm" onclick="shiftMonth(-1)">← Prev</button>
          <select onchange="setCalMonth(this.value)" style="padding:6px 10px;border-radius:8px;border:1px solid var(--border);font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:13.5px">
            ${months.map((m, idx) => `<option value="${idx}" ${state.calMonth === idx ? "selected" : ""}>${m}</option>`).join("")}
          </select>
          <select onchange="setCalYear(this.value)" style="padding:6px 10px;border-radius:8px;border:1px solid var(--border);font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:13.5px">
            ${[2023, 2024, 2025, 2026, 2027].map(y => `<option value="${y}" ${state.calYear === y ? "selected" : ""}>${y}</option>`).join("")}
          </select>
          <button class="btn btn-sm" onclick="shiftMonth(1)">Next →</button>
        </div>
        <div class="row-actions" style="gap:6px">
          ${types.map(t => `<button class="btn btn-sm ${state.calFilter === t ? "btn-primary" : ""}" onclick="setCalFilter('${t}')">${t}</button>`).join("")}
        </div>
      </div>
      <div class="cal-grid">${cells}</div>
      <div class="card" style="margin-top:14px;background:var(--bg)">
        <h3 style="margin:0 0 8px">Events on ${state.calSelectedDate}</h3>
        ${dayEvs.length ? dayEvs.map(e => `
          <div class="card ${evColorClass(e.type)}" style="padding:12px;margin-bottom:8px">
            <span class="pill ${evPillClass(e.type)}">${e.type}</span>
            <span class="pill pill-gray" style="margin-left:4px">${e.sensingType || "Attendance & Training Plan"}</span>
            <div style="margin-top:6px"><strong>${e.title}</strong> · ${e.time} · ${e.location}</div>
            <div class="muted" style="font-size:12px">RSVP DDL: ${e.rsvpDeadline}${e.feeHkd ? ` · Fee: <strong>HK$${e.feeHkd}</strong> (${e.feeNote || ""})` : ""}</div>
            ${e.pastRecap || e.feeHkd ? `
              <div class="row-actions" style="margin-top:8px;gap:6px">
                ${e.pastRecap ? `<button class="btn btn-sm" onclick="openEventRecapModal('${e.id}')">📖 See Last Year's Recap</button>` : ""}
                ${e.feeHkd ? `<button class="btn btn-primary btn-sm" onclick="setTab('member_pay')">💰 Pay HK$${e.feeHkd}</button>` : ""}
              </div>` : ""}
          </div>
        `).join("") : `<div class="muted">No events scheduled on ${state.calSelectedDate}. Click any highlighted date above!</div>`}
      </div>
    `;
  } else {
    const filtered = visibleEvents.filter(e => state.calFilter === "All" || e.type === state.calFilter);
    const filterBar = `<div class="row-actions" style="margin:12px 0;flex-wrap:wrap">${types.map(t => `<button class="btn btn-sm ${state.calFilter === t ? "btn-primary" : ""}" onclick="setCalFilter('${t}')">${t}</button>`).join("")}</div>`;
    body = filterBar + `<div class="grid" style="margin-top:12px">${filtered.map(e => `
      <div class="card ${evColorClass(e.type)}" style="padding:16px">
        <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap">
          <div>
            <span class="pill ${evPillClass(e.type)}">${e.type}</span>
            <span class="pill pill-gray" style="margin-left:4px">${e.sensingType && e.sensingType.includes("Interest") ? "📊 Interest Sensing" : "✅ Attendance & Training Plan"}</span>
            <strong style="margin-left:8px">${e.title}</strong>
            <div class="muted" style="margin-top:4px">${e.date} · ${e.time} · ${e.location} · <strong>RSVP DDL: ${e.rsvpDeadline}</strong>${e.feeHkd ? ` · <strong>HK$${e.feeHkd}</strong>` : ""}</div>
            ${e.pastRecap || e.feeHkd ? `
              <div class="row-actions" style="margin-top:8px;gap:6px">
                ${e.pastRecap ? `<button class="btn btn-sm" onclick="openEventRecapModal('${e.id}')">📖 See Last Year's Recap</button>` : ""}
                ${e.feeHkd ? `<button class="btn btn-primary btn-sm" onclick="setTab('member_pay')">💰 Pay Event Fee (HK$${e.feeHkd})</button>` : ""}
              </div>` : ""}
          </div>
          <div class="row-actions">
            ${["attending", "late", "early", "absent"].map(s => `<button class="btn btn-sm ${e.myStatus === s ? "btn-active" : ""}" onclick="markEventSense('${e.id}','${s}')">${s === "attending" ? "Attending" : s === "late" ? "Late" : s === "early" ? "Early Leave" : "Absent"}</button>`).join("")}
          </div>
        </div>
        ${e.myTime ? `<div class="muted" style="margin-top:6px">Noted time: <strong>${e.myTime}</strong></div>` : ""}
      </div>
    `).join("")}</div>`;
  }

  return `
    ${!hasPaidSeason ? `
      <div class="warn" style="margin-bottom:16px">
        <strong>🔒 Season Trainings Locked:</strong> Specific Regular &amp; Special Training venues/times are only visible once your Season Fee is verified paid.
        <button class="btn btn-primary btn-sm" style="margin-left:8px" onclick="setTab('member_pay')">Go to Easy Pay →</button>
      </div>` : ""}
    <div class="card">
      <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap">
        <div>
          <h2 style="margin:0">Schedule &amp; Sensing</h2>
          <span class="muted">Color-coded: <strong style="color:#1d4ed8">Regular</strong> · <strong style="color:#7c3aed">Special</strong> · <strong style="color:#f31a1a">Comp</strong> · <strong style="color:#15803d">Social</strong></span>
        </div>
        <div class="row-actions">
          ${views.map(v => `<button class="btn btn-sm ${state.calView === v ? "btn-primary" : ""}" onclick="setCalView('${v}')">${v === "upcoming" ? "Upcoming" : v === "list" ? "List" : "Month Grid"}</button>`).join("")}
        </div>
      </div>
      ${body}
    </div>
  `;
}

window.selectCalDate = (ds) => { state.calSelectedDate = ds; render(); };
window.setCalMonth = (m) => { state.calMonth = Number(m); render(); };
window.setCalYear = (y) => { state.calYear = Number(y); render(); };

window.setCalView = (v) => { state.calView = v; render(); };
window.setCalFilter = (f) => { state.calFilter = f; render(); };
window.shiftMonth = (d) => {
  state.calMonth += d;
  if (state.calMonth < 0) { state.calMonth = 11; state.calYear--; }
  if (state.calMonth > 11) { state.calMonth = 0; state.calYear++; }
  render();
};
window.markEventSense = (id, status) => {
  const ev = state.db.events.find(x => x.id === id);
  let t = "";
  if (status === "late" || status === "early") {
    t = prompt(status === "late" ? "Expected arrival time (e.g. 19:30)?" : "Leaving time (e.g. 21:00)?") || "";
  }
  ev.myStatus = status;
  ev.myTime = t;
  logAudit(state.userName || "Member", `Marked ${status}${t ? " (" + t + ")" : ""} for ${ev.title}`);
  toast(`Marked ${status} for ${ev.title}!`);
  render();
};

function viewLogin() {
  return `
    <div style="max-width:1040px;margin:0 auto">
      <div class="flat-tabs" style="margin-bottom:20px">
        <button class="flat-tab active" onclick="setTab('login')">Member &amp; ExCo Login</button>
        <button class="flat-tab" onclick="setTab('public_signup')">New Member? Join HKU Cheer</button>
      </div>
      <div class="grid grid-2" style="align-items:start">
      <div class="card">
        <h2>Simple Teammate &amp; Ops Login</h2>
        <p class="muted">1-tap <strong>Google Sign-In</strong> (recommended — works after graduation) or username login.</p>
        <div id="gBtnLogin" data-gmode="login" style="margin:12px 0;min-height:44px;display:flex;justify-content:center;color-scheme:light;background:#ffffff;border-radius:6px;padding:2px">
          <button type="button" class="btn" style="width:100%;justify-content:center;display:flex;align-items:center;gap:10px;background:#ffffff;color:#111116;border:1px solid #d4d4d8;padding:11px 14px;font-weight:700" onclick="triggerGoogleSignIn('login')">
            <span style="font-weight:900;color:#4285F4;font-size:16px">G</span> Continue with Google (1-Tap)
          </button>
        </div>
        <div style="text-align:center;font-size:11.5px;color:var(--muted);margin:8px 0">— or sign in with demo username / Email OTP —</div>
        <form onsubmit="handleManualLogin(event)" style="margin-top:10px">
          <div class="form-group">
            <label>Username (First Name)</label>
            <input id="loginUser" placeholder="e.g. alex, fishball, pat, admin" required />
          </div>
          <div class="form-group">
            <label>Password (Initial = HKU UID)</label>
            <input id="loginPass" type="password" value="3035990001" required />
          </div>
          <div class="row-actions" style="justify-content:space-between">
            <button class="btn btn-primary" type="submit">Sign In</button>
            <button class="btn btn-sm" type="button" onclick="toast('Default password is your HKU UID — ask ExCo to reset if needed')">Forgot password?</button>
          </div>
        </form>
      </div>

      <div class="card">
        <h2>1-Click Demo Accounts (6 Roles)</h2>
        <p class="muted">Click any account below to preview the <strong>Teammate Hub</strong> or <strong>Internal Ops</strong> immediately.</p>
        <div class="grid" style="gap:10px;margin-top:12px">
          ${DEMO_ACCOUNTS.map(a => `
            <div class="demo-card" onclick="loginAs('${a.role}','${a.name}')">
              <div class="row-actions" style="justify-content:space-between">
                <strong>${a.name} <span class="muted">(${a.user} / ${a.pass})</span></strong>
                <span class="pill ${a.role === 'member' ? 'pill-blue' : 'pill-red'}">${a.tag}</span>
              </div>
              <div class="muted" style="margin-top:4px">${a.desc}</div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
    </div>
  `;
}

window.handleManualLogin = (e) => {
  e.preventDefault();
  const u = document.getElementById("loginUser").value.trim().toLowerCase();
  const match = DEMO_ACCOUNTS.find(a => a.user === u || a.role === u);
  if (match) {
    loginAs(match.role, match.name);
  } else {
    loginAs("member", u || "Alex Chan");
  }
};

window.handleSiteFeedback = (e) => {
  e.preventDefault();
  const cat = document.getElementById("fbCat").value;
  const who = (document.getElementById("fbWho").value || "").trim() || "Anonymous";
  const msg = document.getElementById("fbMsg").value.trim();
  logAudit(who, `Website / Club Feedback (${cat}): ${msg.slice(0, 120)}`, "Feedback");
  document.getElementById("fbResult").innerHTML = `<div class="notice" style="margin-top:12px"><strong>Thank you!</strong> Your feedback has been logged for our Webmaster &amp; ExCo team.</div>`;
  toast("Feedback sent — thank you for helping HKU Cheer improve!");
  e.target.reset();
};

function viewPublicContact() {
  return `
    <div class="v10-paper-wrap">
      <header class="v10-masthead">
        <div>
          <h1 class="v10-mast-title">Contact &amp; Feedback</h1>
          <p class="v10-mast-sub">Reach HKU Cheerleading Society directly, or tell us how we can improve our new website and club experience.</p>
        </div>
        <a class="btn btn-primary btn-sm" href="https://wa.me/85251854122?text=Hi%20HKU%20Cheer!%20I%27m%20inquiring%20from%20hkucheer.com%20about%20" target="_blank" rel="noopener" style="text-decoration:none">WhatsApp Us</a>
      </header>

      <section class="v10-split-quote">
        <div class="v10-fit-col">
          <h2 style="margin:0 0 12px;font-size:22px;color:#fff">Direct Channels</h2>
          <div style="display:flex;flex-direction:column;gap:14px;font-size:14px;color:#d4d4d8">
            <div style="padding-bottom:14px;border-bottom:1px solid rgba(255,255,255,0.12)">
              <strong style="color:#fff;display:block;margin-bottom:3px">WhatsApp (Fastest for Leads &amp; Inquiries)</strong>
              <p class="muted" style="margin:0 0 8px;font-size:13px">Questions about Winter Intake, beginner classes, exchange student registration, or merch.</p>
              <a class="btn btn-sm v10-ink-btn" href="https://wa.me/85251854122?text=Hi%20HKU%20Cheer!%20I%27m%20inquiring%20from%20hkucheer.com%20about%20" target="_blank" rel="noopener" style="text-decoration:none">Message on WhatsApp ↗</a>
            </div>
            <div style="padding-bottom:14px;border-bottom:1px solid rgba(255,255,255,0.12)">
              <strong style="color:#fff;display:block;margin-bottom:3px">Instagram · @hkucheerleading</strong>
              <p class="muted" style="margin:0 0 8px;font-size:13px">Live training reels, competition updates, and showcase announcements.</p>
              <a class="btn btn-sm v10-ink-btn" href="https://www.instagram.com/hkucheerleading/" target="_blank" rel="noopener" style="text-decoration:none">Open @hkucheerleading ↗</a>
            </div>
            <div style="padding-bottom:14px;border-bottom:1px solid rgba(255,255,255,0.12)">
              <strong style="color:#fff;display:block;margin-bottom:3px">Official Email &amp; Partnerships</strong>
              <p class="muted" style="margin:0 0 8px;font-size:13px">For formal HKU/CCSO correspondence or brand showcase bookings.</p>
              <div class="row-actions" style="gap:8px;flex-wrap:wrap">
                <a class="btn btn-sm v10-ink-btn" href="mailto:hkucheer@gmail.com" style="text-decoration:none">hkucheer@gmail.com</a>
                <button class="btn btn-sm v10-ink-btn" onclick="setTab('public_partners')">Partner Quote Form</button>
              </div>
            </div>
          </div>
        </div>

        <div class="v10-quote-col">
          <h2 style="margin:0 0 6px;font-size:22px;color:#fff">How Should We Improve?</h2>
          <p style="color:#a1a1aa;font-size:13.5px;margin:0 0 16px">Spotted a bug on our new website, missing info, or have an idea for HKU Cheer? Drop it here — anonymous is totally fine.</p>
          <form onsubmit="handleSiteFeedback(event)">
            <div class="form-group">
              <label>Topic</label>
              <select id="fbCat" style="width:100%;padding:9px">
                <option>Website Bug / Broken Link</option>
                <option>Website Feature / Design Suggestion</option>
                <option>Joining / Intake Information Clarity</option>
                <option>Training / Society Experience Feedback</option>
                <option>Other</option>
              </select>
            </div>
            <div class="form-group">
              <label>Your Name or Email (Optional — leave blank to stay anonymous)</label>
              <input id="fbWho" placeholder="Optional" />
            </div>
            <div class="form-group">
              <label>Your Suggestion or Issue *</label>
              <textarea id="fbMsg" rows="4" required style="width:100%;padding:10px;font-family:inherit" placeholder="Tell us what didn't make sense, what broke, or what you'd love to see..."></textarea>
            </div>
            <button class="btn btn-primary" type="submit">Send Feedback</button>
            <p class="muted" style="font-size:12px;margin:10px 0 0;line-height:1.5">By submitting, you agree to our <a href="/privacy/" style="color:inherit;text-decoration:underline">Privacy Policy</a>. We only use your details to respond to your enquiry.</p>
          </form>
          <div id="fbResult"></div>
        </div>
      </section>
    </div>
  `;
}

window.formatDobInput = (el) => {
  const digits = el.value.replace(/\D/g, "").slice(0, 8);
  let out = digits;
  if (digits.length > 4) out = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  else if (digits.length > 2) out = `${digits.slice(0, 2)}/${digits.slice(2)}`;
  el.value = out;
};

function viewPublicSignup() {
  if (state.signupStep === 3 && state.signupDraft) {
    const d = state.signupDraft;
    const todayStr = new Date().toISOString().slice(0, 10);
    return `
      <div class="card" style="max-width:580px;margin:0 auto">
        <span class="pill pill-green">Step 3 of 3 · Indemnity &amp; Payment</span>
        <h2 style="margin-top:8px">Indemnity, Signature &amp; Membership Fee</h2>
        <p class="muted">Almost done, <strong>${d.name}</strong>! Your Appendix E Health Declaration &amp; Waiver below is auto-prefilled from your profile — just review and sign in the box.</p>
        <div style="margin-top:12px;padding:12px 14px;border-radius:8px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.12);font-size:12.5px;line-height:1.6;color:#d4d4d8">
          <div style="font-weight:700;color:#ffffff;margin-bottom:4px">Auto-Prefilled Appendix E Health Declaration &amp; Waiver</div>
          <div><strong>Participant:</strong> ${d.name} · <strong>UID:</strong> ${d.uid || "N/A"} · <strong>DOB:</strong> ${d.dob || "—"} · <strong>Date:</strong> ${todayStr}</div>
          <div style="margin-top:6px;opacity:0.88">I declare that I am physically fit to take part in cheerleading training and stunting, accept the inherent sports injury risks, agree to follow all safety instructions of HKU Cheerleading Society, and authorize emergency medical action if necessary. <a href="javascript:void(0)" onclick="openIndemnityModal()" style="color:#fca5a5;text-decoration:underline;font-weight:700">Read Full Appendix E</a></div>
        </div>
        <form onsubmit="handleSignupStep3(event)" style="margin-top:14px">
          <div class="checkbox-row">
            <input id="suPics" type="checkbox" required />
            <span>
              <strong>Confirm &amp; Agree:</strong> I confirm the auto-prefilled details above are accurate and agree to the
              <a href="javascript:void(0)" onclick="openIndemnityModal()" style="color:var(--primary);text-decoration:underline;font-weight:700">HKU Cheerleading Society Appendix E Waiver &amp; Terms</a>.
            </span>
          </div>
          <div class="grid grid-2" style="margin-top:12px">
            <div class="form-group">
              <label>Emergency Contact Person (Name &amp; Relationship) *</label>
              <input id="suEcpName" required placeholder="e.g. Mrs. Mak (Mother)" />
            </div>
            <div class="form-group">
              <label>Emergency Contact Phone *</label>
              <input id="suEcpPhone" required placeholder="e.g. 9123 4567" />
            </div>
          </div>
          <div class="grid grid-2" style="margin-top:4px">
            <div class="form-group">
              <label>E-Signature (Type Full Legal Name to Sign) *</label>
              <input id="suSig" required placeholder="${d.name}" style="font-style:italic" />
            </div>
            <div class="form-group">
              <label>Date Signed</label>
              <input id="suSigDate" value="${todayStr}" readonly />
            </div>
          </div>
          <div class="notice" style="margin:12px 0">
            <strong>Annual Society Membership: HK$100 (Year-Round)</strong><br/>
            <span class="muted" style="font-size:12.5px">Early-bird Orientation Peak (Aug–Sep) is HK$70; Year-Round Membership is HK$100. Training fees are billed every 2 months (contact ExCo for mid-cycle pro-rata). <strong>Exchange students welcome</strong> — no PayMe/FPS? Pay exact cash via Fin Sec Jacky.</span><br/>
            PayMe / FPS Remark: <code>${d.name} ${d.ref}</code>
            ${d.isU18 ? `<div style="margin-top:8px;padding:8px 10px;border-radius:6px;background:rgba(220,38,38,0.18);border:1px solid #ef4444;color:#fecaca;font-size:12.5px"><strong>Under-18 Detected:</strong> You can finish opening your account now! After login, please upload your signed <strong>Parent/Guardian Consent PDF</strong> in <em>Teammate Hub → Profile</em> before joining active training or stunting.</div>` : ""}
          </div>
          <div class="row-actions">
            <button class="btn btn-primary" type="submit">Finish &amp; Upload Payment Proof</button>
            <button class="btn btn-sm" type="button" onclick="state.signupStep=2;render()">← Back</button>
          </div>
        </form>
      </div>
    `;
  }
  if (state.signupStep === 2 && state.signupDraft) {
    const d = state.signupDraft;
    return `
      <div class="card" style="max-width:600px;margin:0 auto">
        <span class="pill pill-red">Step 2 of 3 · Athletic Profile &amp; Preferences</span>
        <h2 style="margin-top:8px">Athletic Background &amp; Cheer Preferences</h2>
        <p class="muted">Welcome <strong>${d.name}</strong>! Your basic info is already saved (Login: <code>${d.firstName}</code> / <code>${d.uid}</code>). Help our coaches plan safe stunt groups.</p>
        <form onsubmit="handleSignupStep2(event)" style="margin-top:14px">
          <div class="grid grid-2">
            <div class="form-group"><label>Height (cm) *For Stunts</label><input id="suHeight" type="number" required placeholder="e.g. 168" /></div>
            <div class="form-group"><label>Weight (kg) *For Stunts</label><input id="suWeight" type="number" required placeholder="e.g. 55" /></div>
          </div>
          <div class="grid grid-2">
            <div class="form-group">
              <label>How did you hear about us? *</label>
              <select id="suSource" required style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--border)">
                <option value="">Select one...</option>
                <option>Instagram (@hkucheerleading)</option>
                <option>HKU Mass Email</option>
                <option>RegDay / O-Day Booth</option>
                <option>Friend / Teammate Referral</option>
                <option>RedNote / Threads / Web Search</option>
                <option>Other</option>
              </select>
            </div>
            <div class="form-group">
              <label>Referral Friend / Code (Optional)</label>
              <input id="suReferral" placeholder="e.g. Friend's name or code" />
            </div>
          </div>
          <div class="form-group">
            <label>Have you done cheerleading before? *</label>
            <select id="suCheerExp" required style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--border)">
              <option value="Beginner">No — Complete Beginner (Welcome!)</option>
              <option value="Experienced">Yes — Cheerleading experience</option>
            </select>
          </div>
          <div class="form-group">
            <label>Other Sports / Dance / Gymnastics Background (Optional)</label>
            <textarea id="suSportsBg" rows="2" placeholder="e.g. Gymnastics, Chinese dance, track &amp; field, gym lifting, or none..." style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--border);font-family:inherit"></textarea>
          </div>
          <div class="form-group">
            <label>Preferred Cheer Positions (Optional — select all that interest you)</label>
            <div class="row-actions" style="flex-wrap:wrap;gap:12px;margin-top:6px">
              <label style="display:flex;align-items:center;gap:6px;font-weight:500"><input name="suPos" type="checkbox" value="Flyer" /> Flyer</label>
              <label style="display:flex;align-items:center;gap:6px;font-weight:500"><input name="suPos" type="checkbox" value="Main Base" /> Main Base</label>
              <label style="display:flex;align-items:center;gap:6px;font-weight:500"><input name="suPos" type="checkbox" value="Side Base" /> Side Base</label>
              <label style="display:flex;align-items:center;gap:6px;font-weight:500"><input name="suPos" type="checkbox" value="Back Spot" /> Back Spot</label>
              <label style="display:flex;align-items:center;gap:6px;font-weight:500"><input name="suPos" type="checkbox" value="Front Spot" /> Front Spot</label>
              <label style="display:flex;align-items:center;gap:6px;font-weight:500"><input name="suPos" type="checkbox" value="Open to Coaches" checked /> Open to Coaches' Placement</label>
            </div>
          </div>
          <div class="form-group">
            <label>Sports / Cheer Photos (Optional — especially if you have prior cheer or gymnastics experience)</label>
            <input id="suSportsPhotos" type="file" accept="image/*" multiple />
          </div>
          <div class="form-group">
            <label>Which training nights can you usually make?</label>
            <div class="row-actions" style="flex-wrap:wrap;gap:12px;margin-top:6px">
              <label style="display:flex;align-items:center;gap:6px;font-weight:500"><input id="avThu" type="checkbox" checked /> Thu Night (Class / Team)</label>
              <label style="display:flex;align-items:center;gap:6px;font-weight:500"><input id="avSun" type="checkbox" checked /> Sun Afternoon (Team)</label>
              <label style="display:flex;align-items:center;gap:6px;font-weight:500"><input id="avTue" type="checkbox" /> Tue Night (Pre-Comp)</label>
            </div>
          </div>
          <div class="row-actions">
            <button class="btn btn-primary" type="submit">Continue to Step 3 (Waiver &amp; Payment) →</button>
            <button class="btn btn-sm" type="button" onclick="state.signupStep=1;render()">← Back</button>
          </div>
        </form>
      </div>
    `;
  }
  return `
    <div class="v4-marquee" style="margin:-12px -20px 24px;background:#111116;border-top:1px solid rgba(220,38,38,0.45);border-bottom:1px solid rgba(220,38,38,0.45)" aria-hidden="true">
      <div class="v4-marquee-track">
        ${[
          "WINTER INTAKE OPEN (DEC–JAN)",
          "ACTIVELY RECRUITING COED BASES & BOYS",
          "FLYERS, BASES & BACK SPOTS WELCOME",
          "ZERO CHEER EXPERIENCE NEEDED",
          "EXCHANGE STUDENTS WELCOME",
          "WINTER INTAKE OPEN (DEC–JAN)",
          "ACTIVELY RECRUITING COED BASES & BOYS",
          "FLYERS, BASES & BACK SPOTS WELCOME",
          "ZERO CHEER EXPERIENCE NEEDED",
          "EXCHANGE STUDENTS WELCOME"
        ].map(t => `<span class="v4-marquee-item">${t}<span class="v4-marquee-dot">✦</span></span>`).join("")}
      </div>
    </div>
    <div class="flat-tabs" style="max-width:520px;margin:0 auto 18px">
      <button class="flat-tab" onclick="setTab('login')">Member &amp; ExCo Login</button>
      <button class="flat-tab active" onclick="setTab('public_signup')">New Member? Join HKU Cheer</button>
    </div>
    <section class="v12-season-road" style="max-width:960px;margin:0 auto 28px">
      <div style="font-size:11px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#f87171;margin-bottom:6px">Typical Annual Rhythm</div>
      <h3 style="margin:0 0 14px;font-size:20px;color:#fff">What a Year with HKU Cheer Looks Like</h3>
      <div class="v12-season-grid">
        <div class="v12-season-step">
          <div class="v12-season-mo">Aug – Sep</div>
          <strong>Orientation Intake</strong>
          <p>RegDay booth, O-Day tasters &amp; early-bird membership (HK$70). Beginner fundamentals kick off.</p>
        </div>
        <div class="v12-season-step">
          <div class="v12-season-mo">Oct – Nov</div>
          <strong>Fall Training &amp; Showcases</strong>
          <p>Weekly Thu &amp; Sun stunt progression, campus showcases &amp; adjusted intensity during midterms.</p>
        </div>
        <div class="v12-season-step">
          <div class="v12-season-mo">Dec – Jan</div>
          <strong>Winter Intake &amp; Comp Prep</strong>
          <p>Second intake window (HK$100 year-round) + Competition Squad selection &amp; routine choreography.</p>
        </div>
        <div class="v12-season-step">
          <div class="v12-season-mo">Mar</div>
          <strong>HK Championships</strong>
          <p>Annual Hong Kong Cheerleading Championships — represent HKU on the competition mat.</p>
        </div>
        <div class="v12-season-step">
          <div class="v12-season-mo">Apr – Jul</div>
          <strong>Summer Intake &amp; Socials</strong>
          <p>Post-exam Summer intake, skill upgrades, overseas training camp &amp; squad socials.</p>
        </div>
      </div>
    </section>

    <div class="card" style="max-width:520px;margin:0 auto">
      <span class="pill pill-red">Step 1 of 3 · Basic Registration</span>
      <h2 style="margin-top:8px">Join HKU Cheerleading Society</h2>
      <p class="muted">Sign in with Google to auto-fill your name &amp; email (captured immediately so we can reach out), then fill only the missing HKU details.</p>
      <div id="gBtnSignup" data-gmode="signup" style="margin:12px 0;min-height:44px;display:flex;justify-content:center;color-scheme:light;background:#ffffff;border-radius:6px;padding:2px">
        <button type="button" class="btn" style="width:100%;justify-content:center;display:flex;align-items:center;gap:10px;background:#ffffff;color:#111116;border:1px solid #d4d4d8;padding:11px 14px;font-weight:700" onclick="triggerGoogleSignIn('signup')">
          <span style="font-weight:900;color:#4285F4;font-size:16px">G</span> Continue with Google (Auto-fill Name &amp; Email)
        </button>
      </div>
      <div style="text-align:center;font-size:11.5px;color:var(--muted);margin:8px 0">— or fill in manually below —</div>
      <form onsubmit="handleSignupStep1(event)" style="margin-top:10px">
        <div class="form-group"><label>Full Name *</label><input id="suName" required placeholder="e.g. Jordan Mak" /></div>
        <div class="grid grid-2">
          <div class="form-group"><label>HKU UID *</label><input id="suUid" required placeholder="e.g. 3036123456" /></div>
          <div class="form-group"><label>Date of Birth (DD/MM/YYYY) *</label><input id="suDob" type="text" inputmode="numeric" maxlength="10" pattern="\\d{2}/\\d{2}/\\d{4}" placeholder="DD/MM/YYYY" oninput="formatDobInput(this)" required /></div>
        </div>
        <div class="grid grid-2">
          <div class="form-group"><label>Email *</label><input id="suEmail" type="email" required placeholder="jordan@connect.hku.hk" /></div>
          <div class="form-group"><label>WhatsApp Phone *</label><input id="suPhone" required placeholder="e.g. 9123 4567" /></div>
        </div>
        <label style="display:flex;align-items:flex-start;gap:8px;font-size:12.5px;line-height:1.5;color:#d4d4d8;margin:4px 0 14px;cursor:pointer">
          <input id="suPolicyAgree" type="checkbox" required style="margin-top:3px;width:auto" />
          <span>I agree to the HKU Cheerleading Society <a href="/privacy/" target="_blank" rel="noopener" style="color:#fff;text-decoration:underline">Privacy Policy and Terms</a>, and confirm my details are accurate.</span>
        </label>
        <button class="btn btn-primary" type="submit" style="width:100%">Continue to Step 2 →</button>
      </form>
    </div>
  `;
}

window.openEventRecapModal = (evId) => {
  const ev = state.db.events.find(x => x.id === evId);
  if (!ev || !ev.pastRecap) return;
  const r = ev.pastRecap;
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <span class="pill pill-red">Past Event Recap · ${r.date}</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <img src="${r.img}" alt="${r.title}" style="width:100%;max-height:240px;object-fit:cover;border-radius:10px;margin-bottom:12px" />
    <h2 style="margin:0 0 8px">${r.title}</h2>
    <p class="muted" style="line-height:1.65">${r.body}</p>
    <div class="row-actions" style="justify-content:flex-end;margin-top:14px">
      <button class="btn btn-primary btn-sm" onclick="closeModal()">Back to Schedule</button>
    </div>
  `);
};

window.openIndemnityModal = () => {
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <span class="pill pill-red">HKU Cheerleading Society · Appendix E</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <h2 style="margin:0 0 8px">Health Declaration Form &amp; Waiver</h2>
    <div style="font-size:13.5px;line-height:1.6;max-height:55vh;overflow-y:auto;padding-right:4px">
      <p><strong>1. Student Health Declaration:</strong> Members must disclose any history of G6PD deficiency, Asthma, Epilepsy, Fits due to fever, Kidney/Heart/Blood disease, Diabetes, Hearing defect, Drug/Vaccine/Food allergies, Tuberculosis, Minor/Major operations, or any other medical conditions, medications, or special needs in their Profile (Coach-only) and keep the Society updated if any changes arise.</p>
      <p><strong>2. Official Waiver:</strong> I understand that training and activities organized by the <strong>HKU Cheerleading Society (香港大學競技啦啦隊學會)</strong> carry a level of health and injury risk, which cannot be eliminated entirely, however small it may be. I accept taking these risks and agree to follow all safety guidelines and instructions provided by the Student Society.</p>
      <p><strong>3. Emergency Action &amp; Belongings:</strong> I will comply with the safety instructions given by HKU Cheerleading Society and authorize them to take appropriate emergency action when necessary. I accept that HKU Cheerleading Society is not responsible for loss or damage to any personal possessions or valuables. I also understand that I reserve the right to decline to participate in any part(s) of the activity if I do not feel comfortable doing so.</p>
      <p><strong>4. Minors (Under 18):</strong> Participants under the age of 18 must obtain written authorization from a parent/guardian before physical stunting.</p>
      <p><strong>5. Declaration:</strong> By checking the box and signing, I declare that I have read, understood, and agreed with the statements above, and that all information provided is true, complete, and accurate.</p>
    </div>
    <div class="row-actions" style="justify-content:flex-end;margin-top:14px">
      <button class="btn btn-primary btn-sm" onclick="closeModal()">Close &amp; Return</button>
    </div>
  `);
};

window.handleSignupStep1 = (e) => {
  e.preventDefault();
  const name = document.getElementById("suName").value.trim();
  const uid = document.getElementById("suUid").value.trim();
  const dob = document.getElementById("suDob").value;
  const email = document.getElementById("suEmail").value.trim();
  const age = dob ? Math.floor((Date.now() - new Date(dob).getTime()) / (365.25 * 24 * 3600 * 1000)) : 19;
  const isU18 = age < 18;
  const firstName = name.split(/\s+/)[0].toLowerCase();
  const ref = "MEM-26-" + Math.floor(1000 + Math.random() * 9000);
  const newId = "P00" + (state.db.people.length + 1);
  const invId = "INV-" + (101 + state.db.invoices.length);
  // Immediately record Step 1 on backend so we never lose the sign-up even if they drop off on Step 2!
  state.db.people.unshift({
    id: newId, username: firstName, hkuUid: uid, dob, name, email, phone: "TBD",
    membershipType: "Full", isUnder18: isU18, parentConsent: isU18 ? "pending" : "not_required", waiverSigned: false,
    emergencyContact: "TBD", medicalInfo: "None", memberSince: "2026", status: "step1_saved", availabilityStatus: "Active",
    group: "Class (Beginners)", stuntRole: "Main Base", stuntRoles: ["Main Base"],
    heightCm: 0, weightKg: 0, usualAvail: "TBD", nextRsvp: "unconfirmed"
  });
  state.db.invoices.unshift({
    id: invId, personId: newId, personName: name, itemType: "Fee", feeType: "Annual Membership (Standard / Off-Season)",
    period: "2026–27", amountHkd: 70, paidAmountHkd: 0, lateFeeHkd: 0, paymentMethod: "PayMe",
    uniqueRef: ref, dueDate: "2026-12-20", status: "unpaid", proofFile: null, receiptNo: null, verifiedBy: null, note: "Step 1 saved (awaiting Step 2)"
  });
  logAudit("Public Form", `Step 1 recorded to backend: ${name} (UID ${uid}) -> ${newId}`, "Ops");
  state.signupDraft = { id: newId, invId, name, uid, dob, email, isU18, firstName, ref };
  state.signupStep = 2;
  toast("Step 1 saved! Complete Step 2 below.");
  render();
};

window.handleSignupStep2 = (e) => {
  e.preventDefault();
  const d = state.signupDraft;
  const avails = [];
  if (document.getElementById("avThu")?.checked) avails.push("Thu Night");
  if (document.getElementById("avSun")?.checked) avails.push("Sun Afternoon");
  if (document.getElementById("avTue")?.checked) avails.push("Tue Night");
  const posList = Array.from(document.querySelectorAll('input[name="suPos"]:checked')).map(el => el.value);
  const photoCount = document.getElementById("suSportsPhotos")?.files?.length || 0;
  const p = state.db.people.find(x => x.id === d.id);
  if (p) {
    p.heightCm = Number(document.getElementById("suHeight").value) || 170;
    p.weightKg = Number(document.getElementById("suWeight").value) || 60;
    p.heardFrom = document.getElementById("suSource")?.value || "Other";
    p.referral = document.getElementById("suReferral")?.value.trim() || "";
    p.cheerExperience = document.getElementById("suCheerExp")?.value || "Beginner";
    p.sportsBackground = document.getElementById("suSportsBg")?.value.trim() || "";
    p.stuntRoles = posList.length ? posList : ["Open to Coaches"];
    p.stuntRole = p.stuntRoles[0];
    p.sportsPhotoCount = photoCount;
    p.usualAvail = avails.join(", ") || "TBD";
    p.status = "step2_saved";
  }
  logAudit("Public Form", `Step 2 saved for ${d.name} (Source: ${p?.heardFrom || "—"}, Exp: ${p?.cheerExperience || "—"}, Photos: ${photoCount})`, "Ops");
  state.signupStep = 3;
  toast("Step 2 saved! Complete Waiver & Payment below.");
  render();
};

window.handleSignupStep3 = (e) => {
  e.preventDefault();
  const d = state.signupDraft;
  const sig = document.getElementById("suSig")?.value.trim() || d.name;
  const sigDate = document.getElementById("suSigDate")?.value || new Date().toISOString().slice(0, 10);
  const ecpName = document.getElementById("suEcpName")?.value.trim() || "";
  const ecpPhone = document.getElementById("suEcpPhone")?.value.trim() || "";
  const p = state.db.people.find(x => x.id === d.id);
  if (p) {
    p.emergencyContact = ecpName && ecpPhone ? `${ecpName} (${ecpPhone})` : (ecpPhone || ecpName || "TBD");
    p.waiverSigned = true;
    p.waiverSignature = `${sig} (${sigDate})`;
    p.status = "active";
  }
  logAudit("Public Form", `Step 3 completed for ${d.name} (Signed: ${sig} on ${sigDate})`, "Ops");
  state.signupStep = 1;
  state.signupDraft = null;
  render();
  openUploadProofModal(d.invId);
};

function viewMemberDash() {
  const m = currentMember();
  const myInvs = state.db.invoices.filter(i => i.personId === m.id);
  const unpaid = myInvs.filter(i => i.status !== "verified_paid").length;
  const hasPaidSeason = myInvs.some(i => i.itemType === "Fee" && i.status === "verified_paid");
  return `
    ${m.isUnder18 && m.parentConsent === "pending" ? `<div class="warn"><strong>Action Needed (Under-18):</strong> Your parent consent form is <strong>Pending</strong>. Please submit it to the committee before training.</div>` : ""}
    <div class="hub-hero-flat">
      <div>
        <div style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#fca5a5;margin-bottom:4px">Teammate Hub · Session 2026–27</div>
        <h2 style="margin:0 0 4px;color:#fff;font-size:24px;letter-spacing:-0.02em">Welcome back, ${m.name}</h2>
        <div style="color:#a1a1aa;font-size:13px">${m.group} · Member since ${m.memberSince} · Usual availability: ${m.usualAvail}</div>
      </div>
      <button class="btn btn-primary" onclick="setTab('member_pay')">Pay Fees / View Receipts (${unpaid})</button>
    </div>

    <div class="grid grid-2" style="margin-bottom:18px">
      <div class="card ${hasPaidSeason ? 'bento-teal' : 'bento-rose'}">
        ${hasPaidSeason ? `
          <div class="row-actions" style="justify-content:space-between;margin-bottom:6px">
            <h3 style="margin:0">Next Confirmed Training</h3>
            <span class="pill pill-green">Venue Booked ✓</span>
          </div>
          <div class="kpi-val" style="font-size:20px">Thu 17 Dec · 21:00–23:00</div>
          <div class="muted" style="margin-bottom:12px">Shek Tong Tsui Sports Centre (Small Activity Room #3)</div>
          <div class="row-actions" style="margin-bottom:14px">
            ${["yes", "late", "no"].map(s => `<button class="btn btn-sm ${m.nextRsvp === s ? "btn-active" : ""}" onclick="setRsvp('${m.id}','${s}')">${s === "yes" ? "Going" : s === "late" ? "Late" : "Can't make it"}</button>`).join("")}
          </div>
          <div style="border-top:1px solid var(--border);padding-top:12px">
            <div class="row-actions" style="justify-content:space-between;align-items:center">
              <div>
                <div style="font-size:11.5px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:0.06em">Next Planned Training</div>
                <div style="font-size:14.5px;font-weight:700;margin-top:2px">Sun 20 Dec · 16:00–19:00 (Team)</div>
              </div>
              <span class="pill pill-gold">Venue Not Booked Yet</span>
            </div>
            <div class="muted" style="font-size:12.5px;margin-top:4px">Pending LCSD 7 AM court booking — check Schedule for live confirmation.</div>
          </div>
        ` : `
          <div class="row-actions" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">Training Venues Locked 🔒</h3>
            <span class="pill pill-amber">Season Fee Unpaid</span>
          </div>
          <p class="muted" style="font-size:13.5px;margin:0 0 12px">Exact LCSD training venues &amp; rooms unlock automatically once your Season Fee is verified paid. Socials &amp; public events remain visible in Schedule.</p>
          <button class="btn btn-primary btn-sm" onclick="setTab('member_pay')">Settle Season Fee in Easy Pay →</button>
        `}
      </div>
      <div class="card bento-amber">
        <span class="pill pill-gold">🏆 Comp Countdown</span>
        <h3 style="margin-top:8px">2027 HK Cheerleading Championships</h3>
        <div class="kpi-val" style="font-size:24px;color:var(--primary)">108 Days to Go</div>
        <div class="muted" style="margin-bottom:10px">28 Mar 2027 · Sham Shui Po Sports Centre · Keep The Faith, Be The ACE!</div>
        <button class="btn btn-primary btn-sm" onclick="openCompEoiModal()">Submit / Update Comp EOI &amp; Avail</button>
      </div>
    </div>

    <div class="grid grid-2 hub-open-grid" style="margin-top:26px;gap:32px">
      <section class="hub-open-col">
        <div class="row-actions" style="justify-content:space-between;align-items:flex-end;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,0.12);margin-bottom:8px">
          <div>
            <div style="font-size:10.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#a1a1aa;margin-bottom:3px">Squad Highlights</div>
            <h3 style="margin:0;font-size:18px;color:#fff">New Skill Alert</h3>
          </div>
          <button class="btn btn-sm btn-primary" onclick="openSkillSubmitModal()">+ Submit Clip</button>
        </div>
        <div style="display:flex;flex-direction:column">
          ${state.db.skillAlerts.map(s => `
            <div class="hub-subcard" style="display:flex;justify-content:space-between;align-items:center;gap:12px">
              <div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <strong style="font-size:14px">${s.name}</strong>
                  <span class="pill pill-gray" style="font-size:11px">${s.role}</span>
                  ${s.pending ? `<span class="pill pill-amber" style="font-size:11px">Pending Coach</span>` : ""}
                </div>
                <div style="font-size:14px;font-weight:600;color:#ffffff;margin-top:4px">${s.skill}</div>
                <div class="muted" style="font-size:11.5px;margin-top:2px">${s.date}${s.clipName ? ` · 🎬 ${s.clipName}` : ""}</div>
              </div>
              <button class="btn btn-sm" style="white-space:nowrap;border-radius:999px" onclick="cheerSkill('${s.id}')">🔥 ${s.cheers}</button>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="hub-open-col">
        <div class="row-actions" style="justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:8px;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,0.12);margin-bottom:8px">
          <div>
            <div style="font-size:10.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#a1a1aa;margin-bottom:3px">Official Check-ins</div>
            <h3 style="margin:0;font-size:18px;color:#fff">Highest Attendance</h3>
          </div>
          <div class="row-actions" style="gap:4px">
            <button class="btn btn-sm ${(window._attBoardTier || 'team') === 'team' ? 'btn-primary' : ''}" onclick="window._attBoardTier='team';render()">Team</button>
            <button class="btn btn-sm ${window._attBoardTier === 'class' ? 'btn-primary' : ''}" onclick="window._attBoardTier='class';render()">Class (Rookies)</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column">
          ${((window._attBoardTier === "class" ? state.db.attendanceBoardClass : state.db.attendanceBoard) || []).map((a, idx) => {
            const pct = Math.min(100, Math.round((a.sessions / 18) * 100));
            return `
            <div class="hub-subcard">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="font-size:16px">${a.rank}</span>
                  <strong style="font-size:14.5px">${a.name}</strong>
                  <span class="pill pill-gray" style="font-size:11px">${a.group}</span>
                </div>
                <strong style="color:var(--primary);font-size:14px">${a.sessions} sessions</strong>
              </div>
              <div style="height:6px;border-radius:999px;background:rgba(255,255,255,0.12);overflow:hidden;margin-bottom:5px">
                <div class="${idx === 0 ? 'bento-progress' : ''}" style="height:100%;width:${pct}%;background:${idx === 0 ? 'var(--primary)' : 'rgba(255,255,255,0.55)'};border-radius:999px"></div>
              </div>
              <div class="muted" style="font-size:11.5px">${a.streak}</div>
            </div>`;
          }).join("")}
        </div>
      </section>
    </div>

    ${hasPaidSeason ? `
    <div class="card bento-crimson" style="margin-top:24px">
      <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px">
        <div>
          <span class="pill pill-red">🏟️ 7:00 AM SmartPLAY Helper</span>
          <h3 style="margin:6px 0 2px">Help Book LCSD Courts (+${window._lcsdBonusPct ?? 5}% Helper Bonus)</h3>
        </div>
        <button class="btn btn-sm" onclick="openMemberSlipUploadModal()">📎 Upload Winning Slip</button>
      </div>
      <div class="grid grid-2" style="gap:20px">
        ${(state.db.bookings || []).slice(0, 2).map(b => {
          const helped = (window._myCourtHelps || []).includes(b.id);
          return `
          <div class="hub-subcard" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;border-bottom:none !important;padding:6px 0 !important">
            <div>
              <strong>${b.slot}</strong>
              <div class="muted" style="font-size:12px">${b.venue} · ${b.bookerStatus || "Need 3 bookers"}</div>
            </div>
            <button class="btn ${helped ? 'btn-sm' : 'btn-primary btn-sm'}" onclick="toggleHelpBookCourt('${b.id}')">${helped ? "✓ Volunteered" : "✋ Help Book"}</button>
          </div>`;
        }).join("")}
      </div>
    </div>` : ""}

    <div class="hub-album-strip">
      <div>
        <div style="font-size:10.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#a1a1aa">Shared Video Album · ${state.db.sharedAlbum.platform}</div>
        <div style="font-size:14.5px;font-weight:700;color:#fff;margin-top:2px">${state.db.sharedAlbum.name} <span class="muted" style="font-weight:400;font-size:12.5px">· Owner: ${state.db.sharedAlbum.owner}</span></div>
      </div>
      <div class="row-actions">
        <a class="btn btn-sm" href="${state.db.sharedAlbum.url}" target="_blank" rel="noopener" style="text-decoration:none">Open Album ↗</a>
        <button class="btn btn-primary btn-sm" onclick="requestAlbumJoin()">${state.db.sharedAlbum.requested ? "Requested ✓" : "Request Access"}</button>
      </div>
    </div>

    <div class="hub-album-strip" style="margin-top:12px">
      <div>
        <div style="font-size:10.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#f59e0b">Teammates Only · Next Season Committee</div>
        <div style="font-size:14.5px;font-weight:700;color:#fff;margin-top:2px">Curious about joining next season's ExCo? <span class="muted" style="font-weight:400;font-size:12.5px">· See what each role does &amp; let us know you're interested.</span></div>
      </div>
      <div class="row-actions">
        <button class="btn btn-sm" onclick="registerExcoInterest()">${window._excoInterested ? "Interest Noted ✓ · View Roles →" : "Learn More &amp; Register Interest →"}</button>
      </div>
    </div>
  `;
}

window._excoInterested = false;
window.registerExcoInterest = () => {
  const m = getMe();
  if (!window._excoInterested) {
    window._excoInterested = true;
    state.db.auditLog.unshift({
      at: new Date().toISOString().slice(0, 16).replace("T", " "),
      who: m ? `${m.name} (${m.id})` : "Teammate",
      action: "EXCO_INTEREST",
      detail: "Registered soft interest in running for next season's ExCo via Teammate Hub."
    });
    toast("Interest noted! Opening ExCo roles on Our Team...");
  }
  window._teamFilter = "ExCo";
  setTab("public_team");
};

window._myCourtHelps = [];
window.toggleHelpBookCourt = (bid) => {
  const idx = window._myCourtHelps.indexOf(bid);
  if (idx >= 0) {
    window._myCourtHelps.splice(idx, 1);
    toast("Removed your 7:00 AM booking volunteer slot.");
  } else {
    window._myCourtHelps.push(bid);
    logAudit(currentMember().name, `Volunteered to help book LCSD court (${bid}) at 7:00 AM`, "Booking");
    toast("Thank you! Added you as a 7:00 AM court booker — ExCo will see this in Bookings.");
  }
  render();
};

window.openMemberSlipUploadModal = () => {
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <h3 style="margin:0">Upload LCSD Court Booking Slip</h3>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <p class="muted" style="font-size:13px">Won a court on SmartPLAY? Upload your slip here — ExCo gets notified for the schedule and Fin Sec auto-applies the +${window._lcsdBonusPct ?? 5}% helper bonus!</p>
    <form onsubmit="submitMemberCourtSlip(event)">
      <div class="form-group"><label>Venue &amp; Date/Time *</label><input id="msVenue" required placeholder="e.g. Shek Tong Tsui SC · Thu 24 Dec 19:00–22:00" /></div>
      <div class="grid grid-2">
        <div class="form-group"><label>Slip Cost (HK$) *</label><input id="msCost" type="number" required placeholder="e.g. 171" /></div>
        <div class="form-group"><label>Booking Slip Screenshot *</label><input id="msFile" type="file" accept="image/*,.pdf" required /></div>
      </div>
      <div class="row-actions" style="justify-content:flex-end;margin-top:12px">
        <button class="btn btn-sm" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" type="submit">Submit Slip to ExCo &amp; Fin</button>
      </div>
    </form>
  `, { lockBackdrop: true });
};

window.submitMemberCourtSlip = (e) => {
  e.preventDefault();
  const venue = document.getElementById("msVenue").value.trim();
  const cost = Number(document.getElementById("msCost").value) || 0;
  const pct = window._lcsdBonusPct ?? 5;
  const bonus = Math.round(cost * (pct / 100) * 10) / 10;
  const m = currentMember();
  state.db.bookings.unshift({
    id: "BK-" + (100 + state.db.bookings.length + 1),
    slot: venue, venue, date: new Date().toISOString().slice(0, 10),
    costHkd: cost, paidBy: m.name, receiptUploaded: true, reimbursementStatus: "Pending Fin"
  });
  (state.db.internalOpsLedger || (state.db.internalOpsLedger = [])).unshift({
    id: "OPS-" + String((state.db.internalOpsLedger || []).length + 1).padStart(2, "0"),
    date: new Date().toISOString().slice(0, 10), payee: `${m.name} (Court Helper)`,
    type: `LCSD +${pct}% Helper Bonus`, desc: `${venue} (${pct}% of HK$${cost})`,
    amountHkd: bonus, status: "Pending", archived: false
  });
  logAudit(m.name, `Uploaded LCSD booking slip (${venue}, HK$${cost})`, "Booking");
  closeModal();
  toast(`Slip submitted! Base HK$${cost} sent to ExCo/Fin + HK$${bonus} helper bonus logged.`);
  render();
};

window.requestAlbumJoin = () => {
  state.db.sharedAlbum.requested = true;
  logAudit(currentMember().name, "Requested access to Shared Video Album (Owner: Char)", "Ops");
  toast("Request sent to Char (Album Owner)!");
  render();
};

window.openSkillSubmitModal = () => {
  const m = currentMember();
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:12px">
      <h3 style="margin:0">Submit New Skill Clip (投稿)</h3>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <p class="muted" style="font-size:13px;margin-bottom:12px">Landed a new stunt, toss, or tumbling skill? Submit it here for Coach verification and a squad shoutout!</p>
    <form onsubmit="submitSkillClip(event)">
      <div class="form-group">
        <label>Skill Unlocked *</label>
        <input id="skTitle" required placeholder="e.g. First Clean Cupie / Standing Back Tuck" />
      </div>
      <div class="form-group">
        <label>Role</label>
        <select id="skRole" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
          <option ${m.stuntRole === "Flyer" ? "selected" : ""}>Flyer</option>
          <option ${m.stuntRole === "Main Base" ? "selected" : ""}>Base</option>
          <option ${m.stuntRole === "Back Spot" ? "selected" : ""}>Back Spot</option>
          <option>Tumbler</option>
        </select>
      </div>
      <div class="form-group">
        <label>Upload Clip or Photo (Optional)</label>
        <input id="skClip" type="file" accept="video/*,image/*" />
      </div>
      <div class="row-actions" style="justify-content:flex-end;margin-top:14px">
        <button class="btn btn-sm" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" type="submit">Submit for Review</button>
      </div>
    </form>
  `, { lockBackdrop: true });
};

window.submitSkillClip = (e) => {
  e.preventDefault();
  const m = currentMember();
  const skill = document.getElementById("skTitle").value.trim();
  const role = document.getElementById("skRole").value;
  const clipFile = document.getElementById("skClip")?.files?.[0]?.name || "";
  state.db.skillAlerts.unshift({
    id: "SK-" + (state.db.skillAlerts.length + 1),
    name: m.name,
    role,
    skill,
    date: "Just now",
    cheers: 1,
    pending: true,
    clipName: clipFile
  });
  logAudit(m.name, `Submitted New Skill Clip: ${skill} (${role})`, "Coaching");
  closeModal();
  toast("Skill clip submitted! Pending Coach verification.");
  render();
};

window.cheerSkill = (id) => {
  const s = state.db.skillAlerts.find(x => x.id === id);
  if (!s) return;
  s.cheers += 1;
  toast(`Cheered for ${s.name}'s ${s.skill} 🔥`);
  render();
};

window.setRsvp = (pid, val) => {
  const p = state.db.people.find(x => x.id === pid);
  p.nextRsvp = val;
  logAudit(p.name, `Updated Thu 17 Dec availability -> ${val}`);
  toast("Availability updated!");
  render();
};

function viewMemberPay() {
  const m = currentMember();
  const myInvs = state.db.invoices.filter(i => i.personId === m.id);
  const unpaidAmt = myInvs.filter(i => i.status !== "verified_paid").reduce((s, i) => s + i.amountHkd + (i.lateFeeHkd || 0), 0);
  const paidAmt = myInvs.filter(i => i.status === "verified_paid").reduce((s, i) => s + i.amountHkd + (i.lateFeeHkd || 0), 0);
  const receiptCount = myInvs.filter(i => i.status === "verified_paid").length;
  return `
    <div class="grid grid-3" style="margin-bottom:16px">
      <div class="card ${unpaidAmt > 0 ? 'bento-crimson' : 'bento-emerald'}">
        <div class="muted" style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.06em">Balance Due</div>
        <div class="kpi-val" style="font-size:26px;margin-top:4px;color:${unpaidAmt > 0 ? '#fca5a5' : '#6ee7b7'}">HK$${unpaidAmt}</div>
        <div class="muted" style="font-size:12px;margin-top:2px">${unpaidAmt > 0 ? 'Upload PayMe / FPS proof below' : 'All settled — ready for mat ✓'}</div>
      </div>
      <div class="card bento-emerald">
        <div class="muted" style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.06em">Verified Paid</div>
        <div class="kpi-val" style="font-size:26px;margin-top:4px;color:#6ee7b7">HK$${paidAmt}</div>
        <div class="muted" style="font-size:12px;margin-top:2px">2026–27 Session total</div>
      </div>
      <div class="card bento-gold">
        <div class="muted" style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.06em">Official Receipts</div>
        <div class="kpi-val" style="font-size:26px;margin-top:4px;color:#fde047">${receiptCount}</div>
        <div class="muted" style="font-size:12px;margin-top:2px">Auto-issued upon Fin Sec approval</div>
      </div>
    </div>
    <section class="hub-open-section" style="margin-top:24px">
      <div style="padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,0.12);margin-bottom:8px">
        <div style="font-size:10.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#a1a1aa;margin-bottom:3px">Payment Ledger</div>
        <h2 style="margin:0;font-size:20px;color:#fff">Easy Pay &amp; Receipts</h2>
        <p class="muted" style="margin:4px 0 0;font-size:13px">Upload your PayMe / FPS / Cash screenshot → P/Fin visually approves → receive your official receipt.</p>
      </div>
      <div class="table-wrap" style="margin-top:6px">
        <table>
          <thead><tr><th>Item</th><th>Ref / Direct Link</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${myInvs.map(i => `
              <tr>
                <td><strong>${i.feeType}</strong><br/><span class="muted">${i.period}</span></td>
                <td>
                  <code>${i.uniqueRef}</code><br/>
                  <button class="btn btn-sm" style="margin-top:4px;font-size:11px;padding:3px 8px" onclick="navigator.clipboard?.writeText(location.origin + '/#pay/${i.id}');toast('Copied direct pay link: ' + location.origin + '/#pay/${i.id}')">Copy Direct Link</button>
                </td>
                <td><strong>HK$${i.amountHkd + (i.lateFeeHkd || 0)}</strong></td>
                <td>${statusPill(i.status)}</td>
                <td>
                  <div class="row-actions" style="gap:6px">
                    ${i.proofFile ? `<button class="btn btn-sm" onclick="viewProofModal('${i.id}')">View Proof</button>` : ""}
                    ${i.status === "verified_paid"
                      ? `<button class="btn btn-primary btn-sm" onclick="viewReceiptModal('${i.id}')">View Receipt</button>`
                      : `<button class="btn btn-primary btn-sm" onclick="openUploadProofModal('${i.id}')">${i.proofFile ? "Re-upload" : "Upload Proof"}</button>`}
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

window.openUploadProofModal = (invId) => {
  const inv = state.db.invoices.find(x => x.id === invId);
  if (!inv) return;
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:12px">
      <h3 style="margin:0">Upload Payment Proof (${inv.id})</h3>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <p class="muted"><strong>${inv.feeType}</strong> · Amount: <strong>HK$${inv.amountHkd + (inv.lateFeeHkd || 0)}</strong> · Ref: <code>${inv.uniqueRef}</code></p>
    <div class="form-group">
      <label>Payment Method</label>
      <select id="upMethod" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
        <option>PayMe</option><option>FPS</option><option>Cash (at training)</option>
      </select>
    </div>
    <div class="form-group">
      <label>Select Screenshot Image</label>
      <input id="upFile" type="file" accept="image/*" onchange="previewProofFile(event)" />
    </div>
    <div id="proofPreviewBox" style="margin:10px 0"></div>
    <div class="row-actions" style="justify-content:flex-end;margin-top:14px">
      <button class="btn btn-sm" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary btn-sm" onclick="submitProofModal('${inv.id}')">Submit Proof</button>
    </div>
  `, { lockBackdrop: true });
};

window._lastProofDataUrl = "booth.jpg";
window.previewProofFile = (e) => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const url = URL.createObjectURL(f);
  window._lastProofDataUrl = url;
  document.getElementById("proofPreviewBox").innerHTML = `<img src="${url}" style="max-width:100%;max-height:220px;border-radius:10px;border:1px solid var(--border)" />`;
};

window.submitProofModal = (invId) => {
  const inv = state.db.invoices.find(x => x.id === invId);
  const method = document.getElementById("upMethod")?.value || "PayMe";
  const fileInput = document.getElementById("upFile");
  const hasFile = fileInput && fileInput.files && fileInput.files.length > 0;
  if (method !== "Cash (at training)" && !hasFile) {
    toast("Please select your PayMe / FPS screenshot image first!");
    return;
  }
  inv.paymentMethod = method;
  inv.status = "proof_submitted";
  inv.proofFile = hasFile ? fileInput.files[0].name : `cash_pledge_${inv.id.toLowerCase()}.txt`;
  inv.proofUrl = hasFile ? window._lastProofDataUrl : null;
  logAudit(inv.personName, `Uploaded ${method} proof (${inv.proofFile}) for ${inv.id}`, "Finance");
  closeModal();
  toast(method === "Cash (at training)" ? "Cash payment noted! Settle with Fin Sec at next training — official receipt sent once verified." : "Proof uploaded! Sent 'Upload Received (Pending Fin Sec Check)' email — official receipt & registration confirmation send upon Fin Sec approval.");
  render();
};

window.viewProofModal = (invId) => {
  const inv = state.db.invoices.find(x => x.id === invId);
  if (!inv) return;
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:12px">
      <h3 style="margin:0">Uploaded Proof — ${inv.id}</h3>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <p class="muted">${inv.personName} · ${inv.feeType} · <strong>HK$${inv.amountHkd + (inv.lateFeeHkd || 0)}</strong> (${inv.paymentMethod})</p>
    <div style="background:var(--bg);padding:12px;border-radius:10px;text-align:center">
      ${inv.proofUrl && inv.proofUrl.startsWith("data:")
        ? `<img src="${inv.proofUrl}" alt="Uploaded proof" style="max-width:100%;max-height:280px;border-radius:8px" />`
        : `<div style="background:#0f172a;color:#f8fafc;border-radius:10px;padding:18px;text-align:left;font-size:13px;border:1px solid rgba(255,255,255,0.12)">
            <div style="font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#38bdf8;font-weight:800;margin-bottom:6px">${inv.paymentMethod || "PayMe / FPS"} · DEMO TRANSFER RECEIPT</div>
            <div><strong>From:</strong> ${inv.personName}</div>
            <div><strong>Amount:</strong> HK$${inv.amountHkd + (inv.lateFeeHkd || 0)}</div>
            <div><strong>Ref:</strong> <code>${inv.uniqueRef || inv.id}</code></div>
            <div style="color:#94a3b8;font-size:11.5px;margin-top:6px">File: ${inv.proofFile || "Uploaded screenshot"}</div>
          </div>`}
      <div class="muted" style="font-size:12px;margin-top:6px">📎 ${inv.proofFile}</div>
    </div>
  `);
};

window.viewReceiptModal = (invId) => {
  const inv = state.db.invoices.find(x => x.id === invId);
  if (!inv) return;
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:12px">
      <span class="pill pill-green">✓ OFFICIAL E-RECEIPT</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <h2 style="margin:4px 0">HKU Cheerleading Society (港大競啦)</h2>
    <p class="muted">Receipt No: <code>${inv.receiptNo}</code> · Also emailed to member's inbox</p>
    <div style="background:var(--bg);padding:14px;border-radius:10px;margin:12px 0">
      <div><strong>Member:</strong> ${inv.personName}</div>
      <div><strong>Item:</strong> ${inv.feeType} (${inv.period})</div>
      <div><strong>Amount Paid:</strong> HK$${inv.amountHkd + (inv.lateFeeHkd || 0)} via ${inv.paymentMethod}</div>
      <div><strong>Verified By:</strong> ${inv.verifiedBy}</div>
    </div>
    <button class="btn btn-primary btn-sm" onclick="window.print()">Print / Save PDF</button>
  `);
};

function avatarHtml(p, size = 34) {
  if (p && p.photoUrl) {
    return `<img src="${p.photoUrl}" alt="${p.name}" style="width:${size}px;height:${size}px;border-radius:10px;object-fit:cover;flex-shrink:0;border:1px solid var(--border)" />`;
  }
  return `<div class="avatar" style="width:${size}px;height:${size}px">${initials(p ? p.name : "?")}</div>`;
}

window.uploadProfilePhoto = (e, personId) => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const p = state.db.people.find(x => x.id === personId) || currentMember();
  if (!p) return;
  p.photoUrl = URL.createObjectURL(f);
  logAudit(p.name, `Updated profile photo for ${p.name}`, "Profile");
  toast(`Profile photo updated for ${p.name}!`);
  render();
};

window.viewMySignedWaiver = () => {
  const m = currentMember();
  const conds = m.healthDeclarations || ["G6PD deficiency", "Asthma", "Epilepsy", "Heart / Kidney / Blood disease", "Diabetes", "Drug / Food Allergies", "Recent Operations"];
  const declared = m.declaredConditions || [];
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <span class="pill pill-green">✓ OFFICIAL SIGNED RECORD · APPENDIX E</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <h2 style="margin:0 0 4px">HKU Cheerleading Society — Health Declaration &amp; Waiver</h2>
    <p class="muted" style="font-size:12px;margin:0 0 12px">Auto-generated official record (Session 2026–27) · Required before first taster or paid training</p>
    <div style="border:1px solid var(--border);border-radius:10px;padding:12px 14px;background:var(--bg);font-size:13px;line-height:1.65;margin-bottom:12px">
      <div class="grid grid-2" style="gap:6px">
        <div><strong>Student Name:</strong> ${m.name}</div>
        <div><strong>HKU UID:</strong> <code>${m.hkuUid}</code></div>
        <div><strong>Emergency Contact:</strong> ${m.emergencyContact || "TBD"}</div>
        <div><strong>Signed On:</strong> ${m.waiverSignedAt || "2026-09-15"}</div>
      </div>
      <hr style="border:none;border-top:1px solid var(--border);margin:8px 0" />
      <div><strong>1. Health Declaration:</strong> ${declared.length ? declared.join(", ") : "None declared (All N)"}</div>
      <div><strong>Additional Medical Notes / Medication:</strong> ${m.medicalInfo || "N/A"}</div>
    </div>
    <div style="font-size:12px;line-height:1.55;color:var(--muted);max-height:140px;overflow-y:auto;padding:8px 10px;border:1px solid var(--border);border-radius:8px;margin-bottom:12px">
      <strong>2. Waiver:</strong> I understand that training and activities organized by the HKU Cheerleading Society carry a level of health and injury risk, which cannot be eliminated entirely. I accept these risks, agree to follow all safety instructions, authorize emergency action when necessary, accept that HKU Cheerleading Society is not responsible for personal belongings, and confirm all information provided is true, complete, and accurate.
    </div>
    <div class="row-actions" style="justify-content:space-between;align-items:center">
      <div style="font-size:13px"><strong>E-Signature:</strong> <em style="font-family:'Playfair Display',Georgia,serif;font-size:16px">${m.waiverSignature || m.name}</em></div>
      <div class="row-actions" style="gap:6px">
        <button class="btn btn-sm" onclick="signWaiverNow()">✏️ Update / Re-Sign</button>
        <button class="btn btn-primary btn-sm" onclick="window.print()">🖨 Print / Save PDF</button>
      </div>
    </div>
  `);
};

window._ruleOpen = 0;
function viewMemberRules() {
  const sections = [
    {
      num: "01", title: "General conduct, safety, and training attire", tag: "Safety",
      points: [
        "Respect teammates, spotters, and coaches at all times, and put clear communication and safety first on every stunt.",
        "For Thursday Class, wear the HKU Cheer Training Tee and clean indoor cheer shoes on the mats. Keep nails trimmed short, tie hair up, and remove all jewelry.",
        "Coaching staff decide competition and performance team lineups and stunt roles based on commitment, availability, and skill readiness."
      ]
    },
    {
      num: "02", title: "Attendance sensing, late fees, and ditch policy", tag: "Attendance",
      points: [
        "Venue and time details are announced around 5 days before training. Confirm your sensing RSVP at least 2 days before by 23:59.",
        "Late arrivals are charged HK$5 per 5 minutes (rounded up to the next 5 minutes, capped at HK$50), plus whole-team accountability sets.",
        "Unexcused no-shows incur an HK$80 ditch fee. If you are sick or have an emergency, notify ExCo or the group as soon as possible."
      ]
    },
    {
      num: "03", title: "Payment methods, deadlines, and fee support", tag: "Finance",
      points: [
        "Pay by PayMe or FPS (<code>67173754</code>), BOCHK (<code>012-358-2-017438-7</code>), or exact cash (message Financial Secretary Jacky before the deadline and settle at the next training).",
        "Include your full name in transfer remarks and upload your screenshot in <em>Easy Pay and Receipts</em>.",
        "If you face financial difficulty, are going on exchange, or need a fee waiver, message Financial Secretary Jacky confidentially."
      ]
    },
    {
      num: "04", title: "Refunds, rentals, and gear", tag: "Policy",
      points: [
        "Annual membership fees are non-refundable and cover year-round society access and the welfare package.",
        "Training fee refunds with valid justification may be considered up to a maximum of 60%. Last-minute LCSD court or coaching changes are non-refundable.",
        "Uniform and shoe rental deposits are refunded in full once gear is returned clean and undamaged."
      ]
    }
  ];
  return `
    <div class="hub-hero-flat">
      <div>
        <div style="font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#fca5a5;margin-bottom:4px">Teammate Handbook · Session 2026–27</div>
        <h2 style="margin:0 0 4px;font-size:24px;letter-spacing:-0.02em">Rules &amp; Payment T&amp;C</h2>
        <div class="muted" style="font-size:13px">Keep The Faith, Be The ACE · Tap any section below to expand.</div>
      </div>
      <button class="btn btn-primary btn-sm" onclick="openIndemnityModal()" style="display:inline-flex;align-items:center;gap:7px"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>View Health Declaration &amp; Waiver (Appendix E)</button>
    </div>

    <div class="v9-rules-list">
      ${sections.map((s, idx) => {
        const isOpen = window._ruleOpen === idx || window._ruleOpen === "all";
        return `
        <div class="v9-rule-row ${isOpen ? 'is-open' : ''}">
          <button type="button" class="v9-rule-head" onclick="window._ruleOpen = (window._ruleOpen === ${idx} ? -1 : ${idx}); render()">
            <div style="display:flex;align-items:center;gap:14px;text-align:left">
              <span class="v9-rule-num">${s.num}</span>
              <div>
                <div class="v9-rule-title">${s.title}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:10px">
              <span class="pill pill-gray">${s.tag}</span>
              <span class="v9-rule-chevron">${isOpen ? "−" : "+"}</span>
            </div>
          </button>
          ${isOpen ? `
            <div class="v9-rule-body">
              <ul>
                ${s.points.map(p => `<li>${p}</li>`).join("")}
              </ul>
            </div>
          ` : ""}
        </div>`;
      }).join("")}
    </div>
  `;
}

function viewMemberShop() {
  const visibleItems = state.db.shopItems.filter(i => !i.internalOnly && i.approvalStatus !== "pending_p");
  const uniqueByName = [];
  visibleItems.forEach(item => {
    if (!uniqueByName.some(x => x.name === item.name)) uniqueByName.push(item);
  });
  const cartTotal = state.cart.reduce((s, x) => s + x.priceHkd, 0);
  return `
    <header class="v10-masthead">
      <div>
        <h1 class="v10-mast-title">HKU Cheer Store</h1>
        <p class="v10-mast-sub">Add training gear or kit bundles to cart and settle in one PayMe / FPS transfer. Shoe rentals are case-by-case via ExCo.</p>
      </div>
      <button class="btn btn-primary btn-sm" onclick="openCartModal()">Cart (${state.cart.length})${cartTotal ? ` · HK$${cartTotal}` : ""}</button>
    </header>

    <section style="margin-bottom:34px">
      <div class="v10-col-label" style="margin-bottom:14px">Kit Bundles</div>
      <div class="v10-bundle-grid">
        ${state.db.bundles.map(b => `
          <article class="v10-drop-item" onclick="openBundleModal('${b.id}')">
            <div class="v10-drop-photo" style="aspect-ratio:16/10">
              <img src="${b.img}" alt="${b.name}" />
              <span class="v10-drop-flag is-save">Save HK$${b.saveHkd}</span>
            </div>
            <div class="v10-drop-row">
              <h3>${b.name}</h3>
              <span class="v10-drop-price">HK$${b.priceHkd}</span>
            </div>
            <div class="v10-drop-note">${b.items}</div>
          </article>
        `).join("")}
      </div>
    </section>

    <section>
      <div class="v10-col-label" style="margin-bottom:14px">Individual Gear</div>
      <div class="v10-drop-grid v12-balanced-grid" data-count="${uniqueByName.length}">
        ${uniqueByName.map((item, idx) => `
          <article class="v10-drop-item" onclick="openProductModal('${item.id}')">
            ${renderShopPhotoReel("mem-reel-" + idx, item.gallery || [{ src: item.img || "ace_kit_squad.jpg", label: "Product" }], `<span class="v10-drop-flag">${item.tag}</span>`)}
            <div class="v10-drop-row">
              <h3>${item.name}</h3>
              <span class="v10-drop-price">HK$${item.priceHkd}</span>
            </div>
            <div class="v10-drop-note">Swipe photos · Tap to select size</div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

window.openProductModal = (itemId) => {
  const item = state.db.shopItems.find(x => x.id === itemId);
  if (!item) return;
  const isUniform = /uniform/i.test(item.name || "");
  const m = currentMember();
  const meas = (m && m.measurements) || {};
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <span class="pill pill-red">${item.tag}</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    ${(() => {
      const gal = item.gallery && item.gallery.length ? item.gallery : [{ src: item.img || "ace_kit_squad.jpg", label: "Product" }];
      return `
        <img id="prodMainImg" src="${gal[0].src}" alt="${item.name}" style="width:100%;height:220px;object-fit:cover;border-radius:6px;margin-bottom:8px" />
        ${gal.length > 1 ? `
          <div class="row-actions" style="gap:8px;margin-bottom:12px;overflow-x:auto">
            ${gal.map((g, i) => `
              <button type="button" onclick="document.getElementById('prodMainImg').src='${g.src}'" style="padding:0;border:1px solid var(--border);border-radius:4px;overflow:hidden;background:none;cursor:pointer;flex:0 0 auto;text-align:center">
                <img src="${g.src}" alt="${g.label}" style="width:64px;height:48px;object-fit:cover;display:block" />
                <div style="font-size:10px;padding:2px 4px;color:var(--muted)">${g.label}</div>
              </button>
            `).join("")}
          </div>
        ` : ""}
      `;
    })()}
    <h2 style="margin:0 0 4px">${item.name}</h2>
    <div class="kpi-val" style="font-size:22px;margin-bottom:10px">HK$${item.priceHkd}</div>
    <div class="notice" style="margin-bottom:10px"><strong>👥 Who Can Buy:</strong> ${item.whoCanBuy || "Active HKU Cheer Members"}</div>
    <div class="notice" style="margin-bottom:12px"><strong>📏 Size Guide &amp; Help:</strong> ${item.sizeGuide || "Standard fit — contact Team Co / ExCo for sizing help."}</div>
    <div class="form-group">
      <label>Select Your Size</label>
      <select id="prodSize" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
        ${(item.sizes || [item.size]).map(s => {
          const match = state.db.shopItems.find(x => x.name === item.name && x.size === s);
          const stockLabel = match && match.stock > 0 ? `${s} (${match.stock} in locker)` : `${s} (Pre-order — next batch)`;
          return `<option value="${s}">${stockLabel}</option>`;
        }).join("")}
      </select>
    </div>
    ${isUniform ? `
      <div style="border-top:1px solid var(--border);margin:12px 0;padding-top:12px">
        <div class="row-actions" style="justify-content:space-between;margin-bottom:6px">
          <strong style="font-size:13px">📏 Uniform Measurements (Auto-Saved to Admin Sizing Sheet)</strong>
          <span class="muted" style="font-size:11px">${meas.updatedAt ? `Last updated: ${meas.updatedAt}` : "First time — please fill in"}</span>
        </div>
        <div class="grid grid-2" style="gap:8px">
          <div class="form-group" style="margin-bottom:6px"><label style="font-size:11.5px">Chest / Bust (cm) *</label><input id="uChest" value="${meas.chestCm || ""}" placeholder="e.g. 88" /></div>
          <div class="form-group" style="margin-bottom:6px"><label style="font-size:11.5px">Waist (cm) *</label><input id="uWaist" value="${meas.waistCm || ""}" placeholder="e.g. 70" /></div>
          <div class="form-group" style="margin-bottom:6px"><label style="font-size:11.5px">Hip (cm) *</label><input id="uHip" value="${meas.hipCm || ""}" placeholder="e.g. 92" /></div>
          <div class="form-group" style="margin-bottom:6px"><label style="font-size:11.5px">Torso / Girth (cm) *</label><input id="uGirth" value="${meas.girthCm || ""}" placeholder="e.g. 148" /></div>
        </div>
        <div class="grid grid-3" style="gap:8px">
          <div class="form-group" style="margin-bottom:4px"><label style="font-size:11.5px">Shoe (EU)</label><input id="uShoe" value="${meas.shoeEu || ""}" placeholder="e.g. 39" /></div>
          <div class="form-group" style="margin-bottom:4px"><label style="font-size:11.5px">Top Size</label><input id="uTop" value="${meas.topSize || ""}" placeholder="XS–XL" /></div>
          <div class="form-group" style="margin-bottom:4px"><label style="font-size:11.5px">Skirt/Shorts Size</label><input id="uBottom" value="${meas.bottomSize || ""}" placeholder="XS–XL" /></div>
        </div>
      </div>
    ` : ""}
    <div class="row-actions" style="justify-content:flex-end;margin-top:14px">
      <button class="btn btn-sm" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary btn-sm" onclick="addProductToCart('${item.id}')">Add to Cart (HK$${item.priceHkd})</button>
    </div>
  `);
};

window.openBundleModal = (bundleId) => {
  const b = state.db.bundles.find(x => x.id === bundleId);
  if (!b) return;
  const hasShoes = b.id === "BND-01";
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <span class="pill pill-green">Save HK$${b.saveHkd}</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <img src="${b.img}" alt="${b.name}" style="width:100%;height:160px;object-fit:cover;border-radius:10px;margin-bottom:10px" />
    <h2 style="margin:0 0 4px">${b.name}</h2>
    <p class="muted" style="margin-bottom:10px">Choose your size for each item below:</p>
    <div class="form-group">
      <label>1. HKU Cheer Society T-Shirt Size</label>
      <select id="bTeeSize" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
        <option>XS</option><option>S</option><option selected>M</option><option>L</option><option>XL</option>
      </select>
    </div>
    <div class="form-group">
      <label>2. Taiwan Cheer Shorts Size</label>
      <select id="bShortsSize" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
        <option>XS</option><option>S</option><option selected>M</option><option>L</option>
      </select>
    </div>
    ${hasShoes ? `
      <div class="form-group">
        <label>3. Copter Cheer Shoes Size (EU)</label>
        <select id="bShoeSize" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
          <option>EU 36</option><option>EU 37</option><option selected>EU 38</option><option>EU 39</option><option>EU 40</option><option>EU 41</option><option>EU 42</option>
        </select>
      </div>` : ""}
    <div class="row-actions" style="justify-content:flex-end;margin-top:14px">
      <button class="btn btn-sm" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary btn-sm" onclick="addBundleToCart('${b.id}')">Add Bundle to Cart (HK$${b.priceHkd})</button>
    </div>
  `);
};

window.addProductToCart = (itemId) => {
  const item = state.db.shopItems.find(x => x.id === itemId);
  const size = document.getElementById("prodSize")?.value || item.size;
  if (/uniform/i.test(item.name || "")) {
    const chestCm = document.getElementById("uChest")?.value.trim() || "";
    const waistCm = document.getElementById("uWaist")?.value.trim() || "";
    const hipCm = document.getElementById("uHip")?.value.trim() || "";
    const girthCm = document.getElementById("uGirth")?.value.trim() || "";
    const shoeEu = document.getElementById("uShoe")?.value.trim() || "";
    const topSize = document.getElementById("uTop")?.value.trim() || size;
    const bottomSize = document.getElementById("uBottom")?.value.trim() || size;
    if (!chestCm || !waistCm || !hipCm) {
      toast("Please fill in Chest, Waist & Hip measurements before ordering uniform.");
      return;
    }
    const m = currentMember();
    if (m) {
      m.measurements = {
        chestCm, waistCm, hipCm, girthCm, shoeEu, topSize, bottomSize,
        updatedAt: new Date().toISOString().slice(0, 10)
      };
      logAudit(m.name, `Submitted uniform measurements via Store order (Chest ${chestCm} / Waist ${waistCm} / Hip ${hipCm})`, "Stock");
    }
  }
  state.cart.push({ id: "C-" + Date.now(), itemId: item.id, name: item.name, size, priceHkd: item.priceHkd });
  closeModal();
  toast(`Added ${item.name} (${size}) to Cart! 🛒${/uniform/i.test(item.name || "") ? " Measurements auto-saved." : ""}`);
  render();
};

window.addBundleToCart = (bundleId) => {
  const b = state.db.bundles.find(x => x.id === bundleId);
  const tee = document.getElementById("bTeeSize")?.value || "M";
  const shorts = document.getElementById("bShortsSize")?.value || "M";
  const shoes = document.getElementById("bShoeSize")?.value;
  const sizes = shoes ? `Tee ${tee}, Shorts ${shorts}, Shoes ${shoes}` : `Tee ${tee}, Shorts ${shorts}`;
  state.cart.push({ id: "C-" + Date.now(), itemId: b.id, name: b.name, size: sizes, priceHkd: b.priceHkd });
  closeModal();
  toast(`Added ${b.name} to Cart! 🛒`);
  render();
};

window.openCartModal = () => {
  const total = state.cart.reduce((s, x) => s + x.priceHkd, 0);
  showModal(`
    <div style="color:#111116">
      <div class="row-actions" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0;color:#111116">Shopping Cart (${state.cart.length})</h3>
        <button class="btn btn-sm" onclick="closeModal()">✕</button>
      </div>
      ${state.cart.length === 0 ? `<p class="muted">Your cart is empty. Tap any product or bundle to add items!</p>` : `
        <div>
          ${state.cart.map((c, idx) => `
            <div class="att-row" style="padding:10px 0;border-bottom:1px solid #e4e4e7;color:#111116">
              <div><strong style="color:#111116">${c.name}</strong><div style="font-size:12px;color:#52525b">Size: ${c.size}</div></div>
              <div class="row-actions" style="gap:8px">
                <strong style="color:#111116">HK$${c.priceHkd}</strong>
                <button class="btn btn-sm" onclick="removeFromCart(${idx})">✕</button>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="row-actions" style="justify-content:space-between;margin:14px 0;color:#111116">
          <strong style="color:#111116">Total</strong>
          <strong style="font-size:20px;color:var(--primary)">HK$${total}</strong>
        </div>
        <div class="row-actions" style="justify-content:flex-end">
          <button class="btn btn-sm" onclick="closeModal()">Keep Shopping</button>
          <button class="btn btn-primary btn-sm" onclick="checkoutCart()">Checkout &amp; Pay Now (HK$${total})</button>
        </div>
      `}
    </div>
  `);
};

window.removeFromCart = (idx) => {
  state.cart.splice(idx, 1);
  render();
  openCartModal();
};

window.checkoutCart = () => {
  if (!state.cart.length) return;
  const m = currentMember();
  const total = state.cart.reduce((s, x) => s + x.priceHkd, 0);
  const summary = state.cart.map(c => `${c.name} (${c.size})`).join(" + ");
  const invId = "INV-" + (101 + state.db.invoices.length);
  const ref = "CART-" + Math.floor(1000 + Math.random() * 9000);
  state.cart.forEach(c => {
    state.db.orders.unshift({
      id: "ORD-" + (200 + state.db.orders.length + 1), personName: m.name,
      item: c.name, size: c.size, location: "Locker", amountHkd: c.priceHkd, status: "Awaiting PayMe/FPS"
    });
  });
  state.db.invoices.unshift({
    id: invId, personId: m.id, personName: m.name, itemType: "Store Cart",
    feeType: summary, period: "2026–27", amountHkd: total, paidAmountHkd: 0, lateFeeHkd: 0,
    paymentMethod: "PayMe", uniqueRef: ref, dueDate: "2026-12-20", status: "unpaid",
    proofFile: null, receiptNo: null, verifiedBy: null, note: `${state.cart.length} item(s) from Store Cart`
  });
  logAudit(m.name, `Checked out Store Cart (${state.cart.length} items, HK$${total}) -> ${invId}`, "Finance");
  state.cart = [];
  render();
  openUploadProofModal(invId);
};

window.confirmBundleOrder = (bundleId) => {
  const m = currentMember();
  const b = state.db.bundles.find(x => x.id === bundleId);
  const tee = document.getElementById("bTeeSize")?.value || "M";
  const shorts = document.getElementById("bShortsSize")?.value || "M";
  const shoes = document.getElementById("bShoeSize")?.value;
  const sizes = shoes ? `Tee ${tee}, Shorts ${shorts}, Shoes ${shoes}` : `Tee ${tee}, Shorts ${shorts}`;
  const invId = "INV-" + (101 + state.db.invoices.length);
  const ref = "BND-" + Math.floor(1000 + Math.random() * 9000);
  state.db.invoices.unshift({
    id: invId, personId: m.id, personName: m.name,
    itemType: "Bundle", feeType: `${b.name} (${sizes})`, period: "2026–27",
    amountHkd: b.priceHkd, paidAmountHkd: 0, lateFeeHkd: 0, paymentMethod: "PayMe",
    uniqueRef: ref, dueDate: "2026-12-20", status: "unpaid", proofFile: null, receiptNo: null, verifiedBy: null, note: "Kit Bundle"
  });
  render();
  openUploadProofModal(invId);
};

window.confirmProductOrder = (itemId) => {
  const size = document.getElementById("prodSize")?.value || "M";
  placeFakeOrder(itemId, size);
  const newestInv = state.db.invoices[0];
  if (newestInv) openUploadProofModal(newestInv.id);
};

window.placeFakeOrder = (itemId) => {
  const m = currentMember();
  const item = state.db.shopItems.find(x => x.id === itemId);
  if (!item || item.stock <= 0) return;
  const total = item.priceHkd + (item.depositHkd || 0);
  const ref = (item.isRental ? "RENT-" : "MERCH-") + Math.floor(1000 + Math.random() * 9000);
  item.stock = Math.max(0, item.stock - 1);
  state.db.orders.unshift({
    id: "ORD-" + (200 + state.db.orders.length + 1), personName: m.name,
    item: item.name, size: item.size, location: item.location, amountHkd: total, status: "Awaiting PayMe/FPS"
  });
  state.db.invoices.unshift({
    id: "INV-" + (100 + state.db.invoices.length + 1), personId: m.id, personName: m.name,
    itemType: item.isRental ? "Shoe Rental" : "Merch IOU", feeType: item.name, period: "2026–27",
    amountHkd: total, paidAmountHkd: 0, lateFeeHkd: 0, paymentMethod: "PayMe",
    uniqueRef: ref, dueDate: "2026-12-20", status: "unpaid", proofFile: null, receiptNo: null, verifiedBy: null,
    note: item.depositHkd ? `Includes $${item.depositHkd} refundable deposit` : `From ${item.location}`
  });
  logAudit(m.name, `Ordered ${item.name} (${item.location}) -> Invoice ${ref}`);
  toast(`Added to Easy Pay & Receipts (${ref})!`);
  render();
};

window.adjustStock = (itemId, delta) => {
  const item = state.db.shopItems.find(x => x.id === itemId);
  if (!item) return;
  const reason = prompt(`Reason for ${delta > 0 ? "adding (+1)" : "deducting (-1)"} "${item.name}"?`, delta > 0 ? "Restocked / returned" : "Used at training / handed out");
  if (reason === null) return;
  item.stock = Math.max(0, item.stock + delta);
  const ts = new Date().toISOString().slice(0, 16).replace("T", " ");
  state.db.stockHistory = state.db.stockHistory || [];
  state.db.stockHistory.unshift({
    ts, actor: state.userName || state.role, item: `${item.name} (${item.size})`,
    delta: delta > 0 ? `+${delta}` : `${delta}`, reason: reason.trim() || "Manual adjustment"
  });
  logAudit(state.userName || state.role, `Stock ${delta > 0 ? "+" : ""}${delta} for ${item.name} (${item.location}) -> ${item.stock} · Reason: ${reason.trim() || "—"}`, "Stock");
  toast(`Stock updated (${delta > 0 ? "+1" : "-1"}) & logged to history!`);
  render();
};

window.openEditStoreItemModal = (itemId) => {
  const item = itemId ? state.db.shopItems.find(x => x.id === itemId) : null;
  const isP = state.role === "p_fin" || state.role === "admin";
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <h3 style="margin:0">${item ? "Edit Store Item / Service" : "Add Store Item / Service"}</h3>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="warn" style="margin-bottom:12px;font-size:12.5px">
      ⚠ ${isP ? "Publishing as P / Admin will update the live Member Store immediately." : "Edits by ExCo are saved as <strong>Pending P Approval</strong> and won't go live until P approves."}
    </div>
    <div class="form-group"><label>Item / Service Name</label><input id="edName" value="${item ? item.name : ""}" required placeholder="e.g. Fall Season Training Pass" /></div>
    <div class="grid grid-2">
      <div class="form-group"><label>Price (HK$)</label><input id="edPrice" type="number" value="${item ? item.priceHkd : 120}" required /></div>
      <div class="form-group">
        <label>Storage Location</label>
        <select id="edLoc" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
          ${["Locker — Top", "Locker — Middle", "Locker — Bottom", "Char's Home"].map(l => `<option ${item && item.location === l ? "selected" : ""}>${l}</option>`).join("")}
        </select>
      </div>
    </div>
    <div class="checkbox-row"><input id="edInternal" type="checkbox" ${item && item.internalOnly ? "checked" : ""} /><span>Internal Only (hide from Member Store; case-by-case)</span></div>
    <div class="row-actions" style="justify-content:flex-end;margin-top:14px">
      <button class="btn btn-sm" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary btn-sm" onclick="saveStoreItem('${itemId || ""}')">${isP ? "Save & Publish" : "Submit for P Approval"}</button>
    </div>
  `);
};

window.saveStoreItem = (itemId) => {
  const editor = state.userName || state.role;
  const name = document.getElementById("edName").value.trim() || "New Item";
  const priceHkd = Number(document.getElementById("edPrice").value) || 0;
  const location = document.getElementById("edLoc").value;
  const internalOnly = document.getElementById("edInternal").checked;
  if (itemId) {
    const item = state.db.shopItems.find(x => x.id === itemId);
    if (item) {
      item.name = name; item.priceHkd = priceHkd; item.location = location; item.internalOnly = internalOnly;
      item.approvalStatus = "pending_p";
      item.editedBy = editor;
    }
  } else {
    state.db.shopItems.unshift({
      id: "STK-" + (state.db.shopItems.length + 1), name, category: "Shop", size: "Standard", sizes: ["Standard"],
      sizeGuide: "Standard", img: "ace_kit_squad.jpg", location, priceHkd, stock: 10, tag: "Service / Merch",
      isRental: false, internalOnly, depositHkd: 0, approvalStatus: "pending_p", editedBy: editor
    });
  }
  logAudit(editor, `${itemId ? "Edited" : "Added"} store item "${name}" (HK$${priceHkd}) — Pending 2nd Check (Dual-Control)`, "Stock");
  closeModal();
  toast("Saved! Waiting for a 2nd ExCo / Fin reviewer to check & approve.");
  render();
};

window.approveStoreItem = (itemId) => {
  const item = state.db.shopItems.find(x => x.id === itemId);
  if (!item) return;
  const reviewer = state.userName || state.role;
  if (item.editedBy && item.editedBy === reviewer) {
    toast("Dual-control rule: A second ExCo / Fin reviewer must check your edit!");
    return;
  }
  item.approvalStatus = "approved";
  logAudit(reviewer, `Second-checked & approved store item "${item.name}"`, "Stock");
  toast(`Second check passed! "${item.name}" is now live.`);
  render();
};

window.handOutUnpaid = (itemId) => {
  const item = state.db.shopItems.find(x => x.id === itemId);
  if (!item || item.stock <= 0) { toast("Out of stock!"); return; }
  const memberName = prompt(`Hand Out (Pay Later / IOU) — Which member took "${item.name}"?`, state.db.people[0]?.name || "Alex Chan");
  if (!memberName) return;
  const note = prompt("Add a short note (e.g. 'Borrowed at Thu training, will PayMe by Fri'):", "Handed out at training — PayMe later") || "Pay later IOU";
  const m = state.db.people.find(p => p.name.toLowerCase().includes(memberName.toLowerCase())) || state.db.people[0];
  const total = item.priceHkd + (item.depositHkd || 0);
  const ref = (item.isRental ? "RENT-" : "IOU-") + Math.floor(1000 + Math.random() * 9000);
  item.stock = Math.max(0, item.stock - 1);
  state.db.stockHistory = state.db.stockHistory || [];
  state.db.stockHistory.unshift({
    ts: new Date().toISOString().slice(0, 16).replace("T", " "),
    actor: state.userName || state.role, item: `${item.name} (${item.size})`,
    delta: "-1 (IOU)", reason: `Handed out to ${m.name} · ${note}`
  });
  state.db.orders.unshift({
    id: "ORD-" + (200 + state.db.orders.length + 1), personName: m.name,
    item: item.name, size: item.size, location: item.location, amountHkd: total, status: `Handed Out (IOU · ${note})`
  });
  state.db.invoices.unshift({
    id: "INV-" + (100 + state.db.invoices.length + 1), personId: m.id, personName: m.name,
    itemType: item.isRental ? "Shoe Rental" : "Merch IOU", feeType: item.name, period: "2026–27",
    amountHkd: total, paidAmountHkd: 0, lateFeeHkd: 0, paymentMethod: "PayMe",
    uniqueRef: ref, dueDate: "2026-12-20", status: "unpaid", proofFile: null, receiptNo: null, verifiedBy: null,
    note: `Handed out from ${item.location} (unpaid)`
  });
  logAudit(state.userName || state.role, `Handed out ${item.name} to ${m.name} (Unpaid IOU ${ref})`);
  toast(`Stock -1 & added HK$${total} IOU to ${m.name}'s balance!`);
  render();
};

window._invCat = "All";
window._invLoc = "All";
function viewCrmShopOrders() {
  const categories = ["All", "Shop", "Equipment", "Stationery", "Event Materials", "Documents"];
  const locations = ["All", "Locker — Top", "Locker — Middle", "Locker — Bottom", "Char's Home", "With Mikail"];
  const filtered = state.db.shopItems.filter(i => {
    const cat = i.category || "Shop";
    if (window._invCat !== "All" && cat !== window._invCat) return false;
    if (window._invLoc !== "All" && i.location !== window._invLoc) return false;
    return true;
  });
  return `
    <div class="card" style="margin-bottom:18px">
      <div class="row-actions" style="justify-content:space-between;margin-bottom:12px;flex-wrap:wrap">
        <div>
          <h2 style="margin:0">Locker Storage, Inventory &amp; Store Catalog</h2>
          <span class="muted">Filter by item type or storage location. Every <strong>-/+</strong> adjustment requires a reason; store/price edits require a <strong>Second Check</strong> (even when edited by P).</span>
        </div>
        <div class="row-actions" style="gap:6px;flex-wrap:wrap">
          <button class="btn btn-sm" onclick="exportUniformMeasurementsCsv()">📏 Export Uniform Measurements CSV</button>
          <button class="btn btn-primary btn-sm" onclick="openEditStoreItemModal(null)">+ Add Item / Storage Entry</button>
        </div>
      </div>
      <div class="row-actions" style="gap:6px;flex-wrap:wrap;margin-bottom:8px">
        <strong style="font-size:12px;color:var(--muted)">Type:</strong>
        ${categories.map(c => `<button class="btn btn-sm ${window._invCat === c ? "btn-primary" : ""}" onclick="window._invCat='${c}';render()">${c}</button>`).join("")}
      </div>
      <div class="row-actions" style="gap:6px;flex-wrap:wrap;margin-bottom:12px">
        <strong style="font-size:12px;color:var(--muted)">Location:</strong>
        ${locations.map(l => `<button class="btn btn-sm ${window._invLoc === l ? "btn-active" : ""}" onclick="window._invLoc=${JSON.stringify(l)};render()">${l}</button>`).join("")}
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Location</th><th>Category &amp; Item</th><th>Size</th><th>Price</th><th>Stock (+/-)</th><th>Actions</th></tr></thead>
          <tbody>
            ${filtered.map(i => `
              <tr style="${i.approvalStatus === 'pending_p' ? 'background:var(--amber-soft)' : ''}">
                <td><span class="pill ${i.location.includes("Char") || i.location.includes("Mikail") ? "pill-blue" : "pill-gray"}">${i.location}</span></td>
                <td>
                  <span class="pill pill-gray" style="font-size:10.5px;margin-right:4px">${i.category || "Shop"}</span>
                  <strong>${i.name}</strong>
                  ${i.internalOnly ? `<span class="pill pill-gray" style="margin-left:4px;font-size:11px">Internal Only</span>` : ""}
                  ${i.approvalStatus === "pending_p" ? `<span class="pill pill-amber" style="margin-left:4px;font-size:11px">⏳ Pending 2nd Check</span>` : ""}
                </td>
                <td>${i.size}</td>
                <td>${i.priceHkd ? `HK$${i.priceHkd}${i.depositHkd ? ` (+$${i.depositHkd})` : ""}` : `<span class="muted">Not for sale</span>`}</td>
                <td>
                  <div class="row-actions" style="gap:6px">
                    <button class="btn btn-sm" onclick="adjustStock('${i.id}', -1)">−</button>
                    <strong style="min-width:22px;text-align:center">${i.stock}</strong>
                    <button class="btn btn-sm" onclick="adjustStock('${i.id}', 1)">+</button>
                  </div>
                </td>
                <td>
                  <div class="row-actions" style="gap:6px">
                    <button class="btn btn-sm" onclick="openEditStoreItemModal('${i.id}')">Edit</button>
                    ${i.approvalStatus === "pending_p" ? `<button class="btn btn-primary btn-sm" onclick="approveStoreItem('${i.id}')">2nd Check ✓</button>` : ""}
                    ${i.priceHkd ? `<button class="btn btn-primary btn-sm" title="Give item now & create an unpaid IOU invoice in member's Easy Pay" onclick="handOutUnpaid('${i.id}')">Hand Out (IOU)</button>` : ""}
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="grid grid-2" style="align-items:start">
      <div class="card">
        <h3>Stock Adjustment History (With Reasons)</h3>
        <div class="table-wrap" style="margin-top:8px">
          <table>
            <thead><tr><th>Time</th><th>Who</th><th>Item</th><th>Δ</th><th>Reason / Note</th></tr></thead>
            <tbody>
              ${(state.db.stockHistory || []).map(h => `
                <tr><td><code>${h.ts}</code></td><td>${h.actor}</td><td><strong>${h.item}</strong></td><td><strong>${h.delta}</strong></td><td class="muted">${h.reason}</td></tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>Recent Orders &amp; Unpaid Handouts (IOU)</h3>
        <div class="table-wrap" style="margin-top:8px">
          <table>
            <thead><tr><th>Order</th><th>Member</th><th>Item</th><th>Amt</th><th>Status / Note</th></tr></thead>
            <tbody>
              ${state.db.orders.map(o => `
                <tr>
                  <td>${o.id}</td><td><strong>${o.personName}</strong></td><td>${o.item} (${o.size})</td>
                  <td>HK$${o.amountHkd}</td>
                  <td><span class="pill ${o.status.includes("Paid") ? "pill-green" : "pill-amber"}">${o.status}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

window._mediaFilter = "all";
function viewMemberMedia() {
  const cats = [
    { id: "all", label: "All Media" },
    { id: "training", label: "Training Clips" },
    { id: "social", label: "Socials" },
    { id: "competition", label: "Competitions" },
    { id: "showcase", label: "Showcases" }
  ];
  const list = (state.db.mediaLibrary || []).filter(m => window._mediaFilter === "all" || m.category === window._mediaFilter);
  const isStaff = ["exco", "p_fin", "admin", "coach"].includes(state.role);
  return `
    <div class="card" style="margin-bottom:18px">
      <div class="row-actions" style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">
        <div>
          <h2 style="margin:0">Teammate Media Vault (Photos &amp; Videos)</h2>
          <span class="muted">24-hour post-session media drops — Public highlights + private Teammates-Only training reps.</span>
        </div>
        <button class="btn btn-primary btn-sm" onclick="openMediaUploadModal()">+ Upload / Tag Highlight</button>
      </div>
      <div class="flat-tabs">
        ${cats.map(c => `<button class="flat-tab ${window._mediaFilter === c.id ? "active" : ""}" onclick="window._mediaFilter='${c.id}';render()">${c.label}</button>`).join("")}
      </div>
      <div class="grid grid-3" style="gap:14px">
        ${list.map(item => `
          <div class="hub-media-card">
            <div style="position:relative;aspect-ratio:16/10;background:#0a0a0d;overflow:hidden">
              <img src="${item.poster || item.src}" alt="${item.title}" style="width:100%;height:100%;object-fit:cover;display:block" />
              <span style="position:absolute;top:8px;left:8px;font-size:10.5px;font-weight:700;padding:3px 8px;border-radius:999px;background:rgba(10,10,13,0.72);backdrop-filter:blur(10px);color:#fff">${item.visibility === "member" ? "🔒 Teammates Only" : "🌐 Public"}</span>
              ${item.type === "video" ? `<span style="position:absolute;top:8px;right:8px;font-size:10.5px;font-weight:700;padding:3px 8px;border-radius:999px;background:var(--primary);color:#fff">▶ Video</span>` : ""}
              ${isStaff && item.placeholder ? `<span style="position:absolute;bottom:8px;left:8px;font-size:10px;font-weight:700;padding:2px 7px;border-radius:6px;background:#f59e0b;color:#111">⚠ Temp Photo (${item.id})</span>` : ""}
            </div>
            <div style="padding:12px">
              <div style="font-size:11.5px;color:var(--muted);margin-bottom:4px">${item.year} · ${item.category.toUpperCase()}</div>
              <strong style="font-size:14px;display:block;margin-bottom:8px">${item.title}</strong>
              <div class="row-actions" style="justify-content:space-between;gap:6px">
                <span class="muted" style="font-size:11.5px">${(item.tags || []).map(t => "#" + t).join(" ")}</span>
                <button class="btn btn-sm" style="font-size:11px;padding:4px 8px" onclick="toast('Saved ${item.title} for IG Story (@hkucheerleading)!')">📱 Save for IG</button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

window.openMediaUploadModal = () => {
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <h3 style="margin:0">Upload / Tag Event or Training Media</h3>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="submitVaultMedia(event)">
      <div class="form-group"><label>Title *</label><input id="vmTitle" required placeholder="e.g. Thu Class First Clean Prep (Group 2)" /></div>
      <div class="grid grid-2">
        <div class="form-group">
          <label>Category</label>
          <select id="vmCat" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
            <option value="training">Training</option><option value="social">Social</option><option value="competition">Competition</option><option value="showcase">Showcase</option>
          </select>
        </div>
        <div class="form-group">
          <label>Visibility</label>
          <select id="vmVis" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
            <option value="member">🔒 Teammates Only</option><option value="public">🌐 Public Site</option>
          </select>
        </div>
      </div>
      <div class="form-group"><label>Photo or Video Clip *</label><input id="vmFile" type="file" accept="image/*,video/*" required /></div>
      <div class="row-actions" style="justify-content:flex-end;margin-top:12px">
        <button class="btn btn-sm" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" type="submit">Add to Media Vault</button>
      </div>
    </form>
  `, { lockBackdrop: true });
};

window.submitVaultMedia = (e) => {
  e.preventDefault();
  const title = document.getElementById("vmTitle").value.trim();
  const category = document.getElementById("vmCat").value;
  const visibility = document.getElementById("vmVis").value;
  const f = document.getElementById("vmFile")?.files?.[0];
  const isVid = f && f.type.startsWith("video/");
  const url = f ? URL.createObjectURL(f) : "training_mats.jpg";
  state.db.mediaLibrary.unshift({
    id: "MED-" + String(state.db.mediaLibrary.length + 1).padStart(3, "0"),
    eventId: null, title, type: isVid ? "video" : "photo", category, visibility, year: 2026,
    src: url, poster: isVid ? "training_mats.jpg" : null, storage: "r2", placements: ["vault"], tags: [category], placeholder: false
  });
  logAudit(state.userName || "Member", `Uploaded ${isVid ? "video" : "photo"} "${title}" to Media Vault (${visibility})`, "Ops");
  closeModal();
  toast("Added to Media Vault!");
  render();
};

function viewMemberProfile() {
  const m = currentMember();
  return `
    <div class="grid grid-2" style="align-items:start">
      <div class="card">
        <div class="row-actions" style="justify-content:space-between;margin-bottom:8px">
          <h2 style="margin:0">My Profile, Athlete Info &amp; Forms</h2>
        </div>
        <div class="row-actions" style="gap:12px;margin-bottom:12px;align-items:center">
          ${avatarHtml(m, 52)}
          <div>
            <div><strong>${m.name}</strong> · <code>${m.username}</code> · UID <code>${m.hkuUid}</code></div>
            <div class="muted" style="font-size:12px;margin-top:2px">Official headshot managed internally by ExCo / Coach after your first practice.</div>
          </div>
        </div>
        <form onsubmit="saveMemberProfile(event)" style="margin-top:10px">
          <div class="form-group"><label>Emergency Contact</label><input id="mpEmerg" value="${m.emergencyContact}" required /></div>
          <div class="grid grid-2">
            <div class="form-group"><label>Height (cm) · Coach-Only</label><input id="mpH" type="number" value="${m.heightCm}" required /></div>
            <div class="form-group"><label>Weight (kg) · Coach-Only</label><input id="mpW" type="number" value="${m.weightKg}" required /></div>
          </div>
          <div class="form-group"><label>Medical Info / Injuries (Personal &amp; Coach-Only)</label><input id="mpMed" value="${m.medicalInfo || ''}" placeholder="e.g. Asthma, ankle sprain, allergies" /></div>
          <div class="form-group"><label>Season General Sensing (Auto-fills Final Confirm)</label><input id="mpAvail" value="${m.usualAvail}" required /></div>
          <button class="btn btn-primary btn-sm" type="submit">Save My Info</button>
        </form>
        <hr style="border:none;border-top:1px solid var(--border);margin:14px 0" />
        <div class="row-actions" style="justify-content:space-between">
          <div>
            <strong>Indemnity &amp; Health Waiver:</strong>
            <span class="pill ${m.waiverSigned ? 'pill-green' : 'pill-red'}">${m.waiverSigned ? 'Signed ✓' : 'Not Signed'}</span>
          </div>
          ${m.waiverSigned
            ? `<button class="btn btn-sm" onclick="viewMySignedWaiver()">📄 View My Signed Waiver</button>`
            : `<button class="btn btn-primary btn-sm" onclick="signWaiverNow()">Sign Waiver Now</button>`}
        </div>
        ${m.isUnder18 ? `<p style="margin-top:8px"><strong>Under-18 Parent Consent:</strong> <span class="pill ${m.parentConsent === "pending" ? "pill-amber" : "pill-green"}">${m.parentConsent}</span></p>` : ""}
        <div class="checkbox-row" style="margin-top:10px">
          <input type="checkbox" ${m.optInNewsletter !== false ? "checked" : ""} onchange="toggleNewsletterOptIn()" />
          <span>Receive HKU Cheer Newsletter &amp; Marketing Broadcasts (uncheck to opt out anytime; essential training/fee notices still sent)</span>
        </div>
      </div>

      <div class="card">
        <h2>Change Password &amp; Account</h2>
        <p class="muted">Default password is your HKU UID (<code>${m.hkuUid}</code>). You can change it anytime below.</p>
        <form onsubmit="handleChangePassword(event)" style="margin-top:12px">
          <div class="form-group"><label>New Password</label><input id="newPw1" type="password" required placeholder="Enter new password" /></div>
          <div class="form-group"><label>Confirm New Password</label><input id="newPw2" type="password" required placeholder="Confirm new password" /></div>
          <button class="btn btn-primary btn-sm" type="submit">Update Password</button>
        </form>
        <hr style="border:none;border-top:1px solid var(--border);margin:18px 0" />
        <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
          <span class="muted" style="font-size:12.5px">Signed in as <strong>${state.userName || m.name}</strong></span>
          <div class="row-actions" style="gap:8px">
            <button class="btn btn-sm" onclick="setTab('login')">Switch Account</button>
            <button class="btn btn-primary btn-sm" onclick="logout()">Log Out</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

window.saveMemberProfile = (e) => {
  e.preventDefault();
  const m = currentMember();
  m.emergencyContact = document.getElementById("mpEmerg").value.trim();
  m.heightCm = Number(document.getElementById("mpH").value) || m.heightCm;
  const newW = Number(document.getElementById("mpW").value) || m.weightKg;
  if (newW !== m.weightKg || !m.weightUpdatedAt) m.weightUpdatedAt = new Date().toISOString().slice(0, 10);
  m.weightKg = newW;
  m.medicalInfo = document.getElementById("mpMed").value.trim();
  m.usualAvail = document.getElementById("mpAvail").value.trim();
  logAudit(m.name, "Updated personal profile / medical info", "Ops");
  toast("Profile & medical info saved!");
  render();
};

window.toggleNewsletterOptIn = () => {
  const m = currentMember();
  m.optInNewsletter = m.optInNewsletter === false ? true : false;
  toast(m.optInNewsletter ? "Subscribed to HKU Cheer Newsletter!" : "Opted out of marketing newsletters ✓");
  render();
};

window.signWaiverNow = () => {
  const m = currentMember();
  const conditions = [
    "G6PD deficiency", "Asthma", "Epilepsy", "Fits due to fever",
    "Kidney / Heart / Blood disease", "Diabetes", "Hearing defect",
    "Drug / Vaccine / Food Allergies", "Tuberculosis", "Minor / Major Operation"
  ];
  const prev = m.declaredConditions || [];
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:8px">
      <span class="pill pill-red">PRE-TRAINING SAFETY GATE · APPENDIX E</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <h2 style="margin:0 0 4px">Auto-Generated Health Declaration &amp; Waiver</h2>
    <p class="muted" style="font-size:12.5px;margin:0 0 10px">Required once per session before your first taster or paid training. Info is Coach-only.</p>
    <form onsubmit="submitAppendixEWaiver(event)" style="max-height:62vh;overflow-y:auto;padding-right:4px">
      <div class="form-group">
        <label>1. Tick ANY medical condition you have ever had (leave unticked if none)</label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:4px;font-size:12.5px">
          ${conditions.map(c => `<label style="display:flex;align-items:center;gap:6px"><input name="aeCond" type="checkbox" value="${c}" ${prev.includes(c) ? "checked" : ""} /> ${c}</label>`).join("")}
        </div>
      </div>
      <div class="form-group"><label>Details / Medication / Special Needs (if any)</label><input id="aeMed" value="${m.medicalInfo || ""}" placeholder="e.g. Asthma inhaler, ankle sprain, or N/A" /></div>
      <div class="form-group"><label>Emergency Contact Person (Name, Relationship &amp; Phone) *</label><input id="aeEcp" required value="${m.emergencyContact || ""}" placeholder="e.g. Mrs. Chan (Mother) · 9123 4567" /></div>
      <div class="checkbox-row"><input type="checkbox" required /><span>I have read, understood, and agreed to the HKU Cheerleading Society Appendix E Waiver.</span></div>
      <div class="checkbox-row"><input type="checkbox" required /><span>I declare that all health &amp; contact information provided above is true, complete, and accurate.</span></div>
      <div class="form-group" style="margin-top:8px"><label>E-Signature (Type Full Legal Name) *</label><input id="aeSig" required value="${m.name}" style="font-style:italic" /></div>
      <div class="row-actions" style="justify-content:flex-end;margin-top:12px">
        <button class="btn btn-sm" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" type="submit">Generate &amp; Sign Appendix E</button>
      </div>
    </form>
  `, { lockBackdrop: true });
};

window.submitAppendixEWaiver = (e) => {
  e.preventDefault();
  const m = currentMember();
  m.declaredConditions = Array.from(document.querySelectorAll('input[name="aeCond"]:checked')).map(el => el.value);
  m.medicalInfo = document.getElementById("aeMed").value.trim() || "N/A";
  m.emergencyContact = document.getElementById("aeEcp").value.trim();
  m.waiverSignature = document.getElementById("aeSig").value.trim() || m.name;
  m.waiverSignedAt = new Date().toISOString().slice(0, 10);
  m.waiverSigned = true;
  logAudit(m.name, `Signed Auto-Generated Appendix E Health Declaration & Waiver (${m.waiverSignedAt})`, "Ops");
  closeModal();
  toast("Official Appendix E Health Declaration & Waiver signed ✓");
  render();
};

window.handleChangePassword = (e) => {
  e.preventDefault();
  const p1 = document.getElementById("newPw1").value;
  const p2 = document.getElementById("newPw2").value;
  if (p1 !== p2) { toast("Passwords do not match!"); return; }
  toast("Password updated successfully!");
  e.target.reset();
};

function initials(name) {
  return String(name || "?").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

function viewCrmDash() {
  const canFin = ["fin", "president", "p_fin", "admin"].includes(state.role);
  const pendingProofs = canFin ? state.db.invoices.filter(i => i.status === "proof_submitted") : [];
  const unpaidCount = state.db.invoices.filter(i => i.status !== "verified_paid").length;
  const needBookers = state.db.bookings.filter(b => b.status === "Needs Bookers" || b.status === "Slip Uploaded (AI Draft)");
  const openDdls = state.db.ddlItems.filter(d => !d.done);
  const activeFlags = state.db.auditLog.filter(a => (a.processStatus || "").startsWith("🚩") || a.flagged);
  const u18Pending = state.db.people.filter(p => p.isUnder18 && p.parentConsent === "pending").length;

  const queue = [
    ...pendingProofs.map(i => ({ badge: "Fin Sec", color: "pill-red", title: `Verify ${i.paymentMethod} proof — ${i.personName} (HK$${i.amountHkd})`, sub: `${i.feeType} · Ref ${i.uniqueRef}`, action: `setTab('crm_finance')`, cta: "Review Proof →" })),
    ...needBookers.map(b => ({ badge: "LCSD Ops", color: "pill-blue", title: `${b.status}: ${b.slot}`, sub: b.venue, action: `setTab('crm_bookings')`, cta: "Open Bookings →" })),
    ...openDdls.slice(0, 3).map(d => ({ badge: d.owner, color: "pill-amber", title: d.title, sub: `Due ${d.date} · ${d.category}`, action: `setTab('crm_ddl')`, cta: "View DDL →" })),
    ...activeFlags.slice(0, 2).map(a => ({ badge: "Flagged", color: "pill-red", title: a.action, sub: `${a.ts} · ${a.processStatus || "🚩 Flagged"}`, action: `setTab('crm_audit')`, cta: "Inspect Flag →" }))
  ];

  return `
    <div class="card bento-aurora" style="margin-bottom:18px">
      <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div>
          <h2 style="margin:0 0 4px;border-bottom:none;padding-bottom:0">ExCo Ops Dashboard</h2>
          <div class="muted" style="font-size:13.5px">Session 2026–27 · Action-first overview for <strong>${state.userName || state.role}</strong></div>
        </div>
        <div class="row-actions" style="gap:8px">
          <button class="btn btn-sm" onclick="navigator.clipboard?.writeText(location.origin + '/partners/#partners-quote');toast('Copied Partner Quote Link!')">Copy Quote Link</button>
          <button class="btn btn-primary btn-sm" onclick="setTab('crm_attendance')">Take Attendance</button>
        </div>
      </div>
    </div>

    <div class="grid grid-4" style="margin-bottom:18px">
      ${canFin ? `
        <div class="card" style="cursor:pointer" onclick="setTab('crm_finance')">
          <div class="muted">Proofs to Verify</div>
          <div class="kpi-val" style="color:var(--primary)">${pendingProofs.length}</div>
          <div class="muted" style="font-size:12px">${unpaidCount} total unpaid</div>
        </div>` : `
        <div class="card" style="cursor:pointer" onclick="setTab('crm_ccso')">
          <div class="muted">CCSO Checklist</div>
          <div class="kpi-val" style="color:var(--primary)">${state.db.ccsoChecklist.filter(c => c.done).length}/${state.db.ccsoChecklist.length}</div>
          <div class="muted" style="font-size:12px">Gen Sec Governance</div>
        </div>`}
      <div class="card" style="cursor:pointer" onclick="setTab('crm_bookings')">
        <div class="muted">LCSD Slots Pending</div>
        <div class="kpi-val" style="color:var(--blue)">${needBookers.length}</div>
        <div class="muted" style="font-size:12px">7 AM SmartPLAY queue</div>
      </div>
      <div class="card" style="cursor:pointer" onclick="setTab('crm_ddl')">
        <div class="muted">Open DDLs &amp; Flags</div>
        <div class="kpi-val" style="color:var(--amber)">${openDdls.length + activeFlags.length}</div>
        <div class="muted" style="font-size:12px">${activeFlags.length} flagged items</div>
      </div>
      <div class="card" style="cursor:pointer" onclick="setTab('crm_people')">
        <div class="muted">Active Roster</div>
        <div class="kpi-val" style="color:var(--green)">${state.db.people.length}</div>
        <div class="muted" style="font-size:12px">${u18Pending} U18 consent pending</div>
      </div>
    </div>

    <div class="card" style="margin-bottom:18px">
      <div class="row-actions" style="justify-content:space-between;margin-bottom:12px">
        <div>
          <h3 style="margin:0">Action Queue — Needs Attention Now (${queue.length})</h3>
          <div class="muted" style="font-size:12.5px">Live tasks pulled across Finance, LCSD Bookings, DDLs, and Flags.</div>
        </div>
      </div>
      ${queue.length ? queue.map(q => `
        <div class="att-row" style="padding:11px 0;border-bottom:1px solid var(--border)">
          <div>
            <span class="pill ${q.color}" style="margin-right:6px">${q.badge}</span>
            <strong>${q.title}</strong>
            <div class="muted" style="font-size:12px;margin-top:2px">${q.sub}</div>
          </div>
          <button class="btn btn-sm" onclick="${q.action}">${q.cta}</button>
        </div>
      `).join("") : `<div class="muted">All clear — nothing urgent right now!</div>`}
    </div>

    <div class="card">
      <h3 style="margin:0 0 12px">Quick Ops Jump</h3>
      <div class="grid grid-3" style="gap:10px">
        <button class="btn" style="text-align:left;padding:12px" onclick="setTab('crm_bookings')"><strong>🏟️ LCSD Court Bookings</strong><div class="muted" style="font-size:12px">3-booker commit &amp; slip upload</div></button>
        <button class="btn" style="text-align:left;padding:12px" onclick="setTab('crm_attendance')"><strong>🤸 Attendance &amp; Stunt Board</strong><div class="muted" style="font-size:12px">Drag-and-drop groups &amp; check-in</div></button>
        <button class="btn" style="text-align:left;padding:12px" onclick="setTab('crm_shop_orders')"><strong>📦 Locker &amp; Stock</strong><div class="muted" style="font-size:12px">Locations, reasons &amp; IOUs</div></button>
        ${canFin ? `<button class="btn" style="text-align:left;padding:12px" onclick="setTab('crm_finance')"><strong>💰 Payments &amp; Reimb.</strong><div class="muted" style="font-size:12px">Visual approve &amp; +5% LCSD</div></button>` : ""}
        <button class="btn" style="text-align:left;padding:12px" onclick="setTab('crm_ccso')"><strong>🏛️ CCSO &amp; Governance</strong><div class="muted" style="font-size:12px">Gen Sec checklist &amp; CSVs</div></button>
        <button class="btn" style="text-align:left;padding:12px" onclick="setTab('crm_public_cms')"><strong>📰 Public Site &amp; News</strong><div class="muted" style="font-size:12px">Edit live posts &amp; share links</div></button>
      </div>
    </div>
  `;
}

function viewCrmPeople() {
  const filters = ["All", "Class (Beginners)", "Team", "Competition Squad", "Under-18", "Active"];
  const q = state.peopleSearch.toLowerCase();
  const list = state.db.people.filter(p => {
    const rolesStr = (p.stuntRoles || [p.stuntRole]).join(" ");
    if (q && !`${p.name} ${p.username} ${p.email} ${rolesStr}`.toLowerCase().includes(q)) return false;
    if (state.peopleFilter === "Class (Beginners)") return p.group.includes("Class");
    if (state.peopleFilter === "Team") return p.group === "Team";
    if (state.peopleFilter === "Competition Squad") return p.group === "Competition Squad";
    if (state.peopleFilter === "Under-18") return p.isUnder18;
    if (state.peopleFilter === "Active") return p.status === "active";
    return true;
  });
  const canEdit = state.role === "committee" || state.role === "admin" || state.role === "coach" || state.role === "exco" || state.role === "p_fin";
  const teamCount = state.db.people.filter(p => p.group === "Team" || p.group === "Competition Squad").length;
  const classCount = state.db.people.filter(p => p.group.includes("Class")).length;
  const u18Pending = state.db.people.filter(p => p.isUnder18 && p.parentConsent === "pending").length;

  let modal = "";
  if (state.editPersonId) {
    const ep = state.db.people.find(x => x.id === state.editPersonId);
    if (ep) {
      const epRoles = ep.stuntRoles && ep.stuntRoles.length ? ep.stuntRoles : [ep.stuntRole];
      modal = `
        <div class="modal-backdrop" onclick="if(event.target===this)closeEditPerson()">
          <div class="modal-box">
            <div class="row-actions" style="gap:12px;align-items:center;margin-bottom:10px">
              ${avatarHtml(ep, 48)}
              <div>
                <h2 style="margin:0">Manage ${ep.name}</h2>
                <div class="muted" style="font-size:12.5px">@${ep.username} · ${ep.email}</div>
                <label style="display:inline-block;margin-top:3px;font-size:12px;color:var(--primary);cursor:pointer;font-weight:700">
                  📷 ${ep.photoUrl ? "Update Headshot (ExCo Only)" : "Upload Official Headshot (ExCo Only)"}
                  <input type="file" accept="image/*" style="display:none" onchange="uploadProfilePhoto(event,'${ep.id}')" />
                </label>
              </div>
            </div>
            <div class="grid grid-2" style="margin-top:10px">
              <div class="form-group">
                <label>Participation Level</label>
                <select id="epGroup" class="search-input" style="width:100%">
                  ${["Soc Member", "Class (Beginners)", "Class (Invited to Team Trials)", "Team", "Competition Squad", "Alumni"].map(g => `<option ${ep.group === g ? "selected" : ""}>${g}</option>`).join("")}
                </select>
              </div>
              <div class="form-group">
                <label>Account Status</label>
                <select id="epStatus" class="search-input" style="width:100%">
                  ${["active", "paused", "inactive", "alumni"].map(s => `<option ${ep.status === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="form-group">
              <label>Stunt Roles (Tick all that apply)</label>
              <div class="row-actions" style="flex-wrap:wrap;gap:10px;margin-top:4px">
                ${["Flyer", "Main Base", "Side Base", "Back Spot", "Front Spot"].map(r => `
                  <label style="display:flex;align-items:center;gap:5px;font-size:13px;font-weight:600">
                    <input name="epRoles" type="checkbox" value="${r}" ${epRoles.includes(r) ? "checked" : ""} /> ${r}
                  </label>
                `).join("")}
              </div>
            </div>
            <div class="form-group">
              <label>Emergency Contact (Name, Relationship &amp; Phone)</label>
              <input id="epEmerg" class="search-input" style="width:100%" value="${ep.emergencyContact || ""}" placeholder="e.g. Mrs. Chan (Mother) · 9123 4567" />
            </div>
            <div class="form-group">
              <label>Medical Notes / Allergies (Coach &amp; ExCo Safety)</label>
              <input id="epMed" class="search-input" style="width:100%" value="${ep.medicalInfo || ""}" placeholder="e.g. Asthma, ankle sprain, none" />
            </div>
            <div style="border-top:1px solid var(--border);margin:14px 0 10px;padding-top:12px">
              <div class="row-actions" style="justify-content:space-between;margin-bottom:8px">
                <strong style="font-size:13px">📏 Uniform Measurements (Auto-Filled on Uniform Purchase)</strong>
                <span class="muted" style="font-size:11.5px">Updated: ${(ep.measurements && ep.measurements.updatedAt) || "Not submitted yet"}</span>
              </div>
              ${ep.measurements && ep.measurements.updatedAt ? `
                <div style="padding:10px 12px;border-radius:10px;background:var(--bg);border:1px solid var(--border);font-size:12.5px;line-height:1.7">
                  <strong>Chest/Bust:</strong> ${ep.measurements.chestCm || "—"} cm · <strong>Waist:</strong> ${ep.measurements.waistCm || "—"} cm · <strong>Hip:</strong> ${ep.measurements.hipCm || "—"} cm · <strong>Girth:</strong> ${ep.measurements.girthCm || "—"} cm<br/>
                  <strong>Shoe (EU):</strong> ${ep.measurements.shoeEu || "—"} · <strong>Top:</strong> ${ep.measurements.topSize || "—"} · <strong>Bottom:</strong> ${ep.measurements.bottomSize || "—"}
                </div>
              ` : `<div class="muted" style="font-size:12.5px;padding:8px 10px;border-radius:8px;background:var(--bg)">No uniform measurements on file yet — auto-populates with updated date when ${ep.name} purchases/rents a Competition Uniform in Store.</div>`}
            </div>
            ${ep.isUnder18 ? `
              <div class="form-group">
                <label>Under-18 Parent Consent</label>
                <select id="epConsent" class="search-input" style="width:100%">
                  ${["pending", "verified"].map(c => `<option ${ep.parentConsent === c ? "selected" : ""}>${c}</option>`).join("")}
                </select>
              </div>` : ""}
            <div class="row-actions" style="margin-top:16px">
              <button class="btn btn-primary" onclick="saveEditPerson('${ep.id}')">Save Changes</button>
              <button class="btn" onclick="closeEditPerson()">Cancel</button>
            </div>
          </div>
        </div>`;
    }
  }

  return `
    ${modal}
    <div class="grid grid-4" style="margin-bottom:18px">
      <div class="card"><div class="muted">Total People</div><div class="kpi-val">${state.db.people.length}</div></div>
      <div class="card"><div class="muted">Beginner Class</div><div class="kpi-val">${classCount}</div></div>
      <div class="card"><div class="muted">Team Squad</div><div class="kpi-val">${teamCount}</div></div>
      <div class="card"><div class="muted">Under-18 Pending</div><div class="kpi-val" style="color:var(--primary)">${u18Pending}</div></div>
    </div>

    <div class="card">
      <div class="row-actions" style="justify-content:space-between">
        <div>
          <h2 style="margin:0">People & Teammate Directory</h2>
          <span class="muted">Unified profiles across Member, Class, Team, Coach & Committee roles — no duplicate records.</span>
        </div>
        ${canEdit ? `<button class="btn btn-primary btn-sm" onclick="quickAddMember()">+ Add Member</button>` : ""}
      </div>

      <div class="crm-toolbar">
        <input class="search-input" placeholder="Search name, username, role..." value="${state.peopleSearch}" oninput="setPeopleSearch(this.value)" />
        <div class="row-actions">
          ${filters.map(f => `<button class="btn btn-sm ${state.peopleFilter === f ? "btn-active" : ""}" onclick="setPeopleFilter('${f}')">${f}</button>`).join("")}
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead><tr><th>Person</th><th>Level & Role</th><th>Status</th><th>Under-18</th><th>Next Session</th><th>Action</th></tr></thead>
          <tbody>
            ${list.map(p => `
              <tr>
                <td>
                  <div class="person-cell">
                    ${avatarHtml(p, 34)}
                    <div><strong>${p.name}</strong><br/><span class="muted">@${p.username} · Since ${p.memberSince}</span></div>
                  </div>
                </td>
                <td><span class="pill ${p.group === "Competition Squad" || p.group === "Team" ? "pill-red" : "pill-blue"}">${p.group}</span> <span class="muted">· ${(p.stuntRoles || [p.stuntRole]).join(", ")}</span></td>
                <td><span class="pill ${p.status === "active" ? "pill-green" : "pill-gray"}">${p.status}</span></td>
                <td>${p.isUnder18 ? (p.parentConsent === "verified" ? `<span class="pill pill-green">U18 · Guardian Verified ✓</span>` : `<span class="pill pill-red" style="background:#dc2626;color:#fff;font-weight:800">⚠️ U18 — NO GUARDIAN CONSENT — DO NOT LET JOIN</span>`) : `<span class="muted">18+</span>`}</td>
                <td><span class="pill ${p.nextRsvp === "yes" ? "pill-green" : p.nextRsvp === "no" ? "pill-red" : "pill-gray"}">${p.nextRsvp}</span></td>
                <td>${canEdit ? `<button class="btn btn-sm" onclick="openEditPerson('${p.id}')">Manage</button>` : `<span class="muted">View only</span>`}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

window.setPeopleSearch = (v) => { state.peopleSearch = v; render(); };
window.setPeopleFilter = (f) => { state.peopleFilter = f; render(); };
window.openEditPerson = (id) => { state.editPersonId = id; render(); };
window.closeEditPerson = () => { state.editPersonId = null; render(); };
window.saveEditPerson = (id) => {
  const p = state.db.people.find(x => x.id === id);
  p.group = document.getElementById("epGroup").value;
  p.status = document.getElementById("epStatus").value;
  const checkedRoles = Array.from(document.querySelectorAll('input[name="epRoles"]:checked')).map(el => el.value);
  p.stuntRoles = checkedRoles.length ? checkedRoles : ["Main Base"];
  p.stuntRole = p.stuntRoles[0];
  const emergEl = document.getElementById("epEmerg");
  if (emergEl) p.emergencyContact = emergEl.value.trim() || "TBD";
  const medEl = document.getElementById("epMed");
  if (medEl) p.medicalInfo = medEl.value.trim() || "None";
  const chestVal = document.getElementById("epChest")?.value.trim() || "";
  const waistVal = document.getElementById("epWaist")?.value.trim() || "";
  const hipVal = document.getElementById("epHip")?.value.trim() || "";
  const girthVal = document.getElementById("epGirth")?.value.trim() || "";
  const shoeVal = document.getElementById("epShoe")?.value.trim() || "";
  const topVal = document.getElementById("epTop")?.value.trim() || "";
  const bottomVal = document.getElementById("epBottom")?.value.trim() || "";
  if (chestVal || waistVal || hipVal || girthVal || shoeVal || topVal || bottomVal) {
    p.measurements = {
      chestCm: chestVal, waistCm: waistVal, hipCm: hipVal, girthCm: girthVal,
      shoeEu: shoeVal, topSize: topVal, bottomSize: bottomVal,
      updatedAt: new Date().toISOString().slice(0, 10)
    };
  }
  const cEl = document.getElementById("epConsent");
  if (cEl) p.parentConsent = cEl.value;
  state.editPersonId = null;
  logAudit(state.userName || state.role, `Updated profile & measurements for ${p.name} (${p.group}, ${p.stuntRoles.join("/")}, ${p.status})`);
  toast(`Saved changes for ${p.name}!`);
  render();
};

window.exportUniformMeasurementsCsv = () => {
  const rows = [
    ["Name", "HKU_UID", "Group", "StuntRole", "Chest_cm", "Waist_cm", "Hip_cm", "Girth_cm", "Shoe_EU", "Top_Size", "Bottom_Size", "UpdatedAt"],
    ...state.db.people.map(p => {
      const m = p.measurements || {};
      return [p.name, p.hkuUid || "", p.group || "", p.stuntRole || "", m.chestCm || "", m.waistCm || "", m.hipCm || "", m.girthCm || "", m.shoeEu || "", m.topSize || "", m.bottomSize || "", m.updatedAt || ""];
    })
  ];
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "hku_cheer_uniform_measurements.csv";
  a.click();
  logAudit(state.userName || state.role, "Exported Internal Uniform Measurements CSV", "Stock");
  toast("Exported Uniform Measurements CSV!");
};
window.quickAddMember = () => {
  const name = prompt("Fake member full name (e.g. Sam Lau):");
  if (!name) return;
  const id = "P00" + (state.db.people.length + 1);
  state.db.people.push({
    id, username: name.toLowerCase().replace(/\s+/g, "."), name,
    email: `${name.toLowerCase().replace(/\s+/g, ".")}@example.edu`,
    phone: "9000-0099", isUnder18: false, parentConsent: "not_required",
    emergencyContact: "Family (9000-9999)", memberSince: "2026",
    status: "active", group: "Class (Beginners)", stuntRole: "Base",
    heightCm: 165, weightKg: 58, usualAvail: "Thu & Sun", nextRsvp: "unconfirmed"
  });
  logAudit(state.userName || state.role, `Added fake member: ${name}`);
  toast(`Added ${name} to directory!`);
  render();
};

function viewCrmLeads() {
  return `
    <div class="grid grid-3" style="margin-bottom:18px">
      <div class="card"><div class="muted">Active Leads</div><div class="kpi-val">${state.db.leads.length}</div></div>
      <div class="card"><div class="muted">Active Members</div><div class="kpi-val">${state.db.people.length}</div></div>
      <div class="card"><div class="muted">Pending Check-Ins</div><div class="kpi-val">${state.db.checkIns.length}</div></div>
    </div>
    <div class="card">
      <h2>Leads & Onboarding Queue</h2>
      <p class="muted">Sign-up first → pay after sign-up. Copy a gentle reminder or log follow-up.</p>
      <div class="table-wrap" style="margin-top:10px">
        <table>
          <thead><tr><th>Name</th><th>Source</th><th>Stage</th><th>FPS Ref</th><th>Owner</th><th>Action</th></tr></thead>
          <tbody>
            ${state.db.leads.map(l => `
              <tr>
                <td><strong>${l.name}</strong><br/><span class="muted">${l.email}</span></td>
                <td>${l.source}</td>
                <td><span class="pill pill-amber">${l.stage}</span></td>
                <td><code>${l.uniqueRef}</code></td>
                <td>${l.owner}</td>
                <td><button class="btn btn-sm" onclick="toast('Copied reminder for ${l.name} (${l.uniqueRef})')">Copy Reminder</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

window._finLedgerTab = "official";
function viewCrmFinance() {
  const canView = ["fin", "president", "p_fin", "admin"].includes(state.role);
  if (!canView) {
    return `<div class="card"><h2>Restricted — Financial Secretary / President Only</h2><p class="muted">General ExCo accounts cannot view or modify member payment records. Please switch to Fin Sec (Jacky) or President (P).</p></div>`;
  }
  const canApprove = ["fin", "p_fin", "admin"].includes(state.role);
  const tab = window._finLedgerTab || "official";
  const opsRows = (state.db.internalOpsLedger || []).filter(x => !x.archived);
  const opsTotal = opsRows.reduce((s, x) => s + (Number(x.amountHkd) || 0), 0);

  return `
    <div class="card" style="margin-bottom:16px">
      <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px">
        <div>
          <span class="pill pill-red">TWO-LEDGER SEPARATION</span>
          <h2 style="margin:6px 0 2px">Payments, Reimbursements &amp; Two-Ledger Control</h2>
          <span class="muted">Official CCSO Ledger matches BOCHK cent-for-cent. Internal Ops / Petty Cash is physically separated and excluded from all CCSO exports.</span>
        </div>
      </div>
      <div class="flat-tabs" style="margin-bottom:0">
        <button class="flat-tab ${tab === "official" ? "active" : ""}" onclick="window._finLedgerTab='official';render()">Official CCSO Ledger (BOCHK-Matched)</button>
        <button class="flat-tab ${tab === "internal" ? "active" : ""}" onclick="window._finLedgerTab='internal';render()">Internal Ops / Petty Cash (${opsRows.length} · P + Fin Only)</button>
      </div>
    </div>

    ${tab === "internal" ? `
      <div class="card">
        <div class="warn" style="margin-bottom:14px">
          <strong>Strictly Separated Table (<code>internal_ops_ledger</code>):</strong> Visible ONLY to President &amp; Fin Sec at the API layer. <strong>Never</strong> included in CCSO/BOCHK CSV exports. Archive/purge after annual handover.
        </div>
        <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:14px">
          <div>
            <h2 style="margin:0">Internal Ops / Petty Cash Ledger</h2>
            <span class="muted">Active total: <strong>HK$${opsTotal.toFixed(1)}</strong> · LCSD +5% helper bonuses, informal cash splits &amp; ad-hoc honorariums.</span>
          </div>
          <div class="row-actions" style="gap:6px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" onclick="openInternalOpsModal()">+ Log Internal Ops Entry</button>
            <button class="btn btn-sm" onclick="archiveInternalOpsLedger()">🧹 Handover Archive / Purge</button>
          </div>
        </div>
        ${opsRows.length === 0 ? `<p class="muted">No active internal ops entries (all archived or cleared).</p>` : `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Payee</th><th>Type</th><th>Description</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${opsRows.map(o => `
                  <tr>
                    <td>${o.date}</td>
                    <td><strong>${o.payee}</strong></td>
                    <td><span class="pill pill-amber">${o.type}</span></td>
                    <td>${o.desc}</td>
                    <td><strong>HK$${o.amountHkd}</strong></td>
                    <td><span class="pill ${o.status === "Settled" ? "pill-green" : "pill-amber"}">${o.status}</span></td>
                    <td>
                      ${o.status === "Settled"
                        ? `<span class="muted">Settled</span>`
                        : `<button class="btn btn-primary btn-sm" onclick="settleInternalOps('${o.id}')">Mark Settled</button>`}
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    ` : `
    <div class="card" style="margin-bottom:18px">
      <div class="row-actions" style="justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px">
        <div>
          <h2 style="margin:0">Money In — Visual Payment Approve (PayMe / FPS / Cash)</h2>
          <span class="muted">Annual Membership: HK$70 (O-Peak Aug–Sep) / HK$100 (Year-Round). Training fees billed every 2 months.</span>
        </div>
        <div class="row-actions" style="flex-wrap:wrap">
          <button class="btn btn-primary btn-sm" onclick="openReimbSubmitModal()">+ Submit Reimbursement / Coach Payout</button>
          ${canApprove ? `<button class="btn btn-sm" onclick="openCustomInvoiceModal()">+ Generate Custom Invoice</button>` : ""}
          <button class="btn btn-sm" onclick="exportCombinedOpsReport()">Export Official CCSO Bookings + Payouts CSV</button>
          <button class="btn btn-sm" onclick="downloadSeasonCsv()">Export Official Season CSV</button>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Member</th><th>Item / Type</th><th>Method</th><th>Amount (+Late)</th><th>Proof / Status</th><th>Action</th></tr></thead>
          <tbody>
            ${state.db.invoices.map(i => `
              <tr>
                <td><strong>${i.personName}</strong><br/><span class="muted">${i.id}</span></td>
                <td>${i.feeType} <span class="pill pill-gray">${i.itemType || "Fee"}</span>${i.note ? `<div class="muted" style="font-size:12px">${i.note}</div>` : ""}</td>
                <td>${i.paymentMethod || "FPS"}</td>
                <td><strong>HK$${i.amountHkd + (i.lateFeeHkd || 0)}</strong>${i.lateFeeHkd ? `<div class="muted" style="font-size:12px;color:var(--primary)">+$${i.lateFeeHkd} late</div>` : ""}</td>
                <td>${statusPill(i.status)}${i.proofFile ? `<div class="muted" style="font-size:12px">📎 ${i.proofFile}</div>` : ""}</td>
                <td>
                  <div class="row-actions" style="gap:6px;flex-wrap:wrap">
                    ${i.proofFile ? `<button class="btn btn-sm" onclick="viewProofModal('${i.id}')">👁 View Proof</button>` : ""}
                    ${i.status === "verified_paid"
                      ? `<span class="muted">${i.receiptNo} (${i.verifiedBy})</span>`
                      : canApprove
                        ? (i.status === "proof_submitted"
                          ? `<button class="btn btn-primary btn-sm" onclick="approveInvoice('${i.id}')">Visual Approve</button>`
                          : `<button class="btn btn-sm" onclick="confirmApproveInvoice('${i.id}')">Mark Cash Received</button>`)
                        : `<span class="muted">President Oversight</span>`}
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="row-actions" style="justify-content:space-between;margin-bottom:12px;flex-wrap:wrap;gap:8px">
        <div>
          <h2 style="margin:0">Money Out — Official Reimbursements &amp; Coach Payroll (7-Day Month-End)</h2>
          <span class="muted">Official CCSO-auditable slips only. Configurable <strong>+${window._lcsdBonusPct ?? 5}%</strong> LCSD helper bonus can be logged cleanly in Internal Ops.</span>
        </div>
        <div class="row-actions" style="gap:6px">
          <button class="btn btn-sm" onclick="editLcsdBonusRule()">⚙️ LCSD Bonus: +${window._lcsdBonusPct ?? 5}%</button>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Payee</th><th>Category</th><th>Description</th><th>Reimburse Amt</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${state.db.reimbursements.map(r => {
              const pct = window._lcsdBonusPct ?? 5;
              const finalAmt = r.amountHkd;
              return `
              <tr>
                <td><strong>${r.payee}</strong></td>
                <td><span class="pill pill-gray">${r.category}</span></td>
                <td>${r.desc} <span class="muted">(${r.month})</span>${r.proofFile ? `<div style="font-size:11.5px;color:var(--green)">📎 ${r.proofFile}</div>` : ""}</td>
                <td>
                  <strong>HK$${finalAmt}</strong>
                  ${r.category === "LCSD Court" ? `<div class="muted" style="font-size:11px">Exact LCSD Slip (+${pct}% helper bonus in Internal Ops)</div>` : ""}
                </td>
                <td><span class="pill ${r.status === "Paid" ? "pill-green" : "pill-amber"}">${r.status}</span></td>
                <td>
                  <div class="row-actions" style="gap:5px;flex-wrap:wrap">
                    <label class="btn btn-sm" style="cursor:pointer;margin:0">📎 Proof<input type="file" accept="image/*,.pdf" style="display:none" onchange="uploadReimbProof(event,'${r.id}')" /></label>
                    <button class="btn btn-sm" onclick="editReimbAmount('${r.id}')">✏️ Edit</button>
                    ${r.status === "Paid"
                      ? `<span class="muted" style="font-size:12px">Settled</span>`
                      : `<button class="btn btn-primary btn-sm" onclick="markReimbPaid('${r.id}')">Mark Paid</button>`}
                  </div>
                </td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
    `}
  `;
}

window.openInternalOpsModal = () => {
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <h3 style="margin:0">Log Internal Ops / Petty Cash Entry</h3>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <p class="muted" style="font-size:12.5px">Stored in separate <code>internal_ops_ledger</code> (P + Fin Sec only, excluded from CCSO exports).</p>
    <form onsubmit="saveInternalOpsEntry(event)">
      <div class="grid grid-2">
        <div class="form-group"><label>Payee *</label><input id="ioPayee" required placeholder="e.g. Chris Wong / Helper" /></div>
        <div class="form-group">
          <label>Type</label>
          <select id="ioType" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
            <option>LCSD +5% Helper Bonus</option><option>Ad-hoc Cash Honorarium</option><option>Petty Cash Advance</option><option>Internal Split</option>
          </select>
        </div>
      </div>
      <div class="grid grid-2">
        <div class="form-group"><label>Amount (HK$) *</label><input id="ioAmt" type="number" step="0.5" required placeholder="e.g. 8.5" /></div>
        <div class="form-group"><label>Date</label><input id="ioDate" type="date" value="2026-12-26" /></div>
      </div>
      <div class="form-group"><label>Note *</label><input id="ioDesc" required placeholder="e.g. STT 7am booking bonus or tape split" /></div>
      <div class="row-actions" style="justify-content:flex-end;margin-top:12px">
        <button class="btn btn-sm" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" type="submit">Save to Internal Ops</button>
      </div>
    </form>
  `, { lockBackdrop: true });
};

window.saveInternalOpsEntry = (e) => {
  e.preventDefault();
  const list = state.db.internalOpsLedger || (state.db.internalOpsLedger = []);
  list.unshift({
    id: "OPS-" + String(list.length + 1).padStart(2, "0"),
    date: document.getElementById("ioDate").value || "2026-12-26",
    payee: document.getElementById("ioPayee").value.trim(),
    type: document.getElementById("ioType").value,
    desc: document.getElementById("ioDesc").value.trim(),
    amountHkd: Number(document.getElementById("ioAmt").value) || 0,
    status: "Pending",
    archived: false
  });
  closeModal();
  toast("Saved to Internal Ops Ledger (excluded from CCSO CSV)!");
  render();
};

window.settleInternalOps = (id) => {
  const row = (state.db.internalOpsLedger || []).find(x => x.id === id);
  if (!row) return;
  row.status = "Settled";
  toast(`Marked ${row.id} (${row.payee}) as Settled.`);
  render();
};

window.archiveInternalOpsLedger = () => {
  if (!confirm("Archive/purge all Settled Internal Ops entries for ExCo handover? (Official CCSO Ledger is untouched.)")) return;
  let n = 0;
  (state.db.internalOpsLedger || []).forEach(r => { if (r.status === "Settled" && !r.archived) { r.archived = true; n++; } });
  toast(`Archived ${n} settled Internal Ops entries for clean handover.`);
  render();
};

window._lcsdBonusPct = 5;
window.editLcsdBonusRule = () => {
  const val = prompt("Set LCSD Court Reimbursement Bonus % (Fin & P setting):", String(window._lcsdBonusPct ?? 5));
  if (val === null || isNaN(Number(val))) return;
  window._lcsdBonusPct = Math.max(0, Number(val));
  logAudit(state.userName || "Fin / P", `Updated LCSD court reimbursement bonus rule to +${window._lcsdBonusPct}%`, "Finance");
  toast(`LCSD reimbursement rule updated to +${window._lcsdBonusPct}%!`);
  render();
};
window.uploadReimbProof = (e, id) => {
  const f = e.target.files && e.target.files[0];
  const r = state.db.reimbursements.find(x => x.id === id);
  if (!f || !r) return;
  r.proofFile = f.name;
  logAudit(state.userName || "Fin", `Uploaded reimbursement proof (${f.name}) for ${r.id} (${r.payee})`, "Finance");
  toast(`Uploaded proof "${f.name}" for ${r.payee}!`);
  render();
};
window.editReimbAmount = (id) => {
  const r = state.db.reimbursements.find(x => x.id === id);
  if (!r) return;
  const newAmt = prompt(`Edit base slip amount (HK$) for ${r.payee} (${r.desc}):`, String(r.amountHkd));
  if (newAmt === null || isNaN(Number(newAmt))) return;
  r.amountHkd = Number(newAmt);
  logAudit(state.userName || "Fin", `Edited reimbursement ${r.id} amount to HK$${r.amountHkd}`, "Finance");
  toast(`Updated ${r.id} to HK$${r.amountHkd}!`);
  render();
};

window.openCustomInvoiceModal = () => {
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:12px">
      <h3 style="margin:0">Generate Custom Invoice (P / Fin)</h3>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <p class="muted">Create a custom payable item (special request, camp, custom uniform, etc.) with an automated direct payment link.</p>
    <div class="form-group">
      <label>Member</label>
      <select id="ciMember" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
        ${state.db.people.map(p => `<option value="${p.id}">${p.name} (${p.hkuUid})</option>`).join("")}
      </select>
    </div>
    <div class="form-group"><label>Item / Reason</label><input id="ciItem" placeholder="e.g. Special Comp Uniform Rush Order" required /></div>
    <div class="form-group"><label>Amount (HK$)</label><input id="ciAmount" type="number" placeholder="e.g. 220" required /></div>
    <div class="row-actions" style="justify-content:flex-end;margin-top:14px">
      <button class="btn btn-sm" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary btn-sm" onclick="createCustomInvoice()">Generate &amp; Copy Link</button>
    </div>
  `);
};

window.createCustomInvoice = () => {
  const pid = document.getElementById("ciMember").value;
  const p = state.db.people.find(x => x.id === pid);
  const item = document.getElementById("ciItem").value.trim() || "Special Request";
  const amt = Number(document.getElementById("ciAmount").value) || 100;
  const invId = "INV-" + (101 + state.db.invoices.length);
  const ref = "CUST-" + Math.floor(1000 + Math.random() * 9000);
  state.db.invoices.unshift({
    id: invId, personId: p.id, personName: p.name, itemType: "Custom", feeType: item,
    period: "2026–27", amountHkd: amt, paidAmountHkd: 0, lateFeeHkd: 0, paymentMethod: "PayMe",
    uniqueRef: ref, dueDate: "2026-12-25", status: "unpaid", proofFile: null, receiptNo: null, verifiedBy: null, note: "Custom invoice by P/Fin"
  });
  logAudit(state.userName || "P / Fin", `Generated custom invoice ${invId} for ${p.name}: ${item} (HK$${amt})`, "Finance");
  closeModal();
  toast(`Created ${invId}! Direct pay link: #pay/${invId}`);
  render();
};

window.markReimbPaid = (id) => {
  const r = state.db.reimbursements.find(x => x.id === id);
  if (!r) return;
  r.status = "Paid";
  logAudit(state.userName || state.role, `Marked reimbursement ${r.id} (${r.payee}, HK$${r.amountHkd}) as Paid`);
  toast(`Marked ${r.payee} (HK$${r.amountHkd}) as Paid!`);
  render();
};

window.approveInvoice = (id) => {
  const inv = state.db.invoices.find(x => x.id === id);
  if (!inv) return;
  const total = inv.amountHkd + (inv.lateFeeHkd || 0);
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <span class="pill pill-red">FIN SEC · VISUAL PROOF REVIEW</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <h2 style="margin:0 0 10px">Verify Payment — ${inv.id}</h2>
    <div class="grid grid-2" style="gap:14px;align-items:start">
      <div style="background:var(--bg);padding:10px;border-radius:10px;text-align:center">
        ${inv.proofUrl && inv.proofUrl.startsWith("data:")
          ? `<img src="${inv.proofUrl}" alt="Payment proof" style="max-width:100%;max-height:220px;border-radius:8px" />`
          : `<div style="background:#0f172a;color:#f8fafc;border-radius:10px;padding:16px;text-align:left;font-size:12.5px">
              <div style="font-size:10.5px;letter-spacing:0.1em;text-transform:uppercase;color:#38bdf8;font-weight:800;margin-bottom:6px">${inv.paymentMethod || "PayMe / FPS"} · RECEIPT PREVIEW</div>
              <div><strong>From:</strong> ${inv.personName}</div>
              <div><strong>Paid:</strong> HK$${total}</div>
              <div><strong>Ref:</strong> <code>${inv.uniqueRef}</code></div>
              <div style="color:#94a3b8;font-size:11px;margin-top:6px">📎 ${inv.proofFile || "Uploaded proof"}</div>
            </div>`}
        <div class="muted" style="font-size:11.5px;margin-top:6px">📎 ${inv.proofFile || "No file uploaded"}</div>
      </div>
      <div style="font-size:13.5px;line-height:1.7">
        <div><strong>Member:</strong> ${inv.personName}</div>
        <div><strong>Item:</strong> ${inv.feeType}</div>
        <div><strong>Expected Amount:</strong> <span style="color:var(--primary);font-weight:800">HK$${total}</span></div>
        <div><strong>Method:</strong> ${inv.paymentMethod}</div>
        <div><strong>PayMe / FPS Ref:</strong> <code>${inv.uniqueRef}</code></div>
      </div>
    </div>
    <div class="row-actions" style="justify-content:flex-end;margin-top:16px">
      <button class="btn btn-sm" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary btn-sm" onclick="confirmApproveInvoice('${inv.id}')">✓ Matches Screenshot — Issue Receipt</button>
    </div>
  `, { lockBackdrop: true });
};

window.confirmApproveInvoice = (id) => {
  const inv = state.db.invoices.find(x => x.id === id);
  if (!inv) return;
  inv.status = "verified_paid";
  inv.paidAmountHkd = inv.amountHkd + (inv.lateFeeHkd || 0);
  inv.verifiedBy = state.userName || "Pat Lee";
  inv.receiptNo = "RCPT-2026-" + Math.floor(1000 + Math.random() * 9000);
  logAudit(inv.verifiedBy, `Visually verified screenshot & approved ${inv.id} (${inv.personName}) -> Issued ${inv.receiptNo}`, "Finance");
  closeModal();
  toast(`Visually approved! Issued ${inv.receiptNo}.`);
  render();
};

window.exportCombinedOpsReport = () => {
  const rows = [
    ["RecordType", "DateOrMonth", "VenueOrPayee", "Details", "Ref", "AmountHKD", "ProofUploaded", "Status"],
    ...state.db.bookings.map(b => ["LCSD Booking", b.date || b.slot, b.venue, b.slot, b.bookingRef || "—", b.costHkd || 0, b.receiptUploaded ? "Yes" : "No", b.reimbursementStatus]),
    ...state.db.reimbursements.map(r => ["Payout / Reimb", r.month, r.payee, `${r.category}: ${r.desc}`, r.id, r.amountHkd, "Yes", r.status])
  ];
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "hku_cheer_bookings_and_coach_payouts_report.csv";
  a.click();
  logAudit(state.userName || "P / Fin", "Exported combined Bookings + Coach Payouts Report (CSV)", "Finance");
  toast("Exported combined Bookings + Coach Payouts Report (CSV)!");
};

window.downloadSeasonCsv = () => {
  const rows = [
    ["InvoiceID", "Member", "Type", "FeeType", "Method", "AmountHKD", "LateFeeHKD", "Status", "ReceiptNo"],
    ...state.db.invoices.map(i => [i.id, i.personName, i.itemType || "Fee", i.feeType, i.paymentMethod || "FPS", i.amountHkd, i.lateFeeHkd || 0, i.status, i.receiptNo || ""])
  ];
  const csv = rows.map(r => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "hku_cheer_season_report.csv";
  a.click();
  toast("Downloaded season report CSV!");
};

function viewCrmBookings() {
  const canEdit = state.role === "exco" || state.role === "p_fin" || state.role === "admin";
  const statuses = ["Needs Bookers", "3 Bookers Ready", "Slip Uploaded (AI Draft)", "Confirmed & Published", "Cancelled"];
  return `
    <div class="notice" style="margin-bottom:16px">
      <strong>Court Booking Flow:</strong>
      1. Dates set from general avail sensing →
      2. <strong>7-day 7:00 AM reminder</strong> + <strong>3 Bookers commit (搶場)</strong> (ExCo + future <em>Court Helper</em> role) →
      3. <strong>Upload LCSD Slip</strong> →
      4. <strong>AI reads slip &amp; drafts Member Poll</strong> → ExCo clicks <strong>Approve</strong> → auto-pushes to Teammate Sensing, 30s Attendance &amp; Reimbursements.
    </div>

    ${state.db.bookings.map(b => {
      const committed = b.bookers.filter(x => x.status === "Committed").length;
      const statusClass = b.status === "Confirmed & Published" ? "pill-green" : b.status === "Needs Bookers" || b.status === "Cancelled" ? "pill-red" : "pill-amber";
      return `
        <div class="card" style="margin-bottom:16px">
          <div class="row-actions" style="justify-content:space-between;align-items:flex-start;margin-bottom:10px">
            <div>
              <span class="pill pill-blue">⏰ 7AM Reminder: ${b.reminder7am}</span>
              <span class="pill ${statusClass}" style="margin-left:6px">${b.status}</span>
              <h3 style="margin:8px 0 2px">${b.slot}</h3>
              <div class="muted">${b.venue} · Cost: <strong>HK$${b.costHkd || 0}</strong> (Paid by: ${b.paidBy}) · Reimb: <strong>${b.reimbursementStatus}</strong></div>
            </div>
            ${canEdit ? `
              <div style="text-align:right">
                <label class="muted" style="font-size:11px;display:block;margin-bottom:4px">Status (⚠ Guarded)</label>
                <select onchange="guardedStatusChange('${b.id}', this.value, '${b.status}')" style="padding:6px 10px;border-radius:8px;border:1px solid var(--border);font-size:12.5px">
                  ${statuses.map(s => `<option value="${s}" ${b.status === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
              </div>` : ""}
          </div>

          <div style="background:var(--bg);padding:12px;border-radius:10px;margin-bottom:12px">
            <div class="row-actions" style="justify-content:space-between;margin-bottom:8px;flex-wrap:wrap">
              <strong style="font-size:13px">3-Booker Commit (搶場) — ${committed}/3 Ready</strong>
              ${canEdit ? `
                <div class="row-actions" style="gap:6px">
                  <button class="btn btn-primary btn-sm" onclick="setMyBookerCommit('${b.id}','Committed')">Going (搶場)</button>
                  <button class="btn btn-sm" onclick="setMyBookerCommit('${b.id}','Can\\'t Make It')">Can't Make It</button>
                  ${committed < 3 ? `<button class="btn btn-sm" onclick="toast('🔔 Pushed reminder to unreplied ExCo / Court Helpers!')">🔔 Nudge Unreplied</button>` : ""}
                </div>` : ""}
            </div>
            <div class="row-actions" style="flex-wrap:wrap;gap:8px">
              ${b.bookers.map((bk, idx) => `
                <span class="pill ${bk.status === 'Committed' ? 'pill-green' : bk.status === 'Can\'t Make It' ? 'pill-red' : 'pill-gray'}">
                  Booker ${idx + 1}: ${bk.name} (${bk.status})
                </span>
              `).join("")}
            </div>
          </div>

          ${b.aiExtractedText ? `
            <div style="border:1.5px dashed var(--primary);background:var(--primary-soft);padding:12px;border-radius:10px;margin-bottom:10px">
              <div class="row-actions" style="justify-content:space-between;margin-bottom:6px">
                <strong style="font-size:13px">🤖 AI Slip Check → Auto-Generated Member Poll</strong>
                ${b.pollPublished ? `<span class="pill pill-green">✓ Approved &amp; Published</span>` : `<span class="pill pill-amber">Awaiting ExCo Approval</span>`}
              </div>
              <input id="aiText_${b.id}" value="${b.aiExtractedText}" style="width:100%;padding:8px 10px;border-radius:8px;border:1px solid var(--border);font-weight:600;margin-bottom:8px" />
              <div class="row-actions">
                ${!b.pollPublished && canEdit ? `<button class="btn btn-primary btn-sm" onclick="approveAiPoll('${b.id}')">Approve &amp; Publish Poll → Attendance + Reimb.</button>` : ""}
                <button class="btn btn-sm" onclick="toast('Copied poll text for WhatsApp!')">Copy for WhatsApp</button>
              </div>
            </div>
          ` : `
            <div class="row-actions">
              ${canEdit ? `<button class="btn btn-primary btn-sm" onclick="simulateSlipUpload('${b.id}')">📎 Upload LCSD Slip (AI Auto-Check)</button>` : ""}
            </div>
          `}
        </div>
      `;
    }).join("")}
  `;
}

window.guardedStatusChange = (id, newStatus, oldStatus) => {
  const b = state.db.bookings.find(x => x.id === id);
  if (!b || newStatus === oldStatus) return;
  const ok = window.confirm(`⚠ Warning: Manually change ${b.slot} status from "${oldStatus}" to "${newStatus}"?\n\nThis will be recorded in ExCo History & Flags.`);
  if (!ok) { render(); return; }
  b.status = newStatus;
  logAudit(state.userName || state.role, `Manually changed booking ${b.id} status: ${oldStatus} -> ${newStatus}`, "Booking");
  toast(`Status updated to "${newStatus}" & logged!`);
  render();
};

window.setMyBookerCommit = (id, status) => {
  const b = state.db.bookings.find(x => x.id === id);
  if (!b) return;
  const me = state.userName || "ExCo Member";
  const slot = b.bookers.find(x => x.name === me) || b.bookers.find(x => x.status === "No Reply") || b.bookers[2];
  slot.name = me;
  slot.status = status;
  const committed = b.bookers.filter(x => x.status === "Committed").length;
  if (committed >= 3 && b.status === "Needs Bookers") b.status = "3 Bookers Ready";
  logAudit(me, `Set 7AM booking commit for ${b.slot}: ${status}`, "Booking");
  toast(`Saved: ${status} (${committed}/3 committed)`);
  render();
};

window.simulateSlipUpload = (id) => {
  const b = state.db.bookings.find(x => x.id === id);
  if (!b) return;
  b.receiptUploaded = true;
  b.bookingRef = "LCSD-" + Math.floor(10000 + Math.random() * 89999);
  b.status = "Slip Uploaded (AI Draft)";
  b.aiExtractedText = `${b.date.slice(8,10)}/${b.date.slice(5,7)} (THU) 1900-2200 @${b.venue.replace(" (Target)", "")} (Activity Room #2)`;
  logAudit(state.userName || state.role, `Uploaded LCSD slip for ${b.id} (${b.bookingRef}) -> AI extracted poll text`, "Booking");
  toast("Slip uploaded! AI extracted date, time & room — review and click Approve.");
  render();
};

window.approveAiPoll = (id) => {
  const b = state.db.bookings.find(x => x.id === id);
  if (!b) return;
  const edited = document.getElementById("aiText_" + id)?.value.trim() || b.aiExtractedText;
  b.aiExtractedText = edited;
  b.pollPublished = true;
  b.status = "Confirmed & Published";
  state.db.events.unshift({
    id: "CT-" + (100 + state.db.events.length + 1),
    title: edited,
    date: b.date,
    time: b.slot.split("·")[1]?.trim() || "21:00 – 23:00",
    location: b.venue,
    type: "Regular",
    rsvpDeadline: b.date + " 12:00",
    myStatus: "",
    myTime: ""
  });
  if (b.costHkd > 0 && !state.db.reimbursements.some(r => r.desc.includes(b.bookingRef))) {
    state.db.reimbursements.unshift({
      id: "RMB-" + (state.db.reimbursements.length + 1),
      payee: b.paidBy || (state.userName || "ExCo"),
      category: "LCSD Court",
      desc: `${b.venue} (${b.bookingRef})`,
      amountHkd: b.costHkd,
      status: "Pending",
      month: "Dec 2026"
    });
  }
  logAudit(state.userName || state.role, `Approved AI poll "${edited}" -> Published to Sensing, Attendance & Reimb.`, "Booking");
  toast("Approved! Published to Teammate Sensing, linked to Attendance & drafted Reimbursement.");
  render();
};

window._stuntBoard = window._stuntBoard || [
  { id: "G1", name: "Stunt Group 1 (Extension / Lib)", members: [{ pid: "P002", dup: false }, { pid: "P001", dup: false }, { pid: "P003", dup: false }] },
  { id: "G2", name: "Stunt Group 2 (Prep / Toss)", members: [{ pid: "P004", dup: false }, { pid: "P001", dup: true }] },
  { id: "G3", name: "Stunt Group 3 (Beginners)", members: [] }
];
window._dragChip = null;

function roleChipStyle(role, dup) {
  const r = String(role || "");
  let base = "background:#f4f4f5;color:#27272a;border-color:#d4d4d8";
  if (/flyer/i.test(r)) base = "background:#fee2e2;color:#991b1b;border-color:#fca5a5";
  else if (/base/i.test(r)) base = "background:#dbeafe;color:#1e40af;border-color:#93c5fd";
  else if (/back/i.test(r)) base = "background:#f3e8ff;color:#6b21a8;border-color:#d8b4fe";
  return dup ? `${base};box-shadow:0 0 0 2px #f59e0b` : base;
}

window.stuntDragStart = (pid, fromGid, idx) => { window._dragChip = { pid, fromGid, idx }; };
window.stuntDrop = (toGid) => {
  const c = window._dragChip;
  if (!c) return;
  if (toGid === "POOL") {
    // Unassign athlete cleanly from all groups so they appear in UNASSIGNED POOL
    window._stuntBoard.forEach(g => {
      g.members = g.members.filter(m => m.pid !== c.pid);
    });
  } else {
    if (c.fromGid !== "POOL") {
      const src = window._stuntBoard.find(g => g.id === c.fromGid);
      if (src) src.members.splice(c.idx, 1);
    }
    const dst = window._stuntBoard.find(g => g.id === toGid);
    if (dst) dst.members.push({ pid: c.pid, dup: false });
  }
  window._dragChip = null;
  render();
};
window.stuntMoveSelect = (pid, fromGid, idx, toGid) => {
  if (!toGid) return;
  window._dragChip = { pid, fromGid, idx };
  window.stuntDrop(toGid);
};
window.stuntDuplicate = (pid, toGid) => {
  const dst = window._stuntBoard.find(g => g.id === toGid) || window._stuntBoard[0];
  if (!dst) return;
  dst.members.push({ pid, dup: true });
  toast("Duplicated athlete with ★ badge!");
  render();
};
window.stuntRemoveChip = (gid, idx) => {
  const g = window._stuntBoard.find(x => x.id === gid);
  if (g) g.members.splice(idx, 1);
  render();
};
window.addStuntGroup = () => {
  const n = window._stuntBoard.length + 1;
  window._stuntBoard.push({ id: "G" + n, name: `Stunt Group ${n}`, members: [] });
  render();
};
window.saveStuntPlan = () => {
  logAudit("Coach / ExCo", `Saved Stunt Group Plan (${window._stuntBoard.length} groups) linked to ${state.db.attendance.sessionDate} attendance`, "Coaching");
  toast("Stunt group plan saved with today's attendance!");
};

window.openCompEoiModal = () => {
  const m = currentMember();
  const existing = (state.db.compEoi || []).find(x => x.pid === m.id) || {};
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <span class="pill pill-gold">🏆 2027 COMP EOI &amp; AVAILABILITY</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <h3 style="margin:0 0 6px">Competition Sign-Up (${m.name} · ${m.group})</h3>
    <p class="muted" style="font-size:12.5px;margin:0 0 12px">Both Class &amp; Team members can submit EOI. Coaches &amp; ExCo review full availability together to firm up the final competition roster.</p>
    <form onsubmit="submitCompEoi(event)">
      <div class="grid grid-2" style="gap:10px">
        <div class="form-group"><label>Mar Comp (20/3) *</label><select id="ceMar"><option ${existing.marComp==='Yes'?'selected':''}>Yes</option><option ${existing.marComp==='Maybe'?'selected':''}>Maybe</option><option ${existing.marComp==='No'?'selected':''}>No</option></select></div>
        <div class="form-group"><label>Siujo 小組</label><select id="ceSiujo"><option ${existing.siujo==='Yes'?'selected':''}>Yes</option><option ${existing.siujo==='Maybe'?'selected':''}>Maybe</option><option ${existing.siujo==='No'?'selected':''}>No</option></select></div>
      </div>
      <div class="form-group"><label>Not in HK / Blackout Dates (Coach &amp; ExCo Visibility) *</label><input id="ceBlackout" value="${existing.blackout || ''}" placeholder="e.g. None, or 17–20 Feb overseas" /></div>
      <div class="form-group"><label>Extra Practice Availability</label><input id="ceExtra" value="${existing.extraPrac || ''}" placeholder="e.g. Sat/Sun OK, Tue/Thu check schedule" /></div>
      <div class="row-actions" style="justify-content:flex-end;margin-top:12px">
        <button class="btn btn-sm" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" type="submit">Save Comp EOI</button>
      </div>
    </form>
  `, { lockBackdrop: true });
};

window.submitCompEoi = (e) => {
  e.preventDefault();
  const m = currentMember();
  const list = state.db.compEoi || (state.db.compEoi = []);
  const rec = {
    pid: m.id, name: m.name, phone: m.phone || "", tier: m.group || "Class", role: m.stuntRole || "Base",
    marComp: document.getElementById("ceMar").value,
    siujo: document.getElementById("ceSiujo").value,
    blackout: document.getElementById("ceBlackout").value.trim() || "None",
    extraPrac: document.getElementById("ceExtra").value.trim() || "TBD",
    consentSigned: Boolean(m.waiverSigned), firmed: false
  };
  const idx = list.findIndex(x => x.pid === m.id);
  if (idx >= 0) list[idx] = { ...list[idx], ...rec };
  else list.unshift(rec);
  logAudit(m.name, `Submitted Comp EOI (Mar Comp: ${rec.marComp}, Siujo: ${rec.siujo})`, "Comp");
  closeModal();
  toast("Comp EOI & availability saved! Coach Fishball & ExCo can see it live.");
  render();
};

window.toggleCompFirm = (pid) => {
  const rec = (state.db.compEoi || []).find(x => x.pid === pid);
  if (!rec) return;
  rec.firmed = !rec.firmed;
  toast(`${rec.name}: ${rec.firmed ? "Firmed for Comp Squad ✓" : "Moved back to EOI Review"}`);
  render();
};

function viewCrmComp() {
  const eois = state.db.compEoi || [];
  const submittedIds = new Set(eois.map(x => x.pid));
  const missingTeam = state.db.people.filter(p => /team/i.test(p.group || "") && !submittedIds.has(p.id));
  const classEois = eois.filter(x => /class/i.test(x.tier || ""));
  const teamEois = eois.filter(x => !/class/i.test(x.tier || ""));
  const firmedCount = eois.filter(x => x.firmed).length;
  const blackoutList = eois.filter(x => x.blackout && !/^none$|^—$/i.test(x.blackout.trim()));
  const waChaseUrl = (p) => {
    const first = (p.name || "").split(" ")[0];
    const cleanPhone = String(p.phone || "").replace(/\D/g, "");
    const num = cleanPhone.length === 8 ? "852" + cleanPhone : cleanPhone;
    const msg = encodeURIComponent(`Hey ${first}! Just checking in about the 20/3 March Comp & Siujo availability — could you fill in your Comp EOI & blackout dates in the Hub when you have a sec? 🙏🏻`);
    return `https://wa.me/${num}?text=${msg}`;
  };

  return `
    <div class="card" style="margin-bottom:16px">
      <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px">
        <div>
          <span class="pill pill-red">COMPETITION EOI · 20/3 MARCH COMP &amp; SIUJO</span>
          <h2 style="margin:6px 0 4px;border:none;padding:0">20/3 March Comp Sign-Up, Blackout Dates &amp; Chaser</h2>
          <div class="muted" style="font-size:12.5px">Team members are chased 1-on-1 via WhatsApp; Class rookies submit optional EOI so Coach Fishball &amp; ExCo can firm up the final roster with full blackout visibility.</div>
        </div>
      </div>

      <div class="grid grid-4" style="margin-bottom:16px">
        <div class="card"><div class="muted">Submitted EOI</div><div class="kpi-val">${eois.length}</div><div class="muted" style="font-size:12px">${teamEois.length} Team · ${classEois.length} Class</div></div>
        <div class="card"><div class="muted">Missing Team (Chase)</div><div class="kpi-val" style="color:var(--primary)">${missingTeam.length}</div><div class="muted" style="font-size:12px">1-tap WhatsApp DM below</div></div>
        <div class="card"><div class="muted">Firmed Comp Squad</div><div class="kpi-val" style="color:#065f46">${firmedCount}</div><div class="muted" style="font-size:12px">20/3 Mar Comp</div></div>
        <div class="card"><div class="muted">Blackout Flags</div><div class="kpi-val" style="color:#b45309">${blackoutList.length}</div><div class="muted" style="font-size:12px">Athletes w/ away dates</div></div>
      </div>

      ${missingTeam.length ? `
        <div class="warn" style="margin-bottom:14px;padding:12px 14px">
          <div style="font-weight:700;margin-bottom:8px">Still Missing Reply (Tap to WhatsApp Individually):</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            ${missingTeam.map(p => `<a href="${waChaseUrl(p)}" target="_blank" rel="noopener" class="btn btn-sm" style="text-decoration:none;background:#fff;border-color:#fca5a5;color:#991b1b">💬 WhatsApp ${p.name.split(" ")[0]} (${p.stuntRole || "Base"}) ↗</a>`).join("")}
          </div>
        </div>
      ` : `<div class="ok" style="margin-bottom:14px;padding:10px 14px">All active Team members have replied! ✓</div>`}

      ${blackoutList.length ? `
        <div style="padding:10px 14px;margin-bottom:14px;border:1px solid #fde68a;background:#fffbeb;border-radius:8px;font-size:12.5px;color:#78350f">
          <strong>⚠️ Active Blackout / Not-in-HK Watch (Coach &amp; ExCo View):</strong>
          ${blackoutList.map(b => `<span style="display:inline-block;margin-left:8px"><strong>${b.name}:</strong> ${b.blackout}</span>`).join(" · ")}
        </div>
      ` : ""}

      <div class="table-wrap">
        <table>
          <thead><tr><th>Athlete</th><th>Track / Role</th><th>Mar Comp (20/3)</th><th>Siujo 小組</th><th>Blackout Dates (Not in HK)</th><th>Extra Prac</th><th>Consent</th><th>Final Status</th></tr></thead>
          <tbody>
            ${eois.map(x => `
              <tr>
                <td><strong>${x.name}</strong></td>
                <td><span class="pill ${/class/i.test(x.tier)?'pill-amber':'pill-blue'}">${x.tier}</span> <small>${x.role}</small></td>
                <td><strong>${x.marComp}</strong></td>
                <td>${x.siujo}</td>
                <td>${x.blackout && !/^none$|^—$/i.test(x.blackout) ? `<span class="pill pill-amber">${x.blackout}</span>` : `<span class="muted">None</span>`}</td>
                <td style="font-size:12px">${x.extraPrac}</td>
                <td>${x.consentSigned ? `<span class="pill pill-green">Signed</span>` : `<span class="pill pill-amber">Missing</span>`}</td>
                <td><button class="btn btn-sm ${x.firmed ? 'btn-active' : ''}" onclick="toggleCompFirm('${x.pid}')">${x.firmed ? "✓ Firmed" : "Firm Squad"}</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function viewCrmAttendance() {
  const counts = { present: 0, late: 0, excused: 0, absent: 0 };
  state.db.people.forEach(p => {
    const s = state.attMap[p.id];
    if (s && counts[s] !== undefined) counts[s]++;
  });
  const unmarked = state.db.people.length - (counts.present + counts.late + counts.excused + counts.absent);

  return `
    <div class="grid grid-4" style="margin-bottom:16px">
      <div class="card"><div class="muted">Present</div><div class="kpi-val" style="color:var(--green)">${counts.present}</div></div>
      <div class="card"><div class="muted">Late / Excused</div><div class="kpi-val" style="color:var(--amber)">${counts.late + counts.excused}</div></div>
      <div class="card"><div class="muted">Absent</div><div class="kpi-val" style="color:var(--primary)">${counts.absent}</div></div>
      <div class="card"><div class="muted">Not Marked</div><div class="kpi-val" style="color:var(--muted)">${unmarked}</div></div>
    </div>

    ${window._stuntPlanConfirmed ? `
      <div class="card" style="margin-bottom:16px">
        <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;margin-bottom:8px">
          <div>
            <span class="pill pill-green">COACH-CONFIRMED STUNT GROUPS (VIEW ONLY)</span>
            <h3 style="margin:4px 0 0">Confirmed by Coach for ${state.db.attendance.sessionName}</h3>
          </div>
          <span class="muted" style="font-size:12px">Managed in Coach Portal → Stunt Groups</span>
        </div>
        <div class="grid grid-3" style="gap:10px">
          ${window._stuntBoard.map(g => `
            <div style="padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--bg)">
              <strong style="font-size:13px">${g.name} (${g.members.length})</strong>
              <div class="muted" style="font-size:12px;margin-top:4px">${g.members.map(m => { const p = state.db.people.find(x => x.id === m.pid); return p ? `${m.dup ? "★ " : ""}${p.name} (${p.stuntRole})` : ""; }).filter(Boolean).join(" · ") || "—"}</div>
            </div>
          `).join("")}
        </div>
      </div>
    ` : `
      <div class="notice" style="margin-bottom:16px;font-size:12.5px">
        <strong>Attendance Only:</strong> Mark Present / Late / Excused / Absent below. Stunt group assignments are managed exclusively by Coaches in <strong>Coach Portal → 托舉分組 Stunt Groups</strong> (once Coach confirms, a read-only summary appears here).
      </div>
    `}

    <div class="card">
      <div class="row-actions" style="justify-content:space-between;margin-bottom:14px">
        <div>
          <h2 style="margin:0">Attendance</h2>
          <span class="muted">${state.db.attendance.sessionName} · <strong>Default = Not Present</strong></span>
        </div>
        <div class="row-actions">
          ${state.role !== "coach" ? `<button class="btn btn-sm" onclick="exportCcsoCsv()">Export CCSO CSV</button>` : ""}
          <button class="btn btn-sm" onclick="quickAddMember()">+ Add Walk-In</button>
          <button class="btn btn-primary btn-sm" onclick="saveAttendance()">Save Attendance</button>
        </div>
      </div>

      ${state.db.people.map(p => {
        const st = state.attMap[p.id] || "";
        return `
          <div class="att-card ${st ? "st-" + st : ""}">
            <div class="person-cell">
              <label title="Click to upload/update photo" style="cursor:pointer;display:flex">
                ${avatarHtml(p, 38)}
                <input type="file" accept="image/*" style="display:none" onchange="uploadProfilePhoto(event,'${p.id}')" />
              </label>
              <div>
                <strong>${p.name}</strong> <span class="pill pill-gray" style="margin-left:4px">${p.stuntRole}</span> ${state.role !== "coach" ? `<span class="muted" style="font-size:12px">UID: ${p.hkuUid || "—"} (${p.membershipType || "Full"})</span>` : ""}
                <div class="muted">${p.group} · Status: <strong>${p.availabilityStatus || "Active"}</strong> · RSVP: <strong>${p.nextRsvp}</strong></div>
              </div>
            </div>
            <div class="row-actions">
              ${["present", "late", "excused", "absent"].map(opt => `
                <button class="btn btn-sm ${st === opt ? "btn-primary" : ""}" onclick="setAttStatus('${p.id}','${opt}')">
                  ${opt.charAt(0).toUpperCase() + opt.slice(1)}
                </button>`).join("")}
            </div>
          </div>`;
      }).join("")}
    </div>
  `;
}

function viewCrmDev() {
  if (state.role !== "admin") {
    return `<div class="card"><h2>Restricted — Webmaster (Charlotte) Only</h2><p class="muted">This Developer &amp; Architecture Command Hub is strictly restricted to the Webmaster (<code>admin</code>) account.</p></div>`;
  }
  return `
    <div class="card" style="padding:14px 16px;margin-bottom:14px">
      <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
        <div>
          <span class="pill pill-red">WEBMASTER ONLY · CHARLOTTE</span>
          <h2 style="margin:6px 0 2px">Developer GI Command Hub</h2>
          <span class="muted" style="font-size:12.5px">Live interactive System Mindmap (42 nodes, Fit/Zoom), CRM &amp; Role Flows, and Granular 35-Task Linear Launch Roadmap.</span>
        </div>
        <a class="btn btn-primary btn-sm" href="dev_hub.html?v=20261231z35" target="_blank" rel="noopener" style="text-decoration:none">Open Fullscreen ↗</a>
      </div>
    </div>
    <div class="card" style="padding:0;overflow:hidden">
      <iframe src="dev_hub.html?v=20261231z35" title="HKU Cheer Webmaster Dev Hub" style="width:100%;height:82vh;min-height:680px;border:none;display:block;background:#f8fafc"></iframe>
    </div>
  `;
}

function viewCrmCcso() {
  const docs = state.db.ccsoDocs || { workingDocs: [], r2Snapshots: [] };
  return `
    <div class="card" style="margin-bottom:16px">
      <div class="row-actions" style="justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px">
        <div>
          <span class="pill pill-red">GEN SEC &amp; GOVERNANCE</span>
          <h2 style="margin:6px 0 4px">CCSO Documents — Drive Working Index + Private R2 Vault</h2>
          <span class="muted">Working docs stay in <strong>1 shared Google Drive folder</strong> (zero version chaos). Final signed waivers &amp; submitted CCSO PDFs live locked in <strong>Private Cloudflare R2</strong>.</span>
        </div>
        <div class="row-actions" style="gap:6px;flex-wrap:wrap">
          <a class="btn btn-sm" href="${docs.driveFolderUrl || '#'}" target="_blank" rel="noopener">📂 Open Shared ExCo Drive ↗</a>
          <button class="btn btn-sm" onclick="exportCcsoCsv()">Download CCSO Attendance CSV</button>
          <button class="btn btn-primary btn-sm" onclick="exportTrainingHoursCsv()">Download Training Hours &amp; Booking CSV</button>
        </div>
      </div>

      <h3 style="margin:12px 0 8px">1. Working Docs (Linked to Google Drive — 1 Folder Handover)</h3>
      <div class="table-wrap" style="margin-bottom:18px">
        <table>
          <thead><tr><th>Document</th><th>Owner</th><th>Deadline</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${docs.workingDocs.map(d => `
              <tr>
                <td><strong>${d.title}</strong><div class="muted" style="font-size:11.5px">Updated ${d.updated}</div></td>
                <td>${d.owner}</td>
                <td>${d.deadline}</td>
                <td><span class="pill ${d.status === "Submitted" ? "pill-green" : d.status === "Ready" ? "pill-amber" : "pill-gray"}">${d.status}</span></td>
                <td>
                  <div class="row-actions" style="gap:6px">
                    <button class="btn btn-sm" onclick="cycleCcsoDocStatus('${d.id}')">Cycle Status</button>
                    <a class="btn btn-primary btn-sm" href="${d.driveUrl}" target="_blank" rel="noopener">Open in Drive ↗</a>
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>

      <h3 style="margin:12px 0 8px">2. Locked Final Snapshots (Private Cloudflare R2 · 60-Sec Signed URLs)</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Locked Record</th><th>Category</th><th>Coverage</th><th>Storage</th><th>Action</th></tr></thead>
          <tbody>
            ${docs.r2Snapshots.map(r => `
              <tr>
                <td><strong>${r.title}</strong><div class="muted" style="font-size:11.5px">${r.lockedDate}</div></td>
                <td><span class="pill pill-gray">${r.category}</span></td>
                <td>${r.count}</td>
                <td><span class="muted" style="font-size:12px">🔒 ${r.size}</span></td>
                <td><button class="btn btn-sm" onclick="previewR2Snapshot('${r.id}')">🔒 Signed Preview</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3 style="margin:0 0 10px">3. CCSO / CEDARS Funding Packet Checklist</h3>
      ${state.db.ccsoChecklist.map(c => `
        <div class="checkbox-row" style="margin:8px 0">
          <input type="checkbox" ${c.done ? "checked" : ""} onchange="toggleCcso('${c.id}')" />
          <span style="${c.done ? "text-decoration:line-through;color:var(--muted)" : ""}">${c.item}</span>
        </div>
      `).join("")}
    </div>
  `;
}

window.cycleCcsoDocStatus = (id) => {
  const d = (state.db.ccsoDocs?.workingDocs || []).find(x => x.id === id);
  if (!d) return;
  const order = ["Draft", "Ready", "Submitted"];
  d.status = order[(order.indexOf(d.status) + 1) % order.length];
  toast(`Updated "${d.title}" to ${d.status}`);
  render();
};

window.previewR2Snapshot = (id) => {
  const r = (state.db.ccsoDocs?.r2Snapshots || []).find(x => x.id === id);
  if (!r) return;
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <span class="pill pill-red">PRIVATE R2 · 60-SEC SIGNED LINK</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <h3 style="margin:0 0 8px">${r.title}</h3>
    <p class="muted" style="font-size:13px">In Phase 2 (Cloudflare Workers + R2), clicking this verifies your <code>${state.role}</code> session cookie on the server and issues a 60-second expiring signed URL. Non-ExCo users get <code>403 Forbidden</code>.</p>
    <div class="notice" style="margin:12px 0"><strong>Category:</strong> ${r.category}<br/><strong>Status:</strong> ${r.count} (${r.lockedDate})<br/><strong>Bucket:</strong> <code>hkucheer-private-r2/${r.id.toLowerCase()}</code></div>
    <div class="row-actions" style="justify-content:flex-end">
      <button class="btn btn-primary btn-sm" onclick="closeModal()">Close</button>
    </div>
  `);
};

window.openReimbSubmitModal = () => {
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <h3 style="margin:0">Submit Reimbursement / Coach Payout</h3>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <p class="muted" style="font-size:13px;margin-bottom:12px">ExCo, Coaches, or teammates can log an expense or coach payout record with receipt for Fin Sec review.</p>
    <form onsubmit="submitReimbursement(event)">
      <div class="grid grid-2">
        <div class="form-group"><label>Payee Name *</label><input id="rmPayee" required value="${state.userName || ""}" placeholder="e.g. Coach Fishball / Chris Wong" /></div>
        <div class="form-group">
          <label>Category</label>
          <select id="rmCat" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
            <option>Coach Payroll</option><option>LCSD Court</option><option>Supplies / Merch</option><option>Event / Social</option><option>Teammate Reimbursement</option>
          </select>
        </div>
      </div>
      <div class="grid grid-2">
        <div class="form-group"><label>Amount (HK$) *</label><input id="rmAmt" type="number" required placeholder="e.g. 500" /></div>
        <div class="form-group"><label>Receipt / Proof (Optional)</label><input id="rmFile" type="file" accept="image/*,.pdf" /></div>
      </div>
      <div class="form-group"><label>Description / Purpose *</label><input id="rmDesc" required placeholder="e.g. Dec 17 Thu Training 2 hrs @ $250/hr" /></div>
      <div class="row-actions" style="justify-content:flex-end;margin-top:12px">
        <button class="btn btn-sm" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" type="submit">Submit Record</button>
      </div>
    </form>
  `, { lockBackdrop: true });
};

window.submitReimbursement = (e) => {
  e.preventDefault();
  const payee = document.getElementById("rmPayee").value.trim();
  const category = document.getElementById("rmCat").value;
  const amountHkd = Number(document.getElementById("rmAmt").value) || 0;
  const desc = document.getElementById("rmDesc").value.trim();
  state.db.reimbursements.unshift({
    id: "RMB-" + (state.db.reimbursements.length + 1).toString().padStart(2, "0"),
    payee, category, desc, amountHkd, status: "Pending", month: "Dec 2026"
  });
  logAudit(payee, `Submitted ${category} record: ${desc} (HK$${amountHkd})`, "Finance");
  closeModal();
  toast("Reimbursement / payout record submitted for Fin Sec!");
  render();
};

window.toggleCcso = (id) => {
  const c = state.db.ccsoChecklist.find(x => x.id === id);
  if (c) c.done = !c.done;
  render();
};

window.exportTrainingHoursCsv = () => {
  const rows = [
    ["Date", "Slot", "Venue", "BookingRef", "Hours", "CostHKD", "PaidBy", "ReceiptUploaded", "ReimbursementStatus"],
    ...state.db.bookings.map(b => [b.date || "", b.slot, b.venue, b.bookingRef || "—", "3", b.costHkd || 0, b.paidBy || "—", b.receiptUploaded ? "Yes" : "No", b.reimbursementStatus])
  ];
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "hku_cheer_training_hours_and_bookings.csv";
  a.click();
  toast("Downloaded Training Hours & Booking Record CSV!");
};

window.exportCcsoCsv = () => {
  const rows = [
    ["SessionDate", "Venue", "HKU_UID", "FullName", "MembershipType", "AttendanceStatus"],
    ...state.db.people.map(p => [
      state.db.attendance.sessionDate || "2026-12-10",
      state.db.attendance.venue || "Shek Tong Tsui Sports Centre",
      p.hkuUid || "",
      p.name,
      p.membershipType || "Full",
      state.attMap[p.id] || "absent"
    ])
  ];
  const csv = rows.map(r => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "hku_cheer_ccso_attendance.csv";
  a.click();
  toast("Exported CCSO Attendance CSV (UID + Name + Membership Type)!");
};

window.setAttStatus = (pid, st) => {
  state.attMap[pid] = state.attMap[pid] === st ? "" : st;
  render();
};

window.saveAttendance = () => {
  const n = Object.values(state.attMap).filter(Boolean).length;
  logAudit(state.userName || state.role, `Saved attendance (${n}/${state.db.people.length} marked)`);
  toast(`Attendance saved (${n} marked) & logged to Audit Log!`);
};

function viewCrmCoach() {
  return `
    <div class="card">
      <span class="pill pill-red">教練專區 · COACH PORTAL (繁中 / EN)</span>
      <h2 style="margin:6px 0 4px">隊員名單、身高體重及安全資料 · Coach Roster</h2>
      <p class="muted">身高體重、<strong>傷患/醫療備註 (Medical Info)</strong>、多位置托舉角色及 Class ↔ Team 調整<strong>僅限教練及管理員檢視</strong>。組別調整為內部草稿，不會自動通知隊員，隨時可還原。</p>
      <div class="table-wrap" style="margin-top:10px">
        <table>
          <thead><tr><th>隊員 Athlete</th><th>組別 Group</th><th>位置 Stunt Roles</th><th>身高 / 體重 H/W</th><th>傷患及醫療備註 Medical</th><th>內部調整 Action</th></tr></thead>
          <tbody>
            ${state.db.people.map(p => `
              <tr>
                <td><strong>${p.name}</strong></td>
                <td><span class="pill ${p.group === 'Team' ? 'pill-green' : 'pill-gray'}">${p.group}</span></td>
                <td>${(p.stuntRoles || [p.stuntRole]).map(r => `<span class="pill pill-blue" style="margin:2px">${r}</span>`).join("")}</td>
                <td>
                  ${p.heightCm} cm / <strong>${p.weightKg} kg</strong>
                  <div class="muted" style="font-size:11px">體重更新 Updated: ${p.weightUpdatedAt || "2026-09-15"}</div>
                </td>
                <td><span class="muted" style="font-size:12.5px">${p.medicalInfo || "無 None"}</span></td>
                <td>
                  ${p.group.includes("Class")
                    ? `<button class="btn btn-primary btn-sm" onclick="toggleTeamGroup('${p.id}', 'Team')">升上 Team · Promote</button>`
                    : `<button class="btn btn-sm" onclick="toggleTeamGroup('${p.id}', 'Class (Beginners)')">↩ 調回 Class · Revert</button>`}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

window._stuntPlanConfirmed = false;
window.confirmStuntPlanToExco = () => {
  window._stuntPlanConfirmed = !window._stuntPlanConfirmed;
  logAudit(state.userName || "Coach", window._stuntPlanConfirmed ? "Confirmed stunt groups for ExCo read-only view" : "Unpublished stunt groups from ExCo view", "Coaching");
  toast(window._stuntPlanConfirmed ? "已確認並分享給 ExCo 檢視！Confirmed for ExCo view." : "已轉為教練內部草稿！Set back to Coach draft.");
  render();
};

window._coachOnlySensed = false;
function rsvpBadgeHtml(rsvp) {
  if (rsvp === "yes") return `<span style="font-size:10.5px;padding:1px 6px;border-radius:999px;background:#dcfce7;color:#15803d;font-weight:700">✓ 來 Going</span>`;
  if (rsvp === "late") return `<span style="font-size:10.5px;padding:1px 6px;border-radius:999px;background:#fef3c7;color:#b45309;font-weight:700">⏰ 遲到 Late</span>`;
  if (rsvp === "no") return `<span style="font-size:10.5px;padding:1px 6px;border-radius:999px;background:#fee2e2;color:#b91c1c;font-weight:700">✗ 缺席 No</span>`;
  return `<span style="font-size:10.5px;padding:1px 6px;border-radius:999px;background:#e4e4e7;color:#52525b;font-weight:700">? 未覆</span>`;
}

function viewCrmCoachStunts() {
  const placedPids = new Set(window._stuntBoard.flatMap(g => g.members.map(m => m.pid)));
  const poolPeople = state.db.people.filter(p => !placedPids.has(p.id) && (!window._coachOnlySensed || p.nextRsvp === "yes" || p.nextRsvp === "late"));
  const sensedComing = state.db.people.filter(p => p.nextRsvp === "yes" || p.nextRsvp === "late").length;
  return `
    <div class="card">
      <div class="row-actions" style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
        <div>
          <span class="pill pill-red">教練專區 · COACH PORTAL (繁中 / EN)</span>
          <h2 style="margin:6px 0 2px">互動托舉分組板 · Interactive Stunt Group Board</h2>
          <div class="muted" style="font-size:12.5px">已顯示每位隊員的<strong>事前報名 (Sensing)</strong> 狀態（已報名出席：${sensedComing}/${state.db.people.length} 人） · <span style="color:#991b1b;font-weight:700">Flyer 尖子</span> · <span style="color:#1e40af;font-weight:700">Base 底層</span> · <span style="color:#6b21a8;font-weight:700">Back Spot 後保</span></div>
        </div>
        <div class="row-actions" style="gap:6px;flex-wrap:wrap">
          <button class="btn btn-sm ${window._coachOnlySensed ? "btn-primary" : ""}" onclick="window._coachOnlySensed=!window._coachOnlySensed;render()">${window._coachOnlySensed ? "✓ 只顯示已報名出席 Only Sensed" : "篩選：只顯示已報名 Filter Sensed"}</button>
          <button class="btn btn-sm" onclick="addStuntGroup()">+ 新增組別 Add Group</button>
          <button class="btn btn-sm" onclick="saveStuntPlan()">💾 儲存草稿 Save Draft</button>
          <button class="btn ${window._stuntPlanConfirmed ? "btn-sm" : "btn-primary btn-sm"}" onclick="confirmStuntPlanToExco()">${window._stuntPlanConfirmed ? "✓ 已分享給 ExCo (點擊收回)" : "✓ 確認並分享給 ExCo Confirm"}</button>
        </div>
      </div>

      <div class="notice" style="margin-bottom:12px;font-size:12.5px">
        <strong>✨ 智能配對建議 Smart Pairing (上次訓練 Last Session · Thu 10 Dec):</strong>
        Jamie Lam (Flyer) + Alex Chan (Main Base) + Taylor Ng (Back Spot) 上次成功完成 <strong>First Clean Lib</strong> · 建議保持同組 Group 1。
      </div>

      <div ondragover="event.preventDefault()" ondrop="stuntDrop('POOL')" style="padding:10px 12px;border:1.5px dashed var(--border);border-radius:10px;background:var(--bg);margin-bottom:12px">
        <div style="font-size:11.5px;font-weight:700;color:var(--muted);margin-bottom:8px">未分組名單 UNASSIGNED POOL (${poolPeople.length}) — 拖拉或點選下方組別移動</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          ${poolPeople.map(p => `
            <div draggable="true" ondragstart="stuntDragStart('${p.id}','POOL',0)" style="display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;border:1px solid;cursor:grab;font-size:12.5px;font-weight:600;${roleChipStyle(p.stuntRole, false)}">
              ${avatarHtml(p, 22)}
              <span>${p.name} <small>(${p.stuntRole})</small></span>
              ${rsvpBadgeHtml(p.nextRsvp)}
              <select onchange="stuntMoveSelect('${p.id}','POOL',0,this.value)" style="font-size:11px;padding:1px 4px;border-radius:6px;border:1px solid rgba(0,0,0,0.15);background:rgba(255,255,255,0.8)">
                <option value="">移動→</option>
                ${window._stuntBoard.map(g => `<option value="${g.id}">${g.id}</option>`).join("")}
              </select>
            </div>
          `).join("") || `<span class="muted" style="font-size:12px">所有隊員已分組！Everyone is assigned!</span>`}
        </div>
      </div>

      <div class="grid grid-3" style="gap:12px">
        ${window._stuntBoard.map(g => `
          <div ondragover="event.preventDefault()" ondrop="stuntDrop('${g.id}')" style="padding:12px;border:1.5px solid var(--border);border-radius:12px;background:#fafafa;min-height:140px">
            <div class="row-actions" style="justify-content:space-between;margin-bottom:8px">
              <strong style="font-size:13.5px">${g.name}</strong>
              <span class="pill pill-gray">${g.members.length} 人</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px">
              ${g.members.map((m, idx) => {
                const p = state.db.people.find(x => x.id === m.pid);
                if (!p) return "";
                if (window._coachOnlySensed && p.nextRsvp !== "yes" && p.nextRsvp !== "late") return "";
                return `
                  <div draggable="true" ondragstart="stuntDragStart('${p.id}','${g.id}',${idx})" style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 9px;border-radius:10px;border:1px solid;cursor:grab;font-size:12px;font-weight:600;${roleChipStyle(p.stuntRole, m.dup)}">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                      ${avatarHtml(p, 22)}
                      <span>${m.dup ? "★ " : ""}${p.name} <small style="opacity:0.8">(${p.stuntRole} · ${p.weightKg}kg)</small></span>
                      ${rsvpBadgeHtml(p.nextRsvp)}
                    </div>
                    <div style="display:flex;gap:4px">
                      <select onchange="stuntMoveSelect('${p.id}','${g.id}',${idx},this.value)" style="font-size:10.5px;padding:1px 3px;border-radius:5px;border:1px solid rgba(0,0,0,0.15);background:rgba(255,255,255,0.85)">
                        <option value="">↔</option>
                        <option value="POOL">Pool</option>
                        ${window._stuntBoard.filter(x => x.id !== g.id).map(x => `<option value="${x.id}">${x.id}</option>`).join("")}
                      </select>
                      <button type="button" title="跨組重覆 Duplicate" onclick="stuntDuplicate('${p.id}','${window._stuntBoard.find(x => x.id !== g.id)?.id || g.id}')" style="border:none;background:rgba(255,255,255,0.75);border-radius:6px;padding:1px 5px;font-size:11px;cursor:pointer;font-weight:700">+★</button>
                      <button type="button" title="移除 Remove" onclick="stuntRemoveChip('${g.id}',${idx})" style="border:none;background:rgba(255,255,255,0.75);border-radius:6px;padding:1px 5px;font-size:11px;cursor:pointer">×</button>
                    </div>
                  </div>`;
              }).join("") || `<div class="muted" style="font-size:12px;padding:12px 0;text-align:center">拖拉隊員到此處 Drop athletes here</div>`}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function viewCrmCoachCal() {
  const sessions = state.db.sessions || [];
  const going = state.db.people.filter(p => p.nextRsvp === "yes");
  const late = state.db.people.filter(p => p.nextRsvp === "late");
  const absent = state.db.people.filter(p => p.nextRsvp === "no");
  const pending = state.db.people.filter(p => !["yes", "late", "no"].includes(p.nextRsvp));
  return `
    <div class="card" style="margin-bottom:16px">
      <span class="pill pill-red">事前報名 · SENSING (RSVP)</span>
      <h2 style="margin:6px 0 4px">下節訓練事前報名 · Upcoming Session Sensing</h2>
      <p class="muted" style="margin-bottom:12px"><strong>事前報名 (Sensing)</strong> 讓教練於訓練前知道誰會出席（Flyer / Base / Back Spot 人數），方便預先安排托舉分組。</p>
      <div class="grid grid-4" style="margin-bottom:14px">
        <div style="padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--bg)"><div class="muted" style="font-size:12px">出席 Going</div><div style="font-size:24px;font-weight:800;color:var(--green)">${going.length}</div></div>
        <div style="padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--bg)"><div class="muted" style="font-size:12px">遲到 Late</div><div style="font-size:24px;font-weight:800;color:var(--amber)">${late.length}</div></div>
        <div style="padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--bg)"><div class="muted" style="font-size:12px">缺席 Can't Come</div><div style="font-size:24px;font-weight:800;color:var(--primary)">${absent.length}</div></div>
        <div style="padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--bg)"><div class="muted" style="font-size:12px">未回覆 Pending</div><div style="font-size:24px;font-weight:800;color:var(--muted)">${pending.length}</div></div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>隊員 Athlete</th><th>組別 Group</th><th>位置 Role</th><th>事前報名 Sensing</th><th>現場點名 Actual Attendance (ExCo)</th></tr></thead>
          <tbody>
            ${state.db.people.map(p => {
              const att = state.attMap[p.id];
              const attBadge = att === "present" ? `<span class="pill pill-green">✓ 到齊 Present</span>`
                : att === "late" ? `<span class="pill pill-amber">⏰ 遲到 Late</span>`
                : att === "excused" ? `<span class="pill pill-blue">請假 Excused</span>`
                : att === "absent" ? `<span class="pill pill-red">✗ 缺席 Absent</span>`
                : `<span class="muted" style="font-size:12px">待 ExCo 現場點名 Pending</span>`;
              return `
                <tr>
                  <td><strong>${p.name}</strong></td>
                  <td><span class="pill pill-gray">${p.group}</span></td>
                  <td>${p.stuntRole}</td>
                  <td>${rsvpBadgeHtml(p.nextRsvp)}</td>
                  <td>${attBadge}</td>
                </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <span class="pill pill-blue">訓練時間表 · TRAINING SCHEDULE</span>
      <h2 style="margin:6px 0 4px">近期訓練日期與場地 · Upcoming Sessions</h2>
      <div class="table-wrap" style="margin-top:10px">
        <table>
          <thead><tr><th>日期與時間 Date &amp; Time</th><th>訓練項目 Session</th><th>場地 Venue</th><th>已報名人數 Sensed</th></tr></thead>
          <tbody>
            ${sessions.map(s => `
              <tr>
                <td><strong>${s.date}</strong><div class="muted" style="font-size:12px">${s.time || "19:00–22:00"}</div></td>
                <td><strong>${s.title}</strong></td>
                <td>${s.venue || "待定 TBC"}</td>
                <td><span class="pill pill-green">${going.length + late.length} 人 Going/Late</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function viewCrmCoachProfile() {
  return `
    <div class="grid grid-2" style="align-items:start">
      <div class="card">
        <span class="pill pill-red">教練帳戶 · COACH ACCOUNT</span>
        <h2 style="margin:6px 0 4px">個人設定 · Coach Profile</h2>
        <p class="muted">登入帳戶 Logged in as: <strong>${state.userName || "Coach Fishball"}</strong> (<code>coach</code>)</p>
        <form onsubmit="event.preventDefault();toast('教練密碼已更新！Coach password updated.');" style="margin-top:12px">
          <div class="form-group"><label>新密碼 New Password</label><input type="password" required placeholder="輸入新密碼 Enter new password" /></div>
          <div class="form-group"><label>確認新密碼 Confirm Password</label><input type="password" required placeholder="再次輸入密碼 Confirm password" /></div>
          <button class="btn btn-primary btn-sm" type="submit">更新密碼 Update Password</button>
        </form>
      </div>
      <div class="card">
        <h2 style="margin-top:0">帳戶操作 · Account Actions</h2>
        <p class="muted">需要切換至其他帳戶或登出時，可在此安全登出。</p>
        <div class="row-actions" style="gap:8px;margin-top:14px;flex-wrap:wrap">
          <button class="btn btn-sm" onclick="setTab('login')">切換帳戶 Switch Account</button>
          <button class="btn btn-primary btn-sm" onclick="logout()">登出 Log Out</button>
        </div>
      </div>
    </div>
  `;
}

window.toggleTeamGroup = (pid, targetGroup) => {
  const p = state.db.people.find(x => x.id === pid);
  if (!p) return;
  const ok = window.confirm(`⚠ Confirm: Move ${p.name} from "${p.group}" to "${targetGroup}"?\n\nNote: This is an internal change — ${p.name} is NOT auto-notified, and you can revert anytime.`);
  if (!ok) return;
  const prev = p.group;
  p.group = targetGroup;
  logAudit(state.userName || "Coach", `Changed ${p.name} group: ${prev} -> ${targetGroup} (not auto-notified)`, "Ops");
  toast(`Moved ${p.name} to ${targetGroup} (not auto-notified; reversible).`);
  render();
};

function viewCrmCheckins() {
  return `
    <div class="card">
      <h2>Retention Check-Ins (Human Follow-Up Only)</h2>
      <p class="muted" style="margin-bottom:12px">Signals create a reminder for a human to check in — nobody is ever auto-labelled a dropout.</p>
      ${state.db.checkIns.map(c => `
        <div class="att-row">
          <div><strong>${c.personName}</strong><br/><span class="muted">${c.signal} · Owner: ${c.owner}</span></div>
          <button class="btn btn-sm" onclick="toast('Logged human check-in for ${c.personName}')">Log Check-In</button>
        </div>
      `).join("")}
    </div>
  `;
}

function viewCrmDdl() {
  const cats = ["All", "LCSD Booking", "CCSO / CEDARS", "Finance DDL", "Event"];
  const items = state.db.ddlItems.filter(d => state.ddlFilter === "All" || d.category === state.ddlFilter);
  return `
    <div class="card">
      <div class="row-actions" style="justify-content:space-between;margin-bottom:12px">
        <div>
          <h2 style="margin:0">DDL &amp; What-to-Do Ops Calendar</h2>
          <span class="muted">Upcoming ExCo deadlines, 7:00 AM LCSD bookings, CCSO packets, and events.</span>
        </div>
      </div>
      <div class="row-actions" style="margin-bottom:14px;flex-wrap:wrap">
        ${cats.map(c => `<button class="btn btn-sm ${state.ddlFilter === c ? 'btn-primary' : ''}" onclick="setDdlFilter('${c}')">${c}</button>`).join("")}
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>DDL Date</th><th>What to Do</th><th>Category</th><th>Owner</th><th>Status / Flag</th></tr></thead>
          <tbody>
            ${items.map(d => `
              <tr style="${d.flagged ? 'background:var(--primary-soft)' : ''}">
                <td><code>${d.date}</code></td>
                <td style="${d.done ? 'text-decoration:line-through;color:var(--muted)' : ''}"><strong>${d.title}</strong></td>
                <td><span class="pill pill-gray">${d.category}</span></td>
                <td>${d.owner}</td>
                <td>
                  <div class="row-actions" style="gap:6px">
                    <button class="btn btn-sm ${d.done ? 'btn-primary' : ''}" onclick="toggleDdlDone('${d.id}')">${d.done ? 'Done ✓' : 'Mark Done'}</button>
                    <button class="btn btn-sm" onclick="toggleDdlFlag('${d.id}')">${d.flagged ? '🚩 Flagged' : 'Flag'}</button>
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

window.setDdlFilter = (c) => { state.ddlFilter = c; render(); };
window.toggleDdlDone = (id) => {
  const d = state.db.ddlItems.find(x => x.id === id);
  if (d) { d.done = !d.done; logAudit(state.userName || state.role, `${d.done ? "Completed" : "Reopened"} DDL: ${d.title}`, "DDL"); }
  render();
};
window.toggleDdlFlag = (id) => {
  const d = state.db.ddlItems.find(x => x.id === id);
  if (d) d.flagged = !d.flagged;
  render();
};

window._growthDetail = "quiet";
window._funnelStage = "all";
window._funnelOwner = "all";
window._funnelView = "list";
window._funnelOpenId = null;
const FUNNEL_STAGES = [
  { id: "lead_email", label: "1. Google / Step 1 Lead", short: "Step 1 Lead", color: "pill-red" },
  { id: "waiver_pending", label: "2. Waiver Pending", short: "Waiver", color: "pill-amber" },
  { id: "unpaid", label: "3. Unpaid / Cash", short: "Unpaid", color: "pill-amber" },
  { id: "active_class", label: "4. Active Class", short: "Class", color: "pill-blue" },
  { id: "team_squad", label: "5. Team / Comp", short: "Team / Comp", color: "pill-green" }
];
const FUNNEL_OWNERS = ["Unassigned", "Chris Wong", "Jacky (Fin)", "Liu Long Kiu (P)", "TeamCo"];
const FUNNEL_PRIORITIES = ["Urgent", "High", "Normal", "Low"];
const CS_MICRO_STEPS = [
  { key: "email", label: "Email / Step 1 Captured" },
  { key: "waIntro", label: "WhatsApp Intro Sent" },
  { key: "waiver", label: "Appendix E Waiver Signed" },
  { key: "paid", label: "Membership Paid / Cash Verified" },
  { key: "waGroup", label: "Added to Squad WhatsApp Group" },
  { key: "firstClass", label: "Attended 1st Class / Headshot" }
];

function priorityBadge(p) {
  if (p === "Urgent") return `<span class="pill pill-red">🔴 Urgent</span>`;
  if (p === "High") return `<span class="pill pill-amber">🟠 High</span>`;
  if (p === "Low") return `<span class="pill pill-gray">⚪ Low</span>`;
  return `<span class="pill pill-blue">🟡 Normal</span>`;
}

window.cycleFunnelPriority = (id) => {
  const row = (state.db.crmFunnel || []).find(x => x.id === id);
  if (!row) return;
  row.priority = FUNNEL_PRIORITIES[(FUNNEL_PRIORITIES.indexOf(row.priority || "Normal") + 1) % FUNNEL_PRIORITIES.length];
  row.updatedAt = new Date().toISOString().slice(0, 10);
  render();
};

window.toggleFunnelStep = (id, key) => {
  const row = (state.db.crmFunnel || []).find(x => x.id === id);
  if (!row) return;
  row.steps = row.steps || {};
  row.steps[key] = !row.steps[key];
  row.updatedAt = new Date().toISOString().slice(0, 10);
  logAudit(state.userName || "ExCo", `Toggled CS step "${key}" (${row.steps[key] ? "Done" : "Open"}) for ${row.id} ${row.name}`, "Growth");
  render();
};

window.updateFunnelStage = (id, stage) => {
  const row = (state.db.crmFunnel || []).find(x => x.id === id);
  if (!row) return;
  row.stage = stage;
  row.updatedAt = new Date().toISOString().slice(0, 10);
  logAudit(state.userName || "ExCo", `Moved lead ${row.id} ${row.name} to stage "${stage}"`, "Growth");
  toast(`Updated ${row.id} (${row.name}) stage!`);
  render();
};

window.updateFunnelOwner = (id, owner) => {
  const row = (state.db.crmFunnel || []).find(x => x.id === id);
  if (!row) return;
  row.owner = owner;
  row.updatedAt = new Date().toISOString().slice(0, 10);
  logAudit(state.userName || "ExCo", `Assigned follow-up for ${row.id} ${row.name} to ${owner}`, "Growth");
  toast(`Assigned ${row.id} to ${owner}!`);
  render();
};

window.logFunnelNote = (id) => {
  const row = (state.db.crmFunnel || []).find(x => x.id === id);
  if (!row) return;
  const note = prompt(`Follow-up note for ${row.id} ${row.name}:`, row.note || "");
  if (note === null) return;
  row.note = note.trim();
  row.updatedAt = new Date().toISOString().slice(0, 10);
  logAudit(state.userName || "ExCo", `Logged CS note for ${row.id} ${row.name}: "${row.note}"`, "Growth");
  toast(`Saved note for ${row.id}!`);
  render();
};

window.addFunnelLeadModal = () => {
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <h3 style="margin:0">+ Add CS Lead / Issue to Funnel</h3>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="saveNewFunnelLead(event)">
      <div class="grid grid-2">
        <div class="form-group"><label>Name *</label><input id="flName" required placeholder="e.g. Sam Lau" /></div>
        <div class="form-group"><label>Source</label><input id="flSrc" value="IG DM / Winter Intake" /></div>
      </div>
      <div class="grid grid-2">
        <div class="form-group"><label>Email</label><input id="flEmail" type="email" placeholder="sam@gmail.com" /></div>
        <div class="form-group"><label>WhatsApp Phone</label><input id="flPhone" placeholder="e.g. 91234567" /></div>
      </div>
      <div class="grid grid-3">
        <div class="form-group">
          <label>Stage</label>
          <select id="flStage" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
            ${FUNNEL_STAGES.map(s => `<option value="${s.id}">${s.label}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label>Priority</label>
          <select id="flPrio" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
            ${FUNNEL_PRIORITIES.map(p => `<option ${p === "High" ? "selected" : ""}>${p}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label>Follow-Up Due</label>
          <input id="flDue" type="date" value="2027-01-03" />
        </div>
      </div>
      <div class="grid grid-2">
        <div class="form-group">
          <label>Follow-Up Owner</label>
          <select id="flOwner" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
            ${FUNNEL_OWNERS.map(o => `<option>${o}</option>`).join("")}
          </select>
        </div>
        <div class="form-group"><label>Follow-Up Note</label><input id="flNote" placeholder="e.g. Asked about Thursday taster" /></div>
      </div>
      <div class="row-actions" style="justify-content:flex-end;margin-top:12px">
        <button class="btn btn-sm" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" type="submit">Create Lead Issue</button>
      </div>
    </form>
  `);
};

window.saveNewFunnelLead = (e) => {
  e.preventDefault();
  const list = state.db.crmFunnel || (state.db.crmFunnel = []);
  list.unshift({
    id: "CHEER-" + String(list.length + 1).padStart(2, "0"),
    name: document.getElementById("flName").value.trim(),
    source: document.getElementById("flSrc").value.trim() || "Manual",
    email: document.getElementById("flEmail").value.trim(),
    phone: document.getElementById("flPhone").value.trim(),
    stage: document.getElementById("flStage").value,
    priority: document.getElementById("flPrio").value,
    dueDate: document.getElementById("flDue").value || "2027-01-03",
    owner: document.getElementById("flOwner").value,
    note: document.getElementById("flNote").value.trim(),
    updatedAt: new Date().toISOString().slice(0, 10),
    steps: { email: true, waIntro: false, waiver: false, paid: false, waGroup: false, firstClass: false }
  });
  closeModal();
  toast("Created CS Lead Issue in Funnel!");
  render();
};

const ANALYTICS_KEY = "hkucheer_analytics_v1";
function getSiteAnalytics() {
  const def = {
    pages: { "/": 142, "/join/": 64, "/partners/": 29, "/team/": 51, "/news/": 47, "/history/": 38, "/store/": 26 },
    cta: { hero_join: 48, hero_jump_partners: 14, hero_jump_history: 11, bottom_partner_collab: 9, wall_showcase: 7, google_signin_tap: 34 },
    funnel: { join_view: 64, google_tap: 34, step1_submit: 22, waiver_signed: 16, paid_member: 11 },
    sources: { ig_bio: 78, regday_qr: 31, reels: 19, direct: 14 }
  };
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    return raw ? JSON.parse(raw) : def;
  } catch (e) { return def; }
}
window.trackSiteEvent = (kind, key) => {
  try {
    const a = getSiteAnalytics();
    if (kind === "page") {
      a.pages[key] = (a.pages[key] || 0) + 1;
      if (key === "/join/") a.funnel.join_view = (a.funnel.join_view || 0) + 1;
    } else if (kind === "cta") {
      a.cta[key] = (a.cta[key] || 0) + 1;
    } else if (kind === "funnel") {
      a.funnel[key] = (a.funnel[key] || 0) + 1;
    }
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(a));
  } catch (e) {}
};
window.resetSiteAnalytics = () => {
  try { localStorage.removeItem(ANALYTICS_KEY); } catch (e) {}
  toast("Reset local analytics counters to baseline");
  render();
};

function viewCrmGrowth() {
  const an = getSiteAnalytics();
  const fSteps = [
    { label: "1. Visited /join/", val: an.funnel.join_view || 0 },
    { label: "2. Tapped Google Sign-In", val: an.funnel.google_tap || 0 },
    { label: "3. Completed Step 1 (EID)", val: an.funnel.step1_submit || 0 },
    { label: "4. Signed Waiver", val: an.funnel.waiver_signed || 0 },
    { label: "5. Paid Active Member (TID)", val: an.funnel.paid_member || 0 }
  ];
  const fTop = Math.max(1, fSteps[0].val);
  const analyticsPanel = `
    <div class="card" style="margin-bottom:18px;border-top:3px solid #0d9488">
      <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px">
        <div>
          <span class="pill pill-green">ZERO-COOKIE FIRST-PARTY ANALYTICS · D1 READY</span>
          <h2 style="margin:6px 0 2px">Website Traffic, Clicks &amp; Join Drop-Off Funnel</h2>
          <span class="muted">Live click &amp; page-view telemetry (tracks locally now → syncs to Cloudflare D1 <code>analytics_events</code> + free Cloudflare Web Analytics at launch).</span>
        </div>
        <button class="btn btn-sm" onclick="resetSiteAnalytics()">Reset Counters</button>
      </div>

      <div class="grid grid-2" style="gap:16px;align-items:start">
        <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
          <div style="font-size:11.5px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:var(--muted);margin-bottom:10px">Join Conversion &amp; Drop-Off Funnel</div>
          ${fSteps.map((st, idx) => {
            const pct = Math.round((st.val / fTop) * 100);
            const prev = idx > 0 ? Math.max(1, fSteps[idx - 1].val) : st.val;
            const drop = idx > 0 ? Math.max(0, Math.round((1 - st.val / prev) * 100)) : 0;
            return `
              <div style="margin-bottom:10px">
                <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px">
                  <span><strong>${st.label}</strong></span>
                  <span><strong>${st.val}</strong> <span class="muted">(${pct}%${idx > 0 ? ` · -${drop}% drop` : ""})</span></span>
                </div>
                <div style="height:8px;background:rgba(120,113,108,0.16);border-radius:999px;overflow:hidden">
                  <div style="height:100%;width:${pct}%;background:${idx === 4 ? '#15803d' : '#b91c1c'};border-radius:999px"></div>
                </div>
              </div>`;
          }).join("")}
        </div>

        <div style="display:grid;gap:12px">
          <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
            <div style="font-size:11.5px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:var(--muted);margin-bottom:8px">Page Views by Route</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px">
              ${Object.entries(an.pages).sort((a,b) => b[1] - a[1]).map(([pg, cnt]) => `
                <div style="padding:8px 10px;border-radius:8px;border:1px solid var(--border);background:var(--card)">
                  <div style="font-size:11px;color:var(--muted);font-family:monospace">${pg}</div>
                  <div style="font-size:18px;font-weight:800">${cnt}</div>
                </div>`).join("")}
            </div>
          </div>
          <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
            <div style="font-size:11.5px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:var(--muted);margin-bottom:8px">Top CTA Clicks &amp; Entry Sources (UTM ?ref=)</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">
              ${Object.entries(an.cta).sort((a,b) => b[1] - a[1]).map(([k, v]) => `<span class="pill" style="background:var(--card);border:1px solid var(--border)">${k.replace(/_/g,' ')}: <strong>${v}</strong></span>`).join("")}
            </div>
            <div style="font-size:12px;color:var(--muted)">Sources: ${Object.entries(an.sources).map(([k,v]) => `<strong>${k}</strong> (${v})`).join(" · ")}</div>
          </div>
        </div>
      </div>
    </div>
  `;

  const funnel = state.db.crmFunnel || [];
  const todayIso = new Date().toISOString().slice(0, 10);
  const filteredFunnel = funnel.filter(f =>
    (window._funnelStage === "all" || f.stage === window._funnelStage) &&
    (window._funnelOwner === "all" || f.owner === window._funnelOwner)
  );
  const activeList = state.db.people.filter(p => p.availabilityStatus === "Active");
  const quiet = state.db.people.filter(p => p.availabilityStatus !== "Active" || p.nextRsvp === "no" || p.nextRsvp === "unconfirmed");
  const unpaidInvs = state.db.invoices.filter(i => i.status !== "verified_paid");
  const detailHtml = window._growthDetail === "unpaid"
    ? `<div class="card" style="margin-bottom:16px;border-left:4px solid var(--primary)">
        <h3 style="margin:0 0 8px">Unpaid Sign-Ups &amp; Fees (${unpaidInvs.length}) — Owner: Fin Sec (Jacky)</h3>
        ${unpaidInvs.map(i => `
          <div class="att-row" style="padding:8px 0;border-bottom:1px solid var(--border)">
            <div><strong>${i.personName}</strong> · ${i.feeType} (<strong>HK$${i.amountHkd}</strong>) · <code>${i.uniqueRef}</code></div>
            <span class="muted" style="font-size:12px">Next step: Send PayMe reminder via WhatsApp</span>
          </div>`).join("") || `<div class="muted">All fees settled!</div>`}
      </div>`
    : window._growthDetail === "active"
    ? `<div class="card" style="margin-bottom:16px;border-left:4px solid var(--green)">
        <h3 style="margin:0 0 8px">Active Roster (${activeList.length}) — Owner: TeamCo</h3>
        <div class="muted" style="font-size:13px">${activeList.map(p => `${p.name} (${p.group})`).join(" · ")}</div>
      </div>`
    : "";

  return `
    ${analyticsPanel}
    <div class="card" style="margin-bottom:18px">
      <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px">
        <div>
          <span class="pill pill-red">LINEAR-STYLE CS FUNNEL</span>
          <h2 style="margin:6px 0 2px">Lead → Member → Team Pipeline &amp; CS Micro-Steps</h2>
          <span class="muted">Track every lead with issue IDs, priority, due dates, follow-up officer, and 6-step CS onboarding checklist.</span>
        </div>
        <div class="row-actions" style="gap:6px">
          <button class="btn btn-sm ${window._funnelView === 'list' ? 'btn-primary' : ''}" onclick="window._funnelView='list';render()">☰ Linear List</button>
          <button class="btn btn-sm ${window._funnelView === 'board' ? 'btn-primary' : ''}" onclick="window._funnelView='board';render()">▤ Kanban Board</button>
          <button class="btn btn-primary btn-sm" onclick="addFunnelLeadModal()">+ New Lead</button>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-bottom:12px">
        <div onclick="window._funnelStage='all';render()" style="cursor:pointer;padding:10px 12px;border-radius:10px;border:1.5px solid ${window._funnelStage === 'all' ? 'var(--primary)' : 'var(--border)'};background:var(--bg)">
          <div class="muted" style="font-size:11px;font-weight:700">ALL ISSUES</div>
          <div style="font-size:22px;font-weight:800">${funnel.length}</div>
        </div>
        ${FUNNEL_STAGES.map(st => {
          const cnt = funnel.filter(x => x.stage === st.id).length;
          const active = window._funnelStage === st.id;
          return `
            <div onclick="window._funnelStage='${st.id}';render()" style="cursor:pointer;padding:10px 12px;border-radius:10px;border:1.5px solid ${active ? 'var(--primary)' : 'var(--border)'};background:var(--bg)">
              <div class="muted" style="font-size:11px;font-weight:700">${st.short}</div>
              <div style="font-size:22px;font-weight:800;color:${cnt > 0 ? 'var(--text)' : 'var(--muted)'}">${cnt}</div>
            </div>`;
        }).join("")}
      </div>

      <div class="row-actions" style="gap:6px;flex-wrap:wrap;margin-bottom:12px">
        <strong style="font-size:12px;color:var(--muted)">Assignee:</strong>
        ${["all", ...FUNNEL_OWNERS].map(o => `<button class="btn btn-sm ${window._funnelOwner === o ? 'btn-primary' : ''}" onclick="window._funnelOwner='${o}';render()">${o === "all" ? "All Officers" : o}</button>`).join("")}
      </div>

      ${window._funnelView === "board" ? `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;align-items:start">
          ${FUNNEL_STAGES.map(st => {
            const col = filteredFunnel.filter(f => f.stage === st.id);
            return `
              <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:10px">
                <div class="row-actions" style="justify-content:space-between;margin-bottom:8px">
                  <strong style="font-size:12.5px">${st.short}</strong>
                  <span class="pill pill-gray">${col.length}</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px">
                  ${col.map(f => {
                    const doneSteps = CS_MICRO_STEPS.filter(s => f.steps && f.steps[s.key]).length;
                    const overdue = f.dueDate && f.dueDate < todayIso && f.stage !== "team_squad";
                    return `
                      <div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:10px;font-size:12px">
                        <div class="row-actions" style="justify-content:space-between;margin-bottom:4px">
                          <code style="font-size:10.5px">${f.id}</code>
                          <span style="cursor:pointer" title="Click to cycle priority" onclick="cycleFunnelPriority('${f.id}')">${priorityBadge(f.priority)}</span>
                        </div>
                        <div style="font-weight:700;font-size:13px">${f.name}</div>
                        <div class="muted" style="font-size:11px;margin:2px 0 6px">${f.owner} · Due ${overdue ? `<strong style="color:var(--primary)">${f.dueDate} (OVERDUE)</strong>` : (f.dueDate || "—")}</div>
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                          <span class="pill pill-gray" style="font-size:10.5px">Checklist ${doneSteps}/${CS_MICRO_STEPS.length}</span>
                          <button class="btn btn-sm" style="padding:2px 7px;font-size:11px" onclick="window._funnelOpenId=window._funnelOpenId==='${f.id}'?null:'${f.id}';render()">${window._funnelOpenId === f.id ? "Hide Steps" : "Steps ▾"}</button>
                        </div>
                        ${window._funnelOpenId === f.id ? `
                          <div style="border-top:1px solid var(--border);padding-top:6px;margin-top:6px;display:flex;flex-direction:column;gap:4px">
                            ${CS_MICRO_STEPS.map(ms => `
                              <label style="display:flex;align-items:center;gap:6px;font-size:11.5px;cursor:pointer">
                                <input type="checkbox" ${f.steps && f.steps[ms.key] ? "checked" : ""} onchange="toggleFunnelStep('${f.id}','${ms.key}')" />
                                <span style="${f.steps && f.steps[ms.key] ? 'text-decoration:line-through;color:var(--muted)' : ''}">${ms.label}</span>
                              </label>
                            `).join("")}
                          </div>
                        ` : ""}
                      </div>`;
                  }).join("") || `<div class="muted" style="font-size:11.5px;text-align:center;padding:10px 0">Empty</div>`}
                </div>
              </div>`;
          }).join("")}
        </div>
      ` : `
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID &amp; Lead</th><th>Priority &amp; Due</th><th>Stage &amp; Assignee</th><th>CS Micro-Steps (${CS_MICRO_STEPS.length})</th><th>Actions</th></tr></thead>
          <tbody>
            ${filteredFunnel.map(f => {
              const waText = encodeURIComponent(`Hi ${f.name.split(" ")[0]}! This is HKU Cheerleading Society following up on your sign-up — let us know if you have any questions about class or membership!`);
              const waHref = f.phone ? `https://wa.me/852${f.phone.replace(/\D/g, "")}?text=${waText}` : "";
              const doneSteps = CS_MICRO_STEPS.filter(s => f.steps && f.steps[s.key]).length;
              const overdue = f.dueDate && f.dueDate < todayIso && f.stage !== "team_squad";
              const isOpen = window._funnelOpenId === f.id;
              return `
                <tr>
                  <td>
                    <code style="font-size:11px">${f.id}</code> <strong>${f.name}</strong> <span class="pill pill-gray" style="font-size:10.5px">${f.source}</span>
                    <div class="muted" style="font-size:11.5px">${f.email || "—"} ${f.phone ? `· ${f.phone}` : ""}</div>
                    <div class="muted" style="font-size:11.5px;margin-top:2px"><em>${f.note || "—"}</em></div>
                  </td>
                  <td>
                    <div style="cursor:pointer;margin-bottom:4px" title="Click to cycle priority" onclick="cycleFunnelPriority('${f.id}')">${priorityBadge(f.priority)}</div>
                    <div style="font-size:11.5px;${overdue ? 'color:var(--primary);font-weight:700' : 'color:var(--muted)'}">Due: ${f.dueDate || "—"}${overdue ? " ⚠" : ""}</div>
                  </td>
                  <td>
                    <div style="display:flex;flex-direction:column;gap:5px">
                      <select onchange="updateFunnelStage('${f.id}',this.value)" style="padding:4px 7px;border-radius:7px;border:1px solid var(--border);font-size:12px;font-weight:600">
                        ${FUNNEL_STAGES.map(st => `<option value="${st.id}" ${f.stage === st.id ? "selected" : ""}>${st.label}</option>`).join("")}
                      </select>
                      <select onchange="updateFunnelOwner('${f.id}',this.value)" style="padding:4px 7px;border-radius:7px;border:1px solid var(--border);font-size:12px">
                        ${FUNNEL_OWNERS.map(o => `<option ${f.owner === o ? "selected" : ""}>${o}</option>`).join("")}
                      </select>
                    </div>
                  </td>
                  <td>
                    <button class="btn btn-sm" onclick="window._funnelOpenId=window._funnelOpenId==='${f.id}'?null:'${f.id}';render()">
                      ${doneSteps}/${CS_MICRO_STEPS.length} Steps ${isOpen ? "▴" : "▾"}
                    </button>
                    ${isOpen ? `
                      <div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:var(--bg);border:1px solid var(--border);text-align:left;display:flex;flex-direction:column;gap:5px">
                        ${CS_MICRO_STEPS.map(ms => `
                          <label style="display:flex;align-items:center;gap:6px;font-size:12px;cursor:pointer">
                            <input type="checkbox" ${f.steps && f.steps[ms.key] ? "checked" : ""} onchange="toggleFunnelStep('${f.id}','${ms.key}')" />
                            <span style="${f.steps && f.steps[ms.key] ? 'text-decoration:line-through;color:var(--muted)' : ''}">${ms.label}</span>
                          </label>
                        `).join("")}
                      </div>
                    ` : ""}
                  </td>
                  <td>
                    <div class="row-actions" style="gap:5px;flex-wrap:wrap">
                      <button class="btn btn-sm" onclick="logFunnelNote('${f.id}')">📝 Note</button>
                      ${waHref ? `<a class="btn btn-primary btn-sm" href="${waHref}" target="_blank" rel="noopener" style="text-decoration:none">💬 WhatsApp</a>` : ""}
                    </div>
                  </td>
                </tr>`;
            }).join("") || `<tr><td colspan="5" class="muted">No leads in this filter.</td></tr>`}
          </tbody>
        </table>
      </div>
      `}
    </div>

    <div class="grid grid-3" style="margin-bottom:16px">
      <div class="card" style="cursor:pointer;${window._growthDetail === 'active' ? 'outline:2px solid var(--green)' : ''}" onclick="window._growthDetail='active';render()">
        <div class="muted">Active Roster (Click for details)</div><div class="kpi-val" style="color:var(--green)">${activeList.length} / ${state.db.people.length}</div>
      </div>
      <div class="card" style="cursor:pointer;${window._growthDetail === 'quiet' ? 'outline:2px solid var(--amber)' : ''}" onclick="window._growthDetail='quiet';render()">
        <div class="muted">Quiet / Needs Nudge (Click)</div><div class="kpi-val" style="color:var(--amber)">${quiet.length}</div>
      </div>
      <div class="card" style="cursor:pointer;${window._growthDetail === 'unpaid' ? 'outline:2px solid var(--primary)' : ''}" onclick="window._growthDetail='unpaid';render()">
        <div class="muted">Unpaid Sign-Ups / Fees (Click)</div><div class="kpi-val" style="color:var(--primary)">${unpaidInvs.length}</div>
      </div>
    </div>
    ${detailHtml}

    <div class="grid grid-2" style="align-items:start">
      <div class="card">
        <h2>TeamCo — Retention &amp; Check-In Queue</h2>
        <p class="muted">Owner: <strong>Team Coordinator</strong>. Text quiet/hiatus teammates on WhatsApp, then record a check-in note below so ExCo knows their status.</p>
        ${quiet.map(p => `
          <div class="att-row" style="padding:10px 0;border-bottom:1px solid var(--border)">
            <div>
              <strong>${p.name}</strong> <span class="pill pill-amber">${p.availabilityStatus}</span>
              <div class="muted" style="font-size:12px">${p.group} · Last RSVP: ${p.nextRsvp}${p.lastCheckInNote ? ` · Note: <em>${p.lastCheckInNote}</em>` : ""}</div>
            </div>
            <button class="btn btn-sm" onclick="nudgeTeammate('${p.name}')">📝 Record Check-In Note</button>
          </div>
        `).join("")}
      </div>

      <div class="card">
        <h2>TeamCo — Create New Event / Interest Sensing</h2>
        <p class="muted">Include details, optional past recap link, or voting options (e.g. Party Room vs Pizza Party).</p>
        <form onsubmit="createSensingEvent(event)" style="margin-top:10px">
          <div class="form-group"><label>Event Title</label><input id="evTitle" required placeholder="e.g. Spring Boat Party / Pizza Party Sensing" /></div>
          <div class="grid grid-2">
            <div class="form-group"><label>Date</label><input id="evDate" type="date" required value="2027-01-15" /></div>
            <div class="form-group">
              <label>Type</label>
              <select id="evType" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
                <option>Social</option><option>Special Training</option><option>Competition</option><option>Regular</option>
              </select>
            </div>
          </div>
          <div class="form-group"><label>Sensing Options / Details (Optional)</label><input id="evOpts" placeholder="e.g. Party Room vs Pizza Party · Central / Causeway Bay" /></div>
          <button class="btn btn-primary btn-sm" type="submit">Publish Sensing Event</button>
        </form>
      </div>
    </div>
  `;
}

window.nudgeTeammate = (name) => {
  const note = prompt(`Record Check-In Note for ${name} (e.g. 'Busy with midterms, returning next Thu'):`, "Texted on WhatsApp — checking in!");
  if (note === null) return;
  const p = state.db.people.find(x => x.name === name);
  if (p) p.lastCheckInNote = note.trim();
  logAudit(state.userName || "TeamCo", `Recorded check-in note for ${name}: "${note.trim()}"`, "Ops");
  toast(`Saved check-in note for ${name}!`);
  render();
};

window.createSensingEvent = (e) => {
  e.preventDefault();
  const title = document.getElementById("evTitle").value.trim();
  const date = document.getElementById("evDate").value;
  const type = document.getElementById("evType").value;
  state.db.events.unshift({
    id: "EV-" + (200 + state.db.events.length + 1), title, date, time: "TBD", location: "TBD", type,
    sensingType: type === "Social" ? "Interest Sensing (See if event happens)" : "Attendance & Training Plan",
    rsvpDeadline: date + " 23:59", myStatus: "", myTime: ""
  });
  logAudit(state.userName || "TeamCo", `Published new ${type} sensing: "${title}" (${date})`, "Ops");
  toast(`Published "${title}" to Member Schedule & Sensing!`);
  e.target.reset();
  render();
};

window.focalPos = (src) => {
  const it = (state.db.mediaLibrary || []).find(m => m.src === src || (src && m.src && src.endsWith(m.src)));
  if (it && it.focal) return it.focal;
  if (src && src.includes("pocari_2025_water_your_day")) return "50% 68%";
  return "50% 24%";
};
window.setMediaFocal = (e, id) => {
  e.stopPropagation();
  const rect = e.currentTarget.getBoundingClientRect();
  const x = Math.max(0, Math.min(100, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
  const y = Math.max(0, Math.min(100, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
  const it = (state.db.mediaLibrary || []).find(m => m.id === id);
  if (!it) return;
  it.focal = `${x}% ${y}%`;
  toast(`Focal point set to ${it.focal} — applied across all crops!`);
  render();
};

window._crmMediaFolder = "All";
window._crmMediaVis = "All";
window._crmMediaQ = "";
window.updateMediaMeta = (id, field, val) => {
  const it = (state.db.mediaLibrary || []).find(x => x.id === id);
  if (!it) return;
  if (field === "tags") it.tags = val.split(",").map(s => s.trim()).filter(Boolean);
  else it[field] = val;
  logAudit(state.userName || state.role, `Updated media ${id} (${field})`, "Media");
  toast("Saved media metadata!");
  render();
};

function viewCrmMedia() {
  const isPubOrAdmin = ["admin", "president", "p_fin", "exco"].includes(state.role);
  const all = (state.db.mediaLibrary || []).map(m => ({
    ...m,
    access: m.access || (m.category === "archive" || m.lowResFlag || (m.tier || "").includes("Edit") ? "pub_internal" : m.visibility === "public" ? "public" : "exco_shared")
  }));
  const visibleToMe = all.filter(m => isPubOrAdmin || m.access !== "pub_internal");
  const folders = ["All", ...Array.from(new Set(visibleToMe.map(m => m.folder || "media/other")))];
  const f = window._crmMediaFolder || "All";
  const v = window._crmMediaVis || "All";
  const q = (window._crmMediaQ || "").toLowerCase().trim();
  const list = visibleToMe.filter(m => {
    if (f !== "All" && (m.folder || "media/other") !== f) return false;
    if (v !== "All" && m.access !== v) return false;
    if (!q) return true;
    return [m.title, m.event, m.src, m.athletes, m.tier, (m.tags || []).join(" ")].join(" ").toLowerCase().includes(q);
  });
  const accBadge = (a) => a === "public"
    ? `<span class="pill pill-green">Public Site</span>`
    : a === "exco_shared"
    ? `<span class="pill pill-blue">ExCo Shared</span>`
    : `<span class="pill pill-amber">Pub Sec Internal</span>`;

  return `
    <div class="card" style="margin-bottom:16px">
      <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px">
        <div>
          <span class="pill pill-red">PUB SEC · PHOTO &amp; MEDIA DATABASE</span>
          <h2 style="margin:6px 0 4px;border:none;padding:0">Event Folders &amp; Asset Permissions (${list.length}/${visibleToMe.length})</h2>
          <div class="muted" style="font-size:12.5px">Control which folders stay <strong>Pub Sec Internal</strong> (raw/low-res/needs edit), <strong>ExCo Shared</strong> (reports/decks), or <strong>Public Site</strong>.</div>
        </div>
        <input value="${window._crmMediaQ || ""}" oninput="window._crmMediaQ=this.value;render()" placeholder="Search photo, athlete, tag..." style="width:220px;padding:7px 10px" />
      </div>

      <div class="flat-tabs" style="margin-bottom:10px">
        ${[["All","All Access"],["public","Public Site"],["exco_shared","ExCo Shared"],["pub_internal","Pub Sec Internal"]].map(([k, lbl]) =>
          `<button class="flat-tab ${v === k ? "active" : ""}" onclick="window._crmMediaVis='${k}';render()">${lbl}</button>`
        ).join("")}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px">
        ${folders.map(fl => {
          const cnt = fl === "All" ? visibleToMe.length : visibleToMe.filter(m => (m.folder || "media/other") === fl).length;
          const shortName = fl === "All" ? "📁 All Folders" : "📁 " + fl.replace("media/", "");
          return `<button class="btn btn-sm ${f === fl ? "btn-active" : ""}" onclick="window._crmMediaFolder='${fl}';render()">${shortName} (${cnt})</button>`;
        }).join("")}
      </div>

      <div class="grid grid-3" style="gap:14px">
        ${list.map(m => {
          const fp = m.focal || focalPos(m.src);
          const [fx, fy] = fp.split(" ");
          return `
          <div style="border:1px solid #e4dfd4;border-radius:8px;overflow:hidden;background:#fcfbf8;display:flex;flex-direction:column">
            <div style="position:relative;aspect-ratio:16/10;background:#141416;cursor:crosshair;overflow:hidden" title="Click anywhere on photo to set focal point (X% Y%)" onclick="setMediaFocal(event,'${m.id}')">
              <img src="${m.type === 'video' ? (m.poster || 'hero.jpg') : m.src}" alt="${m.title}" style="width:100%;height:100%;object-fit:cover;object-position:${fp};display:block" loading="lazy" />
              <span style="position:absolute;left:${fx};top:${fy};transform:translate(-50%,-50%);width:18px;height:18px;border-radius:50%;border:2px solid #fff;background:rgba(220,38,38,0.85);box-shadow:0 0 0 2px rgba(0,0,0,0.45);pointer-events:none" title="Focal Point ${fp}"></span>
              <span style="position:absolute;top:6px;left:6px;background:rgba(15,15,20,0.82);color:#fff;font-size:10px;font-weight:700;padding:2px 7px;border-radius:4px">${m.year || ""} · ${m.score || "—"}</span>
              <span style="position:absolute;bottom:6px;right:6px;background:rgba(15,15,20,0.82);color:#fde047;font-size:10px;font-weight:700;padding:2px 6px;border-radius:4px">🎯 ${fp}</span>
            </div>
            <div style="padding:11px;display:flex;flex-direction:column;gap:6px;font-size:12px">
              <div class="row-actions" style="justify-content:space-between;gap:6px">
                ${accBadge(m.access)}
                <select onchange="updateMediaMeta('${m.id}','access',this.value)" style="font-size:11px;padding:2px 5px">
                  <option value="public" ${m.access==='public'?'selected':''}>Public Site</option>
                  <option value="exco_shared" ${m.access==='exco_shared'?'selected':''}>ExCo Shared</option>
                  <option value="pub_internal" ${m.access==='pub_internal'?'selected':''}>Pub Sec Internal</option>
                </select>
              </div>
              <strong style="font-size:13px;line-height:1.3">${m.title}</strong>
              <div style="font-family:monospace;font-size:10.5px;color:#78716c;word-break:break-all">${m.src}</div>
              ${m.athletes ? `<div style="color:#44403c"><strong>Athletes:</strong> ${m.athletes}</div>` : ""}
              <div style="color:#78716c"><strong>Tags:</strong> ${(m.tags || []).join(", ")}</div>
              <div style="color:#78716c"><strong>Remarks:</strong> ${m.tier || "—"}</div>
            </div>
          </div>`;
        }).join("")}
      </div>
    </div>
  `;
}

function viewCrmPublicCms() {
  return `
    <div class="card" style="margin-bottom:18px">
      <div class="row-actions" style="justify-content:space-between;align-items:center;flex-wrap:wrap;margin-bottom:6px">
        <h2 style="margin:0">Public Site &amp; News Editor (Pub / P / Admin)</h2>
        <div class="row-actions" style="gap:8px">
          <button class="btn btn-sm" type="button" onclick="navigator.clipboard?.writeText(location.origin + '/partners/#partners-quote');toast('Copied Partner Quote Link: /partners/#partners-quote')">📋 Copy Partner Quote Link</button>
          <button class="btn btn-sm" type="button" onclick="navigator.clipboard?.writeText(location.origin + '/join/');toast('Copied Join Us Link: /join/')">📋 Copy Join Link</button>
        </div>
      </div>
      <p class="muted">Publish new public announcements or grab direct share links for event organizers and new sign-ups. (Layout &amp; code remain with Webmaster / Admin.)</p>
      <form onsubmit="publishPublicNews(event)" style="margin-top:12px">
        <div class="grid grid-2">
          <div class="form-group"><label>Headline</label><input id="pnTitle" required placeholder="e.g. 2027 Spring Taster Registration Open!" /></div>
          <div class="form-group">
            <label>Tag</label>
            <select id="pnTag" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
              <option>Recruitment</option><option>Showcase</option><option>Competition</option><option>History Photo</option>
            </select>
          </div>
        </div>
        <div class="form-group"><label>Post Copy</label><textarea id="pnBody" rows="3" required style="width:100%;padding:10px;border-radius:8px;border:1px solid var(--border);font-family:inherit" placeholder="Write the public announcement or event memory..."></textarea></div>
        <button class="btn btn-primary btn-sm" type="submit">Publish to Public Site</button>
      </form>
    </div>

    <div class="card">
      <h3>Live Public News Posts (${state.db.publicNews.length}) — Click Any Post to Edit</h3>
      ${state.db.publicNews.map(n => `
        <div class="att-row" style="padding:12px 0;border-bottom:1px solid var(--border)">
          <div>
            <span class="pill pill-red">${n.tag}</span> <strong>${n.title}</strong> <span class="muted">(${n.date})</span>
            <div class="muted" style="font-size:12.5px;margin-top:3px">${(n.body || "").slice(0, 110)}...</div>
          </div>
          <button class="btn btn-sm" onclick="openEditNewsModal('${n.id}')">✏️ Edit Post</button>
        </div>
      `).join("")}
    </div>
  `;
}

window.openEditNewsModal = (newsId) => {
  const n = state.db.publicNews.find(x => x.id === newsId);
  if (!n) return;
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <h3 style="margin:0">Edit Live News Post</h3>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="saveEditedNews(event,'${n.id}')">
      <div class="form-group"><label>Headline</label><input id="enTitle" required value="${n.title.replace(/"/g, "&quot;")}" /></div>
      <div class="grid grid-2">
        <div class="form-group">
          <label>Tag</label>
          <select id="enTag" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
            ${["Showcase", "Recruitment", "Competition", "History Photo", "Social"].map(t => `<option ${n.tag === t ? "selected" : ""}>${t}</option>`).join("")}
          </select>
        </div>
        <div class="form-group"><label>Date</label><input id="enDate" required value="${n.date}" /></div>
      </div>
      <div class="form-group">
        <label>Cover Photo (Upload or keep current)</label>
        <input id="enPhoto" type="file" accept="image/*" />
      </div>
      <div class="form-group">
        <label>Content &amp; Formatting</label>
        <div class="row-actions" style="gap:4px;margin-bottom:6px;flex-wrap:wrap">
          <button type="button" class="btn btn-sm" onclick="document.execCommand('bold')"><b>B</b></button>
          <button type="button" class="btn btn-sm" onclick="document.execCommand('italic')"><i>I</i></button>
          <button type="button" class="btn btn-sm" onclick="document.execCommand('foreColor',false,'#f31a1a')" style="color:#f31a1a;font-weight:700">Red</button>
          <button type="button" class="btn btn-sm" onclick="document.execCommand('insertUnorderedList')">• List</button>
        </div>
        <div id="enBody" contenteditable="true" style="min-height:95px;padding:10px;border:1px solid var(--border);border-radius:8px;font-size:13.5px;line-height:1.55">${n.body}</div>
      </div>
      <div class="row-actions" style="justify-content:flex-end;margin-top:12px">
        <button class="btn btn-sm" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" type="submit">Save Changes</button>
      </div>
    </form>
  `, { lockBackdrop: true });
};

window.saveEditedNews = (e, newsId) => {
  e.preventDefault();
  const n = state.db.publicNews.find(x => x.id === newsId);
  if (!n) return;
  n.title = document.getElementById("enTitle").value.trim();
  n.tag = document.getElementById("enTag").value;
  n.date = document.getElementById("enDate").value.trim();
  n.body = document.getElementById("enBody").innerHTML.trim();
  logAudit(state.userName || "Pub / P", `Edited live news post: "${n.title}"`, "Ops");
  closeModal();
  toast("Live news post updated!");
  render();
};

window.publishPublicNews = (e) => {
  e.preventDefault();
  const title = document.getElementById("pnTitle").value.trim();
  const tag = document.getElementById("pnTag").value;
  const body = document.getElementById("pnBody").value.trim();
  state.db.publicNews.unshift({ id: "N" + (state.db.publicNews.length + 1), date: "Dec 2026", tag, title, body });
  logAudit(state.userName || "Pub", `Published public post "${title}" [${tag}]`, "Ops");
  toast(`Published "${title}" to Public News!`);
  e.target.reset();
  render();
};

function viewCrmRoles() {
  const roles = ["Member", "Coach", "Court Helper", "ExCo — Pub", "ExCo — TeamCo", "ExCo — Gen Sec", "Financial Secretary (Fin)", "President (P)", "Admin / Webmaster"];
  return `
    <div class="card" style="margin-bottom:18px">
      <h2>Assign Roles &amp; Access (President / Admin Only)</h2>
      <p class="muted"><strong>President (P)</strong> manages role assignments; <strong>Financial Secretary (Fin)</strong> manages payments, fee structure, reimbursements &amp; coach payouts (cannot edit roles). Makes June handover ("過莊") a 2-minute task.</p>
      <div class="table-wrap" style="margin-top:10px">
        <table>
          <thead><tr><th>Person</th><th>HKU UID</th><th>Current Role</th><th>Change Role</th></tr></thead>
          <tbody>
            ${state.db.people.map(p => `
              <tr>
                <td><strong>${p.name}</strong></td>
                <td><code>${p.hkuUid}</code></td>
                <td><span class="pill pill-blue">${p.assignedRole || "Member"}</span></td>
                <td>
                  <select onchange="assignPersonRole('${p.id}', this.value)" style="padding:5px 8px;border-radius:8px;border:1px solid var(--border);font-size:12.5px">
                    ${roles.map(r => `<option value="${r}" ${(p.assignedRole || "Member") === r ? "selected" : ""}>${r}</option>`).join("")}
                  </select>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3>Role Access Summary</h3>
      <div class="table-wrap" style="margin-top:8px">
        <table>
          <thead><tr><th>Role</th><th>What They Can Access</th></tr></thead>
          <tbody>
            <tr><td><strong>Member</strong></td><td>Teammate Hub, Rules/T&amp;C, Schedule (trainings unlocked when Season Paid), Easy Pay, Store, Shared Album, Profile</td></tr>
            <tr><td><strong>Coach</strong></td><td>Attendance, People, Coach-Only Roster (Height/Weight &amp; Medical). <em>No CCSO or Finance.</em></td></tr>
            <tr><td><strong>Court Helper</strong></td><td>Teammate Hub + 7:00 AM LCSD Court Booking Commit (搶場)</td></tr>
            <tr><td><strong>ExCo (Pub / TeamCo / Gen)</strong></td><td>DDL Calendar, Bookings, Attendance &amp; CCSO, Locker/Stock (edits pending P approval), Growth &amp; Retention, Public News, Broadcast, ExCo History. <em>No Finance.</em></td></tr>
            <tr><td><strong>P / Fin</strong></td><td>All ExCo tabs + Payments &amp; Reimb., Visual Approve, Custom Invoices, Store P-Approval, Role Assignment</td></tr>
            <tr><td><strong>Admin / Webmaster</strong></td><td>Full access to everything, overrides, layout/code &amp; annual 過莊 handover</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

window.assignPersonRole = (pid, newRole) => {
  const p = state.db.people.find(x => x.id === pid);
  if (!p) return;
  const old = p.assignedRole || "Member";
  if (!window.confirm(`⚠ Change ${p.name}'s role from "${old}" to "${newRole}"?`)) { render(); return; }
  p.assignedRole = newRole;
  logAudit(state.userName || "Admin", `Assigned role for ${p.name}: ${old} -> ${newRole}`, "Ops");
  toast(`Updated ${p.name} to ${newRole}!`);
  render();
};

function viewCrmBroadcast() {
  const optedIn = state.db.people.filter(p => p.optInNewsletter !== false).length;
  return `
    <div class="card" style="max-width:720px">
      <h2>Marketing Broadcast &amp; Newsletter</h2>
      <div class="notice" style="margin-bottom:14px;font-size:13px">
        <strong>How Broadcast &amp; Opt-Out Works:</strong><br/>
        • <strong>Email Newsletter:</strong> Sends only to opted-in members (currently <strong>${optedIn}/${state.db.people.length} opted in</strong>) with a 1-click <em>Unsubscribe</em> footer link.<br/>
        • <strong>WhatsApp Broadcast:</strong> Generates a formatted message ready to copy-paste into your WhatsApp Announcement group.<br/>
        • <strong>Opt-Out:</strong> Members can uncheck <em>Newsletter &amp; Marketing</em> anytime in <strong>Profile &amp; Password</strong> (essential training/fee notices still go through).
      </div>
      <form onsubmit="sendBroadcast(event)" style="margin-top:10px">
        <div class="grid grid-2">
          <div class="form-group">
            <label>Target Audience</label>
            <select id="bcAudience" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
              <option>All Active Members (${state.db.people.length})</option>
              <option>Beginners (Class)</option>
              <option>Competition Team</option>
              <option>Unpaid Members (Gentle Reminder)</option>
              <option>Public Newsletter Subscribers</option>
            </select>
          </div>
          <div class="form-group">
            <label>Channel</label>
            <select id="bcChannel" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
              <option>Email Newsletter</option>
              <option>WhatsApp Broadcast (Copy-Paste)</option>
              <option>Teammate Hub In-App Banner</option>
            </select>
          </div>
        </div>
        <div class="form-group"><label>Subject / Headline</label><input id="bcSubject" required placeholder="e.g. 📣 Season 2 Beginner Classes & Superpass Dinner!" /></div>
        <div class="form-group"><label>Message</label><textarea id="bcBody" rows="4" required style="width:100%;padding:10px;border-radius:8px;border:1px solid var(--border);font-family:inherit" placeholder="Write your newsletter or announcement..."></textarea></div>
        <button class="btn btn-primary" type="submit">Send / Publish Broadcast</button>
      </form>
    </div>
  `;
}

window.sendBroadcast = (e) => {
  e.preventDefault();
  const aud = document.getElementById("bcAudience").value;
  const ch = document.getElementById("bcChannel").value;
  const subj = document.getElementById("bcSubject").value.trim();
  logAudit(state.userName || "ExCo", `Sent ${ch} to ${aud}: "${subj}"`, "Ops");
  toast(`Broadcast sent via ${ch} to ${aud}!`);
  e.target.reset();
};

function viewCrmAudit() {
  const filters = ["All", "Flagged", "Booking", "Stock", "Finance", "Ops"];
  const processOpts = [
    "Normal",
    "🚩 Flagged — For Checking",
    "🚩 Flagged — Needs P/Fin Approval",
    "🚩 Flagged — Follow-Up Needed",
    "⏳ In Progress",
    "✅ Resolved"
  ];
  const logs = state.db.auditLog.filter(a => {
    const st = a.processStatus || (a.flagged ? "🚩 Flagged — For Checking" : "Normal");
    if (state.auditFilter === "All") return true;
    if (state.auditFilter === "Flagged") return st.startsWith("🚩") || st.startsWith("⏳");
    return a.category === state.auditFilter;
  });
  return `
    <div class="card">
      <div class="row-actions" style="justify-content:space-between;margin-bottom:12px">
        <div>
          <h2 style="margin:0">ExCo History, Flag Status &amp; Remarks</h2>
          <span class="muted">Track who changed what &amp; who booked what — pick a specific <strong>Flag Status</strong> (For Checking / Needs P-Fin / Follow-Up) and add a <strong>Remark</strong>.</span>
        </div>
      </div>
      <div class="row-actions" style="margin-bottom:14px;flex-wrap:wrap">
        ${filters.map(f => `<button class="btn btn-sm ${state.auditFilter === f ? 'btn-primary' : ''}" onclick="setAuditFilter('${f}')">${f === 'Flagged' ? '🚩 Active Flags' : f}</button>`).join("")}
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Time</th><th>Who</th><th>What Changed / Booked</th><th>Flag / Process Status</th><th>Remark</th></tr></thead>
          <tbody>
            ${logs.map(a => {
              const st = a.processStatus || (a.flagged ? "🚩 Flagged — For Checking" : "Normal");
              return `
                <tr style="${st.startsWith('🚩') ? 'background:var(--primary-soft)' : ''}">
                  <td><code>${a.ts}</code></td>
                  <td><strong>${a.actor}</strong><br/><span class="pill pill-gray" style="font-size:11px">${a.category || "Ops"}</span></td>
                  <td>${a.action}${a.remark ? `<div style="margin-top:4px;font-size:12px;color:var(--primary)"><strong>Remark:</strong> ${a.remark}</div>` : ""}</td>
                  <td>
                    <select onchange="setAuditProcess('${a.id}', this.value)" style="padding:5px 8px;border-radius:8px;border:1px solid var(--border);font-size:12px">
                      ${processOpts.map(o => `<option value="${o}" ${st === o ? "selected" : ""}>${o}</option>`).join("")}
                    </select>
                  </td>
                  <td><button class="btn btn-sm" onclick="editAuditRemark('${a.id}')">${a.remark ? "Edit Remark" : "+ Remark"}</button></td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

window.setAuditFilter = (f) => { state.auditFilter = f; render(); };
window.setAuditProcess = (id, val) => {
  const a = state.db.auditLog.find(x => x.id === id);
  if (a) { a.processStatus = val; a.flagged = (val === "🚩 Flagged"); }
  toast(`Updated status to "${val}"`);
  render();
};
window.editAuditRemark = (id) => {
  const a = state.db.auditLog.find(x => x.id === id);
  if (!a) return;
  const r = prompt("Add / edit remark for this entry:", a.remark || "");
  if (r !== null) { a.remark = r.trim(); render(); }
};

function viewCrmDb() {
  return `
    <div class="card">
      <h2>Database Viewer (Fake Tables)</h2>
      <p class="muted">In the real Cloudflare D1 app, you can inspect tables like this in a visual SQLite viewer without exposing raw spreadsheets to ordinary users.</p>
      <pre style="background:#0c0c0f;color:#e2e8f0;padding:16px;border-radius:12px;overflow:auto;font-size:12.5px">${JSON.stringify({ people: state.db.people.length, leads: state.db.leads.length, invoices: state.db.invoices.length, bookings: state.db.bookings.length, auditLog: state.db.auditLog.length }, null, 2)}</pre>
    </div>
  `;
}

function statusPill(s) {
  if (s === "verified_paid") return `<span class="pill pill-green">Verified Paid</span>`;
  if (s === "proof_submitted") return `<span class="pill pill-amber">Proof Submitted</span>`;
  return `<span class="pill pill-red">Unpaid</span>`;
}

try {
  const saved = JSON.parse(sessionStorage.getItem("hkucheer_session") || "null");
  if (saved && saved.role && saved.role !== "public") {
    state.role = saved.role;
    state.userName = saved.userName;
    state.excoMode = saved.excoMode || "ops";
  }
} catch (e) {}

if (window.INITIAL_NEWS_SLUG) {
  state.newsSlug = window.INITIAL_NEWS_SLUG;
  state.tab = "public_news_article";
} else if (/^\/news\/([^/]+)\/?$/.test(location.pathname)) {
  state.newsSlug = location.pathname.match(/^\/news\/([^/]+)\/?$/)[1];
  state.tab = "public_news_article";
} else if (window.INITIAL_TAB) {
  const isProtected = window.INITIAL_TAB.startsWith("member_") || window.INITIAL_TAB.startsWith("crm_");
  if (isProtected && state.role === "public") {
    state.pendingTab = window.INITIAL_TAB;
    state.tab = "login";
  } else {
    if (window.INITIAL_TAB.startsWith("member_") && state.role !== "member") state.excoMode = "member";
    if (window.INITIAL_TAB.startsWith("crm_")) state.excoMode = "ops";
    state.tab = window.INITIAL_TAB;
  }
} else if (location.hash === "#partners" || location.hash === "#partners-quote") {
  state.tab = "public_partners";
}

window.addEventListener("popstate", () => {
  const m = location.pathname.match(/^\/news\/([^/]+)\/?$/);
  if (m) { state.newsSlug = m[1]; state.tab = "public_news_article"; render(); return; }
  const found = Object.entries(ALL_ROUTES).find(([, p]) => p === location.pathname);
  if (found) { state.tab = found[0]; render(); }
});
render();
if (location.hash === "#partners-quote") {
  setTimeout(() => document.getElementById("partnerQuoteCard")?.scrollIntoView({ behavior: "smooth" }), 80);
}

/* === ExCo Q&A Knowledge Base & Guardrail Manager (/crm/qa/) === */
window._qaFilter = "all";
function viewCrmQa() {
  const list = state.db.qaKnowledge || [];
  const f = window._qaFilter || "all";
  const rows = f === "all" ? list : list.filter(x => x.scope === f);
  const blocked = state.db.qaBlockedTerms || [];
  return `
    <div class="card" style="margin-bottom:16px">
      <div class="row-actions" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px">
        <div>
          <span class="pill pill-red">HYBRID Q&amp;A + GUARDRAILS</span>
          <h2 style="margin:6px 0 4px">Chatbot Q&amp;A Database &amp; Guardrail Manager</h2>
          <span class="muted">Edit answers right from your phone. Server-side data isolation ensures Public, Member, and ExCo tiers never cross-leak.</span>
        </div>
        <button class="btn btn-primary btn-sm" onclick="openQaEditorModal()">+ Add Q&amp;A Entry</button>
      </div>
      <div class="flat-tabs">
        <button class="flat-tab ${f === "all" ? "active" : ""}" onclick="window._qaFilter='all';render()">All (${list.length})</button>
        <button class="flat-tab ${f === "public" ? "active" : ""}" onclick="window._qaFilter='public';render()">Tier 1 · Public</button>
        <button class="flat-tab ${f === "member" ? "active" : ""}" onclick="window._qaFilter='member';render()">Tier 2 · Member</button>
        <button class="flat-tab ${f === "exco" ? "active" : ""}" onclick="window._qaFilter='exco';render()">Tier 3 · ExCo SOP</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Tier</th><th>Topic / Question</th><th>Keywords</th><th>Reply</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${rows.map(q => `
              <tr>
                <td><span class="pill ${q.scope === "exco" ? "pill-red" : q.scope === "member" ? "pill-amber" : "pill-green"}">${q.scope.toUpperCase()}</span></td>
                <td><strong>${q.question}</strong><div class="muted" style="font-size:11px">Updated by ${q.updatedBy || "ExCo"}</div></td>
                <td><span class="muted" style="font-size:12px">${(q.keys || []).slice(0, 5).join(", ")}</span></td>
                <td style="max-width:340px;font-size:12.5px">${q.ans}</td>
                <td><span class="pill ${q.active ? "pill-green" : "pill-gray"}">${q.active ? "Live" : "Paused"}</span></td>
                <td>
                  <div class="row-actions" style="gap:5px">
                    <button class="btn btn-sm" onclick="openQaEditorModal('${q.id}')">Edit</button>
                    <button class="btn btn-sm" onclick="toggleQaActive('${q.id}')">${q.active ? "Pause" : "Enable"}</button>
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3 style="margin:0 0 6px">Tier 0 · Hard-Blocked Guardrails (Never Answered by Bot)</h3>
      <p class="muted" style="font-size:13px;margin:0 0 10px">Any query matching these red lines is blocked immediately (even for logged-in users) and routed safely to ExCo / WhatsApp — never hallucinated or leaked.</p>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">
        ${blocked.map(t => `<span class="pill pill-red">🚫 ${t}</span>`).join("")}
      </div>
      <div class="notice" style="font-size:12.5px"><strong>Fallback Policy:</strong> Low-confidence or blocked questions reply: <em>"I can't answer that here — tap WhatsApp Us to speak directly with ExCo."</em></div>
    </div>
  `;
}

window.openQaEditorModal = (id) => {
  const existing = id ? (state.db.qaKnowledge || []).find(x => x.id === id) : null;
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <h3 style="margin:0">${existing ? "Edit Q&A Entry" : "Add Q&A Entry"}</h3>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <form onsubmit="saveQaEntry(event,'${existing ? existing.id : ""}')">
      <div class="grid grid-2">
        <div class="form-group">
          <label>Visibility Tier *</label>
          <select id="qaScope" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">
            <option value="public" ${existing?.scope === "public" ? "selected" : ""}>Tier 1 · Public (Anyone)</option>
            <option value="member" ${existing?.scope === "member" ? "selected" : ""}>Tier 2 · Logged-in Member</option>
            <option value="exco" ${existing?.scope === "exco" ? "selected" : ""}>Tier 3 · ExCo Ops Only</option>
          </select>
        </div>
        <div class="form-group"><label>Topic / Question *</label><input id="qaQ" required value="${existing ? existing.question.replace(/"/g, '&quot;') : ""}" placeholder="e.g. Where is Thursday training?" /></div>
      </div>
      <div class="form-group"><label>Trigger Keywords (comma-separated) *</label><input id="qaKeys" required value="${existing ? (existing.keys || []).join(", ") : ""}" placeholder="e.g. venue, location, stt, where" /></div>
      <div class="form-group"><label>Approved Bot Answer *</label><textarea id="qaAns" rows="4" required style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border)">${existing ? existing.ans : ""}</textarea></div>
      <div class="row-actions" style="justify-content:flex-end;margin-top:12px">
        <button class="btn btn-sm" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" type="submit">Save Q&amp;A</button>
      </div>
    </form>
  `, { lockBackdrop: true });
};

window.saveQaEntry = (e, id) => {
  e.preventDefault();
  const list = state.db.qaKnowledge || (state.db.qaKnowledge = []);
  const payload = {
    scope: document.getElementById("qaScope").value,
    question: document.getElementById("qaQ").value.trim(),
    keys: document.getElementById("qaKeys").value.split(",").map(s => s.trim().toLowerCase()).filter(Boolean),
    ans: document.getElementById("qaAns").value.trim(),
    active: true,
    updatedBy: state.userName || "ExCo"
  };
  if (id) {
    const item = list.find(x => x.id === id);
    if (item) Object.assign(item, payload);
  } else {
    list.unshift({ id: "QA-" + String(list.length + 1).padStart(2, "0"), ...payload });
  }
  closeModal();
  toast("Saved Q&A entry — live in chatbot immediately!");
  render();
};

window.toggleQaActive = (id) => {
  const item = (state.db.qaKnowledge || []).find(x => x.id === id);
  if (!item) return;
  item.active = !item.active;
  toast(`${item.id} is now ${item.active ? "Live" : "Paused"}`);
  render();
};

/* === Role-Aware Mini Chatbot (Live D1/DB Q&A + Tier 0 Guardrails) === */
window._botOpen = false;
window._botMsgs = [];

function getBotScope() {
  if (!state.userName || state.tab.startsWith("public_") || state.tab === "login") return "public";
  if (["exco", "fin", "president", "p_fin", "admin", "committee"].includes(state.role)) return "exco";
  if (["member", "coach"].includes(state.role)) return "member";
  return "public";
}

function renderBotWidget() {
  let root = document.getElementById("cheerBotRoot");
  if (!root) {
    root = document.createElement("div");
    root.id = "cheerBotRoot";
    root.style.cssText = "position:fixed;right:18px;bottom:18px;z-index:450;font-family:'Plus Jakarta Sans',sans-serif";
    document.body.appendChild(root);
  }
  root.style.display = window._mobDrawerOpen ? "none" : "block";
  const scope = getBotScope();
  const scopeLabel = scope === "exco" ? "ExCo Ops Mode (Tier 1–3)" : scope === "member" ? "Teammate Mode (Tier 1–2)" : "Visitor Mode (Tier 1 Public)";
  const quickQs = scope === "exco"
    ? ["LCSD 7 AM SOP", "CCSO & EGM rules", "Late & ditch fees"]
    : scope === "member"
    ? ["PayMe / FPS details", "Late & ditch policy", "Store prices & sizes"]
    : ["Is it super chur?", "How to join?", "Book a showcase"];

  if (!window._botOpen) {
    root.innerHTML = `<button class="v13-chat-fab" aria-label="Ask HKU Cheer" title="Ask HKU Cheer" onclick="window._botOpen=true;renderBotWidget()"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></button>`;
    return;
  }
  root.innerHTML = `
    <div style="width:330px;max-width:calc(100vw - 32px);background:rgba(18,18,24,0.82);backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);color:#f4f4f5;border:1px solid rgba(255,255,255,0.2);border-radius:16px;box-shadow:0 20px 48px rgba(0,0,0,0.5),inset 0 1px 0 rgba(255,255,255,0.2);overflow:hidden">
      <div style="padding:12px 14px;background:#0a0a0d;border-bottom:1px solid rgba(255,255,255,0.1);display:flex;justify-content:space-between;align-items:center">
        <div>
          <div style="font-weight:800;font-size:13.5px;color:#fff">HKU Cheer Assistant</div>
          <div style="font-size:11px;color:#fca5a5">${scopeLabel}</div>
        </div>
        <button onclick="window._botOpen=false;renderBotWidget()" style="background:transparent;border:none;color:#a1a1aa;font-size:16px;cursor:pointer">✕</button>
      </div>
      <div id="botLog" style="max-height:240px;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px">
        <div style="background:#1e1e26;padding:9px 11px;border-radius:10px;line-height:1.5">Hi! Ask me anything about HKU Cheer (${scope === "exco" ? "ExCo SOPs, CCSO, LCSD, or member rules" : scope === "member" ? "training rules, PayMe/FPS, store, or waivers" : "joining, classes, or booking a showcase"}).</div>
        ${window._botMsgs.map(m => `<div style="align-self:${m.from === 'user' ? 'flex-end' : 'flex-start'};background:${m.from === 'user' ? '#f31a1a' : '#1e1e26'};color:#fff;padding:8px 11px;border-radius:10px;max-width:88%;line-height:1.45">${m.text}</div>`).join("")}
      </div>
      <div style="padding:0 12px 8px;display:flex;flex-wrap:wrap;gap:5px">
        ${quickQs.map(q => `<button onclick="askCheerBot('${q}')" style="background:rgba(255,255,255,0.08);color:#e4e4e7;border:1px solid rgba(255,255,255,0.12);border-radius:999px;padding:4px 9px;font-size:11px;cursor:pointer">${q}</button>`).join("")}
      </div>
      <form onsubmit="event.preventDefault();const el=document.getElementById('botInput');if(el.value.trim()){askCheerBot(el.value.trim());el.value='';}" style="display:flex;gap:6px;padding:8px 10px;border-top:1px solid rgba(255,255,255,0.1);background:#0e0e13">
        <input id="botInput" placeholder="Ask a question..." style="flex:1;padding:7px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.16);background:#14141a;color:#fff;font-size:12.5px" />
        <button type="submit" style="background:#f31a1a;color:#fff;border:none;border-radius:8px;padding:7px 12px;font-weight:700;font-size:12px;cursor:pointer">Send</button>
      </form>
    </div>`;
  const log = document.getElementById("botLog");
  if (log) log.scrollTop = log.scrollHeight;
}

window.askCheerBot = (q) => {
  const scope = getBotScope();
  const allowed = scope === "exco" ? ["public", "member", "exco"] : scope === "member" ? ["public", "member"] : ["public"];
  const ql = q.toLowerCase();
  const kb = (state.db.qaKnowledge || []).filter(item => item.active !== false);
  const blocked = (state.db.qaBlockedTerms || []).some(term => ql.includes(term));
  const waLink = `<a href="https://wa.me/85251854122?text=Hi%20HKU%20Cheer!%20I'm%20inquiring%20from%20hkucheer.com%20about%20" target="_blank" rel="noopener" style="color:#fca5a5;text-decoration:underline;font-weight:700">WhatsApp Us</a>`;
  let reply = "";
  if (blocked) {
    reply = `For privacy and security, I can't answer questions about personal info, medical records, passwords, or internal finances here. Please reach out via ${waLink} or contact ExCo directly.`;
  } else {
    const match = kb.find(item => allowed.includes(item.scope) && (item.keys || []).some(k => ql.includes(k)));
    const blockedExco = !allowed.includes("exco") && kb.some(item => item.scope === "exco" && (item.keys || []).some(k => ql.includes(k)));
    reply = match
      ? match.ans
      : blockedExco
      ? "That topic is for ExCo / Committee members only — please log in with an ExCo account to view internal SOPs."
      : `I don't have an exact verified answer for that yet — tap ${waLink} or email hkucheer@gmail.com and ExCo will help right away!`;
  }
  window._botMsgs.push({ from: "user", text: q }, { from: "bot", text: reply });
  renderBotWidget();
};

function enhanceMobileTables() {
  document.querySelectorAll(".table-wrap table").forEach(tbl => {
    const headers = Array.from(tbl.querySelectorAll("thead th")).map(th => th.textContent.trim());
    if (!headers.length) return;
    tbl.querySelectorAll("tbody tr").forEach(tr => {
      Array.from(tr.children).forEach((td, idx) => {
        if (headers[idx]) td.setAttribute("data-label", headers[idx]);
      });
    });
  });
}

const GOOGLE_OAUTH_CLIENT_ID = "362921842364-5uv76h9t7ccpnuus65kokbebifsbhabl.apps.googleusercontent.com";
const GOOGLE_ADMIN_EMAILS = ["hkucheer@gmail.com", "tszcching@gmail.com"];
let _gsiScriptPromise = null;
let _gsiLastMode = "login";

function decodeJwtPayload(token) {
  try {
    const b64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(atob(b64).split("").map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)).join(""));
    return JSON.parse(json);
  } catch (e) {
    return null;
  }
}

function loadGoogleGsiScript() {
  if (window.google && window.google.accounts && window.google.accounts.id) return Promise.resolve(true);
  if (window.location.protocol === "file:") return Promise.resolve(false);
  if (_gsiScriptPromise) return _gsiScriptPromise;
  _gsiScriptPromise = new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client";
    s.async = true;
    s.defer = true;
    s.onload = () => resolve(Boolean(window.google && window.google.accounts && window.google.accounts.id));
    s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });
  return _gsiScriptPromise;
}

window.handleGoogleCredentialResponse = (response) => {
  const payload = decodeJwtPayload(response && response.credential);
  if (!payload || !payload.email) {
    toast("Google Sign-In did not return an email — please try again.");
    return;
  }
  const email = String(payload.email).trim().toLowerCase();
  const name = String(payload.name || email.split("@")[0]).trim();
  const sub = String(payload.sub || "");
  try {
    localStorage.setItem("hkucheer_google_user", JSON.stringify({ sub, email, name, picture: payload.picture || "", signedInAt: new Date().toISOString() }));
  } catch (e) {}

  if (GOOGLE_ADMIN_EMAILS.includes(email) && _gsiLastMode === "login") {
    loginAs("admin", name + " (Google)");
    toast(`Signed in with Google (${email}) as Admin / Webmaster ✓`);
    return;
  }
  const existing = state.db.people.find(p => (p.email || "").toLowerCase() === email);
  if (existing && _gsiLastMode === "login") {
    loginAs("member", existing.name);
    toast(`Welcome back, ${existing.name} (${email}) ✓`);
    return;
  }
  // Unknown Google login -> AID + EID Lead flow (zero venue/member data until approved)
  setTab("public_signup");
  setTimeout(() => {
    const nEl = document.getElementById("suName");
    const eEl = document.getElementById("suEmail");
    if (nEl) nEl.value = name;
    if (eEl) { eEl.value = email; eEl.readOnly = true; }
    toast(`Google account verified (${email})! Please complete your HKU UID, DOB & WhatsApp.`);
  }, 60);
};

function mountGoogleSignInButtons() {
  const targets = [document.getElementById("gBtnLogin"), document.getElementById("gBtnSignup")].filter(Boolean);
  if (!targets.length) return;
  loadGoogleGsiScript().then((ok) => {
    if (!ok) return;
    try {
      window.google.accounts.id.initialize({
        client_id: GOOGLE_OAUTH_CLIENT_ID,
        callback: window.handleGoogleCredentialResponse,
        auto_select: false
      });
      targets.forEach((el) => {
        if (!document.body.contains(el) || el.dataset.gsiRendered === "1") return;
        const mode = el.dataset.gmode || "login";
        el.innerHTML = "";
        el.dataset.gsiRendered = "1";
        el.addEventListener("mouseenter", () => { _gsiLastMode = mode; }, { passive: true });
        el.addEventListener("click", () => { _gsiLastMode = mode; }, { passive: true });
        window.google.accounts.id.renderButton(el, {
          type: "standard",
          theme: "outline",
          size: "large",
          text: mode === "signup" ? "signup_with" : "continue_with",
          shape: "rectangular",
          width: Math.min(380, Math.max(240, el.offsetWidth || 320))
        });
      });
    } catch (e) {}
  });
}

window.triggerGoogleSignIn = (mode) => {
  _gsiLastMode = mode || "login";
  loadGoogleGsiScript().then((ok) => {
    if (ok) {
      try {
        window.google.accounts.id.initialize({ client_id: GOOGLE_OAUTH_CLIENT_ID, callback: window.handleGoogleCredentialResponse });
        window.google.accounts.id.prompt();
        return;
      } catch (e) {}
    }
    window.handleGoogleSignInPreview(mode);
  });
};

window.handleGoogleSignInPreview = (mode) => {
  showModal(`
    <div class="row-actions" style="justify-content:space-between;margin-bottom:10px">
      <span class="pill pill-blue">GOOGLE SIGN-IN (OAUTH 2.0 PREVIEW)</span>
      <button class="btn btn-sm" onclick="closeModal()">✕</button>
    </div>
    <h3 style="margin:0 0 6px">${mode === "signup" ? "Sign up with Google" : "Sign in with Google"}</h3>
    <p class="muted" style="font-size:13px">In Phase 2 (free Google Cloud OAuth Client ID — no paid Workspace Org needed), Google immediately returns your verified <strong>Email + Full Name</strong> and saves it to Cloudflare D1 before asking for missing fields (HKU UID, DOB, WhatsApp).</p>
    <form onsubmit="completeGooglePreview(event,'${mode}')" style="margin-top:12px">
      <div class="form-group"><label>Simulated Google Account Name *</label><input id="gPrevName" required value="Jordan Mak" /></div>
      <div class="form-group"><label>Simulated Google Email *</label><input id="gPrevEmail" type="email" required value="jordan.mak@gmail.com" /></div>
      <div class="row-actions" style="justify-content:flex-end;margin-top:12px">
        <button class="btn btn-sm" type="button" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary btn-sm" type="submit">Continue as Google User →</button>
      </div>
    </form>
  `);
};

window.completeGooglePreview = (e, mode) => {
  e.preventDefault();
  const name = document.getElementById("gPrevName").value.trim();
  const email = document.getElementById("gPrevEmail").value.trim().toLowerCase();
  closeModal();
  const existing = state.db.people.find(p => (p.email || "").toLowerCase() === email);
  if (existing && mode === "login") {
    loginAs("member", existing.name);
    return;
  }
  // Auto-capture email & name immediately, then let user fill only missing fields!
  setTab("public_signup");
  setTimeout(() => {
    const nEl = document.getElementById("suName");
    const eEl = document.getElementById("suEmail");
    if (nEl) nEl.value = name;
    if (eEl) eEl.value = email;
    toast(`Google email (${email}) captured! Just fill your missing HKU UID, DOB & WhatsApp.`);
  }, 40);
};

window.handleHeroVideoEnded = (vid) => {
  vid.classList.add("is-crown-zoom", "is-ended");
  setTimeout(() => {
    const st = document.getElementById("hcHeroStage");
    if (st) st.classList.add("is-photo-ready");
  }, 600);
};

window.handleHeroVideoFallback = (vid) => {
  vid.classList.add("is-ended");
  const st = document.getElementById("hcHeroStage");
  if (st) st.classList.add("is-photo-ready");
};

let _heroStartTimer = null;
let _heroRampTimer = null;
let _heroCrownRaf = 0;
function initHeroVideoAutoplayGuard() {
  const vid = document.querySelector("#hcHeroStage .hc-hero-video");
  if (!vid) return;
  clearTimeout(_heroStartTimer);
  clearTimeout(_heroRampTimer);
  cancelAnimationFrame(_heroCrownRaf);
  vid.muted = true;
  vid.defaultMuted = true;
  vid.playsInline = true;
  vid.setAttribute("playsinline", "");
  vid.setAttribute("webkit-playsinline", "");
  vid.classList.remove("is-crown-zoom", "is-ended");
  vid.classList.add("is-playing");
  const watchCrown = () => {
    if (!document.body.contains(vid) || vid.classList.contains("is-ended")) return;
    if (vid.currentTime >= 5.65 && !vid.classList.contains("is-crown-zoom")) {
      vid.playbackRate = 0.55;
      vid.classList.add("is-crown-zoom");
      return;
    }
    _heroCrownRaf = requestAnimationFrame(watchCrown);
  };
  const tryPlay = () => {
    if (!document.body.contains(vid)) return;
    vid.defaultPlaybackRate = 0.9;
    vid.playbackRate = 0.9;
    _heroCrownRaf = requestAnimationFrame(watchCrown);
    const p = vid.play && vid.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        // Fallback: if iOS Low Power Mode blocks autoplay, try once on first touch or reveal photo
        const resumeOnTouch = () => {
          vid.muted = true;
          const p2 = vid.play && vid.play();
          if (p2 && typeof p2.catch === "function") p2.catch(() => handleHeroVideoFallback(vid));
        };
        window.addEventListener("touchstart", resumeOnTouch, { once: true, passive: true });
        _heroStartTimer = setTimeout(() => {
          if (vid.paused) handleHeroVideoFallback(vid);
        }, 1400);
      });
    }
  };
  tryPlay();
}

let _heroRaf = 0;
function updateHeroScroll() {
  const stage = document.getElementById("hcHeroStage");
  if (!stage) return;
  const isMob = window.innerWidth <= 860;
  const revealAt = isMob ? 95 : 36;
  const shouldReveal = window.scrollY > revealAt;
  stage.classList.toggle("is-revealed", shouldReveal);
  const bg = stage.querySelector(".hc-hero-bg");
  if (bg && isMob) {
    const maxScroll = Math.max(1, stage.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    bg.style.transform = `scale(${(1 + p * 0.065).toFixed(4)}) translate3d(0, ${(-p * 16).toFixed(1)}px, 0)`;
  }
}
window.addEventListener("scroll", () => {
  if (_heroRaf) return;
  _heroRaf = requestAnimationFrame(() => { _heroRaf = 0; updateHeroScroll(); });
}, { passive: true });

let _v4Observer = null;
let _v4TlObserver = null;
function initScrollReveals() {
  const els = document.querySelectorAll(".v4-reveal");
  if (!els.length) return;
  if (_v4Observer) _v4Observer.disconnect();
  if (_v4TlObserver) _v4TlObserver.disconnect();
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach(el => el.classList.add("is-in"));
    return;
  }
  const tlEls = [];
  const stdEls = [];
  els.forEach(el => (el.classList.contains("ed-tl-block") ? tlEls : stdEls).push(el));

  if (stdEls.length) {
    _v4Observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${Math.min(idx * 45, 180)}ms`;
          entry.target.classList.add("is-in");
          _v4Observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: "0px 0px 80px 0px" });
    stdEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 80) el.classList.add("is-in");
      else _v4Observer.observe(el);
    });
  }

  if (tlEls.length) {
    _v4TlObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.style.transitionDelay = "0ms";
        entry.target.classList.toggle("is-in", entry.isIntersecting);
      });
    }, { threshold: 0.12, rootMargin: "-6% 0px -14% 0px" });
    tlEls.forEach(el => _v4TlObserver.observe(el));
  }
}

let _teamSlideTimer = null;
function initTeamHeroSlideshow() {
  clearInterval(_teamSlideTimer);
  const wrap = document.getElementById("teamHeroSlideshow");
  if (!wrap) return;
  const slides = Array.from(wrap.querySelectorAll(".hc-hero-slide"));
  if (slides.length < 2) return;
  let idx = 0;
  _teamSlideTimer = setInterval(() => {
    if (!document.body.contains(wrap)) { clearInterval(_teamSlideTimer); return; }
    slides[idx].classList.remove("is-active");
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add("is-active");
  }, 3800);
}

const _origRender = render;
render = function () { _origRender(); enhanceMobileTables(); renderBotWidget(); updateHeroScroll(); initHeroVideoAutoplayGuard(); initScrollReveals(); initTeamHeroSlideshow(); mountGoogleSignInButtons(); };
enhanceMobileTables();
renderBotWidget();
updateHeroScroll();
initHeroVideoAutoplayGuard();
initScrollReveals();
initTeamHeroSlideshow();
mountGoogleSignInButtons();
