import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaJsSquare, FaNode, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiFramer, SiMongodb, SiPostgresql } from "react-icons/si";

const skillCategories = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: "Advanced", icon: <FaReact />, color: "from-blue-500" },
      { name: "JavaScript", level: "Advanced", icon: <FaJsSquare />, color: "from-yellow-500" },
      { name: "Tailwind CSS", level: "Advanced", icon: <SiTailwindcss />, color: "from-cyan-500" },
      { name: "Framer Motion", level: "Advanced", icon: <SiFramer />, color: "from-purple-500" },
    ]
  },
  {
    category: "Backend & Databases",
    skills: [
      { name: "Node.js", level: "Intermediate", icon: <FaNode />, color: "from-green-500" },
      { name: "MongoDB", level: "Intermediate", icon: <SiMongodb />, color: "from-green-600" },
      { name: "PostgreSQL", level: "Intermediate", icon: <SiPostgresql />, color: "from-blue-600" },
      { name: "Git", level: "Advanced", icon: <FaGitAlt />, color: "from-orange-600" },
    ]
  },
];

export default function Skills() {
  return (
    <section className="min-h-screen relative px-6 py-24 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center space-y-8 mb-28"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 rounded-full glass px-4 py-2 border-indigo-500/30">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75 animate-pulse" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-400" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">Expertise</p>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
            Skills & <span className="gradient-text">Technologies</span>
          </h1>
          
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            I specialize in full-stack development with a focus on React, modern JavaScript, and creating beautiful, performant web applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="space-y-24">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{category.category}</h2>
                <div className="h-1.5 w-24 bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-500 rounded-full" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="group relative"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} to-transparent opacity-0 group-hover:opacity-25 rounded-3xl blur-xl transition-opacity duration-300`} />
                    
                    <div className="relative rounded-3xl glass p-8 hover:shadow-xl hover:shadow-indigo-500/40 transition-all duration-300 flex flex-col items-center text-center space-y-5 border border-indigo-500/20 hover:border-indigo-500/60">
                      {skill.icon && (
                        <div className={`text-6xl group-hover:scale-125 transition-transform duration-300`}>
                          {skill.icon}
                        </div>
                      )}
                      
                      <div>
                        <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                        <p className="text-sm text-amber-400 font-semibold mt-2">{skill.level}</p>
                      </div>
                      
                      <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-500 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: skill.level === "Advanced" ? "100%" : "75%" }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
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
          className="mt-32 rounded-3xl glass p-16 text-center space-y-8 border border-indigo-500/30 hover:border-indigo-500/60 transition-all"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white">Ready to <span className="gradient-text">collaborate</span>?</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">Let's build something amazing together with these skills.</p>
          <a
            href="mailto:jonassalapi1@gmail.com"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-500 px-10 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:scale-105 border-0"
          >
            Get In Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}

