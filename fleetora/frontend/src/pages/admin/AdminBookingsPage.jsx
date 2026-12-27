import React, { useEffect, useState, useCallback } from 'react';
import { Search, Eye, X, AlertCircle, CheckCircle2, Ban, Flag } from 'lucide-react';
import api from '../../services/api';
import SEO from '../../components/SEO';

const STATUS_TABS = ['all', 'Pending', 'Confirmed', 'Rejected', 'Completed', 'Cancelled'];

const BADGE_STYLE = {
  Pending: 'border-amber-500/35 bg-amber-500/15 text-amber-300',
  Confirmed: 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300',
  Rejected: 'border-rose-500/35 bg-rose-500/15 text-rose-300',
  Completed: 'border-sky-500/35 bg-sky-500/15 text-sky-300',
  Cancelled: 'border-[#A7ADB7]/35 bg-[#A7ADB7]/15 text-[#A7ADB7]',
};

export function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [actionError, setActionError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (search.trim()) params.set('search', search.trim());
      const { data } = await api.get(`/bookings?${params.toString()}`);
      setBookings(data.bookings || []);
    } catch (_err) {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    const t = setTimeout(fetchBookings, 200);
    return () => clearTimeout(t);
  }, [fetchBookings]);

  function openBooking(b) {
    setSelected(b);
    setAdminNotes(b.adminNotes || '');
    setActionError('');
  }

  async function changeStatus(bookingId, status) {
    setActionLoading(true);
    setActionError('');
    try {
      const { data } = await api.patch(`/bookings/${bookingId}/status`, {
        status,
        adminNotes,
      });
      setSelected(data.booking);
      await fetchBookings();
    } catch (err) {
      setActionError(err.response?.data?.message || 'Unable to update booking status.');
    } finally {
      setActionLoading(false);
    }
  }

  return (
    <>
      <SEO title="Manage Bookings" noIndex />
      <div className="space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#F4F4F0]">Manage Bookings</h2>
          <p className="mt-1 text-sm text-[#A7ADB7]">
            Review rental enquiries, verify schedule availability, and confirm or update bookings.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`rounded-sm px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  statusFilter === tab
                    ? 'bg-[#D5A64A] text-[#10151D]'
                    : 'border border-[#F4F4F0]/10 bg-[#10151D] text-[#A7ADB7] hover:text-[#F4F4F0]'
                }`}
              >
                {tab === 'all' ? 'All' : tab}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#A7ADB7]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ref, customer, phone..."
              className="input-dark py-2 pl-9"
            />
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="space-y-3 md:hidden">
          {loading ? (
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 text-center text-sm text-[#A7ADB7]">
              Loading bookings...
            </div>
          ) : bookings.length === 0 ? (
            <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 text-center text-sm text-[#A7ADB7]">
              No bookings found.
            </div>
          ) : (
            bookings.map((b) => (
              <div
                key={b._id}
                className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#D5A64A]">{b.reference}</span>
                  <span
                    className={`inline-block rounded-sm border px-2.5 py-0.5 text-[11px] font-medium ${
                      BADGE_STYLE[b.status] || BADGE_STYLE.Pending
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-[#F4F4F0]">{b.customerName}</p>
                  <p className="text-xs text-[#A7ADB7]">{b.phone}</p>
                </div>
                <div className="border-t border-[#F4F4F0]/10 pt-2.5 text-xs text-[#A7ADB7] space-y-1">
                  <p className="text-[#F4F4F0]">{b.vehicle?.name || 'Vehicle'}</p>
                  <p>
                    {new Date(b.startDate).toISOString().slice(0, 10)} →{' '}
                    {new Date(b.endDate).toISOString().slice(0, 10)}
                  </p>
                  <p>
                    {b.rentalDuration} · {b.driverPreference}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openBooking(b)}
                  className="btn-secondary w-full py-2"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Inspect &amp; Update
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
                <th className="p-4">Reference</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Vehicle</th>
                <th className="p-4">Dates</th>
                <th className="p-4">Duration</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F4F0]/10">
              {loading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-[#A7ADB7]">
                    Loading bookings...
                  </td>
                </tr>
              ) : bookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-[#A7ADB7]">
                    No bookings found.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-[#10151D]/40">
                    <td className="p-4 font-mono text-xs text-[#D5A64A]">{b.reference}</td>
                    <td className="p-4">
                      <p className="font-medium text-[#F4F4F0]">{b.customerName}</p>
                      <p className="text-xs text-[#A7ADB7]">{b.phone}</p>
                    </td>
                    <td className="p-4 text-xs text-[#F4F4F0]">{b.vehicle?.name || 'Vehicle'}</td>
                    <td className="p-4 text-xs text-[#A7ADB7]">
                      {new Date(b.startDate).toISOString().slice(0, 10)} →{' '}
                      {new Date(b.endDate).toISOString().slice(0, 10)}
                    </td>
                    <td className="p-4 text-xs text-[#A7ADB7]">
                      {b.rentalDuration} · {b.driverPreference}
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-block rounded-sm border px-2.5 py-0.5 text-[11px] font-medium ${
                          BADGE_STYLE[b.status] || BADGE_STYLE.Pending
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        type="button"
                        onClick={() => openBooking(b)}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#F4F4F0]/15 px-3 py-1.5 text-xs text-[#F4F4F0] hover:border-[#D5A64A] hover:text-[#D5A64A]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Detail Modal */}
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[#F4F4F0]/15 bg-[#191F29] p-6 sm:p-8">
              <div className="flex items-start justify-between border-b border-[#F4F4F0]/10 pb-4">
                <div>
                  <span className="font-mono text-xs text-[#D5A64A]">{selected.reference}</span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#F4F4F0]">
                    {selected.customerName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-[#A7ADB7] hover:text-[#F4F4F0]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {actionError && (
                <div className="mt-4 flex items-start gap-2 rounded-sm border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-rose-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{actionError}</span>
                </div>
              )}

              <div className="mt-5 grid gap-4 rounded-sm border border-[#F4F4F0]/10 bg-[#10151D] p-5 text-sm sm:grid-cols-2">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#A7ADB7]">
                    Vehicle
                  </span>
                  <p className="mt-1 text-[#F4F4F0]">{selected.vehicle?.name}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#A7ADB7]">
                    Status
                  </span>
                  <p className="mt-1 font-semibold text-[#D5A64A]">{selected.status}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#A7ADB7]">
                    Contact Email / Phone
                  </span>
                  <p className="mt-1 text-[#F4F4F0]">{selected.email}</p>
                  <p className="text-xs text-[#A7ADB7]">{selected.phone}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#A7ADB7]">
                    Schedule
                  </span>
                  <p className="mt-1 text-[#F4F4F0]">
                    {new Date(selected.startDate).toISOString().slice(0, 10)} to{' '}
                    {new Date(selected.endDate).toISOString().slice(0, 10)}
                  </p>
                  <p className="text-xs text-[#A7ADB7]">
                    {selected.rentalDuration} · {selected.driverPreference}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#A7ADB7]">
                    Pickup Location
                  </span>
                  <p className="mt-1 text-[#F4F4F0]">{selected.pickupLocation}</p>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#A7ADB7]">
                    Additional Requirements
                  </span>
                  <p className="mt-1 text-[#A7ADB7]">
                    {selected.additionalRequirements || 'None specified'}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                  Admin Internal Notes
                </label>
                <textarea
                  rows={2}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Optional verification notes..."
                  className="input-dark"
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#F4F4F0]/10 pt-5">
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() => changeStatus(selected._id, 'Confirmed')}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-emerald-600 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-emerald-500 disabled:opacity-50"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Confirm Booking
                </button>
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() => changeStatus(selected._id, 'Completed')}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-sky-600 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-sky-500 disabled:opacity-50"
                >
                  <Flag className="h-3.5 w-3.5" />
                  Mark Completed
                </button>
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() => changeStatus(selected._id, 'Rejected')}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-rose-500/40 bg-rose-500/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-rose-200 hover:bg-rose-500/25 disabled:opacity-50"
                >
                  <Ban className="h-3.5 w-3.5" />
                  Reject
                </button>
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() => changeStatus(selected._id, 'Cancelled')}
                  className="btn-secondary py-2.5 px-4"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default AdminBookingsPage;
