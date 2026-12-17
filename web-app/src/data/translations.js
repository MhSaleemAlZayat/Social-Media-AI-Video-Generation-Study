export const UI_TEXT = {
  en: {
    brandTitle: 'AI Video Feasibility Study',
    brandSub: 'Egypt vs. USA · Social Media Deck',
    sourcesBtn: 'Sources',
    darkBtn: 'Dark',
    lightBtn: 'Light',
    langToggle: 'العربية',
    prevSlide: 'Previous',
    nextSlide: 'Next Slide',
    slideOf: (i, total) => `Slide ${i} / ${total}`,
    keysHint: 'Use ← / → keys',
    viewDetails: 'View Full Details',
    assumptionsBtn: 'Assumptions',
    resetBtn: 'Reset',
    closeBtn: 'Close',
    sourcesHeading: 'Source of Truth — Verified URLs',
    slides: [
      { id: 'executive', short: '1. Overview', title: 'Executive Verdict' },
      { id: 'rpm', short: '2. Channels', title: 'Channel Revenue (USA vs. Egypt)' },
      { id: 'region', short: '3. Egypt vs USA', title: 'Egypt vs. USA Account Strategy' },
      { id: 'costs', short: '4. Local vs Cloud', title: 'Local Workstation vs. Cloud & SaaS' },
      { id: 'hardware', short: '5. RTX 3080 Fit', title: 'Your Alienware R13 (RTX 3080) Audit' },
      { id: 'calculator', short: '6. Calculator', title: 'Interactive Profit & Stack Calculator' },
      { id: 'growth', short: '7. Growth Path', title: 'Multi-Platform Growth Path Simulator' },
      { id: 'specs', short: '8. Specs & Cadence', title: 'Publishing Specs, Safe Zone & Cadence' },
      { id: 'sources', short: '9. Sources', title: 'Source of Truth — Verified URLs' },
    ],
  },
  ar: {
    brandTitle: 'دراسة جدوى فيديوهات الذكاء الاصطناعي',
    brandSub: 'مصر مقابل أمريكا · عرض تفاعلي',
    sourcesBtn: 'المصادر',
    darkBtn: 'داكن',
    lightBtn: 'فاتح',
    langToggle: 'English',
    prevSlide: 'السابق',
    nextSlide: 'الشريحة التالية',
    slideOf: (i, total) => `الشريحة ${i} / ${total}`,
    keysHint: 'استخدم أسهم ← / →',
    viewDetails: 'عرض التفاصيل الكاملة',
    assumptionsBtn: 'الافتراضات',
    resetBtn: 'إعادة ضبط',
    closeBtn: 'إغلاق',
    sourcesHeading: 'مصادر المعلومات الموثقة (الروابط الرسمية)',
    slides: [
      { id: 'executive', short: '1. الملخص', title: 'الخلاصة التنفيذية' },
      { id: 'rpm', short: '2. المنصات', title: 'مقارنة عوائد المنصات (أمريكا مقابل مصر)' },
      { id: 'region', short: '3. مصر وأمريكا', title: 'استراتيجية الحسابات: مصر مقابل أمريكا' },
      { id: 'costs', short: '4. محلي وسحابي', title: 'جهازك المحلي مقابل السحابة والمواقع' },
      { id: 'hardware', short: '5. أداء RTX 3080', title: 'تقييم جهاز Alienware R13 (RTX 3080)' },
      { id: 'calculator', short: '6. الحاسبة', title: 'حاسبة الأرباح والتكاليف التفاعلية' },
      { id: 'growth', short: '7. مسار النمو', title: 'محاكي مسار نمو المنصات والوصول للدخل' },
      { id: 'specs', short: '8. المواصفات', title: 'مواصفات النشر والمنطقة الآمنة والجدول' },
      { id: 'sources', short: '9. المصادر', title: 'مصادر المعلومات الموثقة' },
    ],
  },
};

export function getLocalizedRpmData(lang) {
  if (lang === 'ar') {
    return [
      { platform: 'يوتيوب طويل', usaRpm: 4.5, egyptRpm: 0.3 },
      { platform: 'فيسبوك CMP', usaRpm: 1.8, egyptRpm: 0.06 },
      { platform: 'تيك توك (>60ث)', usaRpm: 0.85, egyptRpm: 0 },
      { platform: 'يوتيوب شورتس', usaRpm: 0.1, egyptRpm: 0.02 },
      { platform: 'إنستغرام ريلز', usaRpm: 0, egyptRpm: 0 },
    ];
  }
  return [
    { platform: 'YouTube Long-Form', usaRpm: 4.5, egyptRpm: 0.3 },
    { platform: 'Facebook CMP', usaRpm: 1.8, egyptRpm: 0.06 },
    { platform: 'TikTok Rewards (>60s)', usaRpm: 0.85, egyptRpm: 0 },
    { platform: 'YouTube Shorts', usaRpm: 0.1, egyptRpm: 0.02 },
    { platform: 'Instagram Reels', usaRpm: 0, egyptRpm: 0 },
  ];
}

