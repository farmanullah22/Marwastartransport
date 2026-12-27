import React, { useEffect, useState, useCallback } from 'react';
import { Eye, X } from 'lucide-react';
import api from '../../services/api';
import SEO from '../../components/SEO';

export function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    try {
      const q = statusFilter !== 'all' ? `?status=${encodeURIComponent(statusFilter)}` : '';
      const { data } = await api.get(`/enquiries${q}`);
      setEnquiries(data.enquiries || []);
    } catch (_err) {
      setEnquiries([]);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  async function updateStatus(id, status) {
    try {
      const { data } = await api.patch(`/enquiries/${id}/status`, { status, adminNotes });
      setSelected(data.enquiry);
      await loadEnquiries();
    } catch (_err) {
      // ignore
    }
  }

  return (
    <>
      <SEO title="Manage Enquiries" noIndex />
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#F4F4F0]">Manage Enquiries</h2>
            <p className="mt-1 text-sm text-[#A7ADB7]">
              General contact messages and custom fleet enquiries from the Contact Us page.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {['all', 'New', 'In Progress', 'Resolved'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`rounded-sm px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${
                  statusFilter === tab
                    ? 'bg-[#D5A64A] text-[#10151D]'
                    : 'border border-[#F4F4F0]/10 bg-[#191F29] text-[#A7ADB7]'
                }`}
              >
                {tab === 'all' ? 'All' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="space-y-3 md:hidden">
          {loading ? (
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 text-center text-sm text-[#A7ADB7]">
              Loading enquiries...
            </div>
          ) : enquiries.length === 0 ? (
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 text-center text-sm text-[#A7ADB7]">
              No enquiries recorded yet.
            </div>
          ) : (
            enquiries.map((e) => (
              <div
                key={e._id}
                className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#D5A64A]">{e.reference}</span>
                  <span className="text-xs font-medium text-[#D5A64A]">{e.status}</span>
                </div>
                <p className="font-medium text-[#F4F4F0]">{e.subject}</p>
                <p className="text-xs text-[#A7ADB7]">
                  {e.name} · {e.phone} ({e.preferredContact})
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(e);
                    setAdminNotes(e.adminNotes || '');
                  }}
                  className="btn-secondary w-full py-2"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View Message
                </button>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] md:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#F4F4F0]/10 text-[11px] uppercase tracking-[0.14em] text-[#A7ADB7]">
                <th className="p-4">Ref</th>
                <th className="p-4">Sender</th>
                <th className="p-4">Subject</th>
                <th className="p-4">Preferred</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F4F0]/10">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-[#A7ADB7]">
                    Loading enquiries...
                  </td>
                </tr>
              ) : enquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-[#A7ADB7]">
                    No enquiries recorded yet.
                  </td>
                </tr>
              ) : (
                enquiries.map((e) => (
                  <tr key={e._id} className="hover:bg-[#10151D]/40">
                    <td className="p-4 font-mono text-xs text-[#D5A64A]">{e.reference}</td>
                    <td className="p-4">
                      <p className="font-medium text-[#F4F4F0]">{e.name}</p>
                      <p className="text-xs text-[#A7ADB7]">{e.phone}</p>
                    </td>
                    <td className="p-4 text-xs text-[#F4F4F0]">{e.subject}</td>
                    <td className="p-4 text-xs text-[#A7ADB7]">{e.preferredContact}</td>
                    <td className="p-4 text-xs text-[#D5A64A]">{e.status}</td>
                    <td className="p-4 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setSelected(e);
                          setAdminNotes(e.adminNotes || '');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#F4F4F0]/15 px-3 py-1.5 text-xs text-[#F4F4F0] hover:border-[#D5A64A]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
            <div className="w-full max-w-xl rounded-sm border border-[#F4F4F0]/15 bg-[#191F29] p-6 sm:p-8">
              <div className="flex items-start justify-between border-b border-[#F4F4F0]/10 pb-4">
                <div>
                  <span className="font-mono text-xs text-[#D5A64A]">{selected.reference}</span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#F4F4F0]">
                    {selected.subject}
                  </h3>
                </div>
                <button type="button" onClick={() => setSelected(null)} className="text-[#A7ADB7]">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <p className="text-[#F4F4F0]">
                  <strong>From:</strong> {selected.name} ({selected.email} · {selected.phone})
                </p>
                <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#10151D] p-4 text-[#A7ADB7]">
                  {selected.message}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                    Notes
                  </label>
                  <textarea
                    rows={2}
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    className="input-dark"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#F4F4F0]/10 pt-5">
                {['New', 'In Progress', 'Resolved'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => updateStatus(selected._id, st)}
                    className={selected.status === st ? 'btn-primary py-2 px-4' : 'btn-secondary py-2 px-4'}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default AdminEnquiriesPage;
