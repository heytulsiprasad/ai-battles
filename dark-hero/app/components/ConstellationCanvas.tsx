"use client";

import { useEffect, useRef, useCallback } from "react";

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: "green" | "white";
  layer: number;
  pulseSpeed: number;
  pulseOffset: number;
}

interface MousePosition {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
}

export default function ConstellationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<MousePosition>({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const animationRef = useRef<number>(0);
  const rippleRef = useRef<{ x: number; y: number; radius: number; opacity: number }[]>([]);

  const createParticles = useCallback((width: number, height: number) => {
    const particles: Particle[] = [];
    const particleCount = Math.floor((width * height) / 8000);

    // Create clustered regions for constellation effect
    const clusterCenters = [
      { x: width * 0.15, y: height * 0.3 },
      { x: width * 0.7, y: height * 0.2 },
      { x: width * 0.85, y: height * 0.6 },
      { x: width * 0.3, y: height * 0.75 },
      { x: width * 0.6, y: height * 0.85 },
    ];

    for (let i = 0; i < particleCount; i++) {
      let x: number, y: number;

      // 40% of particles cluster around centers
      if (Math.random() < 0.4) {
        const cluster = clusterCenters[Math.floor(Math.random() * clusterCenters.length)];
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 150 + 20;
        x = cluster.x + Math.cos(angle) * distance;
        y = cluster.y + Math.sin(angle) * distance;
      } else {
        x = Math.random() * width;
        y = Math.random() * height;
      }

      const layer = Math.random() < 0.3 ? 0 : Math.random() < 0.6 ? 1 : 2;
      const isGreen = Math.random() < 0.35;

      particles.push({
        x,
        y,
        baseX: x,
        baseY: y,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        size: layer === 0 ? Math.random() * 1.5 + 0.5 : layer === 1 ? Math.random() * 2 + 1 : Math.random() * 3 + 1.5,
        opacity: layer === 0 ? 0.3 : layer === 1 ? 0.5 : 0.8,
        color: isGreen ? "green" : "white",
        layer,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    return particles;
  }, []);

  const drawParticle = useCallback(
    (ctx: CanvasRenderingContext2D, particle: Particle, time: number) => {
      const pulse = Math.sin(time * particle.pulseSpeed + particle.pulseOffset) * 0.3 + 0.7;
      const currentOpacity = particle.opacity * pulse;

      const baseColor = particle.color === "green" ? "0, 255, 136" : "255, 255, 255";
      const glowColor = particle.color === "green" ? "0, 255, 136" : "200, 220, 255";

      // Outer glow
      const gradient = ctx.createRadialGradient(
        particle.x,
        particle.y,
        0,
        particle.x,
        particle.y,
        particle.size * 4
      );
      gradient.addColorStop(0, `rgba(${glowColor}, ${currentOpacity * 0.8})`);
      gradient.addColorStop(0.3, `rgba(${glowColor}, ${currentOpacity * 0.3})`);
      gradient.addColorStop(1, `rgba(${glowColor}, 0)`);

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size * 4, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Core
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${baseColor}, ${currentOpacity})`;
      ctx.fill();
    },
    []
  );

  const drawConnections = useCallback(
    (ctx: CanvasRenderingContext2D, particles: Particle[]) => {
      const connectionDistance = 120;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance && particles[i].layer === particles[j].layer) {
            const opacity = (1 - distance / connectionDistance) * 0.15;
            const isGreenConnection = particles[i].color === "green" || particles[j].color === "green";

            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = isGreenConnection
              ? `rgba(0, 255, 136, ${opacity})`
              : `rgba(255, 255, 255, ${opacity * 0.5})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    },
    []
  );

  const drawRipples = useCallback((ctx: CanvasRenderingContext2D) => {
    rippleRef.current = rippleRef.current.filter((ripple) => {
      ripple.radius += 2;
      ripple.opacity -= 0.015;

      if (ripple.opacity <= 0) return false;

      ctx.beginPath();
      ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 255, 136, ${ripple.opacity})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      return true;
    });
  }, []);

  const animate = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      const time = Date.now();

      // Smooth mouse following
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Update and draw particles
      particlesRef.current.forEach((particle) => {
        // Drift movement
        particle.baseX += particle.vx;
        particle.baseY += particle.vy;

        // Wrap around edges
        if (particle.baseX < -50) particle.baseX = width + 50;
        if (particle.baseX > width + 50) particle.baseX = -50;
        if (particle.baseY < -50) particle.baseY = height + 50;
        if (particle.baseY > height + 50) particle.baseY = -50;

        // Parallax based on mouse position
        const parallaxStrength = (particle.layer + 1) * 15;
        const centerX = width / 2;
        const centerY = height / 2;
        const offsetX = ((mouseRef.current.x - centerX) / centerX) * parallaxStrength;
        const offsetY = ((mouseRef.current.y - centerY) / centerY) * parallaxStrength;

        particle.x = particle.baseX + offsetX;
        particle.y = particle.baseY + offsetY;

        drawParticle(ctx, particle, time);
      });

      // Draw connections between nearby particles
      drawConnections(ctx, particlesRef.current);

      // Draw ripple effects
      drawRipples(ctx);

      animationRef.current = requestAnimationFrame(() => animate(ctx, width, height));
    },
    [drawParticle, drawConnections, drawRipples]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particlesRef.current = createParticles(canvas.width, canvas.height);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };

    const handleClick = (e: MouseEvent) => {
      rippleRef.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        opacity: 0.6,
      });
    };

    handleResize();
    mouseRef.current = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      targetX: window.innerWidth / 2,
      targetY: window.innerHeight / 2,
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);

    animate(ctx, canvas.width, canvas.height);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      cancelAnimationFrame(animationRef.current);
    };
  }, [createParticles, animate]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-auto"
      style={{ background: "#050505" }}
    />
  );
}
