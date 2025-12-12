"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#B599B5] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link href="#" className="inline-block">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path
                      d="M50 15 C30 15 20 35 20 50 C20 70 35 85 50 85 C65 85 80 70 80 50 C80 35 70 15 50 15"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                    />
                    <circle cx="70" cy="25" r="5" fill="white" opacity="0.8" />
                    <circle cx="77" cy="20" r="4" fill="white" opacity="0.6" />
                  </svg>
                </div>
                <span className="text-xl font-serif tracking-[0.2em]">ZEITINSEL</span>
              </div>
            </Link>
            <p className="text-white/80 text-sm mb-4">
              Für Schönheit · Wellness · Massage
            </p>
            <p className="text-white/70 text-sm">
              Ruth-A. Schwendtner<br />
              Kosmetikerin & Wellness-Massagetherapeutin
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif text-lg mb-4 tracking-wide">
              Navigation
            </h4>
            <div className="space-y-2">
              {[
                { href: "#", label: "Home" },
                { href: "#leistungen", label: "Leistungen & Preise" },
                { href: "#ueber-mich", label: "Über mich" },
                { href: "#kontakt", label: "Kontakt" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-white/70 hover:text-white transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal & Contact */}
          <div>
            <h4 className="text-white font-serif text-lg mb-4 tracking-wide">
              Rechtliches
            </h4>
            <div className="space-y-2 mb-6">
              <Link
                href="/impressum"
                className="block text-white/70 hover:text-white transition-colors text-sm"
              >
                Impressum
              </Link>
              <Link
                href="/datenschutz"
                className="block text-white/70 hover:text-white transition-colors text-sm"
              >
                Datenschutzerklärung
              </Link>
            </div>

            <div className="pt-4 border-t border-white/20">
              <p className="text-white/60 text-xs">
                Mitglied der IHK Heilbronn
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#543254] py-6">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-xs">
            © {new Date().getFullYear()} Die Zeitinsel. Alle Rechte vorbehalten.
          </p>
          <p className="text-white/60 text-xs font-mono">
            Im Pfandwasen 25, 74572 Blaufelden
          </p>
        </div>
      </div>
    </footer>
  );
}