export function getLocalizedTaxData(lang) {
  if (lang === 'ar') {
    return [
      { scenario: 'مصر + معاهدة W-8BEN', rate: 15, scope: 'مشاهدات أمريكا فقط (0% لغير أمريكا)' },
      { scenario: 'مصر (بدون طلب المعاهدة)', rate: 30, scope: 'مشاهدات أمريكا فقط' },
      { scenario: 'بدون تقديم نموذج ضريبي', rate: 24, scope: 'إجمالي الأرباح العالمية' },
    ];
  }
  return [
    { scenario: 'Egypt + W-8BEN Treaty', rate: 15, scope: 'US views only (0% non-US)' },
    { scenario: 'Egypt (No Treaty Claim)', rate: 30, scope: 'US views only' },
    { scenario: 'No Tax Form Submitted', rate: 24, scope: 'Worldwide total revenue' },
  ];
}

export function getLocalizedCostData(lang) {
  if (lang === 'ar') {
    return [
      { name: 'RTX 3080 محلي (كهرباء مصر)', monthlyUsd: 2.5, category: 'Local', note: '~4 ساعات/يوم (2.58–2.74 ج.م/ك.و.س)' },
      { name: 'RTX 3080 محلي (كهرباء أمريكا)', monthlyUsd: 7.2, category: 'Local', note: '~4 ساعات/يوم ($0.15/ك.و.س)' },
      { name: 'Google Colab Pro (100 وحدة)', monthlyUsd: 10, category: 'Cloud', note: 'تنتهي خلال 90 يوماً' },
      { name: 'RunPod RTX 4090 (25 ساعة/شهر)', monthlyUsd: 22, category: 'Cloud', note: '24 جيجا VRAM + تخزين' },
      { name: 'النظام الهجين 80/20 (موصى به)', monthlyUsd: 25, category: 'Hybrid', note: 'جهازك المحلي + دعم سحابي' },
      { name: 'Google Colab Pro+ (600 وحدة)', monthlyUsd: 50, category: 'Cloud', note: '600 وحدة + تشغيل بالخلفية' },
      { name: 'مواقع SaaS (باقة أساسية)', monthlyUsd: 55, category: 'SaaS', note: 'باقات البداية (~$39–$68)' },
      { name: 'مواقع SaaS (باقة احترافية)', monthlyUsd: 145, category: 'SaaS', note: 'إنتاج يومي (~$117–$166)' },
    ];
  }
  return [
    { name: 'Local RTX 3080 (Egypt Power)', monthlyUsd: 2.5, category: 'Local', note: '~4h/day @ 2.58–2.74 EGP/kWh' },
    { name: 'Local RTX 3080 (US Power)', monthlyUsd: 7.2, category: 'Local', note: '~4h/day @ $0.15/kWh' },
    { name: 'Google Colab Pro (100 CU)', monthlyUsd: 10, category: 'Cloud', note: '100 CU / 90-day expiry' },
    { name: 'RunPod RTX 4090 (25h/mo)', monthlyUsd: 22, category: 'Cloud', note: '24GB VRAM + Network Vol' },
    { name: 'Hybrid 80/20 Stack (Rec.)', monthlyUsd: 25, category: 'Hybrid', note: 'Local PC + Cloud/SaaS burst' },
    { name: 'Google Colab Pro+ (600 CU)', monthlyUsd: 50, category: 'Cloud', note: '600 CU + background run' },
    { name: 'Lean SaaS Websites', monthlyUsd: 55, category: 'SaaS', note: 'Starter tiers (~$39–$68)' },
    { name: 'Pro SaaS Websites', monthlyUsd: 145, category: 'SaaS', note: 'Daily output (~$117–$166)' },
  ];
}

