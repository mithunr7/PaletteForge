export interface Color {
  name: string;
  hex: string;
  rgb: string;
  explanation: string;
}

export interface ColorPalette {
  id: string;
  prompt: string;
  variation: string;
  colors: Color[];
  explanation: {
    psychology: string;
    branding: string;
    perception: string;
    relevance: string;
  };
  createdAt: string;
}

// Convert HSL to Hex code
export function hslToHex(h: number, s: number, l: number): string {
  l /= 100;
  const a = (s * Math.min(l, 1 - l)) / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

// Convert Hex to RGB string
export function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `RGB(${r}, ${g}, ${b})`;
}

// Calculate relative luminance to determine text readability
// Returns true if light text is recommended, false if dark text is recommended
export function isLightTextNeeded(hex: string): boolean {
  const rgb = hex.startsWith("#") ? hex.slice(1) : hex;
  const r = parseInt(rgb.slice(0, 2), 16) / 255;
  const g = parseInt(rgb.slice(2, 4), 16) / 255;
  const b = parseInt(rgb.slice(4, 6), 16) / 255;

  const aR = r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  const aG = g <= 0.03928 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4);
  const aB = b <= 0.03928 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4);

  const luminance = 0.2126 * aR + 0.7152 * aG + 0.0722 * aB;
  return luminance < 0.45; // Below 0.45, dark background so light text is needed
}

