import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ShoppingBag, Plus, Minus, Trash2, ArrowRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const savedCart = localStorage.getItem('pizza_louise_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  };

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('pizza_louise_cart', JSON.stringify(newCart));
  };

  const removeFromCart = (itemId) => {
    saveCart(cart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, change) => {
    const newCart = cart.map(item => {
      if (item.id === itemId) {
        const newQty = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQty };
      }
      return item;
    });
    saveCart(newCart);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div dir="rtl" className="min-h-screen bg-neutral-50">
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
              <Button variant="outline" className="rounded-full">
                <ArrowRight className="h-4 w-4 ml-2" />
                חזרה לתפריט
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <h1 className="text-3xl font-black text-neutral-900 mb-8">
          <ShoppingBag className="inline-block ml-2 h-8 w-8" />
          סל הקניות
        </h1>

        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-12 w-12 text-neutral-400" />
            </div>
            <h2 className="text-2xl font-bold text-neutral-900 mb-2">הסל ריק</h2>
            <p className="text-neutral-500 mb-8">הוסיפו פיצות טעימות לסל!</p>
            <Link to={createPageUrl('Menu')}>
              <Button className="bg-red-600 hover:bg-red-700 rounded-full px-8">
                לתפריט
                <ChevronLeft className="mr-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {cart.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-2xl p-4 shadow-sm"
                  >
                    <div className="flex gap-4">
                      <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                        <img
                          src={item.pizza_image || "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&q=80"}
                          alt={item.pizza_name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-bold text-lg text-neutral-900">{item.pizza_name}</h3>
                            <p className="text-sm text-neutral-500">{item.size}</p>
                            {item.toppings.length > 0 && (
                              <p className="text-sm text-neutral-500">
                                תוספות: {item.toppings.join(', ')} ({item.topping_placement})
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-neutral-400 hover:text-red-600 transition-colors p-1"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-3 bg-neutral-100 rounded-full p-1">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="font-bold w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                          <span className="text-xl font-black text-neutral-900">
                            ₪{item.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
                <h2 className="text-xl font-bold text-neutral-900 mb-6">סיכום הזמנה</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-neutral-600">
                    <span>סכום ביניים ({cartItemsCount} פריטים)</span>
                    <span>₪{cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-neutral-600">
                    <span>משלוח</span>
                    <span>ייקבע בהמשך</span>
                  </div>
                </div>

                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-neutral-900">סה״כ</span>
                    <span className="text-2xl font-black text-red-600">₪{cartTotal}</span>
                  </div>
                </div>

                <Link to={createPageUrl('Checkout')}>
                  <Button className="w-full bg-red-600 hover:bg-red-700 rounded-full py-6 text-lg">
                    להמשך לתשלום
                    <ChevronLeft className="mr-2 h-5 w-5" />
                  </Button>
                </Link>

                <Link to={createPageUrl('Menu')}>
                  <Button variant="ghost" className="w-full mt-3 text-neutral-600">
                    להוסיף עוד פריטים
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}