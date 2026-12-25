import Booking from '../models/Booking.js';

const DURATION_DAYS = {
  Daily: 1,
  Weekly: 7,
  Monthly: 30,
  'Long-Term': 90,
};

export function computeBookingDates(startDateInput, rentalDuration, endDateInput = null) {
  const start = new Date(startDateInput);
  if (Number.isNaN(start.getTime())) {
    throw new Error('Invalid rental start date');
  }

  let end;
  if (endDateInput) {
    end = new Date(endDateInput);
    if (Number.isNaN(end.getTime())) {
      throw new Error('Invalid rental end date');
    }
    if (end <= start) {
      throw new Error('Rental end date must be after the start date');
    }
  } else {
    const days = DURATION_DAYS[rentalDuration] || 1;
    end = new Date(start);
    end.setUTCDate(end.getUTCDate() + days);
  }

  return { startDate: start, endDate: end };
}

/**
 * Checks whether any Confirmed booking overlaps [startDate, endDate) for the vehicle.
 */
export async function findOverlappingConfirmedBooking({
  vehicleId,
  startDate,
  endDate,
  excludeBookingId = null,
}) {
  const query = {
    vehicle: vehicleId,
    status: 'Confirmed',
    startDate: { $lt: endDate },
    endDate: { $gt: startDate },
  };

  if (excludeBookingId) {
    query._id = { $ne: excludeBookingId };
  }

  return Booking.findOne(query).select('reference startDate endDate customerName');
}
