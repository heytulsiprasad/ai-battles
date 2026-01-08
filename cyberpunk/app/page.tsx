"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// ═══════════════════════════════════════════════════════════════
// PARTICLE SYSTEM
// ═══════════════════════════════════════════════════════════════
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

function useParticleSystem(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const particles = useRef<Particle[]>([]);
  const mousePos = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number | null>(null);

  const colors = ["#00d4ff", "#ff0080", "#39ff14", "#f0e130"];

  const createParticle = useCallback(
    (x: number, y: number, burst = false): Particle => {
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? Math.random() * 4 + 2 : Math.random() * 1 + 0.5;
      return {
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        life: 0,
        maxLife: burst ? 60 : 120,
      };
    },
    [colors]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      // Add particles near mouse
      if (Math.random() > 0.7) {
        particles.current.push(createParticle(e.clientX, e.clientY));
      }
    };

    const handleClick = (e: MouseEvent) => {
      // Burst of particles on click
      for (let i = 0; i < 20; i++) {
        particles.current.push(createParticle(e.clientX, e.clientY, true));
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);

    // Ambient particles
    const spawnAmbient = () => {
      if (particles.current.length < 100 && Math.random() > 0.95) {
        particles.current.push(
          createParticle(
            Math.random() * canvas.width,
            Math.random() * canvas.height
          )
        );
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      spawnAmbient();

      particles.current = particles.current.filter((p) => {
        p.life++;
        p.alpha = 1 - p.life / p.maxLife;

        // Gravity toward mouse
        const dx = mousePos.current.x - p.x;
        const dy = mousePos.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          p.vx += (dx / dist) * 0.05;
          p.vy += (dy / dist) * 0.05;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.99;
        p.vy *= 0.99;

        // Draw particle
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        return p.life < p.maxLife;
      });

      // Draw connections between close particles
      ctx.strokeStyle = "rgba(0, 212, 255, 0.1)";
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.current.length; i++) {
        for (let j = i + 1; j < particles.current.length; j++) {
          const dx = particles.current[i].x - particles.current[j].x;
          const dy = particles.current[i].y - particles.current[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 80) {
            ctx.globalAlpha = (1 - dist / 80) * 0.3;
            ctx.beginPath();
            ctx.moveTo(particles.current[i].x, particles.current[i].y);
            ctx.lineTo(particles.current[j].x, particles.current[j].y);
            ctx.stroke();
          }
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [canvasRef, createParticle]);
}

// ═══════════════════════════════════════════════════════════════
// TYPING EFFECT HOOK
// ═══════════════════════════════════════════════════════════════
function useTypingEffect(text: string, speed = 50, delay = 0) {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayText("");
    setIsComplete(false);

    const timeout = setTimeout(() => {
      let index = 0;
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayText(text.slice(0, index + 1));
          index++;
        } else {
          setIsComplete(true);
          clearInterval(interval);
        }
      }, speed);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, speed, delay]);

  return { displayText, isComplete };
}

// ═══════════════════════════════════════════════════════════════
// DATA COMPONENTS
// ═══════════════════════════════════════════════════════════════
function DataBar({
  label,
  value,
  color = "blue",
}: {
  label: string;
  value: number;
  color?: "blue" | "pink" | "green";
}) {
  const colorClass =
    color === "pink"
      ? "text-cyber-pink"
      : color === "green"
        ? "text-cyber-green"
        : "text-cyber-blue";
  const bgColor =
    color === "pink"
      ? "#ff0080"
      : color === "green"
        ? "#39ff14"
        : "#00d4ff";

  return (
    <div className="flex items-center gap-3 text-xs">
      <span className={`${colorClass} w-20 font-mono uppercase`}>{label}</span>
      <div className="flex-1 h-2 bg-white/5 relative overflow-hidden">
        <div
          className="h-full transition-all duration-1000 ease-out"
          style={{
            width: `${value}%`,
            background: bgColor,
            boxShadow: `0 0 10px ${bgColor}`,
          }}
        />
      </div>
      <span className={`${colorClass} w-12 text-right font-mono`}>{value}%</span>
    </div>
  );
}

