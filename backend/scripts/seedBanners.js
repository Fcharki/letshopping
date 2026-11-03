import "dotenv/config";
import { connectDB, disconnectDB } from "../config/db.js";
import { seedBanners } from "../config/seedBanners.js";

const run = async () => {
  try {
    await connectDB();
    await seedBanners();
  } catch (error) {
    console.error("Banner seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await disconnectDB();
  }
};

run();
