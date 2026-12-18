const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Trip = require('./models/Trip');
const TrustedContact = require('./models/TrustedContact');
const Wishlist = require('./models/Wishlist');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/yatra_ai';

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected for seeding...');

    // Clear existing test data
    await User.deleteMany({ email: 'demo@yatra.ai' });

    // Create demo user
    const demoUser = await User.create({
      name: 'Tushar Sharma',
      email: 'demo@yatra.ai',
      password: 'Password123!',
      phone: '+919876543210',
      country: 'India',
      role: 'user',
    });

    console.log('Demo User created: demo@yatra.ai / Password123!');

    // Add trusted contacts
    await TrustedContact.create([
      {
        userId: demoUser._id,
        name: 'Aarav Sharma',
        phoneNumber: '+919876500001',
        relationship: 'Brother',
        isPrimary: true,
      },
      {
        userId: demoUser._id,
        name: 'Sunita Sharma',
        phoneNumber: '+919876500002',
        relationship: 'Mother',
        isPrimary: false,
      },
    ]);

    console.log('Demo Trusted Contacts added.');

    // Add sample trip
    await Trip.create({
      userId: demoUser._id,
      source: 'Delhi',
      destination: 'Goa',
      startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      numberOfDays: 3,
      travelers: 2,
      budget: 45000,
      currency: 'INR',
      travelStyle: 'Relaxation',
      interests: ['Beaches', 'Food', 'Photography'],
      transportPreference: 'Flight',
      hotelPreference: '4 Star',
      foodPreference: 'Local Cuisine',
      itinerary: {
        tripTitle: 'Sun, Sand & Seafood: 3 Days in Goa',
        summary: 'A curated 3-day beach relaxation getaway exploring North & South Goa, historic forts, sunset cruises, and authentic Goan seafood.',
        totalEstimatedCost: 42000,
        currency: 'INR',
        days: [
          {
            day: 1,
            date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            title: 'Arrival & North Goa Coastal Exploration',
            morning: [{ place: 'Calangute Beach', description: 'Check-in, relax on the golden sands and enjoy coconut water.', duration: '2 hours', estimatedCost: 500, transport: 'Taxi' }],
            afternoon: [{ place: 'Aguada Fort & Lighthouse', description: '17th-century Portuguese fortress overlooking the Arabian Sea.', duration: '2.5 hours', estimatedCost: 200, transport: 'Rental Scooter' }],
            evening: [{ place: 'Anjuna Flea Market & Sunset Point', description: 'Vibrant beach market with music and sunset views.', duration: '3 hours', estimatedCost: 1500, transport: 'Scooter' }],
            restaurants: [{ name: 'Fisherman’s Wharf', cuisine: 'Goan / Seafood', priceRange: '₹₹', recommendedDish: 'Fish Curry Rice & Prawn Balchão' }],
            hotel: { name: 'Taj Holiday Village Resort', area: 'Candolim', estimatedCostPerNight: 12000, amenities: ['Pool', 'Spa', 'Beachfront'] },
            estimatedCost: 14200,
            travelTips: ['Rent a scooter for easy North Goa commuting.', 'Carry reef-safe sunscreen.'],
          },
          {
            day: 2,
            date: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            title: 'Heritage, Churches & Mandovi Cruise',
            morning: [{ place: 'Basilica of Bom Jesus', description: 'UNESCO World Heritage church holding relics of St. Francis Xavier.', duration: '2 hours', estimatedCost: 100, transport: 'Cab' }],
            afternoon: [{ place: 'Fontainhas Latin Quarter', description: 'Picturesque colorful Portuguese heritage quarter with cute cafes.', duration: '2 hours', estimatedCost: 800, transport: 'Walking' }],
            evening: [{ place: 'Mandovi River Sunset Cruise', description: 'Scenic river cruise with live Goan folk dance and music.', duration: '2 hours', estimatedCost: 1200, transport: 'Cab' }],
            restaurants: [{ name: 'Viva Panjim', cuisine: 'Traditional Goan Catholic', priceRange: '₹₹', recommendedDish: 'Pork Vindaloo & Bebinca' }],
            hotel: { name: 'Taj Holiday Village Resort', area: 'Candolim', estimatedCostPerNight: 12000, amenities: ['Pool', 'Spa', 'Beachfront'] },
            estimatedCost: 14100,
            travelTips: ['Dress respectfully when visiting religious heritage sites.'],
          },
          {
            day: 3,
            date: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            title: 'South Goa Serenity & Watersports',
            morning: [{ place: 'Palolem Beach', description: 'Crescent-shaped serene beach with calm turquoise waters.', duration: '3 hours', estimatedCost: 2000, transport: 'Private Cab' }],
            afternoon: [{ place: 'Cabo de Rama Fort', description: 'Secluded cliffside fort offering panoramic ocean vistas.', duration: '2 hours', estimatedCost: 100, transport: 'Cab' }],
            evening: [{ place: 'Martin’s Corner', description: 'Celebrated Goan restaurant with live music.', duration: '2 hours', estimatedCost: 2500, transport: 'Cab' }],
            restaurants: [{ name: 'Martin’s Corner', cuisine: 'Goan Coastal & Seafood', priceRange: '₹₹₹', recommendedDish: 'Crab Xec Xec & Garlic Butter Lobster' }],
            hotel: { name: 'Taj Holiday Village Resort', area: 'Candolim', estimatedCostPerNight: 12000, amenities: ['Pool', 'Spa', 'Beachfront'] },
            estimatedCost: 13700,
            travelTips: ['Book water sports only from authorized operators.'],
          }
        ],
        hiddenGems: [
          { name: 'Chorão Island Bird Sanctuary', description: 'A serene mangrove island reached via river ferry with exotic migratory birds.', whyVisit: 'Untouched nature away from crowded tourist beaches.', bestTime: 'Morning (7 AM)', estimatedCost: 400 },
          { name: 'Devil’s Finger / Butterfly Beach', description: 'Hidden cove beach accessible only via boat or cliff hike.', whyVisit: 'Dolphin watching and crystal clear water.', bestTime: 'Sunset', estimatedCost: 1000 }
        ],
        safetyTips: [
          'Always swim between red and yellow lifeguard flags.',
          'Keep emergency helpline 112 handy in case of emergencies.',
          'Avoid unlit beaches late at night.'
        ],
        packingList: ['Sunscreen SPF 50+', 'Cotton clothes', 'Waterproof phone pouch', 'Flip-flops & walking shoes', 'Valid ID proofs']
      },
      estimatedCost: 42000,
      status: 'active',
    });

    console.log('Demo Trip seeded successfully.');

    // Add Wishlist
    await Wishlist.create([
      {
        userId: demoUser._id,
        type: 'attraction',
        name: 'Dudhsagar Waterfalls',
        address: 'Sonaulim, Goa 403410',
        rating: 4.6,
        mapsLink: 'https://maps.google.com/?q=Dudhsagar+Falls',
        notes: 'Four-tiered scenic waterfall on Mandovi river.',
      },
      {
        userId: demoUser._id,
        type: 'restaurant',
        name: 'Gunpowder Goa',
        address: 'Assagao, Goa',
        rating: 4.5,
        mapsLink: 'https://maps.google.com/?q=Gunpowder+Goa',
        notes: 'Delicious coastal South Indian curries.',
      }
    ]);

    console.log('Demo Wishlist items seeded.');
    console.log('\n✅ Database seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seed();
