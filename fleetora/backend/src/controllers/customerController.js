import Customer from '../models/Customer.js';
import Booking from '../models/Booking.js';

export async function getCustomers(req, res, next) {
  try {
    const { search } = req.query;
    const filter = {};
    if (search && search.trim()) {
      const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ name: regex }, { email: regex }, { phone: regex }, { companyName: regex }];
    }

    const customers = await Customer.find(filter).sort({ updatedAt: -1 }).lean();

    const bookingCounts = await Booking.aggregate([
      { $group: { _id: '$customer', count: { $sum: 1 }, latestDate: { $max: '$createdAt' } } },
    ]);
    const countMap = new Map(
      bookingCounts.filter((b) => b._id).map((b) => [String(b._id), b])
    );

    const enriched = customers.map((customer) => {
      const stats = countMap.get(String(customer._id));
      return {
        ...customer,
        totalBookings: stats?.count || 0,
        lastBookingAt: stats?.latestDate || null,
      };
    });

    res.json({ customers: enriched, count: enriched.length });
  } catch (error) {
    next(error);
  }
}

export async function getCustomerById(req, res, next) {
  try {
    const customer = await Customer.findById(req.params.id).lean();
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    const bookings = await Booking.find({
      $or: [{ customer: customer._id }, { email: customer.email }],
    })
      .populate('vehicle', 'name brand model')
      .sort({ createdAt: -1 })
      .lean();

    res.json({ customer, bookings });
  } catch (error) {
    next(error);
  }
}
