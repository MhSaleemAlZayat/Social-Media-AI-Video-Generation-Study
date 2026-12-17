# Interactive Calculator — Detailed Feature & Formula Specification

This document defines the exact mathematical formulas, edge cases, and chart display rules used by [SlideCalculator.jsx](../../web-app/src/components/slides/SlideCalculator.jsx) so every figure in the UI is transparent, deterministic, and bug-free.

---

## 1. User Inputs

| Variable | Control | Range / Options | Default |
| :--- | :--- | :--- | :--- |
| `strategy` | Region & Account Strategy | `egypt-english`, `egypt-arabic`, `usa-english` | `egypt-english` |
| `stackId` | AI Production Methodology | `hybrid`, `local-eg`, `local-us`, `runpod`, `colab`, `saas-lean`, `saas-pro` | `hybrid` |
| `nicheMult` | Niche RPM Multiplier | `0.8` (General), `1.2` (Tech/AI/History), `2.4` (Finance/SaaS) | `1.2` |
| `longCount` | Long-Form Videos / Month | `0` – `12` | `4` |
| `longViews` | Avg Views / Long Video | `1,000` – `150,000` | `15,000` |
| `shortCount` | Short-Form Videos / Month | `0` – `40` | `16` |
| `shortViews` | Avg Views / Short Video | `1,000` – `300,000` | `30,000` |
| `w8ben` | U.S.–Egypt Tax Treaty Toggle | `true` (15%) / `false` (30%) — non-US strategies only | `true` |

Derived view totals:
* `totalLongViews = longCount × longViews`
* `totalShortViews = shortCount × shortViews`

---

## 2. Base RPM Table (USD per 1,000 Views)

| Platform Base Rate | `egypt-english` | `egypt-arabic` | `usa-english` | Niche Multiplier Rule |
| :--- | :---: | :---: | :---: | :--- |
| `ytLongBase` | `$4.00` | `$0.30` | `$4.50` | `ytLongRpm = ytLongBase × nicheMult` |
| `ytShortBase` | `$0.10` | `$0.02` | `$0.12` | `ytShortRpm = ytShortBase × min(nicheMult, 1.5)` |
| `fbLongBase` | `$1.20` | `$0.06` | `$1.50` | `fbLongRpm = fbLongBase × min(nicheMult, 1.8)` |
| `fbReelBase` | `$0.08` | `$0.015` | `$0.10` | `fbReelRpm = fbReelBase × min(nicheMult, 1.4)` |
| `tiktokBase` | `$0.00` *(Ineligible)* | `$0.00` *(Ineligible)* | `$0.80` | `tiktokEffectiveRpm = tiktokBase × 0.50 × min(nicheMult, 1.5)` |
| `usViewerShare` | `0.65` (65%) | `0.10` (10% diaspora) | `0.00` *(Domestic W-9)* | Used only for foreign YouTube royalty withholding |

---

## 3. Channel Revenue Formulas

1. **YouTube Long-Form (`ytLongRev`)** — independent of Shorts sliders:
   $$\text{ytLongRev} = \frac{\text{totalLongViews}}{1000} \times \text{ytLongRpm}$$

2. **YouTube Shorts (`ytShortRev`)**:
   $$\text{ytShortRev} = \frac{\text{totalShortViews}}{1000} \times \text{ytShortRpm}$$

3. **Facebook Content Monetization (`fbRev`)** — combines 35% cross-posted long-form reach + Reels views:
   $$\text{fbRev} = \left(\frac{\text{totalLongViews} \times 0.35}{1000} \times \text{fbLongRpm}\right) + \left(\frac{\text{totalShortViews}}{1000} \times \text{fbReelRpm}\right)$$

4. **TikTok Creator Rewards (`tiktokRev`)**:
   * **Egypt Account (`egypt-english` or `egypt-arabic`):** Strictly `$0` (`tiktokEligible = false`), displayed on the chart as **`N/A (EG)`** so it is never mistaken for a broken slider.
   * **USA Account (`usa-english`):** `tiktokEligible = true`, applying a **50% qualified-view filter** (only ~40%–60% of raw views on >60s videos qualify):
     $$\text{tiktokRev} = \frac{\text{totalShortViews}}{1000} \times \text{tiktokEffectiveRpm}$$

5. **Gross Revenue (`grossRev`)**:
   $$\text{grossRev} = \text{ytLongRev} + \text{ytShortRev} + \text{fbRev} + \text{tiktokRev}$$

---

## 4. Production Cost & Tax Formulas

### Dynamic Production Cost (`dynamicCost`)
Baseline workload = `4 long × 3 + 16 short × 0.5 = 20 units`, so:
$$\text{volumeRatio} = \frac{\text{longCount} \times 3 + \text{shortCount} \times 0.5}{20}$$

* **Usage-Based (`local-eg`, `local-us`, `runpod`):** `dynamicCost = baseCost × volumeRatio` (`$0` when 0 videos).
* **Hybrid (`hybrid`):** `dynamicCost = 10 + (15 × volumeRatio)` (base voice/storage + variable local/cloud burst).
* **Fixed Subscriptions (`colab`, `saas-lean`, `saas-pro`):** `baseCost` up to `1.25×` volume; above `1.25×`, adds credit overage: `baseCost × (1 + (volumeRatio - 1.25) × 0.5)`.

### Foreign US Royalty Withholding (`taxWithholding`)
* **USA Account (`usa-english`):** `$0` foreign withholding (domestic US tax filing applies).
* **Egypt Accounts (`egypt-english`, `egypt-arabic`):**
  $$\text{taxWithholding} = (\text{ytLongRev} + \text{ytShortRev}) \times \text{usViewerShare} \times (0.15\text{ if W-8BEN else }0.30)$$

### Net Profit, Break-Even & Watch Hours
* $\text{netProfit} = \text{grossRev} - \text{dynamicCost} - \text{taxWithholding}$
* $\text{breakEvenLongViews} = \lceil (\text{dynamicCost} / \text{ytLongRpm}) \times 1000 \rceil$
* $\text{monthlyWatchHours} = \text{round}((\text{totalLongViews} \times 4.5) / 60)$

---

## 5. Chart Display Rules (Anti-Confusion Guarantees)
1. **Exact Value Labels Above Every Bar:** Every bar prints its exact dollar figure (`$288`, `$76`, `$25`, `$34`), using 2 decimal places for small non-zero values under `$10` (e.g., `$0.50` vs. `$0.99`) so toggling `W-8BEN` is always immediately visible even on low-RPM Egyptian Arabic scenarios.
2. **Dedicated `US Tax` Bar on the Chart:** Plotted in rose (`#e11d48`) right next to `Tool Cost` with its active rate (`15%` with W-8BEN treaty vs. `30%` without treaty, or `W-9` for US accounts), so toggling the W-8BEN checkbox visibly updates both the chart and Net Profit in real time.
3. **Explicit TikTok Status Label:** When an Egypt account strategy is active, the TikTok bar prints **`N/A (EG)`** (`غير متاح` in Arabic) and displays a tooltip explaining that Egypt is ineligible for TikTok Creator Rewards—switching to **USA Acct** immediately activates live TikTok calculations.
4. **Live Formula Breakdown Strip:** Displayed directly beneath the chart so users can verify every channel's exact `Views × Effective RPM = $` math, Cost, and US Tax withholding in real time.
