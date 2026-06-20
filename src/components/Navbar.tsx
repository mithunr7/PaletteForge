"use client";

import React, { useState, useEffect } from "react";
import { Paintbrush, Menu, X } from "lucide-react";
import DigitalHeroesCTA from "./DigitalHeroesCTA";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      className={`sticky top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#09090b]/85 backdrop-blur-md border-b border-white/5 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-transparent py-6 border-b border-transparent"
      }`}
      id="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => scrollToSection(e, "hero")}
          className="flex items-center gap-2.5 group"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-500 p-[1px] group-hover:scale-105 transition-all duration-300 shadow-[0_0_15px_rgba(147,51,234,0.3)]">
            <div className="flex items-center justify-center w-full h-full rounded-xl bg-[#09090b]">
              <Paintbrush className="w-5 h-5 text-zinc-100 group-hover:text-purple-400 transition-colors duration-300" />
            </div>
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-zinc-50 via-zinc-100 to-zinc-400 bg-clip-text text-transparent group-hover:text-white transition-all duration-300">
            PaletteForge <span className="text-purple-500 font-extrabold text-sm ml-1 px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20">AI</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, "hero")}
            className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
          >
            Home
          </a>
          <a
            href="#generator"
            onClick={(e) => scrollToSection(e, "generator")}
            className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
          >
            Generator
          </a>
          <a
            href="#inspiration"
            onClick={(e) => scrollToSection(e, "inspiration")}
            className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
          >
            Inspiration
          </a>
          <a
            href="#about"
            onClick={(e) => scrollToSection(e, "about")}
            className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-200"
          >
            Contact
          </a>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <DigitalHeroesCTA size="sm" />
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-zinc-400 hover:text-zinc-100 transition-colors duration-200 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 top-[73px] w-full bg-[#09090b]/98 backdrop-blur-lg border-b border-white/5 transition-all duration-300 md:hidden z-40 ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-6 p-8 items-center text-center">
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, "hero")}
            className="text-lg font-medium text-zinc-300 hover:text-white transition-colors duration-200"
          >
            Home
          </a>
          <a
            href="#generator"
            onClick={(e) => scrollToSection(e, "generator")}
            className="text-lg font-medium text-zinc-300 hover:text-white transition-colors duration-200"
          >
            Generator
          </a>
          <a
            href="#inspiration"
            onClick={(e) => scrollToSection(e, "inspiration")}
            className="text-lg font-medium text-zinc-300 hover:text-white transition-colors duration-200"
          >
            Inspiration
          </a>
          <a
            href="#about"
            onClick={(e) => scrollToSection(e, "about")}
            className="text-lg font-medium text-zinc-300 hover:text-white transition-colors duration-200"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="text-lg font-medium text-zinc-300 hover:text-white transition-colors duration-200"
          >
            Contact
          </a>
          <div className="w-full h-[1px] bg-white/5 my-2" />
          <DigitalHeroesCTA size="md" className="w-full max-w-[280px]" />
        </div>
      </div>
    </nav>
  );
}