// Structured predefined high-end palettes (seeds)
const PALETTE_SEEDS = [
  {
    keywords: ["luxury", "fashion", "apparel", "clothing", "couture", "jewelry", "watch"],
    variation: "Luxury",
    colors: [
      { name: "Imperial Aubergine", hex: "#3A1A31", explanation: "A deep, royal violet representing high prestige, legacy, and mysterious elegance." },
      { name: "Obsidian Plum", hex: "#221124", explanation: "An ultra-dark plum base that provides depth and acts as a modern alternative to absolute black." },
      { name: "Antique Gold Leaf", hex: "#CFB53B", explanation: "A warm, metallic gold reflecting craftsmanship, premium quality, and timeless success." },
      { name: "Velvet Onyx", hex: "#141416", explanation: "A dense, rich charcoal that anchors the palette with solid ground and premium structure." },
      { name: "Champagne Smoke", hex: "#E8E2D5", explanation: "A soft, sophisticated neutral that balances the darker colors and allows them to breathe." }
    ],
    explanation: {
      psychology: "This combination triggers associations of heritage, high cost, exclusivity, and mystery. Gold signals wealth and fine detail, while deep plum highlights intellect.",
      branding: "Perfect for brands looking to establish premium pricing, artistic authority, and a sense of high-touch bespoke service.",
      perception: "Perceived as sophisticated, highly exclusive, intellectual, and traditional yet modern.",
      relevance: "Directly mimics the sensory feedback of high-end physical products, including velvet textures, gold metallic foils, and mood-lit retail galleries."
    }
  },
  {
    keywords: ["tech", "ai", "artificial intelligence", "startup", "saas", "software", "machine learning", "futuristic"],
    variation: "Startup",
    colors: [
      { name: "Quantum Cyan", hex: "#00F2FE", explanation: "A vibrant, glowing cyan that captures electricity, rapid data transfer, and future possibilities." },
      { name: "Plasma Indigo", hex: "#4FACFE", explanation: "A gradient-friendly indigo that adds trust, depth, and structural complexity." },
      { name: "Deep Neural Navy", hex: "#0A0F24", explanation: "An infinite deep space navy that represents security, backend database solidness, and scale." },
      { name: "Electric Graphite", hex: "#1D233D", explanation: "A technical mid-tone grey-blue representing high-performance silicon chips and microprocessors." },
      { name: "Neon Titanium", hex: "#E2E8F0", explanation: "A clean, metallic matte white representing server casing, sleek hardware, and readable copy." }
    ],
    explanation: {
      psychology: "Vibrant cyans combined with dark navy evoke feelings of cutting-edge innovation, logic, absolute security, and digital-first intelligence.",
      branding: "Positions the business as a leader in technical disruption, high scalability, and robust, automated infrastructure.",
      perception: "Users perceive this as fast, highly advanced, secure, and developer-friendly.",
      relevance: "Reflects the design languages of modern AI and cloud infrastructure platforms like Vercel, Linear, and OpenAI."
    }
  },
  {
    keywords: ["fintech", "finance", "money", "payment", "bank", "crypto", "wealth", "investment"],
    variation: "Corporate",
    colors: [
      { name: "Sovereign Emerald", hex: "#059669", explanation: "A deep, rich emerald green signifying financial growth, stability, and wealth creation." },
      { name: "Midnight Sapphire", hex: "#0F172A", explanation: "A reliable deep blue that forms the anchor of banking security and operational trust." },
      { name: "Slate Titanium", hex: "#475569", explanation: "A solid metallic grey representing institutional grade security, scale, and compliance." },
      { name: "Ethereal Mint", hex: "#A7F3D0", explanation: "A lighter, refreshing mint green that highlights modern digital wallets, cashback, and ease of use." },
      { name: "Sterling Silver", hex: "#F1F5F9", explanation: "A pristine light silver slate providing an open, transparent canvas for transactional details." }
    ],
    explanation: {
      psychology: "Emerald green represents wealth and nature, while sapphire blue is the ultimate color of corporate trust and dependability.",
      branding: "Communicates transparency, fiscal wisdom, regulatory safety, and forward-thinking convenience.",
      perception: "Instills confidence, calmness, professionalism, and high compliance standards.",
      relevance: "A modern evolution of the classic Wall Street palette, updated for mobile banking and decentralized financial systems."
    }
  },
  {
    keywords: ["cyberpunk", "gaming", "esports", "retro", "neon", "playstation", "xbox", "vr"],
    variation: "Cyberpunk",
    colors: [
      { name: "Radioactive Pink", hex: "#FF007F", explanation: "A high-decibel magenta that demands attention, representing neon streetlights and digital rebellion." },
      { name: "Hyper Violet", hex: "#8A2BE2", explanation: "A rich electric violet suggesting cybernetic enhancement, VR dimensions, and dark synthwave beats." },
      { name: "Acid Neon Green", hex: "#00FF66", explanation: "A sharp fluorescent green signifying terminal displays, digital code lines, and toxicity levels." },
      { name: "Obsidian Asphalt", hex: "#0D0D11", explanation: "A near-black charcoal representing dark alleys, cyberware chassis, and futuristic cityscapes." },
      { name: "Cyber Blue", hex: "#00FFFF", explanation: "A brilliant, high-contrast cyan representing holographic advertisements and energy grids." }
    ],
    explanation: {
      psychology: "High-intensity neon colors contrast with obsidian to create excitement, sensory overload, and a defiant digital attitude.",
      branding: "Positions the platform as immersive, high-energy, community-driven, and designed for hardcore digital creators.",
      perception: "Perceived as loud, rebellious, energetic, and highly entertaining.",
      relevance: "Directly inspired by modern sci-fi movies, esports broadcasts, retro-futurism, and gaming peripherals."
    }
  },
  {
    keywords: ["minimalist", "architecture", "interior", "studio", "museum", "gallery", "nordic", "scandinavian"],
    variation: "Minimalist",
    colors: [
      { name: "Travertine Beige", hex: "#D6CFC7", explanation: "A porous stone-like neutral representing limestone facades, raw clay, and natural light." },
      { name: "Charcoal Shadow", hex: "#2A2B2D", explanation: "A soft soot black representing window mullions, structural steel, and spatial shadows." },
      { name: "Raw Concrete", hex: "#9E9E9C", explanation: "A matte, neutral medium grey that pays homage to industrial architectural form and substance." },
      { name: "Linen White", hex: "#F5F5F3", explanation: "An off-white that acts as a vast gallery wall, reflecting soft diffused daylight." },
      { name: "Brushed Bronze", hex: "#7E6E5D", explanation: "A muted, earthy bronze accent representing custom hardware, lighting details, and craft." }
    ],
    explanation: {
      psychology: "Unsaturated earth-tones and gallery whites create feelings of serenity, focus, space, and a deliberate absence of noise.",
      branding: "Aligns the organization with deliberate restraint, premium material selection, and structural integrity.",
      perception: "Perceived as clean, spatial, silent, high-end, and intellectual.",
      relevance: "Reflects the architectural languages of Brutalism, Japandi interiors, and high-end modern art museums."
    }
  },
  {
    keywords: ["coffee", "cafe", "espresso", "roastery", "beverage", "bakery", "food"],
    variation: "Nature",
    colors: [
      { name: "Espresso Velvet", hex: "#301B14", explanation: "A deep, full-bodied dark brown reflecting dark-roasted coffee beans and premium warmth." },
      { name: "Roasted Pecan", hex: "#5C3D2E", explanation: "A rich caramel brown that represents artisanal roasting and earthy foundations." },
      { name: "Golden Crema", hex: "#D4A373", explanation: "A rich, honeyed ochre representing the thick crema layer of a perfectly extracted espresso shot." },
      { name: "Cream Foam", hex: "#FAEDCD", explanation: "A soft, comforting latte-milk cream white that acts as a balancing contrast to the dark beans." },
      { name: "Earthy Sage", hex: "#FEFAE0", explanation: "A very light warm ivory representing organic beans, hand-crafted paper cups, and sustainable sourcing." }
    ],
    explanation: {
      psychology: "Warm coffee tones promote feelings of comfort, relaxation, high hospitality, organic materials, and sensory delight.",
      branding: "Communicates craft, roasting expertise, organic quality, and a welcoming neighborhood atmosphere.",
      perception: "Warm, cozy, sensory, artisanal, and authentic.",
      relevance: "Matches the physical sensory elements of specialty cafes, wood-fired bakeries, and craft product packaging."
    }
  },
  {
    keywords: ["automobile", "car", "racing", "speed", "performance", "engine", "motorsport"],
    variation: "Premium",
    colors: [
      { name: "Carbon Fiber", hex: "#1A1A1D", explanation: "A textured matte black capturing high-tensile strength materials and race tracks." },
      { name: "Crimson Racing", hex: "#D32F2F", explanation: "An aggressive, fiery red representing tachometer redlines, brake calipers, and speed." },
      { name: "Sterling Chrome", hex: "#E0E0E0", explanation: "A metallic silver highlight reflecting light off body panels and polished alloys." },
      { name: "Deep Navy Satin", hex: "#0D2C54", explanation: "A sleek, luxurious navy that adds brand heritage, prestige, and engineering excellence." },
      { name: "Platinum Matte", hex: "#F5F5F7", explanation: "A crisp, clean metallic white representing sleek bodywork and premium showroom styling." }
    ],
    explanation: {
      psychology: "Red creates immediate excitement and urgency, while matte black and chrome provide an premium framework of high engineering.",
      branding: "Establishes speed, high-performance, precision engineering, and status-symbol authority.",
      perception: "Fast, powerful, precise, expensive, and aerodynamic.",
      relevance: "Directly references modern sports cars, track racing events, and high-performance engineering layouts."
    }
  },
  {
    keywords: ["nature", "forest", "organic", "plants", "sustainability", "eco", "green", "agriculture"],
    variation: "Nature",
    colors: [
      { name: "Moss Veil", hex: "#3A5A40", explanation: "A muted, organic forest green representing dense canopy leaves and ecological stability." },
      { name: "Forest Shadow", hex: "#263D2C", explanation: "A deep, dark pine green providing contrast, shadowing, and biological depth." },
      { name: "Sage Mist", hex: "#A3B18A", explanation: "A soft, desaturated sage green reflecting mist-covered valleys and plant stems." },
      { name: "Earthbound Olive", hex: "#588157", explanation: "A mid-tone olive green representing natural vegetation, agriculture, and biological growth." },
      { name: "Cedar Bark", hex: "#DAD7CD", explanation: "A light warm grey-green neutral representing birch trunks, dry reeds, and outdoor air." }
    ],
    explanation: {
      psychology: "Green tones trigger lower heart rates, promote feelings of calm, health, organic sustainability, and environmental care.",
      branding: "Aligns the business with eco-friendly initiatives, clean ingredients, biological health, and outdoor living.",
      perception: "Calm, healthy, organic, pure, and grounded.",
      relevance: "Widely adopted by clean beauty brands, organic foods, state parks, and environmental technologies."
    }
  }
];

