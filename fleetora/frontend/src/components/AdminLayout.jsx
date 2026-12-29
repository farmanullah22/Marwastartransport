import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Truck,
  Images,
  CalendarCheck,
  Users,
  MessageSquare,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';

const ADMIN_NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/vehicles', label: 'Manage Vehicles', icon: Truck },
  { to: '/admin/gallery', label: 'Manage Gallery', icon: Images },
  { to: '/admin/bookings', label: 'Manage Bookings', icon: CalendarCheck },
  { to: '/admin/customers', label: 'Manage Customers', icon: Users },
  { to: '/admin/enquiries', label: 'Manage Enquiries', icon: MessageSquare },
  { to: '/admin/settings', label: 'Website Settings', icon: Settings },
];

export function AdminLayout() {
  const { user, logout } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleLogout() {
    logout();
    navigate('/admin/login');
  }

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-[#0D1117] text-[#F4F4F0]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#F4F4F0]/10 bg-[#10151D] transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-[#F4F4F0]/10 px-5">
          <Link to="/admin">
            <BrandLogo businessName={settings.businessName} logoUrl={settings.logo} size="sm" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="text-[#A7ADB7] lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-4" aria-label="Admin navigation">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-sm px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-l-2 border-[#D5A64A] bg-[#191F29] text-[#D5A64A]'
                      : 'text-[#A7ADB7] hover:bg-[#191F29]/60 hover:text-[#F4F4F0]'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-[#F4F4F0]/10 p-4">
          <Link
            to="/"
            className="mb-2 flex items-center justify-between rounded-sm border border-[#F4F4F0]/10 px-3.5 py-2 text-xs text-[#A7ADB7] hover:border-[#D5A64A]/40 hover:text-[#F4F4F0]"
          >
            <span>View Public Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-sm px-3.5 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/10"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-[#F4F4F0]/10 bg-[#10151D] px-4 sm:h-20 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#F4F4F0]/15 text-[#F4F4F0] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <span className="block truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
                Fleet Operations Console
              </span>
              <h1 className="truncate font-display text-sm font-semibold text-[#F4F4F0] sm:text-base">
                {settings.businessName} Administration
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-[#F4F4F0]">{user?.name}</p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#A7ADB7]">{user?.role}</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#D5A64A]/40 bg-[#191F29] font-display text-sm font-bold text-[#D5A64A]">
              {(user?.name || 'A').charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="min-w-0 flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
