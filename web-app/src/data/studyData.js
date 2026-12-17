export const SLIDES = [
  { id: 'executive', short: '1. Overview', title: 'Executive Verdict' },
  { id: 'rpm', short: '2. Channels', title: 'Channel Revenue (USA vs. Egypt)' },
  { id: 'region', short: '3. Egypt vs USA', title: 'Egypt vs. USA Account Strategy' },
  { id: 'costs', short: '4. Local vs Cloud', title: 'Local Workstation vs. Cloud & SaaS' },
  { id: 'hardware', short: '5. RTX 3080 Fit', title: 'Your Alienware R13 (RTX 3080) Audit' },
  { id: 'calculator', short: '6. Calculator', title: 'Interactive Profit & Stack Calculator' },
  { id: 'growth', short: '7. Growth Path', title: 'Multi-Platform Growth Path Simulator' },
  { id: 'specs', short: '8. Specs & Cadence', title: 'Publishing Specs, Safe Zone & Cadence' },
  { id: 'sources', short: '9. Sources', title: 'Source of Truth — Verified URLs' },
];

export const VERIFIED_SOURCES = {
  platforms: [
    {
      label: 'YouTube Partner Program Overview & Eligibility (Google Help)',
      url: 'https://support.google.com/youtube/answer/72851',
      tag: 'YouTube',
    },
    {
      label: 'TikTok Support Center (Creator Rewards & AIGC Disclosure)',
      url: 'https://support.tiktok.com',
      tag: 'TikTok',
    },
    {
      label: 'Facebook Content Monetization Policies (Meta Help)',
      url: 'https://www.facebook.com/help/publisher/611739707833075',
      tag: 'Facebook',
    },
    {
      label: 'Meta Approach to Labeling AI-Generated Content',
      url: 'https://about.fb.com/news/2024/04/meta-approach-to-labeling-ai-generated-content/',
      tag: 'Meta AI',
    },
    {
      label: 'Meta Business Help Center — AI Info Disclosure',
      url: 'https://www.facebook.com/business/help/650228743849764',
      tag: 'Meta Ads',
    },
  ],
  taxEnergy: [
    {
      label: 'IRS International Tax Treaties (U.S.–Egypt Treaty & W-8BEN)',
      url: 'https://www.irs.gov/businesses/international-businesses/tax-treaties',
      tag: 'IRS Tax',
    },
    {
      label: 'EgyptERA — Official Egyptian Electricity Tariff Schedule',
      url: 'https://www.egyptera.org/',
      tag: 'Egypt Power',
    },
  ],
  computeSaas: [
    {
      label: 'Google Colab Pricing & Compute Units',
      url: 'https://colab.research.google.com/signup/pricing',
      tag: 'Colab',
    },
    {
      label: 'RunPod Cloud GPU Pricing (RTX 4090, L40S, A100)',
      url: 'https://www.runpod.io/pricing',
      tag: 'RunPod',
    },
    {
      label: 'Vast.ai P2P GPU Marketplace Pricing',
      url: 'https://vast.ai/pricing',
      tag: 'Vast.ai',
    },
    {
      label: 'Blender Open Data (RTX 3080 Cycles OptiX Benchmarks)',
      url: 'https://opendata.blender.org/',
      tag: 'Blender',
    },
    {
      label: 'ElevenLabs Pricing Plans',
      url: 'https://elevenlabs.io/pricing',
      tag: 'Voice AI',
    },
    {
      label: 'Runway Pricing Plans',
      url: 'https://runwayml.com/pricing',
      tag: 'Video AI',
    },
    {
      label: 'HeyGen Pricing Plans',
      url: 'https://www.heygen.com/pricing',
      tag: 'Avatars',
    },
  ],
};

export const RPM_COMPARISON_DATA = [
  {
    platform: 'YouTube Long-Form',
    usaRpm: 4.5,
    egyptRpm: 0.3,
    usaRange: '$2.00 – $6.00+ ($10–$20+ Finance/Tech)',
    egyptRange: '$0.10 – $0.50 (up to ~$1.00 Finance)',
  },
  {
    platform: 'Facebook CMP',
    usaRpm: 1.8,
    egyptRpm: 0.06,
    usaRange: '$1.00 – $4.00+ (High-value niches)',
    egyptRange: '$0.02 – $0.10 (General local)',
  },
  {
    platform: 'TikTok Rewards (>60s)',
    usaRpm: 0.85,
    egyptRpm: 0,
    usaRange: '$0.40 – $1.50+ per qualified view',
    egyptRange: '$0.00 (Egypt ineligible)',
  },
  {
    platform: 'YouTube Shorts',
    usaRpm: 0.1,
    egyptRpm: 0.02,
    usaRange: '$0.05 – $0.15 (up to $0.30)',
    egyptRange: '$0.01 – $0.03',
  },
  {
    platform: 'Instagram Reels',
    usaRpm: 0,
    egyptRpm: 0,
    usaRange: 'No broad per-view share (Sponsors/Gifts)',
    egyptRange: 'No broad per-view share (Sponsors/Gifts)',
  },
];

