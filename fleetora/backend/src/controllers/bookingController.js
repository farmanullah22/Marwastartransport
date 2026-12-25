import Booking from '../models/Booking.js';
import Customer from '../models/Customer.js';
import Vehicle from '../models/Vehicle.js';
import { generateReference } from '../utils/generateReference.js';
import { computeBookingDates, findOverlappingConfirmedBooking } from '../utils/bookingDates.js';
import { sendBookingNotificationEmail } from '../utils/emailService.js';

export async function createBooking(req, res, next) {
  try {
    const {
      customerName,
      email,
      phone,
      companyName,
      vehicle: vehicleId,
      startDate: startDateRaw,
      endDate: endDateRaw,
      rentalDuration,
      driverPreference,
      pickupLocation,
      additionalRequirements,
    } = req.body;

    const vehicle = await Vehicle.findOne({ _id: vehicleId, active: true });
    if (!vehicle) {
      return res.status(404).json({ message: 'Selected vehicle was not found' });
    }

    if (vehicle.availability === 'Maintenance' || vehicle.availability === 'Unavailable') {
      return res.status(409).json({
        message: `This vehicle is currently marked as ${vehicle.availability}. Please contact our team for alternatives.`,
      });
    }

    let startDate;
    let endDate;
    try {
      ({ startDate, endDate } = computeBookingDates(startDateRaw, rentalDuration, endDateRaw));
    } catch (dateError) {
      return res.status(400).json({ message: dateError.message });
    }

    const conflict = await findOverlappingConfirmedBooking({
      vehicleId: vehicle._id,
      startDate,
      endDate,
    });

    if (conflict) {
      return res.status(409).json({
        message:
          'This vehicle already has a confirmed booking during the requested dates. Please adjust your dates or contact us directly.',
      });
    }

    const customer = await Customer.findOneAndUpdate(
      { email: email.toLowerCase().trim() },
      {
        $set: {
          name: customerName.trim(),
          phone: phone.trim(),
          ...(companyName ? { companyName: companyName.trim() } : {}),
        },
      },
      { upsert: true, new: true, runValidators: true }
    );

    const reference = generateReference('FLT');

    const booking = await Booking.create({
      reference,
      customerName: customerName.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      companyName: companyName?.trim() || '',
      customer: customer._id,
      vehicle: vehicle._id,
      startDate,
      endDate,
      rentalDuration,
      driverPreference,
      pickupLocation: pickupLocation.trim(),
      additionalRequirements: additionalRequirements?.trim() || '',
      status: 'Pending',
    });

    await booking.populate('vehicle', 'name brand model category images');

    const emailStatus = await sendBookingNotificationEmail(booking, vehicle.name);

    res.status(201).json({
      message: 'Rental enquiry submitted successfully. Our fleet team will review and confirm availability.',
      booking,
      emailNotified: emailStatus.sent,
    });
  } catch (error) {
    next(error);
  }
}

export async function getBookings(req, res, next) {
  try {
    const { status, search, vehicleId } = req.query;
    const filter = {};

    if (status && status !== 'all') {
      filter.status = status;
    }
    if (vehicleId) {
      filter.vehicle = vehicleId;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { reference: regex },
        { customerName: regex },
        { email: regex },
        { phone: regex },
        { pickupLocation: regex },
      ];
    }

    const bookings = await Booking.find(filter)
      .populate('vehicle', 'name brand model category availability')
      .sort({ createdAt: -1 })
      .lean();

    res.json({ bookings, count: bookings.length });
  } catch (error) {
    next(error);
  }
}

export async function getBookingById(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('vehicle', 'name brand model category specifications images availability')
      .populate('customer', 'name email phone companyName')
      .lean();

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json({ booking });
  } catch (error) {
    next(error);
  }
}

export async function updateBookingStatus(req, res, next) {
  try {
    const { status, adminNotes } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (status === 'Confirmed') {
      const conflict = await findOverlappingConfirmedBooking({
        vehicleId: booking.vehicle,
        startDate: booking.startDate,
        endDate: booking.endDate,
        excludeBookingId: booking._id,
      });

      if (conflict) {
        return res.status(409).json({
          message: `Cannot confirm: overlaps with confirmed booking ${conflict.reference} (${new Date(conflict.startDate).toISOString().slice(0, 10)} to ${new Date(conflict.endDate).toISOString().slice(0, 10)}).`,
        });
      }
    }

    booking.status = status;
    if (typeof adminNotes === 'string') {
      booking.adminNotes = adminNotes.trim();
    }

    await booking.save();
    await booking.populate('vehicle', 'name brand model category');

    res.json({
      message: `Booking ${booking.reference} marked as ${status}`,
      booking,
    });
  } catch (error) {
    next(error);
  }
}
