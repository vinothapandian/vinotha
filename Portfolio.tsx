"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const projects = [
  {
    title: "Luminary Finance",
    category: "Web App · Branding",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    accent: "#6366F1",
    year: "2024",
  },
  {
    title: "Bloom Wellness",
    category: "UI/UX · Mobile",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    accent: "#34D399",
    year: "2024",
  },
  {
    title: "Orion SaaS Platform",
    category: "Web Dev · Design System",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    accent: "#818CF8",
    year: "2024",
  },
  {
    title: "Crest Coffee Co.",
    category: "Branding · Packaging",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80",
    accent: "#F59E0B",
    year: "2023",
  },
  {
    title: "Nexus AI Dashboard",
    category: "UI/UX · Data Viz",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
    accent: "#F472B6",
    year: "2023",
  },
  {
    title: "Volta Electric",
    category: "Web App · Marketing",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80",
    accent: "#34D399",
    year: "2023",
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".portfolio-card");
            cards.forEach((card, i) => {
              setTimeout(() => card.classList.add("visible"), i * 100);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative py-28 bg-[#050810]"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Selected Work
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="text-4xl sm:text-5xl font-extrabold text-white"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Work we're{" "}
              <span className="gradient-text">proud of.</span>
            </h2>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-indigo-400 hover:text-white text-sm font-medium transition-colors group"
            >
              Start your project
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="group-hover:translate-x-1 transition-transform"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="portfolio-card reveal group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{ aspectRatio: "4/3" }}
            >
              {/* Image */}
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Dark overlay base */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-[#050810]/40 to-transparent" />

              {/* Hover color tint */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300"
                style={{ background: project.accent }}
              />

              {/* Year badge */}
              <div className="absolute top-4 right-4 px-2.5 py-1 rounded-md bg-black/40 backdrop-blur-sm text-xs text-slate-400 font-medium">
                {project.year}
              </div>

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <div className="text-xs font-medium text-slate-400 mb-2">
                  {project.category}
                </div>
                <h3
                  className="text-lg font-bold text-white"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {project.title}
                </h3>

                {/* View link that appears on hover */}
                <div className="flex items-center gap-1 mt-3 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: project.accent }}>
                  View case study
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M7 7h10v10"/>
                  </svg>
                </div>
              </div>

              {/* Accent corner dot */}
              <div
                className="absolute top-4 left-4 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: project.accent }}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm">
            Showing 6 of 120+ projects —{" "}
            <a href="#contact" className="text-indigo-400 hover:text-white transition-colors">
              work with us
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
