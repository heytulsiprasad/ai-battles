"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from "framer-motion";

const features = [
  {
    title: "Precision Audio",
    description: "360° omnidirectional sound field",
    icon: "◯",
  },
  {
    title: "Adaptive Bass",
    description: "AI-calibrated low frequencies",
    icon: "◐",
  },
  {
    title: "Spatial Clarity",
    description: "Room-filling acoustic presence",
    icon: "◎",
  },
  {
    title: "Whisper Mode",
    description: "Intimate listening at any volume",
    icon: "◉",
  },
];

const specs = [
  { label: "Driver", value: "6.5″ Woofer + 1″ Tweeter" },
  { label: "Frequency", value: "35Hz – 40kHz" },
  { label: "Power", value: "280W Peak" },
  { label: "Connectivity", value: "AirPlay 2 / Chromecast / Spotify Connect" },
  { label: "Dimensions", value: "Ø 185mm × H 220mm" },
  { label: "Weight", value: "3.2 kg" },
];

function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 45]);

  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 100, damping: 30 });

  return (
    <section
      ref={ref}
      className="snap-section flex flex-col items-center justify-center relative"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 product-glow opacity-60" />

      {/* Grid background */}
      <div className="absolute inset-0 tech-grid opacity-30" />

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6"
      >
        <span className="font-display text-2xl tracking-wider text-pure">
          AURA
        </span>
        <div className="flex gap-8 text-sm text-ash">
          <a href="#features" className="hover:text-pure transition-colors">
            Features
          </a>
          <a href="#specs" className="hover:text-pure transition-colors">
            Specifications
          </a>
          <a href="#experience" className="hover:text-pure transition-colors">
            Experience
          </a>
        </div>
      </motion.nav>

      {/* Hero content */}
      <motion.div
        style={{ y: smoothY, opacity, scale }}
        className="relative z-10 flex flex-col items-center text-center perspective-deep"
      >
        {/* Product badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 px-4 py-1.5 rounded-full border border-graphite text-xs tracking-[0.2em] text-ash uppercase"
        >
          Introducing
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-[clamp(4rem,15vw,12rem)] leading-[0.85] tracking-[-0.04em] gradient-text mb-6"
        >
          AURA
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-ash font-light tracking-wide max-w-md"
        >
          Sound in its purest form
        </motion.p>

        {/* 3D Product visualization */}
        <motion.div
          style={{ rotateY: smoothRotateY }}
          className="relative mt-16 preserve-3d"
        >
          {/* Product representation - geometric speaker shape */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative animate-float"
          >
            {/* Main speaker body */}
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-charcoal via-graphite to-obsidian floating-shadow relative overflow-hidden">
              {/* Inner ring */}
              <div className="absolute inset-8 rounded-full border border-stone/30" />
              {/* Driver representation */}
              <div className="absolute inset-12 rounded-full bg-gradient-to-br from-graphite to-void">
                <div className="absolute inset-4 rounded-full border border-accent/20" />
                <div className="absolute inset-1/3 rounded-full bg-gradient-to-br from-accent/20 to-transparent" />
                {/* Center dome */}
                <div className="absolute inset-[40%] rounded-full bg-gradient-to-br from-stone to-graphite shadow-inner" />
              </div>
              {/* Highlight */}
              <div className="absolute top-4 left-1/4 w-1/3 h-8 bg-gradient-to-r from-transparent via-white/5 to-transparent rounded-full blur-sm" />
            </div>

            {/* Orbital features */}
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 + i * 0.15 }}
                className="absolute"
                style={{
                  top: `${50 + 55 * Math.sin((i * Math.PI) / 2)}%`,
                  left: `${50 + 55 * Math.cos((i * Math.PI) / 2)}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div className="flex items-center gap-3 bg-charcoal/80 backdrop-blur-sm px-4 py-2 rounded-full border border-graphite/50">
                  <span className="text-accent text-lg">{feature.icon}</span>
                  <span className="text-xs text-cloud whitespace-nowrap">
                    {feature.title}
                  </span>
                </div>
              </motion.div>
            ))}

            {/* Glow effect */}
            <div className="absolute -inset-20 rounded-full bg-gradient-radial from-accent/10 via-transparent to-transparent animate-glow pointer-events-none" />
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-[0.2em] text-stone uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-stone to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="features"
      className="snap-section flex flex-col items-center justify-center relative py-32 px-8"
    >
      <div className="absolute inset-0 tech-grid opacity-20" />

      <div className="max-w-6xl w-full relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="text-accent text-sm tracking-[0.3em] uppercase mb-4 block">
            Engineered Excellence
          </span>
          <h2 className="text-5xl md:text-7xl gradient-text mb-6">
            Every Detail Matters
          </h2>
          <div className="accent-line w-32 mx-auto" />
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 gap-8 perspective">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 60, rotateX: 15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-charcoal/50 to-transparent border border-graphite/30 hover:border-accent/30 transition-all duration-500 preserve-3d"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <span className="text-4xl text-accent mb-6 block">
                  {feature.icon}
                </span>
                <h3 className="text-2xl text-pure mb-3">{feature.title}</h3>
                <p className="text-ash leading-relaxed">
                  {feature.description}
                </p>

                {/* Technical line */}
                <div className="mt-6 h-px bg-gradient-to-r from-graphite via-stone to-transparent" />

                <div className="mt-4 flex items-center gap-2 text-xs text-stone">
                  <span className="w-2 h-2 rounded-full bg-accent/50" />
                  <span>Patent pending technology</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SpecsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -15]);
  const smoothRotateX = useSpring(rotateX, { stiffness: 100, damping: 30 });

  return (
    <section
      ref={ref}
      id="specs"
      className="snap-section flex flex-col items-center justify-center relative py-32 px-8"
    >
      {/* Technical grid background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 tech-grid" />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-transparent to-void" />
      </div>

      <div className="max-w-5xl w-full relative z-10 perspective-deep">
        <motion.div
          style={{ rotateX: smoothRotateX }}
          className="preserve-3d"
        >
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="text-accent text-sm tracking-[0.3em] uppercase mb-4 block">
              Technical Specifications
            </span>
            <h2 className="text-5xl md:text-7xl gradient-text">
              Precision Engineered
            </h2>
          </motion.div>

          {/* Specs container */}
          <div className="relative">
            {/* Blueprint-style frame */}
            <div className="absolute -inset-8 border border-graphite/20 rounded-lg" />
            <div className="absolute -inset-4 border border-graphite/10 rounded-lg" />

            {/* Corner markers */}
            <div className="absolute -top-2 -left-2 w-4 h-4 border-t border-l border-accent/50" />
            <div className="absolute -top-2 -right-2 w-4 h-4 border-t border-r border-accent/50" />
            <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b border-l border-accent/50" />
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b border-r border-accent/50" />

            {/* Specs grid */}
            <div className="grid md:grid-cols-2 gap-px bg-graphite/20 rounded-lg overflow-hidden">
              {specs.map((spec, i) => (
                <motion.div
                  key={spec.label}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="p-8 bg-charcoal/30 backdrop-blur-sm group hover:bg-charcoal/50 transition-colors duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs tracking-[0.2em] text-stone uppercase block mb-2">
                        {spec.label}
                      </span>
                      <span className="text-xl text-pure font-light">
                        {spec.value}
                      </span>
                    </div>
                    <span className="text-accent/50 text-xs font-mono">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Animated underline */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 + i * 0.1 }}
                    className="mt-4 h-px bg-gradient-to-r from-accent/50 to-transparent origin-left"
                  />
                </motion.div>
              ))}
            </div>

            {/* Dimension callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              className="mt-12 flex justify-center"
            >
              <div className="flex items-center gap-8 px-8 py-4 bg-charcoal/30 rounded-full border border-graphite/30">
                <span className="text-sm text-stone">Materials</span>
                <span className="text-accent">•</span>
                <span className="text-sm text-cloud">
                  Anodized Aluminum / Kvadrat Fabric / Ceramic
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  return (
    <section
      ref={ref}
      id="experience"
      className="snap-section flex flex-col items-center justify-center relative overflow-hidden"
    >
      {/* Background video placeholder - represented as gradient */}
      <motion.div
        style={{ y: smoothY }}
        className="absolute inset-0 bg-gradient-to-br from-charcoal via-void to-obsidian"
      >
        <div className="absolute inset-0 product-glow opacity-40" />
      </motion.div>

      {/* Content overlay */}
      <div className="relative z-10 max-w-4xl text-center px-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-accent text-sm tracking-[0.3em] uppercase mb-6 block">
            The Experience
          </span>

          <h2 className="text-5xl md:text-8xl gradient-text mb-8 leading-[0.9]">
            Music as the
            <br />
            Artist Intended
          </h2>

          <p className="text-xl text-ash max-w-2xl mx-auto mb-12 leading-relaxed">
            AURA recreates the studio experience in your space. Every note,
            every silence, every breath—rendered with absolute fidelity.
          </p>

          {/* Play button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative w-20 h-20 rounded-full border border-accent/50 hover:border-accent transition-colors duration-300 flex items-center justify-center mx-auto"
          >
            <div className="absolute inset-0 rounded-full bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <svg
              className="w-6 h-6 text-accent ml-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
            {/* Ripple effect */}
            <motion.div
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 rounded-full border border-accent/30"
            />
          </motion.button>

          <p className="mt-6 text-sm text-stone">Watch the film</p>
        </motion.div>

        {/* Floating stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-24 flex justify-center gap-16 md:gap-24"
        >
          {[
            { value: "98%", label: "THD Purity" },
            { value: "120dB", label: "Dynamic Range" },
            { value: "24bit", label: "Resolution" },
          ].map((stat, i) => (
            <div key={stat.label} className="text-center">
              <span className="text-3xl md:text-4xl text-pure font-light block mb-2">
                {stat.value}
              </span>
              <span className="text-xs text-stone tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="snap-section flex flex-col items-center justify-center relative py-32 px-8"
    >
      <div className="absolute inset-0 tech-grid opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 text-center max-w-2xl"
      >
        <h2 className="text-5xl md:text-7xl gradient-text mb-6">
          Begin Your Journey
        </h2>

        <p className="text-xl text-ash mb-12">
          AURA is available in Obsidian Black, Arctic White, and Bronze Edition.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-12 py-4 bg-accent text-void text-sm tracking-[0.15em] uppercase hover:bg-accent-light transition-colors duration-300"
          >
            Order Now — $2,499
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-12 py-4 border border-graphite text-cloud text-sm tracking-[0.15em] uppercase hover:border-accent/50 hover:text-pure transition-all duration-300"
          >
            Book a Demo
          </motion.button>
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex items-center justify-center gap-8 text-xs text-stone">
          <span>Free Shipping</span>
          <span className="w-1 h-1 rounded-full bg-graphite" />
          <span>90-Day Trial</span>
          <span className="w-1 h-1 rounded-full bg-graphite" />
          <span>3-Year Warranty</span>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute bottom-8 left-0 right-0 flex items-center justify-between px-8 text-xs text-stone"
      >
        <span>© 2026 AURA Audio</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-pure transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-pure transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-pure transition-colors">
            Contact
          </a>
        </div>
      </motion.footer>
    </section>
  );
}

export default function Home() {
  return (
    <main className="relative">
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Sections */}
      <HeroSection />
      <FeaturesSection />
      <SpecsSection />
      <ExperienceSection />
      <CTASection />
    </main>
  );
}
