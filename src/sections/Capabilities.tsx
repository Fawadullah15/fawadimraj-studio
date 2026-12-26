import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Camera, Wand2, Palette, Monitor, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  {
    icon: Compass,
    title: 'Creative Direction',
    description: 'Sets the overall vision, tone, and big idea that shapes the entire project.',
  },
  {
    icon: Camera,
    title: 'Film Production',
    description: 'shoots, direct scenes, manage camera work, lighting, and actors.',
  },
  {
    icon: Wand2,
    title: 'Cinematic Editing',
    description: 'Shaping footage with pacing, emotion, music, and rhythm to create a film like feel.',
  },
  {
    icon: Palette,
    title: 'Color Grading',
    description: 'dramatic cinematic tone through color.',
  },
  {
    icon: Monitor,
    title: 'Digital Design',
    description: 'Web experiences, social toolkits, and interactive content.',
  },
  {
    icon: Sparkles,
    title: 'Visual Identity',
    description: 'visual language of a brand, colors, type, style, and mood.',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the audience, constraints, and the real goal.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Build a visual language that holds up across every channel.',
  },
  {
    number: '03',
    title: 'Deliver',
    description: 'Produce, refine, and ship work that feels finished.',
  },
];

const Capabilities = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { y: '6vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            end: 'top 55%',
            scrub: true,
          },
        }
      );

      // Capability cards animation
      const cards = cardsRef.current?.querySelectorAll('.capability-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: '5vh', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              end: 'top 50%',
              scrub: true,
            },
          }
        );
      }

      // Process steps animation
      const steps = processRef.current?.querySelectorAll('.process-step');
      if (steps) {
        gsap.fromTo(
          steps,
          { y: '6vh', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: processRef.current,
              start: 'top 75%',
              end: 'top 50%',
              scrub: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="studio"
      className="relative bg-[#0B0B0D] py-[10vh] px-6 md:px-8 lg:px-[8vw]"
    >
      {/* Heading */}
      <div ref={headingRef} className="max-w-[720px] mb-16">
        <h2 className="text-[#F4F4F5] text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Capabilities
        </h2>
        <p className="text-[#A7A7AD] text-base md:text-lg leading-relaxed">
          We build campaigns like short films—clear concept, sharp design, and motion that serves the story.
        </p>
      </div>

      {/* Capabilities Grid */}
      <div
        ref={cardsRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20"
      >
        {capabilities.map((cap, index) => (
          <div
            key={index}
            className="capability-card group p-6 border border-[#F4F4F5]/10 hover:border-[#9E3F3F]/30 transition-colors duration-300"
          >
            <cap.icon className="w-6 h-6 text-[#9E3F3F] mb-4 transition-transform duration-300 group-hover:scale-110" />
            <h3 className="text-[#F4F4F5] text-lg font-semibold mb-2">
              {cap.title}
            </h3>
            <p className="text-[#A7A7AD] text-sm leading-relaxed">
              {cap.description}
            </p>
          </div>
        ))}
      </div>

      {/* Process Section */}
      <div className="mb-8">
        <h3 className="text-[#F4F4F5] text-xl font-semibold mb-8">
          How we work
        </h3>
      </div>

      <div
        ref={processRef}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
      >
        {processSteps.map((step, index) => (
          <div key={index} className="process-step">
            <span className="label-text text-[#9E3F3F] block mb-3">
              {step.number}
            </span>
            <h4 className="text-[#F4F4F5] text-lg font-semibold mb-2">
              {step.title}
            </h4>
            <p className="text-[#A7A7AD] text-sm leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Capabilities;
