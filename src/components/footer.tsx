import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-20 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Registration Details */}
        <div>
          <h4 className="text-[#F5F5DC] font-black text-xs tracking-widest uppercase mb-6">Registration</h4>
          <p className="text-gray-400 text-sm leading-relaxed">
            Jeevak Swabhimani Bahuudeshya Mahila Sanstha <br />
            Reg. No: (Maha.) Mumbai/G.B.B.S.D. 695/2020/F-77451 (M) <br />
            80G: AAGAJ9248JF20222
          </p>
        </div>

        {/* Address */}
        <div>
          <h4 className="text-[#F5F5DC] font-black text-xs tracking-widest uppercase mb-6">Headquarters</h4>
          <p className="text-gray-400 text-sm leading-relaxed">
            204/8294, Kannamwar Nagar-1, <br />
            Vikhroli (East), Mumbai - 400083
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-[#F5F5DC] font-black text-xs tracking-widest uppercase mb-6">Get in Touch</h4>
          <p className="text-gray-400 text-sm mb-2 font-bold">+91 9892095850</p>
          <p className="text-gray-400 text-sm">jeevak.organisation@gmail.com</p>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] text-gray-600 font-bold tracking-widest uppercase">
          © 2026 JEEVAK SWABHIMANI BAHUUDESHYA MAHILA SANSTHA
        </p>
        <div className="flex gap-6 text-[10px] font-black tracking-[0.2em]">
          <Link href="/donate" className="hover:text-[#F5F5DC]">DONATE</Link>
          <Link href="/contact" className="hover:text-[#F5F5DC]">CONTACT</Link>
        </div>
      </div>
    </footer>
  );
}