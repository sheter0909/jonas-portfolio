import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Zap } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { FaFacebookF, FaGithub, FaTiktok } from "react-icons/fa";

const navMenu = [
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/fcfs", label: "CPU Scheduling" },
  { href: "/resume", label: "Resume" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location.pathname === "/";

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "border-b border-indigo-500/20 glass shadow-2xl shadow-indigo-500/10 backdrop-blur-xl" 
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between py-4 px-6 lg:px-8">
        {/* Logo with Icon */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <Link
            to="/"
            className={`inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-lg font-bold tracking-tighter transition-all duration-300 ${
              isHome
                ? "gradient-text bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-500 shadow-lg shadow-indigo-500/30 glass px-6 py-3 group"
                : "text-white hover:text-indigo-300"
            }`}
          >
            <span className={`text-xl ${isHome ? "animate-spin group-hover:animate-pulse" : ""}`}>⚡</span>
            Jonas
          </Link>
        </div>

        {/* Center - Navigation with Badges */}
        <nav
          className="hidden flex-1 justify-center gap-0.5 text-sm font-medium tracking-wide text-slate-400 lg:flex items-center"
        >
          {navMenu.map((link, idx) => {
            const active = location.pathname === link.href;
            return (
              <div key={link.href} className="flex items-center">
                <Link
                  to={link.href}
                  className={`group relative px-4 py-3 rounded-xl transition-all duration-300 ${
                    active
                      ? "text-indigo-300 glass border border-indigo-500/30"
                      : "text-slate-400 hover:text-white hover:glass hover:border hover:border-indigo-500/20"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-500 rounded-full" />
                  )}
                </Link>
                {idx < navMenu.length - 1 && <span className="text-slate-600 mx-1">•</span>}
              </div>
            );
          })}
        </nav>

        {/* Right - CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            onClick={() => setSheetOpen(true)}
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/50 border-0"
          >
            <Zap size={16} className="group-hover:rotate-12 transition-transform" />
            Get In Touch
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-xl glass p-2.5 text-white transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 border border-indigo-500/20"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-indigo-500/10 glass backdrop-blur-xl px-6 py-6 md:hidden">
          <div className="space-y-2 mb-6">
            {navMenu.map((link) => {
              const active = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                    active
                      ? "border border-indigo-500 bg-indigo-500/15 text-indigo-300"
                      : "border border-indigo-500/20 text-slate-400 hover:border-indigo-500/50 hover:text-white hover:bg-indigo-500/10"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="text-lg">→</span>
                  {link.label}
                </Link>
              );
            })}
          </div>

          <Button
            onClick={() => {
              setSheetOpen(true);
              setIsOpen(false);
            }}
            className="w-full rounded-xl bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-500 py-3 text-sm font-bold text-white border-0 shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-2"
          >
            <Zap size={16} />
            Get In Touch
          </Button>
        </div>
      )}

      {/* Contact Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent
          side="right"
          className="border-l border-indigo-500/20 glass text-white backdrop-blur-xl overflow-y-auto"
        >
          <SheetHeader>
            <SheetTitle className="mt-8 text-3xl text-white flex items-center gap-2">
              <Zap className="text-indigo-400" size={28} />
              Let's Connect
            </SheetTitle>
          </SheetHeader>
          
          <div className="px-2 pb-10 pt-6 text-sm text-slate-400 space-y-8">
            <p className="text-base text-slate-300 leading-relaxed">
              I'm always excited about new projects and opportunities. Let's build something amazing together!
            </p>
            
            {/* Contact Info Cards - Redesigned */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-4">Quick Contact</h3>
              
              <a
                href="mailto:jonassalapi1@gmail.com"
                className="flex items-start gap-4 rounded-2xl glass p-5 border border-indigo-500/20 hover:border-indigo-500/60 hover:shadow-lg hover:shadow-indigo-500/20 transition-all group"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400 group-hover:bg-indigo-500/40 group-hover:scale-110 transition-all flex-shrink-0 font-bold text-xl">
                  @
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-xs uppercase tracking-wider text-indigo-300 font-bold">Email</p>
                  <p className="text-white mt-2 text-sm font-medium">jonassalapi1@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+639151500508"
                className="flex items-start gap-4 rounded-2xl glass p-5 border border-pink-500/20 hover:border-pink-500/60 hover:shadow-lg hover:shadow-pink-500/20 transition-all group"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-pink-500/20 text-pink-400 group-hover:bg-pink-500/40 group-hover:scale-110 transition-all flex-shrink-0 font-bold text-xl">
                  ☎
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-xs uppercase tracking-wider text-pink-300 font-bold">Phone</p>
                  <p className="text-white mt-2 text-sm font-medium">+63 915 150 0508</p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl glass p-5 border border-amber-500/20 hover:border-amber-500/60 transition-all group">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 group-hover:bg-amber-500/40 group-hover:scale-110 transition-all flex-shrink-0 font-bold text-xl">
                  📍
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-xs uppercase tracking-wider text-amber-300 font-bold">Location</p>
                  <p className="text-white mt-2 text-sm font-medium">Cordova, Cebu, Philippines</p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

            {/* Social Links - Redesigned */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-pink-400 mb-4">Follow My Journey</h3>
              <div className="grid grid-cols-3 gap-3">
                <a
                  href="https://www.facebook.com/jonas.salapi.2024/photos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl glass p-4 border border-indigo-500/20 text-indigo-400 hover:border-indigo-500/60 hover:bg-indigo-500/10 transition-all hover:scale-110 group"
                  title="Facebook"
                >
                  <FaFacebookF size={20} className="group-hover:rotate-12 transition-transform" />
                  <span className="text-xs font-semibold">FB</span>
                </a>
                <a
                  href="https://github.com/sheter0909"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl glass p-4 border border-slate-500/20 text-slate-300 hover:border-slate-500/60 hover:bg-slate-500/10 transition-all hover:scale-110 group"
                  title="GitHub"
                >
                  <FaGithub size={20} className="group-hover:rotate-12 transition-transform" />
                  <span className="text-xs font-semibold">Code</span>
                </a>
                <a
                  href="https://www.tiktok.com/@nash82864?_r=1&_t=ZS-91mDxezBUmt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl glass p-4 border border-pink-500/20 text-pink-400 hover:border-pink-500/60 hover:bg-pink-500/10 transition-all hover:scale-110 group"
                  title="TikTok"
                >
                  <FaTiktok size={20} className="group-hover:rotate-12 transition-transform" />
                  <span className="text-xs font-semibold">TikTok</span>
                </a>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <a
                href="mailto:jonassalapi1@gmail.com"
                className="block rounded-xl bg-gradient-to-r from-indigo-500 via-pink-500 to-amber-500 px-6 py-4 text-center text-sm font-bold text-white shadow-lg shadow-indigo-500/30 hover:shadow-lg hover:shadow-indigo-500/60 transition-all hover:scale-105"
              >
                📧 Send Me an Email
              </a>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
};

export default Header;
