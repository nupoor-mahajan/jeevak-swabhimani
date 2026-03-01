import { Scissors, BookOpen, Users, Heart, ArrowRight, Star, Shield } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('/homepage-collage.png')",
            filter: "sepia(10%) brightness(0.8)" 
          }}
        ></div>
        
        <div className="absolute inset-0 z-10 bg-[#F5F5DC]/75 backdrop-blur-[1px]"></div>

        <div className="relative z-20 text-center px-6 max-w-5xl">
          <span className="text-[#004225] font-black tracking-[0.4em] text-xs mb-4 block uppercase">
            Beyond Resilience
          </span>
          <h1 className="text-4xl md:text-7xl font-black text-black leading-tight mb-6 tracking-tighter">
            HONORING THE <br />
            <span className="text-[#004225]">ARCHITECTS OF CHANGE.</span>
          </h1>
          <p className="text-lg md:text-2xl text-black font-medium mb-10 max-w-3xl mx-auto leading-relaxed">
            Jeevak Swabhimani Bahuudeshya Mahila Sanstha empowers the "Unsung CEOs" of our society—women who balance professional, educator, and caregiver roles with unmatched brilliance[cite: 2, 4].
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link 
              href="/contact" 
              className="bg-[#004225] text-white px-10 py-5 rounded-md font-black text-sm tracking-[0.2em] shadow-xl active:scale-95 transition"
            >
              JOIN OUR MISSION
            </Link>
            <Link 
              href="/gallery" 
              className="bg-white border-2 border-[#004225] text-[#004225] px-10 py-5 rounded-md font-black text-sm tracking-[0.2em] hover:bg-[#004225] hover:text-white transition-colors"
            >
              VIEW IMPACT
            </Link>
          </div>
        </div>
      </section>

      {/* CORE MISSION PREVIEW - The Unsung CEOs */}
      <section className="bg-white py-20 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black text-black mb-6 uppercase tracking-tighter">Celebrating the Unsung CEOs</h2>
          <p className="text-gray-600 text-lg leading-relaxed italic">
            "Home is the world’s most complex workplace. We believe the women managing it deserve more than just a thank you—they deserve a standing ovation".
          </p>
        </div>
      </section>

      {/* IMPACT AREAS SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl font-black text-black uppercase tracking-tighter mb-4">Our Core Programs</h2>
            <p className="text-gray-700 font-medium">We turn every stitch into a lesson in autonomy and every classroom into a launchpad.</p>
          </div>
          <div className="h-1 w-32 bg-[#004225] hidden md:block mb-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Skill Dev - Patterns of Power */}
          <div className="bg-[#fcfcf7] p-10 rounded-sm border-b-8 border-[#004225] shadow-sm flex flex-col items-start hover:translate-y-[-5px] transition-transform">
            <div className="text-[#004225] mb-6"><Scissors size={40} /></div>
            <h3 className="text-2xl font-bold text-black mb-4">Patterns of Power</h3>
            <p className="text-gray-600 leading-relaxed mb-6 text-sm">
              Our stitching centers in the slums are classrooms of empowerment, equipping women with business literacy and financial freedom[cite: 11, 12].
            </p>
            <Link href="/programs" className="text-[#004225] font-black text-xs tracking-widest flex items-center gap-2">LEARN MORE <ArrowRight size={16}/></Link>
          </div>

          {/* Card 2: Education - Nourishing Minds */}
          <div className="bg-[#fcfcf7] p-10 rounded-sm border-b-8 border-[#004225] shadow-sm flex flex-col items-start hover:translate-y-[-5px] transition-transform">
            <div className="text-[#004225] mb-6"><BookOpen size={40} /></div>
            <h3 className="text-2xl font-bold text-black mb-4">Nourishing Minds</h3>
            <p className="text-gray-600 leading-relaxed mb-6 text-sm">
              Breaking the cycle of poverty by securing both health and homework through foodgrain distribution and comprehensive study kits[cite: 37, 40].
            </p>
            <Link href="/programs" className="text-[#004225] font-black text-xs tracking-widest flex items-center gap-2">LEARN MORE <ArrowRight size={16}/></Link>
          </div>

          {/* Card 3: Social Support - Winter Shield */}
          <div className="bg-[#fcfcf7] p-10 rounded-sm border-b-8 border-[#004225] shadow-sm flex flex-col items-start hover:translate-y-[-5px] transition-transform">
            <div className="text-[#004225] mb-6"><Shield size={40} /></div>
            <h3 className="text-2xl font-bold text-black mb-4">Winter Shield</h3>
            <p className="text-gray-600 leading-relaxed mb-6 text-sm">
              A mission to wrap our community in dignity, ensuring no one is left shivering in the dark during the silent crisis of winter[cite: 25, 27].
            </p>
            <Link href="/programs" className="text-[#004225] font-black text-xs tracking-widest flex items-center gap-2">LEARN MORE <ArrowRight size={16}/></Link>
          </div>
        </div>
      </section>

      {/* RECENT HIGHLIGHT: PLAY TO LEAD */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
             <img src="/gallery/img17.jpg" alt="Children Playing" className="rounded-lg shadow-md" />
             <img src="/gallery/img20.jpg" alt="Joyful Community" className="rounded-lg shadow-md mt-8" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-[#004225] mb-4">
              <Star size={20} fill="currentColor" />
              <span className="font-black text-xs tracking-[0.3em] uppercase">Youth Initiative</span>
            </div>
            <h2 className="text-4xl font-black text-black mb-6 uppercase tracking-tighter">Play to Lead</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We transform narrow slum lanes into vibrant arenas of possibility. A simple game of football is the first step in teaching a child that they can overcome any obstacle[cite: 17, 19].
            </p>
            <Link href="/gallery" className="bg-black text-white px-8 py-4 rounded-sm font-bold text-xs tracking-widest hover:bg-[#004225] transition">
              EXPLORE GALLERY OF SMILES
            </Link>
          </div>
        </div>
      </section>

      {/* FOUNDER SECTION */}
      <section className="bg-[#004225] py-24 px-6 text-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-72 h-96 flex-shrink-0 relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-4 border-[#F5F5DC] z-0"></div>
            <img 
              src="/founder.jpg" 
              alt="Sau. Snehatai Anand Bansode" 
              className="w-full h-full object-cover relative z-10 grayscale hover:grayscale-0 transition-all duration-700" 
            />
          </div>
          <div className="max-w-2xl">
            <Heart className="text-[#F5F5DC] mb-8" size={48} />
            <h2 className="text-4xl font-black mb-6 tracking-tighter">LEADING WITH COMPASSION</h2>
            <p className="text-xl italic leading-relaxed mb-8 text-[#F5F5DC]/90">
              "When you empower a woman in the slums, you ignite a spark that lights up an entire street. We are here to replace barriers with bridges"[cite: 14, 33].
            </p>
            <p className="text-2xl font-black tracking-widest uppercase">— SAU. SNEHATAI ANAND BANSODE</p>
            <p className="text-sm font-bold text-[#F5F5DC]/70 tracking-widest mt-2 uppercase">FOUNDER & PRESIDENT</p>
          </div>
        </div>
      </section>
    </div>
  );
}