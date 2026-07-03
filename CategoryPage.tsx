import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import { motion } from "motion/react";
import { Star, Package, ArrowRight, Filter, ChevronDown } from "lucide-react";
import { Button } from "../../components/ui/button";

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [category, setCategory] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    // Fetch categories to find the current one
    fetch("/api/categories")
      .then(res => res.json())
      .then(data => {
        const cat = data.find((c: any) => c.slug === slug);
        setCategory(cat || null);
      })
      .catch(console.error);

    // Fetch all products and filter locally for simplicity, 
    // ideally should use a backend query parameter like /api/products?category=slug
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter((p: any) => p.category?.slug === slug || p.categoryId === category?.id);
        setProducts(filtered);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug, category?.id]);

  return (
    <div className="w-full pb-24 bg-slate-50 min-h-screen">
      {/* Premium Header */}
      <div className="bg-white border-b border-slate-200 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center text-sm text-slate-500 mb-6">
            <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/categories" className="hover:text-blue-600 transition-colors">Categories</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900 font-medium">{category?.name || 'Category'}</span>
          </div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              {category?.name || 'Loading Category...'}
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl">
              {category?.description || `Explore our premium collection of ${category?.name || 'digital assets'}.`}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters (Visual Only) */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filters
            </h3>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700 mb-2 block">Sort By</label>
                <div className="relative">
                  <select className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-xl px-4 py-2.5 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Recommended</option>
                    <option>Newest</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-4 top-3.5 pointer-events-none" />
                </div>
              </div>
              <hr className="border-slate-100" />
              <div>
                <label className="text-sm font-medium text-slate-700 mb-3 block">Price Range</label>
                <div className="space-y-2">
                  {['Under $20', '$20 - $50', '$50 - $100', 'Over $100'].map((range, i) => (
                    <label key={i} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-slate-600 group-hover:text-slate-900">{range}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse bg-white rounded-3xl p-4 border border-slate-200 shadow-sm h-[400px]"></div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-16 text-center shadow-sm">
              <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">No products found</h3>
              <p className="text-slate-500 mb-6">We couldn't find any products in this category.</p>
              <Button onClick={() => navigate('/shop')} className="rounded-full bg-slate-900">
                Browse All Products
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  <div 
                    className="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer"
                    onClick={() => navigate(`/product/${product.slug}`)}
                  >
                    {product.images ? (
                      <img src={product.images} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                        <span className="text-slate-400 font-medium">Preview</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors duration-300"></div>
                  </div>
                  
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-2 gap-2">
                      <h3 
                        className="text-lg font-bold text-slate-900 line-clamp-1 cursor-pointer hover:text-blue-600 transition-colors"
                        onClick={() => navigate(`/product/${product.slug}`)}
                      >
                        {product.name}
                      </h3>
                    </div>
                    
                    <div className="flex items-center gap-1 mb-3 text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="text-slate-500 text-xs font-medium ml-1">5.0</span>
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                      <span className="text-xl font-extrabold text-slate-900">
                        ${product.price.toFixed(2)}
                      </span>
                      <Button 
                        size="sm"
                        className="bg-slate-900 hover:bg-blue-600 text-white rounded-xl transition-colors px-4"
                        onClick={() => addToCart(product)}
                      >
                        Add
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
