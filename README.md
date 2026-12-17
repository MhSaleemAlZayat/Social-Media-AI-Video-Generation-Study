# Social Media AI Video Generation Feasibility Study

An interactive **React + Vite slide-deck web application** and full consultant feasibility study evaluating a small-scale AI video production venture across **YouTube, Facebook, TikTok, and Instagram**, comparing **Egypt vs. USA** account/tax strategies and **Local Workstation (Alienware R13 · RTX 3080 10 GB)** vs. **Cloud GPUs (Google Colab, RunPod, Vast.ai)** and **Hosted SaaS AI Tools**.

**Live Demo (GitHub Pages):** https://mhsaleemalzayat.github.io/Social-Media-AI-Video-Generation-Study/

---

## Documentation & Specifications

* **Full Feasibility Study Report:** [docs/feature/Social-Media-AI-Video-Generation-Study.md](docs/feature/Social-Media-AI-Video-Generation-Study.md)
* **Interactive Calculator Formulas & Spec:** [docs/feature/CALCULATOR_SPEC.md](docs/feature/CALCULATOR_SPEC.md)
* **GitHub Pages Deployment Workflow:** [.github/workflows/deploy.yaml](.github/workflows/deploy.yaml)

---

## Application Features

* **9-Slide Presentation Deck:** Clean Keynote-inspired slide navigation with sticky quick-jump header pills, `Previous` / `Next` controls, progress bar, and keyboard arrow (`←` / `→`) navigation.
* **Bilingual Support (English & العربية):** Instant one-click switch between **English (`LTR`)** and **Arabic (`RTL`)** across all slides, charts, calculator controls, modals, and tooltips.
* **Light & Dark Themes:** High-contrast Light and Dark themes persisted in `localStorage`.
* **Chart-First Comparisons (Recharts) + Deep-Dive Modals:** Every comparison slide features interactive charts and a **"View Full Details"** pop-up containing full tables, compliance rules, and verified official URLs.
* **Interactive Profit & Stack Calculator (Slide 6):** Simulates gross revenue, dynamic production costs, **U.S.–Egypt Tax Treaty (`W-8BEN` 15% vs. 30%)** withholding, net profit, break-even views, and monthly watch hours—with hover descriptions, bilingual `ⓘ` info modals, and a live formula strip.
* **Multi-Platform Growth Path Simulator (Slide 7):** Multi-line curve chart modeling **YouTube, Facebook, TikTok, and Instagram** growth from Month 1 (`4 Long-Form + 10 Shorts/Reels`) across followers, monthly income, and 12-month view trajectories, with estimated monetization unlock months.
* **Source of Truth Hub (Slide 9):** Direct directory of all **14 verified official reference URLs** (YouTube Help, TikTok Support, Meta Help & Transparency, IRS Tax Treaties, EgyptERA, Google Colab, RunPod, Vast.ai, Blender Open Data, ElevenLabs, Runway, HeyGen).

---

## Slide Deck Overview

| Slide | Section | Highlights |
| :---: | :--- | :--- |
| **1** | **Executive Verdict** | Strategic KPIs, Egypt vs. USA geo insight, Hybrid 80/20 stack verdict |
| **2** | **Channel Revenue (USA vs. Egypt)** | Grouped RPM bar chart across YouTube, Facebook CMP, TikTok Rewards, Shorts & IG |
| **3** | **Egypt vs. USA Account Strategy** | `W-8BEN` tax withholding chart (`15%` vs. `30%` vs. `24%`) & TikTok KYC risk analysis |
| **4** | **Local vs. Cloud & SaaS Costs** | Monthly cost comparison: Local RTX 3080 (EG/US power), Hybrid, Colab, RunPod, SaaS |
| **5** | **Alienware R13 (RTX 3080) Audit** | Suitability chart for Blender Cycles OptiX, Flux GGUF, LTX-Video, Wan/Hunyuan 14B |
| **6** | **Interactive Profit Calculator** | Live region, niche, volume, stack cost & `W-8BEN` simulator with real-time bar chart |
| **7** | **Multi-Platform Growth Path** | Multi-line curve simulator for YouTube, Facebook, TikTok & Instagram from Month 1 |
| **8** | **Publishing Specs & Cadence** | `9:16` (`900×1400`) safe-zone diagram, AI disclosure rules & monthly cadence tiers |
| **9** | **Source of Truth** | 14 categorized official documentation, pricing, and regulatory URLs |

---

## Tech Stack

* **Frontend:** React 18 + Vite 6
* **Charts:** Recharts
* **Icons:** Lucide React
* **CI/CD:** GitHub Actions → GitHub Pages

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yaml                           # Automated GitHub Pages build & deploy
├── docs/
│   └── feature/
│       ├── CALCULATOR_SPEC.md                    # Exact calculator formulas & display rules
│       └── Social-Media-AI-Video-Generation-Study.md  # Complete feasibility study report
├── web-app/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js                            # Auto-configures base path for GitHub Pages
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── theme.css                             # Light/Dark & LTR/RTL theme tokens
│       ├── data/
│       │   ├── studyData.js                      # Verified benchmarks & Source URLs
│       │   └── translations.js                   # English & Arabic localization
│       └── components/
│           ├── Header.jsx
│           ├── SlideFooter.jsx
│           ├── DetailModal.jsx
│           └── slides/
│               ├── SlideExecutive.jsx
│               ├── SlideChannelRpm.jsx
│               ├── SlideEgyptVsUsa.jsx
│               ├── SlideCostCompare.jsx
│               ├── SlideHardwareFit.jsx
│               ├── SlideCalculator.jsx
│               ├── SlideGrowthPath.jsx
│               ├── SlideSpecsCadence.jsx
│               └── SlideSources.jsx
├── .gitignore
└── README.md
```

---

## Getting Started Locally

### Prerequisites
* Node.js 20+ and npm

### Run Development Server
```bash
cd web-app
npm install
npm run dev
```
The app opens automatically at `http://localhost:5173`.

### Build for Production
```bash
cd web-app
npm run build
npm run preview
```

---

## Deployment (GitHub Pages)

Pushing or merging changes into the `main` branch automatically triggers [.github/workflows/deploy.yaml](.github/workflows/deploy.yaml), which builds `web-app/dist` with the repository base path and deploys to GitHub Pages. Make sure **Settings → Pages → Source** is set to **GitHub Actions** in your repository settings.
