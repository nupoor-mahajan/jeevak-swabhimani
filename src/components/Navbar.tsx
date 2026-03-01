"use client";
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-[#F5F5DC] border-b border-gray-200 z-50">
      <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* Logo and Organization Name */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center border border-gray-100 shadow-sm overflow-hidden">
             {/* The image is pulled directly from public/logo.jpg */}
             <img 
               src="/logo.png" 
               alt="Logo" 
               className="object-contain p-1 w-full h-full" 
             />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] leading-tight font-black text-black uppercase tracking-tighter">
              Jeevak Swabhimani
            </span>
            <span className="text-[#004225] text-[9px] font-bold uppercase leading-none">
              Bahuudeshya Mahila Sanstha
            </span>
          </div>
        </Link>
        
        {/* Navigation Links - Black Text */}
        <div className="hidden md:flex gap-8 text-xs font-bold text-black tracking-widest">
          <Link href="/" className="hover:text-[#004225] transition">HOME</Link>
          <Link href="/programs" className="hover:text-[#004225] transition">PROGRAMS</Link>
          <Link href="/gallery" className="hover:text-[#004225] transition">GALLERY</Link>
          <Link href="/contact" className="hover:text-[#004225] transition">CONTACT</Link>
        </div>

        {/* Support Us Button: Bottle Green background, White text, NO HOVER */}
        <Link 
          href="/donate" 
          className="bg-[#004225] text-white px-6 py-2.5 rounded-sm text-[11px] font-black tracking-widest shadow-sm"
        >
          SUPPORT US
        </Link>
      </div>
    </nav>
  );
}