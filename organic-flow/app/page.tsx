"use client";

import { useEffect, useRef } from "react";

// SVG Wave Divider Component
function WaveDivider({
  flip = false,
  fill = "cream",
}: {
  flip?: boolean;
  fill?: "cream" | "sage" | "charcoal";
}) {
  const fills = {
    cream: "#f5f0e6",
    sage: "#9caa8d",
    charcoal: "#2d2d2d",
  };

  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className="wave-divider"
      style={{
        transform: flip ? "rotate(180deg)" : undefined,
        height: "clamp(60px, 8vw, 120px)",
      }}
    >
      <path
        d="M0,64 C288,120 576,0 864,64 C1152,128 1296,32 1440,64 L1440,120 L0,120 Z"
        fill={fills[fill]}
      />
    </svg>
  );
}

// Organic Leaf SVG
function LeafDecoration({
  className,
  size = 60,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size * 1.5}
      viewBox="0 0 40 60"
      className={className}
      fill="none"
    >
      <path
        d="M20 0C20 0 5 15 5 35C5 50 12 58 20 60C28 58 35 50 35 35C35 15 20 0 20 0Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path
        d="M20 10V55"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.2"
      />
      <path
        d="M20 20C15 22 10 28 10 35"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.15"
      />
      <path
        d="M20 30C25 32 30 36 30 42"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.15"
      />
    </svg>
  );
}

// Abstract Organic Shape SVG
function OrganicShape({
  className,
  variant = 1,
}: {
  className?: string;
  variant?: 1 | 2 | 3;
}) {
  const paths = {
    1: "M50 0C70 10 90 30 85 55C80 80 55 95 30 90C5 85 -5 60 5 35C15 10 30 -5 50 0Z",
    2: "M60 5C85 15 95 45 80 70C65 95 30 100 10 80C-10 60 0 25 25 10C50 -5 35 -5 60 5Z",
    3: "M45 0C75 5 95 35 85 65C75 95 40 100 15 85C-10 70 -5 30 20 10C45 -10 15 -5 45 0Z",
  };

  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor">
      <path d={paths[variant]} />
    </svg>
  );
}

// Feature Card Component
function FeatureCard({
  icon,
  title,
  description,
  delay = 0,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
}) {
  return (
    <div
      className="card reveal group"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="w-16 h-16 mb-6 flex items-center justify-center bg-sage/20 blob-1 group-hover:animate-morph transition-all">
        {icon}
      </div>
      <h3 className="display-md mb-3 text-charcoal">{title}</h3>
      <p className="text-charcoal/70 body-sm">{description}</p>
    </div>
  );
}

// Testimonial Card Component
function TestimonialCard({
  quote,
  author,
  role,
  delay = 0,
}: {
  quote: string;
  author: string;
  role: string;
  delay?: number;
}) {
  return (
    <div
      className="card-organic reveal text-center"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <svg
        className="w-10 h-10 mx-auto mb-4 text-terracotta/30"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
      </svg>
      <p className="body-lg mb-6 text-charcoal/80 italic">{quote}</p>
      <div className="organic-line mx-auto mb-4" />
      <p className="font-display text-lg text-charcoal">{author}</p>
      <p className="text-sage-dark body-sm">{role}</p>
    </div>
  );
}

