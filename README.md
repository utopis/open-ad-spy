# Open Ad Spy — Free Self-Hosted Foreplay Alternative

![AI Commerce Open Ad Spy](docs/images/hero-preview.jpg)

Stop paying **\$149/mo** just to track competitor Meta ads and save winning creatives before links expire.

**Open Ad Spy** is a free, open-source, obsidian dark-mode Meta Ad Library tracker & permanent swipe file built by the **[AI Commerce Community](https://ai-commerce-community.up.railway.app)** (forked from the MIT-licensed `meta-ads-competitor-tracker`). Run it locally on your own Mac/PC for **\$0/mo** — no trial, no credit card, no expiring Meta CDN links.

---

## What It Does
- **Track Any Competitor by Meta Page ID:** Pulls active Meta ads automatically on a schedule.
- **Permanent Media Mirroring:** Compresses & stores every video (`ffmpeg` 640px) and image (`WebP`) locally (or in Cloudflare R2 / S3) so winning ads **never disappear**.
- **Auto Days-on-Air Winner Tiers:** Automatically classifies every ad by how long it has been running:
  - `New` (< 8 days) · `Testing` (8–29 days) · `Winner` (30–59 days) · `Gold` (60–89 days) · `Evergreen` (90+ days)
- **Landing Pages Explorer:** Inspect destination URLs and funnels alongside creatives.
- **Private Swipe Boards + CSV Export:** Organize winning hooks, angles, and offers for your editors, strategists, or AI agents.

---

## Option 1 · 1-Prompt Setup (Claude Code / Antigravity / Cursor) — Fastest

Make sure **[Docker Desktop](https://www.docker.com/products/docker-desktop/)** is installed, then paste this single sentence into Claude Code, Antigravity, or Cursor:

> *"Clone `https://github.com/utopis/open-ad-spy`, run `./start.sh`, grab my first-run setup token from the logs, and give me the local URL so I can log in and add my first competitor's Meta Page ID."*

---

## Option 2 · 1-Command Terminal Setup (Mac / Linux)

```bash
git clone https://github.com/utopis/open-ad-spy.git
cd open-ad-spy
chmod +x start.sh && ./start.sh
```

Then open **`http://localhost:8765`** in your browser and follow the 60-second setup wizard to paste your first competitor's Meta Page ID.

*(Windows: run `.\setup.ps1` then `docker compose up -d`.)*

---

## Optional · 1-Click Chrome Extension (Included!)

Track any brand straight from **Meta Ad Library** without copy-pasting Page IDs:

1. Open Chrome and go to **`chrome://extensions`**
2. Toggle **Developer mode** ON (top right)
3. Click **Load unpacked** and select the **`chrome-extension/`** folder inside this repo
4. Visit any brand on Meta Ad Library (`facebook.com/ads/library/...`) and click the floating **"Track in Open Ad Spy"** button — it auto-detects the Page ID and pre-fills your local Open Ad Spy instance!

---

## Want to Turn Those Winning Ads Into 100+ New AI Ads a Week?

Finding winning ads should be free. **Rebuilding them at scale with AI** is what we do inside the **[AI Commerce Community](https://ai-commerce-community.up.railway.app)**:
- **One Member API Key** plugging our ad engine & flip system into Claude, Antigravity, or Cursor
- **AI B-roll & agentic editing workflows** (zero UGC creators, zero reshoots)
- **Over 50% off frontier video models** + **free Hyperbeam beta** (commission-only creative strategists)
- **40+ 8- and 9-figure e-commerce operators** sharing what's working right now

👉 **[Check out the AI Commerce Community →](https://ai-commerce-community.up.railway.app)**

---

## License & Attribution
MIT License — see [LICENSE](LICENSE). Built on top of [`kalilfagundes/meta-ads-competitor-tracker`](https://github.com/kalilfagundes/meta-ads-competitor-tracker). Research use only; do not republish other brands' copyrighted creatives.
