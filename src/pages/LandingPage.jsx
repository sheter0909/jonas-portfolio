import React from 'react'
import { Link } from 'react-router-dom'
import profileImg from '../assets/jon.jpg'
import { motion } from 'framer-motion'
import { FiArrowUpRight, FiCode, FiFeather, FiZap, FiStar } from 'react-icons/fi'

const statHighlights = [
  { label: 'Projects', value: '12+', detail: 'Completed' },
  { label: 'Experience', value: '2+', detail: 'Years' },
  { label: 'Happy clients', value: '∞', detail: 'Always' },
]

const craftHighlights = [
  {
    icon: <FiCode size={48} />,
    title: 'Clean Code',
    copy: 'Well-structured, maintainable, and scalable solutions.',
  },
  {
    icon: <FiFeather size={48} />,
    title: 'Modern Design',
    copy: 'Contemporary aesthetics with functional elegance.',
  },
  {
    icon: <FiZap size={48} />,
    title: 'Performance',
    copy: 'Fast, responsive, and optimized experiences.',
  },
]

const quickPanels = [
  {
    title: 'About Me',
    copy: 'Learn about my background and philosophy.',
    link: '/about',
    icon: '👤'
  },
  {
    title: 'My Skills',
    copy: 'Technologies and tools I master.',
    link: '/skills',
    icon: '⚙️'
  },
  {
    title: 'Portfolio',
    copy: 'Showcase of projects and case studies.',
    link: '/projects',
    icon: '🎨'
  },
  {
    title: 'Resume',
    copy: 'Download my professional resume.',
    link: '/resume',
    icon: '📄'
  },
]

const LandingPage = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative -mt-10 overflow-hidden px-6 py-24 md:px-12 lg:px-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-1/3 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 grid items-center gap-16 lg:grid-cols-[1.2fr_1fr]">
          <motion.div
            className="space-y-8 text-center lg:text-left"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 rounded-full glass px-4 py-2 w-fit mx-auto lg:mx-0 border border-indigo-500/30">
              <FiStar className="text-indigo-400 animate-bounce" size={16} />
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                BSIT 3-A | Full Stack Developer
              </p>
            </div>

            <h1 className="text-5xl leading-tight sm:text-6xl lg:text-7xl font-bold text-white">
              Building <span className="gradient-text">extraordinary</span> digital experiences
            </h1>

            <p className="text-lg text-slate-400 max-w-xl">
              BSIT 3rd Year student from Cordova Public College. Crafting stunning, high-performance web applications with modern React, thoughtful design, and clean code architecture.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
              <Link
                to="/projects"
                className="rounded-xl bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/50 border-0"
              >
                View My Work
              </Link>

              <Link
                to="/resume"
                className="rounded-xl glass px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 border border-indigo-500/30 hover:border-indigo-500/60"
              >
                Download Resume
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8">
              {statHighlights.map((item) => (
                <motion.div
                  key={item.label}
                  className="rounded-xl glass p-4 text-left hover:shadow-lg hover:shadow-indigo-500/20 transition-all"
                  whileHover={{ y: -4 }}
                >
                  <p className="text-3xl font-bold gradient-text">{item.value}</p>
                  <p className="text-xs uppercase tracking-wider text-slate-400 mt-2">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Profile Card */}
          <motion.div
            className="relative mx-auto w-full max-w-sm lg:mx-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="absolute -inset-8 bg-gradient-to-br from-indigo-500/20 via-transparent to-pink-500/20 rounded-3xl blur-3xl" />

            <motion.div 
              className="relative rounded-3xl glass p-8 border-indigo-500/30"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-900 p-1">
                <img
                  src={profileImg}
                  alt="Jonas"
                  className="h-[380px] w-full rounded-2xl object-cover"
                />
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-pulse" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-green-300">Available for work</p>
                </div>
                <p className="text-xl font-bold text-white">
                  Let's Collaborate
                </p>
                <p className="text-sm text-slate-400">
                  Open to new projects, partnerships, and opportunities.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="px-6 py-20 md:px-12 lg:px-20 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-6 md:grid-cols-3">
            {craftHighlights.map((item, idx) => (
              <motion.div
                key={item.title}
                className="group rounded-2xl glass p-8 hover:shadow-lg hover:shadow-indigo-500/20 transition-all duration-300 border-indigo-500/20 hover:border-indigo-500/50"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="mb-4 text-indigo-400 group-hover:scale-110 group-hover:text-pink-400 transition-all">{item.icon}</div>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm text-slate-400">{item.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 md:px-12 lg:px-20 relative">
        <motion.div
          className="max-w-5xl mx-auto space-y-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center space-y-4">
            <p className="text-xs uppercase tracking-widest text-indigo-400">Explore</p>
            <h2 className="text-4xl font-bold text-white">What I Offer</h2>
            <p className="text-slate-400 text-lg">
              Discover different aspects of my work and expertise.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {quickPanels.map((panel) => (
              <Link
                key={panel.title}
                to={panel.link}
                className="group rounded-2xl glass p-8 text-white hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 flex flex-col justify-between border-indigo-500/20 hover:border-indigo-500/60"
              >
                <div>
                  <div className="text-4xl mb-3">{panel.icon}</div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">{panel.title}</h3>
                  <p className="mt-3 text-sm text-slate-400">{panel.copy}</p>
                </div>

                <span className="mt-6 inline-flex items-center text-sm font-bold text-indigo-300 group-hover:gap-3 gap-2 transition-all">
                  Explore
                  <FiArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  )
}

export default LandingPage
