import React, { useEffect, useState, useRef } from 'react';

function App() {
  const stackContainerRef = useRef<HTMLDivElement>(null);
  const scrollbarThumbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simple Reveal Script - trigger immediately for elements already in view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    // Observe all reveal elements
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => {
      observer.observe(el);
      // Also check if element is already in viewport on load
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('active');
      }
    });

    // Hacker scrollbar tracking
    const updateScrollbar = () => {
      const container = stackContainerRef.current;
      const thumb = scrollbarThumbRef.current;
      if (container && thumb) {
        const scrollLeft = container.scrollLeft;
        const scrollWidth = container.scrollWidth;
        const clientWidth = container.clientWidth;
        const scrollable = scrollWidth > clientWidth;
        
        if (scrollable) {
          const thumbWidth = (clientWidth / scrollWidth) * 100;
          const thumbPosition = (scrollLeft / (scrollWidth - clientWidth)) * (100 - thumbWidth);
          thumb.style.width = `${thumbWidth}%`;
          thumb.style.transform = `translateX(${thumbPosition}%)`;
        } else {
          thumb.style.width = '100%';
          thumb.style.transform = 'translateX(0)';
        }
      }
    };

    const container = stackContainerRef.current;
    if (container) {
      container.addEventListener('scroll', updateScrollbar);
      updateScrollbar(); // Initial update
    }

    return () => {
      revealElements.forEach(el => observer.unobserve(el));
      if (container) {
        container.removeEventListener('scroll', updateScrollbar);
      }
    };
  }, []);

  const toggleMobileMenu = () => {
    const menu = document.getElementById('mobile-menu');
    if (menu) {
      menu.classList.toggle('hidden');
    }
  };

  return (
    <div className="min-h-screen bg-bg text-ink antialiased selection:bg-black selection:text-white scroll-smooth relative">
      {/* Top horizontal thin line */}
      <div className="fixed top-4 left-4 right-4 h-[1px] bg-[#E5E5E5] z-[60]"></div>
      
      {/* Left vertical thin line */}
      <div className="fixed left-4 top-4 bottom-0 w-[1px] bg-[#E5E5E5] z-[60]"></div>
      
      {/* Right vertical thin line */}
      <div className="fixed right-4 top-4 bottom-0 w-[1px] bg-[#E5E5E5] z-[60]"></div>
      
      {/* Top Nav */}
      <nav className="fixed top-4 left-4 right-4 z-50 bg-bg/90 backdrop-blur border-b border-border h-16 flex items-center justify-between px-6 lg:px-12 font-display">
        {/* Logo Area */}
        <div className="flex items-center">
          <span className="text-2xl font-medium text-ink">Pelpa Labs</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-ink">
          <a href="#team" className="hover:text-sub transition">Our Team</a>
          <a href="#join" className="hover:text-sub transition">Join Us</a>
          <a href="#about" className="bg-black text-white px-5 py-2 text-sm font-medium hover:bg-gray-800 transition">Get in touch</a>
        </div>

        {/* Mobile Menu Toggle */}
        <button onClick={toggleMobileMenu} className="md:hidden p-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18"/>
          </svg>
        </button>
      </nav>
      
      {/* Striped Bar under Nav - extends close to screen edges */}
      <div className="fixed top-20 left-4 right-4 h-4 bg-striped z-40"></div>
      
      {/* Bottom horizontal thin line - under striped bar */}
      <div className="fixed top-24 left-4 right-4 h-[1px] bg-[#E5E5E5] z-[60]"></div>
      
      {/* Mobile Menu Dropdown */}
      <div id="mobile-menu" className="hidden absolute top-16 left-0 w-full bg-bg border-b border-border p-6 md:hidden flex-col gap-4 shadow-lg z-40">
        <a href="#team" className="text-lg font-medium block py-2">Our Team</a>
        <a href="#join" className="text-lg font-medium block py-2">Join Us</a>
        <a href="#about" className="bg-black text-white px-5 py-2 text-sm font-medium inline-block w-fit">Get in touch</a>
      </div>

      {/* Side Borders - start from top horizontal line */}
      <div className="fixed left-4 top-4 bottom-0 w-px border-r border-border z-30"></div>
      <div className="fixed right-4 top-4 bottom-0 w-px border-l border-border z-30"></div>
      
      
      {/* Main Container */}
      <main className="pt-24 max-w-[1200px] mx-auto px-12 pb-32">
        {/* Hero Section */}
        <div className="text-center pt-32 pb-20">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] mb-6 text-ink font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>
            <span className="relative inline-block font-mono tracking-wider">
              <span className="relative z-10 text-7xl md:text-8xl lg:text-9xl">Pelpa Labs</span>
              {/* Smaller redaction bars */}
              <span className="absolute inset-0 flex items-center gap-1.5" style={{top: '30%', height: '40%', zIndex: 20}}>
                <span className="bg-black h-full flex-1"></span>
                <span className="bg-black h-full flex-1"></span>
                <span className="bg-black h-full flex-1"></span>
                <span className="bg-black h-full flex-1"></span>
                <span className="bg-black h-full flex-1"></span>
                <span className="bg-black h-full flex-1"></span>
                <span className="bg-black h-full flex-1"></span>
                <span className="bg-black h-full flex-1"></span>
              </span>
            </span>
            {' '}A small lab for agentic systems and quiet operator tools.
          </h1>
          <p className="text-lg text-sub max-w-xl mx-auto leading-relaxed mb-8 font-normal" style={{fontWeight: 400, color: '#666666', letterSpacing: '0.01em'}}>
            I build small tools that turn chaotic feeds, content, and tasks into quiet, reliable workflows. Most of them start as late-night vibe-coding sessions with <span className="inline-flex items-center gap-1"><img src="https://unpkg.com/@lobehub/icons-static-svg@latest/icons/claude.svg" alt="Claude" className="inline-block" style={{width: '14px', height: '14px', verticalAlign: 'middle'}} /> Code</span> and end up as systems I rely on every day.
          </p>
          <div className="flex justify-center gap-3 mb-12">
            <a href="#builds" className="bg-black text-white px-5 py-2 text-sm font-medium hover:bg-gray-800 transition">View builds</a>
            <button className="border border-border bg-white px-5 py-2 text-sm font-medium flex items-center gap-2 hover:border-gray-400 transition">
              Get in touch 
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M17 7H7M17 7V17"/>
              </svg>
            </button>
          </div>
          
          {/* Image */}
          <div className="mt-8 -mx-12 md:-mx-12">
            <img 
              src="/vibe-coding.jpeg" 
              alt="Vibe coding" 
              className="w-full shadow-lg"
              style={{
                clipPath: 'polygon(0 15%, 100% 0%, 100% 100%, 0% 100%)',
                objectFit: 'cover'
              }}
            />
          </div>
        </div>

        {/* Hero Image / Dashboard Card Overlay */}
        <div className="relative w-full h-[500px] md:h-[600px] mb-32">
          {/* Background Image Layer (Abstract Landscape) */}
          <div className="absolute inset-0 rounded-xl overflow-hidden border border-border">
            <div className="w-full h-full bg-gradient-to-b from-gray-50 to-gray-100 relative">
              {/* Grid overlay */}
              <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(#ccc 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.3}}></div>
              {/* Soft abstract shape */}
              <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-white via-white/50 to-transparent"></div>
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"></div>
              <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-pink-100/20 rounded-full blur-3xl"></div>
            </div>
          </div>

          {/* Floating Dashboard Card */}
          <div className="absolute bottom-12 left-4 right-4 md:left-12 md:right-12 bg-white rounded-lg shadow-float border border-border p-6 md:p-8 corner-brackets">
            {/* Window Controls */}
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-gray-200"></div>
              <div className="w-3 h-3 rounded-full bg-gray-200"></div>
              <div className="w-3 h-3 rounded-full bg-gray-200"></div>
            </div>

            <div className="mb-6">
              <span className="text-xs text-sub uppercase tracking-widest">Dashboard</span>
              <h3 className="text-2xl mt-1 font-light font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>Project Overview</h3>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Metric 1 */}
              <div className="border border-border p-4 rounded-sm relative">
                <div className="flex justify-between items-start mb-8">
                  <div className="text-xs text-sub flex items-center gap-2">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                    Active Agents
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold">5</span>
                  <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded border border-green-200">+2 deployed</span>
                </div>
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-black"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-black"></div>
              </div>

              {/* Metric 2 */}
              <div className="border border-border p-4 rounded-sm relative">
                <div className="flex justify-between items-start mb-8">
                  <div className="text-xs text-sub flex items-center gap-2">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
                    Requests
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold">12k</span>
                  <span className="text-[10px] bg-cyan-100 text-cyan-700 px-1.5 py-0.5 rounded border border-cyan-200">In production</span>
                </div>
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-black"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-black"></div>
              </div>

              {/* Metric 3 */}
              <div className="border border-border p-4 rounded-sm relative">
                <div className="flex justify-between items-start mb-8">
                  <div className="text-xs text-sub flex items-center gap-2">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                    Inference Speed
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold">34ms</span>
                  <span className="text-[10px] bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded border border-gray-200">Avg response</span>
                </div>
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-black"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-black"></div>
              </div>
            </div>

            {/* List Status */}
            <div className="border-t border-border pt-6">
              <div className="text-xs text-sub mb-4 ml-1">System Status</div>
              <div className="space-y-3">
                <div className="flex items-center justify-between group cursor-default">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-black transition">
                      <div className="w-2 h-2 bg-black rounded-full opacity-0 group-hover:opacity-100 transition"></div>
                    </div>
                    <span className="text-sm font-medium">X-Lochagos Pipeline</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-sub">
                    Operational <span className="text-gray-300">→</span>
                  </div>
                </div>
                <div className="flex items-center justify-between group cursor-default">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-black transition">
                      <div className="w-2 h-2 bg-black rounded-full opacity-0 group-hover:opacity-100 transition"></div>
                    </div>
                    <span className="text-sm font-medium">AI Secretary Sync</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-sub">
                    Operational <span className="text-gray-300">→</span>
                  </div>
                </div>
                <div className="flex items-center justify-between group cursor-default">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-black transition">
                      <div className="w-2 h-2 bg-black rounded-full opacity-0 group-hover:opacity-100 transition"></div>
                    </div>
                    <span className="text-sm font-medium">Clip & Chapter Engine</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-sub">
                    Operational <span className="text-gray-300">→</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Striped Divider */}
        <div className="h-4 bg-striped mb-12" style={{width: 'calc(100vw - 2rem)', marginLeft: 'calc(-50vw + 50% + 1rem)', marginRight: 'calc(-50vw + 50% + 1rem)'}}></div>

        {/* Logos Section */}
        <div className="border border-border md:border-x-0 md:border-b-0 mb-24">
          <div className="grid grid-cols-2 md:grid-cols-5">
            <div className="h-24 border-r border-b border-border flex items-center justify-center grayscale opacity-60 hover:opacity-100 transition font-bold">FOUNDERS</div>
            <div className="h-24 border-r border-b border-border flex items-center justify-center grayscale opacity-60 hover:opacity-100 transition font-bold">TRADERS</div>
            <div className="h-24 border-r border-b border-border flex items-center justify-center grayscale opacity-60 hover:opacity-100 transition font-bold">CREATORS</div>
            <div className="h-24 border-r border-b border-border flex items-center justify-center grayscale opacity-60 hover:opacity-100 transition font-bold">OPS TEAMS</div>
            <div className="h-24 border-b border-border flex items-center justify-center grayscale opacity-60 hover:opacity-100 transition font-bold">HACKERS</div>
          </div>
        </div>

        {/* "Why We Exist" Section */}
        <div className="grid md:grid-cols-2 gap-16 mb-32 border border-border p-8 md:p-12 relative reveal">
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-black"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-black"></div>

          {/* Left: Content */}
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-light mb-8 leading-tight lowercase font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>Why we exist</h2>
            
            {/* Handwritten Note */}
            <div className="absolute top-0 right-0 md:-right-10 transform rotate-[-5deg]">
              <p className="text-xl text-gray-600 italic">Because you <br/>probably asked... <br/>so uh...</p>
            </div>

            <div className="space-y-6 text-sub text-lg max-w-md">
              <p>Most tools scream. We build the ones that shut up and work.</p>
              <p>
                In 2025/2026, if your website and your product aren't brutally minimal and stupidly clear, people assume your whole company is confused. 
                <span className="text-ink font-medium"> Pelpa Labs exists to build small agentic systems that can explain their value in two seconds and prove it in production.</span>
              </p>
            </div>

            <button className="mt-8 border border-border px-6 py-3 text-sm font-medium flex items-center gap-2 hover:bg-gray-50 transition">
              Get in touch
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
            </button>
          </div>

          {/* Right: Isometric Diagram */}
          <div className="flex items-center justify-center py-12 perspective-1000 iso-container">
            <div className="relative w-64 h-80 transform-style-3d">
              {/* Layer 3 (Bottom) */}
              <div className="iso-card absolute bottom-0 w-full bg-white border border-border p-4 shadow-lg rounded z-10 h-32 flex flex-col justify-between">
                <div className="flex justify-between items-center border-b border-dashed border-gray-200 pb-2">
                  <span className="text-[10px] uppercase">Output Layer</span>
                  <span className="text-[10px] text-gray-400">...</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="16" height="16" className="text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 17l6-6-6-6"/><path d="M12 19h8"/></svg>
                  <div className="text-xs font-bold">Dashboards & Callbooks</div>
                </div>
                <div className="text-[10px] text-sub bg-blue-50 p-1 rounded border border-blue-100 text-center">End-to-end latency: 34ms</div>
              </div>

              {/* Layer 2 (Middle) */}
              <div className="iso-card absolute bottom-16 w-full bg-white border border-border p-4 shadow-lg rounded z-20 h-32 flex flex-col justify-between">
                <div className="flex justify-between items-center border-b border-dashed border-gray-200 pb-2">
                  <span className="text-[10px] uppercase">Processing Layer</span>
                  <span className="text-[10px] text-gray-400">...</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="16" height="16" className="text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><path d="M9 9h6v6H9z"/></svg>
                  <div className="text-xs font-bold">Intelligence Engine</div>
                </div>
                <div className="text-[10px] text-sub">Collection, storage, transformation</div>
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-gray-300">↓</div>
              </div>

              {/* Layer 1 (Top) */}
              <div className="iso-card absolute bottom-32 w-full bg-white border border-border p-4 shadow-lg rounded z-30 h-32 flex flex-col justify-between">
                <div className="flex justify-between items-center border-b border-dashed border-gray-200 pb-2">
                  <span className="text-[10px] uppercase">Input Layer</span>
                  <span className="text-[10px] text-gray-400">...</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="16" height="16" className="text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
                  <div className="text-xs font-bold">Data Infrastructure</div>
                </div>
                <div className="text-[10px] text-sub">Collection, storage, transformation</div>
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-gray-300">↓</div>
              </div>
            </div>
          </div>
        </div>

        {/* Striped Divider */}
        <div className="h-4 bg-striped mb-12" style={{width: 'calc(100vw - 2rem)', marginLeft: 'calc(-50vw + 50% + 1rem)', marginRight: 'calc(-50vw + 50% + 1rem)'}}></div>

        {/* For Claude Builders Section */}
        <section className="mb-32 reveal">
          <h2 className="text-3xl md:text-4xl font-light mb-6 font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>For Claude builders and operator nerds.</h2>
          <div className="text-lg text-sub leading-relaxed space-y-4 mb-8">
            <p>
              Pelpa Labs is a <span className="inline-flex items-center gap-1"><img src="https://unpkg.com/@lobehub/icons-static-svg@latest/icons/claude.svg" alt="Claude" className="inline-block" style={{width: '16px', height: '16px', verticalAlign: 'middle'}} /></span>-first micro-studio.
            </p>
            <p>
              I ship opinionated patterns for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-base ml-4">
              <li>Multi-agent orchestration across timelines, calendars, and media</li>
              <li>Event-driven workflows (webhooks, schedulers, queues) instead of manual poking</li>
              <li>Real evals: watch-time, click-through, task completion, not just token logs</li>
            </ul>
            <p className="mt-4">
              If you're building with Claude, Skills, or tool-calling stacks, these are the systems I wished existed—so I'm building them.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#notes" className="px-6 py-3 border border-border text-ink font-medium hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
              View architecture notes 
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#" className="px-6 py-3 border border-border text-ink font-medium hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
              See the code
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </section>

        {/* Striped Divider */}
        <div className="h-4 bg-striped mb-12" style={{width: 'calc(100vw - 2rem)', marginLeft: 'calc(-50vw + 50% + 1rem)', marginRight: 'calc(-50vw + 50% + 1rem)'}}></div>

        {/* Builds / Features Section */}
        <section id="builds" className="mb-24 reveal">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-2 font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>Current builds.</h2>
            <p className="text-sub">Each one solves a single annoying problem in my own workflow first.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="border border-border p-6 bg-white relative corner-brackets">
              <div className="text-[10px] uppercase text-sub mb-4">DATA PLATFORM</div>
              <h3 className="text-xl font-light mb-4 font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>X-Lochagos</h3>
              <p className="text-sm text-sub mb-6">Multi-account agent that tracks narratives, replies intentionally, and logs calls for airdrops and campaigns.</p>
              <p className="text-xs text-sub italic mb-6">Runs on an LLM + Next.js (currently Claude) with an agentic callbook under the hood.</p>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Narrative tracking & logs</span>
                </li>
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Intentional replies</span>
                </li>
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Zero-spam policy</span>
                </li>
              </ul>

              {/* Code Snippet Footer */}
              <div className="bg-gray-50 border border-border p-3 rounded-sm text-[10px]">
                <div className="flex justify-between text-gray-400 mb-1">
                  <span>$ lochagos.process()</span>
                  <span>...</span>
                </div>
                <div className="text-blue-600">✓ 847 Narratives processed</div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="border border-border p-6 bg-white relative corner-brackets">
              <div className="text-[10px] uppercase text-sub mb-4">INTELLIGENCE LAYER</div>
              <h3 className="text-xl font-light mb-4 font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>AI Secretary</h3>
              <p className="text-sm text-sub mb-6">An AI secretary that reads your calendar, notes, and tasks, then sends you only the decisions you need to make.</p>
              <p className="text-xs text-sub italic mb-6">LLM-driven parsing (Claude) + evented reminders over G-Cal and Drive.</p>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Reads G-Cal & Notes</span>
                </li>
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Decision filtering</span>
                </li>
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Feedback loops</span>
                </li>
              </ul>

              <div className="bg-gray-50 border border-border p-3 rounded-sm text-[10px]">
                <div className="flex justify-between text-gray-400 mb-1">
                  <span>$ model.infer()</span>
                  <span>...</span>
                </div>
                <div className="text-blue-600">✓ 2.4M ops/day</div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="border border-border p-6 bg-white relative corner-brackets">
              <div className="text-[10px] uppercase text-sub mb-4">INTEGRATION FABRIC</div>
              <h3 className="text-xl font-light mb-4 font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>Agentic To-Do</h3>
              <p className="text-sm text-sub mb-6">A to-do list wired to an agent that can break tasks down, schedule them, and update other tools.</p>
              <p className="text-xs text-sub italic mb-6">React + Supabase, orchestrated by an LLM agent that understands time, context, and constraints.</p>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Universal API gateway</span>
                </li>
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Event-driven arch</span>
                </li>
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Pre-built connectors</span>
                </li>
              </ul>

              <div className="bg-gray-50 border border-border p-3 rounded-sm text-[10px]">
                <div className="flex justify-between text-gray-400 mb-1">
                  <span>$ fabric.connect()</span>
                  <span>...</span>
                </div>
                <div className="text-blue-600">✓ 23 systems linked</div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="border border-border p-6 bg-white relative corner-brackets">
              <div className="text-[10px] uppercase text-sub mb-4">VIDEO PROCESSING</div>
              <h3 className="text-xl font-light mb-4 font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>Clip & Chapter</h3>
              <p className="text-sm text-sub mb-6">Pipeline that takes a long video and returns clean clips, titles, and chapters using Whisper, ffmpeg, and LLMs.</p>
              <p className="text-xs text-sub italic mb-6">Faster-Whisper + ffmpeg with an LLM choosing where the story actually lives.</p>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Whisper transcription</span>
                </li>
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Chapter detection</span>
                </li>
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Clean clip extraction</span>
                </li>
              </ul>

              <div className="bg-gray-50 border border-border p-3 rounded-sm text-[10px]">
                <div className="flex justify-between text-gray-400 mb-1">
                  <span>$ clip.process()</span>
                  <span>...</span>
                </div>
                <div className="text-blue-600">✓ 1.2k videos processed</div>
              </div>
            </div>

            {/* Card 5 */}
            <div className="border border-border p-6 bg-white relative corner-brackets md:col-span-2 lg:col-span-1">
              <div className="text-[10px] uppercase text-sub mb-4">BACKGROUND AUDIO</div>
              <h3 className="text-xl font-light mb-4 font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>Lofi Generator</h3>
              <p className="text-sm text-sub mb-6">Lightweight lofi engine for deep-work background sound while the agents run.</p>
              <p className="text-xs text-sub italic mb-6">LLM helps pick and blend loops based on focus windows and task state.</p>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Real-time generation</span>
                </li>
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Focus-aware mixing</span>
                </li>
                <li className="flex items-start gap-2 text-xs">
                  <svg className="w-4 h-4 text-black shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Low latency</span>
                </li>
              </ul>

              <div className="bg-gray-50 border border-border p-3 rounded-sm text-[10px]">
                <div className="flex justify-between text-gray-400 mb-1">
                  <span>$ lofi.generate()</span>
                  <span>...</span>
                </div>
                <div className="text-blue-600">✓ 450+ hours generated</div>
              </div>
            </div>
          </div>
        </section>

        {/* Striped Divider */}
        <div className="h-4 bg-striped mb-12" style={{width: 'calc(100vw - 2rem)', marginLeft: 'calc(-50vw + 50% + 1rem)', marginRight: 'calc(-50vw + 50% + 1rem)'}}></div>

        {/* Process Section */}
        <section className="bg-bg relative mb-24 reveal">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light mb-2 font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>How these systems work.</h2>
            <p className="text-sub text-sm uppercase tracking-widest">Systems, not slides.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector Line */}
            <div className="hidden md:block absolute top-12 left-1/3 w-1/3 h-[1px] bg-border -z-10"></div>

            {/* Step 1 */}
            <div className="bg-white p-8 rounded-sm border border-border relative corner-brackets">
              <div className="absolute -top-3 left-8 bg-white px-2 text-xs text-sub border border-border rounded-sm">01</div>
              <div className="flex items-center gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-sub">
                  <ellipse cx="12" cy="5" rx="9" ry="3"/>
                  <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
                  <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
                </svg>
                <h3 className="font-light text-lg font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>Input Layer</h3>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-8 rounded-sm border border-border relative corner-brackets shadow-md ring-1 ring-black/5">
              <div className="absolute -top-3 left-8 bg-black text-white px-2 text-xs rounded-sm">02</div>
              <div className="flex items-center gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-black">
                  <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
                  <path d="M9 9h6v6H9z"/>
                </svg>
                <h3 className="font-light text-lg font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>Processing Layer</h3>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-8 rounded-sm border border-border relative corner-brackets">
              <div className="absolute -top-3 left-8 bg-white px-2 text-xs text-sub border border-border rounded-sm">03</div>
              <div className="flex items-center gap-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-sub">
                  <path d="M4 17l6-6-6-6"/>
                  <path d="M12 19h8"/>
                </svg>
                <h3 className="font-light text-lg font-mono" style={{fontWeight: 300, letterSpacing: '0.05em'}}>Output Layer</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Build Stack Section - Hacker Style */}
        <section className="mb-24">
          <div className="relative">
            <div className="text-xs text-sub mb-2 font-mono" style={{fontSize: '10px', letterSpacing: '0.1em'}}>
              <span className="text-green-500">$</span> <span className="text-cyan-500">STACK_LOADED</span> <span className="text-green-500">=</span> <span className="text-yellow-500">true</span>
            </div>
            <div ref={stackContainerRef} className="hacker-stack-container relative overflow-x-auto overflow-y-hidden">
              <div className="hacker-stack-content whitespace-nowrap flex items-center gap-6 px-2 py-4">
                <span className="text-xs font-mono text-green-500 font-bold">[</span>
                <span className="hacker-text text-sm font-mono text-ink">Claude</span>
                <span className="text-xs font-mono text-gray-400">·</span>
                <span className="hacker-text text-sm font-mono text-ink">Agents / Skills</span>
                <span className="text-xs font-mono text-gray-400">·</span>
                <span className="hacker-text text-sm font-mono text-ink">Next.js</span>
                <span className="text-xs font-mono text-gray-400">·</span>
                <span className="hacker-text text-sm font-mono text-ink">React</span>
                <span className="text-xs font-mono text-gray-400">·</span>
                <span className="hacker-text text-sm font-mono text-ink">Supabase</span>
                <span className="text-xs font-mono text-gray-400">·</span>
                <span className="hacker-text text-sm font-mono text-ink">Postgres</span>
                <span className="text-xs font-mono text-gray-400">·</span>
                <span className="hacker-text text-sm font-mono text-ink">Redis</span>
                <span className="text-xs font-mono text-gray-400">·</span>
                <span className="hacker-text text-sm font-mono text-ink">Whisper</span>
                <span className="text-xs font-mono text-gray-400">·</span>
                <span className="hacker-text text-sm font-mono text-ink">ffmpeg</span>
                <span className="text-xs font-mono text-gray-400">·</span>
                <span className="hacker-text text-sm font-mono text-ink">Event buses & schedulers</span>
                <span className="text-xs font-mono text-green-500 font-bold">]</span>
              </div>
              <div className="hacker-scrollbar-track absolute bottom-0 left-0 right-0 h-1 bg-black/10">
                <div ref={scrollbarThumbRef} className="hacker-scrollbar-thumb h-full bg-gradient-to-r from-green-500 via-cyan-500 to-green-500 transition-all duration-150" style={{width: '30%', transform: 'translateX(0)'}}></div>
              </div>
            </div>
          </div>
        </section>

        {/* Striped Divider */}
        <div className="h-4 bg-striped mb-12" style={{width: 'calc(100vw - 2rem)', marginLeft: 'calc(-50vw + 50% + 1rem)', marginRight: 'calc(-50vw + 50% + 1rem)'}}></div>

      </main>
    </div>
  );
}

export default App;
