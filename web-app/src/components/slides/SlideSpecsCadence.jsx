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
import { UI_TEXT, getLocalizedCadenceData } from '../../data/translations';

export default function SlideSpecsCadence({ lang, onOpenDetails }) {
  const ar = lang === 'ar';
  const t = UI_TEXT[lang];
  const cadenceData = getLocalizedCadenceData(lang);

  const openFullDetails = () => {
    onOpenDetails({
      title: ar ? 'مواصفات النشر الفنية، سياسات الذكاء الاصطناعي وخطة 90 يوماً' : 'Technical Publishing Specs, AI Disclosure & 90-Day Roadmap',
      subtitle: ar
        ? 'حدود المنصات، التسمية الإلزامية لمحتوى AI، ومعادلة 4,000 ساعة مشاهدة'
        : 'Platform limits, mandatory AI labels, and watch-hour math',
      sources: VERIFIED_SOURCES.platforms,
      content: ar ? (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>المنصة</th>
                <th>الأبعاد</th>
                <th>أقصى مدة</th>
                <th>أقصى حجم ملف</th>
                <th>معدل البت الموصى به</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>يوتيوب طويل</strong></td>
                <td>16:9</td>
                <td>12 ساعة (حساب موثّق)</td>
                <td>256 GB</td>
                <td>1080p: 8–12 Mbps · 4K: 35–68 Mbps</td>
              </tr>
              <tr>
                <td><strong>يوتيوب شورتس</strong></td>
                <td>9:16 (أو 1:1)</td>
                <td>3 دقائق</td>
                <td>256 GB</td>
                <td>~20 Mbps</td>
              </tr>
              <tr>
                <td><strong>تيك توك</strong></td>
                <td>9:16</td>
                <td>10د تطبيق / 60د ويب (&gt;60ث للمكافآت)</td>
                <td>288 MB – 2 GB</td>
                <td>15–20 Mbps</td>
              </tr>
              <tr>
                <td><strong>إنستغرام ريلز</strong></td>
                <td>9:16</td>
                <td>3 دقائق</td>
                <td>4 GB</td>
                <td>15–25 Mbps</td>
              </tr>
              <tr>
                <td><strong>فيسبوك ريلز / فيديو</strong></td>
                <td>9:16 / 16:9</td>
                <td>90ث ريلز · 240د فيديو طويل</td>
                <td>4 GB (10 GB ويب)</td>
                <td>15–20 Mbps (ريلز) · 8–15 Mbps (طويل)</td>
              </tr>
            </tbody>
          </table>
          <div className="callout warn">
            <strong>الامتثال الإلزامي للذكاء الاصطناعي:</strong> فعّل دائماً خيار الإفصاح (<em>Altered/Synthetic</em> في يوتيوب، و<em>AIGC</em> في تيك توك، و<em>AI Info</em> في ميتا) عند وجود وجوه أو مشاهد واقعية مولدة بالذكاء الاصطناعي. لا تنشر أبداً فيديوهات بعلامة مائية لمنصة أخرى أو صور ثابتة مكررة.
          </div>
          <div className="callout ok">
            <strong>معادلة 4,000 ساعة مشاهدة:</strong> بمتوسط مشاهدة 4.5 دقيقة، تحتاج ~53,300 مشاهدة طويلة إجمالاً. بنشر <strong>4 فيديوهات طويلة شهرياً</strong> (16–24 فيديو في 4–6 أشهر)، تحتاج فقط ~2,200–3,300 مشاهدة لكل فيديو — أسهل بكثير من 10 مليون مشاهدة شورتس خلال 90 يوماً.
          </div>
        </>
      ) : (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>Platform</th>
                <th>Aspect Ratio</th>
                <th>Max Duration</th>
                <th>Max File Size</th>
                <th>Bitrate Target</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>YouTube Long-Form</strong></td>
                <td>16:9</td>
                <td>12 hours (verified)</td>
                <td>256 GB</td>
                <td>1080p: 8–12 Mbps · 4K: 35–68 Mbps</td>
              </tr>
              <tr>
                <td><strong>YouTube Shorts</strong></td>
                <td>9:16 (or 1:1)</td>
                <td>3 minutes</td>
                <td>256 GB</td>
                <td>~20 Mbps</td>
              </tr>
              <tr>
                <td><strong>TikTok</strong></td>
                <td>9:16</td>
                <td>10m app / 60m web (&gt;60s Rewards)</td>
                <td>288 MB – 2 GB</td>
                <td>15–20 Mbps</td>
              </tr>
              <tr>
                <td><strong>Instagram Reels</strong></td>
                <td>9:16</td>
                <td>3 minutes</td>
                <td>4 GB</td>
                <td>15–25 Mbps</td>
              </tr>
              <tr>
                <td><strong>Facebook Reels / Video</strong></td>
                <td>9:16 / 16:9</td>
                <td>90s Reels · 240m Long Video</td>
                <td>4 GB (10 GB web)</td>
                <td>15–20 Mbps (Reels) · 8–15 Mbps (Long)</td>
              </tr>
            </tbody>
          </table>
          <div className="callout warn">
            <strong>Mandatory AI Compliance:</strong> Always toggle <em>Altered/Synthetic</em> (YouTube), <em>AIGC</em> (TikTok), and <em>AI Info</em> (Meta) for realistic synthetic faces, voices, or scenes. Never upload watermarked cross-posts, static slideshows, or unedited loop templates.
          </div>
          <div className="callout ok">
            <strong>4,000 Watch-Hour Math:</strong> At 4.5 min average view duration, 4,000 watch hours = ~53,300 total long-form views. Publishing <strong>4 long-form videos/month</strong> (16–24 videos in 4–6 months) requires just <strong>~2,200–3,300 views per video</strong>—far easier than hitting 10M Shorts views in 90 days.
          </div>
        </>
      ),
    });
  };

  return (
    <>
      <div className="slide-top">
        <div>
          <div className="slide-eyebrow">{ar ? 'الشريحة 08 · مواصفات النشر والخطة الشهرية' : 'Slide 08 · Production Specs & Execution'}</div>
          <h1>{ar ? 'مواصفات النشر والمنطقة الآمنة والجدول الشهري' : 'Publishing Specs, Safe Zone & Monthly Cadence'}</h1>
          <p className="slide-subtitle">
            {ar
              ? 'ملف رئيسي واحد بدقة 1080×1920 (MP4 H.264، 15–20 Mbps، صوت -14 LUFS) + مضاعف 1-إلى-4 من الطويل إلى القصير.'
              : 'One clean 9:16 master export (1080×1920, MP4 H.264, 15–20 Mbps, -14 LUFS) + a 1-to-4 Long-to-Short monthly multiplier.'}
          </p>
        </div>
        <button type="button" className="detail-btn" onClick={openFullDetails}>
          <FileText size={16} />
          {t.viewDetails}
        </button>
      </div>

      <div className="two-col-even">
        <div className="panel">
          <h3>{ar ? 'المنطقة الآمنة الموحدة 9:16 (1080 × 1920 بكسل)' : 'Universal 9:16 Safe Zone (1080 × 1920 px)'}</h3>
          <div className="safe-flex">
            <div className="phone-frame" aria-label="9:16 Safe Zone" dir="ltr">
              <div className="zone-top">{ar ? 'هامش علوي (~12%)' : 'Top UI (~12%)'}</div>
              <div className="zone-safe">
                <span>{ar ? 'المنطقة الآمنة' : 'SAFE BOX'}</span>
                <span style={{ fontSize: '0.78rem' }}>900×1400</span>
                <span style={{ fontWeight: 500 }}>{ar ? 'الوجوه والترجمة' : 'Faces & Text'}</span>
              </div>
              <div className="zone-right">{ar ? 'الأزرار (~13%)' : 'Buttons (~13%)'}</div>
              <div className="zone-bottom">{ar ? 'الوصف واسم الحساب (~25–32%)' : 'Captions, Audio & Handle (~25–32%)'}</div>
            </div>
            <ul className="bullet-list" style={{ flex: 1 }}>
              <li>
                <span>
                  {ar
                    ? <><strong>تصدير القصير الموحّد:</strong> 1080×1920 بصيغة MP4 (H.264)، 30/60 إطاراً، 15–20 Mbps، صوت AAC-LC 320 kbps بمستوى <code>-14 LUFS</code>.</>
                    : <><strong>Master Short:</strong> 1080×1920 MP4 (H.264), 30/60 fps, 15–20 Mbps, AAC-LC 320 kbps, <code>-14 LUFS</code>.</>}
                </span>
              </li>
              <li>
                <span>
                  {ar
                    ? <><strong>المدة المثالية:</strong> 60–90 ثانية (تناسب شرط تيك توك &gt;60ث، وحد فيسبوك 90ث، ويوتيوب/إنستغرام 3د).</>
                    : <><strong>Sweet-Spot Length:</strong> 60–90 seconds (satisfies TikTok &gt;60s, FB Reels 90s cap, YT/IG 3m).</>}
                </span>
              </li>
              <li>
                <span>
                  {ar
                    ? <><strong>وسم الذكاء الاصطناعي:</strong> أفصح عن المشاهد الواقعية المولدة بالذكاء الاصطناعي؛ يوتيوب يؤكد أن الوسم لا يضر بالوصول.</>
                    : <><strong>AI Labels:</strong> Disclose realistic synthetic media natively; disclosure does <em>not</em> hurt YouTube reach.</>}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="panel">
          <h3>{ar ? 'مستويات الإنتاج الشهري (الفيديوهات الأساسية مقابل النشر المتعدد)' : 'Monthly Output Tiers (Core Videos vs. Cross-Posted Uploads)'}</h3>
          <div className="chart-box-sm">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cadenceData} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis dataKey="tier" tick={{ fill: 'var(--chart-text)', fontSize: 12 }} />
                <YAxis tick={{ fill: 'var(--chart-text)', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    color: 'var(--text)',
                  }}
                />
                <Legend />
                <Bar dataKey="longForm" name={ar ? 'فيديو طويل (16:9)' : 'Long-Form (16:9)'} fill="#4f46e5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="shortForm" name={ar ? 'فيديو قصير (9:16)' : 'Short-Form (9:16)'} fill="#059669" radius={[4, 4, 0, 0]} />
                <Bar dataKey="totalUploads" name={ar ? 'إجمالي النشرات (4 منصات)' : 'Total Platform Uploads'} fill="#0284c7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="callout ok">
            {ar
              ? <><strong>المعدل المثالي:</strong> <strong>4 فيديوهات طويلة + 16 قصيراً = 20 فيديو أساسياً/شهر</strong> (72 نشرة عبر 4 منصات) من 4 سيناريوهات أسبوعية فقط.</>
              : <><strong>Sweet Spot:</strong> <strong>4 Long + 16 Shorts = 20 core videos/mo</strong> (72 uploads across 4 platforms) from just 4 weekly scripts.</>}
          </div>
        </div>
      </div>
    </>
  );
}
