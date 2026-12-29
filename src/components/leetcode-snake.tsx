"use client";

import React, { useEffect, useRef } from "react";
import data from "@/data/leetcode.json";

const ROWS = 7;
const SIZE = 15;
const DAY = 86400000;
const SNAKE = "#38bdf8";
const LEVELS = ["#312e81", "#4f46e5", "#8b5cf6", "#c4b5fd"];
const EMPTY = { dark: "#161e2e", light: "#e2e8f0" };

/** Turns LeetCode's {unixSeconds: count} into week columns ending on the last update. */
function buildWeeks() {
  const calendar = data.calendar as Record<string, number>;
  const counts = new Map(Object.entries(calendar).map(([t, n]) => [Math.floor((Number(t) * 1000) / DAY), n]));
  if (!counts.size || !data.updated) return [];
  const end = Math.floor(Date.parse(data.updated) / DAY);
  let day = end - 364;
  day -= new Date(day * DAY).getUTCDay(); // start on a Sunday
  const weeks: number[][] = [];
  for (; day <= end; day++) {
    if (new Date(day * DAY).getUTCDay() === 0) weeks.push([]);
    const n = counts.get(day) ?? 0;
    weeks[weeks.length - 1].push(n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4);
  }
  return weeks;
}

const weeks = buildWeeks();

export default function LeetCodeSnake() {
  const ref = useRef<HTMLCanvasElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = weeks.length * SIZE * ratio;
    canvas.height = ROWS * SIZE * ratio;
    g.scale(ratio, ratio);

    let grid: number[][], snake: [number, number][], grow: number, rest: number;
    const reset = () => {
      grid = weeks.map((w) => [...w]);
      snake = [[0, 0]];
      grow = 4;
      rest = 0;
    };
    const box = (x: number, y: number, pad: number, color: string, radius: number) => {
      g.fillStyle = color;
      g.beginPath();
      g.roundRect(x * SIZE + pad, y * SIZE + pad, SIZE - 2 * pad, SIZE - 2 * pad, radius);
      g.fill();
    };
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => {
      const empty = document.documentElement.classList.contains("dark") ? EMPTY.dark : EMPTY.light;
      g.clearRect(0, 0, weeks.length * SIZE, ROWS * SIZE);
      grid.forEach((col, x) => col.forEach((v, y) => box(x, y, 1.5, v ? LEVELS[v - 1] : empty, 3)));
      if (calm) return;
      for (let i = snake.length - 1; i >= 0; i--) box(snake[i][0], snake[i][1], i ? 1.5 : 0, SNAKE, i ? 4 : 6);
      const [x, y] = snake[0];
      g.fillStyle = "#020617";
      for (const eye of [4, 11]) {
        g.beginPath();
        g.arc(x * SIZE + eye, y * SIZE + 5, 1.7, 0, 7);
        g.fill();
      }
    };
    // head for the nearest contribution, leftmost weeks first
    const step = () => {
      let [x, y] = snake[0];
      let target: [number, number] | null = null;
      let best = Infinity;
      grid.forEach((col, i) =>
        col.forEach((v, j) => {
          const distance = Math.abs(i - x) + Math.abs(j - y) + i * 0.6;
          if (v && distance < best) {
            best = distance;
            target = [i, j];
          }
        })
      );
      if (!target) {
        if (++rest > 25) reset();
        return;
      }
      const [tx, ty] = target as [number, number];
      if (x !== tx) x += Math.sign(tx - x);
      else y += Math.sign(ty - y);
      snake.unshift([x, y]);
      if (grid[x]?.[y]) {
        grid[x][y] = 0;
        if (snake.length + grow < 14) grow++;
      }
      if (grow > 0) grow--;
      else snake.pop();
    };

    reset();
    draw();
    // only animate while it is on screen
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    observer.observe(canvas);
    const timer = window.setInterval(() => {
      if (!visible) return;
      if (!paused.current && !calm) step();
      draw();
    }, 80);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, []);

  if (!weeks.length) return null;

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="LeetCode submissions over the past year"
      title="Click to pause"
      onClick={() => (paused.current = !paused.current)}
      className="mx-auto h-auto max-w-full cursor-pointer"
      style={{ width: weeks.length * SIZE }}
    />
  );
}
