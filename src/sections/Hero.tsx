import { useEffect, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  // Load animation
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    // Background
    tl.fromTo(
      bgRef.current,
      { opacity: 0, scale: 1.06 },
      { opacity: 1, scale: 1, duration: 1.2 },
      0
    );

    // Eyebrow
    tl.fromTo(
      eyebrowRef.current,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6 },
      0.15
    );

    // Headline (split into words)
    if (headlineRef.current) {
      const words = headlineRef.current.querySelectorAll('.word');
      tl.fromTo(
        words,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.06 },
        0.25
      );
    }

    // Body
    tl.fromTo(
      bodyRef.current,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6 },
      0.55
    );

    // CTA
    tl.fromTo(
      ctaRef.current,
      { y: 14, opacity: 0, scale: 0.98 },
      { y: 0, opacity: 1, scale: 1, duration: 0.5 },
      0.7
    );

    // Scroll hint
    tl.fromTo(
      scrollHintRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      0.95
    );

    return () => {
      tl.kill();
    };
  }, []);

  // Scroll-driven animation
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset to visible state when scrolling back
            gsap.set([eyebrowRef.current, bodyRef.current, ctaRef.current], {
              opacity: 1,
              x: 0,
              y: 0,
            });
            if (headlineRef.current) {
              gsap.set(headlineRef.current.querySelectorAll('.word'), {
                opacity: 1,
                x: 0,
              });
            }
            gsap.set(bgRef.current, { scale: 1, x: 0 });
          },
        },
      });

      // EXIT phase (70% - 100%)
      // Headline exits left
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        scrollTl.fromTo(
          words,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        );
      }

      // Eyebrow exits
      scrollTl.fromTo(
        eyebrowRef.current,
        { x: 0, opacity: 1 },
        { x: '-12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Body exits
      scrollTl.fromTo(
        bodyRef.current,
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0, ease: 'power2.in' },
        0.72
      );

      // CTA exits down
      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Scroll hint fades early
      scrollTl.fromTo(
        scrollHintRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.6
      );

      // Background drifts
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1, x: 0 },
        { scale: 1.08, x: '6vw', ease: 'none' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToWorks = () => {
    const worksSection = document.getElementById('works');
    if (worksSection) {
      worksSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="section-pinned flex items-center justify-start"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/hero_bg.jpg"
          alt="Cinematic background"
          className="w-full h-full object-cover"
        />
        {/* Vignette overlay */}
        <div className="absolute inset-0 vignette-overlay" />
        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/80 via-[#0B0B0D]/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 md:px-8 lg:px-[8vw] w-full max-w-[640px]">
        {/* Eyebrow */}
        <span
          ref={eyebrowRef}
          className="label-text text-[#A7A7AD] block mb-6"
          style={{ opacity: 0 }}
        >
          Creative Studio
        </span>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="text-[#F4F4F5] text-4xl sm:text-5xl md:text-6xl lg:text-[clamp(44px,5vw,84px)] font-bold leading-[1.1] mb-6"
        >
          <span className="word inline-block">We</span>{' '}
          <span className="word inline-block">craft</span>{' '}
          <span className="word inline-block">visual</span>{' '}
          <span className="word inline-block">stories</span>{' '}
          <span className="word inline-block">that</span>{' '}
          <span className="word inline-block">move</span>{' '}
          <span className="word inline-block">Ideas.</span>
        </h1>

        {/* Body */}
        <p
          ref={bodyRef}
          className="text-[#A7A7AD] text-base md:text-lg leading-relaxed mb-8 max-w-[480px]"
          style={{ opacity: 0 }}
        >
          Film, brand systems, and digital experiences—built with precision and a bit of obsession.
        </p>

        {/* CTA */}
        <button
          ref={ctaRef}
          onClick={scrollToWorks}
          className="group relative inline-flex items-center gap-2 px-6 py-3 border border-[#F4F4F5]/20 text-[#F4F4F5] text-sm font-medium hover:border-[#9E3F3F] hover:text-[#9E3F3F] transition-all duration-300"
          style={{ opacity: 0 }}
        >
          Explore selected works
          <span className="w-4 h-[1px] bg-current transition-all duration-300 group-hover:w-6" />
        </button>
      </div>

      {/* Scroll Hint */}
      <div
        ref={scrollHintRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        style={{ opacity: 0 }}
      >
        <span className="label-text text-[#A7A7AD]">Scroll</span>
        <ChevronDown className="w-4 h-4 text-[#A7A7AD] animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
