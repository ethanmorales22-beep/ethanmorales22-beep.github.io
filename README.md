# J.A.R.V.I.S. — Command Center (GitHub Edition)

The general command console for Ethan's whole network — every venture, one screen.
Built as a real website: open it full-screen on a PC and it runs the room.

**Live at:** https://ethanmorales22-beep.github.io (once Pages is serving this repo)

## What's on the console

- **Network Core** — animated AI core orb, live clock, system diagnostics
- **System Overview** — ventures active, team task completion, revenue (shown honestly)
- **Connected Services** — YouTube, GitHub, Gumroad, Redbubble, Pinterest, TikTok, Instagram with real states
- **Six venture sectors** — TapeNeverLies, Wag & Whittle, FormForge, Merry Bright Studio, HailMaryCo, For The Bad Days — each with KPIs, highlights, and its open decision
- **NEEDS YOU queue** — every open owner decision in one list
- **Transmission Log** — the latest network activity

## How it stays current

All content lives in `data.js`. JARVIS updates that file and pushes a commit;
the page refreshes with the new state. Approvals marked on the page are intent
markers only — decisions are confirmed with JARVIS in chat.

## Files

```
index.html   layout
styles.css   the JARVIS OS skin (PC-first, widescreen)
data.js      all venture data — the file JARVIS edits
app.js       rendering, orb + waveform animation, sector navigation
```

*The built-in Muse Command Center remains the live wire; this is the showcase.*
