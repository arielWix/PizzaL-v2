import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { ShoppingBag, Plus, Minus, X, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const SIZES = [
  { id: 'personal', name: 'אישית', priceMultiplier: 0.6 },
  { id: 'medium', name: 'משפחתית', priceMultiplier: 1 },
  { id: 'large', name: 'XL', priceMultiplier: 1.4 },
];

const TOPPING_PLACEMENTS = [
  { id: 'all', name: 'על הכל' },
  { id: 'half_right', name: 'חצי ימין' },
  { id: 'half_left', name: 'חצי שמאל' },
];

export default function Menu() {
  const [pizzas, setPizzas] = useState([]);
  const [toppings, setToppings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPizza, setSelectedPizza] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [selectedSize, setSelectedSize] = useState('medium');
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [toppingPlacement, setToppingPlacement] = useState('all');

  useEffect(() => {
    loadData();
    loadCart();
  }, []);

  const loadData = async () => {
    const [pizzasData, toppingsData] = await Promise.all([
      base44.entities.Pizza.filter({ is_available: true }, "order"),
      base44.entities.Topping.filter({ is_available: true })
    ]);
    setPizzas(pizzasData);
    setToppings(toppingsData);
    setLoading(false);
  };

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

  const openPizzaDialog = (pizza) => {
    setSelectedPizza(pizza);
    setSelectedSize('medium');
    setSelectedToppings([]);
    setToppingPlacement('all');
    setDialogOpen(true);
  };

  const calculateItemPrice = () => {
    if (!selectedPizza) return 0;
    const sizeMultiplier = SIZES.find(s => s.id === selectedSize)?.priceMultiplier || 1;
    const basePrice = selectedPizza.price * sizeMultiplier;
    const toppingsPrice = selectedToppings.reduce((sum, t) => sum + t.price, 0);
    return Math.round(basePrice + toppingsPrice);
  };

  const addToCart = () => {
    const item = {
      id: Date.now(),
      pizza_id: selectedPizza.id,
      pizza_name: selectedPizza.name,
      pizza_image: selectedPizza.image,
      size: SIZES.find(s => s.id === selectedSize)?.name,
      size_id: selectedSize,
      toppings: selectedToppings.map(t => t.name),
      topping_placement: TOPPING_PLACEMENTS.find(p => p.id === toppingPlacement)?.name,
      price: calculateItemPrice(),
      quantity: 1
    };
    saveCart([...cart, item]);
    setDialogOpen(false);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);


  const toggleTopping = (topping) => {
    if (selectedToppings.find(t => t.name === topping.name)) {
      setSelectedToppings(selectedToppings.filter(t => t.name !== topping.name));
    } else {
      setSelectedToppings([...selectedToppings, topping]);
    }
  };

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

            <Link to={createPageUrl('Cart')}>
              <Button 
                className="bg-red-600 hover:bg-red-700 rounded-full px-6 relative"
              >
                <ShoppingBag className="h-5 w-5 ml-2" />
                לסל ({cartItemsCount})
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2 -left-2 w-6 h-6 bg-neutral-900 text-white text-xs rounded-full flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-neutral-900 py-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">התפריט שלנו</h1>
          <p className="text-neutral-400 text-lg">סלייסים ענקיים בסגנון ניו יורקי אמיתי</p>
        </div>
      </section>

      {/* Pizza Grid */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-3xl p-6 animate-pulse">
                  <div className="aspect-square bg-neutral-200 rounded-2xl mb-4" />
                  <div className="h-6 bg-neutral-200 rounded mb-2" />
                  <div className="h-4 bg-neutral-200 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : pizzas.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {pizzas.map((pizza, index) => (
                  <motion.div
                    key={pizza.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.05 }}
                    className="group"
                  >
                    <div 
                      onClick={() => openPizzaDialog(pizza)}
                      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
                    >
                      <div className="relative aspect-square overflow-hidden">
                        <img
                          src={pizza.image || "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80"}
                          alt={pizza.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {pizza.is_popular && (
                          <Badge className="absolute top-4 right-4 bg-red-600 hover:bg-red-600">
                            🔥 פופולרי
                          </Badge>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-4 right-4 left-4">
                          <h3 className="text-xl font-bold text-white">{pizza.name}</h3>
                        </div>
                      </div>
                      <div className="p-5">
                        <p className="text-neutral-500 text-sm mb-4 line-clamp-2">{pizza.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-black text-neutral-900">₪{pizza.price}</span>
                          <Button 
                            className="bg-red-600 hover:bg-red-700 rounded-full"
                            onClick={(e) => {
                              e.stopPropagation();
                              openPizzaDialog(pizza);
                            }}
                          >
                            <Plus className="h-4 w-4 ml-1" />
                            הוסף
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-neutral-500 text-lg">אין פיצות בקטגוריה זו</p>
            </div>
          )}
        </div>
      </section>

      {/* Pizza Customization Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto pb-4" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">{selectedPizza?.name}</DialogTitle>
          </DialogHeader>

          {selectedPizza && (
            <div className="space-y-6">
              <div className="aspect-video rounded-xl overflow-hidden">
                <img
                  src={selectedPizza.image || "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80"}
                  alt={selectedPizza.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-neutral-600">{selectedPizza.description}</p>

              {/* Size Selection */}
              <div>
                <h4 className="font-bold text-lg mb-3">בחר גודל</h4>
                <RadioGroup value={selectedSize} onValueChange={setSelectedSize}>
                  <div className="grid grid-cols-3 gap-3">
                    {SIZES.map(size => (
                      <div key={size.id}>
                        <RadioGroupItem
                          value={size.id}
                          id={size.id}
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor={size.id}
                          className="flex flex-col items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all peer-data-[state=checked]:border-red-600 peer-data-[state=checked]:bg-red-50 hover:border-neutral-300"
                        >
                          <span className="font-bold">{size.name}</span>
                          <span className="text-sm text-neutral-500">
                            ₪{Math.round(selectedPizza.price * size.priceMultiplier)}
                          </span>
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </div>

              {/* Toppings */}
              {toppings.length > 0 && (
                <div>
                  <h4 className="font-bold text-lg mb-3">תוספות</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {toppings.map(topping => (
                      <div
                        key={topping.id}
                        onClick={() => toggleTopping(topping)}
                        className={`flex items-center justify-between p-3 border-2 rounded-xl cursor-pointer transition-all ${
                          selectedToppings.find(t => t.name === topping.name)
                            ? 'border-red-600 bg-red-50'
                            : 'border-neutral-200 hover:border-neutral-300'
                        }`}
                      >
                        <span className="font-medium">{topping.name}</span>
                        <span className="text-sm text-neutral-500">+₪{topping.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Topping Placement */}
              {selectedToppings.length > 0 && (
                <div>
                  <h4 className="font-bold text-lg mb-3">מיקום התוספות</h4>
                  <RadioGroup value={toppingPlacement} onValueChange={setToppingPlacement}>
                    <div className="flex gap-3">
                      {TOPPING_PLACEMENTS.map(placement => (
                        <div key={placement.id} className="flex-1">
                          <RadioGroupItem
                            value={placement.id}
                            id={placement.id}
                            className="peer sr-only"
                          />
                          <Label
                            htmlFor={placement.id}
                            className="flex items-center justify-center p-3 border-2 rounded-xl cursor-pointer transition-all peer-data-[state=checked]:border-red-600 peer-data-[state=checked]:bg-red-50 hover:border-neutral-300"
                          >
                            {placement.name}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>
              )}

              {/* Add to Cart */}
              <div className="sticky bottom-0 bg-white border-t pt-6 pb-2 -mx-6 px-6 mt-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-sm text-neutral-500">סה״כ</span>
                    <p className="text-3xl font-black text-red-600">₪{calculateItemPrice()}</p>
                  </div>
                  <Button 
                    onClick={addToCart}
                    className="bg-red-600 hover:bg-red-700 rounded-full px-8 py-6 text-lg shadow-lg"
                  >
                    הוסף לסל
                    <ChevronLeft className="mr-2 h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Floating Cart Button (Mobile) */}
      {cartItemsCount > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-6 left-6 right-6 md:hidden z-50"
        >
          <Link to={createPageUrl('Cart')}>
            <Button className="w-full bg-neutral-900 hover:bg-neutral-800 rounded-full py-6 text-lg shadow-2xl">
              <ShoppingBag className="h-5 w-5 ml-2" />
              לסל • {cartItemsCount} פריטים • ₪{cartTotal}
              <ChevronLeft className="h-5 w-5 mr-auto" />
            </Button>
          </Link>
        </motion.div>
      )}
    </div>
  );
}