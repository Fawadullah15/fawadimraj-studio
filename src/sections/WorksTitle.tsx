import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WorksTitle = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      // Hairline
      scrollTl.fromTo(
        hairlineRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, ease: 'none' },
        0
      );

      // Headline
      scrollTl.fromTo(
        headlineRef.current,
        { y: '12vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.06
      );

      // Subline
      scrollTl.fromTo(
        sublineRef.current,
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.14
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        sublineRef.current,
        { y: 0, opacity: 1 },
        { y: '-8vh', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        hairlineRef.current,
        { scaleX: 1, opacity: 1 },
        { scaleX: 0, opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned flex flex-col items-center justify-center bg-[#0B0B0D]"
    >
      {/* Hairline */}
      <div
        ref={hairlineRef}
        className="hairline w-[10vw] mb-8 origin-center"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="text-[#F4F4F5] text-4xl sm:text-5xl md:text-6xl lg:text-[clamp(34px,3.6vw,56px)] font-bold text-center mb-4"
      >
        Selected Works
      </h2>

      {/* Subline */}
      <p
        ref={sublineRef}
        className="text-[#A7A7AD] text-base md:text-lg text-center"
      >
        A few recent releases and collaborations.
      </p>
    </section>
  );
};

export default WorksTitle;