export function getLocalizedHardwareData(lang) {
  if (lang === 'ar') {
    return [
      { workload: 'Blender Cycles OptiX', score: 95, speed: '4,200–4,700+ نقطة (ضعف CUDA)', status: 'ممتاز' },
      { workload: 'المونتاج ورفع الجودة', score: 92, speed: 'i9-12900F + NVENC سلس جداً', status: 'ممتاز' },
      { workload: 'صور ComfyUI Flux GGUF', score: 84, speed: '~30–50 ثانية / 1024px', status: 'قوي' },
      { workload: 'فيديو LTX-Video', score: 80, speed: '~2–3 دقائق لمقطع 2–5ث (<9GB)', status: 'جيد جداً' },
      { workload: 'فيديو Wan 14B / Hunyuan', score: 40, speed: '15–30 دقيقة بدقة 480p (محدود)', status: 'بطيء / ضيق' },
    ];
  }
  return [
    { workload: 'Blender Cycles OptiX', score: 95, speed: '4,200–4,700+ score (2× CUDA)', status: 'Excellent' },
    { workload: 'Editing & Upscaling', score: 92, speed: 'i9-12900F + NVENC smooth', status: 'Excellent' },
    { workload: 'ComfyUI Flux.1 GGUF', score: 84, speed: '~30–50s / 1024px (Q4/Q5)', status: 'Strong' },
    { workload: 'ComfyUI LTX-Video', score: 80, speed: '~2–3 min / 2–5s clip (<9GB)', status: 'Very Good' },
    { workload: 'Wan 14B / Hunyuan 13B', score: 40, speed: '15–30 min @ 480p (OOM @ 720p)', status: 'Tight / Slow' },
  ];
}

export function getLocalizedCadenceData(lang) {
  if (lang === 'ar') {
    return [
      { tier: 'الحد الأدنى', longForm: 2, shortForm: 8, totalUploads: 36 },
      { tier: 'المعدل المثالي (موصى به)', longForm: 4, shortForm: 16, totalUploads: 72 },
      { tier: 'مرحلة التوسع (شهر 4+)', longForm: 8, shortForm: 28, totalUploads: 128 },
    ];
  }
  return [
    { tier: 'Minimum Viable', longForm: 2, shortForm: 8, totalUploads: 36 },
    { tier: 'Sweet Spot (Rec.)', longForm: 4, shortForm: 16, totalUploads: 72 },
    { tier: 'Scale Phase (Mo 4+)', longForm: 8, shortForm: 28, totalUploads: 128 },
  ];
}

export function getLocalizedStackOptions(lang) {
  if (lang === 'ar') {
    return [
      { id: 'hybrid', label: 'النظام الهجين (RTX 3080 + دعم سحابي)', cost: 25, desc: '80% محلي عبر Blender/ComfyUI + 20% عبر RunPod أو Kling/ElevenLabs' },
      { id: 'local-eg', label: '100% محلي RTX 3080 (كهرباء مصر)', cost: 2.5, desc: '~4 ساعات/يوم بشريحة مصر العليا (2.58–2.74 ج.م/ك.و.س)' },
      { id: 'local-us', label: '100% محلي RTX 3080 (كهرباء أمريكا)', cost: 7.2, desc: '~4 ساعات/يوم بمتوسط أمريكا ($0.15/ك.و.س)' },
      { id: 'runpod', label: 'RunPod RTX 4090 (25 ساعة/شهر)', cost: 22, desc: '24 جيجا VRAM (~$0.34–$0.89/ساعة + تخزين)' },
      { id: 'colab', label: 'Google Colab Pro+ (600 وحدة)', cost: 50, desc: '600 وحدة حوسبة + تشغيل في الخلفية' },
      { id: 'saas-lean', label: 'مواقع SaaS (باقة أساسية)', cost: 55, desc: 'باقات البداية في ElevenLabs و Runway و Kling و Midjourney' },
      { id: 'saas-pro', label: 'مواقع SaaS (باقة احترافية)', cost: 145, desc: 'باقات احترافية في Runway و Kling و HeyGen و ElevenLabs' },
    ];
  }
  return [
    { id: 'hybrid', label: 'Hybrid Local (RTX 3080 + Burst)', cost: 25, desc: '80% local Blender/ComfyUI + 20% RunPod/Kling/ElevenLabs' },
    { id: 'local-eg', label: '100% Local RTX 3080 (Egypt Power)', cost: 2.5, desc: '~4h/day @ Egypt >1,000 kWh tariff (2.58–2.74 EGP/kWh)' },
    { id: 'local-us', label: '100% Local RTX 3080 (US Power)', cost: 7.2, desc: '~4h/day @ US avg $0.15/kWh' },
    { id: 'runpod', label: 'RunPod RTX 4090 (25 hrs/mo)', cost: 22, desc: '24GB VRAM (~$0.34–$0.89/hr + storage)' },
    { id: 'colab', label: 'Google Colab Pro+ (600 CU)', cost: 50, desc: '600 compute units + background run' },
    { id: 'saas-lean', label: 'Lean SaaS Websites', cost: 55, desc: 'ElevenLabs + Runway + Kling + Midjourney starter' },
    { id: 'saas-pro', label: 'Pro SaaS Websites', cost: 145, desc: 'Pro tiers across Runway, Kling, HeyGen, ElevenLabs' },
  ];
}
