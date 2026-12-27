import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FALLBACK_PRODUCT_IMAGE, HERO_ASSETS } from '../data/seedData';
import { useMouseParallax } from '../hooks/useMouseParallax';

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const AMBER_PARTICLES = [
  { id: 1, left: '54%', bottom: '18%', size: 4, dur: '6.8s', delay: '0s', driftX: '14px' },
  { id: 2, left: '66%', bottom: '22%', size: 3, dur: '8.2s', delay: '1.1s', driftX: '-12px' },
  { id: 3, left: '74%', bottom: '15%', size: 5, dur: '7.5s', delay: '2.4s', driftX: '18px' },
  { id: 4, left: '59%', bottom: '30%', size: 2.5, dur: '6.2s', delay: '0.6s', driftX: '-10px' },
  { id: 5, left: '70%', bottom: '28%', size: 3.5, dur: '9.1s', delay: '3.2s', driftX: '12px' },
  { id: 6, left: '48%', bottom: '20%', size: 3, dur: '7.8s', delay: '1.8s', driftX: '-14px' },
  { id: 7, left: '63%', bottom: '14%', size: 4.5, dur: '8.6s', delay: '4.1s', driftX: '8px' },
];

export function HeroSlider() {
  const {
    lang,
    isRtl,
    products,
    heroSlides,
    setActiveCategory,
    setShowAllProducts,
    setQuickViewProduct,
  } = useStore();

  const activeSlides = useMemo(() => {
    const enabled = [...heroSlides]
      .filter((s) => s.isActive)
      .sort((a, b) => a.order - b.order);
    return enabled.length > 0 ? enabled : heroSlides.slice(0, 1);
  }, [heroSlides]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = activeSlides.length > 0 ? activeIndex % activeSlides.length : 0;

  const heroSectionRef = useRef<HTMLElement>(null);
  const parallax = useMouseParallax();

  const { scrollYProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });

  const watchScrollY = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const watchScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const perfumeScrollY = useTransform(scrollYProgress, [0, 1], [0, -26]);
  const perfumeScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const bgScrollY = useTransform(scrollYProgress, [0, 1], [0, 42]);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (activeSlides.length === 0) return;
      const normalized = (nextIndex + activeSlides.length) % activeSlides.length;
      setDirection(nextIndex >= safeIndex ? 1 : -1);
      setActiveIndex(normalized);
    },
    [activeSlides.length, safeIndex],
  );

  const handleNext = useCallback(() => {
    if (activeSlides.length <= 1) return;
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % activeSlides.length);
  }, [activeSlides.length]);

  const handlePrev = useCallback(() => {
    if (activeSlides.length <= 1) return;
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  }, [activeSlides.length]);

  useEffect(() => {
    if (isPaused || activeSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      handleNext();
    }, 9500);
    return () => window.clearInterval(timer);
  }, [isPaused, activeSlides.length, handleNext]);

  const slide = activeSlides[safeIndex];
  if (!slide) return null;

  const handlePrimaryCta = () => {
    setActiveCategory(slide.targetCategory);
    setShowAllProducts(slide.targetCategory !== 'all');
    const el = document.getElementById('best-sellers');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSecondaryCta = () => {
    setActiveCategory('all');
    setShowAllProducts(true);
    const el = document.getElementById('best-sellers');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openHeroProduct = (productId: string) => {
    const found = products.find((p) => p.id === productId && p.isVisible);
    if (found) setQuickViewProduct(found);
  };

  return (
    <section
      id="hero"
      ref={heroSectionRef}
      onMouseMove={parallax.handleMouseMove}
      onMouseLeave={() => {
        parallax.handleMouseLeave();
        setIsPaused(false);
      }}
      onMouseEnter={() => setIsPaused(true)}
      className="relative w-full min-h-[600px] lg:min-h-[670px] pt-[92px] pb-16 lg:pb-20 overflow-hidden bg-[#090909] flex items-center"
    >
      {/* Layer 0: Deep Obsidian Marble & Velvet Studio Atmosphere */}
      <motion.div
        style={{ y: bgScrollY }}
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      >
        <img
          src={HERO_ASSETS.obsidianMarbleBg}
          alt="Obsidian marble and black silk stage"
          aria-hidden="true"
          className={`w-full h-full object-cover object-center opacity-90 transition-transform duration-700 ${
            isRtl ? 'scale-105' : 'scale-105 -scale-x-105'
          }`}
        />
        <div
          className={`absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-[#090909] via-[#090909]/68 to-transparent'
              : 'bg-gradient-to-r from-[#090909] via-[#090909]/68 to-transparent'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/65" />
      </motion.div>

      {/* Left / Right Minimal Gold Chevron Controls */}
      {activeSlides.length > 1 && (
        <>
          <button
            id="hero-prev-btn"
            type="button"
            onClick={isRtl ? handleNext : handlePrev}
            aria-label={isRtl ? 'الشريحة التالية' : 'Previous slide'}
            className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30 min-w-[44px] min-h-[44px] rounded-full items-center justify-center text-[#D4AF37]/65 hover:text-[#F3D578] hover:bg-[#D4AF37]/10 border border-transparent hover:border-[#D4AF37]/30 transition-all duration-300 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.25} />
          </button>
          <button
            id="hero-next-btn"
            type="button"
            onClick={isRtl ? handlePrev : handleNext}
            aria-label={isRtl ? 'الشريحة السابقة' : 'Next slide'}
            className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30 min-w-[44px] min-h-[44px] rounded-full items-center justify-center text-[#D4AF37]/65 hover:text-[#F3D578] hover:bg-[#D4AF37]/10 border border-transparent hover:border-[#D4AF37]/30 transition-all duration-300 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" strokeWidth={1.25} />
          </button>
        </>
      )}

      {/* Main Content Container */}
      <div className="relative z-20 w-full max-w-[1380px] mx-auto px-5 sm:px-10 lg:px-16">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`${slide.id}-${lang}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35, ease: LUXURY_EASE } }}
            className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-10 lg:gap-6"
          >
            {/* Right Column in RTL (Start Column): Editorial Typography & CTAs */}
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-start text-start z-20">
              <motion.h1
                initial={{ opacity: 0, x: isRtl ? 24 : -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.85, delay: 0.45, ease: LUXURY_EASE }}
                className="text-3xl sm:text-[42px] xl:text-[48px] font-extrabold leading-[1.2] tracking-tight text-gold-gradient drop-shadow-[0_6px_28px_rgba(212,175,55,0.16)]"
              >
                {slide.headline[lang]}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, x: isRtl ? 24 : -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.85, delay: 0.55, ease: LUXURY_EASE }}
                className="mt-3 sm:mt-4 text-sm sm:text-lg lg:text-[18.5px] text-[#D8D5CC]/90 max-w-xl leading-relaxed font-normal"
              >
                {slide.subtitle[lang]}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, x: isRtl ? 24 : -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.85, delay: 0.65, ease: LUXURY_EASE }}
                className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
              >
                <motion.button
                  id="hero-primary-cta"
                  type="button"
                  whileHover={{ scale: 1.025 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handlePrimaryCta}
                  className="btn-shimmer min-h-[46px] inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 rounded-xl bg-gold-gradient text-[#090909] font-bold text-sm sm:text-[15px] shadow-[0_8px_32px_rgba(212,175,55,0.32)] hover:shadow-[0_12px_40px_rgba(212,175,55,0.48)] transition-shadow duration-300 cursor-pointer"
                >
                  <span>{slide.primaryCta[lang]}</span>
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4" strokeWidth={2} />
                  ) : (
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  )}
                </motion.button>

                <motion.button
                  id="hero-secondary-cta"
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleSecondaryCta}
                  className="min-h-[46px] inline-flex items-center justify-center px-6 sm:px-7 py-3 rounded-xl bg-[#121212]/70 backdrop-blur-md border border-[#D4AF37]/45 text-[#F5F5F0] hover:text-[#F3D578] hover:border-[#D4AF37] hover:bg-[#191919]/85 hover:shadow-[0_0_24px_rgba(212,175,55,0.16)] font-semibold text-sm sm:text-[15px] transition-all duration-300 cursor-pointer"
                >
                  {slide.secondaryCta[lang]}
                </motion.button>
              </motion.div>
            </div>

            {/* Left Column in RTL (End Column): Multi-Layered 3D Animated Product Composition */}
            <div
              className="lg:col-span-6 order-1 lg:order-2 relative h-[300px] sm:h-[420px] lg:h-[470px] flex items-center justify-center select-none"
              style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
            >
              {/* Layer 1: Ambient Rim Lighting, Bloom & Rising Amber Mist */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: LUXURY_EASE }}
                style={{ x: parallax.glow.x, y: parallax.glow.y }}
                className="absolute inset-0 pointer-events-none flex items-center justify-center"
              >
                <div
                  className="w-[280px] h-[280px] sm:w-[460px] sm:h-[460px] rounded-full blur-[78px] opacity-65"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(243,213,120,0.28) 0%, rgba(212,175,55,0.14) 42%, rgba(9,9,9,0) 74%)',
                  }}
                />
                <div
                  className="absolute -top-12 left-6 w-64 h-80 rotate-[24deg] blur-[54px] opacity-40"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(243,213,120,0.34) 0%, rgba(212,175,55,0.06) 65%, transparent 100%)',
                  }}
                />
              </motion.div>

              {/* Drifting Golden Bokeh / Amber Mist Particles */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {AMBER_PARTICLES.map((p) => (
                  <span
                    key={p.id}
                    className="amber-particle absolute rounded-full"
                    style={
                      {
                        left: p.left,
                        bottom: p.bottom,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        background:
                          'radial-gradient(circle, #F3D578 0%, rgba(212,175,55,0.3) 65%, transparent 100%)',
                        boxShadow: '0 0 10px rgba(243,213,120,0.55)',
                        '--dur': p.dur,
                        '--delay': p.delay,
                        '--drift-x': p.driftX,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>

              {/* Grounded Silk Contact Shadow on the Marble Slab */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.1, delay: 0.25, ease: LUXURY_EASE }}
                className="absolute bottom-3 sm:bottom-6 w-[76%] max-w-[430px] h-12 rounded-full blur-2xl bg-black/85 pointer-events-none"
              />

              {/* Layer 2 (Midground Right): Perfume Bottle Cutout */}
              <motion.div
                style={{ y: perfumeScrollY, scale: perfumeScrollScale }}
                className="absolute right-[8%] sm:right-[13%] lg:right-[10%] bottom-[10%] sm:bottom-[10%] z-10"
              >
                <motion.div
                  style={{
                    x: parallax.perfume.x,
                    y: parallax.perfume.y,
                    rotateX: parallax.perfume.rotateX,
                    rotateY: parallax.perfume.rotateY,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 1.0, delay: 0.2, ease: LUXURY_EASE }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => openHeroProduct(slide.midgroundItem.productId)}
                      aria-label={slide.midgroundItem.alt[lang]}
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: 7.2,
                        delay: 0.8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="relative group block w-[135px] sm:w-[205px] lg:w-[225px] focus:outline-none cursor-pointer"
                    >
                      <img
                        src={slide.midgroundItem.image || FALLBACK_PRODUCT_IMAGE}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                        }}
                        alt={slide.midgroundItem.alt[lang]}
                        className="w-full h-auto max-h-[250px] sm:max-h-[370px] object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:scale-[1.03]"
                        draggable={false}
                      />
                      <div
                        className="absolute inset-0 overflow-hidden pointer-events-none"
                        style={{
                          WebkitMaskImage:
                            'radial-gradient(ellipse 68% 78% at 50% 52%, black 40%, transparent 76%)',
                          maskImage:
                            'radial-gradient(ellipse 68% 78% at 50% 52%, black 40%, transparent 76%)',
                        }}
                      >
                        <div className="specular-glint-beam specular-glint-delayed" />
                      </div>
                    </motion.button>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Layer 3 (Foreground Left): Chronograph Watch Cutout */}
              <motion.div
                style={{ y: watchScrollY, scale: watchScrollScale }}
                className="absolute left-[7%] sm:left-[13%] lg:left-[10%] bottom-[4%] sm:bottom-[6%] z-20"
              >
                <motion.div
                  style={{
                    x: parallax.watch.x,
                    y: parallax.watch.y,
                    rotateX: parallax.watch.rotateX,
                    rotateY: parallax.watch.rotateY,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, x: -35, rotate: -4 }}
                    animate={{ opacity: 1, x: 0, rotate: 0 }}
                    transition={{ duration: 1.05, delay: 0.35, ease: LUXURY_EASE }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => openHeroProduct(slide.foregroundItem.productId)}
                      aria-label={slide.foregroundItem.alt[lang]}
                      animate={{ y: [0, -8, 0], rotate: [0, 0.8, 0] }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="relative group block w-[160px] sm:w-[240px] lg:w-[268px] focus:outline-none cursor-pointer"
                    >
                      <img
                        src={slide.foregroundItem.image || FALLBACK_PRODUCT_IMAGE}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                        }}
                        alt={slide.foregroundItem.alt[lang]}
                        className="w-full h-auto max-h-[270px] sm:max-h-[410px] object-contain drop-shadow-[0_30px_48px_rgba(0,0,0,0.92)] transition-transform duration-500 group-hover:scale-[1.03]"
                        draggable={false}
                      />
                      <div
                        className="absolute inset-0 overflow-hidden pointer-events-none"
                        style={{
                          WebkitMaskImage:
                            'radial-gradient(ellipse 68% 78% at 50% 50%, black 42%, transparent 76%)',
                          maskImage:
                            'radial-gradient(ellipse 68% 78% at 50% 50%, black 42%, transparent 76%)',
                        }}
                      >
                        <div className="specular-glint-beam" />
                      </div>
                    </motion.button>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Pagination Indicators */}
        {activeSlides.length > 1 && (
          <div
            className="mt-6 lg:mt-2 flex items-center justify-center gap-2.5 z-30 relative"
            role="tablist"
            aria-label="Hero slides"
          >
            {activeSlides.map((s, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={s.id}
                  id={`hero-dot-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={s.headline[lang]}
                  onClick={() => goToSlide(idx)}
                  className="py-3 px-1 cursor-pointer focus:outline-none"
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className={`block h-[4px] rounded-full transition-colors duration-300 ${
                      isActive
                        ? 'w-9 bg-gold-gradient shadow-[0_0_14px_rgba(212,175,55,0.75)]'
                        : 'w-4 bg-white/20 hover:bg-[#D4AF37]/45'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
