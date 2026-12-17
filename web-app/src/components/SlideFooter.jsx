import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { UI_TEXT } from '../data/translations';

export default function SlideFooter({ lang, currentIndex, onPrev, onNext }) {
  const t = UI_TEXT[lang];
  const total = t.slides.length;
  const pct = ((currentIndex + 1) / total) * 100;
  const isRtl = lang === 'ar';

  return (
    <footer className="slide-footer">
      <div className="progress-wrap">
        <span className="slide-counter">{t.slideOf(currentIndex + 1, total)}</span>
        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="slide-counter" style={{ fontWeight: 500 }}>
          {t.keysHint}
        </span>
      </div>

      <div className="nav-controls">
        <button
          type="button"
          className="nav-btn"
          onClick={onPrev}
          disabled={currentIndex === 0}
        >
          {isRtl ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {t.prevSlide}
        </button>
        <button
          type="button"
          className="nav-btn primary"
          onClick={onNext}
          disabled={currentIndex === total - 1}
        >
          {t.nextSlide}
          {isRtl ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>
    </footer>
  );
}
