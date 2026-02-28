import { Menu } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4 md:px-12 backdrop-blur-md bg-black/40 border-b border-white/5 transition-all">
      <div className="max-w-[1400px] mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold tracking-tighter text-white">
          Luni<span className="text-[#00E559]">tech</span>
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
          <Link href="/about" className="hover:text-[#00E559] transition">About</Link>
          <Link href="/projects" className="hover:text-[#00E559] transition">Projects</Link>
          <Link href="/services" className="hover:text-[#00E559] transition">Services</Link>
          <Link href="/blog" className="hover:text-[#00E559] transition">Blog</Link>
          <Link href="/mission" className="hover:text-[#00E559] transition">Mission</Link>
          <Link href="/archive" className="hover:text-[#00E559] transition">Archive</Link>
        </div>
        
        {/* Desktop CTA & Mobile Menu */}
        <div className="flex items-center gap-4">
          <Link href="/contact" className="hidden md:inline-flex px-6 py-2.5 bg-[#00E559]/10 border border-[#00E559]/40 text-[#00E559] hover:bg-[#00E559]/20 hover:border-[#00E559]/80 rounded-full text-sm font-semibold transition backdrop-blur-md">
            Contact Us
          </Link>
          <button className="md:hidden text-white hover:text-[#00E559] transition">
            <Menu size={28} />
          </button>
        </div>

      </div>
    </nav>
  );
}