function CircularProgress({
  percent,
  label,
  size = 80,
}: {
  percent: number;
  label: string;
  size?: number;
}) {
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(0, 212, 255, 0.1)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#00d4ff"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              filter: "drop-shadow(0 0 6px #00d4ff)",
              transition: "stroke-dashoffset 1s ease",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-cyber-blue font-mono text-sm">{percent}%</span>
        </div>
      </div>
      <span className="text-xs text-gray-400 uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

function StatusIndicator({
  status,
  label,
}: {
  status: "online" | "warning" | "offline";
  label: string;
}) {
  const colors = {
    online: { bg: "#39ff14", shadow: "0 0 10px #39ff14" },
    warning: { bg: "#f0e130", shadow: "0 0 10px #f0e130" },
    offline: { bg: "#ff0040", shadow: "0 0 10px #ff0040" },
  };

  return (
    <div className="flex items-center gap-2">
      <div
        className="w-2 h-2 rounded-full animate-pulse"
        style={{
          backgroundColor: colors[status].bg,
          boxShadow: colors[status].shadow,
        }}
      />
      <span className="text-xs text-gray-400 uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// HUD PANEL COMPONENT
// ═══════════════════════════════════════════════════════════════
function HUDPanel({
  title,
  children,
  className = "",
  accentColor = "blue",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  accentColor?: "blue" | "pink";
}) {
  const borderColor =
    accentColor === "pink"
      ? "rgba(255, 0, 128, 0.3)"
      : "rgba(0, 212, 255, 0.3)";
  const glowColor = accentColor === "pink" ? "#ff0080" : "#00d4ff";

  return (
    <div
      className={`relative bg-cyber-dark/60 backdrop-blur-md p-4 ${className}`}
      style={{
        border: `1px solid ${borderColor}`,
        boxShadow: `inset 0 0 30px rgba(0, 0, 0, 0.5)`,
      }}
    >
      {/* Corner decorations */}
      <div
        className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2"
        style={{ borderColor: glowColor }}
      />
      <div
        className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2"
        style={{ borderColor: glowColor }}
      />
      <div
        className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2"
        style={{ borderColor: glowColor }}
      />
      <div
        className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2"
        style={{ borderColor: glowColor }}
      />

      {/* Title bar */}
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/10">
        <div
          className="w-2 h-2"
          style={{ backgroundColor: glowColor, boxShadow: `0 0 8px ${glowColor}` }}
        />
        <span
          className="text-xs uppercase tracking-[0.2em] font-mono"
          style={{ color: glowColor }}
        >
          {title}
        </span>
        <div className="flex-1" />
        <span className="text-xs text-gray-500">[ SYS.OK ]</span>
      </div>

      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// GLITCH TEXT COMPONENT
// ═══════════════════════════════════════════════════════════════
function GlitchText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={`glitch relative ${className}`} data-text={text}>
      {text}
    </span>
  );
}

// ═══════════════════════════════════════════════════════════════
// TERMINAL LOG COMPONENT
// ═══════════════════════════════════════════════════════════════
function TerminalLog() {
  const logs = [
    { time: "00:00:01", type: "SYS", message: "Neural interface initialized" },
    { time: "00:00:02", type: "NET", message: "Secure connection established" },
    { time: "00:00:03", type: "DAT", message: "Loading user preferences..." },
    { time: "00:00:04", type: "GPU", message: "Rendering pipeline active" },
    { time: "00:00:05", type: "SYS", message: "All systems operational" },
  ];

  return (
    <div className="font-mono text-xs space-y-1">
      {logs.map((log, i) => (
        <div
          key={i}
          className="flex gap-2 opacity-0 animate-[slideUp_0.5s_ease_forwards]"
          style={{ animationDelay: `${i * 0.1 + 0.5}s` }}
        >
          <span className="text-gray-500">[{log.time}]</span>
          <span
            className={
              log.type === "SYS"
                ? "text-cyber-green"
                : log.type === "NET"
                  ? "text-cyber-blue"
                  : log.type === "GPU"
                    ? "text-cyber-pink"
                    : "text-cyber-yellow"
            }
          >
            {log.type}
          </span>
          <span className="text-gray-300">{log.message}</span>
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PROJECT CARD COMPONENT
// ═══════════════════════════════════════════════════════════════
function ProjectCard({
  title,
  description,
  tags,
  status,
  progress,
}: {
  title: string;
  description: string;
  tags: string[];
  status: "active" | "complete" | "pending";
  progress: number;
}) {
  const statusColors = {
    active: { bg: "#39ff14", text: "ACTIVE" },
    complete: { bg: "#00d4ff", text: "COMPLETE" },
    pending: { bg: "#f0e130", text: "PENDING" },
  };

  return (
    <div className="group relative bg-cyber-dark/40 border border-cyber-blue/20 p-4 hover:border-cyber-pink/50 transition-all duration-300 diagonal-cut">
      {/* Hover glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyber-blue/0 via-cyber-pink/5 to-cyber-blue/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-[family-name:var(--font-orbitron)] text-lg text-white group-hover:text-cyber-blue transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: statusColors[status].bg,
                boxShadow: `0 0 8px ${statusColors[status].bg}`,
              }}
            />
            <span className="text-xs text-gray-400">
              {statusColors[status].text}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-400 mb-4 leading-relaxed">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs px-2 py-1 bg-cyber-purple/50 text-cyber-blue border border-cyber-blue/30"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Progress */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">PROGRESS</span>
            <span className="text-cyber-blue">{progress}%</span>
          </div>
          <div className="cyber-progress" style={{ ["--progress" as string]: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// SKILL BAR COMPONENT
// ═══════════════════════════════════════════════════════════════
function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="group">
      <div className="flex justify-between mb-1">
        <span className="text-sm text-gray-300 group-hover:text-cyber-blue transition-colors">
          {name}
        </span>
        <span className="text-xs text-cyber-blue">{level}%</span>
      </div>
      <div className="h-1 bg-white/5 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyber-blue to-cyber-pink transition-all duration-1000"
          style={{
            width: `${level}%`,
            boxShadow: "0 0 10px #00d4ff, 0 0 20px #ff0080",
          }}
        />
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN PAGE COMPONENT
// ═══════════════════════════════════════════════════════════════
export default function CyberpunkPortfolio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useParticleSystem(canvasRef);

  const { displayText: heroText, isComplete: heroComplete } = useTypingEffect(
    "NEURAL INTERFACE SYSTEMS",
    80,
    500
  );

  const { displayText: subtitleText } = useTypingEffect(
    ">> INITIALIZING COMMAND CENTER...",
    40,
    2000
  );

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const projects = [
    {
      title: "NEXUS.AI",
      description:
        "Advanced neural network interface for real-time data processing and predictive analytics.",
      tags: ["AI/ML", "Python", "TensorFlow"],
      status: "active" as const,
      progress: 78,
    },
    {
      title: "GHOST PROTOCOL",
      description:
        "Encrypted communication platform with zero-knowledge proof architecture.",
      tags: ["Security", "Rust", "WebRTC"],
      status: "complete" as const,
      progress: 100,
    },
    {
      title: "SYNTHWAVE",
      description:
        "Procedural audio generation system using neural synthesis techniques.",
      tags: ["Audio", "WebGL", "WASM"],
      status: "pending" as const,
      progress: 34,
    },
  ];

  const skills = [
    { name: "Neural Networks", level: 92 },
    { name: "Quantum Computing", level: 78 },
    { name: "Cybersecurity", level: 88 },
    { name: "Data Architecture", level: 85 },
    { name: "System Design", level: 90 },
  ];

  return (
    <div className="min-h-screen bg-cyber-void relative overflow-hidden">
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-0 pointer-events-none"
      />

      {/* Grid Overlay */}
      <div className="grid-overlay" />

      {/* Scanlines */}
      <div className="scanlines" />

      {/* Noise texture */}
      <div className="fixed inset-0 bg-noise z-10" />

      {/* Main Content */}
      <div className="relative z-20">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border-2 border-cyber-blue flex items-center justify-center">
                <div className="w-3 h-3 bg-cyber-blue animate-pulse" />
              </div>
              <span className="font-[family-name:var(--font-orbitron)] text-cyber-blue text-sm tracking-wider">
                NEXUS
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              {["SYSTEMS", "PROJECTS", "NETWORK", "CONTACT"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-xs tracking-[0.2em] text-gray-400 hover:text-cyber-blue transition-colors chromatic-hover"
                >
                  {item}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <StatusIndicator status="online" label="CONNECTED" />
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-6xl mx-auto text-center">
            {/* System Status */}
            <div className="mb-8 flex justify-center gap-8 text-xs text-gray-500">
              <span>SYS.VER: 2.0.77</span>
              <span>|</span>
              <span>NODE: ALPHA-7</span>
              <span>|</span>
              <span className="text-cyber-green">STATUS: ONLINE</span>
            </div>

            {/* Main Title */}
            <h1 className="font-[family-name:var(--font-orbitron)] text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <GlitchText
                text={heroText}
                className="text-white neon-blue"
              />
              {!heroComplete && (
                <span className="text-cyber-blue animate-pulse">▊</span>
              )}
            </h1>

            {/* Subtitle with typing */}
            <p className="font-mono text-lg md:text-xl text-cyber-pink mb-8 h-8">
              {subtitleText}
              <span className="typing-cursor" />
            </p>

            {/* Decorative line */}
            <div className="flex items-center justify-center gap-4 mb-12">
              <div className="h-px w-20 bg-gradient-to-r from-transparent to-cyber-blue" />
              <div className="w-2 h-2 bg-cyber-blue rotate-45" />
              <div className="h-px w-40 bg-cyber-blue" />
              <div className="w-2 h-2 bg-cyber-pink rotate-45" />
              <div className="h-px w-20 bg-gradient-to-l from-transparent to-cyber-pink" />
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="cyber-button">
                <span className="relative z-10">ACCESS MAINFRAME</span>
              </button>
              <button className="cyber-button cyber-button-pink">
                <span className="relative z-10">VIEW PROTOCOLS</span>
              </button>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
              <div className="flex flex-col items-center gap-2 animate-bounce">
                <span className="text-xs text-gray-500 tracking-wider">
                  SCROLL
                </span>
                <div className="w-px h-8 bg-gradient-to-b from-cyber-blue to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard Grid */}
        <section id="systems" className="px-6 py-20">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="flex items-center gap-4 mb-12">
              <div className="h-px flex-1 bg-gradient-to-r from-cyber-blue/50 to-transparent" />
              <h2 className="font-[family-name:var(--font-orbitron)] text-2xl text-cyber-blue">
                SYSTEM_OVERVIEW
              </h2>
              <div className="h-px flex-1 bg-gradient-to-l from-cyber-pink/50 to-transparent" />
            </div>

            {/* HUD Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* System Status Panel */}
              <HUDPanel title="SYSTEM.STATUS" className="lg:col-span-1">
                <div className="space-y-4">
                  <DataBar label="CPU" value={mounted ? 67 : 0} color="blue" />
                  <DataBar label="Memory" value={mounted ? 82 : 0} color="pink" />
                  <DataBar label="Network" value={mounted ? 94 : 0} color="green" />
                  <DataBar label="Storage" value={mounted ? 45 : 0} color="blue" />
                </div>
              </HUDPanel>

              {/* Performance Metrics */}
              <HUDPanel title="PERFORMANCE.METRICS" accentColor="pink">
                <div className="flex justify-around">
                  <CircularProgress percent={mounted ? 89 : 0} label="Uptime" />
                  <CircularProgress percent={mounted ? 76 : 0} label="Efficiency" />
                  <CircularProgress percent={mounted ? 95 : 0} label="Security" />
                </div>
              </HUDPanel>

              {/* Terminal Log */}
              <HUDPanel title="TERMINAL.LOG" className="lg:row-span-2">
                <TerminalLog />
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="cyber-loading" />
                </div>
              </HUDPanel>

              {/* Quick Stats */}
              <HUDPanel title="QUICK.STATS" className="md:col-span-2 lg:col-span-2">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { label: "Active Sessions", value: "2,847", change: "+12%" },
                    { label: "Data Processed", value: "1.2 TB", change: "+8%" },
                    { label: "Queries/sec", value: "45.2K", change: "+23%" },
                    { label: "Latency", value: "12ms", change: "-5%" },
                  ].map((stat, i) => (
                    <div key={i} className="text-center">
                      <div className="text-2xl font-[family-name:var(--font-orbitron)] text-white mb-1">
                        {stat.value}
                      </div>
                      <div className="text-xs text-gray-400 mb-1">{stat.label}</div>
                      <div
                        className={`text-xs ${stat.change.startsWith("+") ? "text-cyber-green" : "text-cyber-pink"}`}
                      >
                        {stat.change}
                      </div>
                    </div>
                  ))}
                </div>
              </HUDPanel>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="px-6 py-20 bg-cyber-dark/30">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="flex items-center gap-4 mb-12">
              <div className="h-px flex-1 bg-gradient-to-r from-cyber-pink/50 to-transparent" />
              <h2 className="font-[family-name:var(--font-orbitron)] text-2xl text-cyber-pink">
                ACTIVE_PROTOCOLS
              </h2>
              <div className="h-px flex-1 bg-gradient-to-l from-cyber-blue/50 to-transparent" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, i) => (
                <ProjectCard key={i} {...project} />
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="network" className="px-6 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Skills Panel */}
              <HUDPanel title="CAPABILITY.MATRIX">
                <div className="space-y-6">
                  {skills.map((skill, i) => (
                    <SkillBar key={i} {...skill} />
                  ))}
                </div>
              </HUDPanel>

              {/* About Panel */}
              <HUDPanel title="OPERATOR.PROFILE" accentColor="pink">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 bg-cyber-purple border-2 border-cyber-pink flex items-center justify-center">
                      <span className="text-3xl text-cyber-pink">⟁</span>
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-orbitron)] text-xl text-white mb-1">
                        CYPHER.DEV
                      </h3>
                      <p className="text-sm text-cyber-blue">
                        Neural Architecture Specialist
                      </p>
                      <div className="flex gap-2 mt-2">
                        <StatusIndicator status="online" label="ACTIVE" />
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-400 leading-relaxed">
                    Specialized in neural interface design and quantum-encrypted
                    communication systems. Building the bridge between human
                    cognition and digital infrastructure since 2077.
                  </p>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                    <div className="text-center">
                      <div className="text-xl font-[family-name:var(--font-orbitron)] text-cyber-blue">
                        127
                      </div>
                      <div className="text-xs text-gray-500">PROJECTS</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-[family-name:var(--font-orbitron)] text-cyber-pink">
                        2.4M
                      </div>
                      <div className="text-xs text-gray-500">CONNECTIONS</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-[family-name:var(--font-orbitron)] text-cyber-green">
                        99.7%
                      </div>
                      <div className="text-xs text-gray-500">UPTIME</div>
                    </div>
                  </div>
                </div>
              </HUDPanel>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="px-6 py-20 bg-cyber-dark/30">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-[family-name:var(--font-orbitron)] text-3xl text-white mb-4">
              <span className="chromatic">ESTABLISH CONNECTION</span>
            </h2>
            <p className="text-gray-400 mb-8">
              Ready to interface? Initialize a secure channel.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="cyber-button w-full sm:w-auto">
                SEND TRANSMISSION
              </button>
              <button className="cyber-button cyber-button-pink w-full sm:w-auto">
                SCHEDULE UPLINK
              </button>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-6 mt-12">
              {["GITHUB", "LINKEDIN", "TWITTER", "DISCORD"].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="text-xs text-gray-500 hover:text-cyber-blue transition-colors tracking-wider"
                >
                  [{platform}]
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-8 border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xs text-gray-500">
              <span className="text-cyber-blue">NEXUS</span> // NEURAL INTERFACE
              SYSTEMS // 2077
            </div>
            <div className="text-xs text-gray-600">
              [ ENCRYPTED CONNECTION ACTIVE ]
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
              <span className="text-xs text-gray-500">ALL SYSTEMS NOMINAL</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
