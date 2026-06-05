import { BrowserRouter } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Catalog', href: '#catalog' },
  { label: 'Features', href: '#features' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Deployment', href: '#deployment' },
  { label: 'Contact', href: '#contact' },
];

const trustIndicators = [
  'React + TypeScript',
  'Client-Side Routing',
  'Optimized Assets',
  'Responsive Design',
  'Cloud Deployment',
  'Production Ready',
];

const highlights = [
  {
    title: 'Modular Frontend Architecture',
    points: ['Reusable components', 'Scalable folder structure', 'Maintainable codebase'],
  },
  {
    title: 'Client-Side Routing',
    points: ['React Router', 'Dynamic navigation', 'Seamless transitions'],
  },
  {
    title: 'Performance Optimization',
    points: ['Lazy loading', 'Asset optimization', 'Fast loading experience'],
  },
  {
    title: 'Deployment Ready',
    points: ['Vercel', 'Netlify', 'Render', 'Public production URL'],
  },
];

function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="glass-nav">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
          <div className="flex h-[72px] items-center justify-between gap-8">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="font-display text-[28px] sm:text-3xl tracking-tight text-white">
                Catalyst Commerce™
              </div>
            </a>

            {/* Center Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-[hsl(var(--muted-foreground))] hover:text-white transition-colors duration-300 font-medium"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="flex items-center gap-3">
              <a
                href="#demo"
                className="liquid-glass rounded-full px-6 py-2.5 text-sm font-medium text-white hover:text-white"
              >
                View Live Demo
              </a>
              {/* Mobile menu button */}
              <button className="lg:hidden liquid-glass rounded-full p-2.5 text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 12h16M4 6h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-32 pb-40 overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2400&auto=format&fit=crop"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
            type="video/mp4"
          />
        </video>
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#001621]/70" />
        <div className="absolute inset-0 video-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#001621]/40 via-transparent to-[#001621]" />
      </div>

      {/* Content */}
      <motion.div style={{ y, opacity }} className="relative z-10 w-full max-w-7xl mx-auto">
        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-0.02em] max-w-7xl mx-auto font-normal text-white animate-fade-rise">
          Building{' '}
          <em className="not-italic text-[hsl(var(--muted-foreground))]">
            scalable digital experiences
          </em>{' '}
          for the modern web.
        </h1>

        {/* Subtext */}
        <p className="text-[hsl(var(--muted-foreground))] text-base sm:text-lg max-w-3xl mx-auto mt-8 leading-relaxed animate-fade-rise-delay">
          This full-stack capstone project demonstrates modular frontend architecture, client-side routing, optimized performance, responsive design, and cloud deployment. Built with React, TypeScript, Tailwind CSS, and modern deployment workflows.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 animate-fade-rise-delay-2">
          <a
            href="#project"
            className="liquid-glass rounded-full px-14 py-5 text-base font-medium text-white group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore Project
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 16 16" fill="none">
                <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </a>
          <a
            href="#architecture"
            className="liquid-glass rounded-full px-10 py-5 text-base font-medium text-white/90 hover:text-white border border-white/10"
          >
            View Architecture
          </a>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-[hsl(var(--muted-foreground))]"
        >
          {trustIndicators.map((item, i) => (
            <div key={item} className="flex items-center gap-2">
              <span className="text-white/60">✓</span>
              <span>{item}</span>
              {i < trustIndicators.length - 1 && (
                <span className="hidden sm:inline-block ml-6 w-px h-4 bg-white/10" />
              )}
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-xs uppercase tracking-widest text-white/40">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
}

function Highlights() {
  return (
    <section id="features" className="relative z-10 px-6 pb-32">
      <div className="mx-auto max-w-[1400px]">
        {/* Section header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 liquid-glass rounded-full px-4 py-1.5 text-xs uppercase tracking-wider text-white/70 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
            Project Highlights
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight text-white">
            Production-grade architecture,
            <br />
            <span className="text-[hsl(var(--muted-foreground))]">crafted for scale.</span>
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {highlights.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <div className="liquid-glass rounded-[24px] p-8 lg:p-10 h-full">
                {/* Number */}
                <div className="flex items-start justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl liquid-glass flex items-center justify-center">
                    <span className="font-display text-2xl text-white">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/20 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white/60 group-hover:text-white transition-colors">
                      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display text-2xl lg:text-[28px] leading-tight text-white mb-4">
                  {card.title}
                </h3>

                {/* Points */}
                <ul className="space-y-2.5">
                  {card.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-[hsl(var(--muted-foreground))] text-[15px] leading-relaxed">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-white/40 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 rounded-[24px] bg-gradient-to-r from-white/[0.03] to-transparent" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 flex flex-col sm:flex-row items-center justify-between gap-8 p-8 lg:p-10 liquid-glass rounded-[24px]"
        >
          <div>
            <h4 className="font-display text-2xl text-white mb-2">Ready to explore the codebase?</h4>
            <p className="text-[hsl(var(--muted-foreground))] max-w-xl">
              Dive into the full-stack implementation with TypeScript safety, component-driven development, and production deployment pipelines.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a href="#demo" className="liquid-glass rounded-full px-6 py-3 text-sm font-medium text-white whitespace-nowrap">
              View Live Demo
            </a>
            <a href="#github" className="rounded-full px-6 py-3 text-sm font-medium text-white/70 hover:text-white border border-white/10 hover:border-white/20 transition-colors whitespace-nowrap">
              GitHub Repo
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <span className="font-display text-xl text-white">Catalyst Commerce™</span>
            <span className="hidden md:block w-px h-6 bg-white/10" />
            <span className="text-sm text-[hsl(var(--muted-foreground))]">Web Development Capstone Project • 2026</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-[hsl(var(--muted-foreground))]">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#001621] text-white antialiased selection:bg-white/20">
        <Navbar />
        <main>
          <Hero />
          <Highlights />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
