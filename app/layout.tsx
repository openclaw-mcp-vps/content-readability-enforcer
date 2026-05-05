import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Content Readability Enforcer – Enforce readability standards across content teams",
  description: "Automatically check content against readability standards before publishing. Flesch score, sentence length, jargon detection and more."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a3f3a3ae-80b9-4878-8d9a-7b86f94874ab"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
