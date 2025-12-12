"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="ueber-mich" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Image with Frame */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* Decorative Frame SVG */}
            <div className="relative">
              <svg
                className="absolute -inset-6 w-[calc(100%+48px)] h-[calc(100%+48px)]"
                viewBox="0 0 400 500"
                preserveAspectRatio="none"
              >
                <path
                  d="M10,10 L390,10 L390,490 L10,490 Z"
                  fill="none"
                  stroke="#4D4034"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
                <path
                  d="M20,20 L380,20 L380,480 L20,480 Z"
                  fill="none"
                  stroke="#4D4034"
                  strokeWidth="1"
                />
              </svg>

              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/collage.jpg"
                  alt="Ruth-A. Schwendtner - Kosmetikerin und Wellness-Massagetherapeutin in ihrem Studio in Blaufelden"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Floating accent */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -bottom-8 -right-8 bg-[#B599B5] p-6 shadow-lg"
              style={{ borderRadius: "255px 15px 225px 15px/15px 225px 15px 255px" }}
            >
              <p className="font-handwriting text-2xl text-white">
                mit Herz & Hingabe
              </p>
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <h2 className="text-2xl md:text-3xl mb-4">
              Über mich
            </h2>

            <p className="font-handwriting text-4xl md:text-[36px] text-[#543254] mb-8">
              Von Herzen, Ruth-A. Schwendtner.
            </p>

            <div className="space-y-6 text-[17px] text-[#543254]/85 leading-relaxed">
              <p>
                Seit über 20 Jahren ist es meine Leidenschaft, Menschen einen Moment
                der Ruhe und Entspannung zu schenken. Die Zeitinsel entstand aus dem
                Wunsch, einen Ort zu schaffen, an dem die hektische Welt draußen bleibt.
              </p>
              <p>
                Mit meinen Händen und ausgewählten Produkten von SOTHYS Paris begleite
                ich Sie auf Ihrer Reise zu innerem Gleichgewicht und äußerer Schönheit.
                Jede Behandlung ist individuell auf Ihre Bedürfnisse abgestimmt.
              </p>
              <p>
                Mein Studio in Blaufelden ist Ihr persönlicher Rückzugsort – gemütlich,
                warm und einladend. Hier nehme ich mir Zeit nur für Sie.
              </p>
            </div>

            {/* Address block styled like stamped text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-10 p-6 border-2 border-dashed border-[#4D4034]/30"
            >
              <p className="font-mono text-sm text-[#4D4034] tracking-wide">
                ZEITINSEL FÜR SCHÖNHEIT<br />
                WELLNESS-MASSAGEN<br />
                <br />
                Ruth-A. Schwendtner<br />
                Im Pfandwasen 25<br />
                74572 Blaufelden
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 opacity-5 pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <path
            d="M100,10 Q150,50 140,100 Q130,150 100,190 Q70,150 60,100 Q50,50 100,10"
            fill="none"
            stroke="#543254"
            strokeWidth="1"
          />
        </svg>
      </div>
    </section>
  );
}
