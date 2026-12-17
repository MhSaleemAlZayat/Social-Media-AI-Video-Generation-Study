import React, { useState, useMemo } from 'react';
import { FileText, RotateCcw, Info } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  LabelList,
} from 'recharts';
import { VERIFIED_SOURCES } from '../../data/studyData';
import { UI_TEXT, getLocalizedStackOptions } from '../../data/translations';

export default function SlideCalculator({ lang, onOpenDetails }) {
  const ar = lang === 'ar';
  const t = UI_TEXT[lang];
  const stackOptions = getLocalizedStackOptions(lang);

  const strategies = [
    {
      id: 'egypt-english',
      label: ar ? 'حساب مصري ← جمهور أمريكا/إنجليزي (موصى به)' : 'Egypt Acct → US/English (Rec.)',
      tipEn: 'Legitimate Egyptian account publishing English content for Tier-1 viewers (USA/UK/CA). Earns US RPM on YouTube & FB with zero ban risk.',
      tipAr: 'حساب مصري رسمي ينشر محتوى إنجليزياً للجمهور الغربي (أمريكا/بريطانيا/كندا). يحقق عوائد أمريكا على يوتيوب وفيسبوك بدون أي مخاطر حظر.',
      detailEn: 'You register legally with your Egyptian ID and AdSense, claim the 15% U.S.–Egypt Tax Treaty (W-8BEN), and create English videos targeting Tier-1 viewers. On YouTube & Facebook, payouts follow viewer location—not account country. TikTok Creator Rewards remains ineligible in Egypt.',
      detailAr: 'تسجّل بشكل قانوني بهويتك المصرية في AdSense وتفعّل معاهدة الضرائب (15% عبر W-8BEN)، وتنتج فيديوهات بالإنجليزية للجمهور الغربي. على يوتيوب وفيسبوك، الأرباح تعتمد على بلد المشاهد وليس بلد الحساب. مكافآت تيك توك تبقى غير متاحة لمصر.',
    },
    {
      id: 'egypt-arabic',
      label: ar ? 'حساب مصري ← جمهور عربي محلي' : 'Egypt Acct → Local Arabic',
      tipEn: 'Egyptian account targeting local Arabic viewers. Easier local cultural fit, but ad RPM is 10×–15× lower ($0.10–$0.50 on YouTube).',
      tipAr: 'حساب مصري يستهدف الجمهور العربي المحلي. أسهل في التفاعل المحلي، لكن عائد الإعلانات أقل بـ 10×–15× ($0.10–$0.50 على يوتيوب).',
      detailEn: 'Lower local advertiser demand in Egypt results in ~$0.10–$0.50 YouTube Long-Form RPM and ~$0.02–$0.10 on Facebook. You need much higher view volumes to break even unless you monetize via local brand sponsorships.',
      detailAr: 'انخفاض أسعار الإعلانات محلياً في مصر يجعل عائد الألف مشاهدة على يوتيوب الطويل بين $0.10–$0.50 وعلى فيسبوك $0.02–$0.10. ستحتاج مشاهدات ضخمة للوصول لنقطة التعادل ما لم تعتمد على الرعايات المباشرة.',
    },
    {
      id: 'usa-english',
      label: ar ? 'حساب أمريكي (مقيم/LLC) ← جمهور أمريكا' : 'USA Acct (Resident/LLC) → US',
      tipEn: 'Compliant US resident or US LLC account. Unlocks TikTok Creator Rewards (>60s) & US banking, but requires valid US SSN/ITIN/EIN.',
      tipAr: 'حساب أمريكي نظامي (مقيم في أمريكا أو شركة LLC). يفتح مكافآت تيك توك (>60ث)، لكنه يتطلب رقم ضريبي أمريكي (SSN/ITIN/EIN) وبنك أمريكي.',
      detailEn: 'Only viable if you have a trusted US-resident co-founder or a legally compliant US LLC with proper IRS filings. Unlocks TikTok Creator Rewards (~$0.40–$1.50+ per qualified view on >60s videos) and TikTok Shop.',
      detailAr: 'خيار عملي فقط إذا كان لديك شريك مقيم في أمريكا أو شركة LLC نظامية مع إقرارات ضريبية أمريكية صحيحة. يفتح برنامج مكافآت تيك توك (~$0.40–$1.50+ لكل ألف مشاهدة مؤهلة) ومتجر تيك توك.',
    },
  ];

  const niches = [
    {
      mult: 0.8,
      label: ar ? 'ترفيه عام (0.8×)' : 'General Viral (0.8×)',
      tipEn: 'Broad entertainment, memes, facts, or viral clips. High view potential, lower advertiser bids (0.8× base RPM).',
      tipAr: 'الترفيه العام، الحقائق السريعة، والمقاطع الرائجة. فرص انتشار عالية لكن أسعار المعلنين أقل (0.8× من متوسط العائد).',
      detailEn: 'Examples: Fun facts, viral AI skits, compilations, broad storytelling. Easy to get views quickly, but advertisers pay less per 1,000 views because viewer buying intent is lower.',
      detailAr: 'أمثلة: الحقائق الغريبة، المقاطع الترفيهية بالذكاء الاصطناعي، والقصص العامة. يسهل حصد مشاهدات عالية سريعاً، لكن المعلنين يدفعون أقل لكل 1,000 مشاهدة لأن نية الشراء لدى المشاهد منخفضة.',
    },
    {
      mult: 1.2,
      label: ar ? 'تقنية / AI / تاريخ (1.2×)' : 'Tech / AI / History (1.2×)',
      tipEn: 'Educational explainers, AI tutorials, documentaries, science & history. Strong retention + above-average RPM (1.2×).',
      tipAr: 'الشروحات التقنية، أدوات الذكاء الاصطناعي، الوثائقيات، التاريخ والعلوم. احتفاظ قوي بالمشاهد وعائد أعلى من المتوسط (1.2×).',
      detailEn: 'Examples: AI tool walkthroughs, historical mini-documentaries, mystery explainers, Blender 3D visualizations. Ideal sweet spot for AI visuals—attracts tech/software advertisers and high-commission affiliate links.',
      detailAr: 'أمثلة: شرح أدوات الذكاء الاصطناعي، الوثائقيات التاريخية المصغرة، الألغاز، والتصور ثلاثي الأبعاد عبر Blender. أفضل توازن لمحتوى الذكاء الاصطناعي ويجذب معلني التقنية وروابط العمولة المرتفعة.',
    },
    {
      mult: 2.4,
      label: ar ? 'مال / SaaS (2.4×)' : 'Finance / SaaS (2.4×)',
      tipEn: 'Personal finance, investing, B2B software & business strategy. Highest advertiser competition and RPM (2.4×, $10–$20+ US).',
      tipAr: 'المال الشخصي، الاستثمار، برمجيات الأعمال (SaaS) وريادة الأعمال. أعلى منافسة إعلانية وأعلى عائد (2.4×، يصل $10–$20+ في أمريكا).',
      detailEn: 'Examples: Personal finance, investing breakdowns, SaaS reviews, business case studies. Commands the highest CPM/RPM on YouTube and Facebook, though accuracy is critical (avoid automated AI financial advice without human review).',
      detailAr: 'أمثلة: إدارة المال، تحليل الاستثمارات، مراجعات برامج الأعمال (SaaS)، ودراسات حالة الشركات. يحقق أعلى عائد على يوتيوب وفيسبوك، لكن الدقة والمراجعة البشرية إلزامية لتجنب قيود المحتوى المالي الحساس.',
    },
  ];

  const openBilingualInfo = (item) => {
    onOpenDetails({
      title: `${item.label}`,
      subtitle: ar ? 'شرح تفصيلي بالعربية والإنجليزية' : 'Bilingual Explanation (English & العربية)',
      sources: [VERIFIED_SOURCES.platforms[0], VERIFIED_SOURCES.taxEnergy[0]],
      content: (
        <div className="bilingual-grid">
          <div className="bilingual-box" dir="ltr">
            <h4>English Explanation</h4>
            <p>{item.detailEn}</p>
            <small>{item.tipEn}</small>
          </div>
          <div className="bilingual-box" dir="rtl">
            <h4>الشرح بالعربية</h4>
            <p>{item.detailAr}</p>
            <small>{item.tipAr}</small>
          </div>
        </div>
      ),
    });
  };

  const [strategy, setStrategy] = useState('egypt-english');
  const [stackId, setStackId] = useState('hybrid');
  const [nicheMult, setNicheMult] = useState(1.2);
  const [longCount, setLongCount] = useState(4);
  const [longViews, setLongViews] = useState(15000);
  const [shortCount, setShortCount] = useState(16);
  const [shortViews, setShortViews] = useState(30000);
  const [w8ben, setW8ben] = useState(true);

  const resetDefaults = () => {
    setStrategy('egypt-english');
    setStackId('hybrid');
    setNicheMult(1.2);
    setLongCount(4);
    setLongViews(15000);
    setShortCount(16);
    setShortViews(30000);
    setW8ben(true);
  };

  const calc = useMemo(() => {
    const stack = stackOptions.find((s) => s.id === stackId) || stackOptions[0];
    const totalLongViews = longCount * longViews;
    const totalShortViews = shortCount * shortViews;

    // Volume scaling relative to baseline (4 long + 16 shorts = 20 production units)
    const volumeUnits = longCount * 3 + shortCount * 0.5;
    const volumeRatio = volumeUnits / 20;

    let dynamicCost = stack.cost;
    if (volumeUnits === 0) {
      dynamicCost = stackId === 'local-eg' || stackId === 'local-us' || stackId === 'runpod' ? 0 : stack.cost;
    } else if (stackId === 'local-eg' || stackId === 'local-us' || stackId === 'runpod') {
      // Usage-based electricity or hourly cloud GPU scales directly with render volume
      dynamicCost = stack.cost * volumeRatio;
    } else if (stackId === 'hybrid') {
      // Base subscription ($10) + variable electricity/cloud burst ($15 at baseline)
      dynamicCost = 10 + 15 * volumeRatio;
    } else if (volumeRatio > 1.25) {
      // Fixed SaaS / Colab plans need extra credit packs at high volume
      dynamicCost = stack.cost * (1 + (volumeRatio - 1.25) * 0.5);
    }

    let ytLongBase = 4.0;
    let ytShortBase = 0.1;
    let fbLongBase = 1.2;
    let fbReelBase = 0.08;
    let tiktokBase = 0;
    let usViewerShare = 0.65;

    if (strategy === 'egypt-arabic') {
      ytLongBase = 0.3;
      ytShortBase = 0.02;
      fbLongBase = 0.06;
      fbReelBase = 0.015;
      tiktokBase = 0;
      usViewerShare = 0.1;
    } else if (strategy === 'usa-english') {
      ytLongBase = 4.5;
      ytShortBase = 0.12;
      fbLongBase = 1.5;
      fbReelBase = 0.1;
      tiktokBase = 0.8;
      usViewerShare = 0;
    }

    const ytLongRpm = ytLongBase * nicheMult;
    const ytShortRpm = ytShortBase * Math.min(nicheMult, 1.5);
    const fbLongRpm = fbLongBase * Math.min(nicheMult, 1.8);
    const fbReelRpm = fbReelBase * Math.min(nicheMult, 1.4);
    const tiktokEffectiveRpm = tiktokBase * 0.5 * Math.min(nicheMult, 1.5);

    const ytLongRev = (totalLongViews / 1000) * ytLongRpm;
    const ytShortRev = (totalShortViews / 1000) * ytShortRpm;
    const fbRev =
      ((totalLongViews * 0.35) / 1000) * fbLongRpm +
      (totalShortViews / 1000) * fbReelRpm;
    const tiktokRev = (totalShortViews / 1000) * tiktokEffectiveRpm;

    const grossRev = ytLongRev + ytShortRev + fbRev + tiktokRev;

    const taxRatePct = strategy === 'usa-english' ? 0 : w8ben ? 15 : 30;
    let taxWithholding = 0;
    if (strategy !== 'usa-english') {
      taxWithholding = (ytLongRev + ytShortRev) * usViewerShare * (taxRatePct / 100);
    }

    const netProfit = grossRev - dynamicCost - taxWithholding;
    const breakEvenLongViews = ytLongRpm > 0 ? Math.ceil((dynamicCost / ytLongRpm) * 1000) : 0;
    const monthlyWatchHours = Math.round((totalLongViews * 4.5) / 60);

    const fmtBar = (v) => {
      if (v === 0) return '$0';
      if (v < 10) return `$${v.toFixed(2)}`;
      return `$${Math.round(v)}`;
    };

    const tiktokEligible = strategy === 'usa-english';
    const chartData = [
      {
        name: ar ? 'يوتيوب طويل' : 'YT Long',
        value: Number(ytLongRev.toFixed(2)),
        fill: '#4f46e5',
        kind: ar ? 'دخل' : 'Revenue',
        label: fmtBar(ytLongRev),
        formula: `${(totalLongViews / 1000).toFixed(0)}k × $${ytLongRpm.toFixed(2)}`,
      },
      {
        name: ar ? 'فيسبوك' : 'Facebook',
        value: Number(fbRev.toFixed(2)),
        fill: '#0284c7',
        kind: ar ? 'دخل' : 'Revenue',
        label: fmtBar(fbRev),
        formula: `${((totalLongViews * 0.35) / 1000).toFixed(0)}k×$${fbLongRpm.toFixed(2)} + ${(totalShortViews / 1000).toFixed(0)}k×$${fbReelRpm.toFixed(2)}`,
      },
      {
        name: ar ? 'تيك توك' : 'TikTok',
        value: Number(tiktokRev.toFixed(2)),
        fill: tiktokEligible ? '#10b981' : '#94a3b8',
        kind: tiktokEligible ? (ar ? 'دخل (أمريكا)' : 'Revenue (US)') : (ar ? 'غير متاح في مصر' : 'Ineligible in Egypt'),
        label: tiktokEligible ? fmtBar(tiktokRev) : ar ? 'غير متاح' : 'N/A (EG)',
        formula: tiktokEligible
          ? `${(totalShortViews / 1000).toFixed(0)}k × $${tiktokEffectiveRpm.toFixed(2)} (50% qual.)`
          : ar
            ? 'مصر غير مؤهلة لمكافآت تيك توك'
            : 'Egypt ineligible (switch to USA Acct)',
      },
      {
        name: ar ? 'شورتس' : 'YT Shorts',
        value: Number(ytShortRev.toFixed(2)),
        fill: '#8b5cf6',
        kind: ar ? 'دخل' : 'Revenue',
        label: fmtBar(ytShortRev),
        formula: `${(totalShortViews / 1000).toFixed(0)}k × $${ytShortRpm.toFixed(2)}`,
      },
      {
        name: ar ? 'التكلفة' : 'Tool Cost',
        value: Number(dynamicCost.toFixed(2)),
        fill: '#f59e0b',
        kind: ar ? 'مصروف' : 'Expense',
        label: fmtBar(dynamicCost),
        formula: `${volumeRatio.toFixed(2)}× ${ar ? 'حجم إنتاج' : 'volume'}`,
      },
      {
        name: ar ? 'ضريبة أمريكا' : 'US Tax',
        value: Number(taxWithholding.toFixed(2)),
        fill: '#e11d48',
        kind: strategy === 'usa-english' ? (ar ? 'إقرار محلي W-9' : 'Domestic W-9') : (ar ? `استقطاع ${taxRatePct}%` : `${taxRatePct}% Withholding`),
        label: strategy === 'usa-english' ? 'W-9' : fmtBar(taxWithholding),
        formula:
          strategy === 'usa-english'
            ? ar
              ? 'إقرار ضريبي أمريكي محلي'
              : 'Filed via US W-9'
            : `${taxRatePct}% × ${Math.round(usViewerShare * 100)}% US YT`,
      },
    ];

    return {
      stack,
      dynamicCost,
      grossRev,
      taxWithholding,
      taxRatePct,
      netProfit,
      breakEvenLongViews,
      monthlyWatchHours,
      chartData,
      ytLongRpm,
      tiktokEligible,
    };
  }, [strategy, stackId, nicheMult, longCount, longViews, shortCount, shortViews, w8ben, ar, stackOptions]);

  const openFullDetails = () => {
    onOpenDetails({
      title: ar ? 'منهجية الحاسبة والافتراضات المالية' : 'Calculator Methodology & Financial Assumptions',
      subtitle: ar
        ? 'كيف يتم احتساب الأرباح والمشاهدات المؤهلة والضرائب وساعات المشاهدة'
        : 'How revenue, TikTok qualified views, tax withholding, and watch hours are computed',
      sources: [
        VERIFIED_SOURCES.platforms[0],
        VERIFIED_SOURCES.taxEnergy[0],
        VERIFIED_SOURCES.computeSaas[1],
      ],
      content: ar ? (
        <ul className="bullet-list">
          <li><strong>ساعات مشاهدة يوتيوب:</strong> تفترض متوسط مشاهدة 4.5 دقيقة (~50% احتفاظ على فيديو 8–10 دقائق). بلوغ 4,000 ساعة/سنة يتطلب ~333 ساعة/شهر.</li>
          <li><strong>فلتر تيك توك للمشاهدات المؤهلة:</strong> متاح فقط للحسابات الأمريكية/المؤهلة على فيديوهات &gt;60 ثانية، مع احتساب <strong>50% فقط</strong> من المشاهدات كمؤهلة (النطاق العملي 40%–60%).</li>
          <li><strong>معاهدة الضرائب (W-8BEN):</strong> تطبق استقطاع <strong>15%</strong> (بدل 30%) على حصة مشاهدات أمريكا فقط (~65% في القنوات الإنجليزية؛ 0% على مشاهدات باقي الدول).</li>
          <li><strong>تقدير متحفظ:</strong> لا تشمل الحاسبة أرباح التسويق بالعمولة أو الرعايات، مما يوضح لك الربحية الصافية من عوائد المنصات فقط.</li>
        </ul>
      ) : (
        <ul className="bullet-list">
          <li><strong>YouTube Long-Form Watch Hours:</strong> Assumes 4.5 minutes average view duration (~50% retention on an 8–10 min video). Crossing 4,000 watch hours/year requires ~333 watch hours/month.</li>
          <li><strong>TikTok Creator Rewards Filter:</strong> Only available for compliant US/eligible accounts on videos &gt;60s, and applies a <strong>50% qualified-view filter</strong> (industry benchmark: 40%–60% of raw views pass the 5-second unique viewer check).</li>
          <li><strong>U.S.–Egypt Tax Treaty (W-8BEN):</strong> Applies <strong>15% withholding</strong> (vs. 30% without treaty claim) strictly to the estimated US-viewer portion (~65% on English channels; 0% US withholding on non-US viewers).</li>
          <li><strong>Excluded Upside (Conservative Model):</strong> Affiliate links, digital products, and brand sponsorships are intentionally excluded so you see pure baseline ad/pool profitability.</li>
        </ul>
      ),
    });
  };

  const fmtUsd = (n) => {
    const abs = Math.abs(n);
    const sign = n < 0 ? '-' : '';
    if (abs > 0 && abs < 10) {
      return `${sign}$${abs.toFixed(2)}`;
    }
    return `${sign}$${abs.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
  };

  return (
    <>
      <div className="slide-top">
        <div>
          <div className="slide-eyebrow">{ar ? 'الشريحة 06 · المحاكي التفاعلي' : 'Slide 06 · Interactive Simulator'}</div>
          <h1>{ar ? 'حاسبة الأرباح والمنصات وتكلفة الذكاء الاصطناعي' : 'Profit, Channel & AI Stack Calculator'}</h1>
          <p className="slide-subtitle">
            {ar
              ? 'قارن فورياً بين مصر وأمريكا، وجهاز RTX 3080 المحلي مقابل السحابة ومواقع SaaS، وعدد الفيديوهات الشهرية.'
              : 'Compare Egypt vs. USA strategies, Local RTX 3080 vs. Cloud/SaaS tools, and monthly video volume in real time.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="icon-btn" onClick={resetDefaults}>
            <RotateCcw size={14} /> {t.resetBtn}
          </button>
          <button type="button" className="detail-btn" onClick={openFullDetails}>
            <FileText size={16} /> {t.assumptionsBtn}
          </button>
        </div>
      </div>

      <div className="calc-grid">
        <div className="panel">
          <div>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>
              {ar ? '1. استراتيجية المنطقة والحساب' : '1. REGION & ACCOUNT STRATEGY'}
            </div>
            <div className="seg-group">
              {strategies.map((s) => (
                <div key={s.id} className="tab-wrap">
                  <button
                    type="button"
                    className={`seg-btn ${strategy === s.id ? 'active' : ''}`}
                    onClick={() => setStrategy(s.id)}
                  >
                    {s.label}
                  </button>
                  <button
                    type="button"
                    className="info-trigger"
                    aria-label={ar ? `شرح ${s.label}` : `Explain ${s.label}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      openBilingualInfo(s);
                    }}
                  >
                    <Info size={14} />
                  </button>
                  <div className="hover-tip" role="tooltip">
                    {ar ? s.tipAr : s.tipEn}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>
              {ar ? '2. منهجية توليد الفيديو (محلي مقابل سحابي)' : '2. AI VIDEO METHODOLOGY (LOCAL VS. CLOUD)'}
            </div>
            <select
              className="select-input"
              value={stackId}
              onChange={(e) => setStackId(e.target.value)}
            >
              {stackOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label} — ${opt.cost}/{ar ? 'شهر' : 'mo'}
                </option>
              ))}
            </select>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
              {calc.stack.desc}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>
              {ar ? '3. مضاعف تخصص المحتوى (Niche RPM)' : '3. NICHE RPM MULTIPLIER'}
            </div>
            <div className="seg-row">
              {niches.map((n) => (
                <div key={n.mult} className="tab-wrap">
                  <button
                    type="button"
                    className={`seg-btn ${nicheMult === n.mult ? 'active' : ''}`}
                    onClick={() => setNicheMult(n.mult)}
                  >
                    {n.label}
                  </button>
                  <button
                    type="button"
                    className="info-trigger"
                    aria-label={ar ? `شرح ${n.label}` : `Explain ${n.label}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      openBilingualInfo(n);
                    }}
                  >
                    <Info size={14} />
                  </button>
                  <div className="hover-tip" role="tooltip">
                    {ar ? n.tipAr : n.tipEn}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="slider-grid">
            <div className="slider-card">
              <div className="slider-head">
                <span>{ar ? 'فيديوهات طويلة / شهر' : 'Long Videos / mo'}</span>
                <span>{longCount}</span>
              </div>
              <input type="range" min={0} max={12} step={1} value={longCount} onChange={(e) => setLongCount(Number(e.target.value))} />
            </div>
            <div className="slider-card">
              <div className="slider-head">
                <span>{ar ? 'متوسط مشاهدات الطويل' : 'Views / Long Video'}</span>
                <span>{longViews.toLocaleString()}</span>
              </div>
              <input type="range" min={1000} max={150000} step={1000} value={longViews} onChange={(e) => setLongViews(Number(e.target.value))} />
            </div>
            <div className="slider-card">
              <div className="slider-head">
                <span>{ar ? 'فيديوهات قصيرة / شهر' : 'Short Videos / mo'}</span>
                <span>{shortCount}</span>
              </div>
              <input type="range" min={0} max={40} step={1} value={shortCount} onChange={(e) => setShortCount(Number(e.target.value))} />
            </div>
            <div className="slider-card">
              <div className="slider-head">
                <span>{ar ? 'متوسط مشاهدات القصير' : 'Views / Short'}</span>
                <span>{shortViews.toLocaleString()}</span>
              </div>
              <input type="range" min={1000} max={300000} step={5000} value={shortViews} onChange={(e) => setShortViews(Number(e.target.value))} />
            </div>
          </div>

          {strategy !== 'usa-english' && (
            <label className="check-row">
              <input type="checkbox" checked={w8ben} onChange={(e) => setW8ben(e.target.checked)} />
              <span>
                {ar
                  ? 'تفعيل معاهدة الضرائب مصر–أمريكا W-8BEN (15% بدل 30% على مشاهدات أمريكا)'
                  : 'Claim U.S.–Egypt Tax Treaty W-8BEN (15% vs. 30% on US views)'}
              </span>
            </label>
          )}
        </div>

        <div className="panel" style={{ justifyContent: 'space-between' }}>
          <div className="metric-strip">
            <div className="mini-metric">
              <span>{ar ? 'إجمالي الدخل' : 'Gross Rev'}</span>
              <strong className="text-emerald">{fmtUsd(calc.grossRev)}</strong>
            </div>
            <div className="mini-metric">
              <span>{ar ? 'تكلفة الأدوات' : 'Stack Cost'}</span>
              <strong className="text-amber">
                ${calc.dynamicCost < 10 ? calc.dynamicCost.toFixed(1) : Math.round(calc.dynamicCost)}
              </strong>
            </div>
            <div className="mini-metric">
              <span>
                {ar
                  ? `ضريبة أمريكا ${calc.taxRatePct ? `(${calc.taxRatePct}%)` : '(W-9)'}`
                  : `US Tax ${calc.taxRatePct ? `(${calc.taxRatePct}%)` : '(W-9)'}`}
              </span>
              <strong className="text-rose">{fmtUsd(calc.taxWithholding)}</strong>
            </div>
            <div className="mini-metric">
              <span>{ar ? 'صافي الربح' : 'Net Profit'}</span>
              <strong className={calc.netProfit >= 0 ? 'text-emerald' : 'text-rose'}>
                {fmtUsd(calc.netProfit)}
              </strong>
            </div>
          </div>

          <div className="chart-box-sm">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={calc.chartData} margin={{ top: 22, right: 12, left: 0, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis dataKey="name" tick={{ fill: 'var(--chart-text)', fontSize: 12 }} />
                <YAxis unit="$" tick={{ fill: 'var(--chart-text)', fontSize: 12 }} />
                <Tooltip
                  formatter={(v, _n, props) => [
                    `${props.payload.label} (${props.payload.formula})`,
                    props.payload.kind,
                  ]}
                  contentStyle={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    color: 'var(--text)',
                  }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} isAnimationActive={false}>
                  <LabelList
                    dataKey="label"
                    position="top"
                    style={{ fill: 'var(--text)', fontSize: 11, fontWeight: 700 }}
                  />
                  {calc.chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px 12px',
              fontSize: '0.74rem',
              color: 'var(--text-muted)',
              padding: '8px 10px',
              borderRadius: 9,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
            }}
          >
            {calc.chartData.map((item) => (
              <span key={item.name}>
                <strong style={{ color: item.fill }}>{item.name}:</strong> {item.formula} = <strong>{item.label}</strong>
              </span>
            ))}
          </div>

          <div className={`callout ${strategy === 'egypt-arabic' ? 'warn' : 'ok'}`}>
            {ar ? (
              <>
                <strong>نقطة التعادل:</strong> <strong>{calc.breakEvenLongViews.toLocaleString()}</strong> مشاهدة يوتيوب طويل/شهر (عند ${calc.ytLongRpm.toFixed(2)} RPM) ·{' '}
                <strong>ساعات المشاهدة:</strong> ~{calc.monthlyWatchHours.toLocaleString()} ساعة/شهر ·{' '}
                <strong>مكافآت تيك توك:</strong> {strategy === 'usa-english' ? 'مؤهل (أمريكا)' : 'غير مؤهل (مصر — استخدمه للرعايات والعمولة)'}
              </>
            ) : (
              <>
                <strong>Break-Even:</strong> <strong>{calc.breakEvenLongViews.toLocaleString()}</strong> YT Long-Form views/mo (at ${calc.ytLongRpm.toFixed(2)} RPM) ·{' '}
                <strong>Watch Hours:</strong> ~{calc.monthlyWatchHours.toLocaleString()} hrs/mo ·{' '}
                <strong>TikTok Rewards:</strong> {strategy === 'usa-english' ? 'Eligible (US)' : 'Ineligible (Egypt — use for Sponsors/Affiliates)'}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
