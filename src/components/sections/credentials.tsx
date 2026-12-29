"use client";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { ACHIEVEMENTS, CERTIFICATES, EDUCATION } from "@/data/resume";
import { cn } from "@/lib/utils";
import LeetCodeSnake from "../leetcode-snake";
import leetcode from "@/data/leetcode.json";

const CARD = "rounded-xl border border-border bg-white/70 p-5 backdrop-blur-sm transition-[transform,border-color] duration-300 dark:bg-black/60";
const HOVER = "hover:-translate-y-1 hover:border-foreground/40";

const Block = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-24 py-20">
    <h2 className="mb-12 text-center text-3xl font-bold md:text-6xl">{title}</h2>
    {children}
  </section>
);

/** Education, certificates and achievements. The 3D keyboard steps aside here. */
const CredentialsSection = () => (
  <div id="about" className="mx-auto max-w-5xl px-4">
    <Block id="education" title="Education">
      <ol className="relative ml-3 space-y-6 border-l border-border pl-8">
        {EDUCATION.map((item) => (
          <li key={item.school} className="relative">
            <span className="absolute -left-[45px] top-5 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background">
              <GraduationCap className="h-3.5 w-3.5" />
            </span>
            <div className={cn(CARD, HOVER)}>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{item.period}</p>
              <h3 className="mt-2 text-lg font-semibold md:text-xl">{item.school}</h3>
              <p className="text-sm text-muted-foreground">{item.place}</p>
              <p className="mt-2">{item.degree} · <strong>{item.score}</strong></p>
            </div>
          </li>
        ))}
      </ol>
    </Block>

    <Block id="certificates" title="Certificates">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATES.map((item) => (
          <li key={item.title} className="flex">
            <Link href={item.url} target="_blank" rel="noreferrer" className={cn(CARD, HOVER, "group flex w-full flex-col")}>
              <span className="flex items-center justify-between">
                <Award className="h-6 w-6" />
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.issuer} · {item.date}</p>
              {item.detail && <p className="mt-3 text-xs text-muted-foreground">{item.detail}</p>}
              <span className="mt-auto pt-4 text-xs underline underline-offset-4">View certificate</span>
            </Link>
          </li>
        ))}
      </ul>
    </Block>

    <Block id="achievements" title="Achievements">
      <div className="mb-12 text-center">
        <p className="font-display text-6xl font-bold">{leetcode.solved || ACHIEVEMENTS[0].stat}</p>
        <p className="mt-2 text-muted-foreground">coding problems solved</p>
        <div className="mt-8">
          <LeetCodeSnake />
        </div>
        <Link href={ACHIEVEMENTS[0].url!} target="_blank" rel="noreferrer" className="mt-6 inline-block text-xs underline underline-offset-4">
          {ACHIEVEMENTS[0].link}
        </Link>
      </div>

      <ul className="mx-auto grid max-w-md gap-4">
        {ACHIEVEMENTS.slice(1).map((item) => (
          <li key={item.title} className={cn(CARD, "text-center")}>
            <p className="font-display text-6xl font-bold">{item.stat}</p>
            <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
          </li>
        ))}
      </ul>
    </Block>
  </div>
);

export default CredentialsSection;
