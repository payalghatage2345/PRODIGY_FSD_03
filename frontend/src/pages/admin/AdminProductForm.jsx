import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiSave, FiImage } from 'react-icons/fi';
import { productAPI } from '../../utils/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const CATEGORIES = [
  'Electronics', 'Clothing', 'Books', 'Home & Garden',
  'Sports', 'Beauty', 'Toys', 'Food & Grocery', 'Automotive', 'Other',
];

const INITIAL = {
  name: '', description: '', price: '', category: '',
  imageUrl: '', stock: '', isFeatured: false, isActive: true,
};

export default function AdminProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(INITIAL);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);
  const [errors, setErrors] = useState({});
  const [previewImg, setPreviewImg] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    const fetchProduct = async () => {
      try {
        const { data } = await productAPI.getOne(id);
        const p = data.product;
        setForm({
          name: p.name, description: p.description, price: p.price,
          category: p.category, imageUrl: p.imageUrl, stock: p.stock,
          isFeatured: p.isFeatured, isActive: p.isActive,
        });
        setPreviewImg(p.imageUrl);
      } catch {
        toast.error('Failed to load product');
        navigate('/admin/products');
      } finally {
        setFetching(false);
      }
    };
    fetchProduct();
  }, [id, isEdit, navigate]);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Product name is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.price || isNaN(form.price) || Number(form.price) < 0) errs.price = 'Valid price required';
    if (!form.category) errs.category = 'Category is required';
    if (!form.imageUrl.trim()) errs.imageUrl = 'Image URL is required';
    if (form.stock === '' || isNaN(form.stock) || Number(form.stock) < 0) errs.stock = 'Valid stock required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setForm(f => ({ ...f, [name]: val }));
    setErrors(e2 => ({ ...e2, [name]: '' }));
    if (name === 'imageUrl') setPreviewImg(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      };
      if (isEdit) {
        await productAPI.update(id, payload);
        toast.success('Product updated successfully!');
      } else {
        await productAPI.create(payload);
        toast.success('Product created successfully!');
      }
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <LoadingSpinner />;

  const Field = ({ label, name, type = 'text', placeholder, as, options, hint }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label} {!['isFeatured', 'isActive'].includes(name) && <span className="text-red-400">*</span>}
      </label>
      {as === 'textarea' ? (
        <textarea
          name={name} value={form[name]} onChange={handleChange}
          placeholder={placeholder} rows={4}
          className={`input-field resize-none ${errors[name] ? 'border-red-400' : ''}`}
        />
      ) : as === 'select' ? (
        <select
          name={name} value={form[name]} onChange={handleChange}
          className={`input-field ${errors[name] ? 'border-red-400' : ''}`}
        >
          <option value="">Select {label}</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input
          type={type} name={name} value={form[name]} onChange={handleChange}
          placeholder={placeholder}
          className={`input-field ${errors[name] ? 'border-red-400' : ''}`}
        />
      )}
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
      {hint && <p className="text-gray-400 text-xs mt-1">{hint}</p>}
    </div>
  );

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link to="/admin/products" className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
          <FiArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
          <p className="text-gray-500 text-sm">{isEdit ? 'Update product details' : 'Fill in the details to list a new product'}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Main Fields */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h2 className="font-semibold text-gray-900 pb-2 border-b border-gray-100">Basic Information</h2>
              <Field label="Product Name" name="name" placeholder="e.g. Sony WH-1000XM5 Headphones" />
              <Field label="Description" name="description" as="textarea" placeholder="Detailed description of the product including features, specifications..." />
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Price (₹)" name="price" type="number" placeholder="e.g. 2999" hint="Price in Indian Rupees" />
                <Field label="Stock Quantity" name="stock" type="number" placeholder="e.g. 50" hint="Available units" />
              </div>
              <Field label="Category" name="category" as="select" options={CATEGORIES} />
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
              <h2 className="font-semibold text-gray-900 pb-2 border-b border-gray-100">Product Image</h2>
              <Field
                label="Image URL"
                name="imageUrl"
                placeholder="https://images.unsplash.com/photo-xxxxx"
                hint="Paste a direct image URL (Unsplash, Imgur, etc.)"
              />
              {previewImg && (
                <div className="mt-3">
                  <p className="text-xs text-gray-500 mb-2 flex items-center gap-1"><FiImage size={12} /> Preview</p>
                  <img
                    src={previewImg}
                    alt="Preview"
                    className="w-40 h-40 object-cover rounded-xl border border-gray-200 bg-gray-50"
                    onError={(e) => { e.target.src = 'https://placehold.co/160x160/e2e8f0/64748b?text=Invalid+URL'; }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right: Options */}
          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
              <h2 className="font-semibold text-gray-900 pb-2 border-b border-gray-100">Options</h2>

              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative mt-0.5">
                  <input
                    type="checkbox" name="isFeatured" checked={form.isFeatured}
                    onChange={handleChange} className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-checked:bg-amber-400 rounded-full transition-colors peer-focus:ring-2 peer-focus:ring-amber-300" />
                  <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform peer-checked:translate-x-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Featured Product</p>
                  <p className="text-xs text-gray-500">Show on homepage featured section</p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative mt-0.5">
                  <input
                    type="checkbox" name="isActive" checked={form.isActive}
                    onChange={handleChange} className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-checked:bg-green-500 rounded-full transition-colors peer-focus:ring-2 peer-focus:ring-green-300" />
                  <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform peer-checked:translate-x-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Active / Visible</p>
                  <p className="text-xs text-gray-500">Visible to customers when enabled</p>
                </div>
              </label>
            </div>

            {/* Image suggestion */}
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-blue-800 mb-2">💡 Free Image Sources</p>
              <div className="space-y-1 text-xs text-blue-700">
                <p>• <a href="https://unsplash.com" target="_blank" rel="noreferrer" className="underline">unsplash.com</a> — free photos</p>
                <p>• <a href="https://placehold.co" target="_blank" rel="noreferrer" className="underline">placehold.co</a> — placeholder</p>
                <p>• <a href="https://picsum.photos" target="_blank" rel="noreferrer" className="underline">picsum.photos</a> — random</p>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 py-3">
                <FiSave size={16} />
                {loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Product'}
              </button>
              <Link to="/admin/products" className="btn-secondary w-full text-center block py-2.5 text-sm">
                Cancel
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
