
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
    }).format(price);
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-blue-200 transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.isFairlyUsed && (
          <span className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">
            Fairly Used
          </span>
        )}
        {product.oldPrice && (
          <span className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">
            Sale
          </span>
        )}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 space-x-3">
          <Link
            to={`/product/${product.id}`}
            className="p-3 bg-white rounded-full text-slate-900 hover:bg-blue-600 hover:text-white transition-colors"
          >
            <Eye className="w-5 h-5" />
          </Link>
          <button
            onClick={() => addToCart(product)}
            className="p-3 bg-blue-600 rounded-full text-white hover:bg-blue-700 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="p-5">
        <p className="text-xs text-slate-500 mb-1 uppercase font-semibold tracking-wider">{product.category}</p>
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="text-slate-900 font-bold text-lg mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-blue-600 font-extrabold text-xl">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-slate-400 line-through text-sm">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>
        <button
          onClick={() => addToCart(product)}
          className="mt-4 w-full py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
