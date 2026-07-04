import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/site/Toaster";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "CSENow — UPSC Mentorship | Plan. Prepare. Conquer.",
  description:
    "CSENow — Pre Cum Mains Mentorship 2026/27 under Avinash & Ankur. Daily current affairs, MCQs, PYQ, editorial analysis, answer writing and mentorship programs.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
