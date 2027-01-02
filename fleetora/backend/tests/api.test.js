import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';

process.env.JWT_SECRET = 'test_jwt_secret_fleetora_2026';
process.env.NODE_ENV = 'test';

import app from '../src/app.js';
import { seedDatabase } from '../src/utils/seed.js';

let mongod;
let adminToken;
let seededVehicleId;
let firstBookingId;
let overlappingBookingId;

describe('FLEETORA Backend REST API', () => {
  before(async () => {
    mongod = await MongoMemoryServer.create();
    await mongoose.connect(mongod.getUri());
    await seedDatabase({ closeConnection: false });
  });

  after(async () => {
    await mongoose.disconnect();
    if (mongod) await mongod.stop();
  });

  it('GET /api/health returns service ok', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'ok');
  });

  it('GET /api/vehicles returns seeded sample Isuzu vehicle', async () => {
    const res = await request(app).get('/api/vehicles');
    assert.equal(res.status, 200);
    assert.ok(res.body.vehicles.length >= 1);
    assert.equal(res.body.vehicles[0].name, 'Isuzu Refrigerated Box Truck');
    seededVehicleId = res.body.vehicles[0]._id;
  });

  it('GET /api/settings returns configurable business settings', async () => {
    const res = await request(app).get('/api/settings');
    assert.equal(res.status, 200);
    assert.equal(res.body.settings.businessName, 'Marwa Star Transport');
  });

  it('Protects admin endpoints from unauthenticated access', async () => {
    const res = await request(app).get('/api/dashboard/stats');
    assert.equal(res.status, 401);
  });

  it('POST /api/auth/login authenticates seeded admin and returns JWT', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'admin@fleetora.ae',
      password: 'FleetoraAdmin@2026!',
    });
    assert.equal(res.status, 200);
    assert.ok(res.body.token);
    assert.equal(res.body.user.role, 'admin');
    adminToken = res.body.token;
  });

  it('POST /api/bookings validates fields and creates Pending booking (not auto-confirmed)', async () => {
    const badRes = await request(app).post('/api/bookings').send({
      customerName: 'A',
      email: 'not-an-email',
    });
    assert.equal(badRes.status, 400);

    const res = await request(app).post('/api/bookings').send({
      customerName: 'Tariq Al Mansoori',
      email: 'tariq@gulfcatering.ae',
      phone: '+971501234567',
      companyName: 'Gulf Catering LLC',
      vehicle: seededVehicleId,
      startDate: '2026-06-10',
      rentalDuration: 'Weekly',
      driverPreference: 'Without Driver',
      pickupLocation: 'Mussafah Industrial Area, Abu Dhabi',
      additionalRequirements: 'Chilled cargo',
    });
    assert.equal(res.status, 201);
    assert.equal(res.body.booking.status, 'Pending');
    assert.ok(res.body.booking.reference.startsWith('FLT-'));
    firstBookingId = res.body.booking._id;
  });

  it('Prevents confirming overlapping bookings and blocks overlapping new requests once confirmed', async () => {
    // Second pending booking overlapping 2026-06-12 -> 2026-06-19
    const secondRes = await request(app).post('/api/bookings').send({
      customerName: 'Nadia Hassan',
      email: 'nadia@freshmart.ae',
      phone: '+971529876543',
      vehicle: seededVehicleId,
      startDate: '2026-06-12',
      rentalDuration: 'Weekly',
      driverPreference: 'With Driver',
      pickupLocation: 'ICAD, Abu Dhabi',
    });
    assert.equal(secondRes.status, 201);
    overlappingBookingId = secondRes.body.booking._id;

    // Admin confirms first booking
    const confirmFirst = await request(app)
      .patch(`/api/bookings/${firstBookingId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'Confirmed' });
    assert.equal(confirmFirst.status, 200);
    assert.equal(confirmFirst.body.booking.status, 'Confirmed');

    // Admin tries to confirm overlapping second booking -> 409 Conflict
    const confirmSecond = await request(app)
      .patch(`/api/bookings/${overlappingBookingId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'Confirmed' });
    assert.equal(confirmSecond.status, 409);

    // Public user tries to request overlapping dates -> 409 Conflict
    const publicOverlap = await request(app).post('/api/bookings').send({
      customerName: 'Omar Khalid',
      email: 'omar@logistics.ae',
      phone: '+971551112233',
      vehicle: seededVehicleId,
      startDate: '2026-06-14',
      rentalDuration: 'Daily',
      driverPreference: 'Without Driver',
      pickupLocation: 'Mina Zayed, Abu Dhabi',
    });
    assert.equal(publicOverlap.status, 409);
  });

  it('POST /api/enquiries creates contact enquiry and admin can read stats/customers/settings', async () => {
    const enqRes = await request(app).post('/api/enquiries').send({
      name: 'Layla Al Suwaidi',
      email: 'layla@abudhabifoods.ae',
      phone: '+971504445566',
      companyName: 'Abu Dhabi Foods',
      subject: 'Monthly Refrigerated Fleet',
      message: 'Need details for monthly refrigerated box truck rental in Abu Dhabi.',
      preferredContact: 'WhatsApp',
    });
    assert.equal(enqRes.status, 201);
    assert.ok(enqRes.body.enquiry.reference.startsWith('ENQ-'));

    const statsRes = await request(app)
      .get('/api/dashboard/stats')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(statsRes.status, 200);
    assert.equal(statsRes.body.stats.confirmedBookings, 1);
    assert.ok(statsRes.body.stats.totalCustomers >= 2);

    const custRes = await request(app)
      .get('/api/customers')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(custRes.status, 200);
    assert.ok(custRes.body.customers.length >= 2);
  });

  it('GET /sitemap.xml dynamically lists marwastartransport.com pages and active vehicles', async () => {
    const res = await request(app).get('/sitemap.xml');
    assert.equal(res.status, 200);
    assert.match(res.headers['content-type'], /application\/xml/);
    assert.ok(res.text.includes('https://marwastartransport.com/'));
    assert.ok(res.text.includes('https://marwastartransport.com/services'));
    assert.ok(res.text.includes('https://marwastartransport.com/truck-rental-abu-dhabi'));
    assert.ok(res.text.includes('https://marwastartransport.com/refrigerated-truck-rental-abu-dhabi'));
    assert.ok(res.text.includes('https://marwastartransport.com/pharmaceutical-transportation-abu-dhabi'));
    assert.ok(res.text.includes('https://marwastartransport.com/blog'));
    assert.ok(res.text.includes('https://marwastartransport.com/gallery'));
    assert.ok(res.text.includes('https://marwastartransport.com/fleet/isuzu-refrigerated-box-truck'));
    assert.equal(res.text.includes('dubai'), false);
    assert.equal(res.text.includes('sharjah'), false);
  });

  it('GET /api/gallery returns seeded photos and admin CRUD manages gallery items', async () => {
    const pubRes = await request(app).get('/api/gallery');
    assert.equal(pubRes.status, 200);
    assert.ok(pubRes.body.items.length >= 3);

    const unauthCreate = await request(app).post('/api/gallery').send({
      title: 'Unauthorized Photo',
      imageUrl: '/images/isuzu-front.webp',
    });
    assert.equal(unauthCreate.status, 401);

    const createRes = await request(app)
      .post('/api/gallery')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Mussafah Fleet Yard',
        caption: 'Refrigerated box trucks staged for Abu Dhabi dispatch',
        category: 'Business & Facilities',
        imageUrl: '/images/hero-truck.webp',
        featured: true,
      });
    assert.equal(createRes.status, 201);
    const createdId = createRes.body.item._id;

    const updateRes = await request(app)
      .put(`/api/gallery/${createdId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Mussafah Dispatch Hub', active: true });
    assert.equal(updateRes.status, 200);
    assert.equal(updateRes.body.item.title, 'Mussafah Dispatch Hub');

    const delRes = await request(app)
      .delete(`/api/gallery/${createdId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(delRes.status, 200);
  });
});
