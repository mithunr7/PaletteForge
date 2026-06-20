"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  Download,
  Bookmark,
  RefreshCw,
  Info,
  Flame,
  LayoutGrid,
  Heart,
  ExternalLink,
  ChevronDown,
  Paintbrush
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactSection from "../components/ContactSection";
import ColorPaletteCard from "../components/ColorPaletteCard";
import DigitalHeroesCTA from "../components/DigitalHeroesCTA";
import {
  generatePalette,
  TRENDING_PALETTES,
  ColorPalette,
  isLightTextNeeded
} from "../utils/paletteEngine";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [activeVariation, setActiveVariation] = useState("All");
  const [currentPalette, setCurrentPalette] = useState<ColorPalette>(TRENDING_PALETTES[0]);
  const [savedPalettes, setSavedPalettes] = useState<ColorPalette[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  
  // Success states for toast triggers
  const [copyHexesSuccess, setCopyHexesSuccess] = useState(false);
  const [copyAllSuccess, setCopyAllSuccess] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const variations = [
    "All",
    "Luxury",
    "Modern",
    "Corporate",
    "Creative",
    "Cyberpunk",
    "Nature",
    "Premium",
    "Startup",
    "Dark Mode",
    "Minimalist"
  ];

  // Steps for loading sequence
  const loadingSteps = [
    "Analyzing brand semantics...",
    "Querying design tokens database...",
    "Harmonizing tone contrast parameters...",
    "Rendering premium color cards..."
  ];

  // Pre-load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("paletteforge_saved");
    if (saved) {
      setSavedPalettes(JSON.parse(saved));
    } else {
      // Seed inspiration gallery with some trending designs
      const initialSeeds = [TRENDING_PALETTES[1], TRENDING_PALETTES[2], TRENDING_PALETTES[4]];
      setSavedPalettes(initialSeeds);
      localStorage.setItem("paletteforge_saved", JSON.stringify(initialSeeds));
    }
  }, []);

  const handleGenerate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    setIsGenerating(true);
    setGenerationStep(0);

    // Simulate AI thinking and multi-step pipeline
    const stepInterval = setInterval(() => {
      setGenerationStep((prev) => {
        if (prev >= loadingSteps.length - 1) {
          clearInterval(stepInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 600);

    setTimeout(() => {
      const generated = generatePalette(prompt, activeVariation);
      setCurrentPalette(generated);
      setIsGenerating(false);
      
      // Auto scroll to generator workspace
      const workspace = document.getElementById("workspace");
      if (workspace) {
        workspace.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 2500);
  };

  const selectTrending = (palette: ColorPalette) => {
    setCurrentPalette(palette);
    setPrompt(palette.prompt);
    setActiveVariation(palette.colors[0].name.toLowerCase().includes("aubergine") ? "Luxury" : palette.variation);
    
    const workspace = document.getElementById("workspace");
    if (workspace) {
      workspace.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCopyHexes = async () => {
    const codes = currentPalette.colors.map(c => c.hex).join(", ");
    try {
      await navigator.clipboard.writeText(codes);
      setCopyHexesSuccess(true);
      setTimeout(() => setCopyHexesSuccess(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCopyEntirePalette = async () => {
    let text = `PaletteForge AI - "${currentPalette.prompt}" (${currentPalette.variation} Theme)\n\n`;
    currentPalette.colors.forEach((c, i) => {
      text += `Color ${i + 1}: ${c.name} | ${c.hex} | ${c.rgb}\nRationale: ${c.explanation}\n\n`;
    });
    text += `Why This Palette Works:\n`;
    text += `- Psychology: ${currentPalette.explanation.psychology}\n`;
    text += `- Branding: ${currentPalette.explanation.branding}\n`;
    text += `- Perception: ${currentPalette.explanation.perception}\n`;
    text += `- Relevance: ${currentPalette.explanation.relevance}\n`;
    
    try {
      await navigator.clipboard.writeText(text);
      setCopyAllSuccess(true);
      setTimeout(() => setCopyAllSuccess(false), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDownloadJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(currentPalette, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    const filename = `${currentPalette.prompt.toLowerCase().replace(/[^a-z0-9]/g, "_")}_palette.json`;
    downloadAnchor.setAttribute("download", filename);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // HTML5 Canvas card exporter
  const handleDownloadPNG = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 700;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fill general dark background
    ctx.fillStyle = "#09090b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Title Header Area
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText("PaletteForge AI", 60, 70);

    ctx.fillStyle = "#8b5cf6"; // Purple accent
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("AI GENERATED COLOR COMPASS", 60, 110);

    ctx.fillStyle = "#a1a1aa"; // Zinc subtitle
    ctx.font = "italic 18px sans-serif";
    ctx.fillText(`Prompt: "${currentPalette.prompt}"  |  Theme: ${currentPalette.variation}`, 60, 140);

    // Draw 5 color blocks horizontally
    const cardWidth = 216;
    const cardHeight = 400;
    const startX = 60;
    const startY = 180;
    const gap = 20;

    currentPalette.colors.forEach((color, idx) => {
      const x = startX + idx * (cardWidth + gap);
      const y = startY;

      // Draw color card container
      ctx.fillStyle = color.hex;
      
      // Rounded card shape drawer helper
      const radius = 16;
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + cardWidth - radius, y);
      ctx.quadraticCurveTo(x + cardWidth, y, x + cardWidth, y + radius);
      ctx.lineTo(x + cardWidth, y + cardHeight - radius);
      ctx.quadraticCurveTo(x + cardWidth, y + cardHeight, x + cardWidth - radius, y + cardHeight);
      ctx.lineTo(x + radius, y + cardHeight);
      ctx.quadraticCurveTo(x, y + cardHeight, x, y + cardHeight - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
      ctx.fill();

      // Setup Text options
      const isLight = isLightTextNeeded(color.hex);
      ctx.fillStyle = isLight ? "#ffffff" : "#09090b";

      // Card number text
      ctx.font = "bold 16px monospace";
      ctx.fillText(`0${idx + 1}`, x + 24, y + 40);

      // Color Name in the middle
      ctx.font = "bold 20px sans-serif";
      // Handle word wrap for long names on canvas
      const words = color.name.split(" ");
      if (words.length > 1) {
        ctx.fillText(words[0], x + 24, y + cardHeight / 2 - 10);
        ctx.fillText(words.slice(1).join(" "), x + 24, y + cardHeight / 2 + 15);
      } else {
        ctx.fillText(color.name, x + 24, y + cardHeight / 2);
      }

      // Hex code underneath
      ctx.font = "16px monospace";
      ctx.fillStyle = isLight ? "rgba(255,255,255,0.7)" : "rgba(9,9,11,0.7)";
      ctx.fillText(color.hex, x + 24, y + cardHeight - 55);

      // RGB code underneath
      ctx.font = "12px monospace";
      ctx.fillText(color.rgb, x + 24, y + cardHeight - 30);
    });

    // Branding Footer on card
    ctx.fillStyle = "#52525b";
    ctx.font = "14px sans-serif";
    ctx.fillText("Built for Digital Heroes  |  https://digitalheroesco.com", 60, 640);

    // Trigger download
    const dataURL = canvas.toDataURL("image/png");
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataURL);
    const filename = `${currentPalette.prompt.toLowerCase().replace(/[^a-z0-9]/g, "_")}_palette.png`;
    downloadAnchor.setAttribute("download", filename);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleSavePalette = () => {
    // Avoid double saves
    if (savedPalettes.some((p) => p.id === currentPalette.id || (p.prompt === currentPalette.prompt && p.colors[0].hex === currentPalette.colors[0].hex))) {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
      return;
    }

    const updated = [currentPalette, ...savedPalettes];
    setSavedPalettes(updated);
    localStorage.setItem("paletteforge_saved", JSON.stringify(updated));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleDeleteSaved = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = savedPalettes.filter((p) => p.id !== id);
    setSavedPalettes(updated);
    localStorage.setItem("paletteforge_saved", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] selection:bg-purple-500/30 selection:text-purple-200">
      {/* Sticky Glass Navbar */}
      <Navbar />

      {/* 1. HERO SECTION */}
      <header id="hero" className="relative pt-16 pb-20 md:pt-24 md:pb-36 overflow-hidden flex items-center justify-center">
        {/* Ambient Gradient Orbs */}
        <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] md:w-[1000px] h-[400px] md:h-[600px] rounded-full bg-gradient-to-r from-purple-900/20 via-blue-900/10 to-pink-900/10 blur-[140px] pointer-events-none" />
        <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-purple-950/20 blur-[100px] pointer-events-none" />
        
        {/* Subtle dot grid overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center relative z-10">
          {/* Tagline pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 backdrop-blur-md mb-8 group"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400 group-hover:rotate-12 transition-transform" />
            <span className="text-xs font-semibold tracking-wider text-purple-300 uppercase">
              NEXT-GEN CREATIVE SYSTEM
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-white max-w-5xl mx-auto leading-[1.05] mb-8"
          >
            Generate World-Class <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-500 bg-clip-text text-transparent">Color Palettes</span> with AI
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-12"
          >
            Discover unique, designer-grade color combinations tailored to your brand, industry, and creative vision.
          </motion.p>

          {/* Interactive CTA buttons in Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-16"
          >
            <a
              href="#generator"
              className="px-8 py-4 rounded-full font-semibold text-sm bg-zinc-100 text-zinc-950 hover:bg-white transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] flex items-center gap-2 group cursor-pointer"
            >
              Launch Generator
              <ArrowRight className="w-4 h-4 text-zinc-950 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <DigitalHeroesCTA size="lg" />
          </motion.div>
        </div>
      </header>

      {/* 2. GENERATOR MAIN INTERACTIVE WORKSPACE */}
      <section id="generator" className="relative py-20 md:py-28 bg-[#0b0b0e] border-y border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.01)_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          
          {/* Main prompt generator control panel */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="glass-panel p-6 md:p-8 rounded-3xl shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
              
              <form onSubmit={handleGenerate} className="space-y-6">
                <div>
                  <label htmlFor="brandPrompt" className="block text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-3">
                    Describe your brand, website, or creative concept
                  </label>
                  <div className="relative flex flex-col md:flex-row items-stretch gap-3">
                    <input
                      type="text"
                      id="brandPrompt"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="e.g. A luxury automobile brand, a cyberpunk gaming studio..."
                      className="flex-1 px-6 py-4.5 rounded-2xl bg-black/45 border border-white/10 text-white placeholder-zinc-600 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 outline-none text-base transition-all duration-300"
                    />
                    <button
                      type="submit"
                      disabled={isGenerating}
                      className="px-8 py-4.5 rounded-2xl font-bold text-sm bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-500 hover:to-blue-400 text-white shadow-[0_4px_20px_rgba(147,51,234,0.35)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
                    >
                      {isGenerating ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-purple-200" />
                          Generate Palette
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Advanced Feature: Variations buttons */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-3">
                    Palette Variations (Influences AI selection)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {variations.map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setActiveVariation(v)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer border ${
                          activeVariation === v
                            ? "bg-purple-500/10 border-purple-500/50 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                            : "bg-white/[0.02] border-white/5 text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-200"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* GENERATION RESULTS SECTION */}
          <div id="workspace" className="scroll-mt-28">
            <AnimatePresence mode="wait">
              {isGenerating ? (
                /* Dynamic Loading Screen */
                <motion.div
                  key="loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-28 text-center"
                >
                  <div className="relative w-24 h-24 mb-10 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-purple-500 animate-spin" />
                    <div className="absolute inset-2 rounded-full border-b-2 border-l-2 border-blue-500 animate-spin-reverse [animation-duration:1.5s]" />
                    <Paintbrush className="w-8 h-8 text-purple-400 animate-pulse" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
                    {loadingSteps[generationStep]}
                  </h3>
                  <p className="text-xs text-zinc-500 font-mono">
                    Synthesizing brand-matched emotional ranges...
                  </p>
                </motion.div>
              ) : (
                /* Main Palette Display Workspace */
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-12"
                >
                  {/* Active Prompt header */}
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/5 pb-8">
                    <div>
                      <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">
                        ACTIVE BRAND PALETTE
                      </span>
                      <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-1">
                        "{currentPalette.prompt}"
                      </h2>
                      <p className="text-sm text-zinc-500 mt-0.5">
                        Generated category style: <span className="text-zinc-300 font-semibold">{currentPalette.variation}</span>
                      </p>
                    </div>

                    {/* Action Bar controls */}
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={handleCopyHexes}
                        className="px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs font-semibold text-zinc-300 hover:bg-white/[0.08] hover:text-white transition-all duration-200 flex items-center gap-2 cursor-pointer"
                        title="Copy Hex color codes to clipboard"
                      >
                        {copyHexesSuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-zinc-400" />}
                        Copy Hex Codes
                      </button>

                      <button
                        onClick={handleCopyEntirePalette}
                        className="px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs font-semibold text-zinc-300 hover:bg-white/[0.08] hover:text-white transition-all duration-200 flex items-center gap-2 cursor-pointer"
                        title="Copy color names, codes, rationales, and psychology text"
                      >
                        {copyAllSuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-zinc-400" />}
                        Copy Entire Palette
                      </button>

                      <button
                        onClick={handleDownloadJSON}
                        className="px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs font-semibold text-zinc-300 hover:bg-white/[0.08] hover:text-white transition-all duration-200 flex items-center gap-2 cursor-pointer"
                        title="Download palette metadata in JSON format"
                      >
                        <Download className="w-3.5 h-3.5 text-zinc-400" />
                        Download JSON
                      </button>

                      <button
                        onClick={handleDownloadPNG}
                        className="px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs font-semibold text-zinc-300 hover:bg-white/[0.08] hover:text-white transition-all duration-200 flex items-center gap-2 cursor-pointer"
                        title="Export and download palette as a design card PNG"
                      >
                        <Download className="w-3.5 h-3.5 text-zinc-400" />
                        Download PNG
                      </button>

                      <button
                        onClick={handleSavePalette}
                        className="px-5 py-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs font-semibold text-purple-400 hover:bg-purple-500/20 hover:text-purple-300 transition-all duration-200 flex items-center gap-2 cursor-pointer"
                        title="Save palette to your local inspiration library"
                      >
                        <Bookmark className="w-3.5 h-3.5 text-purple-400" />
                        {saveSuccess ? "Saved!" : "Save Palette"}
                      </button>
                    </div>
                  </div>

                  {/* PREMIUM LARGE COLOR CARDS GRID */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    {currentPalette.colors.map((color, index) => (
                      <ColorPaletteCard
                        key={`${color.hex}-${index}`}
                        color={color}
                        index={index}
                      />
                    ))}
                  </div>

                  {/* AI BRAND RATIONALE ACCORDION */}
                  <div className="p-8 md:p-12 rounded-3xl bg-zinc-900/40 backdrop-blur-md border border-white/5 mt-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                      <Info className="w-32 h-32 text-white" />
                    </div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-bold text-white tracking-tight">Why This Palette Works</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-purple-400 uppercase tracking-widest">Color Psychology</h4>
                        <p className="text-sm text-zinc-400 leading-relaxed">{currentPalette.explanation.psychology}</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-purple-400 uppercase tracking-widest">Branding Impact</h4>
                        <p className="text-sm text-zinc-400 leading-relaxed">{currentPalette.explanation.branding}</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-purple-400 uppercase tracking-widest">User Perception</h4>
                        <p className="text-sm text-zinc-400 leading-relaxed">{currentPalette.explanation.perception}</p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-purple-400 uppercase tracking-widest">Industry Relevance</h4>
                        <p className="text-sm text-zinc-400 leading-relaxed">{currentPalette.explanation.relevance}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. TRENDING PALETTES SECTION */}
      <section className="py-20 md:py-28 relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/5 mb-4">
                <Flame className="w-3.5 h-3.5 text-red-400" />
                <span className="text-[10px] font-semibold tracking-wider text-red-300 uppercase">
                  Community Favorites
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Trending Brand Ecosystems
              </h2>
              <p className="text-sm text-zinc-400 mt-2 max-w-xl">
                Explore hand-crafted designer seed standards. Click any item to customize and expand details instantly.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TRENDING_PALETTES.map((palette) => (
              <div
                key={palette.id}
                onClick={() => selectTrending(palette)}
                className="p-6 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-white/10 hover:bg-zinc-900/60 transition-all duration-300 cursor-pointer group shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-semibold tracking-widest text-zinc-500 uppercase">
                      {palette.variation} Theme
                    </span>
                    <span className="text-xs text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1">
                      Edit
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-purple-400 transition-colors line-clamp-1 mb-6">
                    "{palette.prompt}"
                  </h3>
                </div>

                {/* Color blocks row */}
                <div className="space-y-4">
                  <div className="h-12 w-full rounded-xl overflow-hidden flex">
                    {palette.colors.map((c, i) => (
                      <div
                        key={`${c.hex}-${i}`}
                        style={{ backgroundColor: c.hex }}
                        className="flex-1 h-full"
                        title={`${c.name} (${c.hex})`}
                      />
                    ))}
                  </div>

                  <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                    <span>{palette.colors[0].hex}</span>
                    <span>{palette.colors[2].hex}</span>
                    <span>{palette.colors[4].hex}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PALETTE INSPIRATION GALLERY (MASONRY GRID) */}
      <section id="inspiration" className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 mb-4">
              <LayoutGrid className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-[10px] font-semibold tracking-wider text-blue-300 uppercase">
                SAVED ARCHIVE
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Palette Inspiration Gallery
            </h2>
            <p className="text-sm text-zinc-400 mt-2 max-w-xl">
              A chronological log of your premium combinations. Save new variations in the generator panel to catalog them here.
            </p>
          </div>

          {savedPalettes.length === 0 ? (
            <div className="text-center py-20 bg-zinc-900/10 border border-dashed border-white/5 rounded-2xl">
              <Heart className="w-8 h-8 text-zinc-700 mx-auto mb-4" />
              <p className="text-sm text-zinc-500 font-medium">No saved palettes yet.</p>
              <p className="text-xs text-zinc-600 mt-1">Generate color scales above and click "Save Palette" to log them.</p>
            </div>
          ) : (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {savedPalettes.map((palette) => (
                <div
                  key={palette.id}
                  onClick={() => selectTrending(palette)}
                  className="break-inside-avoid p-6 rounded-2xl bg-zinc-900/25 border border-white/5 hover:border-white/10 hover:bg-zinc-900/50 transition-all duration-300 cursor-pointer group shadow-lg flex flex-col gap-6"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white line-clamp-2">
                        "{palette.prompt}"
                      </h4>
                      <p className="text-[10px] font-mono text-zinc-500 mt-1">
                        Theme: {palette.variation}  •  {new Date(palette.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={(e) => handleDeleteSaved(palette.id, e)}
                      className="p-1.5 rounded-lg text-zinc-600 hover:text-red-400 hover:bg-white/[0.02] transition-colors"
                      title="Delete saved palette"
                    >
                      &times;
                    </button>
                  </div>

                  {/* Stretched visual bands */}
                  <div className="rounded-xl overflow-hidden flex flex-col">
                    {palette.colors.map((color, i) => (
                      <div
                        key={`${color.hex}-${i}`}
                        style={{ backgroundColor: color.hex }}
                        className="h-10 flex items-center justify-between px-4 text-[10px] font-mono transition-transform duration-200 hover:scale-[1.01]"
                      >
                        <span className={isLightTextNeeded(color.hex) ? "text-white font-semibold" : "text-zinc-950 font-semibold"}>
                          {color.name}
                        </span>
                        <span className={isLightTextNeeded(color.hex) ? "text-white/60" : "text-zinc-950/60"}>
                          {color.hex}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Summary psychological trigger */}
                  <div className="text-xs text-zinc-500 italic leading-relaxed border-t border-white/5 pt-4">
                    "{palette.explanation.psychology.slice(0, 110)}..."
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. ABOUT SECTION */}
      <section id="about" className="py-20 md:py-28 border-t border-white/5 relative overflow-hidden bg-black/40">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-purple-950/5 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-semibold tracking-widest text-purple-400 uppercase bg-purple-500/10 px-4 py-1.5 rounded-full border border-purple-500/20">
                About PaletteForge AI
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                Re-architecting Color Aesthetics for Creative Directors
              </h2>
              <p className="text-base text-zinc-400 leading-relaxed">
                Color choices should never be basic or mathematical guesses. Modern premium brands require palettes with high cognitive resonance, contrasting functional values, and semantic beauty.
              </p>
              <p className="text-sm text-zinc-500 leading-relaxed">
                We developed PaletteForge AI to bridge the gap between high-level brand ideas and exact, developer-ready color parameters. Instead of basic red-blue-green outputs, our engine synthesizes designer-grade hues (like *Imperial Aubergine*, *Sovereign Emerald*, and *Raw Concrete*) mapped to branding psychological studies.
              </p>
              <div className="pt-4">
                <a
                  href="https://digitalheroesco.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white font-medium hover:text-purple-400 transition-colors group"
                >
                  Learn more about our agency ecosystem
                  <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:text-purple-400 group-hover:translate-x-0.5 transition-all" />
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-6">
              <div className="relative p-8 rounded-3xl bg-gradient-to-tr from-zinc-900 to-zinc-800 border border-white/10 shadow-2xl flex flex-col gap-6">
                <div className="absolute top-0 right-0 w-48 h-48 bg-purple-600/5 blur-3xl rounded-full" />
                
                {/* Visual stats grid */}
                <h3 className="text-lg font-bold text-white">Engine Specifications</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-black/40 border border-white/5">
                    <p className="text-[10px] text-zinc-500 font-mono">CONTRAST PARSER</p>
                    <p className="text-xl font-bold text-white mt-1">WCAG AA+</p>
                    <p className="text-[10px] text-zinc-600 mt-1">Dynamic luminance scaling</p>
                  </div>
                  <div className="p-4 rounded-xl bg-black/40 border border-white/5">
                    <p className="text-[10px] text-zinc-500 font-mono">PALETTE HUES</p>
                    <p className="text-xl font-bold text-white mt-1">Infinity</p>
                    <p className="text-[10px] text-zinc-600 mt-1">Bespoke semantic combinations</p>
                  </div>
                  <div className="p-4 rounded-xl bg-black/40 border border-white/5">
                    <p className="text-[10px] text-zinc-500 font-mono">EXPORT MODES</p>
                    <p className="text-xl font-bold text-white mt-1">PNG & JSON</p>
                    <p className="text-[10px] text-zinc-600 mt-1">Figma-ready structures</p>
                  </div>
                  <div className="p-4 rounded-xl bg-black/40 border border-white/5">
                    <p className="text-[10px] text-zinc-500 font-mono">PERFORMANCE</p>
                    <p className="text-xl font-bold text-white mt-1">Lighthouse 95+</p>
                    <p className="text-[10px] text-zinc-600 mt-1">Client-side rendering latency</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <ContactSection />

      {/* 7. FOOTER SECTION */}
      <Footer />
    </div>
  );
}
