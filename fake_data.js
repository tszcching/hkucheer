// 100% FAKE DATA FOR NON-PRODUCTION PROTOTYPE ONLY
window.FAKE_DB = {
  seasons: [
    {
      id: "2026-27-S2",
      name: "2026–27 · Comp / Spring Season",
      teamFeeHkd: 650,
      classFeeHkd: 550,
      membershipFeeHkd: 100,
      lateFeePerWeekHkd: 10,
      lateFeeCapHkd: 50
    }
  ],
  people: [
    {
      id: "P001", username: "alex", hkuUid: "3035990001", name: "Alex Chan", email: "alex.fake@example.edu",
      phone: "9000-0001", membershipType: "Full", isUnder18: false, parentConsent: "not_required", waiverSigned: true,
      emergencyContact: "M. Chan (9000-9901)", medicalInfo: "Mild right ankle sprain (2025, tape recommended)", memberSince: "2025",
      status: "active", availabilityStatus: "Active", group: "Class (Beginners)", stuntRole: "Main Base / Side Base", stuntRoles: ["Main Base", "Side Base"],
      heightCm: 172, weightKg: 66, usualAvail: "Thu & Sun", nextRsvp: "yes", votedAt: "08 Dec 14:20"
    },
    {
      id: "P002", username: "jamie", hkuUid: "3036000002", name: "Jamie Lam", email: "jamie.fake@example.edu",
      phone: "9000-0002", membershipType: "Full", isUnder18: true, parentConsent: "pending", waiverSigned: false,
      emergencyContact: "K. Lam (9000-9902)", medicalInfo: "No known conditions", memberSince: "2026",
      status: "active", availabilityStatus: "Active", group: "Class (Beginners)", stuntRole: "Flyer", stuntRoles: ["Flyer"],
      heightCm: 158, weightKg: 48, usualAvail: "Thu & Sun", nextRsvp: "yes", votedAt: "08 Dec 19:05"
    },
    {
      id: "P003", username: "taylor", hkuUid: "3035880003", name: "Taylor Ng", email: "taylor.fake@example.edu",
      phone: "9000-0003", membershipType: "Full", isUnder18: false, parentConsent: "not_required", waiverSigned: true,
      emergencyContact: "R. Ng (9000-9903)", medicalInfo: "Asthma (carries inhaler in bag)", memberSince: "2024",
      status: "active", availabilityStatus: "Active", group: "Team", stuntRole: "Back Spot / Main Base", stuntRoles: ["Back Spot", "Main Base"],
      heightCm: 176, weightKg: 70, usualAvail: "Thu & Sun", nextRsvp: "yes", votedAt: "07 Dec 22:10"
    },
    {
      id: "P004", username: "morgan", hkuUid: "3035770004", name: "Morgan Ho", email: "morgan.fake@example.edu",
      phone: "9000-0004", membershipType: "Associate", isUnder18: false, parentConsent: "not_required", waiverSigned: true,
      emergencyContact: "S. Ho (9000-9904)", medicalInfo: "None", memberSince: "2025",
      status: "active", availabilityStatus: "Hiatus", group: "Class (Beginners)", stuntRole: "Side Base", stuntRoles: ["Side Base"],
      heightCm: 168, weightKg: 62, usualAvail: "Sun only", nextRsvp: "no", votedAt: "08 Dec 11:02"
    }
  ],
  invoices: [
    {
      id: "INV-101", personId: "P001", personName: "Alex Chan",
      itemType: "Fee", feeType: "Fall / Winter Class Fee", period: "Season 2 (Jan–Feb)",
      amountHkd: 550, paidAmountHkd: 0, lateFeeHkd: 0, paymentMethod: "PayMe",
      uniqueRef: "TRN-26S2-0001", dueDate: "2026-12-15",
      status: "proof_submitted", proofFile: "fake_payme_alex.jpg",
      receiptNo: null, verifiedBy: null, note: ""
    },
    {
      id: "INV-102", personId: "P002", personName: "Jamie Lam",
      itemType: "Fee", feeType: "Annual Membership", period: "2026–27",
      amountHkd: 100, paidAmountHkd: 0, lateFeeHkd: 10, paymentMethod: "FPS",
      uniqueRef: "MEM-26-0002", dueDate: "2026-12-01",
      status: "unpaid", proofFile: null,
      receiptNo: null, verifiedBy: null, note: "+$10 late fee (1 wk overdue)"
    },
    {
      id: "INV-103", personId: "P003", personName: "Taylor Ng",
      itemType: "Fee", feeType: "Team Comp Season Fee", period: "Season 2 (Feb–Mar)",
      amountHkd: 650, paidAmountHkd: 650, lateFeeHkd: 0, paymentMethod: "FPS",
      uniqueRef: "TRN-26S2-0003", dueDate: "2026-12-15",
      status: "verified_paid", proofFile: "fake_fps_taylor.jpg",
      receiptNo: "RCPT-2026-0041", verifiedBy: "Pat Lee", note: ""
    },
    {
      id: "INV-104", personId: "P001", personName: "Alex Chan",
      itemType: "Shoe Rental", feeType: "Copter Cheer Shoes Rental (+$30 deposit)", period: "2026–27",
      amountHkd: 130, paidAmountHkd: 0, lateFeeHkd: 0, paymentMethod: "Cash",
      uniqueRef: "RENT-26-0004", dueDate: "2026-12-20",
      status: "unpaid", proofFile: null,
      receiptNo: null, verifiedBy: null, note: "Handed out at Thu training · $30 refundable deposit"
    }
  ],
  bookings: [
    {
      id: "BK-01", date: "2026-12-17", slot: "Thu 17 Dec · 21:00–23:00", venue: "Shek Tong Tsui Sports Centre (Small Activity Room #3)",
      reminder7am: "Thu 10 Dec · 07:00 AM",
      bookers: [
        { name: "Chris Wong", status: "Committed" },
        { name: "Pat Lee", status: "Committed" },
        { name: "Jordan (Helper)", status: "Committed" }
      ],
      status: "Slip Uploaded (AI Draft)",
      bookingRef: "LCSD-88412", costHkd: 114, paidBy: "Chris Wong",
      receiptUploaded: true, reimbursementStatus: "Pending",
      aiExtractedText: "17/12 (THU) 2100-2300 @Shek Tong Tsui Sports Centre (Small Activity Room #3)",
      pollPublished: false
    },
    {
      id: "BK-02", date: "2026-12-20", slot: "Sun 20 Dec · 15:30–18:30", venue: "West Island School (WIS)",
      reminder7am: "School Slot (Confirmed)",
      bookers: [
        { name: "Chris Wong", status: "Committed" },
        { name: "—", status: "N/A" },
        { name: "—", status: "N/A" }
      ],
      status: "Confirmed & Published",
      bookingRef: "WIS-SUN-12", costHkd: 0, paidBy: "N/A (School)",
      receiptUploaded: false, reimbursementStatus: "N/A",
      aiExtractedText: "20/12 (SUN) 1530-1830 @West Island School (9/F Arena)",
      pollPublished: true
    },
    {
      id: "BK-03", date: "2026-12-24", slot: "Thu 24 Dec · 19:00–22:00", venue: "Smithfield Sports Centre (Target)",
      reminder7am: "Thu 17 Dec · 07:00 AM",
      bookers: [
        { name: "Pat Lee", status: "Committed" },
        { name: "Chris Wong", status: "No Reply" },
        { name: "Open (ExCo / Helper)", status: "No Reply" }
      ],
      status: "Needs Bookers",
      bookingRef: "", costHkd: 171, paidBy: "TBD",
      receiptUploaded: false, reimbursementStatus: "Pending",
      aiExtractedText: "",
      pollPublished: false
    }
  ],
  reimbursements: [
    { id: "RMB-01", payee: "Chris Wong", category: "LCSD Court", desc: "STT Sports Centre (Thu 17 Dec · 3 hrs)", amountHkd: 171, status: "Pending", month: "Dec 2026" },
    { id: "RMB-02", payee: "Coach Fishball", category: "Coach Payroll", desc: "Regular Training (6 hrs @ $250/hr)", amountHkd: 1500, status: "Pending", month: "Dec 2026" },
    { id: "RMB-03", payee: "Pat Lee", category: "Supplies", desc: "Bulk Sports Tape (12 rolls)", amountHkd: 240, status: "Paid", month: "Nov 2026" }
  ],
  attendance: {
    sessionName: "Thu 10 Dec · Regular Training (Shek Tong Tsui Sports Centre)",
    sessionDate: "2026-12-10",
    venue: "Shek Tong Tsui Sports Centre",
    presentIds: [] // Default = NOT PRESENT (tap who IS there)
  },
  ccsoChecklist: [
    { id: "CC-1", item: "3 written/email Coach Quotations ($250–$350/hr)", done: true },
    { id: "CC-2", item: "Signed Coach Payment Acknowledgement Forms", done: false },
    { id: "CC-3", item: "Activity Attendance PDF (HKU UID + Name + Membership Type)", done: false },
    { id: "CC-4", item: "LCSD Venue Booking Receipts & Activity Photos", done: true },
    { id: "CC-5", item: "ExCo / Helper CEDARS Training Certificates", done: true }
  ],
  shopItems: [
    { id: "STK-01", name: "HKU ACE Soc Tee (Mandatory Thu)", size: "S", sizes: ["XS", "S", "M", "L", "XL"], sizeGuide: "S: Chest 96cm · M: 102cm · L: 108cm (Unisex athletic cut)", img: "soc_tee_girl.jpg", location: "Locker — Top", priceHkd: 120, stock: 6, tag: "Apparel", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-02", name: "HKU ACE Soc Tee (Mandatory Thu)", size: "M", sizes: ["XS", "S", "M", "L", "XL"], sizeGuide: "S: Chest 96cm · M: 102cm · L: 108cm (Unisex athletic cut)", img: "soc_tee_girl.jpg", location: "Locker — Top", priceHkd: 120, stock: 9, tag: "Apparel", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-03", name: "HKU ACE Soc Tee (Mandatory Thu)", size: "L", sizes: ["XS", "S", "M", "L", "XL"], sizeGuide: "S: Chest 96cm · M: 102cm · L: 108cm (Unisex athletic cut)", img: "soc_tee_girl.jpg", location: "Locker — Top", priceHkd: 120, stock: 4, tag: "Apparel", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-04", name: "Taiwan Cheer Shorts (Red/Black)", size: "M", sizes: ["XS", "S", "M", "L"], sizeGuide: "XS: Waist 24-26\" · S: 26-28\" · M: 28-30\" · L: 30-32\"", img: "kit_crop_shorts.jpg", location: "Locker — Middle", priceHkd: 160, stock: 8, tag: "Apparel", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-05", name: "Copter Cheer Shoes (Buy)", size: "EU 38", sizes: ["EU 36", "EU 37", "EU 38", "EU 39", "EU 40", "EU 41", "EU 42"], sizeGuide: "True to EU size; size up 0.5 for wide feet.", img: "floor.jpg", location: "Locker — Bottom", priceHkd: 180, stock: 5, tag: "Shoes", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-06", name: "Copter Cheer Shoes (Internal Rental + $30 Deposit)", size: "Assorted", sizes: ["EU 36", "EU 37", "EU 38", "EU 39", "EU 40"], sizeGuide: "Internal case-by-case rental only ($100 + $30 refundable deposit).", img: "floor.jpg", location: "Locker — Bottom", priceHkd: 100, stock: 7, tag: "Internal Rental", isRental: true, internalOnly: true, depositHkd: 30 },
    { id: "STK-07", name: "ACE Crimson Competition Bow", size: "One Size", sizes: ["One Size"], sizeGuide: "Standard 3\" grosgrain ribbon with elastic hair tie.", img: "uniform_bow.jpg", location: "Char's Home", priceHkd: 80, stock: 15, tag: "Accessories", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-08", name: "ACE Team Singlet / Tank", size: "M/L", sizes: ["S", "M", "L", "XL"], sizeGuide: "Athletic competition jersey fit.", img: "tank_boys.jpg", location: "Char's Home", priceHkd: 220, stock: 3, tag: "Team Kit", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-09", name: "Sports Tape (Roll)", size: "Standard", sizes: ["3.8cm × 13.7m"], sizeGuide: "Standard zinc-oxide wrist/ankle tape.", img: "training_camp.jpg", location: "Locker — Middle", priceHkd: 25, stock: 18, tag: "Supplies", isRental: false, internalOnly: false, depositHkd: 0 }
  ],
  bundles: [
    { id: "BND-01", name: "Newbie Starter Bundle (Tee + Shorts + Copter Shoes)", items: "Soc Tee + Taiwan Shorts + Copter Shoes", priceHkd: 420, saveHkd: 40, img: "ace_kit_squad.jpg" },
    { id: "BND-02", name: "Training Kit Duo (Soc Tee + Taiwan Shorts)", items: "Soc Tee + Taiwan Cheer Shorts", priceHkd: 260, saveHkd: 20, img: "training_mats.jpg" }
  ],
  sharedAlbum: {
    name: "HKU ACE 2026–27 Training & Stunt Videos",
    owner: "Char (ExCo)",
    platform: "Apple / Google Shared Album (Future: Season Cloud)",
    url: "https://photos.app.goo.gl/",
    joined: false,
    requested: false
  },
  orders: [
    { id: "ORD-201", personName: "Alex Chan", item: "HKU ACE Soc Tee (Mandatory Thu)", size: "M", location: "Locker — Top", amountHkd: 120, status: "Paid · Picked Up" },
    { id: "ORD-202", personName: "Alex Chan", item: "Copter Cheer Shoes (Rental + $30 Deposit)", size: "Assorted", location: "Locker — Bottom", amountHkd: 130, status: "Handed Out (Unpaid IOU)" }
  ],
  events: [
    { id: "CT-101", title: "Regular Class Training (Thu)", date: "2026-12-10", time: "19:00 – 22:00", location: "Shek Tong Tsui Sports Centre", type: "Regular", sensingType: "Attendance & Training Plan", rsvpDeadline: "2026-12-08 23:59", myStatus: "attending", myTime: "" },
    { id: "CT-102", title: "Team Training (Sun)", date: "2026-12-13", time: "15:30 – 18:30", location: "West Island School (WIS)", type: "Regular", sensingType: "Attendance & Training Plan", rsvpDeadline: "2026-12-11 23:59", myStatus: "", myTime: "" },
    { id: "CT-103", title: "Regular Class Training (Thu)", date: "2026-12-17", time: "21:00 – 23:00", location: "Shek Tong Tsui Sports Centre (Room #3)", type: "Regular", sensingType: "Attendance & Training Plan", rsvpDeadline: "2026-12-15 23:59", myStatus: "attending", myTime: "" },
    { id: "EV-201", title: "Superpass Dinner / Winter Social", date: "2026-12-19", time: "18:30 – 21:30", location: "Fong Shu Chuen Amenities Centre", type: "Social", sensingType: "Interest Sensing (See if event happens)", rsvpDeadline: "2026-12-16 23:59", myStatus: "", myTime: "" },
    { id: "ST-301", title: "Pre-Comp Stunt Clinic (Tue)", date: "2026-12-22", time: "19:00 – 22:00", location: "Smithfield Sports Centre", type: "Special Training", sensingType: "Attendance & Training Plan", rsvpDeadline: "2026-12-20 23:59", myStatus: "", myTime: "" },
    { id: "CC-401", title: "2027 HK Cheerleading Championships", date: "2027-03-28", time: "10:00 – 19:00", location: "Sham Shui Po Sports Centre", type: "Competition", sensingType: "Attendance & Training Plan", rsvpDeadline: "2027-02-15 23:59", myStatus: "", myTime: "" }
  ],
  publicNews: [
    { id: "N1", date: "Oct 2026", tag: "Showcase", title: "HKU CHEER × TeamHKU 10th Anniversary EIM Showcase", body: "Thank you to everyone who cheered us on at HKU Happy Park! Follow @hkucheerleading for upcoming class openings and showcase clips." },
    { id: "N2", date: "Sep 2026", tag: "Recruitment", title: "Fall Beginner Classes & Base Recruitment Open!", body: "No experience required — learn basing, flying, and tumbling in a supportive squad. Sign up online first, then complete membership via PayMe or FPS." }
  ],
  igPosts: [
    { id: "IG1", date: "Oct 2, 2026", tag: "Showcase", img: "hku_podium.jpg", caption: "HKU CHEER × TeamHKU 10th Anniversary EIM Showcase at Happy Park! ❤️🖤", url: "https://www.instagram.com/hkucheerleading/" },
    { id: "IG2", date: "Sep 16, 2026", tag: "Collab", img: "training_mats.jpg", caption: "Stay hydrated on mat! Fall Thursday beginner classes officially kicked off w/ @pocarisweathk 💧", url: "https://www.instagram.com/hkucheerleading/" },
    { id: "IG3", date: "Aug 30, 2026", tag: "Competition", img: "stage_toss.jpg", caption: "Hang Hau Sports Centre Comp 🥈 w/ @cheerjokers — proud of the squad!", url: "https://www.instagram.com/hkucheerleading/" },
    { id: "IG4", date: "Mar 29, 2026", tag: "Championship", img: "ace_kit_squad.jpg", caption: "2026 Cheerleading Championship Hong Kong — 3rd Place Open Group 🥉🔥", url: "https://www.instagram.com/hkucheerleading/" },
    { id: "IG5", date: "Nov 29, 2024", tag: "Throwback", img: "gin_lee.jpg", caption: "Our first-ever stage showcase: 廣東歌關注組 × Gin Lee《尋找跟我不一樣》🎤", url: "https://www.instagram.com/hkucheerleading/" }
  ],
  ddlItems: [
    { id: "DDL-1", date: "2026-12-11", title: "7:00 AM LCSD Court Booking (Thu 17 Dec slot)", category: "LCSD Booking", owner: "Chris Wong", done: false, flagged: false },
    { id: "DDL-2", date: "2026-12-14", title: "Submit CCSO Regular Training Attendance PDF + 3 Coach Quotes", category: "CCSO / CEDARS", owner: "Pat Lee", done: false, flagged: true },
    { id: "DDL-3", date: "2026-12-15", title: "Season 2 Fee Deadline (+$10/wk late fee starts after)", category: "Finance DDL", owner: "P / Fin", done: false, flagged: false },
    { id: "DDL-4", date: "2026-12-19", title: "Superpass Dinner / Winter Social (Fong Shu Chuen)", category: "Event", owner: "All ExCo", done: false, flagged: false },
    { id: "DDL-5", date: "2027-01-07", title: "Monthly 7-Day Settlement: Coach Payroll & LCSD Reimbursements", category: "Finance DDL", owner: "P / Fin", done: false, flagged: false }
  ],
  skillAlerts: [
    { id: "SK-1", name: "Jamie Lam", role: "Flyer", skill: "First Clean Liberty (Lib)!", date: "Thu 10 Dec", cheers: 14 },
    { id: "SK-2", name: "Alex Chan", role: "Base", skill: "Solid Extension Pop-Off", date: "Sun 6 Dec", cheers: 11 },
    { id: "SK-3", name: "Taylor Ng", role: "Back Spot", skill: "Standing Back Tuck on Mat", date: "Thu 3 Dec", cheers: 19 }
  ],
  attendanceBoard: [
    { rank: "🥇", name: "Taylor Ng", group: "Team", sessions: 16, streak: "8-session streak 🔥" },
    { rank: "🥈", name: "Alex Chan", group: "Class", sessions: 14, streak: "5-session streak 🔥" },
    { rank: "🥉", name: "Jamie Lam", group: "Class", sessions: 12, streak: "4-session streak" }
  ],
  auditLog: [
    { id: "AUD-1", ts: "2026-12-09 07:02", actor: "Chris Wong (ExCo)", category: "Booking", action: "Booked STT Sports Centre (Thu 17 Dec · 19:00–22:00, HK$171)", flagged: false },
    { id: "AUD-2", ts: "2026-12-08 21:15", actor: "Pat Lee (P / Fin)", category: "Stock", action: "Handed out Copter Shoes Rental to Alex Chan (Locker — Bottom, Unpaid IOU)", flagged: true },
    { id: "AUD-3", ts: "2026-12-08 18:10", actor: "Pat Lee (P / Fin)", category: "Finance", action: "Visually approved INV-103 (FPS) -> Issued RCPT-2026-0041", flagged: false },
    { id: "AUD-4", ts: "2026-12-08 20:05", actor: "Alex Chan (Member)", category: "Finance", action: "Uploaded PayMe screenshot for INV-101 (status: proof_submitted)", flagged: false }
  ]
};
