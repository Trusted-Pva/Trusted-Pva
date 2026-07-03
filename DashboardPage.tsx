import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Download, Package, Clock, ShieldCheck, User } from "lucide-react";
import { motion } from "motion/react";

export default function DashboardPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders/myorders")
      .then((res) => res.json())
      .then((data) => {
        setOrders(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const purchasedProducts = orders.flatMap(order => order.items.map((item: any) => item.product));
  const uniqueProducts = Array.from(new Map(purchasedProducts.map(p => [p?.id, p])).values()).filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      
      {/* Header Profile */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-lg shadow-blue-500/30 z-10">
          {user?.name?.[0]?.toUpperCase()}
        </div>
        <div className="text-center md:text-left z-10">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Welcome back, {user?.name}</h1>
          <p className="text-slate-500 mt-2 text-lg">{user?.email}</p>
        </div>
        <div className="md:ml-auto z-10">
          <Button variant="outline" className="rounded-full px-6 bg-white">Edit Profile</Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Package className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Total Orders</p>
              <h3 className="text-3xl font-bold text-slate-900">{orders.length}</h3>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Download className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Products Owned</p>
              <h3 className="text-3xl font-bold text-slate-900">{uniqueProducts.length}</h3>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">Account Status</p>
              <h3 className="text-xl font-bold text-slate-900">Verified Member</h3>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Left Col: Library */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">My Library</h2>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {loading ? (
              <div className="col-span-2 py-12 text-center text-slate-500">Loading library...</div>
            ) : uniqueProducts.length === 0 ? (
              <div className="col-span-2 bg-slate-50 rounded-3xl p-12 text-center border border-slate-100">
                <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 text-lg">Your library is empty.</p>
                <Button className="mt-4 rounded-full bg-slate-900">Browse Products</Button>
              </div>
            ) : (
              uniqueProducts.map((product: any, index) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col"
                >
                  <div className="aspect-video bg-slate-100 flex items-center justify-center">
                    <span className="text-slate-400 font-medium">Image</span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-bold text-slate-900 text-lg line-clamp-1 mb-4">{product.name}</h3>
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-sm text-emerald-600 font-medium flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4" /> Ready
                      </span>
                      <Button className="rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20">
                        <Download className="w-4 h-4 mr-2" /> Download
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Right Col: Order History */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Recent Orders</h2>
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            {loading ? (
              <div className="py-12 text-center text-slate-500">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="py-12 text-center text-slate-500">No recent orders.</div>
            ) : (
              <div className="divide-y divide-slate-100">
                {orders.map((order: any) => (
                  <div key={order.id} className="p-6 hover:bg-slate-50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-slate-900">Order #{order.id.slice(-6).toUpperCase()}</p>
                        <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                          <Clock className="w-3.5 h-3.5" />
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 uppercase tracking-wider">
                        {order.status}
                      </span>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                      <span className="text-sm text-slate-500">{order.items.length} items</span>
                      <span className="font-bold text-slate-900">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
