// app/layout.tsx
import type { Metadata } from "next";
import Navbar from "./_components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hunting Coder — A Coder's Blog",
  description: "Tutorials, architecture notes, and coding stories.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-100 antialiased">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
          © 2026 Hunting Coder. Built with Next.js App Router.
        </footer>
      </body>
    </html>
  );
}
