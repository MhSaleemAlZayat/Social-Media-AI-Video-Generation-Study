import React from 'react';
import { Sun, Moon, BookOpen, Languages } from 'lucide-react';
import { UI_TEXT } from '../data/translations';

export default function Header({
  currentIndex,
  onSelectSlide,
  theme,
  onToggleTheme,
  lang,
  onToggleLang,
}) {
  const t = UI_TEXT[lang];

  return (
    <header className="deck-header">
      <div className="deck-header-inner">
        <div className="brand-group">
          <div className="brand-mark">AI</div>
          <div className="brand-text">
            <strong>{t.brandTitle}</strong>
            <span>{t.brandSub}</span>
          </div>
        </div>

        <nav className="slide-nav-pills" aria-label="Slide navigation">
          {t.slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              className={`nav-pill ${idx === currentIndex ? 'active' : ''}`}
              onClick={() => onSelectSlide(idx)}
            >
              {slide.short}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={() => onSelectSlide(t.slides.length - 1)}
          >
            <BookOpen size={15} />
            <span>{t.sourcesBtn}</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleLang}
            aria-label="Switch language between English and Arabic"
          >
            <Languages size={15} />
            <span>{t.langToggle}</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label="Toggle Light and Dark theme"
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            <span>{theme === 'light' ? t.darkBtn : t.lightBtn}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
