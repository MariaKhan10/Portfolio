
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
  MessageCircle,
} from "lucide-react";

const Contact = () => {
  return (
    <section
      id="Contact"
      className="relative overflow-hidden bg-[#09090B] text-white py-24 px-5 sm:px-8"
    >
      
{/* Background Effects - Matching Hero & About */}
<div className="absolute inset-0 pointer-events-none overflow-hidden">

  {/* Champagne gold glow */}
  <div className="absolute top-20 right-[-100px] w-80 h-80 bg-[#C8AD83]/[0.07] blur-[130px] rounded-full" />

  {/* Pink ambient glow */}
  <div className="absolute bottom-0 left-[-100px] w-80 h-80 bg-[#D9A5B8]/[0.06] blur-[130px] rounded-full" />

  {/* Subtle grid pattern */}
  <div
    className="absolute inset-0 opacity-[0.07]"
    style={{
      backgroundImage:
        "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
      backgroundSize: "70px 70px",
    }}
  />
</div>


      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-8 h-px bg-[#C8AD83]" />
            <span className="text-[#C8AD83] text-xs tracking-[0.35em] uppercase">
              Let's Connect
            </span>
            <span className="w-8 h-px bg-[#C8AD83]" />
          </div>

          <h2 className="text-4xl md:text-5xl font-light tracking-tight">
            Get In{" "}
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#C8AD83] via-[#E8D5B5] to-[#D9A5B8]">
              Touch
            </span>
          </h2>

          <p className="text-white/45 max-w-xl mx-auto text-sm sm:text-base leading-7 mt-5">
            Have a project in mind, need help growing your digital presence,
            or want to collaborate? I'd love to hear from you.
          </p>

          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C8AD83] to-transparent mx-auto mt-8" />
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden border border-white/[0.09] bg-[#020202] shadow-[0_25px_80px_rgba(0,0,0,0.35)]"
        >

          {/* Left Side */}
          <div className="relative p-8 sm:p-12 lg:p-14 flex flex-col justify-center bg-[#101012]">


            <div className="relative">
              <div className="w-12 h-12 rounded-2xl border border-[#C8AD83]/25 bg-[#C8AD83]/[0.08] flex items-center justify-center mb-7">
                <MessageCircle size={22} className="text-[#C8AD83]" />
              </div>

              <h3 className="text-3xl sm:text-4xl font-light mb-5">
                Let's Talk
                <span className="text-[#C8AD83]">.</span>
              </h3>

              <p className="text-white/50 text-sm sm:text-base leading-8 mb-12 max-w-md">
                I'm interested in digital marketing, e-commerce,
                social media projects and creative web experiences.
                Let's discuss how we can work together.
              </p>

              <div className="space-y-8">

                {/* Email */}
                <a
                  href="mailto:khaanmaria110@gmail.com"
                  className="flex items-center gap-5 group"
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl border border-[#C8AD83]/20 bg-[#C8AD83]/[0.08] flex items-center justify-center text-[#C8AD83] transition-all duration-300 group-hover:bg-[#C8AD83]/15 group-hover:border-[#C8AD83]/50">
                    <Mail size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-white/40 text-xs tracking-widest uppercase mb-2">
                      Email Me
                    </p>
                    <p className="text-sm sm:text-base font-medium text-white/85 break-all group-hover:text-[#C8AD83] transition-colors">
                      khaanmaria110@gmail.com
                    </p>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="ml-auto text-white/30 group-hover:text-[#C8AD83] transition-colors"
                  />
                </a>

                {/* Location */}
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl border border-[#D9A5B8]/20 bg-[#D9A5B8]/[0.08] flex items-center justify-center text-[#D9A5B8]">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <p className="text-white/40 text-xs tracking-widest uppercase mb-2">
                      Location
                    </p>
                    <p className="text-sm sm:text-base font-medium text-white/85">
                      Karachi, Pakistan
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-14 pt-7 border-t border-white/[0.08]">
                <p className="text-white/35 text-xs tracking-wider">
                  OPEN TO OPPORTUNITIES & COLLABORATIONS
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="p-7 sm:p-10 lg:p-14">
            <div className="mb-8">
              <h3 className="text-xl sm:text-2xl font-medium">
                Send a Message
              </h3>
              <p className="text-white/40 text-sm mt-2">
                Fill in the details and I'll get back to you.
              </p>
            </div>

            <form
              action="https://formspree.io/f/mldenjvj"
              method="POST"
              className="space-y-5"
            >
              {[
                {
                  label: "Full Name",
                  name: "name",
                  type: "text",
                  placeholder: "Your name",
                },
                {
                  label: "Email Address",
                  name: "email",
                  type: "email",
                  placeholder: "Your email address",
                },
                {
                  label: "Subject",
                  name: "subject",
                  type: "text",
                  placeholder: "What is this regarding?",
                },
              ].map((field) => (
                <div key={field.name}>
                  <label
                    htmlFor={field.name}
                    className="block mb-2 text-xs tracking-wide text-white/55"
                  >
                    {field.label}
                  </label>

                  <input
                    id={field.name}
                    type={field.type}
                    name={field.name}
                    required
                    placeholder={field.placeholder}
                    className="w-full bg-white/[0.035] border border-white/[0.10] rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/25 outline-none transition-all duration-300 focus:border-[#C8AD83]/60 focus:bg-white/[0.055]"
                  />
                </div>
              ))}

              <div>
                <label
                  htmlFor="message"
                  className="block mb-2 text-xs tracking-wide text-white/55"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project or inquiry..."
                  className="w-full bg-white/[0.035] border border-white/[0.10] rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/25 outline-none transition-all duration-300 focus:border-[#C8AD83]/60 focus:bg-white/[0.055] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl font-medium text-[#09090B] bg-[#D98BA8] hover:shadow-[0_8px_30px_rgba(200,173,131,0.18)] hover:-translate-y-0.5 transition-all duration-300"
              >
                Send Message
                <Send size={17} />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
