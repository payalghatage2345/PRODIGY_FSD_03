import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiUsers, FiPackage, FiShoppingBag, FiDollarSign,
  FiArrowRight, FiTrendingUp, FiClock,
} from 'react-icons/fi';
import { orderAPI } from '../../utils/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import OrderStatusBadge from '../../components/common/OrderStatusBadge';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await orderAPI.getStats();
        setStats(data.stats);
      } catch (err) {
        console.error('Stats error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner />;

  const STAT_CARDS = [
    {
      label: 'Total Revenue',
      value: `₹${(stats?.totalRevenue || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`,
      icon: FiDollarSign,
      color: 'bg-green-50 text-green-600',
      border: 'border-l-4 border-green-500',
      sub: 'All time earnings',
    },
    {
      label: 'Total Orders',
      value: stats?.totalOrders || 0,
      icon: FiShoppingBag,
      color: 'bg-blue-50 text-blue-600',
      border: 'border-l-4 border-blue-500',
      sub: 'All orders placed',
    },
    {
      label: 'Total Products',
      value: stats?.totalProducts || 0,
      icon: FiPackage,
      color: 'bg-indigo-50 text-indigo-600',
      border: 'border-l-4 border-indigo-500',
      sub: 'Active listings',
    },
    {
      label: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: FiUsers,
      color: 'bg-purple-50 text-purple-600',
      border: 'border-l-4 border-purple-500',
      sub: 'Registered customers',
    },
  ];

  const statusBreakdown = stats?.orderStatusBreakdown || [];
  const STATUS_COLORS = {
    Processing: 'bg-yellow-400',
    Confirmed:  'bg-blue-400',
    Shipped:    'bg-indigo-400',
    Delivered:  'bg-green-400',
    Cancelled:  'bg-red-400',
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back! Here's what's happening in your store.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {STAT_CARDS.map(({ label, value, icon: Icon, color, border, sub }) => (
          <div key={label} className={`bg-white rounded-xl shadow-sm p-5 ${border}`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">{label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
                <p className="text-xs text-gray-400 mt-1">{sub}</p>
              </div>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
                <Icon size={22} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between p-5 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <FiClock className="text-blue-600" />
              <h2 className="font-bold text-gray-900">Recent Orders</h2>
            </div>
            <Link to="/admin/orders" className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 font-medium">
              View all <FiArrowRight size={14} />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {(stats?.recentOrders || []).length === 0 ? (
              <div className="text-center py-10 text-gray-400">No orders yet</div>
            ) : (
              stats.recentOrders.map((order) => (
                <div key={order._id} className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      #{order._id.slice(-8).toUpperCase()}
                    </p>
                    <p className="text-xs text-gray-500">
                      {order.user?.name || 'Unknown'} · {new Date(order.createdAt).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-sm font-bold text-gray-900">
                      ₹{order.totalAmount?.toLocaleString('en-IN')}
                    </p>
                    <OrderStatusBadge status={order.orderStatus} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Order Status Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-5">
            <FiTrendingUp className="text-blue-600" />
            <h2 className="font-bold text-gray-900">Order Status</h2>
          </div>
          {statusBreakdown.length === 0 ? (
            <div className="text-center py-8 text-gray-400 text-sm">No data yet</div>
          ) : (
            <div className="space-y-3">
              {statusBreakdown.map(({ _id: status, count }) => {
                const total = statusBreakdown.reduce((s, i) => s + i.count, 0);
                const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                return (
                  <div key={status}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">{status}</span>
                      <span className="text-gray-500">{count} ({pct}%)</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${STATUS_COLORS[status] || 'bg-gray-400'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-gray-100 grid grid-cols-2 gap-3">
            <Link to="/admin/products/new" className="btn-primary text-center text-sm py-2">+ Add Product</Link>
            <Link to="/admin/orders" className="btn-secondary text-center text-sm py-2">All Orders</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
