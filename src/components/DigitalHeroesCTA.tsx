"use client";

import React from "react";
import { Sparkles } from "lucide-react";

interface DigitalHeroesCTAProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function DigitalHeroesCTA({ className = "", size = "md" }: DigitalHeroesCTAProps) {
  const sizeClasses = {
    sm: "px-4 py-1.5 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-7 py-3.5 text-base gap-2.5"
  };

  return (
    <a
      href="https://digitalheroesco.com"
      target="_blank"
      rel="noopener noreferrer"
      className={`relative inline-flex items-center justify-center p-[1px] overflow-hidden rounded-full font-medium transition-all duration-300 active:scale-95 hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(168,85,247,0.25)] group bg-gradient-to-r from-purple-600 via-zinc-400 to-blue-500 ${className}`}
      id="digital-heroes-cta"
    >
      {/* Dynamic Shine Overlay */}
      <span className="absolute top-0 left-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-10" />

      {/* Internal Glass Backdrop */}
      <span className={`relative flex items-center justify-center bg-[#09090b] text-zinc-100 rounded-full transition-all duration-300 group-hover:bg-transparent ${sizeClasses[size]}`}>
        <Sparkles className="w-4 h-4 text-purple-400 group-hover:text-white transition-colors duration-300 group-hover:animate-pulse" />
        <span className="tracking-wide group-hover:text-white transition-colors duration-300 font-semibold">
          Built for Digital Heroes
        </span>
      </span>
    </a>
  );
}
