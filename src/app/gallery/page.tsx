"use client";
import { useState } from 'react';
import { X, Maximize2 } from 'lucide-react';

const galleryImages = [
  { id: 1, src: '/gallery/img1.jpg', title: 'Community Meeting' },
  { id: 2, src: '/gallery/img2.jpg', title: 'Skill Development' },
  { id: 3, src: '/gallery/img3.jpg', title: 'Health Awareness' },
  { id: 4, src: '/gallery/img4.jpg', title: 'Women Empowerment' },
];

export default function GalleryPage() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-black mb-8 border-l-4 border-[#004225] pl-4">Impact Gallery</h1>
      
      {/* Grid Implementation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {galleryImages.map((img) => (
          <div 
            key={img.id}
            className="group relative cursor-pointer overflow-hidden rounded-xl border-4 border-white shadow-lg"
            onClick={() => setSelectedImg(img.src)}
          >
            <img 
              src={img.src} 
              alt={img.title} 
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-[#004225]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Maximize2 className="text-white" size={32} />
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Viewer Implementation */}
      {selectedImg && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4">
          <button 
            onClick={() => setSelectedImg(null)}
            className="absolute top-6 right-6 text-white hover:text-[#004225] transition"
          >
            <X size={40} />
          </button>
          <img 
            src={selectedImg} 
            className="max-w-full max-h-[85vh] rounded-lg border-2 border-[#004225]" 
            alt="Enlarged view" 
          />
        </div>
      )}
    </div>
  );
}