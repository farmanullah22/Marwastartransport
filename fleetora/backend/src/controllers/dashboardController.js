import Vehicle from '../models/Vehicle.js';
import Booking from '../models/Booking.js';
import Enquiry from '../models/Enquiry.js';
import Customer from '../models/Customer.js';

export async function getDashboardStats(_req, res, next) {
  try {
    const [
      totalVehicles,
      availableVehicles,
      pendingBookings,
      confirmedBookings,
      completedRentals,
      newGeneralEnquiries,
      totalCustomers,
      recentBookings,
      statusBreakdown,
    ] = await Promise.all([
      Vehicle.countDocuments({}),
      Vehicle.countDocuments({ active: true, availability: 'Available' }),
      Booking.countDocuments({ status: 'Pending' }),
      Booking.countDocuments({ status: 'Confirmed' }),
      Booking.countDocuments({ status: 'Completed' }),
      Enquiry.countDocuments({ status: 'New' }),
      Customer.countDocuments({}),
      Booking.find({})
        .populate('vehicle', 'name brand model')
        .sort({ createdAt: -1 })
        .limit(6)
        .lean(),
      Booking.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    ]);

    res.json({
      stats: {
        totalVehicles,
        availableVehicles,
        pendingEnquiries: pendingBookings,
        newContactEnquiries: newGeneralEnquiries,
        confirmedBookings,
        completedRentals,
        totalCustomers,
      },
      statusBreakdown: statusBreakdown.map((item) => ({
        status: item._id,
        count: item.count,
      })),
      recentBookings,
    });
  } catch (error) {
    next(error);
  }
}
