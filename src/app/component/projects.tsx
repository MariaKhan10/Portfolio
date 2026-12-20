"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  X,
  ExternalLink,
  Play,
  Sparkles,
} from "lucide-react";

type Project = {
  id: number;
  title: string;
  category: string;
  group: string;
  description: string;
  image: StaticImageData;
  link: string;
  linkLabel: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "MCLÉRA Store",
    category: "Digital Marketing & E-Commerce",
    group: "Marketing",
    description:
      "A WordPress and WooCommerce online store featuring home decor, everyday essentials and accessories. The project includes store setup, product listings, category organization and social media marketing.",
    image: require("../../../public/pictures/mclera.png"),
    link: "https://mclera.wuaze.com/",
    linkLabel: "Visit Store",
  },
  {
    id: 2,
    title: "MCLÉRA Meta Ads Campaign",
    category: "Digital Marketing & Paid Advertising",
    group: "Marketing",
    description:
      "Planned and launched a Meta engagement campaign for MCLÉRA to build brand awareness and generate customer inquiries through Facebook and Instagram. The campaign report includes strategy, performance metrics, screenshots and key learnings.",
    image: require("../../../public/pictures/mclera-ads.png"),
    link: "/presentations/mclera-campaign-report.pdf",
    linkLabel: "View Campaign Report",
  },
  {
    id: 3,
    title: "Hans Apparel",
    category: "E-Commerce Website",
    group: "Web",
    description:
      "An online clothing store built as an e-commerce web project.",
    image: require("../../../public/pictures/hans.png"),
    link: "https://the-hans-apparel.vercel.app/",
    linkLabel: "View Live",
  },
  {
    id: 4,
    title: "Todo Application",
    category: "Full-Stack & AI Application",
    group: "AI",
    description:
      "A full-stack task management application built using Claude Code and Spec-Kit Plus, featuring an AI-powered Todo chatbot.",
    image: require("../../../public/pictures/task.png"),
    link: "https://res.cloudinary.com/dxvor3jom/video/upload/q_auto/f_auto/v1779660778/Task_AI_ildvrt.mp4",
    linkLabel: "Watch Demo",
  },
  {
    id: 5,
    title: "AI Book Platform",
    category: "AI & RAG Application",
    group: "AI",
    description:
      "An AI-powered book platform built with Docusaurus and an embedded RAG chatbot for content-based question answering.",
    image: require("../../../public/pictures/book.png"),
    link: "https://res.cloudinary.com/dxvor3jom/video/upload/q_auto/f_auto/v1779745637/AI_Book_esh3cp.mp4",
    linkLabel: "Watch Demo",
  },
  {
    id: 6,
    title: "AccessAudit AI",
    category: "AI Application",
    group: "AI",
    description:
      "An accessibility-focused AI application that turns technical audit findings into plain-language explanations, user impact, severity, remediation guidance and actionable next steps.",
    image: require("../../../public/pictures/accessaudit.png"),
    link: "https://accessaudit-ai.vercel.app/",
    linkLabel: "View Live",
  },
  {
    id: 7,
    title: "MovieHub",
    category: "Movie Discovery Application",
    group: "Web",
    description:
      "A React movie discovery application with movie search, Firebase authentication and personalized favourites.",
    image: require("../../../public/pictures/moviehub.png"),
    link: "https://movie-hub-nine-fawn.vercel.app/",
    linkLabel: "View Live",
  },
  {
    id: 8,
    title: "Blog Website",
    category: "Next.js Website",
    group: "Web",
    description:
      "A blog website focused on real-world modern technologies, developed using Next.js during a hackathon at Governor House.",
    image: require("../../../public/pictures/blogweb.png"),
    link: "https://blog-website-next-js-red.vercel.app/",
    linkLabel: "View Live",
  },
  {
    id: 9,
    title: "Coffee Shop",
    category: "Website Design",
    group: "Web",
    description:
      "A coffee shop website project featuring a dedicated online presence for a coffee business.",
    image: require("../../../public/pictures/coffeeshop.png"),
    link: "https://coffee-shop-website-eight.vercel.app/",
    linkLabel: "View Live",
  },
  {
    id: 10,
    title: "FoodTuck",
    category: "Restaurant Marketplace",
    group: "Web",
    description:
      "A restaurant marketplace project developed as part of a UI/UX hackathon.",
    image: require("../../../public/pictures/foodtuck.png"),
    link: "https://ui-ux-hackathon-q2.vercel.app/",
    linkLabel: "View Live",
  },
  {
    id: 11,
    title: "Unit Converter",
    category: "Python Application",
    group: "Python",
    description:
      "A unit conversion application built using Python and Streamlit.",
    image: require("../../../public/pictures/unit.png"),
    link: "https://mariakhan10-project-01-unit-convertor-vhxxd6.streamlit.app/",
    linkLabel: "View Live",
  },
  {
    id: 12,
    title: "SehatBot",
    category: "AI Health Assistant Demo",
    group: "AI",
    description:
      "An educational AI health assistant demo built using Python, Streamlit and Gemini for health-related questions.",
    image: require("../../../public/pictures/healthcare.png"),
    link: "https://sehatbot.streamlit.app/",
    linkLabel: "View Demo",
  },
  {
    id: 13,
    title: "Smart Data Sweeper",
    category: "Python & Data Utility",
    group: "Python",
    description:
      "A data utility application designed to convert CSV files into Excel files using Python and Streamlit.",
    image: require("../../../public/pictures/csvtoexcel.png"),
    link: "https://mariakhan10-python-ai-app-mel8mu.streamlit.app/",
    linkLabel: "View Live",
  },
  {
    id: 14,
    title: "Library Manager",
    category: "Python Application",
    group: "Python",
    description:
      "A personal library management application that allows users to manage their book collection.",
    image: require("../../../public/pictures/library.png"),
    link: "https://mariakhan10-library-manager-library-manager-obvkpm.streamlit.app/",
    linkLabel: "View Live",
  },
  {
    id: 15,
    title: "Countdown Timer",
    category: "Next.js Mini Application",
    group: "Mini Apps",
    description:
      "A countdown timer application built with Next.js.",
    image: require("../../../public/pictures/countdowntimer.png"),
    link: "https://countdowntimer-theta.vercel.app/",
    linkLabel: "View Live",
  },
  {
    id: 16,
    title: "Calculator",
    category: "TypeScript Mini Application",
    group: "Mini Apps",
    description:
      "A calculator application developed as a mini project while learning TypeScript.",
    image: require("../../../public/pictures/calculatorproject.png"),
    link: "https://calculator-app-jet-omega.vercel.app/",
    linkLabel: "View Live",
  },
  {
    id: 17,
    title: "Weather App",
    category: "Next.js Mini Application",
    group: "Mini Apps",
    description:
      "A weather application developed as a mini project while learning Next.js.",
    image: require("../../../public/pictures/Weatherapp.png"),
    link: "https://weather-widget-next-js-lyart.vercel.app/",
    linkLabel: "View Live",
  },
  {
    id: 18,
    title: "Number Guessing Game",
    category: "Next.js Mini Application",
    group: "Mini Apps",
    description:
      "A number guessing game with controls to start, pause and guess, along with guess attempt tracking.",
    image: require("../../../public/pictures/NumberGuessing.png"),
    link: "https://number-guessing-game-next-js.vercel.app/",
    linkLabel: "View Live",
  },
  {
    id: 19,
    title: "Mood Tracker",
    category: "Python & Streamlit",
    group: "Python",
    description:
      "A mood tracking mini project developed while learning Python, UV and Streamlit.",
    image: require("../../../public/pictures/moodtracker.png"),
    link: "https://mariakhan10-mood-tracker-main-msve8z.streamlit.app/",
    linkLabel: "View Live",
  },
  {
    id: 20,
    title: "Password Strength Meter",
    category: "Python & Security",
    group: "Python",
    description:
      "A password evaluation tool that checks password length, character types and patterns, assigns a strength level and provides improvement feedback.",
    image: require("../../../public/pictures/passwordstrength.png"),
    link: "https://mariakhan10-project-02-main-2e4jqo.streamlit.app/",
    linkLabel: "View Live",
  },
  {
    id: 21,
    title: "Quiz Application",
    category: "Python & Streamlit",
    group: "Python",
    description:
      "A simple quiz application built using Python, Streamlit and UV.",
    image: require("../../../public/pictures/quiz.png"),
    link: "https://quiz-application-python.streamlit.app/",
    linkLabel: "View Live",
  },
  {
    id: 22,
    title: "Secure Data Encryption",
    category: "Python & Security",
    group: "Python",
    description:
      "A data encryption and decryption application built using Python, Streamlit and UV.",
    image: require("../../../public/pictures/encryption.webp"),
    link: "https://mariakhan10-project-05-main-3jr35x.streamlit.app/",
    linkLabel: "View Live",
  },
];

