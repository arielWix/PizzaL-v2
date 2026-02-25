import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ChevronLeft, Flame, Clock, Award, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function About() {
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
                לתפריט
                <ChevronLeft className="mr-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=1920&q=80"
            alt="תנור פיצה"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-red-400 font-medium mb-4 block">הסיפור שלנו</span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              אודות פיצה לואיז
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              מסורת הפיצה הניו יורקית האותנטית, ישר מברוקלין לתל אביב
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-red-600 font-medium mb-2 block">איך הכל התחיל</span>
              <h2 className="text-4xl font-black text-neutral-900 mb-6">
                החלום של לואיז
              </h2>
              <div className="space-y-4 text-neutral-600 text-lg leading-relaxed">
                <p>
                  הכל התחיל בחלום של לואיז, בן למהגרים איטלקים שגדל ברחובות ברוקלין.
                  מילדות הוא למד את סודות הבצק המושלם מסבתו, ואת אומנות האפייה 
                  בתנור אבן מאביו שניהל פיצריית שכונה.
                </p>
                <p>
                  בשנת 2024, לאחר שנים של עבודה בפיצריות המפורסמות ביותר בניו יורק,
                  לואיז החליט להביא את הטעם האותנטי לישראל. הוא עבר את האוקיינוס
                  יחד עם המתכונים המקוריים, הטכניקות הייחודיות, ובעיקר - האהבה לפיצה אמיתית.
                </p>
                <p>
                  היום, כל סלייס בפיצה לואיז מכיל את אותה המסורת,
                  את אותו הביס הפריך, ואת אותה הגבינה הנמתחת שהפכה את הפיצה הניו יורקית לאגדה.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=800&q=80"
                  alt="פיצה ניו יורקית"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-red-600 text-white p-6 rounded-2xl shadow-xl">
                <p className="text-4xl font-black">2024</p>
                <p className="text-sm">נוסדנו בגאווה</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-red-600 font-medium mb-2 block">הערכים שלנו</span>
            <h2 className="text-4xl font-black text-neutral-900">מה מבדיל אותנו</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Flame,
                title: 'תנור אבן',
                description: 'אפייה ב-400 מעלות לקראסט מושלם'
              },
              {
                icon: Clock,
                title: 'בצק 48 שעות',
                description: 'התפחה ארוכה לטעם עשיר ומרקם מושלם'
              },
              {
                icon: Award,
                title: 'חומרי גלם מובחרים',
                description: 'רק הטוב ביותר מגיע לפיצה שלנו'
              },
              {
                icon: Heart,
                title: 'עשוי באהבה',
                description: 'כל פיצה נאפית בתשומת לב מלאה'
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">{value.title}</h3>
                <p className="text-neutral-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=400&q=80"
                    alt="בצק"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden mt-8">
                  <img
                    src="https://images.unsplash.com/photo-1571066811602-716837d681de?w=400&q=80"
                    alt="תנור"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=400&q=80"
                    alt="גבינה"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden mt-8">
                  <img
                    src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80"
                    alt="פיצה מוכנה"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <span className="text-red-600 font-medium mb-2 block">התהליך שלנו</span>
              <h2 className="text-4xl font-black text-neutral-900 mb-6">
                מהבצק לביס
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900">לישת הבצק</h4>
                    <p className="text-neutral-600">בצק נילוש ביד עם קמח איטלקי מובחר</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900">התפחה איטית</h4>
                    <p className="text-neutral-600">48 שעות של התפחה לטעם ומרקם מושלמים</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900">רוטב ביתי</h4>
                    <p className="text-neutral-600">עגבניות סן מרזנו, בזיליקום טרי ושמן זית</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900">אפייה בתנור אבן</h4>
                    <p className="text-neutral-600">90 שניות ב-400 מעלות לקראסט מושלם</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-red-600">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              מוכנים לטעום?
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-lg mx-auto">
              בואו לגלות למה כולם מדברים על הפיצה שלנו
            </p>
            <Link to={createPageUrl('Menu')}>
              <Button 
                size="lg"
                className="bg-white text-red-600 hover:bg-neutral-100 text-lg px-10 py-7 rounded-full"
              >
                להזמנה עכשיו
                <ChevronLeft className="mr-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}