import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiStar, FiEye } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    await addToCart(product._id);
    setAdding(false);
  };

  const isOutOfStock = product.stock === 0;

  return (
    <div className="card group hover:shadow-md transition-shadow duration-200">
      <Link to={`/products/${product._id}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden bg-gray-100 aspect-square">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => { e.target.src = 'https://placehold.co/400x400/e2e8f0/64748b?text=Product'; }}
          />
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <span className="bg-white text-gray-900 font-bold px-3 py-1 rounded-full text-sm">Out of Stock</span>
            </div>
          )}
          {product.isFeatured && (
            <span className="absolute top-2 left-2 badge bg-amber-100 text-amber-700">⭐ Featured</span>
          )}
          {/* Quick view overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex items-center gap-1 bg-white text-gray-700 px-3 py-1.5 rounded-full text-xs font-medium shadow-md">
              <FiEye size={13} /> Quick View
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <span className="badge bg-blue-50 text-blue-600 mb-2">{product.category}</span>
          <h3 className="font-semibold text-gray-900 line-clamp-2 mb-1 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>

          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <FiStar
                key={i}
                size={13}
                className={i < Math.floor(product.ratings || 0) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}
              />
            ))}
            <span className="text-xs text-gray-500 ml-1">({product.numReviews || 0})</span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xl font-bold text-gray-900">₹{product.price.toLocaleString('en-IN')}</p>
              <p className="text-xs text-gray-500">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
            </div>
          </div>
        </div>
      </Link>

      {/* Add to Cart */}
      <div className="px-4 pb-4">
        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock || adding}
          className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-medium text-sm transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
            bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]"
        >
          <FiShoppingCart size={15} />
          {adding ? 'Adding...' : isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
