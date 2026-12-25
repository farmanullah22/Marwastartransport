# Marwa Star Transport — UAE Commercial Vehicle & Refrigerated Truck Rental Platform

**Tagline:** *"Your Business Needs. Our Fleet Delivers."*  
**Category:** Commercial Vehicle & Refrigerated Truck Rentals (UAE)

Marwa Star Transport is a full-stack commercial fleet rental web platform built for refrigerated box truck operators in the United Arab Emirates. It pairs an industrial-luxury dark public storefront with a live backend vehicle catalogue, availability-checked rental enquiry workflow, WhatsApp click-to-chat integration, and a JWT-protected operations admin dashboard.

---

## Project Structure

```text
fleetora/
├── frontend/                 # React + Vite + Tailwind CSS + Framer Motion
│   ├── public/
│   │   ├── images/           # WebP hero fallback poster & sample vehicle photos
│   │   ├── videos/           # Hero video (/videos/hero-truck.mp4)
│   │   ├── favicon.svg
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   ├── src/
│   │   ├── components/       # Navbar, Footer, BookingForm, VehicleCard, AdminLayout, etc.
│   │   ├── config/           # Default configurable brand configuration
│   │   ├── context/          # AuthContext & SettingsContext
│   │   ├── pages/            # Public & Admin pages
│   │   ├── services/         # Axios API client & asset resolver
│   │   └── utils/            # WhatsApp message builders
│   └── .env.example
├── backend/                  # Node.js + Express + Mongoose REST API
│   ├── src/
│   │   ├── config/           # MongoDB & optional Cloudinary configuration
│   │   ├── controllers/      # Auth, Vehicle, Booking, Enquiry, Customer, Dashboard, Settings
│   │   ├── middleware/       # JWT auth, role authorization, error handler, upload, validation
│   │   ├── models/           # User, Vehicle, Booking, Customer, Enquiry, Setting
│   │   ├── routes/           # Express REST routes
│   │   ├── utils/            # Reference generator, overlap validation, email, dev seed
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/                # Automated API & overlap integration tests
│   └── .env.example
└── README.md
```

---

## Prerequisites

- **Node.js** v20+ (tested on Node v24.20.0)
- **MongoDB** (local MongoDB Community Server or MongoDB Atlas URI; for local testing without MongoDB installed, set `USE_IN_MEMORY_DB=true` in `backend/.env`)

---

## Installation & Local Setup

### 1. Configure Backend Environment

```bash
cd fleetora/backend
cp .env.example .env
npm install
```

Edit `fleetora/backend/.env`:
- Set `MONGO_URI` to your MongoDB connection string (or `USE_IN_MEMORY_DB=true` for temporary local testing).
- Set a strong random `JWT_SECRET`.
- Configure `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD` before running the seed script.
- Optionally configure `SMTP_*` / `ADMIN_EMAIL` for Nodemailer alerts and `CLOUDINARY_*` for cloud image hosting.

### 2. Seed Development Data

```bash
cd fleetora/backend
npm run seed
```

This creates:
- The initial administrator account (from `ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD`)
- Default configurable website settings
- One clearly marked development sample vehicle (`Isuzu Refrigerated Box Truck`) with placeholder specification labels

> **Note:** In `backend/.env`, `AUTO_SEED_DEV=true` automatically seeds in-memory local sessions on startup during development. Set `AUTO_SEED_DEV=false` in production and change the admin password immediately.

### 3. Configure & Start Frontend

```bash
cd fleetora/frontend
cp .env.example .env
npm install
npm run dev
```

### 4. Start Backend Server

```bash
cd fleetora/backend
npm run dev
```

- Frontend runs at `http://localhost:5173`
- Backend API runs at `http://localhost:5000` (Vite proxies `/api` and `/uploads` automatically during development)

---

## Running Tests

### Backend API & Booking Overlap Tests

```bash
cd fleetora/backend
npm test
```

### Frontend Production Build Verification

```bash
cd fleetora/frontend
npm run build
```

---

## REST API Documentation

### Authentication
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Public (rate-limited) | Authenticate admin user and issue JWT |
| `GET` | `/api/auth/me` | Protected (`admin` / `manager`) | Return authenticated admin profile |

### Vehicles
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/vehicles` | Public | List active vehicles (`search`, `category`, `availability`, `duration`, `sort`) |
| `GET` | `/api/vehicles/:id` | Public | Get vehicle details by Mongo ID or slug + related vehicles |
| `GET` | `/api/vehicles/admin/list` | Protected | List all vehicles including hidden/inactive units |
| `POST` | `/api/vehicles` | Protected | Create a new vehicle |
| `PUT` | `/api/vehicles/:id` | Protected | Update vehicle specs, pricing, availability, or visibility |
| `DELETE` | `/api/vehicles/:id` | Protected | Delete a vehicle |
| `POST` | `/api/vehicles/upload` | Protected | Upload up to 6 vehicle images (Cloudinary or local `/uploads`) |

### Bookings (Rental Enquiries)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/bookings` | Public (rate-limited) | Submit rental enquiry (`Pending` status, checks confirmed date overlaps) |
| `GET` | `/api/bookings` | Protected | List/filter/search all rental bookings |
| `GET` | `/api/bookings/:id` | Protected | Inspect full booking details |
| `PATCH` | `/api/bookings/:id/status` | Protected | Update status (`Pending`, `Confirmed`, `Rejected`, `Completed`, `Cancelled`); blocks overlapping `Confirmed` bookings with `409 Conflict` |

### General Enquiries & Customers
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/enquiries` | Public (rate-limited) | Submit general contact enquiry (`ENQ-...`) |
| `GET` | `/api/enquiries` | Protected | List/filter general enquiries |
| `GET` | `/api/enquiries/:id` | Protected | Inspect single enquiry |
| `PATCH` | `/api/enquiries/:id/status` | Protected | Update enquiry status (`New`, `In Progress`, `Resolved`) |
| `GET` | `/api/customers` | Protected | List customers with booking counts |
| `GET` | `/api/customers/:id` | Protected | View customer details and booking history |

### Dashboard & Settings
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/dashboard/stats` | Protected | Aggregated fleet & booking KPIs and status breakdown |
| `GET` | `/api/settings` | Public | Fetch configurable business branding, contact, and website copy |
| `PUT` | `/api/settings` | Protected | Update website settings from the Admin Console |

---

## Production Deployment Guide

1. **Database:** Provision a MongoDB Atlas cluster (or managed MongoDB). Ensure `USE_IN_MEMORY_DB=false` and `AUTO_SEED_DEV=false`.
2. **Backend (Render / Railway / VPS with PM2 or Docker):**
   - Set `NODE_ENV=production`, `MONGO_URI`, a strong `JWT_SECRET`, and `CORS_ORIGIN=https://your-domain.ae`.
   - Configure `CLOUDINARY_*` so uploaded vehicle photos persist across ephemeral container restarts.
   - Configure `SMTP_*` and `ADMIN_EMAIL` for instant booking email alerts.
   - Run `npm run seed` once against the production database, then immediately update the admin password and business settings inside `/admin/settings`.
3. **Frontend (Vercel / Netlify / Cloudflare Pages / Nginx):**
   - Set `VITE_API_URL=https://api.your-domain.ae/api`.
   - Run `npm run build` and deploy `fleetora/frontend/dist`.
   - Ensure SPA fallback rewrites all routes (`/*`) to `/index.html`.
