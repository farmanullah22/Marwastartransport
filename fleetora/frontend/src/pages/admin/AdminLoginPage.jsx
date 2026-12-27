import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Lock, AlertCircle, Loader2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import BrandLogo from '../../components/BrandLogo';
import SEO from '../../components/SEO';

export function AdminLoginPage() {
  const { isAuthenticated, login } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Check your credentials.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <SEO title="Admin Login" noIndex />
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#10151D] px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 flex justify-center">
            <BrandLogo businessName={settings.businessName} logoUrl={settings.logo} showSub size="lg" />
          </div>

          <div className="rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] p-7 shadow-panel sm:p-9">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
              <Lock className="h-3.5 w-3.5" />
              Restricted Access
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold text-[#F4F4F0]">
              Operations Admin Login
            </h1>
            <p className="mt-1.5 text-xs text-[#A7ADB7]">
              Sign in with your authorized administrator credentials.
            </p>

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-sm border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label htmlFor="admin-email" className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                  Email Address
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@fleetora.ae"
                  className="input-dark"
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="input-dark"
                />
              </div>

              <button type="submit" disabled={submitting} className="btn-primary w-full">
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Signing In...
                  </>
                ) : (
                  'Sign In to Dashboard'
                )}
              </button>
            </form>
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#A7ADB7] hover:text-[#D5A64A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Public Website
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminLoginPage;
