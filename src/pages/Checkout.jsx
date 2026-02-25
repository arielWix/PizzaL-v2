import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { 
  ArrowRight, 
  Truck, 
  Store, 
  CreditCard, 
  Banknote,
  CheckCircle,
  Loader2,
  Phone,
  User,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { motion, AnimatePresence } from 'framer-motion';

const DELIVERY_FEE = 15;

export default function Checkout() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const [formData, setFormData] = useState({
    customer_name: '',
    customer_phone: '',
    customer_email: '',
    delivery_type: 'delivery',
    address: '',
    city: '',
    notes: '',
    payment_method: 'cash'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const savedCart = localStorage.getItem('pizza_louise_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = formData.delivery_type === 'delivery' ? DELIVERY_FEE : 0;
  const totalAmount = cartTotal + deliveryFee;

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.customer_name.trim()) {
      newErrors.customer_name = 'נא להזין שם';
    }
    
    if (!formData.customer_phone.trim()) {
      newErrors.customer_phone = 'נא להזין טלפון';
    } else if (!/^0\d{9}$/.test(formData.customer_phone.replace(/-/g, ''))) {
      newErrors.customer_phone = 'מספר טלפון לא תקין';
    }
    
    if (formData.delivery_type === 'delivery') {
      if (!formData.address.trim()) {
        newErrors.address = 'נא להזין כתובת';
      }
      if (!formData.city.trim()) {
        newErrors.city = 'נא להזין עיר';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);

    const orderData = {
      ...formData,
      items: cart.map(item => ({
        pizza_id: item.pizza_id,
        pizza_name: item.pizza_name,
        quantity: item.quantity,
        size: item.size,
        toppings: item.toppings,
        topping_placement: item.topping_placement,
        item_price: item.price
      })),
      subtotal: cartTotal,
      delivery_fee: deliveryFee,
      total: totalAmount,
      status: 'pending'
    };

    const order = await base44.entities.Order.create(orderData);
    
    localStorage.removeItem('pizza_louise_cart');
    setOrderId(order.id);
    setOrderComplete(true);
    setLoading(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  if (orderComplete) {
    return (
      <div dir="rtl" className="min-h-screen bg-neutral-50 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 md:p-12 max-w-lg w-full text-center shadow-xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="h-10 w-10 text-green-600" />
          </motion.div>
          
          <h1 className="text-3xl font-black text-neutral-900 mb-4">ההזמנה התקבלה!</h1>
          <p className="text-neutral-600 mb-2">תודה שהזמנתם מפיצה לואיז</p>
          <p className="text-sm text-neutral-500 mb-8">מספר הזמנה: {orderId}</p>
          
          <div className="bg-neutral-50 rounded-2xl p-6 mb-8 text-right">
            <h3 className="font-bold mb-3">פרטי ההזמנה:</h3>
            <div className="space-y-2 text-sm text-neutral-600">
              <p>סוג: {formData.delivery_type === 'delivery' ? 'משלוח' : 'איסוף עצמי'}</p>
              {formData.delivery_type === 'delivery' && (
                <p>כתובת: {formData.address}, {formData.city}</p>
              )}
              <p>סה״כ לתשלום: ₪{totalAmount}</p>
              <p>תשלום: {formData.payment_method === 'cash' ? 'מזומן' : 'כרטיס אשראי'}</p>
            </div>
          </div>

          <div className="space-y-3">
            <Link to={createPageUrl('Home')}>
              <Button className="w-full bg-red-600 hover:bg-red-700 rounded-full py-6">
                חזרה לעמוד הבית
              </Button>
            </Link>
            <a href="tel:03-1234567">
              <Button variant="outline" className="w-full rounded-full py-6">
                <Phone className="h-4 w-4 ml-2" />
                התקשרו אלינו
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div dir="rtl" className="min-h-screen bg-neutral-50 flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-neutral-900 mb-4">הסל ריק</h1>
          <Link to={createPageUrl('Menu')}>
            <Button className="bg-red-600 hover:bg-red-700 rounded-full">
              לתפריט
            </Button>
          </Link>
        </div>
      </div>
    );
  }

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
              <Button variant="outline" className="rounded-full">
                <ArrowRight className="h-4 w-4 ml-2" />
                חזרה לסל
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <h2 className="text-xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                  <User className="h-5 w-5 text-red-600" />
                  פרטים אישיים
                </h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-neutral-700">שם מלא *</Label>
                    <Input
                      id="name"
                      value={formData.customer_name}
                      onChange={(e) => handleInputChange('customer_name', e.target.value)}
                      className={`mt-1 rounded-xl ${errors.customer_name ? 'border-red-500' : ''}`}
                      placeholder="ישראל ישראלי"
                    />
                    {errors.customer_name && (
                      <p className="text-red-500 text-sm mt-1">{errors.customer_name}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="phone" className="text-neutral-700">טלפון *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.customer_phone}
                      onChange={(e) => handleInputChange('customer_phone', e.target.value)}
                      className={`mt-1 rounded-xl ${errors.customer_phone ? 'border-red-500' : ''}`}
                      placeholder="050-1234567"
                    />
                    {errors.customer_phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.customer_phone}</p>
                    )}
                  </div>
                  
                  <div className="md:col-span-2">
                    <Label htmlFor="email" className="text-neutral-700">אימייל (אופציונלי)</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.customer_email}
                      onChange={(e) => handleInputChange('customer_email', e.target.value)}
                      className="mt-1 rounded-xl"
                      placeholder="example@email.com"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Delivery Type */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <h2 className="text-xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                  <Truck className="h-5 w-5 text-red-600" />
                  אופן קבלת ההזמנה
                </h2>
                
                <RadioGroup 
                  value={formData.delivery_type} 
                  onValueChange={(value) => handleInputChange('delivery_type', value)}
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <RadioGroupItem value="delivery" id="delivery" className="peer sr-only" />
                      <Label
                        htmlFor="delivery"
                        className="flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all peer-data-[state=checked]:border-red-600 peer-data-[state=checked]:bg-red-50 hover:border-neutral-300"
                      >
                        <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                          <Truck className="h-6 w-6 text-red-600" />
                        </div>
                        <div>
                          <p className="font-bold">משלוח</p>
                          <p className="text-sm text-neutral-500">+₪{DELIVERY_FEE} דמי משלוח</p>
                        </div>
                      </Label>
                    </div>
                    
                    <div>
                      <RadioGroupItem value="pickup" id="pickup" className="peer sr-only" />
                      <Label
                        htmlFor="pickup"
                        className="flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all peer-data-[state=checked]:border-red-600 peer-data-[state=checked]:bg-red-50 hover:border-neutral-300"
                      >
                        <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                          <Store className="h-6 w-6 text-red-600" />
                        </div>
                        <div>
                          <p className="font-bold">איסוף עצמי</p>
                          <p className="text-sm text-neutral-500">דיזנגוף 99, תל אביב</p>
                        </div>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>

                {/* Delivery Address */}
                <AnimatePresence>
                  {formData.delivery_type === 'delivery' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-6 space-y-4"
                    >
                      <div>
                        <Label htmlFor="address" className="text-neutral-700">כתובת *</Label>
                        <Input
                          id="address"
                          value={formData.address}
                          onChange={(e) => handleInputChange('address', e.target.value)}
                          className={`mt-1 rounded-xl ${errors.address ? 'border-red-500' : ''}`}
                          placeholder="רחוב, מספר בית, קומה, דירה"
                        />
                        {errors.address && (
                          <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                        )}
                      </div>
                      
                      <div>
                        <Label htmlFor="city" className="text-neutral-700">עיר *</Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) => handleInputChange('city', e.target.value)}
                          className={`mt-1 rounded-xl ${errors.city ? 'border-red-500' : ''}`}
                          placeholder="תל אביב"
                        />
                        {errors.city && (
                          <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <h2 className="text-xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-red-600" />
                  אמצעי תשלום
                </h2>
                
                <RadioGroup 
                  value={formData.payment_method} 
                  onValueChange={(value) => handleInputChange('payment_method', value)}
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <RadioGroupItem value="cash" id="cash" className="peer sr-only" />
                      <Label
                        htmlFor="cash"
                        className="flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all peer-data-[state=checked]:border-red-600 peer-data-[state=checked]:bg-red-50 hover:border-neutral-300"
                      >
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                          <Banknote className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                          <p className="font-bold">מזומן</p>
                          <p className="text-sm text-neutral-500">תשלום בעת קבלה</p>
                        </div>
                      </Label>
                    </div>
                    
                    <div>
                      <RadioGroupItem value="credit_card" id="credit" className="peer sr-only" />
                      <Label
                        htmlFor="credit"
                        className="flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all peer-data-[state=checked]:border-red-600 peer-data-[state=checked]:bg-red-50 hover:border-neutral-300"
                      >
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                          <CreditCard className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-bold">כרטיס אשראי</p>
                          <p className="text-sm text-neutral-500">תשלום בעת קבלה</p>
                        </div>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              </motion.div>

              {/* Notes */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <h2 className="text-xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-red-600" />
                  הערות להזמנה
                </h2>
                
                <Textarea
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  className="rounded-xl resize-none"
                  placeholder="הערות מיוחדות, הנחיות הגעה וכו׳..."
                  rows={3}
                />
              </motion.div>

              {/* Submit Button - Mobile */}
              <div className="lg:hidden">
                <Button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-red-600 hover:bg-red-700 rounded-full py-6 text-lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 ml-2 animate-spin" />
                      מעבד הזמנה...
                    </>
                  ) : (
                    <>
                      לאישור ותשלום • ₪{totalAmount}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold text-neutral-900 mb-6">סיכום הזמנה</h2>
              
              <div className="space-y-4 mb-6">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.pizza_image || "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=100&q=80"}
                        alt={item.pizza_name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-neutral-900">{item.pizza_name}</p>
                      <p className="text-sm text-neutral-500">{item.size} • x{item.quantity}</p>
                    </div>
                    <p className="font-bold">₪{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-neutral-600">
                  <span>סכום ביניים</span>
                  <span>₪{cartTotal}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>דמי משלוח</span>
                  <span>{deliveryFee > 0 ? `₪${deliveryFee}` : 'חינם'}</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-neutral-900">סה״כ לתשלום</span>
                  <span className="text-2xl font-black text-red-600">₪{totalAmount}</span>
                </div>
              </div>

              {/* Submit Button - Desktop */}
              <div className="hidden lg:block">
                <Button 
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-red-600 hover:bg-red-700 rounded-full py-6 text-lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 ml-2 animate-spin" />
                      מעבד הזמנה...
                    </>
                  ) : (
                    'אישור הזמנה'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}