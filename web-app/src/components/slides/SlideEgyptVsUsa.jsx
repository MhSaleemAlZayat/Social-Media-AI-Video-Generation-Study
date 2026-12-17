import React from 'react';
import { FileText, ShieldCheck, ShieldAlert } from 'lucide-react';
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
import { UI_TEXT, getLocalizedTaxData } from '../../data/translations';

export default function SlideEgyptVsUsa({ lang, onOpenDetails }) {
  const ar = lang === 'ar';
  const t = UI_TEXT[lang];
  const taxData = getLocalizedTaxData(lang);

  const openFullDetails = () => {
    onOpenDetails({
      title: ar ? 'مقارنة الحسابات: مصر مقابل أمريكا (القانون والضرائب والتحقق)' : 'Egypt vs. USA Account Registration — Legal, Tax & KYC Matrix',
      subtitle: ar
        ? 'لماذا يتفوق التسجيل المصري الرسمي + المحتوى الإنجليزي على حيل الحسابات الأمريكية الوهمية'
        : 'Why legitimate Egypt registration + English content beats risky VPN/fake US account workarounds',
      sources: [
        VERIFIED_SOURCES.taxEnergy[0],
        VERIFIED_SOURCES.platforms[0],
        VERIFIED_SOURCES.platforms[1],
      ],
      content: ar ? (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>المعيار</th>
                <th>حساب مصري (رسمي)</th>
                <th>حساب أمريكي (يُدار من مصر)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>يوتيوب YPP</strong></td>
                <td>مؤهل بالكامل؛ ويربح بأسعار أمريكا إذا كان المشاهدون في أمريكا.</td>
                <td>مؤهل، لكنه يتطلب رقم ضريبي أمريكي (SSN/ITIN) أو شركة LLC (EIN).</td>
              </tr>
              <tr>
                <td><strong>فيسبوك CMP</strong></td>
                <td>مؤهل بالكامل للمحتوى العربي والإنجليزي.</td>
                <td>مؤهل؛ ويتطلب بنك أمريكي مطابق وهوية ضريبية أمريكية.</td>
              </tr>
              <tr>
                <td><strong>مكافآت تيك توك</strong></td>
                <td>غير مؤهل (متاح فقط هدايا البث المباشر والرعايات).</td>
                <td>مؤهل نظرياً، لكنه يصطدم بجدار <strong>SSN/ITIN وهوية أمريكية + سيلفي</strong> عند السحب.</td>
              </tr>
              <tr>
                <td><strong>الاستقطاع الضريبي</strong></td>
                <td><strong>15%</strong> على مشاهدات أمريكا فقط عبر <code>W-8BEN</code> (و<strong>0%</strong> لغير أمريكا).</td>
                <td>توقيع نموذج <code>W-9</code> كذباً كمقيم أمريكي يعد مخالفة ضريبية فيدرالية.</td>
              </tr>
              <tr>
                <td><strong>خطر الحظر / التجميد</strong></td>
                <td><strong>صفر</strong> مخاطر تعارض جغرافي.</td>
                <td><strong>مرتفع جداً على تيك توك:</strong> كشف الشريحة والـ IP يسبب 0 مشاهدة أو تجميد الأرباح.</td>
              </tr>
            </tbody>
          </table>
          <div className="callout ok">
            <strong>خطوة عملية في AdSense:</strong> قدّم نموذج <strong>W-8BEN</strong> من إعدادات الضرائب، اختر <strong>مصر</strong>، وفعّل <strong>المادة 12 (حقوق الملكية 15%)</strong> وفق معاهدة الازدواج الضريبي بين مصر وأمريكا. يُجدد كل 3 سنوات تقويمية.
          </div>
        </>
      ) : (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>Factor</th>
                <th>Egypt Account (Legitimate)</th>
                <th>USA Account (Operated from Egypt)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>YouTube YPP</strong></td>
                <td>Fully Eligible; earns US RPM if viewers are in the US.</td>
                <td>Eligible, but requires valid US SSN/ITIN (W-9) or US LLC (EIN).</td>
              </tr>
              <tr>
                <td><strong>Facebook CMP</strong></td>
                <td>Fully Eligible for both Arabic and English content.</td>
                <td>Fully Eligible; requires matching US payout bank &amp; tax ID.</td>
              </tr>
              <tr>
                <td><strong>TikTok Rewards</strong></td>
                <td>Not eligible (LIVE Gifts, Effect Rewards &amp; Sponsors only).</td>
                <td>Eligible on paper, but hits hard <strong>SSN/ITIN + US photo/video ID wall</strong> at payout.</td>
              </tr>
              <tr>
                <td><strong>US Tax Withholding</strong></td>
                <td><strong>15%</strong> on US-viewer royalties via <code>W-8BEN</code> treaty (<strong>0%</strong> on non-US viewers).</td>
                <td>Filing a false <code>W-9</code> certifying US residency from abroad is a federal tax violation.</td>
              </tr>
              <tr>
                <td><strong>Shadowban / Lockout Risk</strong></td>
                <td><strong>Zero</strong> regional mismatch risk.</td>
                <td><strong>Severe on TikTok:</strong> SIM/IP/GPS mismatch triggers 0-view shadowbans or frozen payouts.</td>
              </tr>
            </tbody>
          </table>
          <div className="callout ok">
            <strong>Action Step on YouTube AdSense:</strong> Submit Form <strong>W-8BEN</strong> under Payments → Manage Tax Info,
            select <strong>Egypt</strong>, and claim <strong>Article 12 (Copyright Royalties — 15%)</strong> under the U.S.–Egypt Tax Treaty.
            Re-submit every 3 calendar years before expiration.
          </div>
        </>
      ),
    });
  };

  return (
    <>
      <div className="slide-top">
        <div>
          <div className="slide-eyebrow">{ar ? 'الشريحة 03 · الجغرافيا والضرائب والامتثال' : 'Slide 03 · Geo, Tax & Compliance'}</div>
          <h1>{ar ? 'إنشاء الحسابات في مصر مقابل أمريكا' : 'Creating Accounts in Egypt vs. USA'}</h1>
          <p className="slide-subtitle">
            {ar
              ? 'على يوتيوب وميتا، يعتمد الربح على بلد المشاهد وليس بلد الحساب. تيك توك فقط هو الذي يشترط بلد تسجيل الحساب لبرنامج المكافآت.'
              : 'On YouTube and Meta, payout rates follow viewer geography, not account country. Only TikTok Rewards restricts account registration.'}
          </p>
        </div>
        <button type="button" className="detail-btn" onClick={openFullDetails}>
          <FileText size={16} />
          {t.viewDetails}
        </button>
      </div>

      <div className="two-col">
        <div className="panel">
          <h3>{ar ? 'نسبة الاستقطاع الضريبي الأمريكي في YouTube AdSense (%)' : 'YouTube AdSense US Tax Withholding Impact (%)'}</h3>
          <div className="chart-box-sm">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={taxData} layout="vertical" margin={{ top: 8, right: 24, left: 20, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis type="number" domain={[0, 35]} unit="%" tick={{ fill: 'var(--chart-text)', fontSize: 12 }} />
                <YAxis type="category" dataKey="scenario" width={175} tick={{ fill: 'var(--chart-text)', fontSize: 12 }} />
                <Tooltip
                  formatter={(v, _n, props) => [`${v}% (${props.payload.scope})`, ar ? 'الاستقطاع' : 'Withholding']}
                  contentStyle={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    color: 'var(--text)',
                  }}
                />
                <Bar dataKey="rate" radius={[0, 6, 6, 0]}>
                  <Cell fill="#059669" />
                  <Cell fill="#f59e0b" />
                  <Cell fill="#e11d48" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="callout ok">
            {ar ? (
              <><strong>ميزة W-8BEN:</strong> تفعيل معاهدة الضرائب المصرية الأمريكية يخفض الاستقطاع إلى النصف (<strong>15% بدل 30%</strong>) على مشاهدات أمريكا فقط و<strong>0%</strong> على باقي العالم.</>
            ) : (
              <><strong>W-8BEN Advantage:</strong> Filing the U.S.–Egypt Tax Treaty cuts US-viewer withholding in half (<strong>15% vs. 30%</strong>) and charges <strong>0%</strong> on UK/Canada/global viewers.</>
            )}
          </div>
        </div>

        <div className="panel" style={{ gap: 14 }}>
          <h3>{ar ? 'خلاصة قرار تسجيل الحسابات' : 'Account Registration Verdict'}</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="callout ok">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 4 }}>
                <ShieldCheck size={17} /> {ar ? 'الموصى به: حسابات مصرية رسمية' : 'Recommended: Legitimate Egypt Accounts'}
              </div>
              {ar
                ? 'سجّل بشكل رسمي من مصر على يوتيوب وفيسبوك وإنستغرام، وانشر محتوى إنجليزياً للجمهور الغربي — صفر مخاطر حظر، صفر تكلفة تأسيس LLC، وسحب بنكي قانوني.'
                : 'Register natively in Egypt for YouTube, Facebook, and Instagram. Publish English content targeting Tier-1 viewers—zero ban risk, $0 LLC overhead, full banking compliance.'}
            </div>

            <div className="callout warn">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 4 }}>
                <ShieldAlert size={17} /> {ar ? 'تحذير: حسابات تيك توك الأمريكية الوهمية' : 'Caution: "Fake" US TikTok Accounts'}
              </div>
              {ar
                ? 'حيل VPN و eSIM تفشل بمجرد وصولك لـ 10 آلاف متابع ومطالبتك بـ SSN/ITIN وهوية أمريكية. لا تدخل مكافآت تيك توك أمريكا إلا عبر شريك مقيم في أمريكا أو شركة LLC نظامية.'
                : "VPN/eSIM workarounds fail when you reach 10k followers and hit TikTok's SSN/ITIN + US photo ID verification. Only pursue US TikTok Rewards via a real US co-founder or compliant US LLC."}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
