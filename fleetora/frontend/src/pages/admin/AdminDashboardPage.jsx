import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Truck,
  CheckCircle2,
  Clock,
  CalendarCheck,
  Award,
  Users,
  MessageSquare,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import api from '../../services/api';
import SEO from '../../components/SEO';

const STATUS_BADGE = {
  Pending: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Confirmed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Rejected: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  Completed: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  Cancelled: 'bg-[#A7ADB7]/15 text-[#A7ADB7] border-[#A7ADB7]/30',
};

export function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/dashboard/stats')
      .then((res) => setData(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load dashboard metrics.'))
      .finally(() => setLoading(false));
  }, []);

  const stats = data?.stats || {};
  const breakdown = data?.statusBreakdown || [];
  const recentBookings = data?.recentBookings || [];

  const cards = [
    { label: 'Total Vehicles', value: stats.totalVehicles ?? 0, icon: Truck, link: '/admin/vehicles' },
    {
      label: 'Available Vehicles',
      value: stats.availableVehicles ?? 0,
      icon: CheckCircle2,
      link: '/admin/vehicles',
    },
    {
      label: 'Pending Enquiries',
      value: stats.pendingEnquiries ?? 0,
      icon: Clock,
      link: '/admin/bookings',
    },
    {
      label: 'Confirmed Bookings',
      value: stats.confirmedBookings ?? 0,
      icon: CalendarCheck,
      link: '/admin/bookings',
    },
    {
      label: 'Completed Rentals',
      value: stats.completedRentals ?? 0,
      icon: Award,
      link: '/admin/bookings',
    },
    {
      label: 'Total Customers',
      value: stats.totalCustomers ?? 0,
      icon: Users,
      link: '/admin/customers',
    },
  ];

  const maxCount = Math.max(1, ...breakdown.map((b) => b.count));

  return (
    <>
      <SEO title="Admin Dashboard" noIndex />
      <div className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#F4F4F0]">Fleet Overview</h2>
            <p className="mt-1 text-sm text-[#A7ADB7]">
              Live summary of vehicles, pending rental requests, and confirmed schedules.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/admin/enquiries" className="btn-secondary py-2.5 px-4">
              <MessageSquare className="h-4 w-4 text-[#D5A64A]" />
              New Contact Enquiries ({stats.newContactEnquiries ?? 0})
            </Link>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-sm border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-sm bg-[#191F29]" />
            ))}
          </div>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {cards.map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.label}
                    to={card.link}
                    className="group flex items-center justify-between rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 transition-colors hover:border-[#D5A64A]/45"
                  >
                    <div>
                      <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#A7ADB7]">
                        {card.label}
                      </span>
                      <p className="mt-2 font-display text-3xl font-bold text-[#F4F4F0]">
                        {card.value}
                      </p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#D5A64A]/25 bg-[#10151D] text-[#D5A64A] transition-colors group-hover:bg-[#D5A64A] group-hover:text-[#10151D]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              {/* Booking Status Distribution Chart */}
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-6 lg:col-span-4">
                <h3 className="font-display text-base font-semibold text-[#F4F4F0]">
                  Booking Pipeline
                </h3>
                <p className="mt-1 text-xs text-[#A7ADB7]">Breakdown by current booking status</p>
                <div className="mt-6 space-y-4">
                  {breakdown.length === 0 ? (
                    <p className="text-sm text-[#A7ADB7]">No bookings recorded yet.</p>
                  ) : (
                    breakdown.map((item) => (
                      <div key={item.status}>
                        <div className="mb-1.5 flex justify-between text-xs">
                          <span className="text-[#F4F4F0]">{item.status}</span>
                          <span className="font-mono text-[#D5A64A]">{item.count}</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-sm bg-[#10151D]">
                          <div
                            className="h-full bg-[#D5A64A] transition-all duration-500"
                            style={{ width: `${Math.round((item.count / maxCount) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Recent Bookings */}
              <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-5 sm:p-6 lg:col-span-8">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-[#F4F4F0]">
                    Recent Rental Enquiries
                  </h3>
                  <Link
                    to="/admin/bookings"
                    className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D5A64A] hover:underline"
                  >
                    Manage All
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {/* Mobile cards */}
                <div className="mt-4 space-y-3 md:hidden">
                  {recentBookings.length === 0 ? (
                    <p className="py-6 text-center text-sm text-[#A7ADB7]">
                      No rental enquiries submitted yet.
                    </p>
                  ) : (
                    recentBookings.map((b) => (
                      <div
                        key={b._id}
                        className="rounded-sm border border-[#F4F4F0]/10 bg-[#10151D] p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#D5A64A]">{b.reference}</span>
                          <span
                            className={`inline-block rounded-sm border px-2 py-0.5 text-[11px] font-medium ${
                              STATUS_BADGE[b.status] || STATUS_BADGE.Pending
                            }`}
                          >
                            {b.status}
                          </span>
                        </div>
                        <p className="mt-2 font-medium text-[#F4F4F0]">{b.customerName}</p>
                        <p className="mt-0.5 text-xs text-[#A7ADB7]">
                          {b.vehicle?.name || 'Vehicle'} ·{' '}
                          {new Date(b.startDate).toISOString().slice(0, 10)}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                {/* Desktop table */}
                <div className="mt-5 hidden overflow-x-auto md:block">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#F4F4F0]/10 text-[11px] uppercase tracking-[0.14em] text-[#A7ADB7]">
                        <th className="pb-3 pr-4">Reference</th>
                        <th className="pb-3 pr-4">Customer</th>
                        <th className="pb-3 pr-4">Vehicle</th>
                        <th className="pb-3 pr-4">Start</th>
                        <th className="pb-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F4F4F0]/10">
                      {recentBookings.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-[#A7ADB7]">
                            No rental enquiries submitted yet.
                          </td>
                        </tr>
                      ) : (
                        recentBookings.map((b) => (
                          <tr key={b._id} className="hover:bg-[#10151D]/40">
                            <td className="py-3.5 pr-4 font-mono text-xs text-[#D5A64A]">
                              {b.reference}
                            </td>
                            <td className="py-3.5 pr-4 text-[#F4F4F0]">{b.customerName}</td>
                            <td className="py-3.5 pr-4 text-[#A7ADB7]">
                              {b.vehicle?.name || 'Vehicle'}
                            </td>
                            <td className="py-3.5 pr-4 text-xs text-[#A7ADB7]">
                              {new Date(b.startDate).toISOString().slice(0, 10)}
                            </td>
                            <td className="py-3.5">
                              <span
                                className={`inline-block rounded-sm border px-2 py-0.5 text-[11px] font-medium ${
                                  STATUS_BADGE[b.status] || STATUS_BADGE.Pending
                                }`}
                              >
                                {b.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default AdminDashboardPage;
