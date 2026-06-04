import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prompt Variable Fuzzer — Test AI Prompts with Edge Cases",
  description: "Automatically test AI prompts with malicious inputs, edge cases, and unexpected data patterns. Built for AI developers and prompt engineers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bd3477d4-6cea-4887-82b1-138ce462fdbc"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
