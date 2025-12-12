"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Sparkles, Heart, Leaf } from "lucide-react";

const treatments = [
  {
    id: "gesicht",
    title: "Gesicht",
    icon: Sparkles,
    description: "Exklusive SOTHYS Gesichtsbehandlungen für strahlende Haut",
    image: "/images/sothys-produkte.jpg",
    services: [
      { name: "SOTHYS DX Glow Behandlung", price: "79€", duration: "60 Min", highlight: true },
      { name: "Basis Gesichtspflege", price: "59€", duration: "45 Min" },
      { name: "Anti-Aging Premium", price: "99€", duration: "75 Min" },
    ],
  },
  {
    id: "koerper",
    title: "Körper",
    icon: Heart,
    description: "Wohltuende Wellness-Massagen für Körper und Seele",
    image: "/images/massage.jpg",
    services: [
      { name: "Wellness-Rückenmassage", price: "35€", duration: "30 Min" },
      { name: "Wellness-Rückenmassage", price: "65€", duration: "60 Min", highlight: true },
      { name: "Kopf & Nacken Entspannung", price: "40€", duration: "30 Min" },
    ],
  },
  {
    id: "spezial",
    title: "Spezial",
    icon: Leaf,
    description: "Besondere Behandlungen für besondere Momente",
    image: "/images/produkte-praesentation.jpg",
    services: [
      { name: "Ayurveda Ganzkörpermassage", price: "85€", duration: "75 Min", highlight: true },
      { name: "Hot Stone Massage", price: "75€", duration: "60 Min" },
      { name: "Geschenk-Gutschein", price: "nach Wahl", duration: "" },
    ],
  },
];

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="leistungen" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-[42px] mb-4">
            Die Insel-Behandlungen.
          </h2>
          <p className="text-[17px] text-[#543254]/70 max-w-xl mx-auto">
            Wählen Sie Ihre persönliche Auszeit. Alle Behandlungen werden
            mit hochwertigen Bio-Ölen und SOTHYS Produkten durchgeführt.
          </p>
        </motion.div>

        {/* Treatment Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {treatments.map((treatment, index) => (
            <motion.div
              key={treatment.id}
              initial={{ opacity: 0, x: index === 0 ? -50 : index === 2 ? 50 : 0, y: index === 1 ? 50 : 0 }}
              animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-[#F2EFE7] p-6 sketchy-border hover:border-[#8C8673] transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-48 mb-6 overflow-hidden rounded-lg">
                <Image
                  src={treatment.image}
                  alt={treatment.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Icon & Title */}
              <div className="flex items-center gap-3 mb-4">
                <treatment.icon className="w-6 h-6 text-[#B599B5]" />
                <h3 className="text-3xl">{treatment.title}</h3>
              </div>

              <p className="text-[#543254]/70 text-sm mb-6">
                {treatment.description}
              </p>

              {/* Services List */}
              <div className="space-y-3">
                {treatment.services.map((service) => (
                  <div
                    key={service.name + service.price}
                    className={`flex justify-between items-center p-3 ${
                      service.highlight
                        ? "bg-[#B599B5]/10 border-l-2 border-[#B599B5]"
                        : "border-b border-[#543254]/10"
                    }`}
                  >
                    <div>
                      <p className="text-[#543254] font-medium text-sm">{service.name}</p>
                      {service.duration && (
                        <p className="text-[#8C8673] text-xs">{service.duration}</p>
                      )}
                    </div>
                    <p className="text-[#543254] font-serif font-bold">{service.price}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Gift Card Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16 p-8 sketchy-border-olive"
        >
          <p className="font-handwriting text-2xl text-[#543254] mb-2">
            Geschenk-Gutscheine erhältlich
          </p>
          <p className="text-[#8C8673] text-sm">
            Verschenken Sie eine Auszeit. Gutscheine für alle Behandlungen verfügbar.
          </p>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-[#8C8673] text-xs text-center mt-8"
        >
          Wellness-Massagebehandlungen sind keine Heilbehandlungen. Alle Preise inkl. MwSt.
        </motion.p>
      </div>
    </section>
  );
}
