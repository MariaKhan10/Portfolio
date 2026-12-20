
"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, ExternalLink } from "lucide-react";

const certificates = [
  "certificate1.png",
  "certificate2.png",
  "certificate3.png",
  "certificate4.png",
  "certificate5.png",
];

const Certification = () => {
  const handleViewCertificate = (cert: string) => {
    window.open(
      `/pictures/${cert.replace(".png", ".pdf")}`,
      "_blank"
    );
  };

  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-[#09090B] text-white py-24 px-6 md:px-10"
    >
      {/* Ambient background */}
      <div className="absolute top-20 left-[-120px] w-72 h-72 bg-[#C8AD83]/[0.07] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-[-100px] w-72 h-72 bg-[#D9A5B8]/[0.06] blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto relative z-10">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-8 h-px bg-[#C8AD83]" />
            <span className="text-[#C8AD83] text-xs tracking-[0.35em] uppercase font-medium">
              Achievements & Learning
            </span>
            <span className="w-8 h-px bg-[#C8AD83]" />
          </div>

          <h2 className="text-4xl md:text-5xl font-light tracking-tight">
            My{" "}
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#C8AD83] via-[#E8D5B5] to-[#D9A5B8]">
              Certifications
            </span>
          </h2>

          <p className="text-white/45 text-sm md:text-base mt-5 max-w-xl mx-auto leading-7">
            A collection of certifications representing my learning,
            professional development and continuous growth.
          </p>

          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C8AD83] to-transparent mx-auto mt-8" />
        </motion.div>

        {/* Certificate cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: index * 0.12,
              }}
              viewport={{ once: true, amount: 0.15 }}
              className="group"
            >
              <div className="relative h-full rounded-2xl border border-white/[0.09] bg-[#111113] p-4 transition-all duration-500 hover:border-[#C8AD83]/40 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]">

                {/* Image */}
                <div className="relative overflow-hidden rounded-xl bg-black aspect-[4/3]">
                  <img
                    src={`/pictures/${cert}`}
                    alt={`Certificate ${index + 1}`}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.04]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Card footer */}
                <div className="flex items-center justify-between gap-3 pt-5 pb-1">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border border-[#C8AD83]/25 bg-[#C8AD83]/[0.08] flex items-center justify-center">
                      <Award size={19} className="text-[#C8AD83]" />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-white/90">
                        Certificate {String(index + 1).padStart(2, "0")}
                      </p>
                      <p className="text-xs text-white/40 mt-1">
                        Professional Development
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleViewCertificate(cert)}
                    className="flex items-center gap-2 text-xs text-[#C8AD83] hover:text-[#E8D5B5] transition-colors duration-300"
                  >
                    View
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-2 mt-14 text-white/35 text-xs tracking-wide"
        >
          <ExternalLink size={13} />
          <span>Explore my certificates to learn more</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Certification;
