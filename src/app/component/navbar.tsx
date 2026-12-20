
"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import { Great_Vibes } from "next/font/google";
import {
  Menu,
  X,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const greatVibes = Great_Vibes({
  weight: ["400"],
  subsets: ["latin"],
});

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#project" },
  { label: "Contact", href: "#Contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
  scrolled
    ? "bg-[#09090B]/95 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_8px_35px_rgba(0,0,0,0.25)]"
    : "bg-[#09090B] border-b border-white/[0.06]"
}`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="h-[82px] flex items-center justify-between">

            {/* LOGO */}
            <Link
              href="/"
              className={`${greatVibes.className} text-[30px] sm:text-[34px] text-[#E5B6C7] hover:text-[#F5D5DF] transition-colors duration-300`}
            >
              Maria Khan<span className="text-[#C8AD83]">.</span>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden lg:flex items-center gap-9">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                >
                  <Link
                    href={item.href}
                    className="group relative py-2 text-[13px] tracking-[0.12em] uppercase text-[#B9B3B7] hover:text-white transition-colors duration-300"
                  >
                    {item.label}

                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D98BA8] group-hover:w-full transition-all duration-300" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* RIGHT ACTIONS */}
            <div className="hidden lg:flex items-center gap-5">

              <a
                href="/cv/cv.pdf"
                download
                className="flex items-center gap-2 text-xs tracking-wider text-[#B9B3B7] hover:text-[#E5B6C7] transition-colors duration-300"
              >
                <Download size={14} />
                Download CV
              </a>

              <Link
                href="#Contact"
                className="group flex items-center gap-2 px-5 py-3 rounded-full border border-[#C8AD83]/50 text-[#E9D9C1] text-xs tracking-widest uppercase hover:bg-[#C8AD83] hover:text-black transition-all duration-300"
              >
                Let's Talk
                <ArrowUpRight
                  size={15}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="lg:hidden text-[#E5B6C7] p-2 hover:text-white transition-colors"
            >
              <Menu size={27} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-[#09090B] flex flex-col"
          >
            {/* MOBILE TOP BAR */}
            <div className="flex items-center justify-between px-6 h-[82px] border-b border-white/[0.08]">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className={`${greatVibes.className} text-[30px] text-[#E5B6C7]`}
              >
                Maria Khan<span className="text-[#C8AD83]">.</span>
              </Link>

              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="text-[#E5B6C7] hover:text-white transition-colors"
              >
                <X size={28} strokeWidth={1.5} />
              </button>
            </div>

            {/* MOBILE LINKS */}
            <div className="flex-1 flex flex-col justify-center px-10">
              <p className="text-[#C8AD83] text-[10px] tracking-[0.4em] uppercase mb-9">
                Navigation
              </p>

              <nav className="flex flex-col">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.09 }}
                    className="border-b border-white/[0.08]"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between py-5 text-3xl sm:text-4xl font-light text-[#EDE7E9] hover:text-[#D98BA8] transition-colors duration-300"
                    >
                      {item.label}
                      <ArrowUpRight
                        size={20}
                        className="text-[#C8AD83]"
                      />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <a
                href="/cv/cv.pdf"
                download
                className="mt-10 flex items-center justify-center gap-3 w-full py-4 rounded-full border border-[#C8AD83]/50 text-[#E9D9C1] text-xs tracking-[0.2em] uppercase hover:bg-[#C8AD83] hover:text-black transition-all duration-300"
              >
                <Download size={16} />
                Download My CV
              </a>
            </div>

            {/* MOBILE FOOTER */}
            <div className="px-8 py-7 border-t border-white/[0.08]">
              <p className="text-[#777078] text-[10px] tracking-[0.25em] uppercase">
                Digital Marketing · E-Commerce · Development
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
