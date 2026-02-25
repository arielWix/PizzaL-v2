import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { ChevronLeft, Phone, MapPin, Clock, Star, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function Home() {
  const [popularPizzas, setPopularPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPopularPizzas();
  }, []);

  const loadPopularPizzas = async () => {
    const pizzas = await base44.entities.Pizza.filter({ is_popular: true, is_available: true }, "order");
    setPopularPizzas(pizzas.slice(0, 3));
    setLoading(false);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1920&q=80"
            alt="פיצה ניו יורקית"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/60 to-black/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="px-3 py-1 bg-red-600 text-white text-sm font-medium rounded-full">
                מאז 2024
              </span>
              <span className="px-3 py-1 bg-white/10 backdrop-blur text-white text-sm rounded-full">
                ⭐ 4.9 דירוג
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black text-white mb-4 leading-none">
              פיצה
              <span className="block text-red-500">לואיז</span>
            </h1>

            <p className="text-2xl md:text-3xl text-white/90 font-light mb-8">
              הביס של ניו יורק, עכשיו אצלך
            </p>

            <p className="text-lg text-white/70 mb-10 max-w-lg">
              סלייסים ענקיים, בצק דק ופריך, גבינה נמתחת.
              המסורת האותנטית של פיצריות ברוקלין מגיעה לישראל.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to={createPageUrl('Menu')}>
                <Button 
                  size="lg" 
                  className="bg-red-600 hover:bg-red-700 text-white text-lg px-8 py-6 rounded-full shadow-2xl shadow-red-600/30 transition-all hover:scale-105"
                >
                  הזמן עכשיו
                  <ChevronLeft className="mr-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to={createPageUrl('Menu')}>
                <Button 
                  size="lg" 
                  className="bg-red-600 hover:bg-red-700 text-white text-lg px-8 py-6 rounded-full shadow-2xl shadow-red-600/30 transition-all hover:scale-105"
                >
                  צפה בתפריט
                  <ChevronLeft className="mr-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Features Strip */}
      <section className="bg-red-600 py-6">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-white">
            <div className="flex items-center gap-3">
              <Clock className="h-6 w-6" />
              <span className="font-medium">משלוח עד 45 דקות</span>
            </div>
            <div className="flex items-center gap-3">
              <Flame className="h-6 w-6" />
              <span className="font-medium">תנור אבן 400°</span>
            </div>
            <div className="flex items-center gap-3">
              <Star className="h-6 w-6" />
              <span className="font-medium">חומרי גלם מובחרים</span>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Pizzas Section */}
      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-red-600 font-medium mb-2 block">הנבחרות שלנו</span>
            <h2 className="text-4xl md:text-5xl font-black text-neutral-900">
              הפיצות הפופולריות
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {loading ? (
              [...Array(3)].map((_, i) => (
                <div key={i} className="bg-white rounded-3xl p-6 animate-pulse">
                  <div className="aspect-square bg-neutral-200 rounded-2xl mb-4" />
                  <div className="h-6 bg-neutral-200 rounded mb-2" />
                  <div className="h-4 bg-neutral-200 rounded w-2/3" />
                </div>
              ))
            ) : popularPizzas.length > 0 ? (
              popularPizzas.map((pizza, index) => (
                <motion.div
                  key={pizza.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="relative aspect-square mb-4 overflow-hidden rounded-2xl">
                      <img
                        src={pizza.image || "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80"}
                        alt={pizza.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {pizza.is_popular && (
                        <span className="absolute top-3 right-3 bg-red-600 text-white text-xs px-3 py-1 rounded-full">
                          🔥 פופולרי
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-1">{pizza.name}</h3>
                    <p className="text-neutral-500 text-sm mb-3 line-clamp-2">{pizza.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black text-red-600">₪{pizza.price}</span>
                      <Link to={createPageUrl('Menu')}>
                        <Button size="sm" className="bg-neutral-900 hover:bg-neutral-800 rounded-full">
                          הזמן
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-3 text-center py-12 text-neutral-500">
                <p>בקרוב נוסיף את הפיצות שלנו!</p>
                <Link to={createPageUrl('Menu')}>
                  <Button className="mt-4 bg-red-600 hover:bg-red-700">צפה בתפריט המלא</Button>
                </Link>
              </div>
            )}
          </div>

          <div className="text-center mt-12">
            <Link to={createPageUrl('Menu')}>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white rounded-full px-8"
              >
                לתפריט המלא
                <ChevronLeft className="mr-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                <img
                  src="https://louisepizza.lovable.app/assets/about-img-DhAZDCG8.jpg"
                  alt="פיצה מהתנור"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-red-600 text-white p-6 rounded-2xl shadow-xl">
                <p className="text-4xl font-black">400°</p>
                <p className="text-sm">תנור אבן</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-red-600 font-medium mb-2 block">קצת עלינו</span>
              <h2 className="text-4xl md:text-5xl font-black text-neutral-900 mb-6">
                ניו יורק.
                <span className="block">ראשון לציון.</span>
              </h2>
              <div className="space-y-4 text-neutral-600 text-lg leading-relaxed">
                <p>
                  פיצה לואיז נוסדה מתוך אהבה אמיתית לפיצה ניו יורקית ורצון להביא לישראל את הטעמים האותנטיים של מנהטן וברוקלין.
                </p>
                <p>
                  משולשים ענקיים ברוח ניו יורקית אמיתית, כשרים חלבי עם הכשרה מהודרת. כל פיצה מוכנה בקפדנות מקסימלית, מהעיסה שנילושה בבוקר ועד לתוספות הטריות שמגיעות מידי יום.
                </p>
                <p>
                  חומרי גלם מהמעלה הראשונה, בצק טרי יום יום, רוטב עגבניות ביתי וגבינת מוצרלה פרימיום.
                </p>
              </div>
              <Link to={createPageUrl('About')}>
                <Button
                  variant="outline"
                  className="mt-8 border-2 border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white rounded-full px-6"
                >
                  קראו עוד עלינו
                  <ChevronLeft className="mr-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=1920&q=80"
            alt="פיצה"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              רעבים?
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-lg mx-auto">
              הפיצה הניו יורקית הכי טובה בעיר מחכה לכם.
              משלוח מהיר עד הבית או איסוף עצמי.
            </p>
            <Link to={createPageUrl('Menu')}>
              <Button 
                size="lg" 
                className="bg-red-600 hover:bg-red-700 text-white text-xl px-12 py-7 rounded-full shadow-2xl shadow-red-600/30 transition-all hover:scale-105"
              >
                להזמנה עכשיו
                <ChevronLeft className="mr-2 h-6 w-6" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Contact Strip */}
      <section className="bg-neutral-900 py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="text-white">
              <div className="w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Phone className="h-7 w-7" />
              </div>
              <h3 className="font-bold text-lg mb-2">טלפון להזמנות</h3>
              <p className="text-white/70 text-lg">03-1234567</p>
            </div>
            <div className="text-white">
              <div className="w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-7 w-7" />
              </div>
              <h3 className="font-bold text-lg mb-2">הכתובת שלנו</h3>
              <p className="text-white/70 text-lg">רחוב דיזנגוף 99, תל אביב</p>
            </div>
            <div className="text-white">
              <div className="w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="h-7 w-7" />
              </div>
              <h3 className="font-bold text-lg mb-2">שעות פעילות</h3>
              <p className="text-white/70 text-lg">א׳-ה׳ 11:00-23:00 | ו׳ 11:00-15:00</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}