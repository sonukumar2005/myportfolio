"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SiGithub } from "react-icons/si";
import { config } from "@/data/config";
import { cn } from "@/lib/utils";

const PHOTO = "/assets/sonu.webp";

// Change these two to make the background photo clearer or fainter.
const OPACITY = 0.3; // 0 = invisible, 1 = solid
const BLUR = 2.5; // pixels, 0 = sharp

const FADE = "linear-gradient(to bottom, black 62%, transparent 98%)";

/**
 * A faint 3D photo behind the name and keyboard. On scroll it shrinks
 * into a clear GitHub button in the bottom-right corner.
 */
export default function HeroPhoto({ show }: { show: boolean }) {
  const box = useRef<HTMLAnchorElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [mini, setMini] = useState(false);

  useEffect(() => setMounted(true), []);

  // position: large and centred in the home section, small in the corner after it
  useEffect(() => {
    if (!mounted) return;
    const place = () => {
      const el = box.current;
      if (!el) return;
      const isMini = window.scrollY > window.innerHeight * 0.3;
      setMini(isMini);
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const small = vw < 768 ? 60 : 84;
      const gap = vw < 768 ? 12 : 24;
      const height = Math.min(vh * 0.94, vw * 1.25);
      const width = height * 0.8;
      Object.assign(el.style, {
        left: `${isMini ? vw - small - gap : (vw - width) / 2}px`,
        top: `${isMini ? vh - small - gap : vh - height}px`,
        width: `${isMini ? small : width}px`,
        height: `${isMini ? small : height}px`,
      });
    };
    place();
    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place);
      window.removeEventListener("resize", place);
    };
  }, [mounted]);

  // 3D motion: sways by itself and follows the mouse
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (mini || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.transform = "";
      return;
    }
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };
    const tick = (time: number) => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      const sway = Math.sin(time / 1600);
      el.style.transform = `rotateY(${x * 34 + sway * 9}deg) rotateX(${-y * 18}deg) translateY(${Math.sin(time / 2100) * 8}px)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, [mounted, mini]);

  if (!mounted) return null;

  return createPortal(
    <a
      ref={box}
      href={config.social.github}
      target="_blank"
      rel="noreferrer"
      aria-label={`${config.author} on GitHub`}
      tabIndex={mini ? 0 : -1}
      className={cn(
        "fixed block [perspective:900px] [transition:left_.7s,top_.7s,width_.7s,height_.7s,opacity_.6s] motion-reduce:transition-none",
        mini ? "z-40" : "pointer-events-none -z-[1]",
        !show && "opacity-0"
      )}
    >
      <div ref={stage} className="relative h-full w-full [transform-style:preserve-3d]">
        {/* back layer: coloured glow */}
        <div
          className={cn(
            "absolute transition-all duration-700",
            mini
              ? "inset-0 rounded-full border border-white/20 bg-gradient-to-br from-sky-500 via-violet-600 to-fuchsia-600 shadow-[0_0_35px_rgba(139,92,246,.45)]"
              : "inset-[8%] rounded-full bg-violet-600/25 blur-3xl [transform:translateZ(-140px)]"
          )}
        />
        {/* middle layer: soft shadow copy, gives the depth */}
        {!mini && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={PHOTO}
            alt=""
            className="absolute inset-0 h-full w-full object-contain object-bottom [transform:translateZ(-70px)_scale(1.08)]"
            style={{ opacity: OPACITY * 0.5, filter: "blur(10px) brightness(.8) sepia(1) hue-rotate(215deg) saturate(3)", maskImage: FADE }}
          />
        )}
        {/* front layer: you */}
        <div className={cn("absolute inset-0 [transform:translateZ(50px)]", mini && "overflow-hidden rounded-full")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PHOTO}
            alt={config.author}
            className={cn(
              "h-full w-full transition-[opacity,filter] duration-700",
              mini ? "origin-[50%_18%] scale-[1.7] object-cover object-top" : "object-contain object-bottom"
            )}
            style={mini ? undefined : { opacity: OPACITY, filter: `blur(${BLUR}px)`, maskImage: FADE }}
          />
        </div>
        {mini && (
          <span className="absolute -bottom-1 -left-1 flex h-7 w-7 items-center justify-center rounded-full bg-black text-white ring-2 ring-white [transform:translateZ(60px)]">
            <SiGithub size={16} />
          </span>
        )}
      </div>
    </a>,
    document.body
  );
}