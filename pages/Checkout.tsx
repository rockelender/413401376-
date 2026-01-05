
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CartItem } from '../types';
import Button from '../components/Button';
import { ShieldCheck, Truck, CreditCard } from 'lucide-react';
import { Language } from '../translations';

interface CheckoutProps {
  cart: CartItem[];
  onClearCart: () => void;
  language: Language;
  isLoggedIn: boolean;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, onClearCart, language, isLoggedIn }) => {
  const navigate = useNavigate();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isLoggedIn) {
      // User must be logged in to complete the order
      navigate('/login');
      return;
    }

    alert(language === 'zh' ? '感謝您的購買！（這是示範）' : 'Thank you for your purchase! (This is a demo)');
    onClearCart();
    navigate('/');
  };

  if (cart.length === 0) {
    return (
      <div className="pt-60 pb-40 text-center container mx-auto px-6">
        <h1 className="text-4xl font-bold mb-6 uppercase">
          {language === 'zh' ? '您的購物車是空的' : 'Your cart is empty'}
        </h1>
        <p className="text-gray-500 mb-10">
          {language === 'zh' ? '為您的工作室添加一些專業器材。' : 'Add some professional gear to your studio.'}
        </p>
        <Button size="lg" onClick={() => navigate('/products')}>
          {language === 'zh' ? '探索產品' : 'Explore Products'}
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-20">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold tracking-tight mb-12 uppercase">
          {language === 'zh' ? '結帳' : 'Checkout'}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Shipping Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-10">
              <section>
                <h3 className="text-sm font-bold tracking-widest uppercase mb-6 text-blue-500">
                  {language === 'zh' ? '1. 個人資訊' : '1. Personal Information'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">
                      {language === 'zh' ? '名字' : 'First Name'}
                    </label>
                    <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors" placeholder="John" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">
                      {language === 'zh' ? '姓氏' : 'Last Name'}
                    </label>
                    <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors" placeholder="Doe" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">
                      {language === 'zh' ? '電子郵件' : 'Email Address'}
                    </label>
                    <input type="email" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors" placeholder="john@example.com" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">
                      {language === 'zh' ? '電話號碼' : 'Phone Number'}
                    </label>
                    <input type="tel" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-sm font-bold tracking-widest uppercase mb-6 text-blue-500">
                  {language === 'zh' ? '2. 運送地址' : '2. Shipping Address'}
                </h3>
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">
                      {language === 'zh' ? '街道地址' : 'Street Address'}
                    </label>
                    <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors" placeholder="123 Studio Way" />
                  </div>
                  <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-1">
                      <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">
                        {language === 'zh' ? '城市' : 'City'}
                      </label>
                      <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors" placeholder="L.A." />
                    </div>
                    <div className="col-span-1">
                      <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">
                        {language === 'zh' ? '州/省' : 'State'}
                      </label>
                      <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors" placeholder="CA" />
                    </div>
                    <div className="col-span-1">
                      <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">
                        {language === 'zh' ? '郵遞區號' : 'Zip'}
                      </label>
                      <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors" placeholder="90001" />
                    </div>
                  </div>
                </div>
              </section>

              <Button type="submit" size="lg" className="w-full py-6">
                {language === 'zh' ? '完成訂單' : 'Complete Order'}
              </Button>
            </form>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5">
            <div className="glass-dark p-8 rounded-3xl border border-white/10 sticky top-40">
              <h3 className="text-lg font-bold tracking-tight mb-8 uppercase">
                {language === 'zh' ? '訂單摘要' : 'Order Summary'}
              </h3>
              
              <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center space-x-4">
                    <div className="w-20 h-20 bg-white/5 rounded-xl overflow-hidden border border-white/10 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold uppercase">{item.name}</h4>
                      <p className="text-xs text-gray-500">{language === 'zh' ? '數量' : 'Qty'}: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-medium">€{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-8 border-t border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">{language === 'zh' ? '小計' : 'Subtotal'}</span>
                  <span>€{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">{language === 'zh' ? '運費' : 'Shipping'}</span>
                  <span className="text-green-500">{language === 'zh' ? '免費' : 'FREE'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">{language === 'zh' ? '稅額' : 'Tax'}</span>
                  <span>€{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold pt-4 border-t border-white/10 uppercase tracking-tighter">
                  <span>{language === 'zh' ? '總計' : 'Total'}</span>
                  <span className="text-gradient">€{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="mt-12 space-y-4">
                <div className="flex items-center space-x-3 text-gray-500">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">
                    {language === 'zh' ? '安全 256 位 SSL 支付' : 'Secure 256-bit SSL Payment'}
                  </span>
                </div>
                <div className="flex items-center space-x-3 text-gray-500">
                  <Truck className="w-4 h-4" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">
                    {language === 'zh' ? '快速全球免運費' : 'Fast Free Worldwide Delivery'}
                  </span>
                </div>
                <div className="flex items-center space-x-3 text-gray-500">
                  <CreditCard className="w-4 h-4" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">
                    {language === 'zh' ? '接受所有主要信用卡與 PayPal' : 'All major cards & PayPal accepted'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
