import Link from "next/link";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Results", href: "#results" },
  { label: "Contact", href: "mailto:hello@nova4ai.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#1e1e3a] bg-[#0a0a1a] px-4 sm:px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#4F46E5] flex items-center justify-center text-white font-bold text-sm">
                N4
              </div>
              <span
                style={{ fontFamily: "var(--font-jakarta)" }}
                className="font-bold text-lg text-white"
              >
                NOVA<span className="text-[#4F46E5]">4</span>AI
              </span>
            </div>
            <p className="text-[#64748B] text-sm leading-relaxed max-w-xs">
              The agency that runs on what it builds. AI agents and automation
              workflows for US businesses — built and operated from Addis Ababa.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div
              style={{ fontFamily: "var(--font-jakarta)" }}
              className="text-white text-sm font-semibold mb-4 tracking-wide uppercase"
            >
              Navigation
            </div>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#64748B] hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div
              style={{ fontFamily: "var(--font-jakarta)" }}
              className="text-white text-sm font-semibold mb-4 tracking-wide uppercase"
            >
              Get In Touch
            </div>
            <div className="space-y-3">
              <a
                href="mailto:hello@nova4ai.com"
                className="flex items-center gap-2 text-[#64748B] hover:text-[#06B6D4] text-sm transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                hello@nova4ai.com
              </a>
              <a
                href="https://linkedin.com/company/nova4ai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#64748B] hover:text-[#06B6D4] text-sm transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <div className="flex items-center gap-2 text-[#64748B] text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Addis Ababa, Ethiopia
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1e1e3a] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#64748B] text-xs">
            © 2026 Nova4AI. Built by AI. Led by Yoni.
          </p>
          <p className="text-[#64748B] text-xs italic">
            &quot;The agency that runs on what it builds.&quot;
          </p>
        </div>
      </div>
    </footer>
  );
}
