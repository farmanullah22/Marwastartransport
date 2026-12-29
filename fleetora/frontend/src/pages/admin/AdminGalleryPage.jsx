import React, { useEffect, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  X,
  Loader2,
  AlertCircle,
  Eye,
  EyeOff,
  Star,
} from 'lucide-react';
import api, { resolveAssetUrl } from '../../services/api';
import SEO from '../../components/SEO';

const CATEGORIES = [
  'Vehicles',
  'Refrigerated Fleet',
  'Operations',
  'Business & Facilities',
];

const EMPTY_FORM = {
  title: '',
  caption: '',
  category: 'Vehicles',
  imageUrl: '',
  publicId: '',
  featured: false,
  active: true,
  sortOrder: 0,
};

export function AdminGalleryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterCat, setFilterCat] = useState('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploadedBatch, setUploadedBatch] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  async function loadGallery() {
    setLoading(true);
    try {
      const { data } = await api.get('/gallery/admin/list');
      setItems(data.items || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load gallery items.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGallery();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setUploadedBatch([]);
    setError('');
    setModalOpen(true);
  }

  function openEdit(item) {
    setEditingId(item._id);
    setForm({
      title: item.title || '',
      caption: item.caption || '',
      category: item.category || 'Vehicles',
      imageUrl: item.imageUrl || '',
      publicId: item.publicId || '',
      featured: Boolean(item.featured),
      active: item.active ?? true,
      sortOrder: item.sortOrder ?? 0,
    });
    setUploadedBatch([]);
    setError('');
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
      const { data } = await api.post('/gallery/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const uploaded = data.images || [];
      if (editingId || uploaded.length === 1) {
        const first = uploaded[0];
        if (first) {
          setForm((prev) => ({
            ...prev,
            imageUrl: first.url,
            publicId: first.publicId || '',
            title: prev.title || first.title || 'Fleet Photo',
          }));
        }
        setUploadedBatch([]);
      } else {
        setUploadedBatch(uploaded);
        setForm((prev) => ({
          ...prev,
          imageUrl: uploaded[0]?.url || prev.imageUrl,
          title: prev.title || uploaded[0]?.title || 'Fleet Photo',
        }));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      if (editingId) {
        await api.put(`/gallery/${editingId}`, form);
      } else if (uploadedBatch.length > 1) {
        await Promise.all(
          uploadedBatch.map((img, index) =>
            api.post('/gallery', {
              title: form.title
                ? `${form.title} (${index + 1})`
                : img.title || `Gallery Photo ${index + 1}`,
              caption: form.caption,
              category: form.category,
              imageUrl: img.url,
              publicId: img.publicId || '',
              featured: form.featured,
              active: form.active,
              sortOrder: Number(form.sortOrder) + index,
            })
          )
        );
      } else {
        if (!form.imageUrl.trim()) {
          setError('Please upload an image or provide an image URL.');
          setSaving(false);
          return;
        }
        await api.post('/gallery', form);
      }

      setModalOpen(false);
      await loadGallery();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save gallery photo.');
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(item) {
    try {
      await api.put(`/gallery/${item._id}`, { active: !item.active });
      await loadGallery();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update visibility.');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Remove this photo from the gallery?')) return;
    try {
      await api.delete(`/gallery/${id}`);
      await loadGallery();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete gallery photo.');
    }
  }

  const visibleItems =
    filterCat === 'all' ? items : items.filter((item) => item.category === filterCat);

  return (
    <>
      <SEO title="Manage Gallery" noIndex />
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#F4F4F0]">Manage Gallery</h2>
            <p className="mt-1 text-sm text-[#A7ADB7]">
              Upload business, fleet, and refrigerated vehicle photos shown on the public Gallery
              page.
            </p>
          </div>
          <button type="button" onClick={openCreate} className="btn-primary w-full sm:w-auto">
            <Plus className="h-4 w-4" />
            Add Gallery Photo
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {['all', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`rounded-sm px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                filterCat === cat
                  ? 'bg-[#D5A64A] text-[#10151D]'
                  : 'border border-[#F4F4F0]/10 bg-[#191F29] text-[#A7ADB7] hover:text-[#F4F4F0]'
              }`}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-sm border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-72 animate-pulse rounded-sm bg-[#191F29]" />
            ))}
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-10 text-center text-sm text-[#A7ADB7]">
            No gallery photos found. Click &ldquo;Add Gallery Photo&rdquo; to upload business or
            vehicle images.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visibleItems.map((item) => (
              <div
                key={item._id}
                className="flex flex-col overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#191F29]"
              >
                <div className="relative aspect-[4/3] bg-[#10151D]">
                  <img
                    src={resolveAssetUrl(item.imageUrl)}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                    <span className="rounded-sm border border-[#D5A64A]/40 bg-[#10151D]/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D5A64A]">
                      {item.category}
                    </span>
                    {item.featured && (
                      <span className="inline-flex items-center gap-1 rounded-sm bg-[#D5A64A] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#10151D]">
                        <Star className="h-3 w-3" />
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#F4F4F0]">
                      {item.title}
                    </h3>
                    {item.caption && (
                      <p className="mt-1.5 line-clamp-2 text-xs text-[#A7ADB7]">{item.caption}</p>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F4F4F0]/10 pt-3">
                    <button
                      type="button"
                      onClick={() => toggleActive(item)}
                      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 text-xs ${
                        item.active
                          ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                          : 'border-[#F4F4F0]/15 bg-[#10151D] text-[#A7ADB7]'
                      }`}
                    >
                      {item.active ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                      {item.active ? 'Public' : 'Hidden'}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="rounded-sm border border-[#F4F4F0]/15 p-2 text-[#F4F4F0] hover:border-[#D5A64A] hover:text-[#D5A64A]"
                        title="Edit photo"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item._id)}
                        className="rounded-sm border border-[#F4F4F0]/15 p-2 text-rose-300 hover:border-rose-400"
                        title="Delete photo"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add / Edit Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-4">
            <div className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-sm border border-[#F4F4F0]/15 bg-[#191F29] p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-[#F4F4F0]/10 pb-4">
                <h3 className="font-display text-xl font-bold text-[#F4F4F0]">
                  {editingId ? 'Edit Gallery Photo' : 'Add Gallery Photos'}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="text-[#A7ADB7] hover:text-[#F4F4F0]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-5">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                    Upload Image File(s) {!editingId && '(up to 10 at once)'}
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="btn-secondary cursor-pointer py-2 px-4">
                      {uploading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4 text-[#D5A64A]" />
                      )}
                      {uploading ? 'Uploading...' : 'Choose Image(s)'}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple={!editingId}
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                    {uploadedBatch.length > 1 && (
                      <span className="text-xs text-[#D5A64A]">
                        {uploadedBatch.length} photos ready to save
                      </span>
                    )}
                  </div>
                </div>

                {uploadedBatch.length <= 1 && (
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Or Image Path / URL *
                    </label>
                    <input
                      value={form.imageUrl}
                      onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                      placeholder="/images/isuzu-front.webp or https://..."
                      className="input-dark"
                    />
                  </div>
                )}

                {form.imageUrl && uploadedBatch.length <= 1 && (
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#F4F4F0]/10 bg-[#10151D]">
                    <img
                      src={resolveAssetUrl(form.imageUrl)}
                      alt={form.title || 'Preview'}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      {uploadedBatch.length > 1 ? 'Title Prefix' : 'Photo Title *'}
                    </label>
                    <input
                      required={uploadedBatch.length <= 1}
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="e.g. Isuzu Chiller Truck Unit"
                      className="input-dark"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                      Category
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="input-dark"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                    Caption / Description (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={form.caption}
                    onChange={(e) => setForm({ ...form, caption: e.target.value })}
                    placeholder="Brief description of the vehicle or business operation..."
                    className="input-dark"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F4F0]/10 pt-4">
                  <div className="flex gap-5 text-xs text-[#F4F4F0]">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={form.active}
                        onChange={(e) => setForm({ ...form, active: e.target.checked })}
                      />
                      Public on Website
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={form.featured}
                        onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                      />
                      Featured First
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                    <button type="submit" disabled={saving || uploading} className="btn-primary">
                      {saving ? 'Saving...' : editingId ? 'Update Photo' : 'Save Photo(s)'}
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

export default AdminGalleryPage;
