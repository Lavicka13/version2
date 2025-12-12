"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import Image from "next/image";

const contactInfo = [
  {
    icon: Phone,
    label: "Telefon",
    value: "0151 708 36 557",
    href: "tel:+4915170836557",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Nachricht senden",
    href: "https://wa.me/4915170836557",
  },
  {
    icon: Mail,
    label: "E-Mail",
    value: "rasch.kosmetik@gmail.com",
    href: "mailto:rasch.kosmetik@gmail.com",
  },
  {
    icon: MapPin,
    label: "Adresse",
    value: "Im Pfandwasen 25, 74572 Blaufelden",
    href: "https://maps.google.com/?q=Im+Pfandwasen+25+74572+Blaufelden",
  },
];

const faqItems = [
  {
    question: "Was soll ich mitbringen?",
    answer: "Bitte bringen Sie ein Badetuch mit.",
  },
  {
    question: "Muss ich mich komplett ausziehen?",
    answer: "Nein, der Slip bleibt an. Bei Bedarf kann auch der BH anbehalten werden.",
  },
  {
    question: "Wie lange dauert eine Behandlung?",
    answer: "Massagen: 30-75 Minuten. Kosmetik: 30-90 Minuten.",
  },
  {
    question: "Gibt es Parkplätze?",
    answer: "Ja, Privatparkplätze direkt vor dem Haus.",
  },
];

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="kontakt" className="py-24 bg-[#B599B5]/10 relative overflow-hidden">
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
            Kontakt & Termine
          </h2>
          <p className="text-[17px] text-[#543254]/70 max-w-xl mx-auto">
            Vereinbaren Sie Ihren persönlichen Termin. Ich freue mich auf Sie!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-[#F2EFE7] border-2 border-transparent hover:border-[#B599B5] transition-all duration-300 group"
                  style={{ borderRadius: "255px 15px 225px 15px/15px 225px 15px 255px" }}
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-[#B599B5]/20 rounded-full group-hover:bg-[#B599B5]/30 transition-colors">
                    <item.icon className="w-5 h-5 text-[#543254]" />
                  </div>
                  <div>
                    <p className="text-[#8C8673] text-sm">{item.label}</p>
                    <p className="text-[#543254] font-medium group-hover:text-[#B599B5] transition-colors">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Opening Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="mt-8 p-6 bg-[#F2EFE7] sketchy-border-olive"
            >
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-[#8C8673]" />
                <h3 className="text-2xl text-[#543254]">Öffnungszeiten</h3>
              </div>
              <p className="text-[#543254]/80 mb-2">Montag - Samstag</p>
              <p className="text-[#543254] font-serif font-bold text-lg">Nur nach Vereinbarung</p>
              <p className="text-[#8C8673] text-sm mt-4">
                Flexible Termingestaltung nach Ihren Wünschen
              </p>
            </motion.div>
          </motion.div>

          {/* FAQ & Studio Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Studio Preview */}
            <div className="relative h-64 mb-8 overflow-hidden"
                 style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" }}>
              <Image
                src="/images/wartebereich.jpg"
                alt="Wartebereich der Zeitinsel"
                fill
                className="object-cover"
              />
            </div>

            <h3 className="text-2xl text-[#543254] mb-6 font-handwriting">
              Häufige Fragen
            </h3>

            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="p-4 bg-[#F2EFE7] border-l-2 border-[#B599B5]"
                >
                  <p className="text-[#543254] font-medium mb-1">{item.question}</p>
                  <p className="text-[#8C8673] text-sm">{item.answer}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-32 opacity-5 pointer-events-none">
        <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M0,100 Q300,50 600,80 T1200,60 V100 H0 Z"
            fill="#543254"
          />
        </svg>
      </div>
    </section>
  );
}
