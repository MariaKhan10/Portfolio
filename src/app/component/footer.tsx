
"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { Great_Vibes } from "next/font/google";

const greatVibes = Great_Vibes({
  weight: ["400"],
  subsets: ["latin"],
});

const Footer = () => {
  return (
    <footer className="relative bg-[#09090B] text-white border-t border-white/[0.08]">

      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-9">

        <div className="flex flex-col md:flex-row items-center justify-between gap-7">

          {/* Logo + Name */}
          <Link
            href="/"
            className="flex items-center group"
          >
            <Image
              alt="Maria Khan Logo"
              width={42}
              height={42}
              src={require("../../../public/pictures/logo3.png")}
              className="rounded-full border border-[#C8AD83]/30"
            />

            <span
              className={`${greatVibes.className} ml-3 text-3xl text-[#E5B6C7] group-hover:text-[#E8D5B5] transition-colors duration-300`}
            >
              Maria Khan.
            </span>
          </Link>

          {/* Copyright */}
          <p className="text-xs sm:text-sm text-white/40 tracking-wide text-center">
            © {new Date().getFullYear()} Maria Khan.
            <span className="text-white/25 ml-1">
              All Rights Reserved.
            </span>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-3">

            <Link
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.instagram.com/khan__mariah?igsh=MXBqbGJzcjl0OW5rMQ=="
              aria-label="Instagram"
              className="w-10 h-10 rounded-full border border-white/[0.10] flex items-center justify-center text-white/45 hover:text-[#D9A5B8] hover:border-[#D9A5B8]/40 hover:bg-[#D9A5B8]/[0.06] transition-all duration-300"
            >
              <FaInstagram size={17} />
            </Link>

            <Link
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/MariaKhan10"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full border border-white/[0.10] flex items-center justify-center text-white/45 hover:text-white hover:border-white/40 hover:bg-white/[0.06] transition-all duration-300"
            >
              <FaGithub size={17} />
            </Link>

            <Link
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/in/mariakhan10/"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full border border-white/[0.10] flex items-center justify-center text-white/45 hover:text-[#C8AD83] hover:border-[#C8AD83]/40 hover:bg-[#C8AD83]/[0.06] transition-all duration-300"
            >
              <FaLinkedin size={17} />
            </Link>

            <Link
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.facebook.com/profile.php?id=100003139598578&mibextid=ZbWKwL"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full border border-white/[0.10] flex items-center justify-center text-white/45 hover:text-[#8CA9D8] hover:border-[#8CA9D8]/40 hover:bg-[#8CA9D8]/[0.06] transition-all duration-300"
            >
              <FaFacebook size={17} />
            </Link>

          </div>
        </div>

        {/* Bottom accent */}
        <div className="mt-8 pt-5 border-t border-white/[0.05] text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/25">
            Digital Marketing · E-Commerce · Creative Development
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
