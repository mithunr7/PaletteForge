"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { Color, isLightTextNeeded } from "../utils/paletteEngine";

interface ColorPaletteCardProps {
  color: Color;
  index: number;
}

export default function ColorPaletteCard({ color, index }: ColorPaletteCardProps) {
  const [copied, setCopied] = useState(false);
  const isLightText = isLightTextNeeded(color.hex);
  
  const textColorClass = isLightText ? "text-white" : "text-zinc-950";
  const subTextColorClass = isLightText ? "text-white/60" : "text-zinc-950/60";
  const iconColorClass = isLightText ? "text-white/40 group-hover:text-white" : "text-zinc-950/40 group-hover:text-zinc-950";

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(color.hex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy color: ", err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, scale: 1.01 }}
      onClick={handleCopy}
      style={{ backgroundColor: color.hex }}
      className={`relative w-full h-[320px] md:h-[500px] flex flex-col justify-between p-8 rounded-3xl cursor-pointer group shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-shadow duration-300 hover:shadow-[0_20px_45px_rgba(0,0,0,0.5)]`}
    >
      {/* Top section: Index & Copy Button */}
      <div className="flex justify-between items-start">
        <span className={`text-xs font-mono px-2.5 py-1 rounded-full border bg-white/5 backdrop-blur-sm ${
          isLightText ? "border-white/10 text-white/70" : "border-zinc-950/10 text-zinc-950/70"
        }`}>
          0{index + 1}
        </span>
        <button
          onClick={handleCopy}
          className={`p-2.5 rounded-full border transition-all duration-300 ${
            isLightText
              ? "border-white/10 bg-white/5 hover:bg-white/10 text-white"
              : "border-zinc-950/10 bg-zinc-950/5 hover:bg-zinc-950/10 text-zinc-950"
          }`}
          aria-label="Copy color code"
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-400 animate-scale" />
          ) : (
            <Copy className={`w-4 h-4 transition-colors duration-200 ${iconColorClass}`} />
          )}
        </button>
      </div>

      {/* Middle section: Color Name */}
      <div className="text-center my-auto flex flex-col items-center">
        <h3 className={`text-xl md:text-2xl font-bold tracking-tight mb-2 text-center break-words max-w-[200px] ${textColorClass}`}>
          {color.name}
        </h3>
        <p className={`text-sm md:text-base font-mono tracking-wider ${subTextColorClass}`}>
          {color.hex}
        </p>
        <p className={`text-xs md:text-sm font-mono tracking-wide mt-1 ${subTextColorClass}`}>
          {color.rgb}
        </p>
      </div>

      {/* Bottom section: Color explanation capsule */}
      <div
        className={`mt-auto p-4 rounded-2xl border text-xs leading-relaxed ${
          isLightText
            ? "bg-[#09090b]/40 border-white/5 text-zinc-300"
            : "bg-white/40 border-zinc-950/5 text-zinc-800"
        } backdrop-blur-md opacity-80 group-hover:opacity-100 transition-opacity duration-300`}
      >
        <p className="font-sans line-clamp-3 md:line-clamp-4">
          {color.explanation}
        </p>
      </div>

      {/* Click feedback overlay */}
      {copied && (
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] rounded-3xl flex items-center justify-center pointer-events-none">
          <div className="bg-[#09090b]/90 text-white px-5 py-2.5 rounded-full border border-white/10 text-sm font-semibold flex items-center gap-2 shadow-2xl scale-110 transition-transform duration-300">
            <Check className="w-4 h-4 text-emerald-400" />
            Copied Hex Code
          </div>
        </div>
      )}
    </motion.div>
  );
}
