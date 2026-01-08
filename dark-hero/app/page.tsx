import ConstellationCanvas from "./components/ConstellationCanvas";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Constellation Background */}
      <ConstellationCanvas />

      {/* Content Layer */}
      <div className="relative z-10 min-h-screen">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6 md:px-16">
          <div className="flex items-center justify-between max-w-[1800px] mx-auto">
            <div className="animate-reveal delay-100">
              <span className="font-display text-2xl tracking-wider text-[var(--accent-green)] text-glow">
                GATSBY
              </span>
            </div>
            <div className="hidden md:flex items-center gap-12 font-mono text-xs tracking-widest text-[var(--text-secondary)] uppercase">
              <a href="#features" className="animate-reveal delay-200 hover:text-[var(--accent-green)] transition-colors duration-300">
                Features
              </a>
              <a href="#about" className="animate-reveal delay-300 hover:text-[var(--accent-green)] transition-colors duration-300">
                About
              </a>
              <a href="#docs" className="animate-reveal delay-400 hover:text-[var(--accent-green)] transition-colors duration-300">
                Docs
              </a>
              <button className="animate-reveal delay-500 btn-primary py-2 px-6">
                Get Started
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="min-h-screen flex items-center px-8 md:px-16 lg:px-24">
          <div className="max-w-[1800px] mx-auto w-full pt-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Content - Asymmetric positioning */}
              <div className="lg:col-span-7 lg:col-start-1">
                {/* Eyebrow */}
                <div className="animate-reveal-left delay-300 mb-6">
                  <span className="font-mono text-xs tracking-[0.3em] text-[var(--text-muted)] uppercase">
                    // The Future of Web Development
                  </span>
                </div>

                {/* Main Headline */}
                <h1 className="font-display leading-[0.85] tracking-tight mb-8">
                  <span className="animate-reveal-left delay-400 block text-[clamp(4rem,15vw,12rem)] text-[var(--text-primary)]">
                    BUILD AT
                  </span>
                  <span className="animate-reveal-left delay-500 block text-[clamp(4rem,15vw,12rem)] text-[var(--accent-green)] text-glow-strong animate-glow">
                    THE SPEED
                  </span>
                  <span className="animate-reveal-left delay-600 block text-[clamp(4rem,15vw,12rem)] text-[var(--text-primary)]">
                    OF LIGHT
                  </span>
                </h1>

                {/* Decorative Line */}
                <div className="animate-line delay-700 h-[1px] w-48 bg-gradient-to-r from-[var(--accent-green)] to-transparent mb-8" />

                {/* Subheadline */}
                <p className="animate-reveal delay-700 font-mono text-sm md:text-base text-[var(--text-secondary)] max-w-lg leading-relaxed mb-12">
                  Lightning-fast builds. Seamless deployments.{" "}
                  <span className="text-[var(--accent-green)]">Infinite possibilities.</span>{" "}
                  Gatsby transforms how you build for the modern web.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="animate-reveal delay-800 btn-primary">
                    Start Building
                  </button>
                  <button className="animate-reveal delay-900 font-mono text-sm tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-8 h-[1px] bg-[var(--text-muted)] group-hover:bg-[var(--accent-green)] group-hover:w-12 transition-all duration-300" />
                    View Documentation
                  </button>
                </div>
              </div>

              {/* Right Side - Stats/Metrics */}
              <div className="lg:col-span-4 lg:col-start-9 mt-16 lg:mt-0">
                <div className="space-y-12">
                  {/* Stat 1 */}
                  <div className="animate-reveal delay-600">
                    <div className="font-display text-6xl md:text-7xl text-[var(--accent-green)] text-glow mb-2">
                      10X
                    </div>
                    <div className="font-mono text-xs tracking-widest text-[var(--text-muted)] uppercase">
                      Faster Build Times
                    </div>
                  </div>

                  {/* Stat 2 */}
                  <div className="animate-reveal delay-700">
                    <div className="font-display text-6xl md:text-7xl text-[var(--text-primary)] mb-2">
                      50K+
                    </div>
                    <div className="font-mono text-xs tracking-widest text-[var(--text-muted)] uppercase">
                      Active Projects
                    </div>
                  </div>

                  {/* Stat 3 */}
                  <div className="animate-reveal delay-800">
                    <div className="font-display text-6xl md:text-7xl text-[var(--text-primary)] mb-2">
                      99.9%
                    </div>
                    <div className="font-mono text-xs tracking-widest text-[var(--text-muted)] uppercase">
                      Uptime Guarantee
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-32 px-8 md:px-16 lg:px-24">
          <div className="max-w-[1800px] mx-auto">
            {/* Section Header */}
            <div className="mb-24">
              <span className="font-mono text-xs tracking-[0.3em] text-[var(--text-muted)] uppercase block mb-4">
                // Capabilities
              </span>
              <h2 className="font-display text-5xl md:text-7xl text-[var(--text-primary)] mb-6">
                ENGINEERED FOR{" "}
                <span className="text-[var(--accent-green)] text-glow">PERFORMANCE</span>
              </h2>
              <div className="h-[1px] w-32 bg-gradient-to-r from-[var(--accent-green)] to-transparent" />
            </div>

            {/* Features Grid - Asymmetric */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
              {/* Feature 1 */}
              <div className="group p-8 md:p-12 border border-[var(--text-muted)]/10 hover:border-[var(--accent-green)]/30 transition-all duration-500 hover:bg-[var(--accent-green)]/5">
                <div className="font-mono text-xs text-[var(--accent-green)] mb-6 tracking-widest">
                  01
                </div>
                <h3 className="font-display text-3xl text-[var(--text-primary)] mb-4 group-hover:text-[var(--accent-green)] transition-colors duration-300">
                  INSTANT BUILDS
                </h3>
                <p className="font-mono text-sm text-[var(--text-secondary)] leading-relaxed">
                  Incremental builds that only rebuild what changed. Deploy in seconds, not minutes.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group p-8 md:p-12 border border-[var(--text-muted)]/10 hover:border-[var(--accent-green)]/30 transition-all duration-500 hover:bg-[var(--accent-green)]/5">
                <div className="font-mono text-xs text-[var(--accent-green)] mb-6 tracking-widest">
                  02
                </div>
                <h3 className="font-display text-3xl text-[var(--text-primary)] mb-4 group-hover:text-[var(--accent-green)] transition-colors duration-300">
                  EDGE NETWORK
                </h3>
                <p className="font-mono text-sm text-[var(--text-secondary)] leading-relaxed">
                  Global CDN deployment puts your content milliseconds from every user on Earth.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group p-8 md:p-12 border border-[var(--text-muted)]/10 hover:border-[var(--accent-green)]/30 transition-all duration-500 hover:bg-[var(--accent-green)]/5">
                <div className="font-mono text-xs text-[var(--accent-green)] mb-6 tracking-widest">
                  03
                </div>
                <h3 className="font-display text-3xl text-[var(--text-primary)] mb-4 group-hover:text-[var(--accent-green)] transition-colors duration-300">
                  ZERO CONFIG
                </h3>
                <p className="font-mono text-sm text-[var(--text-secondary)] leading-relaxed">
                  Smart defaults that just work. Customize when you need to, not because you have to.
                </p>
              </div>

              {/* Feature 4 - Large */}
              <div className="group md:col-span-2 p-8 md:p-12 border border-[var(--text-muted)]/10 hover:border-[var(--accent-green)]/30 transition-all duration-500 hover:bg-[var(--accent-green)]/5">
                <div className="font-mono text-xs text-[var(--accent-green)] mb-6 tracking-widest">
                  04
                </div>
                <h3 className="font-display text-3xl text-[var(--text-primary)] mb-4 group-hover:text-[var(--accent-green)] transition-colors duration-300">
                  DEVELOPER EXPERIENCE
                </h3>
                <p className="font-mono text-sm text-[var(--text-secondary)] leading-relaxed max-w-xl">
                  Hot module replacement. TypeScript out of the box. Rich plugin ecosystem.
                  Everything you need to build faster and ship with confidence.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="group p-8 md:p-12 border border-[var(--text-muted)]/10 hover:border-[var(--accent-green)]/30 transition-all duration-500 hover:bg-[var(--accent-green)]/5">
                <div className="font-mono text-xs text-[var(--accent-green)] mb-6 tracking-widest">
                  05
                </div>
                <h3 className="font-display text-3xl text-[var(--text-primary)] mb-4 group-hover:text-[var(--accent-green)] transition-colors duration-300">
                  SCALE INFINITELY
                </h3>
                <p className="font-mono text-sm text-[var(--text-secondary)] leading-relaxed">
                  From prototype to production. Handle millions of requests without breaking a sweat.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-8 md:px-16 lg:px-24">
          <div className="max-w-[1800px] mx-auto text-center">
            <span className="font-mono text-xs tracking-[0.3em] text-[var(--text-muted)] uppercase block mb-8">
              // Ready to Launch?
            </span>
            <h2 className="font-display text-6xl md:text-8xl lg:text-9xl text-[var(--text-primary)] mb-8">
              START{" "}
              <span className="text-[var(--accent-green)] text-glow-strong">BUILDING</span>
            </h2>
            <p className="font-mono text-sm text-[var(--text-secondary)] max-w-md mx-auto mb-12">
              Join thousands of developers who are already building the future with Gatsby.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Get Started Free
              </button>
              <button className="font-mono text-sm tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors duration-300 flex items-center gap-2 justify-center group">
                <span className="w-8 h-[1px] bg-[var(--text-muted)] group-hover:bg-[var(--accent-green)] group-hover:w-12 transition-all duration-300" />
                Talk to Sales
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-8 md:px-16 border-t border-[var(--text-muted)]/10">
          <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="font-display text-xl tracking-wider text-[var(--accent-green)]">
              GATSBY
            </div>
            <div className="flex items-center gap-8 font-mono text-xs tracking-widest text-[var(--text-muted)] uppercase">
              <a href="#" className="hover:text-[var(--accent-green)] transition-colors duration-300">
                Privacy
              </a>
              <a href="#" className="hover:text-[var(--accent-green)] transition-colors duration-300">
                Terms
              </a>
              <a href="#" className="hover:text-[var(--accent-green)] transition-colors duration-300">
                GitHub
              </a>
            </div>
            <div className="font-mono text-xs text-[var(--text-muted)]">
              &copy; 2026 Gatsby Inc.
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
