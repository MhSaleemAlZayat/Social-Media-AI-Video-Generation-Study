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
  Cell,
} from 'recharts';
import { VERIFIED_SOURCES } from '../../data/studyData';
import { UI_TEXT, getLocalizedCostData } from '../../data/translations';

const CATEGORY_COLORS = {
  Local: '#059669',
  Hybrid: '#4f46e5',
  Cloud: '#0284c7',
  SaaS: '#f59e0b',
};

export default function SlideCostCompare({ lang, onOpenDetails }) {
  const ar = lang === 'ar';
  const t = UI_TEXT[lang];
  const costData = getLocalizedCostData(lang);

  const openFullDetails = () => {
    onOpenDetails({
      title: ar ? 'جهازك المحلي مقابل Google Colab و RunPod ومواقع SaaS' : 'Local Workstation vs. Google Colab, RunPod & SaaS AI Pricing',
      subtitle: ar
        ? 'تفاصيل الأسعار الشهرية وبالساعة بالإضافة إلى قيود شروط الاستخدام'
        : 'Detailed monthly and hourly compute rates plus Terms-of-Service caveats',
      sources: [VERIFIED_SOURCES.taxEnergy[1], ...VERIFIED_SOURCES.computeSaas],
      content: ar ? (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>المنهجية</th>
                <th>تفاصيل التكلفة</th>
                <th>المزايا والقيود الأساسية</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>جهازك المحلي Alienware R13</strong></td>
                <td>~400 واط × 120 ساعة/شهر (4س/يوم) = 48 ك.و.س → <strong>~$2.50/شهر</strong> (شريحة مصر العليا 2.58–2.74 ج.م) أو <strong>~$7.20/شهر</strong> (أمريكا $0.15)</td>
                <td>صفر اشتراكات برامج، محاولات غير محدودة، تحكم كامل في Blender و ComfyUI. القيد الوحيد هو 10GB VRAM لفيديو 14B.</td>
              </tr>
              <tr>
                <td><strong>Google Colab</strong></td>
                <td>مجاني ($0) · Pro <strong>$9.99</strong> (100 وحدة) · Pro+ <strong>$49.99/شهر</strong> (600 وحدة). استهلاك: T4 ~$0.10–$0.19/س · L4 ~$0.30–$0.48/س · A100 ~$1.05–$1.50/س</td>
                <td><strong>الباقة المجانية تحظر/تفصل واجهات ComfyUI.</strong> الوحدات المدفوعة تنتهي خلال 90 يوماً وتُستهلك حتى أثناء التوقف والتجربة.</td>
              </tr>
              <tr>
                <td><strong>RunPod / Vast.ai</strong></td>
                <td>RunPod RTX 4090 (24GB): <strong>$0.34–$0.89/ساعة</strong> · L40S (48GB): $1.09–$2+/ساعة (+ ~$0.07/GB/شهر للتخزين). Vast.ai 4090: $0.44–$0.76/ساعة</td>
                <td><strong>أفضل خيار سحابي لـ ComfyUI.</strong> قوالب جاهزة بنقرة واحدة في RunPod، بلا قيود WebUI، والدفع بالدقيقة الفعلية فقط.</td>
              </tr>
              <tr>
                <td><strong>مواقع SaaS الجاهزة</strong></td>
                <td>أساسي (~$39–$68/شهر): ElevenLabs ($6) + Runway ($15) + Kling (~$8) + Midjourney ($10) + HeyGen ($29). احترافي: ~$117–$166/شهر.</td>
                <td>أسرع إنتاج بدقة 720p/1080p وأفضل أصوات وأفاتار، لكنها تكلفة شهرية ثابتة مرتفعة حتى لو المشاهدات صفر.</td>
              </tr>
            </tbody>
          </table>
          <div className="callout ok">
            <strong>النظام الهجين الموصى به 80/20 (~$15–$40/شهر):</strong> أنجز 80% محلياً على RTX 3080 (Blender و Flux و LTX-Video والمونتاج) وأنفق $8–$21/شهر فقط على RunPod 4090 أو باقة Kling ($8) + ElevenLabs ($6).
          </div>
        </>
      ) : (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>Methodology</th>
                <th>Pricing Breakdown</th>
                <th>Pros &amp; Key Caveats</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Local Alienware R13 (RTX 3080)</strong></td>
                <td>~$400W system draw × 120h/mo (4h/d) = 48 kWh → <strong>~$2.50/mo</strong> (Egypt &gt;1,000 kWh @ 2.58–2.74 EGP/kWh) or <strong>~$7.20/mo</strong> (US @ $0.15/kWh)</td>
                <td>$0 software fees, unlimited retries, full Blender/ComfyUI control. Bottlenecked on 14B 720p video (10 GB VRAM).</td>
              </tr>
              <tr>
                <td><strong>Google Colab</strong></td>
                <td>Free ($0) · Pro / PAYG <strong>$9.99</strong> (100 CU) · Pro+ <strong>$49.99/mo</strong> (600 CU). Burn: T4 ~$0.10–$0.19/hr · L4 ~$0.30–$0.48/hr · A100 ~$1.05–$1.50/hr</td>
                <td><strong>Free tier blocks/disconnects ComfyUI WebUIs.</strong> Paid units expire in 90 days and burn while idle/debugging.</td>
              </tr>
              <tr>
                <td><strong>RunPod / Vast.ai</strong></td>
                <td>RunPod RTX 4090 (24GB): <strong>$0.34–$0.89/hr</strong> · L40S (48GB): $1.09–$2+/hr (+ ~$0.07/GB/mo storage). Vast.ai 4090: $0.44–$0.76/hr</td>
                <td><strong>Best cloud option for ComfyUI.</strong> 1-click RunPod templates, zero WebUI bans, pay strictly per active minute.</td>
              </tr>
              <tr>
                <td><strong>Hosted SaaS Websites</strong></td>
                <td>Lean (~$39–$68/mo): ElevenLabs ($6) + Runway ($15) + Kling (~$8) + Midjourney ($10) + HeyGen ($29). Pro: ~$117–$166/mo.</td>
                <td>Fastest 720p/1080p turnaround &amp; lip-sync avatars, but high fixed monthly cost even at 0 views.</td>
              </tr>
            </tbody>
          </table>
          <div className="callout ok">
            <strong>Consultant Hybrid 80/20 Stack (~$15–$40/mo):</strong> Use your owned RTX 3080 for 80% of assets (Blender, Flux GGUF, LTX-Video, editing) and spend $8–$21/mo on either RunPod RTX 4090 bursts or Kling Standard ($8) + ElevenLabs Starter ($6).
          </div>
        </>
      ),
    });
  };

  return (
    <>
      <div className="slide-top">
        <div>
          <div className="slide-eyebrow">{ar ? 'الشريحة 04 · اقتصاديات البنية التحتية' : 'Slide 04 · Infrastructure Economics'}</div>
          <h1>{ar ? 'جهازك المحلي مقابل Google Colab و RunPod والمواقع السحابية' : 'Local Workstation vs. Google Colab, RunPod & SaaS'}</h1>
          <p className="slide-subtitle">
            {ar
              ? 'مقارنة التكلفة الشهرية بالدولار. استغلال جهازك الحالي Alienware R13 يخفض مصاريف التشغيل بنسبة 75% إلى 85% مقارنة بباقات SaaS.'
              : 'Monthly USD operating cost comparison. Leveraging your existing Alienware R13 cuts operating costs by 75%–85% versus full SaaS stacks.'}
          </p>
        </div>
        <button type="button" className="detail-btn" onClick={openFullDetails}>
          <FileText size={16} />
          {t.viewDetails}
        </button>
      </div>

      <div className="two-col">
        <div className="panel">
          <h3>{ar ? 'متوسط تكلفة الإنتاج الشهرية (بالدولار)' : 'Estimated Monthly Production Cost (USD)'}</h3>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costData} layout="vertical" margin={{ top: 6, right: 24, left: 10, bottom: 6 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis type="number" unit="$" tick={{ fill: 'var(--chart-text)', fontSize: 12 }} />
                <YAxis type="category" dataKey="name" width={195} tick={{ fill: 'var(--chart-text)', fontSize: 11.5 }} />
                <Tooltip
                  formatter={(v, _n, props) => [`$${v}/${ar ? 'شهر' : 'mo'} (${props.payload.note})`, props.payload.category]}
                  contentStyle={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    color: 'var(--text)',
                  }}
                />
                <Bar dataKey="monthlyUsd" radius={[0, 6, 6, 0]}>
                  {costData.map((entry) => (
                    <Cell key={entry.name} fill={CATEGORY_COLORS[entry.category]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel" style={{ justifyContent: 'space-between' }}>
          <div>
            <h3>{ar ? 'أبرز نتائج المقارنة' : 'Key Infrastructure Takeaways'}</h3>
            <ul className="bullet-list" style={{ marginTop: 10 }}>
              <li>
                <span className="badge badge-ok">{ar ? 'محلي' : 'Local'}</span>
                <span>
                  {ar
                    ? <><strong>$2.50–$7.20/شهر كهرباء فقط</strong> (4س/يوم) تجعل Blender و Flux شبه مجانيين على جهازك.</>
                    : <><strong>$2.50–$7.20/mo electricity</strong> (4h/day) makes Blender &amp; Flux practically free on your owned PC.</>}
                </span>
              </li>
              <li>
                <span className="badge badge-no">{ar ? 'تجنّب' : 'Skip'}</span>
                <span>
                  {ar
                    ? <><strong>Google Colab:</strong> المجاني يفصل واجهات ComfyUI، والمدفوع أضعف تخزيناً وتجربةً من RunPod.</>
                    : <><strong>Google Colab:</strong> Free tier disconnects ComfyUI WebUIs; paid tiers have worse storage/UX than RunPod.</>}
                </span>
              </li>
              <li>
                <span className="badge badge-info">{ar ? 'دعم سحابي' : 'Burst'}</span>
                <span>
                  {ar
                    ? <><strong>RunPod RTX 4090 ($0.34–$0.89/ساعة):</strong> أفضل سحابة بنظام الدفع بالاستخدام لمقاطع 720p الثقيلة.</>
                    : <><strong>RunPod RTX 4090 ($0.34–$0.89/hr):</strong> Best pay-as-you-go cloud GPU for 720p Wan/Hunyuan clips.</>}
                </span>
              </li>
              <li>
                <span className="badge badge-warn">{ar ? 'هجين' : 'Hybrid'}</span>
                <span>
                  {ar
                    ? <><strong>نظام 80/20 (~$25/شهر):</strong> يخفض نقطة التعادل على يوتيوب أمريكا إلى <strong>~6,250 مشاهدة طويلة/شهر</strong> فقط.</>
                    : <><strong>80/20 Stack (~$25/mo):</strong> Drops US YouTube break-even to just <strong>~6,250 long-form views/mo</strong>.</>}
                </span>
              </li>
            </ul>
          </div>
          <div className="callout">
            {ar
              ? <><strong>نصيحة توفير الكهرباء:</strong> خفض فولتية RTX 3080 (Undervolting) إلى ~190 واط يقلل استهلاك الطاقة ~25% دون خسارة ملحوظة في سرعة Blender.</>
              : <><strong>Power Tip:</strong> Undervolting your RTX 3080 to ~190W trims render electricity by ~25% with virtually zero Blender speed loss.</>}
          </div>
        </div>
      </div>
    </>
  );
}
