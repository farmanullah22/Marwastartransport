export function sanitizeWhatsAppNumber(rawNumber) {
  const digits = String(rawNumber || '').replace(/[^\d]/g, '');
  return digits || '971501279944';
}

export function buildWhatsAppUrl(whatsappNumber, message) {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  const text = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${text}`;
}

export function buildRentalWhatsAppMessage({
  vehicleName = 'Isuzu Refrigerated Box Truck',
  rentalDuration = 'Monthly',
  pickupDate = '[Preferred Date]',
  driverPreference = 'Without Driver',
  reference = '',
}) {
  const lines = [
    `Hello, I am interested in renting the ${vehicleName}.`,
    '',
    `Rental Duration: ${rentalDuration}`,
    `Pickup Date: ${pickupDate}`,
    `Driver Preference: ${driverPreference}`,
  ];

  if (reference) {
    lines.push(`Enquiry Reference: ${reference}`);
  }

  lines.push('', 'Please share the rental price and availability.');
  return lines.join('\n');
}
