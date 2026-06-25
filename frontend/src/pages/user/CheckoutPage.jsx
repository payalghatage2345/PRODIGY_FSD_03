import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiMapPin, FiCreditCard, FiCheckCircle, FiArrowLeft } from 'react-icons/fi';
import { orderAPI } from '../../utils/api';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const PAYMENT_METHODS = [
  { value: 'COD', label: '💵 Cash on Delivery' },
  { value: 'UPI', label: '📱 UPI Payment' },
  { value: 'Card', label: '💳 Credit/Debit Card' },
  { value: 'NetBanking', label: '🏦 Net Banking' },
];

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD');

  const [address, setAddress] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || 'India',
  });

  const shippingPrice = cartTotal > 500 ? 0 : 50;
  const taxPrice = Math.round(cartTotal * 0.18 * 100) / 100;
  const grandTotal = cartTotal + shippingPrice + taxPrice;

  const handleAddressNext = (e) => {
    e.preventDefault();
    if (!address.street || !address.city || !address.state || !address.zipCode) {
      toast.error('Please fill all address fields');
      return;
    }
    setStep(2);
  };

  const handlePlaceOrder = async () => {
    if (!cart.items?.length) { toast.error('Cart is empty'); return; }
    setLoading(true);
    try {
      const { data } = await orderAPI.create({ shippingAddress: address, paymentMethod });
      await clearCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!cart.items?.length) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        <div className="text-6xl">🛒</div>
        <h2 className="text-xl font-bold">Cart is empty</h2>
        <Link to="/products" className="btn-primary">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/cart" className="text-gray-500 hover:text-gray-700">
            <FiArrowLeft size={20} />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
        </div>

        {/* Steps */}
        <div className="flex items-center gap-2 mb-8">
          {[
            { num: 1, label: 'Shipping' },
            { num: 2, label: 'Payment' },
            { num: 3, label: 'Confirm' },
          ].map(({ num, label }, i) => (
            <React.Fragment key={num}>
              <div className={`flex items-center gap-2 text-sm font-medium ${step >= num ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  step > num ? 'bg-green-500 text-white' : step === num ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {step > num ? '✓' : num}
                </div>
                <span className="hidden sm:block">{label}</span>
              </div>
              {i < 2 && <div className={`flex-1 h-px ${step > num ? 'bg-green-400' : 'bg-gray-200'}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {/* Step 1: Shipping */}
            {step === 1 && (
              <div className="card p-6">
                <div className="flex items-center gap-2 mb-5">
                  <FiMapPin className="text-blue-600" size={20} />
                  <h2 className="font-bold text-lg">Shipping Address</h2>
                </div>
                <form onSubmit={handleAddressNext} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
                    <input className="input-field" placeholder="123 Main Street, Apt 4B"
                      value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} required />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                      <input className="input-field" placeholder="Mumbai"
                        value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                      <input className="input-field" placeholder="Maharashtra"
                        value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} required />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code *</label>
                      <input className="input-field" placeholder="400001"
                        value={address.zipCode} onChange={(e) => setAddress({ ...address, zipCode: e.target.value })} required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                      <input className="input-field" placeholder="India"
                        value={address.country} onChange={(e) => setAddress({ ...address, country: e.target.value })} />
                    </div>
                  </div>
                  <button type="submit" className="btn-primary w-full py-3">Continue to Payment</button>
                </form>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="card p-6">
                <div className="flex items-center gap-2 mb-5">
                  <FiCreditCard className="text-blue-600" size={20} />
                  <h2 className="font-bold text-lg">Payment Method</h2>
                </div>
                <div className="space-y-3">
                  {PAYMENT_METHODS.map(({ value, label }) => (
                    <label key={value} className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                      paymentMethod === value ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="payment"
                        value={value}
                        checked={paymentMethod === value}
                        onChange={() => setPaymentMethod(value)}
                        className="text-blue-600"
                      />
                      <span className="font-medium text-gray-900">{label}</span>
                    </label>
                  ))}
                </div>
                <div className="flex gap-3 mt-5">
                  <button onClick={() => setStep(1)} className="btn-secondary flex-1 py-3">Back</button>
                  <button onClick={() => setStep(3)} className="btn-primary flex-1 py-3">Review Order</button>
                </div>
              </div>
            )}

            {/* Step 3: Confirm */}
            {step === 3 && (
              <div className="card p-6">
                <div className="flex items-center gap-2 mb-5">
                  <FiCheckCircle className="text-blue-600" size={20} />
                  <h2 className="font-bold text-lg">Review & Confirm</h2>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="font-semibold text-gray-700 mb-2 flex items-center gap-1.5"><FiMapPin size={14} /> Shipping To</p>
                    <p className="text-gray-600">{address.street}, {address.city}, {address.state} - {address.zipCode}, {address.country}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="font-semibold text-gray-700 mb-2 flex items-center gap-1.5"><FiCreditCard size={14} /> Payment</p>
                    <p className="text-gray-600">{PAYMENT_METHODS.find(m => m.value === paymentMethod)?.label}</p>
                  </div>
                  <div className="space-y-2">
                    {cart.items.map((item) => (
                      <div key={item._id} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                        <img src={item.product?.imageUrl} alt="" className="w-12 h-12 object-cover rounded-lg" onError={(e) => { e.target.src = 'https://placehold.co/48/e2e8f0/64748b?text=?'; }} />
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{item.product?.name}</p>
                          <p className="text-gray-500">Qty: {item.quantity} × ₹{item.price?.toLocaleString('en-IN')}</p>
                        </div>
                        <p className="font-bold">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 mt-5">
                  <button onClick={() => setStep(2)} className="btn-secondary flex-1 py-3">Back</button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="btn-primary flex-1 py-3 flex items-center justify-center gap-2"
                  >
                    {loading ? 'Placing Order...' : `Place Order — ₹${grandTotal.toFixed(2)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="card p-5 h-fit sticky top-24">
            <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{cartTotal.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between"><span>Shipping</span>{shippingPrice === 0 ? <span className="text-green-600">FREE</span> : <span>₹{shippingPrice}</span>}</div>
              <div className="flex justify-between"><span>GST (18%)</span><span>₹{taxPrice.toFixed(2)}</span></div>
              <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-base text-gray-900">
                <span>Total</span><span>₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>
            <div className="text-xs text-gray-500 space-y-1">
              <p>✓ Secure SSL encrypted payment</p>
              <p>✓ Easy 30-day return policy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
