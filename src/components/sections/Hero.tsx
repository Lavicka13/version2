"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <h1 className="text-4xl md:text-5xl lg:text-[68px] leading-tight mb-6">
              Die Zeitinsel.
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="font-handwriting text-3xl md:text-4xl text-[#B599B5] mb-8"
            >
              Ihr handgeschriebenes Versprechen an die Ruhe.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-[17px] text-[#543254]/80 mb-10 max-w-lg leading-relaxed"
            >
              Willkommen bei der Zeitinsel – Ihrem persönlichen Rückzugsort für Schönheit
              und Entspannung. Hier steht die Zeit still, während Sie sich in erfahrene
              Hände begeben.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <a
                href="#leistungen"
                className="inline-block px-8 py-4 border-2 border-[#543254] text-[#543254] bg-transparent
                         tracking-widest text-sm hover:border-[#8C8673] hover:border-[3px]
                         transition-all duration-300 group relative overflow-hidden"
                style={{
                  borderRadius: "255px 15px 225px 15px/15px 225px 15px 255px",
                }}
              >
                <span className="relative z-10">MEHR ERFAHREN</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-4 border-2 border-[#B599B5] opacity-30"
                   style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" }} />

              {/* Main image with organic shape */}
              <div className="relative overflow-hidden aspect-[4/5]"
                   style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" }}>
                <Image
                  src="/images/behandlungsraum.jpg"
                  alt="Behandlungsraum der Zeitinsel"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#543254]/10 to-transparent" />
              </div>

              {/* Floating decorative elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-8 -right-8 w-24 h-24 opacity-20"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#B599B5" strokeWidth="1" />
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#B599B5" strokeWidth="1" />
                  <circle cx="50" cy="50" r="25" fill="none" stroke="#B599B5" strokeWidth="1" />
                </svg>
              </motion.div>

              {/* Small accent card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -bottom-6 -left-6 bg-[#F2EFE7] p-4 shadow-lg"
                style={{ borderRadius: "255px 15px 225px 15px/15px 225px 15px 255px" }}
              >
                <p className="font-handwriting text-2xl text-[#543254]">
                  Du bist herzlich willkommen!
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background decorative waves */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-10 pointer-events-none">
        <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M0,50 Q150,0 300,50 T600,50 T900,50 T1200,50 V100 H0 Z"
            fill="#B599B5"
          />
        </svg>
      </div>
    </section>
  );
}
