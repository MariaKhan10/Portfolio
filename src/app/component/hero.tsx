
"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import Typewriter from "typewriter-effect";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#09090B] text-white pt-28 lg:pt-32">

      {/* BACKGROUND EFFECTS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        {/* Pink ambient glow */}
        <div className="absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-[#D98BA8]/[0.08] blur-[140px]" />

        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#C8AD83]/[0.06] blur-[140px]" />

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      {/* HERO CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">

        <div className="min-h-[75vh] grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-10 items-center py-12 lg:py-16">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="flex flex-col items-center text-center lg:items-start lg:text-left order-2 lg:order-1"
          >

            {/* INTRO LABEL */}
            <div className="flex items-center gap-3 mb-7">
              <span className="w-8 h-[1px] bg-[#D98BA8]" />

              <span className="text-[#D9B5C3] text-[10px] sm:text-xs tracking-[0.3em] uppercase">
                Welcome to my creative space
              </span>

              <Sparkles size={14} className="text-[#C8AD83]" />
            </div>

            {/* MAIN HEADING */}
            <h1 className="text-5xl sm:text-6xl lg:text-[76px] xl:text-[86px] font-light leading-[1.08] tracking-[-0.045em]">

              <span className="block text-[#F4EFEF]">
                Maria
              </span>

              <span className="block font-serif italic text-[#D9A5B8]">
                Khan<span className="text-[#C8AD83]">.</span>
              </span>

            </h1>

            {/* TYPEWRITER */}
            <div className="mt-8 min-h-[34px] text-lg sm:text-xl lg:text-2xl font-light text-[#D9B5C3]">
              <Typewriter
                options={{
                  strings: [
                    "Digital Marketing & E-Commerce",
                    "Social Media Marketing",
                    "WordPress & WooCommerce",
                    "Front-End Development",
                    "Creative Digital Experiences",
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 55,
                  deleteSpeed: 30,
                }}
              />
            </div>

            {/* DESCRIPTION */}
            <p className="max-w-xl mt-7 text-[#A9A1A7] text-sm sm:text-base leading-[1.9] font-light">
              I combine digital marketing, e-commerce and technology
              to build meaningful online experiences. From managing
              digital campaigns and developing online stores to
              creating modern web applications, I enjoy turning
              creative ideas into practical digital solutions.
            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-10">

              <Link
                href="#project"
                className="group flex items-center gap-3 px-7 py-4 rounded-full bg-[#D9A5B8] text-[#171116] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#EAC2D0] transition-all duration-300 hover:shadow-[0_0_30px_rgba(217,165,184,0.25)]"
              >
                View My Work

                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </Link>

              <Link
                href="#Contact"
                className="group flex items-center gap-3 px-7 py-4 rounded-full border border-[#C8AD83]/50 text-[#E7D8C5] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#C8AD83] hover:text-black transition-all duration-300"
              >
                Let's Connect

                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </Link>

            </div>

            {/* SMALL FOOTER TEXT */}
            <div className="flex items-center gap-3 mt-12 text-[10px] tracking-[0.2em] uppercase text-[#777078]">
              <span className="w-2 h-2 rounded-full bg-[#D9A5B8] shadow-[0_0_10px_rgba(217,165,184,0.7)]" />
              Marketing · E-Commerce · Technology
            </div>

          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, x: 35 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center items-center order-1 lg:order-2"
          >

            {/* Outer decorative ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute w-[310px] h-[310px] sm:w-[390px] sm:h-[390px] lg:w-[460px] lg:h-[460px] rounded-full border border-dashed border-[#C8AD83]/20"
            />

            {/* Background glow */}
            <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[410px] lg:h-[410px] rounded-full bg-[#D98BA8]/[0.10] blur-[75px]" />

            {/* Inner circle */}
            <div className="absolute w-[260px] h-[260px] sm:w-[330px] sm:h-[330px] lg:w-[390px] lg:h-[390px] rounded-full border border-[#D9A5B8]/20" />

            {/* PROFILE IMAGE */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 w-[240px] h-[300px] sm:w-[310px] sm:h-[380px] lg:w-[360px] lg:h-[440px] rounded-t-[180px] rounded-b-[18px] overflow-hidden border border-[#C8AD83]/40 shadow-[0_20px_80px_rgba(217,165,184,0.12)]"
            >
              <Image
                src={require("../../../public/pictures/image.png")}
                alt="Maria Khan - Digital Marketing and Front-End Development"
                fill
                priority
                sizes="(max-width: 768px) 240px, 360px"
                className="object-cover object-center"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/35 via-transparent to-transparent" />
            </motion.div>

            {/* Floating decorative label */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-8 -left-3 sm:left-0 lg:left-[-20px] z-20 bg-[#151217]/90 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-3 shadow-xl"
            >
              <p className="text-[#C8AD83] text-[9px] tracking-[0.2em] uppercase">
                My Focus
              </p>

              <p className="text-white text-xs sm:text-sm mt-1">
                Digital Growth & Strategy
              </p>
            </motion.div>

        {/* Editorial Signature */}
<div className="absolute top-12 right-0 sm:right-5 lg:right-0 z-20">
 <p className="text-[#C8AD83] text-[9px] tracking-[0.2em] uppercase">
  Creative Vision
</p>
  <div className="w-12 h-px bg-[#D98BA8] mt-3 ml-auto" />
</div>

          </motion.div>

        </div>
      </div>

      {/* BOTTOM DECORATIVE LINE */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C8AD83]/30 to-transparent" />
      </div>

    </section>
  );
};

export default Hero;
