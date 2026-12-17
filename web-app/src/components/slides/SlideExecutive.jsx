import React from 'react';
import { FileText, ArrowRight, ArrowLeft, CheckCircle2, AlertTriangle } from 'lucide-react';
import { VERIFIED_SOURCES } from '../../data/studyData';
import { UI_TEXT } from '../../data/translations';

export default function SlideExecutive({ lang, onOpenDetails, onGoToSlide }) {
  const ar = lang === 'ar';
  const t = UI_TEXT[lang];
  const ArrowIcon = ar ? ArrowLeft : ArrowRight;

  const openFullDetails = () => {
    onOpenDetails({
      title: ar ? 'الملخص التنفيذي وخطة العمل الاستراتيجية' : 'Executive Summary & Strategic Blueprint',
      subtitle: ar
        ? 'الرؤية الاستشارية الكاملة للإطلاق من مصر واستهداف جمهور الدول المتقدمة (Tier-1)'
        : 'Complete consultant rationale for launching from Egypt targeting Tier-1 English audiences',
      sources: [
        VERIFIED_SOURCES.platforms[0],
        VERIFIED_SOURCES.platforms[2],
        VERIFIED_SOURCES.taxEnergy[0],
      ],
      content: ar ? (
        <>
          <p style={{ fontSize: '0.9rem' }}>
            إطلاق مشروع صغير لفيديوهات الذكاء الاصطناعي مجدٍ جداً بتكلفة تشغيل منخفضة (<strong>~$15–$40 شهرياً</strong>) عبر
            <strong> النظام الهجين (جهازك المحلي RTX 3080 + دعم سحابي عند الحاجة)</strong>، بشرط تجنّب الفخّين الرئيسيين:
          </p>
          <ul className="bullet-list">
            <li>
              <AlertTriangle size={18} color="var(--amber)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>فخ رفض تحقيق الدخل (المحتوى المكرر/الآلي):</strong> يوتيوب وميتا يسمحان بأدوات الذكاء الاصطناعي لكنهما يرفضان القوالب الآلية المكررة أو عروض الصور الثابتة؛ الإشراف البشري والسيناريو الأصلي ضروريان.
              </span>
            </li>
            <li>
              <AlertTriangle size={18} color="var(--rose)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>فخ الحساب الأمريكي الوهمي:</strong> لا تحتاج لحساب أمريكي لكسب عوائد أمريكا على يوتيوب أو فيسبوك، بينما تزييف حساب تيك توك أمريكي من مصر عبر VPN/eSIM يصطدم بجدار التحقق الضريبي (SSN/ITIN).
              </span>
            </li>
          </ul>
          <table className="data-table">
            <thead>
              <tr>
                <th>القرار الاستراتيجي</th>
                <th>توصية المستشار</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>تسجيل الحسابات</strong></td>
                <td>سجّل حسابات <strong>مصرية رسمية</strong> على يوتيوب وفيسبوك وإنستغرام، وقدّم نموذج <code>W-8BEN</code> (معاهدة 15%).</td>
              </tr>
              <tr>
                <td><strong>الجمهور واللغة</strong></td>
                <td>استهدف الجمهور <strong>الإنجليزي (أمريكا، بريطانيا، كندا، أستراليا)</strong> لتحقيق عوائد أعلى بـ 10× إلى 15×.</td>
              </tr>
              <tr>
                <td><strong>منهجية الإنتاج</strong></td>
                <td>80% محلي (Blender OptiX + ComfyUI Flux/LTX-Video) + 20% سحابي (RunPod RTX 4090 أو Kling + ElevenLabs).</td>
              </tr>
              <tr>
                <td><strong>الإنتاج الشهري</strong></td>
                <td><strong>4 فيديوهات طويلة (16:9)</strong> + <strong>12–16 فيديو قصير (9:16)</strong> = 16–20 فيديو أساسي (56–72 نشرة شهرياً).</td>
              </tr>
            </tbody>
          </table>
        </>
      ) : (
        <>
          <p style={{ fontSize: '0.9rem' }}>
            Launching a small AI-video project is highly feasible at <strong>~$15–$40/month</strong> using a
            <strong> Hybrid Local + Cloud/SaaS stack</strong> (leveraging your Alienware R13 RTX 3080 10 GB),
            provided you avoid the two biggest failure modes:
          </p>
          <ul className="bullet-list">
            <li>
              <AlertTriangle size={18} color="var(--amber)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>The "AI Slop" Demonetization Trap:</strong> YouTube and Meta permit AI tools, but reject
                repetitive, automated templates or static slideshows. Human scripting, pacing, and visual curation are mandatory.
              </span>
            </li>
            <li>
              <AlertTriangle size={18} color="var(--rose)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>The "Fake US Account" Trap:</strong> You do <em>not</em> need a US account to earn US RPMs on YouTube
                or Facebook. Meanwhile, faking a US TikTok account from Egypt via VPN/eSIM fails at the SSN/ITIN tax verification wall.
              </span>
            </li>
          </ul>
          <table className="data-table">
            <thead>
              <tr>
                <th>Strategic Decision</th>
                <th>Consultant Recommendation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Account Registration</strong></td>
                <td>Register legitimately in <strong>Egypt</strong> on YouTube, Facebook, and Instagram; file <code>W-8BEN</code> (15% US–Egypt treaty rate).</td>
              </tr>
              <tr>
                <td><strong>Target Audience &amp; Language</strong></td>
                <td>Produce in <strong>English</strong> for Tier-1 viewers (USA, UK, Canada, Australia) to earn 10×–15× higher RPM.</td>
              </tr>
              <tr>
                <td><strong>Production Stack</strong></td>
                <td>80% Local (Blender OptiX + ComfyUI Flux/LTX-Video) + 20% Cloud Burst (RunPod RTX 4090 or Kling + ElevenLabs).</td>
              </tr>
              <tr>
                <td><strong>Monthly Output</strong></td>
                <td><strong>4 Long-Form (16:9)</strong> + <strong>12–16 Shorts (9:16)</strong> = 16–20 core videos/month (56–72 platform uploads).</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    });
  };

  return (
    <>
      <div className="slide-top">
        <div>
          <div className="slide-eyebrow">{ar ? 'الشريحة 01 · الخلاصة التنفيذية' : 'Slide 01 · Executive Verdict'}</div>
          <h1>{ar ? 'دراسة جدوى مشروع فيديوهات الذكاء الاصطناعي' : 'AI Video Social Media Feasibility Study'}</h1>
          <p className="slide-subtitle">
            {ar
              ? 'مقارنة شاملة بين يوتيوب وتيك توك وفيسبوك وإنستغرام، والحسابات في مصر مقابل أمريكا، وجهازك المحلي RTX 3080 مقابل الأدوات السحابية.'
              : 'Comparing YouTube, TikTok, Facebook & Instagram, Egypt vs. USA accounts, and your local RTX 3080 against cloud AI tools.'}
          </p>
        </div>
        <button type="button" className="detail-btn" onClick={openFullDetails}>
          <FileText size={16} />
          {t.viewDetails}
        </button>
      </div>

      <div className="kpi-row">
        <div className="kpi-box">
          <span className="label">{ar ? 'أقوى مصدر دخل' : '#1 Revenue Engine'}</span>
          <span className="val text-emerald">{ar ? 'يوتيوب طويل (16:9)' : 'YouTube Long-Form'}</span>
          <span className="hint">{ar ? '$2–$6+ لأمريكا مقابل $0.10–$0.50 لمصر' : '$2–$6+ US RPM vs. $0.10–$0.50 Egypt'}</span>
        </div>
        <div className="kpi-box">
          <span className="label">{ar ? 'تكلفة النظام الهجين' : 'Hybrid Stack Cost'}</span>
          <span className="val text-primary">{ar ? '~$15 – $40 / شهر' : '~$15 – $40 / mo'}</span>
          <span className="hint">{ar ? 'جهاز RTX 3080 المحلي + دعم سحابي' : 'Your RTX 3080 + targeted cloud burst'}</span>
        </div>
        <div className="kpi-box">
          <span className="label">{ar ? 'الإنتاج الشهري المثالي' : 'Sweet-Spot Output'}</span>
          <span className="val text-amber">{ar ? '16 – 20 فيديو / شهر' : '16 – 20 Videos / mo'}</span>
          <span className="hint">{ar ? '4 طويل (16:9) + 12–16 قصير (9:16)' : '4 Long (16:9) + 12–16 Shorts (9:16)'}</span>
        </div>
        <div className="kpi-box">
          <span className="label">{ar ? 'أهم حقيقة جغرافية' : 'Key Geo Insight'}</span>
          <span className="val">{ar ? 'بلد المشاهد ≠ الحساب' : 'Viewer ≠ Account'}</span>
          <span className="hint">{ar ? 'اربح بأسعار أمريكا بحساب مصري قانوني' : 'Earn US RPM from a legal Egypt account'}</span>
        </div>
      </div>

      <div className="two-col-even">
        <div className="panel">
          <h3>{ar ? 'خطة الإطلاق الموصى بها' : 'Recommended Launch Blueprint'}</h3>
          <ul className="bullet-list">
            <li>
              <CheckCircle2 size={18} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                {ar ? (
                  <><strong>حسابات مصرية رسمية:</strong> صفر مخاطر حظر على يوتيوب وميتا، مع خفض الضريبة الأمريكية إلى <strong>15%</strong> عبر نموذج <code>W-8BEN</code>.</>
                ) : (
                  <><strong>Legitimate Egypt Accounts:</strong> Zero ban risk on YouTube &amp; Meta; claim the <strong>15% U.S.–Egypt Tax Treaty</strong> via <code>W-8BEN</code>.</>
                )}
              </span>
            </li>
            <li>
              <CheckCircle2 size={18} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                {ar ? (
                  <><strong>محتوى إنجليزي عالي القيمة:</strong> التقنية، الذكاء الاصطناعي، التاريخ، الغموض أو المال تحقق <strong>10×–15× ضعف العائد</strong> لنفس الجهد.</>
                ) : (
                  <><strong>English Tier-1 Niches:</strong> Tech, AI explainers, history, mystery, or finance unlock <strong>10×–15× higher RPM</strong> for the same effort.</>
                )}
              </span>
            </li>
            <li>
              <CheckCircle2 size={18} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                {ar ? (
                  <><strong>نظام الإنتاج الهجين 80/20:</strong> يخفض نقطة التعادل من ~25,000 مشاهدة/شهر (مواقع SaaS) إلى <strong>~6,250 مشاهدة/شهر فقط</strong>.</>
                ) : (
                  <><strong>80/20 Local + Cloud Workflow:</strong> Cuts break-even from ~25,000 views/mo (SaaS) down to <strong>~6,250 views/mo</strong>.</>
                )}
              </span>
            </li>
          </ul>
        </div>

        <div className="panel" style={{ justifyContent: 'space-between' }}>
          <div>
            <h3>{ar ? 'الأدوات التفاعلية في هذا العرض' : 'Interactive Tools in This Deck'}</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 6 }}>
              {ar
                ? 'كل شريحة مقارنة تعتمد على الرسوم البيانية، وتحتوي على زر "عرض التفاصيل الكاملة" لفتح نافذة بها الجداول الكاملة وروابط المصادر الرسمية الموثقة.'
                : 'Every comparison slide is driven by charts with a "View Full Details" pop-up containing full tables and verified official URLs.'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
            <button type="button" className="detail-btn" onClick={() => onGoToSlide(5)}>
              {ar ? 'افتح حاسبة الأرباح' : 'Open Profit Calculator'} <ArrowIcon size={15} />
            </button>
            <button type="button" className="icon-btn" onClick={() => onGoToSlide(1)}>
              {ar ? 'مقارنة عوائد المنصات' : 'Compare Channel RPMs'} <ArrowIcon size={15} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
