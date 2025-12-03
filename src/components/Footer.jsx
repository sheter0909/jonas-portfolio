import React from 'react'
import { Link } from 'react-router-dom'
import { FaGithub, FaEnvelope, FaLinkedin } from 'react-icons/fa'
import { MdPhone, MdLocationOn } from 'react-icons/md'

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/skills', label: 'Skills' },
  { href: '/projects', label: 'Projects' },
  { href: '/fcfs', label: 'Scheduling' },
  { href: '/resume', label: 'Resume' },
]

const contactDetails = [
  { icon: <FaEnvelope />, value: 'jonassalapi1@gmail.com' },
  { icon: <MdPhone />, value: '+63 915 150 0508' },
  { icon: <MdLocationOn />, value: 'Cordova, Cebu, Philippines' },
]

const Footer = () => {
  return (
    <footer className="px-6 py-16 text-white">
      <div className="mx-auto grid max-w-6xl gap-12 rounded-2xl glass p-12 border-indigo-500/20">
        {/* Brand Section */}
        <div className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-indigo-300 font-semibold">
              Jonas Salapi
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Web Developer
            </h2>
          </div>
          
          <p className="text-slate-400 max-w-md">
            Crafting beautiful, high-performance web experiences with modern technologies and thoughtful design.
          </p>
          
          {/* Social Links */}
          <div className="flex gap-3 pt-2">
            <a
              href="https://github.com/sheter0909"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-lg glass text-indigo-400 transition-all duration-300 hover:text-pink-400 hover:shadow-lg hover:shadow-indigo-500/20 hover:scale-110 border border-indigo-500/30 hover:border-indigo-500/60"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="mailto:jonassalapi1@gmail.com"
              className="flex h-12 w-12 items-center justify-center rounded-lg glass text-amber-400 transition-all duration-300 hover:text-pink-400 hover:shadow-lg hover:shadow-amber-500/20 hover:scale-110 border border-indigo-500/30 hover:border-indigo-500/60"
            >
              <FaEnvelope size={20} />
            </a>
            <a
              href="#"
              className="flex h-12 w-12 items-center justify-center rounded-lg glass text-sky-400 transition-all duration-300 hover:text-pink-400 hover:shadow-lg hover:shadow-sky-500/20 hover:scale-110 border border-indigo-500/30 hover:border-indigo-500/60"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>

        {/* Links and Contact Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Navigation Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">
              Explore
            </h3>
            <div className="space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block text-slate-400 hover:text-indigo-300 transition-all duration-300 hover:translate-x-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">
              Get In Touch
            </h3>
            <div className="space-y-3">
              {contactDetails.map((item) => (
                <div key={item.value} className="flex items-start gap-3 text-slate-400 hover:text-indigo-300 transition-colors">
                  <span className="text-indigo-400 mt-0.5 flex-shrink-0">{item.icon}</span>
                  <span className="text-sm">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-2 border-t border-indigo-500/20 pt-6 text-sm text-slate-400">
        <p>© {new Date().getFullYear()} Jonas Salapi. All rights reserved.</p>
        <p>Designed and built with React, Tailwind CSS, and Framer Motion.</p>
      </div>
    </footer>

  )
}

export default Footer
