"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const VIDEO_SRC = "/media/glow-home-orvibo-smart-home.mp4";
const VIDEO_POSTER = "/media/about-intelligent-control.jpg";

function OrviboVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.3 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="h-full w-full object-cover"
      muted
      loop
      playsInline
      preload="metadata"
      poster={VIDEO_POSTER}
      aria-label="Orvibo smart home control with Glow Home in Pakistan"
    >
      <source src={VIDEO_SRC} type="video/mp4" />
    </video>
  );
}

export function OrviboAutomation() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".orvibo-copy > *",
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
          },
        },
      );

      gsap.fromTo(
        ".orvibo-media",
        { autoAlpha: 0, y: 48 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="orvibo"
      ref={root}
      className="section relative overflow-hidden border-t border-line bg-bg"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_90%_30%,rgba(196,164,106,0.09),transparent_55%)]"
        aria-hidden
      />

      <div className="container-site relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <div className="orvibo-copy max-w-xl">
          <p className="eyebrow">Orvibo with Glow Home</p>
          <h2 className="mt-4 display text-[clamp(2rem,5vw,3.5rem)]">
            The future of smart living is here
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-muted md:text-lg">
            Glow Home brings Orvibo smart home technology to Pakistan so
            everyday routines feel calmer and more connected. Lighting, curtains,
            climate cues and security work together instead of as separate
            remotes and switches.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-dim md:text-base">
            Control your home with just one tap, from a wall panel or your phone.
            We plan the system with your architecture and our fixtures, then
            support you from showroom demo in DHA Phase 8 or Clifton through
            install and handover.
          </p>

          <ul className="mt-8 space-y-4 border-t border-line pt-8">
            {[
              "Orvibo smart switches and scene panels that stay discreet on the wall",
              "Lighting scenes matched to Glow Home chandeliers, downlights and strips",
              "Curtain and shade motors, sensors, and security-aware routines",
              "One app for rooms, schedules, and whole-home recall",
            ].map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-relaxed text-ink-muted md:text-base"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass"
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="btn">
              Plan your Orvibo system
            </Link>
            <Link href="/products" className="btn btn-ghost">
              Pair with our lighting
            </Link>
          </div>
        </div>

        <div className="orvibo-media relative mx-auto w-full max-w-[18rem] sm:max-w-[20rem] lg:mx-0 lg:max-w-[22rem] lg:justify-self-end">
          <div className="relative aspect-[9/16] overflow-hidden border border-line bg-bg-elevated">
            <OrviboVideo />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-bg/20"
              aria-hidden
            />
            <div className="geo-frame opacity-40" />
          </div>
        </div>
      </div>
    </section>
  );
}