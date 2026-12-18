# 🌍 YATRA AI — Intelligent AI Trip Planner

> **"Plan Smarter. Travel Better. Stay Safer."**  
> *Your AI-Powered Travel Companion*

A complete, production-grade AI-powered travel planning and safety platform built on the **MERN Stack** (MongoDB, Express.js, React, Node.js) with Google Gemini AI, Google Maps/Places APIs, Leaflet OpenStreetMap, and Twilio Emergency SMS dispatch.

---

## 🌟 Key Application Features

### 1. 🤖 AI-Powered Itinerary Generation (Google Gemini 1.5)
- Automatically crafts customized day-by-day itineraries based on starting point, destination, dates, budget, group size, and travel style.
- Activities categorized into **Morning**, **Afternoon**, and **Evening** timelines with estimated costs, duration, and transit recommendations.
- Incorporates local regional food recommendations, curated hidden gems, packing checklists, and local safety rules.

### 2. 🗺️ Smart Interactive Maps & Navigation
- Interactive maps built with **React Leaflet** (OpenStreetMap) and Google Maps links.
- Custom categorized visual markers for **Hotels**, **Restaurants**, **Tourist Attractions**, **Hospitals**, and **Police Stations**.
- Direct Google Maps routing integration for turn-by-turn navigation.

### 3. 🚨 Emergency Center & 24/7 SOS Shield (Twilio SMS + GPS)
- **Instant SOS Emergency Broadcast**: Transmits your real-time latitude & longitude coordinates with a live Google Maps pin to all trusted emergency contacts via SMS.
- **Trusted Contacts Management**: Add, edit, set primary contacts with phone numbers and relationships.
- **Emergency Directory**: Quick access to official emergency hotlines (112, 100 Police, 108 Ambulance, 1091 Women Helpline, 1363 Tourist Helpline).
- **Nearby Emergency Services**: Quick GPS-based search for nearest **Hospitals** and **Police Stations**.

### 4. 🏨 Stays, Dining & Discovery
- **Hotel Search**: Filter and explore hotels, resorts, and accommodations.
- **Restaurant & Food Guide**: Discover authentic regional dishes and top-rated restaurants.
- **Hidden Gems**: AI-curated offbeat spots and secret viewpoints missed by typical travel guides.

### 5. ✈️ Flight & 🚆 Train Route Meta-Search
- Multi-provider route search for domestic & international flights (Google Flights, Skyscanner, MakeMyTrip).
- Railway connection exploration (IRCTC, ConfirmTkt).

### 6. 📄 PDF Export & Trip Management
- Export clean, formatted travel itineraries as printable PDF files (`jsPDF` + `autoTable`).
- Comprehensive Trip Management: View past trips, update travel details, and save places to personal Wishlist.

### 7. 🔐 Security & Clean Architecture
- JWT access token authentication with secure password hashing (`bcryptjs`).
- Protected Express middleware routes with role verification.
- Helmet security headers, MongoDB query sanitization, and API rate limiting.
- **Zero API Key Leaks**: All third-party secrets (Gemini, Twilio, Google) remain strictly encapsulated in the Node.js backend.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, Lucide React Icons, React Router DOM v6, Axios, React Leaflet / Leaflet, jsPDF, React Hot Toast |
| **Backend** | Node.js, Express.js, MongoDB Atlas (Mongoose), JSON Web Tokens (JWT), bcryptjs, Helmet, Express Mongo Sanitize, Express Rate Limit |
| **AI Engine** | Google Gemini 1.5 Flash (`@google/generative-ai`) |
| **Mapping & Places** | Google Maps Geocoding & Places APIs, Leaflet / OpenStreetMap |
| **Emergency Services** | Twilio SDK (SMS Dispatch) |
| **Weather** | Open-Meteo Forecast API |

---

## 📂 Project Structure

