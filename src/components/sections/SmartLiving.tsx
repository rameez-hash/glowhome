"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const VIDEO_SRC = "/media/glow-home-smart-living.mp4";
const VIDEO_POSTER = "/media/glow-home-home-automation-control.png";

function SmartLivingVideo() {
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
      aria-label="Glow Home smart living: control lights, curtains and security from one app"
    >
      <source src={VIDEO_SRC} type="video/mp4" />
    </video>
  );
}

type SmartLivingProps = {
  className?: string;
};

export function SmartLiving({ className = "" }: SmartLivingProps) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".smart-living-copy > *",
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
        ".smart-living-media",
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
      id="smart-living"
      ref={root}
      className={`section relative overflow-hidden bg-bg-elevated ${className}`.trim()}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/35 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_15%_50%,rgba(196,164,106,0.08),transparent_55%)]"
        aria-hidden
      />

      <div className="container-site relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <div className="smart-living-media relative order-2 mx-auto w-full max-w-[18rem] sm:max-w-[20rem] lg:order-1 lg:mx-0 lg:max-w-[22rem]">
          <div className="relative aspect-[9/16] overflow-hidden border border-line bg-bg">
            <SmartLivingVideo />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/45 via-transparent to-bg/15"
              aria-hidden
            />
            <div className="geo-frame opacity-40" />
          </div>
        </div>

        <div className="smart-living-copy order-1 max-w-xl lg:order-2">
          <p className="eyebrow">Smart living</p>
          <h2 className="mt-4 display text-[clamp(2rem,5vw,3.5rem)]">
            Switch to smarter living with Glow Home
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-muted md:text-lg">
            Control your lights, curtains and security with just one tap.
            Scenes, schedules and whole-home control planned quietly around
            your Karachi home or project anywhere in Pakistan.
          </p>

          <ul className="mt-8 space-y-4 border-t border-line pt-8">
            {[
              "Lighting scenes for day, evening and night",
              "Curtain and shade control tied to the same panel",
              "Security cues, sensors and routines in one place",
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
            <Link href="/automation" className="btn">
              Explore automation
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Book a consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}