import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { Button } from "../components/ui/button";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Star, ShieldCheck, Zap, Package, ChevronLeft, ChevronRight, Check } from "lucide-react";

export default function HomePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: "Premium Digital Assets",
      subtitle: "For Modern Creators",
      desc: "Elevate your projects with world-class templates, UI kits, and digital tools. Beautifully crafted, highly converting, and ready to use.",
      bg: "bg-gradient-to-r from-blue-900 to-slate-900",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"
    },
    {
      title: "Business & Finance",
      subtitle: "Professional Templates",
      desc: "Save hundreds of hours with our premium business plans, financial models, and corporate presentation decks.",
      bg: "bg-gradient-to-r from-slate-900 to-indigo-900",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&q=80"
    },
    {
      title: "Social Media Kits",
      subtitle: "Boost Engagement",
      desc: "Ready-to-use Canva templates and social media mockups to grow your audience and increase sales.",
      bg: "bg-gradient-to-r from-teal-900 to-slate-900",
      image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1200&q=80"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="w-full">
      {/* Premium Hero Slider */}
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden bg-slate-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-slate-900/60 z-10"></div>
            <img 
              src={slides[currentSlide].image} 
              alt={slides[currentSlide].title} 
              className="w-full h-full object-cover object-center opacity-60"
            />
            
            <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-6">
              <div className="max-w-4xl mx-auto space-y-8">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-white text-sm font-medium border border-white/20"
                >
                  <span className="flex h-2 w-2 rounded-full bg-cyan-400"></span>
                  Trusted by 10,000+ creators worldwide
                </motion.div>
                
                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-5xl lg:text-7xl font-extrabold tracking-tight text-white drop-shadow-sm"
                >
                  {slides[currentSlide].title} <br className="hidden sm:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                    {slides[currentSlide].subtitle}
                  </span>
                </motion.h1>
                
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed"
                >
                  {slides[currentSlide].desc}
                </motion.p>
                
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
                >
                  <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-900/50 transition-all group border-none">
                    Browse Marketplace
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg rounded-full border-white/30 text-white hover:bg-white/10 backdrop-blur-sm transition-all">
                    View Categories
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slider Controls */}
        <div className="absolute z-30 bottom-10 left-0 right-0 flex justify-center items-center gap-4">
          <button 
            onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button 
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 rounded-full transition-all ${i === currentSlide ? 'w-8 bg-blue-500' : 'w-4 bg-white/40 hover:bg-white/60'}`}
              />
            ))}
          </div>
          <button 
            onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Stats/Logos */}
      <section className="border-b border-slate-200 bg-white py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100 text-center">
          <div>
            <div className="text-3xl font-bold text-slate-900">50K+</div>
            <div className="text-sm text-slate-500 mt-1 uppercase tracking-wider font-medium">Happy Customers</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">1.2K</div>
            <div className="text-sm text-slate-500 mt-1 uppercase tracking-wider font-medium">Premium Assets</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">99%</div>
            <div className="text-sm text-slate-500 mt-1 uppercase tracking-wider font-medium">Satisfaction Rate</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">24/7</div>
            <div className="text-sm text-slate-500 mt-1 uppercase tracking-wider font-medium">Expert Support</div>
          </div>
        </div>
      </section>

      {/* Categories Strip */}
      <section className="py-16 bg-slate-50 overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Browse by Category</h2>
            <Link to="/categories" className="text-blue-600 font-medium hover:text-blue-700 flex items-center">
              All Categories <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
            {['CRM Templates', 'Excel Templates', 'Notion Templates', 'Canva Templates', 'Business Documents', 'Marketing Templates', 'Finance Templates'].map((cat, i) => (
              <Link to={`/categories/${cat.toLowerCase().replace(' ', '-')}`} key={i} className="snap-start shrink-0 w-64 p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-blue-500 hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Package className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors">{cat}</h3>
                <p className="text-sm text-slate-500 mt-1">Explore resources</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Premium Releases</h2>
              <p className="text-slate-500 mt-2 text-lg">Hand-picked premium resources for your next project.</p>
            </div>
            <Button variant="ghost" className="text-blue-600 font-medium hover:text-blue-700 hover:bg-blue-50 rounded-full" onClick={() => navigate('/shop')}>
              View All Products <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse bg-slate-50 rounded-3xl p-4 border border-slate-100 shadow-sm h-[420px]">
                  <div className="bg-slate-200 h-56 rounded-2xl mb-4"></div>
                  <div className="bg-slate-200 h-6 w-3/4 rounded mb-2"></div>
                  <div className="bg-slate-200 h-4 w-1/2 rounded"></div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-100">
              <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-lg text-slate-500">No products available at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.slice(0, 6).map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-blue-200 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  <div 
                    className="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer"
                    onClick={() => navigate(`/product/${product.slug}`)}
                  >
                    {product.images ? (
                      <img src={product.images} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                        <span className="text-slate-400 font-medium">Product Preview</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors duration-300"></div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/95 backdrop-blur-sm text-slate-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                        {product.category?.name || 'Template'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-1 mb-2 text-amber-400">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-slate-600 text-xs font-medium ml-1">5.0 (24)</span>
                    </div>
                    
                    <div className="flex justify-between items-start mb-2 gap-4">
                      <h3 
                        className="text-xl font-bold text-slate-900 line-clamp-1 cursor-pointer hover:text-blue-600 transition-colors"
                        onClick={() => navigate(`/product/${product.slug}`)}
                      >
                        {product.name}
                      </h3>
                    </div>
                    
                    <p className="text-slate-500 text-sm line-clamp-2 mb-6 flex-1">
                      {product.description || "High-quality digital product to boost your productivity."}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                      <span className="text-2xl font-extrabold text-slate-900">
                        ${product.price.toFixed(2)}
                      </span>
                      <Button 
                        className="bg-slate-900 hover:bg-blue-600 text-white rounded-xl transition-colors"
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features/Trust Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Built for Excellence</h2>
            <p className="text-xl text-slate-400">Everything you need to build faster, beautifully, and reliably with our premium resources.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-4 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-6 border border-blue-500/20">
                <Star className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold">Premium Quality</h3>
              <p className="text-slate-400 leading-relaxed">
                Every asset is meticulously crafted by senior designers and engineers to ensure the highest standard of quality and usability.
              </p>
            </div>
            <div className="space-y-4 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-6 border border-cyan-500/20">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold">Instant Access</h3>
              <p className="text-slate-400 leading-relaxed">
                Download your files immediately after purchase. Enjoy lifetime access to updates with absolutely no hidden fees.
              </p>
            </div>
            <div className="space-y-4 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6 border border-emerald-500/20">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold">Secure Payments</h3>
              <p className="text-slate-400 leading-relaxed">
                Bank-level security for all transactions. We support major credit cards and trusted payment gateways worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-16">Loved by Professionals</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: "These templates saved me weeks of work. The quality and attention to detail is just unmatched in the marketplace.", author: "Sarah Jenkins", role: "Product Designer" },
              { text: "I've purchased several Notion systems and the CRM template is by far the best structured one I've used.", author: "Michael Chen", role: "Freelance Developer" },
              { text: "Incredible value for money. The pitch deck template helped us secure our seed round. Highly recommended!", author: "Elena Rodriguez", role: "Startup Founder" }
            ].map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative">
                <div className="text-blue-600 mb-6">
                  <Star className="w-5 h-5 inline fill-current" />
                  <Star className="w-5 h-5 inline fill-current" />
                  <Star className="w-5 h-5 inline fill-current" />
                  <Star className="w-5 h-5 inline fill-current" />
                  <Star className="w-5 h-5 inline fill-current" />
                </div>
                <p className="text-slate-600 text-lg italic mb-6">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 font-bold">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.author}</h4>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-[2.5rem] p-10 md:p-16 text-center text-white shadow-2xl shadow-blue-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Get 20% off your first order</h2>
              <p className="text-blue-50 text-lg mb-10">Subscribe to our newsletter and receive an exclusive discount code, plus weekly updates on new premium assets.</p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="flex-1 h-14 px-6 rounded-full text-slate-900 outline-none focus:ring-4 focus:ring-white/30 transition-all placeholder:text-slate-400"
                  required
                />
                <Button size="lg" className="h-14 px-8 rounded-full bg-slate-900 hover:bg-slate-800 text-white border-none shadow-xl transition-all whitespace-nowrap">
                  Subscribe Now
                </Button>
              </form>
              <p className="text-blue-100 text-sm mt-6 flex items-center justify-center gap-2">
                <Check className="w-4 h-4" /> No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
