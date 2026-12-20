import { useEffect, useRef } from "react";

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  windX: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  opacity: number;
  tint: string;
}

function createFlake(width: number, height: number, scatterY: boolean): Snowflake {
  const depth = Math.random();
  const radius = depth < 0.55 ? 0.9 + Math.random() * 1.1 : depth < 0.88 ? 1.9 + Math.random() * 1.2 : 3.0 + Math.random() * 1.5;
  const speedY = 18 + radius * 14 + Math.random() * 14;
  const opacity = depth < 0.55 ? 0.22 + Math.random() * 0.22 : depth < 0.88 ? 0.42 + Math.random() * 0.28 : 0.62 + Math.random() * 0.28;

  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : -radius - Math.random() * 40,
    radius,
    speedY,
    windX: (Math.random() - 0.35) * 14,
    swayAmp: 8 + Math.random() * 18,
    swaySpeed: 0.45 + Math.random() * 0.85,
    phase: Math.random() * Math.PI * 2,
    opacity,
    tint: Math.random() > 0.3 ? "255, 255, 255" : "224, 240, 255",
  };
}

export default function ChristmasSnow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes: Snowflake[] = [];
    let frameId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 768 ? 38 : Math.min(90, Math.max(55, Math.floor((width * height) / 20000)));
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(width, height, true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    const render = (now: number) => {
      frameId = window.requestAnimationFrame(render);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const flake = flakes[i];
        flake.phase += flake.swaySpeed * dt;
        flake.y += flake.speedY * dt;
        flake.x += (flake.windX + Math.sin(flake.phase) * flake.swayAmp) * dt;

        if (flake.y - flake.radius > height) {
          flakes[i] = createFlake(width, height, false);
          continue;
        }
        if (flake.x > width + flake.radius) {
          flake.x = -flake.radius;
        } else if (flake.x < -flake.radius) {
          flake.x = width + flake.radius;
        }

        if (flake.radius >= 3) {
          const glow = ctx.createRadialGradient(
            flake.x,
            flake.y,
            0,
            flake.x,
            flake.y,
            flake.radius * 1.6,
          );
          glow.addColorStop(0, `rgba(${flake.tint}, ${flake.opacity})`);
          glow.addColorStop(0.55, `rgba(${flake.tint}, ${flake.opacity * 0.45})`);
          glow.addColorStop(1, `rgba(${flake.tint}, 0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius * 1.6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${flake.tint}, ${flake.opacity})`;
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        ctx.clearRect(0, 0, width, height);
      } else if (!frameId) {
        lastTime = performance.now();
        frameId = window.requestAnimationFrame(render);
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);
    frameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      motionQuery.removeEventListener("change", handleMotionChange);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
}
