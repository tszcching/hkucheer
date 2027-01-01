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
      itemType: "Shoe Rental", feeType: "Basic Cheer Shoes Rental (+$30 deposit)", period: "2026–27",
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
    { id: "STK-01", name: "HKU Cheer Training Tee", category: "Shop", size: "S", sizes: ["XS", "S", "M", "L", "XL"], whoCanBuy: "Training Squad Members", sizeGuide: "XS: Chest 90cm · S: 96cm · M: 102cm · L: 108cm · XL: 114cm (Unisex athletic cut). Unsure? Ask Team Co / ExCo at Thursday training to try a sample.", img: "media/store_products/training_tee_studio.jpg", gallery: [{ src: "media/store_products/training_tee_studio.jpg", label: "Studio Flat-Lay" }, { src: "media/2025_lucozade/lucozade_2025_karen_soc_tee.jpg", label: "On Teammate" }, { src: "media/wis_training/wis_hand_to_hand_stunt.jpg", label: "Back Print Fit" }], location: "Locker — Top", priceHkd: 150, stock: 6, tag: "Training Squad", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-02", name: "HKU Cheer Training Tee", category: "Shop", size: "M", sizes: ["XS", "S", "M", "L", "XL"], whoCanBuy: "Training Squad Members", sizeGuide: "XS: Chest 90cm · S: 96cm · M: 102cm · L: 108cm · XL: 114cm (Unisex athletic cut). Unsure? Ask Team Co / ExCo at Thursday training to try a sample.", img: "media/store_products/training_tee_studio.jpg", gallery: [{ src: "media/store_products/training_tee_studio.jpg", label: "Studio Flat-Lay" }, { src: "media/2025_lucozade/lucozade_2025_karen_soc_tee.jpg", label: "On Teammate" }, { src: "media/wis_training/wis_hand_to_hand_stunt.jpg", label: "Back Print Fit" }], location: "Locker — Top", priceHkd: 150, stock: 9, tag: "Training Squad", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-03", name: "HKU Cheer Training Tee", category: "Shop", size: "L", sizes: ["XS", "S", "M", "L", "XL"], whoCanBuy: "Training Squad Members", sizeGuide: "XS: Chest 90cm · S: 96cm · M: 102cm · L: 108cm · XL: 114cm (Unisex athletic cut). Unsure? Ask Team Co / ExCo at Thursday training to try a sample.", img: "media/store_products/training_tee_studio.jpg", gallery: [{ src: "media/store_products/training_tee_studio.jpg", label: "Studio Flat-Lay" }, { src: "media/2025_lucozade/lucozade_2025_karen_soc_tee.jpg", label: "On Teammate" }, { src: "media/wis_training/wis_hand_to_hand_stunt.jpg", label: "Back Print Fit" }], location: "Locker — Top", priceHkd: 150, stock: 4, tag: "Training Squad", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-04", name: "HKU Cheer Training Shorts", category: "Shop", size: "M", sizes: ["XS", "S", "M", "L", "XL"], whoCanBuy: "Training Squad Members", sizeGuide: "XS: Waist 24-26\" · S: 26-28\" · M: 28-30\" · L: 30-32\" · XL: 32-34\". Contact Team Co if you need a size swap.", img: "media/store_products/training_shorts_studio.jpg", gallery: [{ src: "media/store_products/training_shorts_studio.jpg", label: "Studio Flat-Lay" }, { src: "media/2025_lucozade/lucozade_2025_char_crop_shorts.jpg", label: "On Teammate" }, { src: "media/socials_and_events/squash_court_lib_stunt_cheer_kit.jpg", label: "Action Fit" }], location: "Locker — Middle", priceHkd: 180, stock: 8, tag: "Training Squad", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-08", name: "HKU Cheer Tank Top", category: "Shop", size: "M/L", sizes: ["XS", "S", "M", "L", "XL"], whoCanBuy: "Training Squad Members", sizeGuide: "Athletic fitted singlet/tank cut. Check with Team Co / ExCo if between sizes.", img: "media/store_products/boys_tank_studio.jpg", gallery: [{ src: "media/store_products/boys_tank_studio.jpg", label: "Studio Flat-Lay" }, { src: "media/2025_lucozade/lucozade_2025_arthur_james_tank.jpg", label: "On Teammates" }, { src: "media/socials_and_events/bball_2025_boys_tank_henri.png", label: "Boys Tank & Shorts" }], location: "Char's Home", priceHkd: 150, stock: 5, tag: "Training Squad", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-08B", name: "HKU Cheer Event Skirt (Not for Regular Training)", category: "Shop", size: "S/M", sizes: ["XS", "S", "M", "L"], whoCanBuy: "Training Squad / Showcase Members", sizeGuide: "Pleated event & performance skirt (not the recommended regular training fit). Contact ExCo for sizing reference.", img: "media/store_products/event_skirt_studio.jpg", gallery: [{ src: "media/store_products/event_skirt_studio.jpg", label: "Studio Flat-Lay" }, { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_01.jpg", label: "On Teammate" }, { src: "media/2024_commercial_radio/radio_2024_girls_tank_skirt.png", label: "Showcase Fit" }], location: "Char's Home", priceHkd: 100, stock: 5, tag: "Event Kit", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-07", name: "HKU Cheer Competition Ribbon Bow", category: "Shop", size: "One Size", sizes: ["One Size"], whoCanBuy: "Comp / Performance Team (Basic Bow free for promo reps)", sizeGuide: "Standard competition ribbon bow with elastic hair tie.", img: "media/store_products/comp_bow_studio.jpg", gallery: [{ src: "media/store_products/comp_bow_studio.jpg", label: "Studio Flat-Lay" }, { src: "media/2025_debut_comp/comp_2025_opening_uniform_bow.jpg", label: "On Athlete" }, { src: "media/2026_sai_kung_comp/saikung_2026_opening_pose.jpg", label: "Comp Detail" }], location: "Char's Home", priceHkd: 80, stock: 15, tag: "Comp / Perf Team", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-10", name: "HKU Cheer Competition Uniform (Buy — Tailor-Made)", category: "Shop", size: "Custom", sizes: ["Tailor-Made (Measured at Training)"], whoCanBuy: "Competition / Performance Team Members Only", sizeGuide: "Custom measured by ExCo / Coach. Rent option also available: HK$200 + HK$300 refundable deposit.", img: "media/store_products/comp_uniform_studio.jpg", gallery: [{ src: "media/store_products/comp_uniform_studio.jpg", label: "Studio Flat-Lay" }, { src: "media/store_refs/comp_uniform_front_back_ref.jpg", label: "Front & Back Detail" }, { src: "media/2026_sai_kung_comp/saikung_2026_squad_group.jpg", label: "Full Squad" }], location: "Char's Home", priceHkd: 800, stock: 10, tag: "Comp / Perf Team", isRental: false, internalOnly: true, depositHkd: 0 },
    { id: "STK-05", name: "Basic Cheer Shoes", category: "Shop", size: "EU 38", sizes: ["EU 36", "EU 37", "EU 38", "EU 39", "EU 40", "EU 41", "EU 42"], whoCanBuy: "Active Training Members Only", sizeGuide: "True to EU size; size up 0.5 for wide feet. Also available via group order: Kaepa Stellarlyte ($700), Nfinity Fearless ($800), Nike Sideline IV ($800). Ask ExCo to try sizes!", img: "media/2025_summer_training/train_2025_cheer_shoes_mat.jpg", gallery: [{ src: "media/2025_summer_training/train_2025_cheer_shoes_mat.jpg", label: "Product Close-Up" }, { src: "media/2025_summer_training/train_2025_shoe_grip_closeup.jpg", label: "Stunt Grip Detail" }, { src: "media/2026_sai_kung_comp/saikung_2026_lib_stunt.jpg", label: "On Mat" }], location: "Locker — Bottom", priceHkd: 180, stock: 5, tag: "Training Equipment", isRental: false, internalOnly: true, depositHkd: 0 },
    { id: "STK-06", name: "Basic Cheer Shoes (Internal Rental + $30 Deposit)", category: "Shop", size: "Assorted", sizes: ["EU 36", "EU 37", "EU 38", "EU 39", "EU 40"], whoCanBuy: "Active Training Members (Case-by-case)", sizeGuide: "Internal rental ($100 + $30 refundable deposit). Contact Team Co for sizing.", img: "media/2025_summer_training/train_2025_cheer_shoes_mat.jpg", gallery: [{ src: "media/2025_summer_training/train_2025_cheer_shoes_mat.jpg", label: "Product Close-Up" }, { src: "media/2025_summer_training/train_2025_shoe_grip_closeup.jpg", label: "Stunt Grip" }], location: "Locker — Bottom", priceHkd: 100, stock: 7, tag: "Internal Rental", isRental: true, internalOnly: true, depositHkd: 30 },
    { id: "STK-09", name: "Sports Tape (1 Roll / $25 for 2 Rolls)", category: "Shop", size: "Standard", sizes: ["1 Roll (HK$15)", "2 Rolls Bundle (HK$25)"], whoCanBuy: "All Training Members", sizeGuide: "Standard 3.8cm × 13.7m zinc-oxide wrist/ankle tape.", img: "media/store_products/sports_tape_studio.jpg", gallery: [{ src: "media/store_products/sports_tape_studio.jpg", label: "Studio Product" }, { src: "media/2025_pocari_sweat/pocari_2025_candid_break.jpg", label: "Taped Wrists" }], location: "Locker — Middle", priceHkd: 15, stock: 18, tag: "Training Equipment", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "STK-11", name: "HKU Cheer Embroidered Crown Socks", category: "Shop", size: "One Size", sizes: ["One Size (EU 35–44)"], whoCanBuy: "All Members & Alumni", sizeGuide: "Thick ribbed black athletic crew socks with embroidered crimson-red HKU Cheer crown.", img: "media/store_products/crown_socks_studio.jpg", gallery: [{ src: "media/store_products/crown_socks_studio.jpg", label: "Studio Flat-Lay" }, { src: "media/store_refs/crown_socks_ref.jpg", label: "Embroidery Close-Up" }], location: "Locker — Middle", priceHkd: 60, stock: 15, tag: "Training Squad", isRental: false, internalOnly: false, depositHkd: 0 },
    { id: "INT-01", name: "First Aid Kit & Instant Ice Packs", category: "Equipment", size: "Box", sizes: ["Box"], whoCanBuy: "Not for Sale (Internal)", sizeGuide: "Training safety equipment.", img: "training_mats.jpg", location: "Locker — Bottom", priceHkd: 0, stock: 2, tag: "Internal Equipment", isRental: false, internalOnly: true, depositHkd: 0 },
    { id: "INT-02", name: "RegDay Roll-Up Banner & Booth Backdrop", category: "Event Materials", size: "Set", sizes: ["Set"], whoCanBuy: "Not for Sale (Internal)", sizeGuide: "Booth display materials.", img: "regday_booth.jpg", location: "Char's Home", priceHkd: 0, stock: 1, tag: "Event Materials", isRental: false, internalOnly: true, depositHkd: 0 },
    { id: "INT-03", name: "Society Chop, Receipt Book & Constitution Binder", category: "Documents", size: "Folder", sizes: ["Folder"], whoCanBuy: "Not for Sale (Gen Sec / P)", sizeGuide: "Official society governance items.", img: "booth.jpg", location: "With Mikail", priceHkd: 0, stock: 1, tag: "Governance Docs", isRental: false, internalOnly: true, depositHkd: 0 },
    { id: "INT-04", name: "Markers, Clipboards & Attendance Stationery", category: "Stationery", size: "Pouch", sizes: ["Pouch"], whoCanBuy: "Not for Sale (Internal)", sizeGuide: "ExCo stationery kit.", img: "booth.jpg", location: "Locker — Top", priceHkd: 0, stock: 3, tag: "Stationery", isRental: false, internalOnly: true, depositHkd: 0 }
  ],
  stockHistory: [
    { ts: "2026-12-10 21:30", actor: "Char (ExCo)", item: "HKU Cheer Training Tee (M)", delta: "-1", reason: "Handed out to new member at Thu training" },
    { ts: "2026-12-08 18:00", actor: "Mikail (Gen Sec)", item: "Society Chop & Constitution Binder", delta: "0", reason: "Moved to With Mikail for EGM prep" }
  ],
  bundles: [
    { id: "BND-02", name: "Training Kit Bundle (Training Tee + Training Shorts)", items: "HKU Cheer Training Tee + Training Shorts", priceHkd: 300, saveHkd: 30, img: "kit_crop_shorts.jpg" },
    { id: "BND-01", name: "Newbie Starter Bundle (Tee + Shorts + Basic Cheer Shoes)", items: "Training Tee + Training Shorts + Basic Cheer Shoes", priceHkd: 470, saveHkd: 40, img: "ace_kit_squad.jpg" }
  ],
  sharedAlbum: {
    name: "HKU Cheer 2026–27 Training & Stunt Videos",
    owner: "Char (ExCo)",
    platform: "Apple / Google Shared Album (Future: Season Cloud)",
    url: "https://photos.app.goo.gl/",
    joined: false,
    requested: false
  },
  orders: [
    { id: "ORD-201", personName: "Alex Chan", item: "HKU Cheer Training Tee", size: "M", location: "Locker — Top", amountHkd: 150, status: "Paid · Picked Up" },
    { id: "ORD-202", personName: "Alex Chan", item: "Basic Cheer Shoes (Internal Rental + $30 Deposit)", size: "Assorted", location: "Locker — Bottom", amountHkd: 130, status: "Handed Out (Unpaid IOU)" }
  ],
  events: [
    { id: "CT-101", title: "Regular Class Training (Thu)", date: "2026-12-10", time: "19:00 – 22:00", location: "Shek Tong Tsui Sports Centre", type: "Regular", sensingType: "Attendance & Training Plan", rsvpDeadline: "2026-12-08 23:59", myStatus: "attending", myTime: "" },
    { id: "CT-102", title: "Team Training (Sun)", date: "2026-12-13", time: "15:30 – 18:30", location: "West Island School (WIS)", type: "Regular", sensingType: "Attendance & Training Plan", rsvpDeadline: "2026-12-11 23:59", myStatus: "", myTime: "" },
    { id: "CT-103", title: "Regular Class Training (Thu)", date: "2026-12-17", time: "21:00 – 23:00", location: "Shek Tong Tsui Sports Centre (Room #3)", type: "Regular", sensingType: "Attendance & Training Plan", rsvpDeadline: "2026-12-15 23:59", myStatus: "attending", myTime: "" },
    { id: "EV-201", title: "Superpass Dinner / Winter Social", date: "2026-12-19", time: "18:30 – 21:30", location: "Fong Shu Chuen Amenities Centre", type: "Social", sensingType: "Interest Sensing (See if event happens)", rsvpDeadline: "2026-12-16 23:59", feeHkd: 180, feeNote: "Includes dinner, games & lucky draw (PayMe/FPS)", pastRecap: { title: "Superpass Dinner 2025 Recap", date: "Nov 2025", img: "social_beach.jpg", body: "Over 35 HKU Cheer teammates gathered for hotpot, roast pork cutting for GPA blessings, squad awards, and late-night games! A must-go annual tradition before exam season." }, myStatus: "", myTime: "" },
    { id: "ST-301", title: "Pre-Comp Stunt Clinic (Tue)", date: "2026-12-22", time: "19:00 – 22:00", location: "Smithfield Sports Centre", type: "Special Training", sensingType: "Attendance & Training Plan", rsvpDeadline: "2026-12-20 23:59", myStatus: "", myTime: "" },
    { id: "CC-401", title: "2027 HK Cheerleading Championships", date: "2027-03-28", time: "10:00 – 19:00", location: "Sham Shui Po Sports Centre", type: "Competition", sensingType: "Attendance & Training Plan", rsvpDeadline: "2027-02-15 23:59", myStatus: "", myTime: "" }
  ],
  publicNews: [
    {
      id: "N0", slug: "202612-winter-intake", date: "Dec 2026 – Jan 2027", tag: "Recruitment", readTime: "3 min read",
      img: "media/2025_regday/regday_2025_booth.jpg",
      title: "Winter Intake Open — Beginner Classes & Coed Bases!",
      body: "Missed September? Join our Winter Intake (Dec–Jan) right now! Annual Membership is HK$100 year-round (HK$70 during Aug–Sep O-Peak), with training fees billed every 2 months. Thursday beginner classes welcome total newcomers.",
      facts: [
        { k: "Intake Window", v: "Dec 2026 – Jan 2027" },
        { k: "Training Days", v: "Thursdays & Sundays (1–2× / wk)" },
        { k: "Membership", v: "HK$100 / yr (HK$70 Aug–Sep Peak)" },
        { k: "Open Roles", v: "Coed Bases (Boys & Girls), Back Spots, Flyers" }
      ],
      highlights: [
        "Zero prior cheerleading, dance, or gymnastics background required — Thursday Class covers spotting, grip mechanics, and safe progressions from Day 1.",
        "Open to all HKU faculties, undergraduates, postgraduates, and exchange students.",
        "Exam-friendly cadence: training intensity adjusts cleanly during HKU exam periods.",
        "Active members get access to LCSD court schedules, squad apparel, and optional competition pathways."
      ],
      paragraphs: [
        "Missed September Orientation? Our Winter Intake (Dec–Jan) is officially open for HKU students of all faculties — including exchange students and total beginners with zero cheerleading or gymnastics background.",
        "We train on Thursdays and Sundays, generally 1–2× per week depending on season and experience level, with adjusted intensity during HKU exam periods so you can balance academics and training cleanly.",
        "We are especially welcoming new bases (boys and girls!) and back spots looking to build real strength, timing, and teamwork on the mat. Coed stunting is a skill sport — if you can commit to showing up and spotting safely, our coaching staff will teach you everything from scratch.",
        "Annual Society Membership is HK$100 year-round (HK$70 during Aug–Sep Orientation Peak), and training fees are billed every 2 months. Exchange students without PayMe/FPS can settle exact cash with our Financial Secretary."
      ],
      gallery: [
        { src: "media/2025_regday/regday_2025_booth.jpg", cap: "HKU Cheer recruitment booth & squad kit showcase" },
        { src: "media/2025_lucozade/lucozade_2025_arthur_james_tank.jpg", cap: "Coed bases training in HKU Cheer tank tops" },
        { src: "media/2025_lucozade/lucozade_2025_char_crop_shorts.jpg", cap: "Regular training kit & fundamentals" },
        { src: "media/2026_sai_kung_comp/saikung_2026_squad_group.jpg", cap: "Full competition squad after a clean routine" }
      ]
    },
    {
      id: "N1", slug: "202610-teamhku-10th-eim", date: "Oct 2026", tag: "Showcase", readTime: "3 min read",
      img: "media/2026_teamhku_10th_eim/teamhku_10th_eim_03.jpg",
      title: "HKU CHEER × TeamHKU 10th Anniversary EIM Showcase",
      body: "Thank you to everyone who cheered us on at HKU Happy Park! Follow @hkucheerleading for upcoming class openings and showcase clips.",
      facts: [
        { k: "Date", v: "October 2026" },
        { k: "Venue", v: "HKU Happy Park" },
        { k: "Partner", v: "TeamHKU · 10th Anniversary EIM" },
        { k: "Format", v: "Outdoor Campus Coed Stunt & Pyramid Showcase" }
      ],
      highlights: [
        "Performed live in the heart of HKU Happy Park celebrating TeamHKU's 10th Anniversary EIM milestone.",
        "Featured full coed partner stunts, extended liberties, pyramid heart formations, and crowd-facing transitions.",
        "Showcased both veteran competition athletes and fresh 2026–27 squad members in crimson-and-black event kit.",
        "Huge campus turnout — sparking dozens of Winter Intake & beginner class inquiries right after the final pose."
      ],
      paragraphs: [
        "HKU Cheerleading Society hit the stage at HKU Happy Park for the TeamHKU 10th Anniversary EIM Showcase, bringing coed partner stunts, extended liberties, and high-energy pyramids right into the heart of campus.",
        "Performing outdoors at Happy Park always carries a different electricity — surrounded by fellow HKU students, alumni, and TeamHKU athletes celebrating a decade of campus sports culture. Every stunt group hit clean counts from opening formation through our finale pyramid.",
        "Huge thanks to TeamHKU for the invitation and to everyone who stopped by to cheer us on, take photos, and ask about joining Winter Intake. Scroll through the full 14-photo gallery from the showcase below, and keep an eye on @hkucheerleading for clips and upcoming campus appearances."
      ],
      gallery: [
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_03.jpg", cap: "Finale pyramid heart pose at HKU Happy Park" },
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_01.jpg", cap: "Event kit & pre-show campus lineup" },
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_02.jpg", cap: "Opening formation & crowd energy" },
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_04.jpg", cap: "Coed stunt extension sequence" },
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_05.jpg", cap: "Flyer liberty hold above Happy Park" },
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_06.jpg", cap: "Multi-group stunt synchronization" },
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_07.jpg", cap: "Mid-routine transition & spotting precision" },
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_08.jpg", cap: "Full squad pyramid showcase moment" },
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_09.jpg", cap: "TeamHKU 10th Anniversary stage energy" },
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_10.jpg", cap: "Partner stunt lock-out" },
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_11.jpg", cap: "Campus crowd cheering during stunt hits" },
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_12.jpg", cap: "High-energy dance & cheer transition" },
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_13.jpg", cap: "Post-showcase group celebration" },
        { src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_14.jpg", cap: "HKU Cheer × TeamHKU 10th Anniversary memories" }
      ]
    },
    {
      id: "N2", slug: "202609-orientation-intake", date: "Sep 2026", tag: "Recruitment", readTime: "3 min read",
      img: "media/2025_pocari_sweat/pocari_2025_water_your_day_poster.jpg",
      title: "Orientation Intake & Base Recruitment Recap",
      body: "Huge turnout at RegDay & O-Day! Our next intakes run in Winter (Dec–Jan) and Summer (Apr–Jul).",
      facts: [
        { k: "Date", v: "September 2026" },
        { k: "Events", v: "HKU RegDay Booth · O-Day Taster · Fall Kickoff" },
        { k: "Partners", v: "Pocari Sweat HK · Lucozade HK" },
        { k: "Next Intake", v: "Winter (Dec–Jan) & Summer (Apr–Jul)" }
      ],
      highlights: [
        "Welcomed a packed wave of freshers, exchange students, and first-time cheer athletes across RegDay and O-Day.",
        "First-timers safely hit their first thigh stands, preps, and spotting drills within a single O-Day afternoon.",
        "Partnered with Pocari Sweat HK and Lucozade HK to keep athletes hydrated across fall sessions.",
        "Kickstarted our two-track Class (Thursday fundamentals) and Team (competition progression) season."
      ],
      paragraphs: [
        "Thank you to every fresher and returning student who visited our RegDay booth and jumped into our O-Day taster sessions! Seeing total beginners walk in nervous and walk out hitting their first clean stunts is always the best part of September.",
        "Alongside our ExCo and coaching team, we introduced our two-track structure for the 2026–27 season: Thursday Beginner Class for building clean fundamentals, spotting habits, and stunt mechanics, and Sunday Team sessions for competition routines and advanced coed progression.",
        "With fresh flyers, main bases, and back spots joining every week, our 2026–27 squad is already building toward Hong Kong Championships 2027. Missed Orientation? Winter (Dec–Jan) and Summer (Apr–Jul) intakes are open next."
      ],
      gallery: [
        { src: "media/2025_pocari_sweat/pocari_2025_water_your_day_poster.jpg", cap: "Pocari Sweat HK × HKU Cheer hydration collab" },
        { src: "media/2025_regday/regday_2025_booth.jpg", cap: "RegDay booth & society apparel display" },
        { src: "media/2025_oday/oday_2025_db_beach_full_squad.jpg", cap: "O-Day '25 Discovery Bay beach day — full squad with Red Camp & Black Camp signs" },
        { src: "media/2025_oday/oday_2025_exco_beach.jpg", cap: "O-Day beach socials & ExCo team bonding" },
        { src: "media/2025_pocari_sweat/pocari_2025_candid_break.jpg", cap: "Water break & wrist-taping between stunt sets" },
        { src: "media/2025_lucozade/lucozade_2025_karen_soc_tee.jpg", cap: "Training tee & Lucozade HK athlete feature" }
      ]
    },
    {
      id: "N3", slug: "202608-sai-kung-silver", date: "Aug 2026", tag: "Competition", readTime: "3 min read",
      img: "media/2026_sai_kung_comp/saikung_2026_double_ext_hero.jpg",
      title: "2026 Sai Kung District Cheerleading Competition — 2nd Place Silver",
      body: "Our squad teamed up with @cheerjokers at Hang Hau Sports Centre and brought home 2nd Place Silver in the Open division.",
      facts: [
        { k: "Date", v: "August 2026" },
        { k: "Venue", v: "Hang Hau Sports Centre" },
        { k: "Result", v: "2nd Place Silver 🥈 (Open Division w/ @cheerjokers)" },
        { k: "Small Group", v: "Flyers: Masami, Helen, Char · Bases: Char, Tszki, James, Stephen, Justin, Jacky" }
      ],
      highlights: [
        "Earned 2nd Place Silver 🥈 in the 2026 Sai Kung District Happy Gymnastics & Cheerleading Competition alongside @cheerjokers.",
        "Clean execution across opening pose trio, double extensions, liberty stunts, and pyramid transitions.",
        "Small-group lineup featured Masami, Helen, and Char flying with Char, Tszki, James, Stephen, Justin, and Jacky basing.",
        "Capped off an intense summer training block led by Head Coach Fishball and our coaching staff."
      ],
      paragraphs: [
        "After weeks of summer stunt drills and full-out run-throughs, HKU Cheerleading Society took the blue mat at Hang Hau Sports Centre alongside @cheerjokers — earning 2nd Place (Silver) in the 2026 Sai Kung District Happy Gymnastics & Cheerleading Competition.",
        "From our opening pose trio to double extensions, liberty holds, and pyramid transitions, every athlete left it all on the floor. Our small-group lineup — Masami, Helen, and Char flying with Char, Tszki, James, Stephen, Justin, and Jacky basing — locked in every stunt sequence under competition lights.",
        "Massive thank you to Head Coach Fishball, our coaching staff, @cheerjokers, and every teammate who pushed through summer prep to bring home another podium for HKU Cheer."
      ],
      gallery: [
        { src: "media/2026_sai_kung_comp/saikung_2026_double_ext_hero.jpg", cap: "Double extension hit on the Hang Hau competition mat" },
        { src: "media/2026_sai_kung_comp/saikung_2026_opening_pose.jpg", cap: "Opening pose formation under competition lights" },
        { src: "media/2026_sai_kung_comp/saikung_2026_pyramid_transition.jpg", cap: "Mid-routine pyramid transition & timing" },
        { src: "media/2026_sai_kung_comp/saikung_2026_lib_stunt.jpg", cap: "Liberty stunt hold during the Open routine" },
        { src: "media/2026_sai_kung_comp/saikung_2026_squad_group.jpg", cap: "Full HKU Cheer competition squad celebrating 2nd Place Silver 🥈" }
      ]
    },
    {
      id: "N4", slug: "202503-debut-competition", date: "Mar 2025", tag: "Competition", readTime: "3 min read",
      img: "media/2025_debut_comp/comp_2025_ending_pose_pyramid.jpg",
      title: "2025 Debut Competition — Two Silver Trophies on Our First Comp Mat",
      body: "HKU Cheerleading Society made its official competition debut on 22 March 2025, winning two 1st Runner-Up trophies and 4th Place.",
      facts: [
        { k: "Date", v: "22 March 2025" },
        { k: "Milestone", v: "First Official Competition Appearance" },
        { k: "Results", v: "2× 1st Runner-Up Silver 🥈🥈 + 4th Place" },
        { k: "Squad", v: "HKU Cheer Inaugural Comp Team" }
      ],
      highlights: [
        "Stepped onto an official Hong Kong cheerleading competition floor for the first time less than two years after founding.",
        "Captured two 1st Runner-Up (Silver) trophies plus 4th Place across our debut divisions.",
        "Debuted HKU Cheer's custom crimson-and-black competition uniforms and ribbon bows on the mat.",
        "Set the competitive foundation for our 2026 Hong Kong Championships Bronze and Sai Kung Silver podiums."
      ],
      paragraphs: [
        "On 22 March 2025, less than two years after our founding, HKU Cheerleading Society stepped onto the official Hong Kong competition floor for the very first time — and walked away with two 1st Runner-Up (Silver) trophies plus 4th Place.",
        "For almost everyone on the roster, it was their first time competing in coed cheerleading — turning months of late-night LCSD court bookings, conditioning, and stunt drilling into a clean, high-energy performance in our custom crimson-and-black uniforms.",
        "The debut proved what a student-built university cheer squad can accomplish with disciplined fundamentals, trust in every catch, and relentless teamwork."
      ],
      gallery: [
        { src: "media/2025_debut_comp/comp_2025_ending_pose_pyramid.jpg", cap: "Ending pyramid pose on our debut competition mat" },
        { src: "media/2025_debut_comp/comp_2025_opening_uniform_bow.jpg", cap: "Opening formation in custom HKU Cheer uniforms & comp bows" },
        { src: "media/2025_sai_kung_comp/saikung_2025_kick_full_toss.jpg", cap: "Kick-full basket toss on the competition floor" }
      ]
    },
    {
      id: "N6", slug: "202412-merrier-together", date: "Nov 2024", tag: "Showcase", readTime: "3 min read",
      img: "media/2024_merrier_together/merrier_2024_campus_double_ext_dslr.jpg",
      title: "MERRIER TOGETHER (CEDARS × Starbucks) Campus Showcase",
      body: "Live coed liberties, double extensions, Arabesques, and custom athlete posters right in the heart of HKU Centennial Campus.",
      facts: [
        { k: "Date", v: "30 November 2024" },
        { k: "Venue", v: "HKU Centennial Campus" },
        { k: "Partner", v: "HKU CEDARS × Starbucks (HKU Campus Music Tour)" },
        { k: "Squad", v: "Masami, Char, Dennis, Justin, Henri, Nigel, Jefferson & Supporters" }
      ],
      highlights: [
        "Brought live coed stunting right onto the Centennial Campus courtyard for HKU Campus Music Tour: MERRIER TOGETHER.",
        "Featured high-flying liberties, double extensions, Arabesques, and basket tosses in front of a packed campus crowd.",
        "Celebrated the showcase with custom printed athlete posters for every performer (Dennis, Justin, Masami, Henri, Char, Nigel, Jefferson)."
      ],
      paragraphs: [
        "On 30 November 2024, HKU Cheerleading Society brought live coed stunting right into the courtyard of HKU Centennial Campus for MERRIER TOGETHER (HKU Campus Music Tour, presented by CEDARS × Starbucks).",
        "From Masami's crisp liberties and Charlotte's extended Arabesque to synchronized double extensions and basket tosses, the showcase turned the afternoon campus walk into a cheering crowd.",
        "After the final pose, the squad celebrated with custom printed athlete posters and campus supporters — scroll through the full photo reel below."
      ],
      gallery: [
        { src: "media/2024_merrier_together/merrier_2024_campus_double_ext_dslr.jpg", cap: "Campus double extension — Masami & Char above the squad & supporters" },
        { src: "media/2024_merrier_together/merrier_2024_double_ext_stage.jpg", cap: "Double extension in front of the MERRIER TOGETHER stage backdrop" },
        { src: "media/2024_merrier_together/merrier_2024_masami_lib.jpg", cap: "Masami hitting a crisp Liberty on the campus mats" },
        { src: "media/portraits/charlotte_arabesque_stunt.jpg", cap: "Charlotte holding an extended Arabesque during MERRIER TOGETHER" },
        { src: "media/socials_and_events/hku_lower_uni_street_ace_kit.jpg", cap: "Squad in ACE Kit along HKU Lower University Street" },
        { src: "media/2024_merrier_together/merrier_together_2024_podium_toss.jpg", cap: "High basket toss right in the campus courtyard" },
        { src: "media/2024_merrier_together/merrier_2024_posters_landscape.jpg", cap: "Squad holding custom athlete posters (Dennis, Justin, Masami, Char, Henri, Nigel, Jefferson)" },
        { src: "media/2024_merrier_together/merrier_2024_posters_selfie.jpg", cap: "Post-show celebration selfie with custom posters" },
        { src: "media/2024_merrier_together/merrier_2024_team_huddle.jpg", cap: "Pre-show squad huddle before stepping onto the red mats" },
        { src: "media/2024_merrier_together/merrier_2024_preshow_candid.jpg", cap: "Pre-show candid energy (Masami, Henri & Char)" },
        { src: "media/2024_merrier_together/merrier_2024_supporters_dslr.jpg", cap: "Full squad & HKU supporters after the showcase" },
        { src: "media/2024_merrier_together/merrier_2024_elevator_selfie.jpg", cap: "Post-showcase elevator selfie crew" }
      ]
    },
    {
      id: "N5", slug: "202411-gin-lee-showcase", date: "Nov 2024", tag: "Showcase", readTime: "3 min read",
      img: "media/2024_commercial_radio/radio_2024_gin_lee_full.jpg",
      title: "Commercial Radio × Gin Lee Stage Showcase",
      body: "Our first-ever major live stage showcase — performing both a full group set with Gin Lee and our own small-group stunt showcase.",
      facts: [
        { k: "Date", v: "29 November 2024" },
        { k: "Partner", v: "Commercial Radio (商台 903) × Gin Lee 李幸倪" },
        { k: "Event", v: "廣東歌關注組 × Gin Lee《尋找跟我不一樣》" },
        { k: "Sets", v: "1 Full Group Show × Gin Lee + 1 Small-Group HKU Cheer Stunt Set" }
      ],
      highlights: [
        "Our first-ever major external stage production in partnership with Commercial Radio (商台 903).",
        "Delivered two distinct sets: a full-squad collaboration stage alongside Gin Lee, plus a dedicated small-group HKU Cheer coed stunt showcase.",
        "Built our live-stage blueprint for tight cue timing, stage dimensions, and brand-ready showmanship."
      ],
      paragraphs: [
        "On 29 November 2024, HKU Cheerleading Society took the stage for Commercial Radio (商台) × Gin Lee《尋找跟我不一樣》— delivering both a full-squad performance alongside Gin Lee and a dedicated small-group coed stunt showcase.",
        "Adapting high-flying coed stunts and basket tosses to a live concert stage meant dialing in every count, lighting cue, and landing mark down to the inch. Both the full-group collaboration and our standalone small-group set brought the house down.",
        "It marked our first major external stage production and laid the blueprint for how HKU Cheer partners with brands, media productions, and campus festivals across Hong Kong."
      ],
      gallery: [
        { src: "media/2024_commercial_radio/radio_2024_gin_lee_full.jpg", cap: "Full-squad stage showcase with Gin Lee (Commercial Radio 商台 903)" },
        { src: "media/2024_commercial_radio/radio_2024_stage_3flyers_led.jpg", cap: "Three-flyer stage finale in front of the Gin Lee × HKU ACE CHEER LED wall" },
        { src: "media/2024_commercial_radio/radio_2024_small_group_toss.jpg", cap: "Small-group HKU Cheer coed stunt & toss showcase" },
        { src: "media/2024_commercial_radio/radio_2024_stage_walkover.jpg", cap: "Live stage tumbling & walkover stunt sequence" },
        { src: "media/2024_commercial_radio/radio_2024_backstage_ace_sign.jpg", cap: "After-showcase full squad group photo throwing the ACE sign with Coach Fishball" },
        { src: "media/2024_commercial_radio/radio_2024_backstage_candid.jpg", cap: "Pre-show hype candid right before hitting the stage" },
        { src: "media/2024_commercial_radio/radio_2024_backstage_happy_grp.jpg", cap: "Rehearsal group pic with the squad" },
        { src: "media/2024_commercial_radio/radio_2024_prep_rehearsal_01.jpg", cap: "Pre-show rehearsal & spacing prep with Gin Lee" },
        { src: "media/2024_commercial_radio/radio_2024_prep_rehearsal_02.jpg", cap: "Stage rehearsal timing run-through" },
        { src: "media/2024_commercial_radio/radio_2024_biggroup_pyramid.jpg", cap: "Big-group official team kit photo — 3-flyer pyramid" },
        { src: "media/2024_commercial_radio/radio_2024_biggroup_double_ext.jpg", cap: "Big-group official team kit photo — coed double cupie" }
      ]
    }
  ],
  igPosts: [
    { id: "IG1", date: "Oct 2, 2026", tag: "Showcase", img: "media/2026_teamhku_10th_eim/teamhku_10th_eim_03.jpg", caption: "HKU CHEER × TeamHKU 10th Anniversary EIM Showcase at Happy Park! ❤️🖤", url: "https://www.instagram.com/hkucheerleading/" },
    { id: "IG2", date: "Sep 16, 2026", tag: "Collab", img: "training_mats.jpg", caption: "Stay hydrated on mat! Fall Thursday beginner classes officially kicked off w/ @pocarisweathk 💧", url: "https://www.instagram.com/hkucheerleading/" },
    { id: "IG3", date: "Aug 30, 2026", tag: "Competition", img: "stage_toss.jpg", caption: "Hang Hau Sports Centre Comp 🥈 w/ @cheerjokers — proud of the squad!", url: "https://www.instagram.com/hkucheerleading/" },
    { id: "IG4", date: "Mar 29, 2026", tag: "Championship", img: "ace_kit_squad.jpg", caption: "2026 Cheerleading Championship Hong Kong — 3rd Place Open Group 🥉🔥", url: "https://www.instagram.com/hkucheerleading/" },
    { id: "IG5", date: "Nov 29, 2024", tag: "Throwback", img: "gin_lee.jpg", caption: "Our first-ever stage showcase: 廣東歌關注組 × Gin Lee《尋找跟我不一樣》🎤", url: "https://www.instagram.com/hkucheerleading/" }
  ],
  historyMilestones: [
    {
      year: "2026",
      headline: "HK Championships Bronze, Sai Kung Silver & TeamHKU 10th",
      items: [
        { date: "Oct 2026", cat: "Showcases & Collabs", text: "HKU CHEER × TeamHKU 10th Anniversary EIM Showcase at Happy Park.", photos: ["media/2026_teamhku_10th_eim/teamhku_10th_eim_03.jpg", "media/2026_teamhku_10th_eim/teamhku_10th_eim_13.jpg", "media/2026_teamhku_10th_eim/teamhku_10th_eim_01.jpg", "media/2026_teamhku_10th_eim/teamhku_10th_eim_08.jpg"] },
        { date: "Sep 2026", cat: "Orientation", text: "RegDay '26 & O-Day '26 Orientation Intake — kicked off our 2-track Class & Team season.", photos: ["media/2025_regday/regday_2025_booth.jpg", "media/2025_oday/oday_2025_exco_beach.jpg"] },
        { date: "Aug 2026", cat: "Competitions", text: "2026 Sai Kung District Cheerleading Competition — 2nd Place Silver (🥈) with @cheerjokers.", photos: ["media/2026_sai_kung_comp/saikung_2026_double_ext_hero.jpg", "media/2026_sai_kung_comp/saikung_2026_lib_stunt.jpg", "media/2026_sai_kung_comp/saikung_2026_opening_pose.jpg", "media/2026_sai_kung_comp/saikung_2026_squad_group.jpg"] },
        { date: "Mar 2026", cat: "Competitions", text: "2026 HK Cheerleading Championships — 3rd Place Bronze (🥉) Big Group." },
        { date: "Feb 2026", cat: "Camps & Trainings", text: "PHAB Comp-Prep Training Camp — full-out routine camp before HK Championships.", photos: ["media/2026_phab_camp/phab_2026_comp_prep_camp.jpg"] }
      ]
    },
    {
      year: "2025",
      headline: "Debut Championship Silvers, Sai Kung Comp & Class of 2025",
      items: [
        { date: "Nov 2025", cat: "Socials", text: "Superpass Dinner and pre-exam squad socials." },
        { date: "Oct 2025", cat: "Socials", text: "Halloween Night Stunting & Costume Social — outdoor toe-touch baskets and costume stunts.", photos: ["media/socials_and_events/halloween_2025_horizontal_stunt.jpg", "media/socials_and_events/halloween_2025_toetouch_basket.jpg", "media/socials_and_events/halloween_2025_costume_circle.jpg"] },
        { date: "Aug – Sep 2025", cat: "Orientation", text: "RegDay '25, Non-Local Club Fair, O-Day '25 Discovery Bay Beach Day & Season 25–26 First Training.", photos: ["media/2025_oday/oday_2025_db_beach_full_squad.jpg", "media/2025_regday/regday_2025_live_stunt_lib.jpg", "media/2025_regday/regday_2025_exco_booklets.jpg", "media/2025_summer_training/season_2526_first_training_group.jpg"] },
        { date: "Aug 2025", cat: "Competitions", text: "2025 Sai Kung District Cheerleading Competition — 4th Place (🏆).", photos: ["media/2025_sai_kung_comp/saikung_2025_trophy_squad.jpg", "media/2025_sai_kung_comp/saikung_2025_kick_full_toss.jpg", "media/2025_sai_kung_comp/saikung_2025_liberty_stunt.jpg"] },
        { date: "Jul 2025", cat: "Socials", text: "Summer Junk Party — Joint HKU–HKUST Boat Party.", photos: ["media/socials_and_events/boat_party_2025_group.jpg"] },
        { date: "Jun – Aug 2025", cat: "Showcases & Collabs", text: "Pocari Sweat HK, Lucozade HK & Oronine H Ointment brand partnerships.", photos: ["media/2025_pocari_sweat/pocari_2025_water_your_day_poster.jpg", "media/2025_lucozade/lucozade_2025_full_squad.jpg", "media/2025_lucozade/lucozade_2025_coed_shoulder_sit.jpg", "media/2025_oday_sponsors/oronine_2025_sponsor_mat.jpg"] },
        { date: "Jun 2025", cat: "Milestones", text: "First graduating class — HKU Cheer Class of 2025." },
        { date: "Mar 2025", cat: "Competitions", text: "2025 HK Cheerleading Championships (Debut) — 2nd Place Silver (🥈 Big Group) & 2nd Place Silver (🥈 Small Group).", photos: ["media/2025_debut_comp/comp_2025_team_lowres.jpg", "media/2025_debut_comp/comp_2025_outdoor_ending_pyramid.jpg", "media/2025_debut_comp/comp_2025_coaches_trophies.jpg", "media/2025_debut_comp/comp_2025_medals_teammates.png"] },
        { date: "Feb 2025", cat: "Showcases & Collabs", text: "2025新春籃球賀歲盃 live halftime cheer showcase & post-show squad celebration (慶功).", photos: ["media/socials_and_events/outdoor_court_ace_kit_fishball.jpg", "media/socials_and_events/bball_2025_boys_tank_henri.png", "media/socials_and_events/squad_hotpot_social_selfie.jpg"] }
      ]
    },
    {
      year: "2024",
      headline: "Guangzhou Camp, Commercial Radio × Gin Lee & Merrier Together",
      items: [
        { date: "Dec 2024", cat: "Socials", text: "Christmas Party & Winter BBQ Social — celebrating the semester together (we aim for monthly socials all season).", photos: ["media/socials_and_events/christmas_party_room_selfie.jpg", "media/socials_and_events/night_camp_human_stack.jpg"] },
        { date: "Nov 2024", cat: "Showcases & Collabs", text: "Merrier Together (CEDARS × Starbucks) campus showcase at HKU Centennial Campus.", photos: ["media/2024_merrier_together/merrier_2024_campus_double_ext_dslr.jpg", "media/2024_merrier_together/merrier_2024_double_ext_stage.jpg", "media/socials_and_events/hku_lower_uni_street_ace_kit.jpg", "media/2024_merrier_together/merrier_2024_posters_landscape.jpg"] },
        { date: "Nov 2024", cat: "Showcases & Collabs", text: "Commercial Radio (商台) × Gin Lee《尋找跟我不一樣》— full group show × Gin Lee + small-group HKU Cheer stunt showcase.", photos: ["media/2024_commercial_radio/radio_2024_gin_lee_full.jpg", "media/2024_commercial_radio/radio_2024_stage_3flyers_led.jpg", "media/2024_commercial_radio/radio_2024_small_group_toss.jpg", "media/2024_commercial_radio/radio_2024_backstage_ace_sign.jpg"] },
        { date: "Oct 2024", cat: "Socials", text: "Halloween Costume Practice & Social — themed stunt pyramid and snacks night.", photos: ["media/socials_and_events/halloween_practice_pyramid.jpg", "media/socials_and_events/halloween_2024_spiderman_stunt.jpg", "media/socials_and_events/halloween_practice_snacks_selfie.jpg"] },
        { date: "Sep 2024", cat: "Camps & Trainings", text: "Guangzhou Summer Overseas Training Camp at Guangzhou Sport University with @legos_cheer.", photos: ["media/2024_gz_camp/gz_2024_camp_group.jpg", "media/2024_gz_camp/gz_2024_camp_room_mirror.jpg"] },
        { date: "Sep 2024", cat: "Showcases & Collabs", text: "Havaianas & s/ash 5G brand collaborations." },
        { date: "Aug 2024", cat: "Orientation", text: "RegDay '24 & O-Day '24 at Discovery Bay." },
        { date: "Jun 2024", cat: "Milestones", text: "AGM 2023–24 handover to our 2nd Executive Committee." }
      ]
    },
    {
      year: "2023",
      headline: "Founding & Official Recognition",
      items: [
        { date: "Sep 7, 2023", cat: "Milestones", text: "Official Society Recognition at The University of Hong Kong." },
        { date: "May 2023", cat: "Camps & Trainings", text: "First-ever trial practices and founding squad stunt sessions." },
        { date: "Apr 2023", cat: "Milestones", text: "Founded HKU Cheerleading Society (港大競技啦啦隊學會) and launched @hkucheerleading." }
      ]
    }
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
    { rank: "🥈", name: "Chris Wong", group: "Team", sessions: 14, streak: "5-session streak 🔥" },
    { rank: "🥉", name: "Liu Long Kiu", group: "Team", sessions: 13, streak: "4-session streak" }
  ],
  attendanceBoardClass: [
    { rank: "🥇", name: "Alex Chan", group: "Class", sessions: 14, streak: "6-session streak 🔥" },
    { rank: "🥈", name: "Jamie Lam", group: "Class", sessions: 12, streak: "4-session streak 🔥" },
    { rank: "🥉", name: "Morgan Ho", group: "Class", sessions: 9, streak: "3-session streak" }
  ],
  mediaLibrary: [
    { id: "hero-intro-6s", event: "2025 Debut Competition Promo", date: "Mar 2025", consentVerified: true, folder: "media/2026_hk_champs", score: 9.0, tier: "A · Home Hero Intro Video", bestFor: ["Home Hero Intro", "Partners Pitch", "IG Promo"], title: "HKU Cheer 6s Competition Stunt & Pyramid Intro Reel (2025 Comp)", type: "video", category: "competition", visibility: "public", year: 2025, src: "media/2026_hk_champs/hkucheer_hero_intro_6s.mp4", poster: "hero.jpg", storage: "pages", placements: ["home_hero"], tags: ["2025 Comp", "Pyramid", "Hero Video"], placeholder: false },
    { id: "teamhku-eim-03", event: "TeamHKU 10th Anniversary EIM", date: "Oct 2026", consentVerified: true, folder: "media/2026_teamhku_10th_eim", score: 10.0, tier: "A · Showcase Cover / Partners", bestFor: ["News Cover", "Partners", "History 2026"], title: "TeamHKU 10th Anniversary EIM — Full Pyramid Heart Pose", type: "photo", category: "showcase", visibility: "public", year: 2026, src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_03.jpg", storage: "pages", placements: ["news_ig", "partners", "history:2026"], tags: ["TeamHKU", "EIM 10th", "Showcase", "Pyramid"], placeholder: false },
    { id: "teamhku-eim-01", event: "TeamHKU 10th Anniversary EIM", date: "Oct 2026", consentVerified: true, folder: "media/2026_teamhku_10th_eim", score: 9.5, tier: "A · Store Skirt + Showcase", bestFor: ["Store Event Skirt", "History 2026"], title: "TeamHKU 10th Anniversary EIM — Lib Stunt (Event Skirt)", type: "photo", category: "showcase", visibility: "public", year: 2026, src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_01.jpg", storage: "pages", placements: ["store", "history:2026"], tags: ["TeamHKU", "EIM 10th", "Event Skirt"], placeholder: false },
    { id: "teamhku-eim-13", event: "TeamHKU 10th Anniversary EIM", date: "Oct 2026", consentVerified: true, folder: "media/2026_teamhku_10th_eim", score: 9.5, tier: "A · Showcase Pyramid", bestFor: ["History 2026", "IG Promo"], title: "TeamHKU 10th Anniversary EIM — Vertical Comp Uniform Pyramid", type: "photo", category: "showcase", visibility: "public", year: 2026, src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_13.jpg", storage: "pages", placements: ["history:2026"], tags: ["TeamHKU", "EIM 10th", "Uniform"], placeholder: false },
    { id: "teamhku-eim-08", event: "TeamHKU 10th Anniversary EIM", date: "Oct 2026", consentVerified: true, folder: "media/2026_teamhku_10th_eim", score: 9.0, tier: "A · Showcase Floor Formation", bestFor: ["History 2026"], title: "TeamHKU 10th Anniversary EIM — Opening Floor Pose", type: "photo", category: "showcase", visibility: "public", year: 2026, src: "media/2026_teamhku_10th_eim/teamhku_10th_eim_08.jpg", storage: "pages", placements: ["history:2026"], tags: ["TeamHKU", "EIM 10th", "Showcase"], placeholder: false },
    { id: "saikung-2026-hero", event: "2026 Sai Kung Comp 🥈", date: "Aug 2026", consentVerified: true, folder: "media/2026_sai_kung_comp", score: 9.5, tier: "A · Home Hero", bestFor: ["Home Hero", "Comp Cover", "Partners"], title: "2026 Sai Kung Comp 🥈 — Double Extension Hero", type: "photo", category: "competition", visibility: "public", year: 2026, src: "media/2026_sai_kung_comp/saikung_2026_double_ext_hero.jpg", storage: "pages", placements: ["home_hero", "history:2026"], tags: ["Sai Kung 2026", "Hero", "Pro DSLR"], placeholder: false },
    { id: "saikung-2026-lib", event: "2026 Sai Kung Comp 🥈", date: "Aug 2026", consentVerified: true, folder: "media/2026_sai_kung_comp", score: 9.8, tier: "A · Comp Cover (HQ Edited ✓)", bestFor: ["News", "History 2026", "IG Promo"], athletes: "Flyers: Masami, Helen, Char · Bases: Char, Tszki, James, Stephen, Justin, Jacky", title: "2026 Sai Kung Comp 🥈 — High-V Lib Stunt", type: "photo", category: "competition", visibility: "public", year: 2026, src: "media/2026_sai_kung_comp/saikung_2026_lib_stunt.jpg", storage: "pages", placements: ["news_ig", "history:2026"], tags: ["Sai Kung 2026", "Silver", "HQ Edited ✓"], placeholder: false },
    { id: "saikung-2026-opening", event: "2026 Sai Kung Comp 🥈", date: "Aug 2026", consentVerified: true, folder: "media/2026_sai_kung_comp", score: 9.0, tier: "A · Comp Squad / IG", bestFor: ["History 2026", "IG Promo"], athletes: "Flyers: Masami, Helen, Char", title: "2026 Sai Kung Comp 🥈 — Opening Pose Trio", type: "photo", category: "competition", visibility: "public", year: 2026, src: "media/2026_sai_kung_comp/saikung_2026_opening_pose.jpg", storage: "pages", placements: ["history:2026"], tags: ["Sai Kung 2026", "Flyers"], placeholder: false },
    { id: "saikung-2026-squad", event: "2026 Sai Kung Comp 🥈", date: "Aug 2026", consentVerified: true, folder: "media/2026_sai_kung_comp", score: 9.0, tier: "A · Our Team / Comp Squad", bestFor: ["Our Team", "History 2026"], athletes: "Masami, Helen, Char, Tszki, James, Stephen, Justin, Jacky & Squad", title: "2026 Sai Kung Comp 🥈 — Full Squad Group", type: "photo", category: "competition", visibility: "public", year: 2026, src: "media/2026_sai_kung_comp/saikung_2026_squad_group.jpg", storage: "pages", placements: ["team", "history:2026"], tags: ["Sai Kung 2026", "Squad"], placeholder: false },
    { id: "saikung-2026-pyramid", event: "2026 Sai Kung Comp 🥈", date: "Aug 2026", consentVerified: true, folder: "media/2026_sai_kung_comp", score: 7.5, tier: "B · Recap Scroll", bestFor: ["Event Recap Scroll"], title: "2026 Sai Kung Comp 🥈 — Pyramid Transition", type: "photo", category: "competition", visibility: "public", year: 2026, src: "media/2026_sai_kung_comp/saikung_2026_pyramid_transition.jpg", storage: "pages", placements: ["history:2026"], tags: ["Sai Kung 2026", "Pyramid"], placeholder: false },
    { id: "saikung-2025-kick-full", event: "2025 Sai Kung Comp", date: "2025", consentVerified: true, folder: "media/2025_sai_kung_comp", score: 9.5, tier: "A · Hero / Action", bestFor: ["Home Checker", "Home Action", "History 2025"], title: "2025 Sai Kung — Kick Full Basket Toss", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/2025_sai_kung_comp/saikung_2025_kick_full_toss.jpg", storage: "pages", placements: ["home_checker", "home_action", "history:2025"], tags: ["Sai Kung 2025", "Kick Full", "Pro DSLR"], placeholder: false },
    { id: "comp-2025-ending-pyramid", event: "2025 Debut Competition", date: "Mar 2025", consentVerified: true, folder: "media/2025_debut_comp", score: 8.5, tier: "B · Needs High-Res Re-Upload", lowResFlag: true, bestFor: ["History 2025", "Partners"], title: "2025 Debut Competition — Ending Pose Pyramid (Needs HD)", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/2025_debut_comp/comp_2025_ending_pose_pyramid.jpg", storage: "pages", placements: ["home_checker", "partners", "history:2025"], tags: ["2025 Comp", "Ending Pose", "Medals", "Low-Res Flag"], placeholder: false },
    { id: "comp-2025-opening-bow", event: "2025 Debut Competition", date: "Mar 2025", consentVerified: true, folder: "media/2025_debut_comp", score: 7.5, tier: "B · Store Uniform/Bow", bestFor: ["Store Uniform", "History 2025"], title: "2025 Debut Competition Opening — Uniform & Bow", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/2025_debut_comp/comp_2025_opening_uniform_bow.jpg", storage: "pages", placements: ["store"], tags: ["2025 Comp", "Uniform", "Bow"], placeholder: false },
    { id: "comp-2025-team-hd", event: "2025 Debut Competition", date: "Mar 2025", consentVerified: true, folder: "media/2025_debut_comp", score: 9.6, tier: "A · Prize Giving Squad (HD ✓)", bestFor: ["History 2025", "Partners"], title: "2025 Debut Competition — 2nd Place Prize Giving w/ CFHK (HD)", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/2025_debut_comp/comp_2025_team_lowres.jpg", storage: "pages", placements: ["history:2025"], tags: ["2025 Comp", "CFHK", "Prize Giving", "HD ✓"], placeholder: false },
    { id: "radio-2024-gin-lee", event: "Commercial Radio × Gin Lee", date: "Nov 2024", consentVerified: true, folder: "media/2024_commercial_radio", score: 9.5, tier: "A · Partners Featured (HD ✓)", bestFor: ["Partners", "History 2024"], title: "Commercial Radio × Gin Lee — Full Group Showcase", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/2024_commercial_radio/radio_2024_gin_lee_full.jpg", storage: "pages", placements: ["partners", "history:2024"], tags: ["Gin Lee", "Commercial Radio", "Showcase", "HD ✓"], placeholder: false },
    { id: "radio-2024-small-group", event: "Commercial Radio (商台) Showcase", date: "Nov 2024", consentVerified: true, folder: "media/2024_commercial_radio", score: 9.0, tier: "A · Partners / Home Action", bestFor: ["Partners", "Home Action", "History 2024"], title: "Commercial Radio (商台) — Small Group Stage Toss", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/2024_commercial_radio/radio_2024_small_group_toss.jpg", storage: "pages", placements: ["partners", "home_action", "history:2024"], tags: ["Commercial Radio", "Small Group", "Showcase"], placeholder: false },
    { id: "radio-2024-team-hd", event: "Commercial Radio × Gin Lee", date: "Nov 2024", consentVerified: true, folder: "media/2024_commercial_radio", score: 9.2, tier: "A · Full Squad Kit (HD ✓)", bestFor: ["History 2024", "Team"], title: "Commercial Radio / Gin Lee Full Squad Photo (HD)", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/2024_commercial_radio/radio_2024_team_lowres.jpg", storage: "pages", placements: ["history:2024"], tags: ["Gin Lee", "Full Squad", "HD ✓"], placeholder: false },
    { id: "merrier-together-2024", event: "MERRIER TOGETHER (CEDARS × Starbucks)", date: "Nov 2024", consentVerified: true, folder: "media/2024_merrier_together", score: 9.0, tier: "A · Partners / Home Action", bestFor: ["Partners", "Home Action", "History 2024"], title: "MERRIER TOGETHER (CEDARS × Starbucks) — Podium Toss", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/2024_merrier_together/merrier_together_2024_podium_toss.jpg", storage: "pages", placements: ["partners", "home_action", "history:2024"], tags: ["MERRIER TOGETHER", "CEDARS", "Starbucks"], placeholder: false },
    { id: "regday-2025-booth", event: "2025 RegDay Booth", date: "Aug 2025", consentVerified: true, folder: "media/2025_regday", score: 9.0, tier: "A · Recruitment / News", bestFor: ["Home Class Card", "News", "Join"], title: "2025 RegDay Booth — Trophies, Kits & Recruitment", type: "photo", category: "social", visibility: "public", year: 2025, src: "media/2025_regday/regday_2025_booth.jpg", storage: "pages", placements: ["home_checker", "news_ig"], tags: ["RegDay 2025", "Recruitment"], placeholder: false },
    { id: "oday-2025-exco-beach", event: "2025 O-Day (Discovery Bay)", date: "Aug 2025", consentVerified: true, folder: "media/2025_oday", score: 7.5, tier: "B · Socials / Vibes", bestFor: ["Home Socials", "History 2025"], title: "2025 O-Day ExCo — Discovery Bay Beach", type: "photo", category: "social", visibility: "public", year: 2025, src: "media/2025_oday/oday_2025_exco_beach.jpg", storage: "pages", placements: ["home_action", "history:2025"], tags: ["O-Day 2025", "ExCo", "Social"], placeholder: false },
    { id: "oday-2025-db-beach-full", event: "2025 O-Day (Discovery Bay)", date: "Aug 2025", consentVerified: true, folder: "media/2025_oday", score: 9.5, tier: "A · Orientation & Squad Culture", bestFor: ["History 2025", "News", "Sells Squad Culture"], title: "2025 O-Day Full Squad — Discovery Bay Beach (Red Camp & Black Camp)", type: "photo", category: "social", visibility: "public", year: 2025, src: "media/2025_oday/oday_2025_db_beach_full_squad.jpg", storage: "pages", placements: ["history:2025", "news"], tags: ["O-Day 2025", "Discovery Bay", "Orientation", "Red Camp", "Black Camp", "Sells Squad Culture"], placeholder: false },
    { id: "pocari-2025-poster", event: "2025 O-Day × Pocari Sweat", date: "Aug 2025", consentVerified: true, folder: "media/2025_pocari_sweat", score: 9.5, tier: "A · Partners / Sponsor Pitch", bestFor: ["Partners Page", "Sponsor Pitch", "IG Promo"], title: "Pocari Sweat × HKU Cheer (2025 O-Day) — 'WATER YOUR DAY'", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_pocari_sweat/pocari_2025_water_your_day_poster.jpg", storage: "pages", placements: ["partners"], tags: ["Pocari Sweat", "O-Day 2025", "Sponsor"], placeholder: false },
    { id: "pocari-2025-solo", event: "2025 O-Day × Pocari Sweat", date: "Aug 2025", consentVerified: true, folder: "media/2025_pocari_sweat", score: 9.0, tier: "A · Sponsor Pitch / IG", bestFor: ["Partners Carousel", "IG Promo"], title: "Pocari Sweat × HKU Cheer (2025 O-Day) — Solo Editorial", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_pocari_sweat/pocari_2025_solo_athlete_poster.jpg", storage: "pages", placements: ["partners"], tags: ["Pocari Sweat", "Editorial"], placeholder: false },
    { id: "pocari-2025-candid", event: "2025 O-Day × Pocari Sweat", date: "Aug 2025", consentVerified: true, folder: "media/2025_pocari_sweat", score: 6.5, tier: "B · Recap Scroll Only", bestFor: ["Event Recap Scroll"], title: "Pocari Sweat × HKU Cheer — Candid Break Huddle", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_pocari_sweat/pocari_2025_candid_break.jpg", storage: "pages", placements: ["recap"], tags: ["Pocari Sweat", "Candid"], placeholder: false },
    { id: "lucozade-2025-char", event: "2025 Lucozade HK Collab", date: "Jun 2025", consentVerified: true, folder: "media/2025_lucozade", score: 9.0, tier: "A · Sponsor + Store Kit", bestFor: ["Partners (Lucozade)", "Store Shorts/Tank"], athletes: "Char", title: "Lucozade HK Collab — Char (Crop & Cheer Shorts)", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_lucozade/lucozade_2025_char_crop_shorts.jpg", storage: "pages", placements: ["partners", "store"], tags: ["Lucozade", "Sponsor", "Char"], placeholder: false },
    { id: "lucozade-2025-karen", event: "2025 Lucozade HK Collab", date: "Jun 2025", consentVerified: true, folder: "media/2025_lucozade", score: 8.5, tier: "A · Sponsor + Store Tee", bestFor: ["Partners (Lucozade)", "Store Soc Tee"], athletes: "Karen", title: "Lucozade HK Collab — Karen (Society T-Shirt)", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_lucozade/lucozade_2025_karen_soc_tee.jpg", storage: "pages", placements: ["partners", "store"], tags: ["Lucozade", "Sponsor", "Karen"], placeholder: false },
    { id: "lucozade-2025-arthur-james", event: "2025 Lucozade HK Collab", date: "Jun 2025", consentVerified: true, folder: "media/2025_lucozade", score: 8.5, tier: "A · Sponsor + Store Tank", bestFor: ["Partners (Lucozade)", "Store Tank"], athletes: "Arthur, James", title: "Lucozade HK Collab — Arthur & James (Boys Tank)", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_lucozade/lucozade_2025_arthur_james_tank.jpg", storage: "pages", placements: ["partners", "store"], tags: ["Lucozade", "Sponsor", "Arthur", "James"], placeholder: false },
    { id: "gen0-2024-archive", event: "2024 Gen 0 Training", date: "2024", consentVerified: true, folder: "media/2024_gen0_archive", score: 6.5, tier: "C · History Archive Only (Do Not Feature)", bestFor: ["History Search Archive Only"], title: "2024 Gen 0 Training — Mats Stretching (Archive)", type: "photo", category: "archive", visibility: "public", year: 2024, src: "media/2024_gen0_archive/gen0_2024_training_archive.jpg", storage: "pages", placements: ["history_archive"], tags: ["Gen 0", "2024", "Archive"], placeholder: false },
    { id: "radio-2024-3flyers", event: "Commercial Radio × Gin Lee", date: "Nov 2024", consentVerified: true, folder: "media/2024_commercial_radio", score: 9.8, tier: "A · Showcase Hero", bestFor: ["Partners", "News", "Sells Flyers & Bases"], title: "Commercial Radio × Gin Lee — 3-Flyer LED Stage Finale", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/2024_commercial_radio/radio_2024_stage_3flyers_led.jpg", storage: "pages", placements: ["news", "history:2024"], tags: ["Gin Lee", "3-Flyer Extension", "Sells Flyers", "Sells Bases"], placeholder: false },
    { id: "radio-2024-ace-sign", event: "Commercial Radio × Gin Lee", date: "Nov 2024", consentVerified: true, folder: "media/2024_commercial_radio", score: 9.4, tier: "A · After-Showcase Group Photo", bestFor: ["News", "Sells Squad Culture"], athletes: "Coach Fishball & Full Gin Lee Squad", title: "Commercial Radio × Gin Lee — After-Showcase Group Photo (ACE Sign)", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/2024_commercial_radio/radio_2024_backstage_ace_sign.jpg", storage: "pages", placements: ["news", "history:2024"], tags: ["Gin Lee", "After-Showcase", "Coach Fishball", "Sells Squad Culture"], placeholder: false },
    { id: "radio-2024-rehearsal-grp", event: "Commercial Radio × Gin Lee", date: "Nov 2024", consentVerified: true, folder: "media/2024_commercial_radio", score: 8.8, tier: "A · Rehearsal Squad Culture", bestFor: ["News", "Sells Squad Culture"], title: "Commercial Radio × Gin Lee — Rehearsal Group Pic", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/2024_commercial_radio/radio_2024_backstage_happy_grp.jpg", storage: "pages", placements: ["news"], tags: ["Gin Lee", "Rehearsal", "Sells Squad Culture"], placeholder: false },
    { id: "radio-2024-biggroup-ext", event: "Gin Lee Big-Group Team Shoot", date: "Nov 2024", consentVerified: true, folder: "media/2024_commercial_radio", score: 9.6, tier: "A · Sells Boys / Coed Bases", bestFor: ["Join", "Boys Recruitment", "IG Promo"], athletes: "Masami, Char, Dennis, Justin, Henri", title: "Gin Lee Big-Group Shoot — Coed Double Cupie (Bicep Flex)", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/2024_commercial_radio/radio_2024_biggroup_double_ext.jpg", storage: "pages", placements: ["news", "join"], tags: ["Double Cupie", "Sells Boys / Coed Bases", "Sells Flyers", "Masami", "Char", "Dennis", "Justin", "Henri"], placeholder: false },
    { id: "radio-2024-biggroup-pyr", event: "Gin Lee Big-Group Team Shoot", date: "Nov 2024", consentVerified: true, folder: "media/2024_commercial_radio", score: 9.4, tier: "A · Full Squad Pyramid", bestFor: ["Team", "News", "Sells Squad Culture"], title: "Gin Lee Big-Group Shoot — 3-Flyer Pyramid", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/2024_commercial_radio/radio_2024_biggroup_pyramid.jpg", storage: "pages", placements: ["news"], tags: ["Pyramid", "Sells Flyers", "Sells Squad Culture"], placeholder: false },
    { id: "merrier-2024-dslr-ext", event: "MERRIER TOGETHER (CEDARS × Starbucks)", date: "Nov 2024", consentVerified: true, folder: "media/2024_merrier_together", score: 9.8, tier: "A · News Cover / Campus Hero", bestFor: ["News Cover", "History 2024", "Sells Squad Culture"], athletes: "Masami, Char, Dennis, Justin, Henri & Supporters", title: "MERRIER TOGETHER — Campus Double Extension w/ Supporters", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/2024_merrier_together/merrier_2024_campus_double_ext_dslr.jpg", storage: "pages", placements: ["news", "history:2024"], tags: ["MERRIER TOGETHER", "Double Extension", "Sells Flyers", "Sells Boys / Coed Bases", "Sells Squad Culture"], placeholder: false },
    { id: "train-2025-shoes-mat", event: "2025 Summer Training", date: "Aug 2025", consentVerified: true, folder: "media/2025_summer_training", score: 9.6, tier: "A · Store Product Shot (Basic Cheer Shoes)", bestFor: ["Store Basic Cheer Shoes", "IG Aesthetic"], title: "Basic Cheer Shoes on Mat (Red & Black Laces)", type: "photo", category: "training", visibility: "public", year: 2025, src: "media/2025_summer_training/train_2025_cheer_shoes_mat.jpg", storage: "pages", placements: ["store"], tags: ["Store Product Shot", "Cheer Shoes", "Training"], placeholder: false },
    { id: "train-2025-shoe-grip", event: "2025 Summer Training", date: "Aug 2025", consentVerified: true, folder: "media/2025_summer_training", score: 9.5, tier: "A · Store + Sells Bases", bestFor: ["Store Basic Cheer Shoes", "Sells Bases"], title: "Extension Grip Close-Up (Base Hands & Cheer Shoes)", type: "photo", category: "training", visibility: "public", year: 2025, src: "media/2025_summer_training/train_2025_shoe_grip_closeup.jpg", storage: "pages", placements: ["store"], tags: ["Extension Grip", "Sells Bases", "Store Product Shot"], placeholder: false },
    { id: "train-2025-girl-base-1", event: "2025 Summer Training", date: "Aug 2025", consentVerified: true, folder: "media/2025_summer_training", score: 9.2, tier: "A · Sells Girl Bases", bestFor: ["Join", "Girl Base Recruitment", "IG Promo"], title: "Girl Base Load-In & Stunt Focus", type: "photo", category: "training", visibility: "public", year: 2025, src: "media/2025_summer_training/train_2025_girl_base_loadin.jpg", storage: "pages", placements: ["join"], tags: ["Load-In", "Sells Girl Bases", "Training"], placeholder: false },
    { id: "train-2025-girl-base-2", event: "2025 Summer Training", date: "Aug 2025", consentVerified: true, folder: "media/2025_summer_training", score: 9.4, tier: "A · Sells Girl Bases", bestFor: ["Join", "Girl Base Recruitment", "IG Promo"], title: "Girl Base Stunt Showcase (Training)", type: "photo", category: "training", visibility: "public", year: 2025, src: "media/2025_summer_training/train_2025_girl_base_showcase.jpg", storage: "pages", placements: ["join"], tags: ["Girl Base Stunt", "Sells Girl Bases", "Training"], placeholder: false },
    { id: "train-2025-coed-above", event: "2025 Summer Training", date: "Aug 2025", consentVerified: true, folder: "media/2025_summer_training", score: 9.2, tier: "A · Sells Boys / Coed Bases", bestFor: ["Join", "Boys Recruitment"], title: "Coed Stunt Grip From Above", type: "photo", category: "training", visibility: "public", year: 2025, src: "media/2025_summer_training/train_2025_coed_grip_above.jpg", storage: "pages", placements: ["join"], tags: ["Coed Extension", "Sells Boys / Coed Bases", "Training"], placeholder: false },
    { id: "train-2025-flyer-pov", event: "2025 Summer Training", date: "Aug 2025", consentVerified: true, folder: "media/2025_summer_training", score: 9.5, tier: "A · Sells Flyers & Squad Culture", bestFor: ["IG Promo", "Sells Flyers", "Sells Squad Culture"], title: "Flyer POV Looking Down at Full Squad Circle", type: "photo", category: "training", visibility: "public", year: 2025, src: "media/2025_summer_training/train_2025_flyer_pov_circle.jpg", storage: "pages", placements: ["join"], tags: ["Flyer POV", "Sells Flyers", "Sells Squad Culture", "Training"], placeholder: false },
    { id: "train-2025-handstands", event: "2025 Summer Training", date: "Aug 2025", consentVerified: true, folder: "media/2025_summer_training", score: 9.3, tier: "A · Sells Class / Fundamentals", bestFor: ["Join", "Class Promo"], title: "7-Athlete Synchronized Wall Handstands", type: "photo", category: "training", visibility: "public", year: 2025, src: "media/2025_summer_training/train_2025_wall_handstands.jpg", storage: "pages", placements: ["join"], tags: ["Wall Handstands", "Conditioning", "Sells Class / Fundamentals"], placeholder: false },
    { id: "phab-2026-camp", event: "Feb 2026 PHAB Comp-Prep Camp", date: "Feb 2026", consentVerified: true, folder: "media/2026_phab_camp", score: 9.4, tier: "A · History & Squad Culture", bestFor: ["History 2026", "Sells Squad Culture"], athletes: "Coach Fishball & 2026 Comp-Prep Squad", title: "Feb 2026 PHAB Comp-Prep Camp — Full Squad Group", type: "photo", category: "training", visibility: "public", year: 2026, src: "media/2026_phab_camp/phab_2026_comp_prep_camp.jpg", storage: "pages", placements: ["history:2026"], tags: ["PHAB Camp", "Comp Prep", "Coach Fishball", "Sells Squad Culture"], placeholder: false },
    { id: "oday25-sponsor-gatsby", event: "2025 O-Day Sponsors", date: "Aug 2025", consentVerified: true, folder: "media/2025_oday_sponsors", score: 9.6, tier: "A · Partners Product Sampling Proof", bestFor: ["Partners", "Sponsor Pitch"], title: "GATSBY Facial Wipes × HKU Cheer (Live Stunts in Background)", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_oday_sponsors/IMG_6153.JPG", storage: "pages", placements: ["partners"], tags: ["GATSBY", "O-Day 2025", "Product Sampling", "Sponsor Proof"], placeholder: false },
    { id: "oday25-sponsor-lactacyd-circle", event: "2025 O-Day Sponsors", date: "Aug 2025", consentVerified: true, folder: "media/2025_oday_sponsors", score: 9.3, tier: "A · Partners Product Sampling Proof", bestFor: ["Partners", "Sponsor Pitch"], title: "Lactacyd × HKU Cheer (O-Day '25 Circle Shot)", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_oday_sponsors/IMG_6144.JPG", storage: "pages", placements: ["partners"], tags: ["Lactacyd", "O-Day 2025", "Product Sampling", "Sponsor Proof"], placeholder: false },
    { id: "oday25-sponsor-lactacyd-grp", event: "2025 O-Day Sponsors", date: "Aug 2025", consentVerified: true, folder: "media/2025_oday_sponsors", score: 9.0, tier: "A · Partners Product Sampling Proof", bestFor: ["Partners", "Sponsor Pitch"], title: "Lactacyd × HKU Cheer (Squad Group)", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_oday_sponsors/IMG_6087.JPG", storage: "pages", placements: ["partners"], tags: ["Lactacyd", "O-Day 2025", "Product Sampling"], placeholder: false },
    { id: "oday25-sponsor-biore", event: "2025 O-Day Sponsors", date: "Aug 2025", consentVerified: true, folder: "media/2025_oday_sponsors", score: 9.2, tier: "A · Partners Product Sampling Proof", bestFor: ["Partners", "Sponsor Pitch"], title: "Bioré × HKU Cheer (Girls Squad Sampling)", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_oday_sponsors/IMG_6127.JPG", storage: "pages", placements: ["partners"], tags: ["Bioré", "O-Day 2025", "Product Sampling"], placeholder: false },
    { id: "oday25-sponsor-mensbiore", event: "2025 O-Day Sponsors", date: "Aug 2025", consentVerified: true, folder: "media/2025_oday_sponsors", score: 9.2, tier: "A · Partners Product Sampling Proof", bestFor: ["Partners", "Sponsor Pitch"], title: "Men's Bioré × HKU Cheer (Boys Squad Sampling)", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_oday_sponsors/IMG_6122.JPG", storage: "pages", placements: ["partners"], tags: ["Men's Bioré", "O-Day 2025", "Product Sampling", "Sells Boys / Coed Bases"], placeholder: false },
    { id: "wis-hand-to-hand", event: "West Island School (WIS) — Summer 2026 Training (25–26)", date: "Summer 2026", consentVerified: true, folder: "media/wis_training", score: 9.6, tier: "A · WIS Training & Store Kit Back View", bestFor: ["Join", "Sells Boys / Coed Bases", "Store Tee & Shorts"], title: "West Island School (25–26) — Coed Hand-to-Hand Inversion Stunt", type: "photo", category: "training", visibility: "public", year: 2026, src: "media/wis_training/wis_hand_to_hand_stunt.jpg", storage: "pages", placements: ["join", "store"], tags: ["West Island School (WIS)", "Season 2025–26", "Summer 2026 Training", "Hand-to-Hand", "Sells Boys / Coed Bases", "Training Tee", "Training Shorts"], placeholder: false },
    { id: "wis-coed-inversion", event: "West Island School (WIS) — Summer 2026 Training (25–26)", date: "Summer 2026", consentVerified: true, folder: "media/wis_training", score: 9.4, tier: "A · WIS Training & Safety Spotting", bestFor: ["Join", "Sells Squad Culture", "Store Tee & Shorts"], title: "West Island School (25–26) — Multi-Spotter Inversion Stunt Drill", type: "photo", category: "training", visibility: "public", year: 2026, src: "media/wis_training/wis_coed_inversion_drill.jpg", storage: "pages", placements: ["join"], tags: ["West Island School (WIS)", "Season 2025–26", "Summer 2026 Training", "Inversion Drill", "Spotting", "Sells Boys / Coed Bases", "Sells Girl Bases"], placeholder: false },
    { id: "wis-video-review", event: "West Island School (WIS) — Summer 2026 Training (25–26)", date: "Summer 2026", consentVerified: true, folder: "media/wis_training", score: 9.1, tier: "A · WIS Training Culture & Hub Media", bestFor: ["Teammate Hub", "Sells Squad Culture"], title: "West Island School (25–26) — Reviewing Stunt Footage on the Blue Mats", type: "photo", category: "training", visibility: "public", year: 2026, src: "media/wis_training/wis_video_review_mats.jpg", storage: "pages", placements: ["hub"], tags: ["West Island School (WIS)", "Season 2025–26", "Summer 2026 Training", "Video Review", "Blue Mats", "Sells Squad Culture"], placeholder: false },
    { id: "gz-2024-camp-group", event: "Guangzhou Overseas Training Camp", date: "Sep 2024", consentVerified: true, folder: "media/2024_gz_camp", score: 9.5, tier: "A · History & Overseas Camp", bestFor: ["History 2024", "Sells Squad Culture"], title: "Guangzhou Summer Overseas Camp — Guangzhou Sport University w/ @legos_cheer", type: "photo", category: "training", visibility: "public", year: 2024, src: "media/2024_gz_camp/gz_2024_camp_group.jpg", storage: "pages", placements: ["history:2024"], tags: ["Guangzhou Camp", "Sep 2024", "@legos_cheer", "Overseas Camp"], placeholder: false },
    { id: "saikung-2025-trophy", event: "2025 Sai Kung Comp 🏆", date: "Aug 2025", consentVerified: true, folder: "media/2025_sai_kung_comp", score: 9.5, tier: "A · Competition Trophy Proof", bestFor: ["History 2025", "Partners"], title: "2025 Sai Kung District Comp — 4th Place Trophy & Full Squad", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/2025_sai_kung_comp/saikung_2025_trophy_squad.jpg", storage: "pages", placements: ["history:2025"], tags: ["Sai Kung 2025", "Trophy", "4th Place", "Full Squad"], placeholder: false },
    { id: "halloween-2024-pyramid", event: "Oct 2024 Halloween Costume Practice", date: "Oct 2024", consentVerified: true, folder: "media/socials_and_events", score: 9.4, tier: "A · Monthly Socials & Community", bestFor: ["History 2024", "Sells Squad Culture"], title: "Oct 2024 Halloween Costume Practice — Themed Pyramid", type: "photo", category: "social", visibility: "public", year: 2024, src: "media/socials_and_events/halloween_practice_pyramid.jpg", storage: "pages", placements: ["history:2024"], tags: ["Halloween 2024", "Monthly Social", "Sells Squad Culture"], placeholder: false },
    { id: "halloween-2024-snacks", event: "Oct 2024 Halloween Costume Practice", date: "Oct 2024", consentVerified: true, folder: "media/socials_and_events", score: 8.8, tier: "A · Monthly Socials & Community", bestFor: ["History 2024", "Sells Squad Culture"], title: "Oct 2024 Halloween Practice — Squad & Coach Fishball Selfie", type: "photo", category: "social", visibility: "public", year: 2024, src: "media/socials_and_events/halloween_practice_snacks_selfie.jpg", storage: "pages", placements: ["history:2024"], tags: ["Halloween 2024", "Monthly Social", "Coach Fishball"], placeholder: false },
    { id: "merrier-2024-lower-uni", event: "MERRIER TOGETHER (CEDARS × Starbucks)", date: "Nov 2024", consentVerified: true, folder: "media/socials_and_events", score: 9.0, tier: "A · Campus Showcase", bestFor: ["News", "History 2024"], title: "MERRIER TOGETHER (Nov 2024) — ACE Kit at HKU Lower University Street", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/socials_and_events/hku_lower_uni_street_ace_kit.jpg", storage: "pages", placements: ["news", "history:2024"], tags: ["MERRIER TOGETHER", "Nov 2024", "HKU Campus"], placeholder: false },
    { id: "bbq-2024-stack", event: "Dec 2024 Squad BBQ Social", date: "Dec 2024", consentVerified: true, folder: "media/socials_and_events", score: 8.8, tier: "A · Monthly Socials & Community", bestFor: ["History 2024", "Sells Squad Culture"], title: "Winter 2024 Squad BBQ Social — Human Stack", type: "photo", category: "social", visibility: "public", year: 2024, src: "media/socials_and_events/night_camp_human_stack.jpg", storage: "pages", placements: ["history:2024"], tags: ["BBQ Social", "Dec 2024", "Monthly Social", "Sells Squad Culture"], placeholder: false },
    { id: "xmas-2024-party", event: "Dec 2024 Christmas Party", date: "Dec 2024", consentVerified: true, folder: "media/socials_and_events", score: 9.2, tier: "A · Monthly Socials & Community", bestFor: ["History 2024", "Sells Squad Culture"], title: "Dec 2024 Christmas Party — Full Squad & Coach Fishball", type: "photo", category: "social", visibility: "public", year: 2024, src: "media/socials_and_events/christmas_party_room_selfie.jpg", storage: "pages", placements: ["history:2024"], tags: ["Christmas 2024", "Monthly Social", "Coach Fishball", "Sells Squad Culture"], placeholder: false },
    { id: "practice-2425-lib-kit", event: "Season 2024–25 Practice", date: "2024–25", consentVerified: true, folder: "media/socials_and_events", score: 9.3, tier: "A · Practice & Store Kit", bestFor: ["Join", "Store Kit", "Sells Girl Bases"], title: "Season 2024–25 Practice — High-V Lib Stunt (HKU CHEER Kit)", type: "photo", category: "training", visibility: "public", year: 2025, src: "media/socials_and_events/squash_court_lib_stunt_cheer_kit.jpg", storage: "pages", placements: ["join", "store"], tags: ["Season 2024–25", "Practice", "Sells Girl Bases", "Training Tee", "Training Shorts"], placeholder: false },
    { id: "comp-2025-backstage", event: "2025 Debut Competition", date: "Mar 2025", consentVerified: true, folder: "media/socials_and_events", score: 9.2, tier: "A · Competition Squad Culture", bestFor: ["History 2025", "Sells Squad Culture"], title: "Mar 2025 HK Championships (Debut) — Comp Uniform Selfie", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/socials_and_events/comp_backstage_uniform_selfie.jpg", storage: "pages", placements: ["history:2025"], tags: ["2025 Comp", "Mar 2025", "Uniform", "Sells Squad Culture"], placeholder: false },
    { id: "comp-2025-outdoor-ext", event: "2025 Debut Competition", date: "Mar 2025", consentVerified: true, folder: "media/socials_and_events", score: 9.5, tier: "A · Competition Uniform Extension", bestFor: ["History 2025", "IG Aesthetic"], title: "Mar 2025 HK Championships (Debut) — Outdoor Court Extension in Uniform", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/socials_and_events/outdoor_court_hwps_uniform_ext.jpg", storage: "pages", placements: ["history:2025"], tags: ["2025 Comp", "Mar 2025", "Uniform", "Extension"], placeholder: false },
    { id: "bball-2025-showcase", event: "Feb 2025 新春籃球賀歲盃 Showcase", date: "Feb 2025", consentVerified: true, folder: "media/socials_and_events", score: 9.3, tier: "A · Showcase Squad", bestFor: ["History 2025", "Partners"], title: "Feb 2025 新春籃球賀歲盃 — Outdoor Court Squad w/ Coach Fishball", type: "photo", category: "showcase", visibility: "public", year: 2025, src: "media/socials_and_events/outdoor_court_ace_kit_fishball.jpg", storage: "pages", placements: ["history:2025"], tags: ["Feb 2025", "Basketball Showcase", "Coach Fishball", "ACE Kit"], placeholder: false },
    { id: "bball-2025-hotpot", event: "Feb 2025 Post-Showcase Celebration (慶功)", date: "Feb 2025", consentVerified: true, folder: "media/socials_and_events", score: 9.0, tier: "A · Monthly Socials & Celebration", bestFor: ["History 2025", "Sells Squad Culture"], title: "Feb 2025 Post-Basketball Showcase Celebration & Hotpot Social (慶功)", type: "photo", category: "social", visibility: "public", year: 2025, src: "media/socials_and_events/squad_hotpot_social_selfie.jpg", storage: "pages", placements: ["history:2025"], tags: ["Feb 2025", "慶功", "Monthly Social", "Coach Fishball", "Sells Squad Culture"], placeholder: false },
    { id: "boat-2025-junk", event: "Jul 2025 Summer Junk Party", date: "Jul 2025", consentVerified: true, folder: "media/socials_and_events", score: 9.1, tier: "A · Monthly Socials & Community", bestFor: ["History 2025", "Sells Squad Culture"], title: "Jul 2025 Summer Junk Party (Joint HKU–HKUST Boat Party)", type: "photo", category: "social", visibility: "public", year: 2025, src: "media/socials_and_events/boat_party_2025_group.jpg", storage: "pages", placements: ["history:2025"], tags: ["Jul 2025", "Junk Party", "Boat Party", "Monthly Social", "Sells Squad Culture"], placeholder: false },
    { id: "portrait-char-arabesque", event: "MERRIER TOGETHER (Nov 2024)", date: "Nov 2024", consentVerified: true, folder: "media/portraits", score: 9.5, tier: "A · Leadership Action Back", bestFor: ["Team Card Back", "News"], athletes: "Char", title: "Char — Extended Arabesque (Merrier Together, Nov 2024)", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/portraits/charlotte_arabesque_stunt.jpg", storage: "pages", placements: ["team", "news"], tags: ["MERRIER TOGETHER", "Nov 2024", "Char", "Arabesque"], placeholder: false },
    { id: "portrait-char-saikung", event: "2026 Sai Kung Comp 🥈", date: "Aug 2026", consentVerified: true, folder: "media/portraits", score: 9.4, tier: "A · Leadership Portrait", bestFor: ["Team Portrait"], athletes: "Char", title: "Char — Portrait (2026 Sai Kung Comp)", type: "photo", category: "competition", visibility: "public", year: 2026, src: "media/portraits/charlotte_portrait.jpg", storage: "pages", placements: ["team"], tags: ["Sai Kung 2026", "Char", "Portrait"], placeholder: false },
    { id: "portrait-masami-merrier", event: "MERRIER TOGETHER (Nov 2024)", date: "Nov 2024", consentVerified: true, folder: "media/portraits", score: 9.3, tier: "A · Leadership Portrait", bestFor: ["Team Portrait"], athletes: "Masami", title: "Masami — Portrait (Merrier Together, Nov 2024)", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/portraits/masami_portrait.jpg", storage: "pages", placements: ["team"], tags: ["MERRIER TOGETHER", "Nov 2024", "Masami", "Portrait"], placeholder: false },
    { id: "portrait-sophia-practice", event: "Practice", date: "2025–26", consentVerified: true, folder: "media/portraits", score: 9.4, tier: "A · Leadership Action Back", bestFor: ["Team Card Back"], athletes: "Sophia", title: "Sophia — Cupie Stunt (Practice)", type: "photo", category: "training", visibility: "public", year: 2026, src: "media/portraits/sophia_cupie_stunt.jpg", storage: "pages", placements: ["team"], tags: ["Practice", "Sophia", "Cupie"], placeholder: false },
    { id: "portrait-fishball-25comp", event: "Pre-Comp 2025", date: "Mar 2025", consentVerified: true, folder: "media/portraits", score: 9.4, tier: "A · Coach Portrait", bestFor: ["Team Portrait"], athletes: "Coach Fishball", title: "Coach Fishball — Portrait (Pre-Comp 2025)", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/portraits/fishball_portrait.jpg", storage: "pages", placements: ["team"], tags: ["Coach Fishball", "Pre-Comp 2025", "Portrait"], placeholder: false },
    { id: "portrait-justin-25comp", event: "Pre-Comp 2025 (Pub)", date: "Mar 2025", consentVerified: true, folder: "media/portraits", score: 9.3, tier: "A · Coach / Captain Portrait", bestFor: ["Team Portrait"], athletes: "Justin", title: "Justin — Portrait (Pre-Comp 2025, Pub Filming)", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/portraits/justin_portrait.jpg", storage: "pages", placements: ["team"], tags: ["Justin", "Pre-Comp 2025", "Portrait"], placeholder: false },
    { id: "comp-2025-outdoor-pyr", event: "2025 Debut Competition", date: "Mar 2025", consentVerified: true, folder: "media/2025_debut_comp", score: 9.6, tier: "A · Competition Pyramid (HD)", bestFor: ["History 2025", "Partners"], title: "2025 Debut Competition — Outdoor Ending Pose Pyramid", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/2025_debut_comp/comp_2025_outdoor_ending_pyramid.jpg", storage: "pages", placements: ["history:2025"], tags: ["2025 Comp", "Ending Pose", "Pyramid", "HD ✓"], placeholder: false },
    { id: "comp-2025-coaches", event: "2025 Debut Competition", date: "Mar 2025", consentVerified: true, folder: "media/2025_debut_comp", score: 9.4, tier: "A · Coaches & 2 Trophies", bestFor: ["History 2025", "Team"], title: "2025 Debut Competition — 2 Coaches w/ 2× Silver Trophies", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/2025_debut_comp/comp_2025_coaches_trophies.jpg", storage: "pages", placements: ["history:2025"], tags: ["2025 Comp", "Coaches", "Trophies"], placeholder: false },
    { id: "comp-2025-medals-trio", event: "2025 Debut Competition", date: "Mar 2025", consentVerified: true, folder: "media/2025_debut_comp", score: 9.2, tier: "A · Medals & Teammates", bestFor: ["History 2025", "Sells Squad Culture"], title: "2025 Debut Competition — Medals & Teammates", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/2025_debut_comp/comp_2025_medals_teammates.png", storage: "pages", placements: ["history:2025"], tags: ["2025 Comp", "Medals", "Sells Squad Culture"], placeholder: false },
    { id: "comp-2025-huddle-hands", event: "2025 Debut Competition", date: "Mar 2025", consentVerified: true, folder: "media/2025_debut_comp", score: 9.2, tier: "A · Team Culture", bestFor: ["Join", "History 2025"], title: "2025 Debut Competition — Team Hands-In Huddle", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/2025_debut_comp/comp_2025_team_hands_huddle.jpg", storage: "pages", placements: ["history:2025"], tags: ["2025 Comp", "Huddle", "Sells Squad Culture"], placeholder: false },
    { id: "comp-2025-small-huddle", event: "2025 Debut Competition", date: "Mar 2025", consentVerified: true, folder: "media/2025_debut_comp", score: 9.0, tier: "A · Small Group Culture", bestFor: ["History 2025"], title: "2025 Debut Competition — Small Group Huddle", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/2025_debut_comp/comp_2025_small_group_huddle.jpg", storage: "pages", placements: ["history:2025"], tags: ["2025 Comp", "Small Group", "Huddle"], placeholder: false },
    { id: "saikung-2025-liberty", event: "2025 Sai Kung Comp 🏆", date: "Aug 2025", consentVerified: true, folder: "media/2025_sai_kung_comp", score: 9.3, tier: "A · Competition Stunt", bestFor: ["History 2025"], title: "2025 Sai Kung Comp — Liberty Stunt", type: "photo", category: "competition", visibility: "public", year: 2025, src: "media/2025_sai_kung_comp/saikung_2025_liberty_stunt.jpg", storage: "pages", placements: ["history:2025"], tags: ["Sai Kung 2025", "Liberty", "Competition"], placeholder: false },
    { id: "bball-2025-boys-tank", event: "Feb 2025 新春籃球賀歲盃 Showcase", date: "Feb 2025", consentVerified: true, folder: "media/socials_and_events", score: 9.4, tier: "A · Store Boys Tank + Showcase", bestFor: ["Store Tank", "History 2025", "Sells Boys / Coed Bases"], athletes: "Henri (top) & Boys Squad", title: "Feb 2025 Basketball Showcase — Boys Tank Top & Shorts (Henri on top)", type: "photo", category: "showcase", visibility: "public", year: 2025, src: "media/socials_and_events/bball_2025_boys_tank_henri.png", storage: "pages", placements: ["store", "history:2025"], tags: ["Feb 2025", "Boys Tank", "Henri", "Sells Boys / Coed Bases"], placeholder: false },
    { id: "radio-2024-girls-skirt", event: "Commercial Radio × Gin Lee", date: "Nov 2024", consentVerified: true, folder: "media/2024_commercial_radio", score: 9.3, tier: "A · Store Event Skirt + Showcase", bestFor: ["Store Skirt", "Partners"], title: "Commercial Radio Showcase — Girls Tank Top & Event Skirt", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/2024_commercial_radio/radio_2024_girls_tank_skirt.png", storage: "pages", placements: ["store"], tags: ["Commercial Radio", "Event Skirt", "Showcase"], placeholder: false },
    { id: "oronine-2025-sponsor", event: "2025 Oronine H Ointment Sponsor", date: "Sep 2025", consentVerified: true, folder: "media/2025_oday_sponsors", score: 9.4, tier: "A · Partners Product Sponsor Proof", bestFor: ["Partners", "Sponsor Pitch"], title: "Oronine H Ointment × HKU Cheer (On-Mat Sponsor Shot)", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_oday_sponsors/oronine_2025_sponsor_mat.jpg", storage: "pages", placements: ["partners", "history:2025"], tags: ["Oronine", "Sponsor Proof", "2025"], placeholder: false },
    { id: "lucozade-2025-full", event: "2025 Lucozade HK Collab", date: "Jun 2025", consentVerified: true, folder: "media/2025_lucozade", score: 9.5, tier: "A · Sponsor Full Squad", bestFor: ["Partners", "History 2025"], title: "Lucozade HK Collab — Full Squad Group", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_lucozade/lucozade_2025_full_squad.jpg", storage: "pages", placements: ["partners", "history:2025"], tags: ["Lucozade", "Sponsor", "Full Squad"], placeholder: false },
    { id: "lucozade-2025-shoulder", event: "2025 Lucozade HK Collab", date: "Jun 2025", consentVerified: true, folder: "media/2025_lucozade", score: 9.4, tier: "A · Sponsor Action", bestFor: ["Partners", "History 2025"], title: "Lucozade HK Collab — Coed Shoulder-Sit Trio", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_lucozade/lucozade_2025_coed_shoulder_sit.jpg", storage: "pages", placements: ["partners", "history:2025"], tags: ["Lucozade", "Sponsor", "Coed"], placeholder: false },
    { id: "lucozade-2025-handstand", event: "2025 Lucozade HK Collab", date: "Jun 2025", consentVerified: true, folder: "media/2025_lucozade", score: 9.2, tier: "A · Sponsor / Cheer Shoes", bestFor: ["Partners", "IG Aesthetic"], title: "Lucozade HK Collab — Handstand & Cheer Shoes", type: "photo", category: "sponsor", visibility: "public", year: 2025, src: "media/2025_lucozade/lucozade_2025_handstand_shoes.jpg", storage: "pages", placements: ["partners"], tags: ["Lucozade", "Handstand", "Cheer Shoes"], placeholder: false },
    { id: "regday-2025-stunt-lib", event: "2025 RegDay Live Promo", date: "Aug 2025", consentVerified: true, folder: "media/2025_regday", score: 9.5, tier: "A · Orientation & Recruitment", bestFor: ["History 2025", "Join"], title: "RegDay '25 — Live Indoor Hall Stunt Promo (港大競啦)", type: "photo", category: "social", visibility: "public", year: 2025, src: "media/2025_regday/regday_2025_live_stunt_lib.jpg", storage: "pages", placements: ["history:2025", "join"], tags: ["RegDay 2025", "Live Promo", "Orientation"], placeholder: false },
    { id: "regday-2025-booklets", event: "2025 RegDay Booth", date: "Aug 2025", consentVerified: true, folder: "media/2025_regday", score: 9.2, tier: "A · Orientation & ExCo", bestFor: ["History 2025"], title: "RegDay '25 — ExCo w/ O-Day '25 Booklets", type: "photo", category: "social", visibility: "public", year: 2025, src: "media/2025_regday/regday_2025_exco_booklets.jpg", storage: "pages", placements: ["history:2025"], tags: ["RegDay 2025", "ExCo", "Orientation"], placeholder: false },
    { id: "regday-2025-friends-food", event: "2025 RegDay Community", date: "Aug 2025", consentVerified: true, folder: "media/2025_regday", score: 8.8, tier: "A · Team & Community", bestFor: ["Sells Squad Culture"], title: "RegDay '25 — Friends Bringing Food (Team & Community)", type: "photo", category: "social", visibility: "public", year: 2025, src: "media/2025_regday/regday_2025_friends_bringing_food.jpg", storage: "pages", placements: ["hub"], tags: ["RegDay 2025", "Team & Community"], placeholder: false },
    { id: "season-2526-first-train", event: "Season 2025–26 First Training", date: "Sep 2025", consentVerified: true, folder: "media/2025_summer_training", score: 9.4, tier: "A · Full Squad Culture", bestFor: ["History 2025", "Join"], title: "Season 2025–26 First Training — Full Squad Group", type: "photo", category: "training", visibility: "public", year: 2025, src: "media/2025_summer_training/season_2526_first_training_group.jpg", storage: "pages", placements: ["history:2025"], tags: ["Season 2025–26", "First Training", "Full Squad"], placeholder: false },
    { id: "halloween-2025-stunt", event: "Oct 2025 Halloween Stunting", date: "Oct 2025", consentVerified: true, folder: "media/socials_and_events", score: 9.1, tier: "A · Monthly Socials", bestFor: ["History 2025"], title: "Oct 2025 Halloween — Night Lawn Horizontal Stunt", type: "photo", category: "social", visibility: "public", year: 2025, src: "media/socials_and_events/halloween_2025_horizontal_stunt.jpg", storage: "pages", placements: ["history:2025"], tags: ["Halloween 2025", "Monthly Social"], placeholder: false },
    { id: "halloween-2025-basket", event: "Oct 2025 Halloween Stunting", date: "Oct 2025", consentVerified: true, folder: "media/socials_and_events", score: 8.8, tier: "A · Monthly Socials", bestFor: ["History 2025"], title: "Oct 2025 Halloween — Night Lawn Toe-Touch Basket", type: "photo", category: "social", visibility: "public", year: 2025, src: "media/socials_and_events/halloween_2025_toetouch_basket.jpg", storage: "pages", placements: ["history:2025"], tags: ["Halloween 2025", "Toe-Touch Basket", "Monthly Social"], placeholder: false },
    { id: "internal-kit-making", event: "ExCo Pub / Kit Production", date: "2025", consentVerified: true, folder: "media/internal_exco", score: 8.5, tier: "Internal · ExCo Pub Only", bestFor: ["ExCo CRM Archive"], title: "Shorts & Tank Top Making-Of Reference (Internal / ExCo Pub)", type: "photo", category: "exco_pub", visibility: "internal", year: 2025, src: "media/internal_exco/kit_making_shorts_tank.jpg", storage: "pages", placements: ["crm_media"], tags: ["Internal", "ExCo Pub", "Kit Making"], placeholder: false },
    { id: "internal-socks-ref", event: "Store Product Photo Ref", date: "2025", consentVerified: true, folder: "media/store_refs", score: 8.5, tier: "Internal · AI Store Product Photo Ref", bestFor: ["Store Studio Gen Ref"], title: "HKU Cheer Crown Socks Reference (For Store Product Gen)", type: "photo", category: "exco_pub", visibility: "internal", year: 2025, src: "media/store_refs/crown_socks_ref.jpg", storage: "pages", placements: ["crm_media"], tags: ["Internal", "Store Product Ref", "Crown Socks"], placeholder: false },
    { id: "internal-exco-posters", event: "2025 Orientation ExCo Work", date: "Sep 2025", consentVerified: true, folder: "media/internal_exco", score: 8.8, tier: "Internal · ExCo Pub Only", bestFor: ["ExCo CRM Archive"], athletes: "Char, Shanice", title: "2025 Orientation — Char & Shanice Posting Campus Posters (ExCo)", type: "photo", category: "exco_pub", visibility: "internal", year: 2025, src: "media/internal_exco/exco_2025_posting_posters_char_shanice.jpg", storage: "pages", placements: ["crm_media"], tags: ["Internal", "ExCo", "Char", "Shanice"], placeholder: false },
    { id: "regday-2025-dinner", event: "2025 RegDay After-Dinner", date: "Aug 2025", consentVerified: true, folder: "media/socials_and_events", score: 8.6, tier: "B · Team Socials", bestFor: ["Team Culture", "Hub"], title: "RegDay '25 — Team Dinner After Booth", type: "photo", category: "social", visibility: "public", year: 2025, src: "media/socials_and_events/regday_2025_paella_dinner.jpg", storage: "pages", placements: ["hub"], tags: ["RegDay 2025", "Team Dinner", "Social"], placeholder: false },
    { id: "gz-2024-room-mirror", event: "Guangzhou Overseas Training Camp", date: "Sep 2024", consentVerified: true, folder: "media/2024_gz_camp", score: 9.0, tier: "A · Camp Culture", bestFor: ["History 2024", "Sells Squad Culture"], title: "Guangzhou Camp (Sep 2024) — Camp Room Mirror Flex", type: "photo", category: "training", visibility: "public", year: 2024, src: "media/2024_gz_camp/gz_2024_camp_room_mirror.jpg", storage: "pages", placements: ["history:2024"], tags: ["Guangzhou Camp", "Sep 2024", "Sells Squad Culture"], placeholder: false },
    { id: "merrier-2024-preevent", event: "MERRIER TOGETHER (CEDARS × Starbucks)", date: "Nov 2024", consentVerified: true, folder: "media/2024_merrier_together", score: 8.6, tier: "B · Pre-Event Candid", bestFor: ["News", "History 2024"], title: "MERRIER TOGETHER (Nov 2024) — Pre-Event Squad Photo", type: "photo", category: "showcase", visibility: "public", year: 2024, src: "media/2024_merrier_together/merrier_2024_preevent.jpg", storage: "pages", placements: ["news"], tags: ["MERRIER TOGETHER", "Nov 2024", "Pre-Event"], placeholder: false },
    { id: "train-2025-stephen-james", event: "2025 Practice Candid", date: "2025", consentVerified: true, folder: "media/2025_summer_training", score: 8.8, tier: "B · Funny Practice Culture", bestFor: ["Hub", "IG Fun"], athletes: "Stephen, James", title: "2025 Practice — Stephen & James Funny Posing", type: "photo", category: "training", visibility: "public", year: 2025, src: "media/2025_summer_training/train_2025_stephen_james_pose.jpg", storage: "pages", placements: ["hub"], tags: ["2025 Practice", "Stephen", "James", "Squad Culture"], placeholder: false }
  ],
  auditLog: [
    { id: "AUD-0", ts: "2026-11-15 18:00", actor: "ExCo (2026–27)", category: "Events", action: "Nov 2026 3A Club Festival — Event cancelled / declined by society (not performed; logged internally only, removed from public History)", flagged: false },
    { id: "AUD-1", ts: "2026-12-09 07:02", actor: "Chris Wong (ExCo)", category: "Booking", action: "Booked STT Sports Centre (Thu 17 Dec · 19:00–22:00, HK$171)", flagged: false },
    { id: "AUD-2", ts: "2026-12-08 21:15", actor: "Jacky (Fin Sec)", category: "Stock", action: "Handed out Basic Cheer Shoes Rental to Alex Chan (Locker — Bottom, Unpaid IOU)", flagged: true },
    { id: "AUD-3", ts: "2026-12-08 20:05", actor: "Alex Chan (Member)", category: "Finance", action: "Uploaded PayMe screenshot for INV-101 (status: proof_submitted)", flagged: false },
    { id: "AUD-4", ts: "2026-12-08 18:10", actor: "Jacky (Fin Sec)", category: "Finance", action: "Visually approved INV-103 (FPS) -> Issued RCPT-2026-0041", flagged: false }
  ],
  internalOpsLedger: [
    { id: "OPS-01", date: "2026-12-10", payee: "Chris Wong (Court Helper)", type: "LCSD +5% Helper Bonus", desc: "Thu 17 Dec STT 7am booking bonus (5% of HK$171)", amountHkd: 8.5, status: "Pending", archived: false },
    { id: "OPS-02", date: "2026-12-06", payee: "Coach Fishball", type: "Ad-hoc Cash Honorarium", desc: "Extra 1 hr comp stunt clinic (non-CCSO split)", amountHkd: 300, status: "Settled", archived: false },
    { id: "OPS-03", date: "2026-12-01", payee: "Charlotte (P)", type: "Petty Cash Advance", desc: "Emergency athletic tape & ice packs at STT", amountHkd: 85, status: "Settled", archived: false }
  ],
  ccsoDocs: {
    driveFolderUrl: "https://drive.google.com/drive/folders/",
    driveFolderName: "00 | ExCo Governance (1 Shared Folder for Handover)",
    workingDocs: [
      { id: "DOC-01", title: "HKU Cheerleading Society Constitution (Working Copy)", owner: "Gen Sec", status: "Ready", updated: "2026-10-12", deadline: "AGM Handover", driveUrl: "https://drive.google.com/drive/folders/" },
      { id: "DOC-02", title: "Session 26–27 Yearly Plan & Budget", owner: "President & Fin Sec", status: "Submitted", updated: "2026-09-28", deadline: "2026-09-30", driveUrl: "https://drive.google.com/drive/folders/" },
      { id: "DOC-03", title: "AGM / EGM Minutes 2026–27", owner: "Gen Sec", status: "Draft", updated: "2026-12-04", deadline: "Within 14 days of EGM", driveUrl: "https://drive.google.com/drive/folders/" },
      { id: "DOC-04", title: "CCSO Regular Training Funding Form (Term 1)", owner: "Gen Sec & Fin Sec", status: "Ready", updated: "2026-12-09", deadline: "2026-12-14", driveUrl: "https://drive.google.com/drive/folders/" }
    ],
    r2Snapshots: [
      { id: "R2-01", title: "Signed Appendix E Health Declarations & Waivers (26–27)", category: "Member Waivers", count: "18 / 20 Signed", lockedDate: "Auto-synced live", size: "Private R2 · 60s Signed URL" },
      { id: "R2-02", title: "2025–26 Submitted CCSO Financial Audit Packet.pdf", category: "Submitted Audit", count: "Final Locked PDF", lockedDate: "2026-06-15", size: "4.2 MB · Private R2" },
      { id: "R2-03", title: "BOCHK Official Bank Statements (Sep–Nov 2026).pdf", category: "Bank Proof", count: "3 Monthly Statements", lockedDate: "2026-12-02", size: "1.8 MB · Private R2" }
    ]
  },
  qaKnowledge: [
    { id: "QA-01", scope: "public", question: "When are intakes & tasters?", keys: ["winter", "spring", "summer", "intake", "when", "taster", "trial", "drop-in", "dec", "jan", "feb", "april"], ans: "We run 3 intakes every year: Orientation (Aug–Sep), Winter (Dec–Jan), and Summer (Apr–Jul). Taster sessions run during our intake windows (venues vary by LCSD booking); outside intake windows, newcomers register directly for membership — no ad-hoc 1-day drop-ins.", active: true, updatedBy: "IG Audit 26–27" },
    { id: "QA-02", scope: "public", question: "Membership & training fees", keys: ["membership", "fee", "cost", "much", "price", "70", "100", "pro-rata", "prorata"], ans: "Annual Society Membership is HK$70 during Orientation Peak (Aug–Sep) and HK$100 year-round afterwards. Training fees are billed every 2 months (exact amount announced per cycle — contact ExCo for mid-cycle pro-rata).", active: true, updatedBy: "IG Audit 26–27" },
    { id: "QA-03", scope: "public", question: "Workload, exam periods & beginners", keys: ["join", "beginner", "experience", "chur", "commitment", "class", "training", "thursday", "sunday", "exam", "workload"], ans: "Zero cheer or gymnastics experience needed — guys & girls welcome! We typically train Thursdays & Sundays, generally 1–2× per week (up to max 3×/wk pre-competition) depending on season and experience level, with adjusted intensity during HKU exam periods.", active: true, updatedBy: "IG Audit 26–27" },
    { id: "QA-04", scope: "public", question: "Book a showcase (max ~3 mins stunts)", keys: ["showcase", "partner", "book", "quote", "ceiling", "event", "performance", "duration", "minutes"], ans: "We're a competitive cheerleading team — we mainly do stunts, and performances are max ~3 minutes. Visit For Business & Partners (/partners/) to request a quote. We generally need 3–4 weeks notice (subject to performance structure) and a flat floor with 4–5m ceiling height.", active: true, updatedBy: "IG Audit 26–27" },
    { id: "QA-05", scope: "public", question: "Official society name & motto", keys: ["name", "motto", "slogan", "ace", "chinese"], ans: "Our official name is HKU Cheerleading Society (香港大學競技啦啦隊學會), abbreviated HKU Cheer / HKU Cheerleading / 港大競啦. Our motto is 'Keep The Faith, Be The ACE'!", active: true, updatedBy: "President" },
    { id: "QA-13", scope: "public", question: "Exchange students & non-HK bank payment", keys: ["exchange", "overseas", "international", "semester", "uk bank", "no payme", "no fps", "cash"], ans: "Yes — exchange students (even 1-semester) are very welcome! If you don't have a Hong Kong bank account, PayMe, or FPS, you can pay exact cash in person via our Financial Secretary (Jacky) — just message us on WhatsApp or at registration.", active: true, updatedBy: "IG Audit 26–27" },
    { id: "QA-14", scope: "public", question: "Product sponsorships, giveaways & member welfare", keys: ["sponsor", "sponsorship", "welfare", "giveaway", "discount", "collab", "ocamp", "sample", "brand"], ans: "Interested in product giveaways, member welfare discounts, or O-Day/event sponsorships? Please submit your details on For Business & Partners (/partners/) or tap WhatsApp Us and our Welfare Secretary will follow up!", active: true, updatedBy: "IG Audit 26–27" },
    { id: "QA-06", scope: "member", question: "How to pay (PayMe / FPS / BOCHK / Cash)", keys: ["pay", "payme", "fps", "bank", "bochk", "cash", "jacky"], ans: "PayMe / FPS: 67173754 · BOCHK: 012-358-2-017438-7. Put your Full Name in remarks and upload proof in Easy Pay & Receipts. Exchange student or paying cash? Contact Fin Sec (Jacky) before the deadline for exact-cash settlement.", active: true, updatedBy: "IG Audit 26–27" },
    { id: "QA-07", scope: "member", question: "Late, ditch & RSVP deadline rules", keys: ["late", "ditch", "penalty", "fine", "absent", "rsvp", "deadline", "whatsapp"], ans: "Keep an active WhatsApp on your registered number and confirm attendance at least 2 days before training by 23:59. Late fee is HK$5 per 5 minutes late (max HK$50) + whole-team fitness sets. Ditch fee is HK$80. Notify the group ASAP for emergencies or sickness!", active: true, updatedBy: "IG Audit 26–27" },
    { id: "QA-08", scope: "member", question: "Refunds (Appendix D) & signed Appendix E waiver", keys: ["refund", "hiatus", "exchange", "waiver", "appendix"], ans: "Per Appendix D Refund Policy: Membership fees are non-refundable; event/O-Day fees require >= 48h advance notice; training fee refunds are considered with valid justification up to max 60% (contact Fin Sec Jacky). View your signed Appendix E Waiver anytime under Profile & Password.", active: true, updatedBy: "IG Audit 26–27" },
    { id: "QA-09", scope: "member", question: "Gear prices, sizes & rentals", keys: ["shirt", "tee", "short", "shoe", "uniform", "bow", "size", "store"], ans: "26–27 Prices: Training Tee $150, Training Shorts $180 (Bundle $300), Tank Top $150, Event Skirt $100, Sports Tape $15/roll ($25/2). Basic Cheer Shoes ($180) & Comp Uniform ($800 buy / $200 rent + $300 deposit) are inside the Member Store. Ask Team Co / ExCo for sizing help!", active: true, updatedBy: "ExCo" },
    { id: "QA-10", scope: "exco", question: "LCSD 7:00 AM court booking SOP", keys: ["lcsd", "booking", "court", "7am", "7 am", "slip"], ans: "ExCo LCSD SOP: Book 7 days ahead at 7:00 AM via SmartPLAY (aim for 3 bookers). Upload the booking slip in ExCo Ops → LCSD Court Bookings to auto-draft the WhatsApp poll, then approve & publish.", active: true, updatedBy: "ExCo" },
    { id: "QA-11", scope: "exco", question: "CCSO & EGM constitution quorum", keys: ["ccso", "constitution", "egm", "quorum", "audit", "coach"], ans: "ExCo CCSO & Constitution SOP: EGM requires 24h notice + detailed proposal, quorum of 15 Full Members or 8% (whichever reached), 2/3 majority by show of hands, and submission to CCSO within 14 days. For CCSO funding audit, keep 3 coach quotations ($250–$350/hr), Attendance PDF with UID, and LCSD receipts.", active: true, updatedBy: "Gen Sec" },
    { id: "QA-12", scope: "exco", question: "Broadcast & newsletter opt-out rule", keys: ["broadcast", "blast", "newsletter", "email"], ans: "Send ExCo email/WhatsApp blasts from ExCo Ops → Broadcast & Newsletter. Members who unchecked Newsletter opt-in are skipped for marketing blasts, while essential training/fee notices always go out.", active: true, updatedBy: "Pub" }
  ],
  qaBlockedTerms: ["password", "pin", "bank balance", "medical", "injury", "phone number", "address", "dob", "birthday", "grey area", "petty cash", "honorarium", "why wasn't i selected", "drama"],
  compEoi: [
    { pid: "P001", name: "Alex Chan", phone: "94561234", tier: "Team", role: "Base", marComp: "Yes", siujo: "Yes", blackout: "None", extraPrac: "Sat/Sun OK, Tue/Thu check", consentSigned: true, firmed: true },
    { pid: "P002", name: "Jamie Lam", phone: "93456789", tier: "Team", role: "Flyer", marComp: "Yes", siujo: "Yes", blackout: "CNY 17–20 Feb", extraPrac: "All nights OK", consentSigned: true, firmed: true },
    { pid: "P003", name: "Taylor Ng", phone: "91112222", tier: "Team", role: "Back Spot", marComp: "Yes", siujo: "No", blackout: "None", extraPrac: "Sun + Thu only", consentSigned: false, firmed: true },
    { pid: "P006", name: "Morgan Ho", phone: "92223333", tier: "Class", role: "Side Base", marComp: "Yes", siujo: "No", blackout: "Exam week", extraPrac: "Weekends OK", consentSigned: false, firmed: false }
  ],
  crmFunnel: [
    {
      id: "CHEER-01", name: "Jordan Mak", email: "jordan.mak@gmail.com", phone: "91234567",
      source: "Google Sign-In", stage: "lead_email", priority: "Urgent", owner: "Unassigned",
      dueDate: "2026-12-30", note: "Tapped Continue with Google — dropped off before UID/Step 2", updatedAt: "2026-12-29",
      steps: { email: true, waIntro: false, waiver: false, paid: false, waGroup: false, firstClass: false }
    },
    {
      id: "CHEER-02", name: "Chloe Yeung (Exchange)", email: "chloe.y@gmail.com", phone: "62345678",
      source: "IG DM → Join", stage: "unpaid", priority: "High", owner: "Jacky (Fin)",
      dueDate: "2026-12-31", note: "UK bank only — arranging HK$100 exact cash at Thu class", updatedAt: "2026-12-28",
      steps: { email: true, waIntro: true, waiver: true, paid: false, waGroup: false, firstClass: false }
    },
    {
      id: "CHEER-03", name: "Marcus Kwok", email: "marcus.k@connect.hku.hk", phone: "98765432",
      source: "Winter Taster QR", stage: "waiver_pending", priority: "High", owner: "Chris Wong",
      dueDate: "2027-01-02", note: "Interested in Main Base — needs Appendix E waiver signed", updatedAt: "2026-12-27",
      steps: { email: true, waIntro: true, waiver: false, paid: false, waGroup: false, firstClass: false }
    },
    {
      id: "CHEER-04", name: "Alex Chan", email: "alex.chan@connect.hku.hk", phone: "94561234",
      source: "O-Day '26", stage: "active_class", priority: "Normal", owner: "TeamCo",
      dueDate: "2027-01-05", note: "6-session streak — ready for Team trial invite", updatedAt: "2026-12-26",
      steps: { email: true, waIntro: true, waiver: true, paid: true, waGroup: true, firstClass: true }
    },
    {
      id: "CHEER-05", name: "Jamie Lam", email: "jamie.lam@connect.hku.hk", phone: "93456789",
      source: "O-Day '26", stage: "team_squad", priority: "Low", owner: "Liu Long Kiu (P)",
      dueDate: "2027-01-10", note: "Hit First Clean Lib — Competition Squad EOI submitted", updatedAt: "2026-12-22",
      steps: { email: true, waIntro: true, waiver: true, paid: true, waGroup: true, firstClass: true }
    }
  ]
};
