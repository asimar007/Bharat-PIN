import { useEffect, useRef } from "react";
import createGlobe, { type COBEOptions } from "cobe";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import useMeasure from "react-use-measure";

import { cn } from "@/lib/utils";

const MOVEMENT_DAMPING = 1400;

// Rotation that puts longitude 79°E, the middle of India, at the front.
const INDIA_PHI = (3 * Math.PI) / 2 - (79 * Math.PI) / 180;

const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  devicePixelRatio: 2, // cobe multiplies width and height by this
  phi: INDIA_PHI,
  theta: 0.3,
  dark: 0,
  diffuse: 0.4,
  shading: 0, // flat colors, no halo
  mapSamples: 16000,
  mapBrightness: 1.2,
  mapFade: 0.3,
  baseColor: [247 / 255, 250 / 255, 252 / 255],
  mapColor: [141 / 255, 141 / 255, 141 / 255],
  markerColor: [0, 152 / 255, 242 / 255],
  glowColor: [1, 1, 1],
  markers: [
    { location: [14.5995, 120.9842], size: 0.012 },
    { location: [19.076, 72.8777], size: 0.04 },
    { location: [23.8103, 90.4125], size: 0.02 },
    { location: [30.0444, 31.2357], size: 0.028 },
    { location: [39.9042, 116.4074], size: 0.032 },
    { location: [-23.5505, -46.6333], size: 0.04 },
    { location: [19.4326, -99.1332], size: 0.04 },
    { location: [40.7128, -74.006], size: 0.04 },
    { location: [34.6937, 135.5022], size: 0.02 },
    { location: [41.0082, 28.9784], size: 0.024 },
  ],
};

export function Globe({ className }: { className?: string }) {
  const phiRef = useRef(INDIA_PHI);
  const reducedMotion = useReducedMotion();
  const [ref, { width }] = useMeasure(); // Measure the container width
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);

  const r = useMotionValue(0);
  const rs = useSpring(r, {
    mass: 1,
    damping: 30,
    stiffness: 100,
  });

  const updatePointerInteraction = (value: number | null) => {
    pointerInteracting.current = value;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value !== null ? "grabbing" : "grab";
    }
  };

  const updateMovement = (clientX: number) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current;
      pointerInteracting.current = clientX; // measure the next move from here, not from drag start
      r.set(r.get() + delta / MOVEMENT_DAMPING);
    }
  };

  useEffect(() => {
    // Wait for the width to be available (container rendered)
    const canvas = canvasRef.current;
    if (width === 0 || !canvas) return;

    const globe = createGlobe(canvas, {
      ...GLOBE_CONFIG,
      width,
      height: width,
    });

    // cobe v2 dropped onRender: drive frames ourselves, but only while the globe is on screen
    let frame = 0;
    const render = () => {
      if (!pointerInteracting.current && !reducedMotion) phiRef.current += 0.002;
      globe.update({
        phi: phiRef.current + rs.get(),
        width,
        height: width,
      });
      frame = requestAnimationFrame(render);
    };
    const observer = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      if (entries.at(-1)?.isIntersecting) frame = requestAnimationFrame(render);
    });
    observer.observe(canvas);

    setTimeout(() => (canvas.style.opacity = "1"), 0);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      globe.destroy();
    };
  }, [rs, width, reducedMotion]); // Re-run when width changes

  return (
    <div
      ref={ref} // Attach measure ref to the container
      className={cn(
        "absolute inset-0 mx-auto aspect-[1/1] w-full max-w-[600px]",
        className
      )}
    >
      <canvas
        className={cn(
          "size-full opacity-0 transition-opacity duration-500 [contain:layout_paint_size]"
        )}
        ref={canvasRef}
        onPointerDown={(e) => {
          updatePointerInteraction(e.clientX);
        }}
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) =>
          e.touches[0] && updateMovement(e.touches[0].clientX)
        }
      />
    </div>
  );
}
