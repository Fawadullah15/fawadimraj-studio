"use client";

import { useRef, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Copy, Check, MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const emailRef = useRef<HTMLDivElement | null>(null);
  const newsletterRef = useRef<HTMLDivElement | null>(null);

  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 80%",
            },
          }
        );
      }

      if (emailRef.current) {
        gsap.fromTo(
          emailRef.current,
          { x: -80, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: emailRef.current,
              start: "top 80%",
            },
          }
        );
      }

      if (newsletterRef.current) {
        gsap.fromTo(
          newsletterRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: newsletterRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const copyEmail = async (emailAddress: string) => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Clipboard failed", err);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-[#0B0B0D] py-[10vh] px-6 md:px-8 lg:px-[8vw]"
    >
      <div ref={headingRef} className="max-w-[720px] mb-12">
        <h2 className="text-[#F4F4F5] text-4xl md:text-5xl font-bold mb-4">
          Let's build your next campaign.
        </h2>
        <p className="text-[#A7A7AD] text-lg">
          Tell us what you're making. We reply within two business days.
        </p>
      </div>

      <div ref={emailRef} className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <a
            href="mailto:fawadimraj@gmail.com"
            className="text-[#F4F4F5] text-2xl hover:text-[#9E3F3F] transition-colors"
          >
            info@fawadimraj@gmail.com
          </a>

          <button
            onClick={() =>
              copyEmail("fawadimraj@gmail.com")
            }
            className="text-[#A7A7AD] hover:text-white transition-colors"
          >
            {copied ? (
              <Check className="w-5 h-5 text-green-500" />
            ) : (
              <Copy className="w-5 h-5" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <span className="text-[#A7A7AD] text-sm">Join the team:</span>
          <a
            href="mailto:fawadimraj@gmail.com"
            className="text-[#F4F4F5] text-sm hover:text-[#9E3F3F] transition-colors"
          >
            job@fawadimraj@gmail.com
          </a>
        </div>

        <div className="flex items-center gap-2 text-[#A7A7AD]">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">Lundkhwar, Mardan, Pakistan</span>
        </div>
      </div>

      <div ref={newsletterRef} className="max-w-[520px]">
        <h3 className="text-[#A7A7AD] mb-4">Studio notes</h3>
        <form onSubmit={handleSubscribe} className="flex gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your email@"
            required
            className="flex-1 px-4 py-3 bg-transparent border border-white/20 text-white text-sm focus:outline-none focus:border-[#9E3F3F]"
          />

          <button
            type="submit"
            className="px-6 py-3 bg-[#9E3F3F] text-white text-sm hover:bg-[#7a3232] transition-colors"
          >
            {subscribed ? "Subscribed!" : "Subscribe"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