export const TAX_COMPARISON_DATA = [
  { scenario: 'Egypt + W-8BEN Treaty', rate: 15, scope: 'US views only (0% non-US)' },
  { scenario: 'Egypt (No Treaty Claim)', rate: 30, scope: 'US views only' },
  { scenario: 'No Tax Form Submitted', rate: 24, scope: 'Worldwide total revenue' },
];

export const PRODUCTION_COST_DATA = [
  { name: 'Local RTX 3080 (Egypt Power)', monthlyUsd: 2.5, category: 'Local', note: '~4h/day @ 2.58–2.74 EGP/kWh' },
  { name: 'Local RTX 3080 (US Power)', monthlyUsd: 7.2, category: 'Local', note: '~4h/day @ $0.15/kWh' },
  { name: 'Google Colab Pro (100 CU)', monthlyUsd: 10, category: 'Cloud', note: '100 CU / 90-day expiry' },
  { name: 'RunPod RTX 4090 (25h/mo)', monthlyUsd: 22, category: 'Cloud', note: '24GB VRAM + Network Vol' },
  { name: 'Hybrid 80/20 Stack (Rec.)', monthlyUsd: 25, category: 'Hybrid', note: 'Local PC + Cloud/SaaS burst' },
  { name: 'Google Colab Pro+ (600 CU)', monthlyUsd: 50, category: 'Cloud', note: '600 CU + background run' },
  { name: 'Lean SaaS Websites', monthlyUsd: 55, category: 'SaaS', note: 'Starter tiers (~$39–$68)' },
  { name: 'Pro SaaS Websites', monthlyUsd: 145, category: 'SaaS', note: 'Daily output (~$117–$166)' },
];

export const HARDWARE_FIT_DATA = [
  { workload: 'Blender Cycles OptiX', score: 95, speed: '4,200–4,700+ score (2× CUDA)', status: 'Excellent' },
  { workload: 'Editing & Upscaling', score: 92, speed: 'i9-12900F + NVENC smooth', status: 'Excellent' },
  { workload: 'ComfyUI Flux.1 GGUF', score: 84, speed: '~30–50s / 1024px (Q4/Q5)', status: 'Strong' },
  { workload: 'ComfyUI LTX-Video', score: 80, speed: '~2–3 min / 2–5s clip (<9GB)', status: 'Very Good' },
  { workload: 'Wan 14B / Hunyuan 13B', score: 40, speed: '15–30 min @ 480p (OOM @ 720p)', status: 'Tight / Slow' },
];

export const CADENCE_DATA = [
  { tier: 'Minimum Viable', longForm: 2, shortForm: 8, totalUploads: 36 },
  { tier: 'Sweet Spot (Rec.)', longForm: 4, shortForm: 16, totalUploads: 72 },
  { tier: 'Scale Phase (Mo 4+)', longForm: 8, shortForm: 28, totalUploads: 128 },
];

export const STACK_OPTIONS = [
  { id: 'hybrid', label: 'Hybrid Local (RTX 3080 + Burst)', cost: 25, desc: '80% local Blender/ComfyUI + 20% RunPod/Kling/ElevenLabs' },
  { id: 'local-eg', label: '100% Local RTX 3080 (Egypt Power)', cost: 2.5, desc: '~4h/day @ Egypt >1,000 kWh tariff (2.58–2.74 EGP/kWh)' },
  { id: 'local-us', label: '100% Local RTX 3080 (US Power)', cost: 7.2, desc: '~4h/day @ US avg $0.15/kWh' },
  { id: 'runpod', label: 'RunPod RTX 4090 (25 hrs/mo)', cost: 22, desc: '24GB VRAM (~$0.34–$0.89/hr + storage)' },
  { id: 'colab', label: 'Google Colab Pro+ (600 CU)', cost: 50, desc: '600 compute units + background run' },
  { id: 'saas-lean', label: 'Lean SaaS Websites', cost: 55, desc: 'ElevenLabs + Runway + Kling + Midjourney starter' },
  { id: 'saas-pro', label: 'Pro SaaS Websites', cost: 145, desc: 'Pro tiers across Runway, Kling, HeyGen, ElevenLabs' },
];
