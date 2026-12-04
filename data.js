// ============================================================
//  J.A.R.V.I.S. COMMAND CENTER — live network data
//  Updated by JARVIS via GitHub commits. Last update: Dec 3, 2026 (late evening)
//  Every number below is real and verified — no filler metrics.
// ============================================================
const DATA = {
  updated: "Dec 3, 2026 · 11:15 PM ET",
  system: {
    venturesActive: 6,
    tasksDone: 17,
    tasksTotal: 26,
    revenue: "$0",
    healthNote: "All ventures reporting. Revenue is $0 across the stores — shown honestly; the machine is built, the first sale is the mission."
  },
  kpis: [
    { label: "Ventures Online", value: "6" },
    { label: "YouTube Subs", value: "29" },
    { label: "Lifetime Views", value: "45.8K" },
    { label: "Products Live", value: "100+" },
    { label: "Revenue To Date", value: "$0" }
  ],
  services: [
    { name: "YouTube — TapeNeverLies", state: "online" },
    { name: "GitHub — ethanmorales22-beep", state: "online" },
    { name: "Gumroad", state: "online" },
    { name: "Redbubble", state: "online" },
    { name: "Pinterest — Merry Bright Studio", state: "online" },
    { name: "TikTok — TapeNeverLies lane", state: "blocked", note: "profile signed out" },
    { name: "Instagram — Wag & Whittle", state: "standby", note: "pre-launch" }
  ],
  schedule: [
    { when: "Daily · 7:13 PM ET", what: "TapeNeverLies Short ships (evening slot)" },
    { when: "Fri Dec 4", what: "Payday — biweekly check lands" },
    { when: "Thu · 1:30 PM ET", what: "Therapy — Brianna Maresca" },
    { when: "Sat Dec 5", what: "Affirm — Amazon plan $34.50 (AutoPay)" },
    { when: "Sun · 10:13 AM ET", what: "Fantasy lineup check — league 26-27" }
  ],
  alerts: [
    { level: "warn", text: "TikTok lane dark since Nov 22 — profile sign-in needed (owner action)" },
    { level: "info", text: "TapeNeverLies source bank was empty Dec 3 — refill in progress" }
  ],
  operations: [
    { name: "TapeNeverLies — trend scan + Doc #3 Phase 1", pct: 20 },
    { name: "Delete-and-repost: distribution-zero Shorts", pct: 10 },
    { name: "Source bank refill (dashcam / bodycam)", pct: 30 },
    { name: "Pinterest maintenance cadence", pct: 100 }
  ],
  needsYou: [
    { venture: "Wag & Whittle", item: "Gate G0 — approve startup tier", detail: "Lean ~$997 · Standard ~$3,240 · Aggressive ~$9,850. Nothing launches until you pick." },
    { venture: "TapeNeverLies", item: "Levi Trumbull documentary — sign-off", detail: "Built and staged (~10:22). Nothing long-form publishes without your yes." },
    { venture: "HailMaryCo", item: "Batches 7–12 — list or hold", detail: "12 batches built (catalog: 37 digital products, 110 designs). Awaiting your go-ahead." },
    { venture: "FormForge", item: "Printables account step", detail: "Free funnel is blocked until the Prusa/Printables account exists — 2 minutes on your phone." },
    { venture: "Merry Bright Studio", item: "Etsy unlock", detail: "Plaid connect + $29 fee + shop security — then both spreadsheet products list." }
  ],
  activity: [
    { time: "11:07 PM", text: "Operation Sunshine (Project Tampa) published to GitHub" },
    { time: "11:02 PM", text: "DispatchBoard published — github.com/ethanmorales22-beep/dispatchboard" },
    { time: "10:54 PM", text: "GitHub connected and verified (ethanmorales22-beep)" },
    { time: "10:46 PM", text: "Doc #3 ordered — long-form true crime, Phase 1 research tasked" },
    { time: "10:44 PM", text: "Both switches flipped: evening slot (~7:13 PM ET) + delete-and-repost approved" },
    { time: "10:43 PM", text: "Growth directive issued — all hands on TapeNeverLies" }
  ],
  ventures: [
    {
      id: "tapeneverlies", name: "TapeNeverLies", kind: "YouTube Channel", status: "GROWTH PUSH",
      headline: "All hands on deck — the owner ordered a breakout push tonight.",
      kpis: [ ["Subscribers","29"], ["Lifetime views","45.8K"], ["Views · 28 days","25.9K"], ["Videos","85"] ],
      points: [
        "Daily Short moved to ~7:13 PM ET (owner decision, Dec 3) — first evening run Fri Dec 4",
        "Delete-and-repost approved for distribution-zero Shorts (Dec 2 Grappler: 10 views, feed never tested it)",
        "Doc #3 in Phase 1: trend scan + case shortlist; Boone and Kohlhepp docs are the quality bar",
        "Animal run broke out ~1,100–1,200 views each (raft, gator, paddleboards, kangaroo, cattle)"
      ],
      decision: "Trumbull doc sign-off · Doc #3 case pick (after Phase 1)"
    },
    {
      id: "wagwhittle", name: "Wag & Whittle", kind: "Dropshipping / FBA — Pet Supplies", status: "STORE BUILD",
      headline: "Phase 3 of 5. Storefront built and owner-approved; 8-unit team stood up.",
      kpis: [ ["Phase","3 of 5"], ["Team units","8"], ["Tasks","17 / 26 done"], ["SKUs planned","10"] ],
      points: [
        "Niche: dog enrichment — 'Calm, Busy & Clean'; hero: refillable frozen enrichment ball kit ($7.50 cost / $29.99)",
        "Phased hybrid: Shopify test first, FBA only for proven winners; break-even CAC $26.49 is the red line",
        "Storefront live as preview (quiz, bundle, cart) — becomes a Shopify store at launch",
        "Instagram launch plan ready: @wagandwhittle, 5 posts/week at steady state"
      ],
      decision: "Gate G0 — startup tier (Lean ~$997 / Standard ~$3,240 / Aggressive ~$9,850)"
    },
    {
      id: "formforge", name: "FormForge", kind: "3D-Printable Design Packs — Gumroad", status: "LIVE",
      headline: "Store live since Nov 19. Products up, funnel blocked on one account step.",
      kpis: [ ["Products live","8"], ["Sales","0"], ["Product views","16"], ["Bundle price","$19.99"] ],
      points: [
        "7 parametric design packs + the Everything Bundle ($19.99), all live on Gumroad",
        "Free 'lite' funnel (Printables / MakerWorld / Thingiverse) still not live — needs the owner's Prusa account step",
        "Scaling order set: new designs → Cults3D mirror → commercial-license tier at 10+ sales"
      ],
      decision: "Prusa / Printables account (owner, ~2 min)"
    },
    {
      id: "merrybright", name: "Merry Bright Studio", kind: "SVG Design Bundles — Gumroad", status: "LIVE",
      headline: "Catalog complete. Pinterest verdict delivered: attention there doesn't convert.",
      kpis: [ ["Bundles live","15 + Mega"], ["Designs","155"], ["Pins live","129 / 129"], ["Outbound clicks","0"] ],
      points: [
        "All 15 Christmas SVG bundles + Mega Bundle ($29) + free sampler live on Gumroad",
        "Full Pinterest pool published (129/129); posting now at maintenance pace",
        "13 straight reports with zero outbound clicks — Etsy is the main remaining sales hope"
      ],
      decision: "Etsy unlock — Plaid + $29 fee + shop security (owner)"
    },
    {
      id: "hailmary", name: "HailMaryCo", kind: "Sports Digital Products", status: "LIVE",
      headline: "Stores live; a full season of new product batches is built and waiting.",
      kpis: [ ["Redbubble designs","56 live"], ["Digital products","37 built"], ["POD designs","110"], ["Batches waiting","7–12"] ],
      points: [
        "Redbubble shop live with 56 designs; Gumroad catalog at 28 products",
        "Batches 7–12 built (Batch 12: Dec 3) — nothing lists without the owner's go-ahead",
        "Standing cadence: keep producing on both stores"
      ],
      decision: "List Batches 7–12, or hold"
    },
    {
      id: "baddays", name: "For The Bad Days", kind: "Mental-Health TikTok", status: "LAUNCHED",
      headline: "Four real-speech clips live. Distribution is the open mystery — next move is the owner's call.",
      kpis: [ ["Clips live","4"], ["Views","0"], ["Followers","0"], ["Account","@betterdays8729"] ],
      points: [
        "Format: real iconic speeches, real audio untouched — Rocky, Saban, Coach Boone, Pacino",
        "Launch read (Nov 22): no restriction or flag found; reads as a cold, undistributed account",
        "Next clip stays the owner's call; phone-side account check is the definitive test"
      ],
      decision: "Next clip — build & post, or hold"
    }
  ]
};
