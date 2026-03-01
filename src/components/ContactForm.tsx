"use client";
import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    // Spam Protection
    if (formData.get("_bot_check")) return;

    const res = await fetch('/api/contact', {
      method: 'POST',
      body: JSON.stringify(Object.fromEntries(formData)),
    });

    if (res.ok) setStatus("Message sent successfully. We'll be in touch!");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-5">
      <input type="checkbox" name="_bot_check" className="hidden" />
      
      <div>
        <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Your Name</label>
        <input name="name" required placeholder="John Doe" className="w-full p-3 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-brand outline-none transition" />
      </div>

      <div>
        <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Email Address</label>
        <input name="email" type="email" required placeholder="john@example.com" className="w-full p-3 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-brand outline-none transition" />
      </div>

      <div>
        <label className="text-xs font-bold uppercase text-gray-400 mb-1 block">Message</label>
        <textarea name="message" rows={4} required className="w-full p-3 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-brand outline-none transition" />
      </div>

      <button className="w-full bg-brand text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-blue-200 transition-all">
        Send Message
      </button>

      {status && <p className="text-center text-green-600 text-sm font-medium">{status}</p>}
    </form>
  );
}