"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Philosophy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 relative overflow-hidden" id="philosophie">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-serif mb-12">
            Die Kunst, innezuhalten.
          </h2>

          <div className="space-y-6 mb-12">
            <p className="text-lg leading-relaxed text-[#543254]/85">
              In einer Welt, die sich immer schneller dreht, schenkt Ihnen die Zeitinsel
              einen Moment der Stille. Hier werden Sie nicht nur behandelt – hier werden
              Sie gesehen, gehört und mit Hingabe umsorgt.
            </p>
            <p className="text-lg leading-relaxed text-[#543254]/85">
              Jede Behandlung ist eine Einladung, den Alltag hinter sich zu lassen und
              sich ganz dem Wohlbefinden hinzugeben. Mit hochwertigen SOTHYS Produkten
              und einfühlsamen Händen begleite ich Sie auf Ihrer persönlichen Reise
              zu innerer Ruhe und äußerer Schönheit.
            </p>
          </div>

          {/* Quote Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative py-12 px-8"
          >
            {/* Decorative lines */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32">
              <svg viewBox="0 0 128 10" className="w-full">
                <path
                  d="M0,5 Q32,0 64,5 T128,5"
                  stroke="#8C8673"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <blockquote className="font-handwriting text-3xl md:text-4xl text-[#543254] leading-relaxed">
              &ldquo;Die wahre Entspannung liegt im Detail –
              in der sanften Berührung, im Duft der Öle,
              in der Stille des Moments.&rdquo;
            </blockquote>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32">
              <svg viewBox="0 0 128 10" className="w-full">
                <path
                  d="M0,5 Q32,10 64,5 T128,5"
                  stroke="#8C8673"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-[#8C8673] font-handwriting text-xl"
          >
            — Ruth-A. Schwendtner
          </motion.p>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 opacity-5 pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <circle cx="100" cy="100" r="80" fill="none" stroke="#543254" strokeWidth="1" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="#543254" strokeWidth="1" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="#543254" strokeWidth="1" />
        </svg>
      </div>
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 opacity-5 pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <circle cx="100" cy="100" r="80" fill="none" stroke="#543254" strokeWidth="1" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="#543254" strokeWidth="1" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="#543254" strokeWidth="1" />
        </svg>
      </div>
    </section>
  );
}
