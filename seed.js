require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');
const Parcel = require('./models/Parcel');

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    await Hub.deleteMany({});
    const hubs = await Hub.insertMany([
      { name: 'Ahmedabad Central Hub', city: 'Ahmedabad', pincode: '380001', isOperational: true },
      { name: 'Vadodara Express Hub', city: 'Vadodara', pincode: '390001', isOperational: true },
      { name: 'Surat South Hub (Maintenance)', city: 'Surat', pincode: '395003', isOperational: false },
    ]);
    console.log(`Seeded ${hubs.length} hubs.`);

    await Customer.deleteMany({});
    const hashedPassword = await bcrypt.hash('password123', 10);
    const [customer] = await Customer.insertMany([
      {
        name: 'Japesh Patel',
        email: 'customer@swiftparcel.com',
        password: hashedPassword,
        phone: '9876543210',
        role: 'customer',
      },
      {
        name: 'Agent Ravi',
        email: 'agent@swiftparcel.com',
        password: hashedPassword,
        phone: '9876543211',
        role: 'agent',
      },
    ]);
    console.log('Seeded customer@swiftparcel.com and agent@swiftparcel.com (password: password123).');

    await Parcel.deleteMany({});
    const parcels = await Parcel.insertMany([
      {
        trackingId: 'SP1796730001001',
        customerId: customer._id,
        originHubId: hubs[0]._id,
        destinationCity: 'Mumbai',
        weightKg: 2,
        serviceType: 'express',
        charge: 135,
        status: 'booked',
      },
      {
        trackingId: 'SP1796730001002',
        customerId: customer._id,
        originHubId: hubs[1]._id,
        destinationCity: 'Delhi',
        weightKg: 5,
        serviceType: 'standard',
        charge: 150,
        status: 'in-transit',
      },
      {
        trackingId: 'SP1796730001003',
        customerId: customer._id,
        originHubId: hubs[0]._id,
        destinationCity: 'Bengaluru',
        weightKg: 1.5,
        serviceType: 'express',
        charge: 120,
        status: 'out-for-delivery',
      },
      {
        trackingId: 'SP1796730001004',
        customerId: customer._id,
        originHubId: hubs[1]._id,
        destinationCity: 'Pune',
        weightKg: 3,
        serviceType: 'standard',
        charge: 110,
        status: 'delivered',
      },
      {
        trackingId: 'SP1796730001005',
        customerId: customer._id,
        originHubId: hubs[0]._id,
        destinationCity: 'Jaipur',
        weightKg: 1,
        serviceType: 'standard',
        charge: 70,
        status: 'cancelled',
      },
    ]);
    console.log(`Seeded ${parcels.length} sample parcels.`);

    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seedDatabase();