// Fallback dynamic lists of premium color names and properties per variation
const PREMIUM_HUES: Record<string, Array<{ name: string; hue: number; sat: number; light: number }>> = {
  Luxury: [
    { name: "Imperial Aubergine", hue: 310, sat: 40, light: 16 },
    { name: "Obsidian Plum", hue: 295, sat: 35, light: 11 },
    { name: "Antique Gold Leaf", hue: 48, sat: 60, light: 52 },
    { name: "Velvet Onyx", hue: 240, sat: 8, light: 8 },
    { name: "Champagne Smoke", hue: 40, sat: 22, light: 87 },
    { name: "Royal Sapphire", hue: 225, sat: 50, light: 18 },
    { name: "Venetian Wine", hue: 345, sat: 45, light: 20 },
    { name: "Platinum Dust", hue: 210, sat: 10, light: 90 },
    { name: "Tuscan Ochre", hue: 35, sat: 48, light: 55 },
    { name: "Bespoke Emerald", hue: 155, sat: 35, light: 15 }
  ],
  Cyberpunk: [
    { name: "Radioactive Pink", hue: 330, sat: 100, light: 50 },
    { name: "Hyper Violet", hue: 271, sat: 76, light: 53 },
    { name: "Acid Neon Green", hue: 144, sat: 100, light: 50 },
    { name: "Obsidian Asphalt", hue: 240, sat: 16, light: 6 },
    { name: "Cyber Blue", hue: 180, sat: 100, light: 50 },
    { name: "Laser Orange", hue: 20, sat: 100, light: 52 },
    { name: "Synthwave Coral", hue: 348, sat: 88, light: 55 },
    { name: "Matrix Grid", hue: 115, sat: 90, light: 42 }
  ],
  Nature: [
    { name: "Moss Veil", hue: 132, sat: 22, light: 29 },
    { name: "Forest Shadow", hue: 137, sat: 23, light: 20 },
    { name: "Sage Mist", hue: 82, sat: 19, light: 62 },
    { name: "Earthbound Olive", hue: 118, sat: 20, light: 42 },
    { name: "Cedar Bark", hue: 45, sat: 10, light: 83 },
    { name: "River Clay", hue: 24, sat: 28, light: 45 },
    { name: "Eucalyptus Pale", hue: 165, sat: 15, light: 75 },
    { name: "Amber resin", hue: 32, sat: 65, light: 38 }
  ],
  Minimalist: [
    { name: "Travertine Beige", hue: 32, sat: 12, light: 81 },
    { name: "Charcoal Shadow", hue: 220, sat: 3, light: 17 },
    { name: "Raw Concrete", hue: 60, sat: 1, light: 61 },
    { name: "Linen White", hue: 60, sat: 7, light: 96 },
    { name: "Brushed Bronze", hue: 31, sat: 15, light: 43 },
    { name: "Warm Alabaster", hue: 40, sat: 14, light: 93 },
    { name: "Brushed Pewter", hue: 210, sat: 4, light: 48 },
    { name: "Nordic Slate", hue: 218, sat: 12, light: 30 }
  ],
  Startup: [
    { name: "Quantum Cyan", hue: 182, sat: 100, light: 50 },
    { name: "Plasma Indigo", hue: 210, sat: 100, light: 65 },
    { name: "Deep Neural Navy", hue: 229, sat: 56, light: 9 },
    { name: "Electric Graphite", hue: 231, sat: 31, light: 18 },
    { name: "Neon Titanium", hue: 214, sat: 32, light: 91 },
    { name: "Core Cobalt", hue: 220, sat: 90, light: 55 },
    { name: "Cloud Muted", hue: 220, sat: 14, light: 96 },
    { name: "Stellar Amber", hue: 36, sat: 96, light: 53 }
  ],
  Modern: [
    { name: "Midnight Obsidian", hue: 240, sat: 12, light: 6 },
    { name: "Alloy Steel", hue: 210, sat: 16, light: 50 },
    { name: "Ultraviolet Ray", hue: 260, sat: 80, light: 60 },
    { name: "Brushed Chrome", hue: 220, sat: 8, light: 85 },
    { name: "Copper Accent", hue: 18, sat: 75, light: 52 },
    { name: "Cosmic Navy", hue: 224, sat: 64, light: 12 },
    { name: "Ethereal Mint", hue: 148, sat: 60, light: 88 },
    { name: "Charcoal Silk", hue: 250, sat: 6, light: 25 }
  ],
  Corporate: [
    { name: "Sovereign Emerald", hue: 162, sat: 90, light: 30 },
    { name: "Midnight Sapphire", hue: 222, sat: 47, light: 12 },
    { name: "Slate Titanium", hue: 215, sat: 16, light: 34 },
    { name: "Ethereal Mint", hue: 152, sat: 81, light: 80 },
    { name: "Sterling Silver", hue: 210, sat: 20, light: 96 },
    { name: "Security Blue", hue: 214, sat: 82, light: 52 },
    { name: "Dark Graphite", hue: 218, sat: 11, light: 19 },
    { name: "Executive Gold", hue: 42, sat: 40, light: 60 }
  ],
  Creative: [
    { name: "Muted Terracotta", hue: 14, sat: 51, light: 57 },
    { name: "Teal Serenade", hue: 178, sat: 45, light: 42 },
    { name: "Tuscan Sunflower", hue: 45, sat: 85, light: 65 },
    { name: "Plum Royale", hue: 300, sat: 35, light: 28 },
    { name: "Alabaster Pebble", hue: 35, sat: 10, light: 92 },
    { name: "Tangerine Glow", hue: 24, sat: 90, light: 58 },
    { name: "Azure Breeze", hue: 200, sat: 80, light: 64 },
    { name: "Midnight Olive", hue: 80, sat: 25, light: 15 }
  ],
  Premium: [
    { name: "Tuscan Ochre", hue: 36, sat: 52, light: 56 },
    { name: "Imperial Aubergine", hue: 310, sat: 40, light: 16 },
    { name: "Obsidian Plum", hue: 295, sat: 35, light: 11 },
    { name: "Champagne Smoke", hue: 40, sat: 22, light: 87 },
    { name: "Bespoke Emerald", hue: 155, sat: 35, light: 15 },
    { name: "Carbon Fiber", hue: 240, sat: 6, light: 11 },
    { name: "Crimson Racing", hue: 0, sat: 65, light: 50 },
    { name: "Sterling Chrome", hue: 0, sat: 0, light: 88 }
  ],
  "Dark Mode": [
    { name: "Velvet Onyx", hue: 240, sat: 8, light: 8 },
    { name: "Midnight Obsidian", hue: 240, sat: 12, light: 6 },
    { name: "Obsidian Plum", hue: 295, sat: 35, light: 11 },
    { name: "Deep Neural Navy", hue: 229, sat: 56, light: 9 },
    { name: "Cyberpunk Asphalt", hue: 250, sat: 20, light: 8 },
    { name: "Bespoke Charcoal", hue: 220, sat: 5, light: 14 },
    { name: "Neon Lime Accent", hue: 90, sat: 100, light: 55 },
    { name: "Quantum Violet Accent", hue: 280, sat: 90, light: 60 }
  ]
};

