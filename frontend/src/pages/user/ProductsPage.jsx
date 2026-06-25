import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiX, FiChevronDown, FiGrid, FiList } from 'react-icons/fi';
import { productAPI } from '../../utils/api';
import ProductCard from '../../components/common/ProductCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Beauty', 'Toys', 'Food & Grocery', 'Automotive', 'Other'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A–Z' },
  { value: 'ratings', label: 'Top Rated' },
];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || 'All';
  const sortParam = searchParams.get('sort') || 'newest';
  const featured = searchParams.get('featured') || '';

  const [localMin, setLocalMin] = useState('');
  const [localMax, setLocalMax] = useState('');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const [sortBy, order] = sortParam.includes('-') ? sortParam.split('-') : [sortParam, ''];
      const params = {
        keyword,
        category: category !== 'All' ? category : undefined,
        sortBy,
        order,
        featured: featured || undefined,
        page,
        limit: 12,
        minPrice: localMin || undefined,
        maxPrice: localMax || undefined,
      };
      const { data } = await productAPI.getAll(params);
      setProducts(data.products);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [keyword, category, sortParam, featured, page, localMin, localMax]);

  useEffect(() => {
    setPage(1);
  }, [keyword, category, sortParam, featured, localMin, localMax]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const updateParam = (key, val) => {
    const params = Object.fromEntries(searchParams);
    if (val && val !== 'All' && val !== '') params[key] = val;
    else delete params[key];
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchParams({});
    setLocalMin('');
    setLocalMax('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {keyword ? `Results for "${keyword}"` : category !== 'All' ? category : 'All Products'}
            </h1>
            <p className="text-gray-500 text-sm mt-1">{total} products found</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center gap-2 btn-secondary text-sm lg:hidden"
            >
              <FiFilter size={16} /> Filters
            </button>
            <select
              value={sortParam}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="input-field w-auto text-sm"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-64 shrink-0">
            <FilterSidebar
              category={category}
              setCategory={(c) => updateParam('category', c)}
              localMin={localMin} setLocalMin={setLocalMin}
              localMax={localMax} setLocalMax={setLocalMax}
              onClear={clearFilters}
            />
          </aside>

          {/* Mobile Sidebar */}
          {sidebarOpen && (
            <div className="fixed inset-0 z-50 flex lg:hidden">
              <div className="bg-black bg-opacity-40 flex-1" onClick={() => setSidebarOpen(false)} />
              <div className="w-72 bg-white h-full overflow-y-auto shadow-xl p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg">Filters</h3>
                  <button onClick={() => setSidebarOpen(false)}><FiX size={20} /></button>
                </div>
                <FilterSidebar
                  category={category}
                  setCategory={(c) => { updateParam('category', c); setSidebarOpen(false); }}
                  localMin={localMin} setLocalMin={setLocalMin}
                  localMax={localMax} setLocalMax={setLocalMax}
                  onClear={clearFilters}
                />
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            {loading ? (
              <LoadingSpinner />
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
                <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {products.map((p) => <ProductCard key={p._id} product={p} />)}
                </div>

                {/* Pagination */}
                {pages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-10">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="btn-secondary px-4 py-2 text-sm disabled:opacity-40"
                    >
                      Previous
                    </button>
                    {[...Array(pages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setPage(i + 1)}
                        className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                          page === i + 1
                            ? 'bg-blue-600 text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage((p) => Math.min(pages, p + 1))}
                      disabled={page === pages}
                      className="btn-secondary px-4 py-2 text-sm disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterSidebar({ category, setCategory, localMin, setLocalMin, localMax, setLocalMax, onClear }) {
  return (
    <div className="space-y-6">
      {/* Category */}
      <div className="card p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Category</h3>
        <div className="space-y-1">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                category === c
                  ? 'bg-blue-600 text-white font-medium'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="card p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Price Range (₹)</h3>
        <div className="space-y-3">
          <input
            type="number"
            placeholder="Min price"
            value={localMin}
            onChange={(e) => setLocalMin(e.target.value)}
            className="input-field text-sm"
            min="0"
          />
          <input
            type="number"
            placeholder="Max price"
            value={localMax}
            onChange={(e) => setLocalMax(e.target.value)}
            className="input-field text-sm"
            min="0"
          />
        </div>
      </div>

      {/* Clear */}
      <button onClick={onClear} className="w-full btn-secondary text-sm flex items-center justify-center gap-2">
        <FiX size={14} /> Clear All Filters
      </button>
    </div>
  );
}
