import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ChevronLeft, 
  Phone, 
  MapPin, 
  Clock, 
  Mail,
  Instagram,
  MessageCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <div dir="rtl" className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to={createPageUrl('Home')} className="flex items-center gap-2">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/699766826c90c018f44d49c2/91f23122a_OnPaste20250630-082108.png"
                alt="פיצה לואיז"
                className="h-12"
              />
            </Link>

            <Link to={createPageUrl('Menu')}>
              <Button className="bg-red-600 hover:bg-red-700 rounded-full">
                הזמן עכשיו
                <ChevronLeft className="mr-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-neutral-900 py-16">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4">צור קשר</h1>
            <p className="text-neutral-400 text-lg">נשמח לשמוע מכם!</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Map */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Cards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Phone */}
              <a 
                href="tel:03-1234567"
                className="block bg-neutral-50 rounded-2xl p-6 hover:bg-neutral-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-red-600 rounded-xl flex items-center justify-center">
                    <Phone className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-neutral-900">טלפון להזמנות</h3>
                    <p className="text-neutral-600 text-lg">03-1234567</p>
                  </div>
                </div>
              </a>

              {/* Address */}
              <div className="bg-neutral-50 rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-red-600 rounded-xl flex items-center justify-center">
                    <MapPin className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-neutral-900">הכתובת שלנו</h3>
                    <p className="text-neutral-600 text-lg">רחוב דיזנגוף 99, תל אביב</p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-neutral-50 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-neutral-900 mb-3">שעות פעילות</h3>
                    <div className="space-y-2 text-neutral-600">
                      <div className="flex justify-between">
                        <span>ראשון - חמישי</span>
                        <span className="font-medium">11:00 - 23:00</span>
                      </div>
                      <div className="flex justify-between">
                        <span>שישי</span>
                        <span className="font-medium">11:00 - 15:00</span>
                      </div>
                      <div className="flex justify-between">
                        <span>שבת</span>
                        <span className="font-medium text-red-600">סגור</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email */}
              <a 
                href="mailto:info@pizzalouise.co.il"
                className="block bg-neutral-50 rounded-2xl p-6 hover:bg-neutral-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-red-600 rounded-xl flex items-center justify-center">
                    <Mail className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-neutral-900">אימייל</h3>
                    <p className="text-neutral-600 text-lg">info@pizzalouise.co.il</p>
                  </div>
                </div>
              </a>

              {/* Social */}
              <div className="bg-neutral-50 rounded-2xl p-6">
                <h3 className="font-bold text-lg text-neutral-900 mb-4">עקבו אחרינו</h3>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com/pizzalouise"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <Instagram className="h-6 w-6 text-white" />
                  </a>
                  <a
                    href="https://tiktok.com/@pizzalouise"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-black rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <svg viewBox="0 0 24 24" className="h-6 w-6 text-white fill-current">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                  </a>
                  <a
                    href="https://wa.me/9721234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <MessageCircle className="h-6 w-6 text-white" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="h-[600px] rounded-2xl overflow-hidden shadow-lg"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3381.0!2d34.7749!3d32.0853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151d4ca6193b7c1f%3A0xc1fb72a2c0963f90!2sDizengoff%20St%2099%2C%20Tel%20Aviv-Yafo!5e0!3m2!1sen!2sil!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="מפת הגעה לפיצה לואיז"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Delivery Areas */}
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-black text-neutral-900 mb-4">אזורי משלוח</h2>
            <p className="text-neutral-600">אנחנו מגיעים עד אליכם!</p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              'תל אביב מרכז',
              'פלורנטין',
              'נווה צדק',
              'רוטשילד',
              'לב העיר',
              'הצפון הישן',
              'הצפון החדש',
              'רמת אביב',
              'יפו',
              'בת ים (חלקי)'
            ].map((area, index) => (
              <motion.span
                key={area}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-4 py-2 bg-white rounded-full text-neutral-700 shadow-sm"
              >
                {area}
              </motion.span>
            ))}
          </div>

          <p className="text-center text-neutral-500 text-sm mt-8">
            * דמי משלוח: ₪15 | משלוח חינם בהזמנה מעל ₪150
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-red-600">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-black text-white mb-4">רעבים?</h2>
          <p className="text-white/80 mb-8">הזמינו עכשיו ותהנו מהפיצה הניו יורקית הכי טובה בעיר</p>
          <Link to={createPageUrl('Menu')}>
            <Button 
              size="lg"
              className="bg-white text-red-600 hover:bg-neutral-100 rounded-full px-8"
            >
              להזמנה
              <ChevronLeft className="mr-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}