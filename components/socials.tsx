"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export function Socials() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.author.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.author.email}`;
    }
  };
  return (
    <ul className="socials">
      <li>
        <a href={`mailto:${site.author.email}`}>{site.author.email}</a>
        <button type="button" onClick={copy} aria-live="polite">{copied ? "已複製" : "複製"}</button>
      </li>
      <li><a href={site.author.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
      <li><a href={site.author.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
    </ul>
  );
}
