import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header.jsx';
import SlideFooter from './components/SlideFooter.jsx';
import DetailModal from './components/DetailModal.jsx';
import SlideExecutive from './components/slides/SlideExecutive.jsx';
import SlideChannelRpm from './components/slides/SlideChannelRpm.jsx';
import SlideEgyptVsUsa from './components/slides/SlideEgyptVsUsa.jsx';
import SlideCostCompare from './components/slides/SlideCostCompare.jsx';
import SlideHardwareFit from './components/slides/SlideHardwareFit.jsx';
import SlideCalculator from './components/slides/SlideCalculator.jsx';
import SlideGrowthPath from './components/slides/SlideGrowthPath.jsx';
import SlideSpecsCadence from './components/slides/SlideSpecsCadence.jsx';
import SlideSources from './components/slides/SlideSources.jsx';
import { SLIDES } from './data/studyData';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [theme, setTheme] = useState(() => localStorage.getItem('feasibility-theme') || 'light');
  const [lang, setLang] = useState(() => localStorage.getItem('feasibility-lang') || 'en');
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: '',
    subtitle: '',
    content: null,
    sources: [],
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('feasibility-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('feasibility-lang', lang);
  }, [lang]);

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((i) => Math.min(SLIDES.length - 1, i + 1));
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (modalState.isOpen) return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (lang === 'ar') {
        if (e.key === 'ArrowLeft') goNext();
        if (e.key === 'ArrowRight') goPrev();
      } else {
        if (e.key === 'ArrowRight') goNext();
        if (e.key === 'ArrowLeft') goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, modalState.isOpen, lang]);

  const openDetails = (payload) => {
    setModalState({ isOpen: true, ...payload });
  };

  const closeDetails = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const renderSlide = () => {
    switch (SLIDES[currentIndex].id) {
      case 'executive':
        return <SlideExecutive lang={lang} onOpenDetails={openDetails} onGoToSlide={setCurrentIndex} />;
      case 'rpm':
        return <SlideChannelRpm lang={lang} onOpenDetails={openDetails} />;
      case 'region':
        return <SlideEgyptVsUsa lang={lang} onOpenDetails={openDetails} />;
      case 'costs':
        return <SlideCostCompare lang={lang} onOpenDetails={openDetails} />;
      case 'hardware':
        return <SlideHardwareFit lang={lang} onOpenDetails={openDetails} />;
      case 'calculator':
        return <SlideCalculator lang={lang} onOpenDetails={openDetails} />;
      case 'growth':
        return <SlideGrowthPath lang={lang} onOpenDetails={openDetails} />;
      case 'specs':
        return <SlideSpecsCadence lang={lang} onOpenDetails={openDetails} />;
      case 'sources':
        return <SlideSources lang={lang} />;
      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <Header
        currentIndex={currentIndex}
        onSelectSlide={setCurrentIndex}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
      />

      <main className="slide-stage">
        <section key={`${SLIDES[currentIndex].id}-${lang}`} className="slide-frame" aria-live="polite">
          {renderSlide()}
        </section>
      </main>

      <SlideFooter lang={lang} currentIndex={currentIndex} onPrev={goPrev} onNext={goNext} />

      <DetailModal
        lang={lang}
        isOpen={modalState.isOpen}
        onClose={closeDetails}
        title={modalState.title}
        subtitle={modalState.subtitle}
        sources={modalState.sources}
      >
        {modalState.content}
      </DetailModal>
    </div>
  );
}
