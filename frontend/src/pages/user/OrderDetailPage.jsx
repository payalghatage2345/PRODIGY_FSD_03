import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FiArrowLeft, FiMapPin, FiCreditCard, FiPackage,
  FiCheckCircle, FiXCircle, FiClock,
} from 'react-icons/fi';
import { orderAPI } from '../../utils/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import OrderStatusBadge from '../../components/common/OrderStatusBadge';
import toast from 'react-hot-toast';

const ORDER_STEPS = ['Processing', 'Confirmed', 'Shipped', 'Delivered'];

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await orderAPI.getOne(id);
        setOrder(data.order);
      } catch (err) {
        console.error('Failed to load order', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  const handleCancel = async () => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    setCancelling(true);
    try {
      const { data } = await orderAPI.cancel(id);
      setOrder(data.order);
      toast.success('Order cancelled');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cannot cancel this order');
    } finally {
      setCancelling(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage />;
  if (!order) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <FiPackage size={48} className="text-gray-300" />
      <p className="text-gray-500">Order not found</p>
      <Link to="/orders" className="btn-primary">Back to Orders</Link>
    </div>
  );

  const isCancelled = order.orderStatus === 'Cancelled';
  const canCancel = ['Processing', 'Confirmed'].includes(order.orderStatus);
  const currentStep = ORDER_STEPS.indexOf(order.orderStatus);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Link to="/orders" className="p-2 rounded-lg text-gray-500 hover:bg-gray-200 transition-colors">
            <FiArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-xl font-bold text-gray-900">
                Order #{order._id.slice(-10).toUpperCase()}
              </h1>
              <OrderStatusBadge status={order.orderStatus} />
            </div>
            <p className="text-sm text-gray-500 mt-0.5">
              Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
          {canCancel && (
            <button onClick={handleCancel} disabled={cancelling} className="btn-danger text-sm py-2 shrink-0">
              {cancelling ? 'Cancelling...' : 'Cancel Order'}
            </button>
          )}
        </div>

        {/* Order Progress (non-cancelled) */}
        {!isCancelled && (
          <div className="card p-6 mb-5">
            <h2 className="font-semibold text-gray-900 mb-5">Order Progress</h2>
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 right-0 top-4 h-1 bg-gray-200 -z-0">
                <div
                  className="h-full bg-blue-600 transition-all duration-700"
                  style={{ width: currentStep >= 0 ? `${(currentStep / (ORDER_STEPS.length - 1)) * 100}%` : '0%' }}
                />
              </div>
              {ORDER_STEPS.map((step, i) => {
                const done = i <= currentStep;
                const current = i === currentStep;
                return (
                  <div key={step} className="flex flex-col items-center gap-2 z-10">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                      done
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-gray-300 text-gray-400'
                    }`}>
                      {done ? <FiCheckCircle size={16} /> : <FiClock size={14} />}
                    </div>
                    <p className={`text-xs font-medium text-center hidden sm:block ${current ? 'text-blue-600' : done ? 'text-gray-700' : 'text-gray-400'}`}>
                      {step}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {isCancelled && (
          <div className="card p-5 mb-5 border border-red-100 bg-red-50">
            <div className="flex items-center gap-3">
              <FiXCircle className="text-red-500" size={22} />
              <div>
                <p className="font-semibold text-red-700">Order Cancelled</p>
                <p className="text-sm text-red-500">This order has been cancelled. Stock has been restored.</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-5">
          {/* Items */}
          <div className="md:col-span-2 space-y-4">
            <div className="card p-5">
              <h2 className="font-semibold text-gray-900 mb-4">Items Ordered</h2>
              <div className="space-y-3">
                {order.items?.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-0">
                    <img
                      src={item.imageUrl || item.product?.imageUrl}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-xl bg-gray-100 shrink-0"
                      onError={(e) => { e.target.src = 'https://placehold.co/64/e2e8f0/94a3b8?text=?'; }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
                      <p className="text-gray-500 text-sm">Qty: {item.quantity} × ₹{item.price?.toLocaleString('en-IN')}</p>
                    </div>
                    <p className="font-bold text-gray-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="card p-5">
              <div className="flex items-center gap-2 mb-3">
                <FiMapPin className="text-blue-600" size={18} />
                <h2 className="font-semibold text-gray-900">Shipping Address</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {order.shippingAddress?.street},<br />
                {order.shippingAddress?.city}, {order.shippingAddress?.state} — {order.shippingAddress?.zipCode},<br />
                {order.shippingAddress?.country}
              </p>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <div className="card p-5">
              <h2 className="font-semibold text-gray-900 mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600"><span>Items</span><span>₹{order.itemsPrice?.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between text-gray-600"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice}`}</span></div>
                <div className="flex justify-between text-gray-600"><span>Tax (GST 18%)</span><span>₹{order.taxPrice}</span></div>
                <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-900 text-base">
                  <span>Total</span><span>₹{order.totalAmount?.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div className="card p-5 space-y-3">
              <div className="flex items-center gap-2">
                <FiCreditCard className="text-blue-600" size={16} />
                <h3 className="font-semibold text-gray-900">Payment</h3>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Method</span>
                <span className="font-medium">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Status</span>
                <OrderStatusBadge status={order.paymentStatus} showIcon={false} />
              </div>
            </div>

            <Link to="/products" className="btn-secondary w-full text-center block text-sm py-3">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
