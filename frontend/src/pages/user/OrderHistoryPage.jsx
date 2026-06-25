import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiArrowRight, FiShoppingBag } from 'react-icons/fi';
import { orderAPI } from '../../utils/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import OrderStatusBadge from '../../components/common/OrderStatusBadge';

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await orderAPI.getMyOrders();
        setOrders(data.orders);
      } catch (err) {
        console.error('Failed to load orders', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
            <p className="text-gray-500 text-sm mt-1">{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>
          </div>
          <Link to="/products" className="btn-secondary flex items-center gap-2 text-sm">
            <FiShoppingBag size={15} /> Shop More
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="card p-12 text-center">
            <FiPackage size={48} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">No orders yet</h2>
            <p className="text-gray-500 mb-6">Start shopping and your orders will appear here.</p>
            <Link to="/products" className="btn-primary inline-flex items-center gap-2">
              Browse Products <FiArrowRight />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Link key={order._id} to={`/orders/${order._id}`} className="block card hover:shadow-md transition-shadow">
                <div className="p-5">
                  {/* Header row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div>
                      <p className="font-mono text-sm text-gray-500">
                        Order #{order._id.slice(-10).toUpperCase()}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <OrderStatusBadge status={order.orderStatus} />
                      <span className="font-bold text-gray-900">₹{order.totalAmount?.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Items preview */}
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {order.items?.slice(0, 4).map((item, i) => (
                        <img
                          key={i}
                          src={item.imageUrl || item.product?.imageUrl}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded-lg border-2 border-white bg-gray-100"
                          onError={(e) => { e.target.src = 'https://placehold.co/48/e2e8f0/94a3b8?text=?'; }}
                        />
                      ))}
                      {(order.items?.length || 0) > 4 && (
                        <div className="w-12 h-12 rounded-lg border-2 border-white bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                          +{order.items.length - 4}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-700 truncate">
                        {order.items?.map(i => i.name).join(', ')}
                      </p>
                      <p className="text-xs text-gray-400">{order.items?.length} item{order.items?.length !== 1 ? 's' : ''}</p>
                    </div>
                    <FiArrowRight className="text-gray-400 shrink-0" size={18} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
