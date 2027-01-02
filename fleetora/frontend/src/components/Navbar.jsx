import React, { useEffect, useState, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  MessageCircle,
  ArrowUpRight,
  ChevronDown,
  Phone,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useSettings } from '../context/SettingsContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SERVICES_DATA } from '../data/servicesData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { settings } = useSettings();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.businessName}, I would like to enquire about commercial vehicle and refrigerated truck rentals in Abu Dhabi.`
  );
  const phoneHref = `tel:${String(settings.contactNumber || '+971501279944').replace(/\s+/g, '')}`;

  const isServiceActive =
    location.pathname === '/services' ||
    location.pathname === '/truck-rental-abu-dhabi' ||
    SERVICES_DATA.some((s) => location.pathname === `/${s.slug}`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#F4F4F0]/10 bg-[#10151D]/95 backdrop-blur-md shadow-lg'
          : 'bg-gradient-to-b from-[#10151D]/90 via-[#10151D]/55 to-transparent'
      }`}
    >
      <div className="container-fleet flex h-[68px] items-center justify-between gap-3 sm:h-20 sm:gap-4">
        <Link to="/" aria-label={`${settings.businessName} Home`} className="min-w-0 shrink">
          <BrandLogo businessName={settings.businessName} logoUrl={settings.logo} size="md" />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `relative text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                isActive ? 'text-[#D5A64A]' : 'text-[#F4F4F0]/85 hover:text-[#F4F4F0]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                Home
                {isActive && <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#D5A64A]" />}
              </>
            )}
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `relative text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                isActive ? 'text-[#D5A64A]' : 'text-[#F4F4F0]/85 hover:text-[#F4F4F0]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                About Us
                {isActive && <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#D5A64A]" />}
              </>
            )}
          </NavLink>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/services"
                className={`relative text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                  isServiceActive ? 'text-[#D5A64A]' : 'text-[#F4F4F0]/85 hover:text-[#F4F4F0]'
                }`}
              >
                Services
                {isServiceActive && (
                  <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#D5A64A]" />
                )}
              </Link>
              <button
                type="button"
                aria-label="Toggle services menu"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`p-1 transition-colors ${
                  isServiceActive ? 'text-[#D5A64A]' : 'text-[#F4F4F0]/80 hover:text-[#D5A64A]'
                }`}
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-3">
                <div className="w-[340px] rounded-sm border border-[#F4F4F0]/15 bg-[#10151D] p-3 shadow-panel">
                  <div className="mb-2 flex items-center justify-between border-b border-[#F4F4F0]/10 px-2.5 pb-2">
                    <Link
                      to="/services"
                      className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D5A64A] hover:underline"
                    >
                      All Abu Dhabi Services
                    </Link>
                    <Link
                      to="/fleet"
                      className="text-[11px] uppercase tracking-[0.14em] text-[#A7ADB7] hover:text-[#F4F4F0]"
                    >
                      Our Fleet
                    </Link>
                  </div>
                  <ul className="space-y-0.5">
                    {SERVICES_DATA.map((srv) => (
                      <li key={srv.slug}>
                        <NavLink
                          to={`/${srv.slug}`}
                          className={({ isActive }) =>
                            `block rounded-sm px-2.5 py-2 text-xs transition-colors ${
                              isActive
                                ? 'bg-[#191F29] font-semibold text-[#D5A64A]'
                                : 'text-[#F4F4F0]/85 hover:bg-[#191F29] hover:text-[#D5A64A]'
                            }`
                          }
                        >
                          {srv.navLabel}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2 border-t border-[#F4F4F0]/10 pt-2">
                    <Link
                      to="/truck-rental-abu-dhabi"
                      className="block rounded-sm px-2.5 py-2 text-xs font-medium text-[#D5A64A] hover:bg-[#191F29]"
                    >
                      Truck Rental Abu Dhabi →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <NavLink
            to="/blog"
            className={({ isActive }) =>
              `relative text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                isActive ? 'text-[#D5A64A]' : 'text-[#F4F4F0]/85 hover:text-[#F4F4F0]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                Blog
                {isActive && <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#D5A64A]" />}
              </>
            )}
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `relative text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                isActive ? 'text-[#D5A64A]' : 'text-[#F4F4F0]/85 hover:text-[#F4F4F0]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                Contact Us
                {isActive && <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#D5A64A]" />}
              </>
            )}
          </NavLink>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F4F4F0]/15 bg-[#191F29]/70 text-[#F4F4F0] transition-colors hover:border-[#D5A64A] hover:text-[#D5A64A]"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <Link to="/request-quote" className="btn-primary py-2.5 px-5">
            Request a Quote
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#F4F4F0]/15 bg-[#191F29]/80 text-[#F4F4F0] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#F4F4F0]/10 bg-[#10151D] px-4 py-5 sm:px-5 sm:py-6 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-sm px-3 py-3 text-xs font-semibold uppercase tracking-[0.16em] ${
                  isActive ? 'bg-[#191F29] text-[#D5A64A]' : 'text-[#F4F4F0]/90 hover:bg-[#191F29]/60'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `rounded-sm px-3 py-3 text-xs font-semibold uppercase tracking-[0.16em] ${
                  isActive ? 'bg-[#191F29] text-[#D5A64A]' : 'text-[#F4F4F0]/90 hover:bg-[#191F29]/60'
                }`
              }
            >
              About Us
            </NavLink>

            {/* Mobile Services Accordion */}
            <div>
              <div className="flex items-center justify-between rounded-sm px-3 py-2">
                <Link
                  to="/services"
                  className={`py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
                    isServiceActive ? 'text-[#D5A64A]' : 'text-[#F4F4F0]/90'
                  }`}
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((p) => !p)}
                  aria-expanded={mobileServicesOpen}
                  aria-label="Expand Services submenu"
                  className="rounded-sm border border-[#F4F4F0]/15 p-2 text-[#D5A64A]"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
              {mobileServicesOpen && (
                <div className="ml-3 space-y-1 border-l border-[#D5A64A]/30 pl-3 pb-2">
                  <Link
                    to="/services"
                    className="block py-2 text-xs font-medium text-[#D5A64A]"
                  >
                    All Services Overview
                  </Link>
                  {SERVICES_DATA.map((srv) => (
                    <NavLink
                      key={srv.slug}
                      to={`/${srv.slug}`}
                      className={({ isActive }) =>
                        `block py-2 text-xs ${
                          isActive ? 'font-semibold text-[#D5A64A]' : 'text-[#A7ADB7]'
                        }`
                      }
                    >
                      {srv.navLabel}
                    </NavLink>
                  ))}
                  <Link
                    to="/truck-rental-abu-dhabi"
                    className="block py-2 text-xs font-medium text-[#F4F4F0]"
                  >
                    Truck Rental Abu Dhabi
                  </Link>
                </div>
              )}
            </div>

            <NavLink
              to="/fleet"
              className={({ isActive }) =>
                `rounded-sm px-3 py-3 text-xs font-semibold uppercase tracking-[0.16em] ${
                  isActive ? 'bg-[#191F29] text-[#D5A64A]' : 'text-[#F4F4F0]/90 hover:bg-[#191F29]/60'
                }`
              }
            >
              Our Fleet
            </NavLink>
            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                `rounded-sm px-3 py-3 text-xs font-semibold uppercase tracking-[0.16em] ${
                  isActive ? 'bg-[#191F29] text-[#D5A64A]' : 'text-[#F4F4F0]/90 hover:bg-[#191F29]/60'
                }`
              }
            >
              Gallery
            </NavLink>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                `rounded-sm px-3 py-3 text-xs font-semibold uppercase tracking-[0.16em] ${
                  isActive ? 'bg-[#191F29] text-[#D5A64A]' : 'text-[#F4F4F0]/90 hover:bg-[#191F29]/60'
                }`
              }
            >
              Blog
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `rounded-sm px-3 py-3 text-xs font-semibold uppercase tracking-[0.16em] ${
                  isActive ? 'bg-[#191F29] text-[#D5A64A]' : 'text-[#F4F4F0]/90 hover:bg-[#191F29]/60'
                }`
              }
            >
              Contact Us
            </NavLink>
          </nav>

          <div className="mt-5 flex flex-col gap-3 border-t border-[#F4F4F0]/10 pt-5">
            <Link to="/request-quote" className="btn-primary w-full">
              Request a Quote
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full"
            >
              <MessageCircle className="h-4 w-4 text-[#D5A64A]" />
              WhatsApp Us
            </a>
            <a href={phoneHref} className="btn-secondary w-full">
              <Phone className="h-4 w-4 text-[#D5A64A]" />
              Call {settings.contactNumber}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
