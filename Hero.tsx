"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const blobRef = useRef<SVGPathElement>(null);

  // Morphing blob animation
  useEffect(() => {
    const paths = [
      "M421.5,309Q388,368,337.5,392.5Q287,417,234,406Q181,395,147.5,361Q114,327,93,277.5Q72,228,90.5,179Q109,130,150,99Q191,68,243.5,56.5Q296,45,349,72Q402,99,427.5,149.5Q453,200,421.5,309Z",
      "M440,302Q406,354,356,385Q306,416,254.5,413Q203,410,161,378Q119,346,91.5,299Q64,252,74,200Q84,148,120.5,113Q157,78,210,62Q263,46,316,64Q369,82,413,125Q457,168,440,302Z",
      "M417,298Q382,346,339,386Q296,426,243,417Q190,408,153,374Q116,340,89,291Q62,242,76.5,191Q91,140,131,107Q171,74,224,59Q277,44,327,68Q377,92,414,140.5Q451,189,417,298Z",
    ];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % paths.length;
      if (blobRef.current) {
        blobRef.current.setAttribute("d", paths[i]);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient"
    >
      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1IiBkPSJNMCAwaDMwMHYzMDBIMHoiLz48L3N2Zz4=')]" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse-slow" />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "2s" }}
      />

      {/* Morphing SVG blob */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-20 hidden lg:block">
        <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="blobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <path
            ref={blobRef}
            d="M421.5,309Q388,368,337.5,392.5Q287,417,234,406Q181,395,147.5,361Q114,327,93,277.5Q72,228,90.5,179Q109,130,150,99Q191,68,243.5,56.5Q296,45,349,72Q402,99,427.5,149.5Q453,200,421.5,309Z"
            fill="url(#blobGrad)"
            style={{ transition: "d 3s ease-in-out" }}
          />
        </svg>
      </div>

      {/* Grid lines overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-sm text-indigo-300 font-medium tracking-wide">
              Award-winning Design Studio
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl sm:text-6xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight mb-8"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            <span className="text-white">Design that</span>
            <br />
            <span className="gradient-text">moves people.</span>
          </h1>

          {/* Subline */}
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
            We craft digital products that cut through noise — blending sharp
            strategy with bold aesthetics for startups and brands that refuse to
            blend in.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#portfolio"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-semibold text-base transition-all duration-200 hover:shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5"
            >
              View Our Work
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="group-hover:translate-x-1 transition-transform"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold text-base transition-all duration-200"
            >
              Get in Touch
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 flex flex-wrap gap-10">
            {[
              { value: "120+", label: "Projects Shipped" },
              { value: "4.9★", label: "Client Rating" },
              { value: "8yr", label: "In Business" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-3xl font-bold text-white mb-1"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-slate-600 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
