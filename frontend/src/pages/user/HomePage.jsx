import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiShoppingBag, FiTruck, FiShield, FiRefreshCw, FiSearch } from 'react-icons/fi';
import { productAPI } from '../../utils/api';
import ProductCard from '../../components/common/ProductCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const CATEGORIES = [
  { name: 'Electronics', icon: '📱', color: 'bg-blue-50 text-blue-600' },
  { name: 'Clothing', icon: '👕', color: 'bg-pink-50 text-pink-600' },
  { name: 'Books', icon: '📚', color: 'bg-amber-50 text-amber-600' },
  { name: 'Home & Garden', icon: '🏠', color: 'bg-green-50 text-green-600' },
  { name: 'Sports', icon: '⚽', color: 'bg-orange-50 text-orange-600' },
  { name: 'Beauty', icon: '💄', color: 'bg-purple-50 text-purple-600' },
  { name: 'Toys', icon: '🧸', color: 'bg-yellow-50 text-yellow-600' },
  { name: 'Food & Grocery', icon: '🛒', color: 'bg-teal-50 text-teal-600' },
];

const FEATURES = [
  { icon: FiTruck, title: 'Free Shipping', desc: 'On orders above ₹500', color: 'text-blue-600 bg-blue-50' },
  { icon: FiShield, title: 'Secure Payment', desc: '100% secure transactions', color: 'text-green-600 bg-green-50' },
  { icon: FiRefreshCw, title: 'Easy Returns', desc: '30-day return policy', color: 'text-purple-600 bg-purple-50' },
  { icon: FiShoppingBag, title: 'Quality Products', desc: 'Curated local brands', color: 'text-amber-600 bg-amber-50' },
];

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [featuredRes, latestRes] = await Promise.all([
          productAPI.getAll({ featured: true, limit: 4 }),
          productAPI.getAll({ limit: 8, sortBy: 'newest' }),
        ]);
        setFeaturedProducts(featuredRes.data.products);
        setLatestProducts(latestRes.data.products);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/products?keyword=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500 bg-opacity-30 px-4 py-2 rounded-full text-sm font-medium mb-6">
            🎉 Welcome to Prodigy Store — Your Local Shop Online
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Shop Smart,<br />
            <span className="text-yellow-400">Live Better</span>
          </h1>
          <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">
            Discover thousands of quality products from local brands. Fast delivery, secure payments, easy returns.
          </p>

          {/* Hero search */}
          <form onSubmit={handleSearch} className="flex gap-2 max-w-lg mx-auto mb-8">
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-white shadow-lg"
              />
            </div>
            <button type="submit" className="bg-yellow-400 text-gray-900 font-bold px-6 py-3.5 rounded-xl hover:bg-yellow-300 transition-colors shadow-lg">
              Search
            </button>
          </form>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/products" className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors shadow-md flex items-center gap-2">
              Shop Now <FiArrowRight />
            </Link>
            <Link to="/register" className="border-2 border-white text-white font-semibold px-6 py-3 rounded-xl hover:bg-white hover:text-blue-700 transition-colors">
              Join Free
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color} shrink-0`}>
                  <Icon size={18} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{title}</p>
                  <p className="text-gray-500 text-xs">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
            <Link to="/products" className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
              All Categories <FiArrowRight />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {CATEGORIES.map(({ name, icon, color }) => (
              <Link
                key={name}
                to={`/products?category=${encodeURIComponent(name)}`}
                className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl hover:shadow-md transition-all duration-200 group border border-gray-100"
              >
                <span className="text-2xl group-hover:scale-110 transition-transform">{icon}</span>
                <span className={`text-xs font-medium text-center ${color.split(' ')[1]}`}>{name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">⭐ Featured Products</h2>
                <p className="text-gray-500 text-sm mt-1">Hand-picked products just for you</p>
              </div>
              <Link to="/products?featured=true" className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                See all <FiArrowRight />
              </Link>
            </div>
            {loading ? <LoadingSpinner /> : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((p) => <ProductCard key={p._id} product={p} />)}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Latest Products */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">🆕 Latest Arrivals</h2>
              <p className="text-gray-500 text-sm mt-1">Fresh stock just added</p>
            </div>
            <Link to="/products" className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
              View all <FiArrowRight />
            </Link>
          </div>
          {loading ? <LoadingSpinner /> : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {latestProducts.map((p) => <ProductCard key={p._id} product={p} />)}
              </div>
              {latestProducts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">No products available yet.</p>
                  <Link to="/products" className="btn-primary mt-4 inline-flex items-center gap-2">
                    Browse Products <FiArrowRight />
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-indigo-200 mb-8">Join thousands of happy customers. Register now and get exclusive deals!</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register" className="bg-white text-indigo-700 font-bold px-8 py-3 rounded-xl hover:bg-indigo-50 transition-colors">
              Create Account
            </Link>
            <Link to="/products" className="border-2 border-white text-white font-bold px-8 py-3 rounded-xl hover:bg-white hover:text-indigo-700 transition-colors">
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
