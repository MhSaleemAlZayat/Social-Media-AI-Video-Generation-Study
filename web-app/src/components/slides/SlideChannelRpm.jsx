import React from 'react';
import { FileText } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { VERIFIED_SOURCES } from '../../data/studyData';
import { UI_TEXT, getLocalizedRpmData } from '../../data/translations';

export default function SlideChannelRpm({ lang, onOpenDetails }) {
  const ar = lang === 'ar';
  const t = UI_TEXT[lang];
  const chartData = getLocalizedRpmData(lang);

  const openFullDetails = () => {
    onOpenDetails({
      title: ar ? 'عوائد المنصات وشروط تحقيق الدخل الرسمية' : 'Channel Revenue & Official Monetization Thresholds',
      subtitle: ar
        ? 'متوسط العائد لكل 1,000 مشاهدة (RPM)، وسيناريو المليون مشاهدة، وشروط الأهلية'
        : 'RPM benchmarks, 1M-view scenarios, and eligibility requirements across all 4 platforms',
      sources: VERIFIED_SOURCES.platforms.slice(0, 3),
      content: ar ? (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>المنصة والصيغة</th>
                <th>RPM أمريكا / إنجليزي</th>
                <th>RPM مصر / عربي</th>
                <th>شروط تحقيق الدخل</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>يوتيوب طويل (16:9)</strong></td>
                <td>$2.00 – $6.00+ ($10–$20+ مال وتقنية)</td>
                <td>$0.10 – $0.50 (حتى ~$1.00 مال)</td>
                <td>المستوى 1: 500 مشترك + 3,000 ساعة؛ المستوى 2 (إعلانات 55%): <strong>1,000 مشترك + 4,000 ساعة/سنة</strong></td>
              </tr>
              <tr>
                <td><strong>مكافآت تيك توك</strong></td>
                <td>$0.40 – $1.50+ (مشاهدات مؤهلة)</td>
                <td>$0.00 (مصر غير مؤهلة)</td>
                <td>10 آلاف متابع + 100 ألف مشاهدة/30 يوم + 18 سنة + حساب شخصي + <strong>فيديو أطول من 60 ثانية</strong></td>
              </tr>
              <tr>
                <td><strong>فيسبوك CMP الموحد</strong></td>
                <td>$1.00 – $4.00+ (تخصصات)؛ $0.10–$0.40 (عام)</td>
                <td>$0.02 – $0.10</td>
                <td>بالدعوة فقط (صفحة أو وضع احترافي +30 يوم)؛ معايير شائعة ~10 آلاف متابع و600 ألف دقيقة/60 يوم</td>
              </tr>
              <tr>
                <td><strong>يوتيوب شورتس</strong></td>
                <td>$0.05 – $0.15 (حتى $0.30)</td>
                <td>$0.01 – $0.03</td>
                <td>1,000 مشترك + <strong>10 مليون مشاهدة شورتس/90 يوم</strong> (حصة 45%)</td>
              </tr>
              <tr>
                <td><strong>إنستغرام ريلز</strong></td>
                <td>لا يوجد تقاسم أرباح عام للمشاهدات</td>
                <td>لا يوجد تقاسم أرباح عام للمشاهدات</td>
                <td>الهدايا (500+ متابع) والاشتراكات (10 آلاف+)؛ الدخل الأساسي عبر <strong>الرعايات والتسويق بالعمولة</strong></td>
              </tr>
            </tbody>
          </table>
          <div className="callout ok">
            <strong>مقارنة مليون مشاهدة شهرياً (الإعلانات فقط):</strong> يحقق يوتيوب الطويل نحو <strong>~$5,000</strong> للجمهور الأمريكي مقابل <strong>~$300</strong> فقط للجمهور المصري المحلي — أي فارق <strong>10× إلى 15×</strong> لنفس الجهد الإنتاجي.
          </div>
        </>
      ) : (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>Platform &amp; Format</th>
                <th>USA / English RPM</th>
                <th>Egypt / Arabic RPM</th>
                <th>Eligibility Requirements</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>YouTube Long-Form</strong></td>
                <td>$2.00 – $6.00+ ($10–$20+ Finance/Tech)</td>
                <td>$0.10 – $0.50 (up to ~$1.00 Finance)</td>
                <td>Tier 1: 500 subs + 3k hrs; Tier 2 (Ads, 55%): <strong>1,000 subs + 4,000 watch hrs/yr</strong></td>
              </tr>
              <tr>
                <td><strong>TikTok Creator Rewards</strong></td>
                <td>$0.40 – $1.50+ (qualified views)</td>
                <td>$0.00 (Egypt ineligible)</td>
                <td>10k followers + 100k views/30d + 18+ + Personal acct + <strong>&gt;60s original video</strong></td>
              </tr>
              <tr>
                <td><strong>Facebook Content Monetization</strong></td>
                <td>$1.00 – $4.00+ (niche); $0.10–$0.40 (viral)</td>
                <td>$0.02 – $0.10</td>
                <td>Invite-only unified CMP (Page/Pro Mode, 30d+); benchmarks ~10k followers &amp; 600k min/60d</td>
              </tr>
              <tr>
                <td><strong>YouTube Shorts</strong></td>
                <td>$0.05 – $0.15 (up to $0.30)</td>
                <td>$0.01 – $0.03</td>
                <td>YPP Tier 2: 1,000 subs + <strong>10M Shorts views/90d</strong> (45% creator pool share)</td>
              </tr>
              <tr>
                <td><strong>Instagram Reels</strong></td>
                <td>No broad per-view ad share</td>
                <td>No broad per-view ad share</td>
                <td>Gifts (500+ followers), Subscriptions (10k+); primary income via <strong>Sponsors &amp; Affiliates</strong></td>
              </tr>
            </tbody>
          </table>
          <div className="callout ok">
            <strong>1,000,000 Monthly Views Comparison (Ad Pools Only):</strong> YouTube Long-Form pays roughly
            <strong> ~$5,000</strong> for US/English vs. <strong>~$300</strong> for local Egyptian Arabic—a
            <strong> 10× to 15× multiplier</strong> for the exact same AI production effort.
          </div>
        </>
      ),
    });
  };

  return (
    <>
      <div className="slide-top">
        <div>
          <div className="slide-eyebrow">{ar ? 'الشريحة 02 · مقارنة عوائد المنصات' : 'Slide 02 · Platform Revenue Comparison'}</div>
          <h1>{ar ? 'أي منصة تحقق أرباحاً أكثر؟ (أمريكا مقابل مصر)' : 'Which Channel Brings More Money? (USA vs. Egypt RPM)'}</h1>
          <p className="slide-subtitle">
            {ar
              ? 'صافي ربح صانع المحتوى لكل 1,000 مشاهدة (بالدولار). استهداف الجمهور الإنجليزي يضاعف الدخل على كل منصة.'
              : 'Typical creator take-home per 1,000 views (USD). Targeting English Tier-1 audiences multiplies income across every monetized platform.'}
          </p>
        </div>
        <button type="button" className="detail-btn" onClick={openFullDetails}>
          <FileText size={16} />
          {t.viewDetails}
        </button>
      </div>

      <div className="two-col">
        <div className="panel">
          <h3>{ar ? 'متوسط العائد لكل 1,000 مشاهدة (RPM بالدولار)' : 'Typical RPM by Platform (USD per 1,000 Views)'}</h3>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis dataKey="platform" tick={{ fill: 'var(--chart-text)', fontSize: 12 }} />
                <YAxis tick={{ fill: 'var(--chart-text)', fontSize: 12 }} unit="$" />
                <Tooltip
                  formatter={(value) => [`$${Number(value).toFixed(2)} RPM`, '']}
                  contentStyle={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    color: 'var(--text)',
                  }}
                />
                <Legend />
                <Bar dataKey="usaRpm" name={ar ? 'جمهور أمريكا / إنجليزي' : 'USA / English Audience'} fill="#4f46e5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="egyptRpm" name={ar ? 'جمهور مصر / عربي' : 'Egypt / Arabic Audience'} fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel" style={{ justifyContent: 'space-between' }}>
          <div>
            <h3>{ar ? 'ترتيب المستشار للمنصات' : 'Consultant Ranking'}</h3>
            <ul className="bullet-list" style={{ marginTop: 10 }}>
              <li>
                <span className="badge badge-ok">#1</span>
                <span>
                  {ar ? (
                    <><strong>يوتيوب طويل:</strong> الأعلى دخلاً واستقراراً ($2–$6+ أمريكا، ويصل إلى $20+ في المال والتقنية).</>
                  ) : (
                    <><strong>YouTube Long-Form:</strong> Highest stability &amp; mid-roll RPM ($2–$6+ US; up to $20+ in finance/tech).</>
                  )}
                </span>
              </li>
              <li>
                <span className="badge badge-info">#2</span>
                <span>
                  {ar ? (
                    <><strong>فيسبوك CMP:</strong> أفضل مصدر دخل ثانٍ من مصر؛ خوارزميته تنتشر بقوة لغير المتابعين.</>
                  ) : (
                    <><strong>Facebook CMP:</strong> Best secondary earner from Egypt; pushes content aggressively to non-followers.</>
                  )}
                </span>
              </li>
              <li>
                <span className="badge badge-warn">#3</span>
                <span>
                  {ar ? (
                    <><strong>مكافآت تيك توك:</strong> عائد مرتفع للفيديو القصير ($0.40–$1.50+) لكن <strong>مصر غير مؤهلة</strong> و40–60% فقط من المشاهدات تُحتسب.</>
                  ) : (
                    <><strong>TikTok Rewards:</strong> High short-form RPM ($0.40–$1.50+), but <strong>Egypt is excluded</strong> &amp; only ~40–60% of views qualify.</>
                  )}
                </span>
              </li>
              <li>
                <span className="badge">{ar ? 'جذب زوار' : 'Funnel'}</span>
                <span>
                  {ar ? (
                    <><strong>شورتس وريلز إنستغرام:</strong> استخدمهما لجلب الزوار إلى يوتيوب الطويل وروابط العمولة والرعايات.</>
                  ) : (
                    <><strong>YT Shorts &amp; IG Reels:</strong> Low/no per-view ad share—use them to drive traffic to Long-Form, affiliates &amp; sponsors.</>
                  )}
                </span>
              </li>
            </ul>
          </div>
          <div className="callout">
            {ar ? (
              <><strong>مضاعفة الأرباح:</strong> أضف روابط التسويق بالعمولة (أدوات ذكاء اصطناعي، SaaS، أمازون) من أول فيديو؛ غالباً تتفوق على AdSense بـ 3×–10× في القنوات الصغيرة.</>
            ) : (
              <><strong>Revenue Multiplier:</strong> Add affiliate links (AI tools, SaaS, Amazon) from Video #1—often out-earning AdSense 3×–10× on small channels.</>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
