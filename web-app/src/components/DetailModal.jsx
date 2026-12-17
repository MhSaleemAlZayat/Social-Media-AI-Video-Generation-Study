import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { UI_TEXT } from '../data/translations';

export default function DetailModal({ lang = 'en', isOpen, onClose, title, subtitle, children, sources = [] }) {
  const t = UI_TEXT[lang];

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3>{title}</h3>
            {subtitle && <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{subtitle}</p>}
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.closeBtn}>
            <X size={16} />
            {t.closeBtn}
          </button>
        </div>

        <div className="modal-body">
          {children}

          {sources.length > 0 && (
            <div className="panel" style={{ marginTop: 4 }}>
              <h3 style={{ fontSize: '0.9rem' }}>{t.sourcesHeading}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {sources.map((src) => (
                  <a
                    key={src.url}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="source-link"
                  >
                    <span>{src.label}</span>
                    <ExternalLink size={14} style={{ flexShrink: 0 }} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
