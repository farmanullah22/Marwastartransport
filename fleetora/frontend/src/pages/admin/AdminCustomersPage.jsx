import React, { useEffect, useState } from 'react';
import { Search, Eye, X } from 'lucide-react';
import api from '../../services/api';
import SEO from '../../components/SEO';

export function AdminCustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setLoading(true);
      const q = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : '';
      api
        .get(`/customers${q}`)
        .then((res) => setCustomers(res.data.customers || []))
        .catch(() => setCustomers([]))
        .finally(() => setLoading(false));
    }, 220);
    return () => clearTimeout(t);
  }, [search]);

  async function inspectCustomer(id) {
    try {
      const { data } = await api.get(`/customers/${id}`);
      setDetail(data);
    } catch (_err) {
      // Ignore transient errors
    }
  }

  return (
    <>
      <SEO title="Manage Customers" noIndex />
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#F4F4F0]">Manage Customers</h2>
            <p className="mt-1 text-sm text-[#A7ADB7]">
              Review customer contact information and historical rental requests.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#A7ADB7]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, phone..."
              className="input-dark py-2 pl-9"
            />
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="space-y-3 md:hidden">
          {loading ? (
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 text-center text-sm text-[#A7ADB7]">
              Loading customers...
            </div>
          ) : customers.length === 0 ? (
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 text-center text-sm text-[#A7ADB7]">
              No customer records yet.
            </div>
          ) : (
            customers.map((c) => (
              <div
                key={c._id}
                className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-medium text-[#F4F4F0]">{c.name}</p>
                    <p className="break-all text-xs text-[#A7ADB7]">{c.email}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-[#D5A64A]">
                    {c.totalBookings} bookings
                  </span>
                </div>
                <p className="text-xs text-[#A7ADB7]">
                  {c.phone} {c.companyName ? `· ${c.companyName}` : ''}
                </p>
                <button
                  type="button"
                  onClick={() => inspectCustomer(c._id)}
                  className="btn-secondary w-full py-2"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View History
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
                <th className="p-4">Customer</th>
                <th className="p-4">Company</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Bookings</th>
                <th className="p-4 text-right">History</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F4F0]/10">
              {loading ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-[#A7ADB7]">
                    Loading customers...
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-[#A7ADB7]">
                    No customer records yet.
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={c._id} className="hover:bg-[#10151D]/40">
                    <td className="p-4">
                      <p className="font-medium text-[#F4F4F0]">{c.name}</p>
                      <p className="text-xs text-[#A7ADB7]">{c.email}</p>
                    </td>
                    <td className="p-4 text-xs text-[#A7ADB7]">{c.companyName || '—'}</td>
                    <td className="p-4 text-xs text-[#F4F4F0]">{c.phone}</td>
                    <td className="p-4 font-mono text-xs text-[#D5A64A]">{c.totalBookings}</td>
                    <td className="p-4 text-right">
                      <button
                        type="button"
                        onClick={() => inspectCustomer(c._id)}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#F4F4F0]/15 px-3 py-1.5 text-xs text-[#F4F4F0] hover:border-[#D5A64A] hover:text-[#D5A64A]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View History
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {detail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
            <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[#F4F4F0]/15 bg-[#191F29] p-6 sm:p-8">
              <div className="flex items-start justify-between border-b border-[#F4F4F0]/10 pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F4F4F0]">
                    {detail.customer.name}
                  </h3>
                  <p className="text-xs text-[#A7ADB7]">
                    {detail.customer.email} · {detail.customer.phone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDetail(null)}
                  className="text-[#A7ADB7] hover:text-[#F4F4F0]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <h4 className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D5A64A]">
                Rental History ({detail.bookings.length})
              </h4>
              <div className="mt-3 space-y-3">
                {detail.bookings.length === 0 ? (
                  <p className="text-sm text-[#A7ADB7]">No vehicle bookings on file.</p>
                ) : (
                  detail.bookings.map((b) => (
                    <div
                      key={b._id}
                      className="flex items-center justify-between rounded-sm border border-[#F4F4F0]/10 bg-[#10151D] p-4 text-sm"
                    >
                      <div>
                        <span className="font-mono text-xs text-[#D5A64A]">{b.reference}</span>
                        <p className="mt-0.5 text-[#F4F4F0]">{b.vehicle?.name}</p>
                        <p className="text-xs text-[#A7ADB7]">
                          {new Date(b.startDate).toISOString().slice(0, 10)} · {b.rentalDuration}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-[#F4F4F0]">{b.status}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default AdminCustomersPage;
