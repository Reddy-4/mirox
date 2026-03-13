'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, MessageSquare, Quote, Zap, Github, Chrome, Terminal, Key } from 'lucide-react';

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 2000);

    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;

    const moveCursor = (e: MouseEvent) => {
      if (cursor && cursorDot) {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
        cursorDot.style.left = e.clientX - 3 + 'px';
        cursorDot.style.top = e.clientY - 3 + 'px';
      }
    };

    const handleMouseEnter = () => cursor?.classList.add('hover');
    const handleMouseLeave = () => cursor?.classList.remove('hover');

    document.addEventListener('mousemove', moveCursor);
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((scrollTop / docHeight) * 100);

      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.85) {
          el.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="landing-page">
      {/* Loading Screen */}
      <div className={`loader ${loaded ? 'opacity-0 pointer-events-none' : ''}`} style={{ transition: 'opacity 0.8s ease' }}>
        <span className="loader-text">MIROX</span>
        <div className="loader-bar" />
      </div>

      {/* Custom Cursor */}
      <div ref={cursorRef} className="cursor" />
      <div ref={cursorDotRef} className="cursor-dot" />

      {/* Scroll Progress */}
      <div className="scroll-progress">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Background Effects */}
      <div className="grid-bg" />
      <div className="noise" />

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
        <div className="container flex items-center justify-between h-20">
          <span className="font-display text-xl text-white">MIROX</span>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="nav-link">Features</a>
            <a href="#how-it-works" className="nav-link">Setup</a>
            <a href="#about" className="nav-link">About</a>
          </div>
        </div>
      </nav>

      <main>
        {/* ===== HERO ===== */}
        <section className="section-full flex flex-col justify-between py-8">
          <div className="flex-1 flex items-center">
            <div className="container">
              <div className="grid lg:grid-cols-2 gap-8 items-center min-h-[80vh]">
                <div className="space-y-8">
                  <div className="reveal">
                    <span className="badge">
                      <Zap size={12} />
                      Open Source · Free Forever
                    </span>
                  </div>

                  <h1 className="font-display text-huge text-white reveal delay-1">
                    <span className="glitch" data-text="MIROX">MIROX</span>
                  </h1>

                  <h2 className="font-display text-large text-stroke reveal delay-2">
                    FOR X/TWITTER
                  </h2>

                  <p className="text-lg text-gray-500 max-w-md reveal delay-3">
                    A free, open-source Chrome extension that writes replies and quote tweets for you — instantly. 
                    No subscriptions. No accounts. Just your own Groq API key and one click.
                  </p>

                  <div className="flex flex-wrap gap-4 reveal delay-4">
                    <a
                      href="https://github.com/Reddy-4/mirox"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-magnetic"
                    >
                      <span className="flex items-center gap-2">
                        <Download size={14} />
                        Download Extension
                      </span>
                    </a>
                    <a href="#how-it-works" className="btn-magnetic">
                      <span>How It Works</span>
                    </a>
                  </div>

                  <p className="font-mono text-xs text-gray-600 reveal delay-5">
                    Free & open source · Bring your own Groq API key · No data collected
                  </p>
                </div>

                {/* Right — visual mock */}
                <div className="hidden lg:block reveal-right delay-3">
                  <div className="relative">
                    <div className="absolute top-4 right-4 card-glass p-6 w-64">
                      <div className="flex items-center gap-2 mb-3">
                        <MessageSquare size={14} className="text-[#00ff88]" />
                        <span className="font-mono text-xs text-gray-400">REPLY GENERATED</span>
                      </div>
                      <p className="text-sm text-white leading-relaxed">"This is exactly the kind of bold take that needs more attention. The second point especially."</p>
                      <div className="mt-3 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
                        <span className="font-mono text-[10px] text-gray-600">READY TO POST</span>
                      </div>
                    </div>

                    <div className="absolute bottom-8 left-0 card-glass p-5 w-56">
                      <div className="flex items-center gap-2 mb-2">
                        <Quote size={14} className="text-[#00ff88]" />
                        <span className="font-mono text-xs text-gray-400">QUOTE TWEET</span>
                      </div>
                      <p className="text-sm text-white leading-relaxed">"The data doesn't lie. Every founder should read this."</p>
                    </div>

                    <div className="w-[400px] h-[400px] mx-auto rounded-full bg-[#00ff88] opacity-5 blur-[100px]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container text-center reveal delay-5">
            <div className="inline-flex flex-col items-center gap-2 text-gray-600">
              <span className="font-mono text-xs tracking-widest">SCROLL TO EXPLORE</span>
              <div className="w-px h-12 bg-gradient-to-b from-[#00ff88] to-transparent animate-pulse" />
            </div>
          </div>
        </section>

        {/* ===== MARQUEE ===== */}
        <section className="py-8 border-y border-white/5 overflow-hidden">
          <div className="marquee">
            <div className="marquee-content font-display text-giant text-stroke-neon opacity-20">
              <span>REPLY</span>
              <span>•</span>
              <span>QUOTE</span>
              <span>•</span>
              <span>FREE</span>
              <span>•</span>
              <span>OPEN SOURCE</span>
              <span>•</span>
              <span>REPLY</span>
              <span>•</span>
              <span>QUOTE</span>
              <span>•</span>
              <span>FREE</span>
              <span>•</span>
            </div>
          </div>
        </section>

        {/* ===== FEATURES ===== */}
        <section id="features" className="section-full py-32">
          <div className="container">
            <div className="text-center mb-20">
              <span className="badge reveal">What It Does</span>
              <h2 className="font-display text-huge mt-6 reveal delay-1">
                TWO TOOLS. <span className="text-gradient-neon">ZERO FLUFF.</span>
              </h2>
              <p className="text-gray-500 mt-4 max-w-xl mx-auto reveal delay-2">
                Mirox does exactly two things — and does them perfectly.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-1 max-w-3xl mx-auto">
              {[
                {
                  icon: MessageSquare,
                  title: 'INSTANT REPLIES',
                  desc: 'See a tweet worth responding to? Click the Mirox button. Get a sharp, contextual reply in under 2 seconds. One click to insert, one click to post.',
                },
                {
                  icon: Quote,
                  title: 'QUOTE TWEETS',
                  desc: 'Transform any tweet into a quote that adds perspective, humor, or value. Mirox reads the context so your quote always lands.',
                },
              ].map((feature, i) => (
                <div key={feature.title} className={`reveal delay-${i + 1} p-10 border border-white/5 hover:border-[#00ff88]/30 hover:bg-white/[0.01] transition-all duration-500 group`}>
                  <div className="icon-box mb-6 group-hover:bg-[#00ff88] group-hover:text-black transition-all">
                    <feature.icon size={24} />
                  </div>
                  <h3 className="font-display text-2xl text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== HOW IT WORKS ===== */}
        <section id="how-it-works" className="section-full py-32 bg-[#020202]">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="badge reveal">Setup</span>
                <h2 className="font-display text-huge mt-6 reveal delay-1">
                  UP IN<br /><span className="text-stroke">3 MINUTES</span>
                </h2>
                <p className="text-gray-500 mt-4 reveal delay-2">
                  Self-hosted. Your API key. Your machine. No servers, no accounts, no tracking.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  {
                    num: '01',
                    icon: Github,
                    title: 'DOWNLOAD',
                    desc: 'Clone or download the repo from GitHub. It\'s all open source.',
                  },
                  {
                    num: '02',
                    icon: Key,
                    title: 'ADD YOUR GROQ KEY',
                    desc: 'Get a free API key from console.groq.com. Add it to your .env.local file. That\'s it.',
                  },
                  {
                    num: '03',
                    icon: Terminal,
                    title: 'RUN IT',
                    desc: 'npm install && npm run dev. Open Chrome and load the extension folder.',
                  },
                  {
                    num: '04',
                    icon: Chrome,
                    title: 'USE ON X',
                    desc: 'Mirox buttons appear on every tweet. Click → generate → post. One touch.',
                  },
                ].map((step, i) => (
                  <div key={step.num} className={`reveal delay-${i + 1} flex gap-6 items-start group`}>
                    <span className="font-mono text-[#00ff88] text-sm mt-1">{step.num}</span>
                    <div className="border-l border-white/10 pl-6 group-hover:border-[#00ff88]/50 transition-colors">
                      <div className="flex items-center gap-2 mb-1">
                        <step.icon size={14} className="text-[#00ff88]" />
                        <h3 className="font-display text-xl text-white">{step.title}</h3>
                      </div>
                      <p className="text-gray-500 text-sm">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Code block */}
            <div className="mt-20 reveal">
              <div className="border border-white/10 bg-white/[0.02] p-6 max-w-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  <span className="font-mono text-xs text-gray-600 ml-2">.env.local</span>
                </div>
                <pre className="font-mono text-sm text-gray-400 leading-relaxed">
                  <span className="text-gray-600"># Get your free key at console.groq.com</span>{'\n'}
                  <span className="text-[#00ff88]">GROQ_API_KEY</span>=<span className="text-white">gsk_your_key_here</span>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* ===== ABOUT ===== */}
        <section id="about" className="section-full py-32">
          <div className="container">
            <div className="text-center mb-16">
              <span className="badge reveal">The Creator</span>
              <h2 className="font-display text-huge mt-6 reveal delay-1">
                RUTHWIK <span className="text-gradient-neon">REDDY</span>
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
              {/* Photo placeholder */}
              <div className="reveal-left delay-2 flex justify-center lg:justify-start">
                <div className="relative">
                  <div className="w-72 h-72 border border-[#00ff88]/30 relative overflow-hidden">
                    {/* Photo — replace with actual image */}
                    <div className="w-full h-full bg-gradient-to-br from-[#00ff88]/10 to-transparent flex items-center justify-center">
                      <img
                        src="/ruthwik.jpg"
                        alt="Ruthwik Reddy"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-display text-6xl text-[#00ff88]/20"></span>
                        <span className="font-mono text-xs text-gray-600 mt-2"></span>
                      </div>
                    </div>
                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#00ff88]" />
                    <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#00ff88]" />
                    <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#00ff88]" />
                    <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#00ff88]" />
                  </div>
                  {/* Glow */}
                  <div className="absolute -inset-4 bg-[#00ff88] opacity-5 blur-[40px] -z-10" />
                </div>
              </div>

              {/* Bio */}
              <div className="space-y-6 reveal-right delay-2">
                <div>
                  <h3 className="font-display text-3xl text-white mb-1">RUTHWIK REDDY</h3>
                  <p className="font-mono text-xs text-[#00ff88] tracking-widest">BUILDER · CREATOR · OPEN SOURCE</p>
                </div>

                <p className="text-gray-400 leading-relaxed">
                  I built Mirox out of pure frustration. I was spending too much time staring at my screen trying to come up with the right reply to a tweet — time that should have been spent building, shipping, and creating.
                </p>

                <p className="text-gray-400 leading-relaxed">
                  So I built the tool I wished existed: a Chrome extension that sits quietly in the background, reads the context of any tweet, and generates a sharp, human-sounding reply or quote in under 2 seconds. No fluff. No subscriptions. Just pure utility.
                </p>

                <p className="text-gray-400 leading-relaxed">
                  I decided to open source Mirox entirely because I believe great tools should be accessible to everyone. You bring your own API key, you run it on your own machine, and you own every bit of it. No middleman. No data collection. Just a tool that works.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="https://x.com/Reddy2399"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border border-white/10 hover:border-[#00ff88]/40 transition-colors font-mono text-xs text-gray-400 hover:text-[#00ff88]"
                  >
                    𝕏 @Reddy2399
                  </a>
                  <a
                    href="https://github.com/Reddy-04"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border border-white/10 hover:border-[#00ff88]/40 transition-colors font-mono text-xs text-gray-400 hover:text-[#00ff88]"
                  >
                    <Github size={12} />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="section-full py-32 bg-[#020202] relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00ff88] opacity-5 blur-[150px]" />

          <div className="container relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="font-display text-huge reveal">
                FREE.<br />
                <span className="text-gradient-neon">FOREVER.</span>
              </h2>
              <p className="text-xl text-gray-500 mt-8 mb-4 reveal delay-1">
                Open source. Self-hosted. Powered by your own Groq key.
              </p>
              <p className="text-sm text-gray-600 mb-12 reveal delay-2 font-mono">
                No accounts · No tracking · No payments · Just a tool that works
              </p>
              <a
                href="https://github.com/Reddy-4/mirox"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-magnetic reveal delay-3 inline-flex"
              >
                <span className="flex items-center gap-2">
                  <Github size={16} />
                  Download on GitHub
                  <ArrowRight size={16} />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ===== FOOTER ===== */}
        <footer className="py-12 border-t border-white/5">
          <div className="container">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <span className="font-display text-xl text-white">MIROX</span>
              <div className="flex items-center gap-6">
                <a href="#features" className="nav-link">Features</a>
                <a href="#how-it-works" className="nav-link">Setup</a>
                <a href="#about" className="nav-link">About</a>
                <a href="/privacy" className="nav-link">Privacy</a>
                <a href="https://github.com/Reddy-4/mirox" target="_blank" rel="noopener noreferrer" className="nav-link">GitHub</a>
              </div>
              <span className="font-mono text-xs text-gray-600">© 2025 RUTHWIK REDDY · MIT LICENSE</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
