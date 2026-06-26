
import { useNavigate } from 'react-router-dom';
import { Heart } from "lucide-react";

const ProductCard = ({ product }: { product: any }) => {
  const navigate = useNavigate();

  const addToWishlist = () => {
    const existingWishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");

    const alreadyExist = existingWishlist.some(
      (item: any) => item.id === product.id
    );

    if (!alreadyExist) {
      const updatedWishlist = [...existingWishlist, product];
      localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    }
  };

  return (
    <div className="group">

      {/* IMAGE */}
      <div
        onClick={() => navigate(`/product/${product.id}`)}
        className="bg-white aspect-[4/5] overflow-hidden cursor-pointer mb-6 relative"
      >
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 p-8"
        />

        {/* ❤️ Wishlist Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToWishlist();
          }}
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-white transition group/heart"
        >
          <Heart
            size={18}
            className="text-stone-700 transition duration-300 group-hover/heart:fill-red-500 group-hover/heart:text-red-500"
          />
        </button>
      </div>

      {/* INFO */}
      <div className="space-y-1 mb-6">
        <h3 className="text-[10px] uppercase font-bold tracking-[0.2em] text-stone-800 leading-tight">
          {product.name}
        </h3>

        <p className="text-[11px] font-serif text-stone-800">
          ₹{product.price.toFixed(2)}
        </p>

        <p className="text-[10px] text-stone-400 leading-relaxed line-clamp-2">
          {product.desc}
        </p>
      </div>

      {/* ADD TO CART */}
      <button
        onClick={() => navigate(`/product/${product.id}`)}
        className="w-full border border-stone-800 py-3 text-[9px] uppercase font-bold tracking-[0.2em] hover:bg-stone-800 hover:text-white transition-all cursor-pointer"
      >
        Add to Cart
      </button>

    </div>
  );
};

export default ProductCard;