// Generate random ID
function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

// Main AI Generation logic
export function generatePalette(promptText: string, activeVariation: string): ColorPalette {
  const normalizedPrompt = promptText.trim().toLowerCase();
  
  // 1. Try to find direct keyword matches from seed presets
  let matchedSeed = PALETTE_SEEDS.find((seed) => {
    return seed.keywords.some((keyword) => normalizedPrompt.includes(keyword));
  });

  // If a seed is found, and no custom variation is clicked, OR if the variation matches the seed
  if (matchedSeed && (activeVariation === "All" || activeVariation.toLowerCase() === matchedSeed.variation.toLowerCase())) {
    // Generate a slightly randomized variation of the seed to keep it unique
    const colorsWithExpl = matchedSeed.colors.map((color, index) => {
      // Small shift to hex value to make it bespoke per search
      const offset = (normalizedPrompt.charCodeAt(index % normalizedPrompt.length) % 7) - 3;
      const rgb = color.hex.startsWith("#") ? color.hex.slice(1) : color.hex;
      let r = parseInt(rgb.slice(0, 2), 16) + offset;
      let g = parseInt(rgb.slice(2, 4), 16) + offset;
      let b = parseInt(rgb.slice(4, 6), 16) + offset;
      r = Math.max(0, Math.min(255, r));
      g = Math.max(0, Math.min(255, g));
      b = Math.max(0, Math.min(255, b));
      const newHex = `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`.toUpperCase();
      return {
        name: color.name,
        hex: newHex,
        rgb: hexToRgb(newHex),
        explanation: color.explanation
      };
    });

    return {
      id: generateId(),
      prompt: promptText || "Curated Theme Selection",
      variation: activeVariation === "All" ? matchedSeed.variation : activeVariation,
      colors: colorsWithExpl,
      explanation: matchedSeed.explanation,
      createdAt: new Date().toISOString()
    };
  }

  // 2. If no direct seed match OR user forced a variation, build a palette dynamically!
  const variationName = activeVariation === "All" ? "Modern" : activeVariation;
  const huesPool = PREMIUM_HUES[variationName] || PREMIUM_HUES["Modern"];
  
  // Pick 5 distinct colors from the pool
  const selectedHues: typeof huesPool = [];
  const poolCopy = [...huesPool];
  
  // Seed the randomizer based on the text prompt length and characters to keep it consistent yet unique
  let seedValue = 0;
  for (let i = 0; i < normalizedPrompt.length; i++) {
    seedValue += normalizedPrompt.charCodeAt(i);
  }
  if (seedValue === 0) seedValue = Math.floor(Math.random() * 1000);

  // Select 5 elements
  for (let i = 0; i < 5; i++) {
    const index = (seedValue + i * 7) % poolCopy.length;
    selectedHues.push(poolCopy[index]);
    poolCopy.splice(index, 1);
    if (poolCopy.length === 0) {
      poolCopy.push(...huesPool);
    }
  }

  // Convert pool selection to palette structure, modifying HSL values based on prompt
  const colors: Color[] = selectedHues.map((item, idx) => {
    // Add small shift in HSL to make it bespoke
    const hShift = (seedValue * (idx + 1)) % 15 - 7; // -7 to +7 deg
    const sShift = (seedValue * (idx + 2)) % 10 - 5; // -5 to +5 %
    const lShift = (seedValue * (idx + 3)) % 8 - 4;  // -4 to +4 %

    let h = (item.hue + hShift + 360) % 360;
    let s = Math.max(10, Math.min(100, item.sat + sShift));
    let l = Math.max(5, Math.min(95, item.light + lShift));

    // Special logic for contrast styling: Ensure light background values are not all muddy
    if (idx === 4) { // Neutral/Light color
      l = Math.max(80, l); // Make sure the last color is a clean backdrop
    } else if (idx === 3) { // Base/Structure color
      l = Math.min(20, l); // Make sure we have a dark anchor
    }

    const hex = hslToHex(h, s, l);
    const rgb = hexToRgb(hex);

    // Create tailored individual explanations
    let explanation = "";
    if (idx === 0) {
      explanation = `An energetic focal point designed to capture attention and direct user gaze.`;
    } else if (idx === 1) {
      explanation = `A premium secondary color that complements the main tone and structures subheaders.`;
    } else if (idx === 2) {
      explanation = `A supporting accent color that builds contrast and aids visual cues for clicks.`;
    } else if (idx === 3) {
      explanation = `A deep structural foundation color representing security and backing the visual hierarchy.`;
    } else {
      explanation = `A clean, desaturated canvas neutral used for backgrounds and text layouts.`;
    }

    return {
      name: item.name,
      hex,
      rgb,
      explanation
    };
  });

  // Generate generic AI branding breakdown
  const explanation = {
    psychology: `This palette uses a custom combination of ${colors[0].name} and ${colors[2].name} to balance modern performance with stability. The high contrast draws interest, while the neutral foundation prevents sensory fatigue.`,
    branding: `Creates a premium brand personality for '${promptText}'. It communicates meticulous design values, structural confidence, and contemporary relevance.`,
    perception: `Users are likely to experience the platform as professional, easy to read, sophisticated, and responsive to modern user-interface standards.`,
    relevance: `Fits perfectly in modern ${variationName.toLowerCase()}-focused environments. The balance between dark backdrops and neon/metallic highlights mimics leading-edge websites like Apple or Vercel.`
  };

  return {
    id: generateId(),
    prompt: promptText || "Custom Brand Concept",
    variation: variationName,
    colors,
    explanation,
    createdAt: new Date().toISOString()
  };
}

