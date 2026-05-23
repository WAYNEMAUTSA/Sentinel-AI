"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const trailPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Move dot cursor instantly
    const onMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top = e.clientY + "px";
      }
    };

    // Smooth lagging trail
    const animateTrail = () => {
      if (trailRef.current) {
        const curr = {
          x: parseFloat(trailRef.current.style.left || "0"),
          y: parseFloat(trailRef.current.style.top || "0"),
        };
        const dx = mousePos.current.x - curr.x;
        const dy = mousePos.current.y - curr.y;
        trailRef.current.style.left = curr.x + dx * 0.13 + "px";
        trailRef.current.style.top = curr.y + dy * 0.13 + "px";
      }
      rafRef.current = requestAnimationFrame(animateTrail);
    };

    // Detect hoverable elements
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("button, a, [data-hover], input, textarea")) {
        setHovering(true);
      }
    };
    const onOut = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!t.closest("button, a, [data-hover], input, textarea")) {
        setHovering(false);
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);
    rafRef.current = requestAnimationFrame(animateTrail);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* Main dot */}
      <div
        ref={cursorRef}
        className={`cursor ${hovering ? "hovering" : ""}`}
      />
      {/* Lagging ring */}
      <div
        ref={trailRef}
        className={`cursor-trail ${hovering ? "hovering" : ""}`}
      />
    </>
  );
}