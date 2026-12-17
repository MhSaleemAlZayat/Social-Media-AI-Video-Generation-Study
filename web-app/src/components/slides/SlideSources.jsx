import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { VERIFIED_SOURCES } from '../../data/studyData';

export default function SlideSources({ lang }) {
  const ar = lang === 'ar';

  const renderGroup = (title, items) => (
    <div className="panel">
      <h3>{title}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map((item) => (
          <a
            key={item.url}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="source-link"
          >
            <div>
              <span className="badge badge-info" style={{ marginInlineEnd: 8 }}>{item.tag}</span>
              <span>{item.label}</span>
            </div>
            <ExternalLink size={15} style={{ flexShrink: 0 }} />
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <div className="slide-top">
        <div>
          <div className="slide-eyebrow">{ar ? 'الشريحة 09 · مصادر المعلومات الرسمية' : 'Slide 09 · Source of Truth'}</div>
          <h1>{ar ? 'الروابط المرجعية الموثقة' : 'Verified Reference URLs'}</h1>
          <p className="slide-subtitle">
            {ar
              ? 'جميع شروط تحقيق الدخل، ومعاهدة الضرائب، وتعرفة الكهرباء في مصر، وأسعار السحابة وأدوات الذكاء الاصطناعي موثقة من المصادر الرسمية أدناه.'
              : 'Every policy threshold, tax treaty rate, electricity tariff, cloud GPU rate, and SaaS pricing figure in this study is backed by the official sources below.'}
          </p>
        </div>
        <span className="badge badge-ok" style={{ padding: '7px 12px', fontSize: '0.8rem' }}>
          <ShieldCheck size={15} /> {ar ? '14 مصدراً رسمياً موثقاً' : '14 Official Sources Verified'}
        </span>
      </div>

      <div className="sources-grid">
        {renderGroup(ar ? 'سياسات المنصات وتحقيق الدخل' : 'Platform Policies & Monetization', VERIFIED_SOURCES.platforms)}
        {renderGroup(ar ? 'المعاهدات الضريبية وتعرفة كهرباء مصر' : 'Tax Treaties & Egypt Power Tariffs', VERIFIED_SOURCES.taxEnergy)}
        {renderGroup(ar ? 'السحابة وأدوات SaaS واختبارات الأداء' : 'Cloud GPUs, SaaS & Benchmarks', VERIFIED_SOURCES.computeSaas)}
      </div>
    </>
  );
}