```
yatra-ai/
├── client/                          # React + Vite Frontend
│   ├── public/
│   │   └── favicon.svg              # Brand Logo
│   ├── src/
│   │   ├── components/              # MapView, SOSButton, TripCard, PlaceCard, etc.
│   │   ├── context/                 # AuthContext, TripContext
│   │   ├── hooks/                   # useGeolocation
│   │   ├── layouts/                 # DashboardLayout (Responsive sidebar + header)
│   │   ├── pages/                   # All 23 completed application pages
│   │   ├── services/                # Axios API services
│   │   ├── App.jsx                  # React Router configuration
│   │   ├── index.css                # Tailwind base & component classes
│   │   └── main.jsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                          # Node.js + Express Backend
│   ├── controllers/                 # authController, tripController, aiController, etc.
│   ├── middleware/                  # authMiddleware, errorMiddleware
│   ├── models/                      # User, Trip, TrustedContact, Wishlist, ChatHistory
│   ├── routes/                      # authRoutes, tripRoutes, aiRoutes, placesRoutes, etc.
│   ├── services/                    # geminiService, twilioService, weatherService, etc.
│   ├── seed.js                      # Test database seed script
│   ├── app.js                       # Express middleware & route bindings
│   ├── server.js                    # MongoDB connection & port listener
│   ├── package.json
│   └── .env.example
│
├── package.json                     # Root concurrently scripts
└── README.md
```

---

## 🚀 Setup & Installation Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer)
- [MongoDB](https://www.mongodb.com/) (Local Community Server or MongoDB Atlas cluster URI)

### 1. Install All Dependencies

From the `yatra-ai` root directory:
```bash
# Install root, backend, and frontend packages
npm run install:all
```
*(Or install individually inside `server/` and `client/` using `npm install`)*

---

### 2. Environment Variables Configuration

Copy `server/.env.example` to `server/.env`:
```bash
cp server/.env.example server/.env
```

Edit `server/.env` with your credentials:
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# MongoDB Atlas or Local Connection String
MONGO_URI=mongodb://127.0.0.1:27017/yatra_ai

# JWT Security Secret
JWT_SECRET=your_super_strong_jwt_secret_key_min_32_chars

# Google Gemini AI API Key
GEMINI_API_KEY=your_google_gemini_api_key

# Google Maps / Places API Keys (Optional - fallback enabled)
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
GOOGLE_PLACES_API_KEY=your_google_places_api_key

# Twilio SMS API Keys (Optional - simulation mode available)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_FROM_NUMBER=+1XXXXXXXXXX
```

> **Note on Twilio & Google Keys**: If Twilio credentials are not provided, the application automatically enters **Simulation Mode**, logging and formatting full emergency SMS payloads with live GPS links without crashing.

---

### 3. Database Seeding (Demo User & Sample Trip)

Run the seed script to populate demo user, sample Goa 3-day itinerary, and trusted contacts:
```bash
npm run seed
```

**Seed Credentials:**
- **Email**: `demo@yatra.ai`
- **Password**: `Password123!`

---

### 4. Running the Application

To run both backend and frontend concurrently with a single command:
```bash
npm run dev
```

Or run separately:
- **Backend API**: `npm run server` (Runs on `http://localhost:5000`)
- **Frontend App**: `npm run client` (Runs on `http://localhost:5173`)

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📡 API Endpoints Reference

### Authentication
- `POST /api/auth/register` — Register a new account
- `POST /api/auth/login` — Sign in and receive JWT token
- `GET /api/auth/me` — Retrieve current authenticated profile
- `PUT /api/auth/profile` — Update user profile information
- `PUT /api/auth/change-password` — Change password

### AI Planning & Assistant
- `POST /api/ai/generate-trip` — Generate full structured day-wise itinerary via Gemini
- `POST /api/ai/chat` — Context-aware AI travel chatbot
- `POST /api/ai/hidden-gems` — Uncover offbeat attractions

### Trips
- `GET /api/trips` — List user's saved trips (paginated)
- `POST /api/trips` — Save a newly generated or custom trip
- `GET /api/trips/:id` — Retrieve single trip with complete itinerary
- `PUT /api/trips/:id` — Update trip details
- `DELETE /api/trips/:id` — Delete a trip

### Emergency & Safety
- `POST /api/emergency/send-sos` — Trigger emergency SMS broadcast to trusted contacts with live GPS
- `GET /api/contacts` — List user's emergency trusted contacts
- `POST /api/contacts` — Add a new trusted contact
- `PUT /api/contacts/:id` — Update contact
- `DELETE /api/contacts/:id` — Remove contact

### Places & Discovery
- `GET /api/places/hotels` — Search nearby hotels
- `GET /api/places/restaurants` — Search restaurants
- `GET /api/places/attractions` — Search tourist sights
- `GET /api/places/hospitals` — Locate nearest hospitals
- `GET /api/places/police` — Locate nearest police stations
- `GET /api/weather` — Real-time weather forecast

---

## 🛡️ License & Credits
Developed with ❤️ for travelers by the Yatra AI Engineering Team.
