import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Upload, X, Loader2, AlertCircle } from 'lucide-react';
import api, { resolveAssetUrl } from '../../services/api';
import SEO from '../../components/SEO';

const EMPTY_FORM = {
  name: '',
  brand: 'Isuzu',
  model: '',
  year: '',
  category: 'Refrigerated Commercial Truck',
  description: '',
  availability: 'Available',
  active: true,
  featured: true,
  specifications: {
    loadCapacity: 'Configurable',
    cargoDimensions: 'Configurable',
    temperatureRange: 'Chilled / Frozen Configurable',
    transmission: 'Configurable',
    fuelType: 'Diesel',
    refrigerationUnit: 'Roof-mounted commercial cooling unit',
  },
  rentalPricing: {
    daily: '',
    weekly: '',
    monthly: '',
    currency: 'AED',
    showPricing: false,
  },
  rentalDurations: ['Daily', 'Weekly', 'Monthly', 'Long-Term'],
  images: [],
};

export function AdminVehiclesPage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imageUrlInput, setImageUrlInput] = useState('');

  async function loadVehicles() {
    setLoading(true);
    try {
      const { data } = await api.get('/vehicles/admin/list');
      setVehicles(data.vehicles || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load vehicles.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadVehicles();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setImageUrlInput('');
    setModalOpen(true);
  }

  function openEdit(vehicle) {
    setEditingId(vehicle._id);
    setForm({
      name: vehicle.name || '',
      brand: vehicle.brand || '',
      model: vehicle.model || '',
      year: vehicle.year || '',
      category: vehicle.category || 'Refrigerated Commercial Truck',
      description: vehicle.description || '',
      availability: vehicle.availability || 'Available',
      active: vehicle.active ?? true,
      featured: vehicle.featured ?? true,
      specifications: {
        loadCapacity: vehicle.specifications?.loadCapacity || '',
        cargoDimensions: vehicle.specifications?.cargoDimensions || '',
        temperatureRange: vehicle.specifications?.temperatureRange || '',
        transmission: vehicle.specifications?.transmission || '',
        fuelType: vehicle.specifications?.fuelType || 'Diesel',
        refrigerationUnit: vehicle.specifications?.refrigerationUnit || '',
      },
      rentalPricing: {
        daily: vehicle.rentalPricing?.daily ?? '',
        weekly: vehicle.rentalPricing?.weekly ?? '',
        monthly: vehicle.rentalPricing?.monthly ?? '',
        currency: vehicle.rentalPricing?.currency || 'AED',
        showPricing: vehicle.rentalPricing?.showPricing || false,
      },
      rentalDurations: vehicle.rentalDurations || ['Daily', 'Weekly', 'Monthly', 'Long-Term'],
      images: vehicle.images || [],
    });
    setImageUrlInput('');
    setModalOpen(true);
  }

  async function handleFileUpload(e) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const formData = new FormData();
    Array.from(files).forEach((f) => formData.append('images', f));

    setUploading(true);
    setError('');
    try {
      const { data } = await api.post('/vehicles/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...(data.images || [])],
      }));
    } catch (err) {
      setError(err.response?.data?.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  }

  function addImageUrl() {
    if (!imageUrlInput.trim()) return;
    setForm((prev) => ({
      ...prev,
      images: [...prev.images, { url: imageUrlInput.trim(), alt: form.name || 'Vehicle image' }],
    }));
    setImageUrlInput('');
  }

  function removeImage(idx) {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      ...form,
      year: form.year ? Number(form.year) : null,
      rentalPricing: {
        ...form.rentalPricing,
        daily: form.rentalPricing.daily !== '' ? Number(form.rentalPricing.daily) : null,
        weekly: form.rentalPricing.weekly !== '' ? Number(form.rentalPricing.weekly) : null,
        monthly: form.rentalPricing.monthly !== '' ? Number(form.rentalPricing.monthly) : null,
      },
      isSampleData: false,
    };

    try {
      if (editingId) {
        await api.put(`/vehicles/${editingId}`, payload);
      } else {
        await api.post('/vehicles', payload);
      }
      setModalOpen(false);
      await loadVehicles();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save vehicle.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this vehicle from the fleet catalogue?')) return;
    try {
      await api.delete(`/vehicles/${id}`);
      await loadVehicles();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete vehicle.');
    }
  }

  async function quickAvailability(vehicle, availability) {
    try {
      await api.put(`/vehicles/${vehicle._id}`, { availability });
      await loadVehicles();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update availability.');
    }
  }

  return (
    <>
      <SEO title="Manage Vehicles" noIndex />
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#F4F4F0]">Manage Vehicles</h2>
            <p className="mt-1 text-sm text-[#A7ADB7]">
              Add trucks, configure technical specifications, upload photos, and manage pricing.
            </p>
          </div>
          <button type="button" onClick={openCreate} className="btn-primary">
            <Plus className="h-4 w-4" />
            Add Vehicle
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-sm border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            {error}
          </div>
        )}

        {/* Mobile Vehicle Cards */}
        <div className="space-y-4 md:hidden">
          {loading ? (
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 text-center text-sm text-[#A7ADB7]">
              Loading fleet...
            </div>
          ) : vehicles.length === 0 ? (
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 text-center text-sm text-[#A7ADB7]">
              No vehicles added yet.
            </div>
          ) : (
            vehicles.map((v) => (
              <div
                key={v._id}
                className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={resolveAssetUrl(v.images?.[0]?.url)}
                    alt={v.name}
                    className="h-14 w-20 shrink-0 rounded-sm bg-[#10151D] object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[#F4F4F0]">{v.name}</p>
                    <p className="text-xs text-[#A7ADB7]">
                      {v.brand} · {v.model}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#D5A64A]">{v.category}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="mb-1 block text-[10px] uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Availability
                    </span>
                    <select
                      value={v.availability}
                      onChange={(e) => quickAvailability(v, e.target.value)}
                      className="w-full rounded-sm border border-[#F4F4F0]/15 bg-[#10151D] px-2.5 py-2 text-xs text-[#F4F4F0]"
                    >
                      <option value="Available">Available</option>
                      <option value="Rented">Rented</option>
                      <option value="Maintenance">Maintenance</option>
                      <option value="Unavailable">Unavailable</option>
                    </select>
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Visibility
                    </span>
                    <span className={`mt-1 ${v.active ? 'text-emerald-300' : 'text-[#A7ADB7]'}`}>
                      {v.active ? 'Public' : 'Hidden'}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5 border-t border-[#F4F4F0]/10 pt-3">
                  <button
                    type="button"
                    onClick={() => openEdit(v)}
                    className="btn-secondary py-2"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(v._id)}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-sm border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-rose-200"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] md:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#F4F4F0]/10 text-[11px] uppercase tracking-[0.14em] text-[#A7ADB7]">
                <th className="p-4">Vehicle</th>
                <th className="p-4">Category</th>
                <th className="p-4">Availability</th>
                <th className="p-4">Pricing</th>
                <th className="p-4">Visibility</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F4F0]/10">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-[#A7ADB7]">
                    Loading fleet...
                  </td>
                </tr>
              ) : vehicles.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-[#A7ADB7]">
                    No vehicles added yet.
                  </td>
                </tr>
              ) : (
                vehicles.map((v) => (
                  <tr key={v._id} className="hover:bg-[#10151D]/40">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={resolveAssetUrl(v.images?.[0]?.url)}
                          alt={v.name}
                          className="h-12 w-16 rounded-sm object-cover bg-[#10151D]"
                        />
                        <div>
                          <p className="font-semibold text-[#F4F4F0]">{v.name}</p>
                          <p className="text-xs text-[#A7ADB7]">
                            {v.brand} · {v.model}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-xs text-[#A7ADB7]">{v.category}</td>
                    <td className="p-4">
                      <select
                        value={v.availability}
                        onChange={(e) => quickAvailability(v, e.target.value)}
                        className="rounded-sm border border-[#F4F4F0]/15 bg-[#10151D] px-2.5 py-1.5 text-xs text-[#F4F4F0]"
                      >
                        <option value="Available">Available</option>
                        <option value="Rented">Rented</option>
                        <option value="Maintenance">Maintenance</option>
                        <option value="Unavailable">Unavailable</option>
                      </select>
                    </td>
                    <td className="p-4 text-xs text-[#A7ADB7]">
                      {v.rentalPricing?.showPricing && v.rentalPricing?.daily
                        ? `${v.rentalPricing.currency} ${v.rentalPricing.daily}/day`
                        : 'On Request'}
                    </td>
                    <td className="p-4 text-xs">
                      <span className={v.active ? 'text-emerald-300' : 'text-[#A7ADB7]'}>
                        {v.active ? 'Public' : 'Hidden'}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(v)}
                          className="rounded-sm border border-[#F4F4F0]/15 p-2 text-[#F4F4F0] hover:border-[#D5A64A] hover:text-[#D5A64A]"
                          title="Edit vehicle"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(v._id)}
                          className="rounded-sm border border-[#F4F4F0]/15 p-2 text-rose-300 hover:border-rose-400"
                          title="Delete vehicle"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Add/Edit Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
            <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-[#F4F4F0]/15 bg-[#191F29] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#F4F4F0]/10 pb-4">
                <h3 className="font-display text-xl font-bold text-[#F4F4F0]">
                  {editingId ? 'Edit Commercial Vehicle' : 'Add Commercial Vehicle'}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="text-[#A7ADB7] hover:text-[#F4F4F0]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Vehicle Name *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Isuzu Refrigerated Box Truck"
                      className="input-dark"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Brand *
                    </label>
                    <input
                      required
                      value={form.brand}
                      onChange={(e) => setForm({ ...form, brand: e.target.value })}
                      className="input-dark"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Model *
                    </label>
                    <input
                      required
                      value={form.model}
                      onChange={(e) => setForm({ ...form, model: e.target.value })}
                      className="input-dark"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Category *
                    </label>
                    <input
                      required
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="input-dark"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Year (Optional)
                    </label>
                    <input
                      type="number"
                      value={form.year}
                      onChange={(e) => setForm({ ...form, year: e.target.value })}
                      className="input-dark"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Description *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      className="input-dark"
                    />
                  </div>
                </div>

                {/* Specifications */}
                <div className="border-t border-[#F4F4F0]/10 pt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
                    Specifications
                  </h4>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {[
                      ['loadCapacity', 'Load Capacity'],
                      ['cargoDimensions', 'Cargo Dimensions'],
                      ['temperatureRange', 'Temperature Range'],
                      ['transmission', 'Transmission'],
                      ['fuelType', 'Fuel Type'],
                      ['refrigerationUnit', 'Refrigeration Unit'],
                    ].map(([key, label]) => (
                      <div key={key}>
                        <label className="mb-1.5 block text-xs text-[#A7ADB7]">{label}</label>
                        <input
                          value={form.specifications[key] || ''}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              specifications: { ...form.specifications, [key]: e.target.value },
                            })
                          }
                          className="input-dark"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing */}
                <div className="border-t border-[#F4F4F0]/10 pt-5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
                      Rental Pricing (Optional)
                    </h4>
                    <label className="flex items-center gap-2 text-xs text-[#F4F4F0]">
                      <input
                        type="checkbox"
                        checked={form.rentalPricing.showPricing}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            rentalPricing: {
                              ...form.rentalPricing,
                              showPricing: e.target.checked,
                            },
                          })
                        }
                      />
                      Display Prices Publicly
                    </label>
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-4">
                    <div>
                      <label className="mb-1 block text-xs text-[#A7ADB7]">Currency</label>
                      <input
                        value={form.rentalPricing.currency}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            rentalPricing: { ...form.rentalPricing, currency: e.target.value },
                          })
                        }
                        className="input-dark"
                      />
                    </div>
                    {['daily', 'weekly', 'monthly'].map((tier) => (
                      <div key={tier}>
                        <label className="mb-1 block text-xs capitalize text-[#A7ADB7]">
                          {tier} Rate
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={form.rentalPricing[tier]}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              rentalPricing: { ...form.rentalPricing, [tier]: e.target.value },
                            })
                          }
                          className="input-dark"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Images */}
                <div className="border-t border-[#F4F4F0]/10 pt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
                    Vehicle Images
                  </h4>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <label className="btn-secondary cursor-pointer py-2 px-4">
                      {uploading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4 text-[#D5A64A]" />
                      )}
                      Upload Files
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>

                    <div className="flex flex-1 gap-2">
                      <input
                        type="text"
                        value={imageUrlInput}
                        onChange={(e) => setImageUrlInput(e.target.value)}
                        placeholder="Or paste image path / URL (e.g. /images/isuzu-front.webp)"
                        className="input-dark py-2"
                      />
                      <button type="button" onClick={addImageUrl} className="btn-secondary py-2 px-4">
                        Add
                      </button>
                    </div>
                  </div>

                  {form.images.length > 0 && (
                    <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
                      {form.images.map((img, idx) => (
                        <div
                          key={`${img.url}-${idx}`}
                          className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#F4F4F0]/15 bg-[#10151D]"
                        >
                          <img
                            src={resolveAssetUrl(img.url)}
                            alt={img.alt || 'Vehicle'}
                            className="h-full w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(idx)}
                            className="absolute right-1.5 top-1.5 rounded-sm bg-[#10151D]/85 p-1 text-rose-300 hover:text-rose-200"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F4F0]/10 pt-5">
                  <div className="flex gap-5 text-xs text-[#F4F4F0]">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={form.active}
                        onChange={(e) => setForm({ ...form, active: e.target.checked })}
                      />
                      Active (Visible on website)
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={form.featured}
                        onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                      />
                      Featured on Home
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">
                      Cancel
                    </button>
                    <button type="submit" disabled={saving} className="btn-primary">
                      {saving ? 'Saving...' : editingId ? 'Update Vehicle' : 'Create Vehicle'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default AdminVehiclesPage;
