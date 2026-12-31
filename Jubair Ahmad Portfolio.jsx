import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Code2,
  Mail,
  MapPin,
  Menu,
  X,
  Send,
  Check,
  ExternalLink,
  Layers,
  Terminal,
  Braces,
  Layout,
  Wind,
  Camera
} from 'lucide-react';

/**
 * Color Palette Tokens:
 * Deep Espresso: #291C0E
 * Rich Cocoa:    #6E473B
 * Warm Taupe:    #A78D78
 * Soft Stone:    #BEB5A9
 * Warm Cream:    #E1D4C2
 */

// Brand Social Icon Components (Inline SVGs for exact brand fidelity, zero emojis)
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

// Replace this string with your actual profile image URL when ready
const PROFILE_IMAGE_URL = '';

const SKILLS = [
  {
    name: 'HTML',
    label: 'Structure & Semantics',
    icon: Code2,
  },
  {
    name: 'CSS',
    label: 'Layout & Precision',
    icon: Layout,
  },
  {
    name: 'JavaScript',
    label: 'Logic & Interactivity',
    icon: Braces,
  },
  {
    name: 'React JS',
    label: 'Component Architecture',
    icon: Layers,
  },
  {
    name: 'Tailwind CSS',
    label: 'Utility-First Styling',
    icon: Wind,
  },
];

