

require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const mongoose = require("mongoose");
const connectDB = require("../configs/db");
const Caterer = require("../models/Caterer");

const sampleCaterers = [
  {
    name: "Spice Garden Catering",
    location: "Mumbai, Maharashtra",
    pricePerPlate: 650,
    cuisines: ["Indian", "Mughlai", "Tandoori"],
    rating: 4.8,
  },
  {
    name: "Royal Feasts",
    location: "Delhi, NCR",
    pricePerPlate: 850,
    cuisines: ["North Indian", "Continental", "Chinese"],
    rating: 4.5,
  },
  {
    name: "Coastal Bites",
    location: "Goa",
    pricePerPlate: 500,
    cuisines: ["Goan", "Seafood", "South Indian"],
    rating: 4.7,
  },
  {
    name: "Nawabi Zaika",
    location: "Lucknow, Uttar Pradesh",
    pricePerPlate: 720,
    cuisines: ["Awadhi", "Mughlai", "Biryani"],
    rating: 4.9,
  },
  {
    name: "The Fusion Kitchen",
    location: "Bengaluru, Karnataka",
    pricePerPlate: 950,
    cuisines: ["Continental", "Italian", "Asian Fusion"],
    rating: 4.3,
  },
  {
    name: "Maharaja Caterers",
    location: "Jaipur, Rajasthan",
    pricePerPlate: 600,
    cuisines: ["Rajasthani", "North Indian", "Vegetarian"],
    rating: 4.6,
  },
  {
    name: "Chennai Delights",
    location: "Chennai, Tamil Nadu",
    pricePerPlate: 420,
    cuisines: ["South Indian", "Chettinad", "Tamil"],
    rating: 4.4,
  },
  {
    name: "Kolkata Food House",
    location: "Kolkata, West Bengal",
    pricePerPlate: 480,
    cuisines: ["Bengali", "North Indian", "Chinese"],
    rating: 4.2,
  },
  {
    name: "Hyderabadi Dastarkhan",
    location: "Hyderabad, Telangana",
    pricePerPlate: 700,
    cuisines: ["Hyderabadi", "Mughlai", "Biryani"],
    rating: 4.8,
  },
  {
    name: "Green Leaf Veg Catering",
    location: "Pune, Maharashtra",
    pricePerPlate: 380,
    cuisines: ["Vegetarian", "Jain", "South Indian"],
    rating: 4.1,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Wipe existing data so the seed is idempotent
    await Caterer.deleteMany({});
    console.log("🗑️  Existing caterers removed");

    const inserted = await Caterer.insertMany(sampleCaterers);
    console.log(`🌱 ${inserted.length} caterers inserted successfully`);

    // Print a quick summary table
    inserted.forEach((c) =>
      console.log(`   • ${c.name} (${c.location}) — ₹${c.pricePerPlate}/plate`)
    );
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("\n🔌 MongoDB disconnected. Done.");
    process.exit(0);
  }
};

seedDatabase();