import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { Button } from "../components/ui/button";
import { motion } from "motion/react";
import { ShoppingCart, X, ArrowRight, ShieldCheck } from "lucide-react";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="flex-1 bg-slate-50 flex flex-col items-center justify-center p-6 text-center min-h-[70vh]">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-200 mb-6">
          <ShoppingCart className="w-10 h-10 text-slate-300" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Your cart is empty</h2>
        <p className="text-slate-500 max-w-md mb-8">
          Looks like you haven't added any premium assets to your cart yet.
          Explore our marketplace to find what you need.
        </p>
        <Button size="lg" className="rounded-full bg-blue-600 hover:bg-blue-700 h-14 px-8 text-lg" onClick={() => navigate('/shop')}>
          Browse Marketplace
        </Button>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50 pb-24">
      <div className="bg-white border-b border-slate-200 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">Shopping Cart</h1>
          <p className="text-slate-500 mt-2">You have {cart.length} item{cart.length > 1 ? 's' : ''} in your cart.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 flex flex-col lg:flex-row gap-12">
        <div className="flex-1">
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
            <div className="hidden sm:grid grid-cols-12 gap-4 p-6 border-b border-slate-100 text-sm font-bold text-slate-500 uppercase tracking-wider">
              <div className="col-span-6">Product</div>
              <div className="col-span-3 text-center">Quantity</div>
              <div className="col-span-2 text-right">Price</div>
              <div className="col-span-1"></div>
            </div>
            
            <div className="divide-y divide-slate-100">
              {cart.map((item, i) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-6 items-center"
                >
                  <div className="col-span-1 sm:col-span-6 flex items-center gap-4">
                    <div className="w-24 h-24 bg-slate-100 rounded-2xl overflow-hidden shrink-0 border border-slate-200 cursor-pointer" onClick={() => navigate(`/product/${item.product.slug}`)}>
                      {item.product.images && (
                        <img src={item.product.images} alt={item.product.name} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md mb-2 inline-block">
                        {item.product.category?.name || 'Template'}
                      </span>
                      <h3 className="font-bold text-slate-900 text-lg hover:text-blue-600 cursor-pointer transition-colors line-clamp-1" onClick={() => navigate(`/product/${item.product.slug}`)}>
                        {item.product.name}
                      </h3>
                    </div>
                  </div>
                  
                  <div className="col-span-1 sm:col-span-3 flex items-center justify-start sm:justify-center">
                    <div className="flex items-center gap-4 bg-slate-50 rounded-xl border border-slate-200 px-3 py-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded-md transition-colors font-bold">-</button>
                      <span className="text-sm font-bold w-6 text-center text-slate-900">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded-md transition-colors font-bold">+</button>
                    </div>
                  </div>
                  
                  <div className="col-span-1 sm:col-span-2 text-left sm:text-right font-black text-xl text-slate-900">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                  
                  <div className="col-span-1 text-right">
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="w-10 h-10 bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-full flex items-center justify-center transition-colors ml-auto"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full lg:w-[400px] shrink-0">
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8 sticky top-28">
            <h2 className="text-xl font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">Order Summary</h2>
            
            <div className="space-y-4 mb-8 text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900">${getCartTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Discount</span>
                <span className="font-medium text-slate-900">$0.00</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span className="font-medium text-slate-900">Calculated at checkout</span>
              </div>
            </div>
            
            <div className="flex justify-between items-end mb-8 pt-6 border-t border-slate-100">
              <span className="text-slate-900 font-bold text-lg">Total</span>
              <span className="text-4xl font-black text-slate-900">${getCartTotal().toFixed(2)}</span>
            </div>

            <Button 
              size="lg"
              className="w-full h-14 text-lg rounded-xl bg-blue-600 hover:bg-blue-700 text-white border-none shadow-md shadow-blue-500/20 mb-4"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            
            <div className="flex items-center justify-center gap-2 text-sm text-slate-500 mt-6">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Secure, encrypted payment processing</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
