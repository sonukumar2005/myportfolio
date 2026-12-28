"use client";

import React from "react";
import { Button } from "../ui/button";
import { SiGithub, SiLeetcode, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  { name: "GitHub", href: config.social.github, Icon: SiGithub },
  { name: "LinkedIn", href: config.social.linkedin, Icon: SiLinkedin },
  { name: "LeetCode", href: config.social.leetcode, Icon: SiLeetcode },
];

const SocialMediaButtons = () => (
  <div className="z-10">
    {BUTTONS.map(({ name, href, Icon }) => (
      <Link href={href} key={name} target="_blank" aria-label={name}>
        <Button variant={"ghost"}><Icon size={24} /></Button>
      </Link>
    ))}
  </div>
);

export default SocialMediaButtons;
