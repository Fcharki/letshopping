import User from "../models/userModel.js";

// Creates the admin account from env vars on startup. Safe to run on every deploy.
export const seedAdmin = async () => {
  const name = process.env.ADMIN_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PWD;

  if (!name || !email || !password) {
    console.log(
      "Admin seeding skipped: set ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PWD to create one."
    );
    return null;
  }

  try {
    const existing = await User.findOne({ email });

    if (existing) {
      if (existing.role === "admin") {
        console.log(`Admin account already exists: ${email}`);
      } else {
        console.warn(
          `Admin seeding skipped: ${email} is already registered as a customer.`
        );
      }
      return existing;
    }

    const admin = await User.create({
      name,
      email,
      password,
      role: "admin",
      isVerified: true,
      active: true,
    });

    console.log(`Admin account created: ${email}`);
    return admin;
  } catch (error) {
    console.error("Admin seeding failed:", error.message);
    return null;
  }
};
