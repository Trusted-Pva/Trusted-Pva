import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Heart } from "lucide-react";

export default function WishlistPage() {
  return (
    <div className="flex-1 bg-slate-50 flex flex-col items-center justify-center p-6 text-center min-h-[70vh]">
      <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-200 mb-6">
        <Heart className="w-10 h-10 text-slate-300" />
      </div>
      <h2 className="text-3xl font-bold text-slate-900 mb-4">Your wishlist is empty</h2>
      <p className="text-slate-500 max-w-md mb-8">
        Save items you love here and purchase them later.
      </p>
      <Link to="/shop">
        <Button size="lg" className="rounded-full bg-blue-600 hover:bg-blue-700 h-14 px-8 text-lg">
          Browse Marketplace
        </Button>
      </Link>
    </div>
  );
}
