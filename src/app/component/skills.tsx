
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Megaphone,
  ShoppingBag,
  Code2,
  BrainCircuit,
  ArrowUpRight,
  Search,
  Palette,
  Globe,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Digital Marketing",
    subtitle: "Building brand presence & online growth",
    icon: Megaphone,
    skills: [
      "Social Media Management",
      "Content Creation & Planning",
      "Meta Ads Campaign Setup",
      "SEO",
      "Content Strategy",
    ],
  },
  {
    number: "02",
    title: "E-Commerce",
    subtitle: "Creating and managing online stores",
    icon: ShoppingBag,
    skills: [
      "WordPress",
      "WooCommerce",
      "Product Listing",
      "Store Management",
      "E-Commerce Operations",
    ],
  },
  {
    number: "03",
    title: "Front-End Development",
    subtitle: "Designing modern digital experiences",
    icon: Code2,
    skills: [
      "HTML & CSS",
      "JavaScript & TypeScript",
      "React",
      "Next.js",
      "Responsive Web Design",
    ],
  },
  {
    number: "04",
    title: "AI & Backend",
    subtitle: "Exploring intelligent applications",
    icon: BrainCircuit,
    skills: [
      "Python",
      "FastAPI",
      "Prompt Engineering",
      "OpenAI Agents SDK",
      "PostgreSQL & Qdrant",
      "Docker",
    ],
  },
];

const Skills = () => {
  return (
    <div id="skills">
      <section className="relative overflow-hidden bg-[#09090B] text-white py-24 px-6">

        {/* Background glow */}
        <div className="absolute top-20 right-[-120px] w-[300px] h-[300px] rounded-full bg-[#D9A5B8]/[0.05] blur-[110px]" />
        <div className="absolute bottom-10 left-[-100px] w-[250px] h-[250px] rounded-full bg-[#C8AD83]/[0.05] blur-[100px]" />

        <div className="relative container mx-auto max-w-6xl">

          {/* Heading */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#C8AD83] text-xs tracking-[0.35em] uppercase mb-4">
              My Expertise
            </p>

            <h2 className="text-4xl sm:text-5xl font-light tracking-tight">
              Skills & <span className="text-[#D9A5B8] font-semibold">Capabilities.</span>
            </h2>

            <div className="w-20 h-[1px] bg-[#C8AD83] mx-auto mt-6" />

            <p className="text-gray-400 max-w-xl mx-auto mt-6 leading-7 text-sm sm:text-base">
              A combination of creative thinking, digital strategy,
              and technical skills to bring ideas to life.
            </p>
          </motion.div>

          {/* Skill Cards */}
          <div className="grid md:grid-cols-2 gap-6">

            {skillGroups.map((group, index) => {
              const Icon = group.icon;

              return (
                <motion.div
                  key={group.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="group relative p-7 sm:p-8 rounded-2xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-xl hover:border-[#C8AD83]/40 hover:bg-white/[0.045] transition-all duration-500"
                >

                  {/* Card top */}
                  <div className="flex items-start justify-between mb-8">

                    <div className="w-12 h-12 rounded-xl border border-[#C8AD83]/30 bg-[#C8AD83]/[0.07] flex items-center justify-center">
                      <Icon size={22} className="text-[#C8AD83]" />
                    </div>

                    <span className="text-3xl font-light text-white/[0.12] group-hover:text-[#D9A5B8]/50 transition-colors duration-500">
                      {group.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-medium mb-2 group-hover:text-[#E8C8D4] transition-colors">
                    {group.title}
                  </h3>

                  <p className="text-sm text-gray-500 mb-7">
                    {group.subtitle}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-2 rounded-full text-xs sm:text-sm text-gray-300 border border-white/[0.09] bg-black/20 hover:border-[#C8AD83]/50 hover:text-[#C8AD83] transition-all duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#C8AD83]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                </motion.div>
              );
            })}

          </div>

          {/* Bottom note */}
          <motion.div
            className="mt-14 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm text-gray-500 tracking-wide">
              Always learning. Always creating.
              <span className="text-[#C8AD83] ml-2">✦</span>
            </p>
          </motion.div>

        </div>
      </section>
    </div>
  );
};

export default Skills;
