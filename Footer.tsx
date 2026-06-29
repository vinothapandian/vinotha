export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-[#050810] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center">
              <svg
                width="15"
                height="15"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M3 15L9 3L15 15H3Z" fill="white" />
              </svg>
            </div>
            <span
              className="text-white font-bold text-lg"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              arka
            </span>
          </div>

          {/* Center links */}
          <nav className="flex items-center gap-8">
            {["Services", "Portfolio", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-slate-500 hover:text-white text-sm transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-slate-600 text-sm">
            © {year} Arka Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
