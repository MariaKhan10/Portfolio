"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";

const Project = () => {
  return (
    <div id="project">
      <section className="bg-[linear-gradient(135deg,#000000,#1a1a1a)] text-gray-200 body-font">
        <div className="container px-5 py-24 mx-auto">
        <motion.div
  initial={{ opacity: 0, y: -20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  className="flex flex-col text-center w-full mb-16"
>
  <motion.h2
    className="text-sm uppercase tracking-widest font-semibold mb-2 text-[#4facfe]"
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    Projects
  </motion.h2>

  <motion.h1
    className="sm:text-4xl text-3xl font-bold"
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, delay: 0.2 }}
  >
    <span className="bg-gradient-to-r from-[#4facfe] via-[#00f2fe] to-[#00d4ff] text-transparent bg-clip-text">
      My Projects
    </span>
  </motion.h1>

  {/* Divider */}
  <div className="w-24 h-[3px] mx-auto mt-4 bg-gradient-to-r from-[#4facfe] to-transparent"></div>

  {/* Subtitle */}
  <p className="text-gray-400 mt-6 text-xl">
    Tap / Click any project to view live
  </p>
</motion.div>

          <br />
          <br />
          <div className="flex flex-wrap -m-8 -mt-[5rem]">





{/* Project 1 - MCLÉRA */}
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.2 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  whileHover={{
    boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
    scale: 1.02,
  }}
  className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
>
  <div className="flex relative">
    <Image
      alt="MCLÉRA E-commerce Store"
      className="absolute inset-0 w-full h-full object-cover object-center"
      src={require("../../../public/pictures/mclera.png")}
    />
    <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
      <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
        E-commerce Website
      </h2>
      <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
        MCLÉRA – Home & Everyday Essentials
      </h1>
      <p className="leading-relaxed line-clamp-2 text-gray-700">
        MCLÉRA is a WordPress and WooCommerce online store featuring home decor, toys, and everyday essentials. The project includes store setup, product listings, category organization, and social media marketing.
      </p>
      <Link
        target="_blank"
        href="https://mclera.wuaze.com/"
      >
        <p className="leading-relaxed text-blue-500 font-bold hover:underline">
          View Live
        </p>
      </Link>
    </div>
  </div>
</motion.div>




{/* Project 2 - MCLÉRA Meta Ads Campaign */}
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.2 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  whileHover={{
    boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
    scale: 1.02,
  }}
  className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
>
  <div className="flex relative h-60 overflow-hidden">
    <Image
      alt="MCLÉRA Meta Ads Campaign"
      className="absolute inset-0 w-full h-full object-cover object-center"
      src={require("../../../public/pictures/mclera-ads.png")}
    />

    <div className="px-4 py-4 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
      <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
        Digital Marketing & Meta Ads
      </h2>

      <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
        MCLÉRA – Ads Campaign
      </h1>

      <p className="leading-relaxed line-clamp-3 text-gray-700 mb-3">
        Planned and launched a Meta engagement campaign for
        MCLÉRA to build brand awareness and generate customer
        inquiries through Facebook and Instagram. This case study
        includes campaign strategy, performance metrics,
        screenshots, and key learnings.
      </p>

      <Link
        target="_blank"
        href="/presentations/mclera-campaign-report.pdf"
      >
        <p className="leading-relaxed text-blue-500 font-bold hover:underline">
          View Presentation
        </p>
      </Link>
    </div>
  </div>
</motion.div>



  {/* { Project 3 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/hans.png")}
                />
                <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Ecommerce website 
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                  Online Clothing store
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    “The Hans Apparel is an online clothing brand that offers premium, stylish, and modern outfits designed to combine elegance, comfort, and quality.”
                  </p>
                  <Link
                    target="_blank"
                    href={"https://the-hans-apparel.vercel.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>


 




{/* { Project 2 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/task.png")}
                />
                <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Todo Full-Stack Web Application 
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                  Todo Application
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    Built a full stack todo application that stores tasks in memory using Claude Code and Spec-Kit Plus with AI-Powered Todo Chatbot.
                  </p>
             <a
  href="https://res.cloudinary.com/dxvor3jom/video/upload/q_auto/f_auto/v1779660778/Task_AI_ildvrt.mp4"
  target="_blank"
  rel="noopener noreferrer"
  className="leading-relaxed text-blue-500 font-bold hover:underline"
>
  View Live
</a>
                </div>
              </div>
            </motion.div>












           


 {/* { Project 3 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }} // 👈 yeh ensure karega ke scroll pe chale
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/book.png")}
                />
                <div className="px-10 py-8 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    AI book with an embedded RAG chatbot
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    AI-generated book platform
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                   Built an AI-powered book using Docusaurus, integrated with a RAG chatbot for intelligent content-based Q&A and personalization features
                  </p>
                  <Link
                    target="_blank"
                    href={"https://res.cloudinary.com/dxvor3jom/video/upload/q_auto/f_auto/v1779745637/AI_Book_esh3cp.mp4"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>



 {/* { Project 3 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }} // 👈 yeh ensure karega ke scroll pe chale
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/accessaudit.png")}
                />
                <div className="px-10 py-8 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                   AccessAudit AI
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Focused accessibility intelligence for turning audit findings into actionable development work.
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                   AccessAudit AI helps teams turn technical accessibility findings into plain-language explanations, user impact, severity, remediation guidance, and actionable next steps without becoming a generic chatbot.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://accessaudit-ai.vercel.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>






 {/* { Project 3 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }} // 👈 yeh ensure karega ke scroll pe chale
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/moviehub.png")}
                />
                <div className="px-6 py-5 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                   MovieHub
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    A React movie discovery app built with AI-assisted development, featuring OMDb search, Firebase authentication, and personalized favourites.
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                   MovieHub is a movie discovery application built with React. Users can search for movies, browse a randomly selected initial collection, authenticate with an account, and save or remove favourite movies.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://movie-hub-nine-fawn.vercel.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>







            {/* { Project 6 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/blogweb.png")}
                />
                <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Blog Website
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Blog
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    This is the Blog Website related to Real World Modern
                    Technologies. I have made this using Next.js during
                    Hackathon at Governor House.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://blog-website-next-js-red.vercel.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>



            {/* { Project 5 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/coffeeshop.png")}
                />
                <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Coffee Shop Website
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Coffee Shop
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    Start your day right with a cup of our freshly brewed
                    coffee.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://coffee-shop-website-eight.vercel.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>



 {/* { Project 4 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }} // 👈 yeh ensure karega ke scroll pe chale
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/foodtuck.png")}
                />
                <div className="px-8 py-6 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Hackathon Market Place Food Website
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    A Restaurant Based Food Delivery Website built with Next.js
                    and Sanity.
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    This is the Project I have made during Hackathon Challenge
                    in Governor House.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://ui-ux-hackathon-q2.vercel.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>







{/* { Project 11 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/unit.png")}
                />
                <div className="px-6 py-8 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Unit Convertor
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Unit + Currency Covertor Web App (Python + Streamlit)
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    Unit Converter is a simple tool designed to convert various
                    units seamlessly.
                  </p>
                  <Link
                    target="_blank"
                    href={
                      "https://mariakhan10-project-01-unit-convertor-vhxxd6.streamlit.app/"
                    }
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>


          

 {/* { Project 7 } */}
 <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/healthcare.png")}
                />
                <div className="px-8 py-3 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                  AI-Powered Instant Medical Help Assistant-SehatBot 🩺
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    AI Health Assistant App built with (Python + Streamlit + Gemini)
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    Built personal health assistant, guiding you through symptoms, providing remedies, and answering your health-related queries in real-time! using Python,Streamlit and Gemini.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://sehatbot.streamlit.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>







            {/* { Project 8 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/EveningDresses.png")}
                />
                <div className="px-10 py-8 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Royal Attire Fashion Webpage
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Evening Gowns Webpage
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    This is the Mini Project I have made during Learning
                    Next.js.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://multi-page-website-next-js.vercel.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>


            {/* { Project 10 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/resumebuilder1.png")}
                />
                <div className="px-8 py-9 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Dynamic Resume Builder
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    CV Builder
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    Generates a unique URL for each resume based on the user’s
                    username and allows the resume to be shared and downloaded.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://hackathon-milestone5-mu.vercel.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>

            
            {/* { Project 12 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/csvtoexcel.png")}
                />
                <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Smart Data Sweeper
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    File Transfer-Csv to Excel (Python + Streamlit)
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    Data Sweeper is a tool designed to seamlessly convert CSV
                    files to Excel.
                  </p>
                  <Link
                    target="_blank"
                    href={
                      "https://mariakhan10-python-ai-app-mel8mu.streamlit.app/"
                    }
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* { Project 13 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/library.png")}
                />
                <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Library Manager
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Personal Library Manager (Python + UV + Streamlit)
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    Personal Library Manager that allows users to manage their
                    book collection.
                  </p>
                  <Link
                    target="_blank"
                    href={
                      "https://mariakhan10-library-manager-library-manager-obvkpm.streamlit.app/"
                    }
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* { Project 12 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/countdowntimer.png")}
                />
                <div className="px-8 py-6 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    CountDown Timer
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Countdown Timer Built with Next.js
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    Countdown Timer application allows users to set a time
                    duration and track time.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://countdowntimer-theta.vercel.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* { Project 13 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/calculatorproject.png")}
                />
                <div className="px-8 py-6 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Calculator Project
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Calculator
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    This is the Mini Project I have made during Learning
                    TypeScript.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://calculator-app-jet-omega.vercel.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* { Project 14 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/fooddeliverywebpage.png")}
                />
                <div className="px-8 py-6 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Food Delivery Website
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Simple Food Delivery Landing Page
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    This is the Mini Project I have made during Learning HTML,
                    CSS.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://food-delivery-webpage-seven.vercel.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* { Project 15 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/Weatherapp.png")}
                />
                <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Weather Widget App
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Weather App
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    This is the Mini Project I have made during Learning Next.js
                  </p>
                  <Link
                    target="_blank"
                    href={"https://weather-widget-next-js-lyart.vercel.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* { Project 16 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/NumberGuessing.png")}
                />
                <div className="px-8 py-6 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Number Guessing Game
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Mini Next.js Number Guessing Game App
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    Number Guessing Game application allows users to: Start,
                    pause, and guess the number. Try again, and see the number
                    of guess attempts.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://number-guessing-game-next-js.vercel.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* { Project 17 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/moodtracker.png")}
                />
                <div className="px-8 py-6 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Mood Tracker App
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    A Mood Tracker App built with (Python + Streamlit)
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    This is the Mini Project I have made during Learning Python,
                    UV, and Streamlit.
                  </p>
                  <Link
                    target="_blank"
                    href={
                      "https://mariakhan10-mood-tracker-main-msve8z.streamlit.app/"
                    }
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* { Project 18 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/passwordstrength.png")}
                />
                <div className="px-8 py-6 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Password Strength Meter App
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    A Password Strength Meter built with (Python + Streamlit)
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    Built a Password Strength Meter in Python that evaluates a
                    user's password based on security rules. The program will:
                    Analyze passwords based on length, character types, and
                    patterns. Assign a strength score (Weak, Moderate, Strong).
                    Provide feedback to improve weak passwords.
                  </p>
                  <Link
                    target="_blank"
                    href={
                      "https://mariakhan10-project-02-main-2e4jqo.streamlit.app/"
                    }
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>
            {/* { Project 19 } */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/quiz.png")}
                />
                <div className="px-8 py-6 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Quiz App
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    A Simple Quiz App built with (Python + Streamlit)
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    Built a Quiz Application using Python, Streamlit, and UV.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://quiz-application-python.streamlit.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>

             {/* { Project 20 } */}
             <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }} 
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                boxShadow: "0px 4px 30px rgba(0, 123, 255, 0.5)",
                scale: 1.02,
              }}
              className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer"
            >
              <div className="flex relative">
                <Image
                  alt="gallery"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  src={require("../../../public/pictures/encryption.webp")}
                />
                <div className="px-8 py-3 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                    Secure Data Encryption App
                  </h2>
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    A Secure Data Encryption and Decryption App built with (Python + Streamlit)
                  </h1>
                  <p className="leading-relaxed line-clamp-2 text-gray-700">
                    Built a Data Encryption Application using Python, Streamlit, and UV.
                  </p>
                  <Link
                    target="_blank"
                    href={"https://mariakhan10-project-05-main-3jr35x.streamlit.app/"}
                  >
                    <p className="leading-relaxed text-blue-500 font-bold hover:underline">
                      View Live
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>







          </div>

        </div>
      </section>
    </div>
  );
};

export default Project;
