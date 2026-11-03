import bcrypt from "bcrypt";
import User from "../models/userModel.js";
import Order from "../models/orderModel.js";
import Cart from "../models/cartModel.js";
import Review from "../models/reviewModel.js";
import Product from "../models/productModel.js";

const DEFAULT_TTL_MINUTES = 60;
const CLEANUP_INTERVAL_MS = 60 * 1000;

const positiveInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export const getDemoTtlMinutes = () =>
  positiveInt(process.env.DEMO_TTL_MINUTES, DEFAULT_TTL_MINUTES);

const buildDemoAccounts = () => {
  const ttlMinutes = getDemoTtlMinutes();
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const seen = new Set();

  return [
    {
      key: "admin",
      role: "admin",
      name: process.env.DEMO_ADMIN_NAME?.trim() || "Demo Admin",
      email: process.env.DEMO_ADMIN_EMAIL?.trim().toLowerCase(),
      password: process.env.DEMO_ADMIN_PWD,
    },
    {
      key: "customer",
      role: "customer",
      name: process.env.DEMO_CUSTOMER_NAME?.trim() || "Demo Customer",
      email: process.env.DEMO_CUSTOMER_EMAIL?.trim().toLowerCase(),
      password: process.env.DEMO_CUSTOMER_PWD,
    },
  ]
    .filter((account) => account.email && account.password)
    .filter((account) => {
      if (account.email === adminEmail) {
        console.warn(`Demo ${account.key} account disabled: email matches ADMIN_EMAIL.`);
        return false;
      }
      if (seen.has(account.email)) {
        console.warn(`Demo ${account.key} account disabled: duplicate demo email ${account.email}.`);
        return false;
      }
      seen.add(account.email);
      return true;
    })
    .map((account) => ({
      ...account,
      ttlMinutes,
      ttlMs: ttlMinutes * 60 * 1000,
      address: account.role === "customer" ? "123 Demo Street, Demo City" : undefined,
      phone: account.role === "customer" ? "0000000000" : undefined,
    }));
};

export const getPublicDemoAccounts = () =>
  buildDemoAccounts().map(({ key, role, name, email, password, ttlMinutes }) => ({
    key,
    role,
    name,
    email,
    password,
    ttlMinutes,
  }));

export const matchDemoCredentials = (email, password) => {
  const normalized = email?.trim().toLowerCase();
  return (
    buildDemoAccounts().find(
      (account) => account.email === normalized && account.password === password
    ) || null
  );
};

const restoreOrderStock = async (orders) => {
  for (const order of orders) {
    if (order.status === "canceled") continue;
    for (const item of order.orderItems) {
      await Product.updateOne(
        { _id: item.productId },
        { $inc: { stockQuantity: item.quantity } }
      );
    }
  }
};

export const purgeDemoUserData = async (userId) => {
  const orders = await Order.find({ userId }).lean();
  await restoreOrderStock(orders);

  const [ordersResult, cartsResult, reviewsResult] = await Promise.all([
    Order.deleteMany({ userId }),
    Cart.deleteMany({ userId }),
    Review.deleteMany({ userId }),
  ]);

  return {
    orders: ordersResult.deletedCount || 0,
    carts: cartsResult.deletedCount || 0,
    reviews: reviewsResult.deletedCount || 0,
  };
};

export const ensureDemoAccount = async (demo) => {
  const now = new Date();
  const existing = await User.findOne({ email: demo.email });

  if (!existing) {
    try {
      return await User.create({
        name: demo.name,
        email: demo.email,
        password: demo.password,
        role: demo.role,
        isVerified: true,
        active: true,
        isDemo: true,
        demoExpiresAt: new Date(now.getTime() + demo.ttlMs),
        ...(demo.role === "customer" ? { address: demo.address, phone: demo.phone } : {}),
      });
    } catch (error) {
      if (error.code === 11000) {
        return User.findOne({ email: demo.email });
      }
      throw error;
    }
  }

  if (!existing.isDemo) {
    console.warn(
      `Demo login skipped for ${demo.email}: email belongs to a non-demo account.`
    );
    return existing;
  }

  if (existing.demoExpiresAt && existing.demoExpiresAt.getTime() <= now.getTime()) {
    await purgeDemoUserData(existing._id);
  }

  const passwordMatches = await bcrypt.compare(demo.password, existing.password);
  if (!passwordMatches) existing.password = demo.password;

  existing.name = demo.name;
  existing.role = demo.role;
  existing.isVerified = true;
  existing.active = true;
  existing.demoExpiresAt = new Date(now.getTime() + demo.ttlMs);

  if (demo.role === "customer") {
    if (!existing.address) existing.address = demo.address;
    if (!existing.phone) existing.phone = demo.phone;
  }

  await existing.save();
  return existing;
};

export const cleanupExpiredDemoData = async () => {
  const now = new Date();
  const expired = await User.find({
    isDemo: true,
    demoExpiresAt: { $lte: now },
  }).select("_id email");

  if (expired.length === 0) {
    return { users: 0, orders: 0, carts: 0, reviews: 0 };
  }

  const summary = { users: 0, orders: 0, carts: 0, reviews: 0 };

  for (const user of expired) {
    const removed = await purgeDemoUserData(user._id);
    summary.orders += removed.orders;
    summary.carts += removed.carts;
    summary.reviews += removed.reviews;
  }

  const usersResult = await User.deleteMany({
    _id: { $in: expired.map((user) => user._id) },
  });
  summary.users = usersResult.deletedCount || 0;

  console.log(
    `Demo cleanup removed ${summary.users} user(s), ${summary.orders} order(s), ${summary.carts} cart(s), and ${summary.reviews} review(s).`
  );

  return summary;
};

export const startDemoCleanup = () => {
  const interval = setInterval(() => {
    cleanupExpiredDemoData().catch((error) => {
      console.error("Demo cleanup failed:", error.message);
    });
  }, CLEANUP_INTERVAL_MS);

  if (typeof interval.unref === "function") interval.unref();
  return interval;
};
