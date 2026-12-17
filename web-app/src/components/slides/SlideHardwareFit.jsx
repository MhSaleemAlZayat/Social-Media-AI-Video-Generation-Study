import React from 'react';
import { FileText, Cpu } from 'lucide-react';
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
import { UI_TEXT, getLocalizedHardwareData } from '../../data/translations';

export default function SlideHardwareFit({ lang, onOpenDetails }) {
  const ar = lang === 'ar';
  const t = UI_TEXT[lang];
  const hwData = getLocalizedHardwareData(lang);

  const openFullDetails = () => {
    onOpenDetails({
      title: ar ? 'تقييم جهاز Alienware Aurora R13 (RTX 3080 10GB) وخطة التحسين' : 'Alienware Aurora R13 (RTX 3080 10 GB) — Technical Audit & Tuning',
      subtitle: ar
        ? 'القراءات الفعلية من لقطات جهازك وقائمة ضبط ComfyUI لتجنب نفاد الذاكرة (OOM)'
        : 'Exact hardware readings from your system screenshots and ComfyUI optimization checklist',
      sources: [VERIFIED_SOURCES.computeSaas[3], VERIFIED_SOURCES.computeSaas[1]],
      content: ar ? (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>المكوّن</th>
                <th>المواصفات المرصودة</th>
                <th>الأثر على الإنتاج</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>الجهاز والنظام</strong></td>
                <td>Alienware Aurora R13 · Windows 11 Home (Build 26300)</td>
                <td>جهاز مكتبي حديث x64 مع VBS/HVCI مفعّل.</td>
              </tr>
              <tr>
                <td><strong>المعالج (CPU)</strong></td>
                <td>Intel Core i9-12900F الجيل 12 (16 نواة / 24 مساراً)</td>
                <td>ممتاز لمونتاج DaVinci/Premiere والصوت وتجهيز Blender.</td>
              </tr>
              <tr>
                <td><strong>الرام (RAM)</strong></td>
                <td><strong>32.0 GB</strong> (31.8 GB متاح؛ 17.3 GB فارغ وقت الخمول)</td>
                <td>يلبي الحد الأدنى (32 GB) لنقل مشفرات النص T5/LLaVA في ComfyUI.</td>
              </tr>
              <tr>
                <td><strong>كرت الشاشة و VRAM</strong></td>
                <td><strong>RTX 3080 (10,240 MiB)</strong> · مستخدم 2,801 / <strong>متاح 7,253 MiB</strong> على 3440×1440</td>
                <td>إغلاق تسريع العتاد بالمتصفح يوفر ~1.5–2 GB إضافية لـ ComfyUI.</td>
              </tr>
            </tbody>
          </table>
          <div className="callout warn">
            <strong>قائمة ضبط ComfyUI لـ 10GB VRAM:</strong> (1) استخدم عقد <code>ComfyUI-GGUF</code> (`Q4_K_S`/`Q5_K_M` لـ Flux و `Q3`/`Q4` لـ Wan/Hunyuan). (2) انقل T5-XXL / LLaVA دائماً إلى رام الجهاز (32GB). (3) اجعل Wan/Hunyuan بدقة <strong>480p و 31–45 إطاراً</strong> وفعّل <em>TeaCache</em> ثم ارفع الدقة لاحقاً.
          </div>
        </>
      ) : (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>Component</th>
                <th>Observed Specification</th>
                <th>Production Impact</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>System / OS</strong></td>
                <td>Alienware Aurora R13 · Windows 11 Home (Build 26300)</td>
                <td>Modern x64 desktop; VBS/HVCI active.</td>
              </tr>
              <tr>
                <td><strong>CPU</strong></td>
                <td>12th Gen Intel Core i9-12900F (16 Cores / 24 Threads)</td>
                <td>Excellent for DaVinci/Premiere editing, audio, and Blender pre-processing.</td>
              </tr>
              <tr>
                <td><strong>System RAM</strong></td>
                <td><strong>32.0 GB</strong> (31.8 GB usable; 17.3 GB free at idle)</td>
                <td>Meets minimum 32 GB floor for T5/LLaVA CPU offloading in ComfyUI.</td>
              </tr>
              <tr>
                <td><strong>GPU &amp; Idle VRAM</strong></td>
                <td><strong>RTX 3080 (10,240 MiB)</strong> · 2,801 MiB used / <strong>7,253 MiB free</strong> @ 3440×1440</td>
                <td>Closing browser hardware acceleration frees ~1.5–2 GB extra VRAM for ComfyUI.</td>
              </tr>
            </tbody>
          </table>
          <div className="callout warn">
            <strong>10 GB VRAM ComfyUI Checklist:</strong> (1) Use City96 <code>ComfyUI-GGUF</code> nodes (`Q4_K_S`/`Q5_K_M` for Flux; `Q3`/`Q4` for Wan/Hunyuan).
            (2) Always offload T5-XXL / LLaVA text encoders to your 32 GB RAM. (3) Keep Wan/Hunyuan at <strong>480p &amp; 31–45 frames</strong>, enable <em>TeaCache</em> / <em>First Block Cache</em>, and upscale afterward.
          </div>
        </>
      ),
    });
  };

  return (
    <>
      <div className="slide-top">
        <div>
          <div className="slide-eyebrow">{ar ? 'الشريحة 05 · تقييم العتاد المحلي' : 'Slide 05 · Local Hardware Audit'}</div>
          <h1>{ar ? 'أداء جهازك Alienware R13 (RTX 3080 10GB)' : 'Your Alienware R13 (RTX 3080 10 GB) Performance Fit'}</h1>
          <p className="slide-subtitle">
            {ar
              ? 'درجات ملاءمة جهازك (i9-12900F و 32GB RAM و 10GB VRAM) لتشغيل Blender و ComfyUI محلياً.'
              : 'Suitability scores across Blender and ComfyUI workloads based on your observed i9-12900F, 32 GB RAM, and 10 GB VRAM.'}
          </p>
        </div>
        <button type="button" className="detail-btn" onClick={openFullDetails}>
          <FileText size={16} />
          {t.viewDetails}
        </button>
      </div>

      <div className="two-col">
        <div className="panel">
          <h3>{ar ? 'ملاءمة المهام على RTX 3080 (10GB) + 32GB RAM' : 'Workload Suitability Score (RTX 3080 10 GB + 32 GB RAM)'}</h3>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hwData} layout="vertical" margin={{ top: 8, right: 24, left: 10, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fill: 'var(--chart-text)', fontSize: 12 }} />
                <YAxis type="category" dataKey="workload" width={175} tick={{ fill: 'var(--chart-text)', fontSize: 12 }} />
                <Tooltip
                  formatter={(v, _n, props) => [`${v}/100 — ${props.payload.speed}`, props.payload.status]}
                  contentStyle={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    color: 'var(--text)',
                  }}
                />
                <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                  {hwData.map((item) => (
                    <Cell
                      key={item.workload}
                      fill={item.score >= 85 ? '#059669' : item.score >= 75 ? '#4f46e5' : '#f59e0b'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel" style={{ justifyContent: 'space-between' }}>
          <div>
            <h3>{ar ? 'ملخص المواصفات المرصودة' : 'Observed Specs Snapshot'}</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, margin: '10px 0 14px' }}>
              <span className="badge badge-info"><Cpu size={13} /> i9-12900F (16C/24T)</span>
              <span className="badge badge-info">32 GB RAM</span>
              <span className="badge badge-ok">RTX 3080 · 10 GB VRAM</span>
              <span className="badge badge-warn">{ar ? '2.8 GB مستخدمة بالخمول (3440×1440)' : '2.8 GB Idle Used (3440×1440)'}</span>
            </div>
            <ul className="bullet-list">
              <li>
                <span className="badge badge-ok">{ar ? 'محلي' : 'Run Local'}</span>
                <span>
                  {ar
                    ? <><strong>Blender OptiX و Flux GGUF و LTX-Video:</strong> سريعة وسلسة بدون أي تكلفة سحابية.</>
                    : <><strong>Blender OptiX, Flux GGUF &amp; LTX-Video:</strong> Fast, smooth, and zero cloud cost.</>}
                </span>
              </li>
              <li>
                <span className="badge badge-warn">{ar ? 'سحابي' : 'Offload'}</span>
                <span>
                  {ar
                    ? <><strong>Wan 14B / Hunyuan 13B:</strong> محدودة بدقة 480p (15–30 دقيقة للمقطع) — انقل اللقطات الثقيلة إلى <strong>RunPod 4090</strong> أو <strong>Kling</strong>.</>
                    : <><strong>Wan 14B / Hunyuan 13B:</strong> Capped at 480p (15–30 min/clip)—burst these hero shots to <strong>RunPod 4090</strong> or <strong>Kling</strong>.</>}
                </span>
              </li>
            </ul>
          </div>
          <div className="callout warn">
            {ar
              ? <><strong>ملاحظة حاسمة:</strong> سطح المكتب يستهلك 2,801 MiB من VRAM بالخمول (يتبقى 7.08 GB فقط). أغلق تسريع المتصفح قبل تشغيل ComfyUI!</>
              : <><strong>Critical Finding:</strong> Your desktop consumes 2,801 MiB VRAM at idle (leaving 7.08 GB free). Close hardware-accelerated browsers before launching ComfyUI!</>}
          </div>
        </div>
      </div>
    </>
  );
}
