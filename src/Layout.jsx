import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Phone, MapPin, Instagram } from 'lucide-react';

export default function Layout({ children, currentPageName }) {
  const showFooter = !['Checkout'].includes(currentPageName);

  return (
    <div dir="rtl" className="min-h-screen flex flex-col">
      <style>{`
        :root {
          --primary: #C41E3A;
          --primary-dark: #A01830;
        }
        
        body {
          font-family: 'Assistant', 'Heebo', sans-serif;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #C41E3A;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #A01830;
        }
        
        /* Hide scrollbar for horizontal scroll */
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <main className="flex-1">
        {children}
      </main>

      {showFooter && (
        <footer className="bg-neutral-900 text-white py-16">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-12">
              {/* Brand */}
              <div className="md:col-span-1">
                <Link to={createPageUrl('Home')} className="mb-4 inline-block">
                  <img 
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/699766826c90c018f44d49c2/91f23122a_OnPaste20250630-082108.png"
                    alt="פיצה לואיז"
                    className="h-16"
                  />
                </Link>
                <p className="text-neutral-400 mb-6">
                  הביס של ניו יורק, עכשיו אצלך.
                  סלייסים ענקיים בסגנון ברוקלין.
                </p>
                <div className="flex gap-3">
                  <a
                    href="https://instagram.com/pizzalouise"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-neutral-800 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href="https://tiktok.com/@pizzalouise"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-neutral-800 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-bold text-lg mb-4">ניווט מהיר</h4>
                <ul className="space-y-3">
                  <li>
                    <Link to={createPageUrl('Home')} className="text-neutral-400 hover:text-white transition-colors">
                      עמוד הבית
                    </Link>
                  </li>
                  <li>
                    <Link to={createPageUrl('Menu')} className="text-neutral-400 hover:text-white transition-colors">
                      התפריט
                    </Link>
                  </li>
                  <li>
                    <Link to={createPageUrl('About')} className="text-neutral-400 hover:text-white transition-colors">
                      אודות
                    </Link>
                  </li>
                  <li>
                    <Link to={createPageUrl('Contact')} className="text-neutral-400 hover:text-white transition-colors">
                      צור קשר
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-bold text-lg mb-4">צור קשר</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-neutral-400">
                    <Phone className="h-4 w-4 text-red-500" />
                    <a href="tel:03-1234567" className="hover:text-white transition-colors">
                      03-1234567
                    </a>
                  </li>
                  <li className="flex items-center gap-2 text-neutral-400">
                    <MapPin className="h-4 w-4 text-red-500" />
                    <span>דיזנגוף 99, תל אביב</span>
                  </li>
                </ul>
              </div>

              {/* Hours */}
              <div>
                <h4 className="font-bold text-lg mb-4">שעות פעילות</h4>
                <ul className="space-y-2 text-neutral-400">
                  <li className="flex justify-between">
                    <span>א׳ - ה׳</span>
                    <span>11:00 - 23:00</span>
                  </li>
                  <li className="flex justify-between">
                    <span>ו׳</span>
                    <span>11:00 - 15:00</span>
                  </li>
                  <li className="flex justify-between">
                    <span>ש׳</span>
                    <span className="text-red-400">סגור</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-neutral-800 mt-12 pt-8 text-center text-neutral-500 text-sm">
              <p>© {new Date().getFullYear()} פיצה לואיז. כל הזכויות שמורות.</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}