export default function Home() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Scroll reveal animation
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    const reveals = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right"
    );
    reveals.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <main className="min-h-screen">
      {/* ═══════════════════════════════════════════════════════════════════════
          NAVIGATION
          ═══════════════════════════════════════════════════════════════════════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/80 backdrop-blur-md">
        <div className="container flex items-center justify-between py-4">
          <a href="#" className="font-display text-2xl text-charcoal">
            Terra
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#about"
              className="text-charcoal/70 hover:text-terracotta transition-colors"
            >
              About
            </a>
            <a
              href="#features"
              className="text-charcoal/70 hover:text-terracotta transition-colors"
            >
              Features
            </a>
            <a
              href="#stories"
              className="text-charcoal/70 hover:text-terracotta transition-colors"
            >
              Stories
            </a>
            <a href="#contact" className="btn btn-primary">
              Get Started
            </a>
          </div>
          <button className="md:hidden text-charcoal p-2">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="section min-h-screen flex items-center relative overflow-hidden pt-24">
        {/* Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Floating Blobs */}
          <div className="absolute top-[15%] left-[5%] w-32 h-32 bg-sage/20 blob animate-float-slow" />
          <div className="absolute top-[60%] left-[8%] w-20 h-20 bg-terracotta/15 blob-2 animate-float-delayed" />
          <div className="absolute top-[25%] right-[10%] w-48 h-48 bg-sage/10 blob-1 animate-float" />
          <div className="absolute bottom-[20%] right-[5%] w-24 h-24 bg-terracotta/10 blob-3 animate-breathe" />

          {/* Leaf Decorations */}
          <LeafDecoration
            className="absolute top-[20%] left-[15%] text-sage animate-sway"
            size={50}
          />
          <LeafDecoration
            className="absolute top-[40%] right-[20%] text-terracotta animate-sway"
            size={40}
          />
          <LeafDecoration
            className="absolute bottom-[30%] left-[25%] text-sage-dark animate-sway"
            size={35}
          />

          {/* Organic Shapes */}
          <OrganicShape
            className="absolute top-[30%] right-[25%] w-16 h-16 text-terracotta/10 animate-rotate-slow"
            variant={1}
          />
          <OrganicShape
            className="absolute bottom-[25%] left-[10%] w-20 h-20 text-sage/15 animate-float"
            variant={2}
          />

          {/* Circle Decorations */}
          <div className="circle-deco top-[10%] right-[15%] animate-breathe" />
          <div
            className="circle-deco bottom-[10%] left-[5%] animate-breathe"
            style={{ animationDelay: "-2s", width: "200px", height: "200px" }}
          />
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="organic-line mb-8 reveal" />
            <h1
              className="display-xl text-charcoal mb-6 reveal"
              style={{ transitionDelay: "100ms" }}
            >
              Embrace the
              <br />
              <span className="text-terracotta">Natural Flow</span>
              <br />
              of Living
            </h1>
            <p
              className="body-lg text-charcoal/70 mb-10 max-w-xl reveal"
              style={{ transitionDelay: "200ms" }}
            >
              Discover a harmonious way of life that connects you with
              nature&apos;s wisdom. Terra guides you toward sustainable choices
              that nurture both you and our planet.
            </p>
            <div
              className="flex flex-wrap gap-4 reveal"
              style={{ transitionDelay: "300ms" }}
            >
              <a href="#contact" className="btn btn-primary">
                Begin Your Journey
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a href="#about" className="btn btn-secondary">
                Learn More
              </a>
            </div>
          </div>
        </div>

        {/* Hero Image Blob */}
        <div className="hidden lg:block absolute right-[5%] top-1/2 -translate-y-1/2 w-[35%] aspect-square">
          <div className="relative w-full h-full animate-morph bg-sage/30 overflow-hidden">
            <div className="absolute inset-4 animate-morph bg-gradient-to-br from-terracotta/40 to-sage/40" />
            <div
              className="absolute inset-8 animate-morph bg-cream/50"
              style={{ animationDelay: "-2s" }}
            />
            {/* Placeholder pattern inside blob */}
            <div className="absolute inset-0 dot-pattern opacity-30" />
          </div>
        </div>
      </section>

      {/* Wave Transition */}
      <WaveDivider fill="sage" />

      {/* ═══════════════════════════════════════════════════════════════════════
          ABOUT SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="about" className="bg-sage relative overflow-hidden">
        <div className="section">
          {/* Background Decorations */}
          <div className="absolute top-[10%] left-[5%] w-40 h-40 bg-cream/10 blob-2 animate-float-slow" />
          <div className="absolute bottom-[15%] right-[8%] w-32 h-32 bg-terracotta/10 blob animate-breathe" />

          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Image Column */}
              <div className="relative reveal-left">
                <div className="organic-image w-full aspect-[4/5] bg-cream/20 animate-morph">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <OrganicShape
                      className="w-3/4 h-3/4 text-cream/30"
                      variant={3}
                    />
                  </div>
                </div>
                {/* Floating accent */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-terracotta blob-1 animate-float flex items-center justify-center">
                  <span className="font-display text-cream text-3xl">12+</span>
                </div>
              </div>

              {/* Content Column */}
              <div className="text-cream">
                <div
                  className="organic-line bg-cream/60 mb-6 reveal"
                  style={{ transitionDelay: "100ms" }}
                />
                <h2
                  className="display-lg mb-6 reveal"
                  style={{ transitionDelay: "150ms" }}
                >
                  Rooted in Nature,
                  <br />
                  <span className="text-cream/80">Designed for You</span>
                </h2>
                <p
                  className="body-lg text-cream/80 mb-8 reveal"
                  style={{ transitionDelay: "200ms" }}
                >
                  At Terra, we believe that true wellness begins with a deep
                  connection to the natural world. Our philosophy draws from
                  ancient wisdom and modern understanding to create spaces where
                  humans and nature coexist in harmony.
                </p>
                <div
                  className="grid sm:grid-cols-2 gap-6 reveal stagger-children"
                  style={{ transitionDelay: "250ms" }}
                >
                  <div className="reveal">
                    <h4 className="text-xl mb-2">Sustainable</h4>
                    <p className="text-cream/70 body-sm">
                      Every choice we make considers its impact on future
                      generations.
                    </p>
                  </div>
                  <div className="reveal">
                    <h4 className="text-xl mb-2">Mindful</h4>
                    <p className="text-cream/70 body-sm">
                      We approach each moment with intention and presence.
                    </p>
                  </div>
                  <div className="reveal">
                    <h4 className="text-xl mb-2">Connected</h4>
                    <p className="text-cream/70 body-sm">
                      Building bridges between communities and ecosystems.
                    </p>
                  </div>
                  <div className="reveal">
                    <h4 className="text-xl mb-2">Evolving</h4>
                    <p className="text-cream/70 body-sm">
                      Growing and adapting like the natural world around us.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wave Transition */}
      <WaveDivider flip fill="cream" />

      {/* ═══════════════════════════════════════════════════════════════════════
          FEATURES SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="features" className="section bg-cream relative">
        {/* Background Elements */}
        <div className="absolute top-[20%] right-[10%] w-64 h-64 bg-sage/5 blob-3 animate-float-slow" />
        <LeafDecoration
          className="absolute bottom-[20%] right-[15%] text-terracotta/30 animate-sway"
          size={70}
        />

        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="organic-line mx-auto mb-6 reveal" />
            <h2
              className="display-lg text-charcoal mb-4 reveal"
              style={{ transitionDelay: "100ms" }}
            >
              Nurturing Every Aspect of
              <span className="text-terracotta"> Your Journey</span>
            </h2>
            <p
              className="body-lg text-charcoal/70 reveal"
              style={{ transitionDelay: "150ms" }}
            >
              Our holistic approach ensures that every touchpoint brings you
              closer to a life in balance with nature.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={
                <svg
                  className="w-8 h-8 text-sage-dark"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 3C16.97 3 21 7.03 21 12C21 16.97 16.97 21 12 21C7.03 21 3 16.97 3 12C3 7.03 7.03 3 12 3Z" />
                  <path d="M12 8V16M8 12H16" />
                </svg>
              }
              title="Wellness Programs"
              description="Personalized programs that align your daily routines with natural rhythms for optimal health and vitality."
              delay={0}
            />
            <FeatureCard
              icon={
                <svg
                  className="w-8 h-8 text-sage-dark"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                  <path d="M2 17L12 22L22 17" />
                  <path d="M2 12L12 17L22 12" />
                </svg>
              }
              title="Sustainable Living"
              description="Learn practical ways to reduce your footprint while enhancing your quality of life through mindful consumption."
              delay={100}
            />
            <FeatureCard
              icon={
                <svg
                  className="w-8 h-8 text-sage-dark"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M17 21V19C17 16.79 15.21 15 13 15H5C2.79 15 1 16.79 1 19V21" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21V19C22.99 17.13 21.77 15.5 20 15" />
                  <path d="M16 3C17.77 3.5 18.99 5.13 18.99 7C18.99 8.87 17.77 10.5 16 11" />
                </svg>
              }
              title="Community"
              description="Connect with like-minded individuals who share your passion for living in harmony with our planet."
              delay={200}
            />
            <FeatureCard
              icon={
                <svg
                  className="w-8 h-8 text-sage-dark"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 5.03 7.03 1 12 1C16.97 1 21 5.03 21 10Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              }
              title="Local Experiences"
              description="Discover nature retreats, workshops, and experiences in your area that deepen your connection to the earth."
              delay={300}
            />
            <FeatureCard
              icon={
                <svg
                  className="w-8 h-8 text-sage-dark"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 2V6M12 18V22M4.93 4.93L7.76 7.76M16.24 16.24L19.07 19.07M2 12H6M18 12H22M4.93 19.07L7.76 16.24M16.24 7.76L19.07 4.93" />
                </svg>
              }
              title="Mindfulness Tools"
              description="Access guided meditations, journaling prompts, and reflection exercises rooted in natural wisdom."
              delay={400}
            />
            <FeatureCard
              icon={
                <svg
                  className="w-8 h-8 text-sage-dark"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M4 19.5C4 18.12 5.12 17 6.5 17H20" />
                  <path d="M6.5 2H20V22H6.5C5.12 22 4 20.88 4 19.5V4.5C4 3.12 5.12 2 6.5 2Z" />
                  <path d="M8 7H16M8 11H14" />
                </svg>
              }
              title="Knowledge Base"
              description="Explore our growing library of articles, research, and guides on organic living and environmental stewardship."
              delay={500}
            />
          </div>
        </div>
      </section>

      {/* Wave Transition to Charcoal */}
      <WaveDivider fill="charcoal" />

      {/* ═══════════════════════════════════════════════════════════════════════
          TESTIMONIALS SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="stories" className="bg-charcoal relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-[10%] left-[5%] w-48 h-48 bg-sage/5 blob animate-float-slow" />
        <div className="absolute bottom-[15%] right-[10%] w-32 h-32 bg-terracotta/10 blob-2 animate-breathe" />
        <OrganicShape
          className="absolute top-[30%] right-[5%] w-24 h-24 text-sage/10 animate-rotate-slow"
          variant={2}
        />

        <div className="section">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="organic-line mx-auto mb-6 bg-terracotta reveal" />
              <h2
                className="display-lg text-cream mb-4 reveal"
                style={{ transitionDelay: "100ms" }}
              >
                Stories from Our
                <span className="text-sage"> Community</span>
              </h2>
              <p
                className="body-lg text-cream/60 reveal"
                style={{ transitionDelay: "150ms" }}
              >
                Real experiences from people who have transformed their
                relationship with nature.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <TestimonialCard
                quote="Terra opened my eyes to the simple joy of living in tune with the seasons. My life has never felt more purposeful."
                author="Sarah Mitchell"
                role="Mindful Living Practitioner"
                delay={0}
              />
              <TestimonialCard
                quote="The community here is unlike anything I've experienced. We support each other's growth while caring for our shared home."
                author="Marcus Chen"
                role="Environmental Educator"
                delay={150}
              />
              <TestimonialCard
                quote="I started small with sustainable swaps, and now I can't imagine living any other way. Terra made the transition effortless."
                author="Elena Rodriguez"
                role="Urban Gardener"
                delay={300}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Wave Transition */}
      <WaveDivider flip fill="cream" />

      {/* ═══════════════════════════════════════════════════════════════════════
          CTA / NEWSLETTER SECTION
          ═══════════════════════════════════════════════════════════════════════ */}
      <section id="contact" className="section bg-cream relative">
        {/* Background Elements */}
        <div className="absolute top-[20%] left-[8%] w-40 h-40 bg-terracotta/10 blob-1 animate-float" />
        <div className="absolute bottom-[15%] right-[12%] w-56 h-56 bg-sage/10 blob-3 animate-breathe" />
        <LeafDecoration
          className="absolute top-[30%] right-[20%] text-sage/40 animate-sway"
          size={55}
        />
        <LeafDecoration
          className="absolute bottom-[25%] left-[15%] text-terracotta/30 animate-sway"
          size={45}
        />

        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <div className="organic-line mx-auto mb-6 reveal" />
            <h2
              className="display-lg text-charcoal mb-4 reveal"
              style={{ transitionDelay: "100ms" }}
            >
              Begin Your
              <span className="text-terracotta"> Natural Journey</span>
            </h2>
            <p
              className="body-lg text-charcoal/70 mb-10 reveal"
              style={{ transitionDelay: "150ms" }}
            >
              Join thousands who have already discovered the beauty of organic
              living. Subscribe to receive weekly inspiration, tips, and
              exclusive content.
            </p>

            <form
              className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto reveal"
              style={{ transitionDelay: "200ms" }}
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="input flex-1"
              />
              <button type="submit" className="btn btn-primary whitespace-nowrap">
                Subscribe
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </form>

            <p
              className="body-sm text-charcoal/50 mt-4 reveal"
              style={{ transitionDelay: "250ms" }}
            >
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>

      {/* Wave Transition to Footer */}
      <WaveDivider fill="sage" />

      {/* ═══════════════════════════════════════════════════════════════════════
          FOOTER
          ═══════════════════════════════════════════════════════════════════════ */}
      <footer className="bg-sage text-cream">
        <div className="section py-16">
          <div className="container">
            <div className="grid md:grid-cols-4 gap-12">
              {/* Brand Column */}
              <div className="md:col-span-2">
                <h3 className="font-display text-3xl mb-4">Terra</h3>
                <p className="text-cream/70 max-w-sm mb-6">
                  Guiding you toward a life of harmony, sustainability, and
                  deep connection with the natural world.
                </p>
                <div className="flex gap-4">
                  {/* Social Icons */}
                  {["twitter", "instagram", "facebook"].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-cream/20 transition-colors"
                    >
                      <span className="sr-only">{social}</span>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <circle cx="12" cy="12" r="4" />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>

              {/* Links Column */}
              <div>
                <h4 className="font-display text-lg mb-4">Explore</h4>
                <ul className="space-y-2">
                  {["About Us", "Features", "Community", "Blog"].map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-cream/70 hover:text-cream transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Links Column 2 */}
              <div>
                <h4 className="font-display text-lg mb-4">Support</h4>
                <ul className="space-y-2">
                  {["Contact", "FAQ", "Privacy", "Terms"].map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-cream/70 hover:text-cream transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-cream/20 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-cream/50 body-sm">
                © 2025 Terra. All rights reserved.
              </p>
              <p className="text-cream/50 body-sm">
                Made with care for our planet 🌿
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
