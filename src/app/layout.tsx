import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PaletteForge AI | Premium AI Color Palette Generator",
  description: "Discover unique, designer-grade color combinations tailored to your brand, industry, and creative vision. Built for Digital Heroes.",
  keywords: ["Color Palette", "AI Color Generator", "Branding Design", "UI UX Colors", "Luxury Palette", "Tech Startup Branding"],
  authors: [{ name: "Mithun R" }],
  openGraph: {
    title: "PaletteForge AI | Premium AI Color Palette Generator",
    description: "Generate world-class color palettes with AI. Explore sophisticated, brand-worthy combinations for your next project.",
    type: "website",
    locale: "en_US",
    url: "https://paletteforge.ai",
    siteName: "PaletteForge AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "PaletteForge AI | Premium AI Color Palette Generator",
    description: "Discover sophisticated, brand-worthy color combinations for startups and luxury fashion.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#09090b] text-[#fafafa] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

