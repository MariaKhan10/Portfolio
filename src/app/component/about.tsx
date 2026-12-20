
import Image from "next/image";
import React from "react";
import { ArrowUpRight } from "lucide-react";

const About = () => {
  return (
    <div id="about">
      <section className="relative overflow-hidden bg-[#09090B] text-white py-24 px-6">

        {/* Background accents */}
<div className="absolute top-20 left-[-150px] w-[300px] h-[300px] rounded-full bg-[#D9A5B8]/[0.06] blur-[110px]" />
<div className="absolute bottom-0 right-[-100px] w-[300px] h-[300px] rounded-full bg-[#C8AD83]/[0.05] blur-[110px]" />

        <div className="relative container mx-auto max-w-6xl">

          {/* Section heading */}
          <div className="mb-14">
            <p className="text-[#C8AD83] text-xs tracking-[0.35em] uppercase mb-4">
              A Little Introduction
            </p>

            <h2 className="text-4xl sm:text-5xl font-light tracking-tight">
              About <span className="font-semibold text-[#D9A5B8]">Me.</span>
            </h2>

            <div className="w-20 h-[1px] bg-[#C8AD83] mt-6" />
          </div>

          <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">

            {/* Image side */}
            <div className="relative flex justify-center md:justify-start">

              <div className="relative w-[290px] sm:w-[340px]">

                {/* Decorative frame */}
                <div className="absolute -top-4 -left-4 w-full h-full border border-[#C8AD83]/40 rounded-t-[160px] rounded-b-2xl" />

                {/* Image */}
                <div className="relative z-10 overflow-hidden rounded-t-[160px] rounded-b-2xl border border-white/10 bg-[#151217]">
                  <Image
                    src={require("../../../public/pictures/aboutmepic2.jpg")}
                    alt="Maria Khan"
                    width={500}
                    height={600}
                    className="w-full h-[390px] sm:h-[450px] object-cover object-center transition-transform duration-700 hover:scale-105"
                    style={{
                      filter: "brightness(0.95) contrast(1.05)",
                    }}
                  />
                </div>

                {/* Image accent */}
                <div className="absolute -bottom-5 -right-5 z-20 w-20 h-20 rounded-full border border-[#C8AD83]/40 bg-[#111014] flex items-center justify-center">
                  <span className="text-[#C8AD83] text-3xl font-light">M.</span>
                </div>
              </div>
            </div>

            {/* Text side */}
            <div className="flex flex-col">

              <p className="text-[#C8AD83] text-xs tracking-[0.25em] uppercase mb-5">
                Digital Marketing & E-Commerce
              </p>

              <h3 className="text-2xl sm:text-3xl leading-snug font-light mb-7">
                Creativity meets technology to create
                <span className="text-[#D9A5B8] font-medium"> meaningful digital experiences.</span>
              </h3>

              <p className="text-gray-300 leading-8 text-[15px] mb-5">
                I'm Maria Khan, a Digital Marketing and E-Commerce enthusiast
                with a background in Front-End Development and Agentic AI.
                I enjoy creating digital experiences that connect brands with
                people and support online growth.
              </p>

              <p className="text-gray-400 leading-8 text-[15px] mb-8">
                My practical experience includes social media management,
                Meta Ads campaign setup, content creation, product listing,
                and developing WordPress and WooCommerce stores. I also build
                modern web applications using technologies like React and
                Next.js, combining creative thinking with technical skills.
              </p>

              {/* Skills */}
              <div className="border-t border-white/10 pt-6 mb-8">
                <p className="text-white text-sm font-medium mb-4">
                  What I Work With
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Digital Marketing",
                    "Social Media",
                    "Meta Ads",
                    "E-Commerce",
                    "WordPress",
                    "WooCommerce",
                    "SEO",
                    "React",
                    "Next.js",
                    "Python",
                    "Agentic AI",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2 text-xs tracking-wide text-gray-300 border border-white/10 rounded-full bg-white/[0.03] hover:border-[#C8AD83]/50 hover:text-[#C8AD83] transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* CV button */}
              <div>
                <a
                  href="/cv/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-7 py-3 rounded-full border border-[#C8AD83]/60 text-[#E4D2B4] text-sm tracking-wide hover:bg-[#C8AD83] hover:text-black transition-all duration-300 group"
                >
                  View My CV
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
