"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "HOME", href: "#" },
  { label: "LEISTUNGEN", href: "#leistungen" },
  { label: "ÜBER MICH", href: "#ueber-mich" },
  { label: "KONTAKT", href: "#kontakt" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Hide header when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setIsScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-[#F2EFE7]/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3">
              <div className="relative w-12 h-12">
                <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#543254" />
                      <stop offset="100%" stopColor="#B599B5" />
                    </linearGradient>
                  </defs>
                  {/* Stylized woman face with flower */}
                  <path
                    d="M50 15 C30 15 20 35 20 50 C20 70 35 85 50 85 C65 85 80 70 80 50 C80 35 70 15 50 15"
                    fill="none"
                    stroke="url(#logoGradient)"
                    strokeWidth="2"
                  />
                  <path
                    d="M35 45 Q40 40 45 45 M55 45 Q60 40 65 45"
                    fill="none"
                    stroke="#543254"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M45 60 Q50 65 55 60"
                    fill="none"
                    stroke="#543254"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  {/* Flower */}
                  <circle cx="70" cy="25" r="5" fill="#B599B5" />
                  <circle cx="77" cy="20" r="4" fill="#B599B5" opacity="0.8" />
                  <circle cx="75" cy="30" r="4" fill="#B599B5" opacity="0.8" />
                  <circle cx="80" cy="27" r="3" fill="#B599B5" opacity="0.6" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif tracking-[0.2em] text-[#543254]">ZEITINSEL</span>
                <span className="text-[10px] tracking-[0.15em] text-[#8C8673]">FÜR SCHÖNHEIT & WELLNESS</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm tracking-widest text-[#543254] hover:text-[#B599B5] transition-colors duration-300 relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#B599B5] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#543254]"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Wavy Line Separator */}
        <div className="w-full h-[1px] relative overflow-hidden">
          <svg
            viewBox="0 0 1200 10"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0,5 Q25,0 50,5 T100,5 T150,5 T200,5 T250,5 T300,5 T350,5 T400,5 T450,5 T500,5 T550,5 T600,5 T650,5 T700,5 T750,5 T800,5 T850,5 T900,5 T950,5 T1000,5 T1050,5 T1100,5 T1150,5 T1200,5"
              stroke="#543254"
              strokeWidth="1"
              fill="none"
              opacity="0.3"
            />
          </svg>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#F2EFE7] pt-24 md:hidden"
          >
            <nav className="flex flex-col items-center gap-8 py-12">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg tracking-widest text-[#543254] hover:text-[#B599B5] transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