const featuredIds = [1, 2, 3, 6, 5, 4];

const filters = [
  "All",
  "Marketing",
  "Web",
  "AI",
  "Python",
  "Mini Apps",
];

const ProjectCard = ({
  project,
  featured = false,
  onSelect,
}: {
  project: Project;
  featured?: boolean;
  onSelect: (project: Project) => void;
}) => {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(project)}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      whileHover={{ y: -7 }}
      className={`group relative block w-full overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111113] text-left ${
        featured ? "min-h-[340px] md:min-h-[390px]" : "min-h-[280px]"
      }`}
    >
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/5 opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="absolute inset-0 bg-gradient-to-br from-[#C8AD83]/10 via-transparent to-[#D9A5B8]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-full border border-[#C8AD83]/40 bg-black/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#D9C19C] backdrop-blur-md">
            {project.category}
          </span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div>
            <h3
              className={`font-medium tracking-wide text-white ${
                featured ? "text-2xl md:text-3xl" : "text-xl"
              }`}
            >
              {project.title}
            </h3>

            <p className="mt-2 text-sm text-white/60">
              Explore project
            </p>
          </div>

          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-[#C8AD83] group-hover:bg-[#C8AD83] group-hover:text-black">
            <ArrowUpRight size={19} />
          </span>
        </div>
      </div>
    </motion.button>
  );
};

