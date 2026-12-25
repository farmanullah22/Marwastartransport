import Enquiry from '../models/Enquiry.js';
import Customer from '../models/Customer.js';
import { generateReference } from '../utils/generateReference.js';
import { sendEnquiryNotificationEmail } from '../utils/emailService.js';

export async function createEnquiry(req, res, next) {
  try {
    const { name, email, phone, companyName, subject, message, preferredContact } = req.body;

    await Customer.findOneAndUpdate(
      { email: email.toLowerCase().trim() },
      {
        $set: {
          name: name.trim(),
          phone: phone.trim(),
          ...(companyName ? { companyName: companyName.trim() } : {}),
        },
      },
      { upsert: true, new: true, runValidators: true }
    );

    const enquiry = await Enquiry.create({
      reference: generateReference('ENQ'),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      companyName: companyName?.trim() || '',
      subject: subject?.trim() || 'General Fleet Enquiry',
      message: message.trim(),
      preferredContact: preferredContact || 'WhatsApp',
    });

    const emailStatus = await sendEnquiryNotificationEmail(enquiry);

    res.status(201).json({
      message: 'Enquiry received. Our team will respond shortly.',
      enquiry,
      emailNotified: emailStatus.sent,
    });
  } catch (error) {
    next(error);
  }
}

export async function getEnquiries(req, res, next) {
  try {
    const { status, search } = req.query;
    const filter = {};
    if (status && status !== 'all') {
      filter.status = status;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { reference: regex },
        { name: regex },
        { email: regex },
        { phone: regex },
        { subject: regex },
      ];
    }

    const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ enquiries, count: enquiries.length });
  } catch (error) {
    next(error);
  }
}

export async function getEnquiryById(req, res, next) {
  try {
    const enquiry = await Enquiry.findById(req.params.id).lean();
    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }
    res.json({ enquiry });
  } catch (error) {
    next(error);
  }
}

export async function updateEnquiryStatus(req, res, next) {
  try {
    const { status, adminNotes } = req.body;
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      {
        status,
        ...(typeof adminNotes === 'string' ? { adminNotes: adminNotes.trim() } : {}),
      },
      { new: true, runValidators: true }
    );

    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }

    res.json({ message: `Enquiry updated to ${status}`, enquiry });
  } catch (error) {
    next(error);
  }
}
