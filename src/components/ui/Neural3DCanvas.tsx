"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
  color: string;
  size: number;
}

/**
 * Interactive 3D Geodesic Neural Lattice rendered on HTML5 Canvas using real
 * 3D perspective projection and mouse-coupled camera rotation.
 */
export function Neural3DCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let targetRotX = 0.28;
    let targetRotY = 0.4;
    let currentRotX = 0.28;
    let currentRotY = 0.4;

    // Build Fibonacci sphere vertices for clean 3D neural lattice
    const nodeCount = 54;
    const baseRadius = 175;
    const nodes: Point3D[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      // Alternate outer shell and inner core layer for 3D depth
      const layerScale = i % 4 === 0 ? 0.62 : 1;
      nodes.push({
        x: x * baseRadius * layerScale,
        y: y * baseRadius * layerScale,
        z: z * baseRadius * layerScale,
        color:
          i % 3 === 0
            ? "#C8FF00"
            : i % 3 === 1
              ? "#A78BFA"
              : "#22D3EE",
        size: i % 4 === 0 ? 3.2 : 2.3,
      });
    }

    // Precompute neighbor edges in 3D Euclidean space
    const edges: [number, number][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 118) {
          edges.push([i, j]);
        }
      }
    }

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      targetRotY = nx * 0.9;
      targetRotX = -ny * 0.7;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let autoAngle = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        autoAngle += 0.0032;
      }

      currentRotX += (targetRotX - currentRotX) * 0.04;
      currentRotY += (targetRotY + autoAngle - currentRotY) * 0.04;

      const cosX = Math.cos(currentRotX);
      const sinX = Math.sin(currentRotX);
      const cosY = Math.cos(currentRotY);
      const sinY = Math.sin(currentRotY);

      const focal = 460;
      const centerX = width / 2;
      const centerY = height / 2;
      const scaleFactor = Math.min(width, height) / 460;

      const projected = nodes.map((p) => {
        const px = p.x * scaleFactor;
        const py = p.y * scaleFactor;
        const pz = p.z * scaleFactor;

        // Rotate around Y
        const x1 = px * cosY - pz * sinY;
        const z1 = pz * cosY + px * sinY;

        // Rotate around X
        const y2 = py * cosX - z1 * sinX;
        const z2 = z1 * cosX + py * sinX;

        const perspective = focal / (focal + z2 + 120);
        return {
          sx: centerX + x1 * perspective,
          sy: centerY + y2 * perspective,
          z: z2,
          scale: perspective,
          color: p.color,
          size: p.size,
        };
      });

      // Draw orbital 3D rings
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(currentRotY * 0.35);
      ctx.strokeStyle = "rgba(139, 92, 246, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(
        0,
        0,
        210 * scaleFactor,
        68 * scaleFactor,
        0.35,
        0,
        Math.PI * 2
      );
      ctx.stroke();

      ctx.strokeStyle = "rgba(200, 255, 0, 0.14)";
      ctx.beginPath();
      ctx.ellipse(
        0,
        0,
        225 * scaleFactor,
        74 * scaleFactor,
        -0.55,
        0,
        Math.PI * 2
      );
      ctx.stroke();
      ctx.restore();

      // Draw edges
      for (let e = 0; e < edges.length; e++) {
        const [i, j] = edges[e];
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.z + b.z) * 0.5;
        const depthAlpha = Math.max(0.05, Math.min(0.42, 0.28 - avgZ / 720));

        ctx.strokeStyle =
          e % 3 === 0
            ? `rgba(200, 255, 0, ${depthAlpha})`
            : `rgba(167, 139, 250, ${depthAlpha})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Depth-sort vertices back-to-front
      const sorted = [...projected].sort((a, b) => b.z - a.z);
      for (const pt of sorted) {
        const alpha = Math.max(0.2, Math.min(1, 0.72 - pt.z / 360));
        const radius = Math.max(1.2, pt.size * pt.scale * 1.25);

        ctx.globalAlpha = alpha * 0.3;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, radius * 2.7, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`h-full w-full ${className}`}
    />
  );
}
