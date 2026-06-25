import React from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function CartPage() {
  const { cart, cartLoading, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();

  const shippingPrice = cartTotal > 500 ? 0 : (cartTotal > 0 ? 50 : 0);
  const taxPrice = Math.round(cartTotal * 0.18 * 100) / 100;
  const grandTotal = cartTotal + shippingPrice + taxPrice;

  if (cartLoading) return <LoadingSpinner fullPage />;

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4 px-4">
        <div className="text-7xl mb-2">🛒</div>
        <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
        <p className="text-gray-500 text-center">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn-primary flex items-center gap-2 mt-2">
          <FiShoppingBag /> Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Shopping Cart <span className="text-gray-400 font-normal text-lg">({cartCount} items)</span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3">
            {cart.items.map((item) => {
              const p = item.product;
              if (!p) return null;
              return (
                <div key={item._id} className="card p-4 flex gap-4">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="w-20 h-20 object-cover rounded-lg shrink-0 bg-gray-100"
                    onError={(e) => { e.target.src = 'https://placehold.co/80x80/e2e8f0/64748b?text=?'; }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <Link to={`/products/${p._id}`} className="font-semibold text-gray-900 hover:text-blue-600 line-clamp-1">
                        {p.name}
                      </Link>
                      <button
                        onClick={() => removeFromCart(p._id)}
                        className="text-gray-400 hover:text-red-500 transition-colors shrink-0"
                      >
                        <FiTrash2 size={17} />
                      </button>
                    </div>
                    <p className="text-gray-500 text-sm mt-0.5">Unit price: ₹{item.price.toLocaleString('en-IN')}</p>

                    <div className="flex items-center justify-between mt-3">
                      {/* Qty control */}
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => {
                            if (item.quantity === 1) removeFromCart(p._id);
                            else updateQuantity(p._id, item.quantity - 1);
                          }}
                          className="px-2.5 py-1.5 hover:bg-gray-100 text-gray-600 transition-colors"
                        >
                          <FiMinus size={13} />
                        </button>
                        <span className="px-4 py-1.5 font-semibold text-sm border-x border-gray-200">{item.quantity}</span>
                        <button
                          onClick={() => {
                            if (item.quantity < (p.stock || 99)) updateQuantity(p._id, item.quantity + 1);
                          }}
                          disabled={item.quantity >= (p.stock || 99)}
                          className="px-2.5 py-1.5 hover:bg-gray-100 text-gray-600 transition-colors disabled:opacity-40"
                        >
                          <FiPlus size={13} />
                        </button>
                      </div>
                      <p className="font-bold text-gray-900 text-lg">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card p-5 sticky top-24">
              <h2 className="font-bold text-lg text-gray-900 mb-4">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cartCount} items)</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  {shippingPrice === 0
                    ? <span className="text-green-600 font-medium">FREE</span>
                    : <span>₹{shippingPrice}</span>
                  }
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GST (18%)</span>
                  <span>₹{taxPrice.toFixed(2)}</span>
                </div>
                {cartTotal < 500 && cartTotal > 0 && (
                  <p className="text-xs text-blue-600 bg-blue-50 px-3 py-2 rounded-lg">
                    Add ₹{(500 - cartTotal).toFixed(0)} more for free shipping!
                  </p>
                )}
                <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-base text-gray-900">
                  <span>Total</span>
                  <span>₹{grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="btn-primary w-full flex items-center justify-center gap-2 mt-5 py-3"
              >
                Proceed to Checkout <FiArrowRight />
              </Link>
              <Link
                to="/products"
                className="btn-secondary w-full flex items-center justify-center gap-2 mt-2 py-2.5 text-sm"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