const Project = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const featuredProjects = featuredIds
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project));

  const remainingProjects = projects.filter(
    (project) => !featuredIds.includes(project.id)
  );

 const filteredProjects =
  activeFilter === "All"
    ? remainingProjects
    : projects.filter(
        (project) => project.group === activeFilter
      );

  useEffect(() => {
    if (!selectedProject) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section
      id="project"
      className="relative overflow-hidden bg-[#09090B] px-5 py-24 text-white md:px-10"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#C8AD83]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-[55%] h-96 w-96 rounded-full bg-[#D9A5B8]/[0.06] blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#C8AD83]/60" />
            <span className="text-xs uppercase tracking-[0.35em] text-[#C8AD83]">
              Selected Work
            </span>
            <span className="h-px w-10 bg-[#C8AD83]/60" />
          </div>

          <h2 className="text-4xl font-light tracking-tight md:text-6xl">
            Projects &{" "}
            <span className="font-serif italic text-[#D9A5B8]">
              Experiences
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/50 md:text-base">
            A collection of digital marketing, e-commerce,
            web development and AI projects.
          </p>

          <div className="mx-auto mt-7 h-px w-20 bg-gradient-to-r from-transparent via-[#C8AD83] to-transparent" />
        </motion.div>

        {/* Featured projects */}
        <div className="mb-20">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#C8AD83]">
                01 / Highlights
              </p>
              <h3 className="mt-2 text-2xl font-light md:text-3xl">
                Featured Work
              </h3>
            </div>

            <Sparkles className="text-[#C8AD83]/70" size={23} />
          </div>

          {/* First two prominent projects */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredProjects.slice(0, 2).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured
                onSelect={setSelectedProject}
              />
            ))}
          </div>

          {/* Other featured projects */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProjects.slice(2).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>

        {/* Explore all projects */}
        <div>
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.25em] text-[#C8AD83]">
              02 / More Projects
            </p>

            <h3 className="mt-2 text-2xl font-light md:text-3xl">
              Explore My Work
            </h3>
          </div>

          {/* Category filters */}
          <div className="mb-9 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-5 py-2.5 text-xs tracking-wide transition-all duration-300 ${
                  activeFilter === filter
                    ? "border-[#C8AD83] bg-[#C8AD83] text-black"
                    : "border-white/10 bg-white/[0.03] text-white/60 hover:border-[#C8AD83]/60 hover:text-[#D9C19C]"
                }`}
              >
                {filter === "All" ? "All Projects" : filter}
              </button>
            ))}
          </div>

          {/* Project grid */}
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard
                    project={project}
                    onSelect={setSelectedProject}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <p className="py-12 text-center text-sm text-white/40">
              No projects found in this category.
            </p>
          )}
        </div>

        {/* Bottom note */}
        <div className="mt-20 border-t border-white/[0.08] pt-8 text-center">
          <p className="text-sm text-white/40">
            Designed with creativity, strategy and technology.
          </p>
        </div>
      </div>

      {/* Project details modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 25, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="relative my-8 w-full max-w-2xl overflow-hidden rounded-2xl border border-[#C8AD83]/25 bg-[#111113] shadow-2xl"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:border-[#C8AD83] hover:text-[#C8AD83]"
              >
                <X size={19} />
              </button>

              <div className="relative h-56 w-full md:h-72">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-black/20 to-transparent" />
              </div>

              <div className="p-6 md:p-9">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C8AD83]">
                  {selectedProject.category}
                </span>

                <h3
                  id="project-modal-title"
                  className="mt-3 text-2xl font-light md:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-5 text-sm leading-8 text-white/60">
                  {selectedProject.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C8AD83] px-6 py-3 text-xs font-semibold tracking-wide text-black transition hover:bg-[#D9A5B8]"
                  >
                    {selectedProject.linkLabel}
                    {selectedProject.linkLabel === "Watch Demo" ? (
                      <Play size={15} />
                    ) : (
                      <ExternalLink size={15} />
                    )}
                  </a>

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="rounded-full border border-white/15 px-6 py-3 text-xs text-white/65 transition hover:border-white/40 hover:text-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Project;