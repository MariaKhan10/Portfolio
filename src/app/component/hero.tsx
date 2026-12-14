"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import Typewriter from "typewriter-effect";

const Hero = () => {
  const gradientBackground = `black`; // Black gradient

  return (
    <section className="text-white body-font pt-18 lg:pt-20">
      <div style={{ background: gradientBackground }} className="py-8">

        <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
          <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-cyan-400">
              I am
              <br className="hidden lg:inline-block" />
              <Typewriter
                options={{
               strings: [
  "Maria Khan",
  "Digital Marketing Enthusiast",
  "E-commerce Specialist",
  "Social Media Manager",
  "Front-End Developer",
  "Agentic AI Engineer"
],
                  autoStart: true,
                  loop: true,
                }}
              />
            </h1>
            <div className="w-[300px] h-[2px] bg-blue-700"></div>
         <p className="mb-8 leading-relaxed text-white mt-2">
  A digital marketing and technology enthusiast with hands-on experience in social media management, e-commerce store development, and modern web applications. I work with digital platforms and development tools to create engaging online experiences and practical solutions for businesses.
</p>
            <div className="flex justify-center">
              <Link href={"#Contact"}>
                <button className="inline-flex items-center justify-center text-white 
bg-cyan-600 backdrop-blur-md 
py-2 px-8 rounded-lg text-lg 
transition-all duration-300 
hover:bg-teal-500 hover:scale-105 
hover:shadow-[0_0_15px_rgba(79,172,254,0.6)]">
  Contact
</button>
              </Link>
            </div>
          </div>
          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-3/6 animate-fade-in-up-strong">
 
<Image
  className="rounded-full mx-auto shadow-2xl border-4 border-blue-600 transform transition-transform duration-700 hover:scale-110 hover:shadow-[0_0_15px_rgba(0,115,255,0.6)]"
  alt="hero"
  src={require("../../../public/pictures/image.png")}
  width={400}
  height={400}
  style={{
    aspectRatio: "1/1",
    objectFit: "cover",
    objectPosition: "center 10%",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
  }}
  priority
/>

</div>




        </div>
      </div>
    </section>
  );
};

export default Hero;
