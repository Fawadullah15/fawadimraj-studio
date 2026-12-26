import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ProjectHighlightProps {
  id?: string;
  label: string;
  title: string;
  description: string;
  image: string;
  index: string;
  bgDirection?: 'left' | 'right';
}

const ProjectHighlight = ({
  id,
  label,
  title,
  description,
  image,
  index,
  bgDirection = 'left',
}: ProjectHighlightProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const indexRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      // Background
      const bgStartX = bgDirection === 'left' ? '-8vw' : '8vw';
      const bgEndX = bgDirection === 'left' ? '6vw' : '-6vw';
      
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1.12, x: bgStartX, opacity: 0.6 },
        { scale: 1, x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Label
      scrollTl.fromTo(
        labelRef.current,
        { x: '-6vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.06
      );

      // Title
      scrollTl.fromTo(
        titleRef.current,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      // Description
      scrollTl.fromTo(
        descRef.current,
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.14
      );

      // CTA
      scrollTl.fromTo(
        ctaRef.current,
        { y: '4vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

      // Index
      scrollTl.fromTo(
        indexRef.current,
        { y: '3vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.2
      );

      // EXIT (70% - 100%)
      // Text block exits left
      scrollTl.fromTo(
        [labelRef.current, titleRef.current, descRef.current],
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in', stagger: 0.02 },
        0.7
      );

      // CTA exits down
      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Index fades
      scrollTl.fromTo(
        indexRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );

      // Background drifts
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1, x: 0 },
        { scale: 1.08, x: bgEndX, ease: 'none' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, [bgDirection]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className="section-pinned flex items-center justify-start"
    >
      {/* Background Image */}
      <div ref={bgRef} className="absolute inset-0 z-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        {/* Vignette overlay */}
        <div className="absolute inset-0 vignette-overlay" />
        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/85 via-[#0B0B0D]/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 md:px-8 lg:px-[8vw] w-full max-w-[560px]">
        {/* Label */}
        <span
          ref={labelRef}
          className="label-text text-[#9E3F3F] block mb-4"
        >
          {label}
        </span>

        {/* Title */}
        <h2
          ref={titleRef}
          className="text-[#F4F4F5] text-3xl sm:text-4xl md:text-5xl lg:text-[clamp(32px,3.5vw,52px)] font-bold leading-[1.15] mb-4"
        >
          {title}
        </h2>

        {/* Description */}
        <p
          ref={descRef}
          className="text-[#A7A7AD] text-base md:text-lg leading-relaxed mb-6"
        >
          {description}
        </p>

        {/* CTA */}
        <button
          ref={ctaRef}
          className="group inline-flex items-center gap-2 text-[#F4F4F5] text-sm font-medium hover:text-[#9E3F3F] transition-colors"
        >
          View project
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      {/* Index */}
      <span
        ref={indexRef}
        className="absolute bottom-[6vh] left-[8vw] label-text text-[#A7A7AD]"
      >
        {index}
      </span>
    </section>
  );
};

export default ProjectHighlight;
