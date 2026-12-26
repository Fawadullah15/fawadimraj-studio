import { useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Header from './components/Header';
import Hero from './sections/Hero';
import WorksTitle from './sections/WorksTitle';
import ProjectHighlight from './sections/ProjectHighlight';
import Capabilities from './sections/Capabilities';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

// Project data
const projects = [
  {
    id: 'works',
    label: 'Short Film',
    title: 'The Silent Echo',
    description:
      'A noir-tinged story built from shadow, silence, and a single recurring sound.',
    image: '/images/work_silent_echo.jpg',
    index: '01 / 05',
    bgDirection: 'left' as const,
  },
  {
    label: 'Fashion Film',
    title: 'After Hours',
    description:
      'Neon corridors, tailored silhouettes, and the tension between control and spontaneity.',
    image: '/images/work_after_hours.jpg',
    index: '02 / 05',
    bgDirection: 'right' as const,
  },
  {
    label: 'Commercial',
    title: 'Velocity',
    description:
      'A night-drive concept built around light trails, texture, and restraint.',
    image: '/images/work_velocity.jpg',
    index: '03 / 05',
    bgDirection: 'left' as const,
  },
  {
    label: 'Concept Portrait',
    title: 'The Mirror',
    description:
      'Two selves, one frame—an exploration of identity, symmetry, and quiet tension.',
    image: '/images/work_the_mirror.jpg',
    index: '04 / 05',
    bgDirection: 'right' as const,
  },
  {
    label: 'Product Film',
    title: 'Willnes in wonderland',
    description:
      'A minimal study of objects, texture, and the moment before something changes.',
    image: '/images/work_soft_light.jpg',
    index: '05 / 05',
    bgDirection: 'left' as const,
  },
];

function App() {
  // Global scroll snap for pinned sections
  useLayoutEffect(() => {
    // Wait for all ScrollTriggers to be created
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start);

      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      // Build ranges and snap targets from pinned sections
      const pinnedRanges = pinned.map((st) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Create global snap
      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            // Check if within any pinned range (with small buffer)
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value; // Flowing section: free scroll

            // Find nearest pinned center
            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );

            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  // Cleanup all ScrollTriggers on unmount
  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative bg-[#0B0B0D] min-h-screen">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Header */}
      <Header />

      {/* Main content */}
      <main className="relative">
        {/* Hero Section */}
        <Hero />

        {/* Works Title Section */}
        <WorksTitle />

        {/* Project Highlights */}
        {projects.map((project, index) => (
          <ProjectHighlight
            key={index}
            id={project.id}
            label={project.label}
            title={project.title}
            description={project.description}
            image={project.image}
            index={project.index}
            bgDirection={project.bgDirection}
          />
        ))}

        {/* Capabilities Section */}
        <Capabilities />

        {/* Contact Section */}
        <Contact />

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}

export default App;
