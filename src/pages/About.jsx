import React from "react";
import { Link } from "react-router-dom";
import myImg from "../assets/pfp.jpg";
import { motion } from "framer-motion";
import { FiCode, FiTarget, FiSmile } from "react-icons/fi";

const focusAreas = [
  {
    title: "Modern Stack",
    description: "Building with React, Tailwind, and modern web standards.",
    icon: <FiCode size={28} />,
  },
  {
    title: "Performance",
    description: "Optimized for speed, accessibility, and user experience.",
    icon: <FiTarget size={28} />,
  },
  {
    title: "Collaboration",
    description: "Working closely with teams to deliver exceptional results.",
    icon: <FiSmile size={28} />,
  },
];

const timeline = [
  {
    period: "2024 — Today",
    title: "Full Stack Development",
    copy: "Building complete web applications with React, Node.js, and modern databases.",
  },
  {
    period: "2023",
    title: "Frontend Mastery",
    copy: "Specialized in React and Tailwind CSS to create beautiful interfaces.",
  },
  {
    period: "2022",
    title: "Web Fundamentals",
    copy: "Learned HTML, CSS, JavaScript, and web design principles.",
  },
];

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative -mt-10 overflow-hidden px-6 py-24 md:px-12 lg:px-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 -left-48 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl" />
        </div>
        
        <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
          <motion.div
            className="order-2 space-y-8 text-center lg:order-1 lg:text-left"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-3 rounded-full glass px-4 py-2 w-fit mx-auto lg:mx-0 border-indigo-500/30">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75 animate-pulse" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-400" />
              </span>
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">About Me</p>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
              Creative developer with <span className="gradient-text">passion for web</span>
            </h1>

            <p className="text-lg text-slate-400">
              I'm Jonas Salapi, a BSIT 3-A student from Cordova Public College in Cebu. I create beautiful, performant web applications using modern technologies and best practices. Passionate about clean code, exceptional user experiences, and continuous learning in full-stack development.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/projects"
                className="rounded-xl bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:scale-105 border-0"
              >
                View My Work
              </Link>
              <Link
                to="/skills"
                className="rounded-xl glass px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 border border-indigo-500/30 hover:border-indigo-500/60"
              >
                My Skills
              </Link>
            </div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            className="order-1 relative lg:order-2"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="absolute -inset-6 bg-gradient-to-br from-indigo-500/20 via-transparent to-pink-500/20 rounded-3xl blur-3xl" />
            
            <motion.div 
              className="relative rounded-3xl glass p-6 border-indigo-500/30"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-900">
                <img
                  src={myImg}
                  alt="Jonas"
                  className="h-[400px] w-full object-cover"
                />
              </div>
              
              <div className="mt-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">Current Focus</p>
                <p className="text-xl font-bold text-white">React & Full Stack Development</p>
                <p className="text-sm text-slate-400">
                  Building scalable web applications with modern technologies.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Focus Areas Section */}
      <section className="px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl space-y-20">
          <div className="text-center space-y-6">
            <p className="text-xs uppercase tracking-widest text-indigo-400 font-semibold">My Approach</p>
            <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight">What I <span className="gradient-text">Focus On</span></h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">I prioritize modern practices and user-centered solutions</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {focusAreas.map((area, idx) => (
              <motion.div
                key={area.title}
                className="group rounded-3xl glass p-10 hover:shadow-xl hover:shadow-indigo-500/30 transition-all duration-300 border border-indigo-500/20 hover:border-indigo-500/60 flex flex-col"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/30 to-pink-500/20 text-indigo-300 group-hover:scale-125 group-hover:text-pink-400 group-hover:shadow-lg group-hover:shadow-indigo-500/20 transition-all">
                  {area.icon}
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {area.title}
                </h3>
                <p className="mt-4 text-slate-400 leading-relaxed flex-grow">{area.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="px-6 py-24 md:px-12 lg:px-20 relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-3xl space-y-20">
          <div className="text-center space-y-6">
            <p className="text-xs uppercase tracking-widest text-amber-400 font-semibold">Journey</p>
            <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight">My Development <span className="gradient-text">Timeline</span></h2>
          </div>

          <div className="relative">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 via-indigo-500/50 to-transparent md:transform md:-translate-x-1/2" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.period}
                  className={`relative pl-16 md:pl-0 md:w-1/2 ${index % 2 === 0 ? 'md:ml-0' : 'md:ml-auto'}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="absolute left-0 md:left-1/2 md:transform md:-translate-x-1/2 top-2 h-6 w-6 rounded-full border-4 border-slate-900 bg-indigo-500 shadow-lg shadow-indigo-500/50" />
                  
                  <div className={`rounded-2xl glass p-8 border border-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/30 transition-all ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                    <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
                      {item.period}
                    </p>
                    <h3 className="text-2xl font-bold text-white mt-3">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-slate-400 leading-relaxed">
                      {item.copy}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