const PROJECTS = [
  {
    id: 1,
    title: 'Editorial Commerce Interface',
    category: 'React',
    stack: ['React JS', 'Tailwind CSS', 'JavaScript'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    id: 2,
    title: 'Architectural Studio Portfolio',
    category: 'UI/CSS',
    stack: ['HTML', 'CSS', 'Tailwind CSS'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    id: 3,
    title: 'Interactive Task Workspace',
    category: 'JavaScript',
    stack: ['JavaScript', 'HTML', 'CSS'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    id: 4,
    title: 'Minimal Dashboard System',
    category: 'React',
    stack: ['React JS', 'Tailwind CSS'],
    liveUrl: '#',
    codeUrl: '#',
  },
];

const FILTER_CATEGORIES = ['All', 'React', 'JavaScript', 'UI/CSS'];

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: FacebookIcon,
    hoverColor: '#1877F2',
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com',
    icon: TikTokIcon,
    hoverColor: '#FE2C55',
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: InstagramIcon,
    hoverColor: '#E4405F',
  },
  {
    name: 'Telegram',
    href: 'https://t.me',
    icon: TelegramIcon,
    hoverColor: '#26A5E4',
  },
  {
    name: 'GitHub',
    href: 'https://github.com',
    icon: GitHubIcon,
    hoverColor: '#FFFFFF',
  },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredSocial, setHoveredSocial] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Inject luxury serif & sans-serif fonts
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Scroll listener for navbar transition
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setFormSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormSubmitted(false), 4500);
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div
      className="min-h-screen w-full antialiased selection:bg-[#6E473B] selection:text-[#E1D4C2]"
      style={{
        backgroundColor: '#E1D4C2',
        color: '#291C0E',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}
    >
      {/* Smooth scrolling and font helper rules */}
      <style>{`
        html { scroll-behavior: smooth; }
        .font-serif-luxury { font-family: 'Cormorant Garamond', Georgia, serif; }
      `}</style>

      {/* ==================== NAVBAR ==================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          scrolled
            ? 'bg-[#291C0E]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(41,28,14,0.18)] border-b border-[#A78D78]/25 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between">
          {/* Wordmark */}
          <a
            href="#home"
            className={`font-serif-luxury text-2xl sm:text-3xl font-semibold tracking-wide transition-colors duration-300 ease-in-out ${
              scrolled ? 'text-[#E1D4C2] hover:text-[#A78D78]' : 'text-[#291C0E] hover:text-[#6E473B]'
            }`}
          >
            Jubair Ahmad<span className="text-[#6E473B]">.</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`group relative text-xs uppercase tracking-[0.22em] font-medium transition-colors duration-300 ease-in-out ${
                  scrolled
                    ? 'text-[#BEB5A9] hover:text-[#E1D4C2]'
                    : 'text-[#291C0E]/80 hover:text-[#291C0E]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-[1px] w-0 transition-all duration-300 ease-in-out group-hover:w-full ${
                    scrolled ? 'bg-[#A78D78]' : 'bg-[#6E473B]'
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className={`md:hidden p-2 rounded-sm border transition-all duration-300 ease-in-out ${
              scrolled
                ? 'border-[#A78D78]/40 text-[#E1D4C2] hover:bg-[#6E473B]'
                : 'border-[#291C0E]/30 text-[#291C0E] hover:bg-[#291C0E] hover:text-[#E1D4C2]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            mobileMenuOpen ? 'max-h-72 opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="mx-6 p-6 bg-[#291C0E] border border-[#A78D78]/30 flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs uppercase tracking-[0.24em] text-[#E1D4C2] hover:text-[#A78D78] transition-colors duration-300 ease-in-out"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* ==================== HERO SECTION ==================== */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 border-b border-[#A78D78]/40"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 w-full grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Column: Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-[1px] w-10 bg-[#6E473B]" />
              <span className="text-[11px] uppercase tracking-[0.28em] font-medium text-[#6E473B]">
                Frontend Developer
              </span>
            </div>

            <h1 className="font-serif-luxury text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-medium leading-[1.04] tracking-tight text-[#291C0E]">
              Jubair Ahmad
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#291C0E]/75 max-w-xl leading-relaxed font-light">
              Crafting refined, responsive, and high-performance web interfaces with modern frontend precision.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#291C0E] text-[#E1D4C2] text-xs uppercase tracking-[0.2em] font-medium border border-[#291C0E] transition-all duration-300 ease-in-out hover:bg-[#6E473B] hover:border-[#6E473B] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(41,28,14,0.22)]"
              >
                View Projects
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-transparent text-[#291C0E] text-xs uppercase tracking-[0.2em] font-medium border border-[#291C0E]/60 transition-all duration-300 ease-in-out hover:bg-[#291C0E] hover:text-[#E1D4C2] hover:-translate-y-0.5"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Right Column: Dedicated Architectural Profile Photo Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="group relative w-full max-w-[360px] sm:max-w-[400px]">
              {/* Subtle architectural offset border */}
              <div className="absolute -inset-3 border border-[#A78D78] translate-x-2 translate-y-2 transition-transform duration-500 ease-in-out group-hover:translate-x-3 group-hover:translate-y-3" />

              {/* Main Portrait Container */}
              <div className="relative aspect-[4/5] w-full bg-[#BEB5A9]/45 border border-[#A78D78] overflow-hidden flex items-center justify-center transition-all duration-500 ease-in-out group-hover:border-[#6E473B]">
                {PROFILE_IMAGE_URL ? (
                  <img
                    src={PROFILE_IMAGE_URL}
                    alt="Jubair Ahmad"
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center px-8 transition-transform duration-500 ease-in-out group-hover:scale-[1.03]">
                    <div className="w-16 h-16 rounded-full border border-[#6E473B]/50 flex items-center justify-center mb-5 text-[#6E473B] transition-colors duration-300 ease-in-out group-hover:bg-[#291C0E] group-hover:text-[#E1D4C2] group-hover:border-[#291C0E]">
                      <Camera className="w-7 h-7 stroke-[1.5]" />
                    </div>
                    <span className="font-serif-luxury text-2xl text-[#291C0E] tracking-wide">
                      Portrait Frame
                    </span>
                    <span className="mt-2 text-[11px] uppercase tracking-[0.22em] text-[#6E473B]">
                      Replace Image URL
                    </span>
                  </div>
                )}

                {/* Minimal Corner Ticks */}
                <span className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#291C0E]/40" />
                <span className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#291C0E]/40" />
                <span className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#291C0E]/40" />
                <span className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#291C0E]/40" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SKILLS SECTION ==================== */}
      <section id="skills" className="py-24 sm:py-32 border-b border-[#A78D78]/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#6E473B] font-medium block mb-3">
                Expertise
              </span>
              <h2 className="font-serif-luxury text-4xl sm:text-5xl font-medium text-[#291C0E]">
                Core Skills
              </h2>
            </div>
            <div className="h-[1px] flex-1 max-w-xs bg-[#A78D78]/50 hidden md:block mb-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {SKILLS.map((skill) => {
              const IconComponent = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="group p-8 bg-[#BEB5A9]/25 border border-[#A78D78]/60 flex flex-col justify-between min-h-[190px] transition-all duration-400 ease-in-out hover:bg-[#291C0E] hover:border-[#291C0E] hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(41,28,14,0.16)]"
                >
                  <div className="w-11 h-11 border border-[#A78D78] flex items-center justify-center text-[#6E473B] transition-all duration-400 ease-in-out group-hover:border-[#6E473B] group-hover:bg-[#6E473B] group-hover:text-[#E1D4C2]">
                    <IconComponent className="w-5 h-5 stroke-[1.6]" />
                  </div>

                  <div className="mt-8">
                    <h3 className="font-serif-luxury text-2xl font-medium text-[#291C0E] transition-colors duration-300 ease-in-out group-hover:text-[#E1D4C2]">
                      {skill.name}
                    </h3>
                    <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-[#6E473B] transition-colors duration-300 ease-in-out group-hover:text-[#BEB5A9]">
                      {skill.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== PROJECTS SECTION ==================== */}
      <section id="projects" className="py-24 sm:py-32 border-b border-[#A78D78]/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#6E473B] font-medium block mb-3">
                Portfolio
              </span>
              <h2 className="font-serif-luxury text-4xl sm:text-5xl font-medium text-[#291C0E]">
                Selected Projects
              </h2>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {FILTER_CATEGORIES.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] border transition-all duration-300 ease-in-out ${
                      isActive
                        ? 'bg-[#291C0E] text-[#E1D4C2] border-[#291C0E]'
                        : 'bg-transparent text-[#291C0E]/80 border-[#A78D78] hover:border-[#291C0E] hover:text-[#291C0E]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group bg-[#BEB5A9]/20 border border-[#A78D78]/60 p-8 sm:p-10 flex flex-col justify-between transition-all duration-500 ease-in-out hover:border-[#6E473B] hover:bg-[#BEB5A9]/35 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(41,28,14,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-8">
                    <span className="text-[11px] uppercase tracking-[0.24em] text-[#6E473B] font-medium">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-3">
                      <a
                        href={project.codeUrl}
                        aria-label="View Code"
                        className="p-2.5 border border-[#A78D78] text-[#291C0E] transition-all duration-300 ease-in-out hover:bg-[#291C0E] hover:text-[#E1D4C2] hover:border-[#291C0E]"
                      >
                        <Terminal className="w-4 h-4" />
                      </a>
                      <a
                        href={project.liveUrl}
                        aria-label="View Live Project"
                        className="p-2.5 border border-[#A78D78] text-[#291C0E] transition-all duration-300 ease-in-out hover:bg-[#6E473B] hover:text-[#E1D4C2] hover:border-[#6E473B]"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <h3 className="font-serif-luxury text-3xl font-medium text-[#291C0E] transition-colors duration-300 ease-in-out group-hover:text-[#6E473B]">
                    {project.title}
                  </h3>
                </div>

                <div className="mt-10 pt-6 border-t border-[#A78D78]/40 flex flex-wrap gap-2.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 text-[11px] uppercase tracking-[0.15em] bg-[#E1D4C2] border border-[#A78D78]/60 text-[#291C0E] transition-colors duration-300 ease-in-out group-hover:border-[#6E473B]/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CONTACT SECTION ==================== */}
      <section id="contact" className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            {/* Left Info */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#6E473B] font-medium block mb-3">
                  Inquiries
                </span>
                <h2 className="font-serif-luxury text-4xl sm:text-5xl font-medium text-[#291C0E]">
                  Contact
                </h2>
                <p className="mt-5 text-sm sm:text-base text-[#291C0E]/75 leading-relaxed max-w-sm">
                  Available for frontend development projects and collaborations.
                </p>
              </div>

              <div className="mt-10 space-y-5">
                <a
                  href="mailto:hello@jubairahmad.com"
                  className="group flex items-center gap-4 text-[#291C0E] transition-colors duration-300 ease-in-out hover:text-[#6E473B]"
                >
                  <span className="w-11 h-11 border border-[#A78D78] flex items-center justify-center transition-all duration-300 ease-in-out group-hover:bg-[#291C0E] group-hover:text-[#E1D4C2] group-hover:border-[#291C0E]">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span className="text-sm tracking-wide">hello@jubairahmad.com</span>
                </a>

                <div className="flex items-center gap-4 text-[#291C0E]">
                  <span className="w-11 h-11 border border-[#A78D78] flex items-center justify-center text-[#6E473B]">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <span className="text-sm tracking-wide">Bangladesh</span>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleFormSubmit}
                className="bg-[#BEB5A9]/25 border border-[#A78D78]/60 p-8 sm:p-10 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#6E473B] mb-2.5"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full px-4 py-3.5 bg-[#E1D4C2]/70 border border-[#A78D78] text-[#291C0E] placeholder:text-[#291C0E]/40 text-sm focus:outline-none focus:border-[#291C0E] transition-colors duration-300 ease-in-out"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#6E473B] mb-2.5"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3.5 bg-[#E1D4C2]/70 border border-[#A78D78] text-[#291C0E] placeholder:text-[#291C0E]/40 text-sm focus:outline-none focus:border-[#291C0E] transition-colors duration-300 ease-in-out"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#6E473B] mb-2.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message..."
                    className="w-full px-4 py-3.5 bg-[#E1D4C2]/70 border border-[#A78D78] text-[#291C0E] placeholder:text-[#291C0E]/40 text-sm resize-none focus:outline-none focus:border-[#291C0E] transition-colors duration-300 ease-in-out"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-3 px-8 py-4 bg-[#291C0E] text-[#E1D4C2] text-xs uppercase tracking-[0.22em] font-medium border border-[#291C0E] transition-all duration-300 ease-in-out hover:bg-[#6E473B] hover:border-[#6E473B] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(41,28,14,0.2)]"
                  >
                    Send Message
                    <Send className="w-4 h-4 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  {formSubmitted && (
                    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#6E473B] font-medium">
                      <Check className="w-4 h-4" />
                      Message Sent
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-[#291C0E] text-[#E1D4C2] border-t border-[#A78D78]/25">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Wordmark & Copyright */}
            <div className="flex flex-col items-center md:items-start gap-2">
              <span className="font-serif-luxury text-2xl sm:text-3xl font-medium tracking-wide text-[#E1D4C2]">
                Jubair Ahmad<span className="text-[#A78D78]">.</span>
              </span>
              <p className="text-xs tracking-[0.14em] text-[#BEB5A9]/80">
                &copy; 2026 Jubair Ahmad
              </p>
            </div>

            {/* Exact 5 Social Media Icons with Smooth Brand Color Hover */}
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map((social) => {
                const SocialIcon = social.icon;
                const isHovered = hoveredSocial === social.name;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    onMouseEnter={() => setHoveredSocial(social.name)}
                    onMouseLeave={() => setHoveredSocial(null)}
                    style={{
                      color: isHovered ? social.hoverColor : '#BEB5A9',
                      borderColor: isHovered ? social.hoverColor : 'rgba(167, 141, 120, 0.35)',
                      transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
                    }}
                    className="w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 ease-in-out"
                  >
                    <SocialIcon />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}