// Preset Trending Palettes
export const TRENDING_PALETTES: ColorPalette[] = [
  {
    id: "trend-1",
    prompt: "A premium luxury watch brand",
    variation: "Luxury",
    colors: [
      { name: "Imperial Aubergine", hex: "#301A2C", rgb: "RGB(48, 26, 44)", explanation: "A deep, royal violet representing high prestige and mysterious elegance." },
      { name: "Velvet Onyx", hex: "#121214", rgb: "RGB(18, 18, 20)", explanation: "A dense, rich charcoal that anchors the palette with solid ground and premium structure." },
      { name: "Antique Gold Leaf", hex: "#CFB53B", rgb: "RGB(207, 181, 59)", explanation: "A warm, metallic gold reflecting craftsmanship and timeless success." },
      { name: "Obsidian Plum", hex: "#221124", rgb: "RGB(34, 17, 36)", explanation: "An ultra-dark plum base that provides depth and acts as a modern alternative to absolute black." },
      { name: "Champagne Smoke", hex: "#E8E2D5", rgb: "RGB(232, 226, 213)", explanation: "A soft, sophisticated neutral that balances the darker colors." }
    ],
    explanation: {
      psychology: "Evokes feelings of high status, timeless heritage, and sensory richness. The combination of gold and velvet onyx creates an elite contrast.",
      branding: "Aligns with ultra-premium pricing, custom craftsmanship, and high-touch customer support.",
      perception: "Perceived as exclusive, high-end, and designed for selective tastemakers.",
      relevance: "Used by leading luxury brands, watch houses, and high-fashion runways."
    },
    createdAt: new Date().toISOString()
  },
  {
    id: "trend-2",
    prompt: "An autonomous driving software AI",
    variation: "Startup",
    colors: [
      { name: "Quantum Cyan", hex: "#00F2FE", rgb: "RGB(0, 242, 254)", explanation: "A vibrant, glowing cyan that captures electricity and rapid data transfer." },
      { name: "Plasma Indigo", hex: "#4FACFE", rgb: "RGB(79, 172, 254)", explanation: "A gradient-friendly indigo that adds trust, depth, and structural complexity." },
      { name: "Deep Neural Navy", hex: "#0A0F24", rgb: "RGB(10, 15, 36)", explanation: "An infinite deep space navy that represents security and backend scale." },
      { name: "Electric Graphite", hex: "#1D233D", rgb: "RGB(29, 35, 61)", explanation: "A technical mid-tone grey-blue representing high-performance silicone." },
      { name: "Neon Titanium", hex: "#E2E8F0", rgb: "RGB(226, 232, 240)", explanation: "A clean, metallic matte white representing server casing and readable copy." }
    ],
    explanation: {
      psychology: "Promotes feelings of high safety, digital automation, intelligence, and lightning speed.",
      branding: "Positions the startup as an absolute technical leader and infrastructure authority.",
      perception: "Seen as extremely advanced, precise, secure, and developer-friendly.",
      relevance: "Matches design choices seen on OpenAI, Stripe, and tech startup homepages."
    },
    createdAt: new Date().toISOString()
  },
  {
    id: "trend-3",
    prompt: "Minimalist concrete furniture studio",
    variation: "Minimalist",
    colors: [
      { name: "Travertine Beige", hex: "#D6CFC7", rgb: "RGB(214, 207, 199)", explanation: "A porous stone-like neutral representing limestone and natural light." },
      { name: "Charcoal Shadow", hex: "#2A2B2D", rgb: "RGB(42, 43, 45)", explanation: "A soft soot black representing window mullions and structural shadows." },
      { name: "Raw Concrete", hex: "#9E9E9C", rgb: "RGB(158, 158, 156)", explanation: "A matte, neutral medium grey that pays homage to architectural form." },
      { name: "Linen White", hex: "#F5F5F3", rgb: "RGB(245, 245, 243)", explanation: "An off-white that acts as a vast gallery wall, reflecting soft daylight." },
      { name: "Brushed Bronze", hex: "#7E6E5D", rgb: "RGB(126, 110, 93)", explanation: "A muted, earthy bronze accent representing custom hardware and details." }
    ],
    explanation: {
      psychology: "Uncluttered, raw, and silent. Removes visual clutter to promote focus and sensory peace.",
      branding: "Communicates architectural restraint, premium materials, and structural authenticity.",
      perception: "Perceived as highly spatial, sculptural, and intellectual.",
      relevance: "Directly mirrors the layout of museum installations, modern architects, and designer showrooms."
    },
    createdAt: new Date().toISOString()
  },
  {
    id: "trend-4",
    prompt: "A cybernetic indie game studio",
    variation: "Cyberpunk",
    colors: [
      { name: "Radioactive Pink", hex: "#FF007F", rgb: "RGB(255, 0, 127)", explanation: "A high-decibel magenta that demands attention and represents neon light." },
      { name: "Hyper Violet", hex: "#8A2BE2", rgb: "RGB(138, 43, 226)", explanation: "A rich electric violet suggesting cybernetic enhancement." },
      { name: "Acid Neon Green", hex: "#00FF66", rgb: "RGB(0, 255, 102)", explanation: "A sharp fluorescent green signifying terminal displays and coding." },
      { name: "Obsidian Asphalt", hex: "#0D0D11", rgb: "RGB(13, 13, 17)", explanation: "A near-black charcoal representing dark alleys and cyberware chassis." },
      { name: "Cyber Blue", hex: "#00FFFF", rgb: "RGB(0, 255, 255)", explanation: "A brilliant, high-contrast cyan representing holographic energy grids." }
    ],
    explanation: {
      psychology: "Evokes adrenaline, immersion, sensory saturation, and gaming passion.",
      branding: "Aligns the studio with indie authenticity, cutting-edge VR, and synthwave aesthetics.",
      perception: "Exciting, loud, rebellious, and highly interactive.",
      relevance: "Slick and punchy, ideal for Twitch streams, dark-themed gaming UI, and console dashboards."
    },
    createdAt: new Date().toISOString()
  },
  {
    id: "trend-5",
    prompt: "An organic skincare and spa retreat",
    variation: "Nature",
    colors: [
      { name: "Moss Veil", hex: "#3A5A40", rgb: "RGB(58, 90, 64)", explanation: "A muted, organic forest green representing dense canopy leaves." },
      { name: "Forest Shadow", hex: "#263D2C", rgb: "RGB(38, 61, 44)", explanation: "A deep, dark pine green providing biological contrast." },
      { name: "Sage Mist", hex: "#A3B18A", rgb: "RGB(163, 177, 138)", explanation: "A soft, desaturated sage green reflecting mist-covered valleys." },
      { name: "Earthbound Olive", hex: "#588157", rgb: "RGB(88, 129, 87)", explanation: "A mid-tone olive green representing natural vegetation and growth." },
      { name: "Cedar Bark", hex: "#DAD7CD", rgb: "RGB(218, 215, 205)", explanation: "A light warm grey-green neutral representing birch bark." }
    ],
    explanation: {
      psychology: "Deeply grounding and calming. Lowers environmental anxiety and evokes natural flora.",
      branding: "Communicates eco-friendly, clean botanical ingredients, sustainability, and physical renewal.",
      perception: "Clean, organic, peaceful, and therapeutic.",
      relevance: "Widely used by modern green-tech, vegan cosmetic lines, and botanical gardens."
    },
    createdAt: new Date().toISOString()
  }
];
