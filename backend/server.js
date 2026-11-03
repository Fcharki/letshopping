import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { ensureUserIndexes } from "./config/ensureIndexes.js";
import { seedAdmin } from "./config/seedAdmin.js";
import { seedCategories } from "./config/seedCategories.js";
import { seedProducts } from "./config/seedProducts.js";
import { seedBanners } from "./config/seedBanners.js";
import {
  cleanupExpiredDemoData,
  startDemoCleanup,
} from "./config/demoAccounts.js";

const port = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    await ensureUserIndexes();
    await seedAdmin();
    await seedCategories();
    await seedProducts();
    await seedBanners();
    await cleanupExpiredDemoData();

    const server = app.listen(port, () => {
      console.log(`Server running on port: ${port}`);
    });

    startDemoCleanup();

    server.on("error", (error) => {
      console.error("Server error:", error.message);
      process.exit(1);
    });

    const shutdown = async (signal) => {
      console.log(`${signal} received, shutting down...`);
      server.close(async () => {
        const { disconnectDB } = await import("./config/db.js");
        await disconnectDB();
        process.exit(0);
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (err) {
    console.error("DB connection failed:", err.message);
    process.exit(1);
  }
};

startServer();
