import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiShoppingCart, FiArrowLeft, FiStar, FiPackage, FiTruck, FiShield, FiMinus, FiPlus } from 'react-icons/fi';
import { productAPI } from '../../utils/api';
import { useCart } from '../../context/CartContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await productAPI.getOne(id);
        setProduct(data.product);
      } catch {
        setError('Product not found');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    setAdding(true);
    await addToCart(product._id, quantity);
    setAdding(false);
  };

  if (loading) return <LoadingSpinner fullPage />;
  if (error) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <div className="text-6xl">😕</div>
      <h2 className="text-2xl font-bold text-gray-900">{error}</h2>
      <Link to="/products" className="btn-primary">Back to Products</Link>
    </div>
  );
  if (!product) return null;

  const isOutOfStock = product.stock === 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-blue-600">Products</Link>
          <span>/</span>
          <Link to={`/products?category=${product.category}`} className="hover:text-blue-600">{product.category}</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate">{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Image */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 aspect-square">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = 'https://placehold.co/600x600/e2e8f0/64748b?text=Product'; }}
            />
          </div>

          {/* Info */}
          <div className="space-y-5">
            <div>
              <span className="badge bg-blue-50 text-blue-600 mb-3">{product.category}</span>
              <h1 className="text-3xl font-bold text-gray-900 leading-tight">{product.name}</h1>

              {/* Ratings */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} size={16} className={i < Math.floor(product.ratings) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'} />
                  ))}
                </div>
                <span className="text-sm text-gray-500">({product.numReviews} reviews)</span>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <p className="text-4xl font-bold text-gray-900">₹{product.price.toLocaleString('en-IN')}</p>
              <p className="text-sm text-gray-500 mt-1">Inclusive of all taxes</p>
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2">
              <FiPackage size={16} className={product.stock > 0 ? 'text-green-500' : 'text-red-500'} />
              {product.stock > 0 ? (
                <span className="text-green-600 font-medium text-sm">
                  In Stock — {product.stock} available
                </span>
              ) : (
                <span className="text-red-500 font-medium text-sm">Out of Stock</span>
              )}
            </div>

            {/* Quantity */}
            {!isOutOfStock && (
              <div className="flex items-center gap-4">
                <label className="font-medium text-gray-700">Quantity:</label>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 hover:bg-gray-100 transition-colors text-gray-600"
                  >
                    <FiMinus size={14} />
                  </button>
                  <span className="px-5 py-2 font-semibold text-gray-900 border-x border-gray-200">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="px-3 py-2 hover:bg-gray-100 transition-colors text-gray-600"
                  >
                    <FiPlus size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock || adding}
                className="flex-1 flex items-center justify-center gap-2 btn-primary py-3 text-base"
              >
                <FiShoppingCart size={18} />
                {adding ? 'Adding...' : isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <Link
                to="/cart"
                className="flex-1 text-center btn-secondary py-3 text-base font-medium"
              >
                View Cart
              </Link>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: FiTruck, text: 'Free delivery above ₹500' },
                { icon: FiShield, text: 'Secure payment' },
                { icon: FiPackage, text: '30-day returns' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center gap-1 text-center p-3 bg-gray-50 rounded-xl">
                  <Icon size={18} className="text-blue-600" />
                  <span className="text-xs text-gray-600">{text}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="border-t border-gray-100 pt-4">
              <h3 className="font-semibold text-gray-900 mb-2">About This Product</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{product.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
