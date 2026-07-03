import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "../components/ui/button";
import { motion } from "motion/react";
import { ShieldCheck, Lock, CreditCard, ChevronRight, Package, Info } from "lucide-react";

export default function CheckoutPage() {
  const { cart, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-6">
          <Package className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Your cart is empty</h2>
        <p className="text-slate-500 max-w-md mx-auto mb-8 text-lg">Looks like you haven't added any premium assets to your cart yet.</p>
        <Button size="lg" className="h-14 px-10 rounded-full bg-slate-900 text-white" onClick={() => navigate("/")}>
          Browse Marketplace
        </Button>
      </div>
    );
  }

  const handleCheckout = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map(item => ({ productId: item.product.id, price: item.product.price, quantity: item.quantity })),
          total: getCartTotal(),
        }),
      });

      if (res.ok) {
        clearCart();
        navigate("/dashboard");
      } else {
        const data = await res.json();
        setError(data.message || "Checkout failed");
      }
    } catch (err) {
      setError("An error occurred during checkout.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 lg:py-20">
      
      {/* Header */}
      <div className="mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Secure Checkout</h1>
          <p className="text-slate-500 mt-2 text-lg">Complete your purchase to get instant access.</p>
        </div>
        <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-600 bg-slate-100 px-4 py-2 rounded-full w-max mx-auto md:mx-0">
          <Lock className="w-4 h-4 text-emerald-600" />
          SSL Encrypted Connection
        </div>
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-start gap-3 mb-8 border border-red-100"
        >
          <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Payment Error</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </motion.div>
      )}

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        
        {/* Left Col: Payment Details */}
        <div className="flex-1 space-y-8">
          
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-6">
              <span className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold">1</span>
              Account Details
            </h2>
            {user ? (
              <div className="bg-slate-50 p-4 rounded-2xl flex items-center justify-between border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    {user.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{user.name}</p>
                    <p className="text-sm text-slate-500">{user.email}</p>
                  </div>
                </div>
                <div className="text-emerald-600 text-sm font-bold flex items-center gap-1 bg-emerald-50 px-3 py-1 rounded-full">
                  <ShieldCheck className="w-4 h-4" /> Logged In
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                <p className="text-slate-600 mb-4">You must be logged in to complete the purchase.</p>
                <Button className="rounded-full px-8 bg-slate-900" onClick={() => navigate("/login?redirect=/checkout")}>Log In or Register</Button>
              </div>
            )}
          </div>

          <div className={`bg-white border ${user ? 'border-blue-200 shadow-md shadow-blue-500/5' : 'border-slate-200 opacity-60'} rounded-3xl p-6 md:p-8 transition-all`}>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-6">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${user ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-500'}`}>2</span>
              Payment Method
            </h2>
            
            <div className="space-y-4 relative">
              {!user && <div className="absolute inset-0 z-10 cursor-not-allowed"></div>}
              
              {/* Dummy Payment Form for UI */}
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">Card Number</label>
                  <div className="relative">
                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pl-12 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                    <CreditCard className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Expiry Date</label>
                  <input type="text" placeholder="MM/YY" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">CVC</label>
                  <input type="text" placeholder="123" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
              </div>
            </div>
          </div>
          
        </div>

        {/* Right Col: Order Summary */}
        <div className="lg:w-[420px] shrink-0">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-8 sticky top-24">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="w-16 h-16 bg-white rounded-xl border border-slate-200 flex-shrink-0 flex items-center justify-center overflow-hidden">
                    {item.product.images && item.product.images.length > 0 ? (
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xs text-slate-400">IMG</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 truncate">{item.product.name}</p>
                    <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
                  </div>
                  <div className="font-bold text-slate-900 text-right">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-3 mb-6">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900">${getCartTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Taxes</span>
                <span className="font-medium text-slate-900">$0.00</span>
              </div>
              <div className="border-t border-slate-200 pt-3 flex justify-between items-center mt-3">
                <span className="text-lg font-bold text-slate-900">Total</span>
                <span className="text-3xl font-extrabold text-slate-900">${getCartTotal().toFixed(2)}</span>
              </div>
            </div>

            <Button 
              className="w-full h-14 text-lg rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/25 transition-all" 
              onClick={handleCheckout} 
              disabled={loading || !user}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </div>
              ) : (
                "Complete Purchase"
              )}
            </Button>
            
            <p className="text-center text-xs text-slate-500 mt-6 leading-relaxed">
              By completing this purchase, you agree to our <a href="#" className="underline hover:text-slate-900">Terms of Service</a> and <a href="#" className="underline hover:text-slate-900">Privacy Policy</a>.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
