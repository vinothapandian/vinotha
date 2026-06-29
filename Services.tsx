"use client";

import { useEffect, useRef } from "react";

const services = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M7 8h.01M10 8h7M7 11h3m4 0h.01" />
      </svg>
    ),
    title: "UI/UX Design",
    description:
      "Research-driven interfaces that are not just beautiful but intuitive. We map user journeys, prototype interactions, and refine until every click feels effortless.",
    accent: "#6366F1",
    highlight: "Figma · Prototyping · User Research",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: "Web Development",
    description:
      "Production-grade web applications built with modern stacks. Fast, accessible, and scalable — from marketing sites to complex SaaS platforms.",
    accent: "#818CF8",
    highlight: "Next.js · React · TypeScript",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Brand Identity",
    description:
      "Visual identities that hold together across every surface. Logo systems, typography, color, and motion that tell your story with confidence.",
    accent: "#F59E0B",
    highlight: "Logo · Guidelines · Motion",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
    title: "Digital Marketing",
    description:
      "Data-backed growth campaigns paired with creative that converts. SEO, paid channels, email automation — all working in sync toward your goals.",
    accent: "#34D399",
    highlight: "SEO · Ads · Analytics",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".service-card");
            cards.forEach((card, i) => {
              setTimeout(() => {
                card.classList.add("visible");
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-28 bg-[#0A0F1E]"
    >
      {/* Subtle top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-4">
            What We Do
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="text-4xl sm:text-5xl font-extrabold text-white max-w-lg"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Every discipline,
              <br />
              <span className="gradient-text">one team.</span>
            </h2>
            <p className="text-slate-400 max-w-sm text-base leading-relaxed">
              We keep it tight on purpose. A focused team means deeper craft
              and faster decisions, not slower ones.
            </p>
          </div>
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="service-card reveal group relative p-8 rounded-2xl border border-white/5 bg-[#0F1629] hover:border-white/10 transition-all duration-300 glow-hover overflow-hidden cursor-default"
            >
              {/* Accent line */}
              <div
                className="absolute top-0 left-8 right-8 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)`,
                }}
              />

              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300"
                style={{ background: service.accent }}
              />

              {/* Icon */}
              <div
                className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ background: `${service.accent}15`, color: service.accent }}
              >
                {service.icon}
              </div>

              {/* Content */}
              <h3
                className="text-xl font-bold text-white mb-3"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {service.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.highlight.split(" · ").map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium border"
                    style={{
                      color: service.accent,
                      borderColor: `${service.accent}30`,
                      background: `${service.accent}0a`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Arrow */}
              <div className="absolute top-8 right-8 text-slate-700 group-hover:text-slate-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-200">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
