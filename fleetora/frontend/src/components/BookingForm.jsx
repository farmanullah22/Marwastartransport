import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, AlertCircle, Calendar, Loader2 } from 'lucide-react';
import api from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { buildRentalWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const DURATION_OPTIONS = ['Daily', 'Weekly', 'Monthly', 'Long-Term'];
const DRIVER_OPTIONS = ['Without Driver', 'With Driver'];
const ABU_DHABI_LOCATIONS = [
  'Abu Dhabi — Mussafah Industrial Area',
  'Abu Dhabi — ICAD I / II / III',
  'Abu Dhabi — Mina Zayed / Port Area',
  'Abu Dhabi — Al Mafraq Industrial Area',
  'Abu Dhabi — KIZAD',
  'Abu Dhabi City',
];

export function BookingForm({ preselectedVehicleId = '', compact = false }) {
  const { settings } = useSettings();
  const [vehicles, setVehicles] = useState([]);
  const [loadingVehicles, setLoadingVehicles] = useState(true);

  const [form, setForm] = useState({
    customerName: '',
    email: '',
    phone: '+971 ',
    companyName: '',
    vehicle: preselectedVehicleId,
    startDate: '',
    rentalDuration: 'Monthly',
    driverPreference: 'Without Driver',
    pickupLocation: 'Abu Dhabi — Mussafah Industrial Area',
    additionalRequirements: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submittedBooking, setSubmittedBooking] = useState(null);

  useEffect(() => {
    let mounted = true;
    api
      .get('/vehicles')
      .then((res) => {
        if (!mounted) return;
        const list = res.data?.vehicles || [];
        setVehicles(list);
        setForm((prev) => ({
          ...prev,
          vehicle: prev.vehicle || preselectedVehicleId || list[0]?._id || '',
        }));
      })
      .catch(() => {
        if (mounted) setVehicles([]);
      })
      .finally(() => {
        if (mounted) setLoadingVehicles(false);
      });

    return () => {
      mounted = false;
    };
  }, [preselectedVehicleId]);

  useEffect(() => {
    if (preselectedVehicleId) {
      setForm((prev) => ({ ...prev, vehicle: preselectedVehicleId }));
    }
  }, [preselectedVehicleId]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) setServerError('');
  }

  function validate() {
    const nextErrors = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const cleanPhone = form.phone.replace(/\s+/g, '');
    if (!/^\+?[0-9-]{8,18}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid UAE phone number (e.g. +971 50 123 4567).';
    }
    if (!form.vehicle) {
      nextErrors.vehicle = 'Please select a commercial vehicle.';
    }
    if (!form.startDate) {
      nextErrors.startDate = 'Please select a rental start date.';
    }
    if (!form.pickupLocation.trim()) {
      nextErrors.pickupLocation = 'Please specify a UAE pickup location.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const { data } = await api.post('/bookings', {
        ...form,
        phone: form.phone.trim(),
      });
      setSubmittedBooking(data.booking);
    } catch (err) {
      setServerError(
        err.response?.data?.message || 'Unable to submit rental enquiry. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  const selectedVehicleObj = vehicles.find((v) => v._id === form.vehicle);
  const minDate = new Date().toISOString().split('T')[0];

  if (submittedBooking) {
    const vehicleName =
      submittedBooking.vehicle?.name || selectedVehicleObj?.name || 'Commercial Truck';
    const whatsappMessage = buildRentalWhatsAppMessage({
      vehicleName,
      rentalDuration: submittedBooking.rentalDuration,
      pickupDate: new Date(submittedBooking.startDate).toISOString().slice(0, 10),
      driverPreference: submittedBooking.driverPreference,
      reference: submittedBooking.reference,
    });
    const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, whatsappMessage);

    return (
      <div className="rounded-sm border border-[#D5A64A]/40 bg-[#191F29] p-7 sm:p-9">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-emerald-500/15 text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D5A64A]">
              Enquiry Submitted · Pending Review
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#F4F4F0]">
              Thank You, {submittedBooking.customerName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A7ADB7]">
              Your rental request has been logged and is awaiting confirmation by our fleet
              operations team. Note that submissions are reviewed for vehicle availability before
              booking confirmation.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 rounded-sm border border-[#F4F4F0]/10 bg-[#10151D] p-5 sm:grid-cols-2">
          <div>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#A7ADB7]">
              Enquiry Reference
            </span>
            <p className="mt-1 font-mono text-base font-semibold text-[#D5A64A]">
              {submittedBooking.reference}
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#A7ADB7]">Status</span>
            <p className="mt-1 text-sm font-medium text-amber-300">{submittedBooking.status}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#A7ADB7]">Vehicle</span>
            <p className="mt-1 text-sm text-[#F4F4F0]">{vehicleName}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#A7ADB7]">
              Rental Terms
            </span>
            <p className="mt-1 text-sm text-[#F4F4F0]">
              {submittedBooking.rentalDuration} · {submittedBooking.driverPreference}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex-1"
          >
            <MessageCircle className="h-4 w-4" />
            Follow Up on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedBooking(null);
              setForm((prev) => ({ ...prev, additionalRequirements: '' }));
            }}
            className="btn-secondary"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-sm border border-[#F4F4F0]/10 bg-[#191F29] ${
        compact ? 'p-4 sm:p-6' : 'p-4 sm:p-8 lg:p-10'
      }`}
    >
      {serverError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-sm border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="customerName" className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
            Full Name *
          </label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            value={form.customerName}
            onChange={handleChange}
            placeholder="e.g. Ahmed Al Mansoori"
            className="input-dark"
          />
          {errors.customerName && <p className="mt-1.5 text-xs text-rose-400">{errors.customerName}</p>}
        </div>

        <div>
          <label htmlFor="companyName" className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
            Company Name (Optional)
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={form.companyName}
            onChange={handleChange}
            placeholder="Business or Trade Name"
            className="input-dark"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="name@company.ae"
            className="input-dark"
          />
          {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
            Phone / WhatsApp (UAE +971) *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+971 50 000 0000"
            className="input-dark"
          />
          {errors.phone && <p className="mt-1.5 text-xs text-rose-400">{errors.phone}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="vehicle" className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
            Selected Vehicle *
          </label>
          <select
            id="vehicle"
            name="vehicle"
            value={form.vehicle}
            onChange={handleChange}
            disabled={loadingVehicles}
            className="input-dark"
          >
            <option value="">
              {loadingVehicles ? 'Loading commercial fleet...' : 'Select a vehicle'}
            </option>
            {vehicles.map((v) => (
              <option key={v._id} value={v._id}>
                {v.name} ({v.availability})
              </option>
            ))}
          </select>
          {errors.vehicle && <p className="mt-1.5 text-xs text-rose-400">{errors.vehicle}</p>}
        </div>

        <div>
          <label htmlFor="startDate" className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
            Rental Start Date *
          </label>
          <div className="relative">
            <input
              id="startDate"
              name="startDate"
              type="date"
              min={minDate}
              value={form.startDate}
              onChange={handleChange}
              className="input-dark"
            />
          </div>
          {errors.startDate && <p className="mt-1.5 text-xs text-rose-400">{errors.startDate}</p>}
        </div>

        <div>
          <label htmlFor="rentalDuration" className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
            Rental Duration *
          </label>
          <select
            id="rentalDuration"
            name="rentalDuration"
            value={form.rentalDuration}
            onChange={handleChange}
            className="input-dark"
          >
            {DURATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="driverPreference" className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
            Driver Preference *
          </label>
          <select
            id="driverPreference"
            name="driverPreference"
            value={form.driverPreference}
            onChange={handleChange}
            className="input-dark"
          >
            {DRIVER_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="pickupLocation" className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]">
            Pickup Location (Abu Dhabi) *
          </label>
          <input
            id="pickupLocation"
            name="pickupLocation"
            list="abudhabi-pickup-locations"
            value={form.pickupLocation}
            onChange={handleChange}
            placeholder="Select or type Abu Dhabi location"
            className="input-dark"
          />
          <datalist id="abudhabi-pickup-locations">
            {ABU_DHABI_LOCATIONS.map((loc) => (
              <option key={loc} value={loc} />
            ))}
          </datalist>
          {errors.pickupLocation && <p className="mt-1.5 text-xs text-rose-400">{errors.pickupLocation}</p>}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="additionalRequirements"
            className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#A7ADB7]"
          >
            Additional Requirements
          </label>
          <textarea
            id="additionalRequirements"
            name="additionalRequirements"
            rows={compact ? 3 : 4}
            value={form.additionalRequirements}
            onChange={handleChange}
            placeholder="Share target cargo temperature, delivery corridor, or contract duration notes..."
            className="input-dark resize-y"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-[#A7ADB7]">
          <Calendar className="h-3.5 w-3.5 text-[#D5A64A]" />
          Requests are subject to schedule verification before confirmation.
        </p>
        <button type="submit" disabled={submitting} className="btn-primary min-w-[210px]">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            'Submit Rental Request'
          )}
        </button>
      </div>
    </form>
  );
}

export default BookingForm;
