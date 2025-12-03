import React from "react";
import { motion } from "framer-motion";
import { FiDownload, FiExternalLink } from "react-icons/fi";
import resumePDF from "../assets/resume.pdf";

const Resume = () => {
  const experiences = [
    {
      role: "Student & Developer",
      company: "Cordova Public College - BSIT 3-A",
      period: "3rd Year (2025)",
      description:
        "Full-time IT student in Section A, specializing in web development and software engineering. Actively building real-world projects with React, Node.js, and modern web technologies. Balancing academic excellence with hands-on development experience and industry-ready skills.",
      tags: ["BSIT", "React", "Node.js", "Web Dev"],
    },
    {
      role: "Full Stack Developer (Projects)",
      company: "Personal Portfolio",
      period: "2023 - Present",
      description:
        "Actively developing portfolio projects using React, Tailwind CSS, Node.js, and modern JavaScript. Focusing on clean code, responsive design, and user-centered development practices.",
      tags: ["React", "Tailwind CSS", "Node.js", "Git"],
    },
  ];

  const education = [
    {
      degree: "Bachelor of Science in Information Technology (BSIT)",
      school: "Cordova Public College - Section 3-A",
      year: "2022 - Present (3rd Year, 2025)",
      details: "Currently enrolled in 3rd year, Section 3-A. Focusing on advanced web development, software engineering principles, database design, and IT fundamentals. Maintaining strong academic performance while actively developing portfolio projects. Expected graduation: 2026.",
    },
  ];

  return (
    <section className="relative px-6 py-24 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl space-y-24">
        {/* Header */}
        <motion.div
          className="text-center space-y-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 rounded-full glass px-4 py-2 border-indigo-500/30">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75 animate-pulse" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-400" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">Experience</p>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
            Resume & <span className="gradient-text">Experience</span>
          </h1>

          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            A comprehensive overview of my professional journey, skills, and educational background.
          </p>

          {/* View Resume Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <a
              href={resumePDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl glass px-8 py-4 text-sm font-bold text-indigo-300 shadow-lg shadow-indigo-500/20 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/40 border border-indigo-500/30 hover:border-indigo-500/60 hover:scale-105"
            >
              <FiDownload className="w-5 h-5" />
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        {/* Experience Section */}
        <motion.div
          className="space-y-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div>
            <h2 className="text-5xl font-bold text-white flex items-center gap-4">
              <span className="w-16 h-1.5 bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-500 rounded-full" />
              Experience
            </h2>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-3xl glass p-8 hover:shadow-xl hover:shadow-indigo-500/30 transition-all duration-500 border border-indigo-500/20 hover:border-indigo-500/60"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-indigo-300">{exp.role}</h3>
                    <p className="text-slate-400 text-lg mt-1">{exp.company}</p>
                  </div>
                  <span className="text-sm font-bold text-amber-400 whitespace-nowrap px-4 py-2 bg-amber-500/10 rounded-lg">
                    {exp.period}
                  </span>
                </div>

                <p className="text-slate-300 text-base leading-relaxed mb-5">{exp.description}</p>

                <div className="flex flex-wrap gap-3">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-4 py-2 rounded-lg bg-indigo-500/20 border border-indigo-500/50 text-indigo-200 font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education Section */}
        <motion.div
          className="space-y-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div>
            <h2 className="text-5xl font-bold text-white flex items-center gap-4">
              <span className="w-16 h-1.5 bg-gradient-to-r from-amber-500 to-indigo-500 rounded-full" />
              Education
            </h2>
          </div>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-3xl glass p-8 hover:shadow-xl hover:shadow-amber-500/30 transition-all duration-500 border border-indigo-500/20 hover:border-amber-500/60"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-amber-300">{edu.degree}</h3>
                    <p className="text-slate-400 text-lg mt-1">{edu.school}</p>
                  </div>
                  <span className="text-sm font-bold text-indigo-300 whitespace-nowrap px-4 py-2 bg-indigo-500/10 rounded-lg">
                    {edu.year}
                  </span>
                </div>

                <p className="text-slate-300 text-base leading-relaxed">{edu.details}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-3xl glass p-16 space-y-10 border border-indigo-500/30 hover:border-indigo-500/60 transition-all"
        >
          <h3 className="text-4xl font-bold text-white">Core Competencies</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              "React.js",
              "Tailwind CSS",
              "JavaScript",
              "Node.js",
              "Responsive Design",
              "API Development",
              "Git & GitHub",
              "Problem Solving",
            ].map((skill) => (
              <div
                key={skill}
                className="rounded-2xl glass px-6 py-4 text-center text-indigo-200 font-bold hover:shadow-lg hover:shadow-indigo-500/30 transition-all border border-indigo-500/30 hover:border-indigo-500/60 text-base"
              >
                {skill}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-8 py-16 border-t border-indigo-500/20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white">Let's Create Something <span className="gradient-text">Amazing</span></h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Have a project in mind? Let's discuss how I can help bring your ideas to life.
          </p>
          <a
            href="mailto:jonassalapi1@gmail.com"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-500 px-10 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:scale-105 border-0"
          >
            Get in Touch
            <FiExternalLink className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
