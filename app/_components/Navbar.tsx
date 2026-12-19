// app/_components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight text-slate-100">
          &lt;<span className="text-sky-400">HuntingCoder</span> /&gt;
        </Link>

        <nav aria-label="Primary Navigation">
          <ul className="flex items-center gap-6 text-sm font-medium text-slate-400">
            <li>
              <Link href="/" className="hover:text-sky-400 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-sky-400 transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-sky-400 transition-colors">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-sky-400 transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
