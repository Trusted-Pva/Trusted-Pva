import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { Button } from "../components/ui/button";
import { Star, ShieldCheck, Zap, Download, FileText, CheckCircle2, Package } from "lucide-react";
import { motion } from "motion/react";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    fetch(`/api/products/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        // Fetch related products
        return fetch("/api/products");
      })
      .then((res) => res.json())
      .then((allProducts) => {
        if (Array.isArray(allProducts)) {
          setRelatedProducts(allProducts.filter(p => p.slug !== slug).slice(0, 4));
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="w-full max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-12">
        <div className="w-full md:w-2/3 h-[500px] bg-slate-100 rounded-3xl animate-pulse"></div>
        <div className="w-full md:w-1/3 space-y-6">
          <div className="h-10 bg-slate-100 rounded-xl w-3/4 animate-pulse"></div>
          <div className="h-6 bg-slate-100 rounded-xl w-1/2 animate-pulse"></div>
          <div className="h-40 bg-slate-100 rounded-2xl animate-pulse"></div>
          <div className="h-16 bg-slate-100 rounded-2xl animate-pulse"></div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="w-full max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Product Not Found</h2>
        <p className="text-slate-500 mb-8">The product you are looking for does not exist or has been removed.</p>
        <Link to="/shop">
          <Button className="rounded-full bg-slate-900">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-slate-50 pb-24 min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-6 text-sm text-slate-500">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-blue-600 transition-colors">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-slate-900 font-medium">{product.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-12">
        {/* Left Column - Images & Details */}
        <div className="flex-1 space-y-12">
          {/* Main Image & Gallery */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full aspect-[4/3] rounded-[2rem] overflow-hidden bg-white border border-slate-200 shadow-sm"
            >
              {product.images ? (
                <img src={product.images} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-400">
                  Product Image
                </div>
              )}
            </motion.div>
            
            {/* Gallery Thumbnails (Mocked) */}
            {product.images && (
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden border border-slate-200 cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                    <img src={`${product.images}?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=80&sig=${i}`} alt="Gallery thumbnail" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Product Overview</h2>
            <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
              <p>{product.description || "Detailed description coming soon."}</p>
              
              <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">What's Included?</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>High-quality digital assets in multiple formats</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Lifetime updates and improvements</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Commercial use license included</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>24/7 dedicated customer support</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              Customer Reviews <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full ml-2">24</span>
            </h2>
            <div className="space-y-6">
              {[
                { name: "Alex Johnson", rating: 5, date: "2 days ago", comment: "Absolutely phenomenal quality. Saved me weeks of work on my current project." },
                { name: "Sarah Williams", rating: 5, date: "1 week ago", comment: "The design is pristine and the code is so well structured. Highly recommend!" },
                { name: "Michael Chen", rating: 4, date: "2 weeks ago", comment: "Great asset, easy to customize. Could use a bit more documentation but overall very solid." }
              ].map((review, idx) => (
                <div key={idx} className="border-b border-slate-100 last:border-0 pb-6 last:pb-0">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-slate-900">{review.name}</h4>
                      <div className="flex text-amber-400 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-slate-300'}`} />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-slate-500">{review.date}</span>
                  </div>
                  <p className="text-slate-600 text-sm mt-2">{review.comment}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-8 rounded-xl border-slate-200 text-slate-700">View All Reviews</Button>
          </div>
        </div>

        {/* Right Column - Sticky Purchase Card */}
        <div className="w-full lg:w-[400px] shrink-0">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="sticky top-28 bg-white rounded-[2rem] border border-slate-200 shadow-lg shadow-slate-200/50 p-8"
          >
            <div className="mb-6">
              <span className="bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1.5 rounded-full inline-block mb-4">
                {product.category?.name || 'Premium Asset'}
              </span>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-2 text-amber-400 mb-6">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <span className="text-slate-500 text-sm font-medium ml-2 text-decoration-underline">(24 reviews)</span>
              </div>
              
              <div className="text-4xl font-black text-slate-900 mb-8">
                ${product.price.toFixed(2)}
              </div>

              <Button 
                size="lg"
                className="w-full h-14 text-lg rounded-xl bg-blue-600 hover:bg-blue-700 text-white border-none shadow-md shadow-blue-500/20 mb-4"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                className="w-full h-14 text-lg rounded-xl border-slate-200 text-slate-700 hover:bg-slate-50 mb-8"
              >
                Add to Wishlist
              </Button>

              <div className="space-y-4 pt-6 border-t border-slate-100">
                <div className="flex items-center gap-3 text-slate-600">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center">
                    <Download className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Instant Download</p>
                    <p className="text-xs">Get access immediately after payment.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Secure Payment</p>
                    <p className="text-xs">Your data is protected and encrypted.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Lifetime Updates</p>
                    <p className="text-xs">Free updates for the life of the product.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 mt-24">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <div 
                key={relatedProduct.id} 
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow group"
                onClick={() => navigate(`/product/${relatedProduct.slug}`)}
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden relative">
                  {relatedProduct.images ? (
                    <img src={relatedProduct.images} alt={relatedProduct.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full text-slate-400"><Package className="w-8 h-8" /></div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 truncate">{relatedProduct.name}</h3>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-slate-500 text-sm font-medium">{relatedProduct.category?.name}</span>
                    <span className="font-bold text-slate-900">${relatedProduct.price.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
