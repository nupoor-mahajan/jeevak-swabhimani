import './globals.css';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-gray-800 antialiased`}>
        <Navbar />
        <main className="min-h-screen pt-24">{children}</main>
        <footer className="py-12 bg-white border-t text-center text-gray-500 text-sm">
          <div className="max-w-6xl mx-auto px-4">
            <p>© 2026 NGO Name. Registered Non-Profit Organization.</p>
            <div className="mt-2 space-x-4">
              <a href="#" className="hover:text-brand">Facebook</a>
              <a href="#" className="hover:text-brand">Twitter</a>
              <a href="#" className="hover:text-brand">Instagram</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}