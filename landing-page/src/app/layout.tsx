import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FairHire | AI-Powered Hiring Intelligence",
  description: "Building transparent, fair, intelligent hiring systems. A two-way ATS platform for candidates and recruiters.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased min-h-screen relative`}
      >
        <div className="grain-overlay pointer-events-none fixed inset-0 z-50"></div>
        {children}
      </body>
    </html>
  );
}
