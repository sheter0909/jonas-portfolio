import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import profilecardImg from "../assets/jonas.png";
import GymImg from "../assets/e-commerce.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Profile Card Component",
      description:
        "A reusable React component for displaying user information elegantly. Features smooth animations, responsive design, and integration-ready architecture perfect for portfolios and dashboards.",
      image: GymImg,
      link: "https://github.com/sheter0909/Jonas-Salapi",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      color: "from-blue-500"
    },
    {
      title: "E-Commerce Platform",
      description:
        "Modern shopping application built with React and Tailwind CSS. Features dynamic product loading via APIs, responsive layout, smooth user experience, and modern design patterns.",
      image: profilecardImg,
      link: "https://github.com/sheter0909/Act2-IM2-",
      tech: ["React", "Tailwind CSS", "REST API"],
      color: "from-purple-500"
    },
    {
      title: "Coming Soon",
      description:
        "More exciting projects are in development. This space is reserved for upcoming full-stack applications and interactive experiences built with modern technologies.",
      image: profilecardImg,
      link: "#",
      tech: ["React", "Node.js", "MongoDB"],
      color: "from-pink-500"
    },
  ];

  return (
    <section className="relative px-6 py-24 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl space-y-24">
        {/* Header */}
        <motion.div
          className="text-center space-y-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 rounded-full glass px-4 py-2 border-amber-500/30">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75 animate-pulse" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">Portfolio</p>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
            Projects & <span className="gradient-text">Case Studies</span>
          </h1>

          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            A curated selection of projects showcasing my design thinking, technical expertise, and development approach.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group rounded-3xl overflow-hidden glass shadow-lg hover:shadow-2xl hover:shadow-indigo-500/30 transition-all duration-500 flex flex-col border border-indigo-500/20 hover:border-indigo-500/60"
            >
              {/* Image Section */}
              <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-120"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/80" />
              </div>

              {/* Content Section */}
              <div className="p-8 flex flex-col gap-5 flex-1">
                <h3 className="text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-3 pt-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-4 py-2 rounded-lg bg-indigo-500/20 border border-indigo-500/50 text-indigo-200 font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Link */}
                {project.link !== "#" && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-indigo-300 hover:gap-3 transition-all group/link"
                  >
                    View on GitHub
                    <FiArrowUpRight className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-3xl glass p-16 text-center space-y-8 mt-24 border border-indigo-500/30 hover:border-indigo-500/60 transition-all"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white">Interested in <span className="gradient-text">more work</span>?</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">Check out my GitHub for additional projects, contributions, and open source work.</p>
          <a
            href="https://github.com/sheter0909"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-500 px-10 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:scale-105 border-0"
          >
            <FiGithub size={18} />
            Visit GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
