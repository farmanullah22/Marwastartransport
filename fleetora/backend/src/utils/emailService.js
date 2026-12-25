import nodemailer from 'nodemailer';

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

export async function sendBookingNotificationEmail(booking, vehicleName) {
  const transporter = createTransporter();
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!transporter || !adminEmail) {
    return { sent: false, reason: 'SMTP or ADMIN_EMAIL not configured' };
  }

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.SMTP_USER,
      to: adminEmail,
      subject: `[Marwa Star Transport] New Rental Enquiry ${booking.reference} — ${vehicleName}`,
      html: `
        <div style="font-family: Arial, sans-serif; background:#10151D; color:#F4F4F0; padding:24px; border-radius:6px;">
          <h2 style="color:#D5A64A; margin-top:0;">New Rental Enquiry Received</h2>
          <p><strong>Reference:</strong> ${booking.reference}</p>
          <p><strong>Vehicle:</strong> ${vehicleName}</p>
          <p><strong>Customer:</strong> ${booking.customerName}</p>
          <p><strong>Email:</strong> ${booking.email}</p>
          <p><strong>Phone:</strong> ${booking.phone}</p>
          <p><strong>Duration:</strong> ${booking.rentalDuration} (${booking.driverPreference})</p>
          <p><strong>Start Date:</strong> ${new Date(booking.startDate).toISOString().slice(0, 10)}</p>
          <p><strong>End Date:</strong> ${new Date(booking.endDate).toISOString().slice(0, 10)}</p>
          <p><strong>Pickup Location:</strong> ${booking.pickupLocation}</p>
          <p><strong>Additional Requirements:</strong> ${booking.additionalRequirements || 'None'}</p>
          <p style="color:#A7ADB7; font-size:12px;">Status: Pending admin confirmation.</p>
        </div>
      `,
    });
    return { sent: true };
  } catch (error) {
    console.error('[Email] Failed to send booking notification:', error.message);
    return { sent: false, reason: error.message };
  }
}

export async function sendEnquiryNotificationEmail(enquiry) {
  const transporter = createTransporter();
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!transporter || !adminEmail) {
    return { sent: false, reason: 'SMTP or ADMIN_EMAIL not configured' };
  }

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.SMTP_USER,
      to: adminEmail,
      subject: `[Marwa Star Transport] New Contact Enquiry ${enquiry.reference} — ${enquiry.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; background:#10151D; color:#F4F4F0; padding:24px; border-radius:6px;">
          <h2 style="color:#D5A64A; margin-top:0;">New General Enquiry</h2>
          <p><strong>Reference:</strong> ${enquiry.reference}</p>
          <p><strong>Name:</strong> ${enquiry.name}</p>
          <p><strong>Company:</strong> ${enquiry.companyName || 'N/A'}</p>
          <p><strong>Email:</strong> ${enquiry.email}</p>
          <p><strong>Phone:</strong> ${enquiry.phone}</p>
          <p><strong>Preferred Contact:</strong> ${enquiry.preferredContact}</p>
          <p><strong>Message:</strong> ${enquiry.message}</p>
        </div>
      `,
    });
    return { sent: true };
  } catch (error) {
    console.error('[Email] Failed to send enquiry notification:', error.message);
    return { sent: false, reason: error.message };
  }
}
