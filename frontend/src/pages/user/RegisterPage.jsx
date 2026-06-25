import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff, FiCheckCircle } from 'react-icons/fi';
import { MdStorefront } from 'react-icons/md';
import { useAuth } from '../../context/AuthContext';

export default function RegisterPage() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', phone: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    else if (form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters';
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (!form.confirmPassword) errs.confirmPassword = 'Please confirm password';
    else if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    const result = await register(form.name.trim(), form.email, form.password, form.phone);
    if (result.success) {
      navigate('/', { replace: true });
    }
  };

  const Field = ({ id, label, type, icon: Icon, placeholder, show, onToggle, autoComplete }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <input
          type={onToggle ? (show ? 'text' : 'password') : type}
          value={form[id]}
          onChange={(e) => { setForm({ ...form, [id]: e.target.value }); setErrors({ ...errors, [id]: '' }); }}
          className={`input-field pl-10 ${onToggle ? 'pr-10' : ''} ${errors[id] ? 'border-red-400 focus:ring-red-400' : ''}`}
          placeholder={placeholder}
          autoComplete={autoComplete}
        />
        {onToggle && (
          <button type="button" onClick={onToggle} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            {show ? <FiEyeOff size={16} /> : <FiEye size={16} />}
          </button>
        )}
      </div>
      {errors[id] && <p className="text-red-500 text-xs mt-1">{errors[id]}</p>}
    </div>
  );

  const BENEFITS = ['Free shipping on orders over ₹500', 'Exclusive member deals & offers', 'Easy returns within 30 days', 'Secure & fast checkout'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4 py-10">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <MdStorefront className="text-blue-600 text-3xl" />
            <span className="font-bold text-2xl text-gray-900">Prodigy<span className="text-blue-600">Store</span></span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
          <p className="text-gray-500 mt-1">Join thousands of happy shoppers</p>
        </div>

        <div className="card p-8">
          {/* Benefits */}
          <div className="bg-green-50 rounded-xl p-4 mb-6">
            <p className="text-sm font-semibold text-green-800 mb-2">✨ Member Benefits</p>
            <div className="grid grid-cols-2 gap-1">
              {BENEFITS.map((b) => (
                <div key={b} className="flex items-center gap-1.5 text-xs text-green-700">
                  <FiCheckCircle size={11} className="shrink-0" /> {b}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Field id="name" label="Full Name *" type="text" icon={FiUser} placeholder="John Doe" autoComplete="name" />
            <Field id="email" label="Email Address *" type="email" icon={FiMail} placeholder="you@example.com" autoComplete="email" />
            <Field id="phone" label="Phone Number (optional)" type="tel" icon={FiPhone} placeholder="+91 98765 43210" autoComplete="tel" />
            <Field id="password" label="Password *" type="password" icon={FiLock} placeholder="Min. 6 characters"
              show={showPassword} onToggle={() => setShowPassword(!showPassword)} autoComplete="new-password" />
            <Field id="confirmPassword" label="Confirm Password *" type="password" icon={FiLock} placeholder="Re-enter password"
              show={showConfirm} onToggle={() => setShowConfirm(!showConfirm)} autoComplete="new-password" />

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base font-semibold mt-2">
              {loading ? 'Creating Account...' : 'Create Free Account'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 font-semibold hover:text-blue-700">Sign in</Link>
          </p>
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          By registering, you agree to our Terms of Service & Privacy Policy.
        </p>
      </div>
    </div>
  );
}
