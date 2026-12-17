import React, { useState, useMemo } from 'react';
import { FileText, RotateCcw, TrendingUp } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { VERIFIED_SOURCES } from '../../data/studyData';
import { UI_TEXT } from '../../data/translations';

const VIEW_MILESTONES = [5000, 15000, 35000, 75000, 150000, 300000, 600000, 1000000];

export default function SlideGrowthPath({ lang, onOpenDetails }) {
  const ar = lang === 'ar';
  const t = UI_TEXT[lang];

  const [longCount, setLongCount] = useState(4);
  const [shortCount, setShortCount] = useState(10);
  const [pace, setPace] = useState(1.0); // 0.7 conservative, 1.0 standard, 1.8 strong
  const [market, setMarket] = useState('egypt-english'); // egypt-english | egypt-arabic | usa-english
  const [yMetric, setYMetric] = useState('followers'); // followers | income | monthlyViews

  const resetDefaults = () => {
    setLongCount(4);
    setShortCount(10);
    setPace(1.0);
    setMarket('egypt-english');
    setYMetric('followers');
  };

  const sim = useMemo(() => {
    // Baseline publishing multiplier relative to user's baseline: 4 long + 10 shorts
    const longFactor = longCount / 4;
    const shortFactor = shortCount / 10;
    const outputBoost = 0.55 * longFactor + 0.45 * shortFactor;

    // RPMs by market
    const ytLongRpm = market === 'egypt-arabic' ? 0.35 : market === 'usa-english' ? 4.8 : 4.2;
    const ytShortRpm = market === 'egypt-arabic' ? 0.02 : 0.1;
    const fbBlendedRpm = market === 'egypt-arabic' ? 0.04 : 0.22;
    const tiktokEffRpm = market === 'usa-english' ? 0.42 : 0; // Egypt ineligible for Rewards

    // 1) Multi-line data where X = Views Milestone -> Y = Expected Followers OR Expected Monthly Income ($)
    const byViewsData = VIEW_MILESTONES.map((views) => {
      const k = views / 1000;
      // Realistic view-to-follower conversion benchmarks adjusted by long/short mix & pace
      const ytSubs = Math.round(views * (0.0115 * (0.7 + 0.3 * longFactor)) * (0.85 + 0.15 * pace));
      const fbFollowers = Math.round(views * 0.0085 * (0.85 + 0.15 * pace));
      const ttFollowers = Math.round(views * 0.0145 * (0.8 + 0.2 * shortFactor) * (0.85 + 0.15 * pace));
      const igFollowers = Math.round(views * 0.0125 * (0.8 + 0.2 * shortFactor) * (0.85 + 0.15 * pace));

      // Income unlocks once each platform crosses realistic monetization thresholds
      const ytLongShare = Math.min(0.65, 0.25 + 0.08 * longCount);
      const ytUnlocked = ytSubs >= 1000 && views >= 50000;
      const ytIncome = ytUnlocked
        ? Math.round(k * ytLongShare * ytLongRpm + k * (1 - ytLongShare) * ytShortRpm)
        : 0;

      const fbUnlocked = fbFollowers >= 5000 && views >= 150000;
      const fbIncome = fbUnlocked ? Math.round(k * fbBlendedRpm) : 0;

      const ttUnlocked = market === 'usa-english' && ttFollowers >= 10000 && views >= 100000;
      const ttIncome = ttUnlocked ? Math.round(k * tiktokEffRpm) : 0;

      // Instagram has no broad per-view ad share; modest Gifts/Affiliate proxy once > 5k followers
      const igIncome = igFollowers >= 5000 ? Math.round((igFollowers / 1000) * (market === 'egypt-arabic' ? 1.2 : 4.5)) : 0;

      return {
        xLabel: views >= 1000000 ? '1M' : `${views / 1000}k`,
        views,
        YouTube: yMetric === 'income' ? ytIncome : ytSubs,
        Facebook: yMetric === 'income' ? fbIncome : fbFollowers,
        TikTok: yMetric === 'income' ? ttIncome : ttFollowers,
        Instagram: yMetric === 'income' ? igIncome : igFollowers,
      };
    });

    // 2) Month-by-Month Growth Trajectory (Month 1 -> Month 12) for 4 Long + 10 Shorts baseline
    const monthlyData = [];
    let ytCumViews = 0;
    let ytSubsEst = 0;
    let fbCumViews = 0;
    let fbFolEst = 0;
    let ttFolEst = 0;
    let igFolEst = 0;

    let ytUnlockMo = null;
    let fbUnlockMo = null;
    let ttUnlockMo = null;
    let igUnlockMo = null;

    for (let m = 1; m <= 12; m++) {
      // Compounding algorithmic growth curve (slow Months 1-2, inflection Months 3-6, steady scaling 7-12)
      const growthCurve = Math.pow(m, 1.48) * pace;

      const ytMoViews = Math.round((longCount * 650 + shortCount * 420) * growthCurve);
      const fbMoViews = Math.round((longCount * 380 + shortCount * 750) * growthCurve);
      const ttMoViews = Math.round(shortCount * 1450 * growthCurve);
      const igMoViews = Math.round(shortCount * 820 * growthCurve);

      ytCumViews += ytMoViews;
      fbCumViews += fbMoViews;
      ytSubsEst += Math.round(ytMoViews * 0.011);
      fbFolEst += Math.round(fbMoViews * 0.0085);
      ttFolEst += Math.round(ttMoViews * 0.014);
      igFolEst += Math.round(igMoViews * 0.012);

      // Watch hours estimate on YT long-form portion (~55% of views at 4.5 min AVD)
      const ytCumWatchHours = Math.round((ytCumViews * 0.55 * 4.5) / 60);

      if (!ytUnlockMo && ytSubsEst >= 1000 && ytCumWatchHours >= 4000) ytUnlockMo = m;
      if (!fbUnlockMo && fbFolEst >= 10000) fbUnlockMo = m;
      if (!ttUnlockMo && ttFolEst >= 10000) ttUnlockMo = m;
      if (!igUnlockMo && igFolEst >= 500) igUnlockMo = m;

      monthlyData.push({
        xLabel: ar ? `ش${m}` : `M${m}`,
        month: m,
        YouTube: ytMoViews,
        Facebook: fbMoViews,
        TikTok: ttMoViews,
        Instagram: igMoViews,
      });
    }

    return {
      chartData: yMetric === 'monthlyViews' ? monthlyData : byViewsData,
      ytUnlockMo,
      fbUnlockMo,
      ttUnlockMo,
      igUnlockMo,
      month1: monthlyData[0],
      month6: monthlyData[5],
      month12: monthlyData[11],
      outputBoost,
    };
  }, [longCount, shortCount, pace, market, yMetric, ar]);

  const fmtAxis = (v) => {
    if (yMetric === 'income') return `$${v}`;
    if (v >= 1000000) return `${(v / 1000000).toFixed(1)}M`;
    if (v >= 1000) return `${Math.round(v / 1000)}k`;
    return `${v}`;
  };

  const openFullDetails = () => {
    onOpenDetails({
      title: ar ? 'منهجية مسار النمو وتوقعات الأشهر 1–12' : 'Growth Path Methodology & Month 1–12 Projections',
      subtitle: ar
        ? `مبنية على نشر ${longCount} فيديوهات طويلة (يوتيوب/فيسبوك) + ${shortCount} قصير/ريلز شهرياً عبر المنصات الأربع`
        : `Modeled for ${longCount} Long-Form (YT/FB) + ${shortCount} Shorts/Reels/mo across all 4 platforms`,
      sources: VERIFIED_SOURCES.platforms.slice(0, 3),
      content: ar ? (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>المنصة</th>
                <th>معدل التحويل (مشاهدة ← متابع)</th>
                <th>شرط بدء الدخل</th>
                <th>الشهر المتوقع للبدء</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>يوتيوب</strong></td>
                <td>~1.1% (طويل + شورتس)</td>
                <td>1,000 مشترك + 4,000 ساعة مشاهدة/سنة</td>
                <td><strong>{sim.ytUnlockMo ? `الشهر ${sim.ytUnlockMo}` : 'بعد الشهر 12'}</strong></td>
              </tr>
              <tr>
                <td><strong>فيسبوك</strong></td>
                <td>~0.85% (انتشار قوي لغير المتابعين)</td>
                <td>دعوة CMP (~10 آلاف متابع و 600 ألف دقيقة)</td>
                <td><strong>{sim.fbUnlockMo ? `الشهر ${sim.fbUnlockMo}` : 'بعد الشهر 12'}</strong></td>
              </tr>
              <tr>
                <td><strong>تيك توك</strong></td>
                <td>~1.4% (أسرع اكتشاف عضوي)</td>
                <td>10 آلاف متابع (مكافآت أمريكا / رعايات مصر)</td>
                <td><strong>{sim.ttUnlockMo ? `الشهر ${sim.ttUnlockMo}` : 'بعد الشهر 12'}</strong></td>
              </tr>
              <tr>
                <td><strong>إنستغرام</strong></td>
                <td>~1.2% (ولاء عالٍ للرعايات)</td>
                <td>500 متابع (هدايا) · 10 آلاف (اشتراكات ورعايات)</td>
                <td><strong>{sim.igUnlockMo ? `الشهر ${sim.igUnlockMo} (هدايا)` : 'بعد الشهر 12'}</strong></td>
              </tr>
            </tbody>
          </table>
          <div className="callout ok">
            <strong>ملاحظة واقعية للشهر الأول:</strong> في الشهر الأول ({longCount} طويل + {shortCount} قصير)، تتراوح المشاهدات الطبيعية للقناة الجديدة بين <strong>{sim.month1.YouTube.toLocaleString()}</strong> على يوتيوب و<strong>{sim.month1.TikTok.toLocaleString()}</strong> على تيك توك، ثم يتسارع المنحنى من الشهر 3 إلى 6 مع تراكم مكتبة الفيديوهات وتحسن الاحتفاظ.
          </div>
        </>
      ) : (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>Platform</th>
                <th>View-to-Follower Rate</th>
                <th>Monetization Milestone</th>
                <th>Est. Unlock Month</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>YouTube</strong></td>
                <td>~1.1% blended (Long + Shorts)</td>
                <td>1,000 subs + 4,000 watch hrs/yr</td>
                <td><strong>{sim.ytUnlockMo ? `Month ${sim.ytUnlockMo}` : 'Month 12+'}</strong></td>
              </tr>
              <tr>
                <td><strong>Facebook</strong></td>
                <td>~0.85% (strong non-follower reach)</td>
                <td>CMP Invite (~10k followers / 600k min)</td>
                <td><strong>{sim.fbUnlockMo ? `Month ${sim.fbUnlockMo}` : 'Month 12+'}</strong></td>
              </tr>
              <tr>
                <td><strong>TikTok</strong></td>
                <td>~1.4% (fastest cold discovery)</td>
                <td>10k followers (US Rewards / EG Sponsors)</td>
                <td><strong>{sim.ttUnlockMo ? `Month ${sim.ttUnlockMo}` : 'Month 12+'}</strong></td>
              </tr>
              <tr>
                <td><strong>Instagram</strong></td>
                <td>~1.2% (high sponsor/DM value)</td>
                <td>500 (Gifts) · 10k (Subscriptions/Sponsors)</td>
                <td><strong>{sim.igUnlockMo ? `Month ${sim.igUnlockMo} (Gifts)` : 'Month 12+'}</strong></td>
              </tr>
            </tbody>
          </table>
          <div className="callout ok">
            <strong>Month 1 Reality Check:</strong> Publishing {longCount} long-form + {shortCount} shorts/reels in Month 1 typically generates <strong>~{sim.month1.YouTube.toLocaleString()} YouTube views</strong> and <strong>~{sim.month1.TikTok.toLocaleString()} TikTok views</strong>, compounding sharply in Months 3–6 as your catalog builds algorithmic trust.
          </div>
        </>
      ),
    });
  };

  return (
    <>
      <div className="slide-top">
        <div>
          <div className="slide-eyebrow">{ar ? 'الشريحة 07 · محاكي مسار النمو' : 'Slide 07 · Growth Path Simulator'}</div>
          <h1>{ar ? 'مسار نمو المنصات الأربع بناءً على المشاهدات' : 'Multi-Platform Growth Path Based on Views'}</h1>
          <p className="slide-subtitle">
            {ar
              ? 'استكشف كيف ينمو يوتيوب وفيسبوك وتيك توك وإنستغرام من الشهر الأول (4 فيديوهات طويلة + 10 شورتس/ريلز) حتى بدء تحقيق الدخل.'
              : 'Track how YouTube, Facebook, TikTok, and Instagram grow from Month 1 (4 Long + 10 Shorts/Reels) to monetization across multiple curve lines.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="icon-btn" onClick={resetDefaults}>
            <RotateCcw size={14} /> {t.resetBtn}
          </button>
          <button type="button" className="detail-btn" onClick={openFullDetails}>
            <FileText size={16} /> {t.viewDetails}
          </button>
        </div>
      </div>

      <div className="calc-grid">
        <div className="panel">
          <div>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>
              {ar ? '1. ماذا يعرض المحور الرأسي (Y)؟' : '1. Y-AXIS CURVE METRIC (MULTI-LINE)'}
            </div>
            <div className="seg-group">
              <button
                type="button"
                className={`seg-btn ${yMetric === 'followers' ? 'active' : ''}`}
                onClick={() => setYMetric('followers')}
              >
                {ar ? 'المتابعون المتوقعون مقابل المشاهدات (X = مشاهدات)' : 'Expected Followers vs. Views (X = Views)'}
              </button>
              <button
                type="button"
                className={`seg-btn ${yMetric === 'income' ? 'active' : ''}`}
                onClick={() => setYMetric('income')}
              >
                {ar ? 'الدخل الشهري ($) مقابل المشاهدات (X = مشاهدات)' : 'Est. Monthly Income ($) vs. Views (X = Views)'}
              </button>
              <button
                type="button"
                className={`seg-btn ${yMetric === 'monthlyViews' ? 'active' : ''}`}
                onClick={() => setYMetric('monthlyViews')}
              >
                {ar ? 'مسار المشاهدات الشهرية (الشهر 1 ← 12)' : '12-Month Views Trajectory (Month 1 → 12)'}
              </button>
            </div>
          </div>

          <div className="slider-grid">
            <div className="slider-card">
              <div className="slider-head">
                <span>{ar ? 'فيديوهات طويلة / شهر (YT & FB)' : 'Long Videos / mo (YT & FB)'}</span>
                <span>{longCount}</span>
              </div>
              <input type="range" min={1} max={12} step={1} value={longCount} onChange={(e) => setLongCount(Number(e.target.value))} />
            </div>
            <div className="slider-card">
              <div className="slider-head">
                <span>{ar ? 'شورتس / ريلز / شهر (4 منصات)' : 'Shorts / Reels / mo (All 4)'}</span>
                <span>{shortCount}</span>
              </div>
              <input type="range" min={4} max={30} step={1} value={shortCount} onChange={(e) => setShortCount(Number(e.target.value))} />
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>
              {ar ? '2. سرعة النمو وجودة الاحتفاظ' : '2. CONTENT RETENTION & GROWTH PACE'}
            </div>
            <div className="seg-row">
              {[
                { val: 0.7, en: 'Conservative (0.7×)', ar: 'متحفظ (0.7×)' },
                { val: 1.0, en: 'Standard (1.0×)', ar: 'متوسط قياسي (1.0×)' },
                { val: 1.8, en: 'Strong Viral (1.8×)', ar: 'انتشار قوي (1.8×)' },
              ].map((p) => (
                <button
                  key={p.val}
                  type="button"
                  className={`seg-btn ${pace === p.val ? 'active' : ''}`}
                  onClick={() => setPace(p.val)}
                >
                  {ar ? p.ar : p.en}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>
              {ar ? '3. السوق المستهدف (يؤثر على خط الدخل)' : '3. TARGET MARKET (AFFECTS INCOME CURVE)'}
            </div>
            <div className="seg-row">
              {[
                { id: 'egypt-english', en: 'Egypt → US/EN', ar: 'مصر ← أمريكا/إنجليزي' },
                { id: 'egypt-arabic', en: 'Egypt → Arabic', ar: 'مصر ← عربي محلي' },
                { id: 'usa-english', en: 'USA Account', ar: 'حساب أمريكي' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`seg-btn ${market === m.id ? 'active' : ''}`}
                  onClick={() => setMarket(m.id)}
                >
                  {ar ? m.ar : m.en}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="panel" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <TrendingUp size={17} color="var(--primary)" />
              {yMetric === 'followers'
                ? ar
                  ? 'نمو المتابعين (Y) بناءً على المشاهدات (X)'
                  : 'Expected Followers (Y) by Views Milestone (X)'
                : yMetric === 'income'
                  ? ar
                    ? 'مسار الدخل الشهري بالدولار (Y) حسب المشاهدات (X)'
                    : 'Monthly Income Path $ (Y) by Views Milestone (X)'
                  : ar
                    ? 'مسار المشاهدات الشهرية المتوقع (الشهر 1 إلى 12)'
                    : 'Projected Monthly Views Growth (Month 1 → 12)'}
            </h3>
            <span className="badge badge-info">
              {ar ? `${longCount} طويل + ${shortCount} قصير/شهر` : `${longCount} Long + ${shortCount} Shorts/mo`}
            </span>
          </div>

          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sim.chartData} margin={{ top: 12, right: 18, left: 4, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis
                  dataKey="xLabel"
                  tick={{ fill: 'var(--chart-text)', fontSize: 12 }}
                />
                <YAxis
                  tickFormatter={fmtAxis}
                  tick={{ fill: 'var(--chart-text)', fontSize: 12 }}
                />
                <Tooltip
                  formatter={(v, name) => [
                    yMetric === 'income' ? `$${Number(v).toLocaleString()}/${ar ? 'شهر' : 'mo'}` : Number(v).toLocaleString(),
                    name,
                  ]}
                  contentStyle={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    color: 'var(--text)',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="YouTube" name={ar ? 'يوتيوب' : 'YouTube'} stroke="#ef4444" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Facebook" name={ar ? 'فيسبوك' : 'Facebook'} stroke="#2563eb" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="TikTok" name={ar ? 'تيك توك' : 'TikTok'} stroke="#10b981" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Instagram" name={ar ? 'إنستغرام' : 'Instagram'} stroke="#d946ef" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="metric-strip">
            <div className="mini-metric">
              <span>{ar ? 'تفعيل يوتيوب YPP' : 'YouTube YPP'}</span>
              <strong style={{ color: '#ef4444', fontSize: '0.98rem' }}>
                {sim.ytUnlockMo ? (ar ? `الشهر ${sim.ytUnlockMo}` : `Month ${sim.ytUnlockMo}`) : ar ? 'شهر 12+' : 'Mo 12+'}
              </strong>
            </div>
            <div className="mini-metric">
              <span>{ar ? 'تفعيل فيسبوك CMP' : 'Facebook CMP'}</span>
              <strong style={{ color: '#2563eb', fontSize: '0.98rem' }}>
                {sim.fbUnlockMo ? (ar ? `الشهر ${sim.fbUnlockMo}` : `Month ${sim.fbUnlockMo}`) : ar ? 'شهر 12+' : 'Mo 12+'}
              </strong>
            </div>
            <div className="mini-metric">
              <span>{ar ? 'تيك توك (10k)' : 'TikTok (10k)'}</span>
              <strong style={{ color: '#10b981', fontSize: '0.98rem' }}>
                {sim.ttUnlockMo ? (ar ? `الشهر ${sim.ttUnlockMo}` : `Month ${sim.ttUnlockMo}`) : ar ? 'شهر 12+' : 'Mo 12+'}
              </strong>
            </div>
            <div className="mini-metric">
              <span>{ar ? 'إنستغرام (هدايا)' : 'Instagram (Gifts)'}</span>
              <strong style={{ color: '#d946ef', fontSize: '0.98rem' }}>
                {sim.igUnlockMo ? (ar ? `الشهر ${sim.igUnlockMo}` : `Month ${sim.igUnlockMo}`) : ar ? 'شهر 12+' : 'Mo 12+'}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
