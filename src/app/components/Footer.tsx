import Link from 'next/link';
import { Facebook, Youtube, Instagram, Linkedin, Twitter, Github, Hash } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-black border-t border-white/10 pt-20 pb-10 px-6 md:px-12 text-gray-400 font-sans relative z-10">
      <div className="max-w-[1400px] mx-auto">
        
        {/* 5-Column Grid for Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-16">
          
          {/* Column 1: Products */}
          <div className="flex flex-col space-y-3">
            <h3 className="text-white font-semibold mb-2">Products</h3>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Oakley Meta glasses</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Meta Ray-Ban Display</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Compare glasses</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Meta Quest</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Accessories</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Refurbished Meta Quest 3</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">More from Ray-Ban</Link>
          </div>

          {/* Column 2: Ecosystem */}
          <div className="flex flex-col space-y-3">
            <h3 className="text-white font-semibold mb-2">Ecosystem</h3>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Apps and games</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Meta for Work</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Meta for Education</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Blog</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Newsroom</Link>
          </div>

          {/* Column 3: Support */}
          <div className="flex flex-col space-y-3">
            <h3 className="text-white font-semibold mb-2">Support</h3>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Store support and legal</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Meta Help Centre</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Order status</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Returns</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Find a product demo</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Find a store</Link>
          </div>

          {/* Column 4: Community & About */}
          <div className="flex flex-col space-y-3">
            <h3 className="text-white font-semibold mb-2">Community</h3>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Creators</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Developers</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Businesses</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">About Meta</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Company info</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Careers</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">For investors</Link>
          </div>

          {/* Column 5: Legal */}
          <div className="flex flex-col space-y-3">
            <h3 className="text-white font-semibold mb-2">Legal</h3>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Site terms and policies</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Community Standards</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Privacy Policy</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Cookie Policy</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Terms</Link>
            <Link href="#" className="text-sm hover:text-[#00E559] transition">Terms of sale</Link>
          </div>

        </div>

        {/* Bottom Bar: Socials & Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/10 pt-8 gap-6">
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-[#00E559] transition"><Facebook size={20} /></a>
            <a href="#" className="hover:text-[#00E559] transition"><Youtube size={20} /></a>
            <a href="#" className="hover:text-[#00E559] transition"><Instagram size={20} /></a>
            <a href="#" className="hover:text-[#00E559] transition"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-[#00E559] transition"><Twitter size={20} /></a>
            {/* Using Hash icon for Threads as there is no official Lucide icon for it yet */}
            <a href="#" className="hover:text-[#00E559] transition"><Hash size={20} /></a>
            <a href="#" className="hover:text-[#00E559] transition"><Github size={20} /></a>
          </div>
          
          <div className="text-sm text-gray-500">
            © 2026 Lunitech LLC. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}